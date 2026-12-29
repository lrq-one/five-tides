(()=>{var D_=Object.create;var Ep=Object.defineProperty;var L_=Object.getOwnPropertyDescriptor;var F_=Object.getOwnPropertyNames;var U_=Object.getPrototypeOf,k_=Object.prototype.hasOwnProperty;var Rp=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Tt=(i,e)=>()=>(i&&(e=i(i=0)),e);var N_=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var z_=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of F_(e))!k_.call(i,r)&&r!==t&&Ep(i,r,{get:()=>e[r],enumerable:!(n=L_(e,r))||n.enumerable});return i};var O_=(i,e,t)=>(t=i!=null?D_(U_(i)):{},z_(e||!i||!i.__esModule?Ep(t,"default",{value:i,enumerable:!0}):t,i));function cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function qu(i,e){return(i%e+e)%e}function B_(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function G_(i,e,t){return i!==e?(t-i)/(e-i):0}function Qa(i,e,t){return(1-t)*i+t*e}function V_(i,e,t,n){return Qa(i,e,1-Math.exp(-t*n))}function H_(i,e=1){return e-Math.abs(qu(i,e*2)-e)}function W_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function j_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function q_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function X_(i,e){return i+Math.random()*(e-i)}function Y_(i){return i*(.5-Math.random())}function K_(i){i!==void 0&&(Cp=i);let e=Cp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function J_(i){return i*$a}function Z_(i){return i*$s}function $_(i){return(i&i-1)===0&&i!==0}function Q_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function e1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function t1(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ks(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Xu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Km(){let i=Qs("canvas");return i.style.display="block",i}function $r(i){i in Pp||(Pp[i]=!0,console.warn(i))}function Jm(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function n1(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Bt&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(r.r=Js(r.r),r.g=Js(r.g),r.b=Js(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Tn?io:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return $r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return $r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:e,whitePoint:n,transfer:io,toXYZ:Dp,fromXYZ:Lp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Dp,fromXYZ:Lp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function $h(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Wr.fromArray(i,s);let o=r.x*Math.abs(Wr.x)+r.y*Math.abs(Wr.y)+r.z*Math.abs(Wr.z),l=e.dot(Wr),c=t.dot(Wr),u=n.dot(Wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function uu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function m1(i,e,t,n,r,s,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===ar,o),l===null)return null;Ic.copy(o),Ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ic);return c<t.near||c>t.far?null:{distance:c,point:Ic.clone(),object:i}}function Pc(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Tc),i.getVertexPosition(l,Ec),i.getVertexPosition(c,Rc);let u=m1(i,e,t,n,Tc,Ec,Rc,Wp);if(u){let h=new j;Ar.getBarycoord(Wp,Tc,Ec,Rc,h),r&&(u.uv=Ar.getInterpolatedAttribute(r,o,l,c,h,new Fe)),s&&(u.uv1=Ar.getInterpolatedAttribute(s,o,l,c,h,new Fe)),a&&(u.normal=Ar.getInterpolatedAttribute(a,o,l,c,h,new j),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new j,materialIndex:0};Ar.getNormal(Tc,Ec,Rc,d.normal),u.face=d,u.barycoord=h}return u}function ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=ls(i[t]);for(let r in n)e[r]=n[r]}return e}function g1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}function Uc(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(el.fromBufferAttribute(o,r),tl.fromBufferAttribute(o,s),t.distanceSqToSegment(el,tl,mu,Jp)>n)return;mu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mu);if(!(c<e.near||c>e.far))return{distance:c,point:Jp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function em(i,e,t,n,r,s,a){let o=Su.distanceSqToPoint(i);if(o<t){let l=new j;Su.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Ku(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let d=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,r(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}function tm(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function S1(i,e){let t=1-i;return t*t*e}function A1(i,e){return 2*(1-i)*i*e}function T1(i,e){return i*i*e}function eo(i,e,t,n){return S1(i,e)+A1(i,t)+T1(i,n)}function E1(i,e){let t=1-i;return t*t*t*e}function R1(i,e){let t=1-i;return 3*t*t*i*e}function C1(i,e){return 3*(1-i)*i*i*e}function I1(i,e){return i*i*i*e}function to(i,e,t,n,r){return E1(i,e)+R1(i,t)+C1(i,n)+I1(i,r)}function P1(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Qm(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=k1(i,e,s,t)),i.length>80*t){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=t;d<r;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return bo(s,a,t,o,l,c,0),a}function Qm(i,e,t,n,r){let s;if(r===X1(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=nm(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=nm(a/n|0,i[a],i[a+1],s);return s&&ca(s,s.next)&&(xo(s),s=s.next),s}function is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ca(t,t.next)||Yt(t.prev,t,t.next)===0)){if(xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function bo(i,e,t,n,r,s,a){if(!i)return;!a&&s&&G1(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?L1(i,n,r,s):D1(i)){e.push(l.i,i.i,c.i),xo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=F1(is(i),e),bo(i,e,t,n,r,s,2)):a===2&&U1(i,e,t,n,r,s):bo(is(i),e,t,n,r,s,1);break}}}function D1(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,s,a),h=Math.min(o,l,c),d=Math.max(r,s,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Za(r,o,s,l,a,c,p.x,p.y)&&Yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function L1(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Yt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),b=Math.max(o,l,c),_=Math.max(u,h,d),m=Au(f,p,e,t,n),M=Au(b,_,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=m&&y&&y.z<=M;){if(x.x>=f&&x.x<=b&&x.y>=p&&x.y<=_&&x!==r&&x!==a&&Za(o,u,l,h,c,d,x.x,x.y)&&Yt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=b&&y.y>=p&&y.y<=_&&y!==r&&y!==a&&Za(o,u,l,h,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=b&&x.y>=p&&x.y<=_&&x!==r&&x!==a&&Za(o,u,l,h,c,d,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=_&&y!==r&&y!==a&&Za(o,u,l,h,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function F1(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ca(n,r)&&tg(n,t,t.next,r)&&yo(n,r)&&yo(r,n)&&(e.push(n.i,t.i,r.i),xo(t),xo(t.next),t=i=r),t=t.next}while(t!==i);return is(t)}function U1(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&W1(a,o)){let l=ng(a,o);a=is(a,a.next),l=is(l,l.next),bo(a,e,t,n,r,s,0),bo(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function k1(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=Qm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(H1(c))}r.sort(N1);for(let s=0;s<r.length;s++)t=z1(r[s],t);return t}function N1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function z1(i,e){let t=O1(i,e);if(!t)return e;let n=ng(t,i);return is(n,n.next),is(t,t.next)}function O1(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(ca(i,t))return t;do{if(ca(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&eg(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);yo(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&B1(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function B1(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function G1(i,e,t,n){let r=i;do r.z===0&&(r.z=Au(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,V1(r)}function V1(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Au(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function H1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function eg(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Za(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&eg(i,e,t,n,r,s,a,o)}function W1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!j1(i,e)&&(yo(i,e)&&yo(e,i)&&q1(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||ca(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ca(i,e){return i.x===e.x&&i.y===e.y}function tg(i,e,t,n){let r=Bc(Yt(i,e,t)),s=Bc(Yt(i,e,n)),a=Bc(Yt(t,n,i)),o=Bc(Yt(t,n,e));return!!(r!==s&&a!==o||r===0&&Oc(i,t,e)||s===0&&Oc(i,n,e)||a===0&&Oc(t,i,n)||o===0&&Oc(t,e,n))}function Oc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bc(i){return i>0?1:i<0?-1:0}function j1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function yo(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function q1(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ng(i,e){let t=Tu(i.i,i.x,i.y),n=Tu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function nm(i,e,t,n){let r=Tu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function X1(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}function im(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function K1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Gc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function J1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function am(i,e){return i.distance-e.distance}function Cu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Cu(s[a],e,t,!0)}}function $u(i,e,t,n){let r=sb(n);switch(t){case Bu:return i*e;case Fl:return i*e/r.components*r.byteLength;case Ul:return i*e/r.components*r.byteLength;case Vu:return i*e*2/r.components*r.byteLength;case kl:return i*e*2/r.components*r.byteLength;case Gu:return i*e*3/r.components*r.byteLength;case li:return i*e*4/r.components*r.byteLength;case Nl:return i*e*4/r.components*r.byteLength;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case zl:case Bl:return Math.max(i,8)*Math.max(e,8)/2;case Vl:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Do:case sh:case ah:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hu:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ch:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sb(i){switch(i){case Hi:case Nu:return{byteLength:1,components:1};case ua:case zu:case fa:return{byteLength:2,components:1};case Dl:case Ll:return{byteLength:2,components:4};case ci:case Pl:case Ti:return{byteLength:4,components:1};case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var om,Iu,cm,Pu,lm,Gi,ar,An,Kt,fr,Kr,oi,Du,Lu,hm,Er,um,fm,dm,pm,mm,gm,_m,bm,Wc,jc,ym,xm,vm,Mm,wm,Sm,Am,Tm,Em,vl,Ml,wl,Jr,Sl,Al,Tl,El,Fu,Rm,Cm,dr,Im,Pm,Dm,Lm,Fm,Um,km,Uu,as,os,Rl,Cl,To,Rr,Tr,qc,Wn,Nm,Eo,$n,Il,Vi,ku,Hi,Nu,zu,ua,Pl,ci,Ti,fa,Dl,Ll,da,Ou,Bu,Gu,li,Zs,pa,Fl,Ul,Vu,kl,Nl,Ro,Co,Io,Po,zl,Ol,Bl,Gl,Vl,Hl,Wl,jl,ql,Xl,Yl,Kl,Jl,Zl,$l,Ql,eh,th,nh,ih,rh,Do,sh,ah,Hu,oh,ch,lh,no,Xc,Vc,yu,xu,vu,zm,Om,Bm,Gm,Tn,Jn,Zr,io,Bt,Xr,Mu,Vm,Hm,Wm,Wu,jm,qm,Xm,Ym,wu,hi,ju,wi,ro,or,Pn,Cp,$a,$s,Lo,Fe,Si,j,Yh,Ip,ft,Kh,Pp,Dp,Lp,Pt,Us,Yc,i1,ea,r1,Zh,On,Qt,Kc,Ln,so,Jc,ki,er,xi,gc,ks,Ns,zs,yr,xr,Hr,Wa,_c,bc,Wr,s1,ja,Qh,Ni,tr,eu,yc,vr,tu,xc,nu,Qr,Mt,Os,vi,a1,o1,Mr,vc,Yn,Fp,Up,zi,ta,c1,kp,Bs,nr,Mc,qa,l1,h1,Np,zp,Op,Bp,u1,Gs,iu,en,Mi,ir,ru,rr,Vs,Hs,Gp,su,au,ou,cu,lu,hu,Ar,Zm,wr,wc,rt,Dn,f1,cr,lr,hn,Sc,d1,Dt,ao,oo,it,p1,si,fu,Ws,Kn,Xa,vn,dt,Vp,jr,Ac,Hp,Tc,Ec,Rc,du,Cc,Wp,Ic,Et,Cr,$m,_1,b1,xt,co,Sr,jp,qp,Mn,js,qs,Zc,lo,$c,Zn,y1,na,hr,ia,ra,Xs,Xp,Dc,Yp,x1,Ya,Ka,ai,pu,v1,M1,Ui,qr,w1,Lc,ho,Qc,el,tl,Kp,Ja,Fc,mu,Jp,nl,Zp,$p,es,il,Qp,Su,kc,Nc,Oi,ur,Fn,ts,sa,ns,Qn,aa,rl,zc,gu,_u,bu,Ir,uo,sl,fo,al,po,mo,go,ol,cl,_o,oa,Eu,Yr,vo,Y1,Mo,wo,Ai,ei,Bi,rs,ll,hl,ss,ul,fl,dl,ti,Pr,pl,ml,gl,So,Dr,_l,Hc,bl,ig,la,Ys,yl,Ao,Lr,xl,Ju,Z1,Zu,$1,Q1,eb,tb,nb,ib,rb,Ru,Xt,xM,sm,ha,Qu=Tt(()=>{om=0,Iu=1,cm=2,Pu=1,lm=2,Gi=3,ar=0,An=1,Kt=2,fr=0,Kr=1,oi=2,Du=3,Lu=4,hm=5,Er=100,um=101,fm=102,dm=103,pm=104,mm=200,gm=201,_m=202,bm=203,Wc=204,jc=205,ym=206,xm=207,vm=208,Mm=209,wm=210,Sm=211,Am=212,Tm=213,Em=214,vl=0,Ml=1,wl=2,Jr=3,Sl=4,Al=5,Tl=6,El=7,Fu=0,Rm=1,Cm=2,dr=0,Im=1,Pm=2,Dm=3,Lm=4,Fm=5,Um=6,km=7,Uu=300,as=301,os=302,Rl=303,Cl=304,To=306,Rr=1e3,Tr=1001,qc=1002,Wn=1003,Nm=1004,Eo=1005,$n=1006,Il=1007,Vi=1008,ku=1008,Hi=1009,Nu=1010,zu=1011,ua=1012,Pl=1013,ci=1014,Ti=1015,fa=1016,Dl=1017,Ll=1018,da=1020,Ou=35902,Bu=1021,Gu=1022,li=1023,Zs=1026,pa=1027,Fl=1028,Ul=1029,Vu=1030,kl=1031,Nl=1033,Ro=33776,Co=33777,Io=33778,Po=33779,zl=35840,Ol=35841,Bl=35842,Gl=35843,Vl=36196,Hl=37492,Wl=37496,jl=37808,ql=37809,Xl=37810,Yl=37811,Kl=37812,Jl=37813,Zl=37814,$l=37815,Ql=37816,eh=37817,th=37818,nh=37819,ih=37820,rh=37821,Do=36492,sh=36494,ah=36495,Hu=36283,oh=36284,ch=36285,lh=36286,no=2300,Xc=2301,Vc=2302,yu=2400,xu=2401,vu=2402,zm=3200,Om=3201,Bm=0,Gm=1,Tn="",Jn="srgb",Zr="srgb-linear",io="linear",Bt="srgb",Xr=7680,Mu=519,Vm=512,Hm=513,Wm=514,Wu=515,jm=516,qm=517,Xm=518,Ym=519,wu=35044,hi=35048,ju="300 es",wi=2e3,ro=2001,or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cp=1234567,$a=Math.PI/180,$s=180/Math.PI;Lo={DEG2RAD:$a,RAD2DEG:$s,generateUUID:cs,clamp:yt,euclideanModulo:qu,mapLinear:B_,inverseLerp:G_,lerp:Qa,damp:V_,pingpong:H_,smoothstep:W_,smootherstep:j_,randInt:q_,randFloat:X_,randFloatSpread:Y_,seededRandom:K_,degToRad:J_,radToDeg:Z_,isPowerOfTwo:$_,ceilPowerOfTwo:Q_,floorPowerOfTwo:e1,setQuaternionFromProperEuler:t1,normalize:zn,denormalize:Ks},Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Si=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],f=s[a+1],p=s[a+2],b=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=b;return}if(h!==b||l!==d||c!==f||u!==p){let _=1-o,m=l*d+c*f+u*p+h*b,M=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let T=Math.sqrt(x),E=Math.atan2(T,m*M);_=Math.sin(_*E)/T,o=Math.sin(o*E)/T}let y=o*M;if(l=l*_+d*y,c=c*_+f*y,u=u*_+p*y,h=h*_+b*y,_===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),d=l(n/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ip.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ip.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yh.copy(this).projectOnVector(e),this.sub(Yh)}reflect(e){return this.sub(Yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yh=new j,Ip=new Si,ft=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],b=r[0],_=r[3],m=r[6],M=r[1],x=r[4],y=r[7],T=r[2],E=r[5],D=r[8];return s[0]=a*b+o*M+l*T,s[3]=a*_+o*x+l*E,s[6]=a*m+o*y+l*D,s[1]=c*b+u*M+h*T,s[4]=c*_+u*x+h*E,s[7]=c*m+u*y+h*D,s[2]=d*b+f*M+p*T,s[5]=d*_+f*x+p*E,s[8]=d*m+f*y+p*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,p=t*h+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=h*b,e[1]=(r*c-u*n)*b,e[2]=(o*n-r*a)*b,e[3]=d*b,e[4]=(u*t-r*l)*b,e[5]=(r*s-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new ft;Pp={};Dp=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lp=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pt=n1();Yc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Us===void 0&&(Us=Qs("canvas")),Us.width=e.width,Us.height=e.height;let r=Us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=sr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(sr(t[n]/255)*255):t[n]=sr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},i1=0,ea=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Jh(r[a].image)):s.push(Jh(r[a]))}else s=Jh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};r1=0,Zh=new j,On=class i extends or{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tr,r=Tr,s=$n,a=Vi,o=li,l=Hi,c=i.DEFAULT_ANISOTROPY,u=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=cs(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case qc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case qc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Uu;On.DEFAULT_ANISOTROPY=1;Qt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],b=l[2],_=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(p-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(p+_)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,T=(m+1)/2,E=(u+d)/4,D=(h+b)/4,C=(p+_)/4;return x>y&&x>T?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=E/n,s=D/n):y>T?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=E/r,s=C/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=D/s,r=C/s),this.set(n,r,s,t),this}let M=Math.sqrt((_-p)*(_-p)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(_-p)/M,this.y=(h-b)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends or{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new On(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ea(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},so=class extends On{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Jc=class extends On{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ki=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(s,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gc.copy(n.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wa),_c.subVectors(this.max,Wa),ks.subVectors(e.a,Wa),Ns.subVectors(e.b,Wa),zs.subVectors(e.c,Wa),yr.subVectors(Ns,ks),xr.subVectors(zs,Ns),Hr.subVectors(ks,zs);let t=[0,-yr.z,yr.y,0,-xr.z,xr.y,0,-Hr.z,Hr.y,yr.z,0,-yr.x,xr.z,0,-xr.x,Hr.z,0,-Hr.x,-yr.y,yr.x,0,-xr.y,xr.x,0,-Hr.y,Hr.x,0];return!$h(t,ks,Ns,zs,_c)||(t=[1,0,0,0,1,0,0,0,1],!$h(t,ks,Ns,zs,_c))?!1:(bc.crossVectors(yr,xr),t=[bc.x,bc.y,bc.z],$h(t,ks,Ns,zs,_c))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new j,new j,new j,new j,new j,new j,new j,new j],xi=new j,gc=new ki,ks=new j,Ns=new j,zs=new j,yr=new j,xr=new j,Hr=new j,Wa=new j,_c=new j,bc=new j,Wr=new j;s1=new ki,ja=new j,Qh=new j,Ni=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):s1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ja,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Qh)),this.expandByPoint(ja.copy(e.center).sub(Qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tr=new j,eu=new j,yc=new j,vr=new j,tu=new j,xc=new j,nu=new j,Qr=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){eu.copy(e).add(t).multiplyScalar(.5),yc.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(eu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(yc),o=vr.dot(this.direction),l=-vr.dot(yc),c=vr.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=s*u,h>=0)if(d>=-p)if(d<=p){let b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(eu).addScaledVector(yc,d),f}intersectSphere(e,t){tr.subVectors(e.center,this.origin);let n=tr.dot(this.direction),r=tr.dot(tr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,n,r,s){tu.subVectors(t,e),xc.subVectors(n,e),nu.crossVectors(tu,xc);let a=this.direction.dot(nu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vr.subVectors(this.origin,e);let l=o*this.direction.dot(xc.crossVectors(vr,xc));if(l<0)return null;let c=o*this.direction.dot(tu.cross(vr));if(c<0||l+c>a)return null;let u=-o*vr.dot(nu);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class i{constructor(e,t,n,r,s,a,o,l,c,u,h,d,f,p,b,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,d,f,p,b,_)}set(e,t,n,r,s,a,o,l,c,u,h,d,f,p,b,_){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=b,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Os.setFromMatrixColumn(e,0).length(),s=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,b=c*h;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,b=c*h;t[0]=d-b*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*h,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*u,t[4]=b-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a1,e,o1)}lookAt(e,t,n){let r=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Mr.crossVectors(n,Yn),Mr.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Mr.crossVectors(n,Yn)),Mr.normalize(),vc.crossVectors(Yn,Mr),r[0]=Mr.x,r[4]=vc.x,r[8]=Yn.x,r[1]=Mr.y,r[5]=vc.y,r[9]=Yn.y,r[2]=Mr.z,r[6]=vc.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],b=n[6],_=n[10],m=n[14],M=n[3],x=n[7],y=n[11],T=n[15],E=r[0],D=r[4],C=r[8],S=r[12],v=r[1],w=r[5],B=r[9],U=r[13],k=r[2],O=r[6],F=r[10],I=r[14],R=r[3],L=r[7],g=r[11],ne=r[15];return s[0]=a*E+o*v+l*k+c*R,s[4]=a*D+o*w+l*O+c*L,s[8]=a*C+o*B+l*F+c*g,s[12]=a*S+o*U+l*I+c*ne,s[1]=u*E+h*v+d*k+f*R,s[5]=u*D+h*w+d*O+f*L,s[9]=u*C+h*B+d*F+f*g,s[13]=u*S+h*U+d*I+f*ne,s[2]=p*E+b*v+_*k+m*R,s[6]=p*D+b*w+_*O+m*L,s[10]=p*C+b*B+_*F+m*g,s[14]=p*S+b*U+_*I+m*ne,s[3]=M*E+x*v+y*k+T*R,s[7]=M*D+x*w+y*O+T*L,s[11]=M*C+x*B+y*F+T*g,s[15]=M*S+x*U+y*I+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],b=e[7],_=e[11],m=e[15];return p*(+s*l*h-r*c*h-s*o*d+n*c*d+r*o*f-n*l*f)+b*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*u-s*l*u)+_*(+t*c*h-t*o*f-s*a*h+n*a*f+s*o*u-n*c*u)+m*(-r*o*u-t*l*h+t*o*d+r*a*h-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],b=e[13],_=e[14],m=e[15],M=h*_*c-b*d*c+b*l*f-o*_*f-h*l*m+o*d*m,x=p*d*c-u*_*c-p*l*f+a*_*f+u*l*m-a*d*m,y=u*b*c-p*h*c+p*o*f-a*b*f-u*o*m+a*h*m,T=p*h*l-u*b*l-p*o*d+a*b*d+u*o*_-a*h*_,E=t*M+n*x+r*y+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/E;return e[0]=M*D,e[1]=(b*d*s-h*_*s-b*r*f+n*_*f+h*r*m-n*d*m)*D,e[2]=(o*_*s-b*l*s+b*r*c-n*_*c-o*r*m+n*l*m)*D,e[3]=(h*l*s-o*d*s-h*r*c+n*d*c+o*r*f-n*l*f)*D,e[4]=x*D,e[5]=(u*_*s-p*d*s+p*r*f-t*_*f-u*r*m+t*d*m)*D,e[6]=(p*l*s-a*_*s-p*r*c+t*_*c+a*r*m-t*l*m)*D,e[7]=(a*d*s-u*l*s+u*r*c-t*d*c-a*r*f+t*l*f)*D,e[8]=y*D,e[9]=(p*h*s-u*b*s-p*n*f+t*b*f+u*n*m-t*h*m)*D,e[10]=(a*b*s-p*o*s+p*n*c-t*b*c-a*n*m+t*o*m)*D,e[11]=(u*o*s-a*h*s-u*n*c+t*h*c+a*n*f-t*o*f)*D,e[12]=T*D,e[13]=(u*b*r-p*h*r+p*n*d-t*b*d-u*n*_+t*h*_)*D,e[14]=(p*o*r-a*b*r-p*n*l+t*b*l+a*n*_-t*o*_)*D,e[15]=(a*h*r-u*o*r+u*n*l-t*h*l-a*n*d+t*o*d)*D,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,p=s*h,b=a*u,_=a*h,m=o*h,M=l*c,x=l*u,y=l*h,T=n.x,E=n.y,D=n.z;return r[0]=(1-(b+m))*T,r[1]=(f+y)*T,r[2]=(p-x)*T,r[3]=0,r[4]=(f-y)*E,r[5]=(1-(d+m))*E,r[6]=(_+M)*E,r[7]=0,r[8]=(p+x)*D,r[9]=(_-M)*D,r[10]=(1-(d+b))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Os.set(r[0],r[1],r[2]).length(),a=Os.set(r[4],r[5],r[6]).length(),o=Os.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],vi.copy(this);let c=1/s,u=1/a,h=1/o;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=wi,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,b;if(l)p=s/(a-s),b=a*s/(a-s);else if(o===wi)p=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===ro)p=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=wi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,b;if(l)p=1/(a-s),b=a/(a-s);else if(o===wi)p=-2/(a-s),b=-(a+s)/(a-s);else if(o===ro)p=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Os=new j,vi=new Mt,a1=new j(0,0,0),o1=new j(1,1,1),Mr=new j,vc=new j,Yn=new j,Fp=new Mt,Up=new Si,zi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Up.setFromEuler(this),this.setFromQuaternion(Up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c1=0,kp=new j,Bs=new Si,nr=new Mt,Mc=new j,qa=new j,l1=new j,h1=new Si,Np=new j(1,0,0),zp=new j(0,1,0),Op=new j(0,0,1),Bp={type:"added"},u1={type:"removed"},Gs={type:"childadded",child:null},iu={type:"childremoved",child:null},en=class i extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new zi,n=new Si,r=new j(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new ft}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Np,e)}rotateY(e){return this.rotateOnAxis(zp,e)}rotateZ(e){return this.rotateOnAxis(Op,e)}translateOnAxis(e,t){return kp.copy(e).applyQuaternion(this.quaternion),this.position.add(kp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Np,e)}translateY(e){return this.translateOnAxis(zp,e)}translateZ(e){return this.translateOnAxis(Op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mc.copy(e):Mc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(qa,Mc,this.up):nr.lookAt(Mc,qa,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(nr),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bp),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u1),iu.child=e,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bp),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,e,l1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};en.DEFAULT_UP=new j(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Mi=new j,ir=new j,ru=new j,rr=new j,Vs=new j,Hs=new j,Gp=new j,su=new j,au=new j,ou=new j,cu=new Qt,lu=new Qt,hu=new Qt,Ar=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Mi.subVectors(e,t),r.cross(Mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Mi.subVectors(r,t),ir.subVectors(n,t),ru.subVectors(e,t);let a=Mi.dot(Mi),o=Mi.dot(ir),l=Mi.dot(ru),c=ir.dot(ir),u=ir.dot(ru),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(a,rr.y),l.addScaledVector(o,rr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return cu.setScalar(0),lu.setScalar(0),hu.setScalar(0),cu.fromBufferAttribute(e,t),lu.fromBufferAttribute(e,n),hu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cu,s.x),a.addScaledVector(lu,s.y),a.addScaledVector(hu,s.z),a}static isFrontFacing(e,t,n,r){return Mi.subVectors(n,t),ir.subVectors(e,t),Mi.cross(ir).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Mi.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Vs.subVectors(r,n),Hs.subVectors(s,n),su.subVectors(e,n);let l=Vs.dot(su),c=Hs.dot(su);if(l<=0&&c<=0)return t.copy(n);au.subVectors(e,r);let u=Vs.dot(au),h=Hs.dot(au);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Vs,a);ou.subVectors(e,s);let f=Vs.dot(ou),p=Hs.dot(ou);if(p>=0&&f<=p)return t.copy(s);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Hs,o);let _=u*p-f*h;if(_<=0&&h-u>=0&&f-p>=0)return Gp.subVectors(s,r),o=(h-u)/(h-u+(f-p)),t.copy(r).addScaledVector(Gp,o);let m=1/(_+b+d);return a=b*m,o=d*m,t.copy(n).addScaledVector(Vs,a).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},wc={h:0,s:0,l:0};rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Pt.workingColorSpace){if(e=qu(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=uu(a,s,e+1/3),this.g=uu(a,s,e),this.b=uu(a,s,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Jn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){let n=Zm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Pt.workingToColorSpace(Dn.copy(this),e),Math.round(yt(Dn.r*255,0,255))*65536+Math.round(yt(Dn.g*255,0,255))*256+Math.round(yt(Dn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,r=Dn.g,s=Dn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Jn){Pt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,r=Dn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(wc);let n=Qa(wr.h,wc.h,t),r=Qa(wr.s,wc.s,t),s=Qa(wr.l,wc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new rt;rt.NAMES=Zm;f1=0,cr=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=Kr,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=jc,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Kr&&(n.blending=this.blending),this.side!==ar&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wc&&(n.blendSrc=this.blendSrc),this.blendDst!==jc&&(n.blendDst=this.blendDst),this.blendEquation!==Er&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lr=class extends cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hn=new j,Sc=new Fe,d1=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.applyMatrix3(e),this.setXY(t,Sc.x,Sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ks(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),n=zn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),n=zn(n,this.array),r=zn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),n=zn(n,this.array),r=zn(r,this.array),s=zn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wu&&(e.usage=this.usage),e}},ao=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},it=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},p1=0,si=new Mt,fu=new en,Ws=new j,Kn=new ki,Xa=new ki,vn=new j,dt=class i extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xu(e)?oo:ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ft().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return fu.lookAt(e),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Xa.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(Kn.min,Xa.min),Kn.expandByPoint(vn),vn.addVectors(Kn.max,Xa.max),Kn.expandByPoint(vn)):(Kn.expandByPoint(Xa.min),Kn.expandByPoint(Xa.max))}Kn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)vn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(vn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),vn.add(Ws)),r=Math.max(r,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new j,l[C]=new j;let c=new j,u=new j,h=new j,d=new Fe,f=new Fe,p=new Fe,b=new j,_=new j;function m(C,S,v){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,S),p.fromBufferAttribute(s,v),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let w=1/(f.x*p.y-p.x*f.y);isFinite(w)&&(b.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(w),_.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(w),o[C].add(b),o[S].add(b),o[v].add(b),l[C].add(_),l[S].add(_),l[v].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,S=M.length;C<S;++C){let v=M[C],w=v.start,B=v.count;for(let U=w,k=w+B;U<k;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new j,y=new j,T=new j,E=new j;function D(C){T.fromBufferAttribute(r,C),E.copy(T);let S=o[C];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),y.crossVectors(E,S);let w=y.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,w)}for(let C=0,S=M.length;C<S;++C){let v=M[C],w=v.start,B=v.count;for(let U=w,k=w+B;U<k;U+=3)D(e.getX(U+0)),D(e.getX(U+1)),D(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new j,s=new j,a=new j,o=new j,l=new j,c=new j,u=new j,h=new j;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),_=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,_),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,_),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let b=0,_=l.length;b<_;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Dt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vp=new Mt,jr=new Qr,Ac=new Ni,Hp=new j,Tc=new j,Ec=new j,Rc=new j,du=new j,Cc=new j,Wp=new j,Ic=new j,Et=class extends en{constructor(e=new dt,t=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Cc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(du.fromBufferAttribute(h,e),a?Cc.addScaledVector(du,u):Cc.addScaledVector(du.sub(t),u))}t.add(Cc)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(s),jr.copy(e.ray).recast(e.near),!(Ac.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Ac,Hp)===null||jr.origin.distanceToSquared(Hp)>(e.far-e.near)**2))&&(Vp.copy(s).invert(),jr.copy(e.ray).applyMatrix4(Vp),!(n.boundingBox!==null&&jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let _=d[p],m=a[_.materialIndex],M=Math.max(_.start,f.start),x=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let y=M,T=x;y<T;y+=3){let E=o.getX(y),D=o.getX(y+1),C=o.getX(y+2);r=Pc(this,m,e,n,c,u,h,E,D,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let _=p,m=b;_<m;_+=3){let M=o.getX(_),x=o.getX(_+1),y=o.getX(_+2);r=Pc(this,a,e,n,c,u,h,M,x,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let _=d[p],m=a[_.materialIndex],M=Math.max(_.start,f.start),x=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let y=M,T=x;y<T;y+=3){let E=y,D=y+1,C=y+2;r=Pc(this,m,e,n,c,u,h,E,D,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let _=p,m=b;_<m;_+=3){let M=_,x=_+1,y=_+2;r=Pc(this,a,e,n,c,u,h,M,x,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};Cr=class i extends dt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function p(b,_,m,M,x,y,T,E,D,C,S){let v=y/D,w=T/C,B=y/2,U=T/2,k=E/2,O=D+1,F=C+1,I=0,R=0,L=new j;for(let g=0;g<F;g++){let ne=g*w-U;for(let $=0;$<O;$++){let J=$*v-B;L[b]=J*M,L[_]=ne*x,L[m]=k,c.push(L.x,L.y,L.z),L[b]=0,L[_]=0,L[m]=E>0?1:-1,u.push(L.x,L.y,L.z),h.push($/D),h.push(1-g/C),I+=1}}for(let g=0;g<C;g++)for(let ne=0;ne<D;ne++){let $=d+ne+O*g,J=d+ne+O*(g+1),W=d+(ne+1)+O*(g+1),H=d+(ne+1)+O*g;l.push($,J,H),l.push(J,W,H),R+=6}o.addGroup(f,R,S),f+=R,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};$m={clone:ls,merge:Un},_1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends cr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=g1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},co=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Sr=new j,jp=new Fe,qp=new Fe,Mn=class extends co{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,jp,qp),t.subVectors(qp,jp)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($a*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,qs=1,Zc=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mn(js,qs,e,t);r.layers=this.layers,this.add(r);let s=new Mn(js,qs,e,t);s.layers=this.layers,this.add(s);let a=new Mn(js,qs,e,t);a.layers=this.layers,this.add(a);let o=new Mn(js,qs,e,t);o.layers=this.layers,this.add(o);let l=new Mn(js,qs,e,t);l.layers=this.layers,this.add(l);let c=new Mn(js,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lo=class extends On{constructor(e=[],t=as,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$c=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new lo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cr(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:fr});s.uniforms.tEquirect.value=t;let a=new Et(r,s),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=$n),new Zc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Zn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},y1={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let _=t.getJointPose(b,n),m=this._getHandJoint(c,b);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(y1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ia=class extends On{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Wn,u=Wn,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ra=class extends Dt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new Mt,Xp=new Mt,Dc=[],Yp=new ki,x1=new Mt,Ya=new Et,Ka=new Ni,ai=class extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,x1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Yp.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Yp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Ka.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),e.ray.intersectsSphere(Ka)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),Xp.multiplyMatrices(n,Xs),Ya.matrixWorld=Xp,Ya.raycast(e,Dc);for(let a=0,o=Dc.length;a<o;a++){let l=Dc[a];l.instanceId=s,l.object=this,t.push(l)}Dc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ia(new Float32Array(r*this.count),r,this.count,Fl,Ti));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pu=new j,v1=new j,M1=new ft,Ui=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pu.subVectors(n,t).cross(v1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||M1.getNormalMatrix(e),r=this.coplanarPoint(pu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qr=new Ni,w1=new Fe(.5,.5),Lc=new j,ho=class{constructor(e=new Ui,t=new Ui,n=new Ui,r=new Ui,s=new Ui,a=new Ui){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],b=s[9],_=s[10],m=s[11],M=s[12],x=s[13],y=s[14],T=s[15];if(r[0].setComponents(c-a,f-u,m-p,T-M).normalize(),r[1].setComponents(c+a,f+u,m+p,T+M).normalize(),r[2].setComponents(c+o,f+h,m+b,T+x).normalize(),r[3].setComponents(c-o,f-h,m-b,T-x).normalize(),n)r[4].setComponents(l,d,_,y).normalize(),r[5].setComponents(c-l,f-d,m-_,T-y).normalize();else if(r[4].setComponents(c-l,f-d,m-_,T-y).normalize(),t===wi)r[5].setComponents(c+l,f+d,m+_,T+y).normalize();else if(t===ro)r[5].setComponents(l,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){qr.center.set(0,0,0);let t=w1.distanceTo(e.center);return qr.radius=.7071067811865476+t,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Lc.x=r.normal.x>0?e.max.x:e.min.x,Lc.y=r.normal.y>0?e.max.y:e.min.y,Lc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=class extends cr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new j,tl=new j,Kp=new Mt,Ja=new Qr,Fc=new Ni,mu=new j,Jp=new j,nl=class extends en{constructor(e=new dt,t=new Qc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)el.fromBufferAttribute(t,r-1),tl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=el.distanceTo(tl);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fc.copy(n.boundingSphere),Fc.applyMatrix4(r),Fc.radius+=s,e.ray.intersectsSphere(Fc)===!1)return;Kp.copy(r).invert(),Ja.copy(e.ray).applyMatrix4(Kp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=f,_=p-1;b<_;b+=c){let m=u.getX(b),M=u.getX(b+1),x=Uc(this,e,Ja,l,m,M,b);x&&t.push(x)}if(this.isLineLoop){let b=u.getX(p-1),_=u.getX(f),m=Uc(this,e,Ja,l,b,_,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,_=p-1;b<_;b+=c){let m=Uc(this,e,Ja,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Uc(this,e,Ja,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};Zp=new j,$p=new j,es=class extends nl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Zp.fromBufferAttribute(t,r),$p.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Zp.distanceTo($p);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},il=class extends cr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qp=new Mt,Su=new Qr,kc=new Ni,Nc=new j,Oi=class extends en{constructor(e=new dt,t=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(r),kc.radius+=s,e.ray.intersectsSphere(kc)===!1)return;Qp.copy(r).invert(),Su.copy(e.ray).applyMatrix4(Qp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let _=c.getX(p);Nc.fromBufferAttribute(h,_),em(Nc,_,l,r,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,b=f;p<b;p++)Nc.fromBufferAttribute(h,p),em(Nc,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};ur=class extends On{constructor(e,t,n=ci,r,s,a,o=Wn,l=Wn,c,u=Zs,h=1){if(u!==Zs&&u!==pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fn=class i extends dt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,b=[],_=n/2,m=0;M(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function M(){let y=new j,T=new j,E=0,D=(t-e)/n;for(let C=0;C<=s;C++){let S=[],v=C/s,w=v*(t-e)+e;for(let B=0;B<=r;B++){let U=B/r,k=U*l+o,O=Math.sin(k),F=Math.cos(k);T.x=w*O,T.y=-v*n+_,T.z=w*F,h.push(T.x,T.y,T.z),y.set(O,D,F).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-v),S.push(p++)}b.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){let v=b[S][C],w=b[S+1][C],B=b[S+1][C+1],U=b[S][C+1];(e>0||S!==0)&&(u.push(v,w,U),E+=3),(t>0||S!==s-1)&&(u.push(w,B,U),E+=3)}c.addGroup(m,E,0),m+=E}function x(y){let T=p,E=new Fe,D=new j,C=0,S=y===!0?e:t,v=y===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,_*v,0),d.push(0,v,0),f.push(.5,.5),p++;let w=p;for(let B=0;B<=r;B++){let k=B/r*l+o,O=Math.cos(k),F=Math.sin(k);D.x=S*F,D.y=_*v,D.z=S*O,h.push(D.x,D.y,D.z),d.push(0,v,0),E.x=O*.5+.5,E.y=F*.5*v+.5,f.push(E.x,E.y),p++}for(let B=0;B<r;B++){let U=T+B,k=w+B;y===!0?u.push(k,k+1,U):u.push(k+1,k,U),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ts=class i extends Fn{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sa=class i extends dt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let x=new j,y=new j,T=new j;for(let E=0;E<t.length;E+=3)f(t[E+0],x),f(t[E+1],y),f(t[E+2],T),l(x,y,T,M)}function l(M,x,y,T){let E=T+1,D=[];for(let C=0;C<=E;C++){D[C]=[];let S=M.clone().lerp(y,C/E),v=x.clone().lerp(y,C/E),w=E-C;for(let B=0;B<=w;B++)B===0&&C===E?D[C][B]=S:D[C][B]=S.clone().lerp(v,B/w)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){let v=Math.floor(S/2);S%2===0?(d(D[C][v+1]),d(D[C+1][v]),d(D[C][v])):(d(D[C][v+1]),d(D[C+1][v+1]),d(D[C+1][v]))}}function c(M){let x=new j;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(M),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function u(){let M=new j;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];let y=_(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;a.push(y,1-T)}p(),h()}function h(){for(let M=0;M<a.length;M+=6){let x=a[M+0],y=a[M+2],T=a[M+4],E=Math.max(x,y,T),D=Math.min(x,y,T);E>.9&&D<.1&&(x<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,x){let y=M*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function p(){let M=new j,x=new j,y=new j,T=new j,E=new Fe,D=new Fe,C=new Fe;for(let S=0,v=0;S<s.length;S+=9,v+=6){M.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),E.set(a[v+0],a[v+1]),D.set(a[v+2],a[v+3]),C.set(a[v+4],a[v+5]),T.copy(M).add(x).add(y).divideScalar(3);let w=_(T);b(E,v+0,M,w),b(D,v+2,x,w),b(C,v+4,y,w)}}function b(M,x,y,T){T<0&&M.x===1&&(a[x]=M.x-1),y.x===0&&y.z===0&&(a[x]=T/2/Math.PI+.5)}function _(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ns=class i extends sa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],d=n[r+1]-u,f=(a-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Fe:new j);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new j,r=[],s=[],a=[],o=new j,l=new Mt;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new j)}s[0]=new j,a[0]=new j;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(yt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(yt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},aa=class extends Qn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Fe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rl=class extends aa{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};zc=new j,gu=new Ku,_u=new Ku,bu=new Ku,Ir=class extends Qn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new j){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(zc.subVectors(r[0],r[1]).add(r[0]),c=zc);let h=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(zc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=zc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),b=Math.pow(h.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f);b<1e-4&&(b=1),p<1e-4&&(p=b),_<1e-4&&(_=b),gu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,b,_),_u.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,b,_),bu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,b,_)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),_u.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),bu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(gu.calc(l),_u.calc(l),bu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};uo=class extends Qn{constructor(e=new Fe,t=new Fe,n=new Fe,r=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Fe){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(to(e,r.x,s.x,a.x,o.x),to(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends Qn{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(to(e,r.x,s.x,a.x,o.x),to(e,r.y,s.y,a.y,o.y),to(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends Qn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends Qn{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Qn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(eo(e,r.x,s.x,a.x),eo(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Qn{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(eo(e,r.x,s.x,a.x),eo(e,r.y,s.y,a.y),eo(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(tm(o,l.x,c.x,u.x,h.x),tm(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Fe().fromArray(r))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:Ir,CubicBezierCurve:uo,CubicBezierCurve3:sl,EllipseCurve:aa,LineCurve:fo,LineCurve3:al,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),cl=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ol[r.type]().fromJSON(r))}return this}},_o=class extends cl{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fo(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new po(this.currentPoint.clone(),new Fe(e,t),new Fe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new uo(this.currentPoint.clone(),new Fe(e,t),new Fe(n,r),new Fe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new aa(e,t,n,r,s,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oa=class extends _o{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new _o().fromJSON(r))}return this}};Eu=class{static triangulate(e,t,n=2){return P1(e,t,n)}},Yr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];im(e),rm(n,e);let a=e.length;t.forEach(im);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,rm(n,t[l]);let o=Eu.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};vo=class i extends dt{constructor(e=new oa([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new it(r,3)),this.setAttribute("uv",new it(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Y1,x,y=!1,T,E,D,C;m&&(x=m.getSpacedPoints(u),y=!0,d=!1,T=m.computeFrenetFrames(u,!1),E=new j,D=new j,C=new j),d||(_=0,f=0,p=0,b=0);let S=o.extractPoints(c),v=S.shape,w=S.holes;if(!Yr.isClockWise(v)){v=v.reverse();for(let se=0,le=w.length;se<le;se++){let he=w[se];Yr.isClockWise(he)&&(w[se]=he.reverse())}}function U(se){let he=10000000000000001e-36,ue=se[0];for(let xe=1;xe<=se.length;xe++){let re=xe%se.length,_e=se[re],We=_e.x-ue.x,je=_e.y-ue.y,G=We*We+je*je,P=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(ue.x),Math.abs(ue.y)),te=he*P*P;if(G<=te){se.splice(re,1),xe--;continue}ue=_e}}U(v),w.forEach(U);let k=w.length,O=v;for(let se=0;se<k;se++){let le=w[se];v=v.concat(le)}function F(se,le,he){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(le,he)}let I=v.length;function R(se,le,he){let ue,xe,re,_e=se.x-le.x,We=se.y-le.y,je=he.x-se.x,G=he.y-se.y,P=_e*_e+We*We,te=_e*G-We*je;if(Math.abs(te)>Number.EPSILON){let fe=Math.sqrt(P),ve=Math.sqrt(je*je+G*G),de=le.x-We/fe,Ge=le.y+_e/fe,Ae=he.x-G/ve,Pe=he.y+je/ve,Je=((Ae-de)*G-(Pe-Ge)*je)/(_e*G-We*je);ue=de+_e*Je-se.x,xe=Ge+We*Je-se.y;let Te=ue*ue+xe*xe;if(Te<=2)return new Fe(ue,xe);re=Math.sqrt(Te/2)}else{let fe=!1;_e>Number.EPSILON?je>Number.EPSILON&&(fe=!0):_e<-Number.EPSILON?je<-Number.EPSILON&&(fe=!0):Math.sign(We)===Math.sign(G)&&(fe=!0),fe?(ue=-We,xe=_e,re=Math.sqrt(P)):(ue=_e,xe=We,re=Math.sqrt(P/2))}return new Fe(ue/re,xe/re)}let L=[];for(let se=0,le=O.length,he=le-1,ue=se+1;se<le;se++,he++,ue++)he===le&&(he=0),ue===le&&(ue=0),L[se]=R(O[se],O[he],O[ue]);let g=[],ne,$=L.concat();for(let se=0,le=k;se<le;se++){let he=w[se];ne=[];for(let ue=0,xe=he.length,re=xe-1,_e=ue+1;ue<xe;ue++,re++,_e++)re===xe&&(re=0),_e===xe&&(_e=0),ne[ue]=R(he[ue],he[re],he[_e]);g.push(ne),$=$.concat(ne)}let J;if(_===0)J=Yr.triangulateShape(O,w);else{let se=[],le=[];for(let he=0;he<_;he++){let ue=he/_,xe=f*Math.cos(ue*Math.PI/2),re=p*Math.sin(ue*Math.PI/2)+b;for(let _e=0,We=O.length;_e<We;_e++){let je=F(O[_e],L[_e],re);ge(je.x,je.y,-xe),ue===0&&se.push(je)}for(let _e=0,We=k;_e<We;_e++){let je=w[_e];ne=g[_e];let G=[];for(let P=0,te=je.length;P<te;P++){let fe=F(je[P],ne[P],re);ge(fe.x,fe.y,-xe),ue===0&&G.push(fe)}ue===0&&le.push(G)}}J=Yr.triangulateShape(se,le)}let W=J.length,H=p+b;for(let se=0;se<I;se++){let le=d?F(v[se],$[se],H):v[se];y?(D.copy(T.normals[0]).multiplyScalar(le.x),E.copy(T.binormals[0]).multiplyScalar(le.y),C.copy(x[0]).add(D).add(E),ge(C.x,C.y,C.z)):ge(le.x,le.y,0)}for(let se=1;se<=u;se++)for(let le=0;le<I;le++){let he=d?F(v[le],$[le],H):v[le];y?(D.copy(T.normals[se]).multiplyScalar(he.x),E.copy(T.binormals[se]).multiplyScalar(he.y),C.copy(x[se]).add(D).add(E),ge(C.x,C.y,C.z)):ge(he.x,he.y,h/u*se)}for(let se=_-1;se>=0;se--){let le=se/_,he=f*Math.cos(le*Math.PI/2),ue=p*Math.sin(le*Math.PI/2)+b;for(let xe=0,re=O.length;xe<re;xe++){let _e=F(O[xe],L[xe],ue);ge(_e.x,_e.y,h+he)}for(let xe=0,re=w.length;xe<re;xe++){let _e=w[xe];ne=g[xe];for(let We=0,je=_e.length;We<je;We++){let G=F(_e[We],ne[We],ue);y?ge(G.x,G.y+x[u-1].y,x[u-1].x+he):ge(G.x,G.y,h+he)}}}Z(),K();function Z(){let se=r.length/3;if(d){let le=0,he=I*le;for(let ue=0;ue<W;ue++){let xe=J[ue];me(xe[2]+he,xe[1]+he,xe[0]+he)}le=u+_*2,he=I*le;for(let ue=0;ue<W;ue++){let xe=J[ue];me(xe[0]+he,xe[1]+he,xe[2]+he)}}else{for(let le=0;le<W;le++){let he=J[le];me(he[2],he[1],he[0])}for(let le=0;le<W;le++){let he=J[le];me(he[0]+I*u,he[1]+I*u,he[2]+I*u)}}n.addGroup(se,r.length/3-se,0)}function K(){let se=r.length/3,le=0;ye(O,le),le+=O.length;for(let he=0,ue=w.length;he<ue;he++){let xe=w[he];ye(xe,le),le+=xe.length}n.addGroup(se,r.length/3-se,1)}function ye(se,le){let he=se.length;for(;--he>=0;){let ue=he,xe=he-1;xe<0&&(xe=se.length-1);for(let re=0,_e=u+_*2;re<_e;re++){let We=I*re,je=I*(re+1),G=le+ue+We,P=le+xe+We,te=le+xe+je,fe=le+ue+je;Be(G,P,te,fe)}}}function ge(se,le,he){l.push(se),l.push(le),l.push(he)}function me(se,le,he){Le(se),Le(le),Le(he);let ue=r.length/3,xe=M.generateTopUV(n,r,ue-3,ue-2,ue-1);V(xe[0]),V(xe[1]),V(xe[2])}function Be(se,le,he,ue){Le(se),Le(le),Le(ue),Le(le),Le(he),Le(ue);let xe=r.length/3,re=M.generateSideWallUV(n,r,xe-6,xe-3,xe-2,xe-1);V(re[0]),V(re[1]),V(re[3]),V(re[1]),V(re[2]),V(re[3])}function Le(se){r.push(l[se*3+0]),r.push(l[se*3+1]),r.push(l[se*3+2])}function V(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return K1(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ol[r.type]().fromJSON(r)),new i(n,e.options)}},Y1={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Fe(s,a),new Fe(o,l),new Fe(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[r*3],f=e[r*3+1],p=e[r*3+2],b=e[s*3],_=e[s*3+1],m=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Fe(a,1-l),new Fe(c,1-h),new Fe(d,1-p),new Fe(b,1-m)]:[new Fe(o,1-l),new Fe(u,1-h),new Fe(f,1-p),new Fe(_,1-m)]}};Mo=class i extends sa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wo=class i extends sa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ai=class i extends dt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],b=[],_=[];for(let m=0;m<u;m++){let M=m*d-a;for(let x=0;x<c;x++){let y=x*h-s;p.push(y,-M,0),b.push(0,0,1),_.push(x/o),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let x=M+c*m,y=M+c*(m+1),T=M+1+c*(m+1),E=M+1+c*m;f.push(x,y,E),f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(b,3)),this.setAttribute("uv",new it(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ei=class i extends dt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new j,d=new j,f=[],p=[],b=[],_=[];for(let m=0;m<=n;m++){let M=[],x=m/n,y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let E=T/t;h.x=-e*Math.cos(r+E*s)*Math.sin(a+x*o),h.y=e*Math.cos(a+x*o),h.z=e*Math.sin(r+E*s)*Math.sin(a+x*o),p.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),_.push(E+y,1-x),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let x=u[m][M+1],y=u[m][M],T=u[m+1][M],E=u[m+1][M+1];(m!==0||a>0)&&f.push(x,y,E),(m!==n-1||l<Math.PI)&&f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(b,3)),this.setAttribute("uv",new it(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bi=class i extends dt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],u=new j,h=new j,d=new j;for(let f=0;f<=n;f++)for(let p=0;p<=r;p++){let b=p/r*s,_=f/n*Math.PI*2;h.x=(e+t*Math.cos(_))*Math.cos(b),h.y=(e+t*Math.cos(_))*Math.sin(b),h.z=t*Math.sin(_),o.push(h.x,h.y,h.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=r;p++){let b=(r+1)*f+p-1,_=(r+1)*(f-1)+p-1,m=(r+1)*(f-1)+p,M=(r+1)*f+p;a.push(b,_,M),a.push(_,m,M)}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},rs=class i extends dt{constructor(e=new mo(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new j,l=new j,c=new Fe,u=new j,h=[],d=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function b(){for(let x=0;x<t;x++)_(x);_(s===!1?t:0),M(),m()}function _(x){u=e.getPointAt(x/t,u);let y=a.normals[x],T=a.binormals[x];for(let E=0;E<=r;E++){let D=E/r*Math.PI*2,C=Math.sin(D),S=-Math.cos(D);l.x=S*y.x+C*T.x,l.y=S*y.y+C*T.y,l.z=S*y.z+C*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=t;x++)for(let y=1;y<=r;y++){let T=(r+1)*(x-1)+(y-1),E=(r+1)*x+(y-1),D=(r+1)*x+y,C=(r+1)*(x-1)+y;p.push(T,E,C),p.push(E,D,C)}}function M(){for(let x=0;x<=t;x++)for(let y=0;y<=r;y++)c.x=x/t,c.y=y/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ol[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ll=class extends cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hl=class extends cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ss=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ul=class extends ss{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xu:s=e,o=2*t-n;break;case vu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:a=e,l=2*n-t;break;case vu:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),b=p*p,_=b*p,m=-d*_+2*d*b-d*p,M=(1+d)*_+(-1.5-2*d)*b+(-.5+d)*p+1,x=(-1-f)*_+(1.5+f)*b+.5*p,y=f*_-f*b;for(let T=0;T!==o;++T)s[T]=m*a[u+T]+M*a[c+T]+x*a[l+T]+y*a[h+T];return s}},fl=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*u;return s}},dl=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gc(t,this.TimeBufferType),this.values=Gc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gc(e.times,Array),values:Gc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case Xc:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return Xc;case this.InterpolantFactoryMethodSmooth:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&J1(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Vc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let b=t[h+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Xc;Pr=class extends ti{constructor(e,t,n){super(e,t,n)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=no;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;pl=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}};pl.prototype.ValueTypeName="color";ml=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}};ml.prototype.ValueTypeName="number";gl=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Si.slerpFlat(s,0,a,c-o,a,c,l);return s}},So=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;Dr=class extends ti{constructor(e,t,n){super(e,t,n)}};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=no;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;_l=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}};_l.prototype.ValueTypeName="vector";Hc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},bl=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ig=new bl,la=class{constructor(e){this.manager=e!==void 0?e:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";Ys=new WeakMap,yl=class extends la{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Hc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Ys.get(a);h===void 0&&(h=[],Ys.set(a,h)),h.push({onLoad:t,onError:r})}return a}let o=Qs("img");function l(){u(),t&&t(this);let h=Ys.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ys.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),Hc.remove(`image:${e}`);let d=Ys.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Ys.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hc.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}},Ao=class extends la{constructor(e){super(e)}load(e,t,n,r){let s=new On,a=new yl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Lr=class extends co{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xl=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ju="\\[\\]\\.:\\/",Z1=new RegExp("["+Ju+"]","g"),Zu="[^"+Ju+"]",$1="[^"+Ju.replace("\\.","")+"]",Q1=/((?:WC+[\/:])*)/.source.replace("WC",Zu),eb=/(WCOD+)?/.source.replace("WCOD",$1),tb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),nb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),ib=new RegExp("^"+Q1+eb+tb+nb+"$"),rb=["material","materials","bones","map"],Ru=class{constructor(e,t,n){let r=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z1,"")}static parseTrackName(e){let t=ib.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);rb.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Ru;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];xM=new Float32Array(1),sm=new Mt,ha=class{constructor(e,t,n=0,r=1/0){this.ray=new Qr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sm),this}intersectObject(e,t=!0,n=[]){return Cu(e,this,n,t),n.sort(am),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Cu(e[r],this,n,t);return n.sort(am),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179")});function Eg(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function fb(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],b=h[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let b=h[f];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}function Xx(i,e,t,n,r,s,a){let o=new rt(0),l=s===!0?0:1,c,u,h=null,d=0,f=null;function p(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function b(x){let y=!1,T=p(x);T===null?m(o,l):T&&T.isColor&&(m(T,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,y){let T=p(y);T&&(T.isCubeTexture||T.mapping===To)?(u===void 0&&(u=new Et(new Cr(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:ls(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hs.copy(y.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(hs)),u.material.toneMapped=Pt.getTransfer(T.colorSpace)!==Bt,(h!==T||d!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Et(new Ai(2,2),new xt({name:"BackgroundMaterial",uniforms:ls(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(T.colorSpace)!==Bt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(hh,Yu(i)),n.buffers.color.setClear(hh.r,hh.g,hh.b,y,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:b,addToRenderList:_,dispose:M}}function Yx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(v,w,B,U,k){let O=!1,F=h(U,B,w);s!==F&&(s=F,c(s.object)),O=f(v,U,B,k),O&&p(v,U,B,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(v,w,B,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,w,B){let U=B.wireframe===!0,k=n[v.id];k===void 0&&(k={},n[v.id]=k);let O=k[w.id];O===void 0&&(O={},k[w.id]=O);let F=O[U];return F===void 0&&(F=d(l()),O[U]=F),F}function d(v){let w=[],B=[],U=[];for(let k=0;k<t;k++)w[k]=0,B[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:B,attributeDivisors:U,object:v,attributes:{},index:null}}function f(v,w,B,U){let k=s.attributes,O=w.attributes,F=0,I=B.getAttributes();for(let R in I)if(I[R].location>=0){let g=k[R],ne=O[R];if(ne===void 0&&(R==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),R==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor)),g===void 0||g.attribute!==ne||ne&&g.data!==ne.data)return!0;F++}return s.attributesNum!==F||s.index!==U}function p(v,w,B,U){let k={},O=w.attributes,F=0,I=B.getAttributes();for(let R in I)if(I[R].location>=0){let g=O[R];g===void 0&&(R==="instanceMatrix"&&v.instanceMatrix&&(g=v.instanceMatrix),R==="instanceColor"&&v.instanceColor&&(g=v.instanceColor));let ne={};ne.attribute=g,g&&g.data&&(ne.data=g.data),k[R]=ne,F++}s.attributes=k,s.attributesNum=F,s.index=U}function b(){let v=s.newAttributes;for(let w=0,B=v.length;w<B;w++)v[w]=0}function _(v){m(v,0)}function m(v,w){let B=s.newAttributes,U=s.enabledAttributes,k=s.attributeDivisors;B[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),k[v]!==w&&(i.vertexAttribDivisor(v,w),k[v]=w)}function M(){let v=s.newAttributes,w=s.enabledAttributes;for(let B=0,U=w.length;B<U;B++)w[B]!==v[B]&&(i.disableVertexAttribArray(B),w[B]=0)}function x(v,w,B,U,k,O,F){F===!0?i.vertexAttribIPointer(v,w,B,k,O):i.vertexAttribPointer(v,w,B,U,k,O)}function y(v,w,B,U){b();let k=U.attributes,O=B.getAttributes(),F=w.defaultAttributeValues;for(let I in O){let R=O[I];if(R.location>=0){let L=k[I];if(L===void 0&&(I==="instanceMatrix"&&v.instanceMatrix&&(L=v.instanceMatrix),I==="instanceColor"&&v.instanceColor&&(L=v.instanceColor)),L!==void 0){let g=L.normalized,ne=L.itemSize,$=e.get(L);if($===void 0)continue;let J=$.buffer,W=$.type,H=$.bytesPerElement,Z=W===i.INT||W===i.UNSIGNED_INT||L.gpuType===Pl;if(L.isInterleavedBufferAttribute){let K=L.data,ye=K.stride,ge=L.offset;if(K.isInstancedInterleavedBuffer){for(let me=0;me<R.locationSize;me++)m(R.location+me,K.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let me=0;me<R.locationSize;me++)_(R.location+me);i.bindBuffer(i.ARRAY_BUFFER,J);for(let me=0;me<R.locationSize;me++)x(R.location+me,ne/R.locationSize,W,g,ye*H,(ge+ne/R.locationSize*me)*H,Z)}else{if(L.isInstancedBufferAttribute){for(let K=0;K<R.locationSize;K++)m(R.location+K,L.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let K=0;K<R.locationSize;K++)_(R.location+K);i.bindBuffer(i.ARRAY_BUFFER,J);for(let K=0;K<R.locationSize;K++)x(R.location+K,ne/R.locationSize,W,g,ne*H,ne/R.locationSize*K*H,Z)}}else if(F!==void 0){let g=F[I];if(g!==void 0)switch(g.length){case 2:i.vertexAttrib2fv(R.location,g);break;case 3:i.vertexAttrib3fv(R.location,g);break;case 4:i.vertexAttrib4fv(R.location,g);break;default:i.vertexAttrib1fv(R.location,g)}}}}M()}function T(){C();for(let v in n){let w=n[v];for(let B in w){let U=w[B];for(let k in U)u(U[k].object),delete U[k];delete w[B]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let B in w){let U=w[B];for(let k in U)u(U[k].object),delete U[k];delete w[B]}delete n[v.id]}function D(v){for(let w in n){let B=n[w];if(B[v.id]===void 0)continue;let U=B[v.id];for(let k in U)u(U[k].object),delete U[k];delete B[v.id]}}function C(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:D,initAttributes:b,enableAttribute:_,disableUnusedAttributes:M}}function Kx(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let p=0;for(let b=0;b<h;b++)p+=u[b]*d[b];t.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(D){return!(D!==li&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let C=D===fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Hi&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Ti&&!C)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:T,maxSamples:E}}function Zx(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Ui,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,b=h.clipIntersection,_=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!_)s?u(null):c();else{let M=s?0:n,x=M*4,y=m.clippingState||null;l.value=y,y=u(p,d,x,f);for(let T=0;T!==x;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let b=h!==null?h.length:0,_=null;if(b!==0){if(_=l.value,p!==!0||_===null){let m=f+b*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(_===null||_.length<m)&&(_=new Float32Array(m));for(let x=0,y=f;x!==b;++x,y+=4)a.copy(h[x]).applyMatrix4(M,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,_}}function $x(i){let e=new WeakMap;function t(a,o){return o===Rl?a.mapping=as:o===Cl&&(a.mapping=os),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Rl||o===Cl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $c(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function ev(i){let e=[],t=[],n=[],r=i,s=i-ga+1+rg.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-ga?l=rg[a-i+ga-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,b=3,_=2,m=1,M=new Float32Array(b*p*f),x=new Float32Array(_*p*f),y=new Float32Array(m*p*f);for(let E=0;E<f;E++){let D=E%3*2/3-1,C=E>2?0:-1,S=[D,C,0,D+2/3,C,0,D+2/3,C+1,0,D,C,0,D+2/3,C+1,0,D,C+1,0];M.set(S,b*p*E),x.set(d,_*p*E);let v=[E,E,E,E,E,E];y.set(v,m*p*E)}let T=new dt;T.setAttribute("position",new Dt(M,b)),T.setAttribute("uv",new Dt(x,_)),T.setAttribute("faceIndex",new Dt(y,m)),e.push(T),r>ga&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function og(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uh(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function tv(i,e,t){let n=new Float32Array(ds),r=new j(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mf(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function cg(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function lg(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function mf(){return`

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
	`}function nv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Rl||l===Cl,u=l===as||l===os;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new dh(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new dh(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function iv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&$r("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function rv(i,e,t,n){let r={},s=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,p=h.attributes.position,b=0;if(f!==null){let M=f.array;b=f.version;for(let x=0,y=M.length;x<y;x+=3){let T=M[x+0],E=M[x+1],D=M[x+2];d.push(T,E,E,D,D,T)}}else if(p!==void 0){let M=p.array;b=p.version;for(let x=0,y=M.length/3-1;x<y;x+=3){let T=x+0,E=x+1,D=x+2;d.push(T,E,E,D,D,T)}}else return;let _=new(Xu(d)?oo:ao)(d,1);_.version=b;let m=s.get(h);m&&e.remove(m),s.set(h,_)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function sv(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,d*a,p),t.update(f,n,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];t.update(_,n,1)}function h(d,f,p,b){if(p===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],b[m]);else{_.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,b,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*b[M];t.update(m,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function av(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ov(i,e,t){let n=new WeakMap,r=new Qt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let S=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],x=0;f===!0&&(x=1),p===!0&&(x=2),b===!0&&(x=3);let y=o.attributes.position.count*x,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*h),D=new so(E,y,T,h);D.type=Ti,D.needsUpdate=!0;let C=x*4;for(let v=0;v<h;v++){let w=_[v],B=m[v],U=M[v],k=y*T*4*v;for(let O=0;O<w.count;O++){let F=O*C;f===!0&&(r.fromBufferAttribute(w,O),E[k+F+0]=r.x,E[k+F+1]=r.y,E[k+F+2]=r.z,E[k+F+3]=0),p===!0&&(r.fromBufferAttribute(B,O),E[k+F+4]=r.x,E[k+F+5]=r.y,E[k+F+6]=r.z,E[k+F+7]=0),b===!0&&(r.fromBufferAttribute(U,O),E[k+F+8]=r.x,E[k+F+9]=r.y,E[k+F+10]=r.z,E[k+F+11]=U.itemSize===4?r.w:1)}}d={count:h,texture:D,size:new Fe(y,T)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function cv(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}function ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ug[r];if(s===void 0&&(s=new Float32Array(r),ug[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gh(i,e){let t=fg[e];t===void 0&&(t=new Int32Array(e),fg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;mg.set(n),i.uniformMatrix2fv(this.addr,!1,mg),gn(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;pg.set(n),i.uniformMatrix3fv(this.addr,!1,pg),gn(t,n)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;dg.set(n),i.uniformMatrix4fv(this.addr,!1,dg),gn(t,n)}}function gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function Sv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(hg.compareFunction=Wu,s=hg):s=Rg,t.setTexture2D(e||s,r)}function Av(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ig,r)}function Tv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Pg,r)}function Ev(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Cg,r)}function Rv(i){switch(i){case 5126:return lv;case 35664:return hv;case 35665:return uv;case 35666:return fv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return _v;case 35668:case 35672:return bv;case 35669:case 35673:return yv;case 5125:return xv;case 36294:return vv;case 36295:return Mv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Ev}}function Cv(i,e){i.uniform1fv(this.addr,e)}function Iv(i,e){let t=ba(e,this.size,2);i.uniform2fv(this.addr,t)}function Pv(i,e){let t=ba(e,this.size,3);i.uniform3fv(this.addr,t)}function Dv(i,e){let t=ba(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){let t=ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fv(i,e){let t=ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Uv(i,e){let t=ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kv(i,e){i.uniform1iv(this.addr,e)}function Nv(i,e){i.uniform2iv(this.addr,e)}function zv(i,e){i.uniform3iv(this.addr,e)}function Ov(i,e){i.uniform4iv(this.addr,e)}function Bv(i,e){i.uniform1uiv(this.addr,e)}function Gv(i,e){i.uniform2uiv(this.addr,e)}function Vv(i,e){i.uniform3uiv(this.addr,e)}function Hv(i,e){i.uniform4uiv(this.addr,e)}function Wv(i,e,t){let n=this.cache,r=e.length,s=gh(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Rg,s[a])}function jv(i,e,t){let n=this.cache,r=e.length,s=gh(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ig,s[a])}function qv(i,e,t){let n=this.cache,r=e.length,s=gh(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Pg,s[a])}function Xv(i,e,t){let n=this.cache,r=e.length,s=gh(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Cg,s[a])}function Yv(i){switch(i){case 5126:return Cv;case 35664:return Iv;case 35665:return Pv;case 35666:return Dv;case 35674:return Lv;case 35675:return Fv;case 35676:return Uv;case 5124:case 35670:return kv;case 35667:case 35671:return Nv;case 35668:case 35672:return zv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return Gv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Xv}}function gg(i,e){i.seq.push(e),i.map[e.id]=e}function Kv(i,e,t){let n=i.name,r=n.length;for(af.lastIndex=0;;){let s=af.exec(n),a=af.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){gg(t,c===void 0?new of(o,i,e):new cf(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new lf(o),gg(t,h)),t=h}}}function _g(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function $v(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Qv(i){Pt._getMatrix(bg,Pt.workingColorSpace,i);let e=`mat3( ${bg.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case io:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+$v(i.getShaderSource(e),o)}else return s}function e2(i,e){let t=Qv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t2(i,e){let t;switch(e){case Im:t="Linear";break;case Pm:t="Reinhard";break;case Dm:t="Cineon";break;case Lm:t="ACESFilmic";break;case Um:t="AgX";break;case km:t="Neutral";break;case Fm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function n2(){Pt.getLuminanceCoefficients(fh);let i=fh.x.toFixed(4),e=fh.y.toFixed(4),t=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function r2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fo(i){return i!==""}function xg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function hf(i){return i.replace(a2,c2)}function c2(i,e){let t=pt[e];if(t===void 0){let n=o2.get(e);if(n!==void 0)t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hf(t)}function Mg(i){return i.replace(l2,h2)}function h2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function u2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function f2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case os:e="ENVMAP_TYPE_CUBE";break;case To:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:e="ENVMAP_MODE_REFRACTION";break}return e}function p2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fu:e="ENVMAP_BLENDING_MULTIPLY";break;case Rm:e="ENVMAP_BLENDING_MIX";break;case Cm:e="ENVMAP_BLENDING_ADD";break}return e}function m2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function g2(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=u2(t),c=f2(t),u=d2(t),h=p2(t),d=m2(t),f=i2(t),p=r2(s),b=r.createProgram(),_,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fo).join(`
`),m.length>0&&(m+=`
`)):(_=[wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),m=[wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?pt.tonemapping_pars_fragment:"",t.toneMapping!==dr?t2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,e2("linearToOutputTexel",t.outputColorSpace),n2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),a=hf(a),a=xg(a,t),a=vg(a,t),o=hf(o),o=xg(o,t),o=vg(o,t),a=Mg(a),o=Mg(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=M+_+a,y=M+m+o,T=_g(r,r.VERTEX_SHADER,x),E=_g(r,r.FRAGMENT_SHADER,y);r.attachShader(b,T),r.attachShader(b,E),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function D(w){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(b)||"",U=r.getShaderInfoLog(T)||"",k=r.getShaderInfoLog(E)||"",O=B.trim(),F=U.trim(),I=k.trim(),R=!0,L=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,T,E);else{let g=yg(r,T,"vertex"),ne=yg(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+g+`
`+ne)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||I==="")&&(L=!1);L&&(w.diagnostics={runnable:R,programLog:O,vertexShader:{log:F,prefix:_},fragmentShader:{log:I,prefix:m}})}r.deleteShader(T),r.deleteShader(E),C=new _a(r,b),S=s2(r,b)}let C;this.getUniforms=function(){return C===void 0&&D(this),C};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(b,Jv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=E,this}function b2(i,e,t,n,r,s,a){let o=new ta,l=new uf,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(S){return c.add(S),S===0?"uv":`uv${S}`}function _(S,v,w,B,U){let k=B.fog,O=U.geometry,F=S.isMeshStandardMaterial?B.environment:null,I=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),R=I&&I.mapping===To?I.image.height:null,L=p[S.type];S.precision!==null&&(f=r.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let g=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ne=g!==void 0?g.length:0,$=0;O.morphAttributes.position!==void 0&&($=1),O.morphAttributes.normal!==void 0&&($=2),O.morphAttributes.color!==void 0&&($=3);let J,W,H,Z;if(L){let Ct=Wi[L];J=Ct.vertexShader,W=Ct.fragmentShader}else J=S.vertexShader,W=S.fragmentShader,l.update(S),H=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);let K=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),ge=U.isInstancedMesh===!0,me=U.isBatchedMesh===!0,Be=!!S.map,Le=!!S.matcap,V=!!I,se=!!S.aoMap,le=!!S.lightMap,he=!!S.bumpMap,ue=!!S.normalMap,xe=!!S.displacementMap,re=!!S.emissiveMap,_e=!!S.metalnessMap,We=!!S.roughnessMap,je=S.anisotropy>0,G=S.clearcoat>0,P=S.dispersion>0,te=S.iridescence>0,fe=S.sheen>0,ve=S.transmission>0,de=je&&!!S.anisotropyMap,Ge=G&&!!S.clearcoatMap,Ae=G&&!!S.clearcoatNormalMap,Pe=G&&!!S.clearcoatRoughnessMap,Je=te&&!!S.iridescenceMap,Te=te&&!!S.iridescenceThicknessMap,Oe=fe&&!!S.sheenColorMap,nt=fe&&!!S.sheenRoughnessMap,Ze=!!S.specularMap,ke=!!S.specularColorMap,ht=!!S.specularIntensityMap,X=ve&&!!S.transmissionMap,Re=ve&&!!S.thicknessMap,Ie=!!S.gradientMap,He=!!S.alphaMap,Se=S.alphaTest>0,be=!!S.alphaHash,Ye=!!S.extensions,ot=dr;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Ot={shaderID:L,shaderType:S.type,shaderName:S.name,vertexShader:J,fragmentShader:W,defines:S.defines,customVertexShaderID:H,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:me,batchingColor:me&&U._colorsTexture!==null,instancing:ge,instancingColor:ge&&U.instanceColor!==null,instancingMorph:ge&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Zr,alphaToCoverage:!!S.alphaToCoverage,map:Be,matcap:Le,envMap:V,envMapMode:V&&I.mapping,envMapCubeUVHeight:R,aoMap:se,lightMap:le,bumpMap:he,normalMap:ue,displacementMap:d&&xe,emissiveMap:re,normalMapObjectSpace:ue&&S.normalMapType===Gm,normalMapTangentSpace:ue&&S.normalMapType===Bm,metalnessMap:_e,roughnessMap:We,anisotropy:je,anisotropyMap:de,clearcoat:G,clearcoatMap:Ge,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Pe,dispersion:P,iridescence:te,iridescenceMap:Je,iridescenceThicknessMap:Te,sheen:fe,sheenColorMap:Oe,sheenRoughnessMap:nt,specularMap:Ze,specularColorMap:ke,specularIntensityMap:ht,transmission:ve,transmissionMap:X,thicknessMap:Re,gradientMap:Ie,opaque:S.transparent===!1&&S.blending===Kr&&S.alphaToCoverage===!1,alphaMap:He,alphaTest:Se,alphaHash:be,combine:S.combine,mapUv:Be&&b(S.map.channel),aoMapUv:se&&b(S.aoMap.channel),lightMapUv:le&&b(S.lightMap.channel),bumpMapUv:he&&b(S.bumpMap.channel),normalMapUv:ue&&b(S.normalMap.channel),displacementMapUv:xe&&b(S.displacementMap.channel),emissiveMapUv:re&&b(S.emissiveMap.channel),metalnessMapUv:_e&&b(S.metalnessMap.channel),roughnessMapUv:We&&b(S.roughnessMap.channel),anisotropyMapUv:de&&b(S.anisotropyMap.channel),clearcoatMapUv:Ge&&b(S.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&b(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&b(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&b(S.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&b(S.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&b(S.sheenColorMap.channel),sheenRoughnessMapUv:nt&&b(S.sheenRoughnessMap.channel),specularMapUv:Ze&&b(S.specularMap.channel),specularColorMapUv:ke&&b(S.specularColorMap.channel),specularIntensityMapUv:ht&&b(S.specularIntensityMap.channel),transmissionMapUv:X&&b(S.transmissionMap.channel),thicknessMapUv:Re&&b(S.thicknessMap.channel),alphaMapUv:He&&b(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ue||je),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Be||He),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:$,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Be&&S.map.isVideoTexture===!0&&Pt.getTransfer(S.map.colorSpace)===Bt,decodeVideoTextureEmissive:re&&S.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(S.emissiveMap.colorSpace)===Bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Kt,flipSided:S.side===An,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ye&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&S.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function m(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let w in S.defines)v.push(w),v.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(M(v,S),x(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function M(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function x(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let v=p[S.type],w;if(v){let B=Wi[v];w=$m.clone(B.uniforms)}else w=S.uniforms;return w}function T(S,v){let w;for(let B=0,U=u.length;B<U;B++){let k=u[B];if(k.cacheKey===v){w=k,++w.usedTimes;break}}return w===void 0&&(w=new g2(i,v,S,s),u.push(w)),w}function E(S){if(--S.usedTimes===0){let v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function D(S){l.remove(S)}function C(){l.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:y,acquireProgram:T,releaseProgram:E,releaseShaderCache:D,programs:u,dispose:C}}function y2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function x2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ag(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,d,f,p,b,_){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:b,group:_},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=b,m.group=_),e++,m}function o(h,d,f,p,b,_){let m=a(h,d,f,p,b,_);f.transmission>0?n.push(m):f.transparent===!0?r.push(m):t.push(m)}function l(h,d,f,p,b,_){let m=a(h,d,f,p,b,_);f.transmission>0?n.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||x2),n.length>1&&n.sort(d||Sg),r.length>1&&r.sort(d||Sg)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function v2(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Ag,i.set(n,[a])):r>=s.length?(a=new Ag,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function M2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new rt};break;case"SpotLight":t={position:new j,direction:new j,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function w2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function A2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function T2(i){let e=new M2,t=w2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);let r=new j,s=new Mt,a=new Mt;function o(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,b=0,_=0,m=0,M=0,x=0,y=0,T=0,E=0,D=0;c.sort(A2);for(let S=0,v=c.length;S<v;S++){let w=c[S],B=w.color,U=w.intensity,k=w.distance,O=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=B.r*U,h+=B.g*U,d+=B.b*U;else if(w.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(w.sh.coefficients[F],U);D++}else if(w.isDirectionalLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let I=w.shadow,R=t.get(w);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,n.directionalShadow[f]=R,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=w.shadow.matrix,M++}n.directional[f]=F,f++}else if(w.isSpotLight){let F=e.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(B).multiplyScalar(U),F.distance=k,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,n.spot[b]=F;let I=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,I.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[b]=I.matrix,w.castShadow){let R=t.get(w);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,n.spotShadow[b]=R,n.spotShadowMap[b]=O,y++}b++}else if(w.isRectAreaLight){let F=e.get(w);F.color.copy(B).multiplyScalar(U),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),n.rectArea[_]=F,_++}else if(w.isPointLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let I=w.shadow,R=t.get(w);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,R.shadowCameraNear=I.camera.near,R.shadowCameraFar=I.camera.far,n.pointShadow[p]=R,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=w.shadow.matrix,x++}n.point[p]=F,p++}else if(w.isHemisphereLight){let F=e.get(w);F.skyColor.copy(w.color).multiplyScalar(U),F.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[m]=F,m++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==b||C.rectAreaLength!==_||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=_,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=D,C.directionalLength=f,C.pointLength=p,C.spotLength=b,C.rectAreaLength=_,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=D,n.version=S2++)}function l(c,u){let h=0,d=0,f=0,p=0,b=0,_=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let x=c[m];if(x.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(_),h++}else if(x.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(_),f++}else if(x.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),a.identity(),s.copy(x.matrixWorld),s.premultiply(_),a.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(x.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),d++}else if(x.isHemisphereLight){let y=n.hemi[b];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(_),b++}}}return{setup:o,setupView:l,state:n}}function Tg(i){let e=new T2(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function E2(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Tg(i),e.set(r,[o])):s>=a.length?(o=new Tg(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function I2(i,e,t){let n=new ho,r=new Fe,s=new Fe,a=new Qt,o=new ll({depthPacking:Om}),l=new hl,c={},u=t.maxTextureSize,h={[ar]:An,[An]:ar,[Kt]:Kt},d=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:R2,fragmentShader:C2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Et(p,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let m=this.type;this.render=function(E,D,C){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),B=i.state;B.setBlending(fr),B.buffers.depth.getReversed()?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=m!==Gi&&this.type===Gi,k=m===Gi&&this.type!==Gi;for(let O=0,F=E.length;O<F;O++){let I=E[O],R=I.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);let L=R.getFrameExtents();if(r.multiply(L),s.copy(R.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/L.x),r.x=s.x*L.x,R.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/L.y),r.y=s.y*L.y,R.mapSize.y=s.y)),R.map===null||U===!0||k===!0){let ne=this.type!==Gi?{minFilter:Wn,magFilter:Wn}:{};R.map!==null&&R.map.dispose(),R.map=new Ln(r.x,r.y,ne),R.map.texture.name=I.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let g=R.getViewportCount();for(let ne=0;ne<g;ne++){let $=R.getViewport(ne);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),B.viewport(a),R.updateMatrices(I,ne),n=R.getFrustum(),y(D,C,R.camera,I,this.type)}R.isPointLightShadow!==!0&&this.type===Gi&&M(R,C),R.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(S,v,w)};function M(E,D){let C=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ln(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(D,null,C,d,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(D,null,C,f,b,null)}function x(E,D,C,S){let v=null,w=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)v=w;else if(v=C.isPointLight===!0?l:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let B=v.uuid,U=D.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let O=k[U];O===void 0&&(O=v.clone(),k[U]=O,D.addEventListener("dispose",T)),v=O}if(v.visible=D.visible,v.wireframe=D.wireframe,S===Gi?v.side=D.shadowSide!==null?D.shadowSide:D.side:v.side=D.shadowSide!==null?D.shadowSide:h[D.side],v.alphaMap=D.alphaMap,v.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,v.map=D.map,v.clipShadows=D.clipShadows,v.clippingPlanes=D.clippingPlanes,v.clipIntersection=D.clipIntersection,v.displacementMap=D.displacementMap,v.displacementScale=D.displacementScale,v.displacementBias=D.displacementBias,v.wireframeLinewidth=D.wireframeLinewidth,v.linewidth=D.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=i.properties.get(v);B.light=C}return v}function y(E,D,C,S,v){if(E.visible===!1)return;if(E.layers.test(D.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Gi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let U=e.update(E),k=E.material;if(Array.isArray(k)){let O=U.groups;for(let F=0,I=O.length;F<I;F++){let R=O[F],L=k[R.materialIndex];if(L&&L.visible){let g=x(E,L,S,v);E.onBeforeShadow(i,E,D,C,U,g,R),i.renderBufferDirect(C,null,U,g,E,R),E.onAfterShadow(i,E,D,C,U,g,R)}}}else if(k.visible){let O=x(E,k,S,v);E.onBeforeShadow(i,E,D,C,U,O,null),i.renderBufferDirect(C,null,U,O,E,null),E.onAfterShadow(i,E,D,C,U,O,null)}}let B=E.children;for(let U=0,k=B.length;U<k;U++)y(B[U],D,C,S,v)}function T(E){E.target.removeEventListener("dispose",T);for(let C in c){let S=c[C],v=E.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}function D2(i,e){function t(){let X=!1,Re=new Qt,Ie=null,He=new Qt(0,0,0,0);return{setMask:function(Se){Ie!==Se&&!X&&(i.colorMask(Se,Se,Se,Se),Ie=Se)},setLocked:function(Se){X=Se},setClear:function(Se,be,Ye,ot,Ot){Ot===!0&&(Se*=ot,be*=ot,Ye*=ot),Re.set(Se,be,Ye,ot),He.equals(Re)===!1&&(i.clearColor(Se,be,Ye,ot),He.copy(Re))},reset:function(){X=!1,Ie=null,He.set(-1,0,0,0)}}}function n(){let X=!1,Re=!1,Ie=null,He=null,Se=null;return{setReversed:function(be){if(Re!==be){let Ye=e.get("EXT_clip_control");be?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Re=be;let ot=Se;Se=null,this.setClear(ot)}},getReversed:function(){return Re},setTest:function(be){be?K(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(be){Ie!==be&&!X&&(i.depthMask(be),Ie=be)},setFunc:function(be){if(Re&&(be=P2[be]),He!==be){switch(be){case vl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}He=be}},setLocked:function(be){X=be},setClear:function(be){Se!==be&&(Re&&(be=1-be),i.clearDepth(be),Se=be)},reset:function(){X=!1,Ie=null,He=null,Se=null,Re=!1}}}function r(){let X=!1,Re=null,Ie=null,He=null,Se=null,be=null,Ye=null,ot=null,Ot=null;return{setTest:function(Ct){X||(Ct?K(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Ct){Re!==Ct&&!X&&(i.stencilMask(Ct),Re=Ct)},setFunc:function(Ct,ri,Xn){(Ie!==Ct||He!==ri||Se!==Xn)&&(i.stencilFunc(Ct,ri,Xn),Ie=Ct,He=ri,Se=Xn)},setOp:function(Ct,ri,Xn){(be!==Ct||Ye!==ri||ot!==Xn)&&(i.stencilOp(Ct,ri,Xn),be=Ct,Ye=ri,ot=Xn)},setLocked:function(Ct){X=Ct},setClear:function(Ct){Ot!==Ct&&(i.clearStencil(Ct),Ot=Ct)},reset:function(){X=!1,Re=null,Ie=null,He=null,Se=null,be=null,Ye=null,ot=null,Ot=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],p=null,b=!1,_=null,m=null,M=null,x=null,y=null,T=null,E=null,D=new rt(0,0,0),C=0,S=!1,v=null,w=null,B=null,U=null,k=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,I=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(R)[1]),F=I>=1):R.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),F=I>=2);let L=null,g={},ne=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),J=new Qt().fromArray(ne),W=new Qt().fromArray($);function H(X,Re,Ie,He){let Se=new Uint8Array(4),be=i.createTexture();i.bindTexture(X,be),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<Ie;Ye++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,He,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(Re+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return be}let Z={};Z[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Jr),he(!1),ue(Iu),K(i.CULL_FACE),se(fr);function K(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function ye(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function ge(X,Re){return h[X]!==Re?(i.bindFramebuffer(X,Re),h[X]=Re,X===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Re),X===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function me(X,Re){let Ie=f,He=!1;if(X){Ie=d.get(Re),Ie===void 0&&(Ie=[],d.set(Re,Ie));let Se=X.textures;if(Ie.length!==Se.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ye=Se.length;be<Ye;be++)Ie[be]=i.COLOR_ATTACHMENT0+be;Ie.length=Se.length,He=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,He=!0);He&&i.drawBuffers(Ie)}function Be(X){return p!==X?(i.useProgram(X),p=X,!0):!1}let Le={[Er]:i.FUNC_ADD,[um]:i.FUNC_SUBTRACT,[fm]:i.FUNC_REVERSE_SUBTRACT};Le[dm]=i.MIN,Le[pm]=i.MAX;let V={[mm]:i.ZERO,[gm]:i.ONE,[_m]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[wm]:i.SRC_ALPHA_SATURATE,[vm]:i.DST_COLOR,[ym]:i.DST_ALPHA,[bm]:i.ONE_MINUS_SRC_COLOR,[jc]:i.ONE_MINUS_SRC_ALPHA,[Mm]:i.ONE_MINUS_DST_COLOR,[xm]:i.ONE_MINUS_DST_ALPHA,[Sm]:i.CONSTANT_COLOR,[Am]:i.ONE_MINUS_CONSTANT_COLOR,[Tm]:i.CONSTANT_ALPHA,[Em]:i.ONE_MINUS_CONSTANT_ALPHA};function se(X,Re,Ie,He,Se,be,Ye,ot,Ot,Ct){if(X===fr){b===!0&&(ye(i.BLEND),b=!1);return}if(b===!1&&(K(i.BLEND),b=!0),X!==hm){if(X!==_||Ct!==S){if((m!==Er||y!==Er)&&(i.blendEquation(i.FUNC_ADD),m=Er,y=Er),Ct)switch(X){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.ONE,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Du:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,x=null,T=null,E=null,D.set(0,0,0),C=0,_=X,S=Ct}return}Se=Se||Re,be=be||Ie,Ye=Ye||He,(Re!==m||Se!==y)&&(i.blendEquationSeparate(Le[Re],Le[Se]),m=Re,y=Se),(Ie!==M||He!==x||be!==T||Ye!==E)&&(i.blendFuncSeparate(V[Ie],V[He],V[be],V[Ye]),M=Ie,x=He,T=be,E=Ye),(ot.equals(D)===!1||Ot!==C)&&(i.blendColor(ot.r,ot.g,ot.b,Ot),D.copy(ot),C=Ot),_=X,S=!1}function le(X,Re){X.side===Kt?ye(i.CULL_FACE):K(i.CULL_FACE);let Ie=X.side===An;Re&&(Ie=!Ie),he(Ie),X.blending===Kr&&X.transparent===!1?se(fr):se(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),s.setMask(X.colorWrite);let He=X.stencilWrite;o.setTest(He),He&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),re(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(X){v!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),v=X)}function ue(X){X!==om?(K(i.CULL_FACE),X!==w&&(X===Iu?i.cullFace(i.BACK):X===cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),w=X}function xe(X){X!==B&&(F&&i.lineWidth(X),B=X)}function re(X,Re,Ie){X?(K(i.POLYGON_OFFSET_FILL),(U!==Re||k!==Ie)&&(i.polygonOffset(Re,Ie),U=Re,k=Ie)):ye(i.POLYGON_OFFSET_FILL)}function _e(X){X?K(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function We(X){X===void 0&&(X=i.TEXTURE0+O-1),L!==X&&(i.activeTexture(X),L=X)}function je(X,Re,Ie){Ie===void 0&&(L===null?Ie=i.TEXTURE0+O-1:Ie=L);let He=g[Ie];He===void 0&&(He={type:void 0,texture:void 0},g[Ie]=He),(He.type!==X||He.texture!==Re)&&(L!==Ie&&(i.activeTexture(Ie),L=Ie),i.bindTexture(X,Re||Z[X]),He.type=X,He.texture=Re)}function G(){let X=g[L];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ae(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Je(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(X){J.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),J.copy(X))}function nt(X){W.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),W.copy(X))}function Ze(X,Re){let Ie=c.get(Re);Ie===void 0&&(Ie=new WeakMap,c.set(Re,Ie));let He=Ie.get(X);He===void 0&&(He=i.getUniformBlockIndex(Re,X.name),Ie.set(X,He))}function ke(X,Re){let He=c.get(Re).get(X);l.get(Re)!==He&&(i.uniformBlockBinding(Re,He,X.__bindingPointIndex),l.set(Re,He))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},L=null,g={},h={},d=new WeakMap,f=[],p=null,b=!1,_=null,m=null,M=null,x=null,y=null,T=null,E=null,D=new rt(0,0,0),C=0,S=!1,v=null,w=null,B=null,U=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:ye,bindFramebuffer:ge,drawBuffers:me,useProgram:Be,setBlending:se,setMaterial:le,setFlipSided:he,setCullFace:ue,setLineWidth:xe,setPolygonOffset:re,setScissorTest:_e,activeTexture:We,bindTexture:je,unbindTexture:G,compressedTexImage2D:P,compressedTexImage3D:te,texImage2D:Je,texImage3D:Te,updateUBOMapping:Ze,uniformBlockBinding:ke,texStorage2D:Ae,texStorage3D:Pe,texSubImage2D:fe,texSubImage3D:ve,compressedTexSubImage2D:de,compressedTexSubImage3D:Ge,scissor:Oe,viewport:nt,reset:ht}}function L2(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(G,P){return f?new OffscreenCanvas(G,P):Qs("canvas")}function b(G,P,te){let fe=1,ve=je(G);if((ve.width>te||ve.height>te)&&(fe=te/Math.max(ve.width,ve.height)),fe<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let de=Math.floor(fe*ve.width),Ge=Math.floor(fe*ve.height);h===void 0&&(h=p(de,Ge));let Ae=P?p(de,Ge):h;return Ae.width=de,Ae.height=Ge,Ae.getContext("2d").drawImage(G,0,0,de,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+de+"x"+Ge+")."),Ae}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),G;return G}function _(G){return G.generateMipmaps}function m(G){i.generateMipmap(G)}function M(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(G,P,te,fe,ve=!1){if(G!==null){if(i[G]!==void 0)return i[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let de=P;if(P===i.RED&&(te===i.FLOAT&&(de=i.R32F),te===i.HALF_FLOAT&&(de=i.R16F),te===i.UNSIGNED_BYTE&&(de=i.R8)),P===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(de=i.R8UI),te===i.UNSIGNED_SHORT&&(de=i.R16UI),te===i.UNSIGNED_INT&&(de=i.R32UI),te===i.BYTE&&(de=i.R8I),te===i.SHORT&&(de=i.R16I),te===i.INT&&(de=i.R32I)),P===i.RG&&(te===i.FLOAT&&(de=i.RG32F),te===i.HALF_FLOAT&&(de=i.RG16F),te===i.UNSIGNED_BYTE&&(de=i.RG8)),P===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(de=i.RG8UI),te===i.UNSIGNED_SHORT&&(de=i.RG16UI),te===i.UNSIGNED_INT&&(de=i.RG32UI),te===i.BYTE&&(de=i.RG8I),te===i.SHORT&&(de=i.RG16I),te===i.INT&&(de=i.RG32I)),P===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(de=i.RGB8UI),te===i.UNSIGNED_SHORT&&(de=i.RGB16UI),te===i.UNSIGNED_INT&&(de=i.RGB32UI),te===i.BYTE&&(de=i.RGB8I),te===i.SHORT&&(de=i.RGB16I),te===i.INT&&(de=i.RGB32I)),P===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),te===i.UNSIGNED_INT&&(de=i.RGBA32UI),te===i.BYTE&&(de=i.RGBA8I),te===i.SHORT&&(de=i.RGBA16I),te===i.INT&&(de=i.RGBA32I)),P===i.RGB&&te===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),P===i.RGBA){let Ge=ve?io:Pt.getTransfer(fe);te===i.FLOAT&&(de=i.RGBA32F),te===i.HALF_FLOAT&&(de=i.RGBA16F),te===i.UNSIGNED_BYTE&&(de=Ge===Bt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function y(G,P){let te;return G?P===null||P===ci||P===da?te=i.DEPTH24_STENCIL8:P===Ti?te=i.DEPTH32F_STENCIL8:P===ua&&(te=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ci||P===da?te=i.DEPTH_COMPONENT24:P===Ti?te=i.DEPTH_COMPONENT32F:P===ua&&(te=i.DEPTH_COMPONENT16),te}function T(G,P){return _(G)===!0||G.isFramebufferTexture&&G.minFilter!==Wn&&G.minFilter!==$n?Math.log2(Math.max(P.width,P.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?P.mipmaps.length:1}function E(G){let P=G.target;P.removeEventListener("dispose",E),C(P),P.isVideoTexture&&u.delete(P)}function D(G){let P=G.target;P.removeEventListener("dispose",D),v(P)}function C(G){let P=n.get(G);if(P.__webglInit===void 0)return;let te=G.source,fe=d.get(te);if(fe){let ve=fe[P.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&S(G),Object.keys(fe).length===0&&d.delete(te)}n.remove(G)}function S(G){let P=n.get(G);i.deleteTexture(P.__webglTexture);let te=G.source,fe=d.get(te);delete fe[P.__cacheKey],a.memory.textures--}function v(G){let P=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(P.__webglFramebuffer[fe]))for(let ve=0;ve<P.__webglFramebuffer[fe].length;ve++)i.deleteFramebuffer(P.__webglFramebuffer[fe][ve]);else i.deleteFramebuffer(P.__webglFramebuffer[fe]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[fe])}else{if(Array.isArray(P.__webglFramebuffer))for(let fe=0;fe<P.__webglFramebuffer.length;fe++)i.deleteFramebuffer(P.__webglFramebuffer[fe]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let fe=0;fe<P.__webglColorRenderbuffer.length;fe++)P.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[fe]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let te=G.textures;for(let fe=0,ve=te.length;fe<ve;fe++){let de=n.get(te[fe]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(te[fe])}n.remove(G)}let w=0;function B(){w=0}function U(){let G=w;return G>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+r.maxTextures),w+=1,G}function k(G){let P=[];return P.push(G.wrapS),P.push(G.wrapT),P.push(G.wrapR||0),P.push(G.magFilter),P.push(G.minFilter),P.push(G.anisotropy),P.push(G.internalFormat),P.push(G.format),P.push(G.type),P.push(G.generateMipmaps),P.push(G.premultiplyAlpha),P.push(G.flipY),P.push(G.unpackAlignment),P.push(G.colorSpace),P.join()}function O(G,P){let te=n.get(G);if(G.isVideoTexture&&_e(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&te.__version!==G.version){let fe=G.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(te,G,P);return}}else G.isExternalTexture&&(te.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+P)}function F(G,P){let te=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&te.__version!==G.version){Z(te,G,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+P)}function I(G,P){let te=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&te.__version!==G.version){Z(te,G,P);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+P)}function R(G,P){let te=n.get(G);if(G.version>0&&te.__version!==G.version){K(te,G,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+P)}let L={[Rr]:i.REPEAT,[Tr]:i.CLAMP_TO_EDGE,[qc]:i.MIRRORED_REPEAT},g={[Wn]:i.NEAREST,[Nm]:i.NEAREST_MIPMAP_NEAREST,[Eo]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},ne={[Vm]:i.NEVER,[Ym]:i.ALWAYS,[Hm]:i.LESS,[Wu]:i.LEQUAL,[Wm]:i.EQUAL,[Xm]:i.GEQUAL,[jm]:i.GREATER,[qm]:i.NOTEQUAL};function $(G,P){if(P.type===Ti&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===$n||P.magFilter===Il||P.magFilter===Eo||P.magFilter===Vi||P.minFilter===$n||P.minFilter===Il||P.minFilter===Eo||P.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,L[P.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,L[P.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,L[P.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,g[P.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,g[P.minFilter]),P.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,ne[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Wn||P.minFilter!==Eo&&P.minFilter!==Vi||P.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(G,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function J(G,P){let te=!1;G.__webglInit===void 0&&(G.__webglInit=!0,P.addEventListener("dispose",E));let fe=P.source,ve=d.get(fe);ve===void 0&&(ve={},d.set(fe,ve));let de=k(P);if(de!==G.__cacheKey){ve[de]===void 0&&(ve[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),ve[de].usedTimes++;let Ge=ve[G.__cacheKey];Ge!==void 0&&(ve[G.__cacheKey].usedTimes--,Ge.usedTimes===0&&S(P)),G.__cacheKey=de,G.__webglTexture=ve[de].texture}return te}function W(G,P,te){return Math.floor(Math.floor(G/te)/P)}function H(G,P,te,fe){let de=G.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,te,fe,P.data);else{de.sort((Te,Oe)=>Te.start-Oe.start);let Ge=0;for(let Te=1;Te<de.length;Te++){let Oe=de[Ge],nt=de[Te],Ze=Oe.start+Oe.count,ke=W(nt.start,P.width,4),ht=W(Oe.start,P.width,4);nt.start<=Ze+1&&ke===ht&&W(nt.start+nt.count-1,P.width,4)===ke?Oe.count=Math.max(Oe.count,nt.start+nt.count-Oe.start):(++Ge,de[Ge]=nt)}de.length=Ge+1;let Ae=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),Je=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let Te=0,Oe=de.length;Te<Oe;Te++){let nt=de[Te],Ze=Math.floor(nt.start/4),ke=Math.ceil(nt.count/4),ht=Ze%P.width,X=Math.floor(Ze/P.width),Re=ke,Ie=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,ht,X,Re,Ie,te,fe,P.data)}G.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Je)}}function Z(G,P,te){let fe=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(fe=i.TEXTURE_3D);let ve=J(G,P),de=P.source;t.bindTexture(fe,G.__webglTexture,i.TEXTURE0+te);let Ge=n.get(de);if(de.version!==Ge.__version||ve===!0){t.activeTexture(i.TEXTURE0+te);let Ae=Pt.getPrimaries(Pt.workingColorSpace),Pe=P.colorSpace===Tn?null:Pt.getPrimaries(P.colorSpace),Je=P.colorSpace===Tn||Ae===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let Te=b(P.image,!1,r.maxTextureSize);Te=We(P,Te);let Oe=s.convert(P.format,P.colorSpace),nt=s.convert(P.type),Ze=x(P.internalFormat,Oe,nt,P.colorSpace,P.isVideoTexture);$(fe,P);let ke,ht=P.mipmaps,X=P.isVideoTexture!==!0,Re=Ge.__version===void 0||ve===!0,Ie=de.dataReady,He=T(P,Te);if(P.isDepthTexture)Ze=y(P.format===pa,P.type),Re&&(X?t.texStorage2D(i.TEXTURE_2D,1,Ze,Te.width,Te.height):t.texImage2D(i.TEXTURE_2D,0,Ze,Te.width,Te.height,0,Oe,nt,null));else if(P.isDataTexture)if(ht.length>0){X&&Re&&t.texStorage2D(i.TEXTURE_2D,He,Ze,ht[0].width,ht[0].height);for(let Se=0,be=ht.length;Se<be;Se++)ke=ht[Se],X?Ie&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,ke.width,ke.height,Oe,nt,ke.data):t.texImage2D(i.TEXTURE_2D,Se,Ze,ke.width,ke.height,0,Oe,nt,ke.data);P.generateMipmaps=!1}else X?(Re&&t.texStorage2D(i.TEXTURE_2D,He,Ze,Te.width,Te.height),Ie&&H(P,Te,Oe,nt)):t.texImage2D(i.TEXTURE_2D,0,Ze,Te.width,Te.height,0,Oe,nt,Te.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){X&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,Ze,ht[0].width,ht[0].height,Te.depth);for(let Se=0,be=ht.length;Se<be;Se++)if(ke=ht[Se],P.format!==li)if(Oe!==null)if(X){if(Ie)if(P.layerUpdates.size>0){let Ye=$u(ke.width,ke.height,P.format,P.type);for(let ot of P.layerUpdates){let Ot=ke.data.subarray(ot*Ye/ke.data.BYTES_PER_ELEMENT,(ot+1)*Ye/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,ot,ke.width,ke.height,1,Oe,Ot)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,ke.width,ke.height,Te.depth,Oe,ke.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,Ze,ke.width,ke.height,Te.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,ke.width,ke.height,Te.depth,Oe,nt,ke.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,Ze,ke.width,ke.height,Te.depth,0,Oe,nt,ke.data)}else{X&&Re&&t.texStorage2D(i.TEXTURE_2D,He,Ze,ht[0].width,ht[0].height);for(let Se=0,be=ht.length;Se<be;Se++)ke=ht[Se],P.format!==li?Oe!==null?X?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,ke.width,ke.height,Oe,ke.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,Ze,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ie&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,ke.width,ke.height,Oe,nt,ke.data):t.texImage2D(i.TEXTURE_2D,Se,Ze,ke.width,ke.height,0,Oe,nt,ke.data)}else if(P.isDataArrayTexture)if(X){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,Ze,Te.width,Te.height,Te.depth),Ie)if(P.layerUpdates.size>0){let Se=$u(Te.width,Te.height,P.format,P.type);for(let be of P.layerUpdates){let Ye=Te.data.subarray(be*Se/Te.data.BYTES_PER_ELEMENT,(be+1)*Se/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,Te.width,Te.height,1,Oe,nt,Ye)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Oe,nt,Te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ze,Te.width,Te.height,Te.depth,0,Oe,nt,Te.data);else if(P.isData3DTexture)X?(Re&&t.texStorage3D(i.TEXTURE_3D,He,Ze,Te.width,Te.height,Te.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Oe,nt,Te.data)):t.texImage3D(i.TEXTURE_3D,0,Ze,Te.width,Te.height,Te.depth,0,Oe,nt,Te.data);else if(P.isFramebufferTexture){if(Re)if(X)t.texStorage2D(i.TEXTURE_2D,He,Ze,Te.width,Te.height);else{let Se=Te.width,be=Te.height;for(let Ye=0;Ye<He;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,Ze,Se,be,0,Oe,nt,null),Se>>=1,be>>=1}}else if(ht.length>0){if(X&&Re){let Se=je(ht[0]);t.texStorage2D(i.TEXTURE_2D,He,Ze,Se.width,Se.height)}for(let Se=0,be=ht.length;Se<be;Se++)ke=ht[Se],X?Ie&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Oe,nt,ke):t.texImage2D(i.TEXTURE_2D,Se,Ze,Oe,nt,ke);P.generateMipmaps=!1}else if(X){if(Re){let Se=je(Te);t.texStorage2D(i.TEXTURE_2D,He,Ze,Se.width,Se.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,nt,Te)}else t.texImage2D(i.TEXTURE_2D,0,Ze,Oe,nt,Te);_(P)&&m(fe),Ge.__version=de.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version}function K(G,P,te){if(P.image.length!==6)return;let fe=J(G,P),ve=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+te);let de=n.get(ve);if(ve.version!==de.__version||fe===!0){t.activeTexture(i.TEXTURE0+te);let Ge=Pt.getPrimaries(Pt.workingColorSpace),Ae=P.colorSpace===Tn?null:Pt.getPrimaries(P.colorSpace),Pe=P.colorSpace===Tn||Ge===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Je=P.isCompressedTexture||P.image[0].isCompressedTexture,Te=P.image[0]&&P.image[0].isDataTexture,Oe=[];for(let be=0;be<6;be++)!Je&&!Te?Oe[be]=b(P.image[be],!0,r.maxCubemapSize):Oe[be]=Te?P.image[be].image:P.image[be],Oe[be]=We(P,Oe[be]);let nt=Oe[0],Ze=s.convert(P.format,P.colorSpace),ke=s.convert(P.type),ht=x(P.internalFormat,Ze,ke,P.colorSpace),X=P.isVideoTexture!==!0,Re=de.__version===void 0||fe===!0,Ie=ve.dataReady,He=T(P,nt);$(i.TEXTURE_CUBE_MAP,P);let Se;if(Je){X&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ht,nt.width,nt.height);for(let be=0;be<6;be++){Se=Oe[be].mipmaps;for(let Ye=0;Ye<Se.length;Ye++){let ot=Se[Ye];P.format!==li?Ze!==null?X?Ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye,0,0,ot.width,ot.height,Ze,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye,ht,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye,0,0,ot.width,ot.height,Ze,ke,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye,ht,ot.width,ot.height,0,Ze,ke,ot.data)}}}else{if(Se=P.mipmaps,X&&Re){Se.length>0&&He++;let be=je(Oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ht,be.width,be.height)}for(let be=0;be<6;be++)if(Te){X?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Oe[be].width,Oe[be].height,Ze,ke,Oe[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ht,Oe[be].width,Oe[be].height,0,Ze,ke,Oe[be].data);for(let Ye=0;Ye<Se.length;Ye++){let Ot=Se[Ye].image[be].image;X?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye+1,0,0,Ot.width,Ot.height,Ze,ke,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye+1,ht,Ot.width,Ot.height,0,Ze,ke,Ot.data)}}else{X?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ze,ke,Oe[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ht,Ze,ke,Oe[be]);for(let Ye=0;Ye<Se.length;Ye++){let ot=Se[Ye];X?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye+1,0,0,Ze,ke,ot.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye+1,ht,Ze,ke,ot.image[be])}}}_(P)&&m(i.TEXTURE_CUBE_MAP),de.__version=ve.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version}function ye(G,P,te,fe,ve,de){let Ge=s.convert(te.format,te.colorSpace),Ae=s.convert(te.type),Pe=x(te.internalFormat,Ge,Ae,te.colorSpace),Je=n.get(P),Te=n.get(te);if(Te.__renderTarget=P,!Je.__hasExternalTextures){let Oe=Math.max(1,P.width>>de),nt=Math.max(1,P.height>>de);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,de,Pe,Oe,nt,P.depth,0,Ge,Ae,null):t.texImage2D(ve,de,Pe,Oe,nt,0,Ge,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,G),re(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ve,Te.__webglTexture,0,xe(P)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ve,Te.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(G,P,te){if(i.bindRenderbuffer(i.RENDERBUFFER,G),P.depthBuffer){let fe=P.depthTexture,ve=fe&&fe.isDepthTexture?fe.type:null,de=y(P.stencilBuffer,ve),Ge=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=xe(P);re(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,de,P.width,P.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,de,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,de,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,G)}else{let fe=P.textures;for(let ve=0;ve<fe.length;ve++){let de=fe[ve],Ge=s.convert(de.format,de.colorSpace),Ae=s.convert(de.type),Pe=x(de.internalFormat,Ge,Ae,de.colorSpace),Je=xe(P);te&&re(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,Pe,P.width,P.height):re(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,Pe,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(G,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,G),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let fe=n.get(P.depthTexture);fe.__renderTarget=P,(!fe.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),O(P.depthTexture,0);let ve=fe.__webglTexture,de=xe(P);if(P.depthTexture.format===Zs)re(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0);else if(P.depthTexture.format===pa)re(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Be(G){let P=n.get(G),te=G.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==G.depthTexture){let fe=G.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),fe){let ve=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,fe.removeEventListener("dispose",ve)};fe.addEventListener("dispose",ve),P.__depthDisposeCallback=ve}P.__boundDepthTexture=fe}if(G.depthTexture&&!P.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");let fe=G.texture.mipmaps;fe&&fe.length>0?me(P.__webglFramebuffer[0],G):me(P.__webglFramebuffer,G)}else if(te){P.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[fe]),P.__webglDepthbuffer[fe]===void 0)P.__webglDepthbuffer[fe]=i.createRenderbuffer(),ge(P.__webglDepthbuffer[fe],G,!1);else{let ve=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=P.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,de)}}else{let fe=G.texture.mipmaps;if(fe&&fe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ge(P.__webglDepthbuffer,G,!1);else{let ve=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,de)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(G,P,te){let fe=n.get(G);P!==void 0&&ye(fe.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Be(G)}function V(G){let P=G.texture,te=n.get(G),fe=n.get(P);G.addEventListener("dispose",D);let ve=G.textures,de=G.isWebGLCubeRenderTarget===!0,Ge=ve.length>1;if(Ge||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=P.version,a.memory.textures++),de){te.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(P.mipmaps&&P.mipmaps.length>0){te.__webglFramebuffer[Ae]=[];for(let Pe=0;Pe<P.mipmaps.length;Pe++)te.__webglFramebuffer[Ae][Pe]=i.createFramebuffer()}else te.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ae=0;Ae<P.mipmaps.length;Ae++)te.__webglFramebuffer[Ae]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let Ae=0,Pe=ve.length;Ae<Pe;Ae++){let Je=n.get(ve[Ae]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),a.memory.textures++)}if(G.samples>0&&re(G)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ve.length;Ae++){let Pe=ve[Ae];te.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[Ae]);let Je=s.convert(Pe.format,Pe.colorSpace),Te=s.convert(Pe.type),Oe=x(Pe.internalFormat,Je,Te,Pe.colorSpace,G.isXRRenderTarget===!0),nt=xe(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,Oe,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,te.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(te.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),$(i.TEXTURE_CUBE_MAP,P);for(let Ae=0;Ae<6;Ae++)if(P.mipmaps&&P.mipmaps.length>0)for(let Pe=0;Pe<P.mipmaps.length;Pe++)ye(te.__webglFramebuffer[Ae][Pe],G,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Pe);else ye(te.__webglFramebuffer[Ae],G,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);_(P)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Ae=0,Pe=ve.length;Ae<Pe;Ae++){let Je=ve[Ae],Te=n.get(Je),Oe=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Oe=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Oe,Te.__webglTexture),$(Oe,Je),ye(te.__webglFramebuffer,G,Je,i.COLOR_ATTACHMENT0+Ae,Oe,0),_(Je)&&m(Oe)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Ae=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,fe.__webglTexture),$(Ae,P),P.mipmaps&&P.mipmaps.length>0)for(let Pe=0;Pe<P.mipmaps.length;Pe++)ye(te.__webglFramebuffer[Pe],G,P,i.COLOR_ATTACHMENT0,Ae,Pe);else ye(te.__webglFramebuffer,G,P,i.COLOR_ATTACHMENT0,Ae,0);_(P)&&m(Ae),t.unbindTexture()}G.depthBuffer&&Be(G)}function se(G){let P=G.textures;for(let te=0,fe=P.length;te<fe;te++){let ve=P[te];if(_(ve)){let de=M(G),Ge=n.get(ve).__webglTexture;t.bindTexture(de,Ge),m(de),t.unbindTexture()}}}let le=[],he=[];function ue(G){if(G.samples>0){if(re(G)===!1){let P=G.textures,te=G.width,fe=G.height,ve=i.COLOR_BUFFER_BIT,de=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(G),Ae=P.length>1;if(Ae)for(let Je=0;Je<P.length;Je++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);let Pe=G.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Je=0;Je<P.length;Je++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),Ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Je]);let Te=n.get(P[Je]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,te,fe,0,0,te,fe,ve,i.NEAREST),l===!0&&(le.length=0,he.length=0,le.push(i.COLOR_ATTACHMENT0+Je),G.depthBuffer&&G.resolveDepthBuffer===!1&&(le.push(de),he.push(de),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let Je=0;Je<P.length;Je++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Je]);let Te=n.get(P[Je]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&l){let P=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function xe(G){return Math.min(r.maxSamples,G.samples)}function re(G){let P=n.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function _e(G){let P=a.render.frame;u.get(G)!==P&&(u.set(G,P),G.update())}function We(G,P){let te=G.colorSpace,fe=G.format,ve=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||te!==Zr&&te!==Tn&&(Pt.getTransfer(te)===Bt?(fe!==li||ve!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),P}function je(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=I,this.setTextureCube=R,this.rebindTextures=Le,this.setupRenderTarget=V,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=re}function F2(i,e){function t(n,r=Tn){let s,a=Pt.getTransfer(r);if(n===Hi)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nu)return i.BYTE;if(n===zu)return i.SHORT;if(n===ua)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===fa)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===li)return i.RGBA;if(n===Zs)return i.DEPTH_COMPONENT;if(n===pa)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===Vu)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===Ro||n===Co||n===Io||n===Po)if(a===Bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ro)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ro)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===Ol||n===Bl||n===Gl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===zl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Wl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vl||n===Hl)return a===Bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jl||n===ql||n===Xl||n===Yl||n===Kl||n===Jl||n===Zl||n===$l||n===Ql||n===eh||n===th||n===nh||n===ih||n===rh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===jl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eh)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===th)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===sh||n===ah)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Do)return a===Bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hu||n===oh||n===ch||n===lh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Do)return s.COMPRESSED_RED_RGTC1_EXT;if(n===oh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ch)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===da?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function z2(i,e){function t(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,Yu(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function r(_,m,M,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(_,m):m.isMeshToonMaterial?(s(_,m),h(_,m)):m.isMeshPhongMaterial?(s(_,m),u(_,m)):m.isMeshStandardMaterial?(s(_,m),d(_,m),m.isMeshPhysicalMaterial&&f(_,m,y)):m.isMeshMatcapMaterial?(s(_,m),p(_,m)):m.isMeshDepthMaterial?s(_,m):m.isMeshDistanceMaterial?(s(_,m),b(_,m)):m.isMeshNormalMaterial?s(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&o(_,m)):m.isPointsMaterial?l(_,m,M,x):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,t(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===An&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,t(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===An&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,t(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,t(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let M=e.get(m),x=M.envMap,y=M.envMapRotation;x&&(_.envMap.value=x,us.copy(y),us.x*=-1,us.y*=-1,us.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),_.envMapRotation.value.setFromMatrix4(N2.makeRotationFromEuler(us)),_.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform))}function o(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,M,x){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*M,_.scale.value=x*.5,m.map&&(_.map.value=m.map,t(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function u(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function h(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function d(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function f(_,m,M){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,m){m.matcap&&(_.matcap.value=m.matcap)}function b(_,m){let M=e.get(m).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function O2(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){let y=x.program;n.uniformBlockBinding(M,y)}function c(M,x){let y=r[M.id];y===void 0&&(p(M),y=u(M),r[M.id]=y,M.addEventListener("dispose",_));let T=x.program;n.updateUBOMapping(M,T);let E=e.render.frame;s[M.id]!==E&&(d(M),s[M.id]=E)}function u(M){let x=h();M.__bindingPointIndex=x;let y=i.createBuffer(),T=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let x=r[M.id],y=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,D=y.length;E<D;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,v=C.length;S<v;S++){let w=C[S];if(f(w,E,S,T)===!0){let B=w.__offset,U=Array.isArray(w.value)?w.value:[w.value],k=0;for(let O=0;O<U.length;O++){let F=U[O],I=b(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,B+k,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,k),k+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,x,y,T){let E=M.value,D=x+"_"+y;if(T[D]===void 0)return typeof E=="number"||typeof E=="boolean"?T[D]=E:T[D]=E.clone(),!0;{let C=T[D];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[D]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function p(M){let x=M.uniforms,y=0,T=16;for(let D=0,C=x.length;D<C;D++){let S=Array.isArray(x[D])?x[D]:[x[D]];for(let v=0,w=S.length;v<w;v++){let B=S[v],U=Array.isArray(B.value)?B.value:[B.value];for(let k=0,O=U.length;k<O;k++){let F=U[k],I=b(F),R=y%T,L=R%I.boundary,g=R+L;y+=L,g!==0&&T-g<I.storage&&(y+=T-g),B.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=I.storage}}}let E=y%T;return E>0&&(y+=T-E),M.__size=y,M.__cache={},this}function b(M){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function _(M){let x=M.target;x.removeEventListener("dispose",_);let y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function m(){for(let M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}var db,pb,mb,gb,_b,bb,yb,xb,vb,Mb,wb,Sb,Ab,Tb,Eb,Rb,Cb,Ib,Pb,Db,Lb,Fb,Ub,kb,Nb,zb,Ob,Bb,Gb,Vb,Hb,Wb,jb,qb,Xb,Yb,Kb,Jb,Zb,$b,Qb,ey,ty,ny,iy,ry,sy,ay,oy,cy,ly,hy,uy,fy,dy,py,my,gy,_y,by,yy,xy,vy,My,wy,Sy,Ay,Ty,Ey,Ry,Cy,Iy,Py,Dy,Ly,Fy,Uy,ky,Ny,zy,Oy,By,Gy,Vy,Hy,Wy,jy,qy,Xy,Yy,Ky,Jy,Zy,$y,Qy,ex,tx,nx,ix,rx,sx,ax,ox,cx,lx,hx,ux,fx,dx,px,mx,gx,_x,bx,yx,xx,vx,Mx,wx,Sx,Ax,Tx,Ex,Rx,Cx,Ix,Px,Dx,Lx,Fx,Ux,kx,Nx,zx,Ox,Bx,Gx,Vx,Hx,Wx,jx,pt,ze,Wi,hh,hs,qx,ga,rg,ds,ef,sg,tf,nf,rf,sf,fs,ma,ag,Qx,dh,Rg,hg,Cg,Ig,Pg,ug,fg,dg,pg,mg,of,cf,lf,af,_a,Jv,Zv,bg,fh,a2,o2,l2,_2,uf,ff,S2,R2,C2,P2,ph,U2,k2,df,pf,us,N2,mh,on=Tt(()=>{Qu();Qu();db=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pb=`#ifdef USE_ALPHAHASH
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
#endif`,mb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_b=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yb=`#ifdef USE_AOMAP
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
#endif`,xb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vb=`#ifdef USE_BATCHING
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
#endif`,Mb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ab=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tb=`#ifdef USE_IRIDESCENCE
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
#endif`,Eb=`#ifdef USE_BUMPMAP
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
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kb=`#define PI 3.141592653589793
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
} // validated`,Nb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Ob=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jb=`#ifdef USE_ENVMAP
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
#endif`,qb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,Yb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kb=`#ifdef USE_ENVMAP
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
#endif`,Jb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$b=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ey=`#ifdef USE_GRADIENTMAP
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
}`,ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ry=`uniform bool receiveShadow;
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
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hy=`PhysicalMaterial material;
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
#endif`,uy=`struct PhysicalMaterial {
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
}`,fy=`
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
#endif`,dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,my=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,My=`#if defined( USE_POINTS_UV )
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
#endif`,wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ty=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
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
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uy=`#ifdef USE_NORMALMAP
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
#endif`,ky=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,By=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zy=`float getShadowMask() {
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
}`,$y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,xx=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,kx=`#define STANDARD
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
}`,Nx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,Ox=`#define TOON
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
}`,Bx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Hx=`uniform vec3 color;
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
}`,Wx=`uniform float rotation;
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
}`,jx=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:db,alphahash_pars_fragment:pb,alphamap_fragment:mb,alphamap_pars_fragment:gb,alphatest_fragment:_b,alphatest_pars_fragment:bb,aomap_fragment:yb,aomap_pars_fragment:xb,batching_pars_vertex:vb,batching_vertex:Mb,begin_vertex:wb,beginnormal_vertex:Sb,bsdfs:Ab,iridescence_fragment:Tb,bumpmap_pars_fragment:Eb,clipping_planes_fragment:Rb,clipping_planes_pars_fragment:Cb,clipping_planes_pars_vertex:Ib,clipping_planes_vertex:Pb,color_fragment:Db,color_pars_fragment:Lb,color_pars_vertex:Fb,color_vertex:Ub,common:kb,cube_uv_reflection_fragment:Nb,defaultnormal_vertex:zb,displacementmap_pars_vertex:Ob,displacementmap_vertex:Bb,emissivemap_fragment:Gb,emissivemap_pars_fragment:Vb,colorspace_fragment:Hb,colorspace_pars_fragment:Wb,envmap_fragment:jb,envmap_common_pars_fragment:qb,envmap_pars_fragment:Xb,envmap_pars_vertex:Yb,envmap_physical_pars_fragment:sy,envmap_vertex:Kb,fog_vertex:Jb,fog_pars_vertex:Zb,fog_fragment:$b,fog_pars_fragment:Qb,gradientmap_pars_fragment:ey,lightmap_pars_fragment:ty,lights_lambert_fragment:ny,lights_lambert_pars_fragment:iy,lights_pars_begin:ry,lights_toon_fragment:ay,lights_toon_pars_fragment:oy,lights_phong_fragment:cy,lights_phong_pars_fragment:ly,lights_physical_fragment:hy,lights_physical_pars_fragment:uy,lights_fragment_begin:fy,lights_fragment_maps:dy,lights_fragment_end:py,logdepthbuf_fragment:my,logdepthbuf_pars_fragment:gy,logdepthbuf_pars_vertex:_y,logdepthbuf_vertex:by,map_fragment:yy,map_pars_fragment:xy,map_particle_fragment:vy,map_particle_pars_fragment:My,metalnessmap_fragment:wy,metalnessmap_pars_fragment:Sy,morphinstance_vertex:Ay,morphcolor_vertex:Ty,morphnormal_vertex:Ey,morphtarget_pars_vertex:Ry,morphtarget_vertex:Cy,normal_fragment_begin:Iy,normal_fragment_maps:Py,normal_pars_fragment:Dy,normal_pars_vertex:Ly,normal_vertex:Fy,normalmap_pars_fragment:Uy,clearcoat_normal_fragment_begin:ky,clearcoat_normal_fragment_maps:Ny,clearcoat_pars_fragment:zy,iridescence_pars_fragment:Oy,opaque_fragment:By,packing:Gy,premultiplied_alpha_fragment:Vy,project_vertex:Hy,dithering_fragment:Wy,dithering_pars_fragment:jy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Xy,shadowmap_pars_fragment:Yy,shadowmap_pars_vertex:Ky,shadowmap_vertex:Jy,shadowmask_pars_fragment:Zy,skinbase_vertex:$y,skinning_pars_vertex:Qy,skinning_vertex:ex,skinnormal_vertex:tx,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:rx,tonemapping_pars_fragment:sx,transmission_fragment:ax,transmission_pars_fragment:ox,uv_pars_fragment:cx,uv_pars_vertex:lx,uv_vertex:hx,worldpos_vertex:ux,background_vert:fx,background_frag:dx,backgroundCube_vert:px,backgroundCube_frag:mx,cube_vert:gx,cube_frag:_x,depth_vert:bx,depth_frag:yx,distanceRGBA_vert:xx,distanceRGBA_frag:vx,equirect_vert:Mx,equirect_frag:wx,linedashed_vert:Sx,linedashed_frag:Ax,meshbasic_vert:Tx,meshbasic_frag:Ex,meshlambert_vert:Rx,meshlambert_frag:Cx,meshmatcap_vert:Ix,meshmatcap_frag:Px,meshnormal_vert:Dx,meshnormal_frag:Lx,meshphong_vert:Fx,meshphong_frag:Ux,meshphysical_vert:kx,meshphysical_frag:Nx,meshtoon_vert:zx,meshtoon_frag:Ox,points_vert:Bx,points_frag:Gx,shadow_vert:Vx,shadow_frag:Hx,sprite_vert:Wx,sprite_frag:jx},ze={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Wi={basic:{uniforms:Un([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Un([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new rt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Un([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Un([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Un([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new rt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Un([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Un([ze.points,ze.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Un([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Un([ze.common,ze.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Un([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Un([ze.sprite,ze.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Un([ze.common,ze.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Un([ze.lights,ze.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Wi.physical={uniforms:Un([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};hh={r:0,b:0,g:0},hs=new zi,qx=new Mt;ga=4,rg=[.125,.215,.35,.446,.526,.582],ds=20,ef=new Lr,sg=new rt,tf=null,nf=0,rf=0,sf=!1,fs=(1+Math.sqrt(5))/2,ma=1/fs,ag=[new j(-fs,ma,0),new j(fs,ma,0),new j(-ma,0,fs),new j(ma,0,fs),new j(0,fs,-ma),new j(0,fs,ma),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Qx=new j,dh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Qx}=s;tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tf,nf,rf),this._renderer.xr.enabled=sf,e.scissorTest=!1,uh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:fa,format:li,colorSpace:Zr,depthBuffer:!1},r=og(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=og(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ev(s)),this._blurMaterial=tv(s,e,t)}return r}_compileMaterial(e){let t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,ef)}_sceneToCubeUV(e,t,n,r,s){let l=new Mn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(sg),h.toneMapping=dr,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let b=new lr({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),_=new Et(new Cr,b),m=!1,M=e.background;M?M.isColor&&(b.color.copy(M),e.background=null,m=!0):(b.color.copy(sg),m=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[x],s.y,s.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[x]));let T=this._cubeSize;uh(r,y*T,x>2?T:0,T,T),h.setRenderTarget(r),m&&h.render(_,l),h.render(e,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===as||e.mapping===os;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cg());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;uh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ef)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ag[(r-s-1)%ag.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Et(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ds-1),b=s/p,_=isFinite(s)?1+Math.floor(u*b):ds;_>ds&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${ds}`);let m=[],M=0;for(let D=0;D<ds;++D){let C=D/b,S=Math.exp(-C*C/2);m.push(S),D===0?M+=S:D<_&&(M+=2*S)}for(let D=0;D<m.length;D++)m[D]=m[D]/M;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;let y=this._sizeLods[r],T=3*y*(r>x-ga?r-x+ga:0),E=4*(this._cubeSize-y);uh(t,T,E,3*y,2*y),l.setRenderTarget(t),l.render(h,ef)}};Rg=new On,hg=new ur(1,1),Cg=new so,Ig=new Jc,Pg=new lo,ug=[],fg=[],dg=new Float32Array(16),pg=new Float32Array(9),mg=new Float32Array(4);of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rv(t.type)}},cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}},lf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},af=/(\w+)(\])?(\[|\.)?/g;_a=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Kv(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};Jv=37297,Zv=0;bg=new ft;fh=new j;a2=/^[ \t]*#include +<([\w\d./]+)>/gm;o2=new Map;l2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;_2=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ff(e),t.set(e,n)),n}},ff=class{constructor(e){this.id=_2++,this.code=e,this.usedTimes=0}};S2=0;R2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C2=`uniform sampler2D shadow_pass;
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
}`;P2={[vl]:Ml,[wl]:Tl,[Sl]:El,[Jr]:Al,[Ml]:vl,[Tl]:wl,[El]:Sl,[Al]:Jr};ph=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},U2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k2=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ph(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:U2,fragmentShader:k2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends or{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,b=new df,_={},m=t.getContextAttributes(),M=null,x=null,y=[],T=[],E=new Fe,D=null,C=new Mn;C.viewport=new Qt;let S=new Mn;S.viewport=new Qt;let v=[C,S],w=new xl,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Z=y[H];return Z===void 0&&(Z=new na,y[H]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(H){let Z=y[H];return Z===void 0&&(Z=new na,y[H]=Z),Z.getGripSpace()},this.getHand=function(H){let Z=y[H];return Z===void 0&&(Z=new na,y[H]=Z),Z.getHandSpace()};function k(H){let Z=T.indexOf(H.inputSource);if(Z===-1)return;let K=y[Z];K!==void 0&&(K.update(H.inputSource,H.frame,c||a),K.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",F);for(let H=0;H<y.length;H++){let Z=T[H];Z!==null&&(T[H]=null,y[H].disconnect(Z))}B=null,U=null,b.reset();for(let H in _)delete _[H];e.setRenderTarget(M),f=null,d=null,h=null,r=null,x=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",O),r.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&(h=new XRWebGLBinding(r,t)),h!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ye=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=m.stencil?pa:Zs,ye=m.stencil?da:ci);let me={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=h.createProjectionLayer(me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Ln(d.textureWidth,d.textureHeight,{format:li,type:Hi,depthTexture:new ur(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ln(f.framebufferWidth,f.framebufferHeight,{format:li,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),W.setContext(r),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function F(H){for(let Z=0;Z<H.removed.length;Z++){let K=H.removed[Z],ye=T.indexOf(K);ye>=0&&(T[ye]=null,y[ye].disconnect(K))}for(let Z=0;Z<H.added.length;Z++){let K=H.added[Z],ye=T.indexOf(K);if(ye===-1){for(let me=0;me<y.length;me++)if(me>=T.length){T.push(K),ye=me;break}else if(T[me]===null){T[me]=K,ye=me;break}if(ye===-1)break}let ge=y[ye];ge&&ge.connect(K)}}let I=new j,R=new j;function L(H,Z,K){I.setFromMatrixPosition(Z.matrixWorld),R.setFromMatrixPosition(K.matrixWorld);let ye=I.distanceTo(R),ge=Z.projectionMatrix.elements,me=K.projectionMatrix.elements,Be=ge[14]/(ge[10]-1),Le=ge[14]/(ge[10]+1),V=(ge[9]+1)/ge[5],se=(ge[9]-1)/ge[5],le=(ge[8]-1)/ge[0],he=(me[8]+1)/me[0],ue=Be*le,xe=Be*he,re=ye/(-le+he),_e=re*-le;if(Z.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(_e),H.translateZ(re),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ge[10]===-1)H.projectionMatrix.copy(Z.projectionMatrix),H.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let We=Be+re,je=Le+re,G=ue-_e,P=xe+(ye-_e),te=V*Le/je*We,fe=se*Le/je*We;H.projectionMatrix.makePerspective(G,P,te,fe,We,je),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function g(H,Z){Z===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Z.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let Z=H.near,K=H.far;b.texture!==null&&(b.depthNear>0&&(Z=b.depthNear),b.depthFar>0&&(K=b.depthFar)),w.near=S.near=C.near=Z,w.far=S.far=C.far=K,(B!==w.near||U!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),B=w.near,U=w.far),w.layers.mask=H.layers.mask|6,C.layers.mask=w.layers.mask&3,S.layers.mask=w.layers.mask&5;let ye=H.parent,ge=w.cameras;g(w,ye);for(let me=0;me<ge.length;me++)g(ge[me],ye);ge.length===2?L(w,C,S):w.projectionMatrix.copy(C.projectionMatrix),ne(H,w,ye)};function ne(H,Z,K){K===null?H.matrix.copy(Z.matrixWorld):(H.matrix.copy(K.matrixWorld),H.matrix.invert(),H.matrix.multiply(Z.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Z.projectionMatrix),H.projectionMatrixInverse.copy(Z.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=$s*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(w)},this.getCameraTexture=function(H){return _[H]};let $=null;function J(H,Z){if(u=Z.getViewerPose(c||a),p=Z,u!==null){let K=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ye=!1;K.length!==w.cameras.length&&(w.cameras.length=0,ye=!0);for(let Le=0;Le<K.length;Le++){let V=K[Le],se=null;if(f!==null)se=f.getViewport(V);else{let he=h.getViewSubImage(d,V);se=he.viewport,Le===0&&(e.setRenderTargetTextures(x,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(x))}let le=v[Le];le===void 0&&(le=new Mn,le.layers.enable(Le),le.viewport=new Qt,v[Le]=le),le.matrix.fromArray(V.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(V.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(se.x,se.y,se.width,se.height),Le===0&&(w.matrix.copy(le.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ye===!0&&w.cameras.push(le)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){let Le=h.getDepthInformation(K[0]);Le&&Le.isValid&&Le.texture&&b.init(Le,r.renderState)}if(ge&&ge.includes("camera-access")&&(e.state.unbindTexture(),h))for(let Le=0;Le<K.length;Le++){let V=K[Le].camera;if(V){let se=_[V];se||(se=new ph,_[V]=se);let le=h.getCameraImage(V);se.sourceTexture=le}}}for(let K=0;K<y.length;K++){let ye=T[K],ge=y[K];ye!==null&&ge!==void 0&&ge.update(ye,Z,c||a)}$&&$(H,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let W=new Eg;W.setAnimationLoop(J),this.setAnimationLoop=function(H){$=H},this.dispose=function(){}}},us=new zi,N2=new Mt;mh=class{constructor(e={}){let{canvas:t=Km(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),b=new Int32Array(4),_=null,m=null,M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Jn;let E=0,D=0,C=null,S=-1,v=null,w=new Qt,B=new Qt,U=null,k=new rt(0),O=0,F=t.width,I=t.height,R=1,L=null,g=null,ne=new Qt(0,0,F,I),$=new Qt(0,0,F,I),J=!1,W=new ho,H=!1,Z=!1,K=new Mt,ye=new j,ge=new Qt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function Le(){return C===null?R:1}let V=n;function se(N,Q){return t.getContext(N,Q)}try{let N={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Se,!1),V===null){let Q="webgl2";if(V=se(Q,N),V===null)throw se(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let le,he,ue,xe,re,_e,We,je,G,P,te,fe,ve,de,Ge,Ae,Pe,Je,Te,Oe,nt,Ze,ke,ht;function X(){le=new iv(V),le.init(),Ze=new F2(V,le),he=new Jx(V,le,e,Ze),ue=new D2(V,le),he.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),xe=new av(V),re=new y2,_e=new L2(V,le,ue,re,he,Ze,xe),We=new $x(y),je=new nv(y),G=new fb(V),ke=new Yx(V,G),P=new rv(V,G,xe,ke),te=new cv(V,P,G,xe),Te=new ov(V,he,_e),Ae=new Zx(re),fe=new b2(y,We,je,le,he,ke,Ae),ve=new z2(y,re),de=new v2,Ge=new E2(le),Je=new Xx(y,We,je,ue,te,f,l),Pe=new I2(y,te,he),ht=new O2(V,xe,he,ue),Oe=new Kx(V,le,xe),nt=new sv(V,le,xe),xe.programs=fe.programs,y.capabilities=he,y.extensions=le,y.properties=re,y.renderLists=de,y.shadowMap=Pe,y.state=ue,y.info=xe}X();let Re=new pf(y,V);this.xr=Re,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let N=le.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=le.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(N){N!==void 0&&(R=N,this.setSize(F,I,!1))},this.getSize=function(N){return N.set(F,I)},this.setSize=function(N,Q,ae=!0){if(Re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=N,I=Q,t.width=Math.floor(N*R),t.height=Math.floor(Q*R),ae===!0&&(t.style.width=N+"px",t.style.height=Q+"px"),this.setViewport(0,0,N,Q)},this.getDrawingBufferSize=function(N){return N.set(F*R,I*R).floor()},this.setDrawingBufferSize=function(N,Q,ae){F=N,I=Q,R=ae,t.width=Math.floor(N*ae),t.height=Math.floor(Q*ae),this.setViewport(0,0,N,Q)},this.getCurrentViewport=function(N){return N.copy(w)},this.getViewport=function(N){return N.copy(ne)},this.setViewport=function(N,Q,ae,oe){N.isVector4?ne.set(N.x,N.y,N.z,N.w):ne.set(N,Q,ae,oe),ue.viewport(w.copy(ne).multiplyScalar(R).round())},this.getScissor=function(N){return N.copy($)},this.setScissor=function(N,Q,ae,oe){N.isVector4?$.set(N.x,N.y,N.z,N.w):$.set(N,Q,ae,oe),ue.scissor(B.copy($).multiplyScalar(R).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(N){ue.setScissorTest(J=N)},this.setOpaqueSort=function(N){L=N},this.setTransparentSort=function(N){g=N},this.getClearColor=function(N){return N.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(N=!0,Q=!0,ae=!0){let oe=0;if(N){let ee=!1;if(C!==null){let Ee=C.texture.format;ee=Ee===Nl||Ee===kl||Ee===Ul}if(ee){let Ee=C.texture.type,Ne=Ee===Hi||Ee===ci||Ee===ua||Ee===da||Ee===Dl||Ee===Ll,qe=Je.getClearColor(),Ve=Je.getClearAlpha(),tt=qe.r,st=qe.g,$e=qe.b;Ne?(p[0]=tt,p[1]=st,p[2]=$e,p[3]=Ve,V.clearBufferuiv(V.COLOR,0,p)):(b[0]=tt,b[1]=st,b[2]=$e,b[3]=Ve,V.clearBufferiv(V.COLOR,0,b))}else oe|=V.COLOR_BUFFER_BIT}Q&&(oe|=V.DEPTH_BUFFER_BIT),ae&&(oe|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Je.dispose(),de.dispose(),Ge.dispose(),re.dispose(),We.dispose(),je.dispose(),te.dispose(),ke.dispose(),ht.dispose(),fe.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Xn),Re.removeEventListener("sessionend",Na),Li.stop()};function Ie(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let N=xe.autoReset,Q=Pe.enabled,ae=Pe.autoUpdate,oe=Pe.needsUpdate,ee=Pe.type;X(),xe.autoReset=N,Pe.enabled=Q,Pe.autoUpdate=ae,Pe.needsUpdate=oe,Pe.type=ee}function Se(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function be(N){let Q=N.target;Q.removeEventListener("dispose",be),Ye(Q)}function Ye(N){ot(N),re.remove(N)}function ot(N){let Q=re.get(N).programs;Q!==void 0&&(Q.forEach(function(ae){fe.releaseProgram(ae)}),N.isShaderMaterial&&fe.releaseShaderCache(N))}this.renderBufferDirect=function(N,Q,ae,oe,ee,Ee){Q===null&&(Q=me);let Ne=ee.isMesh&&ee.matrixWorld.determinant()<0,qe=lc(N,Q,ae,oe,ee);ue.setMaterial(oe,Ne);let Ve=ae.index,tt=1;if(oe.wireframe===!0){if(Ve=P.getWireframeAttribute(ae),Ve===void 0)return;tt=2}let st=ae.drawRange,$e=ae.attributes.position,gt=st.start*tt,Ft=(st.start+st.count)*tt;Ee!==null&&(gt=Math.max(gt,Ee.start*tt),Ft=Math.min(Ft,(Ee.start+Ee.count)*tt)),Ve!==null?(gt=Math.max(gt,0),Ft=Math.min(Ft,Ve.count)):$e!=null&&(gt=Math.max(gt,0),Ft=Math.min(Ft,$e.count));let qt=Ft-gt;if(qt<0||qt===1/0)return;ke.setup(ee,oe,qe,ae,Ve);let Vt,Nt=Oe;if(Ve!==null&&(Vt=G.get(Ve),Nt=nt,Nt.setIndex(Vt)),ee.isMesh)oe.wireframe===!0?(ue.setLineWidth(oe.wireframeLinewidth*Le()),Nt.setMode(V.LINES)):Nt.setMode(V.TRIANGLES);else if(ee.isLine){let Qe=oe.linewidth;Qe===void 0&&(Qe=1),ue.setLineWidth(Qe*Le()),ee.isLineSegments?Nt.setMode(V.LINES):ee.isLineLoop?Nt.setMode(V.LINE_LOOP):Nt.setMode(V.LINE_STRIP)}else ee.isPoints?Nt.setMode(V.POINTS):ee.isSprite&&Nt.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)$r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Nt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Qe=ee._multiDrawStarts,Ht=ee._multiDrawCounts,At=ee._multiDrawCount,Cn=Ve?G.get(Ve).bytesPerElement:1,Qi=re.get(oe).currentProgram.getUniforms();for(let In=0;In<At;In++)Qi.setValue(V,"_gl_DrawID",In),Nt.render(Qe[In]/Cn,Ht[In])}else if(ee.isInstancedMesh)Nt.renderInstances(gt,qt,ee.count);else if(ae.isInstancedBufferGeometry){let Qe=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ht=Math.min(ae.instanceCount,Qe);Nt.renderInstances(gt,qt,Ht)}else Nt.render(gt,qt)};function Ot(N,Q,ae){N.transparent===!0&&N.side===Kt&&N.forceSinglePass===!1?(N.side=An,N.needsUpdate=!0,Vr(N,Q,ae),N.side=ar,N.needsUpdate=!0,Vr(N,Q,ae),N.side=Kt):Vr(N,Q,ae)}this.compile=function(N,Q,ae=null){ae===null&&(ae=N),m=Ge.get(ae),m.init(Q),x.push(m),ae.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(m.pushLight(ee),ee.castShadow&&m.pushShadow(ee))}),N!==ae&&N.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(m.pushLight(ee),ee.castShadow&&m.pushShadow(ee))}),m.setupLights();let oe=new Set;return N.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ee=ee.material;if(Ee)if(Array.isArray(Ee))for(let Ne=0;Ne<Ee.length;Ne++){let qe=Ee[Ne];Ot(qe,ae,ee),oe.add(qe)}else Ot(Ee,ae,ee),oe.add(Ee)}),m=x.pop(),oe},this.compileAsync=function(N,Q,ae=null){let oe=this.compile(N,Q,ae);return new Promise(ee=>{function Ee(){if(oe.forEach(function(Ne){re.get(Ne).currentProgram.isReady()&&oe.delete(Ne)}),oe.size===0){ee(N);return}setTimeout(Ee,10)}le.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ct=null;function ri(N){Ct&&Ct(N)}function Xn(){Li.stop()}function Na(){Li.start()}let Li=new Eg;Li.setAnimationLoop(ri),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(N){Ct=N,Re.setAnimationLoop(N),N===null?Li.stop():Li.start()},Re.addEventListener("sessionstart",Xn),Re.addEventListener("sessionend",Na),this.render=function(N,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(Q),Q=Re.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,Q,C),m=Ge.get(N,x.length),m.init(Q),x.push(m),K.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W.setFromProjectionMatrix(K,wi,Q.reversedDepth),Z=this.localClippingEnabled,H=Ae.init(this.clippingPlanes,Z),_=de.get(N,M.length),_.init(),M.push(_),Re.enabled===!0&&Re.isPresenting===!0){let Ee=y.xr.getDepthSensingMesh();Ee!==null&&Ls(Ee,Q,-1/0,y.sortObjects)}Ls(N,Q,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(L,g),Be=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Be&&Je.addToRenderList(_,N),this.info.render.frame++,H===!0&&Ae.beginShadows();let ae=m.state.shadowsArray;Pe.render(ae,N,Q),H===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=_.opaque,ee=_.transmissive;if(m.setupLights(),Q.isArrayCamera){let Ee=Q.cameras;if(ee.length>0)for(let Ne=0,qe=Ee.length;Ne<qe;Ne++){let Ve=Ee[Ne];Oa(oe,ee,N,Ve)}Be&&Je.render(N);for(let Ne=0,qe=Ee.length;Ne<qe;Ne++){let Ve=Ee[Ne];za(_,N,Ve,Ve.viewport)}}else ee.length>0&&Oa(oe,ee,N,Q),Be&&Je.render(N),za(_,N,Q);C!==null&&D===0&&(_e.updateMultisampleRenderTarget(C),_e.updateRenderTargetMipmap(C)),N.isScene===!0&&N.onAfterRender(y,N,Q),ke.resetDefaultState(),S=-1,v=null,x.pop(),x.length>0?(m=x[x.length-1],H===!0&&Ae.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?_=M[M.length-1]:_=null};function Ls(N,Q,ae,oe){if(N.visible===!1)return;if(N.layers.test(Q.layers)){if(N.isGroup)ae=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Q);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||W.intersectsSprite(N)){oe&&ge.setFromMatrixPosition(N.matrixWorld).applyMatrix4(K);let Ne=te.update(N),qe=N.material;qe.visible&&_.push(N,Ne,qe,ae,ge.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||W.intersectsObject(N))){let Ne=te.update(N),qe=N.material;if(oe&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ge.copy(N.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ge.copy(Ne.boundingSphere.center)),ge.applyMatrix4(N.matrixWorld).applyMatrix4(K)),Array.isArray(qe)){let Ve=Ne.groups;for(let tt=0,st=Ve.length;tt<st;tt++){let $e=Ve[tt],gt=qe[$e.materialIndex];gt&&gt.visible&&_.push(N,Ne,gt,ae,ge.z,$e)}}else qe.visible&&_.push(N,Ne,qe,ae,ge.z,null)}}let Ee=N.children;for(let Ne=0,qe=Ee.length;Ne<qe;Ne++)Ls(Ee[Ne],Q,ae,oe)}function za(N,Q,ae,oe){let ee=N.opaque,Ee=N.transmissive,Ne=N.transparent;m.setupLightsView(ae),H===!0&&Ae.setGlobalState(y.clippingPlanes,ae),oe&&ue.viewport(w.copy(oe)),ee.length>0&&Gr(ee,Q,ae),Ee.length>0&&Gr(Ee,Q,ae),Ne.length>0&&Gr(Ne,Q,ae),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Oa(N,Q,ae,oe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new Ln(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?fa:Hi,minFilter:Vi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let Ee=m.state.transmissionRenderTarget[oe.id],Ne=oe.viewport||w;Ee.setSize(Ne.z*y.transmissionResolutionScale,Ne.w*y.transmissionResolutionScale);let qe=y.getRenderTarget(),Ve=y.getActiveCubeFace(),tt=y.getActiveMipmapLevel();y.setRenderTarget(Ee),y.getClearColor(k),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Be&&Je.render(ae);let st=y.toneMapping;y.toneMapping=dr;let $e=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),H===!0&&Ae.setGlobalState(y.clippingPlanes,oe),Gr(N,ae,oe),_e.updateMultisampleRenderTarget(Ee),_e.updateRenderTargetMipmap(Ee),le.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Ft=0,qt=Q.length;Ft<qt;Ft++){let Vt=Q[Ft],Nt=Vt.object,Qe=Vt.geometry,Ht=Vt.material,At=Vt.group;if(Ht.side===Kt&&Nt.layers.test(oe.layers)){let Cn=Ht.side;Ht.side=An,Ht.needsUpdate=!0,Ba(Nt,ae,oe,Qe,Ht,At),Ht.side=Cn,Ht.needsUpdate=!0,gt=!0}}gt===!0&&(_e.updateMultisampleRenderTarget(Ee),_e.updateRenderTargetMipmap(Ee))}y.setRenderTarget(qe,Ve,tt),y.setClearColor(k,O),$e!==void 0&&(oe.viewport=$e),y.toneMapping=st}function Gr(N,Q,ae){let oe=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,Ee=N.length;ee<Ee;ee++){let Ne=N[ee],qe=Ne.object,Ve=Ne.geometry,tt=Ne.group,st=Ne.material;st.allowOverride===!0&&oe!==null&&(st=oe),qe.layers.test(ae.layers)&&Ba(qe,Q,ae,Ve,st,tt)}}function Ba(N,Q,ae,oe,ee,Ee){N.onBeforeRender(y,Q,ae,oe,ee,Ee),N.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ee.onBeforeRender(y,Q,ae,oe,N,Ee),ee.transparent===!0&&ee.side===Kt&&ee.forceSinglePass===!1?(ee.side=An,ee.needsUpdate=!0,y.renderBufferDirect(ae,Q,oe,ee,N,Ee),ee.side=ar,ee.needsUpdate=!0,y.renderBufferDirect(ae,Q,oe,ee,N,Ee),ee.side=Kt):y.renderBufferDirect(ae,Q,oe,ee,N,Ee),N.onAfterRender(y,Q,ae,oe,ee,Ee)}function Vr(N,Q,ae){Q.isScene!==!0&&(Q=me);let oe=re.get(N),ee=m.state.lights,Ee=m.state.shadowsArray,Ne=ee.state.version,qe=fe.getParameters(N,ee.state,Ee,Q,ae),Ve=fe.getProgramCacheKey(qe),tt=oe.programs;oe.environment=N.isMeshStandardMaterial?Q.environment:null,oe.fog=Q.fog,oe.envMap=(N.isMeshStandardMaterial?je:We).get(N.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&N.envMap===null?Q.environmentRotation:N.envMapRotation,tt===void 0&&(N.addEventListener("dispose",be),tt=new Map,oe.programs=tt);let st=tt.get(Ve);if(st!==void 0){if(oe.currentProgram===st&&oe.lightsStateVersion===Ne)return Va(N,qe),st}else qe.uniforms=fe.getUniforms(N),N.onBeforeCompile(qe,y),st=fe.acquireProgram(qe,Ve),tt.set(Ve,st),oe.uniforms=qe.uniforms;let $e=oe.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&($e.clippingPlanes=Ae.uniform),Va(N,qe),oe.needsLights=uc(N),oe.lightsStateVersion=Ne,oe.needsLights&&($e.ambientLightColor.value=ee.state.ambient,$e.lightProbe.value=ee.state.probe,$e.directionalLights.value=ee.state.directional,$e.directionalLightShadows.value=ee.state.directionalShadow,$e.spotLights.value=ee.state.spot,$e.spotLightShadows.value=ee.state.spotShadow,$e.rectAreaLights.value=ee.state.rectArea,$e.ltc_1.value=ee.state.rectAreaLTC1,$e.ltc_2.value=ee.state.rectAreaLTC2,$e.pointLights.value=ee.state.point,$e.pointLightShadows.value=ee.state.pointShadow,$e.hemisphereLights.value=ee.state.hemi,$e.directionalShadowMap.value=ee.state.directionalShadowMap,$e.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,$e.spotShadowMap.value=ee.state.spotShadowMap,$e.spotLightMatrix.value=ee.state.spotLightMatrix,$e.spotLightMap.value=ee.state.spotLightMap,$e.pointShadowMap.value=ee.state.pointShadowMap,$e.pointShadowMatrix.value=ee.state.pointShadowMatrix),oe.currentProgram=st,oe.uniformsList=null,st}function Ga(N){if(N.uniformsList===null){let Q=N.currentProgram.getUniforms();N.uniformsList=_a.seqWithValue(Q.seq,N.uniforms)}return N.uniformsList}function Va(N,Q){let ae=re.get(N);ae.outputColorSpace=Q.outputColorSpace,ae.batching=Q.batching,ae.batchingColor=Q.batchingColor,ae.instancing=Q.instancing,ae.instancingColor=Q.instancingColor,ae.instancingMorph=Q.instancingMorph,ae.skinning=Q.skinning,ae.morphTargets=Q.morphTargets,ae.morphNormals=Q.morphNormals,ae.morphColors=Q.morphColors,ae.morphTargetsCount=Q.morphTargetsCount,ae.numClippingPlanes=Q.numClippingPlanes,ae.numIntersection=Q.numClipIntersection,ae.vertexAlphas=Q.vertexAlphas,ae.vertexTangents=Q.vertexTangents,ae.toneMapping=Q.toneMapping}function lc(N,Q,ae,oe,ee){Q.isScene!==!0&&(Q=me),_e.resetTextureUnits();let Ee=Q.fog,Ne=oe.isMeshStandardMaterial?Q.environment:null,qe=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Zr,Ve=(oe.isMeshStandardMaterial?je:We).get(oe.envMap||Ne),tt=oe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,st=!!ae.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),$e=!!ae.morphAttributes.position,gt=!!ae.morphAttributes.normal,Ft=!!ae.morphAttributes.color,qt=dr;oe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(qt=y.toneMapping);let Vt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Nt=Vt!==void 0?Vt.length:0,Qe=re.get(oe),Ht=m.state.lights;if(H===!0&&(Z===!0||N!==v)){let xn=N===v&&oe.id===S;Ae.setState(oe,N,xn)}let At=!1;oe.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Ht.state.version||Qe.outputColorSpace!==qe||ee.isBatchedMesh&&Qe.batching===!1||!ee.isBatchedMesh&&Qe.batching===!0||ee.isBatchedMesh&&Qe.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Qe.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Qe.instancing===!1||!ee.isInstancedMesh&&Qe.instancing===!0||ee.isSkinnedMesh&&Qe.skinning===!1||!ee.isSkinnedMesh&&Qe.skinning===!0||ee.isInstancedMesh&&Qe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Qe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Qe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Qe.instancingMorph===!1&&ee.morphTexture!==null||Qe.envMap!==Ve||oe.fog===!0&&Qe.fog!==Ee||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Ae.numPlanes||Qe.numIntersection!==Ae.numIntersection)||Qe.vertexAlphas!==tt||Qe.vertexTangents!==st||Qe.morphTargets!==$e||Qe.morphNormals!==gt||Qe.morphColors!==Ft||Qe.toneMapping!==qt||Qe.morphTargetsCount!==Nt)&&(At=!0):(At=!0,Qe.__version=oe.version);let Cn=Qe.currentProgram;At===!0&&(Cn=Vr(oe,Q,ee));let Qi=!1,In=!1,br=!1,Wt=Cn.getUniforms(),kn=Qe.uniforms;if(ue.useProgram(Cn.program)&&(Qi=!0,In=!0,br=!0),oe.id!==S&&(S=oe.id,In=!0),Qi||v!==N){ue.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Wt.setValue(V,"projectionMatrix",N.projectionMatrix),Wt.setValue(V,"viewMatrix",N.matrixWorldInverse);let Sn=Wt.map.cameraPosition;Sn!==void 0&&Sn.setValue(V,ye.setFromMatrixPosition(N.matrixWorld)),he.logarithmicDepthBuffer&&Wt.setValue(V,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Wt.setValue(V,"isOrthographic",N.isOrthographicCamera===!0),v!==N&&(v=N,In=!0,br=!0)}if(ee.isSkinnedMesh){Wt.setOptional(V,ee,"bindMatrix"),Wt.setOptional(V,ee,"bindMatrixInverse");let xn=ee.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Wt.setValue(V,"boneTexture",xn.boneTexture,_e))}ee.isBatchedMesh&&(Wt.setOptional(V,ee,"batchingTexture"),Wt.setValue(V,"batchingTexture",ee._matricesTexture,_e),Wt.setOptional(V,ee,"batchingIdTexture"),Wt.setValue(V,"batchingIdTexture",ee._indirectTexture,_e),Wt.setOptional(V,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Wt.setValue(V,"batchingColorTexture",ee._colorsTexture,_e));let Nn=ae.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&Te.update(ee,ae,Cn),(In||Qe.receiveShadow!==ee.receiveShadow)&&(Qe.receiveShadow=ee.receiveShadow,Wt.setValue(V,"receiveShadow",ee.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(kn.envMap.value=Ve,kn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Q.environment!==null&&(kn.envMapIntensity.value=Q.environmentIntensity),In&&(Wt.setValue(V,"toneMappingExposure",y.toneMappingExposure),Qe.needsLights&&hc(kn,br),Ee&&oe.fog===!0&&ve.refreshFogUniforms(kn,Ee),ve.refreshMaterialUniforms(kn,oe,R,I,m.state.transmissionRenderTarget[N.id]),_a.upload(V,Ga(Qe),kn,_e)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(_a.upload(V,Ga(Qe),kn,_e),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Wt.setValue(V,"center",ee.center),Wt.setValue(V,"modelViewMatrix",ee.modelViewMatrix),Wt.setValue(V,"normalMatrix",ee.normalMatrix),Wt.setValue(V,"modelMatrix",ee.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let xn=oe.uniformsGroups;for(let Sn=0,Fs=xn.length;Sn<Fs;Sn++){let Fi=xn[Sn];ht.update(Fi,Cn),ht.bind(Fi,Cn)}}return Cn}function hc(N,Q){N.ambientLightColor.needsUpdate=Q,N.lightProbe.needsUpdate=Q,N.directionalLights.needsUpdate=Q,N.directionalLightShadows.needsUpdate=Q,N.pointLights.needsUpdate=Q,N.pointLightShadows.needsUpdate=Q,N.spotLights.needsUpdate=Q,N.spotLightShadows.needsUpdate=Q,N.rectAreaLights.needsUpdate=Q,N.hemisphereLights.needsUpdate=Q}function uc(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(N,Q,ae){let oe=re.get(N);oe.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),re.get(N.texture).__webglTexture=Q,re.get(N.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ae,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Q){let ae=re.get(N);ae.__webglFramebuffer=Q,ae.__useDefaultFramebuffer=Q===void 0};let fc=V.createFramebuffer();this.setRenderTarget=function(N,Q=0,ae=0){C=N,E=Q,D=ae;let oe=!0,ee=null,Ee=!1,Ne=!1;if(N){let Ve=re.get(N);if(Ve.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(V.FRAMEBUFFER,null),oe=!1;else if(Ve.__webglFramebuffer===void 0)_e.setupRenderTarget(N);else if(Ve.__hasExternalTextures)_e.rebindTextures(N,re.get(N.texture).__webglTexture,re.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let $e=N.depthTexture;if(Ve.__boundDepthTexture!==$e){if($e!==null&&re.has($e)&&(N.width!==$e.image.width||N.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(N)}}let tt=N.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ne=!0);let st=re.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(st[Q])?ee=st[Q][ae]:ee=st[Q],Ee=!0):N.samples>0&&_e.useMultisampledRTT(N)===!1?ee=re.get(N).__webglMultisampledFramebuffer:Array.isArray(st)?ee=st[ae]:ee=st,w.copy(N.viewport),B.copy(N.scissor),U=N.scissorTest}else w.copy(ne).multiplyScalar(R).floor(),B.copy($).multiplyScalar(R).floor(),U=J;if(ae!==0&&(ee=fc),ue.bindFramebuffer(V.FRAMEBUFFER,ee)&&oe&&ue.drawBuffers(N,ee),ue.viewport(w),ue.scissor(B),ue.setScissorTest(U),Ee){let Ve=re.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ve.__webglTexture,ae)}else if(Ne){let Ve=Q;for(let tt=0;tt<N.textures.length;tt++){let st=re.get(N.textures[tt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+tt,st.__webglTexture,ae,Ve)}}else if(N!==null&&ae!==0){let Ve=re.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ve.__webglTexture,ae)}S=-1},this.readRenderTargetPixels=function(N,Q,ae,oe,ee,Ee,Ne,qe=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ve=Ve[Ne]),Ve){ue.bindFramebuffer(V.FRAMEBUFFER,Ve);try{let tt=N.textures[qe],st=tt.format,$e=tt.type;if(!he.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=N.width-oe&&ae>=0&&ae<=N.height-ee&&(N.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+qe),V.readPixels(Q,ae,oe,ee,Ze.convert(st),Ze.convert($e),Ee))}finally{let tt=C!==null?re.get(C).__webglFramebuffer:null;ue.bindFramebuffer(V.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(N,Q,ae,oe,ee,Ee,Ne,qe=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ve=Ve[Ne]),Ve)if(Q>=0&&Q<=N.width-oe&&ae>=0&&ae<=N.height-ee){ue.bindFramebuffer(V.FRAMEBUFFER,Ve);let tt=N.textures[qe],st=tt.format,$e=tt.type;if(!he.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.bufferData(V.PIXEL_PACK_BUFFER,Ee.byteLength,V.STREAM_READ),N.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+qe),V.readPixels(Q,ae,oe,ee,Ze.convert(st),Ze.convert($e),0);let Ft=C!==null?re.get(C).__webglFramebuffer:null;ue.bindFramebuffer(V.FRAMEBUFFER,Ft);let qt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Jm(V,qt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ee),V.deleteBuffer(gt),V.deleteSync(qt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Q=null,ae=0){let oe=Math.pow(2,-ae),ee=Math.floor(N.image.width*oe),Ee=Math.floor(N.image.height*oe),Ne=Q!==null?Q.x:0,qe=Q!==null?Q.y:0;_e.setTexture2D(N,0),V.copyTexSubImage2D(V.TEXTURE_2D,ae,0,0,Ne,qe,ee,Ee),ue.unbindTexture()};let dc=V.createFramebuffer(),pc=V.createFramebuffer();this.copyTextureToTexture=function(N,Q,ae=null,oe=null,ee=0,Ee=null){Ee===null&&(ee!==0?($r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=ee,ee=0):Ee=0);let Ne,qe,Ve,tt,st,$e,gt,Ft,qt,Vt=N.isCompressedTexture?N.mipmaps[Ee]:N.image;if(ae!==null)Ne=ae.max.x-ae.min.x,qe=ae.max.y-ae.min.y,Ve=ae.isBox3?ae.max.z-ae.min.z:1,tt=ae.min.x,st=ae.min.y,$e=ae.isBox3?ae.min.z:0;else{let Nn=Math.pow(2,-ee);Ne=Math.floor(Vt.width*Nn),qe=Math.floor(Vt.height*Nn),N.isDataArrayTexture?Ve=Vt.depth:N.isData3DTexture?Ve=Math.floor(Vt.depth*Nn):Ve=1,tt=0,st=0,$e=0}oe!==null?(gt=oe.x,Ft=oe.y,qt=oe.z):(gt=0,Ft=0,qt=0);let Nt=Ze.convert(Q.format),Qe=Ze.convert(Q.type),Ht;Q.isData3DTexture?(_e.setTexture3D(Q,0),Ht=V.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(_e.setTexture2DArray(Q,0),Ht=V.TEXTURE_2D_ARRAY):(_e.setTexture2D(Q,0),Ht=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Q.unpackAlignment);let At=V.getParameter(V.UNPACK_ROW_LENGTH),Cn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Qi=V.getParameter(V.UNPACK_SKIP_PIXELS),In=V.getParameter(V.UNPACK_SKIP_ROWS),br=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Vt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Vt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,tt),V.pixelStorei(V.UNPACK_SKIP_ROWS,st),V.pixelStorei(V.UNPACK_SKIP_IMAGES,$e);let Wt=N.isDataArrayTexture||N.isData3DTexture,kn=Q.isDataArrayTexture||Q.isData3DTexture;if(N.isDepthTexture){let Nn=re.get(N),xn=re.get(Q),Sn=re.get(Nn.__renderTarget),Fs=re.get(xn.__renderTarget);ue.bindFramebuffer(V.READ_FRAMEBUFFER,Sn.__webglFramebuffer),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,Fs.__webglFramebuffer);for(let Fi=0;Fi<Ve;Fi++)Wt&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,re.get(N).__webglTexture,ee,$e+Fi),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,re.get(Q).__webglTexture,Ee,qt+Fi)),V.blitFramebuffer(tt,st,Ne,qe,gt,Ft,Ne,qe,V.DEPTH_BUFFER_BIT,V.NEAREST);ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||N.isRenderTargetTexture||re.has(N)){let Nn=re.get(N),xn=re.get(Q);ue.bindFramebuffer(V.READ_FRAMEBUFFER,dc),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,pc);for(let Sn=0;Sn<Ve;Sn++)Wt?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nn.__webglTexture,ee,$e+Sn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Nn.__webglTexture,ee),kn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xn.__webglTexture,Ee,qt+Sn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xn.__webglTexture,Ee),ee!==0?V.blitFramebuffer(tt,st,Ne,qe,gt,Ft,Ne,qe,V.COLOR_BUFFER_BIT,V.NEAREST):kn?V.copyTexSubImage3D(Ht,Ee,gt,Ft,qt+Sn,tt,st,Ne,qe):V.copyTexSubImage2D(Ht,Ee,gt,Ft,tt,st,Ne,qe);ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else kn?N.isDataTexture||N.isData3DTexture?V.texSubImage3D(Ht,Ee,gt,Ft,qt,Ne,qe,Ve,Nt,Qe,Vt.data):Q.isCompressedArrayTexture?V.compressedTexSubImage3D(Ht,Ee,gt,Ft,qt,Ne,qe,Ve,Nt,Vt.data):V.texSubImage3D(Ht,Ee,gt,Ft,qt,Ne,qe,Ve,Nt,Qe,Vt):N.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ee,gt,Ft,Ne,qe,Nt,Qe,Vt.data):N.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ee,gt,Ft,Vt.width,Vt.height,Nt,Vt.data):V.texSubImage2D(V.TEXTURE_2D,Ee,gt,Ft,Ne,qe,Nt,Qe,Vt);V.pixelStorei(V.UNPACK_ROW_LENGTH,At),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Cn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Qi),V.pixelStorei(V.UNPACK_SKIP_ROWS,In),V.pixelStorei(V.UNPACK_SKIP_IMAGES,br),Ee===0&&Q.generateMipmaps&&V.generateMipmap(Ht),ue.unbindTexture()},this.copyTextureToTexture3D=function(N,Q,ae=null,oe=null,ee=0){return $r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,Q,ae,oe,ee)},this.initRenderTarget=function(N){re.get(N).__webglFramebuffer===void 0&&_e.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?_e.setTextureCube(N,0):N.isData3DTexture?_e.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?_e.setTexture2DArray(N,0):_e.setTexture2D(N,0),ue.unbindTexture()},this.resetState=function(){E=0,D=0,C=null,ue.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}}});var Dg=N_((Uo,_f)=>{var Ce=Ce||{};Ce.scope={};Ce.arrayIteratorImpl=function(i){var e=0;return function(){return e<i.length?{done:!1,value:i[e++]}:{done:!0}}};Ce.arrayIterator=function(i){return{next:Ce.arrayIteratorImpl(i)}};Ce.makeIterator=function(i){var e=typeof Symbol<"u"&&Symbol.iterator&&i[Symbol.iterator];return e?e.call(i):Ce.arrayIterator(i)};Ce.ASSUME_ES5=!1;Ce.ASSUME_NO_NATIVE_MAP=!1;Ce.ASSUME_NO_NATIVE_SET=!1;Ce.SIMPLE_FROUND_POLYFILL=!1;Ce.ISOLATE_POLYFILLS=!1;Ce.FORCE_POLYFILL_PROMISE=!1;Ce.FORCE_POLYFILL_PROMISE_WHEN_NO_UNHANDLED_REJECTION=!1;Ce.getGlobal=function(i){i=[typeof globalThis=="object"&&globalThis,i,typeof window=="object"&&window,typeof self=="object"&&self,typeof global=="object"&&global];for(var e=0;e<i.length;++e){var t=i[e];if(t&&t.Math==Math)return t}throw Error("Cannot find global object")};Ce.global=Ce.getGlobal(Uo);Ce.defineProperty=Ce.ASSUME_ES5||typeof Object.defineProperties=="function"?Object.defineProperty:function(i,e,t){return i==Array.prototype||i==Object.prototype||(i[e]=t.value),i};Ce.IS_SYMBOL_NATIVE=typeof Symbol=="function"&&typeof Symbol("x")=="symbol";Ce.TRUST_ES6_POLYFILLS=!Ce.ISOLATE_POLYFILLS||Ce.IS_SYMBOL_NATIVE;Ce.polyfills={};Ce.propertyToPolyfillSymbol={};Ce.POLYFILL_PREFIX="$jscp$";Ce.polyfill=function(i,e,t,n){e&&(Ce.ISOLATE_POLYFILLS?Ce.polyfillIsolated(i,e,t,n):Ce.polyfillUnisolated(i,e,t,n))};Ce.polyfillUnisolated=function(i,e,t,n){for(t=Ce.global,i=i.split("."),n=0;n<i.length-1;n++){var r=i[n];if(!(r in t))return;t=t[r]}i=i[i.length-1],n=t[i],e=e(n),e!=n&&e!=null&&Ce.defineProperty(t,i,{configurable:!0,writable:!0,value:e})};Ce.polyfillIsolated=function(i,e,t,n){var r=i.split(".");i=r.length===1,n=r[0],n=!i&&n in Ce.polyfills?Ce.polyfills:Ce.global;for(var s=0;s<r.length-1;s++){var a=r[s];if(!(a in n))return;n=n[a]}r=r[r.length-1],t=Ce.IS_SYMBOL_NATIVE&&t==="es6"?n[r]:null,e=e(t),e!=null&&(i?Ce.defineProperty(Ce.polyfills,r,{configurable:!0,writable:!0,value:e}):e!==t&&(Ce.propertyToPolyfillSymbol[r]===void 0&&(t=1e9*Math.random()>>>0,Ce.propertyToPolyfillSymbol[r]=Ce.IS_SYMBOL_NATIVE?Ce.global.Symbol(r):Ce.POLYFILL_PREFIX+t+"$"+r),Ce.defineProperty(n,Ce.propertyToPolyfillSymbol[r],{configurable:!0,writable:!0,value:e})))};Ce.polyfill("Promise",function(i){function e(){this.batch_=null}function t(a){return a instanceof r?a:new r(function(o,l){o(a)})}if(i&&(!(Ce.FORCE_POLYFILL_PROMISE||Ce.FORCE_POLYFILL_PROMISE_WHEN_NO_UNHANDLED_REJECTION&&typeof Ce.global.PromiseRejectionEvent>"u")||!Ce.global.Promise||Ce.global.Promise.toString().indexOf("[native code]")===-1))return i;e.prototype.asyncExecute=function(a){if(this.batch_==null){this.batch_=[];var o=this;this.asyncExecuteFunction(function(){o.executeBatch_()})}this.batch_.push(a)};var n=Ce.global.setTimeout;e.prototype.asyncExecuteFunction=function(a){n(a,0)},e.prototype.executeBatch_=function(){for(;this.batch_&&this.batch_.length;){var a=this.batch_;this.batch_=[];for(var o=0;o<a.length;++o){var l=a[o];a[o]=null;try{l()}catch(c){this.asyncThrow_(c)}}}this.batch_=null},e.prototype.asyncThrow_=function(a){this.asyncExecuteFunction(function(){throw a})};var r=function(a){this.state_=0,this.result_=void 0,this.onSettledCallbacks_=[],this.isRejectionHandled_=!1;var o=this.createResolveAndReject_();try{a(o.resolve,o.reject)}catch(l){o.reject(l)}};r.prototype.createResolveAndReject_=function(){function a(c){return function(u){l||(l=!0,c.call(o,u))}}var o=this,l=!1;return{resolve:a(this.resolveTo_),reject:a(this.reject_)}},r.prototype.resolveTo_=function(a){if(a===this)this.reject_(new TypeError("A Promise cannot resolve to itself"));else if(a instanceof r)this.settleSameAsPromise_(a);else{e:switch(typeof a){case"object":var o=a!=null;break e;case"function":o=!0;break e;default:o=!1}o?this.resolveToNonPromiseObj_(a):this.fulfill_(a)}},r.prototype.resolveToNonPromiseObj_=function(a){var o=void 0;try{o=a.then}catch(l){this.reject_(l);return}typeof o=="function"?this.settleSameAsThenable_(o,a):this.fulfill_(a)},r.prototype.reject_=function(a){this.settle_(2,a)},r.prototype.fulfill_=function(a){this.settle_(1,a)},r.prototype.settle_=function(a,o){if(this.state_!=0)throw Error("Cannot settle("+a+", "+o+"): Promise already settled in state"+this.state_);this.state_=a,this.result_=o,this.state_===2&&this.scheduleUnhandledRejectionCheck_(),this.executeOnSettledCallbacks_()},r.prototype.scheduleUnhandledRejectionCheck_=function(){var a=this;n(function(){if(a.notifyUnhandledRejection_()){var o=Ce.global.console;typeof o<"u"&&o.error(a.result_)}},1)},r.prototype.notifyUnhandledRejection_=function(){if(this.isRejectionHandled_)return!1;var a=Ce.global.CustomEvent,o=Ce.global.Event,l=Ce.global.dispatchEvent;return typeof l>"u"?!0:(typeof a=="function"?a=new a("unhandledrejection",{cancelable:!0}):typeof o=="function"?a=new o("unhandledrejection",{cancelable:!0}):(a=Ce.global.document.createEvent("CustomEvent"),a.initCustomEvent("unhandledrejection",!1,!0,a)),a.promise=this,a.reason=this.result_,l(a))},r.prototype.executeOnSettledCallbacks_=function(){if(this.onSettledCallbacks_!=null){for(var a=0;a<this.onSettledCallbacks_.length;++a)s.asyncExecute(this.onSettledCallbacks_[a]);this.onSettledCallbacks_=null}};var s=new e;return r.prototype.settleSameAsPromise_=function(a){var o=this.createResolveAndReject_();a.callWhenSettled_(o.resolve,o.reject)},r.prototype.settleSameAsThenable_=function(a,o){var l=this.createResolveAndReject_();try{a.call(o,l.resolve,l.reject)}catch(c){l.reject(c)}},r.prototype.then=function(a,o){function l(d,f){return typeof d=="function"?function(p){try{c(d(p))}catch(b){u(b)}}:f}var c,u,h=new r(function(d,f){c=d,u=f});return this.callWhenSettled_(l(a,c),l(o,u)),h},r.prototype.catch=function(a){return this.then(void 0,a)},r.prototype.callWhenSettled_=function(a,o){function l(){switch(c.state_){case 1:a(c.result_);break;case 2:o(c.result_);break;default:throw Error("Unexpected state: "+c.state_)}}var c=this;this.onSettledCallbacks_==null?s.asyncExecute(l):this.onSettledCallbacks_.push(l),this.isRejectionHandled_=!0},r.resolve=t,r.reject=function(a){return new r(function(o,l){l(a)})},r.race=function(a){return new r(function(o,l){for(var c=Ce.makeIterator(a),u=c.next();!u.done;u=c.next())t(u.value).callWhenSettled_(o,l)})},r.all=function(a){var o=Ce.makeIterator(a),l=o.next();return l.done?t([]):new r(function(c,u){function h(p){return function(b){d[p]=b,f--,f==0&&c(d)}}var d=[],f=0;do d.push(void 0),f++,t(l.value).callWhenSettled_(h(d.length-1),u),l=o.next();while(!l.done)})},r},"es6","es3");Ce.owns=function(i,e){return Object.prototype.hasOwnProperty.call(i,e)};Ce.assign=Ce.TRUST_ES6_POLYFILLS&&typeof Object.assign=="function"?Object.assign:function(i,e){for(var t=1;t<arguments.length;t++){var n=arguments[t];if(n)for(var r in n)Ce.owns(n,r)&&(i[r]=n[r])}return i};Ce.polyfill("Object.assign",function(i){return i||Ce.assign},"es6","es3");Ce.checkStringArgs=function(i,e,t){if(i==null)throw new TypeError("The 'this' value for String.prototype."+t+" must not be null or undefined");if(e instanceof RegExp)throw new TypeError("First argument to String.prototype."+t+" must not be a regular expression");return i+""};Ce.polyfill("String.prototype.startsWith",function(i){return i||function(e,t){var n=Ce.checkStringArgs(this,e,"startsWith");e+="";var r=n.length,s=e.length;t=Math.max(0,Math.min(t|0,n.length));for(var a=0;a<s&&t<r;)if(n[t++]!=e[a++])return!1;return a>=s}},"es6","es3");Ce.polyfill("Array.prototype.copyWithin",function(i){function e(t){return t=Number(t),t===1/0||t===-1/0?t:t|0}return i||function(t,n,r){var s=this.length;if(t=e(t),n=e(n),r=r===void 0?s:e(r),t=0>t?Math.max(s+t,0):Math.min(t,s),n=0>n?Math.max(s+n,0):Math.min(n,s),r=0>r?Math.max(s+r,0):Math.min(r,s),t<n)for(;n<r;)n in this?this[t++]=this[n++]:(delete this[t++],n++);else for(r=Math.min(r,s+n-t),t+=r-n;r>n;)--r in this?this[--t]=this[r]:delete this[--t];return this}},"es6","es3");Ce.typedArrayCopyWithin=function(i){return i||Array.prototype.copyWithin};Ce.polyfill("Int8Array.prototype.copyWithin",Ce.typedArrayCopyWithin,"es6","es5");Ce.polyfill("Uint8Array.prototype.copyWithin",Ce.typedArrayCopyWithin,"es6","es5");Ce.polyfill("Uint8ClampedArray.prototype.copyWithin",Ce.typedArrayCopyWithin,"es6","es5");Ce.polyfill("Int16Array.prototype.copyWithin",Ce.typedArrayCopyWithin,"es6","es5");Ce.polyfill("Uint16Array.prototype.copyWithin",Ce.typedArrayCopyWithin,"es6","es5");Ce.polyfill("Int32Array.prototype.copyWithin",Ce.typedArrayCopyWithin,"es6","es5");Ce.polyfill("Uint32Array.prototype.copyWithin",Ce.typedArrayCopyWithin,"es6","es5");Ce.polyfill("Float32Array.prototype.copyWithin",Ce.typedArrayCopyWithin,"es6","es5");Ce.polyfill("Float64Array.prototype.copyWithin",Ce.typedArrayCopyWithin,"es6","es5");var gf=(function(){var i=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(i=i||__filename),function(e){function t(A){return g.locateFile?g.locateFile(A,ge):ge+A}function n(A,z){if(A){var Y=We,we=A+z;for(z=A;Y[z]&&!(z>=we);)++z;if(16<z-A&&Y.buffer&&re)Y=re.decode(Y.subarray(A,z));else{for(we="";A<z;){var ut=Y[A++];if(ut&128){var It=Y[A++]&63;if((ut&224)==192)we+=String.fromCharCode((ut&31)<<6|It);else{var Ha=Y[A++]&63;ut=(ut&240)==224?(ut&15)<<12|It<<6|Ha:(ut&7)<<18|It<<12|Ha<<6|Y[A++]&63,65536>ut?we+=String.fromCharCode(ut):(ut-=65536,we+=String.fromCharCode(55296|ut>>10,56320|ut&1023))}}else we+=String.fromCharCode(ut)}Y=we}}else Y="";return Y}function r(){var A=ue.buffer;g.HEAP8=_e=new Int8Array(A),g.HEAP16=new Int16Array(A),g.HEAP32=je=new Int32Array(A),g.HEAPU8=We=new Uint8Array(A),g.HEAPU16=new Uint16Array(A),g.HEAPU32=G=new Uint32Array(A),g.HEAPF32=new Float32Array(A),g.HEAPF64=new Float64Array(A)}function s(A){throw g.onAbort&&g.onAbort(A),A="Aborted("+A+")",le(A),xe=!0,A=new WebAssembly.RuntimeError(A+". Build with -sASSERTIONS for more info."),$(A),A}function a(A){try{if(A==Pe&&he)return new Uint8Array(he);if(V)return V(A);throw"both async and sync fetching of the wasm failed"}catch(z){s(z)}}function o(){if(!he&&(Z||K)){if(typeof fetch=="function"&&!Pe.startsWith("file://"))return fetch(Pe,{credentials:"same-origin"}).then(function(A){if(!A.ok)throw"failed to load wasm binary file at '"+Pe+"'";return A.arrayBuffer()}).catch(function(){return a(Pe)});if(se)return new Promise(function(A,z){se(Pe,function(Y){A(new Uint8Array(Y))},z)})}return Promise.resolve().then(function(){return a(Pe)})}function l(A){for(;0<A.length;)A.shift()(g)}function c(A){this.excPtr=A,this.ptr=A-24,this.set_type=function(z){G[this.ptr+4>>2]=z},this.get_type=function(){return G[this.ptr+4>>2]},this.set_destructor=function(z){G[this.ptr+8>>2]=z},this.get_destructor=function(){return G[this.ptr+8>>2]},this.set_refcount=function(z){je[this.ptr>>2]=z},this.set_caught=function(z){_e[this.ptr+12>>0]=z?1:0},this.get_caught=function(){return _e[this.ptr+12>>0]!=0},this.set_rethrown=function(z){_e[this.ptr+13>>0]=z?1:0},this.get_rethrown=function(){return _e[this.ptr+13>>0]!=0},this.init=function(z,Y){this.set_adjusted_ptr(0),this.set_type(z),this.set_destructor(Y),this.set_refcount(0),this.set_caught(!1),this.set_rethrown(!1)},this.add_ref=function(){je[this.ptr>>2]+=1},this.release_ref=function(){var z=je[this.ptr>>2];return je[this.ptr>>2]=z-1,z===1},this.set_adjusted_ptr=function(z){G[this.ptr+16>>2]=z},this.get_adjusted_ptr=function(){return G[this.ptr+16>>2]},this.get_exception_ptr=function(){if(Tp(this.get_type()))return G[this.excPtr>>2];var z=this.get_adjusted_ptr();return z!==0?z:this.excPtr}}function u(){function A(){if(!mc&&(mc=!0,g.calledRun=!0,!xe)){if(ve=!0,l(te),ne(g),g.onRuntimeInitialized&&g.onRuntimeInitialized(),g.postRun)for(typeof g.postRun=="function"&&(g.postRun=[g.postRun]);g.postRun.length;)fe.unshift(g.postRun.shift());l(fe)}}if(!(0<de)){if(g.preRun)for(typeof g.preRun=="function"&&(g.preRun=[g.preRun]);g.preRun.length;)P.unshift(g.preRun.shift());l(P),0<de||(g.setStatus?(g.setStatus("Running..."),setTimeout(function(){setTimeout(function(){g.setStatus("")},1),A()},1)):A())}}function h(){}function d(A){return(A||h).__cache__}function f(A,z){var Y=d(z),we=Y[A];return we||(we=Object.create((z||h).prototype),we.ptr=A,Y[A]=we)}function p(A){if(typeof A=="string"){for(var z=0,Y=0;Y<A.length;++Y){var we=A.charCodeAt(Y);127>=we?z++:2047>=we?z+=2:55296<=we&&57343>=we?(z+=4,++Y):z+=3}if(z=Array(z+1),Y=0,we=z.length,0<we){we=Y+we-1;for(var ut=0;ut<A.length;++ut){var It=A.charCodeAt(ut);if(55296<=It&&57343>=It){var Ha=A.charCodeAt(++ut);It=65536+((It&1023)<<10)|Ha&1023}if(127>=It){if(Y>=we)break;z[Y++]=It}else{if(2047>=It){if(Y+1>=we)break;z[Y++]=192|It>>6}else{if(65535>=It){if(Y+2>=we)break;z[Y++]=224|It>>12}else{if(Y+3>=we)break;z[Y++]=240|It>>18,z[Y++]=128|It>>12&63}z[Y++]=128|It>>6&63}z[Y++]=128|It&63}}z[Y]=0}return A=vt.alloc(z,_e),vt.copy(z,_e,A),A}return A}function b(A){if(typeof A=="object"){var z=vt.alloc(A,_e);return vt.copy(A,_e,z),z}return A}function _(){throw"cannot construct a VoidPtr, no constructor in IDL"}function m(){this.ptr=nt(),d(m)[this.ptr]=this}function M(){this.ptr=ht(),d(M)[this.ptr]=this}function x(){this.ptr=Ie(),d(x)[this.ptr]=this}function y(){this.ptr=Se(),d(y)[this.ptr]=this}function T(){this.ptr=za(),d(T)[this.ptr]=this}function E(){this.ptr=Va(),d(E)[this.ptr]=this}function D(){this.ptr=fc(),d(D)[this.ptr]=this}function C(){this.ptr=Q(),d(C)[this.ptr]=this}function S(){this.ptr=Ne(),d(S)[this.ptr]=this}function v(){throw"cannot construct a Status, no constructor in IDL"}function w(){this.ptr=gt(),d(w)[this.ptr]=this}function B(){this.ptr=Nt(),d(B)[this.ptr]=this}function U(){this.ptr=Cn(),d(U)[this.ptr]=this}function k(){this.ptr=Wt(),d(k)[this.ptr]=this}function O(){this.ptr=Sn(),d(O)[this.ptr]=this}function F(){this.ptr=nd(),d(F)[this.ptr]=this}function I(){this.ptr=ad(),d(I)[this.ptr]=this}function R(){this.ptr=hd(),d(R)[this.ptr]=this}function L(){this.ptr=yd(),d(L)[this.ptr]=this}e=e===void 0?{}:e;var g=typeof e<"u"?e:{},ne,$;g.ready=new Promise(function(A,z){ne=A,$=z});var J=!1,W=!1;g.onRuntimeInitialized=function(){J=!0,W&&typeof g.onModuleLoaded=="function"&&g.onModuleLoaded(g)},g.onModuleParsed=function(){W=!0,J&&typeof g.onModuleLoaded=="function"&&g.onModuleLoaded(g)},g.isVersionSupported=function(A){return typeof A!="string"?!1:(A=A.split("."),2>A.length||3<A.length?!1:A[0]==1&&0<=A[1]&&5>=A[1]?!0:!(A[0]!=0||10<A[1]))};var H=Object.assign({},g),Z=typeof window=="object",K=typeof importScripts=="function",ye=!1,ge="";if(ye){var me=Rp("fs"),Be=Rp("path");ge=K?Be.dirname(ge)+"/":__dirname+"/";var Le=function(A,z){return A=A.startsWith("file://")?new URL(A):Be.normalize(A),me.readFileSync(A,z?void 0:"utf8")},V=function(A){return A=Le(A,!0),A.buffer||(A=new Uint8Array(A)),A},se=function(A,z,Y){A=A.startsWith("file://")?new URL(A):Be.normalize(A),me.readFile(A,function(we,ut){we?Y(we):z(ut.buffer)})};1<(void 0).argv.length&&(void 0).argv[1].replace(/\\/g,"/"),(void 0).argv.slice(2),g.inspect=function(){return"[Emscripten Module object]"}}else(Z||K)&&(K?ge=self.location.href:typeof document<"u"&&document.currentScript&&(ge=document.currentScript.src),i&&(ge=i),ge=ge.indexOf("blob:")!==0?ge.substr(0,ge.replace(/[?#].*/,"").lastIndexOf("/")+1):"",Le=function(A){var z=new XMLHttpRequest;return z.open("GET",A,!1),z.send(null),z.responseText},K&&(V=function(A){var z=new XMLHttpRequest;return z.open("GET",A,!1),z.responseType="arraybuffer",z.send(null),new Uint8Array(z.response)}),se=function(A,z,Y){var we=new XMLHttpRequest;we.open("GET",A,!0),we.responseType="arraybuffer",we.onload=function(){we.status==200||we.status==0&&we.response?z(we.response):Y()},we.onerror=Y,we.send(null)});g.print||console.log.bind(console);var le=g.printErr||console.warn.bind(console);Object.assign(g,H),H=null;var he;g.wasmBinary&&(he=g.wasmBinary),typeof WebAssembly!="object"&&s("no native wasm support detected");var ue,xe=!1,re=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0,_e,We,je,G,P=[],te=[],fe=[],ve=!1,de=0,Ge=null,Ae=null,Pe="draco_decoder_gltf.wasm";Pe.startsWith("data:application/octet-stream;base64,")||(Pe=t(Pe));var Je=0,Te={b:function(A,z,Y){throw new c(A).init(z,Y),Je++,A},a:function(){s("")},d:function(A,z,Y){We.copyWithin(A,z,z+Y)},c:function(A){var z=We.length;if(A>>>=0,2147483648<A)return!1;for(var Y=1;4>=Y;Y*=2){var we=z*(1+.2/Y);we=Math.min(we,A+100663296);var ut=Math;we=Math.max(A,we),ut=ut.min.call(ut,2147483648,we+(65536-we%65536)%65536);e:{we=ue.buffer;try{ue.grow(ut-we.byteLength+65535>>>16),r();var It=1;break e}catch{}It=void 0}if(It)return!0}return!1}};(function(){function A(ut,It){g.asm=ut.exports,ue=g.asm.e,r(),te.unshift(g.asm.f),de--,g.monitorRunDependencies&&g.monitorRunDependencies(de),de==0&&(Ge!==null&&(clearInterval(Ge),Ge=null),Ae&&(ut=Ae,Ae=null,ut()))}function z(ut){A(ut.instance)}function Y(ut){return o().then(function(It){return WebAssembly.instantiate(It,we)}).then(function(It){return It}).then(ut,function(It){le("failed to asynchronously prepare wasm: "+It),s(It)})}var we={a:Te};if(de++,g.monitorRunDependencies&&g.monitorRunDependencies(de),g.instantiateWasm)try{return g.instantiateWasm(we,A)}catch(ut){le("Module.instantiateWasm callback failed with error: "+ut),$(ut)}return(function(){return he||typeof WebAssembly.instantiateStreaming!="function"||Pe.startsWith("data:application/octet-stream;base64,")||Pe.startsWith("file://")||ye||typeof fetch!="function"?Y(z):fetch(Pe,{credentials:"same-origin"}).then(function(ut){return WebAssembly.instantiateStreaming(ut,we).then(z,function(It){return le("wasm streaming compile failed: "+It),le("falling back to ArrayBuffer instantiation"),Y(z)})})})().catch($),{}})();var Oe=g._emscripten_bind_VoidPtr___destroy___0=function(){return(Oe=g._emscripten_bind_VoidPtr___destroy___0=g.asm.h).apply(null,arguments)},nt=g._emscripten_bind_DecoderBuffer_DecoderBuffer_0=function(){return(nt=g._emscripten_bind_DecoderBuffer_DecoderBuffer_0=g.asm.i).apply(null,arguments)},Ze=g._emscripten_bind_DecoderBuffer_Init_2=function(){return(Ze=g._emscripten_bind_DecoderBuffer_Init_2=g.asm.j).apply(null,arguments)},ke=g._emscripten_bind_DecoderBuffer___destroy___0=function(){return(ke=g._emscripten_bind_DecoderBuffer___destroy___0=g.asm.k).apply(null,arguments)},ht=g._emscripten_bind_AttributeTransformData_AttributeTransformData_0=function(){return(ht=g._emscripten_bind_AttributeTransformData_AttributeTransformData_0=g.asm.l).apply(null,arguments)},X=g._emscripten_bind_AttributeTransformData_transform_type_0=function(){return(X=g._emscripten_bind_AttributeTransformData_transform_type_0=g.asm.m).apply(null,arguments)},Re=g._emscripten_bind_AttributeTransformData___destroy___0=function(){return(Re=g._emscripten_bind_AttributeTransformData___destroy___0=g.asm.n).apply(null,arguments)},Ie=g._emscripten_bind_GeometryAttribute_GeometryAttribute_0=function(){return(Ie=g._emscripten_bind_GeometryAttribute_GeometryAttribute_0=g.asm.o).apply(null,arguments)},He=g._emscripten_bind_GeometryAttribute___destroy___0=function(){return(He=g._emscripten_bind_GeometryAttribute___destroy___0=g.asm.p).apply(null,arguments)},Se=g._emscripten_bind_PointAttribute_PointAttribute_0=function(){return(Se=g._emscripten_bind_PointAttribute_PointAttribute_0=g.asm.q).apply(null,arguments)},be=g._emscripten_bind_PointAttribute_size_0=function(){return(be=g._emscripten_bind_PointAttribute_size_0=g.asm.r).apply(null,arguments)},Ye=g._emscripten_bind_PointAttribute_GetAttributeTransformData_0=function(){return(Ye=g._emscripten_bind_PointAttribute_GetAttributeTransformData_0=g.asm.s).apply(null,arguments)},ot=g._emscripten_bind_PointAttribute_attribute_type_0=function(){return(ot=g._emscripten_bind_PointAttribute_attribute_type_0=g.asm.t).apply(null,arguments)},Ot=g._emscripten_bind_PointAttribute_data_type_0=function(){return(Ot=g._emscripten_bind_PointAttribute_data_type_0=g.asm.u).apply(null,arguments)},Ct=g._emscripten_bind_PointAttribute_num_components_0=function(){return(Ct=g._emscripten_bind_PointAttribute_num_components_0=g.asm.v).apply(null,arguments)},ri=g._emscripten_bind_PointAttribute_normalized_0=function(){return(ri=g._emscripten_bind_PointAttribute_normalized_0=g.asm.w).apply(null,arguments)},Xn=g._emscripten_bind_PointAttribute_byte_stride_0=function(){return(Xn=g._emscripten_bind_PointAttribute_byte_stride_0=g.asm.x).apply(null,arguments)},Na=g._emscripten_bind_PointAttribute_byte_offset_0=function(){return(Na=g._emscripten_bind_PointAttribute_byte_offset_0=g.asm.y).apply(null,arguments)},Li=g._emscripten_bind_PointAttribute_unique_id_0=function(){return(Li=g._emscripten_bind_PointAttribute_unique_id_0=g.asm.z).apply(null,arguments)},Ls=g._emscripten_bind_PointAttribute___destroy___0=function(){return(Ls=g._emscripten_bind_PointAttribute___destroy___0=g.asm.A).apply(null,arguments)},za=g._emscripten_bind_AttributeQuantizationTransform_AttributeQuantizationTransform_0=function(){return(za=g._emscripten_bind_AttributeQuantizationTransform_AttributeQuantizationTransform_0=g.asm.B).apply(null,arguments)},Oa=g._emscripten_bind_AttributeQuantizationTransform_InitFromAttribute_1=function(){return(Oa=g._emscripten_bind_AttributeQuantizationTransform_InitFromAttribute_1=g.asm.C).apply(null,arguments)},Gr=g._emscripten_bind_AttributeQuantizationTransform_quantization_bits_0=function(){return(Gr=g._emscripten_bind_AttributeQuantizationTransform_quantization_bits_0=g.asm.D).apply(null,arguments)},Ba=g._emscripten_bind_AttributeQuantizationTransform_min_value_1=function(){return(Ba=g._emscripten_bind_AttributeQuantizationTransform_min_value_1=g.asm.E).apply(null,arguments)},Vr=g._emscripten_bind_AttributeQuantizationTransform_range_0=function(){return(Vr=g._emscripten_bind_AttributeQuantizationTransform_range_0=g.asm.F).apply(null,arguments)},Ga=g._emscripten_bind_AttributeQuantizationTransform___destroy___0=function(){return(Ga=g._emscripten_bind_AttributeQuantizationTransform___destroy___0=g.asm.G).apply(null,arguments)},Va=g._emscripten_bind_AttributeOctahedronTransform_AttributeOctahedronTransform_0=function(){return(Va=g._emscripten_bind_AttributeOctahedronTransform_AttributeOctahedronTransform_0=g.asm.H).apply(null,arguments)},lc=g._emscripten_bind_AttributeOctahedronTransform_InitFromAttribute_1=function(){return(lc=g._emscripten_bind_AttributeOctahedronTransform_InitFromAttribute_1=g.asm.I).apply(null,arguments)},hc=g._emscripten_bind_AttributeOctahedronTransform_quantization_bits_0=function(){return(hc=g._emscripten_bind_AttributeOctahedronTransform_quantization_bits_0=g.asm.J).apply(null,arguments)},uc=g._emscripten_bind_AttributeOctahedronTransform___destroy___0=function(){return(uc=g._emscripten_bind_AttributeOctahedronTransform___destroy___0=g.asm.K).apply(null,arguments)},fc=g._emscripten_bind_PointCloud_PointCloud_0=function(){return(fc=g._emscripten_bind_PointCloud_PointCloud_0=g.asm.L).apply(null,arguments)},dc=g._emscripten_bind_PointCloud_num_attributes_0=function(){return(dc=g._emscripten_bind_PointCloud_num_attributes_0=g.asm.M).apply(null,arguments)},pc=g._emscripten_bind_PointCloud_num_points_0=function(){return(pc=g._emscripten_bind_PointCloud_num_points_0=g.asm.N).apply(null,arguments)},N=g._emscripten_bind_PointCloud___destroy___0=function(){return(N=g._emscripten_bind_PointCloud___destroy___0=g.asm.O).apply(null,arguments)},Q=g._emscripten_bind_Mesh_Mesh_0=function(){return(Q=g._emscripten_bind_Mesh_Mesh_0=g.asm.P).apply(null,arguments)},ae=g._emscripten_bind_Mesh_num_faces_0=function(){return(ae=g._emscripten_bind_Mesh_num_faces_0=g.asm.Q).apply(null,arguments)},oe=g._emscripten_bind_Mesh_num_attributes_0=function(){return(oe=g._emscripten_bind_Mesh_num_attributes_0=g.asm.R).apply(null,arguments)},ee=g._emscripten_bind_Mesh_num_points_0=function(){return(ee=g._emscripten_bind_Mesh_num_points_0=g.asm.S).apply(null,arguments)},Ee=g._emscripten_bind_Mesh___destroy___0=function(){return(Ee=g._emscripten_bind_Mesh___destroy___0=g.asm.T).apply(null,arguments)},Ne=g._emscripten_bind_Metadata_Metadata_0=function(){return(Ne=g._emscripten_bind_Metadata_Metadata_0=g.asm.U).apply(null,arguments)},qe=g._emscripten_bind_Metadata___destroy___0=function(){return(qe=g._emscripten_bind_Metadata___destroy___0=g.asm.V).apply(null,arguments)},Ve=g._emscripten_bind_Status_code_0=function(){return(Ve=g._emscripten_bind_Status_code_0=g.asm.W).apply(null,arguments)},tt=g._emscripten_bind_Status_ok_0=function(){return(tt=g._emscripten_bind_Status_ok_0=g.asm.X).apply(null,arguments)},st=g._emscripten_bind_Status_error_msg_0=function(){return(st=g._emscripten_bind_Status_error_msg_0=g.asm.Y).apply(null,arguments)},$e=g._emscripten_bind_Status___destroy___0=function(){return($e=g._emscripten_bind_Status___destroy___0=g.asm.Z).apply(null,arguments)},gt=g._emscripten_bind_DracoFloat32Array_DracoFloat32Array_0=function(){return(gt=g._emscripten_bind_DracoFloat32Array_DracoFloat32Array_0=g.asm._).apply(null,arguments)},Ft=g._emscripten_bind_DracoFloat32Array_GetValue_1=function(){return(Ft=g._emscripten_bind_DracoFloat32Array_GetValue_1=g.asm.$).apply(null,arguments)},qt=g._emscripten_bind_DracoFloat32Array_size_0=function(){return(qt=g._emscripten_bind_DracoFloat32Array_size_0=g.asm.aa).apply(null,arguments)},Vt=g._emscripten_bind_DracoFloat32Array___destroy___0=function(){return(Vt=g._emscripten_bind_DracoFloat32Array___destroy___0=g.asm.ba).apply(null,arguments)},Nt=g._emscripten_bind_DracoInt8Array_DracoInt8Array_0=function(){return(Nt=g._emscripten_bind_DracoInt8Array_DracoInt8Array_0=g.asm.ca).apply(null,arguments)},Qe=g._emscripten_bind_DracoInt8Array_GetValue_1=function(){return(Qe=g._emscripten_bind_DracoInt8Array_GetValue_1=g.asm.da).apply(null,arguments)},Ht=g._emscripten_bind_DracoInt8Array_size_0=function(){return(Ht=g._emscripten_bind_DracoInt8Array_size_0=g.asm.ea).apply(null,arguments)},At=g._emscripten_bind_DracoInt8Array___destroy___0=function(){return(At=g._emscripten_bind_DracoInt8Array___destroy___0=g.asm.fa).apply(null,arguments)},Cn=g._emscripten_bind_DracoUInt8Array_DracoUInt8Array_0=function(){return(Cn=g._emscripten_bind_DracoUInt8Array_DracoUInt8Array_0=g.asm.ga).apply(null,arguments)},Qi=g._emscripten_bind_DracoUInt8Array_GetValue_1=function(){return(Qi=g._emscripten_bind_DracoUInt8Array_GetValue_1=g.asm.ha).apply(null,arguments)},In=g._emscripten_bind_DracoUInt8Array_size_0=function(){return(In=g._emscripten_bind_DracoUInt8Array_size_0=g.asm.ia).apply(null,arguments)},br=g._emscripten_bind_DracoUInt8Array___destroy___0=function(){return(br=g._emscripten_bind_DracoUInt8Array___destroy___0=g.asm.ja).apply(null,arguments)},Wt=g._emscripten_bind_DracoInt16Array_DracoInt16Array_0=function(){return(Wt=g._emscripten_bind_DracoInt16Array_DracoInt16Array_0=g.asm.ka).apply(null,arguments)},kn=g._emscripten_bind_DracoInt16Array_GetValue_1=function(){return(kn=g._emscripten_bind_DracoInt16Array_GetValue_1=g.asm.la).apply(null,arguments)},Nn=g._emscripten_bind_DracoInt16Array_size_0=function(){return(Nn=g._emscripten_bind_DracoInt16Array_size_0=g.asm.ma).apply(null,arguments)},xn=g._emscripten_bind_DracoInt16Array___destroy___0=function(){return(xn=g._emscripten_bind_DracoInt16Array___destroy___0=g.asm.na).apply(null,arguments)},Sn=g._emscripten_bind_DracoUInt16Array_DracoUInt16Array_0=function(){return(Sn=g._emscripten_bind_DracoUInt16Array_DracoUInt16Array_0=g.asm.oa).apply(null,arguments)},Fs=g._emscripten_bind_DracoUInt16Array_GetValue_1=function(){return(Fs=g._emscripten_bind_DracoUInt16Array_GetValue_1=g.asm.pa).apply(null,arguments)},Fi=g._emscripten_bind_DracoUInt16Array_size_0=function(){return(Fi=g._emscripten_bind_DracoUInt16Array_size_0=g.asm.qa).apply(null,arguments)},td=g._emscripten_bind_DracoUInt16Array___destroy___0=function(){return(td=g._emscripten_bind_DracoUInt16Array___destroy___0=g.asm.ra).apply(null,arguments)},nd=g._emscripten_bind_DracoInt32Array_DracoInt32Array_0=function(){return(nd=g._emscripten_bind_DracoInt32Array_DracoInt32Array_0=g.asm.sa).apply(null,arguments)},id=g._emscripten_bind_DracoInt32Array_GetValue_1=function(){return(id=g._emscripten_bind_DracoInt32Array_GetValue_1=g.asm.ta).apply(null,arguments)},rd=g._emscripten_bind_DracoInt32Array_size_0=function(){return(rd=g._emscripten_bind_DracoInt32Array_size_0=g.asm.ua).apply(null,arguments)},sd=g._emscripten_bind_DracoInt32Array___destroy___0=function(){return(sd=g._emscripten_bind_DracoInt32Array___destroy___0=g.asm.va).apply(null,arguments)},ad=g._emscripten_bind_DracoUInt32Array_DracoUInt32Array_0=function(){return(ad=g._emscripten_bind_DracoUInt32Array_DracoUInt32Array_0=g.asm.wa).apply(null,arguments)},od=g._emscripten_bind_DracoUInt32Array_GetValue_1=function(){return(od=g._emscripten_bind_DracoUInt32Array_GetValue_1=g.asm.xa).apply(null,arguments)},cd=g._emscripten_bind_DracoUInt32Array_size_0=function(){return(cd=g._emscripten_bind_DracoUInt32Array_size_0=g.asm.ya).apply(null,arguments)},ld=g._emscripten_bind_DracoUInt32Array___destroy___0=function(){return(ld=g._emscripten_bind_DracoUInt32Array___destroy___0=g.asm.za).apply(null,arguments)},hd=g._emscripten_bind_MetadataQuerier_MetadataQuerier_0=function(){return(hd=g._emscripten_bind_MetadataQuerier_MetadataQuerier_0=g.asm.Aa).apply(null,arguments)},ud=g._emscripten_bind_MetadataQuerier_HasEntry_2=function(){return(ud=g._emscripten_bind_MetadataQuerier_HasEntry_2=g.asm.Ba).apply(null,arguments)},fd=g._emscripten_bind_MetadataQuerier_GetIntEntry_2=function(){return(fd=g._emscripten_bind_MetadataQuerier_GetIntEntry_2=g.asm.Ca).apply(null,arguments)},dd=g._emscripten_bind_MetadataQuerier_GetIntEntryArray_3=function(){return(dd=g._emscripten_bind_MetadataQuerier_GetIntEntryArray_3=g.asm.Da).apply(null,arguments)},pd=g._emscripten_bind_MetadataQuerier_GetDoubleEntry_2=function(){return(pd=g._emscripten_bind_MetadataQuerier_GetDoubleEntry_2=g.asm.Ea).apply(null,arguments)},md=g._emscripten_bind_MetadataQuerier_GetStringEntry_2=function(){return(md=g._emscripten_bind_MetadataQuerier_GetStringEntry_2=g.asm.Fa).apply(null,arguments)},gd=g._emscripten_bind_MetadataQuerier_NumEntries_1=function(){return(gd=g._emscripten_bind_MetadataQuerier_NumEntries_1=g.asm.Ga).apply(null,arguments)},_d=g._emscripten_bind_MetadataQuerier_GetEntryName_2=function(){return(_d=g._emscripten_bind_MetadataQuerier_GetEntryName_2=g.asm.Ha).apply(null,arguments)},bd=g._emscripten_bind_MetadataQuerier___destroy___0=function(){return(bd=g._emscripten_bind_MetadataQuerier___destroy___0=g.asm.Ia).apply(null,arguments)},yd=g._emscripten_bind_Decoder_Decoder_0=function(){return(yd=g._emscripten_bind_Decoder_Decoder_0=g.asm.Ja).apply(null,arguments)},xd=g._emscripten_bind_Decoder_DecodeArrayToPointCloud_3=function(){return(xd=g._emscripten_bind_Decoder_DecodeArrayToPointCloud_3=g.asm.Ka).apply(null,arguments)},vd=g._emscripten_bind_Decoder_DecodeArrayToMesh_3=function(){return(vd=g._emscripten_bind_Decoder_DecodeArrayToMesh_3=g.asm.La).apply(null,arguments)},Md=g._emscripten_bind_Decoder_GetAttributeId_2=function(){return(Md=g._emscripten_bind_Decoder_GetAttributeId_2=g.asm.Ma).apply(null,arguments)},wd=g._emscripten_bind_Decoder_GetAttributeIdByName_2=function(){return(wd=g._emscripten_bind_Decoder_GetAttributeIdByName_2=g.asm.Na).apply(null,arguments)},Sd=g._emscripten_bind_Decoder_GetAttributeIdByMetadataEntry_3=function(){return(Sd=g._emscripten_bind_Decoder_GetAttributeIdByMetadataEntry_3=g.asm.Oa).apply(null,arguments)},Ad=g._emscripten_bind_Decoder_GetAttribute_2=function(){return(Ad=g._emscripten_bind_Decoder_GetAttribute_2=g.asm.Pa).apply(null,arguments)},Td=g._emscripten_bind_Decoder_GetAttributeByUniqueId_2=function(){return(Td=g._emscripten_bind_Decoder_GetAttributeByUniqueId_2=g.asm.Qa).apply(null,arguments)},Ed=g._emscripten_bind_Decoder_GetMetadata_1=function(){return(Ed=g._emscripten_bind_Decoder_GetMetadata_1=g.asm.Ra).apply(null,arguments)},Rd=g._emscripten_bind_Decoder_GetAttributeMetadata_2=function(){return(Rd=g._emscripten_bind_Decoder_GetAttributeMetadata_2=g.asm.Sa).apply(null,arguments)},Cd=g._emscripten_bind_Decoder_GetFaceFromMesh_3=function(){return(Cd=g._emscripten_bind_Decoder_GetFaceFromMesh_3=g.asm.Ta).apply(null,arguments)},Id=g._emscripten_bind_Decoder_GetTriangleStripsFromMesh_2=function(){return(Id=g._emscripten_bind_Decoder_GetTriangleStripsFromMesh_2=g.asm.Ua).apply(null,arguments)},Pd=g._emscripten_bind_Decoder_GetTrianglesUInt16Array_3=function(){return(Pd=g._emscripten_bind_Decoder_GetTrianglesUInt16Array_3=g.asm.Va).apply(null,arguments)},Dd=g._emscripten_bind_Decoder_GetTrianglesUInt32Array_3=function(){return(Dd=g._emscripten_bind_Decoder_GetTrianglesUInt32Array_3=g.asm.Wa).apply(null,arguments)},Ld=g._emscripten_bind_Decoder_GetAttributeFloat_3=function(){return(Ld=g._emscripten_bind_Decoder_GetAttributeFloat_3=g.asm.Xa).apply(null,arguments)},Fd=g._emscripten_bind_Decoder_GetAttributeFloatForAllPoints_3=function(){return(Fd=g._emscripten_bind_Decoder_GetAttributeFloatForAllPoints_3=g.asm.Ya).apply(null,arguments)},Ud=g._emscripten_bind_Decoder_GetAttributeIntForAllPoints_3=function(){return(Ud=g._emscripten_bind_Decoder_GetAttributeIntForAllPoints_3=g.asm.Za).apply(null,arguments)},kd=g._emscripten_bind_Decoder_GetAttributeInt8ForAllPoints_3=function(){return(kd=g._emscripten_bind_Decoder_GetAttributeInt8ForAllPoints_3=g.asm._a).apply(null,arguments)},Nd=g._emscripten_bind_Decoder_GetAttributeUInt8ForAllPoints_3=function(){return(Nd=g._emscripten_bind_Decoder_GetAttributeUInt8ForAllPoints_3=g.asm.$a).apply(null,arguments)},zd=g._emscripten_bind_Decoder_GetAttributeInt16ForAllPoints_3=function(){return(zd=g._emscripten_bind_Decoder_GetAttributeInt16ForAllPoints_3=g.asm.ab).apply(null,arguments)},Od=g._emscripten_bind_Decoder_GetAttributeUInt16ForAllPoints_3=function(){return(Od=g._emscripten_bind_Decoder_GetAttributeUInt16ForAllPoints_3=g.asm.bb).apply(null,arguments)},Bd=g._emscripten_bind_Decoder_GetAttributeInt32ForAllPoints_3=function(){return(Bd=g._emscripten_bind_Decoder_GetAttributeInt32ForAllPoints_3=g.asm.cb).apply(null,arguments)},Gd=g._emscripten_bind_Decoder_GetAttributeUInt32ForAllPoints_3=function(){return(Gd=g._emscripten_bind_Decoder_GetAttributeUInt32ForAllPoints_3=g.asm.db).apply(null,arguments)},Vd=g._emscripten_bind_Decoder_GetAttributeDataArrayForAllPoints_5=function(){return(Vd=g._emscripten_bind_Decoder_GetAttributeDataArrayForAllPoints_5=g.asm.eb).apply(null,arguments)},Hd=g._emscripten_bind_Decoder_SkipAttributeTransform_1=function(){return(Hd=g._emscripten_bind_Decoder_SkipAttributeTransform_1=g.asm.fb).apply(null,arguments)},Wd=g._emscripten_bind_Decoder_GetEncodedGeometryType_Deprecated_1=function(){return(Wd=g._emscripten_bind_Decoder_GetEncodedGeometryType_Deprecated_1=g.asm.gb).apply(null,arguments)},jd=g._emscripten_bind_Decoder_DecodeBufferToPointCloud_2=function(){return(jd=g._emscripten_bind_Decoder_DecodeBufferToPointCloud_2=g.asm.hb).apply(null,arguments)},qd=g._emscripten_bind_Decoder_DecodeBufferToMesh_2=function(){return(qd=g._emscripten_bind_Decoder_DecodeBufferToMesh_2=g.asm.ib).apply(null,arguments)},Xd=g._emscripten_bind_Decoder___destroy___0=function(){return(Xd=g._emscripten_bind_Decoder___destroy___0=g.asm.jb).apply(null,arguments)},Yd=g._emscripten_enum_draco_AttributeTransformType_ATTRIBUTE_INVALID_TRANSFORM=function(){return(Yd=g._emscripten_enum_draco_AttributeTransformType_ATTRIBUTE_INVALID_TRANSFORM=g.asm.kb).apply(null,arguments)},Kd=g._emscripten_enum_draco_AttributeTransformType_ATTRIBUTE_NO_TRANSFORM=function(){return(Kd=g._emscripten_enum_draco_AttributeTransformType_ATTRIBUTE_NO_TRANSFORM=g.asm.lb).apply(null,arguments)},Jd=g._emscripten_enum_draco_AttributeTransformType_ATTRIBUTE_QUANTIZATION_TRANSFORM=function(){return(Jd=g._emscripten_enum_draco_AttributeTransformType_ATTRIBUTE_QUANTIZATION_TRANSFORM=g.asm.mb).apply(null,arguments)},Zd=g._emscripten_enum_draco_AttributeTransformType_ATTRIBUTE_OCTAHEDRON_TRANSFORM=function(){return(Zd=g._emscripten_enum_draco_AttributeTransformType_ATTRIBUTE_OCTAHEDRON_TRANSFORM=g.asm.nb).apply(null,arguments)},$d=g._emscripten_enum_draco_GeometryAttribute_Type_INVALID=function(){return($d=g._emscripten_enum_draco_GeometryAttribute_Type_INVALID=g.asm.ob).apply(null,arguments)},Qd=g._emscripten_enum_draco_GeometryAttribute_Type_POSITION=function(){return(Qd=g._emscripten_enum_draco_GeometryAttribute_Type_POSITION=g.asm.pb).apply(null,arguments)},ep=g._emscripten_enum_draco_GeometryAttribute_Type_NORMAL=function(){return(ep=g._emscripten_enum_draco_GeometryAttribute_Type_NORMAL=g.asm.qb).apply(null,arguments)},tp=g._emscripten_enum_draco_GeometryAttribute_Type_COLOR=function(){return(tp=g._emscripten_enum_draco_GeometryAttribute_Type_COLOR=g.asm.rb).apply(null,arguments)},np=g._emscripten_enum_draco_GeometryAttribute_Type_TEX_COORD=function(){return(np=g._emscripten_enum_draco_GeometryAttribute_Type_TEX_COORD=g.asm.sb).apply(null,arguments)},ip=g._emscripten_enum_draco_GeometryAttribute_Type_GENERIC=function(){return(ip=g._emscripten_enum_draco_GeometryAttribute_Type_GENERIC=g.asm.tb).apply(null,arguments)},rp=g._emscripten_enum_draco_EncodedGeometryType_INVALID_GEOMETRY_TYPE=function(){return(rp=g._emscripten_enum_draco_EncodedGeometryType_INVALID_GEOMETRY_TYPE=g.asm.ub).apply(null,arguments)},sp=g._emscripten_enum_draco_EncodedGeometryType_POINT_CLOUD=function(){return(sp=g._emscripten_enum_draco_EncodedGeometryType_POINT_CLOUD=g.asm.vb).apply(null,arguments)},ap=g._emscripten_enum_draco_EncodedGeometryType_TRIANGULAR_MESH=function(){return(ap=g._emscripten_enum_draco_EncodedGeometryType_TRIANGULAR_MESH=g.asm.wb).apply(null,arguments)},op=g._emscripten_enum_draco_DataType_DT_INVALID=function(){return(op=g._emscripten_enum_draco_DataType_DT_INVALID=g.asm.xb).apply(null,arguments)},cp=g._emscripten_enum_draco_DataType_DT_INT8=function(){return(cp=g._emscripten_enum_draco_DataType_DT_INT8=g.asm.yb).apply(null,arguments)},lp=g._emscripten_enum_draco_DataType_DT_UINT8=function(){return(lp=g._emscripten_enum_draco_DataType_DT_UINT8=g.asm.zb).apply(null,arguments)},hp=g._emscripten_enum_draco_DataType_DT_INT16=function(){return(hp=g._emscripten_enum_draco_DataType_DT_INT16=g.asm.Ab).apply(null,arguments)},up=g._emscripten_enum_draco_DataType_DT_UINT16=function(){return(up=g._emscripten_enum_draco_DataType_DT_UINT16=g.asm.Bb).apply(null,arguments)},fp=g._emscripten_enum_draco_DataType_DT_INT32=function(){return(fp=g._emscripten_enum_draco_DataType_DT_INT32=g.asm.Cb).apply(null,arguments)},dp=g._emscripten_enum_draco_DataType_DT_UINT32=function(){return(dp=g._emscripten_enum_draco_DataType_DT_UINT32=g.asm.Db).apply(null,arguments)},pp=g._emscripten_enum_draco_DataType_DT_INT64=function(){return(pp=g._emscripten_enum_draco_DataType_DT_INT64=g.asm.Eb).apply(null,arguments)},mp=g._emscripten_enum_draco_DataType_DT_UINT64=function(){return(mp=g._emscripten_enum_draco_DataType_DT_UINT64=g.asm.Fb).apply(null,arguments)},gp=g._emscripten_enum_draco_DataType_DT_FLOAT32=function(){return(gp=g._emscripten_enum_draco_DataType_DT_FLOAT32=g.asm.Gb).apply(null,arguments)},_p=g._emscripten_enum_draco_DataType_DT_FLOAT64=function(){return(_p=g._emscripten_enum_draco_DataType_DT_FLOAT64=g.asm.Hb).apply(null,arguments)},bp=g._emscripten_enum_draco_DataType_DT_BOOL=function(){return(bp=g._emscripten_enum_draco_DataType_DT_BOOL=g.asm.Ib).apply(null,arguments)},yp=g._emscripten_enum_draco_DataType_DT_TYPES_COUNT=function(){return(yp=g._emscripten_enum_draco_DataType_DT_TYPES_COUNT=g.asm.Jb).apply(null,arguments)},xp=g._emscripten_enum_draco_StatusCode_OK=function(){return(xp=g._emscripten_enum_draco_StatusCode_OK=g.asm.Kb).apply(null,arguments)},vp=g._emscripten_enum_draco_StatusCode_DRACO_ERROR=function(){return(vp=g._emscripten_enum_draco_StatusCode_DRACO_ERROR=g.asm.Lb).apply(null,arguments)},Mp=g._emscripten_enum_draco_StatusCode_IO_ERROR=function(){return(Mp=g._emscripten_enum_draco_StatusCode_IO_ERROR=g.asm.Mb).apply(null,arguments)},wp=g._emscripten_enum_draco_StatusCode_INVALID_PARAMETER=function(){return(wp=g._emscripten_enum_draco_StatusCode_INVALID_PARAMETER=g.asm.Nb).apply(null,arguments)},Sp=g._emscripten_enum_draco_StatusCode_UNSUPPORTED_VERSION=function(){return(Sp=g._emscripten_enum_draco_StatusCode_UNSUPPORTED_VERSION=g.asm.Ob).apply(null,arguments)},Ap=g._emscripten_enum_draco_StatusCode_UNKNOWN_VERSION=function(){return(Ap=g._emscripten_enum_draco_StatusCode_UNKNOWN_VERSION=g.asm.Pb).apply(null,arguments)};g._malloc=function(){return(g._malloc=g.asm.Qb).apply(null,arguments)},g._free=function(){return(g._free=g.asm.Rb).apply(null,arguments)};var Tp=function(){return(Tp=g.asm.Sb).apply(null,arguments)};g.___start_em_js=11660,g.___stop_em_js=11758;var mc;if(Ae=function A(){mc||u(),mc||(Ae=A)},g.preInit)for(typeof g.preInit=="function"&&(g.preInit=[g.preInit]);0<g.preInit.length;)g.preInit.pop()();u(),h.prototype=Object.create(h.prototype),h.prototype.constructor=h,h.prototype.__class__=h,h.__cache__={},g.WrapperObject=h,g.getCache=d,g.wrapPointer=f,g.castObject=function(A,z){return f(A.ptr,z)},g.NULL=f(0),g.destroy=function(A){if(!A.__destroy__)throw"Error: Cannot destroy object. (Did you create it yourself?)";A.__destroy__(),delete d(A.__class__)[A.ptr]},g.compare=function(A,z){return A.ptr===z.ptr},g.getPointer=function(A){return A.ptr},g.getClass=function(A){return A.__class__};var vt={buffer:0,size:0,pos:0,temps:[],needed:0,prepare:function(){if(vt.needed){for(var A=0;A<vt.temps.length;A++)g._free(vt.temps[A]);vt.temps.length=0,g._free(vt.buffer),vt.buffer=0,vt.size+=vt.needed,vt.needed=0}vt.buffer||(vt.size+=128,vt.buffer=g._malloc(vt.size),vt.buffer||s(void 0)),vt.pos=0},alloc:function(A,z){return vt.buffer||s(void 0),A=A.length*z.BYTES_PER_ELEMENT,A=A+7&-8,vt.pos+A>=vt.size?(0<A||s(void 0),vt.needed+=A,z=g._malloc(A),vt.temps.push(z)):(z=vt.buffer+vt.pos,vt.pos+=A),z},copy:function(A,z,Y){switch(Y>>>=0,z.BYTES_PER_ELEMENT){case 2:Y>>>=1;break;case 4:Y>>>=2;break;case 8:Y>>>=3}for(var we=0;we<A.length;we++)z[Y+we]=A[we]}};return _.prototype=Object.create(h.prototype),_.prototype.constructor=_,_.prototype.__class__=_,_.__cache__={},g.VoidPtr=_,_.prototype.__destroy__=_.prototype.__destroy__=function(){Oe(this.ptr)},m.prototype=Object.create(h.prototype),m.prototype.constructor=m,m.prototype.__class__=m,m.__cache__={},g.DecoderBuffer=m,m.prototype.Init=m.prototype.Init=function(A,z){var Y=this.ptr;vt.prepare(),typeof A=="object"&&(A=b(A)),z&&typeof z=="object"&&(z=z.ptr),Ze(Y,A,z)},m.prototype.__destroy__=m.prototype.__destroy__=function(){ke(this.ptr)},M.prototype=Object.create(h.prototype),M.prototype.constructor=M,M.prototype.__class__=M,M.__cache__={},g.AttributeTransformData=M,M.prototype.transform_type=M.prototype.transform_type=function(){return X(this.ptr)},M.prototype.__destroy__=M.prototype.__destroy__=function(){Re(this.ptr)},x.prototype=Object.create(h.prototype),x.prototype.constructor=x,x.prototype.__class__=x,x.__cache__={},g.GeometryAttribute=x,x.prototype.__destroy__=x.prototype.__destroy__=function(){He(this.ptr)},y.prototype=Object.create(h.prototype),y.prototype.constructor=y,y.prototype.__class__=y,y.__cache__={},g.PointAttribute=y,y.prototype.size=y.prototype.size=function(){return be(this.ptr)},y.prototype.GetAttributeTransformData=y.prototype.GetAttributeTransformData=function(){return f(Ye(this.ptr),M)},y.prototype.attribute_type=y.prototype.attribute_type=function(){return ot(this.ptr)},y.prototype.data_type=y.prototype.data_type=function(){return Ot(this.ptr)},y.prototype.num_components=y.prototype.num_components=function(){return Ct(this.ptr)},y.prototype.normalized=y.prototype.normalized=function(){return!!ri(this.ptr)},y.prototype.byte_stride=y.prototype.byte_stride=function(){return Xn(this.ptr)},y.prototype.byte_offset=y.prototype.byte_offset=function(){return Na(this.ptr)},y.prototype.unique_id=y.prototype.unique_id=function(){return Li(this.ptr)},y.prototype.__destroy__=y.prototype.__destroy__=function(){Ls(this.ptr)},T.prototype=Object.create(h.prototype),T.prototype.constructor=T,T.prototype.__class__=T,T.__cache__={},g.AttributeQuantizationTransform=T,T.prototype.InitFromAttribute=T.prototype.InitFromAttribute=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),!!Oa(z,A)},T.prototype.quantization_bits=T.prototype.quantization_bits=function(){return Gr(this.ptr)},T.prototype.min_value=T.prototype.min_value=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),Ba(z,A)},T.prototype.range=T.prototype.range=function(){return Vr(this.ptr)},T.prototype.__destroy__=T.prototype.__destroy__=function(){Ga(this.ptr)},E.prototype=Object.create(h.prototype),E.prototype.constructor=E,E.prototype.__class__=E,E.__cache__={},g.AttributeOctahedronTransform=E,E.prototype.InitFromAttribute=E.prototype.InitFromAttribute=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),!!lc(z,A)},E.prototype.quantization_bits=E.prototype.quantization_bits=function(){return hc(this.ptr)},E.prototype.__destroy__=E.prototype.__destroy__=function(){uc(this.ptr)},D.prototype=Object.create(h.prototype),D.prototype.constructor=D,D.prototype.__class__=D,D.__cache__={},g.PointCloud=D,D.prototype.num_attributes=D.prototype.num_attributes=function(){return dc(this.ptr)},D.prototype.num_points=D.prototype.num_points=function(){return pc(this.ptr)},D.prototype.__destroy__=D.prototype.__destroy__=function(){N(this.ptr)},C.prototype=Object.create(h.prototype),C.prototype.constructor=C,C.prototype.__class__=C,C.__cache__={},g.Mesh=C,C.prototype.num_faces=C.prototype.num_faces=function(){return ae(this.ptr)},C.prototype.num_attributes=C.prototype.num_attributes=function(){return oe(this.ptr)},C.prototype.num_points=C.prototype.num_points=function(){return ee(this.ptr)},C.prototype.__destroy__=C.prototype.__destroy__=function(){Ee(this.ptr)},S.prototype=Object.create(h.prototype),S.prototype.constructor=S,S.prototype.__class__=S,S.__cache__={},g.Metadata=S,S.prototype.__destroy__=S.prototype.__destroy__=function(){qe(this.ptr)},v.prototype=Object.create(h.prototype),v.prototype.constructor=v,v.prototype.__class__=v,v.__cache__={},g.Status=v,v.prototype.code=v.prototype.code=function(){return Ve(this.ptr)},v.prototype.ok=v.prototype.ok=function(){return!!tt(this.ptr)},v.prototype.error_msg=v.prototype.error_msg=function(){return n(st(this.ptr))},v.prototype.__destroy__=v.prototype.__destroy__=function(){$e(this.ptr)},w.prototype=Object.create(h.prototype),w.prototype.constructor=w,w.prototype.__class__=w,w.__cache__={},g.DracoFloat32Array=w,w.prototype.GetValue=w.prototype.GetValue=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),Ft(z,A)},w.prototype.size=w.prototype.size=function(){return qt(this.ptr)},w.prototype.__destroy__=w.prototype.__destroy__=function(){Vt(this.ptr)},B.prototype=Object.create(h.prototype),B.prototype.constructor=B,B.prototype.__class__=B,B.__cache__={},g.DracoInt8Array=B,B.prototype.GetValue=B.prototype.GetValue=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),Qe(z,A)},B.prototype.size=B.prototype.size=function(){return Ht(this.ptr)},B.prototype.__destroy__=B.prototype.__destroy__=function(){At(this.ptr)},U.prototype=Object.create(h.prototype),U.prototype.constructor=U,U.prototype.__class__=U,U.__cache__={},g.DracoUInt8Array=U,U.prototype.GetValue=U.prototype.GetValue=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),Qi(z,A)},U.prototype.size=U.prototype.size=function(){return In(this.ptr)},U.prototype.__destroy__=U.prototype.__destroy__=function(){br(this.ptr)},k.prototype=Object.create(h.prototype),k.prototype.constructor=k,k.prototype.__class__=k,k.__cache__={},g.DracoInt16Array=k,k.prototype.GetValue=k.prototype.GetValue=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),kn(z,A)},k.prototype.size=k.prototype.size=function(){return Nn(this.ptr)},k.prototype.__destroy__=k.prototype.__destroy__=function(){xn(this.ptr)},O.prototype=Object.create(h.prototype),O.prototype.constructor=O,O.prototype.__class__=O,O.__cache__={},g.DracoUInt16Array=O,O.prototype.GetValue=O.prototype.GetValue=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),Fs(z,A)},O.prototype.size=O.prototype.size=function(){return Fi(this.ptr)},O.prototype.__destroy__=O.prototype.__destroy__=function(){td(this.ptr)},F.prototype=Object.create(h.prototype),F.prototype.constructor=F,F.prototype.__class__=F,F.__cache__={},g.DracoInt32Array=F,F.prototype.GetValue=F.prototype.GetValue=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),id(z,A)},F.prototype.size=F.prototype.size=function(){return rd(this.ptr)},F.prototype.__destroy__=F.prototype.__destroy__=function(){sd(this.ptr)},I.prototype=Object.create(h.prototype),I.prototype.constructor=I,I.prototype.__class__=I,I.__cache__={},g.DracoUInt32Array=I,I.prototype.GetValue=I.prototype.GetValue=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),od(z,A)},I.prototype.size=I.prototype.size=function(){return cd(this.ptr)},I.prototype.__destroy__=I.prototype.__destroy__=function(){ld(this.ptr)},R.prototype=Object.create(h.prototype),R.prototype.constructor=R,R.prototype.__class__=R,R.__cache__={},g.MetadataQuerier=R,R.prototype.HasEntry=R.prototype.HasEntry=function(A,z){var Y=this.ptr;return vt.prepare(),A&&typeof A=="object"&&(A=A.ptr),z=z&&typeof z=="object"?z.ptr:p(z),!!ud(Y,A,z)},R.prototype.GetIntEntry=R.prototype.GetIntEntry=function(A,z){var Y=this.ptr;return vt.prepare(),A&&typeof A=="object"&&(A=A.ptr),z=z&&typeof z=="object"?z.ptr:p(z),fd(Y,A,z)},R.prototype.GetIntEntryArray=R.prototype.GetIntEntryArray=function(A,z,Y){var we=this.ptr;vt.prepare(),A&&typeof A=="object"&&(A=A.ptr),z=z&&typeof z=="object"?z.ptr:p(z),Y&&typeof Y=="object"&&(Y=Y.ptr),dd(we,A,z,Y)},R.prototype.GetDoubleEntry=R.prototype.GetDoubleEntry=function(A,z){var Y=this.ptr;return vt.prepare(),A&&typeof A=="object"&&(A=A.ptr),z=z&&typeof z=="object"?z.ptr:p(z),pd(Y,A,z)},R.prototype.GetStringEntry=R.prototype.GetStringEntry=function(A,z){var Y=this.ptr;return vt.prepare(),A&&typeof A=="object"&&(A=A.ptr),z=z&&typeof z=="object"?z.ptr:p(z),n(md(Y,A,z))},R.prototype.NumEntries=R.prototype.NumEntries=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),gd(z,A)},R.prototype.GetEntryName=R.prototype.GetEntryName=function(A,z){var Y=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),n(_d(Y,A,z))},R.prototype.__destroy__=R.prototype.__destroy__=function(){bd(this.ptr)},L.prototype=Object.create(h.prototype),L.prototype.constructor=L,L.prototype.__class__=L,L.__cache__={},g.Decoder=L,L.prototype.DecodeArrayToPointCloud=L.prototype.DecodeArrayToPointCloud=function(A,z,Y){var we=this.ptr;return vt.prepare(),typeof A=="object"&&(A=b(A)),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),f(xd(we,A,z,Y),v)},L.prototype.DecodeArrayToMesh=L.prototype.DecodeArrayToMesh=function(A,z,Y){var we=this.ptr;return vt.prepare(),typeof A=="object"&&(A=b(A)),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),f(vd(we,A,z,Y),v)},L.prototype.GetAttributeId=L.prototype.GetAttributeId=function(A,z){var Y=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Md(Y,A,z)},L.prototype.GetAttributeIdByName=L.prototype.GetAttributeIdByName=function(A,z){var Y=this.ptr;return vt.prepare(),A&&typeof A=="object"&&(A=A.ptr),z=z&&typeof z=="object"?z.ptr:p(z),wd(Y,A,z)},L.prototype.GetAttributeIdByMetadataEntry=L.prototype.GetAttributeIdByMetadataEntry=function(A,z,Y){var we=this.ptr;return vt.prepare(),A&&typeof A=="object"&&(A=A.ptr),z=z&&typeof z=="object"?z.ptr:p(z),Y=Y&&typeof Y=="object"?Y.ptr:p(Y),Sd(we,A,z,Y)},L.prototype.GetAttribute=L.prototype.GetAttribute=function(A,z){var Y=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),f(Ad(Y,A,z),y)},L.prototype.GetAttributeByUniqueId=L.prototype.GetAttributeByUniqueId=function(A,z){var Y=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),f(Td(Y,A,z),y)},L.prototype.GetMetadata=L.prototype.GetMetadata=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),f(Ed(z,A),S)},L.prototype.GetAttributeMetadata=L.prototype.GetAttributeMetadata=function(A,z){var Y=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),f(Rd(Y,A,z),S)},L.prototype.GetFaceFromMesh=L.prototype.GetFaceFromMesh=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!Cd(we,A,z,Y)},L.prototype.GetTriangleStripsFromMesh=L.prototype.GetTriangleStripsFromMesh=function(A,z){var Y=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Id(Y,A,z)},L.prototype.GetTrianglesUInt16Array=L.prototype.GetTrianglesUInt16Array=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!Pd(we,A,z,Y)},L.prototype.GetTrianglesUInt32Array=L.prototype.GetTrianglesUInt32Array=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!Dd(we,A,z,Y)},L.prototype.GetAttributeFloat=L.prototype.GetAttributeFloat=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!Ld(we,A,z,Y)},L.prototype.GetAttributeFloatForAllPoints=L.prototype.GetAttributeFloatForAllPoints=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!Fd(we,A,z,Y)},L.prototype.GetAttributeIntForAllPoints=L.prototype.GetAttributeIntForAllPoints=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!Ud(we,A,z,Y)},L.prototype.GetAttributeInt8ForAllPoints=L.prototype.GetAttributeInt8ForAllPoints=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!kd(we,A,z,Y)},L.prototype.GetAttributeUInt8ForAllPoints=L.prototype.GetAttributeUInt8ForAllPoints=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!Nd(we,A,z,Y)},L.prototype.GetAttributeInt16ForAllPoints=L.prototype.GetAttributeInt16ForAllPoints=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!zd(we,A,z,Y)},L.prototype.GetAttributeUInt16ForAllPoints=L.prototype.GetAttributeUInt16ForAllPoints=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!Od(we,A,z,Y)},L.prototype.GetAttributeInt32ForAllPoints=L.prototype.GetAttributeInt32ForAllPoints=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!Bd(we,A,z,Y)},L.prototype.GetAttributeUInt32ForAllPoints=L.prototype.GetAttributeUInt32ForAllPoints=function(A,z,Y){var we=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),!!Gd(we,A,z,Y)},L.prototype.GetAttributeDataArrayForAllPoints=L.prototype.GetAttributeDataArrayForAllPoints=function(A,z,Y,we,ut){var It=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),Y&&typeof Y=="object"&&(Y=Y.ptr),we&&typeof we=="object"&&(we=we.ptr),ut&&typeof ut=="object"&&(ut=ut.ptr),!!Vd(It,A,z,Y,we,ut)},L.prototype.SkipAttributeTransform=L.prototype.SkipAttributeTransform=function(A){var z=this.ptr;A&&typeof A=="object"&&(A=A.ptr),Hd(z,A)},L.prototype.GetEncodedGeometryType_Deprecated=L.prototype.GetEncodedGeometryType_Deprecated=function(A){var z=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),Wd(z,A)},L.prototype.DecodeBufferToPointCloud=L.prototype.DecodeBufferToPointCloud=function(A,z){var Y=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),f(jd(Y,A,z),v)},L.prototype.DecodeBufferToMesh=L.prototype.DecodeBufferToMesh=function(A,z){var Y=this.ptr;return A&&typeof A=="object"&&(A=A.ptr),z&&typeof z=="object"&&(z=z.ptr),f(qd(Y,A,z),v)},L.prototype.__destroy__=L.prototype.__destroy__=function(){Xd(this.ptr)},(function(){function A(){g.ATTRIBUTE_INVALID_TRANSFORM=Yd(),g.ATTRIBUTE_NO_TRANSFORM=Kd(),g.ATTRIBUTE_QUANTIZATION_TRANSFORM=Jd(),g.ATTRIBUTE_OCTAHEDRON_TRANSFORM=Zd(),g.INVALID=$d(),g.POSITION=Qd(),g.NORMAL=ep(),g.COLOR=tp(),g.TEX_COORD=np(),g.GENERIC=ip(),g.INVALID_GEOMETRY_TYPE=rp(),g.POINT_CLOUD=sp(),g.TRIANGULAR_MESH=ap(),g.DT_INVALID=op(),g.DT_INT8=cp(),g.DT_UINT8=lp(),g.DT_INT16=hp(),g.DT_UINT16=up(),g.DT_INT32=fp(),g.DT_UINT32=dp(),g.DT_INT64=pp(),g.DT_UINT64=mp(),g.DT_FLOAT32=gp(),g.DT_FLOAT64=_p(),g.DT_BOOL=bp(),g.DT_TYPES_COUNT=yp(),g.OK=xp(),g.DRACO_ERROR=vp(),g.IO_ERROR=Mp(),g.INVALID_PARAMETER=wp(),g.UNSUPPORTED_VERSION=Sp(),g.UNKNOWN_VERSION=Ap()}ve?A():te.unshift(A)})(),typeof g.onModuleParsed=="function"&&g.onModuleParsed(),g.Decoder.prototype.GetEncodedGeometryType=function(A){if(A.__class__&&A.__class__===g.DecoderBuffer)return g.Decoder.prototype.GetEncodedGeometryType_Deprecated(A);if(8>A.byteLength)return g.INVALID_GEOMETRY_TYPE;switch(A[7]){case 0:return g.POINT_CLOUD;case 1:return g.TRIANGULAR_MESH;default:return g.INVALID_GEOMETRY_TYPE}},e.ready}})();typeof Uo=="object"&&typeof _f=="object"?_f.exports=gf:typeof define=="function"&&define.amd?define([],function(){return gf}):typeof Uo=="object"&&(Uo.DracoDecoderModule=gf)});var ya,Lg=Tt(()=>{ya=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:W:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:S86qdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz1jjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz1jjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:jjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z1jjjb8AazazcjdfaAcufad2fadz1jjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;G9Mqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:SPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbdnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:oDllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgkpklbaiakpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),s,a=WebAssembly.instantiate(r,{}).then(function(m){s=m.instance,s.exports.__wasm_call_ctors()});function o(m){for(var M=new Uint8Array(m.length),x=0;x<m.length;++x){var y=m.charCodeAt(x);M[x]=y>96?y-97:y>64?y-39:y+4}for(var T=0,x=0;x<m.length;++x)M[T++]=M[x]<60?n[M[x]]:(M[x]-60)*64+M[++x];return M.buffer.slice(0,T)}function l(m,M,x,y,T,E,D){var C=m.exports.sbrk,S=y+3&-4,v=C(S*T),w=C(E.length),B=new Uint8Array(m.exports.memory.buffer);B.set(E,w);var U=M(v,y,T,w,E.length);if(U==0&&D&&D(v,S,T),x.set(B.subarray(v,v+y*T)),C(v-C(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(m){var M={object:new Worker(m),pending:0,requests:{}};return M.object.onmessage=function(x){var y=x.data;M.pending-=y.count,M.requests[y.id][y.action](y.value),delete M.requests[y.id]},M}function p(m){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+_.name+";"+l.toString()+_.toString(),x=new Blob([M],{type:"text/javascript"}),y=URL.createObjectURL(x),T=h.length;T<m;++T)h[T]=f(y);for(var T=m;T<h.length;++T)h[T].object.postMessage({});h.length=m,URL.revokeObjectURL(y)}function b(m,M,x,y,T){for(var E=h[0],D=1;D<h.length;++D)h[D].pending<E.pending&&(E=h[D]);return new Promise(function(C,S){var v=new Uint8Array(x),w=++d;E.pending+=m,E.requests[w]={resolve:C,reject:S},E.object.postMessage({id:w,count:m,size:M,source:v,mode:y,filter:T},[v.buffer])})}function _(m){var M=m.data;if(!M.id)return self.close();self.ready.then(function(x){try{var y=new Uint8Array(M.count*M.size);l(x,x.exports[M.mode],y,M.count,M.size,M.source,x.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:y},[y.buffer])}catch(T){self.postMessage({id:M.id,count:M.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,M,x,y,T){l(s,s.exports.meshopt_decodeVertexBuffer,m,M,x,y,s.exports[c[T]])},decodeIndexBuffer:function(m,M,x,y){l(s,s.exports.meshopt_decodeIndexBuffer,m,M,x,y)},decodeIndexSequence:function(m,M,x,y){l(s,s.exports.meshopt_decodeIndexSequence,m,M,x,y)},decodeGltfBuffer:function(m,M,x,y,T,E){l(s,s.exports[u[T]],m,M,x,y,s.exports[c[E]])},decodeGltfBufferAsync:function(m,M,x,y,T){return h.length>0?b(m,M,x,u[y],c[T]):a.then(function(){var E=new Uint8Array(m*M);return l(s,s.exports[u[y]],E,m,M,x,s.exports[c[T]]),E})}}})()});function vf(i,e){var t=Z2(i);return t+8>i.length&&Ri(6,"invalid gzip data"),K2(i.subarray(t,-8),{i:2},e&&e.out||new ni($2(i)),e&&e.dictionary)}var ni,xa,B2,Fg,Ug,G2,kg,Ng,zg,V2,Og,H2,fA,xf,pr,Ut,ko,No,Ut,Ut,Ut,Ut,Bg,Ut,W2,j2,bf,Ei,yf,q2,X2,Y2,Ri,K2,J2,Z2,$2,Q2,e3,Gg=Tt(()=>{ni=Uint8Array,xa=Uint16Array,B2=Int32Array,Fg=new ni([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ug=new ni([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),G2=new ni([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),kg=function(i,e){for(var t=new xa(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new B2(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Ng=kg(Fg,2),zg=Ng.b,V2=Ng.r;zg[28]=258,V2[258]=28;Og=kg(Ug,0),H2=Og.b,fA=Og.r,xf=new xa(32768);for(Ut=0;Ut<32768;++Ut)pr=(Ut&43690)>>1|(Ut&21845)<<1,pr=(pr&52428)>>2|(pr&13107)<<2,pr=(pr&61680)>>4|(pr&3855)<<4,xf[Ut]=((pr&65280)>>8|(pr&255)<<8)>>1;ko=(function(i,e,t){for(var n=i.length,r=0,s=new xa(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new xa(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new xa(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],u=e-i[r],h=a[i[r]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)o[xf[h]>>l]=c}else for(o=new xa(n),r=0;r<n;++r)i[r]&&(o[r]=xf[a[i[r]-1]++]>>15-i[r]);return o}),No=new ni(288);for(Ut=0;Ut<144;++Ut)No[Ut]=8;for(Ut=144;Ut<256;++Ut)No[Ut]=9;for(Ut=256;Ut<280;++Ut)No[Ut]=7;for(Ut=280;Ut<288;++Ut)No[Ut]=8;Bg=new ni(32);for(Ut=0;Ut<32;++Ut)Bg[Ut]=5;W2=ko(No,9,1),j2=ko(Bg,5,1),bf=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Ei=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},yf=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},q2=function(i){return(i+7)/8|0},X2=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new ni(i.subarray(e,t))},Y2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ri=function(i,e,t){var n=new Error(e||Y2[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ri),!t)throw n;return n},K2=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new ni(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new ni(r*3));var c=function(Be){var Le=t.length;if(Be>Le){var V=new ni(Math.max(Le*2,Be));V.set(t),t=V}},u=e.f||0,h=e.p||0,d=e.b||0,f=e.l,p=e.d,b=e.m,_=e.n,m=r*8;do{if(!f){u=Ei(i,h,1);var M=Ei(i,h+1,3);if(h+=3,M)if(M==1)f=W2,p=j2,b=9,_=5;else if(M==2){var E=Ei(i,h,31)+257,D=Ei(i,h+10,15)+4,C=E+Ei(i,h+5,31)+1;h+=14;for(var S=new ni(C),v=new ni(19),w=0;w<D;++w)v[G2[w]]=Ei(i,h+w*3,7);h+=D*3;for(var B=bf(v),U=(1<<B)-1,k=ko(v,B,1),w=0;w<C;){var O=k[Ei(i,h,U)];h+=O&15;var x=O>>4;if(x<16)S[w++]=x;else{var F=0,I=0;for(x==16?(I=3+Ei(i,h,3),h+=2,F=S[w-1]):x==17?(I=3+Ei(i,h,7),h+=3):x==18&&(I=11+Ei(i,h,127),h+=7);I--;)S[w++]=F}}var R=S.subarray(0,E),L=S.subarray(E);b=bf(R),_=bf(L),f=ko(R,b,1),p=ko(L,_,1)}else Ri(1);else{var x=q2(h)+4,y=i[x-4]|i[x-3]<<8,T=x+y;if(T>r){l&&Ri(0);break}o&&c(d+y),t.set(i.subarray(x,T),d),e.b=d+=y,e.p=h=T*8,e.f=u;continue}if(h>m){l&&Ri(0);break}}o&&c(d+131072);for(var g=(1<<b)-1,ne=(1<<_)-1,$=h;;$=h){var F=f[yf(i,h)&g],J=F>>4;if(h+=F&15,h>m){l&&Ri(0);break}if(F||Ri(2),J<256)t[d++]=J;else if(J==256){$=h,f=null;break}else{var W=J-254;if(J>264){var w=J-257,H=Fg[w];W=Ei(i,h,(1<<H)-1)+zg[w],h+=H}var Z=p[yf(i,h)&ne],K=Z>>4;Z||Ri(3),h+=Z&15;var L=H2[K];if(K>3){var H=Ug[K];L+=yf(i,h)&(1<<H)-1,h+=H}if(h>m){l&&Ri(0);break}o&&c(d+131072);var ye=d+W;if(d<L){var ge=s-L,me=Math.min(L,ye);for(ge+d<0&&Ri(3);d<me;++d)t[d]=n[ge+d]}for(;d<ye;++d)t[d]=t[d-L]}}e.l=f,e.p=$,e.b=d,e.f=u,f&&(u=1,e.m=b,e.d=p,e.n=_)}while(!u);return d!=t.length&&a?X2(t,0,d):t.subarray(0,d)},J2=new ni(0),Z2=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Ri(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},$2=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};Q2=typeof TextDecoder<"u"&&new TextDecoder,e3=0;try{Q2.decode(J2,{stream:!0}),e3=1}catch{}});var Hg,Mf,Wg,wf,_h,jg,Vg=Tt(()=>{Hg=[["cast-486b41c656.bin",2375868],["reef-a2b7908c60.bin",2689544],["colors-d9ce05f339.bin",1956350]],Mf={"brain-coral-specimen_diff_2k.jpg":"brain-coral-specimen_diff_2k-05f1d1e52e.webp","coast_rocks_05_arm_2k.jpg":"coast_rocks_05_arm_2k-e610fb57fa.jpg","coast_rocks_05_diff_2k.jpg":"coast_rocks_05_diff_2k-3e95fdf095.jpg","coast_rocks_05_nor_gl_2k.jpg":"coast_rocks_05_nor_gl_2k-2392a5d3ac.jpg","coastal_cliff_02_arm_2k.jpg":"coastal_cliff_02_arm_2k-0aa3a5dc63.jpg","coastal_cliff_02_diff_2k.jpg":"coastal_cliff_02_diff_2k-f2d65dfc34.jpg","coastal_cliff_02_nor_gl_2k.jpg":"coastal_cliff_02_nor_gl_2k-98f4d74f4f.jpg","rock_face_01_arm_2k.jpg":"rock_face_01_arm_2k-4738d73c0c.jpg","rock_face_01_diff_2k.jpg":"rock_face_01_diff_2k-447525a84e.jpg","rock_face_01_nor_gl_2k.jpg":"rock_face_01_nor_gl_2k-751749444a.jpg","rock_face_04_arm_2k.jpg":"rock_face_04_arm_2k-37698fe51b.jpg","rock_face_04_diff_2k.jpg":"rock_face_04_diff_2k-297035d0c9.jpg","rock_face_04_nor_gl_2k.jpg":"rock_face_04_nor_gl_2k-56541dd68f.jpg","sea-fan-coral_diff_2k.jpg":"sea-fan-coral_diff_2k-53017d55b9.jpg","staghorn-coral-specimen_diff_2k.jpg":"staghorn-coral-specimen_diff_2k-8d83a97b13.webp","table-coral_diff_2k.jpg":"table-coral_diff_2k-e118ae948f.jpg","tides.png":"tides-7f923467ed.png"},Wg={"breath.mp3":"breath-f18485a7bc.mp3","call.mp3":"call-8d6d57c5a2.mp3","reply.mp3":"reply-8a163f99eb.mp3","rise.mp3":"rise-be2aff0f7c.mp3","score.mp3":"score-906174f1da.mp3","water.mp3":"water-89eab71bd8.mp3"},wf="light-c2f3420c7d.bin",_h={"breath-f18485a7bc.mp3":69092,"call-8d6d57c5a2.mp3":29252,"reply-8a163f99eb.mp3":97364,"rise-be2aff0f7c.mp3":101900,"score-906174f1da.mp3":1394348,"water-89eab71bd8.mp3":598364,"cast-486b41c656.bin":2375868,"reef-a2b7908c60.bin":2689544,"light-c2f3420c7d.bin":4302810,"tides-929be2e3ce.webp":456370,"brain-coral-specimen_diff_2k-05f1d1e52e.webp":154128,"coast_rocks_05_arm_2k-e610fb57fa.jpg":3063412,"coast_rocks_05_diff_2k-3e95fdf095.jpg":3549600,"coast_rocks_05_nor_gl_2k-2392a5d3ac.jpg":4858393,"coastal_cliff_02_arm_2k-0aa3a5dc63.jpg":2299007,"coastal_cliff_02_diff_2k-f2d65dfc34.jpg":2655313,"coastal_cliff_02_nor_gl_2k-98f4d74f4f.jpg":4057806,"rock_face_01_arm_2k-4738d73c0c.jpg":2592972,"rock_face_01_diff_2k-447525a84e.jpg":3167302,"rock_face_01_nor_gl_2k-751749444a.jpg":3970196,"rock_face_04_arm_2k-37698fe51b.jpg":2512407,"rock_face_04_diff_2k-297035d0c9.jpg":3929674,"rock_face_04_nor_gl_2k-56541dd68f.jpg":4439404,"sea-fan-coral_diff_2k-53017d55b9.jpg":543712,"staghorn-coral-specimen_diff_2k-8d83a97b13.webp":160198,"table-coral_diff_2k-e118ae948f.jpg":716702,"tides-7f923467ed.png":4152143,"colors-d9ce05f339.bin":1956350,"swim-5e4a093475.bin":1990384,"hand-1c77ab7c7e.bin":106552,"basalt-b2b9aecb36.jpg":751476,"ocean-a6e1cdfb05.bin":265185,"unpack-67f43de44f.bin":63395,"arrival-80f7d233a6.webp":125378,"depth-8feabe59f1.bin":1165005,"shallows-3fcb16b20a02.bin":144282,"field-29ffb8b3e38e.js":5005},jg="basalt-b2b9aecb36.jpg"});function t0(i){e0=i}function n0(i,e){$g.set(i,e),e(i)}function i0(i){Qg.push(i)}async function zo(i){t3(i,"\u6784\u5EFA\u6D0B\u6D41"),await new Promise(e=>setTimeout(e,8))}function qg(i,e){let t=new Uint8Array(i),n=4,r=a=>(n+=a,t.subarray(n-a,n)),s=JSON.parse(new TextDecoder().decode(r(new DataView(i).getUint32(0,!0))));for(let[a,o]of s)e(a,r(o));if(n!==t.length)throw Error("invalid starter")}function n3(i,e){let t=new i.Decoder,n=new i.Mesh,r=new dt,s=new i.DecoderBuffer,a=(o,l)=>{let c=i._malloc(o*4);try{return l(c)}finally{i._free(c)}};try{s.Init(e,e.length);let o=t.DecodeBufferToMesh(s,n);if(!o.ok()||!n.ptr)throw Error(o.error_msg());for(let[u,h]of Object.entries({position:i.POSITION,normal:i.NORMAL,uv:i.TEX_COORD,color:i.COLOR})){let d=t.GetAttributeId(n,h);if(d<0)continue;let f=t.GetAttribute(n,d),p=f.num_components(),b=n.num_points()*p,_=a(b,m=>(t.GetAttributeDataArrayForAllPoints(n,f,i.DT_FLOAT32,b*4,m),new Float32Array(i.HEAPF32.buffer,m,b).slice()));r.setAttribute(u,new Dt(_,p))}let l=n.num_faces()*3,c=a(l,u=>{t.GetTrianglesUInt32Array(n,l*4,u);let h=new Uint32Array(i.HEAPU32.buffer,u,l);return n.num_points()<65535?new Uint16Array(h):h.slice()});return r.setIndex(new Dt(c,1)),r}finally{i.destroy(s),i.destroy(n),i.destroy(t)}}async function r0(){let i=await window.tide.start;if(!i)throw Error("network");if(!ya.supported)throw Error("WebAssembly disabled");await zo(89);let e=await(0,Zg.default)({wasmBinary:vf(new Uint8Array(i[0]))});qg(i[1],(t,n)=>{Af[t]=new Blob([n],{type:"image/webp"})});for(let t of i.slice(2))qg(t,(n,r)=>{ps[n]=n3(e,r)});ps.Glove??=new dt,window.tide.start=null,await zo(93)}async function gs(i){let e=URL.createObjectURL(Af[i]);try{let t=await new Ao().loadAsync(e);return Mf[i]&&Ma.set(i,t),t}finally{URL.revokeObjectURL(e),delete Af[i]}}function Xg(i,e){let t=vf(new Uint8Array(i)),n=4,r=a=>(n+=a,t.subarray(n-a,n)),s=JSON.parse(new TextDecoder().decode(r(new DataView(t.buffer,t.byteOffset).getUint32(0,!0))));for(let a of s)e(a,r);if(n!==t.byteLength)throw Error("asset size")}async function i3(){let i={};await ya.ready;for(let[e,t]of Hg.slice(0,2)){let n=await xh(e,t,null,"low");Xg(n,({name:r,count:s,attrs:a,indices:o,indexBytes:l},c)=>{let u=i[r]=new dt;for(let{key:d,size:f,unit:p,bytes:b}of a){let _=c(b);if(p!==4)continue;let m=new Float32Array(s*f);ya.decodeVertexBuffer(new Uint8Array(m.buffer),s,f*4,_),u.setAttribute(d,new Dt(m,f))}let h=s>=65535?new Uint32Array(o):new Uint16Array(o);ya.decodeIndexSequence(new Uint8Array(h.buffer),o,h.BYTES_PER_ELEMENT,c(l)),u.setIndex(new Dt(h,1))}),await new Promise(r=>setTimeout(r,24))}Xg(await xh(wf,_h[wf],null,"low"),({name:e,count:t,attrs:n},r)=>{for(let{key:s,size:a,bytes:o}of n){let l=new Float32Array(t*a);ya.decodeVertexBuffer(new Uint8Array(l.buffer),t,a*4,r(o)),i[e].setAttribute(s,new Dt(l,a))}});for(let[e,t]of Object.entries(i)){let n=ps[e];$g.get(n)?.(t),n.dispose(),n.copy(t),await new Promise(r=>setTimeout(r,12))}for(let e of Qg)e();window.tide.shadowsChanged=!0,performance.mark("original-models")}async function Kg(i){let e=await xh(i,_h[i],null,"low"),t=i.endsWith(".png")?"image/png":i.endsWith(".jpg")?"image/jpeg":"image/webp",n=new Image,r=URL.createObjectURL(new Blob([e],{type:t}));try{return n.src=r,await n.decode(),n}finally{URL.revokeObjectURL(r)}}async function ms(){if(Sf||!Jg())return;Sf=!0,clearTimeout(Yg);let i=document.querySelector("#harbour .edge span:last-child"),e=()=>{let s=Ma.size+ +!bh+ +!yh;i&&(i.textContent=s?"\u539F\u753B\u540C\u6B65\u4E2D\u3000"+(19-s)+" / 19":"\u539F\u753B\u6750\u8D28\u5DF2\u5C31\u7EEA")},t=s=>s==="tides.png"?0:s.includes("coral")?1:s.includes("diff")?2:3,n=[...Ma.keys()].sort((s,a)=>t(s)-t(a));bh||n.unshift("#models"),yh||n.splice(2,0,"#relief"),e();async function r(){for(;n.length;){let s=n.shift();try{if(s==="#models")await i3(),bh=!0;else if(s==="#relief")e0(await Kg(jg)),yh=!0,window.tide.shadowsChanged=!0;else{let a=Ma.get(s),o=await Kg(Mf[s]);a.dispose(),a.image=o,a.needsUpdate=!0,Ma.delete(s)}e()}catch(a){console.warn("Retrying original asset",s,a)}await new Promise(a=>setTimeout(a,36))}}await Promise.all([r(),r(),r()]),Sf=!1,Jg()?(i&&(i.textContent="\u6B63\u5728\u91CD\u8FDE\u539F\u753B\u8D44\u6E90"),Yg=setTimeout(ms,5e3)):performance.mark("original-assets")}function vh(){window.tide.done(),setTimeout(ms,180),window.addEventListener("online",()=>ms())}async function s0(i){let e=Wg[i];return xh(e,_h[e],null,"high")}var Zg,t3,xh,Af,Ma,$g,Qg,ps,e0,bh,yh,Sf,Yg,Jg,Fr=Tt(()=>{on();Zg=O_(Dg(),1);Lg();Gg();Vg();({show:t3,load:xh}=window.tide),Af={},Ma=new Map,$g=new Map,Qg=[],ps={};bh=!1,yh=!1,Sf=!1;Jg=()=>Ma.size||!bh||!yh});var a0,o0=Tt(()=>{a0=`
  #ifdef DIVER
   float side=sign(coord.x);
   float sleeve=smoothstep(.174,.232,abs(coord.x))*(1.-smoothstep(.346,.423,coord.z));
   float cycle=3.44*swell+side*1.570796;
   float phase=sin(cycle);
   float amp=.76+.28*rush-.27*canyon;
   float rig=chart.x;
   float head=(abs(rig-2.)<.2||abs(rig-4.)<.2)?1.:0.;
   float fabric=(rig>.5&&rig<1.5||rig>4.5)?1.:0.;
   float flank=min(1.,abs(q.x)*6.);
   float arm=sleeve*(1.-head);
   float above=smoothstep(-.33,.065,coord.z);
   if(head>.5){
     float k=smoothstep(-.362,-.028,coord.z);
     q.y+=.076;
     q.xz=vec2(.0,-.306)+rotate2D(.325+.117*sin(.86*time))*(q.xz-vec2(.0,-.306));
     n.xz=rotate2D(.325+.117*sin(.86*time))*n.xz;
     q.yz=vec2(.081,-.317)+rotate2D(.334+.045*sin(time*1.38))*(q.yz-vec2(.081,-.317));
     if(rig>3.5){
       q.x+=(-.084+.074*sin(time*2.43+12.*coord.z))*k;
       q.z-=.074*k;
       q.y+=(.050*sin(time*1.87+11.*coord.z)+.113)*k;
     }
   }else{
     float reach=arm*above;
     float bend=arm*smoothstep(-.097,.08,coord.z);
     q.yz=vec2(-.02,.017)+rotate2D(bend*(.158+.15*sin(2.07*time+side*1.69)))*(q.yz-vec2(-.02,.017));
     q.x+=side*(.063+.05*sin(time*1.46+side*.9))*reach;
     q.y+=reach*.083+.026*sin(swell*1.87+side*.74)*arm;
     float limb=(1.-arm)*smoothstep(.115,.234,coord.z);
     float shin=smoothstep(.498,.684,coord.z);
     float foot=smoothstep(.844,1.026,coord.z);
     float flap=max(0.,coord.z-1.138);
     float release=sin(cycle-1.43)*amp;
     float hip=limb*(.038+canyon*.137+phase*.137*amp);
     float knee=-shin*amp*(.115+.137*cos(cycle+.75));
     float ankle=foot*(.092+.135*amp*cos(cycle-.49));
     q.y+=flap*flap*release*.63;
     n.z-=1.26*flap*release*n.y;
     q.yz=vec2(.047,.964)+rotate2D(ankle)*(q.yz-vec2(.047,.964));
     q.yz=vec2(-.019,.582)+rotate2D(knee)*(q.yz-vec2(-.019,.582));
     q.yz=vec2(.002,.16)+rotate2D(hip)*(q.yz-vec2(.002,.16));
     n.yz=rotate2D(ankle+knee+hip)*n.yz;
     q.x+=limb*(side*.064-.057*canyon)*smoothstep(.25,1.27,coord.z);
     if(fabric>.5){
       float zone=limb*(1.-smoothstep(.85,.96,coord.z));
       float fold=195.*coord.z+31.*coord.x+sin(coord.z*54.+coord.x*21.);
       float across=cos(fold)*cos(fold*.46);
       q.y+=.0023*zone*across;
       n.z+=.152*zone*n.y*sin(fold)*cos(fold*.46);
     }
   }
   lit=max(0.,col.g-col.r)*.38;
  #endif
`});var c0,l0=Tt(()=>{c0=`
vec3 fleckSeed(vec3 cell){
 cell=fract(cell*vec3(.137,.0931,.12169));
 cell+=dot(cell,cell.yxz+21.41);
 return fract((cell.xxy+cell.yxx)*cell.zyx);
}
float fleck(vec3 u,float rate,float radius){
  vec3 seed=fleckSeed(floor(u));
  vec3 d=fract(u)-(.26+.48*seed);
  float aa=min(.19,.42*max(length(dFdx(u)),length(dFdy(u))));
  float r=length(d*vec3(1.,.923,.81));
  float spot=(.49+.51*fract(seed.x*72.137))*radius;
  return (1.-smoothstep(spot-.017-aa,spot+.02+aa,r))*step(1.-rate,seed.z)*
    (1.-smoothstep(.19,.56,max(length(dFdx(u)),length(dFdy(u)))));
}
vec3 lens(vec2 uv,vec3 normalV,vec3 toward,float blink){
  vec2 d=vec2(uv.x-1.,.5-uv.y)/.188;
  d-=vec2(.038*sin(time*1.74),.082+.017*cos(time*1.51));
  float r=length(d);
  float phi=atan(d.y,d.x);
  vec2 field=vec2(phi*.15915494,.12*r);
  float iris=texture2D(mapN,vec2(5.,.61)*field+vec2(.02*cos(8.*r),.03)).r;
  float a=phi+.024*iris+.011*sin(18.*r+13.*phi);
  float stria=sin(71.*a+1.4*r)*sin(24.*a+sin(6.*r));
  float branch=.38*cos(113.*a+8.*iris)+.48*sin(119.*phi+9.*iris+sin(r*12.));
  float pupil=.433+.04*sin(1.12*time)+.083*(1.-focus);
  float pool=smoothstep(-.27,.87,-d.y-(d.x*.16));
  vec3 amber=mix(vec3(.117,.074,.046),vec3(.82,.514,.14),pool);
  amber*=.38+.57*iris+.23*stria+.31*branch;
  float ring=exp(-46.*abs(r-pupil-.074-.059*stria));
  amber+=vec3(1.,.66,.173)*(ring*.55+.163)*pool;
  amber+=vec3(.81,.36,.04)*exp(-16.*abs(r-pupil-iris*.194))*max(0.,stria)*.52;
  vec3 outer=mix(vec3(.032,.056,.064),vec3(.184,.198,.187),smoothstep(.87,1.9,r));
  vec3 glass=mix(outer,amber,1.-smoothstep(.749,.997,r));
  glass=mix(vec3(.009,.015,.023),glass,smoothstep(pupil-.017,pupil+.006,r));
  vec2 gl=d-vec2(-.29,.243)+vec2(.035*sin(time*.64),.022*cos(time*.98));
  gl+=normalV.xy*.14;
  float refl=texture2D(mapN,gl*.39+time*.006).r;
  glass+=vec3(.124,.24,.32)*(.28+.86*refl)*smoothstep(-.32,.54,d.y)*exp(-.83*r*r);
  glass+=vec3(.76,.9,.97)*(.64+.38*refl)*(1.-smoothstep(.121,.153,length(gl*vec2(.77,1.1))));
  glass+=vec3(.48,.61,.74)*exp(-233.*dot(gl-vec2(.278,.092),gl-vec2(.278,.092)));
  glass+=vec3(.24,.43,.48)*exp(-36.*abs(gl.y-.103-.18*gl.x+gl.x*gl.x*.68))*smoothstep(.22,.85,refl);
  glass+=vec3(.29,.114,.024)*(1.-smoothstep(.025,.071,abs(d.x+.075*sin(d.y*10.))))*exp(-5.*r*r);
  return glass*(1.-.72*blink);
}
`});function r3(){let e=new Uint8Array(1048576),t=new Float32Array(512*512);for(let a=4;a<=256;a*=2){let o=Float32Array.from({length:a*a},()=>Mh()-.5),l=(c,u)=>o[c%a+u%a*a];for(let c=0;c<512;c++)for(let u=0;u<512;u++){let h=u*a/512|0,d=c*a/512|0,f=ct(u*a/512-h,0,1),p=ct(c*a/512-d,0,1);t[u+c*512]+=Xe(Xe(l(h,d),l(h+1,d),f),Xe(l(h,d+1),l(h+1,d+1),f),p)*_s(a/4,-.74)}}let n=(a,o)=>t[(a&511)+(o&511)*512],r=new Float32Array(512*512);for(let a=0;a<512;a+=.5)for(let o=0;o<512;o+=.5){let l=at*2/512,c=o*l,u=a*l,h=Me(6*c+2*u)+.77*ie(4*c-5*u)+.37*Me(10*c+7*u)+.18*ie(17*c-7*u)+.15*Me(23*c+11*u),d=.33*Me(6*c+2*u)-.96*ie(4*c-5*u)+.26*Me(10*c+7*u)-.074*ie(17*c-7*u)+.3*Me(23*c+11*u),f=o+11.4*h+64,p=a+11.4*d+64,b=f|0,_=p|0,m=f-b,M=p-_;for(let x=0;x<2;x++)for(let y=0;y<2;y++)r[(b+x&511)+(_+y&511)*512]+=(x?m:1-m)*(y?M:1-M)}for(let a=0;a<512*512;a++)e[a*4]=Ue(128+t[a]*176,0,255),e[a*4+1]=Math.min(255,r[a]*13),e[a*4+2]=Ue(128+450*(n(a+1,a>>9)-n(a-1,a>>9)),0,255),e[a*4+3]=Mh()*255;let s=new ia(e,512,512);return s.wrapS=s.wrapT=Rr,s.magFilter=$n,s.minFilter=ku,s.generateMipmaps=!0,s.needsUpdate=!0,s}function wh(i){let e=new Et(new ei(140,48,32),new xt({side:An,uniforms:De,depthWrite:!1,vertexShader:bn+"void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",fragmentShader:bn+ui+`
 void main(){
  vec3 d=normalize(p);
  vec3 c=sea(d)+rays(d)*vec3(.66,1.,.93)+vec3(.0,.52,.58)*pow(max(0.,dot(d,normalize(vec3(-.44,.139,-1.)))),38.)*canyon;
  vec2 uv=d.xz/max(.09,d.y)*.65;
  vec4 s=texture2D(mapN,uv+time*.012);
  float h=texture2D(mapN,uv*1.7+s.r*.18-time*.018).r;
  float ripple=smoothstep(.12,.79,d.y)*(1.-dark);
  c+=ripple*((h+s.r-.95)*.52+pow(h,6.)*.68+s.g*.28);
  c+=vec3(.22,.22,.16)*pow(max(0.,dot(d,normalize(vec3(-.37,.6,-.81)))),50.)*(1.-dark);
  gl_FragColor=vec4(c,1.);
 }`}));e.renderOrder=-40,e.frustumCulled=!1,i.add(e)}function Bn(i,e={}){let t=["ray","diver","adult","fan"].includes(i),n="#define "+i.toUpperCase()+`
`;return new xt({userData:{caster:["rock","reef","scan","sand"].includes(i)?1:["ray","fan","diver","glove","adult"].includes(i)?2:0},vertexColors:!0,side:Kt,uniforms:De,transparent:!!e.glass,depthWrite:!e.glass,vertexShader:n+bn+`
 void main(){
  blink=0.;chart=uv;coord=position;vec3 q=position;vec3 n=normal;col=pow(max(color.rgb,vec3(.0001)),vec3(.455));lit=0.;
  #ifdef USE_INSTANCING
   q=(instanceMatrix*vec4(q,1.)).xyz; mat3 A=mat3(instanceMatrix);
   n=A*(n/vec3(dot(A[0],A[0]),dot(A[1],A[1]),dot(A[2],A[2])));
   #ifdef USE_INSTANCING_COLOR
    col*=pow(instanceColor.rgb,vec3(.455));
   #endif
  #endif
  #if defined(RAY) || defined(ADULT)
   float k=abs(q.x)/2.22;
   if(uv.x>.01&&uv.x<2.){
     float b=mod(time+2.7,7.46)-.178;
     blink=exp(-90.*b*b);
     vec2 uvEye=vec2(uv.x-1.,.5-uv.y);
     float socket=1.-smoothstep(.87,2.04,length(uvEye*vec2(3.18,6.62)));
     #ifdef RAY
      q.y-=blink*socket*(uvEye.y-.063*uvEye.x)*.316;
     #else
      q.y-=blink*socket*(uvEye.y-.063*uvEye.x)*.134;
     #endif
   }
   if(uv.x<-.39&&uv.x>-.95&&coord.y<.0){
     float arch=smoothstep(.4,.59,-uv.x)*(1.-smoothstep(.63,.92,-uv.x));
     float pulseBand=1.-smoothstep(.0,2.3,abs(time-pulse-.45));
     q.y-=arch*(.008+.014*pulseBand)*sin(2.58*time+q.z*4.3)*smoothstep(.01,.13,-coord.y);
   }
   #ifdef RAY
    float t=swell*2.37;
   #else
    float t=time*.73+modelMatrix[3].x*.027;
   #endif
   float a=t-1.98*k-q.z*1.73;
   #ifdef RAY
    float wave=1.-.51*canyon;
   #else
    float wave=1.;
   #endif
   q.y+=k*k*(sin(a)*.68*wave+.04);
   n.x-=sign(q.x)*n.y*(k*.61*sin(a)-.60*k*k*cos(a))*wave;
   n.z+=n.y*k*k*cos(a)*1.13*wave;
   float tail=max(0.,q.z-.96);
   q.x+=.115*sin(t-q.z*2.1)*tail;q.y+=.068*cos(t-q.z*2.2)*tail;
   #ifdef RAY
    q.x-=tail*(.14+.43*smoothstep(.0,1.6,tail));
    q.z-=tail*.12;
    q.y-=tail*(.215+.496*canyon);
    q.x+=tail*canyon*.124;
   #endif
   lit=max(0.,col.r-col.b-.15)*.85;
  #endif
  #ifdef FAN
   q.x+=.014*sin(time*1.7+q.y*9.)*q.y;
   lit=.17;
  #endif
  ${a0}
  #ifdef REEF
   float wind=clamp(normal.y+.2,0.,1.);
   q.x+=.04*sin(time*1.45+q.y*1.1+q.x*.54+q.z*.83)*wind;
  #endif
  #ifdef FISH
   vec3 core=instanceMatrix[3].xyz;
   float t=time*2.2+core.x*.37+core.z;
   q.y+=.25*cos(t*.75);q.z+=.5*sin(t*.84)+.078*sin(time*12.+position.x*5.+core.z)*(1.-smoothstep(-.334,.09,position.x));
   q.x+=sin(t*.4)*.62;
   vec3 fishCenter=(modelMatrix*vec4(core,1.)).xyz;
   vec3 away=fishCenter-light;
   q+=transpose(mat3(modelMatrix))*(away/max(.21,length(away)))*max(0.,3.1-length(away));
  #endif
  #ifdef JELLY
   #ifdef USE_INSTANCING
    vec3 core=instanceMatrix[3].xyz;
   #else
    vec3 core=vec3(0.);
   #endif
   float t=time*2.1+core.x+core.y;
   q.xz=core.xz+(q.xz-core.xz)*(.91+.14*sin(t+.7*position.y));
   // Bell displacement and the light source share a world-space drift.
   if(position.y<-.1)q.x+=sin(2.1*position.y+t)*.094;
   lit=.54;
  #endif
  p=(modelMatrix*vec4(q,1.)).xyz;
  N=normalize(vec3(vec4(normalMatrix*n,0.)*viewMatrix));
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:n+bn+ui+`
 float visibility(sampler2D zmap,mat4 vp,float dr,float bias){
   vec3 q=(vp*vec4(p,1.)).xyz*.5+.5;
   float r=max(abs(q.x-.5),abs(q.y-.5));
   if(r>.499||q.z<0.||q.z>1.)return 1.;
   vec2 g=q.xy/dr-.5;
   vec2 st=fract(g);
   vec2 f=(floor(g)+.5)*dr;
   float z=q.z-bias;
   float width=.00015+1.32*bias;
   float a=smoothstep(z-width,z,texture2D(zmap,f).r),b=smoothstep(z-width,z,texture2D(zmap,f+vec2(dr,0.)).r);
   float c=smoothstep(z-width,z,texture2D(zmap,f+vec2(0.,dr)).r),d=smoothstep(z-width,z,texture2D(zmap,f+dr).r);
   return mix(mix(mix(a,b,st.x),mix(c,d,st.x),st.y),1.,smoothstep(.436,.496,r));
 }
 void main(){
  vec3 c=col;
  vec3 dir=normalize(cameraPosition-p);
  vec3 n=normalize(N);
  if(dot(n,dir)<0.)n=-n;
  #if defined(REEF)||defined(ROCK)||defined(FISH)||defined(JELLY)||defined(SCAN)
   float closeness=length(cameraPosition-p);
   float noiseD=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec3 sight=light-cameraPosition;
   float nearLine=clamp(dot(p-cameraPosition,sight)/dot(sight,sight),0.,1.38);
   float clearance=distance(p,cameraPosition+nearLine*sight);
   float fade=smoothstep(.13,.48,clearance)*smoothstep(.24,.56,closeness);
   #if defined(FISH)||defined(JELLY)
   fade*=smoothstep(.85,1.65,clearance)*smoothstep(.75,1.56,closeness);
   #endif
   if(noiseD>=fade)discard;
  #endif
  vec2 uv=p.xz*.073+p.y*vec2(.025,.036);
  vec4 tex=texture2D(mapN,uv+vec2(.015,.009)*time);
  vec4 tex2=texture2D(mapN,uv*1.33-vec2(.013,.003)*time+.027*tex.r);
  float caustic=pow(max(0.,tex.g*tex2.g),.69)*(.56-.4*focus-.28*canyon);
  vec3 sun=normalize(vec3(-.61,.88,-.47));
  #if defined(ROCK) || defined(SAND) || defined(ADULT)
    vec2 s=(p.xz+p.y*vec2(.49,.62));
    vec4 n1=texture2D(mapN,s*.112);
    vec4 n2=texture2D(mapN,s*.59);
    #ifdef SAND
     float rip=sin(p.z*8.+p.x*1.62+n1.r*6.5);
     c*=.77+.23*n1.r+.13*n2.r+.1*rip;
     n.z+=.09*rip;
    #else
     n=normalize(n+vec3(n1.b-.5,n1.r-.5,n2.b-.5)*.57);
     c*=.43+.59*n1.r+.48*n2.r;
     #ifdef ROCK
     c=mix(c,vec3(.32,.49,.32)*(.72+.37*n2.r),smoothstep(.48,.89,n.y)*n1.r*.93);
     #endif
    #endif
  #endif
  #if defined(RAY) || defined(ADULT)
    vec2 skin=coord.xz+coord.y*vec2(.4,.56);
    vec4 first=texture2D(mapN,skin*1.92);
    vec4 second=texture2D(mapN,skin*6.);
    float freckle=smoothstep(.59,.82,second.r+first.b*.12);
    float pores=texture2D(mapN,skin*2.).a;
    c*=.79+.16*first.r+.18*second.r+.065*pores;
    c+=vec3(.26,.32,.27)*freckle;
    n=normalize(n+vec3(second.b-.5,first.b-.5,second.r-.5)*.116);
  #endif
  #ifdef SCAN
   vec3 scan=texture2D(albedo,chart).rgb;
   vec3 growth=tri(p*.78,N,vec2(0.,.5));
   c=col*mix(scan,growth, .285*smoothstep(.1,.67,n.y));
   float occlusion=1.,rough=.85;
   if(hasRelief>.5){
     vec3 orm=texture2D(packedSurface,chart).rgb;
     vec3 texN=texture2D(normals,chart).xyz*2.-1.;
     vec3 x=dFdx(p),y=dFdy(p);
     vec2 a=dFdx(chart),b=dFdy(chart);
     vec3 d1=cross(y,n),d2=cross(n,x);
     vec3 t=d1*a.x+d2*b.x,bit=d1*a.y+d2*b.y;
     float scale=inversesqrt(max(max(dot(t,t),dot(bit,bit)),1.e-18));
     n=normalize(n*texN.z+.93*scale*(t*texN.x+bit*texN.y));
     rough=clamp(orm.g,.16,.98);
     occlusion=.29+.71*orm.r;
     c*=occlusion;
   }else n=perturb(n,p,.014*scan.r);
  #endif
  #ifdef ROCK
   vec3 weights=pow(abs(n),vec3(5.));
   weights/=max(.0001,dot(weights,vec3(1.)));
   vec3 rockColor=faces(cliffD,p,weights);
   vec3 rockMask=faces(cliffA,p,weights);
   vec3 detail=faces(cliffD,p*2.72+1.969,weights);
   vec3 reef=tri(p*.49,n,vec2(0.,.5));
   float slope=smoothstep(.11,.81,n.y+.56*n1.r-.18);
   vec3 h=faces(cliffN,p,weights)*2.-1.;
   vec3 change=vec3(0.,h.y,h.x)*weights.x+vec3(h.x,0.,h.y)*weights.y+vec3(h.x,h.y,0.)*weights.z;
   n=normalize(n+1.21*change);
   float wet=.3+.7*rockMask.r;
   float lum=dot(rockColor,vec3(.36,.48,.16));
   float breakage=(.20+.46*lum+.34*detail.g)*wet;
   vec3 rockTone=(.07+c*.83)*(.20+breakage*1.11)*vec3(.67,.88,.97);
   c=mix(rockTone,reef*vec3(.73,.69,.63),slope*(.21+.54*n2.r));
   c*=.36+1.21*wet;
   c*=.66+.79*smoothstep(.19,.56,detail.g);
   n=perturb(n,p,.027*(detail.g+.49*reef.g));
  #endif
  #ifdef SAND
   vec3 gravel=tile(p.xz*.33,vec2(.0,.5));
   c=mix(c,gravel*.95,smoothstep(.35,.78,n1.x));
   c*=.64+.19*n2.r;
  #endif
  #if defined(RAY) || defined(ADULT)
    vec3 skinN=normalize(vec3(coord.x*.69,coord.y*3.,coord.z)+vec3(.0,.086,.0));
    vec3 skinColor=tri(coord*vec3(.98,1.14,.97),skinN,vec2(0.));
    float above=smoothstep(-.102,.06,coord.y+(first.r-.5)*.042);
    #ifdef ADULT
      skinColor=mix(skinColor,tri(coord*4.8,skinN,vec2(.0)),.43);
    #endif
    vec3 vein=tri(coord*vec3(1.34,1.074,1.65),skinN,vec2(.5,0.));
    vec3 dermis=tri(coord*vec3(5.62,5.62,5.2),skinN,vec2(.5,0.));
    vec3 grain=tri(coord*vec3(3.22,3.,4.1),skinN,vec2(.5,.5));
    vec3 space=coord*vec3(.94,1.17,.81);
    float mottled=smoothstep(.43,.79,first.r+second.r*.29);
    float gold=clamp(fleck(space*12.5,.23,.192)+fleck(space*26.9,.32,.19)+fleck(space*64.2,.117,.162),0.,1.);
    float small=fleck(space*127.,.29,.172);
    float speck=smoothstep(.37,.581,skinColor.r)*.44+.55*small+1.11*gold;
    float skinHi=clamp((dermis.g-.28)*.7+.26*grain.r,-.144,.21);
    vec3 dye=vec3(.092,.135,.192)+skinColor.bgr*vec3(.192,.359,.567);
    dye+=vec3(.068,.069,.077)*mottled+skinHi*.44;
    vec3 throat=vec3(.184,.222,.234)+.27*vein+.117*dermis;
    c=mix(throat,dye,above);
    c=mix(c,mix(vec3(.56,.518,.413),vec3(.938,.82,.634),second.r),min(1.,speck)*(.047+.953*above));
    if(chart.x>.02&&chart.x<2.){
      float crease=length((chart-vec2(1.,.5))*vec2(3.16,6.46));
      c=mix(c,mix(col,dye,.347)+.35*skinHi,1.-smoothstep(1.14,2.065,crease));
    }
    n=perturb(n,p,.00107*(skinColor.r*.37+dermis.g*.79+second.b*.115+grain.g*.52+.087*gold));
  #endif
  #if defined(DIVER)||defined(GLOVE)
   #ifdef DIVER
    if(abs(chart.x-1.)<.1){
      float x=abs(coord.x);
      float arm=smoothstep(.177,.242,x)*(1.-smoothstep(.34,.42,coord.z));
      float leg=smoothstep(.149,.222,coord.z)*(1.-arm);
      float seam=coord.z-.024*(1.-pow(clamp((x-.112)*11.,-1.,1.),2.))+.19*sign(coord.x)*(x-.104);
      vec3 ochre=vec3(.716,.419,.123),pearl=vec3(.705,.71,.656),ink=vec3(.088,.127,.146);
      float white=smoothstep(.119,.126,x-.016*sin(coord.z*7.)+.033*sign(coord.x));
      vec3 panels=mix(ochre,pearl,white*.94);
      panels=mix(panels,pearl,smoothstep(.447,.452,seam));
      panels=mix(panels,ochre,step(.536,seam)*(1.-step(.582,seam)));
      panels=mix(panels,ink,step(.606,seam)*(1.-step(.636,seam)));
      panels=mix(panels,ochre,step(.781,seam)*(1.-step(.834,seam)));
      panels=mix(panels,ink,smoothstep(.862,.867,seam));
      c=mix(c,panels,leg);
      vec3 suit=mix(pearl,ochre,step(-.15,coord.z));
      suit=mix(suit,ink,step(.138,coord.z));
      suit=mix(suit,pearl,step(-.034,coord.z)*(1.-step(-.016,coord.z)));
      c=mix(c,suit,arm);
    }
   #endif
   vec3 weave=tri(coord*4.5,N,vec2(.5,.5));
   vec3 stains=tri(coord*.78,N,vec2(.0,.5));
   c*=(.32+weave*1.68+stains*.60);
   n=perturb(n,p,.0005*weave.g);
   #ifdef GLOVE
    vec3 st=coord*213.;
    float tread=cos(st.x*3.8+st.y*1.1)*sin(st.y*4.-st.x*1.4);
    float emboss=sin(coord.x*114.+coord.y*15.-16.*coord.z);
    float knuckle=smoothstep(-.299,-.187,coord.x)*(1.-smoothstep(-.126,-.018,coord.x));
    float wool=texture2D(mapN,vec2(coord.x,coord.y)*3.2).a;
    c*=.71+.53*wool+.094*tread+.15*max(0.,emboss)*knuckle;
    n=perturb(n,p,tread*.00012+.00023*wool+.00043*emboss*knuckle);
   #endif
  #endif
  #if defined(FAN)||defined(REEF)
   vec3 red=tri(coord*6.,N,vec2(0.,.5));
   c*=.49+red*1.02;
   n=perturb(n,p,.005*red.r);
  #endif
  float up=clamp(dot(sun,n)*.74+.28,0.,1.);
  float fres=pow(1.-clamp(dot(dir,n),0.,1.),3.);
  float grazing=1.-clamp(abs(dot(sun,normalize(N))),0.,1.);
  float sunlight=visibility(sunDepth,sunVP,1./2048.,.000251+grazing*.00082);
  float local=visibility(localDepth,localVP,1./1536.,.000029+grazing*.00013);
  #if defined(RAY)||defined(ADULT)
   local=mix(local,1.,.85*smoothstep(.73,.996,grazing));
   local=mix(local,1.,focus*.328);
  #endif
  float direct=(.35+.65*sunlight)*(.17+.83*local);
  vec3 key=mix(vec3(1.13,1.24,1.11),vec3(.37,.6,.95),dark);
  vec3 lightColor=vec3(.149,.226,.287)+up*key*(.78+.38*tex.r)*direct;
  lightColor+=vec3(.016,.056,.094)*(.44+.55*max(0.,n.y));
  #if defined(ROCK)||defined(SCAN)||defined(REEF)||defined(SAND)
   lightColor*=.66+.34*sunlight;
  #endif
  vec3 rgb=c*lightColor;
  rgb+=direct*caustic*(.07+.81*up)*mix(vec3(.78,1.13,1.),c,.55)*(1.-dark)*1.55;
  rgb+=vec3(.6,.98,1.)*fres*(.032+.143*up)*(1.-dark*.62);
  rgb+=col*lit*.86;
  #if defined(DIVER)||defined(RAY)||defined(GLOVE)||defined(FAN)||defined(ADULT)
   vec3 rimDir=normalize(vec3(-.51,.58,-.62));
   rgb+=direct*vec3(.96,.95,.79)*pow(max(0.,dot(n,rimDir)),3.)*fres*1.75;
   rgb+=direct*vec3(.60,.79,.93)*pow(max(0.,dot(reflect(-rimDir,n),dir)),26.)*.41;
  #endif
  #ifdef DIVER
   rgb+=c*.076+vec3(.45,.53,.50)*smoothstep(.28,.93,n.y)*fres;
  #endif
  #ifdef GLOVE
   rgb+=vec3(.53,.64,.68)*fres*.49+.03+c*.44;
  #endif
  #if defined(FAN)||defined(REEF)
   rgb+=max(0.,col.r-col.b)*vec3(.89,.4,.08)*(.19+.35*up)*(.71+red.r);
   #ifdef REEF
    float polyp=texture2D(mapN,coord.xz*2.25+coord.y*vec2(.21,.47)).a;
    rgb=rgb*(.53+.77*polyp)+vec3(.53,.42,.31)*fres*max(0.,n.y)*(.36+.73*polyp);
   #endif
  #endif
  float range=distance(light,p);
  #if defined(DIVER) || defined(RAY) || defined(FAN)
    rgb+=.102*c+.17*direct*pow(max(0.,dot(reflect(-sun,n),dir)),26.);
  #elif defined(JELLY)
    rgb+=fres*vec3(.25,.16,.11);
  #else
    rgb*=mix(1.,.14+.60*exp(-range*.15),dark);
    rgb+=c*vec3(.6,.93,.99)*exp(-range*.165)*.51*dark;
  #endif
  #ifdef SAND
    float field=pow(max(0.,tex.r*.81+tex2.r*.47),3.);
    rgb+=vec3(.015,.123,.159)*dark*field*(.61+.35*max(.0,n.y))*(.72+.48*gravel.r);
  #endif
  #ifdef FISH
    rgb+=vec3(.275,.45,.47)*canyon*smoothstep(6.,19.,range);
    rgb+=vec3(.78,.86,.92)*pow(max(0.,dot(reflect(-sun,n),dir)),5.);
    rgb+=vec3(.24,.27,.26)*canyon*max(0.,n.y);
  #endif
  float shock=abs(distance(p,fromPos)-(time-pulse)*16.);
  rgb+=vec3(.22,.77,.78)*exp(-shock*1.49)*float(time>pulse)*max(0.,1.-(time-pulse)*.28);
  #if defined(RAY) || defined(ADULT)
    float breath=sin(time*2.58+coord.z*4.3);
    float echo=exp(-2.75*abs(time-pulse-.52+coord.z*.295));
    float bridge=acos(clamp(1.-chart.y,-.99999,.99999));
    float veinLight=0.,gillShadow=0.;
    #ifdef ADULT
    const int cuts=5;
    #else
    const int cuts=4;
    #endif
    for(int j=0;j<cuts;++j){
      float t=clamp((bridge-.143185-.094*float(j))/1.012,.0,1.);
      float strength=max(.0,sin(3.141592*t));
      float du=(-chart.x-(.478+.068*float(j)+.016*t+.014*strength));
      float width=(.0056+.00076*breath+.00097*echo)*strength;
      float aa=min(.006,fwidth(du))*.53;
      veinLight+=smoothstep(.07,.56,strength)*(1.-smoothstep(width-aa,width+aa+.0009,abs(du)));
      gillShadow+=strength*exp(-abs(du)*126.);
    }
    float belly=smoothstep(.021,.083,-coord.y);
    rgb*=1.-.584*belly*gillShadow;
    if(chart.x>.01&&chart.x<2.&&col.b<.118){
      rgb=lens(chart,normalize(mat3(viewMatrix)*n),dir,blink);
    }else if(chart.x>.01&&chart.x<2.){
      rgb*=vec3(1.08,1.055,1.037);
    }else if(col.r>col.b*1.5&&coord.y>.11){
      rgb=col*(.78+.76*up)+vec3(.39,.58,.74)*pow(max(0.,n.y),3.);
      rgb+=vec3(.65,.9,1.)*pow(abs(dot(reflect(normalize(vec3(-.46,-.81,.24)),n),dir)),39.);
    }
  #endif
  #ifdef JELLY
   float radius=length(coord.xz);
   float bell=smoothstep(-.19,.01,coord.y);
   float angle=atan(coord.x,coord.z);
   float rib=pow(.5+.5*cos(26.*angle+1.4*coord.y),13.);
   float medulla=1.-smoothstep(.09,.52,length(coord-vec3(0.,.045,0.)));
   float firing=.815+.185*sin(time*2.1+p.x*.74+p.y*.42);
   vec3 gold=vec3(1.,.504,.176);
   rgb=mix(rgb*.59+gold*.23, vec3(.365,.239,.236)+vec3(.37,.36,.39)*fres+.19*rib*gold,bell);
   rgb+=.71*gold*exp(-43.*abs(coord.y+.12))+.33*gold*medulla;
   rgb+=vec3(1.,.656,.18)*medulla*medulla*1.37*firing;
   rgb+=vec3(.342,.171,.064)*smoothstep(.11,.56,radius)*fres;
   rgb=mix(rgb,vec3(1.,.67,.33),.58*smoothstep(-.34,.04,coord.y)*(1.-bell));
  #endif
  #if defined(ROCK)||defined(SCAN)
    vec3 pointLight=normalize(vec3(-12.,20.,-229.)-p);
    float edge=max(0.,dot(pointLight,n));
    float shafts=pow(edge,3.)*smoothstep(3.,16.,p.y);
    vec3 cool=vec3(.39,.50,.63)+vec3(.47,.86,1.02)*(edge*.62+shafts);
    #ifdef ROCK
      float glare=pow(max(0.,dot(normalize(dir+pointLight),n)),mix(72.,8.,rockMask.g));
      float bounced=pow(max(0.,dot(n,normalize(vec3(-.49,.57,-.64)))),4.);
      rgb+=wet*canyon*vec3(.41,.62,.75)*(glare*.47+.20*bounced+.25*slope*fres);
    #endif
    rgb*=mix(vec3(.82),cool,canyon);
    rgb+=canyon*vec3(.16,.46,.68)*shafts*fres;
    rgb+=vec3(.025,.043,.07)*smoothstep(.1,.75,n.y);
    float beam=exp(-abs(p.z+212.)*.076);
    float cap=smoothstep(.46,.98,n.y);
    rgb+=beam*vec3(.19,.26,.32)*(fres+.24)*cap*tex.x;
    rgb+=vec3(.091,.21,.28)*pow(edge,4.)*fres*canyon;
    rgb+=vec3(.097,.271,.37)*edge*edge*fres*smoothstep(3.,14.,p.y);
    float dim=canyon*smoothstep(-.68,4.,p.x)*(1.-smoothstep(220.,257.,-p.z));
    rgb*=1.-dim*.765;
    #ifdef ROCK
      vec3 bounce=normalize(vec3(-.57,.81,-.18));
      float facet=pow(max(0.,dot(n,bounce)),3.);
      float cut=smoothstep(.21,.53,detail.r)*wet;
      rgb+=vec3(.155,.236,.31)*(facet+.26*fres)*cut*canyon;
    #endif
    rgb+=vec3(.042,.094,.183)*canyon*smoothstep(2.,21.,range)*(1.-smoothstep(-5.,9.,p.y));
    #ifdef ROCK
     // Cold diffuse light from the chimney colonies, warm inclusions below.
     float glowBelt=exp(-abs(p.y+11.6+1.76*sin(.44*p.z)-1.08*sin(p.x))*.44);
     float ore=smoothstep(.39,.724,detail.r*.54+rockColor.r*.46);
     float under=dark*wet*(1.-smoothstep(18.,43.,range));
     vec3 lantern=vec3(.048,.226,.256)*(.23+.93*max(0.,n.y)+.37*fres);
     vec3 sulphur=vec3(.717,.309,.134)*ore*(.72+.23*cos(time*.61+p.x))*.6;
     rgb+=under*(lantern*(.46+.79*detail.r)+sulphur*glowBelt);
    #endif
    #ifdef SCAN
     float coral=max(0.,col.r-col.b)*1.6;
     float sheen=pow(max(0.,dot(n,normalize(sun+dir))),mix(68.,4.8,rough));
     rgb+=vec3(.31,.40,.47)*sheen*occlusion*direct*(1.-.62*rough);
     rgb*=.62+.38*occlusion;
     rgb+=coral*vec3(.86,.29,.084)*(.33+.41*up)*(.36+.8*scan.r);
    #endif
  #endif
  #if defined(GLOVE)||defined(RAY)||defined(DIVER)||defined(ADULT)
   vec3 screenN=normalize(mat3(viewMatrix)*n);
   vec3 fill=normalize(vec3(-.96,.26,.12));
   float edgeLight=pow(max(0.,dot(n,fill)),4.);
   float lineLight=pow(1.-max(0.,dot(dir,n)),4.);
   rgb+=vec3(.82,.92,.87)*(.39*edgeLight+.36*lineLight)*(.27+.73*focus)*local;
   rgb*=.73+.27*local;
   vec3 left=normalize(vec3(-.92,.49,.18));
   float contour=pow(max(0.,dot(screenN,left)),4.);
   #if defined(RAY)||defined(ADULT)
    if(chart.x<2.&&!(chart.x>.01&&col.b<.118)){
     float white=max(.88*gold,.60*small);
     float lamp=.094+.547*focus;
     vec3 soft=vec3(.62,.76,.77)*smoothstep(.45,.98,dot(screenN,normalize(vec3(-.84,.06,.63))));
     rgb+=lamp*(soft*.37+vec3(1.,.976,.819)*contour*.52);
     rgb+=vec3(.28,.31,.33)*focus*pow(max(0.,dot(normalize(vec3(-.91,.04,.27)),screenN)),10.);
     rgb+=vec3(.22,.163,.10)*focus*white;
     rgb+=vec3(.015,.032,.041)*focus;
     rgb+=vec3(.146,.11,.068)*pow(max(0.,screenN.y),4.)*tex2.r;
     if(chart.x>.001)rgb+=vec3(.025,.022,.013)*focus*(1.-smoothstep(1.4,2.5,length((chart-vec2(1.,.5))*vec2(3.16,6.46))));
    }
   #endif
   #ifdef DIVER
    float keyWhite=smoothstep(.26,.73,col.r);
    if(abs(chart.x-4.)<.1||abs(chart.x-2.)<.1&&col.b<.169){
      rgb=rgb*.264+vec3(.061,.041,.031)*up+vec3(.073,.054,.043)*fres;
    }
    if(abs(chart.x-3.)<.1){
      rgb*=.68;
      rgb+=vec3(.047,.094,.119)*up*(.64+.36*sin(coord.x*681.+coord.z*13.));
    }
    rgb+=vec3(.34,.29,.18)*contour*local;
    rgb+=.118*vec3(.85,.76,.72)*max(0.,screenN.y);
    rgb+=(.023+.044*screenN.y)*smoothstep(-.23,.033,-coord.z)*vec3(1.,.89,.69);
    rgb+=vec3(.24,.22,.16)*pow(1.-max(0.,dot(n,dir)),3.)*smoothstep(-.13,.23,coord.y);
    rgb*=mix(vec3(1.),vec3(.923,.861,.815),keyWhite);
    if(coord.z>.159&&abs(coord.x)>.287)rgb*=.463;
    if(abs(chart.x-1.)<.2&&coord.z>.3&&abs(coord.x)<.209)rgb*=vec3(1.08,.997,.892);
   #endif
   #ifdef GLOVE
    rgb+=.23*vec3(1.,.94,.84)*(.46+.54*local)*max(0.,screenN.y);
   #endif
  #endif
  #ifdef RAY
    float crease=pow(max(0.,1.-abs(dot(n,dir))),3.);
    rgb+=vec3(.36,.48,.53)*crease*(1.-focus)*(.4+.6*max(0.,n.y));
    rgb*=1.-.22*smoothstep(.3,.9,n.y)*(1.-focus);
    rgb+=vec3(.155,.105,.055)*smoothstep(.44,.71,skinColor.r)*(1.-focus);
    if(focus>.001&&chart.x<2.&&!(chart.x>.01&&col.b<.118)){
      vec3 VN=normalize(mat3(viewMatrix)*n);
      vec3 skyDir=normalize(vec3(-.78,.69,.14));
      float blood=pow(.53+.46*dot(skyDir,VN),2.);
      float silk=pow(max(0.,dot(VN,normalize(skyDir+vec3(.0,.0,1.)))),37.);
      vec3 blue=vec3(.16,.30,.42)+blood*vec3(.99,.98,.83);
      vec3 tone=c*blue+vec3(.071,.088,.083)+.156*(dermis-.23);
      tone+=vec3(.55,.64,.69)*silk*(.40+dermis.r*.93);
      tone+=vec3(.78,.88,.81)*pow(max(0.,dot(VN,skyDir)),5.)*fres;
      float eyeShelf=1.-smoothstep(.88,1.94,length((chart-vec2(1.,.5))*vec2(3.16,6.46)));
      tone*=1.-.32*eyeShelf;
      tone*=.804+.166*above+.137*max(.0,VN.y);
      tone+=vec3(.185,.143,.097)*pow(max(0.,dot(VN,normalize(vec3(-.71,.48,.51)))),6.);
      tone+=vec3(.38,.25,.12)*gold*above;
      rgb=mix(rgb,tone,.66*focus);
    }
    rgb+=vec3(.75,.77,.73)*.18*pow(max(0.,dot(n,normalize(vec3(-.56,.71,-.35)))),5.);
  #endif
  #if defined(RAY)||defined(ADULT)
    float glow=belly*(.967*veinLight+.082*gillShadow);
    rgb+=vec3(1.,.506,.135)*glow*(1.+.136*breath+.43*echo);
  #endif
  #if defined(RAY)||defined(ADULT)||defined(DIVER)
    vec3 excess=max(vec3(0.),rgb-.564);
    rgb=min(rgb,vec3(.564))+excess/(1.+2.64*excess);
  #endif
  rgb=haze(rgb,p,${i==="adult"?".354":t?".57":"1."});
  #ifdef JELLY
   rgb+=medulla*vec3(.195,.073,.043);
  #endif
  gl_FragColor=vec4(rgb,${e.glass?".20+.29*fres+.17*medulla":"1."});
 }`})}var pe,Ue,Xe,ct,h0,Mh,ce,cn,at,ie,Me,un,_s,ii,Oo,wA,Gt,De,bn,ui,Jt=Tt(()=>{on();o0();l0();pe=(i=0,e=0,t=0)=>new j(i,e,t),Ue=Lo.clamp,Xe=Lo.lerp,ct=(i,e,t)=>Lo.smoothstep(i,e,t),h0=4698211,Mh=()=>(h0=Math.imul(h0,1664525)+1013904223>>>0)/4294967296,ce=(i,e)=>Xe(i,e,Mh()),cn=i=>i[Math.floor(Mh()*i.length)],{PI:at,sin:ie,cos:Me,abs:un,pow:_s,max:ii,min:Oo,sqrt:wA,exp:Gt}=Math,De={escort:{value:pe()},sunDepth:{value:null},localDepth:{value:null},sunVP:{value:new Mt},localVP:{value:new Mt},atlas:{value:null},focus:{value:0},canyon:{value:0},time:{value:0},dark:{value:0},pulse:{value:-40},fromPos:{value:pe()},rush:{value:0},swell:{value:0},mapN:{value:null},light:{value:pe()},ratio:{value:1}};De.mapN.value=r3();bn=`
mat2 rotate2D(float v){float s=sin(v),c=cos(v);return mat2(c,s,-s,c);}
uniform float time,dark,pulse,rush,swell;
uniform vec3 fromPos,light;
uniform sampler2D mapN,atlas,albedo,sunDepth,localDepth;
uniform mat4 sunVP,localVP;
#ifdef ROCK
uniform sampler2D cliffD,cliffN,cliffA;
vec3 faces(sampler2D tex,vec3 s,vec3 w){
 return texture2D(tex,s.zy*vec2(.205,.173)).rgb*w.x+
        texture2D(tex,s.xz*.21).rgb*w.y+
        texture2D(tex,s.xy*vec2(.205,.173)).rgb*w.z;
}
#endif
#ifdef SCAN
uniform sampler2D normals,packedSurface;
uniform float hasRelief;
#endif
varying vec2 chart;
uniform float focus,canyon;
varying vec3 p,N,col,coord;
varying float lit,blink;
`,ui=c0+`
vec3 tile(vec2 uv,vec2 origin){
 vec2 q=abs(fract(uv*.5)*2.-1.);
 return textureGrad(atlas,origin+.011+.478*q,.48*dFdx(uv),.48*dFdy(uv)).rgb;
}
vec3 tri(vec3 p,vec3 n,vec2 o){
 vec3 w=n*n;w*=w;w/=max(dot(w,vec3(1.)),.001);
 return tile(p.zy,o)*w.x+tile(p.xz,o)*w.y+tile(p.xy,o)*w.z;
}
vec3 perturb(vec3 n,vec3 p,float height){
 vec3 a=dFdx(p),b=dFdy(p),u=cross(b,n),w=cross(n,a);
 float det=dot(a,u);vec3 g=sign(det)*(dFdx(height)*u+dFdy(height)*w);
 return normalize(n-g/max(abs(det),.000000001));
}
vec3 sea(vec3 d){
 float sun=pow(max(0.,dot(d,normalize(vec3(-.36,.58,-.81)))),8.);
 float sky=smoothstep(-.6,.72,d.y);
 vec3 c=mix(vec3(.022,.125,.24),vec3(.036,.605,.778),sky);
 c+=vec3(.57,.42,.27)*sun;
 c=mix(c,vec3(.009,.04,.115)+vec3(.012,.26,.43)*sky+vec3(.22,.59,.62)*sun,canyon);
 c+=vec3(.0,.42,.35)*pow(max(0.,dot(d,normalize(vec3(-.42,.175,-.94)))),24.)*canyon;
 c*=1.-focus*.53;
 return mix(c, mix(vec3(.007,.016,.064),vec3(.024,.15,.29),sky)+sun*vec3(.014,.075,.135),dark);
}
float rays(vec3 d){
 vec2 uv=vec2(d.x-d.y*(-.54),d.z+d.y*.97)*.47;
 uv/=max(.43,length(uv)*1.45);
 float a=texture2D(mapN,uv+time*.002).x;
 float b=texture2D(mapN,uv*2.5-time*.003).x;
 return (.112-.062*canyon)*smoothstep(.29,1.,a*.74+b*.45+.12*texture2D(mapN,uv*4.9).x)*smoothstep(-.75,.5,d.y)*(1.-.87*dark);
}
vec3 haze(vec3 rgb,vec3 wp,float strength){
 vec3 r=wp-cameraPosition;float dist=length(r);vec3 dir=r/dist;
 float fog=1.-exp(-max(0.,dist-2.4)*(.024+.016*dark)*strength);
 vec3 ambient=sea(dir);
 float arch=pow(max(0.,dot(dir,normalize(vec3(-.48,.083,-1.)))),52.)*canyon;
 float rift=pow(max(0.,dot(dir,normalize(vec3(.414,-.04,-1.)))),27.)*canyon;
 ambient=mix(ambient,vec3(.035,.94,1.),arch*.87);
 float shaft=exp(-abs(wp.x+13.)*.088)*smoothstep(7.,18.,wp.y);
 vec3 c=mix(rgb,ambient,fog*(1.-canyon*.43));
 c+=vec3(.093,.523,.57)*arch*smoothstep(20.,33.,dist);
 c+=vec3(.060,.097,.194)*rift*smoothstep(9.,34.,dist);
 c+=vec3(.0,.22,.23)*shaft*canyon*smoothstep(27.,40.,dist);
 c+=vec3(.57,1.,.94)*rays(dir)*smoothstep(.0,30.,dist);
 return c;
}
`});async function u0(){let i=async a=>{let o=await gs("rock_face_04_"+a+"_2k.jpg");return o.colorSpace=Tn,o.wrapS=o.wrapT=Rr,o.anisotropy=4,o.needsUpdate=!0,o},[e,t,n,r]=await Promise.all(["diff","nor_gl","arm","disp"].map(i));De.cliffD={value:e},De.cliffN={value:t},De.cliffA={value:n};let s=r.image;return r.dispose(),Tf(s)}function Tf(i){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=i.width,e.height=i.height,t.drawImage(i,0,0);let n=t.getImageData(0,0,i.width,i.height).data,r=(s,a)=>n[((Math.floor(s*i.width)&i.width-1)+i.width*(Math.floor(-a*i.height)&i.height-1))*4]/255;return s=>{let{position:a,normal:o}=s.attributes;for(let l=0;l<a.count;l++){let c=a.getX(l),u=a.getY(l),h=a.getZ(l),d=o.getX(l),f=o.getY(l),p=o.getZ(l),_=-.188*(r(.205*h,.173*u)*d*d+r(.21*c,.21*h)*f*f+r(.205*c,.173*u)*p*p-.47);a.setXYZ(l,c+_*d,u+_*f,h+_*p)}return s.computeVertexNormals(),s}}var Ef=Tt(()=>{Fr();on();Jt()});function Rf(i,e,t,n){let r=34567943,s=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,a=Math.PI,o=Math.sin,l=Math.cos,c=2*a;function u(y){let T=[],E=[],D=[],C=[3,7,22,6][y];for(let v=0;v<C;v++){let w=v*2.39996123,B=s(),U=l(w)*.32*B,k=o(w)*.32*B,O=.43+s()*.55,F=[6,4,5,4][y],I=[25,8,4,8][y],R=T.length/3;for(let L=0;L<=F;L++){let g=L/F;for(let ne=0;ne<I;ne++){let $=c*ne/I,J=l($),W=o($),H,Z,K,ye,ge=0;if(y===0){ye=1+.112*o($*5+w)+.05*l($*11-v)+.065*o($*3-w),K=[.071,.147,.38,.46,.457,.319,.001][L]*O*ye;let me=(.092*o($*4+w)+.064*l(6*$-v)+J*.167*o(w))*K*2.08;H=[-.31,.055,.122,.208,.23,.145,.088][L]*O+.153*v*Math.min(1,L)+me,Z=[.075,.23,.46,.87,1,.71,.25][L]}else y===1?(K=[.073,.113,.093,.049,.036][L]*O,H=[-.05,.42,.58,.567,.326][L]*O,Z=[.13,.65,1,.71,.04][L],ge=.25*g):y===2?(K=.021*O*(1-.46*g),H=.51*g*O-.028,ge=.22*g*g+.14*g*o(2.8*g+w),Z=.31+.69*g**3):(K=[.104,.188,.224,.168,.007][L]*O*(1+.09*o(3*$+v)),H=[-.16,.061,.14,.232,.27][L]*O+.018*l(v+$*3),Z=.47+.48*g);if(T.push(U+J*K+ge*l(w)+.07*H,H,k+W*K+ge*o(w)),E.push(Z,Z*(.49+.48*g),Z*(.35+.54*g)),L>0){let me=R+L*I+ne,Be=R+L*I+(ne+1)%I;D.push(me-I,me,Be,Be,Be-I,me-I)}}}}let S=new dt;return S.setAttribute("position",new it(T,3)),S.setAttribute("color",new it(E,3)),S.setIndex(D),S.computeVertexNormals(),S}let h=[[15117176,13003578,15110259,15183464],[15637810,12867370,16107126],[16766399,16301998,16095873,14979458],[13808225,11825474,14189617]],d=[[],[],[],[]],f=new j,p=new j,b=new j,_=new j,m=new j,M=i.attributes.position,x=i.index.array;for(let y=0;y<x.length;y+=3){if(f.fromBufferAttribute(M,x[y]),f.y<2.5||f.y>20||f.z<-228||f.x>15||f.x<-22||(p.fromBufferAttribute(M,x[y+1]).sub(f),b.fromBufferAttribute(M,x[y+2]).sub(f),_.crossVectors(p,b),_.y<15e-5))continue;let T=_.length()*.5;if(_.normalize(),_.y<.43)continue;let E=f.z>-208||f.z>-216&&f.x>-7&&f.x<3,D=.63+.24*o(f.x*3.13+f.y)+.24*l(4.36*f.z+f.y),C=T*D*(E?16.5:4.8);if(s()>C)continue;let S=s(),v=s();S+v>1&&(S=1-S,v=1-v),m.copy(f).addScaledVector(p,S).addScaledVector(b,v);let w=[0,1,2,3,3,3,2,1,3][Math.floor(s()*9)];if(!E&&d[w].length>[110,160,63,210][w]||d[w].length>[300,510,235,700][w])continue;let B=(.19+.75*s()**2)*(.54+D*.73)*(w===3?.7:1),U=h[w][Math.floor(s()*h[w].length)];d[w].push([m.x,m.y-.083*B,m.z,B,B*(.53+.77*s()),B,U,c*s(),_.z*.54,-_.x*.44])}d.forEach((y,T)=>n(e,u(T),t,y))}function f0(){let i=[],e=[],t=[],{sin:n,cos:r,PI:s}=Math;function a(l,c,u,h,d,f){let p=i.length/3,b=18,_=l*2.4,m=[[-.46,.78,.061],[.17,1,.29],[.48,.97,.51],[.78,.82,.78],[.942,.93,1],[1,.825,1.24],[.982,.669,.816],[.905,.673,.427],[.671,.603,.159],[.32,.02,.016]];for(let M=0;M<m.length;M++){let[x,y,T]=m[M];for(let E=0;E<b;E++){let D=E*2*s/b,C=r(D),S=n(D),v=.115*n(6*D+_+.86*x)+.092*r(3*D+_*.35)+.045*n(8*D-2.9*x),w=1+.086*n(3*D+_)+.136*S,B=y*u*(1+v),U=f*x*(.58+.42*x);i.push(h+C*B+U*r(_),c*x*w,d+S*B+U*n(_));let k=T*(.86+v+.11*r(2.7*l));if(e.push(k,(.54+.18*r(_)+.18*x)*k,(.29+.21*x)*k),M){let O=p+M*b+E,F=p+M*b+(E+1)%b;t.push(O-b,O,F,F,F-b,O-b)}}}}for(let l=0;l<15;l++){let c=l*2.39996,u=Math.sqrt(l/15),h=u*(.582+.112*n(l*72.613)),d=(.48+.21*n(l*123.19)+.043*r(l*63.1))*(1.13-.61*u);a(l,d,.112+.05*n(16.27*l),r(c)*h,n(c)*h,.11*u)}let o=new dt;return o.setAttribute("position",new it(i,3)),o.setAttribute("color",new it(e,3)),o.setIndex(t),o.computeVertexNormals(),o}var d0=Tt(()=>{on()});function bs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new dt,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=p0(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let b=0;b<a[u].length;++b)f.push(a[u][b][d]);let p=p0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function p0(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Dt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let b=u.getComponent(d,p);o.setComponent(d+h,p,b)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var Cf=Tt(()=>{on()});function _t(i){return 5*ie(i*.023)-3*ie(i*.052)}function fi(i){return ct(i,297,383)*(1-ct(i,486,566))}function wn(i,e){let t=i-_t(e),n=1-ct(un(e-274),35,70);return-2.1+ie(i*.34+e*.065)*.81+Me(e*.21-i*.055)*.42+2.1*Me(e*.045+i*.13)+.14*ie(i+e*.36)+ii(0,un(t)-13-n*6)*.54-fi(e)*15-15*ct(e,195,211)*(1-ct(e,237,247))}function Ur(i,e,t){let n=new dt;return n.setAttribute("position",new it(i,3)),t&&n.setAttribute("color",new it(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function mr(i,e){i.index&&(i=i.toNonIndexed()),i.deleteAttribute("uv");let t=new Float32Array(i.attributes.position.count*3),n=new rt(e);for(let r=0;r<t.length;r+=3)n.toArray(t,r);return i.setAttribute("color",new Dt(t,3)),i}function fn(i,e,t,n){if(!n.length)return;let r=new ai(e,t,n.length),s=new en;return n.forEach(([a,o,l,c,u,h,d,f=0,p=0,b=0],_)=>{s.position.set(a,o,l),s.scale.set(c,u,h),s.rotation.set(p,f,b),s.updateMatrix(),r.setMatrixAt(_,s.matrix),r.setColorAt(_,new rt(d))}),r.computeBoundingSphere(),i.add(r),r}function s3(){let t=[],n=[];for(let a=0;a<=14;a++){let o=a/14,l=2*o-1;for(let c=0;c<27;c++){let u=at*2*c/27,d=_s(ii(.001,1-l**6),.23)*(.99+.081*Me(7*u)+.039*Me(12*u)+.034*Me(5*u+o*7)+ce(-.041,.041)),f=l+.045*Me(u*2+o*4)+.06*Me(u*4)+ce(-.032,.032);if(t.push(d*Me(u)+.093*l+.018*ie(o*9),f,d*ie(u)+.05*l),a>0){let p=27*a+c,b=27*a+(c+1)%27;n.push(p,b,p-27,p-27,b,b-27)}}}let r=Ur(t,n),s=new Float32Array(t.length);for(let a=0;a<t.length;a+=3){let o=.81+.17*t[a+1]+ce(-.05,.05);s[a]=o,s[a+1]=o,s[a+2]=o}return r.setAttribute("color",new Dt(s,3)),r}function a3(){let i=[],e=[],t=[];for(let n=0;n<11;n++){let r=ce(.52,1.2),s=ce(0,at*2),a=ce(.22,.84);for(let o=0;o<=18;o++){let l=i.length/3,c=o/18,u=_s(ie(at*c),.53)*(.084+.036*Me(c*30+n)),h=.05+a*c*c,d=s+c*1.3;for(let f of[-1,0,1]){i.push(h*Me(d)+u*f*Me(c*6)+c*.38,r*c+(f?.02*ie(27*c):.03),h*ie(d)+u*f*ie(c*6));let p=.38+.61*c+.09*ie(n);t.push(p,p*.68,p*.28)}for(let f of[l,l+1])o>0&&e.push(f-3,f,f-2,f-2,f,f+1)}}return Ur(i,e,t)}function o3(){let i=[];for(let e=0;e<12;e++){let t=ce(.07,.32),n=ce(-.76,.76),r=ce(-.6,.6),s=ce(.07,.42),a=new ns(t,0);a.scale(1,ce(.53,1.1),1).translate(n,s*.28,r),i.push(mr(a,cn([15643505,14922102,12161637,16050609])));for(let o=0;o<3;o++){let l=ce(.12,.43),c=new Fn(.028,.055,l,6,1,!0);c.rotateZ(ce(-.63,.63)),c.translate(n+ce(-.081,.081),s*.28+l/2,r+ce(-.12,.12)),i.push(mr(c,16758128))}}return bs(i)}function c3(){let i=[],e=[],t=[];for(let n=0;n<12;n++){let r=ce(0,2*at),s=ce(.34,1.12),a=ce(.14,.69),o=ce(.023,.073),l=new rt(cn([8625234,2978656,10199113,4232047]));for(let c=0;c<=14;c++){let u=c/14,h=a*(.21+u*u*.97),d=i.length/3;for(let f of[-1,0,1]){let p=(.16+.83*ie(u*at)**.61)*o*f*(.92+.15*ie(u*26+r))+.072*ie(9*u+n)*u,b=r+u*2.5;i.push(h*Me(r)+p*ie(b)+.14*u*u,s*u+(f?.014*ie(u*27+n):.005),h*ie(r)-p*Me(b));let _=(.22+.64*u)*(f?.88:1.32);t.push(l.r*_,l.g*_,l.b*_)}if(c)for(let f of[d,d+1])e.push(f-3,f-2,f,f,f-2,f+1)}}return Ur(i,e,t)}function l3(){let i=[];function e(t,n,r,s,a){let o=t.clone().add(pe(s*ie(n),s*Me(n),ce(-.18,.18)*s)),l=new Fn(r*.64,r,s,5,1,!0);l.rotateZ(-n),l.translate(...t.clone().lerp(o,.5).toArray()),i.push(mr(l,a===0?16777170:a===1?16762264:16746576)),a&&(e(o,n+ce(.12,.63),r*.68,s*.84,a-1),e(o,n-ce(.2,.72),r*.7,s*.73,a-1))}for(let t=-1;t<=1;t++)e(pe(),t*.86,.071,.52,4);return bs(i)}function h3(){let i=[],e=[],t=[];for(let a=0;a<=10;a++){let o=a/10,l=.005+.077*_s(ie(at*o),.61)*(.45+.85*o);for(let c=0;c<8;c++){let u=c*at/4;i.push(.57*o-.257,Me(u)*l+.012*o,ie(u)*l*.65);let h=ct(Me(u),-.26,.83),d=un(Me(u))<.09?.22:0;if(t.push(.66-.58*h+d,.78-.54*h+d,.86-.45*h+d),a){let f=a*8+c,p=a*8+(c+1)%8;e.push(f-8,f,p,p,p-8,f-8)}}}let r=Ur(i,e,t).toNonIndexed(),s=[];for(let a of[-1,1]){let o=[-.21,.014,0,-.398,.114*a,0,-.347,.006,0,-.231,-.016,0,.035,.069*a,0,-.098,.124*a,0,-.051,.05*a,0];s.push(mr(Ur(o,[0,1,2,0,2,3,4,5,6]),9350574)),s.push(mr(new ei(.015,4,3).translate(.213,.022,a*.041),1254444))}return bs([r,...s])}function u3(){let i=[],e=[],t=[];for(let n=0;n<106;n++){let r=n*2.39996,s=Math.sqrt((n+.5)/106);for(let a=0;a<=11;a++){let o=Math.min(a/10.35,1),l=(.33+.18*Me(5.8*s)+.088*ie(n*32))*o,c=s*(.062+.43*o*o),u=.0197*(1-.42*o+.56*ct(o,.71,.93))*(a===11?.09:1),h=Me(r)*c+.089*ie(6*o+r)*o+.15*o*o,d=ie(r)*c+.052*ie(r*2+5*o);for(let f=0;f<5;f++){let p=i.length/3,b=p+(f===4?-4:1);i.push(h+u*Me(f*1.257),l+.155*o+.074*s+.008*Me(f)+(a===11?.019:0),d+u*ie(f*1.257)),t.push(.105+.87*o*o,.085+.825*o*o,.124+.96*o*o),a&&e.push(p,b,p-5,p-5,b,b-5)}}}return Ur(i,e,t)}function f3(){let i=new ei(.58,44,18,0,at*2,0,1.85),e=i.attributes.position;for(let n=0;n<e.count;n++){let r=Math.atan2(e.getX(n),e.getZ(n)),s=e.getY(n),a=.6-s,o=1+.038*Me(13*r)*a;e.setXYZ(n,e.getX(n)*o,s*.705+.024*a*Me(13*r),e.getZ(n)*o)}i.computeVertexNormals();let t=[mr(i,16762775),mr(new Bi(.558,.012,7,52).rotateX(at/2).translate(0,-.116,0),16768624)];for(let n=0;n<2*at;n+=at*.4){let r=new ei(.152,12,8).scale(.7,.88,1.46);r.translate(0,.056,.106),r.rotateY(n),t.push(mr(r,16756297))}for(let n=0;n<11;n++){let r=n*2.4,s=ce(.13,.49),a=ce(.8,2.9),o=[];for(let l=0;l<7;l++)o.push(pe(Me(r)*s+ie(r+l*1.7)*.069,-.07-a*l/6,ie(r)*s+Me(r+l)*.074));t.push(mr(new rs(new Ir(o),18,n%3?.008:.022,4),16754798))}return bs(t)}function m0(i,e){let t=s3(),n=c3(),r=l3(),s=f3(),a=a3(),o=o3(),l=Bn("reef"),c=Bn("reef"),u=Bn("rock"),h=Bn("sand"),d=Bn("jelly",{glass:!0}),f=Bn("fish"),p=h3(),b=[],_=d3(),m=new Zn;i.add(m);let M=_.g,x=new Et(e(M.clone()),u);m.add(x);let y=new Zn;m.add(y),Rf(x.geometry,y,l,fn),t0(v=>{let w=Tf(v)(M);x.geometry.dispose(),x.geometry=w;for(let B of y.children)B.geometry.dispose(),B.dispose?.();y.clear(),Rf(w,y,l,fn);for(let B of y.children)B.layers.enable(1)}),fn(m,f0(),c,_.clumps),fn(m,r,l,_.crabs),fn(m,a,l,_.algae),fn(m,u3(),c,[[3.83,7.49,-201.48,1.24,1.18,1.22,16770015,.11,0,.38],[3.52,7.09,-201.32,.73,.69,.74,16635830,1.61,0,.59],[4.18,7.42,-202.02,.9,1.42,1.2,16762022,.7],[3.08,8.03,-201.39,1.13,1.27,1.14,16767433,.12,0,.55],[3.46,7.95,-201.26,.88,.87,.92,15044453,.75,0,.45]]);let T=[],E=[];for(let v=0;v<330;v++){let w=ce(.18,.49),B=ce(-1.5,1.5),U=ce(0,1);T.push([-16.4+7.6*U+ce(-1,1),9.66+2.69*U*U+B*.48,-214-5*U+ce(-1.6,1.6),w*1.61,w*.74,w,16776955,-.34,.19,.13+U*.46])}fn(m,p,f,T);for(let v=0;v<15;v++){let w=v/15,B=ce(.38,1.18),U=ce(-.92,1.25),k=ce(-1.2,1.2),O=ce(-3,3),F=cn([16744014,16753247,16756857]),[I,R,L,g]=[[3.7,3.8,210,1.12],[2.58,1.45,212,.66],[5.11,6.32,212,.85],[6.87,8.65,213,.92],[4.57,7.16,216,.47],[4.2,4.27,218,.82],[7.63,10.44,217,.48],[5.78,3.3,215,.64],[6.28,5.2,220,.46],[8.44,9.53,224,.59],[7.92,6.85,226,.75],[5.19,2.88,225,.48],[8.03,10.25,229,.28],[6.37,11.45,228,.52],[7.56,1.6,229,.47]][v];E.push([I+U*.27,R+k*.27,-L+O*.36,g,g*B*.56+g*.37,g,F,v*.42,0,.22*ie(13*v)])}let D=[fn(m,s,d,E)];for(let v=-60;v<=690;v+=30){let ne=function($,J,W,H){for(let Z=0;Z<4;Z++){let K=ce(.49,1.3)*H;F.push([$+ce(-.7,.7)*H,J-.2,W+ce(-.7,.7)*H,K,K*ce(.6,1.8),K,cn([12504178,10411690,14338219,9615767]),ce(-3,3)])}ce(0,1)<.57&&I.push([$,J-.08,W,H,H,H,cn([16734259,15223617,16755795,15815275,16747317]),ce(-1.4,1.4)])},w=new Zn;i.add(w),b.push({group:w,start:v});let B=[],U=[],k=[],O=[],F=[],I=[],R=[],L=[],g=[];for(let $=0;$<=38;$++)for(let J=0;J<=80;J++){let W=v+$*30/38,H=(J-40)*.93,Z=wn(H,W),K=B.length/3;B.push(H,Z,-W);let ye=new rt(13222041).lerp(new rt(4552055),.2+.77*ct(un(H-_t(W)),3,23));ye.multiplyScalar(ce(.88,1.06)),U.push(ye.r,ye.g,ye.b),J&&$&&k.push(K-82,K-81,K,K-82,K,K-1)}w.add(new Et(Ur(B,k,U),h));for(let $ of[-1,1]){for(let J=0;J<36;J++){let W=v+ce(0,30),H=_t(W)+$*ce(6.2,22),Z=wn(H,W),K=ce(.3,1.66);O.push([H,Z-.22,-W,K*1.35,K*.85,K,cn(ys),ce(0,6)]),J%2===0&&ne(H,Z+K*.6,-W,K),J%5===0&&g.push([H,Z+K*.68,-W,K*1.14,K*1.59,K,cn([16738605,16766590,11354147]),ce(-2,2)])}for(let J=0;J<22;J++){let W=v+ce(0,30),H=24+3.8*ie(W*.065)+2*ce(-1,1),Z=_t(W)+$*(H+ce(1,8)),K=wn(Z,W)-1,ye=ce(2,12)+(ie(W*.106)+1)*3+fi(W)*13,ge=ce(3,7);ye*=.74+.79*ct(W,128,214),O.push([Z,K,-W,ge,ye,ge*1.37,cn(ys),ce(-.9,.9),ce(-.17,.17),ce(-.09,.09)]),J%2===0&&ne(Z-ge*.5*$,K+ye*.76,-W,1.7)}for(let J=0;J<10;J++){let W=v+ce(0,30),H=_t(W)+$*ce(8,18),Z=wn(H,W);F.push([H,Z-.3,-W,1.75,ce(1,3)+(W>88&&W<155?ce(5,12):0),2,15335369,ce(-3,3)])}}if(v===0||v===-30)for(let $=0;$<23;$++){let J=v===0?ce(0,25):ce(-8,0),W=cn([-1,1])*ce(3.6,10);ne(W,wn(W,J),-J,ce(1,2.75))}if(v>=180&&v<=300){for(let $=0;$<36;$++){let J=v+ce(0,30),W=cn([-1,1]),H=_t(J)+W*ce(20.6,25.3),Z=ce(1.2,2.95),K=ce(7,23)+(W===-1?-3:9);if(O.push([H,-3,-J,Z,K,Z*1.65,cn(ys),ce(0,3),ce(-.04,.04),ce(-.065,.065)]),$%4===0&&J>232){let ye=ce(4,13);O.push([H-W*Z,ye,-J,Z*1.45,.62,Z*1.52,7762805,ce(0,2)]),g.push([H-W*Z*1.51,ye+.44,-J,2.8,1.8,2.15,16089904,ce(0,2)]),$%8===0&&I.push([H-W*Z,ye+.35,-J,1.5,1.65,1.5,14243621,ce(-1.5,1.5)])}}for(let $=0;$<23;$++){let J=v+ce(0,30);if(J<236||J>302)continue;let W=_t(J)+ce(-2.38,2.28),H=ce(1.6,3.3),Z=ce(14,28);O.push([W,-1,-J,H,Z,H*1.28,cn(ys),ce(0,3),.05,.027]),g.push([W,Z-1.22,-J,2,2.2,1.4,16420910,ce(-1.45,1.45)])}}if(v>=210&&v<=300)for(let $=0;$<7;$++){let J=v+ce(0,30),W=_t(J)+ce(-2,2);J>229&&J<302&&O.push([W,-4,-J,ce(3.45,4.61),ce(21,35),5.22,cn(ys),ce(0,2)])}if(v===240||v===270){let $=v===210?228:v+12,J=_t($)-11;for(let W=0;W<=14;W++){let H=W*at/14;O.push([J+9.7*Me(H),7+13.4*ie(H),-$,2.72,2.68,3.48,cn(ys),ce(0,3)])}}if(v>=210&&v<570)for(let $=0;$<17;$++){let J=v+ce(0,30),W=ce(.32,1.18);R.push([_t(J)+(v<330?ce(6.4,18):ce(-21,21)),ce(1,17)-fi(J)*10,-J,W,W,W,cn(v<346?[16742686,16752699]:[16746551,16772778,13198591,16755543])])}if(v>=-30&&v<205)for(let $=0;$<9;$++){let J=v+ce(0,30),W=_t(J)+cn([-1,1])*ce(6,16),H=wn(W,J),Z=ce(.7,1.81);L.push([W,H-.1,-J,Z,Z*ce(1.3,3.35),Z,14989146,ce(0,5)])}if(v===0||v===-30)for(let $=0;$<10;$++){let J=cn([-1,1])*ce(8,11.3),W=ce(-3,6),H=ce(1.13,2.65),Z=wn(J,W);O.push([J,Z-.5,-W,1.35,H,1.71,7633538,ce(0,6)]),g.push([J,Z+H-.65,-W,2.1,1.6,1.5,15243605,ce(0,3)]),I.push([J,Z+H-.98,-W,H*.63,.87*H,H*.63,16269843,ce(-1,1)])}v===210&&(R=R.filter($=>$[2]<-232||$[0]>10)),fn(w,a,c,L),fn(w,o,c,g),fn(w,t,u,O),fn(w,n,c,F),fn(w,r,l,I),R.length&&D.push(fn(w,s,d,R));for(let $=0;$<3*378;$++)ce(0,1)}let C=[];for(let v=0;v<11;v++){let w=.438+.136*ie(3*v);C.push([.29*v,.202*ie(2.65*v),-.53*Me(v*7),w,w*.91,w,15727359,.16*ie(3.4*v),0,.21+.19*Me(v*4.6)])}let S=fn(i,p,f,C);return S.visible=!1,{jell:s,jm:d,jellies:D,neighbours:S,step(v,w){m.visible=v>113&&v<252;for(let{group:B,start:U}of b)B.visible=U<v+116&&U>v-92},island(v){let w=[],B=[],U=[],k=[],O=[];for(let F=0;F<125;F++){let I=ce(-.94,.94),R=ce(-.51,.71),L=Gt(-I*I*2.6-R*R*2.4),g=ce(.18,.55)*L,ne=ce(.091,.19),$=.113+L*.23;w.push([I,$,R,ne,g,ne,cn(ys),ce(0,3)]);let J=ce(.06,.134);U.push([I,$+g*.7,R,J,J*1.8,J,16768129,ce(0,2)]),F%3===0&&O.push([I,$+g*.66,R,J,J*ce(1.5,3.4),J,16432718,ce(0,6)]),F%4===0&&k.push([I,$+g*.88,R,J,J*2,J,16749358,ce(0,2)]),F%4===0&&B.push([I,$+g*.85,R,J,J,J,16750937,ce(0,3)])}for(let F=0;F<19;F++){let I=F*at/18,R=.22+.239*Me(I),L=.54+.304*ie(I),g=-.333+.045*ie(I*2),ne=.086+.018*ie(13*I);w.push([R,L,g,ne,ne*1.23,ne*1.18,9146755,.4*I]),F%3===1&&B.push([R,L+ne*.51,g,.058,.071,.064,15827250,I*1.16]),k.push([R,L+ne*.75,g,.079,.105,.078,16759651,I])}for(let F=0;F<37;F++){let I=.54*ie(7.176*F),R=-.43+.147*Me(F*2.47),L=.172+.242*Gt(-I*I*2.6-R*R*2.4),g=.044+.031*ie(F*4.21)**2;O.push([I,L,R,g,.113+.174*ie(F*4)**2,g,16762441,2.73*F]),F%4===0&&B.push([I,L+.034,R,.104,.128,.082,16740138,1.23*F])}fn(v,a,c,O),fn(v,o,c,k),fn(v,t,u,w),fn(v,r,l,B),fn(v,n,c,U)}}}function d3(){let i=[],e=[],t=[];function n(h,d,f,p,b,_,m,M){let T=i.length/3,E=Math.floor((h*312.83+d*59.7+f*54.3)*9997)>>>0,D=()=>(E=Math.imul(1664525,E)+1013904223>>>0)/4294967296,C=D()*3.14,S=.63+D()*.44,v=Math.floor(D()*3+5),w=2*at/v,B=.12*D()+.035,U=.28*D()-.14;for(let k=0;k<=29;k++){let O=k>23,F=k<23?-b*_s(1-k/23,1.81)-p*.48:p*[-.48,-.22,-.112,-.064,-.031,-.012,0][k-29+6],I=1-.108*_s(un(ie(F*1.29+C)),11),R=k<=23?1:[.991,.978,.933,.862,.514,3e-4][k-29+5];for(let L=0;L<36;L++){let g=2*at*L/36,ne=Me(g),$=ie(g),J=Math.cos(w*.5)/Math.cos((g+C)%w-w*.5),W=D()-.5,H=.043*ie(F*2.3+C+ne)+.047*Me(7*g+C)+.066*W+.068*Me(11*g+.1*F+C)+.053*Me(3*g-.81*F+C),Z=J*(1.07+H)*I*R,K=h+p*ne*Z-m*F/b-.046*p*ie(F*.72+C),ye=f+_*$*Z-M*F/b+.08*p*Me(C+F*.64),ge=d+F+p*(B*ne+U*$+.097*W+.065*ie(g*4+C))*R;i.push(K,ge,ye);let me=S*(.61+O*.31+.13*$-.224*Me(11*g+.1*F+C)+.24*W);if(t.push(.18*me,.24*me,.28*me),k){let Be=T+36*k+L,Le=T+36*k+(L+1)%36;e.push(Be,Le,Be-36,Be-36,Le,Le-36)}}}for(let k=0;k<420;k++)ce(0,1)}let r=[],s=[],a=[];function o(h,d,f,p,b,_=32){n(h,d-.2,-f,p*.98,_,p,1.1,0);for(let m=0;m<b;m++){let M=at*2*m/b,x=p*ce(.69,1.08),y=h+Me(M)*x,T=-f+ie(M)*x,E=d+ce(-3.9,.63),D=p*ce(.138,.324);if(n(y,E,T,D,_,D*1.38,ce(-1.8,1.8),1.9),m%3===0&&r.push([y,E-.15,T,D*.84,D*.56,D*.83,cn([16751688,15717284,15111014]),M]),m%4===0){let C=ce(.29,.84);s.push([y,E-.12,T,C,C,C,cn([16733979,16756040,11355169]),M])}m%6===0&&a.push([y,E-.14,T,.52,1,.5,12022326,M])}}o(-.8,13.86,216.4,2.62,23),o(-2.54,12.05,214.2,2.72,18),o(.1,22.4,222,3.34,22),o(.9,12.5,224,3,14),o(-5.2,21,229,2.2,10),o(-20.6,17,219,2.41,14),o(-17.3,9.6,215.5,3.31,17),o(-21,27,224,4,10),o(-13,5.8,214,2.56,13),o(-13.9,5.5,220,3.33,17),o(-11.5,6.28,211,3.53,16),o(-10,2.12,204,2.46,16),o(-4.8,5.52,205,2,17),o(-1.6,3.81,202,1.21,11),o(5.73,6.46,203,1.28,14),o(9.63,9.16,205,1.45,14),o(11.8,14.8,207,1.49,14),o(12.5,20.95,210,1.84,19),o(17.2,24,219,3.28,17),o(14.64,17.76,223,1.67,14);for(let h=0;h<19;h++){let d=at*h/18,f=-13.35+8*Me(d),p=10.3+9.76*ie(d);n(f,25,-223,1.65,26-p,ce(2.3,3.6),-.2,ce(.1,.6))}for(let h=0;h<24;h++){let d=at*h/23,f=-13.35+8.26*Me(d),p=10.6+9.75*ie(d);n(f,24,-225,1.84,24-p,ce(2.3,4.3),-.2,ce(-.2,.1))}for(let h=0;h<13;h++){let d=h/13*at*2,f=Me(d),p=ie(d),b=7.46+.57*f-.36*p,_=4.52+.69*f,m=-201.87+.69*p;n(_,b,m,.26,21,.46,.19,.3),r.push([_,b-.046,m,.36,.49,.39,h%2?14453329:15576916,d])}n(4.52,7.86,-201.87,.688,21,.92,.19,.3);for(let h=0;h<14;h++){let d=-4.21+.22*h,f=-212.22+.52*Me(h*.64),p=11.43+1.3*h/14;n(d,p,f,.39,16,.55,.39,.41),r.push([d,p,f,.48,.45,.36,h%3?14654546:15109464,h*.81])}for(let h=0;h<23;h++){let d=h/22,f=2.45+2.57*d,p=6.84+2.84*d+.16*ie(h*4.7),b=-201.43+.46*ie(3.7*h);n(f,p,b,.42,22,.49,.04,.18),r.push([f,p-.082,b,.48,.63,.72,h%2?14589002:15969411,h*.56])}let l=119,c=37,u=i.length/3;for(let h=0;h<=l;h++){let d=-.25+3.67*h/l,f=Me(d),p=ie(d);for(let b=0;b<=c;b++){let _=b/c,m=2*at*_,M=.026*ie(23*d+1.82*ie(m))+.052*Me(13*d-.35*m)+.079*ie(5*d+2.1)+.033*ie(77*d+11*m),y=1.82*(.95+Me(m)+M)+.071*ie(73*d+4*m),T=-12.56+(6.11+y)*f+.15*ie(3*d+p*m),E=10.12+(5.34+y*1.45)*p+.28*f+.12*ie(9*d),D=-217.72+(3.56+.48*ie(7*d)+M)*ie(m)+.63*ie(2*d);i.push(T,E,D);let C=.68+.22*ie(4*d+m)+.86*M;t.push(C*.16,C*.205,C*.23);let S=u+h*(c+1)+b;h&&b&&e.push(S-c-2,S-1,S,S-c-2,S,S-c-1)}}return{g:Ur(i,e,t),clumps:r,crabs:s,algae:a}}var ys,wa=Tt(()=>{Fr();Ef();on();d0();Cf();Jt();ys=[4545378,3492956,4547177,6322811,3754835,6586753]});function b0(i){let e=[],t=[],n=[],r=[],s=i===1||i===4,a=[.127,.278,.165,.146,.225][i],o=s?.082:.091;function l(h,d,f,p){let b=e.length/3;for(let _=0;_<=h;_++)for(let m=0;m<=d;m++){let M=_/h,x=m/d,[y,T,E]=p(M,x);if(e.push(y,T,E),n.push(M,x),t.push(f,i,a),_&&m){let D=b+_*(d+1)+m;r.push(D-d-2,D-d-1,D,D-d-2,D,D-1)}}}let c=h=>If(_0(1e-4,dn(ji*h)),s?.86:.7)*(.73+.52*h)+.13*(1-h);l(20,12,0,(h,d)=>{let f=2*ji*d,p=c(h),b=kr(f);return[-.321+.806*h,a*b*p*(b>0?1.06:.91)+.012*dn(5*h),o*dn(f)*p]});for(let h of[-1,1]){l(6,5,1,(_,m)=>[-.286-_*(.119+(s?.095:.155)*m),h*(.008+.019*m+_*(.009+.139*m+(s?.046:.026)*dn(m*ji))),.006*dn(m*ji)]),l(10,4,2,(_,m)=>{let M=.17+.55*_,x=If(dn(_*ji),.71),y=i===4&&h>0?.52*If(dn(_*ji),4):0;return[-.32+.806*M-m*(.108+y),h*(.81*c(M)*a+(.09+y*.49)*x*m),.008*dn(m*ji)]}),l(6,4,3,(_,m)=>[.174-_*(.185+.052*m),-.016-_*(.016+.091*m),h*(o*.73+.117*_+.019*dn(_*ji))]);let d=.832,f=.806*d-.32,p=.24*a+.008,b=o*c(d)*.925;for(let _=0;_<3;_++){let m=(i===3?.055:.039)*[1,.77,.5][_];l(3,10,4+_,(M,x)=>[f+m*kr(2*ji*x)*M,p+m*dn(2*ji*x)*M,h*(b+.004*_+.017*(1-M*M)+_*.005*M*M)])}}let u=new dt;for(let[h,d,f]of[["position",e,3],["color",t,3],["uv",n,2]])u.setAttribute(h,new it(d,f));return u.setIndex(r),u.computeVertexNormals(),u}function y0(){return new xt({uniforms:De,side:Kt,vertexColors:!0,vertexShader:bn+`
 varying float shine;
 void main(){
   coord=position;chart=uv;col=color;blink=0.;
   float t=instanceColor.x;
   float a=time*(7.1+instanceColor.y*4.+instanceColor.z*5.)+t+position.x*7.;
   vec3 q=coord;
   float tail=1.-smoothstep(-.542,.15,q.x);
   q.z+=tail*tail*.127*sin(a);
   if(abs(color.x-3.)<.25)q.z+=sign(q.z)*.054*sin(a*.65)*uv.x;
   vec3 n=normal;n.x+=tail*.79*cos(a)*n.z;
   N=normalize(mat3(instanceMatrix)*n);
   vec4 w=instanceMatrix*vec4(q,1.);
   p=w.xyz;
   lit=instanceColor.z;shine=instanceColor.y;
   gl_Position=projectionMatrix*viewMatrix*w;
 }`,fragmentShader:bn+ui+`
 varying float shine;
 void main(){
   float part=col.r,type=col.g,h=col.b;
   float x=coord.x,y=coord.y/h;
   vec3 V=normalize(cameraPosition-p),n=normalize(N);
   if(dot(n,V)<0.)n=-n;
   vec3 L=normalize(vec3(-.64,.87,-.37));float top=max(0.,dot(n,L));
   float fres=pow(1.-max(0.,dot(n,V)),3.);
   float back=smoothstep(-.62,.91,y);
   vec3 c=mix(vec3(.93,.95,.84),vec3(.034,.19,.27),back);
   vec3 amber=vec3(.984,.649,.107);
   float stripe=x-.066*y-.042*y*y;
   float edge=1.-smoothstep(.03,.068,abs(y-.12*cos(x*6.)));
   if(type<.5){
     c+=vec3(.33,.64,.82)*edge;
     c+=.093*sin(x*89.+y*1.7)*back;
     if(part>0.)c*=vec3(.69,.86,.86);
   }else if(type<1.5){
     c=mix(vec3(.996,.837,.534),amber,back+.15);
     float ink=min(abs(stripe+.076),abs(stripe-.29));
     c=mix(vec3(.96,.957,.794),c,smoothstep(.066,.092,ink));
     c=mix(vec3(.032,.043,.067),c,smoothstep(.033,.058,ink));
     float spot=length(vec2(x+.13,y*h-.107));
     c=mix(c,vec3(.94,.87,.67),1.-smoothstep(.048,.055,spot));
     c=mix(c,vec3(.051,.065,.073),1.-smoothstep(.031,.039,spot));
     if(part>0.)c=amber;
   }else if(type<2.5){
     c=mix(vec3(.61,.83,.94),vec3(.024,.228,.44),back);
     float sash=y-.24-.23*sin(x*5.);
     c=mix(c,amber,1.-smoothstep(.088,.18,abs(sash)));
     if(part==1.)c=amber;
   }else if(type<3.5){
     c=mix(vec3(.135,.31,.39),vec3(.028,.058,.159),back);
   }else{
     c=mix(vec3(.96,.91,.72),vec3(.029,.078,.132),smoothstep(.05,.067,abs(stripe-.07)));
     if(part>0.||stripe<-.184)c=part==2.?vec3(.95,.96,.88):amber;
   }
   if(part<.5){
     float row=floor(y*9.);
     vec2 st=vec2(x*31.+row*.5,y*9.);
     float scale=length(fract(st)-.5);
     float amount=1.-smoothstep(.33,.78,length(fwidth(st)));
     c*=1.+amount*(.13*smoothstep(.29,.49,scale)-.064);
     float groove=abs(x-.245+.081*y-.055*y*y);
     c*=1.-.47*exp(-196.*groove)*(1.-smoothstep(.3,.72,abs(y)));
     c*=1.-.65*smoothstep(.386,.401,x)*exp(-79.*abs(y+.063-.6*(x-.384)));
   }else if(part<3.5)c*=.75+.17*sin(chart.y*43.)+.20*chart.x;
   else if(part<4.5)c=vec3(.021,.039,.054);
   else if(part<5.5)c=vec3(.97,.74,.26);
   else c=vec3(.008,.019,.027)+vec3(.87,.98,1.)*smoothstep(.55,.64,chart.x)*smoothstep(.69,.82,chart.y);
   float glint=pow(max(0.,dot(n,normalize(L+V))),21.);
   vec3 color=c*(.51+.68*top)*vec3(.96,1.,1.06)*(.87+.27*shine);
   color+=vec3(.71,.94,1.)*(.17*fres+.69*glint)*step(part,3.5);
   color+=vec3(.04,.11,.13)*max(0.,n.y);
   color*=1.-.59*dark;
   float echo=exp(-.6*abs(distance(p,fromPos)-(time-pulse)*16.));
   if(abs(type-3.)<.1&&part<.5){
     vec2 u=vec2((fract(x*12.)-.5)*.083,coord.y+.053+.029*sin(x*7.));
     float node=(1.-smoothstep(.008,.023,length(u)))*step(x,.32)*step(-.242,x);
     color+=vec3(.11,.88,1.)*(.33+1.33*echo+.18*sin(3.*time+8.*x+shine))*(2.45*node+.46*edge+.34*fres+.095);
   }
   color+=vec3(.3,.66,.73)*lit*.15;
   gl_FragColor=vec4(haze(color,p,.93),1.);
 }`})}function x0(i,e,t){let n=860311,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=[],a=y0(),o=Array.from({length:5},(C,S)=>{let v=new ai(b0(S),a,650);return v.frustumCulled=!1,v.count=0,v.instanceMatrix.setUsage(hi),i.add(v),v}),l=(C,S,v,w,B,U,k,O,F=1)=>{let I={type:C,s:S,x:_t(S)+v,y:w,rx:U,rz:k,size:O,dir:F,phase:r()*6.28,fish:[]};for(let R=0;R<B;R++){let L=r()-.5;I.fish.push({seed:r()*6.283,along:L*(B>40?1.7:1.32),u:(r()-.5)*(.83+O*2),v:(r()-.5)*(.49+O*2.12),w:r(),len:O*(.65+r()*.56),scale:0,point:pe(),last:pe(),change:pe(),yaw:0,angle:0,active:!1})}s.push(I)};l(1,6,1.5,4.64,12,3.9,1.73,.48),l(0,12,-.8,6.2,77,6.4,2.08,.38,-1),l(4,21,-1.8,4.45,8,4.34,1.8,.66,1),l(2,37,2.36,6.3,24,3.2,2.56,.63),l(0,46,0,8.7,123,7,2.7,.36,1);for(let C of[53,74,99,125,147,168]){let S=C%2===0?1:-1;l(C===74||C===125?4:1,C,S*3.19,4.1+dn(C)*1.14,13,2.9,2.53,.54,S),l(2,C+5,-S*2,6.83+1.54*kr(C),26,4.6,3.2,.53,-S)}l(0,158,1,10,146,7.84,3.5,.335),l(0,184,-.6,8.92,68,6.56,3.78,.42,-1),l(2,210,-6.73,10.17,31,3.6,1.15,.426);for(let C of[224,248,266,285,299])l(0,C,-10.87,11.92,76,2.38,5.28,.375,-1),l(4,C+3,-11.75,9.34,7,1.74,2.69,.63),l(2,C-1,10.45,6.98,12,1.87,3.5,.46,1);l(0,319,0,5.41,120,7,2.7,.454,-1),l(0,340,-1,1.9,84,6,3,.36);for(let C of[355,378,402,423,444,466,489,508]){let S=fi(C);l(3,C,6*dn(C*.19),3.2-11.7*S+2.3*kr(C*.37),22,4.8,3.2,.59,C%2?1:-1),l(3,C+6,-5*dn(C*.28),5.4-10.36*S,12,4.4,2.7,.37,-1)}for(let C of[526,548,567,588,605])l(2,C+8,-2,5+2*kr(C),26,5.3,1.71,.73,1),l(0,C,1.7,7+3.1*dn(C),106,7.3,3.55,.41,-1),l(4,C-2,4,5,10,2.9,1.25,.57);let c=new en,u=pe(),h=pe(),d=pe(),f=new rt,p=pe(),b=new Uint16Array(5);function _(C,S,v,w){d.subVectors(C,S);let B=d.length();B<v&&B>.001&&C.addScaledVector(d,(v-B)*w/B)}function m(C,S){for(let v=0;v<3;v++){let w=e.range(C);if(w>=S)break;e.normal(C,h),h.lengthSq()<.1&&h.set(0,1,0),C.addScaledVector(h,S-w+.035)}return e.range(C)>.46}let M=pe(),x=pe();function y(C,S,v,w){let B=Ue(x.subVectors(C,S).dot(M)/Math.max(.01,M.lengthSq()),0,1.11);x.copy(S).addScaledVector(M,B),_(C,x,w,1.1)}let T=(C,S)=>Math.atan2(dn(S-C),kr(S-C)),E=new Map,D=[pe(),pe(),pe(),pe(),pe()];return function(S,v,w,B,U,k){b.fill(0),E.clear();for(let I of o)I.count=0;let O=B.position,F=-O.z;M.subVectors(O,w.position);for(let I=0;I<5;I++)D[I].set(I-2,0,(I-2)**2*.12).applyQuaternion(U.quaternion).add(U.position);for(let I of s){let{type:R,rx:L,rz:g,x:ne,y:$,s:J,phase:W,size:H,dir:Z}=I;if(J<F-18||J>F+58){I.active=!1;continue}let K=o[R],ge=W+S*(R===0?1.68:R===3?.69:1.09)*Z/_0(L,g);for(let me of I.fish){if(K.count>=650)break;let Be=ge+me.along+.031*dn(S*1.37+me.seed),Le=kr(Be),V=dn(Be),se=me.point,le=me.len,he=$+.91*dn(1.66*Be+W)+me.v+.104*dn(me.seed+S*1.34);R===0&&(he+=.45*dn(3.3*Be+S*.36)),u.set(ne+(L+me.u)*Le,he,-J+(g+me.u)*V);let ue=.42+le*.58,xe=u.distanceTo(De.fromPos.value)-(S-De.pulse.value)*16,re=xe<0&&xe>-26?(1+xe/26)**2:0;if(u.y+=re*(me.v>0?1:-1)*(.64+.67*me.w),_(u,O,3.06,1.13),y(u,w.position,O,2.18),_(u,w.position,2.2,1.19),U.visible)for(let Pe of D)_(u,Pe,1.33,1.09);let _e=m(u,ue),We=Math.round(u.x*2)+256*Math.round(u.y*2)+65536*Math.round(u.z*2),je=E.get(We);if(je&&_(u,je,.41*le,.93),E.set(We,se),(!I.active||!me.active)&&(se.copy(u),me.yaw=Math.atan2(-g*Le*Z,-L*V*Z),me.angle=0,me.scale=0,me.active=!0),me.last.copy(se),se.lerp(u,1-Math.exp(-v*(5+8*re))),_(se,O,1.69,1),_(se,w.position,1.91,1),y(se,w.position,O,1.67),U.visible)for(let Pe of D)_(se,Pe,1.02,1);let P=m(se,ue),te=w.position.distanceTo(se),fe=k.visible?se.distanceTo(k.position):100,de=(1-De.focus.value*(1-ct(3.24,5.83,te)))*ct(fe,19,27)*(1-ct(te,34,50))*ct(te,1.26,2.02);if(me.scale=Xe(me.scale,_e?de:0,1-Math.exp(-v*6.4)),!P||me.scale<.045||de<.04)continue;let Ge=me.change.subVectors(se,me.last);Ge.lengthSq()>1e-6&&(me.yaw+=Ue(T(me.yaw,Math.atan2(-Ge.z,Ge.x)),-v*4.4,v*4.4),me.angle=Xe(me.angle,Ue(Math.atan2(Ge.y,Math.hypot(Ge.x,Ge.z)),-.68,.68),1-Math.exp(-v*5.3))),c.position.copy(se),c.rotation.set(.13*kr(me.seed+S*2),me.yaw,me.angle,"YZX"),c.scale.setScalar(le*p3(me.scale,de)),c.updateMatrix();let Ae=K.count++;K.setMatrixAt(Ae,c.matrix),K.setColorAt(Ae,f.setRGB(me.seed,me.w,re)),R===3&&te<18&&t.cloud.add(se.x,se.y,se.z,1.32*le,.22+.31*re,.19,.84,.98),te<15&&te>2&&me.scale>.46&&(p.copy(se).project(w),g0(p.x)<.91&&g0(p.y)<.89&&p.z<1&&e.sweep(w.position,se,.21)>.99&&b[R]++)}I.active=!0}for(let I of o)I.visible=I.count>0,I.visible&&(I.instanceMatrix.needsUpdate=!0,I.instanceColor.needsUpdate=!0);return b}}function v0(i){if(Bo)return Bo;let e=414,t=230,n=new Ln(e,t),r=i.getRenderTarget(),s=new rt,a=i.getClearAlpha();i.getClearColor(s);let o=new Mn(23,e/t,.1,10),l=new hr,c=y0();o.position.set(.33,.067,1.74),o.lookAt(0,0,0);let u=[De.dark,De.canyon,De.time,De.focus],h=u.map(p=>p.value);u.forEach(p=>p.value=0);let d=document.createElement("canvas");d.width=e,d.height=t;let f=d.getContext("2d");Bo=[];try{i.setRenderTarget(n),i.setClearColor(0,0);for(let p=0;p<5;p++){let b=b0(p),_=new ai(b,c,1);_.setColorAt(0,new rt(.917,.58,0)),_.setMatrixAt(0,new Mt().makeTranslation(0,p===4?-.059:0,0)),l.add(_),i.setRenderTarget(n),i.clear(),i.render(l,o);let m=new Uint8Array(e*t*4);i.readRenderTargetPixels(n,0,0,e,t,m),f.putImageData(new ImageData(new Uint8ClampedArray(m.buffer),e,t),0,0),Bo.push(d.toDataURL()),l.remove(_),_.dispose(),b.dispose()}}finally{i.setRenderTarget(r),i.setClearColor(s,a),u.forEach((p,b)=>p.value=h[b]),n.dispose(),c.dispose()}return Bo}var dn,kr,ji,If,g0,_0,p3,KA,Bo,Pf=Tt(()=>{on();Jt();wa();({sin:dn,cos:kr,PI:ji,pow:If,abs:g0,max:_0,min:p3,sqrt:KA}=Math)});function Ah(i){let e=i+".sightings",t=new Map,n=[0,0,0,0,0],r=0,s=-1;try{for(let[a,o]of JSON.parse(localStorage.getItem(e)||"[]"))Number.isInteger(a)&&Sh[a]&&Number.isFinite(o)&&t.set(a,o)}catch{}return{get count(){return t.size},get last(){return s},reset(){n.fill(0),r=0,s=-1,Df("noticed").hidden=!0},log(a,o,l,c,u){let h=a.sightings;for(let d=0;d<Sh.length;d++)if(!t.has(d)&&(n[d]=!u&&h[d]>1?n[d]+l:0,!(n[d]<.32))){t.set(d,c);try{localStorage.setItem(e,JSON.stringify([...t]))}catch{}o>r&&(s=d,r=o+3.4,Df("noticed").textContent="\u56FE\u9274\u6536\u5F55\u3000\xB7\u3000"+Sh[d][0])}Df("noticed").hidden=o>=r||u},show(a){let o=v0(a);return Sh.map(([l,c,u],h)=>t.has(h)?'<article class="plate"><img alt="'+l+'" src="'+o[h]+'"><div><b>'+l+"</b><small>"+c+"\u3000\xB7\u3000\u9996\u6B21\u89C1\u4E8E "+t.get(h).toFixed(1)+" m</small><p>"+u+"</p></div></article>":'<article class="empty"><b>0'+(h+1)+"\u3000"+c+"</b><p>\u8FD8\u6CA1\u6709\u89C2\u5BDF\u5230\u8FD9\u91CC\u7684\u9C7C\u7FA4\u3002</p></article>").join("")}}}var Sh,Df,Lf=Tt(()=>{Pf();Sh=[["\u9010\u6D6A\u94F6\u68AD","\u65E5\u7167\u6D45\u6D77\u3001\u94F6\u9C7C\u62F1","\u9C7C\u7FA4\u8F6C\u8EAB\u7684\u4E00\u77AC\u95F4\uFF0C\u94F6\u5149\u4ECE\u961F\u9996\u4F20\u5230\u961F\u5C3E\u3002\u5CA9\u62F1\u5916\u7684\u6025\u6D41\u6B63\u597D\u80FD\u628A\u5B83\u4EEC\u9001\u53BB\u5317\u8FB9\u7684\u4EA7\u5375\u573A\u3002"],["\u53CC\u5E26\u8776\u9C7C","\u56DE\u65CB\u6E7E\u7901\u4E1B","\u5C3E\u5DF4\u524D\u9762\u4E5F\u6709\u4E00\u53EA\u201C\u773C\u775B\u201D\u3002\u8FFD\u5B83\u7684\u9C7C\u5E38\u5E38\u51B2\u9519\u4E86\u65B9\u5411\u3002\u5B83\u53EA\u5F80\u73CA\u745A\u91CC\u4E00\u94BB\uFF0C\u5C31\u4E0D\u89C1\u4E86\u3002"],["\u91D1\u7EBF\u9CB9","\u91D1\u85FB\u6797\u3001\u6696\u6D41\u5165\u53E3","\u9633\u5149\u4E00\u504F\uFF0C\u84DD\u80CC\u5C31\u6697\u4E0B\u6765\uFF0C\u53EA\u6709\u8EAB\u4FA7\u7684\u91D1\u7EBF\u8FD8\u5728\u3002\u5E7C\u9CD0\u6BCF\u6B21\u9760\u8FD1\uFF0C\u5B83\u4EEC\u90FD\u4F1A\u7ED9\u4E24\u7247\u957F\u9CCD\u8BA9\u8DEF\u3002"],["\u661F\u706F\u9C7C","\u65E0\u5149\u6D77\u6C9F","\u53D1\u51FA\u4E24\u58F0\u77ED\u9E23\uFF0C\u7B49\u90A3\u5708\u6D9F\u6F2A\u62B5\u8FBE\u3002\u5B83\u4EEC\u8179\u4FA7\u7684\u5C0F\u706F\u4F1A\u4ECE\u8FD1\u5230\u8FDC\u4EAE\u8D77\u6765\uFF0C\u66FF\u5F7C\u6B64\u62A5\u51FA\u4F4D\u7F6E\u3002"],["\u767D\u5E06\u7FBD\u9C7C","\u7901\u77F3\u80CC\u6D41\u9762\u3001\u94F6\u9C7C\u62F1","\u7EC6\u957F\u7684\u80CC\u9CCD\u50CF\u4E00\u9762\u767D\u5E06\u3002\u77F3\u62F1\u4E0B\u7684\u6C34\u6D41\u5F88\u6025\uFF0C\u5B83\u4EEC\u6CBF\u7740\u5CA9\u58C1\u80CC\u9762\u7684\u56DE\u6D41\uFF0C\u6162\u6162\u6E38\u56DE\u539F\u5730\u3002"]],Df=i=>document.getElementById(i)});function M0(i,e,t){let n=[],r=pe(),s=pe(),a=pe(),o=pe(),l=pe(),c=pe();for(let p of i){p.instanceMatrix.setUsage(hi),p.frustumCulled=!1;for(let b=0;b<p.count;b++){let _=new Mt;p.getMatrixAt(b,_);let m=pe().setFromMatrixPosition(_),M=pe().setFromMatrixScale(_);n.push({mesh:p,i:b,m:_,rest:m,pos:m.clone(),radius:M.x,height:M.y})}}let u=e.map((p,b)=>({mesh:p,i:b,rest:pe(),radius:2.21,height:2.3,pos:pe()}));function h(){for(let p of u)p.rest.copy(p.mesh.position),p.rest.x+=p.i===1?3.65:-3.65,p.rest.y+=1.38,p.pos.copy(p.rest);for(let p of n)p.pos.copy(p.rest)}function d(p,b,_,m,M){s.subVectors(p,b),s.y-=Ue(s.y,0,m);let x=s.length();x<_&&(x<.19&&s.set(M,.03,0),s.y*=.52,s.normalize(),p.addScaledVector(s,_-x+.033))}function f(p,b,_,m,M,x){r.subVectors(m,_.position);for(let y of[n,u])for(let T of y){let{mesh:E,i:D,m:C,rest:S,pos:v,radius:w,height:B}=T;if((!C?!E.visible:!E.parent.visible)||Math.abs(S.z-m.z)>58)continue;let k=p*2.1+S.x+S.y;c.copy(S),c.y+=.59*Math.sin(k*.53)-.35*Math.cos(.39*k),c.x+=.44*Math.sin(k*.44+.6*S.x),c.z+=.31*Math.cos(k*.376+S.y);let O=D%2?-1:1,F=.72*w,I=Ue(s.subVectors(c,_.position).dot(r)/Math.max(.1,r.lengthSq()),0,1.2);a.copy(_.position).addScaledVector(r,I);for(let R of[c,v]){R===v&&v.lerp(c,1-Math.exp(-b*3.46));let L=R===v?1.32:2.29;if(d(R,a,F+L,B*2.17,O),d(R,m,F+L,B*2.17,O),d(R,_.position,F+L,B*2.17,O),M.visible)for(let g=-1;g<=1;g++)l.set(g*1.73,.12,.28).applyQuaternion(M.quaternion).add(M.position),d(R,l,F+L*.77,B*1.76,O);for(let g=0;g<4;g++){let ne=t.range(R);if(ne>=F+.35)break;t.normal(R,o),o.lengthSq()<.14&&o.set(0,1,0),R.addScaledVector(o,F+.37-ne)}}if(C){if(C.setPosition(v),E.setMatrixAt(D,C),v.distanceTo(m)<31){let R=De.dark.value>.6?.12:.199;x.cloud.add(v.x,v.y,v.z,w*3.74,R+.046*Math.sin(k),1,.415,.176)}}else{E.position.copy(v);let R=Math.abs(v.distanceTo(De.fromPos.value)-(p-De.pulse.value)*16);x.cloud.add(v.x,v.y,v.z,8,.38+.54*Math.exp(-R*.36),1,.41,.16)}}for(let y of i)y.parent.visible&&(y.instanceMatrix.needsUpdate=!0)}return{reset:h,update:f}}var w0=Tt(()=>{on();Jt()});function Ff(){let i=[],e=[],t=[];function n(s,a,o){let l=i.length/3;for(let c=0;c<=s;c++)for(let u=0;u<=a;u++){let h=c/s,d=u/a;i.push(...o(h,d*2-1)),t.push(h,d),c&&u&&e.push(l-a-2,l-a-1,l,l-a-2,l,l-1),l++}}function r(){let s=new dt;return s.setAttribute("position",new it(i,3)),s.setAttribute("uv",new it(t,2)),s.setIndex(e),s.computeVertexNormals(),s}return{grid:n,finish:r}}function m3(){let{grid:i,finish:e}=Ff();for(let t=0;t<4;t++){let s=function(a){let o=.21+.79*a;return pe(o*ln(n)+.17*Lt(a*5.7+n),a*r,o*Lt(n)+.16*Lt(a*6.8+n*.5))},n=t*2.399+1.8,r=3.61+.69*Lt(12.3*t+1);i(23,5,(a,o)=>{let l=s(a),c=.028*(1.1-a*.74);return[l.x+ln(o*qi)*c,l.y,l.z+Lt(o*qi)*c]});for(let a=0;a<11;a++){let o=s(.074+a*.091),l=n+2.405*a,c=.96+.32*ln(7*a+t),u=.108+.047*ln(14*a+2*t);i(11,3,(h,d)=>{let f=l+.63*h+Lt(h*4.7+t)*.27,p=h*c*(.73-.42*h+.11*Lt(h*5+a)),b=u*(.042+Th(Lt(qi*h),.62))*(1+.26*Lt(h*25+n))*d,_=h*3.6+n+a,m=b*ln(_)+.064*h*Lt(h*7+a);return[o.x+p*ln(f)-m*Lt(f),o.y+c*h*(.92-.14*ln(h*4.8+t))+.031*Lt(7*h+t)+b*Lt(_),o.z+p*Lt(f)+m*ln(f)]})}}return e()}function g3(){let{grid:i,finish:e}=Ff();for(let t=0;t<32;t++){let n=t*2.399,r=Math.sqrt(t/32),s=.33+.48*(.5+.5*Lt(t*16.21));i(8,5,(a,o)=>{let l=r*(.31+.315*a*a),c=(.022+.014*ln(n))*(.94-.54*a+1.14*ct(a,.72,.9))*(a===1?.04:1);return[l*ln(n)+c*ln(qi*o)+.21*a*a,s*a+.042*ln(a*4+t),l*Lt(n)+c*Lt(qi*o)]})}return e()}function S0(i){return new xt({uniforms:De,side:Kt,vertexShader:bn+`
   varying vec3 tint;
   uniform vec3 escort;
   void main(){
     chart=uv;coord=position;blink=0.;lit=0.;
     vec4 q=instanceMatrix*vec4(position,1.);
     vec3 root=instanceMatrix[3].xyz;
     float bend=max(0.,q.y-root.y);
     tint=instanceColor;
     float a=dot(root.xz,vec2(.71,.26))+.43*q.y-time*.83;
     q.x+=bend*(.113+.087*sin(a)+.032*sin(a*2.61+position.x*2.3));
     q.z+=bend*(.068*cos(a*.773));
     #if !UNDERGROWTH
       // Bend the blade around the entire swept lane, leaving the holdfast
       // fixed. The moving pressure front precedes the diver and wing tips.
       float lane=5.*sin(-root.z*.023)-3.*sin(-root.z*.052);
       float side=sign(root.x-lane);
       float d=side*q.x;
       float lead=1.-smoothstep(2.35,5.75,abs(q.z-escort.z));
       float wash=1.-smoothstep(2.,4.73,abs(q.z-light.z));
       vec3 boom=escort-cameraPosition;
       vec3 mid=cameraPosition+boom*clamp(dot(q.xyz-cameraPosition,boom)/max(.01,dot(boom,boom)),0.,1.);
       float push=max(max(lead*max(0.,side*escort.x+2.78-d),wash*max(0.,side*light.x+1.61-d)),
                      (1.-smoothstep(.53,2.9,abs(mid.z-q.z)))*max(0.,side*mid.x+1.63-d));
       float flex=smoothstep(.07,1.48,bend);
       float flow=min(1.,bend*.86)*flex*min(4.7,push);
       q.x+=side*flow;
       q.y-=min(bend*.47,flow*flow/(2.*max(.13,bend)));
     #endif
     N=normalize(mat3(instanceMatrix)*normal);
     p=q.xyz;
     gl_Position=projectionMatrix*viewMatrix*q;
   }`,fragmentShader:bn+ui+`
   varying vec3 tint;
   void main(){
     vec3 n=normalize(N);
     vec3 V=normalize(cameraPosition-p);
     float f=pow(max(0.,1.-abs(dot(n,V))),2.);
     float t=chart.x,u=chart.y-.5;
     float fine=texture2D(mapN,chart*vec2(.33,.22)+coord.xy*.43).a;
     float d=distance(cameraPosition,p);
     float grain=texture2D(mapN,(p.xz+p.y*.73)*.23).r;
     float trans=abs(dot(n,normalize(vec3(-.49,.87,-.43))));
     float a=time*.88+p.x*.48+p.z*.67;
     vec3 rgb;
     #if UNDERGROWTH
       float wave=.57+.41*sin(a+.57*p.y);
       float response=exp(-.62*abs(distance(p,fromPos)-(time-pulse)*16.));
       float core=smoothstep(.64,.94,t);
       vec3 tip=pow(tint,vec3(.47));
       rgb=vec3(.023,.119,.155)*(.2+1.5*t)+tip*(.065+.24*t*t+.62*core)*(.43+.54*wave+response);
       rgb+=tip*f*t*.187+core*vec3(.18,.24,.21);
     #else
       float rim=smoothstep(.285,.494,abs(u));
       float vein=exp(-abs(u)*36.);
       float stria=sin(129.*t+abs(u)*7.+coord.z*.85);
       float crown=smoothstep(.27,3.81,coord.y);
       vec3 amber=pow(tint,vec3(.67));
       vec3 dye=mix(vec3(.034,.113,.071),amber,.14+.73*crown);
       float stipple=.53+.38*fine+.45*grain;
       float edge=.21*rim+.163*vein+.062*stria;
       float back=pow(max(0.,dot(-V,normalize(vec3(-.4,.51,-1.)))),3.);
       rgb=dye*(.47+.47*trans+edge)*stipple*(.59+.76*crown);
       rgb+=vec3(.91,.63,.29)*(.092*vein+rim*.14+f*.147)*crown;
       rgb+=dye*(.33*back)*crown;
       rgb+=vec3(.013,.069,.083);
     #endif
     gl_FragColor=vec4(haze(rgb,p,.8),1.);
   }`,defines:{UNDERGROWTH:i?1:0}})}function _3(){let{grid:i,finish:e}=Ff(),t=[];for(let s=0;s<8;s++){let a=s*2.399,o=s?.84+.37*Lt(s*1.76):0,l=s===0?4.88:1.2+2.38*(.54+.45*ln(7.9*s)),c=s===0?.69:.26+.18*(.5+.5*ln(a)),u=h=>[ln(a)*o+.15*h*h*Lt(a),l*h,Lt(a)*o+.21*h*h];t.push(u(1)),i(21,18,(h,d)=>{let f=Math.round(h*21),p=f<18?f/18:[.999,1.024,.996,.54][f-18],[b,_,m]=u(p),x=(f<18?1.64-.89*p+.33*Th(Lt(p*13+a),6):[.76,.59,.392,.255][f-18])*c*(1+.131*Lt(qi*7*d+3*p)+.117*ln(4*qi*d-1.42*p)+.081*Lt(13*d+38*p));return[b+x*ln(qi*d),_+.122*Lt(11*d+a)+.067*ln(18*d+4*p),m+x*Lt(qi*d)]})}let n=e(),r=[];for(let s=0;s<n.attributes.position.count;s++){let a=n.attributes.uv.getX(s),o=.094+.048*Lt(24*a)+.073*Th(Lt(a*26),12);r.push(o,o*1.16,o*1.23)}return n.setAttribute("color",new it(r,3)),{geo:n,lips:t}}function A0(i){let{geo:e,lips:t}=_3(),n=Bn("rock"),r=m3(),s=S0(0),a=g3(),o=S0(1),l=58034978,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,u=new en,h=[],d=[];function f(p,b,_,m){if(!m.length)return;let M=new ai(b,_,m.length);m.forEach(([x,y,T,E,D,C,S],v)=>{u.position.set(x,y,T),u.rotation.y=C,u.scale.set(E,D,E),u.updateMatrix(),M.setMatrixAt(v,u.matrix),M.setColorAt(v,new rt(S))}),M.computeBoundingSphere(),p.add(M)}for(let p=0;p<626;p+=36){let b=new Zn;i.add(b),d.push({cell:b,start:p});let _=[],m=[],M=[];for(let x=0;x<58;x++){let y=p+36*c(),T=x%2?1:-1,E=7.05+6.91*c()+(T>0?3.2*ct(y,77,97)*(1-ct(y,134,156)):0),D=y<63,C=y>63&&y<182,S=y>508&&y<590;if(!(D||C||S)||!C&&x>20)continue;let v=_t(y)+T*E,w=-y,B=wn(v,y),U=(.52+1.59*c())*(C?1.32:D?.52:.85),k=C?[14586143,11044654,12740133,14856505]:[5677928,9680747,13144126,6799765];_.push([v,B-.26,w,.63+c()*.52,U,x*4.12,k[x%4]])}for(let x=0;x<13;x++){let y=p+c()*36;if(y<348||y>498)continue;let T=x%2===0?1:-1,E=_t(y)+T*(8.7+c()*8.4),D=-y,C=wn(E,y)-.34,S=.86+c()*1.61,v=.52+c()*.94,w=x*2.24,B=ln(w),U=Lt(w);m.push([E,C,D,v,S,w,11913680]);for(let k=0;k<8;k++){let[O,F,I]=t[k],R=E+v*(B*O+U*I),L=C+S*F,g=D+v*(-U*O+B*I);(k===0||k===3)&&h.push([R,L,g,.66+.36*S]),k>0&&M.push([R,L-.17,g,v*.73,S*.36,3*k,[1831389,8551402,16746547,3648767][(k+x)%4]])}for(let k=0;k<6;k++){let O=x+qi*k/3,F=E+2.07*v*ln(O),I=D+2.07*v*Lt(O);M.push([F,wn(F,-I)-.08,I,v*.93,.69+c(),O,k%3?4639975:16214598])}}f(b,r,s,_),f(b,e,n,m),f(b,a,o,M)}return(p,b,_,m)=>{for(let{cell:x,start:y}of d)x.visible=y<b+76&&y+36>b-25;if(b<282||b>525)return;let M=0;for(let[x,y,T,E]of h){if(M++,-T<b-6||-T>b+44||Math.abs(x-m.x)>22)continue;let D=.64+.22*Lt(2*p+T),C=1-ct(Math.hypot(x-m.x,T+b),13,37);_.cloud.add(x,y+.14,T,4.36*E,D*C*.65,.18,.74,.97),_.cloud.add(x,y+.09,T,1.28*E,D*C*.45,1,.41,.18);for(let S=0;S<23;S++){let v=(S*.618+p*(.127+.016*Lt(S*2.13))+M*.7)%1,w=3.91*S+2.7*v+p*.4,B=E*(.19+v*1.52),U=x+v*v*1.96+B*ln(w),k=T+B*Lt(w),O=y+v*E*7.8,F=Th(1-v,.85)*D*C;_.cloud.add(U,O,k,(.95+v*3.36)*E,.24*F,.15,.54,.76),S%4===1&&_.cloud.add(U,O,k,.11*E,F,.52,.94,1,1)}}}}var Lt,ln,qi,sT,Th,T0=Tt(()=>{on();Jt();wa();({sin:Lt,cos:ln,PI:qi,abs:sT,pow:Th}=Math)});function E0(i,e,t){let c=t?.initial||new Uint8Array(23328624);function u(){c=new Uint8Array(23328624),c.fill(255);let k=(W,H,Z)=>{let K=Math.round(W),ye=Math.round(H),ge=Math.round(Z);K>=0&&K<138&&ye>=0&&ye<113&&ge>=0&&ge<1496&&(c[K+138*ye+15594*ge]=0)};function O(W,H,Z,K,ye,ge,me,Be,Le){let V=Math.max(Math.abs(W-K),Math.abs(H-ye),Math.abs(Z-ge)),se=Math.max(Math.abs(me-K),Math.abs(Be-ye),Math.abs(Le-ge)),le=Math.max(Math.abs(W-me),Math.abs(H-Be),Math.abs(Z-Le));if(Math.max(V,se,le)<.85){k((W+K+me)/3,(H+ye+Be)/3,(Z+ge+Le)/3);return}if(se>V&&se>=le){let he=(K+me)*.5,ue=(ye+Be)*.5,xe=(ge+Le)*.5;O(W,H,Z,K,ye,ge,he,ue,xe),O(W,H,Z,me,Be,Le,he,ue,xe)}else if(le>V){let he=(W+me)*.5,ue=(H+Be)*.5,xe=(Z+Le)*.5;O(K,ye,ge,W,H,Z,he,ue,xe),O(K,ye,ge,me,Be,Le,he,ue,xe)}else{let he=(W+K)*.5,ue=(H+ye)*.5,xe=(Z+ge)*.5;O(me,Be,Le,W,H,Z,he,ue,xe),O(me,Be,Le,K,ye,ge,he,ue,xe)}}let F=new Mt,I=pe(),R=new Float32Array(0);i.updateMatrixWorld(!0),i.traverse(W=>{if(!W.isMesh||W.parent===e||W.material.userData?.caster!==1)return;let H=W.geometry,Z=H.attributes.position,K=H.index?.array;R.length<Z.count*3&&(R=new Float32Array(Z.count*3));for(let ye=0;ye<(W.isInstancedMesh?W.count:1);ye++)if(W.isInstancedMesh?(W.getMatrixAt(ye,F),F.premultiply(W.matrixWorld)):F.copy(W.matrixWorld),!(Math.abs(F.elements[14]+301)>336)){for(let ge=0,me=0;ge<Z.count;ge++){I.fromBufferAttribute(Z,ge).applyMatrix4(F);let Be=R[me++]=I.x/.425+69,Le=R[me++]=I.y/.425+52,V=R[me++]=22-I.z/.425;k(Be,Le,V)}for(let ge=0;ge<(K?K.length:Z.count);ge+=3){let me=3*(K?K[ge]:ge),Be=3*(K?K[ge+1]:ge+1),Le=3*(K?K[ge+2]:ge+2),V=R[me],se=R[me+1],le=R[me+2],he=R[Be],ue=R[Be+1],xe=R[Be+2],re=R[Le],_e=R[Le+1],We=R[Le+2];Math.max(Math.abs(V-he),Math.abs(se-ue),Math.abs(le-xe),Math.abs(V-re),Math.abs(se-_e),Math.abs(le-We))<.45||O(V,se,le,he,ue,xe,re,_e,We)}}}),R=null;let L=new Int32Array(1496),g=new Float32Array(1497),ne=new Uint8Array(1496);function $(W,H,Z){let K=-1;for(let ye=0,ge=W;ye<Z;ye++,ge+=H){let me=c[ge];if(me===255)continue;let Be=-1/0;for(;K>=0;){let Le=L[K];if(Be=(me-ne[K])/(2*(ye-Le))+.5*(ye+Le),Be>g[K])break;K--}++K,L[K]=ye,g[K]=K?Be:-1/0,ne[K]=me}if(!(K<0)){g[K+1]=1/0,K=0;for(let ye=0,ge=W;ye<Z;ye++,ge+=H){for(;g[K+1]<ye;)++K;let me=L[K]-ye;c[ge]=Math.min(255,ne[K]+me*me)}}}for(let W=0;W<23328624;W+=138)$(W,1,138);for(let W=0;W<23328624;W+=15594)for(let H=0;H<138;H++)$(W+H,138,113);for(let W=0;W<15594;W++)$(W,15594,1496);let J=Uint8Array.from({length:256},(W,H)=>Math.round(Math.sqrt(H)*16));for(let W=0;W<23328624;W++)c[W]=J[c[W]]}t||u();function h(k,O,F){if(k=k/.425+69,O=O/.425+52,F=22-F/.425,k<0||k>=137||O<0||O>=112||F<0||F>=1495)return 6;c.length<23328624&&(t.full?c=t.full:F>=c.length/15594-17&&(u(),performance.mark("local-depth")));let I=k|0,R=O|0,L=F|0,g=I+138*R+15594*L;k-=I,O-=R,F-=L;let ne=Xe(Xe(c[g],c[g+1],k),Xe(c[g+138],c[g+138+1],k),O),$=Xe(Xe(c[g+15594],c[g+15594+1],k),Xe(c[g+138+15594],c[g+138+15594+1],k),O);return Xe(ne,$,F)*.425/16}function d(k){return h(k.x,k.y,k.z)}let f=pe(),p=pe(),b=pe(),_=pe(),m=pe();function M(k,O){let{x:F,y:I,z:R}=k,L=.32;return O.set(h(F+L,I,R)-h(F-L,I,R),h(F,I+L,R)-h(F,I-L,R),h(F,I,R+L)-h(F,I,R-L)).normalize()}function x(k,O,F){m.subVectors(O,k);let I=m.length();if(I<1e-4)return 1;let R=0;for(let L=0;L<44;L++){let g=d(b.copy(k).addScaledVector(m,R/I))-F;if(g<=.001)return R/I;if(R>=I)return 1;R=Math.min(I,R+Math.max(.032,.83*g))}return R/I}function y(k,O,F,I,R=6){for(let L=0;L<R;L++){let g=0;for(let ne of F){let $=ne.w;b.copy(ne).applyQuaternion(O).add(k);let J=$-d(b);J>g&&(g=J,_.copy(b))}if(g<=.001)return!0;M(_,f),I&&g>.24&&(p.subVectors(I,k),p.lengthSq()>1e-5&&f.dot(p)<0&&f.copy(p).normalize()),f.lengthSq()<.1&&f.set(0,1,0),k.addScaledVector(f,Math.min(.44,g+.012))}return!1}let T=(k,O,F,I)=>Object.assign(pe(k,O,F),{w:I}),E=[T(0,.06,0,.95),T(0,.09,-.46,.77),T(0,.02,.64,.77),T(0,-.13,1.19,.76),T(0,-.18,1.73,.82)],D=[T(0,0,0,1.02),T(0,.09,-.81,.91),T(0,.12,.74,.78),T(-.41,-.35,1.63,.7),T(-.84,-.82,2.44,.92)];for(let k of[-1,1])for(let O=1;O<6;O++){let F=O/5;D.push(T(k*F*2.22,.058,F*F*.83-.34,.81+.24*F*F))}let C=pe(),S=pe(),v=pe(),w=pe(),B=pe();function U(k,O,F,I,R=!1){S.copy(k);let L=R?3.38:3.87;function g(J){w.subVectors(J,F);let W=w.length();W<L&&(W<.36&&w.set(0,1,-1),w.z-=.36*(L-W),w.y+=.44*(L-W),J.copy(F).addScaledVector(w.normalize(),L))}if(g(k),y(k,O,D,null,10)&&k.distanceToSquared(F)>=(L-.07)**2)return!0;let $=1/0;for(let J=0;J<62;J++){let W=.78+Math.floor(J/10)*1.18,H=J*2.39996;if(B.set(Math.cos(H)*W,Math.sin(H)*W+.31*W,-.41*W*Math.sin(2.67*J)),v.copy(S).add(B),g(v),d(v)<.94||!y(v,O,D,null,5)||v.distanceTo(F)<L-.13)continue;let Z=v.distanceToSquared(S)+.39*v.distanceToSquared(I)+Math.max(0,v.z-F.z+2.4)*2.1;if(Z<$&&($=Z,C.copy(v)),J>=9&&$<W*W)break}return $<1/0?(k.copy(C),!0):(k.copy(I),!1)}return{range:d,dist:h,normal:M,sweep:x,fit:y,body:E,fins:D,lead:U}}var R0=Tt(()=>{on();Jt()});function C0(i,e,t,n){let s=new Float32Array(93e3),a=2395,o=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296;for(let _=0;_<s.length;_++)s[_]=o();let l=new dt;l.setAttribute("position",new Dt(s,3));let c=new Oi(l,new xt({uniforms:{...De,age:{value:0}},depthWrite:!1,transparent:!0,blending:oi,vertexShader:`
    uniform float time,age,ratio;
    varying float alpha;
    void main(){
      float u=position.x;
      float f=fract(position.y+time*(.258+.032*u));
      float g=position.z;
      float strand=floor(g*6.);
      float layer=fract(g*6.);
      float k=.67+strand*.137;
      float offset=(u-.5)*.089+f*(layer-.5)*.087;
      float t=time*.73+.084-f*.94;
      float z=-.379+.224*k-.04*layer;
      float lift=k/2.22;
      float y=.041+.375*exp(-pow(k/.67,2.))-.034*k;
      y+=lift*lift*(.68*sin(t-1.98*lift-z*1.73)+.04);
      vec3 q=vec3(k+offset+.081*f,y-f*(.54+.25*layer),z+.042*sin(u*64.)-.105*f);
      q.x+=.013*sin(f*13.+t*3.2+layer)*(.5+f);
      vec4 eye=modelViewMatrix*vec4(q,1.);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(ratio*(.037+.12*g)/max(1.,-eye.z),1.,5.);
      alpha=smoothstep(.4,4.2,age)*(1.-smoothstep(8.,13.8,age))*(1.-smoothstep(.31,1.,f))*(.142+.67*step(.987,layer));
    }`,fragmentShader:`varying float alpha;void main(){
    float d=length(gl_PointCoord-.5)*2.;
    gl_FragColor=vec4(.87,.82,.62,alpha*(1.-smoothstep(.06,1.,d)));
  }`}));c.frustumCulled=!1,e.add(c);let u=new Oi(l,new xt({uniforms:De,depthWrite:!1,transparent:!0,blending:oi,vertexShader:`
    uniform float time,focus,ratio,canyon;
    varying float opacity,edge;
    void main(){
      vec3 phase=vec3(.63*time,.18*time,sin(time*.335));
      vec3 q=(position-.5)*vec3(32.,16.,24.)+.21*sin(position.yzx*17.+phase);
      q+=vec3(.013,.04,.15)*time;
      vec3 size=vec3(32.,16.,24.);
      q=mod(q-cameraPosition+size*.5,size)-.5*size;
      vec4 p=viewMatrix*vec4(cameraPosition+q,1.);
      gl_Position=projectionMatrix*p;
      float seed=fract(position.z*122.);
      float light=smoothstep(.09,1.,cos(q.x*1.44+q.y*.88+.5*time)*.58+.5);
      float falloff=smoothstep(.44,1.5,-p.z)*(1.-smoothstep(6.,11.5,-p.z));
      edge=focus*(1.-smoothstep(1.1,2.,-p.z));
      gl_PointSize=clamp(ratio*(.0019+.005*seed+edge*.0069)/max(.65,-p.z),1.,10.);
      opacity=(.062+.63*light)*falloff*(.24+.5*seed)*(.55+.61*focus)*(.21+.79*step(.79,seed));
    }`,fragmentShader:`varying float opacity,edge;void main(){
    float r=2.*length(gl_PointCoord-.5);
    gl_FragColor=vec4(.61,.92,.98,opacity*(1.-smoothstep(edge*.6,1.,r)));
  }`}));u.frustumCulled=!1,i.add(u);let h=t.neighbours,d=!1,f=0,p=pe(),b=pe();return(_,m,M,x)=>{c.visible=M>=0&&M<14.1,c.material.uniforms.age.value=M,h.visible=x>.18,x>.94&&!d?(d=!0,f=m,p.set(-1.4,.83,-4.73).applyMatrix4(_.matrixWorld),b.set(1,0,0).transformDirection(_.matrixWorld),h.quaternion.copy(_.quaternion)):x<.2&&(d=!1),d?(h.position.copy(p).addScaledVector(b,.32*(m-f)-.43),h.position.y+=.046*ie(b3(f,m))):h.visible=!1}}function b3(i,e){return(e-i)*1.4}var I0=Tt(()=>{on();Jt()});function P0(i,e){let t=new lr({side:Kt,colorWrite:!1}),n=[],r=new Map;e.traverse(h=>{if(!h.isMesh||!h.material.userData?.caster)return;let d=h.material;if(d.userData.caster===1){h.layers.enable(1);return}r.has(d)||r.set(d,new xt({side:Kt,colorWrite:!1,uniforms:d.uniforms,vertexColors:!0,vertexShader:d.vertexShader,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"})),h.layers.enable(2),n.push([h,d,r.get(d)])});let s=e,a=pe(-.61,.88,-.47).normalize();function o(h,d,f,p,b){let _=new Lr(-h,h,h,-h,.12,157),m=new ur(d,d,ci),M=new Ln(d,d,{depthTexture:m});return _.layers.set(f),p.value=m,x=>{_.position.copy(x).addScaledVector(a,75),_.lookAt(x),_.updateMatrixWorld(),b.value.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),i.setRenderTarget(M),i.render(s,_)}}let l=o(43,2048,1,De.sunDepth,De.sunVP),c=o(5.6,1536,2,De.localDepth,De.localVP),u=pe(999,0,999);return(h,d,f,p=e)=>{if(s!==p&&(s=p,u.set(999,0,999)),window.tide.shadowsChanged&&(u.set(999,0,999),window.tide.shadowsChanged=!1),u.distanceToSquared(h)>49&&(s.overrideMaterial=t,l(h.clone().add(pe(0,2,-19))),s.overrideMaterial=null,u.copy(h)),s!==e){s.overrideMaterial=t,c(h),s.overrideMaterial=null,i.setRenderTarget(null);return}for(let[b,_,m]of n)b.material=m;c(f>.5?d.position:h.clone().add(pe(.6,0,-1.9)));for(let[b,_]of n)b.material=_;i.setRenderTarget(null)}}var D0=Tt(()=>{on();Jt()});async function L0(i,e){let t={},n=["rock_face_01","coast_rocks_05","coastal_cliff_02","sea-fan-coral","staghorn-coral-specimen","table-coral","brain-coral-specimen"];await Promise.all(n.map(async(o,l)=>{let c=ps[o];n0(c,f=>{f.computeBoundingBox();let p=f.boundingBox,b=p.getCenter(pe()),_=p.getSize(pe());if(f.translate(-b.x,-p.min.y,-b.z),f.scale(1/_.x,1/_.y,1/_.z),l>=3){let m=[.125,.256,.157,.251][l-3],M=f.getAttribute("position"),x=f.index?.array||Array.from({length:M.count},(T,E)=>E),y=[];for(let T=0;T<x.length;T+=3){let E=x[T],D=x[T+1],C=x[T+2];Math.min(M.getY(E),M.getY(D),M.getY(C))>=m&&y.push(E,D,C)}f.setIndex(y),f.translate(0,-m,0),f.scale(1,1/(1-m),1)}});let u=await gs(o+"_diff_2k.jpg");u.flipY=!1,u.colorSpace=Tn,u.anisotropy=4,u.needsUpdate=!0;let h=u,d=u;if(l<3){let f=async p=>{let b=await gs(o+"_"+p+"_2k.jpg");return b.flipY=!1,b.anisotropy=4,b.colorSpace=Tn,b};[h,d]=await Promise.all([f("nor_gl"),f("arm")])}t[l]={geo:c,map:u,normals:h,packedSurface:d}}));let r=new Map;function s(o,l,c,u,h,d,f,p=0,b=0,_=0,m=16777215,M=i){let x=o+":"+m,{geo:y,map:T,normals:E,packedSurface:D}=t[o];if(!r.has(x)){let S=Bn("scan");S.vertexColors=!1,S.vertexShader=S.vertexShader.replace("max(color.rgb","max(swatch").replace("void main(){","uniform vec3 swatch;void main(){"),S.uniforms={...De,albedo:{value:T},hasRelief:{value:o<3?1:0},normals:{value:E},packedSurface:{value:D},swatch:{value:new rt(m)}},r.set(x,S)}let C=new Et(y,r.get(x));return C.position.set(l,c,-u),C.rotation.set(_,p,b),C.scale.set(h,d,f),M.add(C),C}function a(o,l,c,u,h=0){let d=s(1,o,l-.77*u,c,u*2.65,1.15*u,u*2.43,h,0,0,9546427);d.updateMatrixWorld();function f(p,b,_,m,M,x,y,T,E=0){let D=o+b*u,C=c+_*u,S=new ha(pe(D,l+u*1.7,-C),pe(0,-1,0)).intersectObject(d,!1)[0];if(!S)return;let v=s(p,D,S.point.y-.061*u,C,m*u,M*u,x*u,y,E,.1*Math.cos(C),T);i0(()=>{let w=new ha(pe(D,l+u*1.7,-C),pe(0,-1,0)).intersectObject(d,!1)[0];w&&(v.position.y=w.point.y-.061*u)})}f(3,0,0,.68,.56,.33,h+.63,13001540,-.18),f(4,-.29,-.24,.82,.72,.81,h,16754523,-.14),f(5,.41,-.27,.79,.52,.72,.7+h,14842950,.09),f(6,.07,-.56,.52,.43,.48,.3+h,16757596,.06)}for(let[o,l,c,u,h,d,f]of[[-19,-2,16,32,18,7,1.42],[20,-1,24,45,20,8,-1.4],[-20,-6,65,46,21,9,1.48],[18,-4,103,45,21,8,-1.49],[-19,-5,135,38,22,8,1.59],[18,-5,160,45,19,8,-1.44],[-19,-6,189,40,22,7,1.61],[15,-6,198,31,22,7,-1.42],[1.8,-8,243,29,23,6,-1.37],[-4.1,-8,248,22,21,5,1.49],[-23,-3,238,37,20,6,1.53],[-3,-2,274,45,21,7,1.48],[21.7,-3,269,36,18,5,-1.52],[20,-3,328,33,20,6,-1.49],[-17,-9,352,36,23,7,1.4],[22,-9,530,51,20,10,-1.6],[-17,-3,566,41,21,12,1.4]])s(2,o,l,c,u,h,d,f,0,0,10137531);for(let[o,l,c,u,h]of[[-3.4,1.4,1,1.72,.64],[5.9,1.03,1.8,1.96,-.85],[-3,.35,9.2,1.56,.25],[7,1.54,9,1.79,-.3],[-5,.7,28,2.5,.3],[6,.15,33,2.3,-.42],[-6,2.47,45,2,.25],[-6,1,64,1.84,.16],[12,1,91,2.3,-.74],[-7.8,-.5,117,1.8,.7],[-9,1.3,139,2,.52],[5,1,167,2.6,-.37],[-7,1,173,2,.12],[-1.58,4.56,202,1.02,-.39],[4.48,6.97,202,1.09,-.53],[4.25,7.15,201.91,.88,.61],[5.52,8.38,203,1.05,.36],[-8.83,6.72,202,1.31,.79],[4.76,8.58,204,1.13,-.74],[-3.42,10.1,211.65,1.21,-.41],[-1.5,12.21,212,1.38,.35],[-11.6,5.51,216,1.55,.73],[-8,4,235,1.27,-.38],[-8,3,263,2,.5],[10,1,275,1.68,-.85],[6,1,313,2,.12],[4,1.4,536,2,-.31],[7,1,562,2.3,-.46],[-4,1,588,2.6,.49]])a(o,l,c,u,h);for(let[o,l,c,u,h,d,f]of[[-7,1,1,6,3,4,.8],[7,1,4,6,3,4,-.6],[-6,-2,17,8,6,7,.5],[9,-1,26,9,6,6,-.7],[-10.92,-2.41,199,6,7.4,8,.13],[5,-4,200,5,11.3,6,-.57],[6.87,1.75,204,4.95,7.38,6,-.45],[-2,-3,202,6,8,6,0],[7.8,3.4,205,5,4,6,-.78],[-2,2,213,7,8,6,.22],[13.7,6,218,4,9.3,5,-.7],[-20,8,220,5,8,6,.57],[-14,16.9,225,16.5,7.7,7,0]])s(0,o,l,c,u,h,d,f,0,0,9479602);for(let o=0;o<5;o++){let l=Math.sin(o*4.56)*.37,c=.2*Math.sin(o*14.84);s(0,l,.26,c,.46,.376+Math.cos(o*4)*.083,.51,o,0,0,13092524,e),s(4,l,.61,c,.28,.22,.26,o,0,0,16756597,e)}}var F0=Tt(()=>{on();Fr();Jt()});function U0(i){let e=Array.from({length:64},()=>pe()),t=[[],[]],n={...De,energy:{value:0},paths:{value:e}},r=`
 uniform float time,rush,ratio,energy,canyon;
 uniform vec3 paths[64];
 attribute float lengthwise;
 varying float opacity,spark;
 void main(){
   float side=sign(position.z);
   float a=abs(position.z);
   float f=fract(position.x+time*(.524+.081*a));
   f+=lengthwise*(.009+.019*position.y);
   float sp=pow(position.y,1.13);
   float u=clamp(f,0.,.99999)*31.;
   int idx=int(u)+(side<0.?0:32);
   vec3 q=mix(paths[idx],paths[idx+1],fract(u));
   // The two counter-rotating vortices roll inwards below the wing.
   // Water rises in their centre, then peels away into small trailing eddies.
   float core=f*9.36+.76*sin(6.*f)-.23;
   float start=f*3.14159;
   float seed=fract(a*7.613);
   float curl=.136*sin(12.*f-1.23*time+a*.24);
   float angle=core*(1.57-.49*sp)+6.283*a+.6*sin(a*53.)+.56*sin(2.*time+a);
   float skin=.68+.31*sin(8.49*a+3.27*f)+.19*cos(33.97*a+2.03*f);
   float shell=mix(sp,.64+.18*sin(17.*a+.63*time),.58*step(.77,seed));
   float radius=(.044+.5*f+.357*sin(start))*shell*skin;
   float bend=smoothstep(.093,.413,f);
   float turn=smoothstep(.39,.915,f);
   float drift=side>0.?.344*sin(13.6*f)-1.55*bend-1.99*turn-.33*f:
           -.496*sin(7.38*f)+.052*bend-1.68*turn;
   float bendPhase=smoothstep(.066,.42,f);
   drift=mix(side*(.12*cos(f*8.)-.12-.465*bendPhase+.42*turn),drift,canyon);
   q.x+=side*radius*cos(angle)+drift+curl*sin(start);
   q.y+=radius*sin(angle)+.056*f-.153*sin(10.31*f)-.64*turn+.216*sin(4.6*f+a*4.2)*f;
   q.y+=canyon*(side<0.?.296*sin(6.61*f):.209*sin(8.27*f))-.164*canyon*f;
   q.z+=f*(.11+.06*sp);
   vec4 eye=viewMatrix*vec4(q,1.);
   gl_Position=projectionMatrix*eye;
   spark=step(.938,fract(a*52.2));
   float size=(.0069+.0061*a+spark*.013)*(1.+.16*sp);
   gl_PointSize=clamp(ratio*size/max(.83,-eye.z),1.,4.7);
   float power=(1.-smoothstep(.55,.985,f))*smoothstep(1.17,2.8,-eye.z)*smoothstep(.0,.027,f);
   float falloff=(.45+.58*smoothstep(.021,.22,f))*(.81+.19*sin(a*51.+f*17.));
   if(side<0.)power*=mix(.66,1.,smoothstep(.17,.37,f));
   opacity=energy*(.48+.62*spark)*(.37+.63*sp)*power*falloff;
   opacity*=mix(.47,1.38,canyon);
 }`;function s(c,u){let h=new dt,d=[],f=[];for(let _=0;_<c;_++){let m=[Math.random(),Math.random(),(_%2?1:-1)*(.001+.999*Math.random())];d.push(...m),f.push(0),u&&(d.push(...m),f.push(1))}h.setAttribute("position",new it(d,3)),h.setAttribute("lengthwise",new it(f,1));let p=new xt({uniforms:n,vertexShader:r,depthWrite:!1,transparent:!0,blending:oi,fragmentShader:"varying float opacity,spark;void main(){"+(u?"gl_FragColor=vec4(mix(vec3(.097,.329,.382),vec3(.264,.573,.621),spark),opacity*.294);":"float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(vec3(.23,.54,.63),vec3(.71,.93,1.),spark),opacity*pow(max(0.,1.-r),1.23));")+"}"}),b=u?new es(h,p):new Oi(h,p);return b.frustumCulled=!1,i.parent.add(b),b}let a=s(65700,!1),o=s(62700,!0),l=pe();return(c,u,h)=>{if(n.energy.value=u?Math.min(1,c*.24):0,a.visible=o.visible=n.energy.value>.055&&i.visible,!a.visible){t[0].length=t[1].length=0;return}for(let d=0;d<2;d++){let f=t[d],p=2.37*De.swell.value-1.98-1.73*.487;if(l.set(d?2.218:-2.218,.121+.677*(1-.51*De.canyon.value)*Math.sin(p),.487).applyQuaternion(i.quaternion).add(i.position),f.length){let m=h*Math.max(0,5.6-c*.82);for(let M=0;M<f.length;M++)f[M].z+=m}(!f.length||f[0].distanceTo(l)>1.75)&&f.splice(0,f.length,l.clone()),f[0].distanceToSquared(l)>.0013&&f.unshift(l.clone()),f.length>222&&f.pop();let b=0,_=0;for(let m=0;m<32;m++){let M=m*7.24/31,x=e[d*32+m];for(;b<f.length-1;){let y=f[b].distanceTo(f[b+1]);if(_+y>=M)break;_+=y,b++}b===f.length-1?(x.copy(f[b]),x.z+=M-_):x.copy(f[b]).lerp(f[b+1],(M-_)/Math.max(1e-4,f[b].distanceTo(f[b+1])))}}}}var k0=Tt(()=>{on();Jt()});function N0(i){let e=new Fe,t=new Mt,n=new j,r=new ur(1,1,ci),s=new Ln(1,1,{samples:4,depthTexture:r});s.texture.generateMipmaps=!0,s.texture.minFilter=Vi;let a=new Et(new Ai(2,2),new xt({uniforms:{...De,tracer:{value:t},origin:{value:n},feed:{value:s.texture},depths:{value:r},pixels:{value:e}},vertexShader:"varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 tc;
 uniform vec2 pixels;
 uniform sampler2D feed,depths,mapN,sunDepth;
 uniform mat4 tracer,sunVP;
 uniform vec3 origin;
 uniform float dark,time,focus,canyon,rush;
 float dist(vec2 uv){return .06*180./(180.-texture2D(depths,uv).r*179.94);}
 float grain(vec2 v){return fract(52.982*fract(dot(v,vec2(.06711056,.00583715))));}
 // Integrate light extinction through the reef shadow map in light space.
 vec3 shafts(float depth,float noise){
  vec4 v=tracer*vec4(tc*2.-1.,1.,1.);
  vec3 path=(v.xyz/v.w-origin)/180.;
  float lengthM=min(55.,depth);
  vec3 stepRay=path*lengthM/13.;
  vec3 pt=origin+noise*stepRay;
  vec3 sum=vec3(0.);
  for(int i=0;i<13;i++){
    vec3 uv=pt*.5+.5;
    if(max(abs(pt.x),abs(pt.y))<.994){
      vec2 water=(uv.xy-sunVP[3].xy*.5)*2.6;
      float sun=step(uv.z-.0008,texture2D(sunDepth,uv.xy).r);
      vec2 waves=texture2D(mapN,water+.0041*time).rg;
      float curtain=texture2D(mapN,water*2.6+.147*waves.x-time*.0052).r;
      float strength=.22+pow(max(0.,.24*curtain+.68*waves.x+.075*waves.y),3.)*4.4;
      float mode=(1.-smoothstep(.87,1.,max(abs(pt.x),abs(pt.y))));
      float attenuation=exp(-.021*(float(i)+noise)*lengthM/13.);
      sum+=vec3(.26,.81,.95)*sun*strength*mode*attenuation;
    }
    pt+=stepRay;
  }
  float phase=pow(max(0.,1.-.75*length(tc-vec2(.19,.91))),3.);
  return sum*(.000319*lengthM)*(1.-.88*dark)*(.44+1.9*phase);
 }
 void main(){
  vec3 rgb=texture2D(feed,tc).rgb;
  float z=dist(tc);
  vec2 lens=tc-.5;
  float edge=length(lens*vec2(1.,.86));
  float motion=(.0056*rush+.0073*canyon)*smoothstep(.4,.68,edge)*(1.-focus);
  float blur=focus*(smoothstep(2.52,5.45,z)*.017+.001*(1.-smoothstep(.3,.9,z)))+.0012*smoothstep(26.,85.,z);
  blur+=.0038*(1.-focus)*smoothstep(.46,.68,edge)*smoothstep(4.3,8.,z);
  float ao=0.;vec3 glow=vec3(0.);
  vec2 axis=vec2(.968,.251);
  float k=grain(gl_FragCoord.xy);
  if(blur>.001||motion>.0001){
   vec3 soft=rgb;
   float weight=1.;
   for(int i=0;i<19;i++){
    axis=mat2(-.7374,-.6755,.6755,-.7374)*axis;
    float a=(float(i)+k)/19.;
    vec2 uv=tc+axis*vec2(pixels.y/pixels.x,1.)*sqrt(a)*blur+lens*motion*(a-.5);
    float w=smoothstep(-.82,.5,dist(uv)-min(z,3.7));
    float level=clamp(log2(1.+blur*189.),0.,2.25);
    soft+=textureLod(feed,uv,level).rgb*w;weight+=w;
   }
   rgb=soft/weight;
  }
  for(int i=0;i<8;i++){
   float a=(float(i)+k)/8.;
   axis=mat2(-.7374,-.6755,.6755,-.7374)*axis;
   vec2 u=tc+axis*(a*.024+.002)*vec2(pixels.y/pixels.x,1.);
   vec3 l=texture2D(feed,u).rgb;
   glow+=max(vec3(0.),l-.64)*.081;
   float dz=(z-dist(u))/max(z,.5);
   ao+=smoothstep(.005,.043,dz)*(1.-smoothstep(.047,.29,dz));
  }
  rgb*=1.-min(.32,ao*.049)*(1.-smoothstep(25.,58.,z));
  vec3 nearby=textureLod(feed,tc,1.74).rgb;
  vec3 diffusion=textureLod(feed,tc,3.8).rgb;
  vec3 farGlow=textureLod(feed,tc,5.75).rgb;
  vec3 high=rgb-nearby;
  rgb+=.175*clamp(high,vec3(-.117),vec3(.117))*(1.-smoothstep(.001,.005,blur));
  rgb+=glow*.51+max(vec3(.0),diffusion-.40)*.19+max(vec3(.0),farGlow-.31)*.143;
  rgb+=.098*(diffusion-farGlow)*(1.-focus*.44);
  rgb+=shafts(z,k);
  float bathy=smoothstep(4.,36.,z)*dark;
  vec2 seaUV=tc+vec2(time*.0025,time*.001);
  float curtains=texture2D(mapN,seaUV*vec2(.716,.16)+vec2(.12*tc.y,.4)).r;
  rgb+=vec3(.017,.116,.174)*bathy*(.18+curtains*curtains*1.4)*smoothstep(.04,.93,tc.y);
  float beam=tc.x+.627*tc.y;
  float sun=exp(-abs(beam-.655)*12.5);
  float detail=texture2D(mapN,vec2(beam*2.44,.33+time*.006)).r;
  vec3 god=vec3(.48,.9,.96)*sun*(detail*.62+.29)*focus;
  rgb+=god*smoothstep(.12,.96,tc.y)*smoothstep(1.,3.5,z)*.91;
  float left=pow(max(0.,1.-.96*length(tc-vec2(.165,1.12))),5.);
  rgb+=left*vec3(.66,.74,.67)*(.7*focus+.32*(1.-dark));
  float gate=pow(max(0.,1.-1.51*length((tc-vec2(.23,.858))*vec2(1.14,.84))),3.);
  rgb+=vec3(.113,.279,.306)*gate*canyon*smoothstep(13.,29.,z);
  rgb*=1.-canyon*.178*smoothstep(.45,.995,tc.x)*(1.-focus);
  float gray=dot(rgb,vec3(.235,.639,.126));
  rgb=mix(vec3(gray),rgb,1.132);
  float upper=smoothstep(.365,.889,gray);
  rgb*=mix(vec3(.961,1.01,1.),vec3(1.131,1.07,.966),upper);
  rgb+=.021*vec3(1.,.75,.52)*upper;
  rgb=vec3(.011,.022,.043)+max(vec3(.0),rgb-.025)*vec3(1.02,1.025,1.09);
  rgb=mix(rgb,vec3(.02,.07,.103),.045);
  rgb*=1.037-.36*smoothstep(.34,.72,edge);
  rgb+=.011*(k-.5);
  gl_FragColor=vec4(rgb,1.);
 }`,depthTest:!1,depthWrite:!1})),o=new Lr(-1,1,1,-1,0,1);return a.frustumCulled=!1,(l,c)=>{i.getDrawingBufferSize(e),t.multiplyMatrices(De.sunVP.value,c.matrixWorld),n.setFromMatrixPosition(t),t.multiply(c.projectionMatrixInverse),(s.width!==e.x||s.height!==e.y)&&s.setSize(e.x,e.y),i.setRenderTarget(s),i.render(l,c),i.setRenderTarget(null),i.render(a,o)}}var z0=Tt(()=>{on();Jt()});function Eh(i){let e=new Uf(i,5200),t=Array.from({length:1450},()=>[ce(-22,22),ce(-14,26),ce(0,62),ce(.011,.083),ce(.15,.78)]),n=[],r=[],s=[],a=0;function o(l,c=0){for(let u=0;u<120;u++){let h=pe(ce(-1,1),ce(-1,1),ce(-1,1)).normalize().multiplyScalar(ce(.65,4));r.push({p:l.clone(),u:h,t:0,color:c})}}return{cloud:e,burst:o,reset(){n=[],r=[],s=[]},tick(l,c,u,h,d,f){let p=u.position;for(let[b,_,m,M,x]of t){let y=(m+p.z+c*.18+6e3)%62-53;e.add(b+3*ie(c*.15+_),_-9*De.dark.value+.72*ie(c*.4+b),p.z+y,M,x*(.78+.2*ie(_+c)),.65,1,1)}if(d>=0&&d<7)for(let b=0;b<l*130;b++)s.push([f.x+ce(-14,14),f.y+ce(-1,3),f.z+ce(-7,7),ce(.04,.25),0]);for(s=s.filter(b=>(b[4]+=l,b[1]-=l*2.1,e.add(b[0]+.2*ie(c+b[1]),b[1],b[2],b[3],.88-b[4]*.25,1,.91,.63),b[4]<3.7)),a+=l*(9+h*36+26*(ie(c*1.85)>.82));a>=1;)a--,n.push({p:p.clone().add(pe(ce(-.17,.17),.12,-.25)),r:ce(.012,.055),a:ce(0,5),t:0});n=n.filter(b=>(b.t+=l,b.p.y+=l*(1.17+b.r*6),e.add(b.p.x+.13*ie(c*3+b.a),b.p.y,b.p.z+.56*b.t,b.r*(1+b.t*.56),.72-b.t*.32,.63,.93,1,1),b.t<2.18)),r=r.filter(b=>(b.p.addScaledVector(b.u,l),b.u.multiplyScalar(1-l*.46),b.t+=l,e.add(...b.p.toArray(),.16,1-b.t*.55,b.color?1:.3,b.color?.78:1,b.color?.23:1),b.t<1.82))}}}var Uf,kf=Tt(()=>{on();Jt();Uf=class{constructor(e,t){this.g=new dt;for(let n of["position","tint","params"])this.g.setAttribute(n,new Dt(new Float32Array(t*3),3).setUsage(hi));this.pool=new Oi(this.g,new xt({uniforms:De,depthWrite:!1,transparent:!0,blending:oi,vertexShader:`attribute vec3 params,tint;varying vec4 color2;varying float style;uniform float ratio;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;gl_PointSize=clamp(params.x*ratio/max(.62,-p.z),1.2,256.);
    color2=vec4(tint,params.y*smoothstep(0.32,1.8,-p.z));style=params.z;
   }`,fragmentShader:`varying vec4 color2;varying float style;
   void main(){
    vec2 d=2.*gl_PointCoord-1.;float r=length(d);
    float alpha=pow(max(0.,1.-r),2.)*1.13;
    if(style>.5)alpha=.7*smoothstep(.68,.93,r)*(1.-smoothstep(.93,1.,r))+.12*(1.-smoothstep(.1,.91,r))+.87*(1.-smoothstep(.02,.29,length(d+vec2(.22,.65))));
    gl_FragColor=vec4(color2.rgb,alpha*color2.a);
   }`})),this.pool.frustumCulled=!1,this.pool.renderOrder=9,e.add(this.pool),this.i=0}add(e,t,n,r,s,a=.45,o=.94,l=1,c=0){this.i>=this.g.attributes.position.count||(this.g.attributes.position.setXYZ(this.i,e,t,n),this.g.attributes.tint.setXYZ(this.i,a,o,l),this.g.attributes.params.setXYZ(this.i++,r,s,c))}end(){this.g.setDrawRange(0,this.i);for(let e of Object.values(this.g.attributes))e.needsUpdate=!0;this.i=0}}});async function Rh(i){await r0();let e=new mh({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),t=N0(e),n=new Mn(58,1,.06,180),r=new hr;function s(F=1){n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix();let I=Math.min(devicePixelRatio*1.32,Math.sqrt(218e4/(innerWidth*innerHeight)))*F;e.setPixelRatio(I),e.setSize(innerWidth,innerHeight,!1),De.ratio.value=innerHeight*I*.9}s();let a=await gs("tides.png");a.flipY=!1,a.anisotropy=4,De.atlas.value=a,wh(r);let o=F=>ps[F],l=(F,I)=>new Et(o(F),Bn(I)),c=l("Diver","diver"),u=l("Manta","ray"),h=l("Elder","adult"),d=l("Crown","fan"),f=l("Glove","glove");r.add(c,u,h,n),n.add(f),u.add(d);let p=m0(r,await u0()),b=Eh(r),_=U0(u);p.island(h),await zo(95),await L0(r,h);let m=A0(r);await zo(97);let M=E0(r,h,await window.tide.depth());h.scale.setScalar(16.4);let x=[];for(let F=0;F<3;F++){let I=new Et(p.jell,p.jm);I.scale.setScalar(2.55),r.add(I),x.push(I)}let y=M0(p.jellies,x,M),T=Array.from({length:3},(F,I)=>{let R=new Et(o("Elder"),h.material);return R.position.set(-29+27*I,10+I*6,-638-I*9),R.scale.setScalar(9+I*1.5),R.rotation.y=1.86,r.add(R),R}),E=new Et(new Ai(1,1).rotateX(-at/2),new xt({transparent:!0,depthWrite:!1,uniforms:De,vertexShader:"varying vec2 point;void main(){point=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 point;void main(){gl_FragColor=vec4(.0,.028,.085,.55*(1.-smoothstep(.05,.52,length(point))));}"}));r.add(E);let D=x0(r,M,b),C=C0(r,h,p,b),S=P0(e,r),v=pe(),w=pe(),B=pe(),U=pe(),k=!1;function O(F,I,R){for(let L=0;L<770;L++){let g=Math.sin(L*29.482),ne=(L*.618034+R*(.083+g*.009))%1,$=ne*5.95+2.38+.153*g,J=I*(.94+.38*g*g+.063*ie(3*$+R)),W=F.x+Me($)*J,H=F.y+ie($)*J*.69,Z=F.z+(ne-.5)*10+1.07*ie(L),K=Math.pow(Math.sin(ne*at),1.63);b.cloud.add(W,H,Z,.031+.091*g*g,K*(.39+.43*ie(L*.38+R*2)),.49,.87,.98),L%6===0&&b.cloud.add(W,H,Z,.69,K*.103,.19,.67,.84)}}return{renderer:e,cam:n,shadows:S,finish:t,seaFloor:M,medusa:y,resetCamera:()=>{k=!1},scene:r,player:c,ray:u,adult:h,land:p,moons:x,remote:T,fx:b,resize:s,drift:O,draw(F,I,R){let{s:L,pos:g,boost:ne,speed:$,awake:J,id:W,bank:H,bond:Z,peek:K,yaw:ye,pitch:ge}=R,me=fi(L),Be=ct(L,168,193)*(1-ct(L,204,224));if(De.canyon.value=ct(L,136,216)*(1-ct(L,299,355)),De.focus.value=K,De.time.value=F,De.dark.value=me,De.rush.value=ne,De.swell.value+=I*(.69+$*.083),De.light.value.copy(g),De.escort.value.copy(u.visible?u.position:g),p.step(L,F),c.position.copy(g),c.position.y+=.073*ie(F*1.45),c.rotation.order="YXZ",c.rotation.set(.047*ie(F*1.17)+R.tilt,-H*.47,-H*.67+.05*ie(F*.8)),E.position.set(g.x,wn(g.x,L)+.085,-L),E.scale.set(2.6,1,3.2),L<380){let re=ct(J,0,10),_e=ct(J,9,27);h.visible=L<132,h.position.set(3.32+46*_e,-4.21+14.37*re+1.72*ie(re*at)+7*_e,-47-30*_e),R.combat&&(h.position.y+=re*7.7,h.position.z-=4.2),h.rotation.set(-.035+re*.049,1.81-1.43*_e,-.075+.14*re),h.scale.setScalar(16.4)}else h.visible=L>452,h.position.set(5+4*ie(F*.15),12.8+1.1*ie(F*.46),-624+ie(F*.11)*4),h.scale.setScalar(16),h.rotation.set(.08,-1.97,.18);T.forEach((re,_e)=>{re.visible=L>505,re.position.x=-36+27*_e+9*ie(F*.12+_e),re.rotation.z=.23*ie(F*.6+_e)});for(let re=0;re<3;re++){let _e=x[re];_e.visible=L>240&&L<565}if(u.visible&&K<.15)for(let re of[-1,1]){let _e=pe(re*.5,.08,-.46).applyQuaternion(u.quaternion).add(u.position);b.cloud.add(_e.x,_e.y,_e.z,.61,.4,1,.38,.06)}let Le=Xe(49+ne*5,34,K)+(n.aspect<1?18:0);n.fov=Le,n.updateProjectionMatrix();let V=u.visible&&u.position.distanceTo(g)<12,se=V?K:0,le=3.85+ne*.23-.756*Be,he=g.clone().add(pe((1.26+.119*Be)*Ue(n.aspect/.98,.22,1)+ie(ye)*le,1.41+.12*Be+ge*3.6+ie(F*.86)*.048,Me(ye)*le)),ue=g.clone().add(pe((.92+.078*Be)*Ue(n.aspect/.98,.22,1),-.05-.823*Be+R.tilt*1.12,-4.7));if(R.combat){let re=R.combat,_e=Ue((n.aspect-1)*2,0,1),We=re.menu?_e:0,je=n.aspect<1?1:0,G=5.3+je*1.46+ne*.6;n.fov=50+ne*5+re.punch+je*24,n.updateProjectionMatrix(),he.copy(g).add(pe(.83+_e*.52+ie(F*.55)*.045,1.68+.04*ie(F*.92),G)),ue.copy(re.focus),ue.y+=.31,ue.x-=We*4.55,he.x-=We*2.1,re.shake>0&&(he.x+=re.shake*ie(F*93),he.y+=re.shake*Me(F*112)),re.menu&&(c.visible=!1)}if(R.id===1){let re=ie(Math.PI*Ue(J/11,0,1));ue.y+=re*2.88,he.z+=re*1.26,ue.x+=re*.48}if(se>0){let re=u.rotation.y,_e=pe(-2.292,.315,-1.675).applyAxisAngle(pe(0,1,0),re+Ue(ye,-.19,.24)).add(u.position),We=pe(-.419,.153,-1.113).applyAxisAngle(pe(0,1,0),re).add(u.position),je=ie(se*Math.PI);he.lerp(_e,se),he.y+=je*1.39,he.x-=je*1.32,ue.lerp(We,se)}if(c.visible=se<.63&&!R.combat?.menu,f.visible=se>.62,f.position.set(-.126-(1-se)*1.19+.007*ie(F*1.3),-.025+.005*ie(F*1.67),-.974),f.rotation.set(.317,.19,.445),f.scale.setScalar(.908),R.id===17){let re=ct(R.age,1.3,10);he.x+=5*re,he.z+=5*re,he.y+=2.3*re,ue.z-=21*re,ue.y+=4*re}v.copy(g),v.y+=.25,w.copy(u.position),v.lerp(w,ct(se,.27,.91)),M.range(v)<.67&&v.copy(se>.53?w:g),U.copy(he);let xe=M.sweep(v,U,.58);if(xe<1&&(xe=ii(0,xe-.024),he.lerpVectors(v,U,xe),xe<.68)){let re=U.clone();for(let _e of[1,-1,0]){let We=re.copy(U);We.y+=_e===0?2:1.04,We.x+=_e*1.47;let je=M.sweep(v,We,.61);je>xe+.12&&(he.lerpVectors(v,We,je),xe=je)}}if(k&&he.distanceToSquared(B)<49&&M.sweep(v,B,.51)>.999){let re=B.clone().lerp(he,1-Math.exp(-I*(se>.01?39:23)));M.sweep(v,re,.55)>.999&&he.copy(re)}k=!0,B.copy(he),he.distanceToSquared(g)<1.21&&(c.visible=!1),n.position.copy(he),n.lookAt(ue),n.rotation.z+=H*(R.combat?.menu?0:.033)+(R.combat?.roll||0),n.updateMatrixWorld(),R.combat&&(c.rotation.z+=R.combat.roll*13.5),y.update(F,I,n,g,u,b),m(F,L,b,g),C(n,F,J,se),R.sightings=D(F,I,n,c,u,h),_($+4.15*Be,Z&&K<.16,I),R.combat?.paint(n,F,I),b.tick(I,F,c,ne,J,h.position),b.cloud.end(),S(g,u,se),t(r,n)}}}var Nf=Tt(()=>{w0();T0();Pf();R0();I0();Ef();D0();F0();k0();z0();on();Fr();Jt();wa();kf()});var Sa,zf=Tt(()=>{Fr();Jt();Sa=class{constructor(){this.samples={},this.stems={},this.next=0,this.mute=!1,this.music=1,this.master=.7,this.ready=Promise.resolve()}open(){if(this.ducked=!1,!window.AudioContext)return;if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext;this.out=e.createGain(),this.out.connect(e.destination),this.out.gain.value=0,this.ready=Promise.all(["water","score","reply","breath","rise","call"].map(async t=>{try{this.samples[t]=await e.decodeAudioData(await s0(t+".mp3"))}catch{this.samples[t]=e.createBuffer(1,1,e.sampleRate)}})).then(()=>{this.loopEdges("score",5),this.loopEdges("water",1.75),this.bed=this.play("water",.6,0,0,!0),this.song=this.play("score",0,0,0,!0)})}play(e,t=1,n=0,r=0,s=!1,a=1){if(!this.ctx)return;if(!this.samples[e]){this.ready.then(()=>this.play(e,t,n,r,s,a));return}let o=this.ctx,l=o.createBufferSource(),c=o.createGain(),u=o.createStereoPanner();return l.buffer=this.samples[e],l.playbackRate.value=a,l.connect(c),c.connect(u),u.connect(this.out),u.pan.value=Ue(n,-1,1),c.gain.value=t,l.loop=s,l.start(o.currentTime+r),c.gain}loopEdges(e,t){let n=this.ctx,r=this.samples[e],s=r.length,a=Math.round(t*r.sampleRate);if(s<=2*a)return;let o=n.createBuffer(r.numberOfChannels,s-a,r.sampleRate);for(let l=0;l<o.numberOfChannels;l++){let c=o.getChannelData(l),u=r.getChannelData(l);c.set(u.subarray(a));for(let h=0;h<a;h++){let d=h/a*1.570796;c[c.length-a+h]=u[s-a+h]*Math.cos(d)+u[h]*Math.sin(d)}}this.samples[e]=o}cue(e,t=0){let n=this.ctx;if(!n)return;let r={fire:[880,132,.103,.067,.29],hit:[1521,465,.06,.044,.31],break:[228,34,.49,.29,.76],hurt:[160,30,.38,.42,.72],dash:[198,570,.283,.105,.91],wave:[132,640,.42,.187,.32],blast:[340,52,.27,.16,.57],alert:[552,714,.152,.053,.18],beam:[1367,92,.37,.136,.73],ring:[1317,1822,.18,.048,.08],release:[409,82,.44,.21,.3]},[s,a,o,l,c]=r[e],u=n.currentTime;if(!this.foam){this.foam=n.createBuffer(1,n.sampleRate,n.sampleRate);let m=this.foam.getChannelData(0);for(let M=0;M<m.length;M++)m[M]=Math.random()*2-1}let h=n.createBufferSource(),d=n.createOscillator(),f=n.createBiquadFilter(),p=n.createGain(),b=n.createStereoPanner(),_=n.createGain();h.buffer=this.foam,f.type="lowpass",f.frequency.setValueAtTime(s*3,u),f.frequency.exponentialRampToValueAtTime(a*2,u+o),d.type=c>.45?"triangle":"sine",d.frequency.setValueAtTime(s,u),d.frequency.exponentialRampToValueAtTime(a,u+o),p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(l,u+.009),p.gain.exponentialRampToValueAtTime(1e-4,u+o),_.gain.value=c*2.5,b.pan.value=Ue(t,-.96,.96),h.connect(f),f.connect(_),_.connect(p),d.connect(p),p.connect(b),b.connect(this.out),h.start(u,.2*Math.random(),o),d.start(u),d.stop(u+o)}duck(e=0){this.ducked=!0,this.ctx&&this.out.gain.setTargetAtTime(this.mute?0:this.master*e,this.ctx.currentTime,.075)}stop(){this.ctx?.suspend()}tick(e,t){let n=this.ctx;if(!n||this.ducked)return;this.out.gain.setTargetAtTime(this.mute?0:this.master,n.currentTime,.11),this.bed?.setTargetAtTime(.67+t.boost*.53,n.currentTime,.4);let r=t.id>=17?1.46:t.id>=12&&t.id<16?.13:t.bond?.94:0;this.song?.setTargetAtTime(r*this.music,n.currentTime,1.4),(this.next-=e)<0&&(this.next=5.3+Math.random()*2.8,this.play("breath",.18+.25*t.boost,.06,0,!1,1.05+Math.random()*.28))}}});var L3={};function M3(){try{let i=JSON.parse(localStorage.getItem(qo));if(i&&Gf.includes(i.id)&&i.id>0&&[-1,0,1].includes(i.route))return i}catch{}return null}function Vf(){Es={id:q.id,route:Zt,elapsed:jo,tally:Xo,seen:[...zr]};try{localStorage.setItem(qo,JSON.stringify(Es))}catch{}}function q0(){Es=null;try{localStorage.removeItem(qo)}catch{}}function Yi(i,e=Zt){let t=e===1&&i>=6&&i<=8?x3[i-6]:y3[i];return V0(...t)}function Rn(i,e=3.3){H0=i,W0=jt+e}function tn(i,e){let t=et(i);t.textContent!==e&&(t.textContent=e)}function Vo(i){Lh.reset(),Zt=i?.route||0,jo=i?.elapsed||0,Xo=i?.tally||0,zr=new Set(i?.seen||[]);let e=i?.id||0,t=e?Yi(e-1):pe(0,4.6,0),n=-t.z;q={pos:t,s:n,id:e,speed:0,bank:0,tilt:0,rise:0,side:0,peek:0,yaw:0,pitch:0,bond:e>=3,boost:0,awake:e?50:-1,age:0,assist:0,dash:0,pass:0,stop:0,lastPing:-10,waiting:0},j0=!1,Xi=null,Ms=0,ws=0,Wo=!1,Ra=!1,Ea.clear(),Go=0,v3=0,St.resetCamera(),St.fx.reset(),De.pulse.value=-30,St.ray.position.copy(t).add(pe(2,.35,-4)),St.ray.rotation.set(0,0,0),St.moons.forEach((r,s)=>r.position.copy(Yi(11+s)).add(pe(0,0,-1.7))),St.medusa.reset(),et("cover").hidden=!0,et("veil").hidden=!0,et("hud").hidden=!1,yn="play",nn.open(),nn.next=0,Rn(e?"\u6F6E\u6C34\u8FD8\u8BB0\u5F97\u4F60\u6765\u65F6\u7684\u65B9\u5411\u3002":"\u4E0D\u8FDC\u5904\u7684\u7901\u77F3\uFF0C\u6B63\u5728\u547C\u5438\u3002",4)}function X0(){Ea.clear(),j0=!1,Xi=null,Ms=ws=0,Ra=!1}function K0(){Dh=yn,Ts("book"),et("sightBook").onclick=()=>Of(!0),et("echoBook").onclick=()=>Of(!1),Of(!0)}function Of(i){if(et("entries").scrollTop=0,et("sightBook").setAttribute("aria-pressed",String(i)),et("echoBook").setAttribute("aria-pressed",String(!i)),tn("heading","\u6F6E\u58F0\u624B\u8BB0"),tn("resume","\u8FD4\u56DE"),i){tn("overline","\u7FA4 \u5C71 \u6D04 \u6E38\u3000 /\u3000 \u5DF2\u89C2\u5BDF "+Lh.count+" \u79CD\u9C7C"),tn("story","\u8BA9\u9C7C\u7FA4\u5728\u89C6\u91CE\u4E2D\u505C\u7559\u7247\u523B\uFF0C\u5C31\u80FD\u7559\u4E0B\u89C2\u5BDF\u8BB0\u5F55\u3002"),et("entries").innerHTML=Lh.show(St.renderer);return}tn("overline","\u6D77 \u6D0B \u56DE \u58F0\u3000 /\u3000 "+Ss.size+" \u4EFD\u8BB0\u5F55"),tn("heading","\u6F6E\u58F0\u624B\u8BB0"),tn("story",`\u6F5C\u8FD1\u91D1\u8272\u5149\u70B9\uFF0C\u53D1\u51FA\u547C\u5524\u3002
\u53D1\u73B0\u7684\u56DE\u58F0\u4F1A\u7559\u5728\u8FD9\u672C\u624B\u8BB0\u91CC\u3002`),et("entries").innerHTML=w3.map((e,t)=>'<article class="'+(Ss.has(t)?"found":"empty")+'"><b>0'+(t+1)+"\u3000"+(Ss.has(t)?Z0[t][3]:["\u56DE\u65CB\u6E7E\u5165\u53E3","\u91D1\u85FB\u6797\u6DF1\u5904","\u53CC\u5C94\u5CE1\u4E2D\u6BB5","\u9ED1\u6697\u7684\u8FB9\u7F18","\u6696\u6D41\u5165\u53E3"][t]+"\u3000\xB7\u3000\u672A\u53D1\u73B0")+"</b>"+(Ss.has(t)?"<p>"+e+"</p>":"")+"</article>").join(""),tn("resume","\u8FD4\u56DE")}function Ts(i){et("folios").hidden=i!=="book",et("entries").hidden=i!=="book",et("endLinks").hidden=i==="book"||i==="help",X0(),yn=i,nn.stop(),et("hud").hidden=!0,et("veil").hidden=!1,et("cover").hidden=!0,et("guide").hidden=i==="ending"||i==="book";let e=i==="ending",t=i==="help",n=Zt===1?"\u6C34\u6BCD\u5CE1":"\u94F6\u9C7C\u62F1";tn("heading",e?"\u7FA4\u5C71\u518D\u6B21\u51FA\u53D1":t?"\u7B2C\u4E00\u6B21\u4E0B\u6F5C":"\u60AC\u505C\u5728\u6C34\u4E2D"),tn("overline",e?"\u6F6E \u751F\u3000 /\u3000 \u822A \u7A0B \u5B8C \u6210":"\u7FA4 \u5C71 \u6D04 \u6E38\u3000 /\u3000 \u6F6E \u751F"),tn("resume",e?"\u518D\u6E38\u4E00\u6B21":t?"\u77E5\u9053\u4E86":"\u7EE7\u7EED\u6E38\u52A8"),tn("story",e?`\u5B83\u8FFD\u4E0A\u4E86\u6D04\u6E38\u7684\u65CF\u7FA4\u3002\u8FDC\u5904\u4F20\u6765\u4E24\u77ED\u4E00\u957F\u3002
\u4F60\u5728\u6D77\u56FE\u4E0A\uFF0C\u753B\u4E0B\u4E86\u7B2C\u4E00\u5EA7\u4F1A\u6E38\u52A8\u7684\u5C71\u3002

`+n+"\u3000\xB7\u3000"+Math.floor(jo/60)+" \u5206 "+Math.round(jo%60)+` \u79D2
\u4E58\u6D41\u52A0\u901F `+Xo+" / 3\u3000\u3000\u6D77\u6D0B\u56DE\u58F0 "+zr.size+" / 5":t?"\u6E38\u5411\u6C34\u4E2D\u7684\u5149\u70B9\u3002\u9760\u8FD1\u540E\u53D1\u51FA\u53CC\u97F3\uFF0C\u677E\u5F00\u65B9\u5411\u952E\uFF0C\u7B49\u5E7C\u9CD0\u9760\u8FD1\u3002\u6309\u4F4F\u501F\u6D41\u5C31\u4F1A\u524D\u8FDB\uFF0C\u540C\u65F6\u53EF\u4EE5\u8C03\u8282\u5DE6\u53F3\u548C\u6DF1\u6D45\u3002":"\u677E\u5F00\u6309\u952E\u5C31\u80FD\u6162\u6162\u505C\u4E0B\u3002\u8BD5\u7740\u5728\u6C34\u6D41\u4E2D\u4FA7\u8EAB\uFF0C\u7528\u53D1\u5149\u7684\u6DA1\u6D41\u8C03\u6574\u65B9\u5411\u3002"),et("retry").hidden=i==="book"||t||!e&&q.id<7,et("backMenu").hidden=t,tn("retry",e?"\u4F53\u9A8C\u53E6\u4E00\u6761\u8DEF":"\u8FD4\u56DE\u5C94\u53E3")}function Fh(){X0(),yn="title",nn.stop(),et("veil").hidden=!0,et("cover").hidden=!1,et("hud").hidden=!0,et("fresh").hidden=!Es,et("enter").disabled=!1,tn("enter",Es?"\u7EE7\u7EED\u65C5\u7A0B":"\u6F5C\u5165\u6D77\u5E95")}function Bf(){if(yn==="book"){if(Dh==="title")return Fh();if(Dh!=="play")return Ts(Dh)}if(yn==="ending"){Vo(null);return}if(yn==="help"){Fh();return}yn="play",et("veil").hidden=!0,et("hud").hidden=Wo,nn.open()}function J0(){nn.mute=Ch=!Ch,et("speaker").setAttribute("d",Ch?"M17 9l5 6M22 9l-5 6":"M16 8q4 4 0 8M19 5q7 7 0 14"),et("mute").setAttribute("aria-label",Ch?"\u6253\u5F00\u58F0\u97F3":"\u9759\u97F3")}function B0(i,e){if(i==="Escape"){yn==="play"?Ts("pause"):(yn==="pause"||yn==="help"||yn==="book")&&Bf();return}if(yn==="book"&&i==="KeyJ"&&!e){Bf();return}yn==="play"&&(Ea.add(i),!e&&((i==="KeyF"||i==="Enter")&&(Ra=!0),i==="KeyJ"&&K0(),i==="KeyH"&&(Wo=!Wo,et("hud").hidden=Wo),i==="KeyM"&&J0()))}function S3(){et("enter").onclick=()=>Vo(Es),et("canyon").onclick=()=>{Vo({id:6,route:0,elapsed:0,tally:0,seen:[]}),q.s=194.3,q.pos.set(_t(q.s),10,-q.s),q.speed=3.7,St.ray.position.copy(q.pos).add(pe(1.08,-.876,-5.38)),Rn("\u5DE6\u8FB9\u662F\u94F6\u9C7C\u62F1\uFF0C\u53F3\u8FB9\u662F\u6C34\u6BCD\u5CE1\u3002",4)},et("fresh").onclick=()=>{q0(),Vo(null)},et("logbook").onclick=et("read").onclick=et("notes").onclick=K0,et("mute").onclick=J0,et("resume").onclick=Bf,et("pause").onclick=()=>Ts("pause"),et("how").onclick=()=>Ts("help"),et("backMenu").onclick=Fh,et("retry").onclick=()=>{Vo({id:6,route:0,tally:Xo,seen:[...zr].filter(e=>e<2),elapsed:0}),Vf()},et("quality").onclick=()=>{Nr=Nr===1?.68:Nr===.68?1.27:1,Nr>=1&&ms(!0),St.resize(Nr),tn("quality",(Nr===1?"\u7CBE\u7EC6":Nr<1?"\u6D41\u7545":"\u9AD8\u6E05")+"\u3000\u21BB")},et("soundLevel").oninput=e=>nn.master=Number(e.target.value)/100,et("musicLevel").oninput=e=>nn.music=Number(e.target.value)/100,nn.music=.82,window.addEventListener("resize",()=>{St.resize(Nr),yn==="pause"&&St.renderer.render(St.scene,St.cam)}),addEventListener("keydown",e=>{e.metaKey||e.ctrlKey||e.altKey||(yn==="play"&&["Space","ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Enter","KeyF"].includes(e.code)&&e.preventDefault(),B0(e.code,e.repeat))}),addEventListener("keyup",e=>Ea.delete(e.code));for(let e of document.querySelectorAll("[data-code]"))e.onpointerdown=t=>{t.preventDefault(),e.setPointerCapture(t.pointerId),B0(e.dataset.code,!1)},e.onlostpointercapture=()=>Ea.delete(e.dataset.code);let i=et("playfield");i.onpointerdown=e=>{yn==="play"&&(Xi={x:e.clientX,y:e.clientY,begin:jt},i.setPointerCapture(e.pointerId))},i.onpointermove=e=>{Xi&&(Ms=Ue((Xi.x-e.clientX)*.007,-2.95,2.95),ws=Ue((e.clientY-Xi.y)*.005,-.75,.93))},i.onpointerup=e=>{Xi&&(un(Ms)+un(ws)<.048&&jt-Xi.begin<.4&&(Ra=!0),Xi=null,Ms=0,ws=0)},i.onpointercancel=()=>{Xi=null,Ms=0,ws=0},addEventListener("blur",()=>{yn==="play"&&Ts("pause")})}function xs(){let i=++q.id;q.age=0,q.stop=0,i===3&&(q.bond=!0),i===17?(q0(),q.speed=1.8,nn.play("rise",.51,-.32,0,!1,.84),nn.play("reply",.71,.22,3)):Gf.includes(i)&&Vf()}function A3(){De.pulse.value=jt,De.fromPos.value.copy(q.pos),nn.play("call",.78),q.lastPing=jt}function T3(i){St.fx.burst(i,1),nn.play("reply",.53,Ue((i.x-q.pos.x)*.24,-1,1),.21,!1,1.46)}function Ih(i,e=.82){nn.play("reply",.85,(i.x-q.pos.x)*.19,e)}function Aa(i){let e=i.x-q.pos.x,t=i.y-q.pos.y,n=[];return un(e)>1.12&&n.push(e<0?"\u5411\u5DE6":"\u5411\u53F3"),un(t)>1.05&&n.push(t>0?"\u4E0A\u6D6E":"\u4E0B\u6F5C"),n.join("\uFF0C")||"\u7EE7\u7EED\u5411\u524D"}function E3(i){Z0.forEach(([e,t,n,r],s)=>{if(zr.has(s)||un(q.s-e)>41)return;let a=V0(e,s===2?Zt*11:t,s===2&&Zt<0?11:n),o=a.distanceTo(q.pos);if(o<15&&i){zr.add(s),Ss.add(s);try{localStorage.setItem(Y0,JSON.stringify([...Ss]))}catch{}St.fx.burst(a,1),Rn("\u6536\u5F55\u56DE\u58F0\u3000\xB7\u3000"+r+"\u3000 "+zr.size+" / 5"),nn.play("reply",.37,(a.x-q.pos.x)/11,.29,!1,1.78),Gf.includes(q.id)&&Vf();return}St.fx.cloud.add(...a.toArray(),3.4,.81,1,.53,.12);for(let l=0;l<41;l++){let c=jt*1.3+l*2.4;St.fx.cloud.add(a.x+.53*Me(c),a.y+.66*ie(c),a.z+.051*l-1,.21,.9,1,.73,.19)}o<15&&(![11,12,13].includes(q.id)||q.s<e+4)&&(As="\u9644\u8FD1\u6709\u91D1\u8272\u56DE\u58F0\uFF0C"+Ho+"\u8BB0\u5F55\u3000\xB7\u3000"+zr.size+" / 5")})}function En(i){As||(As=i)}function R3(i){vs.copy(q.pos);let e=q.pos,t=q.id,n=Number(Gn("KeyW")||Gn("ArrowUp"))-Number(Gn("KeyS")||Gn("ArrowDown")),r=Number(Gn("KeyD")||Gn("ArrowRight"))-Number(Gn("KeyA")||Gn("ArrowLeft")),s=Number(Gn("Space")||Gn("KeyE"))-Number(Gn("KeyC")||Gn("KeyX")),a=(Gn("ShiftLeft")||Gn("ShiftRight"))&&q.bond,o=!r&&!n&&!s&&!a,l=(Gn("KeyQ")||q.pass>0)&&q.bond&&St.ray.visible&&St.ray.position.distanceTo(e)<11;q.pass=ii(0,q.pass-i),q.peek=Xe(q.peek,Number(l),1-Gt(-i*5)),q.yaw=Xe(q.yaw,Ms,1-Gt(-i*7)),q.pitch=Xe(q.pitch,ws,1-Gt(-i*7));let c=Yi(t,t===6?e.x<_t(q.s)?-1:1:Zt),u=-c.z,h=u-q.s,d=Zt===1&&(t===7||t===8||t===9)||t>=11&&t<=14,f=a&&!d&&t!==6&&t!==17,p=n<0?-4.3:f?10.2:a||n>0?5.7:0;l&&(p=0),t===17&&(p=1.05),t===1&&(p=0),q.stop=o?q.stop+i:0;let b=o&&q.speed>2.8?1.15:4.9;q.speed=Xe(q.speed,p,1-Gt(-b*i)),q.boost=Xe(q.boost,Number(f),1-Gt(-3.1*i));let _=f&&h<12,m=c.x-e.x,M=c.y-e.y,x=_?1.36:h<7&&t!==6?.82:0,y=0;t===6&&(x=0,h<15&&un(e.x-_t(q.s))<2.25&&!r&&(q.speed=0),h<18&&un(e.x-_t(q.s))>2.2&&(x=1.2),!r&&h>=16&&(y=1.35*(_t(q.s+3)-_t(q.s))+.5*(_t(q.s)-e.x))),!f&&h>11&&t!==6&&q.speed>0&&(y=.92*(_t(q.s+3)-_t(q.s)));let T=r?r*5.22:Ue(m*x,-5.2,5.2)+y,E=s?s*4.7:Ue(M*x,-4.5,4.5);if(t===6&&q.s>203&&q.s<212&&r&&n>=0&&(e.x-_t(q.s))*r<Math.min(7.2,(q.s-203)*1.02+1.1)&&(q.speed=Math.min(q.speed,2.48)),t>=7&&t<=9&&q.s<315&&q.s>208&&q.speed>0){let k=Zt===1?1:-1,O=ct(q.s,304,316),F=_t(q.s+3)+Xe(k*10.86,-1,O);r||(T=Ue((F-e.x)*2.4,-6,6)),s||(E=Ue((Xe(k===1?6.1:11.45,5,O)-e.y)*1.74,-4,4)),q.s>303&&Math.abs(F-e.x)>3.4&&(q.speed=Math.min(4.26,q.speed))}(l||t===1||t===17)&&(T=E=0),q.side=Xe(q.side,T,1-Gt(-6.8*i)),q.rise=Xe(q.rise,E,1-Gt(-7.2*i)),q.tilt=Xe(q.tilt,Ue(q.rise*.103,-.52,.52),1-Gt(-i*5)),q.bank=Xe(q.bank,q.side*.164,1-Gt(-i*5));let D=t>0?Math.min(q.s,-Yi(t-1).z-12):-3;q.s=Ue(q.s+i*q.speed,D,t===17?601:u),e.z=-q.s;let C=_t(q.s);if(e.x=Ue(e.x+q.side*i,C-16,C+16),t===6&&q.s>202&&q.s<=218){let k=2.2+Ue((q.s-202)*.82,0,9.65);e.x=Ue(e.x,C-k,C+k)}if(t>=7&&q.s>=218&&q.s<=305&&(Zt===1?e.x=C+Ue(e.x-C,8.65,12.38):e.x=C+Ue(e.x-C,-13.34,-8.76)),q.s>=188&&q.s<203.5&&t===6){let k=Ue((204-q.s)*.61,2.15,8.3);e.x=Ue(e.x,C-k,C+k)}t===7&&q.s<218&&(e.x=Ue(e.x,C-11.1,C+11.1));let S=wn(e.x,q.s);e.y=Ue(e.y+q.rise*i,ii(S+2.22,Xe(-18,8.5,ct(q.s,178,189)*(1-ct(q.s,202,211))),Zt===-1&&q.s>233&&q.s<302?5:-30),q.s>233&&q.s<302?15.3:18-fi(q.s)*12);let v=St.seaFloor,w=St.player;w.rotation.set(q.tilt,-q.bank*.47,-q.bank*.67,"YXZ");let B=w.quaternion,U=vs.distanceTo(e);U>1.05&&e.lerp(vs,1-1.05/U),v.fit(e,B,v.body,vs)||(e.copy(vs),v.fit(e,B,v.body,null,9)),e.distanceToSquared(vs)>1.4&&(e.copy(vs),v.fit(e,B,v.body,null,3)),q.s=-e.z,q.bond&&q.speed>7&&(q.dash=Oo(q.dash+i,1))}function C3(i){let e=St.ray,t=q.id;Ph.copy(e.position);let n=Zt===1&&t>=7&&t<=9||t>=11&&t<=14,r=t===0||t===1&&q.age<3.2||n&&(t!==7&&t!==11||q.age>2.5);e.visible=!r;let s=q.pos.clone(),a=0,o=0;if(t<3)s=Yi(2),s.y+=.32*ie(jt*1.8),s.x+=.6*Me(jt),a=2.62+.18*ie(jt*1.2),t===2&&(s.z=Oo(s.z,q.pos.z-3.05),s.x=Xe(s.x,q.pos.x+.52,ct(q.s,21,29)));else if(t===17)s.x+=Oo(q.age*1.42,12),s.y+=.54*q.age,s.z-=4+q.age*2,a=-.55,o=-.21;else if(n)t===7?(s.x-=Oo(12,q.age*6.8),s.z=ii(-208.95,s.z-2.5+q.age*1.6),s.y+=1.2+q.age*4.8,a=1.47,o=-.36):(s.x+=Zt===1?-2-q.age*5:3+q.age*3,s.z-=4+q.age*5,s.y+=q.age*3.5);else{let c=q.boost,u=Yi(t,t===6?s.x<_t(q.s)?-1:1:Zt),h=1-ct(un(s.z-u.z),1,20);if(s.z-=3.85+1.206*+(t===6)+c*.42+ie(jt*.77)*.26,t===6){let d=s.x-_t(q.s),f=ct(un(d),3.9,7.3);s.z=Xe(ii(-208.38,s.z),s.z,f),s.x+=Math.sign(d)*ct(un(d),2.27,6.4)*1.36}s.x+=t===6?1.024:Xe(1.66+.24*ie(jt*.83),1.6,c)+Ue(u.x-s.x,-2,2)*h*.48,s.y+=.19-1.062*+(t===6)+.125*ie(jt*1.66)+Ue(u.y-s.y,-2.2,2.2)*h*.54,a=q.pass>0?2.91:-q.bank*.6+.12*ie(.65*jt)-(t===6?.243:0),o=-q.bank*.6+(t===6?.042:.11)*ie(jt)-(t===6?.133:0)}if(t===6&&q.s>203){let c=q.pos.x<_t(q.s)?-1:1,u=ct(q.s,203,209);s.x=Xe(s.x,_t(q.s+4)+c*10.7,u),s.y=Xe(s.y,c<0?10.68:7.12,u),s.z=Math.min(s.z,q.pos.z-4.08)}if(!n&&Zt!==1&&t>=7&&t<=10&&q.s<318){let c=ct(q.s,296,313);s.x=Xe(_t(q.s+4)-10.83,s.x,c),s.y=Xe(11.24,s.y,c),a=Xe(.043*ie(jt),a,c)}if(!n&&t>=3&&t<17&&(s.z-=Math.max(0,q.speed)*.163),e.visible){if(q.s<184||q.s>319){let c=s.x-_t(-s.z);s.x-=Math.sign(c)*ii(0,un(c)-8.9)*.94,s.y=ii(s.y,wn(s.x,-s.z)+3.34)}St.seaFloor.lead(s,e.quaternion,q.pos,Ph,t<3||n)}t===0||t===1?e.position.copy(s):e.position.lerp(s,1-Gt(-i*(n?1.6:5.7)));let l=a-e.rotation.y;if(e.rotation.y+=Math.atan2(ie(l),Me(l))*(1-Gt(-i*3.8)),e.rotation.z=Xe(e.rotation.z,o,1-Gt(-i*3)),e.rotation.x=.045*Me(jt*1.48)+q.tilt*.32-.293*ct(q.s,175,191)*(1-ct(q.s,202,215)),e.visible){let c=St.seaFloor;c.lead(e.position,e.quaternion,q.pos,Ph,!0)||(c.lead(s,e.quaternion,q.pos,Ph,!0),e.position.copy(s))}}function G0(i,e,t,n=0){let r=et(i),s=e.clone().project(St.cam),a=Ue(s.x,-.79,.79),o=Ue(s.y,-.57,.54);r.style.left=(a*.5+.5)*100+"%",r.style.top=(.5-o*.5)*innerHeight+n+"px",r.hidden=!1,tn(i,t)}function D3(i){jt+=i,jo+=i,As="",q.age+=i,Go=ii(0,Go-i),q.awake>=0&&(q.awake+=i);let e=q.id;R3(i),C3(i);let t=q.pos,n=q.s,r=Yi(e),s=-r.z-n,a=t.distanceTo(r),o=e>=11&&e<=13,l=e>=3&&e<=5||e===7||e===8||e===15,c=Ra&&Go===0;Ra=!1,c&&(A3(),Go=1.36);let u=t.x-_t(n),d=e!==1&&e!==17&&(!o||jt-q.lastPing<5.7||a<15);if(et("target").hidden=et("fork").hidden=!0,e===0)a>9&&s<6?En(Aa(r)+"\uFF0C\u9760\u8FD1\u7901\u7FA4"):a>9?En(Ta?"\u6309\u4F4F \u2191 \u6E38\u5411\u524D\u65B9\u7901\u77F3":"\u6309\u4F4F W \u524D\u6E38\uFF0CA / D \u5DE6\u53F3\u79FB\u52A8"):(En(Ho+"\u5411\u7901\u77F3\u53D1\u51FA\u4E24\u58F0\u77ED\u8BAF"),c&&(xs(),q.awake=0,nn.play("rise",.88,0,.4),Rn("\u542C\uFF0C\u811A\u4E0B\u4F20\u6765\u4E00\u58F0\u4F4E\u9E23\u3002")));else if(e===1)q.age>3.55&&Rn("\u4E00\u6574\u5EA7\u73CA\u745A\u7901\uFF0C\u5C55\u5F00\u4E86\u53CC\u9CCD\u3002",2),q.age>=9.6&&(xs(),Ih(Yi(2),0),Rn("\u8FD8\u6709\u4E00\u53EA\u5C0F\u7684\u3002\u5B83\u597D\u50CF\u5728\u7B49\u4F60\u3002",4.4));else if(e===2)a>9?En("\u8F7B\u8F7B\u6E38\u8FD1\uFF0C\u522B\u8FFD\u5F97\u592A\u5FEB"):jt-q.lastPing>4.8?En(Ho+"\u547C\u5524\u5E7C\u9CD0\uFF0C\u7136\u540E\u677E\u5F00\u65B9\u5411\u952E"):(En("\u505C\u4E0B\u6765\uFF0C\u7B49\u5B83\u6E38\u5B8C\u6700\u540E\u4E00\u5C0F\u6BB5"),q.stop>.58&&(xs(),q.pass=2.64,St.fx.burst(St.ray.position),Ih(r,.4),Rn("\u4E24\u58F0\u77ED\u9E23\uFF0C\u672B\u5C3E\u53C8\u591A\u51FA\u4E00\u58F0\u3002",4.8)));else if(e===6){let _=Yi(6,1);En(Ta?"\u6309 \u2191 \u524D\u8FDB\uFF0C\u2190 / \u2192 \u9009\u62E9\u8DEF\u5F84":"\u6309 W \u524D\u8FDB\uFF0CA \u5165\u77F3\u62F1\uFF0CD \u5165\u6C34\u6BCD\u5CE1"),s<10&&un(u)>6.1&&(Zt=u<0?-1:1,xs(),Rn(Zt===1?"\u5B83\u7684\u9CCD\u592A\u5BBD\u4E86\u3002\u4F60\u4EEC\u5F97\u5728\u5CE1\u8C37\u53E6\u4E00\u7AEF\u4F1A\u5408\u3002":"\u9C7C\u7FA4\u5F00\u59CB\u4E0A\u5347\u4E86\u3002\u8DDF\u7D27\u5B83\uFF01",4),Zt===1&&nn.play("reply",.63,-.74,1.8))}else if(l){let _=Zt===1&&e>=7&&e<=8;if(_?En("\u6CBF\u6C34\u6BCD\u706F\u5149\u524D\u8FDB\u3000\xB7\u3000"+Aa(r)):e===3&&q.pass===0?En(Ta?"\u6309\u4F4F\u300C\u501F\u6D41\u300D\u52A0\u901F\uFF0C\u53EF\u540C\u65F6\u63A7\u5236\u65B9\u5411":"\u6309\u4F4F Shift \u8DDF\u968F\u5C3E\u6D41\u52A0\u901F\uFF0C\u677E\u5F00\u6ED1\u884C"):q.age<4&&e===4?En(Ta?"\u677E\u5F00\u53EF\u6ED1\u884C":"\u677E\u5F00 Shift \u6ED1\u884C\uFF0C\u6309\u4F4F Q \u9760\u8FD1\u89C2\u5BDF"):s<8&&a>3.6&&En(Aa(r)+"\uFF0C\u7A7F\u8FC7\u6DA1\u6D41"),s<2.2&&a<=3.65)if(e===3&&q.dash<.12)En(Ta?"\u6309\u4F4F\u300C\u501F\u6D41\u300D\uFF0C\u7A7F\u8FC7\u773C\u524D\u7684\u6DA1\u6D41":"\u6309\u4F4F Shift \u501F\u6D41\uFF0C\u7A7F\u8FC7\u6DA1\u6D41");else{let m=q.boost>.56;e<=5&&m&&Xo++,xs(),St.fx.burst(r,1),_||nn.play("breath",.24,.23,0,!1,1.65),e<=5&&Rn((m?"\u4E58\u6D41\u52A0\u901F":"\u6ED1\u8FC7\u6DA1\u6D41")+"\u3000\xB7\u3000"+(e-2)+" / 3",2.1),e===8&&Rn("\u4E24\u6761\u6696\u6D41\u5728\u524D\u9762\u91CD\u65B0\u6C47\u5408\u3002"),e===15&&Rn("\u8FDC\u5904\u7684\u7FA4\u5C71\uFF0C\u6B63\u5728\u7B49\u5B83\u3002")}}else e===10?(s<18&&En("\u987A\u7740\u94F6\u9C7C\u7FA4\u4E0B\u6F5C\u3000\xB7\u3000"+Aa(r)),a<7&&(xs(),nn.play("rise",.4,0,0,!1,.76),Rn("\u4E71\u6D41\u51B2\u6563\u4E86\u4F60\u4EEC\u3002\u542C\uFF0C\u9ED1\u6697\u91CC\u8FD8\u6709\u58F0\u97F3\u3002",4.9))):o||e===9||e===14||e===16?(o&&q.age>=1.2&&q.age<1.2+i&&nn.play("reply",.4,(r.x-t.x)*.17,0,!1,.7),c&&a<=10?(o?(T3(r),Rn("\u6C34\u6BCD\u56DE\u5E94\u4E86\u3000\xB7\u3000"+(e-10)+" / 3",2.7)):(Ih(r,.47),e===14&&(St.ray.position.copy(t).add(pe(-6,2,-9)),q.pass=2.2,Rn("\u5B83\u8BB0\u5F97\u4F60\u7684\u58F0\u97F3\u3002")),e===9&&(St.ray.position.copy(t).add(pe(-4,3,-6)),Rn("\u53C8\u89C1\u9762\u4E86\u3002\u4E00\u8D77\u5411\u4E0B\u3002")),e===16&&Rn("\u4F60\u4EEC\u7684\u6697\u53F7\uFF0C\u7EC8\u4E8E\u4F20\u5230\u4E86\u8FDC\u65B9\u3002",5.4)),xs()):a<=10?En(Ho+(o?"\u8BA9\u6C34\u6BCD\u53D1\u5149":e===16?"\u56DE\u5E94\u6700\u540E\u4E00\u58F0\u957F\u9E23":"\u56DE\u5E94\u540C\u4F34")):o?(En(d?Aa(r)+"\u3000\xB7\u3000\u8DDD\u79BB "+Math.ceil(a)+" \u7C73":Ho+"\u53D1\u9001\u58F0\u6CE2\uFF0C\u5BFB\u627E\u56DE\u58F0\u7684\u4F4D\u7F6E"),c&&nn.play("reply",.47,(r.x-t.x)*.2,.6,!1,.81)):s<14&&En(Aa(r)+"\uFF0C\u9760\u8FD1\u58F0\u6E90")):e===17&&(q.age>5.9&&Rn("\u5B83\u8F6C\u8FC7\u8EAB\uFF0C\u7B49\u4F60\u4E00\u8D77\u51FA\u53D1\u3002",2.4),q.age>=11&&Ts("ending"));if(c&&e>=3&&q.bond&&!o&&e<9&&Zt!==1&&jt-q.lastPing<.1&&Ih(St.ray.position),E3(c),d&&s<72&&e===q.id&&l&&St.drift(r,3.3,jt),d&&e===q.id&&!l&&e!==6){for(let _=0;_<22;_++){let m=.84*jt+_*1.4;St.fx.cloud.add(r.x+1.6*ie(m),r.y+ie(jt*1.4+_),r.z+Me(m),.22,.94,1,.8,.2)}St.fx.cloud.add(...r.toArray(),3.7,.84,1,.83,.32)}St.draw(jt,i,q),nn.tick(i,q),d&&e===q.id&&a>4.2&&q.peek<.3&&(G0("target",r,(e===6?"\u5DE6 \xB7 \u94F6\u9C7C\u62F1":o?"\u56DE\u58F0":e===2?"\u5E7C\u9CD0":e===0?"\u7901\u7FA4":l?"\u6C34\u6D41":e===16?"\u65CF\u7FA4":"\u58F0\u6E90")+"\u3000"+Math.ceil(a)+" m",-Ue(2350/(a+8),36,117)),e===6&&G0("fork",Yi(6,1),"\u53F3 \xB7 \u6C34\u6BCD\u5CE1",6));let f=P3[q.id];Zt===1&&q.id===7&&(f="\u7A7F\u8FC7\u72ED\u7A84\u7684\u6C34\u6BCD\u5CE1"),Zt===1&&q.id===8&&(f="\u72EC\u81EA\u6E38\u8FC7\u7B2C\u4E8C\u9053\u4EAE\u6D41");let p=q.id===4||q.id===5&&n<158?"02\u3000\u91D1\u85FB\u6797":q.id===7||q.id===8?Zt===1?"03\u3000\u6C34\u6BCD\u5CE1":"03\u3000\u94F6\u9C7C\u62F1":n>375&&n<489?"04\u3000\u70ED\u6CC9\u70DF\u56F1\u7FA4":I3[q.id<3?0:q.id<6?1:q.id<10?2:q.id<15?3:4];tn("place",p),tn("goal",f);let b=31-t.y+fi(n)*44;Lh.log(q,jt,i,b,q.peek>.18||e===17),tn("depth",b.toFixed(1)+" m \u2193"),tn("sub",jt<W0?H0:""),(q.peek>.35||e===17)&&(As=""),et("hint").hidden=!As,tn("hint",As),et("meter").hidden=q.peek>.35,tn("pace",(q.boost>.41?"\u501F\u6D41\u3000":"\u6F5C\u6E38\u3000")+Math.hypot(q.speed,q.side,q.rise).toFixed(1)+" m/s"),et("bar").style.width=Ue(un(q.speed)/10.2*100,3,100)+"%"}function $0(i){let e=Ue((i-O0)*.001,0,.07);O0=i,yn==="play"&&D3(e),requestAnimationFrame($0)}var et,nn,qo,Lh,V0,y3,x3,Gf,St,jt,O0,yn,q,Ea,Nr,Ch,Wo,H0,W0,Go,j0,Xi,Ms,ws,Ra,Es,zr,jo,Zt,Xo,v3,Ta,Gn,Dh,Y0,w3,Ss,Z0,Ho,As,vs,Ph,I3,P3,Q0=Tt(()=>{Fr();Lf();Nf();Jt();wa();zf();et=i=>document.getElementById(i),nn=new Sa,qo="migrating.isles.tide.1",Lh=Ah(qo),V0=(i,e,t)=>pe(_t(i)+e,t,-i),y3=[[14,-.5,4.9],[14,-.5,4.9],[29,1,5.5],[72,-4,7.6],[119,5,4.6],[170,-3,10],[218,-10.6,10.75],[251,-10.85,11.56],[282,-11,11.81],[317,-1,5],[352,3,1],[389,-6,-7],[432,6,-10.5],[476,-4,-6],[507,4,-2],[546,1,6],[584,-3,8],[591,0,9]],x3=[[218,9.89,5.96],[251,10.64,5.94],[282,10.65,6.33]],Gf=[0,3,4,5,6,7,8,9,10,11,12,13,14,15,16],jt=0,O0=0,yn="loading",Ea=new Set,Nr=1,Ch=!1,Wo=!1,H0="",W0=0,Go=0,j0=!1,Xi=null,Ms=0,ws=0,Ra=!1,Es=null,zr=new Set,jo=0,Zt=0,Xo=0,v3=0,Ta=matchMedia("(pointer:coarse)").matches||innerWidth<761,Gn=i=>Ea.has(i);Dh="title",Y0=qo+".log",w3=["\u7B2C\u4E00\u6B21\u542C\u89C1\u73CA\u745A\u6797\u53D1\u51FA\u8106\u54CD\u65F6\uFF0C\u6211\u4EE5\u4E3A\u662F\u6F5C\u6C34\u955C\u88C2\u4E86\u3002\u4E00\u7FA4\u900F\u660E\u7684\u5C0F\u867E\u6B63\u85CF\u5728\u679D\u6748\u95F4\u3002","\u6D77\u8349\u5148\u5411\u5DE6\u5F2F\uFF0C\u9C7C\u7FA4\u624D\u8DDF\u4E86\u8FC7\u53BB\u3002\u5728\u8FD9\u91CC\uFF0C\u6C34\u6D41\u6BD4\u6D77\u56FE\u66F4\u65E9\u544A\u8BC9\u4F60\u4E0B\u4E00\u6B21\u8F6C\u5F2F\u3002","\u6211\u5728\u5CA9\u58C1\u4E0A\u6572\u4E86\u4E24\u58F0\u3002\u5CE1\u8C37\u8FD8\u7ED9\u6211\u56DB\u58F0\u3002\u518D\u7B49\u4E00\u4F1A\u513F\uFF0C\u5E7C\u9CD0\u5728\u540E\u9762\u8865\u4E86\u90A3\u58F0\u719F\u6089\u7684\u957F\u97F3\u3002","\u6211\u4EEC\u7184\u706D\u5934\u706F\u3002\u51E0\u79D2\u949F\u540E\uFF0C\u6574\u5EA7\u5CE1\u8C37\u90FD\u4EAE\u4E86\u8D77\u6765\uFF0C\u50CF\u843D\u5728\u6D77\u5E95\u7684\u661F\u661F\u3002","\u539F\u6765\u6BCF\u5EA7\u5C71\u90FD\u6709\u81EA\u5DF1\u7684\u58F0\u97F3\u3002\u8FD9\u7247\u6D77\u4E0A\uFF0C\u4E00\u5E74\u53EA\u5408\u5531\u4E00\u6B21\u3002"],Ss=new Set;try{Ss=new Set(JSON.parse(localStorage.getItem(Y0)||"[]"))}catch{}Z0=[[48,6,6,"\u9E7F\u89D2\u73CA\u745A"],[141,-7,6.4,"\u91D1\u85FB\u6797"],[265,0,7.4,"\u5CE1\u8C37\u56DE\u97F3"],[363,-8,-2.5,"\u5FAE\u5149\u6C34\u6BCD"],[528,5,2.4,"\u6D04\u6E38\u4E4B\u6B4C"]];Ho=Ta?"\u70B9\u300C\u547C\u5524\u300D":"\u6309 F ",As="";vs=pe(),Ph=pe();I3=["01\u3000\u65E5\u7167\u6D45\u6D77","02\u3000\u56DE\u65CB\u6E7E","03\u3000\u53CC\u5C94\u5CE1","04\u3000\u65E0\u5149\u6D77\u6C9F","05\u3000\u6696\u6D41\u5165\u53E3"],P3=["\u5411\u524D\uFF0C\u5524\u9192\u6C89\u7761\u7684\u6D77\u5E8A","\u671B\u5411\u5347\u8D77\u7684\u73CA\u745A\u6797","\u9760\u8FD1\u5E7C\u9CD0\uFF0C\u53D1\u51FA\u7B2C\u4E00\u58F0\u547C\u5524","\u8DDF\u4E0A\u5E7C\u9CD0\uFF0C\u501F\u6D41\u7A7F\u8FC7\u6DA1\u6D41","\u8D8A\u8FC7\u91D1\u85FB\u6797\u7684\u7B2C\u4E8C\u9053\u6DA1\u6D41","\u5411\u4E0A\u501F\u6D41\uFF0C\u7A7F\u8FC7\u6700\u540E\u4E00\u9053\u6DA1\u6D41","\u5728\u5CE1\u8C37\u5206\u5F00\u524D\u9009\u62E9\u4E00\u6761\u8DEF","\u7A7F\u8FC7\u7B2C\u4E00\u5EA7\u6D77\u8680\u62F1","\u7529\u5F00\u6697\u6D41\uFF0C\u7A7F\u8FC7\u7B2C\u4E8C\u5EA7\u62F1","\u547C\u5524\u540C\u4F34\uFF0C\u8FDB\u5165\u6DF1\u6C34","\u6F5C\u5165\u6D77\u6C9F\uFF0C\u5BFB\u627E\u5931\u6563\u7684\u65CF\u7FA4","\u627E\u5230\u7B2C\u4E00\u76CF\u4F1A\u56DE\u5E94\u7684\u6C34\u6BCD","\u5524\u4EAE\u7B2C\u4E8C\u76CF\u56DE\u97F3\u6C34\u6BCD","\u627E\u5230\u6700\u540E\u4E00\u76CF\u56DE\u97F3\u6C34\u6BCD","\u542C\u89C1\u4E86\u5417\uFF1F\u56DE\u5E94\u5B83\u7684\u547C\u5524","\u8DDF\u5B83\u4E00\u8D77\u56DE\u5230\u4EAE\u6C34","\u5411\u8FDC\u5904\u7684\u7FA4\u5C71\u9053\u522B","\u6E38\u5411\u6696\u6D41"];Rh(et("playfield")).then(i=>{St=i,S3(),Es=M3(),Fh(),vh(),requestAnimationFrame($0)}).catch(i=>{window.tide.fail(i)})});function k3(i){let e=[];function t(h,d,f,p,b,_=1,m=1,M=1,x=0){h.scale(_,m,M),h.rotateZ(x),h.translate(d,f,p),h.index&&(h=h.toNonIndexed()),h.deleteAttribute("uv");let y=new Float32Array(h.attributes.position.count*4),T=new rt(F3[b]);for(let E=0;E<y.length;E+=4)y[E]=T.r,y[E+1]=T.g,y[E+2]=T.b,y[E+3]=U3[b];h.setAttribute("dye",new Dt(y,4)),e.push(h)}function n(h,d,f,p,b=0,_=0){t(new Bi(h,d,7,40),b,_,f,p)}function r(h,d,f,p,b,_,m,M=0){t(new ei(1,18,10),h,d,f,m,p,b,_,M)}function s(h,d,f,p,b,_,m,M){let x=new oa;x.moveTo(-1+.22,-1),x.lineTo(.74,-1),x.lineTo(1,-.6),x.lineTo(1,.67),x.lineTo(.71,1),x.lineTo(-.79,1),x.lineTo(-1,.72),x.lineTo(-1,-.64),x.closePath();let T=new vo(x,{depth:1,bevelSegments:2,bevelSize:.073,bevelThickness:.09,steps:1});t(T,h,d,f,M,p,b,_,m)}function a(h,d,f,p,b=0,_=0){t(new Fn(h,h,f,28).rotateX(at/2),b,_,d,p)}function o(h,d,f=0){for(let p=0;p<h;p++){let b=p*at*2/h+f;d(Me(b),ie(b),b,p)}}let l=i==="ark",c=i==="pearl"||i==="gate"?5:i==="seal"||i==="vault"?7:i==="shade"?8:4;if(i==="gate")n(1,.026,0,5),n(1.086,.011,0,6),o(8,(h,d,f,p)=>{s(h,d,0,.059,.153,.035,f,2),r(1.04*h,1.04*d,.035,.062,.067,.046,5)});else if(i==="pearl")r(0,0,0,.35,.43,.35,5),n(.54,.033,0,6),o(3,(h,d,f)=>s(.43*h,.43*d,0,.14,.061,.1,f,3));else if(i==="mine")r(0,0,0,.57,.57,.56,1),n(.536,.037,.15,2),o(10,(h,d,f,p)=>{let b=p%2?.21:.27;t(new ts(.123,b*2,7),.68*h,.68*d,.02,2,1,1,1,f-at/2),r(.858*h,.858*d,.04,.044,.04,.039,4)}),n(.24,.039,.526,4),r(0,0,.48,.167,.167,.14,4);else{let h=i==="seal"||i==="vault"||i==="iris",d=h?.59:.68;r(0,0,-.12,d,d*.94,.64,1),a(.432,.41,.159,0),n(.488,.065,.36,2),n(.47,.021,.46,3),n(.319,.044,.49,c),r(0,0,.501,.247,.247,.116,c),r(-.072,.076,.607,.053,.037,.024,6),o(12,(f,p,b,_)=>{s(.554*f,.554*p,.069,.111,.097,.19,b,_%3===0?2:1),r(f*.423,p*.423,.459,.023,.023,.021,6),_%2===0&&s(f*.367,p*.367,.505,.042,.011,.018,b,6)}),h?(o(3,(f,p,b)=>{s(.67*f,.67*p,.04,.236,.147,.243,b,2),s(.699*f,.699*p,.292,.171,.112,.038,b,1),s(.741*f,.741*p,.335,.082,.018,.02,b,c)},at*.5),i==="vault"&&n(.748,.027,-.19,5)):(o(l?8:3,(f,p,b,_)=>{let m=l?.59:.36,M=l?1.23:.83;s(.76*f,.76*p,-.23,.291,.171,.27,b,1),r(M*f,M*p,-.21,m,.244,.391,_%2===0?2:3,b);let x=M+.074;if(s(x*f,x*p,.069,m*.64,.111,.086,b,0),s(x*f,x*p,.171,m*.52,.024,.04,b,c),a(.19,-.153,.57,1,f*(M+m*.85),p*(M+m*.85)),n(.168,.023,.139,2,f*(M+m*.85),p*(M+m*.85)),n(.114,.016,.148,c,f*(M+m*.85),p*(M+m*.85)),l){let y=_%2?1:-1;for(let T=0;T<5;T++){let E=b+.047*y*T*T,D=1.62+T*.106;s(Me(E)*D,ie(E)*D,-.25-T*.105,.217-T*.021,.139,.187,E,T%2?2:1),s(Me(E)*D,ie(E)*D,-.041-T*.105,.086,.066,.024,E,c)}}},-at/2),l&&(n(1.14,.053,-.38,6),n(1.85,.069,-.45,1),n(1.92,.032,-.45,4)))}let u=bs(e);for(let h of e)h.dispose();return u}function N3(){return new xt({uniforms:{...De,charge:{value:0},blow:{value:0},veil:{value:0}},side:Kt,vertexShader:bn+`
 attribute vec4 dye;
 void main(){
  col=dye.rgb;lit=dye.a;coord=position;chart=uv;blink=0.;
  p=(modelMatrix*vec4(position,1.)).xyz;
  N=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:bn+ui+`
 uniform float charge,blow,veil;
 void main(){
   vec3 n=normalize(N),eye=normalize(cameraPosition-p);
   if(dot(n,eye)<0.)n=-n;
   vec3 sun=normalize(vec3(-.72,.91,.26));
   float rim=pow(1.-max(.0,dot(eye,n)),3.);
   float d=max(0.,dot(sun,n));
   float gloss=pow(max(0.,dot(n,normalize(sun+eye))),27.);
   vec2 st=coord.xy+coord.z*vec2(.21,.41);
   vec4 wear=texture2D(mapN,st*.69);
   float motes=texture2D(mapN,p.xz*.098+p.y*.053+time*.012).g;
   vec3 dye=pow(col,vec3(.46));
   vec3 c=dye*vec3(.76,.91,1.)*(.36+.64*d+.36*motes)*(.6+.52*wear.r+.22*wear.a);
   c+=vec3(.58,.89,.98)*(.47*rim+.74*gloss);
   c+=vec3(.48,.19,.06)*pow(max(.0,dot(n,normalize(vec3(.6,-.1,.3)))),4.);
   vec3 lamp=mix(dye,vec3(.11,.61,.95),veil);
   c=mix(c,lamp*(1.11+.27*sin(time*4.+coord.x*9.)+charge*.92)+vec3(.41,.27,.1)*gloss,lit);
   c=mix(c,vec3(.91,1.,1.),blow*.86);
   c+=lamp*lit*.36*charge;
   gl_FragColor=vec4(haze(c,p,.72),1.);
 }`})}function e_(i){let e={},t={},n=[],r=i.fx.cloud,s=T=>{e[T]||(e[T]=k3(T),t[T]=[]);let E=t[T].pop();return E||(E=new Et(e[T],N3()),i.scene.add(E)),n.push([E,T]),E.visible=!0,E},a=3500,o=new Float32Array(a*6),l=new Float32Array(a*6),c=new dt;c.setAttribute("position",new Dt(o,3).setUsage(hi)),c.setAttribute("color",new Dt(l,3).setUsage(hi));let u=new es(c,new xt({transparent:!0,depthWrite:!1,blending:oi,vertexColors:!0,vertexShader:"varying vec3 c;void main(){c=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"}));u.frustumCulled=!1,u.renderOrder=8,i.scene.add(u);let h=0;function d(T,E,D,C=1){if(!(h>=o.length)){o[h]=T.x,o[h+1]=T.y,o[h+2]=T.z,o[h+3]=E.x,o[h+4]=E.y,o[h+5]=E.z;for(let S=0;S<6;S++)l[h+S]=D[S%3]*C;h+=6}}let f=[1,.36,.08],p=[.22,.9,1],b=[1,.14,.081],_=[],m=[];function M(T,E=0,D=35){for(let C=0;C<D;C++){let S=pe(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(1+Math.random()*6);m.push({p:T.clone(),vel:S,age:0,life:.24+Math.random()*.66,c:E===1?p:E===2?b:f})}}function x(T,E,D=0){_.push({start:T.clone(),end:E.clone(),age:0,type:D})}function y(T,E,D,C){for(let[w,B]of n)w.visible=!1,t[B].push(w);n.length=h=0;let S=[],v=T.nextRing();for(let w of T.targets){if(w.dead||w.p.z<E.position.z-48)continue;let B=s(w.kind);if(B.position.copy(w.p),B.scale.setScalar(w.radius),B.rotation.set(.13*ie(D*1.4+w.seed),.18*Me(D*1.7+w.seed),w.spin*D+w.seed),B.material.uniforms.blow.value=Ue(w.flash*9,0,1),B.material.uniforms.charge.value=w.warn>0?1:0,B.material.uniforms.veil.value=w.shield?1:0,w.kind==="seal"&&S.push(w.p),w.kind==="gate"||w.kind==="pearl"){B.rotation.set(0,0,D*.68+w.seed);let O=1.12*(1-Ue((Math.abs(i.ray.position.z-w.p.z)-1.18)/2,0,1));if(B.scale.setScalar(w.radius+O),r.add(w.p.x,w.p.y,w.p.z,w.radius*2.23,.22,.16,1,.85),w.net&&w===v){let F=w.p,I=B.scale.x*1.06,R=9.7,L=Ue((21-(T.state.pos.z-F.z))/6,0,1);for(let g=-14;g<=14;g++){let ne=g*.68,$=Math.sqrt(Math.max(0,I*I-ne*ne));for(let J of[-1,1]){let W=(H,Z)=>pe(F.x+H*.87-Z*.493,F.y+H*.493+Z*.87,F.z);for(let H=0;H<2;H++){let Z=H?W(ne,J*$):W(J*$,ne),K=H?W(ne,J*R):W(J*R,ne);d(Z,K,b,L*(.66+.22*Me(g+D*4))),$>0&&r.add(...Z.toArray(),.39,.81*L,1,.12,.08)}}}}continue}let U=w.warn>0,k=w.p;if(r.add(k.x,k.y,k.z+.54*w.radius,(U?3.32:1.77)*w.radius,U?.83:.58,...w.shield?p:U?b:f),w.shield)for(let O=0;O<48;O++){let F=O*at/24+D*.21,I=w.radius*.83,R=L=>pe(k.x+I*Me(L),k.y+I*ie(L),k.z+.68*w.radius);d(R(F),R(F+.114),p,.67)}if(w.warn>0&&w.mark){let O=1-w.warn/w.warning,F=w.mark,I=pe().lerpVectors(w.p,F,.02),R=pe().lerpVectors(w.p,F,1);for(let L=0;L<38;L+=2){let g=(L+D*5%1)/38;d(pe().lerpVectors(I,R,g),pe().lerpVectors(I,R,g+.034),b,.43+.42*O)}if(w.laser&&w.warn<.29)for(let L=0;L<9;L++){let g=.046*L-.2;d(I.clone().add(pe(g,0,0)),R.clone().add(pe(g,0,0)),b,.86)}}}if(S.length){let w=i.ray.position;for(let B of S){let U=B.y-w.y;for(let k=-4;k<=4;k++){let O=w.clone().add(pe(.34*k,-.28+.127*ie(k+D),k*.078)),F=pe().lerpVectors(B,O,.56);F.y-=.122+.1*ie(k*.61+D*3),d(B,F,f,.44),d(F,O,f,.56)}for(let k=0;k<2;k++)d(B,w.clone().add(pe(k?.12:-.12,U*.16,0)),f,.88)}if(S.length>1)for(let B=0;B<S.length;B++){let U=S[B],k=S[(B+1)%S.length];for(let O=0;O<28;O++){let F=O/28,I=pe().lerpVectors(U,k,F),R=pe().lerpVectors(U,k,F+.024);d(I,R,f,.67)}}}for(let w=_.length-1;w>=0;w--){let B=_[w],U=B.type===2?b:p,k=1-B.age/.157,O=pe().lerpVectors(B.start,B.end,Ue(B.age*6,0,1));for(let I=-3;I<=3;I++)d(O.clone().add(pe(.018*I,.008*I,0)),B.end,U,k*(I===0?1:.38));let F=pe().lerpVectors(B.start,B.end,Ue(.55+B.age*7,0,1));r.add(...F.toArray(),1.5,k,...U),(B.age+=C)>.156&&_.splice(w,1)}for(let w=m.length-1;w>=0;w--){let B=m[w],U=1-B.age/B.life,k=B.p.clone().addScaledVector(B.vel,.043);d(B.p,k,B.c,U),r.add(B.p.x,B.p.y,B.p.z,.117+.32*U,U,...B.c),B.p.addScaledVector(B.vel,C),B.vel.multiplyScalar(Math.exp(-C*2.2)),(B.age+=C)>=B.life&&m.splice(w,1)}for(let w of T.bullets){let B=w.p,U=B.clone().addScaledVector(w.vel,-.057);d(B,U,b,.92),r.add(...B.toArray(),1.59,.96,1,.118,.012),r.add(...B.toArray(),.389,1,1,.77,.49)}if(T.pulse>0){let w=1-T.pulse/.79,B=T.origin;for(let U=0;U<84;U++){let k=U*at/42;for(let O of[-1,1]){let F=R=>pe(B.x+Me(R)*w*10,B.y+ie(R)*w*7.9,B.z-w*(15+3*O*Me(2*R))),I=F(k);d(I,F(k+.076),p,(1-w)*.91),U%3===0&&r.add(...I.toArray(),1.19,.43*(1-w),...p)}}}c.setDrawRange(0,h/3);for(let w of Object.values(c.attributes))w.needsUpdate=!0}return{paint:y,bolt:x,burst:M,reset(){m.length=_.length=0}}}var F3,U3,t_=Tt(()=>{on();Cf();Jt();F3=[529952,2505542,11757876,11914694,16739894,6618086,15717537,15903303,12154351],U3=[0,0,0,0,1,1,0,1,1]});function Hf(i){let e=z3[i].join(""),t=n=>Array.from(e,(r,s)=>r===n?s:-1).filter(r=>r>=0);return{pilot:e.indexOf("@"),blocks:t("$"),holes:t("*"),walls:t("#")}}function Wf(i,e){let t=i.pilot,n=t+e,r=n+e,s=(o,l)=>l<0||l>41||Math.abs(o%7-l%7)>1||i.walls.includes(l);if(s(t,n))return;let a=i.blocks;if(a.includes(n)){if(s(n,r)||a.includes(r))return;a=a.map(o=>o===n?r:o)}return{...i,pilot:n,blocks:a}}function n_(i){let e=[[i,[]]],t=new Set;for(let n=0;n<e.length&&n<125e3;n++){let[r,s]=e[n];if(jf(r))return s;for(let a of O3){let o=Wf(r,a);if(!o)continue;let l=o.blocks.slice().sort((c,u)=>c-u).reduce((c,u)=>c*42+u,o.pilot);if(!t.has(l)){if(t.add(l),o.blocks!==r.blocks){let c=r.pilot+2*a,u=h=>o.walls.includes(h)||h<0||h>41||Math.abs(c%7-h%7)>1;if(!o.holes.includes(c)&&(u(c-1)||u(c+1))&&(u(c-7)||u(c+7)))continue}e.push([o,s.concat(a)])}}}}var z3,O3,jf,i_=Tt(()=>{z3=[[".......","..#..*.",".......","...$...","...@.#.","......."],[".......",".*...*.","..#.#..","..$.$..","...@...","......."],[".....#.",".#..*..","..$....",".#..$..",".*..#..","...@..."],["..*....",".##..*.","....$..",".$.#...","....#..","....@.."],["...*...",".#...*.","..$.$..","*....##","..$....",".....@."],["...#...",".#...*.","..$....","....$#.",".*.#...",".....@."],["*...#..","..$..*.","...#...","..$.$..",".#.....","..@..*."],[".*..#..","...$..*",".#..$..","...#...","..$....",".*...@."]];O3=[-7,1,7,-1];jf=i=>i.blocks.every(e=>i.holes.includes(e))});var Ki,qf,Nh,Uh,SE,kh,Yo,Rs,B3,a_,bt,jn,r_,s_,Ji,Ko,G3,Ca,V3,zh,Jo=Tt(()=>{Jt();i_();({sin:Ki,cos:qf,hypot:Nh,abs:Uh,PI:SE,min:kh,max:Yo,atan2:Rs,round:B3,floor:a_}=Math),bt=(i=0,e=0)=>({x:i,y:e}),jn=(i,e)=>Nh(i.x-e.x,i.y-e.y),r_=(i,e)=>Rs(Ki(e-i),qf(e-i)),s_=i=>i%2===0?1:-1,Ji=[{place:"\u7EEF\u73CA\u80B2\u573A",boss:"\u7EEF\u51A0\u72EE\u9C89",gate:1,phases:5,last:4,type:"\u62A4\u9001 \xB7 \u5F15\u8BF1",seal:"\u73CA\u679D",story:"\u62D6\u7F51\u60CA\u6563\u4E86\u9C7C\u82D7\u3002\u5E7C\u9CD0\u627E\u5230\u4E86\u51E0\u5904\u8FD8\u5728\u53D1\u5149\u7684\u73CA\u745A\u5DE2\uFF0C\u53EF\u9886\u8DEF\u7684\u9C7C\u90FD\u4E0D\u89C1\u4E86\u3002",brief:"\u9760\u8FD1\u91D1\u8272\u9C7C\u7FA4\uFF0C\u5B83\u4EEC\u4F1A\u8DDF\u7740\u4F60\u3002\u628A\u5B83\u4EEC\u5E26\u8FDB\u9752\u8272\u73CA\u745A\u5DE2\u3002\u7559\u5FC3\u6E38\u52A8\u7684\u523A\u7403\uFF0C\u51B2\u523A\u53EF\u4EE5\u7A7F\u8FC7\u5371\u9669\u533A\u3002",clash:"\u72EE\u9C89\u53EA\u76EF\u7740\u4F60\u3002\u6E38\u5230\u7F51\u7B3C\u540E\u9762\uFF0C\u7B49\u7EA2\u7EBF\u9501\u6B7B\u518D\u95EA\u5F00\uFF0C\u8BA9\u5B83\u81EA\u5DF1\u649E\u788E\u56DB\u5EA7\u7F51\u7B3C\u3002",end:"\u9C7C\u82D7\u4ECE\u7F51\u7B3C\u91CC\u6D8C\u4E86\u51FA\u6765\u3002\u72EE\u9C89\u6536\u8D77\u957F\u523A\uFF0C\u7ED9\u5E7C\u9CD0\u8BA9\u51FA\u4E00\u6761\u6C34\u9053\u3002"},{place:"\u9E23\u6676\u51B0\u7A79",boss:"\u6781\u5149\u6C34\u6BCD",gate:3,phases:8,last:4,type:"\u89C2\u5BDF \xB7 \u56DE\u58F0",seal:"\u51B0\u6676",story:"\u51B0\u4E0B\u85CF\u7740\u4E00\u6761\u7528\u58F0\u97F3\u6253\u5F00\u7684\u822A\u9053\u3002\u5E7C\u9CD0\u6572\u54CD\u7B2C\u4E00\u7C07\u51B0\u6676\uFF0C\u8FDC\u5904\u54CD\u8D77\u4E86\u56DE\u5E94\u3002",brief:"\u8BB0\u4F4F\u51B0\u6676\u4F9D\u6B21\u4EAE\u8D77\u7684\u7F16\u53F7\uFF0C\u518D\u6309\u987A\u5E8F\u6E38\u5230\u5B83\u4EEC\u4E0A\u9762\u3002\u53EF\u4EE5\u53CD\u590D\u91CD\u542C\uFF0C\u4E5F\u53EF\u4EE5\u8BF7\u6C42\u4E0B\u4E00\u6B65\u63D0\u793A\u3002",clash:"\u6781\u5149\u6C34\u6BCD\u628A\u56DE\u58F0\u6298\u4E86\u56DE\u6765\u3002\u4ECE\u6700\u540E\u4EAE\u8D77\u7684\u51B0\u6676\u5F00\u59CB\uFF0C\u5012\u7740\u6E38\u5B8C\u6BCF\u6BB5\u56DE\u58F0\u3002",end:"\u51B0\u58C1\u88C2\u5F00\u4E00\u9053\u94F6\u8272\u7684\u7F1D\uFF0C\u56DB\u9053\u56DE\u58F0\u5408\u6210\u4E86\u6210\u5E74\u5C7F\u9CD0\u7684\u547C\u5524\u3002"},{place:"\u96FE\u6C89\u8239\u575E",boss:"\u5B88\u706F\u9B9F\u9C47",gate:4,phases:5,last:4,type:"\u6F5C\u884C \xB7 \u6253\u635E",seal:"\u8239\u949F",story:"\u6253\u635E\u8239\u5728\u8FD9\u7247\u6697\u7901\u7559\u4E0B\u4E86\u65E7\u822A\u6807\u3002\u627E\u56DE\u822A\u6807\u7684\u94DC\u82AF\uFF0C\u624D\u80FD\u70B9\u4EAE\u901A\u5F80\u6DF1\u6D77\u7684\u822A\u7EBF\u3002",brief:"\u6E38\u8FDB\u91D1\u5708\u540E\u505C\u4F4F\u6253\u635E\u3002\u63A2\u706F\u626B\u8FC7\u6765\u65F6\u677E\u5F00\u65B9\u5411\u952E\u5C4F\u606F\uFF0C\u6216\u85CF\u8FDB\u9752\u8272\u6D77\u8349\u3002\u5149\u4E0B\u79FB\u52A8\u4F1A\u589E\u52A0\u8B66\u6212\u3002",clash:"\u5B88\u706F\u9B9F\u9C47\u6B63\u5728\u641C\u5BFB\u54CD\u58F0\u3002\u8D34\u8FD1\u56DB\u76CF\u951A\u706F\uFF0C\u9759\u6B62\u62C6\u9664\u3002\u5149\u91CC\u79FB\u52A8\u592A\u4E45\uFF0C\u5B83\u5C31\u4F1A\u6251\u8FC7\u6765\u3002",end:"\u6700\u540E\u4E00\u76CF\u951A\u706F\u7184\u706D\uFF0C\u9B9F\u9C47\u4E0D\u518D\u8FFD\u9010\u5012\u5F71\u3002\u8239\u949F\u91CD\u65B0\u6307\u5411\u6D77\u6C9F\u3002"},{place:"\u7194\u810A\u65AD\u5C42",boss:"\u7384\u6B66\u5DE8\u87AF",gate:5,phases:8,last:5,type:"\u63A8\u77F3 \xB7 \u6CC4\u538B",seal:"\u7384\u6B66",story:"\u6D77\u5E8A\u4E0B\u7684\u5CA9\u6D46\u9876\u5F00\u4E86\u70ED\u6CC9\u3002\u628A\u84DD\u8272\u51B7\u5CA9\u63A8\u5230\u6A59\u8272\u55B7\u53E3\u4E0A\uFF0C\u7ED9\u65B0\u751F\u7684\u73CA\u745A\u7559\u4E00\u7247\u51C9\u6C34\u3002",brief:"\u65B9\u5411\u952E\u6BCF\u6B21\u79FB\u52A8\u4E00\u683C\uFF0C\u9876\u4F4F\u51B7\u5CA9\u5373\u53EF\u63A8\u52A8\u3002\u77F3\u5934\u53EA\u80FD\u63A8\uFF0C\u4E0D\u80FD\u62C9\u3002\u652F\u6301\u64A4\u9500\u3001\u91CD\u7F6E\u4E0E\u5355\u6B65\u63D0\u793A\u3002",clash:"\u5DE8\u87AF\u6B63\u5728\u6572\u788E\u6D77\u5E8A\u3002\u518D\u5C01\u4F4F\u4E09\u7EC4\u55B7\u53E3\u3002\u7EA2\u5708\u843D\u4E0B\u524D\u79FB\u5F00\u6216\u95EA\u907F\uFF0C\u5DF2\u63A8\u597D\u7684\u77F3\u5934\u4E0D\u4F1A\u88AB\u9707\u6563\u3002",end:"\u84B8\u6C7D\u6563\u5F00\uFF0C\u5DE8\u87AF\u4ECE\u707C\u70ED\u7684\u7532\u58F3\u4E0B\u8131\u8EAB\u3002\u4E00\u6761\u5411\u4E0A\u7684\u6025\u6D41\u6258\u8D77\u4E86\u4F60\u4EEC\u3002"},{place:"\u9010\u96F7\u6D0B\u6D41",boss:"\u82CD\u96F7\u6D77\u86C7",gate:7,phases:6,last:3,type:"\u9A91\u9CD0 \xB7 \u7ADE\u901F",seal:"\u96F7\u9CDE",story:"\u6700\u540E\u4E09\u6761\u9501\u94FE\u62F4\u5728\u6D77\u86C7\u80CC\u4E0A\u3002\u8DB4\u7A33\uFF0C\u5E7C\u9CD0\u8981\u501F\u8FD9\u91CC\u7684\u9AD8\u901F\u6D0B\u6D41\u8FFD\u4E0A\u5B83\u3002",brief:"\u6A2A\u5411\u64CD\u63A7\u5E7C\u9CD0\uFF0C\u9006\u7740\u4FA7\u6D41\u7A7F\u8FC7\u91D1\u8272\u822A\u6807\u3002\u524D\u63A8\u52A0\u901F\uFF0C\u540E\u62C9\u51CF\u901F\u3002\u8EB2\u5F00\u6F29\u6DA1\uFF0C\u6BCF\u6BB5\u8FBE\u6807\u540E\u8FDB\u5165\u4E0B\u4E00\u6BB5\u3002",clash:"\u8FFD\u4E0A\u6D77\u86C7\uFF0C\u6536\u96C6\u822A\u6807\u7ED9\u9501\u94FE\u5145\u80FD\u3002\u51B2\u8FC7\u7EC8\u70B9\u65F6\u81EA\u52A8\u89E3\u5F00\u4E00\u6761\u3002\u7535\u5899\u53EA\u6709\u91D1\u8272\u822A\u6807\u5904\u7559\u6709\u7F3A\u53E3\u3002",end:"\u6D77\u86C7\u7529\u6389\u6700\u540E\u4E00\u6761\u9501\u94FE\u3002\u4E94\u679A\u6F6E\u5370\u540C\u65F6\u53D1\u4EAE\uFF0C\u8FDC\u65B9\u53EA\u5269\u6355\u635E\u6BCD\u8230\u3002"}],Ko=i=>bt((i%7-3)*2.09,(2.5-a_(i/7))*2.09),G3=[bt(-7.7,1.7),bt(-3.3,-3.7),bt(3.3,-3.7),bt(7.7,1.7)],Ca=["#8dffec","#ffce79","#eaacff","#a6cdff"],V3=[["\u6D77\u8475\u6447\u7BEE","\u6591\u6593\u7901\u76D8","\u8D64\u679D\u8FF7\u6E7E","\u80B2\u5E7C\u6696\u6D41","\u649E\u7834\u7F51\u7B3C"],["\u521D\u9E23","\u6298\u5149\u957F\u5ECA","\u6D6E\u51B0\u5927\u5385","\u6F6E\u58F0\u7BA1\u98CE\u7434","\u955C\u4E2D\u5E94\u7B54","\u5BD2\u661F\u98A4\u97F3","\u53CC\u91CD\u5012\u5F71","\u6700\u540E\u7684\u56DE\u58F0"],["\u9508\u951A\u6E7E","\u503E\u8986\u7684\u8239\u8179","\u8D70\u79C1\u822A\u9053","\u9057\u5FD8\u7684\u706F\u5854","\u7184\u706D\u951A\u706F"],["\u7B2C\u4E00\u5757\u51B7\u5CA9","\u53CC\u751F\u6CC9","\u88C2\u9699","\u65AD\u6865","\u6CB8\u6C34\u6C60","\u5DE6\u87AF","\u53F3\u87AF","\u7532\u58F3\u4E4B\u4E0B"],["\u8DC3\u6D6A","\u9006\u98CE\u6E7E","\u6DA1\u773C","\u8FFD\u5C3E","\u65AD\u96F7","\u6700\u540E\u7684\u9501\u94FE"]],zh=class{constructor(e){this.g=e;let t=e.run;this.id=t.sea,this.def=Ji[this.id],this.part=t.part,this.name=V3[this.id][this.part],this.boss=this.part>=this.def.last,this.p=bt(0,-3.5),this.dir=0,this.v=bt(),this.cam=0,this.t=0,this.cool=0,this.dash=0,this.shield=1.3,this.focus=0,this.flash=0,this.charge=0,this.count=0,this.required=1,this.strike=0,this.pulse=0,this.hintTime=0,this.hintText="",this.wait=0,this.won=!1,this.shots=[],this.beast=bt(0,6),this.beast.angle=0,this.extra=[],this.goals=[],this.hazards=[],this.bounds=[-5.75,5.75];let n=this.part;if(this.id===0){if(this.boss)this.goals=[bt(-6.8,1),bt(6.8,1),bt(-4,-3.5),bt(4,-3.5)],this.beast=bt(0,6.7),this.origin=bt(0,6.7),this.attackTime=0;else{let r=[2,3,3,4][n];for(let s=0;s<r;s++){let a=s_(s+n)*6.9;this.goals.push({...bt(a,3+s*22),home:bt(-a*.95,14+s*22)});for(let o=0;o<=n;o++)this.hazards.push({...bt(0,6+s*22+o*3.15),seed:s*1.6+o*1.95})}this.bounds[1]=this.goals.at(-1).home.y+4}this.required=this.goals.length}else if(this.id===1){this.goals=G3.map(o=>({...o})),this.p=bt(0,0);let r=[3,4,5,6,3,4,5,6][n],s=-1;this.sequence=[];let a=(e.run.chartSeed||1789)+n*1291;for(let o=0;o<r;o++){a=Math.imul(a,1664525)+1013904223>>>0;let l=(a>>>13)%4;l===s&&(l=(l+1+a%3)%4),this.sequence.push(l),s=l}if(this.answer=this.boss?this.sequence.slice().reverse():this.sequence.slice(),n>=2){let o=n%4;this.goals=this.goals.map((l,c)=>this.goals[(c+o)%4])}this.required=r,this.replay(),this.beast=bt(0,5.2)}else if(this.id===2){if(this.boss)this.goals=[bt(-7.8,3.1),bt(7.8,3.1),bt(-6.7,-4),bt(6.7,-4)],this.beast=bt(0,5.8),this.hazards=[{...this.beast,reach:18}],this.extra=[bt(-3,0),bt(3,.6)];else{for(let r=0;r<3+(n>=2?1:0);r++){let s=s_(r+n);this.goals.push(bt(s*7.5,7+r*22)),this.hazards.push({...bt(-s*8.8,13+r*22),reach:20,seed:r*2.08}),this.extra.push(bt(s*1.4,1+r*22)),n>1&&this.hazards.push({...bt(s*9.5,19+r*22),reach:15,seed:r*3.7})}this.bounds[1]=this.goals.at(-1).y+5}this.required=this.goals.length,this.scare=0}else if(this.id===3)this.board=Hf(n),this.undo=[],this.p=Ko(this.board.pilot),this.lastKey=0,this.repeat=0,this.required=this.board.holes.length,this.hitIn=5.2,this.beast=bt(0,9.5);else{this.speed=9,this.p=bt(0,0),this.splits=0;let r=[14,17,20,15,17,20][n];this.required=Math.ceil(r*[.5,.58,.61,.58,.64,.69][n]);for(let s=0;s<r;s++){let a=6.45*Ki(.99*s+n*.73)*(.85+.15*qf(.74*s+n));this.goals.push({x:a,y:24+s*18}),s>0&&this.hazards.push(bt(Ue(-a*.68+3.7*Ki(s*2.13),-8,8),16+s*18))}this.finish=this.goals.at(-1).y+8}}message(e,t=1.35){this.g.tell(e,t)}fx(e,t=!0){this.shots.push({x:e.x,y:e.y,t:this.t,ok:t}),this.g.sound(t?"ring":"alert",e.x*.066)}success(e){e.done=!0,this.fx(e),this.count++,this.g.run.points+=120}hurt(){this.shield>0||this.dash>0||this.won||(this.shield=1.6,this.flash=.51,this.fx(this.p,!1),this.g.sound("hurt"),this.g.run.hurt++,--this.g.run.hp<=0&&(this.g.run.hp=0,this.g.mode="dead",this.g.ui.end(!1)))}replay(){this.echo=-.6,this.lit=-1,this.was=-1}tick(e,t){let n=this.g,r=n.run;r.time+=e,this.t+=e,n.duration-=e,this.shots=this.shots.filter(s=>this.t-s.t<.84);for(let s of["cool","dash","shield","flash","hintTime","pulse","strike"])this[s]=Yo(0,this[s]-e);if(!this.won)t.dash&&this.cool<=0&&(this.cool=1.47,this.shield=Yo(this.shield,.48),this.dash=.24,this.burst=bt(t.x,t.y),n.sound("dash")),this.id!==3&&this.id!==4&&this.swim(e,t),this.id===0&&this.nursery(e,t),this.id===1&&this.echoes(e,t),this.id===2&&this.stealth(e,t),this.id===3&&this.boulders(e,t),this.id===4&&this.race(e,t),this.count>=this.required&&!this.won&&n.mode!=="dead"&&(this.id!==4||this.p.y>=this.finish)&&(this.won=!0,this.wait=1.45,this.finishStep());else if((this.wait-=e)<=0){n.nextSeaStep(this);return}t.dash=t.sonar=t.ult=!1,n.hurt=this.flash,n.state.boost=this.dash>0?1:this.id===4?.79:.26,n.state.id=this.id===2?13:5,n.state.bond=!0,n.audio.tick(e,n.state),n.seaView.draw(this,e)}finishStep(){let e=this.g,t=e.run;e.sound("release"),t.points+=this.boss?820:380,t.hp=kh(t.life,t.hp+1),this.flash=0,this.message(this.part===this.def.phases-1?"\u83B7\u5F97\u6F6E\u5370\u3000\xB7\u3000"+this.def.seal:"\u901A\u8FC7\u3000\xB7\u3000"+this.name,1.45),this.part===this.def.phases-1&&e.audio.play("reply",.59)}swim(e,t){let n=this.p,r=this.dash>0?13:this.id===2?4.48:this.id===1?5.84:5.08,s=t.x,a=t.y;this.dash>0&&(s=this.burst.x,a=this.burst.y);let o=1-Math.exp(-e*15);this.v.x=Xe(this.v.x,s*r,o),this.v.y=Xe(this.v.y,a*r,o),n.x=Ue(n.x+this.v.x*e,-10.65,10.65),n.y=Ue(n.y+this.v.y*e,...this.bounds),(s||a)&&(this.dir+=r_(this.dir,Rs(s,a))*kh(1,e*12)),this.bounds[1]>9&&(this.cam=Xe(this.cam,n.y+2.3,1-Math.exp(-e*6.7)))}nursery(e,t){let n=this.p;if(this.boss){let r=this.beast;this.attackTime+=e;let s=this.attackTime;if(s<2.74)r.x=8*Ki(.9*this.t),r.y=7.6,this.origin=bt(r.x,r.y),this.mark=bt(n.x,n.y);else if(s<3.48)this.held||(this.held=!0,this.g.sound("alert"));else if(s<4.48){let a=this.origin,o=this.mark,l=Nh(o.x-a.x,o.y-a.y)||1,c=kh(21,(s-3.48)*23);r.x=a.x+(o.x-a.x)*c/l,r.y=a.y+(o.y-a.y)*c/l;for(let u of this.goals)if(!u.done&&jn(r,u)<2.08){this.success(u),this.g.run.saved++,this.g.sound("break"),this.strike=1.1,this.attackTime=4.48,this.back=bt(r.x,r.y);break}!this.strike&&jn(n,r)<2&&this.hurt(),this.back=bt(r.x,r.y)}else{let a=Ue((s-4.48)/1.5,0,1);r.x=Xe(this.back.x,8*Ki(.9*this.t),a),r.y=Xe(this.back.y,7.6,a),a>=1&&(this.attackTime=0,this.held=!1)}r.angle=s<4.48?Rs(this.mark.x-this.origin.x,this.mark.y-this.origin.y):0}else{let r=this.goals[this.count];if(!r)return;!r.follows&&jn(r,n)<1.66&&(r.follows=!0,this.fx(r),this.message("\u9C7C\u82D7\u8DDF\u4E0A\u4E86\u3000\xB7\u3000\u9001\u56DE\u9752\u8272\u73CA\u745A\u5DE2")),r.follows&&jn(r.home,n)<1.79&&(this.success(r),this.g.run.saved++,this.g.audio.play("reply",.26));for(let s of this.hazards)s.repel=(s.repel||0)*Math.exp(-e*1.65),s.x=Ue(7.65*Ki(this.t*(.54+.04*this.part)+s.seed)+s.repel,-11,11),jn(s,n)<1.31&&this.hurt();if(this.target=r.follows?r.home:r,t.sonar&&this.pulse<=0&&(this.pulse=2.15,this.g.sound("wave")),this.pulse>1.55)for(let s of this.hazards)jn(s,n)<4&&(s.repel=(s.x>=n.x?1:-1)*5.1)}}echoes(e,t){if(t.sonar&&this.echo===null&&this.replay(),t.ult&&(this.hintTime=2.5,this.g.sound("wave")),this.echo!==null){this.echo+=e;let s=a_(this.echo/.98),a=s>=0&&s<this.required&&this.echo%.98<.78?this.sequence[s]:-1;a!==this.lit&&a>=0&&(this.fx(this.goals[a]),this.g.audio.play(a<2?"call":"reply",.24,this.goals[a].x*.097,0,!1,[.81,1.24,.91,1.32][a])),this.lit=a,s>=this.required&&(this.echo=null,this.was=-1,this.message(this.boss?"\u5012\u5E8F\u56DE\u5E94\u3000\xB7\u3000\u4ECE\u6700\u540E\u4E00\u679A\u5F00\u59CB":"\u987A\u5E8F\u56DE\u5E94\u3000\xB7\u3000\u4ECE\u7B2C\u4E00\u679A\u5F00\u59CB"));return}let r=this.goals.findIndex(s=>jn(s,this.p)<1.56);r>=0&&this.was!==r&&(r===this.answer[this.count]?(this.fx(this.goals[r]),this.count++,this.g.run.points+=95,this.hintTime=0):(this.fx(this.goals[r],!1),this.hintTime=2.2,this.message("\u56DE\u58F0\u504F\u4E86\u3000\xB7\u3000\u8DDF\u7740\u4EAE\u8D77\u7684\u51B0\u6676\u7EE7\u7EED"))),this.was=r}stealth(e,t){let n=this.p,r=this.beast;this.scare=Yo(0,this.scare-e),this.hidden=this.extra.some(o=>jn(n,o)<2.12)||Nh(t.x,t.y)<.16;let s=!1;this.boss&&(r.x=4.55*Ki(this.t*.6),r.y=6.8,this.hazards[0].x=r.x);for(let o of this.hazards){let l=Rs(-o.x,-6.8)+1.37*Ki(this.t*(.89+this.part*.107)+(o.seed||0));o.angle=l,o.half=this.boss?.64:.44,this.boss&&(r.angle=l),jn(n,o)<o.reach&&Uh(r_(l,Rs(n.x-o.x,n.y-o.y)))<o.half&&(s=!0)}this.litUp=s&&!this.hidden&&this.pulse<=3.8,this.charge=Ue(this.charge+e*(this.litUp?1.13:-.75),0,1),this.charge>=1&&(this.hurt(),this.scare=1,this.charge=0,this.boss&&(this.strike=1));let a=this.goals.filter(o=>!o.done).sort((o,l)=>jn(n,o)-jn(n,l))[0];this.target=a,a&&jn(a,n)<1.82&&Nh(t.x,t.y)<.16?(this.focus+=e/(this.boss?2.6:1.84),this.focus>=1&&(this.success(a),this.focus=0,this.g.sound("release"))):this.focus=Yo(0,this.focus-e*2.1),t.sonar&&this.pulse<=0&&(this.pulse=5.5,this.g.sound("wave")),this.pulse>3.8&&(this.litUp=!1,this.charge=0)}boulders(e,t){let n=this.board,r=t.step,s=r||(Uh(t.x)>Uh(t.y)?Math.sign(t.x):-7*Math.sign(t.y));if(t.step=0,this.repeat-=e,t.sonar)this.undo.length&&(n=this.undo.pop()),this.g.sound("wave");else if(t.ult)n=Hf(this.part),this.undo=[],this.g.sound("wave");else if(t.hint){let a=n_(n);this.hintText=a?"\u4E0B\u4E00\u6B65\u3000"+{"-7":"\u2191\u3000\u5411\u4E0A",7:"\u2193\u3000\u5411\u4E0B","-1":"\u2190\u3000\u5411\u5DE6",1:"\u2192\u3000\u5411\u53F3"}[a[0]]:"\u63A8\u5165\u4E86\u6B7B\u89D2\uFF0C\u64A4\u9500\u4E0A\u4E00\u6B65\u6216\u91CD\u7F6E",this.hintTime=3.5}else if(s&&(s!==this.lastKey||this.repeat<=0||r)){this.repeat=this.lastKey===s?.21:.34;let a=Wf(n,s);if(a){if(this.undo.push(n),a.blocks!==n.blocks){let o=n.pilot+2*s;a.holes.includes(o)?this.fx(Ko(o)):this.g.sound("blast")}n=a}}if(t.hint=!1,n!==this.board){this.hintTime=0,this.board=n;let a=Ko(n.pilot);this.dir=Rs(a.x-this.p.x,a.y-this.p.y),this.p=a}this.lastKey=s,this.count=n.blocks.filter(a=>n.holes.includes(a)).length,this.boss&&!jf(n)&&(this.hitIn-=e,this.hitIn<2.23&&!this.mark&&(this.mark={...this.p},this.g.sound("alert")),this.hitIn<=0&&(this.strike=.82,this.fx(this.mark,!1),this.g.sound("blast"),jn(this.p,this.mark)<1.77&&this.hurt(),this.mark=null,this.hitIn=6.6-(this.part-5)*.58))}race(e,t){let n=this.p,r=this.part,s=this.dash?this.burst.x:t.x,a=r===0?0:1.58*Ki(n.y*.052+r)*kh(1,r*.64);this.v.x=Xe(this.v.x,s*(this.dash>0?19:10.6)+a,1-Math.exp(-e*11.8)),this.speed=Xe(this.speed,9.5+2.8*t.y+(this.pulse>0?3.2:0),1-Math.exp(-e*4.9)),this.dir=Rs(this.v.x,this.speed)*.59,n.x=Ue(n.x+this.v.x*e,-10.6,10.6),n.y+=this.speed*e,this.cam=n.y+4.3,t.sonar&&this.pulse<=0&&(this.pulse=2.7,this.g.sound("dash"));let o=this.goals[this.splits];o&&n.y>=o.y&&(Uh(o.x-n.x)<2.56?this.success(o):this.boss&&this.hurt(),this.splits++),this.target=this.goals[this.splits];for(let l of this.hazards)jn(l,n)<1.66&&this.dash<=0&&this.hurt();this.boss&&(this.beast=bt(Ki(this.t*.83)*6.8,n.y+17),this.beast.angle=.56*qf(this.t*.83)),n.y>=this.finish&&this.count<this.required&&this.g.mode!=="dead"&&(this.g.mode="dead",this.g.ui.end(!1))}status(){let{id:e,def:t,boss:n,part:r,count:s,required:a}=this,o="",l="",c="\u3000"+s+" / "+a;return e===0?(o=(n?"\u649E\u788E\u7F51\u7B3C":this.goals[s]?.follows?"\u62A4\u9001\u9C7C\u82D7\u56DE\u5DE2":"\u9760\u8FD1\u91D1\u8272\u9C7C\u82D7")+c,l=n?this.held?"\u5DF2\u7ECF\u9501\u5B9A\uFF0C\u7ACB\u523B\u79BB\u5F00\u7EA2\u7EBF":"\u7AD9\u5728\u7F51\u7B3C\u540E\u65B9\uFF0C\u5F15\u5B83\u649E\u788E\u7F51\u7B3C":"\u9760\u8FD1\u9C7C\u82D7\u540E\u6E38\u5411\u9752\u8272\u5DE2\u7A74\u3000\xB7\u3000\u7528\u9A71\u6563\u63A8\u5F00\u523A\u7403"):e===1?(o=(this.echo!==null?"\u8BB0\u4F4F\u95EA\u5149\u987A\u5E8F":n?"\u5012\u5E8F\u6E38\u8FC7\u51B0\u6676":"\u987A\u5E8F\u6E38\u8FC7\u51B0\u6676")+c,l=this.echo!==null?"\u8BB0\u4F4F\u7F16\u53F7\uFF0C\u64AD\u653E\u7ED3\u675F\u540E\u518D\u6E38\u8FC7\u53BB":this.g.ui.touch?"\u70B9\u91CD\u542C\u53EF\u518D\u6B21\u64AD\u653E\uFF0C\u63D0\u793A\u4F1A\u70B9\u4EAE\u4E0B\u4E00\u679A":"F \u91CD\u542C\u3000\xB7\u3000E \u63D0\u793A\u4E0B\u4E00\u679A\u3000\xB7\u3000\u8FDB\u5165\u51B0\u6676\u5149\u5708\u4F5C\u7B54"):e===2?(o=(n?"\u9759\u6B62\u62C6\u9664\u951A\u706F":"\u9759\u6B62\u6253\u635E\u94DC\u82AF")+c,l=this.focus>0?"\u4FDD\u6301\u9759\u6B62\u3000"+B3(this.focus*100)+"%":this.litUp?"\u88AB\u7167\u5230\u4E86\uFF0C\u677E\u5F00\u65B9\u5411\u952E\uFF01":"\u5230\u91D1\u5708\u91CC\u505C\u4F4F\u3000\xB7\u3000\u9759\u6B62\u6216\u85CF\u8FDB\u9752\u8272\u6D77\u8349\u53EF\u907F\u5F00\u63A2\u706F"):e===3?(o="\u51B7\u5CA9\u5C01\u5835\u55B7\u53E3"+c,l=this.hintTime>0?this.hintText:this.mark?"\u5DE8\u87AF\u5373\u5C06\u843D\u4E0B\uFF0C\u79BB\u5F00\u7EA2\u5708\u6216\u539F\u5730\u95EA\u907F":"\u628A\u84DD\u8272\u51B7\u5CA9\u63A8\u5230\u6A59\u8272\u55B7\u53E3\u4E0A\u3000\xB7\u3000\u53EA\u80FD\u63A8\uFF0C\u4E0D\u80FD\u62C9"):(o="\u7A7F\u8FC7\u822A\u6807"+c+"\u3000"+Yo(0,Math.ceil(this.finish-this.p.y))+" m",l=n?"\u5BF9\u51C6\u91D1\u8272\u7F3A\u53E3\u7A7F\u8FC7\u7535\u5899\u3000\xB7\u3000\u8FBE\u6807\u540E\u51B2\u7EBF\u89E3\u5F00\u9501\u94FE":"\u6A2A\u79FB\u7A7F\u6807\u3000\xB7\u3000\u4E0A\u63A8\u52A0\u901F\uFF0C\u4E0B\u62C9\u51CF\u901F\u3000\xB7\u3000\u907F\u5F00\u6F29\u6DA1"),this.won&&(l=""),{place:t.place,title:o,guide:l}}}});function Xf(){let i=[],e=[],t=[],n=[];function r(c,u,h=0){let d=i.length/3,{position:f,normal:p}=c.attributes;for(let b=0;b<f.count;b++)i.push(f.getX(b),f.getY(b),f.getZ(b)),e.push(p.getX(b),p.getY(b),p.getZ(b)),t.push((u>>>16)/255,(u>>>8&255)/255,(u&255)/255,h);if(c.index)for(let b of c.index.array)n.push(d+b);else for(let b=0;b<f.count;b++)n.push(d+b);c.dispose()}function s(c,u,h,d,f,p,b,_=0,m=0,M=0,x=0){let y=d+f+p>2?28:14;r(new ei(1,y,y/2).scale(d,f,p).rotateX(m).rotateY(M).rotateZ(x).translate(c,u,h),b,_)}function a(c,u,h,d,f=0){let[p,b,_]=c,[m,M,x]=u,y=pe(m-p,M-b,x-_),T=y.length(),E=new Fn(Array.isArray(h)?h[1]:h,Array.isArray(h)?h[0]:h,T,8);E.applyQuaternion(new Si().setFromUnitVectors(pe(0,1,0),y.normalize())),r(E.translate((p+m)/2,(b+M)/2,(_+x)/2),d,f)}function o(c,u,h,d=0,f=18){r(new rs(new Ir(c.map(p=>pe(...p))),f,u,6,!1),h,d)}function l(){let c=new dt;c.setIndex(n);for(let[u,h,d]of[["position",i,3],["normal",e,3],["stain",t,4]])c.setAttribute(u,new it(h,d));return c}return{add:r,oval:s,line:a,curve:o,finish:l}}function Yf(i=-1){let e={...De,flare:{value:0}};return new xt({uniforms:e,side:Kt,defines:{BEAST:i},vertexShader:bn+`
 attribute vec4 stain;
 void main(){
   vec3 q=position,n=normal;coord=q;col=stain.rgb;lit=stain.a;
   #if BEAST==0 || BEAST==2
     float f=smoothstep(0.,3.2,-q.z);
     q.x+=sin(time*3.1+q.z)*f*.65;
     q.y+=sin(time*3.+q.x*1.3)*smoothstep(1.1,3.8,abs(q.x))*.4;
   #elif BEAST==1
     float a=.95+.09*sin(time*2.4+.44*q.y);
     q.xz*=a;
     q.x+=smoothstep(.0,3.,-q.y)*sin(time*2.+q.y)*.44;
     q.y+=.18*sin(time*2.4+length(q.xz)*1.3);
   #elif BEAST==3
     q.z+=sin(time*2.31+q.x)*.24*smoothstep(2.,4.8,abs(q.x));
     q.y+=sin(time*3.+q.x)*.33*smoothstep(1.6,4.,abs(q.x));
   #elif BEAST==4
     q.x+=sin(time*2.3+.48*q.z)*smoothstep(1.,7.,-q.z)*2.24;
     q.y+=cos(time*2.3+.48*q.z)*smoothstep(0.,6.,-q.z)*.84;
   #endif
   #ifdef USE_INSTANCING
     q=(instanceMatrix*vec4(q,1.)).xyz;n=mat3(instanceMatrix)*n;
     #ifdef USE_INSTANCING_COLOR
     col*=instanceColor;
     #endif
   #endif
   p=(modelMatrix*vec4(q,1.)).xyz;N=normalize(mat3(modelMatrix)*n);
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:bn+ui+`
 uniform float flare;
 void main(){
   vec3 n=normalize(N),eye=normalize(cameraPosition-p);
   if(dot(eye,n)<0.)n=-n;
   vec2 q=coord.xz+coord.y*vec2(.51,.33);
   vec4 skin=texture2D(mapN,q*.47);
   vec4 fine=texture2D(mapN,q*2.81);
   vec3 c=col;
   #if BEAST==0
     float slashes=cos(9.*q.y+1.4*skin.r-abs(q.x)*1.74);
     c=mix(c,vec3(.96,.73,.45),smoothstep(.42,.79,slashes)*(1.-lit)*.77);
   #elif BEAST==1
     float ribs=cos(18.*atan(coord.x,coord.z));
     c+=vec3(.24,.62,.67)*smoothstep(.77,1.,ribs);
   #elif BEAST==3
     c=mix(c,vec3(.91,.25,.06),smoothstep(.62,.84,skin.x)*.63);
   #endif
   n=normalize(n+.2*vec3(skin.b-.5,fine.g-.24,fine.r-.5)*(1.-lit));
   vec3 sun=normalize(vec3(-.71,.83,-.34));
   float rim=pow(1.-max(0.,dot(n,eye)),2.6);
   float a=max(.0,dot(sun,n));
   float glint=pow(max(0.,dot(n,normalize(sun+eye))),29.);
   vec3 rgb=c*(.39+a*.78)*(.55+.45*skin.r+.4*fine.r)+vec3(.47,.77,.86)*(.36*glint+.52*rim);
   rgb+=texture2D(mapN,p.xz*.082+time*.01).g*vec3(.13,.27,.26)*a;
   rgb=mix(rgb,c*(1.17+.19*sin(time*3.+coord.z*2.2))+.23*rim,lit);
   rgb=mix(rgb,vec3(1.,.68,.33),flare*.59);
   gl_FragColor=vec4(haze(rgb,p,.47),1.);
 }`})}function H3(i){let{add:e,oval:t,line:n,curve:r,finish:s}=Xf(),a=11943982,o=16766616,l=16740664,c=2375765,u=7400703,h=6457760,d=464682;function f(p,b,_,m,M=o){t(p,b,_,m,m,m,d),t(p,b+m*.57,_+m*.47,m*.76,m*.54,m*.62,M,.68),t(p,b+m*.865,_+m*.728,m*.43,m*.29,m*.39,d),t(p-m*.12,b+m*1.12,_+m*.82,m*.137,m*.11,m*.115,16777215,1)}if(i===0){t(0,0,0,1.2,1.24,2.36,a),t(0,-.32,1.4,.91,.64,1.12,8532791),t(0,.08,-2,.56,.53,1.5,a);for(let p=-6;p<=6;p++)n([0,0,-2.69],[p*.21,.17*Me(p),-4.2+.028*p*p],[.137,.062],p%2?a:o),n([0,.68,p*.26],[.1*ie(p),2.4-.036*p*p,p*.29-.77],[.18,.005],p%3?l:o,.23);for(let p of[-1,1]){f(p*.64,.66,1.43,.33),n([p*.57,.62,1.25],[p*1.04,1.85,1.22],[.129,.017],l,.54);for(let b=0;b<=18;b++){let _=.35+b*.112,m=2.15+1.5*ie(b*.164),M=p*(.66+ie(_)*m),x=Me(_)*m-.44;n([p*.72,-.12,.5],[M,.15+.2*ie(b*.37),x],[.225,.012],b%2?16749396:9839656),n([p*.81,.04,.38],[M*1.12,.28,x*1.06],[.074,.007],b%3?o:l,.37),b%2&&t(M*.89,.24,x*.88,.085,.064,.096,16770205,.69)}}}else if(i===1){t(0,0,0,3.41,1.72,3.41,8217026,.15);for(let p=0;p<36;p++){let b=p*Zo/36,_=ie(b),m=Me(b);t(_*2.84,-.35,m*2.84,.56,.49,.58,p%2?5471182:9988573,.54);let M=Array.from({length:12},(x,y)=>[_*(2.74-.082*y)+.3*ie(y*.94+p),-.51-y*(.34+.12*ie(p*3.38)),m*(2.74-.094*y)+.3*Me(y+p)]);r(M,p%2?.043:.066,p%2?15706879:u,.57),r([[_*.32,1.7,m*.32],[_*1.96,1.46,m*1.96],[_*3.14,.69,m*3.14],[_*3.38,-.18,m*3.38]],.046,u,.75)}for(let p=0;p<5;p++)t(.82*ie(Zo*p/5),1.66,.82*Me(Zo*p/5),.57,.16,.33,16762094,.88,0,Zo*p/5)}else if(i===2){t(0,0,0,2,1.66,2.32,c),t(0,-.22,1.54,1.67,1.22,.88,1117218);for(let p=-12;p<=12;p++){let b=p*.125,_=1.53*ie(b);for(let m of[-1,1]){let M=-.15+m*Me(b)*1.13;n([_,M,1.99],[_*.93,M-m*(.25+.38*Me(b)*(.5+.5*Me(p*3.3))),2.57],[.099,.004],o,.35)}n([0,0,-1.57],[_*1.31,.52*Me(b),-4.52+W3(_)*.36],[.22,.021],h)}for(let p of[-1,1]){f(p*1.09,1.04,1.28,.48,16360771);for(let b=0;b<11;b++)n([p*1.46,0,.73],[p*(2.6+.58*ie(b*.32)),.18,-.23-b*.22],[.24,.04],c)}r([[0,1.2,0],[0,3.15,.42],[0,3.63,2.36],[0,2.27,3.69]],.084,h),t(0,2.19,3.69,.49,.56,.49,o,1)}else if(i===3){t(0,0,0,2.89,1.46,2.21,7810850);for(let p=0;p<22;p++){let b=p*Zo/22;t(ie(b)*2.27,.68,Me(b)*1.61,.52,.49,.58,a),n([ie(b)*2.34,.48,Me(b)*1.75],[ie(b)*3.42,1.08,Me(b)*2.71],[.32,.009],l,.24)}for(let p of[-1,1]){f(p*1.21,1.04,1.59,.37,l);for(let b=0;b<4;b++){let _=[p*1.53,-.04,.62-.62*b],m=[p*(3.93+.37*ie(b)),.7,1.4-b*1.34],M=[p*(5.44+.41*Me(b)),-1.45,2.31-b*1.85];n(_,m,[.47,.38],a),t(...m,.49,.43,.48,l,.36),n(m,M,[.44,.031],7546659)}n([p*1.6,0,1],[p*3.49,.34,2.32],[.53,.48],a),t(p*3.81,.49,2.88,1.23,.98,1.17,13652267);for(let b of[-1,1])n([p*(3.82+b*.64),.51,3.08],[p*(3.65+b*.3),.57,5.05],[.65,.028],l,.21)}}else{for(let p=0;p<28;p++){let b=-.66*p,_=1.35-p*.039;t(0,0,b,_,_*.86,.97,c);for(let m of[-1,1])t(m*_*.88,.21,b,.13,_*.28,.57,u,.78),n([m*_*.54,.52*_,b],[m*1.39*_,1.58*_,b-1.7],[.29*_,.02],p%2?u:h,.52)}t(0,.11,.8,1.75,1.56,2.25,2508645),t(0,-.34,2.34,1.24,.81,1.53,h);for(let p of[-1,1]){f(p*1.11,.8,1.91,.39),r([[p*.86,.16,3.26],[p*2.8,.02,3.21],[p*4.5,-.25,1],[p*5,.48,-2.38]],.071,u,.83);for(let b=0;b<8;b++)n([p*.76,1,1.59-b*.3],[p*(2.6+.19*b),2.1-b*.21,-1.32-b*.47],[.31,.018],b%2?u:h,.37)}}return s()}function o_(i){let e=new Et(H3(i),Yf(i));return e.frustumCulled=!1,e.layers.enable(2),e}var Zo,W3,c_=Tt(()=>{on();Jt();Zo=2*at;W3=Math.abs});function Z3(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function $3(i){let{add:e,oval:t,line:n,curve:r,finish:s}=Xf(),a=(l,c,u,h=.044,d=.48)=>e(new Bi(l,h,7,44).rotateX(-at/2).translate(0,c,0),u,d),o=(l,c,u,h,d,f,p,b=0,_=0)=>e(new Cr(h,d,f).rotateZ(_).translate(l,c,u),p,b);if(i==="cage")Or(14,(l,c)=>{let u=Rt(c),h=mt(c);n([u,-.86,h],[.85*u,.68,.85*h],.047,l%2?Cs:pn,.36),n([u*.85,.68,h*.85],[.4*u,1.02,h*.4],.044,Cs)}),a(1,-.83,Cs,.087),a(.89,.67,pn,.082),a(.42,1,pn),t(0,.26,0,.46,.32,.49,qn,.77);else if(i==="bed"||i==="home"){let l=i==="home";Or(22,(c,u)=>{let h=.31+.61*(c*39%11)/11,d=h*Rt(u),f=h*mt(u),p=.52+.41*Rt(c*7);r([[d,-.9,f],[d*.9+.11,0,f],[d*1.21,p+.18,f*1.32]],.067,l?4440487:11896627,.24,7),t(d*1.21,p+.18,f*1.32,.12,.19,.12,l?qn:pn,.73)}),l&&a(1.5,-.41,qn,.055,.87)}else if(i==="prism")Or(7,(l,c)=>{let u=l===0?1.57:.68+.24*Rt(l*1.37),h=l===0?0:.77*Rt(c),d=l===0?0:.77*mt(c),f=.34*mt(c);e(new Fn(.24*u,.34*u,1.47*u,6).rotateZ(f).translate(h,-.26,d),12905215,.35),e(new ts(.246*u,.67*u,6).rotateZ(f).translate(h-1.06*u*mt(f),-.26+1.06*u*Rt(f),d),16777215,.81)}),a(1.53,-.38,16777215,.041,.93);else if(i==="lamp"||i==="diverBell")e(new Fn(.39,.72,.93,12),Cs),t(0,.64,0,.43,.5,.43,i==="lamp"?pn:Ci,.99),a(.5,.51,Cs,.075),a(.69,-.34,pn,.07),Or(6,(l,c)=>n([.65*Rt(c),-.3,.65*mt(c)],[.26*Rt(c),1,.26*mt(c)],.042,Cs)),i==="lamp"&&a(1.63,-.44,pn,.05,.96);else if(i==="urchin")t(0,0,0,.63,.6,.63,3482436),Or(45,l=>{let c=l*2.3999,u=l/23-1,h=Math.sqrt(1-u*u),d=h*Rt(c),f=h*mt(c);n([d*.39,u*.39,f*.39],[d*1.07,u*1.07,f*1.07],[.104,.012],11483978,.29),t(d,u,f,.055,.055,.055,Ci,.93)});else if(i==="fry"){t(0,0,0,.24,.36,.78,16760908,.35);for(let l of[-1,1])n([0,0,-.61],[.01,.4*l,-1.06],[.155,.036],16749358,.53),t(.219*l,.12,.29,.072,.091,.084,2102568),n([l*.21,.13,.02],[l*.55,.14,-.23],[.095,.022],16773081,.53)}else if(i==="ice"||i==="coal"){let l=i==="ice",c=new ns(.97,1);c.scale(.96,.82,.96),e(c,l?2856635:3549238,l?.21:0),l&&(a(.86,.21,10349823,.078,.95),a(.82,-.3,h_,.052,.78)),Or(6,(u,h)=>{n([0,.82,0],[.69*Rt(h),.58,.69*mt(h)],.043,l?13106687:7748908,l?.9:.12)})}else if(i==="vent")a(.78,-.43,Ci,.146,1),a(.47,-.32,pn,.142,1),t(0,-.51,0,.82,.21,.82,12663072,.63);else if(i==="pylon")e(new Fn(.115,.33,4.3,8).translate(0,-1.22,0),pn,.73),e(new wo(.47).translate(0,1.1,0),16770977,1),a(.47,.23,pn,.067,.9);else if(i==="wreck"){Or(15,c=>{let u=c*.68-4.8,h=2.23-.064*u*u;r([[-h,1.46,u],[-.75*h,.34,u],[0,0,u],[h*.75,.34,u],[h,.88+.44*mt(c),u]],.145,7685169,0,9),c%3&&o(0,.95,u,h*1.81,.08,.53,9723973)}),n([0,.45,-1],[.69,6.55,-1],[.23,.13],7685169),n([-2,5.21,-1],[3,5.21,-1],.105,7685169);for(let c of[-1,1])r([[0,.6,-4.5],[c*1.75,1,-2],[c*2.21,1,1],[0,.56,4.95]],.118,7685169),n([c*2,1.2,2.4],[.67,6.48,-1],.023,Cs)}else if(i==="branch"){let l=function(c,u,h,d,f,p){let b=[c+f*1.27*mt(d),u+f*Rt(d),h+f*.38*mt(p*3.73+c)];if(n([c,u,h],b,[f*.147,f*.074],p>1?12864843:16755828,p>0?.03:.29),p>0)for(let _ of[-1,1])l(...b,d+_*.56+.12*mt(u*4),f*.67,p-1)};l(0,0,0,0,.85,5)}else i==="kelp"&&Or(13,(l,c)=>{let u=Rt(c),h=mt(c);r([[0,0,0],[u*.3,1,h*.3],[u,1.72,h*.81],[u*.74,2.64+mt(l*2),h]],.105,3313016,.08,7)});return s()}function Q3(i){let e=new Ai(125,560,96,270).rotateX(-at/2).translate(0,0,-210),t=e.attributes.position;for(let r=0;r<t.count;r++){let s=t.getX(r),a=t.getZ(r);t.setY(r,-4.2+.32*mt(.82*s+.15*a)+.36*mt(.34*s)*Rt(.46*a)+.12*mt(a*5.33+s))}e.computeVertexNormals();let n=new xt({uniforms:De,defines:{BASIN:i},vertexShader:bn+"void main(){p=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:bn+ui+`
   void main(){
     vec2 q=p.xz;
     vec4 a=texture2D(mapN,q*.084);
     vec4 b=texture2D(mapN,q*.43);
     vec4 u=texture2D(mapN,q*.063+time*.01);
     vec4 o=texture2D(mapN,q*.09+u.r*.047-time*.009);
     float swellLight=pow(u.g*o.g,.64);
     vec3 tex=tile(q*.19,vec2(.0,.5));
     vec3 c=vec3(.19,.43,.45);
     #if BASIN==0
       c=mix(vec3(.16,.44,.41),vec3(.78,.74,.54),smoothstep(.3,.87,a.r+b.r*.2));
       c*=.63+.89*tex;
       c+=.024*sin(7.*q.y+a.x*9.+q.x);
       c+=swellLight*vec3(.48,.67,.59);
     #elif BASIN==1
       c=mix(vec3(.08,.12,.35),vec3(.28,.63,.83),a.r);
       float seam=abs(a.x*.87+.13*b.x-.42);
       c+=vec3(.45,.82,1.)*(1.-smoothstep(.003,.018,seam));
       c+=swellLight*vec3(.42,.54,.86);
     #elif BASIN==2
       c=vec3(.018,.15,.138)*(.47+tex)*(.56+a.r);
       c+=vec3(.08,.17,.11)*swellLight;
     #elif BASIN==3
       float fissure=abs(a.x*.76+b.r*.24-.43);
       c=vec3(.214,.104,.13)*(.41+tex);
       c+=vec3(.96,.32,.034)*exp(-fissure*59.)*(.56+.38*sin(time+p.z*.24));
       c+=vec3(.34,.025,.01)*exp(-fissure*11.);
     #elif BASIN==4
       c=vec3(.035,.177,.31)*(.51+a.x+.26*tex);
       c+=vec3(.04,.32,.61)*swellLight;
     #endif
     vec4 sun=sunVP*vec4(p,1.);
     float vis=sun.z*.5+.5-.00054<texture2D(sunDepth,sun.xy*.5+.5).r?1.:.51;
     vec4 local=localVP*vec4(p,1.);
     if(all(lessThan(abs(local.xy),vec2(.99)))&&local.z*.5+.499<1.&&texture2D(localDepth,local.xy*.5+.5).r<local.z*.5+.499)vis*=.59;
     gl_FragColor=vec4(haze(c*vis*(.62+.48*a.x+.32*b.x),p,.86),1.);
   }`});return new Et(e,n)}function u_(i){let e=new hr,t=i.cam,n=i.player.clone(),r=i.ray.clone(),s=Eh(e),a=[],o=[],l=new Map,c=new en,u=Yf(),h=Bn("rock");wh(e),e.add(n,r);let d=(U,k=96)=>{if(l.has(U))return l.get(U);let O,F=u;if(U==="cliff"){O=l_(new Mo(1,2));let R=O.attributes.position;for(let L=0;L<R.count;L++){let g=R.getX(L),ne=R.getY(L),$=R.getZ(L),J=1+.096*mt(8*g+2.8*ne)*mt($*11)+.057*Rt(g*14+$*13-ne);R.setXYZ(L,g*J,Math.sign(ne)*K3(Kf(ne),.68)*J,$*J)}O.computeVertexNormals(),F=h}else U==="column"?(O=l_(new Fn(.81,1,1,7)),F=h):O=$3(U);let I=new ai(O,F,k);return I.frustumCulled=!1,I.count=0,I.instanceMatrix.setUsage(hi),I.layers.enable(1),e.add(I),l.set(U,I),I},f=new rt;function p(U,k,O,F,I=1,R=I,L=I,g=0,ne=16777215,$=0){let J=d(U,U==="cliff"?470:U==="fry"||U==="column"?270:110);J.count>=J.instanceMatrix.count||(c.position.set(k,O,F),c.rotation.set(0,g,$),c.scale.set(I,R,L),c.updateMatrix(),J.setMatrixAt(J.count,c.matrix),J.setColorAt(J.count++,f.setHex(ne,Tn)))}function b(U,k,O,F,I,R,L,g){p("cliff",U,k,O,F,I,R,L,g)}let _=new Bi(1,.027,6,68).rotateX(-at/2),m=[],M=s.cloud,x=0,y=-1,T=0,E;function D(U,k,O,F=-.31,I=.85){if(!m[x]){let L=new Et(_,new lr({transparent:!0,depthWrite:!1}));L.renderOrder=4,e.add(L),m.push(L)}let R=m[x++];R.visible=!0,R.material.color.setHex(O,Tn),R.material.opacity=I,R.scale.setScalar(k),R.position.set(U.x,F,-U.y)}function C(U,k,O=3,F=.71,I=.6){M.add(U.x,I,-U.y,O,F,(k>>>16)/255,(k>>>8&255)/255,(k&255)/255)}function S(U,k){let O=U.id,F=X3(U.cam/12);for(let R=F-2;R<=F+(O===4?7:4);R++){let L=Z3(190785*(R+21)+O*39119+U.part*3271);for(let g of[-1,1]){let ne=-12*R;for(let $=0;$<6;$++){let J=2+L()*6,W=16+L()*6;b(W*g,-4.9,ne-12*L(),2+L()*2,J,2+L()*3,L()*Ia,10398643)}for(let $=0;$<15;$++){let J=g*(11.35+L()*4.5),W=ne-12*L(),H=.5+L()*1.58;if(b(J,-3.79,W,H,1+L()*2.22,H*1.68,L()*Ia,9805486),$%2&&b(g*(5.8+L()*5),-4.19,W,L()+.22,.69,L()*1.13,L(),9869722),O===0&&$%2===0){let Z=.76+L();p("branch",J,-2.48,W,Z,Z,Z,L()*Ia,L()<.54?16747366:16709343)}O===0&&$%4===0&&p("bed",J,-1.16,W,.32+L()*.4,.32,.49,L(),15753813),O===2&&$%3===0&&p("kelp",J,-3.25,W,.97,1+L(),1,L()*Ia)}if(O===1)for(let $=0;$<6;$++){let J=(13.91+L()*3.5)*g,W=ne-L()*12,H=1.4+L();p("prism",J,-1.48,W,H,2.1+L()*3,H,L()*Ia,L()<.5?6274029:8616657,(L()-.5)*.55)}if(O===2&&R%2===(g===1?0:1)&&p("wreck",g*13.28,-2.78,ne-5,1.25,1.12,1.17,.25*g,13289644,.54*g),O===3||O===4)for(let $=0;$<12;$++){let J=4+L()*8,W=g*(14.2+4*L());p("column",W,-4.3,ne-$,1+L(),J,1+L(),L(),11180215,.25*(L()-.5)),O===3&&M.add(W,J*.45-4.2,ne-$,3.11,.84,1,.16,.026)}}}for(let R=0;R<146;R++){let L=5.64*mt(k*.39+R*.036)+.14*R-10,g=U.cam+12*Rt(k*.18+R*.013)+.91*mt(R*2.6)+4.9,ne=.14+.1*Rt(R*2.11);p("fry",L+.67*Rt(R*2.7),-2+.4*Rt(R*1.64),-g,ne,ne,ne,k*.24+1.863+R*.016,8507374)}let I=J3[O];for(let R=0;R<650;R++){let L=13.3*mt(R*72.81),g=(R*2.379+k*.46+5e3)%34-16;M.add(L,1.41+3.3*mt(k*.47+R),-U.cam-g,.033+.053*Rt(R)*Rt(R),.45,(I>>>16)/255,(I>>8&255)/255,(I&255)/255)}}function v(U,k){let O=U.p,F=I=>Kf(I.y-U.cam)<(U.id===4?68:24);if(U.id===0){U.goals.forEach((I,R)=>{if(U.boss){if(I.done)return;p("cage",I.x,.05,-I.y),D(I,1.28,pn),C(I,pn,3.5,.56)}else{let L=I.home;F(L)&&(p("home",L.x,-.56,-L.y),R===U.count&&(D(L,1.75,qn),C(L,qn,4)));let g=I.done?L:I.follows?U.p:I;if(!F(g))return;for(let ne=0;ne<17;ne++){let $=.26+.17*Rt(ne*2.3),J=g.x+.76*Rt(ne*2+k*1.1),W=g.y+.77*mt(k+ne*1.17);I.follows&&!I.done&&(J-=mt(U.dir)*(1.44+ne*.154),W-=Rt(U.dir)*(1.44+ne*.154)),p("fry",J,.17+.34*mt(ne*4+k),-W,$,$,$,I.follows&&!I.done?at-U.dir:1.9*ne+k)}R===U.count&&!I.follows&&(D(I,1.56,pn),D(I,1.77+.14*mt(k*4),pn,.02,.62),C(I,pn,2.36))}});for(let I of U.hazards)F(I)&&(p("urchin",I.x,0,-I.y,1,1,1,k*.77),C(I,Ci,2.48))}else if(U.id===1)U.goals.forEach((I,R)=>{let L=U.lit===R||U.echo===null&&U.hintTime>0&&U.answer[U.count]===R,g=[qn,pn,15505151,h_][R];p("prism",I.x,-1.39,-I.y,1,L?1.49:1,1,R*at/2,g),D(I,L?1.78:1.48,g),L&&(C(I,g,7.5,1),D(I,2.16+.13*mt(8*k),16777215,.21))});else if(U.id===2){for(let I of U.goals)!I.done&&F(I)&&(p("lamp",I.x,-.74,-I.y),D(I,1.68,pn),C(I,pn,3.83));for(let I of U.extra)if(F(I)){D(I,2.11,qn,-.88,.38);for(let R=0;R<7;R++)p("kelp",I.x+1.19*mt(R),-3.94,-I.y+Rt(R),.57,.99,.57,R)}if(!U.boss)for(let I of U.hazards)F(I)&&(p("diverBell",I.x,0,-I.y,1.27),C(I,Ci,3))}else if(U.id===3){let I=U.board;for(let R=0;R<42;R++){let L=Ko(R);if(p("column",L.x,-3.2,-L.y,1.125,4.11,1.125,.23,13292002),I.walls.includes(R)&&p("coal",L.x,-.15,-L.y,1.13),I.holes.includes(R)){let g=I.blocks.includes(R);g||p("vent",L.x,-.48,-L.y),D(L,.91,g?qn:Ci,-.53),C(L,g?qn:Ci,2.77,.73);for(let ne=0;ne<18;ne++){let $=(k+ne/18)%1;M.add(L.x+.43*mt(ne),$*1.97-.71,-L.y+.43*Rt(ne),.19,.98*(1-$),g?.31:1,g?1:.48,g?.87:.11)}}I.blocks.includes(R)&&p("ice",L.x,-.16,-L.y)}U.mark&&D(U.mark,1.09,Ci,.23)}else{for(let I of U.goals)if(I.y>=O.y-4&&F(I)){for(let R of[-1,1])p("pylon",I.x+2.56*R,.1,-I.y),C({x:I.x+2.56*R,y:I.y},pn,2.77,.89,1.1);for(let R=-5;R<=5;R++)M.add(I.x+R*.45,.021,-I.y-.44*Rt(R*.27),.28,.92,1,.81,.39);if(U.boss)for(let R=-42;R<=42;R++)Kf(R*.28-I.x)>2.56&&M.add(R*.28,.32*mt(R*1.7+k*12),-I.y,.88,1,1,.19,.12)}for(let I of U.hazards)if(F(I)&&I.y>O.y-4){for(let R=0;R<85;R++){let L=1.92*R/85,g=R*.194+6*k;M.add(I.x+Rt(g)*L,.41-L*.37,-I.y+mt(g)*L,.42,.91,.97,.23,.46)}D(I,1.5,Ci)}for(let I=0;I<370;I++){let R=mt(2.318*I)*11+.44*mt(I+k*2.5);M.add(R,-.66+.7*Rt(I),-O.y-(I*1.127-k*6+5e3)%36,.08,.95,.36,.79,1)}}for(let I of U.shots){let R=(U.t-I.t)/.84;D(I,.47+2.13*R,I.ok?qn:Ci,.18,1-R),C(I,I.ok?qn:Ci,4.4,1-R)}U.id===3&&C(U.playerMarker,qn,2.7,.29,.78),U.dash>0&&D(O,1.5-U.dash*4,qn,.12,U.dash*4),U.id===0&&U.pulse>1.55&&D(O,(2.16-U.pulse)*8.7,qn,.36,(U.pulse-1.55)*1.44)}function w(U){y!==U.id&&(a[y]&&(a[y].visible=!1),y=U.id,a[y]||(a[y]=Q3(y),e.add(a[y])),a[y].visible=!0);for(let k of o)k&&(k.visible=!1);U.boss&&(o[y]||(o[y]=o_(y),e.add(o[y])),o[y].visible=!0),De.pulse.value=-44,s.reset(),T=0,E={...U.p}}function B(U,k){let O=U.g.time,F=U.p,I=U.id,R=I===4;De.time.value=O,De.dark.value=[.06,.42,.86,.74,.31][I],De.rush.value=U.dash?.75:R?.41:0,De.focus.value=0,De.canyon.value=[0,.36,.15,0,.71][I],De.swell.value+=k*(1.14+(U.dash?.74:0));let L=1-Math.exp(-k*19);E.x=Xe(E.x,F.x,L),E.y=Xe(E.y,F.y,L);let g=I===3?E.x:F.x,ne=I===3?E.y:F.y;T+=Y3(mt(U.dir-T),Rt(U.dir-T))*L;let $=I===3?1.12:.28;if(U.id===0||U.id===1||U.id===2){let W=9;for(let Z of U.goals)Z.done||(W=q3(W,Math.hypot(g-Z.x,ne-Z.y)));let H=U.id===0&&!U.boss?.51:U.id===1?1.37:1.24;$+=Ue((3.65-W)*.58,0,1)*H}n.position.set(g,R?.92:$+.065*Rt(O*2.1),-ne),U.playerMarker={x:g,y:ne,h:n.position.y},n.rotation.set(R?-.18:0,-T,R?-U.v.x*.026:0,"YXZ"),n.scale.setScalar(R?.91:1.07),r.visible=I!==3&&I!==1,r.position.set(R?g:g+2.31*Math.cos(T),R?.27:-1.56,-ne+(R?0:1.32+2.01*mt(T))),r.scale.setScalar(R?1.16:.65),r.rotation.set(.03*Rt(O*.95),-T,R?-U.v.x*.021:.11*Rt(O*2),"YXZ"),De.light.value.copy(n.position),De.escort.value.copy(r.position);let J=j3(1,1.42/t.aspect);if(R)t.fov=66,t.position.set(g*.74,6.7*J,6.5*J-F.y),t.lookAt(g*.46,.25,-F.y-8.31);else{let W=I===3?19.04:15.68,H=I===3?8.55:11.57,Z=I===3?-.32:U.boss?.56:0;t.fov=49,t.position.set(0,W*J,H*J-U.cam-Z),t.lookAt(0,0,-U.cam-Z)}t.updateProjectionMatrix(),t.updateMatrixWorld(!0),x=0;for(let W of l.values())W.count=0;S(U,O),v(U,O);for(let W=x;W<m.length;W++)m[W].visible=!1;if(U.boss){let W=U.beast,H=o[I],Z=[.97,1.15,1.04,1.04,1.51][I];H.position.set(W.x,.34+.19*mt(O*2),-W.y+(I===2||I===3?U.strike*1.73:0)),H.scale.setScalar(Z),H.rotation.set(.08*Rt(O),I===4?W.angle:I===3?0:I===1?O*.25:at-(W.angle||0),.059*mt(O*1.6)),H.material.uniforms.flare.value=U.strike,I===1&&C(W,13014015,8,.66,2.13),I===2&&C({x:W.x+3.7*mt(W.angle),y:W.y+3.7*Rt(W.angle)},pn,5.4,.99,2.72)}for(let W of l.values())W.visible=W.count>0,W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0);s.tick(k,O,n,De.rush.value,-1,n.position),s.cloud.end(),i.shadows(n.position,r,0,e),i.finish(e,t)}return{start:w,draw:B}}var Kf,j3,q3,X3,mt,Rt,Y3,K3,Ia,qn,pn,Ci,h_,Cs,Or,J3,l_,f_=Tt(()=>{on();Jt();kf();c_();Jo();({abs:Kf,max:j3,min:q3,floor:X3,sin:mt,cos:Rt,atan2:Y3,pow:K3}=Math),Ia=at*2,qn=6092511,pn=16759378,Ci=16735042,h_=6473727,Cs=12154946,Or=(i,e)=>{for(let t=0;t<i;t++)e(t,Ia*t/i)},J3=[16742225,8768255,14195037,16669993,3268574];l_=i=>(i.setAttribute("color",new it(new Float32Array(i.attributes.position.count*3).fill(1),3)),i)});function di(i,e){let t=pi(i,202,218)*(1-pi(i,303,320)),n=5.32+.61*ie(i*.084)+4.83*pi(i,142,185)*(1-pi(i,300,337))+t*(e===1?-3.61:1.15)-13.1*fi(i)+2.04*pi(i,501,546);return pe(_t(i)+t*(e===1?10.44:-10.83),n,-i)}var Oh,Ii,rn,Vn,eM,pi,Zi,Jf,tM,Zf,nM,d_,Bh,p_=Tt(()=>{Jt();wa();t_();Jo();f_();({hypot:Oh,abs:Ii,max:rn,min:Vn,round:eM}=Math),pi=(i,e,t)=>ct(i,e,t);Zi=[0,68,146,190,322,387,462,551,590],Jf=[[{id:"split",title:"\u5206\u6D41\u955C",type:"\u8FDE\u9501",text:"\u51FB\u4E2D\u673A\u5668\u65F6\uFF0C\u7535\u5F27\u4F1A\u8DF3\u5230\u6700\u8FD1\u7684\u53E6\u4E00\u53F0\u673A\u5668\uFF0C\u8FFD\u52A0 65% \u4F24\u5BB3\u3002"},{id:"lance",title:"\u7A7F\u7532\u68AD",type:"\u7CBE\u51C6",text:"\u7784\u51C6\u540C\u4E00\u4E2A\u5F31\u70B9\u8FDE\u7EED\u5C04\u51FB\uFF0C\u7B2C\u4E8C\u53D1\u8D77\u4F24\u5BB3\u63D0\u9AD8 85%\u3002"},{id:"reef",title:"\u7901\u7532",type:"\u751F\u5B58",text:"\u8010\u4E45\u4E0A\u9650\u589E\u52A0 3 \u683C\uFF0C\u7ACB\u5373\u4FEE\u6EE1\u3002\u6BCF\u6B21\u7A7F\u8FC7\u84DD\u73AF\uFF0C\u8FD8\u4F1A\u4FEE\u590D 1 \u683C\u3002"}],[{id:"surge",title:"\u9006\u6D8C",type:"\u53CD\u51FB",text:"\u58F0\u6CE2\u51B7\u5374\u7F29\u77ED\u5230 2.3 \u79D2\uFF0C\u6210\u529F\u53CD\u51FB\u65F6\u6BCF\u679A\u5F39\u4F1A\u9020\u6210 6 \u70B9\u4F24\u5BB3\u3002"},{id:"jet",title:"\u53CC\u5C3E\u63A8\u8FDB",type:"\u673A\u52A8",text:"\u95EA\u907F\u51B7\u5374\u51CF\u534A\u3002\u53D1\u52A8\u65F6\u5411\u6700\u8FD1\u7684\u4E24\u4E2A\u76EE\u6807\u5404\u5C04\u51FA\u4E00\u679A\u8FFD\u8E2A\u68AD\u3002"},{id:"spark",title:"\u95EA\u7535\u9C7C\u7FA4",type:"\u7206\u53D1",text:"\u5C04\u901F\u63D0\u9AD8 45%\u3002\u51FB\u7834\u4E00\u53F0\u673A\u5668\u540E\uFF0C\u4E0B\u4E00\u53D1\u6709\u4E09\u500D\u5A01\u529B\u3002"}],[{id:"nova",title:"\u5DE8\u6D6A",type:"\u7206\u53D1",text:"\u5E7C\u9CD0\u7684\u5408\u51FB\u5A01\u529B\u7FFB\u500D\uFF0C\u7A7F\u900F\u62A4\u76FE\u3002\u9009\u62E9\u540E\u7ACB\u5373\u5145\u6EE1\u3002"},{id:"siphon",title:"\u9006\u6D41\u4FEE\u590D",type:"\u7EED\u822A",text:"\u6BCF\u51FB\u7834\u4E24\u4E2A\u76EE\u6807\u4FEE\u590D 1 \u683C\uFF0C\u7ACB\u5373\u4FEE\u6EE1\u8010\u4E45\u3002"},{id:"tide",title:"\u4F59\u9707",type:"\u53CD\u51FB",text:"\u53CD\u51FB\u65F6\u5411\u6240\u6709\u53EF\u89C1\u76EE\u6807\u53D1\u51FA\u51B2\u51FB\u6CE2\uFF0C\u5BF9\u6BCF\u4E2A\u76EE\u6807\u8FFD\u52A0 4 \u70B9\u4F24\u5BB3\u3002"}]],tM=[{id:-1,title:"\u94F6\u9C7C\u62F1",type:"\u7ADE\u901F\u3000/\u3000\u7A33\u59A5",text:"\u7A7F\u8FC7\u81F3\u5C11 4 \u4E2A\u84DD\u73AF\uFF0C\u83B7\u5F97 2 \u683C\u989D\u5916\u8010\u4E45\u3002\u77F3\u62F1\u91CC\u7684\u6025\u6D41\u4F1A\u628A\u4F60\u5411\u4FA7\u9762\u63A8\u3002"},{id:1,title:"\u6C34\u6BCD\u5CE1",type:"\u7A81\u56F4\u3000/\u3000\u9AD8\u98CE\u9669",text:"\u8FCE\u7740\u8FFD\u51FB\u5F00\u706B\uFF0C\u51FB\u7834\u81F3\u5C11 3 \u4E2A\u91D1\u8272\u8D27\u8231\u3002\u540E\u7EED\u6240\u6709\u5C04\u51FB\u4F24\u5BB3\u63D0\u5347 35%\u3002"}],Zf=()=>({step:0,route:0,tools:[],points:0,hp:8,life:8,time:0,streak:0,best:0,saved:0,rings:0,caches:0,charge:0,counters:0,shots:0,landed:0,kills:0,hurt:0,bonus:0}),nM=["\u7834\u7F51","\u56DE\u65CB\u6E7E","\u91D1\u85FB\u6797","\u53CC\u5C94\u5CE1","\u6D77\u5CE1\u51FA\u53E3","\u65E0\u5149\u6D77\u6C9F","\u70ED\u6CC9\u65AD\u5C42","\u5C01\u9501\u7EBF","\u5F52\u822A"],d_=["\u5E7C\u9CD0\u88AB\u56F0\u4F4F\u4E86\uFF0C\u5148\u51FB\u788E\u4E09\u4E2A\u9501\u6263\u3002","\u5B83\u5728\u7ED9\u4F60\u5F15\u8DEF\u3002","\u6709\u673A\u5668\u6B63\u5728\u62D6\u8D70\u9C7C\u7FA4\u3002","\u4E24\u6761\u8DEF\u90FD\u901A\u5411\u6D77\u6C9F\u3002","\u7A7F\u8FC7\u6700\u540E\u4E00\u5C42\u62E6\u622A\u3002","\u5173\u6389\u706F\uFF0C\u8BA9\u58F0\u6CE2\u66FF\u4F60\u627E\u51FA\u4F0F\u5175\u3002","\u5CA9\u67F1\u540E\u8FD8\u6709\u4E24\u53F0\u9690\u5F62\u5B88\u536B\u3002","\u6700\u540E\u4E00\u9053\u5C01\u9501\u5C31\u5728\u524D\u9762\u3002","\u5B83\u4EEC\u53C8\u80FD\u987A\u7740\u6696\u6D41\u56DE\u5BB6\u4E86\u3002"],Bh=class{constructor(e,t,n){this.world=e,this.audio=t,this.ui=n,this.gear=e_(e),this.seaView=u_(e),this.shotFrom=pe(),this.spare=pe(),this.origin=pe(),this.state={pos:pe(),combat:{focus:pe(),menu:!0,roll:0,punch:0,shake:0,paint:(...r)=>this.gear.paint(this,...r)}},this.air=this.state.combat,this.time=0,this.menu=!0,this.restart()}restart(e){this.run=e?structuredClone(e):Zf();let t=this.run,n=this.state;this.passage=null,t.seals??=[],t.chartSeed??=Math.floor(Math.random()*1e7),this.targets=[],this.bullets=[],this.pulse=this.parry=this.guard=this.dodge=this.dashCd=this.sonarCd=0,this.fire=this.shock=this.hurt=this.hit=this.combo=this.sonarLife=this.bonusShot=0,this.lastHit=null,this.notice="",this.duration=0,this.age=0,this.elapsed=0,this.lock=null,this.sweep=this.roll=0,this.dx=this.dy=this.vx=this.vy=this.kick=0,this.pan=!1,this.mode="arena",this.knot=0,this.seq=0,this.stop=0,this.wave=0,this.stage=t.step,this.dashX=0,this.dashY=0,this.wake=t.step?70:-1,this.gear.reset(),this.world.resetCamera(),this.world.fx.reset(),De.pulse.value=-45;let r=Zi[t.step];Object.assign(n,{s:r,id:0,boost:0,awake:this.wake,bank:0,speed:0,peek:0,tilt:0,pitch:0,yaw:0,bond:t.step>0,age:0}),n.pos.copy(di(r,t.route)),this.air.focus.copy(di(r+14,t.route)),this.air.punch=this.air.roll=this.air.shake=0,this.world.ray.position.copy(di(r+6,t.route)),this.world.ray.rotation.set(0,0,0),this.world.moons.forEach((s,a)=>s.position.copy(di(375+a*40,0))),this.world.medusa.reset(),t.step===8&&t.seals.length<Ji.length&&!Number.isInteger(t.sea)?this.leaveSea():Number.isInteger(t.sea)?this.enterSea(t.sea,t.part):t.after?(delete t.after,this.startFlow()):t.loot?(delete t.loot,this.advance()):this.place(!1)}own(e){return this.run.tools.includes(e)}tell(e,t=2){this.notice=e,this.duration=t}sound(e,t=0){this.menu||this.audio.cue(e,t)}open(e){this.menu=!1,this.air.menu=!1,this.restart(e),!this.passage&&(this.ui.save(e?.after||e?.loot?e:this.run),e?.after||this.tell(d_[this.stage],2.6))}practice(e,t=!1){this.menu=this.air.menu=!1,this.restart({...Zf(),step:Ji[e].gate,saved:1,sea:e,part:t?Ji[e].last:0,practice:!0,bossOnly:t})}enterSea(e,t=0){let n=this.run;this.mode="sea",this.hurt=this.combo=this.dodge=this.pulse=this.guard=0,n.step=this.stage,n.sea=e,n.part=t,n.hp=rn(n.hp,t&&e!==4?4:6),n.streak=0,this.targets.length=this.bullets.length=0,this.gear.reset(),this.duration=0,this.passage=new zh(this),this.ui.checkpoint(n),this.seaView.start(this.passage),t===0||t===Ji[e].last?this.ui.intro(this.passage):this.tell(this.passage.name,1.49)}nextSeaStep(e){let t=this.run;if(e.part+1<e.def.phases){this.enterSea(e.id,e.part+1);return}t.seals.push(e.id),t.charge=100,t.hp=t.life,delete t.sea,delete t.part,this.ui.harvest(e)}leaveSea(){this.passage=null,this.world.resetCamera(),this.world.fx.reset();let e=Ji.findIndex((r,s)=>r.gate<=this.stage&&!this.run.seals.includes(s));if(e!==-1){this.enterSea(e);return}let t=this.run,n=this.state;n.s=Zi[this.stage],n.pos.copy(di(n.s,t.route)),this.air.focus.copy(di(n.s+14,t.route)),this.world.ray.position.copy(di(n.s+5.63,t.route)),this.world.ray.rotation.set(0,0,0),this.place()}challenge(){this.menu=this.air.menu=!1,this.restart({...Zf(),step:4,saved:1,charge:35}),this.nextWave()}nextWave(){let e=++this.wave;this.targets.length=this.bullets.length=0,this.seq=0,this.age=0,this.mode="arena",this.lastHit=null,this.sonarCd=this.dashCd=this.sonarLife=0,this.guard=.68;let t=Vn(5,e+2),n=[[-4.61,-.29],[.03,2.82],[4.5,.34],[.1,-2.52],[-3.76,2.79]],r=Math.random()<.5?1:-1;for(let s=0;s<t;s++){let[a,o]=n[s],l=e>1&&s===2||e>=7&&s===4,c=e>2&&s===0&&e%3!==1,u=s===1&&e%3!==0||s===3&&e>4,h=9+2*e+(s===1?2:0);this.add(c?"shade":"hunter",a*r,o,Zi[4]+12+s%3*1.87,h,.94,{arena:!0,weapon:!0,mirror:l,shield:l||c,laser:u,spread:e%2===0||s===0,swim:.77+.12*Vn(e,6),cd:.4+s*.56,warning:rn(.54,1.13-.047*e),spin:s%2===0?.56:-.48})}this.tell("\u5B88\u6F6E\u3000\xB7\u3000\u7B2C "+e+" \u6CE2",1.44)}provisions(){let e=[{id:"mend",title:"\u7D27\u6025\u7EF4\u4FEE",type:"\u7EF4\u4FEE",text:"\u4FEE\u590D 4 \u683C\u8010\u4E45\uFF0C\u518D\u7ED9\u5408\u51FB\u8865\u5145 30% \u80FD\u91CF\u3002"},{id:"extra",title:"\u52A0\u56FA\u5185\u886C",type:"\u751F\u5B58",text:"\u8010\u4E45\u4E0A\u9650\u589E\u52A0 1 \u683C\uFF0C\u4FEE\u590D 2 \u683C\u8010\u4E45\u3002"},{id:"refill",title:"\u5F15\u6F6E\u5242",type:"\u7206\u53D1",text:"\u7ACB\u5373\u5145\u6EE1\u5408\u51FB\u80FD\u91CF\u3002"}],t=Jf.flat().filter(r=>!this.own(r.id)),n=[];for(;n.length<2&&t.length;)n.push(t.splice(Math.floor(Math.random()*t.length),1)[0]);return this.offers=n.concat(e.slice(0,3-n.length)),this.offers}add(e,t,n,r,s,a,o={}){let l=di(r,this.run.route).add(pe(t,n,0)),c=this.seq++*2.3999+.37,u={kind:e,hp:s,max:s,radius:a,p:l.clone(),fixed:l,seed:c,age:0,flash:0,spin:.3,cd:1.7+this.seq*.31,warn:0,warning:.94,mark:null,shield:!1,shootable:!0,dead:!1,arena:!1,...o};return this.targets.push(u),u}place(e=!0){let t=this.run,n=this.stage,r=Zi[n];if(this.mode="arena",this.age=0,this.knot=0,this.bullets.length=this.targets.length=0,this.lastHit=null,this.seq=0,this.sonarLife=0,this.vx=this.vy=this.dx=this.dy=0,this.world.resetCamera(),e&&(t.step=n,t.hp=Math.min(t.life,Math.max(3,t.hp)),this.ui.save(t),this.tell(d_[n],2.3)),n===0)for(let[s,a]of[[-3.72,.19],[3.72,.19],[0,-2.11]])this.add("seal",s,a,12.4,3,1.1,{arena:!0,spin:.21});else if(n===3)this.mode="fork",this.ui.pick("route",tM);else if(n===8)this.mode="ending",this.bullets=[],this.tell("\u4E00\u6761\u6D04\u6E38\u8DEF\uFF0C\u91CD\u65B0\u901A\u4E86\u3002",4.8),this.audio.play("reply",.75),this.audio.play("rise",.63,.1,.4);else if(n===7)this.boss=this.add("ark",0,0,r+18,124,2.51,{arena:!0,weapon:!0,cd:2.18,spin:.14,warning:1.16,shield:!0}),this.ports(3);else{let s=n===1?0:n===2?1:n===4?2:n===5?3:4,a=[2,3,3,2,3][s];for(let o=0;o<a;o++){let l=n===1&&o===1||n===4&&o!==1,c=s>=3&&(o%2===0||s===3),u=(o-(a-1)*.5)*(a===2?6.4:4.46),h=o%2?1.47:-.34;this.add(c?"shade":"hunter",u,h,r+13+o%2*2,[11,16,18,21,24][s],1.04,{arena:!0,weapon:!0,mirror:l,shield:l||c,swim:1.18+.21*s,cd:.45+o*.66,laser:n===2&&o===1||n===6&&o===1,warning:.98,spread:n===4||n===6&&o!==1,spin:(o%2?-1:1)*.57})}(n===2||n===4)&&this.add("vault",0,-2.63,r+11,5,.97,{arena:!0,spin:-.34})}}ports(e){this.boss.shield=!0,this.knot++;for(let t=0;t<e;t++)this.add("iris",0,0,Zi[7]+16,11,1.17,{arena:!0,orbit:t*at*2/e,spin:-.48})}choose(e){let t=this.run;if(this.mode==="fork")t.route=e===0?-1:1,this.ui.save(t),this.startFlow();else if(this.mode==="loot"){let n=this.wave?this.offers:Jf[[1,4,6].indexOf(this.stage)];if(!n[e])return;let r=n[e];if(r.id==="mend"?(t.hp=Vn(t.life,t.hp+4),t.charge=Vn(100,t.charge+30)):r.id==="extra"?(t.life++,t.hp=Vn(t.life,t.hp+2)):r.id==="refill"?t.charge=100:t.tools.push(r.id),r.id==="reef"&&(t.life+=3),(r.id==="reef"||r.id==="siphon")&&(t.hp=t.life),r.id==="nova"&&(t.charge=100),this.wave){this.nextWave();return}this.startFlow(),this.tell("\u5DF2\u88C5\u914D\u3000\xB7\u3000"+r.title)}}startFlow(){let e=this.stage,t=this.run,n=Zi[e];this.age=0,this.mode="flow",this.seq=0,this.targets.length=this.bullets.length=0,this.guard=1,this.pan=!1,this.lastHit=null,e===0&&(this.wake=0,this.state.bond=!0,this.audio.play("rise",.89),this.audio.play("reply",.62,.24,1.4));let r=(o,l,c)=>this.add("gate",l,c,o,1,1.56,{shootable:!1,net:e===0?o===30||o===41:e===3?(o-222)%22===11:o-n<25||o-n>42}),s=(o,l,c)=>this.add("mine",l,c,o,2,.94,{spin:.56}),a=(o,l,c)=>this.add("vault",l,c,o,3,.86);if(e===0){for(let[o,l,c]of[[13,-.42,0],[30,2.52,.96],[41,-2.58,.03],[55,1.84,1.24]])r(o,l,c);s(29,-1.3,.34),s(44,1.1,.24),a(56,-2.72,-.76),this.tell("\u5E7C\u9CD0\u8131\u56F0\u4E86\u3000\xB7\u3000\u7A7F\u8FC7\u84DD\u73AF\u79EF\u6512\u5408\u51FB\u80FD\u91CF",3.55)}else if(e===3)if(t.route===-1){for(let o=0;o<8;o++)r(222+o*11,1.74*ie(o*1.82+.48),1.87*Me(o*1.49)),o>1&&s(223+o*11,-1.8*ie(o*1.82),-1.88*Me(o*1.49));this.tell("\u94F6\u9C7C\u62F1\u3000\xB7\u3000\u7A7F\u8FC7 4 \u4E2A\u84DD\u73AF\uFF0C\u589E\u52A0 2 \u683C\u8010\u4E45",3)}else{for(let o=0;o<6;o++)a(225+15*o,1.44*ie(2.49*o),1.53*Me(o*2.1)),s(229+15*o,-.74*ie(o),-.93*Me(o)),o%2===0&&this.add("hunter",.79,2.12,235+15*o,6,.77,{weapon:!0,cd:.85,swim:.41});this.tell("\u6C34\u6BCD\u5CE1\u3000\xB7\u3000\u51FB\u7834 3 \u4E2A\u8D27\u8231\uFF0C\u5F3A\u5316\u706B\u529B",3)}else if(e===7)this.tell("\u6BCD\u8230\u89E3\u4F53\u3000\xB7\u3000\u8DDF\u4E0A\u5E7C\u9CD0\uFF0C\u56DE\u5230\u65CF\u7FA4",4),this.audio.play("rise",.85);else{let o=Zi[e+1]-n;for(let l=0;l<Math.floor(o/12);l++){let c=n+12+l*11.81,u=l%2===0?-1:1,h=1.4+.66*Me(l*1.86+e);l%3===2||e===2&&l===1?a(c,u*2.2,Me(l)*1.34):r(c,u*h,1.36*ie(l*1.68+e)),s(c+.66,-u*1.53,-1.45*Me(1.71*l)),e>2&&s(c+4,u*2.94,1.65*ie(l*1.47+e)),e>=4&&l%3===1&&this.add("hunter",u*2.7,1.53,c+6,4,.82,{weapon:!0,cd:1.23,swim:.83})}this.tell(e===2?"\u53CC\u5C94\u5CE1\u5C31\u5728\u524D\u65B9":e>=4?"\u8FFD\u4E0A\u6BCD\u8230\u3000\xB7\u3000\u7559\u610F\u6DF1\u6D77\u4F0F\u5175":"\u91D1\u85FB\u6797\u3000\xB7\u3000\u770B\u51C6\u7A7A\u9699\u7A7F\u8FC7\u96F7\u533A")}}finishArena(){this.mode="cleared",this.age=0,this.bullets.length=0,this.stage>0&&!this.wave&&(this.run.hp=Vn(this.run.life,this.run.hp+1)),this.stage===0&&(this.run.saved++,this.audio.play("call",.42)),this.sound("release"),this.tell(this.wave?"\u7B2C "+this.wave+" \u6CE2\u6E05\u7A7A\u3000\xB7\u3000"+this.run.points+" \u5206":this.stage===7?"\u5C01\u9501\u89E3\u9664\u3000\xB7\u3000\u6BCD\u8230\u6C89\u6CA1":this.stage===0?"\u8131\u56F0\u3000\xB7\u3000\u5E7C\u9CD0\u56DE\u5E94\u4E86\u4F60":"\u6C34\u57DF\u5DF2\u6E05\u7A7A\u3000\uFF0B 1 \u8010\u4E45",1.35)}advance(){this.wave?(this.mode="loot",this.ui.pick("loot",this.provisions())):[1,4,6].includes(this.stage)?(this.mode="loot",this.ui.save({...this.run,loot:!0}),this.ui.pick("loot",Jf[[1,4,6].indexOf(this.stage)])):this.startFlow()}arrive(){let e=this.run;this.stage===3&&(e.route===-1&&e.rings>=4&&(e.life+=2,e.hp=Vn(e.life,e.hp+2),e.bonus=1),e.route===1&&e.caches>=3&&(e.bonus=2)),++this.stage,this.leaveSea(),!this.passage&&this.stage===4&&this.tell(e.bonus===1?"\u7A7F\u73AF\u6210\u529F\u3000\xB7\u3000\u8010\u4E45\u4E0A\u9650 \uFF0B2":e.bonus===2?"\u8D27\u8231\u56DE\u6536\u6210\u529F\u3000\xB7\u3000\u706B\u529B \uFF0B35%":"\u9519\u8FC7\u5CE1\u8C37\u5956\u52B1\u3000\xB7\u3000\u7EE7\u7EED\u7A81\u7834",3)}points(e){let t=this.run;t.streak=this.combo>0?t.streak+1:1,this.combo=4.28,t.best=rn(t.streak,t.best);let n=eM(e*Vn(4,1+.25*(t.streak-1))*(1+.18*rn(0,this.wave-1)));return t.points+=n,t.charge=Vn(100,t.charge+6),n}damage(e,t,n=!1){if(!e||e.dead||e.shield||!e.shootable)return;let r=this.run;if(e.hp-=t,e.kind==="ark"&&this.knot===1&&(e.hp=rn(62,e.hp)),e.flash=.09,this.hit=.111,this.gear.burst(e.p,1,4),r.charge=Vn(100,r.charge+.65),e.hp>0){n||this.sound("hit",(e.p.x-this.state.pos.x)*.068);return}if(e.dead=!0,e.kind==="vault"&&(r.saved++,this.stage===3&&r.caches++,this.audio.play("reply",.23,0,.1,!1,1.51),this.tell("\u83B7\u6551\u7684\u9C7C\u7FA4\u3000\uFF0B1",1.13),this.world.fx.burst(e.p,1)),e.kind==="iris"&&!this.targets.some(s=>s.kind==="iris"&&!s.dead)&&(this.boss.shield=!1,this.tell("\u62A4\u76FE\u74E6\u89E3\u3000\xB7\u3000\u96C6\u4E2D\u653B\u51FB\u6BCD\u8230\u6838\u5FC3",2.12)),this.gear.burst(e.p,0,e.kind==="ark"?168:44),this.world.fx.burst(e.p),this.sound("break",(e.p.x-this.state.pos.x)*.07),this.kick=rn(this.kick,e.kind==="ark"?.23:.066),r.kills++,this.own("siphon")&&!(r.kills%2)&&(r.hp=Vn(r.life,r.hp+1)),this.own("spark")&&(this.bonusShot=1),this.ui.reward(e.p,this.points(e.kind==="ark"?1250:e.kind==="mine"?70:e.kind==="vault"?245:160)),e.kind==="mine")for(let s of this.targets)!s.dead&&e.p.distanceToSquared(s.p)<20&&this.damage(s,4,!0)}wound(e=1){if(this.guard>0||this.menu||this.mode==="dead"||this.mode==="ending")return;let t=this.run;t.hp=rn(0,t.hp-e),t.hurt++,t.streak=0,this.hurt=.51,this.kick=.173,this.combo=0,this.guard=1.19,this.sound("hurt"),this.gear.burst(this.state.pos,2,38),t.hp||(this.mode="dead",this.ui.end(!1))}trigger(e,t){if(!(!["flow","arena"].includes(this.mode)||this.menu)){if(e==="dash"&&this.dashCd<=0){if(this.dodge=.303,this.guard=rn(.42,this.guard),this.dashCd=this.own("jet")?.68:1.38,this.dashX=t.x,this.dashY=t.y,Oh(t.x,t.y)<.28&&(this.dashX=this.dx>.15?-1:1,this.dashY=0),this.sound("dash"),this.gear.burst(this.state.pos,1,22),this.own("jet"))for(let n of this.nearest().slice(0,2))this.gear.bolt(this.state.pos,n.p),this.damage(n,3,!0)}else if(e==="sonar"&&this.sonarCd<=0){this.sonarCd=this.own("surge")?2.3:this.stage===1?2.6:3.85,this.sonarLife=3.48,this.pulse=.79,this.parry=.63,this.origin.copy(this.state.pos),De.fromPos.value.copy(this.origin),De.pulse.value=this.time,this.audio.play("call",.41,.06,0,!1,1.38),this.sound("wave");for(let n of this.targets){n.kind==="shade"&&(n.shield=!1);let r=n.p.distanceTo(this.state.pos);(this.own("tide")&&r<24||n.kind==="mine"&&r<9)&&this.damage(n,4,!0)}this.reflect(16)}else if(e==="ult"&&this.run.charge>=99.99&&this.stage>0){let n=this.nearest(!0).filter(r=>(!r.shield||this.own("nova")&&r.kind==="shade")&&r.p.distanceToSquared(this.state.pos)<865);if(!n.length){this.tell("\u7B49\u76EE\u6807\u9760\u8FD1\u518D\u5408\u51FB",1.2);return}this.guard=rn(this.guard,1.66),this.pulse=.79,this.origin.copy(this.state.pos),this.parry=.42,this.audio.play("reply",.73,.16,0,!1,1.14),this.sound("wave"),this.gear.burst(this.world.ray.position,1,70),this.kick=.164;for(let r of n)this.own("nova")&&r.kind==="shade"&&(r.shield=!1),this.gear.bolt(this.world.ray.position,r.p),this.damage(r,this.own("nova")?16:8,!0);this.run.charge=0,this.tell("\u5C7F\u9CD0\u5408\u51FB",1.3)}}}nearest(e=!1){let t=this.state.pos;return this.targets.filter(n=>n.shootable&&!n.dead&&(e||!n.shield)&&t.z-n.p.z>-.92&&t.z-n.p.z<33).sort((n,r)=>n.p.distanceToSquared(t)-r.p.distanceToSquared(t))}reflect(e){let t=0;for(let n of this.bullets){if(n.spent||n.p.distanceToSquared(this.state.pos)>e*e)continue;n.spent=!0,t++;let r=this.targets.find(a=>a.mirror&&!a.dead&&a.shield),s=n.owner.shield&&n.owner.mirror?n.owner:r||(n.owner.dead||n.owner.shield?this.nearest()[0]:n.owner);s?.mirror&&s.shield&&(s.shield=!1,this.gear.burst(s.p,1,48),this.sound("break")),s&&(this.gear.bolt(n.p,s.p),this.damage(s,this.own("surge")?6:4,!0)),this.gear.burst(n.p,1,14)}t&&(this.run.counters+=t,this.points(t*90),this.sound("release"),this.guard=rn(.42,this.guard),this.tell("\u58F0\u6CE2\u53CD\u51FB\u3000\xD7 "+t,1.21))}shoot(e,t,n){if(this.fire>0)return;let r=(n?.73:1)*(this.run.bonus===2?1.35:1);this.fire+=this.own("spark")?.101:.146;let s=this.state.pos,a=this.shotFrom.copy(s).add(pe(.43,.078,-.49)),o=t;if(this.run.shots++,e){if(o=e.p,e.shield)this.gear.burst(e.p,1,5),this.duration<.36&&this.tell(e.mirror?"\u53CD\u5F39\u7EA2\u5F39\uFF0C\u51FB\u788E\u84DD\u76FE":e.kind==="shade"?"\u58F0\u6CE2\u80FD\u8BA9\u6F5C\u4F0F\u673A\u663E\u5F62":"\u5148\u6467\u6BC1\u65CB\u8F6C\u7684\u4F9B\u80FD\u9501",1.06);else if(this.run.landed++,this.own("lance")&&e===this.lastHit&&(r*=1.85),this.bonusShot&&(this.bonusShot=0,r*=3),this.damage(e,r),this.own("split")){let l=this.nearest().filter(c=>c!==e&&c.p.distanceTo(e.p)<13)[0];l&&(this.gear.bolt(e.p,l.p),this.damage(l,.65*r,!0))}}this.lastHit=e,this.gear.bolt(a,o),this.sound("fire"),this.kick=rn(.021,this.kick)}aim(e,t){let n=null,r=1/0,s=t.cursor,a=e.aspect;for(let o of this.targets){let l=o.screen||(o.screen=pe());l.copy(o.p).project(e);let c=o.p.distanceTo(e.position);if(o.inFrame=!(o.dead||l.z>1||l.z<0||c>41||Ii(l.x)>1.08||Ii(l.y)>1.15),!o.inFrame||(o.extent=o.radius*(o.kind==="ark"?.78:.92)*e.projectionMatrix.elements[5]/rn(1,c),o.clear=this.world.seaFloor.sweep(e.position,o.p,.09)>.955,!o.shootable||!o.clear||c>(t.auto?25:35)||o.p.z>this.state.pos.z+.77||t.auto&&o.shield))continue;let u=Oh((l.x-s.x)*a,l.y-s.y);if(!t.auto&&u>rn(.066,o.extent*1.19+.022))continue;let h=t.auto?(o.shield?3:0)+c*.043+u*.26:u/(.12+o.extent)+(o.shield?.24:0);h<r&&(n=o,r=h)}if(this.lock=n,t.fire&&["flow","arena"].includes(this.mode)&&(!t.auto||n)){let o=pe(s.x,s.y,.8).unproject(e).sub(e.position).normalize().multiplyScalar(28).add(e.position);this.shoot(n,o,t.auto)}}attack(e){let t=this.state.pos;if(e.laser)this.gear.bolt(e.p,e.mark,2),Oh(t.x-e.mark.x,t.y-e.mark.y)<1.72&&this.wound(2),this.sound("beam");else{let n=e.kind==="ark"?this.knot>1?7:5:e.spread?3:1;for(let r=0;r<n;r++){let s=r-(n-1)*.5,a=e.mark.clone(),o=.73*ie(e.age*1.07);a.x+=s*1.67*Me(o),a.y+=s*1.67*ie(o);let l=a.sub(e.p).normalize().multiplyScalar(e.kind==="ark"?14:11.75);this.bullets.push({p:e.p.clone(),vel:l,owner:e,life:3.48})}this.sound("blast",Ue((e.p.x-t.x)*.09,-1,1))}e.warn=0,e.mark=null,e.cd=e.kind==="ark"?this.knot>1?.74:1.17:rn(.65,2.01+.31*Me(e.seed+e.age)-this.wave*.115)}tickTargets(e){let t=this.run,n=this.state,r=n.pos,s=this.time;this.mode==="arena"&&this.stage===7&&this.knot===1&&!this.boss.shield&&this.boss.hp<=62&&!this.boss.dead&&(this.ports(4),this.boss.laser=!0,this.boss.cd=1,this.tell("\u6BCD\u8230\u8FC7\u8F7D\u3000\xB7\u3000\u7EA2\u8272\u5149\u675F\u53EA\u80FD\u95EA\u907F",2.25));for(let a of this.targets){if(a.dead)continue;a.age+=e,a.flash=rn(0,a.flash-e);let o=a.p,l=a.fixed,c=r.z-l.z,u=a.kind;if(!(c>53)){if(o.copy(l),u==="seal")o.y+=.31*ie(s*1.38),o.x+=.57*Me(s*.51);else if(u==="ark")o.x+=1.24*ie(s*.51),o.y+=.88*Me(s*.68);else if(u==="iris"){let h=a.orbit+s*(this.knot===1?.48:-.66);o.copy(this.boss.p),o.x+=5.05*Me(h),o.y+=3.34*ie(h),o.z+=2.77+.47*ie(h*2)}else o.x+=(a.swim||.17)*ie(s*1.28+a.seed),o.y+=(a.swim||.25)*.79*ie(s*1.58-a.seed);if(u==="shade"&&(a.shield=this.sonarLife<=0),u!=="seal"&&u!=="ark")for(let h=0;h<4;h++){let d=this.world.seaFloor.range(o);if(d>a.radius+.22)break;this.world.seaFloor.normal(o,this.spare),this.spare.lengthSq()<.08&&this.spare.set(0,1,0),o.addScaledVector(this.spare,Vn(.52,a.radius+.23-d))}if(!this.menu&&(a.weapon&&c<23&&c>2.81&&(a.warn>0?(a.warn-=e,a.warn<=0&&(this.attack(a),u==="ark"&&this.knot>1&&(a.laser=!a.laser))):(a.cd-=e)<=0&&(a.warn=a.warning,a.mark=r.clone(),this.mode==="flow"&&(a.mark.z-=n.speed*.7),this.sound("alert",(o.x-r.x)*.08))),this.mode==="flow")){if(u==="gate"&&Ii(r.z-o.z)<.36&&Oh(o.x-r.x,o.y-r.y)<1.71)this.gear.burst(o,1,29),this.sound("ring"),this.ui.reward(o,this.points(130)),t.charge=Vn(100,t.charge+14),this.stage===3&&t.rings++,this.own("reef")&&(t.hp=Vn(t.life,t.hp+1)),this.guard=rn(this.guard,.58),a.dead=!0;else if(u==="gate"&&a.net&&r.z<=o.z){if(this.dodge>0){let h=this.points(155);this.tell("\u7A7F\u7F51\u95EA\u907F\u3000\uFF0B"+h,.8)}else this.wound(2),this.tell("\u7535\u7F51\u3000\xB7\u3000\u7A7F\u84DD\u73AF\u6216\u95EA\u907F",1.4);this.gear.burst(r,2,17),a.dead=!0}else u!=="gate"&&r.distanceToSquared(o)<2.31&&(this.dodge>0?this.damage(a,10):(this.wound(),this.gear.burst(o,2),a.dead=!0));o.z>r.z+2.86&&(a.dead=!0)}}}this.parry>0&&this.reflect(13.2);for(let a of this.bullets)if(!a.spent){if(a.life-=e,a.p.addScaledVector(a.vel,e),this.world.seaFloor.range(a.p)<.27){a.spent=!0;continue}a.p.distanceToSquared(r)<.876&&(this.dodge>0?(this.points(85),this.tell("\u64E6\u8EAB\u95EA\u907F",.78)):this.wound(),this.gear.burst(a.p,2,14),a.spent=!0)}this.bullets=this.bullets.filter(a=>!a.spent&&a.life>0&&a.p.z<r.z+3)}swim(e,t){let n=this.state,r=this.run,s=this.stage,a=this.mode==="flow",o=this.dodge>0,l=s===0&&this.age<7.6?3.6:s===3?r.route===1?5.55:6.61:6.28,c=a?l:0;n.speed=Xe(n.speed,c,1-Gt(-e*7.6));let u=Zi[s+1]??590;a&&(n.s=Vn(u,n.s+e*rn(1.6,n.speed)));let h=pi(n.s,202,218)*(1-pi(n.s,303,320)),d=Xe(5.84,r.route===1?1.91:2.25,h),f=s===3&&r.route===-1?h*(1.61*ie(this.time*1.53)+.76*Me(this.time)):0,p=o?this.dashX*13.11:t.x*6.48+f,b=o?this.dashY*13.11:t.y*5.82,_=o?25:13;this.vx=Xe(this.vx,p,1-Gt(-e*_)),this.vy=Xe(this.vy,b,1-Gt(-e*_)),this.dx=Ue(this.dx+e*this.vx,-d,d),this.dy=Ue(this.dy+e*this.vy,-3.14,3.47);let m=pi(n.s,190,201)*(1-pi(n.s,213,220)),M=di(n.s,r.route);if(this.menu)n.pos.copy(M);else{let T=this.mode==="cleared"||this.mode==="ending"?Gt(-e*2.8):1;this.dx*=T,this.dy*=T;let E=M.clone();E.x+=this.dx*(1-.88*m),E.y+=this.dy*(1-.68*m),E.y=rn(E.y,wn(E.x,n.s)+2.28);let D=this.world.player;n.tilt=Xe(n.tilt,this.vy*.034,1-Gt(-e*7)),n.bank=Xe(n.bank,this.vx*.079,1-Gt(-e*8));let C=this.world.seaFloor;if(!C.fit(E,D.quaternion,C.body,null,9)||Ii(E.z-M.z)>.58){for(let v of[.66,.36,0])if(E.lerpVectors(M,E,v),C.fit(E,D.quaternion,C.body,null,10)&&Ii(E.z-M.z)<.52)break}n.pos.copy(E),m<.01&&(this.dx=Ue(E.x-M.x,-d,d),this.dy=Ue(E.y-M.y,-3.14,3.47))}n.boost=Xe(n.boost,o?1:a?.46:0,1-Gt(-e*7.15)),n.awake=this.wake<0?-1:this.wake*1.73+.99,n.id=this.mode==="ending"?17:s===0?0:s<=2?4:s<=4?7:s<7?13:16,n.bond=s!==0||a||this.mode==="cleared",n.age=this.age;let x=this.world.ray;if(x.visible=!0,!n.bond||this.menu)x.position.copy(di(12.4,0)),x.position.y+=.31*ie(this.time*1.38),x.position.x+=.57*Me(this.time*.51),x.rotation.set(.23,2.91+.18*ie(this.time*.61),-.12+.071*ie(this.time));else{let T=di(n.s+5.63,r.route),E=a?1:0;if(T.x+=Xe(-3.46,1.35,E)*(1-h)+this.dx*.37,T.y+=Xe(-.61,.62,E)+this.dy*.41+.44*ie(this.time*1.48),a){let v=this.targets.find(w=>w.kind==="gate"&&!w.dead&&Ii(T.z-w.p.z)<6.4);if(v){let w=1-pi(Ii(T.z-v.p.z-1.2),1.8,5.2);T.x=Xe(T.x,v.p.x,w),T.y=Xe(T.y,v.p.y,w)}for(let w of this.targets){if(w.dead||w.kind==="gate"||Ii(T.z-w.p.z)>4.6||Ii(T.x-w.p.x)>3.5)continue;let B=(1-pi(Ii(T.z-w.p.z-1.2),1.1,4.3))*(1-pi(Ii(T.x-w.p.x),2.57,3.5));T.y=Xe(T.y,rn(T.y,w.p.y+2.14),B)}}this.mode==="ending"&&(T.z-=this.age*2.23,T.y+=this.age*.6);let D=this.world.seaFloor;D.lead(T,x.quaternion,n.pos,x.position,!0);let C=x.position.clone();x.position.lerp(T,1-Gt(-e*(this.stage===0&&this.wake<2?.96:4.78)));let S=x.rotation.y;x.rotation.y+=Math.atan2(ie(-S),Me(-S))*(1-Gt(-e*2.43)),x.rotation.x=-.11+.085*ie(this.time*.72),x.rotation.z=Xe(x.rotation.z,-n.bank*.54+.131*Me(this.time*1.1),1-Gt(-e*3)),D.lead(x.position,x.quaternion,n.pos,C,!0)}let y=di(n.s+(a?8:14),r.route);y.x+=this.dx*(a?.49:.11),y.y+=this.dy*(a?.51:.17),this.menu&&(y.y+=.31),this.air.focus.lerp(y,1-Gt(-e*6)),this.air.shake=this.kick,this.air.roll=o?.057*ie(this.dodge/.303*at)*this.dashX:0,this.air.punch=this.pulse*1.54}tick(e,t){let n=this.state;if(this.time+=e,this.passage){this.passage.tick(e,t);return}if(!this.menu){this.run.time+=e,this.age+=e,this.wake>=0&&(this.wake+=e),this.duration-=e,this.kick*=Gt(-e*14);for(let r of["dodge","dashCd","sonarCd","parry","pulse","hurt","hit","guard","combo","sonarLife"])this[r]=rn(0,this[r]-e);this.fire=t.fire?rn(-e,this.fire-e):rn(0,this.fire-e),this.combo||(this.run.streak=0),t.dash&&this.trigger("dash",t),t.sonar&&this.trigger("sonar",t),t.ult&&this.trigger("ult",t),t.dash=t.sonar=t.ult=!1}this.swim(e,t),this.tickTargets(e),this.menu||(this.aim(this.world.cam,t),this.mode==="arena"&&this.targets.every(r=>r.dead)?this.finishArena():this.mode==="cleared"&&this.age>1.48?this.advance():this.mode==="flow"&&n.s>=Zi[this.stage+1]?this.arrive():this.mode==="ending"&&this.age>7.4&&(this.mode="won",this.ui.end(!0))),this.world.draw(this.time,e,n),this.menu||(this.audio.tick(e,n),this.ui.observe(n,this.time,e))}status(){if(this.passage)return this.passage.status();let e=this.stage,t=this.run,n=this.targets.filter(o=>!o.dead&&o.arena).length,r=e===3&&t.route?t.route===1?"\u6C34\u6BCD\u5CE1":"\u94F6\u9C7C\u62F1":nM[e],s="",a="";if(this.mode==="arena"?e===0?(s="\u51FB\u788E\u9501\u6263\u3000"+(3-n)+" / 3",a=this.ui.touch?"\u70B9\u4F4F\u91D1\u8272\u9501\u6263\u5C04\u51FB\uFF0C\u6216\u6309\u4F4F\u53F3\u4FA7\u5C04\u51FB\u952E":"\u9F20\u6807\u7784\u51C6\u91D1\u8272\u9501\u6263\uFF0C\u6309\u4F4F\u5DE6\u952E\u5C04\u51FB"):e===7?(s=this.boss.shield?"\u6467\u6BC1\u4F9B\u80FD\u9501\u3000\xD7 "+(n-1):"\u653B\u51FB\u6BCD\u8230\u7684\u7EA2\u8272\u6838\u5FC3",this.boss.laser?a="\u5149\u675F\u5373\u5C06\u626B\u5C04\u3000\xB7\u3000\u4FA7\u5411\u95EA\u907F":a="\u58F0\u6CE2\u53EF\u4EE5\u628A\u6574\u6392\u70AE\u5F39\u6253\u56DE\u53BB"):(s=(e===1?"\u51FB\u9000\u6355\u635E\u673A":e===2?"\u89E3\u6551\u88AB\u56F0\u9C7C\u7FA4":e===4?"\u7A81\u7834\u5C01\u9501":e===5?"\u627E\u51FA\u6F5C\u4F0F\u673A":"\u6E05\u7406\u70ED\u6CC9\u5B88\u536B")+"\u3000\xD7 "+n,this.targets.some(o=>!o.dead&&o.kind==="shade"&&o.shield)?a=this.ui.touch?"\u4F7F\u7528\u58F0\u6CE2\u8BA9\u9690\u5F62\u76EE\u6807\u73B0\u8EAB":"\u6309 F \u58F0\u6CE2\u63A2\u6D4B\u3000\xB7\u3000\u7D2B\u8272\u6838\u5FC3\u663E\u5F62\u540E\u5F00\u706B":this.targets.some(o=>o.laser&&o.warn>0)?a="\u7EA2\u7EBF\u9501\u5B9A\u3000\xB7\u3000\u6A2A\u79FB\u8EB2\u5F00\u5149\u675F":(e===1||this.age<4)&&(a=this.ui.touch?"\u5DE6\u53F3\u6E38\u52A8\u907F\u5F00\u7EA2\u5F39\uFF0C\u70B9\u58F0\u6CE2\u53CD\u51FB":"\u7EA2\u5F39\u9760\u8FD1\u65F6\u6309 F \u53CD\u51FB\uFF0C\u7A7A\u683C\u5411\u79FB\u52A8\u65B9\u5411\u95EA\u907F")):this.mode==="flow"?(s="\u7A7F\u8D8A\u96F7\u533A\u3000"+Math.ceil(Zi[e+1]-this.state.s)+" m",e===3&&(s=t.route===-1?"\u6025\u6D41\u7A7F\u73AF\u3000"+t.rings+" / 4":"\u51FB\u7834\u8D27\u8231\u3000"+t.caches+" / 3"),e===7&&(s="\u5E26\u5E7C\u9CD0\u56DE\u5BB6"),e===0?a=this.ui.touch?"\u5DE6\u4FA7\u6447\u6746\u63A7\u5236\u6E38\u52A8\u3000\xB7\u3000\u7A7F\u84DD\u73AF\uFF0C\u51FB\u7834\u6C34\u96F7":"W S \u4E0A\u4E0B\u6E38\u52A8\u3000\xB7\u3000A D \u6A2A\u79FB\u3000\xB7\u3000\u7A7F\u84DD\u73AF\uFF0C\u51FB\u7834\u6C34\u96F7":e===3?a=t.route===-1?"\u5728\u6025\u6D41\u91CC\u8C03\u6574\u65B9\u5411\u3000\xB7\u3000\u84DD\u73AF +2 \u8010\u4E45\u5956\u52B1":"\u91D1\u8272\u8D27\u8231\u5F3A\u5316\u540E\u7EED\u706B\u529B\u3000\xB7\u3000\u63D0\u9632\u62E6\u622A\u5F39":e<7&&this.age<3.7&&(a="\u84DD\u73AF\u4E3A\u5408\u51FB\u5145\u80FD\u3000\xB7\u3000\u91D1\u8272\u8D27\u8231\u91CC\u6709\u88AB\u56F0\u7684\u9C7C")):s=this.mode==="ending"?"\u6D04\u6E38\u6210\u529F":"\u89E3\u9664\u5C01\u9501",t.charge>=99.99&&e>0&&n>0&&this.nearest().length>0&&(a=this.ui.touch?"\u5408\u51FB\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u51FB\u5408\u51FB":"\u6309 E \u91CA\u653E\u5C7F\u9CD0\u5408\u51FB\u3000\xB7\u3000\u540C\u65F6\u6253\u51FB\u6240\u6709\u66B4\u9732\u7684\u6838\u5FC3"),this.mode==="flow"&&this.nextRing()?.net&&(a=this.ui.touch?"\u5BF9\u51C6\u84DD\u73AF\u7A7F\u8FC7\u7535\u7F51\uFF0C\u4E5F\u53EF\u4EE5\u8D34\u8FD1\u540E\u95EA\u907F":"\u7EA2\u8272\u7535\u7F51\u3000\xB7\u3000\u6E38\u8FDB\u84DD\u73AF\uFF0C\u6216\u8D34\u8FD1\u540E\u6309\u7A7A\u683C\u7A7F\u7F51"),this.mode==="arena"&&this.targets.some(o=>o.mirror&&!o.dead&&o.shield)){let o=this.parryReady();s="\u53CD\u5F39\u7EA2\u5F39\u51FB\u788E\u84DD\u76FE",a=o?this.ui.touch?"\u73B0\u5728\u70B9\u51FB\u58F0\u6CE2\u53CD\u51FB\uFF01":"\u73B0\u5728\u6309 F \u53CD\u51FB\uFF01":this.ui.touch?"\u7EA2\u5F39\u98DE\u6765\u65F6\u70B9\u58F0\u6CE2":"\u770B\u5230\u7EA2\u5F39\u98DE\u6765\u65F6\u6309 F \u6216\u9F20\u6807\u53F3\u952E"}else this.mode==="arena"&&this.targets.some(o=>!o.dead&&o.laser&&o.warn>0)&&(a="\u5149\u675F\u65E0\u6CD5\u53CD\u5F39\u3000\xB7\u3000\u6A2A\u5411\u95EA\u907F");return this.wave&&(r="\u5B88\u6F6E\u3000/\u3000\u7B2C "+this.wave+" \u6CE2",this.mode==="arena"&&!this.targets.some(o=>o.mirror&&o.shield&&!o.dead)&&(s="\u51FB\u9000\u673A\u7FA4\u3000\xD7 "+n)),{place:r,title:s,guide:a}}parryReady(){return this.sonarCd<=0&&this.bullets.some(e=>e.p.distanceToSquared(this.state.pos)<245)}nextRing(){let e=this.state.pos;return this.targets.find(t=>!t.dead&&t.kind==="gate"&&e.z>=t.p.z&&e.z-t.p.z<21)}}});function __(i,e,t){let n=innerWidth,r=innerHeight,s=Ue(r/820,.75,1.6),a=({x:f,y:p},b=0)=>{let _=pe(f,b,-p).project(t);return[(1+_.x)*n*.5,(1-_.y)*r*.5]};i.clearRect(0,0,n,r),i.save(),i.lineJoin="round",i.lineCap="round",i.textAlign="center",i.textBaseline="middle",i.shadowColor="#02101fc9",i.shadowBlur=4;function o(f,p,b,_,m=16){i.font="600 "+m*s+"px system-ui",i.fillStyle=_,i.fillText(f,p,b)}function l(f,p,b,_,m=1,M=2){i.strokeStyle=_,i.lineWidth=M*s,i.beginPath(),i.arc(f,p,b*s,-$o/2,-$o/2+m*2*$o),i.stroke()}function c(f,p,b){i.fillStyle=p,i.beginPath(),f.forEach((_,m)=>m?i.lineTo(...a(_)):i.moveTo(...a(_))),i.closePath(),i.fill(),b&&(i.strokeStyle=b,i.lineWidth=1.4,i.stroke())}let u=e.playerMarker||e.p,[h,d]=a(u,u.h||0);if(e.id<4){let f=Ue(22*s,13,33)*(e.id===3?1.16:.94);for(let p=0;p<4;p++){let b=$o*(p*.5+.125);i.strokeStyle=e.flash>.1?ec:e.id===3?Qo:"#f6ffeda6",i.lineWidth=(e.id===3?2.2:1.5)*s,i.beginPath(),i.arc(h,d,f,b,b+.61),i.stroke()}}if(e.id===0&&e.boss&&e.mark&&e.attackTime<4.48){let f=e.origin,p=e.mark.x-f.x,b=e.mark.y-f.y,_=Math.hypot(p,b)||1,m=(M,x)=>({x:f.x+(M*p-x*b)/_,y:f.y+(M*b+x*p)/_});c([m(0,-.37),m(19,-1.14),m(19,1.14),m(0,.37)],e.held?"#ff4c3565":"#ffda842e",e.held?ec:tc)}if(e.id===1){e.goals.forEach((p,b)=>{let[_,m]=a(p,1.87),M=e.lit===b||e.echo===null&&e.hintTime>0&&e.answer[e.count]===b;i.fillStyle=M?Ca[b]:"#011423bf",i.beginPath(),i.arc(_,m,s*(M?24:15),0,$o*2),i.fill(),o(String(b+1),_,m+1,M?"#061724":Ca[b],M?26:17),l(_,m,M?27:16,Ca[b])});let f=32*s;for(let p=0;p<e.required;p++){let b=n*.5+f*(p-(e.required-1)*.5),_=r*.772,m=e.echo===null&&p<e.count,M=m?Ca[e.answer[p]]:e.echo===null&&p===e.count?tc:"#ceeff5a1";e.echo!==null&&Math.floor(e.echo/.98)===p?o(e.sequence[p]+1,b,_,Ca[e.sequence[p]],23):m?o(e.answer[p]+1,b,_,M):l(b,_,p===e.count?6:4,M)}}if(e.id===2){for(let f of e.hazards){if(Math.abs(f.y-e.cam)>20)continue;let p=[f];for(let b=-14;b<=14;b++){let _=f.angle+b/14*f.half,m={x:f.x+m_(_)*f.reach,y:f.y+g_(_)*f.reach};p.push(m)}f.y>e.cam-9&&c(p,e.pulse>3.8?"#50ffd620":e.litUp?"#ff512839":"#ffac4825","#ffcf8755")}l(h,d,35,"#041f2c66",1,3),l(h,d,35,e.focus?Qo:ec,e.focus||e.charge,3),e.charge>.1?o("\u8B66\u6212 "+Math.round(e.charge*100)+"%",h,d+55*s,ec,14):e.hidden&&!e.focus&&o("\u5C4F\u606F",h,d+52*s,Qo,13)}if(e.id===3&&e.mark){let[f,p]=a(e.mark,1.12);l(f,p,35,ec),l(f,p,e.hitIn/2.23*35,tc),o(e.hitIn.toFixed(1),f,p-44*s,tc)}if(e.id===4&&n>760&&o(rM(e.speed*3.6)+" km/h",n*.918,r*.13,Qo,14),e.target&&!e.won){let[f,p]=a(e.target),b=Ue(f,38,n-38),_=Ue(p,r*.25,r*.76),m=iM(p-d,f-h);if(Math.hypot(p-d,f-h)>60*s){let x=e.id===0&&e.goals[e.count]?.follows,y=x?Qo:tc;i.save(),i.translate(h+g_(m)*49*s,d+m_(m)*49*s),i.rotate(m),i.scale(s,s),i.beginPath(),i.moveTo(10,0),i.lineTo(-6,-7),i.lineTo(-2,0),i.lineTo(-6,7),i.closePath(),i.fillStyle=y,i.fill(),i.restore(),e.id!==4&&o(e.id===2?"\u6253\u635E":x?"\u5F52\u5DE2":"\u9C7C\u82D7",b,_-34*s,y,14)}}i.restore()}var m_,g_,iM,$o,VE,HE,rM,Qo,ec,tc,b_=Tt(()=>{Jo();Jt();({sin:m_,cos:g_,atan2:iM,PI:$o,max:VE,min:HE,round:rM}=Math),Qo="#89ffdf",ec="#ff684d",tc="#ffdf92"});var bM={};function sc(){Ke("volume").value=sn.level,Ke("soundtrack").value=sn.music,zt("detail",sM[sn.quality]+"\u3000\u21BB"),bi.master=sn.level/100,bi.music=sn.music/100,bi.mute=sn.mute,bi.ducked&&sn.mute&&bi.duck(0),Fa(v_,sn)}function qh(){let i=Math.min(2,devicePixelRatio);Ke("reticle").width=innerWidth*i,Ke("reticle").height=innerHeight*i,wt.setTransform(i,0,0,i,0,0),Ps?.resize(aM())}function S_(){La.clear(),rc=jh=!1,Ds=null,ic=[0,0],Ke("pad").firstElementChild.style.transform="",kt.step=0,kt.hint=!1,kt.dash=kt.sonar=kt.ult=kt.auto=kt.fire=!1}function ac(i){S_(),$t=i,Hn("harbour",i==="menu"),Hn("charts",i!=="play"&&i!=="menu"),Hn("flight",i==="play"&&!yi),Hn("reticle",i==="play"&&!yi),$i.style.cursor=i==="play"&&!yi?"none":"auto",i==="play"?(bi.open(),Hh=performance.now(),document.activeElement?.blur()):i==="menu"?bi.stop():bi.duck(["seaIntro","harvest","loot","route","victory"].includes(i)?.42:0)}function Xh(i){_i=structuredClone(i),Fa(_r,_i)}function Pi(){Is.length=0,lt.menu=!0,lt.air.menu=!0,lt.restart(),yi=!1,ac("menu"),Ke("sail").disabled=!1,Ke("atlas").disabled=Ke("trial").disabled=Ke("brief").disabled=!1,zt("sail",_i?"\u7EE7\u7EED\u884C\u52A8":"\u8425\u6551\u5E7C\u9CD0"),Number.isInteger(_i?.sea)&&zt("record","\u4E0A\u6B21\u62B5\u8FBE\u3000\xB7\u3000"+Ji[_i.sea].place+"\u3000 /\u3000 \u7B2C "+(_i.part+1)+" \u6BB5"),Hn("newDive",!!_i),Number.isInteger(_i?.sea)||zt("record","\u884C\u52A8\u6700\u9AD8\u5206\u3000"+Br(Vh)+"\u3000 /\u3000 \u5B88\u6F6E\u6700\u9AD8\u5206\u3000"+Br(Da))}function oc(i,e=!1){Is.length=0,S_(),yi=!1,$f.reset(),ac("play"),e?lt.challenge():lt.open(i),kt.cursor.x=0,kt.cursor.y=.03,bi.next=.23}function Di(i,e,t,n){Hn("atlasList",i==="atlas"),Ke("sheet").dataset.mode=i,ac(i),zt("sheetTop",t),zt("headline",e),zt("message",n),zt("report",""),Ke("sheet").scrollTop=0,Ke("buttons").replaceChildren(),Ke("choices").replaceChildren(),Qf=[],Hn("preferences",i==="pause"||i==="help")}function cc(){ac("play")}function Wh(){oc(lt.wave?null:lt.run.practice?M_:_i,!!lt.wave)}function ka(){let i=lt.passage;Di("pause","\u60AC\u505C","\u884C\u52A8\u6682\u505C\u3000/\u3000"+lt.status().place,i?i.boss?i.def.clash:i.def.brief:"\u677E\u5F00\u79FB\u52A8\u952E\u53EF\u539F\u5730\u60AC\u505C\u3002\u6D77\u6D41\u63A8\u8FDB\u4E2D\u7684\u822A\u6BB5\u4F1A\u81EA\u52A8\u5411\u524D\u3002"),zt("report",i?i.name+"\u3000\xB7\u3000"+(i.part+1)+" / "+i.def.phases+"\u3000\xB7\u3000"+(lt.run.practice?"\u7EC3\u4E60":"\u6F6E\u5370 "+lt.run.seals.length+" / 5"):"\u51FB\u7834 "+lt.run.kills+"\u3000\xB7\u3000\u53CD\u51FB "+lt.run.counters+"\u3000\xB7\u3000\u6700\u9AD8\u8FDE\u51FB "+lt.run.best),an("\u7EE7\u7EED\u884C\u52A8",cc,!0),an("\u4E94\u6D77\u822A\u56FE",ed),an("\u64CD\u4F5C\u6307\u5357",A_),an(lt.wave?"\u91CD\u65B0\u6311\u6218":"\u672C\u6BB5\u91CD\u8BD5",Wh),an("\u56DE\u5230\u6807\u9898",Pi)}function A_(){let i=$t==="pause"?ka:Pi;Di("help","\u7834\u7F51\u884C\u52A8","\u6F5C\u822A\u624B\u518C",(gi?"\u5DE6\u4FA7\u6447\u6746\u79FB\u52A8\u3002\u6309\u4F4F\u53F3\u4E0B\u65B9\u5C04\u51FB\u952E\u53EF\u4EE5\u8F85\u52A9\u7784\u51C6\uFF0C\u4E5F\u80FD\u76F4\u63A5\u6309\u4F4F\u753B\u9762\u4E2D\u7684\u76EE\u6807\u3002":"W S \u4E0A\u6D6E\u548C\u4E0B\u6F5C\uFF0CA D \u5DE6\u53F3\u79FB\u52A8\u3002\u6309\u4F4F\u9F20\u6807\u5DE6\u952E\u8FDE\u7EED\u5C04\u51FB\uFF0C\u6309\u4F4F J \u53EF\u4EE5\u8F85\u52A9\u7784\u51C6\u3002")+`

\u84DD\u76FE\u673A\u53EA\u80FD\u7528\u53CD\u5F39\u7684\u7EA2\u5F39\u7834\u76FE\u3002\u7EA2\u5F39\u98DE\u6765\u65F6\u7528\u58F0\u6CE2\uFF0C\u9047\u5230\u7C97\u7EA2\u5149\u675F\u5219\u5411\u4FA7\u9762\u95EA\u907F\u3002\u6DF1\u6D77\u6F5C\u4F0F\u673A\u9700\u8981\u7528\u58F0\u6CE2\u63ED\u5F00\u3002

\u4ECE\u84DD\u73AF\u7A7F\u8FC7\u7535\u7F51\uFF0C\u7ED9\u5408\u51FB\u5145\u80FD\u3002\u8D34\u8FD1\u7535\u7F51\u65F6\u4E5F\u80FD\u95EA\u907F\u7A7F\u8FC7\u3002\u51FB\u7834\u91D1\u8272\u8D27\u8231\u53EF\u4EE5\u89E3\u6551\u9C7C\u7FA4\u3002`),zt("report",gi?"\u8F7B\u70B9\u95EA\u907F\u3001\u58F0\u6CE2\u548C\u5408\u51FB\u6309\u94AE":`\u7A7A\u683C \u95EA\u907F\u3000 /\u3000 F \u6216\u53F3\u952E \u58F0\u6CE2\u3000 /\u3000 E \u5408\u51FB
Esc \u6682\u505C\u3000 /\u3000 M \u9759\u97F3\u3000 /\u3000 H \u9690\u85CF\u754C\u9762`),an("\u77E5\u9053\u4E86",i,!0)}function y_(i,e=!1){yi=!1,$f.reset(),Is.length=0,ac("play"),lt.practice(i,e)}function ed(){let i=$t==="pause",e=Ua(_r+".visited",[]);Di("atlas","\u4E94\u6D77\u822A\u56FE","\u81EA\u7531\u7EC3\u4E60\u3000 /\u3000 \u5DF2\u901A\u8FC7 "+e.length+" \u7247\u6D77\u57DF","\u9009\u62E9\u6D77\u57DF\u4ECE\u5934\u7EC3\u4E60\uFF0C\u6216\u76F4\u63A5\u6311\u6218\u53F3\u4FA7\u5B88\u5173\u8005\u3002\u7EC3\u4E60\u4E0D\u4F1A\u8986\u76D6\u4E3B\u7EBF\u5B58\u6863\u3002"),Ke("atlasList").replaceChildren(),Ji.forEach((t,n)=>{let r=document.createElement("div"),s=document.createElement("button"),a=document.createElement("button");r.style.setProperty("--seaColor",["#ffa27a","#90d9ff","#ead397","#ff8975","#86f5de"][n]),s.innerHTML="<span>0"+(n+1)+"</span><strong>"+t.place+"</strong><span>"+t.type+"</span><span>"+(e.includes(n)?"\u2713":"\u2197")+"</span>",a.textContent=t.boss+"\u3000\u203A",s.onclick=()=>y_(n),a.onclick=()=>y_(n,!0),r.append(s,a),Ke("atlasList").appendChild(r)}),an(i?"\u8FD4\u56DE\u6682\u505C":"\u8FD4\u56DE\u6807\u9898",i?ka:Pi)}function oM(i){let e=i.def;Di("seaIntro",i.boss?e.boss:e.place,(i.g.run.practice?"\u7EC3\u4E60":"\u4E3B\u7EBF")+"\u3000 /\u3000 \u7B2C "+(i.id+1)+" \u6D77\u57DF\u3000 /\u3000"+(i.boss?"\u5B88\u5173\u8005":e.type),i.boss?e.clash:e.story+`

`+e.brief),zt("report",i.boss?"\u6F6E\u5370\u3000\xB7\u3000"+e.seal:"\u5B88\u5173\u8005\u3000\xB7\u3000"+e.boss+"\u3000\u3000 \u5171 "+e.phases+" \u6BB5"),an(i.boss?"\u8FCE\u6218":"\u6F5C\u5165",cc,!0),an("\u56DE\u5230\u6807\u9898",Pi)}function cM(i){let e=Ua(_r+".visited",[]);!lt.run.bossOnly&&!e.includes(i.id)&&Fa(_r+".visited",e.concat(i.id));let t=lt.run;t.practice||Xh(t),Di("harvest",i.def.seal+"\u6F6E\u5370",i.def.place+"\u3000 /\u3000 "+(t.practice?"\u7EC3\u4E60\u5B8C\u6210":"\u6F6E\u5370 "+t.seals.length+" / 5"),i.def.end),zt("report",t.practice?"\u5DF2\u5B8C\u6210\u6D77\u57DF\u7EC3\u4E60\uFF0C\u4E3B\u7EBF\u5B58\u6863\u4FDD\u6301\u539F\u6837":"\u8010\u4E45\u5DF2\u4FEE\u590D\u3000\xB7\u3000\u5E7C\u9CD0\u5408\u51FB\u5DF2\u5145\u6EE1"),t.practice?an("\u518D\u9009\u4E00\u7247\u6D77\u57DF",ed,!0):an("\u56DE\u5230\u6D04\u6E38\u822A\u7EBF",()=>{cc(),lt.leaveSea()},!0),an("\u56DE\u5230\u6807\u9898",Pi)}function lM(){Di("trial","\u5B88\u6F6E\u6311\u6218","\u65E0\u5C3D\u5B88\u536B\u3000/\u3000\u6700\u9AD8\u5206 "+Br(Da),`\u5B88\u4F4F\u6D77\u5CE1\uFF0C\u51FB\u9000\u4E00\u6CE2\u6BD4\u4E00\u6CE2\u66F4\u5F3A\u7684\u6355\u635E\u673A\u3002\u6BCF\u6CE2\u7ED3\u675F\u540E\uFF0C\u53EF\u4EE5\u9009\u4E00\u4EF6\u88C5\u5907\u7EE7\u7EED\u6218\u6597\uFF0C\u6216\u5E26\u7740\u5F97\u5206\u64A4\u79BB\u3002

\u5982\u679C\u8010\u4E45\u8017\u5C3D\uFF0C\u672C\u5C40\u5F97\u5206\u4E0D\u4F1A\u8BA1\u5165\u6700\u9AD8\u5206\u3002\u6311\u6218\u4E0D\u4F1A\u5F71\u54CD\u7834\u7F51\u884C\u52A8\u7684\u5B58\u6863\u3002`),zt("report",gi?"\u6309\u4F4F\u5C04\u51FB\u3000\xB7\u3000\u58F0\u6CE2\u53CD\u5F39\u7EA2\u5F39\u7834\u76FE\u3000\xB7\u3000\u95EA\u907F\u5149\u675F":"\u9F20\u6807\u5C04\u51FB\u6216\u6309\u4F4F J\u3000\xB7\u3000F \u53CD\u5F39\u7EA2\u5F39\u7834\u76FE\u3000\xB7\u3000\u7A7A\u683C\u95EA\u907F\u5149\u675F"),an("\u8FCE\u51FB\u7B2C\u4E00\u6CE2",()=>oc(null,!0),!0),an("\u56DE\u5230\u6807\u9898",Pi)}function hM(i,e){let t=i==="route";lt.wave?Di("loot","\u7EE7\u7EED\u8FCE\u6218\uFF0C\u8FD8\u662F\u64A4\u79BB\uFF1F","\u5B88\u6F6E\u3000\u7B2C "+lt.wave+" \u6CE2\u3000/\u3000\u5F53\u524D "+Br(lt.run.points)+" \u5206","\u8010\u4E45\u5269\u4F59 "+lt.run.hp+" / "+lt.run.life+"\u3002\u9009\u62E9\u8865\u7ED9\u540E\u8FDB\u5165\u4E0B\u4E00\u6CE2\uFF0C\u64A4\u79BB\u624D\u4F1A\u8BB0\u5F55\u672C\u5C40\u5206\u6570\u3002"):Di(i,t?"\u8D70\u54EA\u4E00\u6761\u6C34\u9053\uFF1F":"\u6539\u88C5\u6F5C\u822A\u88C5\u5907",t?"\u53CC\u5C94\u5CE1\u3000 /\u3000 \u8DEF\u7EBF\u6289\u62E9":"\u6253\u635E\u6210\u529F\u3000 /\u3000 \u4E09\u9009\u4E00",t?"\u4E24\u6761\u6C34\u9053\u5728\u6D77\u6C9F\u524D\u6C47\u5408\u3002\u9519\u8FC7\u5956\u52B1\u4ECD\u53EF\u7EE7\u7EED\u524D\u8FDB\u3002":"\u9009\u62E9\u4E00\u4EF6\u88C5\u5907\uFF0C\u6548\u679C\u6301\u7EED\u5230\u8FD9\u6B21\u884C\u52A8\u7ED3\u675F\u3002"),Qf=e,e.forEach((n,r)=>{let s=document.createElement("button");s.innerHTML="<small>0"+(r+1)+"\u3000/\u3000"+n.type+"</small><b>"+n.title+"</b><span>"+n.text+"</span>",s.onclick=()=>T_(r),Ke("choices").appendChild(s)}),lt.wave?an("\u5E26\u5206\u64A4\u79BB",()=>E_(!0),!0):an("\u7A0D\u540E\u7EE7\u7EED \xB7 \u8FD4\u56DE\u6807\u9898",Pi)}function T_(i){if(!Qf[i])return;let e=lt.run;lt.choose(i),cc(),bi.cue("ring"),lt.mode==="flow"&&(e.after=!0,Xh(e),delete e.after)}function E_(i){let e=lt.run;if(!i&&lt.passage){let n=lt.passage;Di("defeat",e.hp?"\u672A\u8FBE\u6807":"\u9700\u8981\u4F11\u6574",n.def.place+"\u3000 /\u3000 "+n.name,e.hp?"\u822A\u6807\u4E0D\u8DB3\uFF0C\u653E\u6162\u901F\u5EA6\u66F4\u5BB9\u6613\u8F6C\u5F2F\u3002":n.boss?n.def.clash:n.def.brief),zt("report","\u91CD\u8BD5\u4F1A\u56DE\u5230\u672C\u5C0F\u6BB5\u7684\u8D77\u70B9\u3002"),an("\u672C\u6BB5\u91CD\u8BD5",Wh,!0),an("\u56DE\u5230\u6807\u9898",Pi);return}if(lt.wave){i&&(Da=Math.max(Da,e.points),Fa(w_,Da)),Di(i?"victory":"defeat",i?"\u6210\u529F\u64A4\u79BB":"\u9632\u7EBF\u5931\u5B88","\u5B88\u6F6E\u3000 /\u3000 \u5DF2\u5B88\u4F4F "+(lt.wave-(i?0:1))+" \u6CE2",i?"\u672C\u6B21\u5F97\u5206\u5DF2\u7ED3\u7B97\u3002":"\u672C\u6B21\u6311\u6218\u672A\u80FD\u64A4\u79BB\uFF0C\u5206\u6570\u6CA1\u6709\u8BA1\u5165\u7EAA\u5F55\u3002"),zt("report","\u672C\u5C40 "+Br(e.points)+"\u3000\xB7\u3000\u6700\u9AD8\u5206 "+Br(Da)+`
\u53CD\u51FB `+e.counters+" \u679A\u3000\xB7\u3000\u51FB\u7834 "+e.kills+" \u53F0\u3000\xB7\u3000\u6700\u9AD8\u8FDE\u51FB "+e.best),an("\u91CD\u65B0\u6311\u6218",Wh,!0),an("\u56DE\u5230\u6807\u9898",Pi);return}let t=e.points>=79e3?"S":e.points>=61e3?"A":e.points>=45e3?"B":"C";i&&(Vh=Math.max(Vh,e.points),Fa(x_,Vh),Fa(_r,null),_i=null),Di(i?"victory":"defeat",i?"\u7FA4\u5C71\u91CD\u65B0\u6D04\u6E38":"\u6F5C\u822A\u670D\u5931\u538B",i?"\u884C\u52A8\u5B8C\u6210\u3000 /\u3000 \u8BC4\u4EF7 "+t:"\u6551\u63F4\u4E2D\u65AD\u3000 /\u3000 "+lt.status().place,i?e.saved>=6?"\u5E7C\u9CD0\u5728\u4F60\u8EAB\u8FB9\u8F6C\u4E86\u4E00\u5708\u3002\u88AB\u4F60\u6551\u4E0B\u7684\u9C7C\u7FA4\uFF0C\u6B63\u6CBF\u7740\u5B83\u53D1\u4EAE\u7684\u5C3E\u6D41\u6E38\u5411\u8FDC\u6D77\u3002":"\u5E7C\u9CD0\u8DDF\u4E0A\u4E86\u65CF\u7FA4\u3002\u6D77\u6C9F\u91CC\u4F20\u6765\u4E24\u58F0\u77ED\u9E23\uFF0C\u53C8\u54CD\u8D77\u90A3\u4E00\u58F0\u719F\u6089\u7684\u957F\u97F3\u3002":"\u6BCD\u8230\u4ECD\u5728\u5C01\u9501\u5F52\u9014\u3002\u5DF2\u4FDD\u7559\u672C\u6BB5\u8D77\u70B9\u548C\u4E4B\u524D\u88C5\u914D\u7684\u88C5\u5907\u3002"),zt("report","\u6F6E\u5370 "+e.seals.length+" / 5\u3000\xB7\u3000\u5F97\u5206 "+Br(e.points)+"\u3000\xB7\u3000\u6700\u9AD8\u8FDE\u51FB "+e.best+`
\u6210\u529F\u53CD\u51FB `+e.counters+" \u679A\u3000\xB7\u3000\u83B7\u6551\u9C7C\u7FA4 "+Math.max(0,e.saved-1)+` \u7FA4
\u547D\u4E2D\u7387 `+Math.round(100*e.landed/Math.max(1,e.shots))+"%\u3000\xB7\u3000\u822A\u7A0B "+Math.floor(e.time/60)+" \u5206 "+Math.floor(e.time%60)+" \u79D2"),an(i?"\u518D\u6B21\u51FA\u53D1":"\u672C\u6BB5\u91CD\u8BD5",()=>oc(i?null:_i),!0),an("\u56DE\u5230\u6807\u9898",Pi)}function uM(i){Ke("noticed").hidden=!0,i.practice?M_=structuredClone(i):Xh(i)}function R_(i){kt.cursor.x=i.clientX/innerWidth*2-1,kt.cursor.y=1-i.clientY/innerHeight*2}function dM(i){i.pointerId===Ds&&(rc=!1,Ds=null)}function C_(i){let e=Ke("pad").getBoundingClientRect(),t=(i.clientX-e.x-e.width*.5)/35,n=(i.clientY-e.y-e.height*.5)/35,r=Math.max(1,Math.hypot(t,n));ic=[t/r,-n/r],Ke("pad").firstElementChild.style.transform="translate("+t/r*26+"px,"+n/r*26+"px)"}function pM(){let i=(r,s)=>Number(La.has(r)||La.has(s)),e=i("KeyD","ArrowRight")-i("KeyA","ArrowLeft")+ic[0],t=i("KeyW","ArrowUp")-i("KeyS","ArrowDown")+ic[1],n=Math.max(1,Math.hypot(e,t));return kt.x=e/n,kt.y=t/n,kt.auto=La.has("KeyJ")||jh,kt.fire=rc||kt.auto,kt}function gr(i,e,t,n,r=0,s=mi,a=1.5){wt.strokeStyle=n,wt.lineWidth=a,wt.beginPath(),wt.arc(i,e,t,r,r+s),wt.stroke()}function gM(){let i=innerWidth,e=innerHeight,t=Ps.cam,n=lt.state.pos,r=Ue(e/850,.78,1.36),s=pe(),a=lt,o=c=>(s.copy(c).project(t),[(s.x+1)*i*.5,(1-s.y)*e*.5]);wt.clearRect(0,0,i,e),wt.lineCap="round",wt.shadowColor="#031527cc",wt.shadowBlur=4;for(let c of a.targets){if(c.dead||!c.inFrame||!c.shootable||!c.clear||n.z-c.p.z<-.9||n.z-c.p.z>29)continue;let[u,h]=o(c.p),d=Math.max(11*r,c.extent*e*.56),f=a.lock===c,p=c.warn>0?mM:c.shield?"#a199ff":c.kind==="vault"||c.kind==="seal"?nc:f?Gh:"#ffb28c",b=c.warn>0?a.time*1.1:-.22;for(let _=0;_<4;_++)gr(u,h,d,p,_*mi/4+b,.44,f?3:1.5);if(c.warn>0){gr(u,h,d+4,"#fa6445",-mi/4,mi*(1-c.warn/c.warning),3);let[_,m]=o(c.mark);if(s.z<1&&s.z>0){let M=Math.min(.22*e,(c.laser?1.72:.78)*e*.5*t.projectionMatrix.elements[5]/t.position.distanceTo(c.mark));gr(_,m,M,"#ff694fbb",0,mi,2),gr(_,m,M*c.warn/c.warning,"#ffbb79",0,mi,1)}}else if(c.hp<c.max&&c.kind!=="ark"){let _=Math.min(d*1.4,58),m=h-d-7;wt.fillStyle="#001924b0",wt.fillRect(u-_*.5,m,_,3),wt.fillStyle=Gh,wt.fillRect(u-_*.5,m,_*Math.max(0,c.hp/c.max),3)}}for(let c=Is.length-1;c>=0;c--){let u=Is[c],h=a.time-u.t;if(h>.8){Is.splice(c,1);continue}let[d,f]=o(u.p);s.z>1||s.z<0||(wt.save(),wt.fillStyle=nc,wt.textAlign="center",wt.font="600 "+Math.round(r*16)+"px system-ui",wt.globalAlpha=Math.min(1,2-h*2.5),wt.fillText("+"+u.n,d,f-(31+h*37)*r),wt.restore())}let l=a.nextRing();if(l){let[c,u]=o(l.p),h=l.p.x-n.x,d=l.p.y-n.y,f=Math.hypot(h,d),p=f<1.65?Gh:nc,b=Ue(e*.5*t.projectionMatrix.elements[5]*l.radius/t.position.distanceTo(l.p),12,e*.33);if(s.z<1&&s.z>0){for(let _=0;_<4;_++)gr(c,u,b,p,_*mi/4+a.time,.36,2.5*r);if(f>1.65){let _=Math.atan2(-d,h);wt.save(),wt.translate(c,u),wt.rotate(_),wt.strokeStyle=nc,wt.lineWidth=2.8*r,wt.beginPath(),wt.moveTo(-6*r,-8*r),wt.lineTo(5*r,0),wt.lineTo(-6*r,8*r),wt.stroke(),wt.restore()}}}for(let c of a.bullets){let[u,h]=o(c.p);if(s.z>1||s.z<0||c.p.z>n.z+1)continue;let d=Ue(112/c.p.distanceTo(t.position),5,16)*r;gr(u,h,d,"#ff5934cc",0,mi,2),gr(u,h,2,"#fff6ba",0,mi,3)}if(!gi||kt.auto||rc){let c=kt.auto&&a.lock?a.lock.screen:kt.cursor,u=(1+c.x)*i*.5,h=(1-c.y)*e*.5,d=a.hit>0?nc:a.lock?Gh:"#fff";gr(u,h,1.1,d,0,mi,2.2);for(let f=0;f<4;f++)if(gr(u,h,(a.hit>0?8:11)*r,d,f*mi/4-.46,.92,1.6),a.hit>0){let p=(f+.5)*mi/4,b=Math.cos(p)*r,_=Math.sin(p)*r;wt.beginPath(),wt.moveTo(u+b*10,h+_*10),wt.lineTo(u+b*17,h+_*17),wt.stroke()}}}function Pa(i,e,t,n){let r=Ke(i),s=t<=0,a=s?e:i==="duo"?Math.floor(lt.run.charge)+"%":t.toFixed(1);r.firstChild.textContent!==a&&(r.firstChild.textContent=a),r.setAttribute("aria-disabled",String(!s)),r.style.setProperty("--cd",Ue((1-t/n)*100,0,100)+"%")}function _M(){let i=lt,e=i.run,{guide:t,title:n,place:r}=i.status();zt("area",i.wave?r:"0"+(i.stage+1)+"\u3000 /\u3000 "+r),zt("objective",n),zt("score",Br(e.points)),zt("chain",e.streak>1?"\xD7 "+e.streak:""),Ke("ping").classList.toggle("now",i.parryReady()),Ke("guidance").classList.toggle("now",i.parryReady()),zt("announcement",i.duration>0?i.notice:""),zt("guidance",t),Ke("distance").style.width=(i.wave?i.combo/4.28*100:Math.min(100,i.state.s/5.9))+"%",Ke("hitflare").style.opacity=i.hurt*1.7;let s=Ke("heartbar");s.children.length!==e.life&&(s.innerHTML="<i></i>".repeat(e.life));for(let l=0;l<e.life;l++)s.children[l].classList.toggle("missing",l>=e.hp);zt("tally","\u8010\u4E45 "+e.hp+" / "+e.life+(i.wave?"\u3000 \xB7\u3000\u51FB\u7834 "+e.kills:"\u3000 \xB7\u3000\u83B7\u6551\u9C7C\u7FA4 "+Math.max(0,e.saved-1)+"\u3000\xB7\u3000\u6F6E\u5370 "+e.seals.length+"/5"));let a=i.passage;if(Ke("flight").dataset.sea=a?String(a.id):"",Hn("nudge",a?.id===3),Hn("assist",!a),a){zt("area","0"+(a.id+1)+"\u3000 /\u3000 "+r+"\u3000 \xB7\u3000 "+(a.part+1)+" / "+a.def.phases),zt("tally","\u8010\u4E45 "+e.hp+" / "+e.life+"\u3000 \xB7\u3000"+(e.practice?"\u81EA\u7531\u7EC3\u4E60":"\u6F6E\u5370 "+e.seals.length+" / 5")),Ke("distance").style.width=(a.part+Math.min(1,a.count/a.required))/a.def.phases*100+"%",Hn("boss",a.boss),a.boss&&(zt("bossName",a.def.boss+"\u3000 /\u3000 "+a.name),Ke("bossHp").style.width=(1-(a.part-a.def.last+Math.min(1,a.count/a.required))/(a.def.phases-a.def.last))*100+"%"),Hn("duo",a.id===1||a.id===3);let l=["\u9A71\u6563","\u91CD\u542C","\u5E72\u6270","\u64A4\u9500","\u51B2\u6D6A"][a.id];Ke("duo").lastElementChild.textContent=a.id===3?"\u91CD\u7F6E":"\u63D0\u793A",Ke("ping").lastElementChild.textContent=l,Pa("dodge",gi?"\u5C31\u7EEA":"\u7A7A\u683C",a.cool,1.47),Pa("ping",gi?"\u4F7F\u7528":"F",a.pulse,[2.15,1,5.5,1,2.7][a.id]),Pa("duo",gi?"\u4F7F\u7528":"E",0,1),zt("controlStrip",a.id===3?"W A S D\u3000\u63A8\u77F3\u3000\u3000F\u3000\u64A4\u9500\u3000\u3000E\u3000\u91CD\u7F6E\u3000\u3000Q\u3000\u63D0\u793A":"W A S D\u3000\u6E38\u52A8\u3000\u3000\u7A7A\u683C\u3000\u95EA\u907F\u3000\u3000F\u3000"+l+"\u3000\u3000Esc\u3000\u6682\u505C"),a.id===1&&a.echo!==null&&a.lit>=0&&zt("announcement","\u51B0\u6676\u3000"+(a.lit+1)),__(wt,a,Ps.cam);return}Hn("duo",!0),Ke("duo").lastElementChild.textContent="\u5408\u51FB",Ke("ping").lastElementChild.textContent="\u58F0\u6CE2",zt("controlStrip","W A S D\u3000\u6E38\u52A8\u3000\u3000\u9F20\u6807\u3000\u7784\u51C6\u5C04\u51FB\u3000\u3000\u7A7A\u683C\u3000\u95EA\u907F\u3000\u3000F\u3000\u58F0\u6CE2\u53CD\u51FB");let o=i.stage===7&&i.mode==="arena";Hn("boss",o),o&&(zt("bossName","\u6355\u635E\u6BCD\u8230\u3000/\u3000"+(i.knot===2?"\u8FC7\u8F7D":"\u5DE1\u730E")),Ke("bossHp").style.width=100*i.boss.hp/i.boss.max+"%"),Pa("dodge",gi?"\u5C31\u7EEA":"\u7A7A\u683C",i.dashCd,i.own("jet")?.68:1.38),Pa("ping",gi?"\u5C31\u7EEA":"F",i.sonarCd,i.own("surge")?2.3:i.stage===1?2.6:3.85),Pa("duo",gi?"\u5C31\u7EEA":"E",100-e.charge,100),gM()}function I_(i){if(($t==="play"||$t==="menu")&&($t==="play"||i-Hh>32)){let e=Ue((i-Hh)/1e3,.001,.067);Hh=i,lt.tick(e,pM()),$t==="play"&&!yi&&_M()}requestAnimationFrame(I_)}var Ke,zt,$i,wt,$f,bi,La,gi,_r,x_,v_,Ua,Fa,Ps,lt,$t,_i,Vh,Qf,Hh,rc,jh,ic,Ds,yi,M_,Is,w_,Da,sn,kt,Hn,Br,sM,aM,an,fM,Gh,nc,mM,mi,P_=Tt(()=>{Fr();Nf();zf();p_();Jt();Jo();b_();Lf();Ke=i=>document.getElementById(i),zt=(i,e)=>{Ke(i).textContent!==e&&(Ke(i).textContent=e)},$i=Ke("playfield"),wt=Ke("reticle").getContext("2d"),$f=Ah("migrating.isles.tide.1"),bi=new Sa,La=new Set,gi=matchMedia("(pointer:coarse)").matches||innerWidth<=760,_r="isles.breakwater.1",x_=_r+".highest",v_=_r+".prefs",Ua=(i,e)=>{try{return JSON.parse(localStorage.getItem(i))??e}catch{return e}},Fa=(i,e)=>{try{localStorage.setItem(i,JSON.stringify(e))}catch{}},$t="boot",_i=Ua(_r,null),Vh=Ua(x_,0),Qf=[],Hh=0,rc=!1,jh=!1,ic=[0,0],Ds=null,yi=!1,M_=null,Is=[],w_=_r+".waves",Da=Ua(w_,0),sn=Ua(v_,{quality:0,level:67,music:68,mute:!1}),kt={x:0,y:0,fire:!1,sonar:!1,dash:!1,ult:!1,auto:!1,cursor:{x:0,y:0}},Hn=(i,e)=>Ke(i).hidden=!e,Br=i=>String(i).padStart(6,"0"),sM=["\u7CBE\u7EC6","\u6D41\u7545","\u9AD8\u6E05"],aM=()=>[1,.68,1.23][sn.quality]||1;gi&&sn.quality===1&&!sn.webQuality&&(sn.quality=0);sn.webQuality=!0;sc();Ke("volume").oninput=i=>{sn.level=+i.target.value,sc()};Ke("soundtrack").oninput=i=>{sn.music=+i.target.value,sc()};Ke("detail").onclick=()=>{sn.quality=(sn.quality+1)%3,sn.quality!==1&&ms(!0),sc(),qh()};addEventListener("resize",qh);qh();an=(i,e,t=!1)=>{let n=document.createElement("button");n.textContent=i,n.onclick=e,t&&(n.className="go"),Ke("buttons").appendChild(n)};fM={save:Xh,pick:hM,end:E_,touch:gi,checkpoint:uM,intro:oM,harvest:cM,reward(i,e){Is.push({p:i.clone(),n:e,t:lt.time})},observe:(i,e,t)=>$f.log(i,e,t,31-i.pos.y+44*Math.max(0,Math.min(1,-i.pos.y*.16)),!1)};$i.onpointermove=i=>{$t==="play"&&(Ds==null||i.pointerId===Ds)&&R_(i)};$i.onpointerdown=i=>{if($t==="play"){if(i.button===2){kt.sonar=!0;return}R_(i),Ds=i.pointerId,$i.setPointerCapture(Ds),rc=!0}};$i.onlostpointercapture=$i.onpointercancel=$i.onpointerup=dM;$i.oncontextmenu=i=>i.preventDefault();Ke("pad").onpointerdown=i=>{i.currentTarget.setPointerCapture(i.pointerId),C_(i)};Ke("pad").onpointermove=i=>{i.currentTarget.hasPointerCapture(i.pointerId)&&C_(i)};Ke("pad").onlostpointercapture=()=>{ic=[0,0],Ke("pad").firstElementChild.style.transform=""};Ke("assist").onpointerdown=i=>{jh=!0,i.currentTarget.setPointerCapture(i.pointerId)};Ke("assist").onlostpointercapture=()=>jh=!1;Ke("dodge").onpointerdown=()=>kt.dash=!0;Ke("ping").onpointerdown=()=>kt.sonar=!0;Ke("duo").onpointerdown=()=>kt.ult=!0;Ke("break").onclick=ka;Ke("atlas").onclick=ed;Ke("nudge").onclick=()=>kt.hint=!0;Ke("trial").onclick=()=>{Ps&&lM()};Ke("brief").onclick=()=>{Ps&&A_()};Ke("sail").onclick=()=>oc(_i);Ke("newDive").onclick=()=>oc(null);Ke("tour").onclick=()=>{location.hash="explore",location.reload()};addEventListener("keydown",i=>{if(i.metaKey||i.altKey||i.ctrlKey)return;let e=i.code;if($t==="play"&&(e==="Space"||e.startsWith("Arrow"))&&i.preventDefault(),!i.repeat){if(e==="KeyM"){sn.mute=!sn.mute,sc(),$t==="play"&&lt.tell(sn.mute?"\u9759\u97F3":"\u6062\u590D\u58F0\u97F3",1);return}if(($t==="seaIntro"||$t==="harvest")&&(e==="Enter"||e==="Space")){i.preventDefault(),Ke("buttons").firstElementChild.click();return}if($t==="loot"||$t==="route"){e.startsWith("Digit")&&T_(Number(e.slice(-1))-1);return}if(e==="Escape"||e==="KeyP"){$t==="atlas"?Ke("buttons").firstElementChild.click():$t==="play"?ka():$t==="pause"?cc():$t==="help"&&Ke("buttons").firstElementChild.click();return}if($t==="defeat"&&e==="KeyR"){Wh();return}if($t==="play"){if(La.add(e),lt.passage?.id===3){let t={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1,KeyW:-7,ArrowUp:-7,KeyS:7,ArrowDown:7}[e];t&&(kt.step=t),e==="KeyQ"&&(kt.hint=!0)}(e==="Space"||e==="ShiftLeft"||e==="ShiftRight")&&(kt.dash=!0),(e==="KeyF"||e==="KeyK")&&(kt.sonar=!0),(e==="KeyE"||e==="KeyL")&&(kt.ult=!0),e==="KeyH"&&(yi=!yi,Hn("flight",!yi),Hn("reticle",!yi),$i.style.cursor=yi?"auto":"none")}}});addEventListener("keyup",i=>La.delete(i.code));addEventListener("blur",()=>{$t==="play"&&ka()});document.addEventListener("visibilitychange",()=>{document.hidden&&($t==="play"&&ka(),bi.stop())});Gh="#a0fff1",nc="#ffd585",mM="#ff7459",mi=Math.PI*2;Rh($i).then(i=>{Ps=i,qh(),lt=new Bh(Ps,bi,fM),Pi(),lt.tick(.016,kt),Ke("cover").classList.add("ready"),vh(sn.quality),requestAnimationFrame(I_)}).catch(i=>{window.tide.fail(i)})});(window.tide.classic?Promise.resolve().then(()=>(Q0(),L3)):Promise.resolve().then(()=>(P_(),bM))).catch(window.tide.fail);})();
