(()=>{var xt=(i,e)=>()=>(i&&(e=i(i=0)),e);function Js(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Sf(i,e){return(i%e+e)%e}function Ig(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Dg(i,e,t){return i!==e?(t-i)/(e-i):0}function La(i,e,t){return(1-t)*i+t*e}function Lg(i,e,t,n){return La(i,e,1-Math.exp(-t*n))}function Fg(i,e=1){return e-Math.abs(Sf(i,e*2)-e)}function kg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ng(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zg(i,e){return i+Math.random()*(e-i)}function Og(i){return i*(.5-Math.random())}function Bg(i){i!==void 0&&(Du=i);let e=Du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vg(i){return i*Da}function Gg(i){return i*Br}function Hg(i){return(i&i-1)===0&&i!==0}function Wg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),f=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),u=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*f,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*f,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*f,o*c);break;case"XZX":i.set(o*f,l*p,l*u,o*c);break;case"YXY":i.set(l*u,o*f,l*p,o*c);break;case"ZYZ":i.set(l*p,l*u,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=Vr("canvas");return i.style.display="block",i}function Bs(i){i in Fu||(Fu[i]=!0,console.warn(i))}function Qd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function jg(){let i={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gn?Na:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Os]:{primaries:e,whitePoint:n,transfer:Na,toXYZ:ku,fromXYZ:Uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:ku,fromXYZ:Uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Ah(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ch(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ds.fromArray(i,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),f=n.dot(Ds);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}function Gh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function a0(i,e,t,n,s,r,a,o){let l;if(e.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ki,o),l===null)return null;cc.copy(o),cc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(cc);return c<t.near||c>t.far?null:{distance:c,point:cc.clone(),object:i}}function lc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,sc),i.getVertexPosition(l,rc),i.getVertexPosition(c,ac);let f=a0(i,e,t,n,sc,rc,ac,ju);if(f){let h=new G;ds.getBarycoord(ju,sc,rc,ac,h),s&&(f.uv=ds.getInterpolatedAttribute(s,o,l,c,h,new Ae)),r&&(f.uv1=ds.getInterpolatedAttribute(r,o,l,c,h,new Ae)),a&&(f.normal=ds.getInterpolatedAttribute(a,o,l,c,h,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};ds.getNormal(sc,rc,ac,d.normal),f.face=d,f.barycoord=h}return f}function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function o0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}function dc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Dc.fromBufferAttribute(o,s),Lc.fromBufferAttribute(o,r),t.distanceSqToSegment(Dc,Lc,Xh,Qu)>n)return;Xh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xh);if(!(c<e.near||c>e.far))return{distance:c,point:Qu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function id(i,e,t,n,s,r,a){let o=tf.distanceSqToPoint(i);if(o<t){let l=new G;tf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Af(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,u=(o-a)/f-(l-a)/(f+h)+(l-o)/h;d*=f,u*=f,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function sd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function m0(i,e){let t=1-i;return t*t*e}function g0(i,e){return 2*(1-i)*i*e}function b0(i,e){return i*i*e}function Fa(i,e,t,n){return m0(i,e)+g0(i,t)+b0(i,n)}function x0(i,e){let t=1-i;return t*t*t*e}function v0(i,e){let t=1-i;return 3*t*t*i*e}function y0(i,e){return 3*(1-i)*i*i*e}function _0(i,e){return i*i*i*e}function ka(i,e,t,n,s){return x0(i,e)+v0(i,t)+y0(i,n)+_0(i,s)}function M0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=np(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=A0(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let f=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let u=i[d],p=i[d+1];u<o&&(o=u),p<l&&(l=p),u>f&&(f=u),p>h&&(h=p)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return Za(r,a,t,o,l,c,0),a}function np(i,e,t,n,s){let r;if(s===z0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=rd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=rd(a/n|0,i[a],i[a+1],r);return r&&Jr(r,r.next)&&(Qa(r),r=r.next),r}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Jr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Za(i,e,t,n,s,r,a){if(!i)return;!a&&r&&D0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?S0(i,n,s,r):w0(i)){e.push(l.i,i.i,c.i),Qa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=T0(qs(i),e),Za(i,e,t,n,s,r,2)):a===2&&E0(i,e,t,n,s,r):Za(qs(i),e,t,n,s,r,1);break}}}function w0(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,f=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=d&&p.y>=h&&p.y<=u&&Ia(s,o,r,l,a,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function S0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ot(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,h=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(f,h,d),b=Math.max(o,l,c),g=Math.max(f,h,d),m=nf(u,p,e,t,n),y=nf(b,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=u&&v.x<=b&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ia(o,f,l,h,c,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=u&&x.x<=b&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Ia(o,f,l,h,c,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=u&&v.x<=b&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ia(o,f,l,h,c,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=u&&x.x<=b&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Ia(o,f,l,h,c,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function T0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Jr(n,s)&&sp(n,t,t.next,s)&&$a(n,s)&&$a(s,n)&&(e.push(n.i,t.i,s.i),Qa(t),Qa(t.next),t=i=s),t=t.next}while(t!==i);return qs(t)}function E0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&k0(a,o)){let l=rp(a,o);a=qs(a,a.next),l=qs(l,l.next),Za(a,e,t,n,s,r,0),Za(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function A0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=np(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(F0(c))}s.sort(R0);for(let r=0;r<s.length;r++)t=C0(s[r],t);return t}function R0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function C0(i,e){let t=P0(i,e);if(!t)return e;let n=rp(t,i);return qs(n,n.next),qs(t,t.next)}function P0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Jr(i,t))return t;do{if(Jr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ip(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);$a(t,i)&&(h<f||h===f&&(t.x>a.x||t.x===a.x&&I0(a,t)))&&(a=t,f=h)}t=t.next}while(t!==o);return a}function I0(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function D0(i,e,t,n){let s=i;do s.z===0&&(s.z=nf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function nf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function F0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ip(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ia(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ip(i,e,t,n,s,r,a,o)}function k0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!U0(i,e)&&($a(i,e)&&$a(e,i)&&N0(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Jr(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jr(i,e){return i.x===e.x&&i.y===e.y}function sp(i,e,t,n){let s=xc(Ot(i,e,t)),r=xc(Ot(i,e,n)),a=xc(Ot(t,n,i)),o=xc(Ot(t,n,e));return!!(s!==r&&a!==o||s===0&&bc(i,t,e)||r===0&&bc(i,n,e)||a===0&&bc(t,i,n)||o===0&&bc(t,e,n))}function bc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function xc(i){return i>0?1:i<0?-1:0}function U0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $a(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function N0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rp(i,e){let t=sf(i.i,i.x,i.y),n=sf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rd(i,e,t,n){let s=sf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function ad(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function od(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function B0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function vc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function V0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ld(i,e){return i.distance-e.distance}function of(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)of(r[a],e,t,!0)}}function Pf(i,e,t,n){let s=J0(n);switch(t){case xf:return i*e;case ul:return i*e/s.components*s.byteLength;case dl:return i*e/s.components*s.byteLength;case yf:return i*e*2/s.components*s.byteLength;case pl:return i*e*2/s.components*s.byteLength;case vf:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case ml:return i*e*4/s.components*s.byteLength;case co:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case vl:return Math.max(i,16)*Math.max(e,8)/4;case gl:case xl:return Math.max(i,8)*Math.max(e,8)/2;case yl:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uo:case Nl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _f:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function J0(i){switch(i){case Di:case mf:return{byteLength:1,components:1};case $r:case gf:case Qr:return{byteLength:2,components:1};case hl:case fl:return{byteLength:2,components:4};case $n:case ll:case gi:return{byteLength:4,components:1};case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var hd,cf,fd,lf,ud,Pi,Ki,mn,Bt,ts,Ns,Zn,hf,ff,dd,ms,pd,md,gd,bd,xd,vd,yd,_d,Mc,wc,Md,wd,Sd,Td,Ed,Ad,Rd,Cd,Pd,Qc,el,tl,zs,nl,il,sl,rl,uf,Id,Dd,ns,Ld,Fd,kd,Ud,Nd,zd,Od,df,Ys,Ks,al,ol,ao,gs,ps,Sc,Dn,Bd,oo,Bn,cl,Ii,pf,Di,mf,gf,$r,ll,$n,gi,Qr,hl,fl,ea,bf,xf,vf,Qn,Or,ta,ul,dl,yf,pl,ml,co,lo,ho,fo,gl,bl,xl,vl,yl,_l,Ml,wl,Sl,Tl,El,Al,Rl,Cl,Pl,Il,Dl,Ll,Fl,kl,Ul,uo,Nl,zl,_f,Ol,Bl,Vl,Ua,Tc,yc,Jh,Zh,$h,Vd,Gd,Hd,Wd,gn,On,Os,Na,Ct,ks,Qh,qd,Xd,jd,Mf,Yd,Kd,Jd,Zd,ef,ei,wf,di,za,Ji,vn,Du,Da,Br,po,Ae,pi,G,Th,Lu,st,Eh,Fu,ku,Uu,_t,wr,Ec,Yg,Gr,Kg,Rh,En,qt,Ac,_n,Oa,Rc,Ti,Hi,hi,Yo,Sr,Tr,Er,os,cs,Is,Sa,Ko,Jo,Ds,Jg,Ta,Ph,Ei,Wi,Ih,Zo,ls,Dh,$o,Lh,Vs,pt,Ar,fi,Zg,$g,hs,Qo,Nn,Nu,zu,Ai,Hr,Qg,Ou,Rr,qi,ec,Ea,e0,t0,Bu,Vu,Gu,Hu,n0,Cr,Fh,Xt,ui,Xi,kh,ji,Pr,Ir,Wu,Uh,Nh,zh,Oh,Bh,Vh,ds,ep,fs,tc,Ze,yn,i0,Zi,$i,tn,nc,s0,At,Ba,Va,Je,r0,Yn,Hh,Dr,zn,Aa,un,ot,qu,Ls,ic,Xu,sc,rc,ac,Wh,oc,ju,cc,vt,bs,tp,c0,l0,dt,Ga,us,Yu,Ku,dn,Lr,Fr,Cc,Ha,Pc,Kn,h0,Wr,Qi,qr,Xr,kr,Ju,hc,Zu,f0,Ra,Ca,Jn,qh,u0,d0,Si,Fs,p0,fc,Wa,Ic,Dc,Lc,$u,Pa,uc,Xh,Qu,Fc,ed,td,Gs,kc,nd,tf,pc,mc,Ri,es,Mn,Hs,jr,Ws,Vn,Yr,Uc,gc,jh,Yh,Kh,xs,qa,Nc,Xa,zc,ja,Ya,Ka,Oc,Bc,Ja,Kr,rf,Us,eo,O0,to,no,mi,Gn,Ci,Xs,Vc,Gc,js,Hc,Wc,qc,Hn,vs,Xc,jc,Yc,io,ys,Kc,_c,Jc,ap,Zr,Ur,Zc,so,_s,$c,Rf,G0,Cf,H0,W0,q0,X0,j0,Y0,K0,af,Ut,u2,cd,ro,If=xt(()=>{hd=0,cf=1,fd=2,lf=1,ud=2,Pi=3,Ki=0,mn=1,Bt=2,ts=0,Ns=1,Zn=2,hf=3,ff=4,dd=5,ms=100,pd=101,md=102,gd=103,bd=104,xd=200,vd=201,yd=202,_d=203,Mc=204,wc=205,Md=206,wd=207,Sd=208,Td=209,Ed=210,Ad=211,Rd=212,Cd=213,Pd=214,Qc=0,el=1,tl=2,zs=3,nl=4,il=5,sl=6,rl=7,uf=0,Id=1,Dd=2,ns=0,Ld=1,Fd=2,kd=3,Ud=4,Nd=5,zd=6,Od=7,df=300,Ys=301,Ks=302,al=303,ol=304,ao=306,gs=1e3,ps=1001,Sc=1002,Dn=1003,Bd=1004,oo=1005,Bn=1006,cl=1007,Ii=1008,pf=1008,Di=1009,mf=1010,gf=1011,$r=1012,ll=1013,$n=1014,gi=1015,Qr=1016,hl=1017,fl=1018,ea=1020,bf=35902,xf=1021,vf=1022,Qn=1023,Or=1026,ta=1027,ul=1028,dl=1029,yf=1030,pl=1031,ml=1033,co=33776,lo=33777,ho=33778,fo=33779,gl=35840,bl=35841,xl=35842,vl=35843,yl=36196,_l=37492,Ml=37496,wl=37808,Sl=37809,Tl=37810,El=37811,Al=37812,Rl=37813,Cl=37814,Pl=37815,Il=37816,Dl=37817,Ll=37818,Fl=37819,kl=37820,Ul=37821,uo=36492,Nl=36494,zl=36495,_f=36283,Ol=36284,Bl=36285,Vl=36286,Ua=2300,Tc=2301,yc=2302,Jh=2400,Zh=2401,$h=2402,Vd=3200,Gd=3201,Hd=0,Wd=1,gn="",On="srgb",Os="srgb-linear",Na="linear",Ct="srgb",ks=7680,Qh=519,qd=512,Xd=513,jd=514,Mf=515,Yd=516,Kd=517,Jd=518,Zd=519,ef=35044,ei=35048,wf="300 es",di=2e3,za=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,Da=Math.PI/180,Br=180/Math.PI;po={DEG2RAD:Da,RAD2DEG:Br,generateUUID:Js,clamp:ut,euclideanModulo:Sf,mapLinear:Ig,inverseLerp:Dg,lerp:La,damp:Lg,pingpong:Fg,smoothstep:kg,smootherstep:Ug,randInt:Ng,randFloat:zg,randFloatSpread:Og,seededRandom:Bg,degToRad:Vg,radToDeg:Gg,isPowerOfTwo:Hg,ceilPowerOfTwo:Wg,floorPowerOfTwo:qg,setQuaternionFromProperEuler:Xg,normalize:Tn,denormalize:Nr},Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],d=r[a+0],u=r[a+1],p=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=u,e[t+2]=p,e[t+3]=b;return}if(h!==b||l!==d||c!==u||f!==p){let g=1-o,m=l*d+c*u+f*p+h*b,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let S=Math.sqrt(v),A=Math.atan2(S,m*y);g=Math.sin(g*A)/S,o=Math.sin(o*A)/S}let x=o*y;if(l=l*g+d*x,c=c*g+u*x,f=f*g+p*x,h=h*g+b*x,g===1-o){let S=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=S,c*=S,f*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return e[t]=o*p+f*h+l*u-c*d,e[t+1]=l*p+f*d+c*h-o*u,e[t+2]=c*p+f*u+o*d-l*h,e[t+3]=f*p-o*h-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*f*h+c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h-d*u*p;break;case"YXZ":this._x=d*f*h+c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h+d*u*p;break;case"ZXY":this._x=d*f*h-c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h-d*u*p;break;case"ZYX":this._x=d*f*h-c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h+d*u*p;break;case"YZX":this._x=d*f*h+c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h-d*u*p;break;case"XZY":this._x=d*f*h-c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],h=t[10],d=n+o+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-t)*f)/c,d=Math.sin(t*f)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),f=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new G,Lu=new pi,st=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],d=n[2],u=n[5],p=n[8],b=s[0],g=s[3],m=s[6],y=s[1],v=s[4],x=s[7],S=s[2],A=s[5],T=s[8];return r[0]=a*b+o*y+l*S,r[3]=a*g+o*v+l*A,r[6]=a*m+o*x+l*T,r[1]=c*b+f*y+h*S,r[4]=c*g+f*v+h*A,r[7]=c*m+f*x+h*T,r[2]=d*b+u*y+p*S,r[5]=d*g+u*v+p*A,r[8]=d*m+u*x+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=f*a-o*c,d=o*l-f*r,u=c*r-a*l,p=t*h+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=h*b,e[1]=(s*c-f*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(f*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=u*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new st;Fu={};ku=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t=jg();Ec=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Vr("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yg=0,Gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ah(s[a].image)):r.push(Ah(s[a]))}else r=Ah(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Kg=0,Rh=new G,En=class i extends Ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ps,s=ps,r=Bn,a=Ii,o=Qn,l=Di,c=i.DEFAULT_ANISOTROPY,f=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Js(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gs:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case Sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gs:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case Sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=df;En.DEFAULT_ANISOTROPY=1;qt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],h=l[8],d=l[1],u=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(u+1)/2,S=(m+1)/2,A=(f+d)/4,T=(h+b)/4,E=(p+g)/4;return v>x&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=T/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(h-b)*(h-b)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-b)/y,this.z=(d-f)/y,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ac=class extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new En(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Ac{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oa=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Rc=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ti=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),Ko.subVectors(this.max,Sa),Sr.subVectors(e.a,Sa),Tr.subVectors(e.b,Sa),Er.subVectors(e.c,Sa),os.subVectors(Tr,Sr),cs.subVectors(Er,Tr),Is.subVectors(Sr,Er);let t=[0,-os.z,os.y,0,-cs.z,cs.y,0,-Is.z,Is.y,os.z,0,-os.x,cs.z,0,-cs.x,Is.z,0,-Is.x,-os.y,os.x,0,-cs.y,cs.x,0,-Is.y,Is.x,0];return!Ch(t,Sr,Tr,Er,Ko)||(t=[1,0,0,0,1,0,0,0,1],!Ch(t,Sr,Tr,Er,Ko))?!1:(Jo.crossVectors(os,cs),t=[Jo.x,Jo.y,Jo.z],Ch(t,Sr,Tr,Er,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new G,new G,new G,new G,new G,new G,new G,new G],hi=new G,Yo=new Ti,Sr=new G,Tr=new G,Er=new G,os=new G,cs=new G,Is=new G,Sa=new G,Ko=new G,Jo=new G,Ds=new G;Jg=new Ti,Ta=new G,Ph=new G,Ei=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);let t=Ta.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ta,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(Ph)),this.expandByPoint(Ta.copy(e.center).sub(Ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wi=new G,Ih=new G,Zo=new G,ls=new G,Dh=new G,$o=new G,Lh=new G,Vs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ih.copy(e).add(t).multiplyScalar(.5),Zo.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(Ih);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Zo),o=ls.dot(this.direction),l=-ls.dot(Zo),c=ls.lengthSq(),f=Math.abs(1-a*a),h,d,u,p;if(f>0)if(h=a*l-o,d=a*o-l,p=r*f,h>=0)if(d>=-p)if(d<=p){let b=1/f;h*=b,d*=b,u=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ih).addScaledVector(Zo,d),u}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){Dh.subVectors(t,e),$o.subVectors(n,e),Lh.crossVectors(Dh,$o);let a=this.direction.dot(Lh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ls.subVectors(this.origin,e);let l=o*this.direction.dot($o.crossVectors(ls,$o));if(l<0)return null;let c=o*this.direction.dot(Dh.cross(ls));if(c<0||l+c>a)return null;let f=-o*ls.dot(Lh);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,a,o,l,c,f,h,d,u,p,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,f,h,d,u,p,b,g)}set(e,t,n,s,r,a,o,l,c,f,h,d,u,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=d,m[3]=u,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ar.setFromMatrixColumn(e,0).length(),r=1/Ar.setFromMatrixColumn(e,1).length(),a=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*f,u=a*h,p=o*f,b=o*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=u+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*f,u=l*h,p=c*f,b=c*h;t[0]=d+b*o,t[4]=p*o-u,t[8]=a*c,t[1]=a*h,t[5]=a*f,t[9]=-o,t[2]=u*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*f,u=l*h,p=c*f,b=c*h;t[0]=d-b*o,t[4]=-a*h,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*f,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*f,u=a*h,p=o*f,b=o*h;t[0]=l*f,t[4]=p*c-u,t[8]=d*c+b,t[1]=l*h,t[5]=b*c+d,t[9]=u*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,p=o*l,b=o*c;t[0]=l*f,t[4]=b-d*h,t[8]=p*h+u,t[1]=h,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=u*h+p,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*l,u=a*c,p=o*l,b=o*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=d*h+b,t[5]=a*f,t[9]=u*h-p,t[2]=p*h-u,t[6]=o*f,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zg,e,$g)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),hs.crossVectors(n,Nn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),hs.crossVectors(n,Nn)),hs.normalize(),Qo.crossVectors(Nn,hs),s[0]=hs.x,s[4]=Qo.x,s[8]=Nn.x,s[1]=hs.y,s[5]=Qo.y,s[9]=Nn.y,s[2]=hs.z,s[6]=Qo.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],d=n[9],u=n[13],p=n[2],b=n[6],g=n[10],m=n[14],y=n[3],v=n[7],x=n[11],S=n[15],A=s[0],T=s[4],E=s[8],M=s[12],_=s[1],w=s[5],O=s[9],P=s[13],D=s[2],U=s[6],k=s[10],R=s[14],I=s[3],L=s[7],z=s[11],V=s[15];return r[0]=a*A+o*_+l*D+c*I,r[4]=a*T+o*w+l*U+c*L,r[8]=a*E+o*O+l*k+c*z,r[12]=a*M+o*P+l*R+c*V,r[1]=f*A+h*_+d*D+u*I,r[5]=f*T+h*w+d*U+u*L,r[9]=f*E+h*O+d*k+u*z,r[13]=f*M+h*P+d*R+u*V,r[2]=p*A+b*_+g*D+m*I,r[6]=p*T+b*w+g*U+m*L,r[10]=p*E+b*O+g*k+m*z,r[14]=p*M+b*P+g*R+m*V,r[3]=y*A+v*_+x*D+S*I,r[7]=y*T+v*w+x*U+S*L,r[11]=y*E+v*O+x*k+S*z,r[15]=y*M+v*P+x*R+S*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],h=e[6],d=e[10],u=e[14],p=e[3],b=e[7],g=e[11],m=e[15];return p*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*u-n*l*u)+b*(+t*l*u-t*c*d+r*a*d-s*a*u+s*c*f-r*l*f)+g*(+t*c*h-t*o*u-r*a*h+n*a*u+r*o*f-n*c*f)+m*(-s*o*f-t*l*h+t*o*d+s*a*h-n*a*d+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],d=e[10],u=e[11],p=e[12],b=e[13],g=e[14],m=e[15],y=h*g*c-b*d*c+b*l*u-o*g*u-h*l*m+o*d*m,v=p*d*c-f*g*c-p*l*u+a*g*u+f*l*m-a*d*m,x=f*b*c-p*h*c+p*o*u-a*b*u-f*o*m+a*h*m,S=p*h*l-f*b*l-p*o*d+a*b*d+f*o*g-a*h*g,A=t*y+n*v+s*x+r*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=y*T,e[1]=(b*d*r-h*g*r-b*s*u+n*g*u+h*s*m-n*d*m)*T,e[2]=(o*g*r-b*l*r+b*s*c-n*g*c-o*s*m+n*l*m)*T,e[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*u-n*l*u)*T,e[4]=v*T,e[5]=(f*g*r-p*d*r+p*s*u-t*g*u-f*s*m+t*d*m)*T,e[6]=(p*l*r-a*g*r-p*s*c+t*g*c+a*s*m-t*l*m)*T,e[7]=(a*d*r-f*l*r+f*s*c-t*d*c-a*s*u+t*l*u)*T,e[8]=x*T,e[9]=(p*h*r-f*b*r-p*n*u+t*b*u+f*n*m-t*h*m)*T,e[10]=(a*b*r-p*o*r+p*n*c-t*b*c-a*n*m+t*o*m)*T,e[11]=(f*o*r-a*h*r-f*n*c+t*h*c+a*n*u-t*o*u)*T,e[12]=S*T,e[13]=(f*b*s-p*h*s+p*n*d-t*b*d-f*n*g+t*h*g)*T,e[14]=(p*o*s-a*b*s-p*n*l+t*b*l+a*n*g-t*o*g)*T,e[15]=(a*h*s-f*o*s+f*n*l-t*h*l-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,h=o+o,d=r*c,u=r*f,p=r*h,b=a*f,g=a*h,m=o*h,y=l*c,v=l*f,x=l*h,S=n.x,A=n.y,T=n.z;return s[0]=(1-(b+m))*S,s[1]=(u+x)*S,s[2]=(p-v)*S,s[3]=0,s[4]=(u-x)*A,s[5]=(1-(d+m))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(p+v)*T,s[9]=(g-y)*T,s[10]=(1-(d+b))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),a=Ar.set(s[4],s[5],s[6]).length(),o=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fi.copy(this);let c=1/r,f=1/a,h=1/o;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=f,fi.elements[5]*=f,fi.elements[6]*=f,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,f=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===di)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===za)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,f=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===di)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===za)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ar=new G,fi=new pt,Zg=new G(0,0,0),$g=new G(1,1,1),hs=new G,Qo=new G,Nn=new G,Nu=new pt,zu=new pi,Ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";Hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qg=0,Ou=new G,Rr=new pi,qi=new pt,ec=new G,Ea=new G,e0=new G,t0=new pi,Bu=new G(1,0,0),Vu=new G(0,1,0),Gu=new G(0,0,1),Hu={type:"added"},n0={type:"removed"},Cr={type:"childadded",child:null},Fh={type:"childremoved",child:null},Xt=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Ai,n=new pi,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new st}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(Bu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ec.copy(e):ec.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ea,ec,this.up):qi.lookAt(ec,Ea,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(qi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n0),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,e0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),h=a(e.shapes),d=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new G(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ui=new G,Xi=new G,kh=new G,ji=new G,Pr=new G,Ir=new G,Wu=new G,Uh=new G,Nh=new G,zh=new G,Oh=new qt,Bh=new qt,Vh=new qt,ds=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Xi.subVectors(n,t),kh.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Xi),l=ui.dot(kh),c=Xi.dot(Xi),f=Xi.dot(kh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*l-o*f)*d,p=(a*f-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Oh.setScalar(0),Bh.setScalar(0),Vh.setScalar(0),Oh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,n),Vh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oh,r.x),a.addScaledVector(Bh,r.y),a.addScaledVector(Vh,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Xi.subVectors(e,t),ui.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),ui.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,n),Ir.subVectors(r,n),Uh.subVectors(e,n);let l=Pr.dot(Uh),c=Ir.dot(Uh);if(l<=0&&c<=0)return t.copy(n);Nh.subVectors(e,s);let f=Pr.dot(Nh),h=Ir.dot(Nh);if(f>=0&&h<=f)return t.copy(s);let d=l*h-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Pr,a);zh.subVectors(e,r);let u=Pr.dot(zh),p=Ir.dot(zh);if(p>=0&&u<=p)return t.copy(r);let b=u*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ir,o);let g=f*p-u*h;if(g<=0&&h-f>=0&&u-p>=0)return Wu.subVectors(r,s),o=(h-f)/(h-f+(u-p)),t.copy(s).addScaledVector(Wu,o);let m=1/(g+b+d);return a=b*m,o=d*m,t.copy(n).addScaledVector(Pr,a).addScaledVector(Ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},tc={h:0,s:0,l:0};Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Sf(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gh(a,r,e+1/3),this.g=Gh(a,r,e),this.b=Gh(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=On){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){let n=ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return _t.workingToColorSpace(yn.copy(this),e),Math.round(ut(yn.r*255,0,255))*65536+Math.round(ut(yn.g*255,0,255))*256+Math.round(ut(yn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=On){_t.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==On?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(tc);let n=La(fs.h,tc.h,t),s=La(fs.s,tc.s,t),r=La(fs.l,tc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ze;Ze.NAMES=ep;i0=0,Zi=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Ns,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=wc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mc&&(n.blendSrc=this.blendSrc),this.blendDst!==wc&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$i=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tn=new G,nc=new Ae,s0=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),s=Tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),s=Tn(s,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ef&&(e.usage=this.usage),e}},Ba=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Va=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Je=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},r0=0,Yn=new pt,Hh=new Xt,Dr=new G,zn=new Ti,Aa=new Ti,un=new G,ot=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tf(e)?Va:Ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return Hh.lookAt(e),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(zn.min,Aa.min),zn.expandByPoint(un),un.addVectors(zn.max,Aa.max),zn.expandByPoint(un)):(zn.expandByPoint(Aa.min),zn.expandByPoint(Aa.max))}zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)un.fromBufferAttribute(o,c),l&&(Dr.fromBufferAttribute(e,c),un.add(Dr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new G,l[E]=new G;let c=new G,f=new G,h=new G,d=new Ae,u=new Ae,p=new Ae,b=new G,g=new G;function m(E,M,_){c.fromBufferAttribute(n,E),f.fromBufferAttribute(n,M),h.fromBufferAttribute(n,_),d.fromBufferAttribute(r,E),u.fromBufferAttribute(r,M),p.fromBufferAttribute(r,_),f.sub(c),h.sub(c),u.sub(d),p.sub(d);let w=1/(u.x*p.y-p.x*u.y);isFinite(w)&&(b.copy(f).multiplyScalar(p.y).addScaledVector(h,-u.y).multiplyScalar(w),g.copy(h).multiplyScalar(u.x).addScaledVector(f,-p.x).multiplyScalar(w),o[E].add(b),o[M].add(b),o[_].add(b),l[E].add(g),l[M].add(g),l[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,M=y.length;E<M;++E){let _=y[E],w=_.start,O=_.count;for(let P=w,D=w+O;P<D;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new G,x=new G,S=new G,A=new G;function T(E){S.fromBufferAttribute(s,E),A.copy(S);let M=o[E];v.copy(M),v.sub(S.multiplyScalar(S.dot(M))).normalize(),x.crossVectors(A,M);let w=x.dot(l[E])<0?-1:1;a.setXYZW(E,v.x,v.y,v.z,w)}for(let E=0,M=y.length;E<M;++E){let _=y[E],w=_.start,O=_.count;for(let P=w,D=w+O;P<D;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,f=new G,h=new G;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,h=o.normalized,d=new c.constructor(l.length*f),u=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?u=l[b]*o.data.stride+o.offset:u=l[b]*f;for(let m=0;m<f;m++)d[p++]=c[u++]}return new At(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let d=c[f],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];f.push(u.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qu=new pt,Ls=new Vs,ic=new Ei,Xu=new G,sc=new G,rc=new G,ac=new G,Wh=new G,oc=new G,ju=new G,cc=new G,vt=class extends Xt{constructor(e=new ot,t=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){oc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(Wh.fromBufferAttribute(h,e),a?oc.addScaledVector(Wh,f):oc.addScaledVector(Wh.sub(t),f))}t.add(oc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(ic.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(ic,Xu)===null||Ls.origin.distanceToSquared(Xu)>(e.far-e.near)**2))&&(qu.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(qu),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=y,S=v;x<S;x+=3){let A=o.getX(x),T=o.getX(x+1),E=o.getX(x+2);s=lc(this,m,e,n,c,f,h,A,T,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let g=p,m=b;g<m;g+=3){let y=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);s=lc(this,a,e,n,c,f,h,y,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=y,S=v;x<S;x+=3){let A=x,T=x+1,E=x+2;s=lc(this,m,e,n,c,f,h,A,T,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),b=Math.min(l.count,u.start+u.count);for(let g=p,m=b;g<m;g+=3){let y=g,v=g+1,x=g+2;s=lc(this,a,e,n,c,f,h,y,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};bs=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(h,2));function p(b,g,m,y,v,x,S,A,T,E,M){let _=x/T,w=S/E,O=x/2,P=S/2,D=A/2,U=T+1,k=E+1,R=0,I=0,L=new G;for(let z=0;z<k;z++){let V=z*w-P;for(let J=0;J<U;J++){let X=J*_-O;L[b]=X*y,L[g]=V*v,L[m]=D,c.push(L.x,L.y,L.z),L[b]=0,L[g]=0,L[m]=A>0?1:-1,f.push(L.x,L.y,L.z),h.push(J/T),h.push(1-z/E),R+=1}}for(let z=0;z<E;z++)for(let V=0;V<T;V++){let J=d+V+U*z,X=d+V+U*(z+1),Q=d+(V+1)+U*(z+1),W=d+(V+1)+U*z;l.push(J,X,W),l.push(X,Q,W),I+=6}o.addGroup(u,I,M),u+=I,d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};tp={clone:Zs,merge:wn},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ga=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},us=new G,Yu=new Ae,Ku=new Ae,dn=class extends Ga{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Ku),t.subVectors(Ku,Yu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Da*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lr=-90,Fr=1,Cc=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Lr,Fr,e,t);s.layers=this.layers,this.add(s);let r=new dn(Lr,Fr,e,t);r.layers=this.layers,this.add(r);let a=new dn(Lr,Fr,e,t);a.layers=this.layers,this.add(a);let o=new dn(Lr,Fr,e,t);o.layers=this.layers,this.add(o);let l=new dn(Lr,Fr,e,t);l.layers=this.layers,this.add(l);let c=new dn(Lr,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(h,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ha=class extends En{constructor(e=[],t=Ys,n,s,r,a,o,l,c,f){super(e,t,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pc=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ts});r.uniforms.tEquirect.value=t;let a=new vt(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Bn),new Cc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Kn=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qi=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qr=class extends En{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dn,f=Dn,h,d){super(null,a,o,l,c,f,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xr=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new pt,Ju=new pt,hc=[],Zu=new Ti,f0=new pt,Ra=new vt,Ca=new Ei,Jn=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,f0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),Zu.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(Zu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),Ca.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(n),e.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Ju.multiplyMatrices(n,kr),Ra.matrixWorld=Ju,Ra.raycast(e,hc);for(let a=0,o=hc.length;a<o;a++){let l=hc[a];l.instanceId=r,l.object=this,t.push(l)}hc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(s*this.count),s,this.count,ul,gi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qh=new G,u0=new G,d0=new st,Si=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=qh.subVectors(n,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||d0.getNormalMatrix(e),s=this.coplanarPoint(qh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Ei,p0=new Ae(.5,.5),fc=new G,Wa=class{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,a=new Si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],d=r[6],u=r[7],p=r[8],b=r[9],g=r[10],m=r[11],y=r[12],v=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-a,u-f,m-p,S-y).normalize(),s[1].setComponents(c+a,u+f,m+p,S+y).normalize(),s[2].setComponents(c+o,u+h,m+b,S+v).normalize(),s[3].setComponents(c-o,u-h,m-b,S-v).normalize(),n)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,u-d,m-g,S-x).normalize();else if(s[4].setComponents(c-l,u-d,m-g,S-x).normalize(),t===di)s[5].setComponents(c+l,u+d,m+g,S+x).normalize();else if(t===za)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=p0.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fc.x=s.normal.x>0?e.max.x:e.min.x,fc.y=s.normal.y>0?e.max.y:e.min.y,fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ic=class extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dc=new G,Lc=new G,$u=new pt,Pa=new Vs,uc=new Ei,Xh=new G,Qu=new G,Fc=class extends Xt{constructor(e=new ot,t=new Ic){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Dc.fromBufferAttribute(t,s-1),Lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Dc.distanceTo(Lc);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,e.ray.intersectsSphere(uc)===!1)return;$u.copy(s).invert(),Pa.copy(e.ray).applyMatrix4($u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let b=u,g=p-1;b<g;b+=c){let m=f.getX(b),y=f.getX(b+1),v=dc(this,e,Pa,l,m,y,b);v&&t.push(v)}if(this.isLineLoop){let b=f.getX(p-1),g=f.getX(u),m=dc(this,e,Pa,l,b,g,p-1);m&&t.push(m)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=u,g=p-1;b<g;b+=c){let m=dc(this,e,Pa,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=dc(this,e,Pa,l,p-1,u,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ed=new G,td=new G,Gs=class extends Fc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ed.fromBufferAttribute(t,s),td.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ed.distanceTo(td);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},kc=class extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nd=new pt,tf=new Vs,pc=new Ei,mc=new G,Ri=class extends Xt{constructor(e=new ot,t=new kc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(s),pc.radius+=r,e.ray.intersectsSphere(pc)===!1)return;nd.copy(s).invert(),tf.copy(e.ray).applyMatrix4(nd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=d,b=u;p<b;p++){let g=c.getX(p);mc.fromBufferAttribute(h,g),id(mc,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let p=d,b=u;p<b;p++)mc.fromBufferAttribute(h,p),id(mc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};es=class extends En{constructor(e,t,n=$n,s,r,a,o=Dn,l=Dn,c,f=Or,h=1){if(f!==Or&&f!==ta)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mn=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],u=[],p=0,b=[],g=n/2,m=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(u,2));function y(){let x=new G,S=new G,A=0,T=(t-e)/n;for(let E=0;E<=r;E++){let M=[],_=E/r,w=_*(t-e)+e;for(let O=0;O<=s;O++){let P=O/s,D=P*l+o,U=Math.sin(D),k=Math.cos(D);S.x=w*U,S.y=-_*n+g,S.z=w*k,h.push(S.x,S.y,S.z),x.set(U,T,k).normalize(),d.push(x.x,x.y,x.z),u.push(P,1-_),M.push(p++)}b.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let _=b[M][E],w=b[M+1][E],O=b[M+1][E+1],P=b[M][E+1];(e>0||M!==0)&&(f.push(_,w,P),A+=3),(t>0||M!==r-1)&&(f.push(w,O,P),A+=3)}c.addGroup(m,A,0),m+=A}function v(x){let S=p,A=new Ae,T=new G,E=0,M=x===!0?e:t,_=x===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,g*_,0),d.push(0,_,0),u.push(.5,.5),p++;let w=p;for(let O=0;O<=s;O++){let D=O/s*l+o,U=Math.cos(D),k=Math.sin(D);T.x=M*k,T.y=g*_,T.z=M*U,h.push(T.x,T.y,T.z),d.push(0,_,0),A.x=U*.5+.5,A.y=k*.5*_+.5,u.push(A.x,A.y),p++}for(let O=0;O<s;O++){let P=S+O,D=w+O;x===!0?f.push(D,D+1,P):f.push(D+1,D,P),E+=3}c.addGroup(m,E,x===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hs=class i extends Mn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new G,x=new G,S=new G;for(let A=0;A<t.length;A+=3)u(t[A+0],v),u(t[A+1],x),u(t[A+2],S),l(v,x,S,y)}function l(y,v,x,S){let A=S+1,T=[];for(let E=0;E<=A;E++){T[E]=[];let M=y.clone().lerp(x,E/A),_=v.clone().lerp(x,E/A),w=A-E;for(let O=0;O<=w;O++)O===0&&E===A?T[E][O]=M:T[E][O]=M.clone().lerp(_,O/w)}for(let E=0;E<A;E++)for(let M=0;M<2*(A-E)-1;M++){let _=Math.floor(M/2);M%2===0?(d(T[E][_+1]),d(T[E+1][_]),d(T[E][_])):(d(T[E][_+1]),d(T[E+1][_+1]),d(T[E+1][_]))}}function c(y){let v=new G;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function f(){let y=new G;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let x=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(x,1-S)}p(),h()}function h(){for(let y=0;y<a.length;y+=6){let v=a[y+0],x=a[y+2],S=a[y+4],A=Math.max(v,x,S),T=Math.min(v,x,S);A>.9&&T<.1&&(v<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,v){let x=y*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function p(){let y=new G,v=new G,x=new G,S=new G,A=new Ae,T=new Ae,E=new Ae;for(let M=0,_=0;M<r.length;M+=9,_+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),A.set(a[_+0],a[_+1]),T.set(a[_+2],a[_+3]),E.set(a[_+4],a[_+5]),S.copy(y).add(v).add(x).divideScalar(3);let w=g(S);b(A,_+0,y,w),b(T,_+2,v,w),b(E,_+4,x,w)}}function b(y,v,x,S){S<0&&y.x===1&&(a[v]=y.x-1),x.x===0&&x.z===0&&(a[v]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ws=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],d=n[s+1]-f,u=(a-f)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new pt;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ut(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ut(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*f-u*h+this.aX,c=d*h+u*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uc=class extends Yr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};gc=new G,jh=new Af,Yh=new Af,Kh=new Af,xs=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(gc.subVectors(s[0],s[1]).add(s[0]),c=gc);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(gc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=gc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),u),b=Math.pow(h.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),jh.initNonuniformCatmullRom(c.x,h.x,d.x,f.x,p,b,g),Yh.initNonuniformCatmullRom(c.y,h.y,d.y,f.y,p,b,g),Kh.initNonuniformCatmullRom(c.z,h.z,d.z,f.z,p,b,g)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(c.x,h.x,d.x,f.x,this.tension),Yh.initCatmullRom(c.y,h.y,d.y,f.y,this.tension),Kh.initCatmullRom(c.z,h.z,d.z,f.z,this.tension));return n.set(jh.calc(l),Yh.calc(l),Kh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};qa=class extends Vn{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,s.x,r.x,a.x,o.x),ka(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nc=class extends Vn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,s.x,r.x,a.x,o.x),ka(e,s.y,r.y,a.y,o.y),ka(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Vn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zc=class extends Vn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Vn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fa(e,s.x,r.x,a.x),Fa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Vn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fa(e,s.x,r.x,a.x),Fa(e,s.y,r.y,a.y),Fa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(sd(o,l.x,c.x,f.x,h.x),sd(o,l.y,c.y,f.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:xs,CubicBezierCurve:qa,CubicBezierCurve3:Nc,EllipseCurve:Yr,LineCurve:Xa,LineCurve3:zc,QuadraticBezierCurve:ja,QuadraticBezierCurve3:Ya,SplineCurve:Ka}),Bc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Oc[s.type]().fromJSON(s))}return this}},Ja=class extends Bc{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xa(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ja(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new qa(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ka(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Yr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kr=class extends Ja{constructor(e){super(e),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ja().fromJSON(s))}return this}};rf=class{static triangulate(e,t,n=2){return M0(e,t,n)}},Us=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ad(e),od(n,e);let a=e.length;t.forEach(ad);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,od(n,t[l]);let o=rf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};eo=class i extends ot{constructor(e=new Kr([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:O0,v,x=!1,S,A,T,E;m&&(v=m.getSpacedPoints(f),x=!0,d=!1,S=m.computeFrenetFrames(f,!1),A=new G,T=new G,E=new G),d||(g=0,u=0,p=0,b=0);let M=o.extractPoints(c),_=M.shape,w=M.holes;if(!Us.isClockWise(_)){_=_.reverse();for(let ne=0,ae=w.length;ne<ae;ne++){let le=w[ne];Us.isClockWise(le)&&(w[ne]=le.reverse())}}function P(ne){let le=10000000000000001e-36,ce=ne[0];for(let ve=1;ve<=ne.length;ve++){let ee=ve%ne.length,pe=ne[ee],Xe=pe.x-ce.x,We=pe.y-ce.y,N=Xe*Xe+We*We,C=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(ce.x),Math.abs(ce.y)),K=le*C*C;if(N<=K){ne.splice(ee,1),ve--;continue}ce=pe}}P(_),w.forEach(P);let D=w.length,U=_;for(let ne=0;ne<D;ne++){let ae=w[ne];_=_.concat(ae)}function k(ne,ae,le){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ae,le)}let R=_.length;function I(ne,ae,le){let ce,ve,ee,pe=ne.x-ae.x,Xe=ne.y-ae.y,We=le.x-ne.x,N=le.y-ne.y,C=pe*pe+Xe*Xe,K=pe*N-Xe*We;if(Math.abs(K)>Number.EPSILON){let oe=Math.sqrt(C),ge=Math.sqrt(We*We+N*N),he=ae.x-Xe/oe,Le=ae.y+pe/oe,Se=le.x-N/ge,Ne=le.y+We/ge,Ge=((Se-he)*N-(Ne-Le)*We)/(pe*N-Xe*We);ce=he+pe*Ge-ne.x,ve=Le+Xe*Ge-ne.y;let ye=ce*ce+ve*ve;if(ye<=2)return new Ae(ce,ve);ee=Math.sqrt(ye/2)}else{let oe=!1;pe>Number.EPSILON?We>Number.EPSILON&&(oe=!0):pe<-Number.EPSILON?We<-Number.EPSILON&&(oe=!0):Math.sign(Xe)===Math.sign(N)&&(oe=!0),oe?(ce=-Xe,ve=pe,ee=Math.sqrt(C)):(ce=pe,ve=Xe,ee=Math.sqrt(C/2))}return new Ae(ce/ee,ve/ee)}let L=[];for(let ne=0,ae=U.length,le=ae-1,ce=ne+1;ne<ae;ne++,le++,ce++)le===ae&&(le=0),ce===ae&&(ce=0),L[ne]=I(U[ne],U[le],U[ce]);let z=[],V,J=L.concat();for(let ne=0,ae=D;ne<ae;ne++){let le=w[ne];V=[];for(let ce=0,ve=le.length,ee=ve-1,pe=ce+1;ce<ve;ce++,ee++,pe++)ee===ve&&(ee=0),pe===ve&&(pe=0),V[ce]=I(le[ce],le[ee],le[pe]);z.push(V),J=J.concat(V)}let X;if(g===0)X=Us.triangulateShape(U,w);else{let ne=[],ae=[];for(let le=0;le<g;le++){let ce=le/g,ve=u*Math.cos(ce*Math.PI/2),ee=p*Math.sin(ce*Math.PI/2)+b;for(let pe=0,Xe=U.length;pe<Xe;pe++){let We=k(U[pe],L[pe],ee);xe(We.x,We.y,-ve),ce===0&&ne.push(We)}for(let pe=0,Xe=D;pe<Xe;pe++){let We=w[pe];V=z[pe];let N=[];for(let C=0,K=We.length;C<K;C++){let oe=k(We[C],V[C],ee);xe(oe.x,oe.y,-ve),ce===0&&N.push(oe)}ce===0&&ae.push(N)}}X=Us.triangulateShape(ne,ae)}let Q=X.length,W=p+b;for(let ne=0;ne<R;ne++){let ae=d?k(_[ne],J[ne],W):_[ne];x?(T.copy(S.normals[0]).multiplyScalar(ae.x),A.copy(S.binormals[0]).multiplyScalar(ae.y),E.copy(v[0]).add(T).add(A),xe(E.x,E.y,E.z)):xe(ae.x,ae.y,0)}for(let ne=1;ne<=f;ne++)for(let ae=0;ae<R;ae++){let le=d?k(_[ae],J[ae],W):_[ae];x?(T.copy(S.normals[ne]).multiplyScalar(le.x),A.copy(S.binormals[ne]).multiplyScalar(le.y),E.copy(v[ne]).add(T).add(A),xe(E.x,E.y,E.z)):xe(le.x,le.y,h/f*ne)}for(let ne=g-1;ne>=0;ne--){let ae=ne/g,le=u*Math.cos(ae*Math.PI/2),ce=p*Math.sin(ae*Math.PI/2)+b;for(let ve=0,ee=U.length;ve<ee;ve++){let pe=k(U[ve],L[ve],ce);xe(pe.x,pe.y,h+le)}for(let ve=0,ee=w.length;ve<ee;ve++){let pe=w[ve];V=z[ve];for(let Xe=0,We=pe.length;Xe<We;Xe++){let N=k(pe[Xe],V[Xe],ce);x?xe(N.x,N.y+v[f-1].y,v[f-1].x+le):xe(N.x,N.y,h+le)}}}Z(),te();function Z(){let ne=s.length/3;if(d){let ae=0,le=R*ae;for(let ce=0;ce<Q;ce++){let ve=X[ce];ue(ve[2]+le,ve[1]+le,ve[0]+le)}ae=f+g*2,le=R*ae;for(let ce=0;ce<Q;ce++){let ve=X[ce];ue(ve[0]+le,ve[1]+le,ve[2]+le)}}else{for(let ae=0;ae<Q;ae++){let le=X[ae];ue(le[2],le[1],le[0])}for(let ae=0;ae<Q;ae++){let le=X[ae];ue(le[0]+R*f,le[1]+R*f,le[2]+R*f)}}n.addGroup(ne,s.length/3-ne,0)}function te(){let ne=s.length/3,ae=0;be(U,ae),ae+=U.length;for(let le=0,ce=w.length;le<ce;le++){let ve=w[le];be(ve,ae),ae+=ve.length}n.addGroup(ne,s.length/3-ne,1)}function be(ne,ae){let le=ne.length;for(;--le>=0;){let ce=le,ve=le-1;ve<0&&(ve=ne.length-1);for(let ee=0,pe=f+g*2;ee<pe;ee++){let Xe=R*ee,We=R*(ee+1),N=ae+ce+Xe,C=ae+ve+Xe,K=ae+ve+We,oe=ae+ce+We;Fe(N,C,K,oe)}}}function xe(ne,ae,le){l.push(ne),l.push(ae),l.push(le)}function ue(ne,ae,le){ke(ne),ke(ae),ke(le);let ce=s.length/3,ve=y.generateTopUV(n,s,ce-3,ce-2,ce-1);B(ve[0]),B(ve[1]),B(ve[2])}function Fe(ne,ae,le,ce){ke(ne),ke(ae),ke(ce),ke(ae),ke(le),ke(ce);let ve=s.length/3,ee=y.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);B(ee[0]),B(ee[1]),B(ee[3]),B(ee[1]),B(ee[2]),B(ee[3])}function ke(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function B(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return B0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Oc[s.type]().fromJSON(s)),new i(n,e.options)}},O0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],f=e[s*3+1];return[new Ae(r,a),new Ae(o,l),new Ae(c,f)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],h=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],b=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Ae(a,1-l),new Ae(c,1-h),new Ae(d,1-p),new Ae(b,1-m)]:[new Ae(o,1-l),new Ae(f,1-h),new Ae(u,1-p),new Ae(g,1-m)]}};to=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},no=class i extends jr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mi=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=e/o,d=t/l,u=[],p=[],b=[],g=[];for(let m=0;m<f;m++){let y=m*d-a;for(let v=0;v<c;v++){let x=v*h-r;p.push(x,-y,0),b.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let v=y+c*m,x=y+c*(m+1),S=y+1+c*(m+1),A=y+1+c*m;u.push(v,x,A),u.push(x,S,A)}this.setIndex(u),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(b,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Gn=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new G,d=new G,u=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let y=[],v=m/n,x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let A=S/t;h.x=-e*Math.cos(s+A*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+A*r)*Math.sin(a+v*o),p.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),g.push(A+x,1-v),y.push(c++)}f.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let v=f[m][y+1],x=f[m][y],S=f[m+1][y],A=f[m+1][y+1];(m!==0||a>0)&&u.push(v,x,A),(m!==n-1||l<Math.PI)&&u.push(x,S,A)}this.setIndex(u),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(b,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ci=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],f=new G,h=new G,d=new G;for(let u=0;u<=n;u++)for(let p=0;p<=s;p++){let b=p/s*r,g=u/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(b),h.y=(e+t*Math.cos(g))*Math.sin(b),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),d.subVectors(h,f).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=s;p++){let b=(s+1)*u+p-1,g=(s+1)*(u-1)+p-1,m=(s+1)*(u-1)+p,y=(s+1)*u+p;a.push(b,g,y),a.push(g,m,y)}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Xs=class i extends ot{constructor(e=new Ya(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new Ae,f=new G,h=[],d=[],u=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(u,2));function b(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),y(),m()}function g(v){f=e.getPointAt(v/t,f);let x=a.normals[v],S=a.binormals[v];for(let A=0;A<=s;A++){let T=A/s*Math.PI*2,E=Math.sin(T),M=-Math.cos(T);l.x=M*x.x+E*S.x,l.y=M*x.y+E*S.y,l.z=M*x.z+E*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){let S=(s+1)*(v-1)+(x-1),A=(s+1)*v+(x-1),T=(s+1)*v+x,E=(s+1)*(v-1)+x;p.push(S,A,E),p.push(A,T,E)}}function y(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)c.x=v/t,c.y=x/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Oc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Vc=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gc=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};js=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hc=class extends js{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zh:r=e,o=2*t-n;break;case $h:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:a=e,l=2*n-t;break;case $h:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),b=p*p,g=b*p,m=-d*g+2*d*b-d*p,y=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*p+1,v=(-1-u)*g+(1.5+u)*b+.5*p,x=u*g-u*b;for(let S=0;S!==o;++S)r[S]=m*a[f+S]+y*a[c+S]+v*a[l+S]+x*a[h+S];return r}},Wc=class extends js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(s-t),h=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*f;return r}},qc=class extends js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vc(t,this.TimeBufferType),this.values=vc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vc(e.times,Array),values:vc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ua:t=this.InterpolantFactoryMethodDiscrete;break;case Tc:t=this.InterpolantFactoryMethodLinear;break;case yc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&V0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let b=t[h+p];if(b!==t[d+p]||b!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Tc;vs=class extends Hn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ua;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;Xc=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Xc.prototype.ValueTypeName="color";jc=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};jc.prototype.ValueTypeName="number";Yc=class extends js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;ys=class extends Hn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Ua;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;Kc=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Kc.prototype.ValueTypeName="vector";_c={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Jc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ap=new Jc,Zr=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";Ur=new WeakMap,Zc=class extends Zr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_c.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ur.get(a);h===void 0&&(h=[],Ur.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Vr("img");function l(){f(),t&&t(this);let h=Ur.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];u.onLoad&&u.onLoad(this)}Ur.delete(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),_c.remove(`image:${e}`);let d=Ur.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onError&&p.onError(h)}Ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_c.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},so=class extends Zr{constructor(e){super(e)}load(e,t,n,s){let r=new En,a=new Zc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_s=class extends Ga{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$c=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Rf="\\[\\]\\.:\\/",G0=new RegExp("["+Rf+"]","g"),Cf="[^"+Rf+"]",H0="[^"+Rf.replace("\\.","")+"]",W0=/((?:WC+[\/:])*)/.source.replace("WC",Cf),q0=/(WCOD+)?/.source.replace("WCOD",H0),X0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cf),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cf),Y0=new RegExp("^"+W0+q0+X0+j0+"$"),K0=["material","materials","bones","map"],af=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(e){let t=Y0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);K0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=af;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];u2=new Float32Array(1),cd=new pt,ro=class{constructor(e,t,n=0,s=1/0){this.ray=new Vs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(e,t=!0,n=[]){return of(e,this,n,t),n.sort(ld),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)of(e[s],this,n,t);return n.sort(ld),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179")});function Pp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function i1(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let f=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,f);else{h.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<h.length;u++){let p=h[d],b=h[u];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,h[d]=b)}h.length=d+1;for(let u=0,p=h.length;u<p;u++){let b=h[u];i.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function zx(i,e,t,n,s,r,a){let o=new Ze(0),l=r===!0?0:1,c,f,h=null,d=0,u=null;function p(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function b(v){let x=!1,S=p(v);S===null?m(o,l):S&&S.isColor&&(m(S,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,x){let S=p(x);S&&(S.isCubeTexture||S.mapping===ao)?(f===void 0&&(f=new vt(new bs(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Zs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),$s.copy(x.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler($s)),f.material.toneMapped=_t.getTransfer(S.colorSpace)!==Ct,(h!==S||d!==S.version||u!==i.toneMapping)&&(f.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new vt(new mi(2,2),new dt({name:"BackgroundMaterial",uniforms:Zs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=_t.getTransfer(S.colorSpace)!==Ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,x){v.getRGB(Gl,Ef(i)),n.buffers.color.setClear(Gl.r,Gl.g,Gl.b,x,a)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(o,l)},render:b,addToRenderList:g,dispose:y}}function Ox(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,w,O,P,D){let U=!1,k=h(P,O,w);r!==k&&(r=k,c(r.object)),U=u(_,P,O,D),U&&p(_,P,O,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(_,w,O,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function h(_,w,O){let P=O.wireframe===!0,D=n[_.id];D===void 0&&(D={},n[_.id]=D);let U=D[w.id];U===void 0&&(U={},D[w.id]=U);let k=U[P];return k===void 0&&(k=d(l()),U[P]=k),k}function d(_){let w=[],O=[],P=[];for(let D=0;D<t;D++)w[D]=0,O[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:O,attributeDivisors:P,object:_,attributes:{},index:null}}function u(_,w,O,P){let D=r.attributes,U=w.attributes,k=0,R=O.getAttributes();for(let I in R)if(R[I].location>=0){let z=D[I],V=U[I];if(V===void 0&&(I==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),I==="instanceColor"&&_.instanceColor&&(V=_.instanceColor)),z===void 0||z.attribute!==V||V&&z.data!==V.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function p(_,w,O,P){let D={},U=w.attributes,k=0,R=O.getAttributes();for(let I in R)if(R[I].location>=0){let z=U[I];z===void 0&&(I==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),I==="instanceColor"&&_.instanceColor&&(z=_.instanceColor));let V={};V.attribute=z,z&&z.data&&(V.data=z.data),D[I]=V,k++}r.attributes=D,r.attributesNum=k,r.index=P}function b(){let _=r.newAttributes;for(let w=0,O=_.length;w<O;w++)_[w]=0}function g(_){m(_,0)}function m(_,w){let O=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;O[_]=1,P[_]===0&&(i.enableVertexAttribArray(_),P[_]=1),D[_]!==w&&(i.vertexAttribDivisor(_,w),D[_]=w)}function y(){let _=r.newAttributes,w=r.enabledAttributes;for(let O=0,P=w.length;O<P;O++)w[O]!==_[O]&&(i.disableVertexAttribArray(O),w[O]=0)}function v(_,w,O,P,D,U,k){k===!0?i.vertexAttribIPointer(_,w,O,D,U):i.vertexAttribPointer(_,w,O,P,D,U)}function x(_,w,O,P){b();let D=P.attributes,U=O.getAttributes(),k=w.defaultAttributeValues;for(let R in U){let I=U[R];if(I.location>=0){let L=D[R];if(L===void 0&&(R==="instanceMatrix"&&_.instanceMatrix&&(L=_.instanceMatrix),R==="instanceColor"&&_.instanceColor&&(L=_.instanceColor)),L!==void 0){let z=L.normalized,V=L.itemSize,J=e.get(L);if(J===void 0)continue;let X=J.buffer,Q=J.type,W=J.bytesPerElement,Z=Q===i.INT||Q===i.UNSIGNED_INT||L.gpuType===ll;if(L.isInterleavedBufferAttribute){let te=L.data,be=te.stride,xe=L.offset;if(te.isInstancedInterleavedBuffer){for(let ue=0;ue<I.locationSize;ue++)m(I.location+ue,te.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ue=0;ue<I.locationSize;ue++)g(I.location+ue);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ue=0;ue<I.locationSize;ue++)v(I.location+ue,V/I.locationSize,Q,z,be*W,(xe+V/I.locationSize*ue)*W,Z)}else{if(L.isInstancedBufferAttribute){for(let te=0;te<I.locationSize;te++)m(I.location+te,L.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let te=0;te<I.locationSize;te++)g(I.location+te);i.bindBuffer(i.ARRAY_BUFFER,X);for(let te=0;te<I.locationSize;te++)v(I.location+te,V/I.locationSize,Q,z,V*W,V/I.locationSize*te*W,Z)}}else if(k!==void 0){let z=k[R];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(I.location,z);break;case 3:i.vertexAttrib3fv(I.location,z);break;case 4:i.vertexAttrib4fv(I.location,z);break;default:i.vertexAttrib1fv(I.location,z)}}}}y()}function S(){E();for(let _ in n){let w=n[_];for(let O in w){let P=w[O];for(let D in P)f(P[D].object),delete P[D];delete w[O]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let w=n[_.id];for(let O in w){let P=w[O];for(let D in P)f(P[D].object),delete P[D];delete w[O]}delete n[_.id]}function T(_){for(let w in n){let O=n[w];if(O[_.id]===void 0)continue;let P=O[_.id];for(let D in P)f(P[D].object),delete P[D];delete O[_.id]}}function E(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function Bx(i,e,t){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function a(c,f,h){h!==0&&(i.drawArraysInstanced(n,c,f,h),t.update(f,n,h))}function o(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,h);let u=0;for(let p=0;p<h;p++)u+=f[p];t.update(u,n,1)}function l(c,f,h,d){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<c.length;p++)a(c[p],f[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,f,0,d,0,h);let p=0;for(let b=0;b<h;b++)p+=f[b]*d[b];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Qn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let E=T===Qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Di&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gi&&!E)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:S,maxSamples:A}}function Gx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Si,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||s;return s=d,n=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,b=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let y=r?0:n,v=y*4,x=m.clippingState||null;l.value=x,x=f(p,d,v,u);for(let S=0;S!==v;++S)x[S]=t[S];m.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,d,u,p){let b=h!==null?h.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let m=u+b*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,x=u;v!==b;++v,x+=4)a.copy(h[v]).applyMatrix4(y,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Hx(i){let e=new WeakMap;function t(a,o){return o===al?a.mapping=Ys:o===ol&&(a.mapping=Ks),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===al||o===ol)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Pc(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function qx(i){let e=[],t=[],n=[],s=i,r=i-ia+1+op.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ia?l=op[a-i+ia-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,h=1+c,d=[f,f,h,f,h,h,f,f,h,h,f,h],u=6,p=6,b=3,g=2,m=1,y=new Float32Array(b*p*u),v=new Float32Array(g*p*u),x=new Float32Array(m*p*u);for(let A=0;A<u;A++){let T=A%3*2/3-1,E=A>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(M,b*p*A),v.set(d,g*p*A);let _=[A,A,A,A,A,A];x.set(_,m*p*A)}let S=new ot;S.setAttribute("position",new At(y,b)),S.setAttribute("uv",new At(v,g)),S.setAttribute("faceIndex",new At(x,m)),e.push(S),s>ia&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hp(i,e,t){let n=new _n(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Xx(i,e,t){let n=new Float32Array(tr),s=new G(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xf(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function fp(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xf(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function up(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Xf(){return`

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
	`}function jx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===al||l===ol,f=l===Ys||l===Ks;if(c||f){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ql(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let u=o.image;return c&&u&&u.height>0||f&&u&&s(u)?(t===null&&(t=new ql(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Yx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kx(i,e,t,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let u in d)e.update(d[u],i.ARRAY_BUFFER)}function c(h){let d=[],u=h.index,p=h.attributes.position,b=0;if(u!==null){let y=u.array;b=u.version;for(let v=0,x=y.length;v<x;v+=3){let S=y[v+0],A=y[v+1],T=y[v+2];d.push(S,A,A,T,T,S)}}else if(p!==void 0){let y=p.array;b=p.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let S=v+0,A=v+1,T=v+2;d.push(S,A,A,T,T,S)}}else return;let g=new(Tf(d)?Va:Ba)(d,1);g.version=b;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function f(h){let d=r.get(h);if(d){let u=h.index;u!==null&&d.version<u.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function Jx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];t.update(g,n,1)}function h(d,u,p,b){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,u[m],b[m]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,b,0,p);let m=0;for(let y=0;y<p;y++)m+=u[y]*b[y];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Zx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $x(i,e,t){let n=new WeakMap,s=new qt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==h){let M=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;u===!0&&(v=1),p===!0&&(v=2),b===!0&&(v=3);let x=o.attributes.position.count*v,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*S*4*h),T=new Oa(A,x,S,h);T.type=gi,T.needsUpdate=!0;let E=v*4;for(let _=0;_<h;_++){let w=g[_],O=m[_],P=y[_],D=x*S*4*_;for(let U=0;U<w.count;U++){let k=U*E;u===!0&&(s.fromBufferAttribute(w,U),A[D+k+0]=s.x,A[D+k+1]=s.y,A[D+k+2]=s.z,A[D+k+3]=0),p===!0&&(s.fromBufferAttribute(O,U),A[D+k+4]=s.x,A[D+k+5]=s.y,A[D+k+6]=s.z,A[D+k+7]=0),b===!0&&(s.fromBufferAttribute(P,U),A[D+k+8]=s.x,A[D+k+9]=s.y,A[D+k+10]=s.z,A[D+k+11]=P.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new Ae(x,S)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let b=0;b<c.length;b++)u+=c[b];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Qx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}function ra(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yl(i,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;xp.set(n),i.uniformMatrix2fv(this.addr,!1,xp),on(t,n)}}function rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;bp.set(n),i.uniformMatrix3fv(this.addr,!1,bp),on(t,n)}}function av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),on(t,n)}}function ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(dp.compareFunction=Mf,r=dp):r=Ip,t.setTexture2D(e||r,s)}function gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lp,s)}function bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Fp,s)}function xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dp,s)}function vv(i){switch(i){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return cv;case 35668:case 35672:return lv;case 35669:case 35673:return hv;case 5125:return fv;case 36294:return uv;case 36295:return dv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return xv}}function yv(i,e){i.uniform1fv(this.addr,e)}function _v(i,e){let t=ra(e,this.size,2);i.uniform2fv(this.addr,t)}function Mv(i,e){let t=ra(e,this.size,3);i.uniform3fv(this.addr,t)}function wv(i,e){let t=ra(e,this.size,4);i.uniform4fv(this.addr,t)}function Sv(i,e){let t=ra(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tv(i,e){let t=ra(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ev(i,e){let t=ra(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Av(i,e){i.uniform1iv(this.addr,e)}function Rv(i,e){i.uniform2iv(this.addr,e)}function Cv(i,e){i.uniform3iv(this.addr,e)}function Pv(i,e){i.uniform4iv(this.addr,e)}function Iv(i,e){i.uniform1uiv(this.addr,e)}function Dv(i,e){i.uniform2uiv(this.addr,e)}function Lv(i,e){i.uniform3uiv(this.addr,e)}function Fv(i,e){i.uniform4uiv(this.addr,e)}function kv(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ip,r[a])}function Uv(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lp,r[a])}function Nv(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Fp,r[a])}function zv(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dp,r[a])}function Ov(i){switch(i){case 5126:return yv;case 35664:return _v;case 35665:return Mv;case 35666:return wv;case 35674:return Sv;case 35675:return Tv;case 35676:return Ev;case 5124:case 35670:return Av;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Dv;case 36295:return Lv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return zv}}function vp(i,e){i.seq.push(e),i.map[e.id]=e}function Bv(i,e,t){let n=i.name,s=n.length;for(Nf.lastIndex=0;;){let r=Nf.exec(n),a=Nf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vp(t,c===void 0?new zf(o,i,e):new Of(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Bf(o),vp(t,h)),t=h}}}function yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Hv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Wv(i){_t._getMatrix(_p,_t.workingColorSpace,i);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Na:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hv(i.getShaderSource(e),o)}else return r}function qv(i,e){let t=Wv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xv(i,e){let t;switch(e){case Ld:t="Linear";break;case Fd:t="Reinhard";break;case kd:t="Cineon";break;case Ud:t="ACESFilmic";break;case zd:t="AgX";break;case Od:t="Neutral";break;case Nd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function jv(){_t.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function Kv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function mo(i){return i!==""}function wp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Vf(i){return i.replace(Zv,Qv)}function Qv(i,e){let t=ct[e];if(t===void 0){let n=$v.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vf(t)}function Tp(i){return i.replace(ey,ty)}function ty(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ep(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ny(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ud?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function iy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Ks:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function ry(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uf:e="ENVMAP_BLENDING_MULTIPLY";break;case Id:e="ENVMAP_BLENDING_MIX";break;case Dd:e="ENVMAP_BLENDING_ADD";break}return e}function ay(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function oy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ny(t),c=iy(t),f=sy(t),h=ry(t),d=ay(t),u=Yv(t),p=Kv(r),b=s.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(g=[Ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[Ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?ct.tonemapping_pars_fragment:"",t.toneMapping!==ns?Xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,qv("linearToOutputTexel",t.outputColorSpace),jv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=Vf(a),a=wp(a,t),a=Sp(a,t),o=Vf(o),o=wp(o,t),o=Sp(o,t),a=Tp(a),o=Tp(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+g+a,x=y+m+o,S=yp(s,s.VERTEX_SHADER,v),A=yp(s,s.FRAGMENT_SHADER,x);s.attachShader(b,S),s.attachShader(b,A),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function T(w){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(b)||"",P=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(A)||"",U=O.trim(),k=P.trim(),R=D.trim(),I=!0,L=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,S,A);else{let z=Mp(s,S,"vertex"),V=Mp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+z+`
`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||R==="")&&(L=!1);L&&(w.diagnostics={runnable:I,programLog:U,vertexShader:{log:k,prefix:g},fragmentShader:{log:R,prefix:m}})}s.deleteShader(S),s.deleteShader(A),E=new sa(s,b),M=Jv(s,b)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(b,Vv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=A,this}function ly(i,e,t,n,s,r,a){let o=new Hr,l=new Gf,c=new Set,f=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,_,w,O,P){let D=O.fog,U=P.geometry,k=M.isMeshStandardMaterial?O.environment:null,R=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),I=R&&R.mapping===ao?R.image.height:null,L=p[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,V=z!==void 0?z.length:0,J=0;U.morphAttributes.position!==void 0&&(J=1),U.morphAttributes.normal!==void 0&&(J=2),U.morphAttributes.color!==void 0&&(J=3);let X,Q,W,Z;if(L){let Et=Li[L];X=Et.vertexShader,Q=Et.fragmentShader}else X=M.vertexShader,Q=M.fragmentShader,l.update(M),W=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let te=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),xe=P.isInstancedMesh===!0,ue=P.isBatchedMesh===!0,Fe=!!M.map,ke=!!M.matcap,B=!!R,ne=!!M.aoMap,ae=!!M.lightMap,le=!!M.bumpMap,ce=!!M.normalMap,ve=!!M.displacementMap,ee=!!M.emissiveMap,pe=!!M.metalnessMap,Xe=!!M.roughnessMap,We=M.anisotropy>0,N=M.clearcoat>0,C=M.dispersion>0,K=M.iridescence>0,oe=M.sheen>0,ge=M.transmission>0,he=We&&!!M.anisotropyMap,Le=N&&!!M.clearcoatMap,Se=N&&!!M.clearcoatNormalMap,Ne=N&&!!M.clearcoatRoughnessMap,Ge=K&&!!M.iridescenceMap,ye=K&&!!M.iridescenceThicknessMap,De=oe&&!!M.sheenColorMap,Qe=oe&&!!M.sheenRoughnessMap,qe=!!M.specularMap,Pe=!!M.specularColorMap,at=!!M.specularIntensityMap,q=ge&&!!M.transmissionMap,we=ge&&!!M.thicknessMap,Te=!!M.gradientMap,Oe=!!M.alphaMap,_e=M.alphaTest>0,de=!!M.alphaHash,He=!!M.extensions,rt=ns;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Lt={shaderID:L,shaderType:M.type,shaderName:M.name,vertexShader:X,fragmentShader:Q,defines:M.defines,customVertexShaderID:W,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:ue,batchingColor:ue&&P._colorsTexture!==null,instancing:xe,instancingColor:xe&&P.instanceColor!==null,instancingMorph:xe&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Os,alphaToCoverage:!!M.alphaToCoverage,map:Fe,matcap:ke,envMap:B,envMapMode:B&&R.mapping,envMapCubeUVHeight:I,aoMap:ne,lightMap:ae,bumpMap:le,normalMap:ce,displacementMap:d&&ve,emissiveMap:ee,normalMapObjectSpace:ce&&M.normalMapType===Wd,normalMapTangentSpace:ce&&M.normalMapType===Hd,metalnessMap:pe,roughnessMap:Xe,anisotropy:We,anisotropyMap:he,clearcoat:N,clearcoatMap:Le,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ne,dispersion:C,iridescence:K,iridescenceMap:Ge,iridescenceThicknessMap:ye,sheen:oe,sheenColorMap:De,sheenRoughnessMap:Qe,specularMap:qe,specularColorMap:Pe,specularIntensityMap:at,transmission:ge,transmissionMap:q,thicknessMap:we,gradientMap:Te,opaque:M.transparent===!1&&M.blending===Ns&&M.alphaToCoverage===!1,alphaMap:Oe,alphaTest:_e,alphaHash:de,combine:M.combine,mapUv:Fe&&b(M.map.channel),aoMapUv:ne&&b(M.aoMap.channel),lightMapUv:ae&&b(M.lightMap.channel),bumpMapUv:le&&b(M.bumpMap.channel),normalMapUv:ce&&b(M.normalMap.channel),displacementMapUv:ve&&b(M.displacementMap.channel),emissiveMapUv:ee&&b(M.emissiveMap.channel),metalnessMapUv:pe&&b(M.metalnessMap.channel),roughnessMapUv:Xe&&b(M.roughnessMap.channel),anisotropyMapUv:he&&b(M.anisotropyMap.channel),clearcoatMapUv:Le&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:Se&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&b(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:De&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&b(M.sheenRoughnessMap.channel),specularMapUv:qe&&b(M.specularMap.channel),specularColorMapUv:Pe&&b(M.specularColorMap.channel),specularIntensityMapUv:at&&b(M.specularIntensityMap.channel),transmissionMapUv:q&&b(M.transmissionMap.channel),thicknessMapUv:we&&b(M.thicknessMap.channel),alphaMapUv:Oe&&b(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ce||We),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Fe||Oe),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:P.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:J,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Fe&&M.map.isVideoTexture===!0&&_t.getTransfer(M.map.colorSpace)===Ct,decodeVideoTextureEmissive:ee&&M.emissiveMap.isVideoTexture===!0&&_t.getTransfer(M.emissiveMap.colorSpace)===Ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Bt,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function m(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)_.push(w),_.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(y(_,M),v(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function y(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function v(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let _=p[M.type],w;if(_){let O=Li[_];w=tp.clone(O.uniforms)}else w=M.uniforms;return w}function S(M,_){let w;for(let O=0,P=f.length;O<P;O++){let D=f[O];if(D.cacheKey===_){w=D,++w.usedTimes;break}}return w===void 0&&(w=new oy(i,_,M,r),f.push(w)),w}function A(M){if(--M.usedTimes===0){let _=f.indexOf(M);f[_]=f[f.length-1],f.pop(),M.destroy()}}function T(M){l.remove(M)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:f,dispose:E}}function hy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,u,p,b,g){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:u,groupOrder:p,renderOrder:h.renderOrder,z:b,group:g},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=u,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=b,m.group=g),e++,m}function o(h,d,u,p,b,g){let m=a(h,d,u,p,b,g);u.transmission>0?n.push(m):u.transparent===!0?s.push(m):t.push(m)}function l(h,d,u,p,b,g){let m=a(h,d,u,p,b,g);u.transmission>0?n.unshift(m):u.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||fy),n.length>1&&n.sort(d||Ap),s.length>1&&s.sort(d||Ap)}function f(){for(let h=e,d=i.length;h<d;h++){let u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function uy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Rp,i.set(n,[a])):s>=r.length?(a=new Rp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function dy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Ze};break;case"SpotLight":t={position:new G,direction:new G,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function py(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function gy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function by(i){let e=new dy,t=py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new pt,a=new pt;function o(c){let f=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let u=0,p=0,b=0,g=0,m=0,y=0,v=0,x=0,S=0,A=0,T=0;c.sort(gy);for(let M=0,_=c.length;M<_;M++){let w=c[M],O=w.color,P=w.intensity,D=w.distance,U=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)f+=O.r*P,h+=O.g*P,d+=O.b*P;else if(w.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(w.sh.coefficients[k],P);T++}else if(w.isDirectionalLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let R=w.shadow,I=t.get(w);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,n.directionalShadow[u]=I,n.directionalShadowMap[u]=U,n.directionalShadowMatrix[u]=w.shadow.matrix,y++}n.directional[u]=k,u++}else if(w.isSpotLight){let k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(O).multiplyScalar(P),k.distance=D,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[b]=k;let R=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,R.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[b]=R.matrix,w.castShadow){let I=t.get(w);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,n.spotShadow[b]=I,n.spotShadowMap[b]=U,x++}b++}else if(w.isRectAreaLight){let k=e.get(w);k.color.copy(O).multiplyScalar(P),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=k,g++}else if(w.isPointLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let R=w.shadow,I=t.get(w);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,I.shadowCameraNear=R.camera.near,I.shadowCameraFar=R.camera.far,n.pointShadow[p]=I,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=w.shadow.matrix,v++}n.point[p]=k,p++}else if(w.isHemisphereLight){let k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(P),k.groundColor.copy(w.groundColor).multiplyScalar(P),n.hemi[m]=k,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==u||E.pointLength!==p||E.spotLength!==b||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==y||E.numPointShadows!==v||E.numSpotShadows!==x||E.numSpotMaps!==S||E.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=b,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,E.directionalLength=u,E.pointLength=p,E.spotLength=b,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=y,E.numPointShadows=v,E.numSpotShadows=x,E.numSpotMaps=S,E.numLightProbes=T,n.version=my++)}function l(c,f){let h=0,d=0,u=0,p=0,b=0,g=f.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let v=c[m];if(v.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(v.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(v.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),b++}}}return{setup:o,setupView:l,state:n}}function Cp(i){let e=new by(i),t=[],n=[];function s(f){c.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function xy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cp(i),e.set(s,[o])):r>=a.length?(o=new Cp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function _y(i,e,t){let n=new Wa,s=new Ae,r=new Ae,a=new qt,o=new Vc({depthPacking:Gd}),l=new Gc,c={},f=t.maxTextureSize,h={[Ki]:mn,[mn]:Ki,[Bt]:Bt},d=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:vy,fragmentShader:yy}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new ot;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lf;let m=this.type;this.render=function(A,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ts),O.buffers.depth.getReversed()?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=m!==Pi&&this.type===Pi,D=m===Pi&&this.type!==Pi;for(let U=0,k=A.length;U<k;U++){let R=A[U],I=R.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let L=I.getFrameExtents();if(s.multiply(L),r.copy(I.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/L.x),s.x=r.x*L.x,I.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/L.y),s.y=r.y*L.y,I.mapSize.y=r.y)),I.map===null||P===!0||D===!0){let V=this.type!==Pi?{minFilter:Dn,magFilter:Dn}:{};I.map!==null&&I.map.dispose(),I.map=new _n(s.x,s.y,V),I.map.texture.name=R.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let z=I.getViewportCount();for(let V=0;V<z;V++){let J=I.getViewport(V);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a),I.updateMatrices(R,V),n=I.getFrustum(),x(T,E,I.camera,R,this.type)}I.isPointLightShadow!==!0&&this.type===Pi&&y(I,E),I.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,_,w)};function y(A,T){let E=e.update(b);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new _n(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,E,d,b,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,E,u,b,null)}function v(A,T,E,M){let _=null,w=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)_=w;else if(_=E.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let O=_.uuid,P=T.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let U=D[P];U===void 0&&(U=_.clone(),D[P]=U,T.addEventListener("dispose",S)),_=U}if(_.visible=T.visible,_.wireframe=T.wireframe,M===Pi?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:h[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=i.properties.get(_);O.light=E}return _}function x(A,T,E,M,_){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Pi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let P=e.update(A),D=A.material;if(Array.isArray(D)){let U=P.groups;for(let k=0,R=U.length;k<R;k++){let I=U[k],L=D[I.materialIndex];if(L&&L.visible){let z=v(A,L,M,_);A.onBeforeShadow(i,A,T,E,P,z,I),i.renderBufferDirect(E,null,P,z,A,I),A.onAfterShadow(i,A,T,E,P,z,I)}}}else if(D.visible){let U=v(A,D,M,_);A.onBeforeShadow(i,A,T,E,P,U,null),i.renderBufferDirect(E,null,P,U,A,null),A.onAfterShadow(i,A,T,E,P,U,null)}}let O=A.children;for(let P=0,D=O.length;P<D;P++)x(O[P],T,E,M,_)}function S(A){A.target.removeEventListener("dispose",S);for(let E in c){let M=c[E],_=A.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}function wy(i,e){function t(){let q=!1,we=new qt,Te=null,Oe=new qt(0,0,0,0);return{setMask:function(_e){Te!==_e&&!q&&(i.colorMask(_e,_e,_e,_e),Te=_e)},setLocked:function(_e){q=_e},setClear:function(_e,de,He,rt,Lt){Lt===!0&&(_e*=rt,de*=rt,He*=rt),we.set(_e,de,He,rt),Oe.equals(we)===!1&&(i.clearColor(_e,de,He,rt),Oe.copy(we))},reset:function(){q=!1,Te=null,Oe.set(-1,0,0,0)}}}function n(){let q=!1,we=!1,Te=null,Oe=null,_e=null;return{setReversed:function(de){if(we!==de){let He=e.get("EXT_clip_control");de?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),we=de;let rt=_e;_e=null,this.setClear(rt)}},getReversed:function(){return we},setTest:function(de){de?te(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(de){Te!==de&&!q&&(i.depthMask(de),Te=de)},setFunc:function(de){if(we&&(de=My[de]),Oe!==de){switch(de){case Qc:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case tl:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case sl:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=de}},setLocked:function(de){q=de},setClear:function(de){_e!==de&&(we&&(de=1-de),i.clearDepth(de),_e=de)},reset:function(){q=!1,Te=null,Oe=null,_e=null,we=!1}}}function s(){let q=!1,we=null,Te=null,Oe=null,_e=null,de=null,He=null,rt=null,Lt=null;return{setTest:function(Et){q||(Et?te(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(Et){we!==Et&&!q&&(i.stencilMask(Et),we=Et)},setFunc:function(Et,Gi,wi){(Te!==Et||Oe!==Gi||_e!==wi)&&(i.stencilFunc(Et,Gi,wi),Te=Et,Oe=Gi,_e=wi)},setOp:function(Et,Gi,wi){(de!==Et||He!==Gi||rt!==wi)&&(i.stencilOp(Et,Gi,wi),de=Et,He=Gi,rt=wi)},setLocked:function(Et){q=Et},setClear:function(Et){Lt!==Et&&(i.clearStencil(Et),Lt=Et)},reset:function(){q=!1,we=null,Te=null,Oe=null,_e=null,de=null,He=null,rt=null,Lt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,f={},h={},d=new WeakMap,u=[],p=null,b=!1,g=null,m=null,y=null,v=null,x=null,S=null,A=null,T=new Ze(0,0,0),E=0,M=!1,_=null,w=null,O=null,P=null,D=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,R=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(I)[1]),k=R>=1):I.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),k=R>=2);let L=null,z={},V=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),X=new qt().fromArray(V),Q=new qt().fromArray(J);function W(q,we,Te,Oe){let _e=new Uint8Array(4),de=i.createTexture();i.bindTexture(q,de),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Te;He++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(we+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return de}let Z={};Z[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(zs),le(!1),ce(cf),te(i.CULL_FACE),ne(ts);function te(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function be(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function xe(q,we){return h[q]!==we?(i.bindFramebuffer(q,we),h[q]=we,q===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=we),q===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=we),!0):!1}function ue(q,we){let Te=u,Oe=!1;if(q){Te=d.get(we),Te===void 0&&(Te=[],d.set(we,Te));let _e=q.textures;if(Te.length!==_e.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let de=0,He=_e.length;de<He;de++)Te[de]=i.COLOR_ATTACHMENT0+de;Te.length=_e.length,Oe=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(Te)}function Fe(q){return p!==q?(i.useProgram(q),p=q,!0):!1}let ke={[ms]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};ke[gd]=i.MIN,ke[bd]=i.MAX;let B={[xd]:i.ZERO,[vd]:i.ONE,[yd]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[Md]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(q,we,Te,Oe,_e,de,He,rt,Lt,Et){if(q===ts){b===!0&&(be(i.BLEND),b=!1);return}if(b===!1&&(te(i.BLEND),b=!0),q!==dd){if(q!==g||Et!==M){if((m!==ms||x!==ms)&&(i.blendEquation(i.FUNC_ADD),m=ms,x=ms),Et)switch(q){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFunc(i.ONE,i.ONE);break;case hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ff:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ff:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}y=null,v=null,S=null,A=null,T.set(0,0,0),E=0,g=q,M=Et}return}_e=_e||we,de=de||Te,He=He||Oe,(we!==m||_e!==x)&&(i.blendEquationSeparate(ke[we],ke[_e]),m=we,x=_e),(Te!==y||Oe!==v||de!==S||He!==A)&&(i.blendFuncSeparate(B[Te],B[Oe],B[de],B[He]),y=Te,v=Oe,S=de,A=He),(rt.equals(T)===!1||Lt!==E)&&(i.blendColor(rt.r,rt.g,rt.b,Lt),T.copy(rt),E=Lt),g=q,M=!1}function ae(q,we){q.side===Bt?be(i.CULL_FACE):te(i.CULL_FACE);let Te=q.side===mn;we&&(Te=!Te),le(Te),q.blending===Ns&&q.transparent===!1?ne(ts):ne(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Oe=q.stencilWrite;o.setTest(Oe),Oe&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ee(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(q){_!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),_=q)}function ce(q){q!==hd?(te(i.CULL_FACE),q!==w&&(q===cf?i.cullFace(i.BACK):q===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),w=q}function ve(q){q!==O&&(k&&i.lineWidth(q),O=q)}function ee(q,we,Te){q?(te(i.POLYGON_OFFSET_FILL),(P!==we||D!==Te)&&(i.polygonOffset(we,Te),P=we,D=Te)):be(i.POLYGON_OFFSET_FILL)}function pe(q){q?te(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function Xe(q){q===void 0&&(q=i.TEXTURE0+U-1),L!==q&&(i.activeTexture(q),L=q)}function We(q,we,Te){Te===void 0&&(L===null?Te=i.TEXTURE0+U-1:Te=L);let Oe=z[Te];Oe===void 0&&(Oe={type:void 0,texture:void 0},z[Te]=Oe),(Oe.type!==q||Oe.texture!==we)&&(L!==Te&&(i.activeTexture(Te),L=Te),i.bindTexture(q,we||Z[q]),Oe.type=q,Oe.texture=we)}function N(){let q=z[L];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function oe(){try{i.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ge(){try{i.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(){try{i.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ne(){try{i.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ge(){try{i.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ye(){try{i.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function De(q){X.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),X.copy(q))}function Qe(q){Q.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Q.copy(q))}function qe(q,we){let Te=c.get(we);Te===void 0&&(Te=new WeakMap,c.set(we,Te));let Oe=Te.get(q);Oe===void 0&&(Oe=i.getUniformBlockIndex(we,q.name),Te.set(q,Oe))}function Pe(q,we){let Oe=c.get(we).get(q);l.get(we)!==Oe&&(i.uniformBlockBinding(we,Oe,q.__bindingPointIndex),l.set(we,Oe))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},L=null,z={},h={},d=new WeakMap,u=[],p=null,b=!1,g=null,m=null,y=null,v=null,x=null,S=null,A=null,T=new Ze(0,0,0),E=0,M=!1,_=null,w=null,O=null,P=null,D=null,X.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:be,bindFramebuffer:xe,drawBuffers:ue,useProgram:Fe,setBlending:ne,setMaterial:ae,setFlipSided:le,setCullFace:ce,setLineWidth:ve,setPolygonOffset:ee,setScissorTest:pe,activeTexture:Xe,bindTexture:We,unbindTexture:N,compressedTexImage2D:C,compressedTexImage3D:K,texImage2D:Ge,texImage3D:ye,updateUBOMapping:qe,uniformBlockBinding:Pe,texStorage2D:Se,texStorage3D:Ne,texSubImage2D:oe,texSubImage3D:ge,compressedTexSubImage2D:he,compressedTexSubImage3D:Le,scissor:De,viewport:Qe,reset:at}}function Sy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,f=new WeakMap,h,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,C){return u?new OffscreenCanvas(N,C):Vr("canvas")}function b(N,C,K){let oe=1,ge=We(N);if((ge.width>K||ge.height>K)&&(oe=K/Math.max(ge.width,ge.height)),oe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let he=Math.floor(oe*ge.width),Le=Math.floor(oe*ge.height);h===void 0&&(h=p(he,Le));let Se=C?p(he,Le):h;return Se.width=he,Se.height=Le,Se.getContext("2d").drawImage(N,0,0,he,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+he+"x"+Le+")."),Se}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(N,C,K,oe,ge=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let he=C;if(C===i.RED&&(K===i.FLOAT&&(he=i.R32F),K===i.HALF_FLOAT&&(he=i.R16F),K===i.UNSIGNED_BYTE&&(he=i.R8)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.R8UI),K===i.UNSIGNED_SHORT&&(he=i.R16UI),K===i.UNSIGNED_INT&&(he=i.R32UI),K===i.BYTE&&(he=i.R8I),K===i.SHORT&&(he=i.R16I),K===i.INT&&(he=i.R32I)),C===i.RG&&(K===i.FLOAT&&(he=i.RG32F),K===i.HALF_FLOAT&&(he=i.RG16F),K===i.UNSIGNED_BYTE&&(he=i.RG8)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RG8UI),K===i.UNSIGNED_SHORT&&(he=i.RG16UI),K===i.UNSIGNED_INT&&(he=i.RG32UI),K===i.BYTE&&(he=i.RG8I),K===i.SHORT&&(he=i.RG16I),K===i.INT&&(he=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGB8UI),K===i.UNSIGNED_SHORT&&(he=i.RGB16UI),K===i.UNSIGNED_INT&&(he=i.RGB32UI),K===i.BYTE&&(he=i.RGB8I),K===i.SHORT&&(he=i.RGB16I),K===i.INT&&(he=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),K===i.UNSIGNED_INT&&(he=i.RGBA32UI),K===i.BYTE&&(he=i.RGBA8I),K===i.SHORT&&(he=i.RGBA16I),K===i.INT&&(he=i.RGBA32I)),C===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),C===i.RGBA){let Le=ge?Na:_t.getTransfer(oe);K===i.FLOAT&&(he=i.RGBA32F),K===i.HALF_FLOAT&&(he=i.RGBA16F),K===i.UNSIGNED_BYTE&&(he=Le===Ct?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function x(N,C){let K;return N?C===null||C===$n||C===ea?K=i.DEPTH24_STENCIL8:C===gi?K=i.DEPTH32F_STENCIL8:C===$r&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===$n||C===ea?K=i.DEPTH_COMPONENT24:C===gi?K=i.DEPTH_COMPONENT32F:C===$r&&(K=i.DEPTH_COMPONENT16),K}function S(N,C){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Dn&&N.minFilter!==Bn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function A(N){let C=N.target;C.removeEventListener("dispose",A),E(C),C.isVideoTexture&&f.delete(C)}function T(N){let C=N.target;C.removeEventListener("dispose",T),_(C)}function E(N){let C=n.get(N);if(C.__webglInit===void 0)return;let K=N.source,oe=d.get(K);if(oe){let ge=oe[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&M(N),Object.keys(oe).length===0&&d.delete(K)}n.remove(N)}function M(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let K=N.source,oe=d.get(K);delete oe[C.__cacheKey],a.memory.textures--}function _(N){let C=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(C.__webglFramebuffer[oe]))for(let ge=0;ge<C.__webglFramebuffer[oe].length;ge++)i.deleteFramebuffer(C.__webglFramebuffer[oe][ge]);else i.deleteFramebuffer(C.__webglFramebuffer[oe]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[oe])}else{if(Array.isArray(C.__webglFramebuffer))for(let oe=0;oe<C.__webglFramebuffer.length;oe++)i.deleteFramebuffer(C.__webglFramebuffer[oe]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let oe=0;oe<C.__webglColorRenderbuffer.length;oe++)C.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[oe]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let K=N.textures;for(let oe=0,ge=K.length;oe<ge;oe++){let he=n.get(K[oe]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(K[oe])}n.remove(N)}let w=0;function O(){w=0}function P(){let N=w;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),w+=1,N}function D(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function U(N,C){let K=n.get(N);if(N.isVideoTexture&&pe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let oe=N.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(K,N,C);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function k(N,C){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Z(K,N,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function R(N,C){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Z(K,N,C);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function I(N,C){let K=n.get(N);if(N.version>0&&K.__version!==N.version){te(K,N,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let L={[gs]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[Sc]:i.MIRRORED_REPEAT},z={[Dn]:i.NEAREST,[Bd]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[cl]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},V={[qd]:i.NEVER,[Zd]:i.ALWAYS,[Xd]:i.LESS,[Mf]:i.LEQUAL,[jd]:i.EQUAL,[Jd]:i.GEQUAL,[Yd]:i.GREATER,[Kd]:i.NOTEQUAL};function J(N,C){if(C.type===gi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Bn||C.magFilter===cl||C.magFilter===oo||C.magFilter===Ii||C.minFilter===Bn||C.minFilter===cl||C.minFilter===oo||C.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,L[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,L[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,L[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,z[C.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,z[C.minFilter]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,V[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Dn||C.minFilter!==oo&&C.minFilter!==Ii||C.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function X(N,C){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",A));let oe=C.source,ge=d.get(oe);ge===void 0&&(ge={},d.set(oe,ge));let he=D(C);if(he!==N.__cacheKey){ge[he]===void 0&&(ge[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ge[he].usedTimes++;let Le=ge[N.__cacheKey];Le!==void 0&&(ge[N.__cacheKey].usedTimes--,Le.usedTimes===0&&M(C)),N.__cacheKey=he,N.__webglTexture=ge[he].texture}return K}function Q(N,C,K){return Math.floor(Math.floor(N/K)/C)}function W(N,C,K,oe){let he=N.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,K,oe,C.data);else{he.sort((ye,De)=>ye.start-De.start);let Le=0;for(let ye=1;ye<he.length;ye++){let De=he[Le],Qe=he[ye],qe=De.start+De.count,Pe=Q(Qe.start,C.width,4),at=Q(De.start,C.width,4);Qe.start<=qe+1&&Pe===at&&Q(Qe.start+Qe.count-1,C.width,4)===Pe?De.count=Math.max(De.count,Qe.start+Qe.count-De.start):(++Le,he[Le]=Qe)}he.length=Le+1;let Se=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Ge=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ye=0,De=he.length;ye<De;ye++){let Qe=he[ye],qe=Math.floor(Qe.start/4),Pe=Math.ceil(Qe.count/4),at=qe%C.width,q=Math.floor(qe/C.width),we=Pe,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,at),i.pixelStorei(i.UNPACK_SKIP_ROWS,q),t.texSubImage2D(i.TEXTURE_2D,0,at,q,we,Te,K,oe,C.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ge)}}function Z(N,C,K){let oe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(oe=i.TEXTURE_3D);let ge=X(N,C),he=C.source;t.bindTexture(oe,N.__webglTexture,i.TEXTURE0+K);let Le=n.get(he);if(he.version!==Le.__version||ge===!0){t.activeTexture(i.TEXTURE0+K);let Se=_t.getPrimaries(_t.workingColorSpace),Ne=C.colorSpace===gn?null:_t.getPrimaries(C.colorSpace),Ge=C.colorSpace===gn||Se===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let ye=b(C.image,!1,s.maxTextureSize);ye=Xe(C,ye);let De=r.convert(C.format,C.colorSpace),Qe=r.convert(C.type),qe=v(C.internalFormat,De,Qe,C.colorSpace,C.isVideoTexture);J(oe,C);let Pe,at=C.mipmaps,q=C.isVideoTexture!==!0,we=Le.__version===void 0||ge===!0,Te=he.dataReady,Oe=S(C,ye);if(C.isDepthTexture)qe=x(C.format===ta,C.type),we&&(q?t.texStorage2D(i.TEXTURE_2D,1,qe,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,qe,ye.width,ye.height,0,De,Qe,null));else if(C.isDataTexture)if(at.length>0){q&&we&&t.texStorage2D(i.TEXTURE_2D,Oe,qe,at[0].width,at[0].height);for(let _e=0,de=at.length;_e<de;_e++)Pe=at[_e],q?Te&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Pe.width,Pe.height,De,Qe,Pe.data):t.texImage2D(i.TEXTURE_2D,_e,qe,Pe.width,Pe.height,0,De,Qe,Pe.data);C.generateMipmaps=!1}else q?(we&&t.texStorage2D(i.TEXTURE_2D,Oe,qe,ye.width,ye.height),Te&&W(C,ye,De,Qe)):t.texImage2D(i.TEXTURE_2D,0,qe,ye.width,ye.height,0,De,Qe,ye.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){q&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,qe,at[0].width,at[0].height,ye.depth);for(let _e=0,de=at.length;_e<de;_e++)if(Pe=at[_e],C.format!==Qn)if(De!==null)if(q){if(Te)if(C.layerUpdates.size>0){let He=Pf(Pe.width,Pe.height,C.format,C.type);for(let rt of C.layerUpdates){let Lt=Pe.data.subarray(rt*He/Pe.data.BYTES_PER_ELEMENT,(rt+1)*He/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,rt,Pe.width,Pe.height,1,De,Lt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Pe.width,Pe.height,ye.depth,De,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,qe,Pe.width,Pe.height,ye.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Pe.width,Pe.height,ye.depth,De,Qe,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,qe,Pe.width,Pe.height,ye.depth,0,De,Qe,Pe.data)}else{q&&we&&t.texStorage2D(i.TEXTURE_2D,Oe,qe,at[0].width,at[0].height);for(let _e=0,de=at.length;_e<de;_e++)Pe=at[_e],C.format!==Qn?De!==null?q?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Pe.width,Pe.height,De,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,qe,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Te&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Pe.width,Pe.height,De,Qe,Pe.data):t.texImage2D(i.TEXTURE_2D,_e,qe,Pe.width,Pe.height,0,De,Qe,Pe.data)}else if(C.isDataArrayTexture)if(q){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,qe,ye.width,ye.height,ye.depth),Te)if(C.layerUpdates.size>0){let _e=Pf(ye.width,ye.height,C.format,C.type);for(let de of C.layerUpdates){let He=ye.data.subarray(de*_e/ye.data.BYTES_PER_ELEMENT,(de+1)*_e/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ye.width,ye.height,1,De,Qe,He)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,De,Qe,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,ye.width,ye.height,ye.depth,0,De,Qe,ye.data);else if(C.isData3DTexture)q?(we&&t.texStorage3D(i.TEXTURE_3D,Oe,qe,ye.width,ye.height,ye.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,De,Qe,ye.data)):t.texImage3D(i.TEXTURE_3D,0,qe,ye.width,ye.height,ye.depth,0,De,Qe,ye.data);else if(C.isFramebufferTexture){if(we)if(q)t.texStorage2D(i.TEXTURE_2D,Oe,qe,ye.width,ye.height);else{let _e=ye.width,de=ye.height;for(let He=0;He<Oe;He++)t.texImage2D(i.TEXTURE_2D,He,qe,_e,de,0,De,Qe,null),_e>>=1,de>>=1}}else if(at.length>0){if(q&&we){let _e=We(at[0]);t.texStorage2D(i.TEXTURE_2D,Oe,qe,_e.width,_e.height)}for(let _e=0,de=at.length;_e<de;_e++)Pe=at[_e],q?Te&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,De,Qe,Pe):t.texImage2D(i.TEXTURE_2D,_e,qe,De,Qe,Pe);C.generateMipmaps=!1}else if(q){if(we){let _e=We(ye);t.texStorage2D(i.TEXTURE_2D,Oe,qe,_e.width,_e.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,Qe,ye)}else t.texImage2D(i.TEXTURE_2D,0,qe,De,Qe,ye);g(C)&&m(oe),Le.__version=he.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function te(N,C,K){if(C.image.length!==6)return;let oe=X(N,C),ge=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+K);let he=n.get(ge);if(ge.version!==he.__version||oe===!0){t.activeTexture(i.TEXTURE0+K);let Le=_t.getPrimaries(_t.workingColorSpace),Se=C.colorSpace===gn?null:_t.getPrimaries(C.colorSpace),Ne=C.colorSpace===gn||Le===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Ge=C.isCompressedTexture||C.image[0].isCompressedTexture,ye=C.image[0]&&C.image[0].isDataTexture,De=[];for(let de=0;de<6;de++)!Ge&&!ye?De[de]=b(C.image[de],!0,s.maxCubemapSize):De[de]=ye?C.image[de].image:C.image[de],De[de]=Xe(C,De[de]);let Qe=De[0],qe=r.convert(C.format,C.colorSpace),Pe=r.convert(C.type),at=v(C.internalFormat,qe,Pe,C.colorSpace),q=C.isVideoTexture!==!0,we=he.__version===void 0||oe===!0,Te=ge.dataReady,Oe=S(C,Qe);J(i.TEXTURE_CUBE_MAP,C);let _e;if(Ge){q&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,at,Qe.width,Qe.height);for(let de=0;de<6;de++){_e=De[de].mipmaps;for(let He=0;He<_e.length;He++){let rt=_e[He];C.format!==Qn?qe!==null?q?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,He,0,0,rt.width,rt.height,qe,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,He,at,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,He,0,0,rt.width,rt.height,qe,Pe,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,He,at,rt.width,rt.height,0,qe,Pe,rt.data)}}}else{if(_e=C.mipmaps,q&&we){_e.length>0&&Oe++;let de=We(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,at,de.width,de.height)}for(let de=0;de<6;de++)if(ye){q?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,De[de].width,De[de].height,qe,Pe,De[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,at,De[de].width,De[de].height,0,qe,Pe,De[de].data);for(let He=0;He<_e.length;He++){let Lt=_e[He].image[de].image;q?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,He+1,0,0,Lt.width,Lt.height,qe,Pe,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,He+1,at,Lt.width,Lt.height,0,qe,Pe,Lt.data)}}else{q?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,qe,Pe,De[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,at,qe,Pe,De[de]);for(let He=0;He<_e.length;He++){let rt=_e[He];q?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,He+1,0,0,qe,Pe,rt.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,He+1,at,qe,Pe,rt.image[de])}}}g(C)&&m(i.TEXTURE_CUBE_MAP),he.__version=ge.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function be(N,C,K,oe,ge,he){let Le=r.convert(K.format,K.colorSpace),Se=r.convert(K.type),Ne=v(K.internalFormat,Le,Se,K.colorSpace),Ge=n.get(C),ye=n.get(K);if(ye.__renderTarget=C,!Ge.__hasExternalTextures){let De=Math.max(1,C.width>>he),Qe=Math.max(1,C.height>>he);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,he,Ne,De,Qe,C.depth,0,Le,Se,null):t.texImage2D(ge,he,Ne,De,Qe,0,Le,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ge,ye.__webglTexture,0,ve(C)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ge,ye.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(N,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let oe=C.depthTexture,ge=oe&&oe.isDepthTexture?oe.type:null,he=x(C.stencilBuffer,ge),Le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=ve(C);ee(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,he,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,he,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,he,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,N)}else{let oe=C.textures;for(let ge=0;ge<oe.length;ge++){let he=oe[ge],Le=r.convert(he.format,he.colorSpace),Se=r.convert(he.type),Ne=v(he.internalFormat,Le,Se,he.colorSpace),Ge=ve(C);K&&ee(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Ne,C.width,C.height):ee(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,Ne,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(C.depthTexture);oe.__renderTarget=C,(!oe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),U(C.depthTexture,0);let ge=oe.__webglTexture,he=ve(C);if(C.depthTexture.format===Or)ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(C.depthTexture.format===ta)ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Fe(N){let C=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let oe=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),oe){let ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,oe.removeEventListener("dispose",ge)};oe.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=oe}if(N.depthTexture&&!C.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let oe=N.texture.mipmaps;oe&&oe.length>0?ue(C.__webglFramebuffer[0],N):ue(C.__webglFramebuffer,N)}else if(K){C.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[oe]),C.__webglDepthbuffer[oe]===void 0)C.__webglDepthbuffer[oe]=i.createRenderbuffer(),xe(C.__webglDepthbuffer[oe],N,!1);else{let ge=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,he)}}else{let oe=N.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),xe(C.__webglDepthbuffer,N,!1);else{let ge=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(N,C,K){let oe=n.get(N);C!==void 0&&be(oe.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Fe(N)}function B(N){let C=N.texture,K=n.get(N),oe=n.get(C);N.addEventListener("dispose",T);let ge=N.textures,he=N.isWebGLCubeRenderTarget===!0,Le=ge.length>1;if(Le||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=C.version,a.memory.textures++),he){K.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer[Se]=[];for(let Ne=0;Ne<C.mipmaps.length;Ne++)K.__webglFramebuffer[Se][Ne]=i.createFramebuffer()}else K.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer=[];for(let Se=0;Se<C.mipmaps.length;Se++)K.__webglFramebuffer[Se]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Le)for(let Se=0,Ne=ge.length;Se<Ne;Se++){let Ge=n.get(ge[Se]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ee(N)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Se=0;Se<ge.length;Se++){let Ne=ge[Se];K.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Se]);let Ge=r.convert(Ne.format,Ne.colorSpace),ye=r.convert(Ne.type),De=v(Ne.internalFormat,Ge,ye,Ne.colorSpace,N.isXRRenderTarget===!0),Qe=ve(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,De,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,K.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(K.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),J(i.TEXTURE_CUBE_MAP,C);for(let Se=0;Se<6;Se++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ne=0;Ne<C.mipmaps.length;Ne++)be(K.__webglFramebuffer[Se][Ne],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ne);else be(K.__webglFramebuffer[Se],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(C)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let Se=0,Ne=ge.length;Se<Ne;Se++){let Ge=ge[Se],ye=n.get(Ge),De=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(De=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,ye.__webglTexture),J(De,Ge),be(K.__webglFramebuffer,N,Ge,i.COLOR_ATTACHMENT0+Se,De,0),g(Ge)&&m(De)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Se=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,oe.__webglTexture),J(Se,C),C.mipmaps&&C.mipmaps.length>0)for(let Ne=0;Ne<C.mipmaps.length;Ne++)be(K.__webglFramebuffer[Ne],N,C,i.COLOR_ATTACHMENT0,Se,Ne);else be(K.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,Se,0);g(C)&&m(Se),t.unbindTexture()}N.depthBuffer&&Fe(N)}function ne(N){let C=N.textures;for(let K=0,oe=C.length;K<oe;K++){let ge=C[K];if(g(ge)){let he=y(N),Le=n.get(ge).__webglTexture;t.bindTexture(he,Le),m(he),t.unbindTexture()}}}let ae=[],le=[];function ce(N){if(N.samples>0){if(ee(N)===!1){let C=N.textures,K=N.width,oe=N.height,ge=i.COLOR_BUFFER_BIT,he=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(N),Se=C.length>1;if(Se)for(let Ge=0;Ge<C.length;Ge++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ne=N.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ge=0;Ge<C.length;Ge++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ge]);let ye=n.get(C[Ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,K,oe,0,0,K,oe,ge,i.NEAREST),l===!0&&(ae.length=0,le.length=0,ae.push(i.COLOR_ATTACHMENT0+Ge),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ae.push(he),le.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Ge=0;Ge<C.length;Ge++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ge]);let ye=n.get(C[Ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ve(N){return Math.min(s.maxSamples,N.samples)}function ee(N){let C=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pe(N){let C=a.render.frame;f.get(N)!==C&&(f.set(N,C),N.update())}function Xe(N,C){let K=N.colorSpace,oe=N.format,ge=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==Os&&K!==gn&&(_t.getTransfer(K)===Ct?(oe!==Qn||ge!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),C}function We(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=O,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=R,this.setTextureCube=I,this.rebindTextures=ke,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ee}function Ty(i,e){function t(n,s=gn){let r,a=_t.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mf)return i.BYTE;if(n===gf)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===Qr)return i.HALF_FLOAT;if(n===xf)return i.ALPHA;if(n===vf)return i.RGB;if(n===Qn)return i.RGBA;if(n===Or)return i.DEPTH_COMPONENT;if(n===ta)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===yf)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===co||n===lo||n===ho||n===fo)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===bl||n===xl||n===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===_l||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===_l)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wl||n===Sl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Dl||n===Ll||n===Fl||n===kl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===Nl||n===zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uo)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_f||n===Ol||n===Bl||n===Vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ea?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Cy(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ef(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),v=y.envMap,x=y.envMapRotation;v&&(g.envMap.value=v,Qs.copy(x),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),g.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(Qs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Py(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=s[y.id];x===void 0&&(p(y),x=f(y),s[y.id]=x,y.addEventListener("dispose",g));let S=v.program;n.updateUBOMapping(y,S);let A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function f(y){let v=h();y.__bindingPointIndex=v;let x=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],x=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,T=x.length;A<T;A++){let E=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,_=E.length;M<_;M++){let w=E[M];if(u(w,A,M,S)===!0){let O=w.__offset,P=Array.isArray(w.value)?w.value:[w.value],D=0;for(let U=0;U<P.length;U++){let k=P[U],R=b(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,O+D,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,D),D+=R.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,x,S){let A=y.value,T=v+"_"+x;if(S[T]===void 0)return typeof A=="number"||typeof A=="boolean"?S[T]=A:S[T]=A.clone(),!0;{let E=S[T];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return S[T]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function p(y){let v=y.uniforms,x=0,S=16;for(let T=0,E=v.length;T<E;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let _=0,w=M.length;_<w;_++){let O=M[_],P=Array.isArray(O.value)?O.value:[O.value];for(let D=0,U=P.length;D<U;D++){let k=P[D],R=b(k),I=x%S,L=I%R.boundary,z=I+L;x+=L,z!==0&&S-z<R.storage&&(x+=S-z),O.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=R.storage}}}let A=x%S;return A>0&&(x+=S-A),y.__size=x,y.__cache={},this}function b(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var s1,r1,a1,o1,c1,l1,h1,f1,u1,d1,p1,m1,g1,b1,x1,v1,y1,_1,M1,w1,S1,T1,E1,A1,R1,C1,P1,I1,D1,L1,F1,k1,U1,N1,z1,O1,B1,V1,G1,H1,W1,q1,X1,j1,Y1,K1,J1,Z1,$1,Q1,eb,tb,nb,ib,sb,rb,ab,ob,cb,lb,hb,fb,ub,db,pb,mb,gb,bb,xb,vb,yb,_b,Mb,wb,Sb,Tb,Eb,Ab,Rb,Cb,Pb,Ib,Db,Lb,Fb,kb,Ub,Nb,zb,Ob,Bb,Vb,Gb,Hb,Wb,qb,Xb,jb,Yb,Kb,Jb,Zb,$b,Qb,ex,tx,nx,ix,sx,rx,ax,ox,cx,lx,hx,fx,ux,dx,px,mx,gx,bx,xx,vx,yx,_x,Mx,wx,Sx,Tx,Ex,Ax,Rx,Cx,Px,Ix,Dx,Lx,Fx,kx,Ux,ct,Ce,Li,Gl,$s,Nx,ia,op,tr,Df,cp,Lf,Ff,kf,Uf,er,na,lp,Wx,ql,Ip,dp,Dp,Lp,Fp,pp,mp,gp,bp,xp,zf,Of,Bf,Nf,sa,Vv,Gv,_p,Wl,Zv,$v,ey,cy,Gf,Hf,my,vy,yy,My,Xl,Ey,Ay,Wf,qf,Qs,Ry,jl,$t=xt(()=>{If();If();s1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r1=`#ifdef USE_ALPHAHASH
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
#endif`,a1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h1=`#ifdef USE_AOMAP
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
#endif`,f1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u1=`#ifdef USE_BATCHING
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
#endif`,d1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b1=`#ifdef USE_IRIDESCENCE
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
#endif`,x1=`#ifdef USE_BUMPMAP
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,A1=`#define PI 3.141592653589793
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
} // validated`,R1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C1=`vec3 transformedNormal = objectNormal;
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
#endif`,P1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F1="gl_FragColor = linearToOutputTexel( gl_FragColor );",k1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q1=`#ifdef USE_GRADIENTMAP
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
}`,X1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K1=`uniform bool receiveShadow;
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
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tb=`PhysicalMaterial material;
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
#endif`,nb=`struct PhysicalMaterial {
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
}`,ib=`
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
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
#endif`,rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ab=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ob=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ub=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,db=`#if defined( USE_POINTS_UV )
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
#endif`,pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vb=`#ifdef USE_MORPHTARGETS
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
#endif`,yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_b=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eb=`#ifdef USE_NORMALMAP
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
#endif`,Ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ib=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ub=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gb=`float getShadowMask() {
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
}`,Hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wb=`#ifdef USE_SKINNING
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
#endif`,qb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xb=`#ifdef USE_SKINNING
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
#endif`,jb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zb=`#ifdef USE_TRANSMISSION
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
#endif`,$b=`#ifdef USE_TRANSMISSION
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
#endif`,Qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
}`,gx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Cx=`#define TOON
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
}`,Px=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,kx=`uniform float rotation;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:s1,alphahash_pars_fragment:r1,alphamap_fragment:a1,alphamap_pars_fragment:o1,alphatest_fragment:c1,alphatest_pars_fragment:l1,aomap_fragment:h1,aomap_pars_fragment:f1,batching_pars_vertex:u1,batching_vertex:d1,begin_vertex:p1,beginnormal_vertex:m1,bsdfs:g1,iridescence_fragment:b1,bumpmap_pars_fragment:x1,clipping_planes_fragment:v1,clipping_planes_pars_fragment:y1,clipping_planes_pars_vertex:_1,clipping_planes_vertex:M1,color_fragment:w1,color_pars_fragment:S1,color_pars_vertex:T1,color_vertex:E1,common:A1,cube_uv_reflection_fragment:R1,defaultnormal_vertex:C1,displacementmap_pars_vertex:P1,displacementmap_vertex:I1,emissivemap_fragment:D1,emissivemap_pars_fragment:L1,colorspace_fragment:F1,colorspace_pars_fragment:k1,envmap_fragment:U1,envmap_common_pars_fragment:N1,envmap_pars_fragment:z1,envmap_pars_vertex:O1,envmap_physical_pars_fragment:J1,envmap_vertex:B1,fog_vertex:V1,fog_pars_vertex:G1,fog_fragment:H1,fog_pars_fragment:W1,gradientmap_pars_fragment:q1,lightmap_pars_fragment:X1,lights_lambert_fragment:j1,lights_lambert_pars_fragment:Y1,lights_pars_begin:K1,lights_toon_fragment:Z1,lights_toon_pars_fragment:$1,lights_phong_fragment:Q1,lights_phong_pars_fragment:eb,lights_physical_fragment:tb,lights_physical_pars_fragment:nb,lights_fragment_begin:ib,lights_fragment_maps:sb,lights_fragment_end:rb,logdepthbuf_fragment:ab,logdepthbuf_pars_fragment:ob,logdepthbuf_pars_vertex:cb,logdepthbuf_vertex:lb,map_fragment:hb,map_pars_fragment:fb,map_particle_fragment:ub,map_particle_pars_fragment:db,metalnessmap_fragment:pb,metalnessmap_pars_fragment:mb,morphinstance_vertex:gb,morphcolor_vertex:bb,morphnormal_vertex:xb,morphtarget_pars_vertex:vb,morphtarget_vertex:yb,normal_fragment_begin:_b,normal_fragment_maps:Mb,normal_pars_fragment:wb,normal_pars_vertex:Sb,normal_vertex:Tb,normalmap_pars_fragment:Eb,clearcoat_normal_fragment_begin:Ab,clearcoat_normal_fragment_maps:Rb,clearcoat_pars_fragment:Cb,iridescence_pars_fragment:Pb,opaque_fragment:Ib,packing:Db,premultiplied_alpha_fragment:Lb,project_vertex:Fb,dithering_fragment:kb,dithering_pars_fragment:Ub,roughnessmap_fragment:Nb,roughnessmap_pars_fragment:zb,shadowmap_pars_fragment:Ob,shadowmap_pars_vertex:Bb,shadowmap_vertex:Vb,shadowmask_pars_fragment:Gb,skinbase_vertex:Hb,skinning_pars_vertex:Wb,skinning_vertex:qb,skinnormal_vertex:Xb,specularmap_fragment:jb,specularmap_pars_fragment:Yb,tonemapping_fragment:Kb,tonemapping_pars_fragment:Jb,transmission_fragment:Zb,transmission_pars_fragment:$b,uv_pars_fragment:Qb,uv_pars_vertex:ex,uv_vertex:tx,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:rx,backgroundCube_frag:ax,cube_vert:ox,cube_frag:cx,depth_vert:lx,depth_frag:hx,distanceRGBA_vert:fx,distanceRGBA_frag:ux,equirect_vert:dx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:bx,meshbasic_frag:xx,meshlambert_vert:vx,meshlambert_frag:yx,meshmatcap_vert:_x,meshmatcap_frag:Mx,meshnormal_vert:wx,meshnormal_frag:Sx,meshphong_vert:Tx,meshphong_frag:Ex,meshphysical_vert:Ax,meshphysical_frag:Rx,meshtoon_vert:Cx,meshtoon_frag:Px,points_vert:Ix,points_frag:Dx,shadow_vert:Lx,shadow_frag:Fx,sprite_vert:kx,sprite_frag:Ux},Ce={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Li={basic:{uniforms:wn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:wn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:wn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:wn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:wn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:wn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:wn([Ce.points,Ce.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:wn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:wn([Ce.common,Ce.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:wn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:wn([Ce.sprite,Ce.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:wn([Ce.common,Ce.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:wn([Ce.lights,Ce.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Li.physical={uniforms:wn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};Gl={r:0,b:0,g:0},$s=new Ai,Nx=new pt;ia=4,op=[.125,.215,.35,.446,.526,.582],tr=20,Df=new _s,cp=new Ze,Lf=null,Ff=0,kf=0,Uf=!1,er=(1+Math.sqrt(5))/2,na=1/er,lp=[new G(-er,na,0),new G(er,na,0),new G(-na,0,er),new G(na,0,er),new G(0,er,-na),new G(0,er,na),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Wx=new G,ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wx}=r;Lf=this._renderer.getRenderTarget(),Ff=this._renderer.getActiveCubeFace(),kf=this._renderer.getActiveMipmapLevel(),Uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lf,Ff,kf),this._renderer.xr.enabled=Uf,e.scissorTest=!1,Hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lf=this._renderer.getRenderTarget(),Ff=this._renderer.getActiveCubeFace(),kf=this._renderer.getActiveMipmapLevel(),Uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Qr,format:Qn,colorSpace:Os,depthBuffer:!1},s=hp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qx(r)),this._blurMaterial=Xx(r,e,t)}return s}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,Df)}_sceneToCubeUV(e,t,n,s,r){let l=new dn(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(cp),h.toneMapping=ns,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let b=new $i({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),g=new vt(new bs,b),m=!1,y=e.background;y?y.isColor&&(b.color.copy(y),e.background=null,m=!0):(b.color.copy(cp),m=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[v]));let S=this._cubeSize;Hl(s,x*S,v>2?S:0,S,S),h.setRenderTarget(s),m&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ys||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=up()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new vt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Hl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Df)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lp[(s-r-1)%lp.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new vt(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*tr-1),b=r/p,g=isFinite(r)?1+Math.floor(f*b):tr;g>tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${tr}`);let m=[],y=0;for(let T=0;T<tr;++T){let E=T/b,M=Math.exp(-E*E/2);m.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-n;let x=this._sizeLods[s],S=3*x*(s>v-ia?s-v+ia:0),A=4*(this._cubeSize-x);Hl(t,S,A,3*x,2*x),l.setRenderTarget(t),l.render(h,Df)}};Ip=new En,dp=new es(1,1),Dp=new Oa,Lp=new Rc,Fp=new Ha,pp=[],mp=[],gp=new Float32Array(16),bp=new Float32Array(9),xp=new Float32Array(4);zf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vv(t.type)}},Of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ov(t.type)}},Bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nf=/(\w+)(\])?(\[|\.)?/g;sa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Bv(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};Vv=37297,Gv=0;_p=new st;Wl=new G;Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;$v=new Map;ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;cy=0,Gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hf(e),t.set(e,n)),n}},Hf=class{constructor(e){this.id=cy++,this.code=e,this.usedTimes=0}};my=0;vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`;My={[Qc]:el,[tl]:sl,[nl]:rl,[zs]:il,[el]:Qc,[sl]:tl,[rl]:nl,[il]:zs};Xl=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:Ey,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qf=class extends Ji{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,d=null,u=null,p=null,b=new Wf,g={},m=t.getContextAttributes(),y=null,v=null,x=[],S=[],A=new Ae,T=null,E=new dn;E.viewport=new qt;let M=new dn;M.viewport=new qt;let _=[E,M],w=new $c,O=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=x[W];return Z===void 0&&(Z=new Wr,x[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=x[W];return Z===void 0&&(Z=new Wr,x[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=x[W];return Z===void 0&&(Z=new Wr,x[W]=Z),Z.getHandSpace()};function D(W){let Z=S.indexOf(W.inputSource);if(Z===-1)return;let te=x[Z];te!==void 0&&(te.update(W.inputSource,W.frame,c||a),te.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let W=0;W<x.length;W++){let Z=S[W];Z!==null&&(S[W]=null,x[W].disconnect(Z))}O=null,P=null,b.reset();for(let W in g)delete g[W];e.setRenderTarget(y),u=null,d=null,h=null,s=null,v=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),typeof XRWebGLBinding<"u"&&(h=new XRWebGLBinding(s,t)),h!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,be=null,xe=null;m.depth&&(xe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?ta:Or,be=m.stencil?ea:$n);let ue={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=h.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new _n(d.textureWidth,d.textureHeight,{format:Qn,type:Di,depthTexture:new es(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new _n(u.framebufferWidth,u.framebufferHeight,{format:Qn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function k(W){for(let Z=0;Z<W.removed.length;Z++){let te=W.removed[Z],be=S.indexOf(te);be>=0&&(S[be]=null,x[be].disconnect(te))}for(let Z=0;Z<W.added.length;Z++){let te=W.added[Z],be=S.indexOf(te);if(be===-1){for(let ue=0;ue<x.length;ue++)if(ue>=S.length){S.push(te),be=ue;break}else if(S[ue]===null){S[ue]=te,be=ue;break}if(be===-1)break}let xe=x[be];xe&&xe.connect(te)}}let R=new G,I=new G;function L(W,Z,te){R.setFromMatrixPosition(Z.matrixWorld),I.setFromMatrixPosition(te.matrixWorld);let be=R.distanceTo(I),xe=Z.projectionMatrix.elements,ue=te.projectionMatrix.elements,Fe=xe[14]/(xe[10]-1),ke=xe[14]/(xe[10]+1),B=(xe[9]+1)/xe[5],ne=(xe[9]-1)/xe[5],ae=(xe[8]-1)/xe[0],le=(ue[8]+1)/ue[0],ce=Fe*ae,ve=Fe*le,ee=be/(-ae+le),pe=ee*-ae;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(pe),W.translateZ(ee),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),xe[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Xe=Fe+ee,We=ke+ee,N=ce-pe,C=ve+(be-pe),K=B*ke/We*Xe,oe=ne*ke/We*Xe;W.projectionMatrix.makePerspective(N,C,K,oe,Xe,We),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function z(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Z=W.near,te=W.far;b.texture!==null&&(b.depthNear>0&&(Z=b.depthNear),b.depthFar>0&&(te=b.depthFar)),w.near=M.near=E.near=Z,w.far=M.far=E.far=te,(O!==w.near||P!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),O=w.near,P=w.far),w.layers.mask=W.layers.mask|6,E.layers.mask=w.layers.mask&3,M.layers.mask=w.layers.mask&5;let be=W.parent,xe=w.cameras;z(w,be);for(let ue=0;ue<xe.length;ue++)z(xe[ue],be);xe.length===2?L(w,E,M):w.projectionMatrix.copy(E.projectionMatrix),V(W,w,be)};function V(W,Z,te){te===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(te.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Br*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(w)},this.getCameraTexture=function(W){return g[W]};let J=null;function X(W,Z){if(f=Z.getViewerPose(c||a),p=Z,f!==null){let te=f.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let be=!1;te.length!==w.cameras.length&&(w.cameras.length=0,be=!0);for(let ke=0;ke<te.length;ke++){let B=te[ke],ne=null;if(u!==null)ne=u.getViewport(B);else{let le=h.getViewSubImage(d,B);ne=le.viewport,ke===0&&(e.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(v))}let ae=_[ke];ae===void 0&&(ae=new dn,ae.layers.enable(ke),ae.viewport=new qt,_[ke]=ae),ae.matrix.fromArray(B.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(B.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ne.x,ne.y,ne.width,ne.height),ke===0&&(w.matrix.copy(ae.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),be===!0&&w.cameras.push(ae)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let ke=h.getDepthInformation(te[0]);ke&&ke.isValid&&ke.texture&&b.init(ke,s.renderState)}if(xe&&xe.includes("camera-access")&&(e.state.unbindTexture(),h))for(let ke=0;ke<te.length;ke++){let B=te[ke].camera;if(B){let ne=g[B];ne||(ne=new Xl,g[B]=ne);let ae=h.getCameraImage(B);ne.sourceTexture=ae}}}for(let te=0;te<x.length;te++){let be=S[te],xe=x[te];be!==null&&xe!==void 0&&xe.update(be,Z,c||a)}J&&J(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let Q=new Pp;Q.setAnimationLoop(X),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}},Qs=new Ai,Ry=new pt;jl=class{constructor(e={}){let{canvas:t=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let p=new Uint32Array(4),b=new Int32Array(4),g=null,m=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=On;let A=0,T=0,E=null,M=-1,_=null,w=new qt,O=new qt,P=null,D=new Ze(0),U=0,k=t.width,R=t.height,I=1,L=null,z=null,V=new qt(0,0,k,R),J=new qt(0,0,k,R),X=!1,Q=new Wa,W=!1,Z=!1,te=new pt,be=new G,xe=new qt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function ke(){return E===null?I:1}let B=n;function ne(F,j){return t.getContext(F,j)}try{let F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){let j="webgl2";if(B=ne(j,F),B===null)throw ne(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let ae,le,ce,ve,ee,pe,Xe,We,N,C,K,oe,ge,he,Le,Se,Ne,Ge,ye,De,Qe,qe,Pe,at;function q(){ae=new Yx(B),ae.init(),qe=new Ty(B,ae),le=new Vx(B,ae,e,qe),ce=new wy(B,ae),le.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),ve=new Zx(B),ee=new hy,pe=new Sy(B,ae,ce,ee,le,qe,ve),Xe=new Hx(x),We=new jx(x),N=new i1(B),Pe=new Ox(B,N),C=new Kx(B,N,ve,Pe),K=new Qx(B,C,N,ve),ye=new $x(B,le,pe),Se=new Gx(ee),oe=new ly(x,Xe,We,ae,le,Pe,Se),ge=new Cy(x,ee),he=new uy,Le=new xy(ae),Ge=new zx(x,Xe,We,ce,K,u,l),Ne=new _y(x,K,le),at=new Py(B,ve,le,ce),De=new Bx(B,ae,ve),Qe=new Jx(B,ae,ve),ve.programs=oe.programs,x.capabilities=le,x.extensions=ae,x.properties=ee,x.renderLists=he,x.shadowMap=Ne,x.state=ce,x.info=ve}q();let we=new qf(x,B);this.xr=we,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let F=ae.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=ae.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(F){F!==void 0&&(I=F,this.setSize(k,R,!1))},this.getSize=function(F){return F.set(k,R)},this.setSize=function(F,j,ie=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=F,R=j,t.width=Math.floor(F*I),t.height=Math.floor(j*I),ie===!0&&(t.style.width=F+"px",t.style.height=j+"px"),this.setViewport(0,0,F,j)},this.getDrawingBufferSize=function(F){return F.set(k*I,R*I).floor()},this.setDrawingBufferSize=function(F,j,ie){k=F,R=j,I=ie,t.width=Math.floor(F*ie),t.height=Math.floor(j*ie),this.setViewport(0,0,F,j)},this.getCurrentViewport=function(F){return F.copy(w)},this.getViewport=function(F){return F.copy(V)},this.setViewport=function(F,j,ie,re){F.isVector4?V.set(F.x,F.y,F.z,F.w):V.set(F,j,ie,re),ce.viewport(w.copy(V).multiplyScalar(I).round())},this.getScissor=function(F){return F.copy(J)},this.setScissor=function(F,j,ie,re){F.isVector4?J.set(F.x,F.y,F.z,F.w):J.set(F,j,ie,re),ce.scissor(O.copy(J).multiplyScalar(I).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(F){ce.setScissorTest(X=F)},this.setOpaqueSort=function(F){L=F},this.setTransparentSort=function(F){z=F},this.getClearColor=function(F){return F.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(F=!0,j=!0,ie=!0){let re=0;if(F){let Y=!1;if(E!==null){let Me=E.texture.format;Y=Me===ml||Me===pl||Me===dl}if(Y){let Me=E.texture.type,Ie=Me===Di||Me===$n||Me===$r||Me===ea||Me===hl||Me===fl,Ve=Ge.getClearColor(),Ue=Ge.getClearAlpha(),$e=Ve.r,et=Ve.g,je=Ve.b;Ie?(p[0]=$e,p[1]=et,p[2]=je,p[3]=Ue,B.clearBufferuiv(B.COLOR,0,p)):(b[0]=$e,b[1]=et,b[2]=je,b[3]=Ue,B.clearBufferiv(B.COLOR,0,b))}else re|=B.COLOR_BUFFER_BIT}j&&(re|=B.DEPTH_BUFFER_BIT),ie&&(re|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ge.dispose(),he.dispose(),Le.dispose(),ee.dispose(),Xe.dispose(),We.dispose(),K.dispose(),Pe.dispose(),at.dispose(),oe.dispose(),we.dispose(),we.removeEventListener("sessionstart",wi),we.removeEventListener("sessionend",Eu),Cs.stop()};function Te(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let F=ve.autoReset,j=Ne.enabled,ie=Ne.autoUpdate,re=Ne.needsUpdate,Y=Ne.type;q(),ve.autoReset=F,Ne.enabled=j,Ne.autoUpdate=ie,Ne.needsUpdate=re,Ne.type=Y}function _e(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function de(F){let j=F.target;j.removeEventListener("dispose",de),He(j)}function He(F){rt(F),ee.remove(F)}function rt(F){let j=ee.get(F).programs;j!==void 0&&(j.forEach(function(ie){oe.releaseProgram(ie)}),F.isShaderMaterial&&oe.releaseShaderCache(F))}this.renderBufferDirect=function(F,j,ie,re,Y,Me){j===null&&(j=ue);let Ie=Y.isMesh&&Y.matrixWorld.determinant()<0,Ve=Tg(F,j,ie,re,Y);ce.setMaterial(re,Ie);let Ue=ie.index,$e=1;if(re.wireframe===!0){if(Ue=C.getWireframeAttribute(ie),Ue===void 0)return;$e=2}let et=ie.drawRange,je=ie.attributes.position,gt=et.start*$e,It=(et.start+et.count)*$e;Me!==null&&(gt=Math.max(gt,Me.start*$e),It=Math.min(It,(Me.start+Me.count)*$e)),Ue!==null?(gt=Math.max(gt,0),It=Math.min(It,Ue.count)):je!=null&&(gt=Math.max(gt,0),It=Math.min(It,je.count));let Wt=It-gt;if(Wt<0||Wt===1/0)return;Pe.setup(Y,re,Ve,ie,Ue);let kt,Dt=De;if(Ue!==null&&(kt=N.get(Ue),Dt=Qe,Dt.setIndex(kt)),Y.isMesh)re.wireframe===!0?(ce.setLineWidth(re.wireframeLinewidth*ke()),Dt.setMode(B.LINES)):Dt.setMode(B.TRIANGLES);else if(Y.isLine){let Ke=re.linewidth;Ke===void 0&&(Ke=1),ce.setLineWidth(Ke*ke()),Y.isLineSegments?Dt.setMode(B.LINES):Y.isLineLoop?Dt.setMode(B.LINE_LOOP):Dt.setMode(B.LINE_STRIP)}else Y.isPoints?Dt.setMode(B.POINTS):Y.isSprite&&Dt.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ke=Y._multiDrawStarts,Nt=Y._multiDrawCounts,Mt=Y._multiDrawCount,kn=Ue?N.get(Ue).bytesPerElement:1,Mr=ee.get(re).currentProgram.getUniforms();for(let Un=0;Un<Mt;Un++)Mr.setValue(B,"_gl_DrawID",Un),Dt.render(Ke[Un]/kn,Nt[Un])}else if(Y.isInstancedMesh)Dt.renderInstances(gt,Wt,Y.count);else if(ie.isInstancedBufferGeometry){let Ke=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Nt=Math.min(ie.instanceCount,Ke);Dt.renderInstances(gt,Wt,Nt)}else Dt.render(gt,Wt)};function Lt(F,j,ie){F.transparent===!0&&F.side===Bt&&F.forceSinglePass===!1?(F.side=mn,F.needsUpdate=!0,jo(F,j,ie),F.side=Ki,F.needsUpdate=!0,jo(F,j,ie),F.side=Bt):jo(F,j,ie)}this.compile=function(F,j,ie=null){ie===null&&(ie=F),m=Le.get(ie),m.init(j),v.push(m),ie.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),F!==ie&&F.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let re=new Set;return F.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let Ve=Me[Ie];Lt(Ve,ie,Y),re.add(Ve)}else Lt(Me,ie,Y),re.add(Me)}),m=v.pop(),re},this.compileAsync=function(F,j,ie=null){let re=this.compile(F,j,ie);return new Promise(Y=>{function Me(){if(re.forEach(function(Ie){ee.get(Ie).currentProgram.isReady()&&re.delete(Ie)}),re.size===0){Y(F);return}setTimeout(Me,10)}ae.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Et=null;function Gi(F){Et&&Et(F)}function wi(){Cs.stop()}function Eu(){Cs.start()}let Cs=new Pp;Cs.setAnimationLoop(Gi),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(F){Et=F,we.setAnimationLoop(F),F===null?Cs.stop():Cs.start()},we.addEventListener("sessionstart",wi),we.addEventListener("sessionend",Eu),this.render=function(F,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(j),j=we.getCamera()),F.isScene===!0&&F.onBeforeRender(x,F,j,E),m=Le.get(F,v.length),m.init(j),v.push(m),te.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Q.setFromProjectionMatrix(te,di,j.reversedDepth),Z=this.localClippingEnabled,W=Se.init(this.clippingPlanes,Z),g=he.get(F,y.length),g.init(),y.push(g),we.enabled===!0&&we.isPresenting===!0){let Me=x.xr.getDepthSensingMesh();Me!==null&&wh(Me,j,-1/0,x.sortObjects)}wh(F,j,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(L,z),Fe=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Fe&&Ge.addToRenderList(g,F),this.info.render.frame++,W===!0&&Se.beginShadows();let ie=m.state.shadowsArray;Ne.render(ie,F,j),W===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=g.opaque,Y=g.transmissive;if(m.setupLights(),j.isArrayCamera){let Me=j.cameras;if(Y.length>0)for(let Ie=0,Ve=Me.length;Ie<Ve;Ie++){let Ue=Me[Ie];Ru(re,Y,F,Ue)}Fe&&Ge.render(F);for(let Ie=0,Ve=Me.length;Ie<Ve;Ie++){let Ue=Me[Ie];Au(g,F,Ue,Ue.viewport)}}else Y.length>0&&Ru(re,Y,F,j),Fe&&Ge.render(F),Au(g,F,j);E!==null&&T===0&&(pe.updateMultisampleRenderTarget(E),pe.updateRenderTargetMipmap(E)),F.isScene===!0&&F.onAfterRender(x,F,j),Pe.resetDefaultState(),M=-1,_=null,v.pop(),v.length>0?(m=v[v.length-1],W===!0&&Se.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function wh(F,j,ie,re){if(F.visible===!1)return;if(F.layers.test(j.layers)){if(F.isGroup)ie=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(j);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Q.intersectsSprite(F)){re&&xe.setFromMatrixPosition(F.matrixWorld).applyMatrix4(te);let Ie=K.update(F),Ve=F.material;Ve.visible&&g.push(F,Ie,Ve,ie,xe.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Q.intersectsObject(F))){let Ie=K.update(F),Ve=F.material;if(re&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),xe.copy(F.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),xe.copy(Ie.boundingSphere.center)),xe.applyMatrix4(F.matrixWorld).applyMatrix4(te)),Array.isArray(Ve)){let Ue=Ie.groups;for(let $e=0,et=Ue.length;$e<et;$e++){let je=Ue[$e],gt=Ve[je.materialIndex];gt&&gt.visible&&g.push(F,Ie,gt,ie,xe.z,je)}}else Ve.visible&&g.push(F,Ie,Ve,ie,xe.z,null)}}let Me=F.children;for(let Ie=0,Ve=Me.length;Ie<Ve;Ie++)wh(Me[Ie],j,ie,re)}function Au(F,j,ie,re){let Y=F.opaque,Me=F.transmissive,Ie=F.transparent;m.setupLightsView(ie),W===!0&&Se.setGlobalState(x.clippingPlanes,ie),re&&ce.viewport(w.copy(re)),Y.length>0&&Xo(Y,j,ie),Me.length>0&&Xo(Me,j,ie),Ie.length>0&&Xo(Ie,j,ie),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ru(F,j,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new _n(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Qr:Di,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let Me=m.state.transmissionRenderTarget[re.id],Ie=re.viewport||w;Me.setSize(Ie.z*x.transmissionResolutionScale,Ie.w*x.transmissionResolutionScale);let Ve=x.getRenderTarget(),Ue=x.getActiveCubeFace(),$e=x.getActiveMipmapLevel();x.setRenderTarget(Me),x.getClearColor(D),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),Fe&&Ge.render(ie);let et=x.toneMapping;x.toneMapping=ns;let je=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),W===!0&&Se.setGlobalState(x.clippingPlanes,re),Xo(F,ie,re),pe.updateMultisampleRenderTarget(Me),pe.updateRenderTargetMipmap(Me),ae.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let It=0,Wt=j.length;It<Wt;It++){let kt=j[It],Dt=kt.object,Ke=kt.geometry,Nt=kt.material,Mt=kt.group;if(Nt.side===Bt&&Dt.layers.test(re.layers)){let kn=Nt.side;Nt.side=mn,Nt.needsUpdate=!0,Cu(Dt,ie,re,Ke,Nt,Mt),Nt.side=kn,Nt.needsUpdate=!0,gt=!0}}gt===!0&&(pe.updateMultisampleRenderTarget(Me),pe.updateRenderTargetMipmap(Me))}x.setRenderTarget(Ve,Ue,$e),x.setClearColor(D,U),je!==void 0&&(re.viewport=je),x.toneMapping=et}function Xo(F,j,ie){let re=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,Me=F.length;Y<Me;Y++){let Ie=F[Y],Ve=Ie.object,Ue=Ie.geometry,$e=Ie.group,et=Ie.material;et.allowOverride===!0&&re!==null&&(et=re),Ve.layers.test(ie.layers)&&Cu(Ve,j,ie,Ue,et,$e)}}function Cu(F,j,ie,re,Y,Me){F.onBeforeRender(x,j,ie,re,Y,Me),F.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Y.onBeforeRender(x,j,ie,re,F,Me),Y.transparent===!0&&Y.side===Bt&&Y.forceSinglePass===!1?(Y.side=mn,Y.needsUpdate=!0,x.renderBufferDirect(ie,j,re,Y,F,Me),Y.side=Ki,Y.needsUpdate=!0,x.renderBufferDirect(ie,j,re,Y,F,Me),Y.side=Bt):x.renderBufferDirect(ie,j,re,Y,F,Me),F.onAfterRender(x,j,ie,re,Y,Me)}function jo(F,j,ie){j.isScene!==!0&&(j=ue);let re=ee.get(F),Y=m.state.lights,Me=m.state.shadowsArray,Ie=Y.state.version,Ve=oe.getParameters(F,Y.state,Me,j,ie),Ue=oe.getProgramCacheKey(Ve),$e=re.programs;re.environment=F.isMeshStandardMaterial?j.environment:null,re.fog=j.fog,re.envMap=(F.isMeshStandardMaterial?We:Xe).get(F.envMap||re.environment),re.envMapRotation=re.environment!==null&&F.envMap===null?j.environmentRotation:F.envMapRotation,$e===void 0&&(F.addEventListener("dispose",de),$e=new Map,re.programs=$e);let et=$e.get(Ue);if(et!==void 0){if(re.currentProgram===et&&re.lightsStateVersion===Ie)return Iu(F,Ve),et}else Ve.uniforms=oe.getUniforms(F),F.onBeforeCompile(Ve,x),et=oe.acquireProgram(Ve,Ue),$e.set(Ue,et),re.uniforms=Ve.uniforms;let je=re.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(je.clippingPlanes=Se.uniform),Iu(F,Ve),re.needsLights=Ag(F),re.lightsStateVersion=Ie,re.needsLights&&(je.ambientLightColor.value=Y.state.ambient,je.lightProbe.value=Y.state.probe,je.directionalLights.value=Y.state.directional,je.directionalLightShadows.value=Y.state.directionalShadow,je.spotLights.value=Y.state.spot,je.spotLightShadows.value=Y.state.spotShadow,je.rectAreaLights.value=Y.state.rectArea,je.ltc_1.value=Y.state.rectAreaLTC1,je.ltc_2.value=Y.state.rectAreaLTC2,je.pointLights.value=Y.state.point,je.pointLightShadows.value=Y.state.pointShadow,je.hemisphereLights.value=Y.state.hemi,je.directionalShadowMap.value=Y.state.directionalShadowMap,je.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,je.spotShadowMap.value=Y.state.spotShadowMap,je.spotLightMatrix.value=Y.state.spotLightMatrix,je.spotLightMap.value=Y.state.spotLightMap,je.pointShadowMap.value=Y.state.pointShadowMap,je.pointShadowMatrix.value=Y.state.pointShadowMatrix),re.currentProgram=et,re.uniformsList=null,et}function Pu(F){if(F.uniformsList===null){let j=F.currentProgram.getUniforms();F.uniformsList=sa.seqWithValue(j.seq,F.uniforms)}return F.uniformsList}function Iu(F,j){let ie=ee.get(F);ie.outputColorSpace=j.outputColorSpace,ie.batching=j.batching,ie.batchingColor=j.batchingColor,ie.instancing=j.instancing,ie.instancingColor=j.instancingColor,ie.instancingMorph=j.instancingMorph,ie.skinning=j.skinning,ie.morphTargets=j.morphTargets,ie.morphNormals=j.morphNormals,ie.morphColors=j.morphColors,ie.morphTargetsCount=j.morphTargetsCount,ie.numClippingPlanes=j.numClippingPlanes,ie.numIntersection=j.numClipIntersection,ie.vertexAlphas=j.vertexAlphas,ie.vertexTangents=j.vertexTangents,ie.toneMapping=j.toneMapping}function Tg(F,j,ie,re,Y){j.isScene!==!0&&(j=ue),pe.resetTextureUnits();let Me=j.fog,Ie=re.isMeshStandardMaterial?j.environment:null,Ve=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Os,Ue=(re.isMeshStandardMaterial?We:Xe).get(re.envMap||Ie),$e=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,et=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),je=!!ie.morphAttributes.position,gt=!!ie.morphAttributes.normal,It=!!ie.morphAttributes.color,Wt=ns;re.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Wt=x.toneMapping);let kt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Dt=kt!==void 0?kt.length:0,Ke=ee.get(re),Nt=m.state.lights;if(W===!0&&(Z===!0||F!==_)){let Sn=F===_&&re.id===M;Se.setState(re,F,Sn)}let Mt=!1;re.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Nt.state.version||Ke.outputColorSpace!==Ve||Y.isBatchedMesh&&Ke.batching===!1||!Y.isBatchedMesh&&Ke.batching===!0||Y.isBatchedMesh&&Ke.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ke.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ke.instancing===!1||!Y.isInstancedMesh&&Ke.instancing===!0||Y.isSkinnedMesh&&Ke.skinning===!1||!Y.isSkinnedMesh&&Ke.skinning===!0||Y.isInstancedMesh&&Ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ke.instancingMorph===!1&&Y.morphTexture!==null||Ke.envMap!==Ue||re.fog===!0&&Ke.fog!==Me||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Se.numPlanes||Ke.numIntersection!==Se.numIntersection)||Ke.vertexAlphas!==$e||Ke.vertexTangents!==et||Ke.morphTargets!==je||Ke.morphNormals!==gt||Ke.morphColors!==It||Ke.toneMapping!==Wt||Ke.morphTargetsCount!==Dt)&&(Mt=!0):(Mt=!0,Ke.__version=re.version);let kn=Ke.currentProgram;Mt===!0&&(kn=jo(re,j,Y));let Mr=!1,Un=!1,wa=!1,zt=kn.getUniforms(),Xn=Ke.uniforms;if(ce.useProgram(kn.program)&&(Mr=!0,Un=!0,wa=!0),re.id!==M&&(M=re.id,Un=!0),Mr||_!==F){ce.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),zt.setValue(B,"projectionMatrix",F.projectionMatrix),zt.setValue(B,"viewMatrix",F.matrixWorldInverse);let In=zt.map.cameraPosition;In!==void 0&&In.setValue(B,be.setFromMatrixPosition(F.matrixWorld)),le.logarithmicDepthBuffer&&zt.setValue(B,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&zt.setValue(B,"isOrthographic",F.isOrthographicCamera===!0),_!==F&&(_=F,Un=!0,wa=!0)}if(Y.isSkinnedMesh){zt.setOptional(B,Y,"bindMatrix"),zt.setOptional(B,Y,"bindMatrixInverse");let Sn=Y.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),zt.setValue(B,"boneTexture",Sn.boneTexture,pe))}Y.isBatchedMesh&&(zt.setOptional(B,Y,"batchingTexture"),zt.setValue(B,"batchingTexture",Y._matricesTexture,pe),zt.setOptional(B,Y,"batchingIdTexture"),zt.setValue(B,"batchingIdTexture",Y._indirectTexture,pe),zt.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&zt.setValue(B,"batchingColorTexture",Y._colorsTexture,pe));let jn=ie.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ye.update(Y,ie,kn),(Un||Ke.receiveShadow!==Y.receiveShadow)&&(Ke.receiveShadow=Y.receiveShadow,zt.setValue(B,"receiveShadow",Y.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Xn.envMap.value=Ue,Xn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&j.environment!==null&&(Xn.envMapIntensity.value=j.environmentIntensity),Un&&(zt.setValue(B,"toneMappingExposure",x.toneMappingExposure),Ke.needsLights&&Eg(Xn,wa),Me&&re.fog===!0&&ge.refreshFogUniforms(Xn,Me),ge.refreshMaterialUniforms(Xn,re,I,R,m.state.transmissionRenderTarget[F.id]),sa.upload(B,Pu(Ke),Xn,pe)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(sa.upload(B,Pu(Ke),Xn,pe),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&zt.setValue(B,"center",Y.center),zt.setValue(B,"modelViewMatrix",Y.modelViewMatrix),zt.setValue(B,"normalMatrix",Y.normalMatrix),zt.setValue(B,"modelMatrix",Y.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Sn=re.uniformsGroups;for(let In=0,Sh=Sn.length;In<Sh;In++){let Ps=Sn[In];at.update(Ps,kn),at.bind(Ps,kn)}}return kn}function Eg(F,j){F.ambientLightColor.needsUpdate=j,F.lightProbe.needsUpdate=j,F.directionalLights.needsUpdate=j,F.directionalLightShadows.needsUpdate=j,F.pointLights.needsUpdate=j,F.pointLightShadows.needsUpdate=j,F.spotLights.needsUpdate=j,F.spotLightShadows.needsUpdate=j,F.rectAreaLights.needsUpdate=j,F.hemisphereLights.needsUpdate=j}function Ag(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(F,j,ie){let re=ee.get(F);re.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),ee.get(F.texture).__webglTexture=j,ee.get(F.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ie,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,j){let ie=ee.get(F);ie.__webglFramebuffer=j,ie.__useDefaultFramebuffer=j===void 0};let Rg=B.createFramebuffer();this.setRenderTarget=function(F,j=0,ie=0){E=F,A=j,T=ie;let re=!0,Y=null,Me=!1,Ie=!1;if(F){let Ue=ee.get(F);if(Ue.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(B.FRAMEBUFFER,null),re=!1;else if(Ue.__webglFramebuffer===void 0)pe.setupRenderTarget(F);else if(Ue.__hasExternalTextures)pe.rebindTextures(F,ee.get(F.texture).__webglTexture,ee.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let je=F.depthTexture;if(Ue.__boundDepthTexture!==je){if(je!==null&&ee.has(je)&&(F.width!==je.image.width||F.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(F)}}let $e=F.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ie=!0);let et=ee.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(et[j])?Y=et[j][ie]:Y=et[j],Me=!0):F.samples>0&&pe.useMultisampledRTT(F)===!1?Y=ee.get(F).__webglMultisampledFramebuffer:Array.isArray(et)?Y=et[ie]:Y=et,w.copy(F.viewport),O.copy(F.scissor),P=F.scissorTest}else w.copy(V).multiplyScalar(I).floor(),O.copy(J).multiplyScalar(I).floor(),P=X;if(ie!==0&&(Y=Rg),ce.bindFramebuffer(B.FRAMEBUFFER,Y)&&re&&ce.drawBuffers(F,Y),ce.viewport(w),ce.scissor(O),ce.setScissorTest(P),Me){let Ue=ee.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ue.__webglTexture,ie)}else if(Ie){let Ue=j;for(let $e=0;$e<F.textures.length;$e++){let et=ee.get(F.textures[$e]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+$e,et.__webglTexture,ie,Ue)}}else if(F!==null&&ie!==0){let Ue=ee.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ue.__webglTexture,ie)}M=-1},this.readRenderTargetPixels=function(F,j,ie,re,Y,Me,Ie,Ve=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ee.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){ce.bindFramebuffer(B.FRAMEBUFFER,Ue);try{let $e=F.textures[Ve],et=$e.format,je=$e.type;if(!le.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=F.width-re&&ie>=0&&ie<=F.height-Y&&(F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ve),B.readPixels(j,ie,re,Y,qe.convert(et),qe.convert(je),Me))}finally{let $e=E!==null?ee.get(E).__webglFramebuffer:null;ce.bindFramebuffer(B.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(F,j,ie,re,Y,Me,Ie,Ve=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ee.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue)if(j>=0&&j<=F.width-re&&ie>=0&&ie<=F.height-Y){ce.bindFramebuffer(B.FRAMEBUFFER,Ue);let $e=F.textures[Ve],et=$e.format,je=$e.type;if(!le.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,gt),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ve),B.readPixels(j,ie,re,Y,qe.convert(et),qe.convert(je),0);let It=E!==null?ee.get(E).__webglFramebuffer:null;ce.bindFramebuffer(B.FRAMEBUFFER,It);let Wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qd(B,Wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,gt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.deleteBuffer(gt),B.deleteSync(Wt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,j=null,ie=0){let re=Math.pow(2,-ie),Y=Math.floor(F.image.width*re),Me=Math.floor(F.image.height*re),Ie=j!==null?j.x:0,Ve=j!==null?j.y:0;pe.setTexture2D(F,0),B.copyTexSubImage2D(B.TEXTURE_2D,ie,0,0,Ie,Ve,Y,Me),ce.unbindTexture()};let Cg=B.createFramebuffer(),Pg=B.createFramebuffer();this.copyTextureToTexture=function(F,j,ie=null,re=null,Y=0,Me=null){Me===null&&(Y!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=Y,Y=0):Me=0);let Ie,Ve,Ue,$e,et,je,gt,It,Wt,kt=F.isCompressedTexture?F.mipmaps[Me]:F.image;if(ie!==null)Ie=ie.max.x-ie.min.x,Ve=ie.max.y-ie.min.y,Ue=ie.isBox3?ie.max.z-ie.min.z:1,$e=ie.min.x,et=ie.min.y,je=ie.isBox3?ie.min.z:0;else{let jn=Math.pow(2,-Y);Ie=Math.floor(kt.width*jn),Ve=Math.floor(kt.height*jn),F.isDataArrayTexture?Ue=kt.depth:F.isData3DTexture?Ue=Math.floor(kt.depth*jn):Ue=1,$e=0,et=0,je=0}re!==null?(gt=re.x,It=re.y,Wt=re.z):(gt=0,It=0,Wt=0);let Dt=qe.convert(j.format),Ke=qe.convert(j.type),Nt;j.isData3DTexture?(pe.setTexture3D(j,0),Nt=B.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(pe.setTexture2DArray(j,0),Nt=B.TEXTURE_2D_ARRAY):(pe.setTexture2D(j,0),Nt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);let Mt=B.getParameter(B.UNPACK_ROW_LENGTH),kn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Mr=B.getParameter(B.UNPACK_SKIP_PIXELS),Un=B.getParameter(B.UNPACK_SKIP_ROWS),wa=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,kt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,kt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$e),B.pixelStorei(B.UNPACK_SKIP_ROWS,et),B.pixelStorei(B.UNPACK_SKIP_IMAGES,je);let zt=F.isDataArrayTexture||F.isData3DTexture,Xn=j.isDataArrayTexture||j.isData3DTexture;if(F.isDepthTexture){let jn=ee.get(F),Sn=ee.get(j),In=ee.get(jn.__renderTarget),Sh=ee.get(Sn.__renderTarget);ce.bindFramebuffer(B.READ_FRAMEBUFFER,In.__webglFramebuffer),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Sh.__webglFramebuffer);for(let Ps=0;Ps<Ue;Ps++)zt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.get(F).__webglTexture,Y,je+Ps),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.get(j).__webglTexture,Me,Wt+Ps)),B.blitFramebuffer($e,et,Ie,Ve,gt,It,Ie,Ve,B.DEPTH_BUFFER_BIT,B.NEAREST);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||F.isRenderTargetTexture||ee.has(F)){let jn=ee.get(F),Sn=ee.get(j);ce.bindFramebuffer(B.READ_FRAMEBUFFER,Cg),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Pg);for(let In=0;In<Ue;In++)zt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,jn.__webglTexture,Y,je+In):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,jn.__webglTexture,Y),Xn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Sn.__webglTexture,Me,Wt+In):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Sn.__webglTexture,Me),Y!==0?B.blitFramebuffer($e,et,Ie,Ve,gt,It,Ie,Ve,B.COLOR_BUFFER_BIT,B.NEAREST):Xn?B.copyTexSubImage3D(Nt,Me,gt,It,Wt+In,$e,et,Ie,Ve):B.copyTexSubImage2D(Nt,Me,gt,It,$e,et,Ie,Ve);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Xn?F.isDataTexture||F.isData3DTexture?B.texSubImage3D(Nt,Me,gt,It,Wt,Ie,Ve,Ue,Dt,Ke,kt.data):j.isCompressedArrayTexture?B.compressedTexSubImage3D(Nt,Me,gt,It,Wt,Ie,Ve,Ue,Dt,kt.data):B.texSubImage3D(Nt,Me,gt,It,Wt,Ie,Ve,Ue,Dt,Ke,kt):F.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,gt,It,Ie,Ve,Dt,Ke,kt.data):F.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,gt,It,kt.width,kt.height,Dt,kt.data):B.texSubImage2D(B.TEXTURE_2D,Me,gt,It,Ie,Ve,Dt,Ke,kt);B.pixelStorei(B.UNPACK_ROW_LENGTH,Mt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,kn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Mr),B.pixelStorei(B.UNPACK_SKIP_ROWS,Un),B.pixelStorei(B.UNPACK_SKIP_IMAGES,wa),Me===0&&j.generateMipmaps&&B.generateMipmap(Nt),ce.unbindTexture()},this.copyTextureToTexture3D=function(F,j,ie=null,re=null,Y=0){return Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,j,ie,re,Y)},this.initRenderTarget=function(F){ee.get(F).__webglFramebuffer===void 0&&pe.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?pe.setTextureCube(F,0):F.isData3DTexture?pe.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?pe.setTexture2DArray(F,0):pe.setTexture2D(F,0),ce.unbindTexture()},this.resetState=function(){A=0,T=0,E=null,ce.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}});var aa,kp=xt(()=>{aa=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:W:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:S86qdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz1jjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz1jjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:jjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z1jjjb8AazazcjdfaAcufad2fadz1jjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;G9Mqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:SPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbdnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:oDllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgkpklbaiakpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var y=new Uint8Array(m.length),v=0;v<m.length;++v){var x=m.charCodeAt(v);y[v]=x>96?x-97:x>64?x-39:x+4}for(var S=0,v=0;v<m.length;++v)y[S++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,S)}function l(m,y,v,x,S,A,T){var E=m.exports.sbrk,M=x+3&-4,_=E(M*S),w=E(A.length),O=new Uint8Array(m.exports.memory.buffer);O.set(A,w);var P=y(_,x,S,w,A.length);if(P==0&&T&&T(_,M,S),v.set(O.subarray(_,_+x*S)),E(_-E(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function u(m){var y={object:new Worker(m),pending:0,requests:{}};return y.object.onmessage=function(v){var x=v.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function p(m){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),v=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(v),S=h.length;S<m;++S)h[S]=u(x);for(var S=m;S<h.length;++S)h[S].object.postMessage({});h.length=m,URL.revokeObjectURL(x)}function b(m,y,v,x,S){for(var A=h[0],T=1;T<h.length;++T)h[T].pending<A.pending&&(A=h[T]);return new Promise(function(E,M){var _=new Uint8Array(v),w=++d;A.pending+=m,A.requests[w]={resolve:E,reject:M},A.object.postMessage({id:w,count:m,size:y,source:_,mode:x,filter:S},[_.buffer])})}function g(m){var y=m.data;if(!y.id)return self.close();self.ready.then(function(v){try{var x=new Uint8Array(y.count*y.size);l(v,v.exports[y.mode],x,y.count,y.size,y.source,v.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(S){self.postMessage({id:y.id,count:y.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,y,v,x,S){l(r,r.exports.meshopt_decodeVertexBuffer,m,y,v,x,r.exports[c[S]])},decodeIndexBuffer:function(m,y,v,x){l(r,r.exports.meshopt_decodeIndexBuffer,m,y,v,x)},decodeIndexSequence:function(m,y,v,x){l(r,r.exports.meshopt_decodeIndexSequence,m,y,v,x)},decodeGltfBuffer:function(m,y,v,x,S,A){l(r,r.exports[f[S]],m,y,v,x,r.exports[c[A]])},decodeGltfBufferAsync:function(m,y,v,x,S){return h.length>0?b(m,y,v,f[x],c[S]):a.then(function(){var A=new Uint8Array(m*y);return l(r,r.exports[f[x]],A,m,y,v,r.exports[c[S]]),A})}}})()});function Jf(i,e){var t=Gy(i);return t+8>i.length&&xi(6,"invalid gzip data"),By(i.subarray(t,-8),{i:2},e&&e.out||new Wn(Hy(i)),e&&e.dictionary)}var Wn,oa,Iy,Up,Np,Dy,zp,Op,Bp,Ly,Vp,Fy,sw,Kf,is,St,go,bo,St,St,St,St,Gp,St,ky,Uy,jf,bi,Yf,Ny,zy,Oy,xi,By,Vy,Gy,Hy,Wy,qy,Hp=xt(()=>{Wn=Uint8Array,oa=Uint16Array,Iy=Int32Array,Up=new Wn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Np=new Wn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Dy=new Wn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),zp=function(i,e){for(var t=new oa(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new Iy(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Op=zp(Up,2),Bp=Op.b,Ly=Op.r;Bp[28]=258,Ly[258]=28;Vp=zp(Np,0),Fy=Vp.b,sw=Vp.r,Kf=new oa(32768);for(St=0;St<32768;++St)is=(St&43690)>>1|(St&21845)<<1,is=(is&52428)>>2|(is&13107)<<2,is=(is&61680)>>4|(is&3855)<<4,Kf[St]=((is&65280)>>8|(is&255)<<8)>>1;go=(function(i,e,t){for(var n=i.length,s=0,r=new oa(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new oa(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new oa(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],f=e-i[s],h=a[i[s]-1]++<<f,d=h|(1<<f)-1;h<=d;++h)o[Kf[h]>>l]=c}else for(o=new oa(n),s=0;s<n;++s)i[s]&&(o[s]=Kf[a[i[s]-1]++]>>15-i[s]);return o}),bo=new Wn(288);for(St=0;St<144;++St)bo[St]=8;for(St=144;St<256;++St)bo[St]=9;for(St=256;St<280;++St)bo[St]=7;for(St=280;St<288;++St)bo[St]=8;Gp=new Wn(32);for(St=0;St<32;++St)Gp[St]=5;ky=go(bo,9,1),Uy=go(Gp,5,1),jf=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},bi=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Yf=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Ny=function(i){return(i+7)/8|0},zy=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Wn(i.subarray(e,t))},Oy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],xi=function(i,e,t){var n=new Error(e||Oy[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,xi),!t)throw n;return n},By=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Wn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Wn(s*3));var c=function(Fe){var ke=t.length;if(Fe>ke){var B=new Wn(Math.max(ke*2,Fe));B.set(t),t=B}},f=e.f||0,h=e.p||0,d=e.b||0,u=e.l,p=e.d,b=e.m,g=e.n,m=s*8;do{if(!u){f=bi(i,h,1);var y=bi(i,h+1,3);if(h+=3,y)if(y==1)u=ky,p=Uy,b=9,g=5;else if(y==2){var A=bi(i,h,31)+257,T=bi(i,h+10,15)+4,E=A+bi(i,h+5,31)+1;h+=14;for(var M=new Wn(E),_=new Wn(19),w=0;w<T;++w)_[Dy[w]]=bi(i,h+w*3,7);h+=T*3;for(var O=jf(_),P=(1<<O)-1,D=go(_,O,1),w=0;w<E;){var U=D[bi(i,h,P)];h+=U&15;var v=U>>4;if(v<16)M[w++]=v;else{var k=0,R=0;for(v==16?(R=3+bi(i,h,3),h+=2,k=M[w-1]):v==17?(R=3+bi(i,h,7),h+=3):v==18&&(R=11+bi(i,h,127),h+=7);R--;)M[w++]=k}}var I=M.subarray(0,A),L=M.subarray(A);b=jf(I),g=jf(L),u=go(I,b,1),p=go(L,g,1)}else xi(1);else{var v=Ny(h)+4,x=i[v-4]|i[v-3]<<8,S=v+x;if(S>s){l&&xi(0);break}o&&c(d+x),t.set(i.subarray(v,S),d),e.b=d+=x,e.p=h=S*8,e.f=f;continue}if(h>m){l&&xi(0);break}}o&&c(d+131072);for(var z=(1<<b)-1,V=(1<<g)-1,J=h;;J=h){var k=u[Yf(i,h)&z],X=k>>4;if(h+=k&15,h>m){l&&xi(0);break}if(k||xi(2),X<256)t[d++]=X;else if(X==256){J=h,u=null;break}else{var Q=X-254;if(X>264){var w=X-257,W=Up[w];Q=bi(i,h,(1<<W)-1)+Bp[w],h+=W}var Z=p[Yf(i,h)&V],te=Z>>4;Z||xi(3),h+=Z&15;var L=Fy[te];if(te>3){var W=Np[te];L+=Yf(i,h)&(1<<W)-1,h+=W}if(h>m){l&&xi(0);break}o&&c(d+131072);var be=d+Q;if(d<L){var xe=r-L,ue=Math.min(L,be);for(xe+d<0&&xi(3);d<ue;++d)t[d]=n[xe+d]}for(;d<be;++d)t[d]=t[d-L]}}e.l=u,e.p=J,e.b=d,e.f=f,u&&(f=1,e.m=b,e.d=p,e.n=g)}while(!f);return d!=t.length&&a?zy(t,0,d):t.subarray(0,d)},Vy=new Wn(0),Gy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&xi(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Hy=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};Wy=typeof TextDecoder<"u"&&new TextDecoder,qy=0;try{Wy.decode(Vy,{stream:!0}),qy=1}catch{}});var xo,qp,vo,Ms,Wp=xt(()=>{xo={"brain-coral-specimen_diff_2k.jpg":"brain-coral-specimen_diff_2k-05f1d1e52e.webp","coast_rocks_05_arm_2k.jpg":"coast_rocks_05_arm_2k-e610fb57fa.jpg","coast_rocks_05_diff_2k.jpg":"coast_rocks_05_diff_2k-3e95fdf095.jpg","coast_rocks_05_nor_gl_2k.jpg":"coast_rocks_05_nor_gl_2k-2392a5d3ac.jpg","coastal_cliff_02_arm_2k.jpg":"coastal_cliff_02_arm_2k-0aa3a5dc63.jpg","coastal_cliff_02_diff_2k.jpg":"coastal_cliff_02_diff_2k-f2d65dfc34.jpg","coastal_cliff_02_nor_gl_2k.jpg":"coastal_cliff_02_nor_gl_2k-98f4d74f4f.jpg","rock_face_01_arm_2k.jpg":"rock_face_01_arm_2k-4738d73c0c.jpg","rock_face_01_diff_2k.jpg":"rock_face_01_diff_2k-447525a84e.jpg","rock_face_01_nor_gl_2k.jpg":"rock_face_01_nor_gl_2k-751749444a.jpg","rock_face_04_arm_2k.jpg":"rock_face_04_arm_2k-37698fe51b.jpg","rock_face_04_diff_2k.jpg":"rock_face_04_diff_2k-297035d0c9.jpg","rock_face_04_nor_gl_2k.jpg":"rock_face_04_nor_gl_2k-56541dd68f.jpg","sea-fan-coral_diff_2k.jpg":"sea-fan-coral_diff_2k-53017d55b9.jpg","staghorn-coral-specimen_diff_2k.jpg":"staghorn-coral-specimen_diff_2k-8d83a97b13.webp","table-coral_diff_2k.jpg":"table-coral_diff_2k-e118ae948f.jpg","tides.png":"tides-7f923467ed.png"},qp={"breath.mp3":"breath-f18485a7bc.mp3","call.mp3":"call-8d6d57c5a2.mp3","reply.mp3":"reply-8a163f99eb.mp3","rise.mp3":"rise-be2aff0f7c.mp3","score.mp3":"score-906174f1da.mp3","water.mp3":"water-89eab71bd8.mp3"},vo="light-c2f3420c7d.bin",Ms={"breath-f18485a7bc.mp3":69092,"call-8d6d57c5a2.mp3":29252,"reply-8a163f99eb.mp3":97364,"rise-be2aff0f7c.mp3":101900,"score-906174f1da.mp3":1394348,"water-89eab71bd8.mp3":598364,"cast-486b41c656.bin":2375868,"reef-a2b7908c60.bin":2689544,"light-c2f3420c7d.bin":4302810,"tides-929be2e3ce.webp":456370,"brain-coral-specimen_diff_2k-05f1d1e52e.webp":154128,"coast_rocks_05_arm_2k-e610fb57fa.jpg":3063412,"coast_rocks_05_diff_2k-3e95fdf095.jpg":3549600,"coast_rocks_05_nor_gl_2k-2392a5d3ac.jpg":4858393,"coastal_cliff_02_arm_2k-0aa3a5dc63.jpg":2299007,"coastal_cliff_02_diff_2k-f2d65dfc34.jpg":2655313,"coastal_cliff_02_nor_gl_2k-98f4d74f4f.jpg":4057806,"rock_face_01_arm_2k-4738d73c0c.jpg":2592972,"rock_face_01_diff_2k-447525a84e.jpg":3167302,"rock_face_01_nor_gl_2k-751749444a.jpg":3970196,"rock_face_04_arm_2k-37698fe51b.jpg":2512407,"rock_face_04_diff_2k-297035d0c9.jpg":3929674,"rock_face_04_nor_gl_2k-56541dd68f.jpg":4439404,"sea-fan-coral_diff_2k-53017d55b9.jpg":543712,"staghorn-coral-specimen_diff_2k-8d83a97b13.webp":160198,"table-coral_diff_2k-e118ae948f.jpg":716702,"tides-7f923467ed.png":4152143,"colors-d9ce05f339.bin":1956350}});async function _o(i){Xy(i,"\u6784\u5EFA\u6D0B\u6D41"),await new Promise(e=>setTimeout(e,18))}function jy(i,e){let t=e?new Uint8Array(i):Jf(new Uint8Array(i)),n=4;function s(a){let o=t.subarray(n,n+a);return n+=a,o}let r=JSON.parse(new TextDecoder().decode(s(new DataView(t.buffer,t.byteOffset).getUint32(0,!0))));for(let a of r){if(e){$f[a.key]=new Blob([s(a.bytes)],{type:a.type});continue}let{name:o,count:l,attrs:c,indices:f,indexBytes:h}=a,d=new ot;for(let{key:p,size:b,unit:g,stride:m,min:y,step:v,bytes:x}of c){let S=new Uint8Array(l*m);aa.decodeVertexBuffer(S,l,m,s(x));let A=g===4?new Float32Array(S.buffer):new Float32Array(l*b);if(g!==4)for(let T=0;T<l;T++)for(let E=0;E<b;E++)A[T*b+E]=y[E]+v[E]*S[T*m+E];d.setAttribute(p,new At(A,b))}let u=l>=65535?new Uint32Array(f):new Uint16Array(f);aa.decodeIndexSequence(new Uint8Array(u.buffer),f,u.BYTES_PER_ELEMENT,s(h)),d.setIndex(new At(u,1)),ca[o]=d}if(n!==t.byteLength)throw Error("asset size")}async function jp(){let i=await window.tide.start;if(!i)throw Error("network");if(!aa.supported)throw Error("WebAssembly disabled");await aa.ready,await _o(90),i.forEach((e,t)=>jy(e,t===2)),window.tide.start=null,await _o(93)}async function sr(i){let e=URL.createObjectURL($f[i]);try{let t=await new so().loadAsync(e);return xo[i]&&nr.set(i,t),t}finally{URL.revokeObjectURL(e),delete $f[i]}}function Kp(i){let e=[];return Yp.set(i,e),i.applyMatrix4=function(t){return e.push(new st().getNormalMatrix(t)),ot.prototype.applyMatrix4.call(this,t)},i}async function Yy(){let i=Jf(new Uint8Array(await Qf(vo,Ms[vo],null,"low"))),e=4;function t(s){let r=i.subarray(e,e+s);return e+=s,r}let n=JSON.parse(new TextDecoder().decode(t(new DataView(i.buffer,i.byteOffset).getUint32(0,!0))));for(let{name:s,count:r,attrs:a}of n){let o=ca[s];for(let{key:l,size:c,bytes:f}of a){let h=new Uint8Array(r*c*4);aa.decodeVertexBuffer(h,r,c*4,t(f));let d=o.getAttribute(l);if(d.array.set(new Float32Array(h.buffer)),l==="normal")for(let u of Yp.get(o)||[])d.applyNormalMatrix(u);d.needsUpdate=!0}await new Promise(l=>setTimeout(l,12))}if(e!==i.byteLength)throw Error("invalid original data");yo=!0,performance.mark("original-models")}async function ir(){if(Zf||yo&&!nr.size)return;Zf=!0,clearTimeout(Xp);let i=document.querySelector("#harbour .edge span:last-child"),e=()=>{let r=[...nr.keys()].reduce((a,o)=>a+Ms[xo[o]],yo?0:Ms[vo]);i&&(i.textContent=r?"\u539F\u753B\u6750\u8D28\u52A0\u8F7D\u4E2D\u3000"+Math.floor(100*(1-r/Ky))+"%":"\u539F\u753B\u6750\u8D28\u5DF2\u5C31\u7EEA")},t=r=>r==="#normals"?0:r==="tides.png"?1:r.includes("rock_face_04")?2:r.includes("coral")?3:r.includes("diff")?4:5,n=[...nr.keys()];yo||n.push("#normals"),n.sort((r,a)=>t(r)-t(a)),e();async function s(){for(;n.length;){let r=n.shift();try{if(r==="#normals"){await Yy(),e();continue}let a=nr.get(r),o=xo[r],l=await Qf(o,Ms[o],null,"low"),c=o.endsWith(".png")?"image/png":o.endsWith(".jpg")?"image/jpeg":"image/webp",f=new Image,h=URL.createObjectURL(new Blob([l],{type:c}));try{f.src=h,await f.decode(),a.dispose(),a.image=f,a.needsUpdate=!0,nr.delete(r),e()}finally{URL.revokeObjectURL(h)}}catch{console.warn("Retrying original asset",r)}await new Promise(a=>setTimeout(a,40))}}await Promise.all([s(),s(),s()]),Zf=!1,nr.size||!yo?(i&&(i.textContent="\u6B63\u5728\u91CD\u8FDE\u539F\u753B\u8D44\u6E90"),Xp=setTimeout(ir,15e3)):performance.mark("original-assets")}function Jl(){window.tide.done(),setTimeout(ir,60),window.addEventListener("online",()=>ir())}async function Jp(i){let e=qp[i];return Qf(e,Ms[e],null,"high")}var Xy,Qf,$f,nr,ca,Yp,yo,Zf,Xp,Ky,rr=xt(()=>{$t();kp();Hp();Wp();({show:Xy,load:Qf}=window.tide),$f={},nr=new Map,ca={};Yp=new Map;yo=!1;Zf=!1,Ky=Object.values(xo).reduce((i,e)=>i+Ms[e],Ms[vo])});var Zp,$p=xt(()=>{Zp=`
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
`});var Qp,em=xt(()=>{Qp=`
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
`});function Jy(){let e=new Uint8Array(1048576),t=new Float32Array(512*512);for(let a=4;a<=256;a*=2){let o=Float32Array.from({length:a*a},()=>Zl()-.5),l=(c,f)=>o[c%a+f%a*a];for(let c=0;c<512;c++)for(let f=0;f<512;f++){let h=f*a/512|0,d=c*a/512|0,u=nt(f*a/512-h,0,1),p=nt(c*a/512-d,0,1);t[f+c*512]+=ze(ze(l(h,d),l(h+1,d),u),ze(l(h,d+1),l(h+1,d+1),u),p)*ar(a/4,-.74)}}let n=(a,o)=>t[(a&511)+(o&511)*512],s=new Float32Array(512*512);for(let a=0;a<512;a+=.5)for(let o=0;o<512;o+=.5){let l=tt*2/512,c=o*l,f=a*l,h=me(6*c+2*f)+.77*$(4*c-5*f)+.37*me(10*c+7*f)+.18*$(17*c-7*f)+.15*me(23*c+11*f),d=.33*me(6*c+2*f)-.96*$(4*c-5*f)+.26*me(10*c+7*f)-.074*$(17*c-7*f)+.3*me(23*c+11*f),u=o+11.4*h+64,p=a+11.4*d+64,b=u|0,g=p|0,m=u-b,y=p-g;for(let v=0;v<2;v++)for(let x=0;x<2;x++)s[(b+v&511)+(g+x&511)*512]+=(v?m:1-m)*(x?y:1-y)}for(let a=0;a<512*512;a++)e[a*4]=Re(128+t[a]*176,0,255),e[a*4+1]=Math.min(255,s[a]*13),e[a*4+2]=Re(128+450*(n(a+1,a>>9)-n(a-1,a>>9)),0,255),e[a*4+3]=Zl()*255;let r=new qr(e,512,512);return r.wrapS=r.wrapT=gs,r.magFilter=Bn,r.minFilter=pf,r.generateMipmaps=!0,r.needsUpdate=!0,r}function $l(i){let e=new vt(new Gn(140,48,32),new dt({side:mn,uniforms:Ee,depthWrite:!1,vertexShader:ln+"void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",fragmentShader:ln+ti+`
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
 }`}));e.renderOrder=-40,e.frustumCulled=!1,i.add(e)}function An(i,e={}){let t=["ray","diver","adult","fan"].includes(i),n="#define "+i.toUpperCase()+`
`;return new dt({userData:{caster:["rock","reef","scan","sand"].includes(i)?1:["ray","fan","diver","glove","adult"].includes(i)?2:0},vertexColors:!0,side:Bt,uniforms:Ee,transparent:!!e.glass,depthWrite:!e.glass,vertexShader:n+ln+`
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
  ${Zp}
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
 }`,fragmentShader:n+ln+ti+`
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
 }`})}var fe,Re,ze,nt,tm,Zl,se,Qt,tt,$,me,nn,ar,qn,Mo,mw,Pt,Ee,ln,ti,Vt=xt(()=>{$t();$p();em();fe=(i=0,e=0,t=0)=>new G(i,e,t),Re=po.clamp,ze=po.lerp,nt=(i,e,t)=>po.smoothstep(i,e,t),tm=4698211,Zl=()=>(tm=Math.imul(tm,1664525)+1013904223>>>0)/4294967296,se=(i,e)=>ze(i,e,Zl()),Qt=i=>i[Math.floor(Zl()*i.length)],{PI:tt,sin:$,cos:me,abs:nn,pow:ar,max:qn,min:Mo,sqrt:mw,exp:Pt}=Math,Ee={escort:{value:fe()},sunDepth:{value:null},localDepth:{value:null},sunVP:{value:new pt},localVP:{value:new pt},atlas:{value:null},focus:{value:0},canyon:{value:0},time:{value:0},dark:{value:0},pulse:{value:-40},fromPos:{value:fe()},rush:{value:0},swell:{value:0},mapN:{value:null},light:{value:fe()},ratio:{value:1}};Ee.mapN.value=Jy();ln=`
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
`,ti=Qp+`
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
`});function nm(i,e,t,n){let s=34567943,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,a=Math.PI,o=Math.sin,l=Math.cos,c=2*a;function f(x){let S=[],A=[],T=[],E=[3,7,22,6][x];for(let _=0;_<E;_++){let w=_*2.39996123,O=r(),P=l(w)*.32*O,D=o(w)*.32*O,U=.43+r()*.55,k=[6,4,5,4][x],R=[25,8,4,8][x],I=S.length/3;for(let L=0;L<=k;L++){let z=L/k;for(let V=0;V<R;V++){let J=c*V/R,X=l(J),Q=o(J),W,Z,te,be,xe=0;if(x===0){be=1+.112*o(J*5+w)+.05*l(J*11-_)+.065*o(J*3-w),te=[.071,.147,.38,.46,.457,.319,.001][L]*U*be;let ue=(.092*o(J*4+w)+.064*l(6*J-_)+X*.167*o(w))*te*2.08;W=[-.31,.055,.122,.208,.23,.145,.088][L]*U+.153*_*Math.min(1,L)+ue,Z=[.075,.23,.46,.87,1,.71,.25][L]}else x===1?(te=[.073,.113,.093,.049,.036][L]*U,W=[-.05,.42,.58,.567,.326][L]*U,Z=[.13,.65,1,.71,.04][L],xe=.25*z):x===2?(te=.021*U*(1-.46*z),W=.51*z*U-.028,xe=.22*z*z+.14*z*o(2.8*z+w),Z=.31+.69*z**3):(te=[.104,.188,.224,.168,.007][L]*U*(1+.09*o(3*J+_)),W=[-.16,.061,.14,.232,.27][L]*U+.018*l(_+J*3),Z=.47+.48*z);if(S.push(P+X*te+xe*l(w)+.07*W,W,D+Q*te+xe*o(w)),A.push(Z,Z*(.49+.48*z),Z*(.35+.54*z)),L>0){let ue=I+L*R+V,Fe=I+L*R+(V+1)%R;T.push(ue-R,ue,Fe,Fe,Fe-R,ue-R)}}}}let M=new ot;return M.setAttribute("position",new Je(S,3)),M.setAttribute("color",new Je(A,3)),M.setIndex(T),M.computeVertexNormals(),M}let h=[[15117176,13003578,15110259,15183464],[15637810,12867370,16107126],[16766399,16301998,16095873,14979458],[13808225,11825474,14189617]],d=[[],[],[],[]],u=new G,p=new G,b=new G,g=new G,m=new G,y=i.attributes.position,v=i.index.array;for(let x=0;x<v.length;x+=3){if(u.fromBufferAttribute(y,v[x]),u.y<2.5||u.y>20||u.z<-228||u.x>15||u.x<-22||(p.fromBufferAttribute(y,v[x+1]).sub(u),b.fromBufferAttribute(y,v[x+2]).sub(u),g.crossVectors(p,b),g.y<15e-5))continue;let S=g.length()*.5;if(g.normalize(),g.y<.43)continue;let A=u.z>-208||u.z>-216&&u.x>-7&&u.x<3,T=.63+.24*o(u.x*3.13+u.y)+.24*l(4.36*u.z+u.y),E=S*T*(A?16.5:4.8);if(r()>E)continue;let M=r(),_=r();M+_>1&&(M=1-M,_=1-_),m.copy(u).addScaledVector(p,M).addScaledVector(b,_);let w=[0,1,2,3,3,3,2,1,3][Math.floor(r()*9)];if(!A&&d[w].length>[110,160,63,210][w]||d[w].length>[300,510,235,700][w])continue;let O=(.19+.75*r()**2)*(.54+T*.73)*(w===3?.7:1),P=h[w][Math.floor(r()*h[w].length)];d[w].push([m.x,m.y-.083*O,m.z,O,O*(.53+.77*r()),O,P,c*r(),g.z*.54,-g.x*.44])}d.forEach((x,S)=>n(e,f(S),t,x))}function im(){let i=[],e=[],t=[],{sin:n,cos:s,PI:r}=Math;function a(l,c,f,h,d,u){let p=i.length/3,b=18,g=l*2.4,m=[[-.46,.78,.061],[.17,1,.29],[.48,.97,.51],[.78,.82,.78],[.942,.93,1],[1,.825,1.24],[.982,.669,.816],[.905,.673,.427],[.671,.603,.159],[.32,.02,.016]];for(let y=0;y<m.length;y++){let[v,x,S]=m[y];for(let A=0;A<b;A++){let T=A*2*r/b,E=s(T),M=n(T),_=.115*n(6*T+g+.86*v)+.092*s(3*T+g*.35)+.045*n(8*T-2.9*v),w=1+.086*n(3*T+g)+.136*M,O=x*f*(1+_),P=u*v*(.58+.42*v);i.push(h+E*O+P*s(g),c*v*w,d+M*O+P*n(g));let D=S*(.86+_+.11*s(2.7*l));if(e.push(D,(.54+.18*s(g)+.18*v)*D,(.29+.21*v)*D),y){let U=p+y*b+A,k=p+y*b+(A+1)%b;t.push(U-b,U,k,k,k-b,U-b)}}}}for(let l=0;l<15;l++){let c=l*2.39996,f=Math.sqrt(l/15),h=f*(.582+.112*n(l*72.613)),d=(.48+.21*n(l*123.19)+.043*s(l*63.1))*(1.13-.61*f);a(l,d,.112+.05*n(16.27*l),s(c)*h,n(c)*h,.11*f)}let o=new ot;return o.setAttribute("position",new Je(i,3)),o.setAttribute("color",new Je(e,3)),o.setIndex(t),o.computeVertexNormals(),o}var sm=xt(()=>{$t()});function or(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ot,c=0;for(let f=0;f<i.length;++f){let h=i[f],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in h.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(h.morphAttributes[u])}if(e){let u;if(t)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,f),c+=u}}if(t){let f=0,h=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let p=0;p<u.count;++p)h.push(u.getX(p)+f);f+=i[d].attributes.position.count}l.setIndex(h)}for(let f in r){let h=rm(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(let f in a){let h=a[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<h;++d){let u=[];for(let b=0;b<a[f].length;++b)u.push(a[f][b][d]);let p=rm(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}return l}function rm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let a=new e(r),o=new At(a,t,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let h=l/t;for(let d=0,u=f.count;d<u;d++)for(let p=0;p<t;p++){let b=f.getComponent(d,p);o.setComponent(d+h,p,b)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}var eu=xt(()=>{$t()});function ht(i){return 5*$(i*.023)-3*$(i*.052)}function ni(i){return nt(i,297,383)*(1-nt(i,486,566))}function pn(i,e){let t=i-ht(e),n=1-nt(nn(e-274),35,70);return-2.1+$(i*.34+e*.065)*.81+me(e*.21-i*.055)*.42+2.1*me(e*.045+i*.13)+.14*$(i+e*.36)+qn(0,nn(t)-13-n*6)*.54-ni(e)*15-15*nt(e,195,211)*(1-nt(e,237,247))}function ws(i,e,t){let n=new ot;return n.setAttribute("position",new Je(i,3)),t&&n.setAttribute("color",new Je(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function ss(i,e){i.index&&(i=i.toNonIndexed()),i.deleteAttribute("uv");let t=new Float32Array(i.attributes.position.count*3),n=new Ze(e);for(let s=0;s<t.length;s+=3)n.toArray(t,s);return i.setAttribute("color",new At(t,3)),i}function hn(i,e,t,n){if(!n.length)return;let s=new Jn(e,t,n.length),r=new Xt;return n.forEach(([a,o,l,c,f,h,d,u=0,p=0,b=0],g)=>{r.position.set(a,o,l),r.scale.set(c,f,h),r.rotation.set(p,u,b),r.updateMatrix(),s.setMatrixAt(g,r.matrix),s.setColorAt(g,new Ze(d))}),s.computeBoundingSphere(),i.add(s),s}function Zy(){let t=[],n=[];for(let a=0;a<=14;a++){let o=a/14,l=2*o-1;for(let c=0;c<27;c++){let f=tt*2*c/27,d=ar(qn(.001,1-l**6),.23)*(.99+.081*me(7*f)+.039*me(12*f)+.034*me(5*f+o*7)+se(-.041,.041)),u=l+.045*me(f*2+o*4)+.06*me(f*4)+se(-.032,.032);if(t.push(d*me(f)+.093*l+.018*$(o*9),u,d*$(f)+.05*l),a>0){let p=27*a+c,b=27*a+(c+1)%27;n.push(p,b,p-27,p-27,b,b-27)}}}let s=ws(t,n),r=new Float32Array(t.length);for(let a=0;a<t.length;a+=3){let o=.81+.17*t[a+1]+se(-.05,.05);r[a]=o,r[a+1]=o,r[a+2]=o}return s.setAttribute("color",new At(r,3)),s}function $y(){let i=[],e=[],t=[];for(let n=0;n<11;n++){let s=se(.52,1.2),r=se(0,tt*2),a=se(.22,.84);for(let o=0;o<=18;o++){let l=i.length/3,c=o/18,f=ar($(tt*c),.53)*(.084+.036*me(c*30+n)),h=.05+a*c*c,d=r+c*1.3;for(let u of[-1,0,1]){i.push(h*me(d)+f*u*me(c*6)+c*.38,s*c+(u?.02*$(27*c):.03),h*$(d)+f*u*$(c*6));let p=.38+.61*c+.09*$(n);t.push(p,p*.68,p*.28)}for(let u of[l,l+1])o>0&&e.push(u-3,u,u-2,u-2,u,u+1)}}return ws(i,e,t)}function Qy(){let i=[];for(let e=0;e<12;e++){let t=se(.07,.32),n=se(-.76,.76),s=se(-.6,.6),r=se(.07,.42),a=new Ws(t,0);a.scale(1,se(.53,1.1),1).translate(n,r*.28,s),i.push(ss(a,Qt([15643505,14922102,12161637,16050609])));for(let o=0;o<3;o++){let l=se(.12,.43),c=new Mn(.028,.055,l,6,1,!0);c.rotateZ(se(-.63,.63)),c.translate(n+se(-.081,.081),r*.28+l/2,s+se(-.12,.12)),i.push(ss(c,16758128))}}return or(i)}function e_(){let i=[],e=[],t=[];for(let n=0;n<12;n++){let s=se(0,2*tt),r=se(.34,1.12),a=se(.14,.69),o=se(.023,.073),l=new Ze(Qt([8625234,2978656,10199113,4232047]));for(let c=0;c<=14;c++){let f=c/14,h=a*(.21+f*f*.97),d=i.length/3;for(let u of[-1,0,1]){let p=(.16+.83*$(f*tt)**.61)*o*u*(.92+.15*$(f*26+s))+.072*$(9*f+n)*f,b=s+f*2.5;i.push(h*me(s)+p*$(b)+.14*f*f,r*f+(u?.014*$(f*27+n):.005),h*$(s)-p*me(b));let g=(.22+.64*f)*(u?.88:1.32);t.push(l.r*g,l.g*g,l.b*g)}if(c)for(let u of[d,d+1])e.push(u-3,u-2,u,u,u-2,u+1)}}return ws(i,e,t)}function t_(){let i=[];function e(t,n,s,r,a){let o=t.clone().add(fe(r*$(n),r*me(n),se(-.18,.18)*r)),l=new Mn(s*.64,s,r,5,1,!0);l.rotateZ(-n),l.translate(...t.clone().lerp(o,.5).toArray()),i.push(ss(l,a===0?16777170:a===1?16762264:16746576)),a&&(e(o,n+se(.12,.63),s*.68,r*.84,a-1),e(o,n-se(.2,.72),s*.7,r*.73,a-1))}for(let t=-1;t<=1;t++)e(fe(),t*.86,.071,.52,4);return or(i)}function n_(){let i=[],e=[],t=[];for(let a=0;a<=10;a++){let o=a/10,l=.005+.077*ar($(tt*o),.61)*(.45+.85*o);for(let c=0;c<8;c++){let f=c*tt/4;i.push(.57*o-.257,me(f)*l+.012*o,$(f)*l*.65);let h=nt(me(f),-.26,.83),d=nn(me(f))<.09?.22:0;if(t.push(.66-.58*h+d,.78-.54*h+d,.86-.45*h+d),a){let u=a*8+c,p=a*8+(c+1)%8;e.push(u-8,u,p,p,p-8,u-8)}}}let s=ws(i,e,t).toNonIndexed(),r=[];for(let a of[-1,1]){let o=[-.21,.014,0,-.398,.114*a,0,-.347,.006,0,-.231,-.016,0,.035,.069*a,0,-.098,.124*a,0,-.051,.05*a,0];r.push(ss(ws(o,[0,1,2,0,2,3,4,5,6]),9350574)),r.push(ss(new Gn(.015,4,3).translate(.213,.022,a*.041),1254444))}return or([s,...r])}function i_(){let i=[],e=[],t=[];for(let n=0;n<106;n++){let s=n*2.39996,r=Math.sqrt((n+.5)/106);for(let a=0;a<=11;a++){let o=Math.min(a/10.35,1),l=(.33+.18*me(5.8*r)+.088*$(n*32))*o,c=r*(.062+.43*o*o),f=.0197*(1-.42*o+.56*nt(o,.71,.93))*(a===11?.09:1),h=me(s)*c+.089*$(6*o+s)*o+.15*o*o,d=$(s)*c+.052*$(s*2+5*o);for(let u=0;u<5;u++){let p=i.length/3,b=p+(u===4?-4:1);i.push(h+f*me(u*1.257),l+.155*o+.074*r+.008*me(u)+(a===11?.019:0),d+f*$(u*1.257)),t.push(.105+.87*o*o,.085+.825*o*o,.124+.96*o*o),a&&e.push(p,b,p-5,p-5,b,b-5)}}}return ws(i,e,t)}function s_(){let i=new Gn(.58,44,18,0,tt*2,0,1.85),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=Math.atan2(e.getX(n),e.getZ(n)),r=e.getY(n),a=.6-r,o=1+.038*me(13*s)*a;e.setXYZ(n,e.getX(n)*o,r*.705+.024*a*me(13*s),e.getZ(n)*o)}i.computeVertexNormals();let t=[ss(i,16762775),ss(new Ci(.558,.012,7,52).rotateX(tt/2).translate(0,-.116,0),16768624)];for(let n=0;n<2*tt;n+=tt*.4){let s=new Gn(.152,12,8).scale(.7,.88,1.46);s.translate(0,.056,.106),s.rotateY(n),t.push(ss(s,16756297))}for(let n=0;n<11;n++){let s=n*2.4,r=se(.13,.49),a=se(.8,2.9),o=[];for(let l=0;l<7;l++)o.push(fe(me(s)*r+$(s+l*1.7)*.069,-.07-a*l/6,$(s)*r+me(s+l)*.074));t.push(ss(new Xs(new xs(o),18,n%3?.008:.022,4),16754798))}return or(t)}function am(i,e){let t=Zy(),n=e_(),s=t_(),r=s_(),a=$y(),o=Qy(),l=An("reef"),c=An("reef"),f=An("rock"),h=An("sand"),d=An("jelly",{glass:!0}),u=An("fish"),p=n_(),b=[],g=r_(),m=new Kn;i.add(m),m.add(new vt(e(g.g),f)),nm(g.g,m,l,hn),hn(m,im(),c,g.clumps),hn(m,s,l,g.crabs),hn(m,a,l,g.algae),hn(m,i_(),c,[[3.83,7.49,-201.48,1.24,1.18,1.22,16770015,.11,0,.38],[3.52,7.09,-201.32,.73,.69,.74,16635830,1.61,0,.59],[4.18,7.42,-202.02,.9,1.42,1.2,16762022,.7],[3.08,8.03,-201.39,1.13,1.27,1.14,16767433,.12,0,.55],[3.46,7.95,-201.26,.88,.87,.92,15044453,.75,0,.45]]);let y=[],v=[];for(let T=0;T<330;T++){let E=se(.18,.49),M=se(-1.5,1.5),_=se(0,1);y.push([-16.4+7.6*_+se(-1,1),9.66+2.69*_*_+M*.48,-214-5*_+se(-1.6,1.6),E*1.61,E*.74,E,16776955,-.34,.19,.13+_*.46])}hn(m,p,u,y);for(let T=0;T<15;T++){let E=T/15,M=se(.38,1.18),_=se(-.92,1.25),w=se(-1.2,1.2),O=se(-3,3),P=Qt([16744014,16753247,16756857]),[D,U,k,R]=[[3.7,3.8,210,1.12],[2.58,1.45,212,.66],[5.11,6.32,212,.85],[6.87,8.65,213,.92],[4.57,7.16,216,.47],[4.2,4.27,218,.82],[7.63,10.44,217,.48],[5.78,3.3,215,.64],[6.28,5.2,220,.46],[8.44,9.53,224,.59],[7.92,6.85,226,.75],[5.19,2.88,225,.48],[8.03,10.25,229,.28],[6.37,11.45,228,.52],[7.56,1.6,229,.47]][T];v.push([D+_*.27,U+w*.27,-k+O*.36,R,R*M*.56+R*.37,R,P,T*.42,0,.22*$(13*T)])}let x=[hn(m,r,d,v)];for(let T=-60;T<=690;T+=30){let I=function(L,z,V,J){for(let X=0;X<4;X++){let Q=se(.49,1.3)*J;P.push([L+se(-.7,.7)*J,z-.2,V+se(-.7,.7)*J,Q,Q*se(.6,1.8),Q,Qt([12504178,10411690,14338219,9615767]),se(-3,3)])}se(0,1)<.57&&D.push([L,z-.08,V,J,J,J,Qt([16734259,15223617,16755795,15815275,16747317]),se(-1.4,1.4)])},E=new Kn;i.add(E),b.push({group:E,start:T});let M=[],_=[],w=[],O=[],P=[],D=[],U=[],k=[],R=[];for(let L=0;L<=38;L++)for(let z=0;z<=80;z++){let V=T+L*30/38,J=(z-40)*.93,X=pn(J,V),Q=M.length/3;M.push(J,X,-V);let W=new Ze(13222041).lerp(new Ze(4552055),.2+.77*nt(nn(J-ht(V)),3,23));W.multiplyScalar(se(.88,1.06)),_.push(W.r,W.g,W.b),z&&L&&w.push(Q-82,Q-81,Q,Q-82,Q,Q-1)}E.add(new vt(ws(M,w,_),h));for(let L of[-1,1]){for(let z=0;z<36;z++){let V=T+se(0,30),J=ht(V)+L*se(6.2,22),X=pn(J,V),Q=se(.3,1.66);O.push([J,X-.22,-V,Q*1.35,Q*.85,Q,Qt(cr),se(0,6)]),z%2===0&&I(J,X+Q*.6,-V,Q),z%5===0&&R.push([J,X+Q*.68,-V,Q*1.14,Q*1.59,Q,Qt([16738605,16766590,11354147]),se(-2,2)])}for(let z=0;z<22;z++){let V=T+se(0,30),J=24+3.8*$(V*.065)+2*se(-1,1),X=ht(V)+L*(J+se(1,8)),Q=pn(X,V)-1,W=se(2,12)+($(V*.106)+1)*3+ni(V)*13,Z=se(3,7);W*=.74+.79*nt(V,128,214),O.push([X,Q,-V,Z,W,Z*1.37,Qt(cr),se(-.9,.9),se(-.17,.17),se(-.09,.09)]),z%2===0&&I(X-Z*.5*L,Q+W*.76,-V,1.7)}for(let z=0;z<10;z++){let V=T+se(0,30),J=ht(V)+L*se(8,18),X=pn(J,V);P.push([J,X-.3,-V,1.75,se(1,3)+(V>88&&V<155?se(5,12):0),2,15335369,se(-3,3)])}}if(T===0||T===-30)for(let L=0;L<23;L++){let z=T===0?se(0,25):se(-8,0),V=Qt([-1,1])*se(3.6,10);I(V,pn(V,z),-z,se(1,2.75))}if(T>=180&&T<=300){for(let L=0;L<36;L++){let z=T+se(0,30),V=Qt([-1,1]),J=ht(z)+V*se(20.6,25.3),X=se(1.2,2.95),Q=se(7,23)+(V===-1?-3:9);if(O.push([J,-3,-z,X,Q,X*1.65,Qt(cr),se(0,3),se(-.04,.04),se(-.065,.065)]),L%4===0&&z>232){let W=se(4,13);O.push([J-V*X,W,-z,X*1.45,.62,X*1.52,7762805,se(0,2)]),R.push([J-V*X*1.51,W+.44,-z,2.8,1.8,2.15,16089904,se(0,2)]),L%8===0&&D.push([J-V*X,W+.35,-z,1.5,1.65,1.5,14243621,se(-1.5,1.5)])}}for(let L=0;L<23;L++){let z=T+se(0,30);if(z<236||z>302)continue;let V=ht(z)+se(-2.38,2.28),J=se(1.6,3.3),X=se(14,28);O.push([V,-1,-z,J,X,J*1.28,Qt(cr),se(0,3),.05,.027]),R.push([V,X-1.22,-z,2,2.2,1.4,16420910,se(-1.45,1.45)])}}if(T>=210&&T<=300)for(let L=0;L<7;L++){let z=T+se(0,30),V=ht(z)+se(-2,2);z>229&&z<302&&O.push([V,-4,-z,se(3.45,4.61),se(21,35),5.22,Qt(cr),se(0,2)])}if(T===240||T===270){let L=T===210?228:T+12,z=ht(L)-11;for(let V=0;V<=14;V++){let J=V*tt/14;O.push([z+9.7*me(J),7+13.4*$(J),-L,2.72,2.68,3.48,Qt(cr),se(0,3)])}}if(T>=210&&T<570)for(let L=0;L<17;L++){let z=T+se(0,30),V=se(.32,1.18);U.push([ht(z)+(T<330?se(6.4,18):se(-21,21)),se(1,17)-ni(z)*10,-z,V,V,V,Qt(T<346?[16742686,16752699]:[16746551,16772778,13198591,16755543])])}if(T>=-30&&T<205)for(let L=0;L<9;L++){let z=T+se(0,30),V=ht(z)+Qt([-1,1])*se(6,16),J=pn(V,z),X=se(.7,1.81);k.push([V,J-.1,-z,X,X*se(1.3,3.35),X,14989146,se(0,5)])}if(T===0||T===-30)for(let L=0;L<10;L++){let z=Qt([-1,1])*se(8,11.3),V=se(-3,6),J=se(1.13,2.65),X=pn(z,V);O.push([z,X-.5,-V,1.35,J,1.71,7633538,se(0,6)]),R.push([z,X+J-.65,-V,2.1,1.6,1.5,15243605,se(0,3)]),D.push([z,X+J-.98,-V,J*.63,.87*J,J*.63,16269843,se(-1,1)])}T===210&&(U=U.filter(L=>L[2]<-232||L[0]>10)),hn(E,a,c,k),hn(E,o,c,R),hn(E,t,f,O),hn(E,n,c,P),hn(E,s,l,D),U.length&&x.push(hn(E,r,d,U));for(let L=0;L<3*378;L++)se(0,1)}let S=[];for(let T=0;T<11;T++){let E=.438+.136*$(3*T);S.push([.29*T,.202*$(2.65*T),-.53*me(T*7),E,E*.91,E,15727359,.16*$(3.4*T),0,.21+.19*me(T*4.6)])}let A=hn(i,p,u,S);return A.visible=!1,{jell:r,jm:d,jellies:x,neighbours:A,step(T,E){m.visible=T>113&&T<252;for(let{group:M,start:_}of b)M.visible=_<T+116&&_>T-92},island(T){let E=[],M=[],_=[],w=[],O=[];for(let P=0;P<125;P++){let D=se(-.94,.94),U=se(-.51,.71),k=Pt(-D*D*2.6-U*U*2.4),R=se(.18,.55)*k,I=se(.091,.19),L=.113+k*.23;E.push([D,L,U,I,R,I,Qt(cr),se(0,3)]);let z=se(.06,.134);_.push([D,L+R*.7,U,z,z*1.8,z,16768129,se(0,2)]),P%3===0&&O.push([D,L+R*.66,U,z,z*se(1.5,3.4),z,16432718,se(0,6)]),P%4===0&&w.push([D,L+R*.88,U,z,z*2,z,16749358,se(0,2)]),P%4===0&&M.push([D,L+R*.85,U,z,z,z,16750937,se(0,3)])}for(let P=0;P<19;P++){let D=P*tt/18,U=.22+.239*me(D),k=.54+.304*$(D),R=-.333+.045*$(D*2),I=.086+.018*$(13*D);E.push([U,k,R,I,I*1.23,I*1.18,9146755,.4*D]),P%3===1&&M.push([U,k+I*.51,R,.058,.071,.064,15827250,D*1.16]),w.push([U,k+I*.75,R,.079,.105,.078,16759651,D])}for(let P=0;P<37;P++){let D=.54*$(7.176*P),U=-.43+.147*me(P*2.47),k=.172+.242*Pt(-D*D*2.6-U*U*2.4),R=.044+.031*$(P*4.21)**2;O.push([D,k,U,R,.113+.174*$(P*4)**2,R,16762441,2.73*P]),P%4===0&&M.push([D,k+.034,U,.104,.128,.082,16740138,1.23*P])}hn(T,a,c,O),hn(T,o,c,w),hn(T,t,f,E),hn(T,s,l,M),hn(T,n,c,_)}}}function r_(){let i=[],e=[],t=[];function n(h,d,u,p,b,g,m,y){let S=i.length/3,A=Math.floor((h*312.83+d*59.7+u*54.3)*9997)>>>0,T=()=>(A=Math.imul(1664525,A)+1013904223>>>0)/4294967296,E=T()*3.14,M=.63+T()*.44,_=Math.floor(T()*3+5),w=2*tt/_,O=.12*T()+.035,P=.28*T()-.14;for(let D=0;D<=29;D++){let U=D>23,k=D<23?-b*ar(1-D/23,1.81)-p*.48:p*[-.48,-.22,-.112,-.064,-.031,-.012,0][D-29+6],R=1-.108*ar(nn($(k*1.29+E)),11),I=D<=23?1:[.991,.978,.933,.862,.514,3e-4][D-29+5];for(let L=0;L<36;L++){let z=2*tt*L/36,V=me(z),J=$(z),X=Math.cos(w*.5)/Math.cos((z+E)%w-w*.5),Q=T()-.5,W=.043*$(k*2.3+E+V)+.047*me(7*z+E)+.066*Q+.068*me(11*z+.1*k+E)+.053*me(3*z-.81*k+E),Z=X*(1.07+W)*R*I,te=h+p*V*Z-m*k/b-.046*p*$(k*.72+E),be=u+g*J*Z-y*k/b+.08*p*me(E+k*.64),xe=d+k+p*(O*V+P*J+.097*Q+.065*$(z*4+E))*I;i.push(te,xe,be);let ue=M*(.61+U*.31+.13*J-.224*me(11*z+.1*k+E)+.24*Q);if(t.push(.18*ue,.24*ue,.28*ue),D){let Fe=S+36*D+L,ke=S+36*D+(L+1)%36;e.push(Fe,ke,Fe-36,Fe-36,ke,ke-36)}}}for(let D=0;D<420;D++)se(0,1)}let s=[],r=[],a=[];function o(h,d,u,p,b,g=32){n(h,d-.2,-u,p*.98,g,p,1.1,0);for(let m=0;m<b;m++){let y=tt*2*m/b,v=p*se(.69,1.08),x=h+me(y)*v,S=-u+$(y)*v,A=d+se(-3.9,.63),T=p*se(.138,.324);if(n(x,A,S,T,g,T*1.38,se(-1.8,1.8),1.9),m%3===0&&s.push([x,A-.15,S,T*.84,T*.56,T*.83,Qt([16751688,15717284,15111014]),y]),m%4===0){let E=se(.29,.84);r.push([x,A-.12,S,E,E,E,Qt([16733979,16756040,11355169]),y])}m%6===0&&a.push([x,A-.14,S,.52,1,.5,12022326,y])}}o(-.8,13.86,216.4,2.62,23),o(-2.54,12.05,214.2,2.72,18),o(.1,22.4,222,3.34,22),o(.9,12.5,224,3,14),o(-5.2,21,229,2.2,10),o(-20.6,17,219,2.41,14),o(-17.3,9.6,215.5,3.31,17),o(-21,27,224,4,10),o(-13,5.8,214,2.56,13),o(-13.9,5.5,220,3.33,17),o(-11.5,6.28,211,3.53,16),o(-10,2.12,204,2.46,16),o(-4.8,5.52,205,2,17),o(-1.6,3.81,202,1.21,11),o(5.73,6.46,203,1.28,14),o(9.63,9.16,205,1.45,14),o(11.8,14.8,207,1.49,14),o(12.5,20.95,210,1.84,19),o(17.2,24,219,3.28,17),o(14.64,17.76,223,1.67,14);for(let h=0;h<19;h++){let d=tt*h/18,u=-13.35+8*me(d),p=10.3+9.76*$(d);n(u,25,-223,1.65,26-p,se(2.3,3.6),-.2,se(.1,.6))}for(let h=0;h<24;h++){let d=tt*h/23,u=-13.35+8.26*me(d),p=10.6+9.75*$(d);n(u,24,-225,1.84,24-p,se(2.3,4.3),-.2,se(-.2,.1))}for(let h=0;h<13;h++){let d=h/13*tt*2,u=me(d),p=$(d),b=7.46+.57*u-.36*p,g=4.52+.69*u,m=-201.87+.69*p;n(g,b,m,.26,21,.46,.19,.3),s.push([g,b-.046,m,.36,.49,.39,h%2?14453329:15576916,d])}n(4.52,7.86,-201.87,.688,21,.92,.19,.3);for(let h=0;h<14;h++){let d=-4.21+.22*h,u=-212.22+.52*me(h*.64),p=11.43+1.3*h/14;n(d,p,u,.39,16,.55,.39,.41),s.push([d,p,u,.48,.45,.36,h%3?14654546:15109464,h*.81])}for(let h=0;h<23;h++){let d=h/22,u=2.45+2.57*d,p=6.84+2.84*d+.16*$(h*4.7),b=-201.43+.46*$(3.7*h);n(u,p,b,.42,22,.49,.04,.18),s.push([u,p-.082,b,.48,.63,.72,h%2?14589002:15969411,h*.56])}let l=119,c=37,f=i.length/3;for(let h=0;h<=l;h++){let d=-.25+3.67*h/l,u=me(d),p=$(d);for(let b=0;b<=c;b++){let g=b/c,m=2*tt*g,y=.026*$(23*d+1.82*$(m))+.052*me(13*d-.35*m)+.079*$(5*d+2.1)+.033*$(77*d+11*m),x=1.82*(.95+me(m)+y)+.071*$(73*d+4*m),S=-12.56+(6.11+x)*u+.15*$(3*d+p*m),A=10.12+(5.34+x*1.45)*p+.28*u+.12*$(9*d),T=-217.72+(3.56+.48*$(7*d)+y)*$(m)+.63*$(2*d);i.push(S,A,T);let E=.68+.22*$(4*d+m)+.86*y;t.push(E*.16,E*.205,E*.23);let M=f+h*(c+1)+b;h&&b&&e.push(M-c-2,M-1,M,M-c-2,M,M-c-1)}}return{g:ws(i,e,t),clumps:s,crabs:r,algae:a}}var cr,la=xt(()=>{$t();sm();eu();Vt();cr=[4545378,3492956,4547177,6322811,3754835,6586753]});function lm(i){let e=[],t=[],n=[],s=[],r=i===1||i===4,a=[.127,.278,.165,.146,.225][i],o=r?.082:.091;function l(h,d,u,p){let b=e.length/3;for(let g=0;g<=h;g++)for(let m=0;m<=d;m++){let y=g/h,v=m/d,[x,S,A]=p(y,v);if(e.push(x,S,A),n.push(y,v),t.push(u,i,a),g&&m){let T=b+g*(d+1)+m;s.push(T-d-2,T-d-1,T,T-d-2,T,T-1)}}}let c=h=>tu(cm(1e-4,sn(Fi*h)),r?.86:.7)*(.73+.52*h)+.13*(1-h);l(20,12,0,(h,d)=>{let u=2*Fi*d,p=c(h),b=Ss(u);return[-.321+.806*h,a*b*p*(b>0?1.06:.91)+.012*sn(5*h),o*sn(u)*p]});for(let h of[-1,1]){l(6,5,1,(g,m)=>[-.286-g*(.119+(r?.095:.155)*m),h*(.008+.019*m+g*(.009+.139*m+(r?.046:.026)*sn(m*Fi))),.006*sn(m*Fi)]),l(10,4,2,(g,m)=>{let y=.17+.55*g,v=tu(sn(g*Fi),.71),x=i===4&&h>0?.52*tu(sn(g*Fi),4):0;return[-.32+.806*y-m*(.108+x),h*(.81*c(y)*a+(.09+x*.49)*v*m),.008*sn(m*Fi)]}),l(6,4,3,(g,m)=>[.174-g*(.185+.052*m),-.016-g*(.016+.091*m),h*(o*.73+.117*g+.019*sn(g*Fi))]);let d=.832,u=.806*d-.32,p=.24*a+.008,b=o*c(d)*.925;for(let g=0;g<3;g++){let m=(i===3?.055:.039)*[1,.77,.5][g];l(3,10,4+g,(y,v)=>[u+m*Ss(2*Fi*v)*y,p+m*sn(2*Fi*v)*y,h*(b+.004*g+.017*(1-y*y)+g*.005*y*y)])}}let f=new ot;for(let[h,d,u]of[["position",e,3],["color",t,3],["uv",n,2]])f.setAttribute(h,new Je(d,u));return f.setIndex(s),f.computeVertexNormals(),f}function hm(){return new dt({uniforms:Ee,side:Bt,vertexColors:!0,vertexShader:ln+`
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
 }`,fragmentShader:ln+ti+`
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
 }`})}function fm(i,e,t){let n=860311,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],a=hm(),o=Array.from({length:5},(E,M)=>{let _=new Jn(lm(M),a,650);return _.frustumCulled=!1,_.count=0,_.instanceMatrix.setUsage(ei),i.add(_),_}),l=(E,M,_,w,O,P,D,U,k=1)=>{let R={type:E,s:M,x:ht(M)+_,y:w,rx:P,rz:D,size:U,dir:k,phase:s()*6.28,fish:[]};for(let I=0;I<O;I++){let L=s()-.5;R.fish.push({seed:s()*6.283,along:L*(O>40?1.7:1.32),u:(s()-.5)*(.83+U*2),v:(s()-.5)*(.49+U*2.12),w:s(),len:U*(.65+s()*.56),scale:0,point:fe(),last:fe(),change:fe(),yaw:0,angle:0,active:!1})}r.push(R)};l(1,6,1.5,4.64,12,3.9,1.73,.48),l(0,12,-.8,6.2,77,6.4,2.08,.38,-1),l(4,21,-1.8,4.45,8,4.34,1.8,.66,1),l(2,37,2.36,6.3,24,3.2,2.56,.63),l(0,46,0,8.7,123,7,2.7,.36,1);for(let E of[53,74,99,125,147,168]){let M=E%2===0?1:-1;l(E===74||E===125?4:1,E,M*3.19,4.1+sn(E)*1.14,13,2.9,2.53,.54,M),l(2,E+5,-M*2,6.83+1.54*Ss(E),26,4.6,3.2,.53,-M)}l(0,158,1,10,146,7.84,3.5,.335),l(0,184,-.6,8.92,68,6.56,3.78,.42,-1),l(2,210,-6.73,10.17,31,3.6,1.15,.426);for(let E of[224,248,266,285,299])l(0,E,-10.87,11.92,76,2.38,5.28,.375,-1),l(4,E+3,-11.75,9.34,7,1.74,2.69,.63),l(2,E-1,10.45,6.98,12,1.87,3.5,.46,1);l(0,319,0,5.41,120,7,2.7,.454,-1),l(0,340,-1,1.9,84,6,3,.36);for(let E of[355,378,402,423,444,466,489,508]){let M=ni(E);l(3,E,6*sn(E*.19),3.2-11.7*M+2.3*Ss(E*.37),22,4.8,3.2,.59,E%2?1:-1),l(3,E+6,-5*sn(E*.28),5.4-10.36*M,12,4.4,2.7,.37,-1)}for(let E of[526,548,567,588,605])l(2,E+8,-2,5+2*Ss(E),26,5.3,1.71,.73,1),l(0,E,1.7,7+3.1*sn(E),106,7.3,3.55,.41,-1),l(4,E-2,4,5,10,2.9,1.25,.57);let c=new Xt,f=fe(),h=fe(),d=fe(),u=new Ze,p=fe(),b=new Uint16Array(5);function g(E,M,_,w){d.subVectors(E,M);let O=d.length();O<_&&O>.001&&E.addScaledVector(d,(_-O)*w/O)}function m(E,M){for(let _=0;_<3;_++){let w=e.range(E);if(w>=M)break;e.normal(E,h),h.lengthSq()<.1&&h.set(0,1,0),E.addScaledVector(h,M-w+.035)}return e.range(E)>.46}let y=fe(),v=fe();function x(E,M,_,w){let O=Re(v.subVectors(E,M).dot(y)/Math.max(.01,y.lengthSq()),0,1.11);v.copy(M).addScaledVector(y,O),g(E,v,w,1.1)}let S=(E,M)=>Math.atan2(sn(M-E),Ss(M-E)),A=new Map,T=[fe(),fe(),fe(),fe(),fe()];return function(M,_,w,O,P,D){b.fill(0),A.clear();for(let R of o)R.count=0;let U=O.position,k=-U.z;y.subVectors(U,w.position);for(let R=0;R<5;R++)T[R].set(R-2,0,(R-2)**2*.12).applyQuaternion(P.quaternion).add(P.position);for(let R of r){let{type:I,rx:L,rz:z,x:V,y:J,s:X,phase:Q,size:W,dir:Z}=R;if(X<k-18||X>k+58){R.active=!1;continue}let te=o[I],xe=Q+M*(I===0?1.68:I===3?.69:1.09)*Z/cm(L,z);for(let ue of R.fish){if(te.count>=650)break;let Fe=xe+ue.along+.031*sn(M*1.37+ue.seed),ke=Ss(Fe),B=sn(Fe),ne=ue.point,ae=ue.len,le=J+.91*sn(1.66*Fe+Q)+ue.v+.104*sn(ue.seed+M*1.34);I===0&&(le+=.45*sn(3.3*Fe+M*.36)),f.set(V+(L+ue.u)*ke,le,-X+(z+ue.u)*B);let ce=.42+ae*.58,ve=f.distanceTo(Ee.fromPos.value)-(M-Ee.pulse.value)*16,ee=ve<0&&ve>-26?(1+ve/26)**2:0;if(f.y+=ee*(ue.v>0?1:-1)*(.64+.67*ue.w),g(f,U,3.06,1.13),x(f,w.position,U,2.18),g(f,w.position,2.2,1.19),P.visible)for(let Ne of T)g(f,Ne,1.33,1.09);let pe=m(f,ce),Xe=Math.round(f.x*2)+256*Math.round(f.y*2)+65536*Math.round(f.z*2),We=A.get(Xe);if(We&&g(f,We,.41*ae,.93),A.set(Xe,ne),(!R.active||!ue.active)&&(ne.copy(f),ue.yaw=Math.atan2(-z*ke*Z,-L*B*Z),ue.angle=0,ue.scale=0,ue.active=!0),ue.last.copy(ne),ne.lerp(f,1-Math.exp(-_*(5+8*ee))),g(ne,U,1.69,1),g(ne,w.position,1.91,1),x(ne,w.position,U,1.67),P.visible)for(let Ne of T)g(ne,Ne,1.02,1);let C=m(ne,ce),K=w.position.distanceTo(ne),oe=D.visible?ne.distanceTo(D.position):100,he=(1-Ee.focus.value*(1-nt(3.24,5.83,K)))*nt(oe,19,27)*(1-nt(K,34,50))*nt(K,1.26,2.02);if(ue.scale=ze(ue.scale,pe?he:0,1-Math.exp(-_*6.4)),!C||ue.scale<.045||he<.04)continue;let Le=ue.change.subVectors(ne,ue.last);Le.lengthSq()>1e-6&&(ue.yaw+=Re(S(ue.yaw,Math.atan2(-Le.z,Le.x)),-_*4.4,_*4.4),ue.angle=ze(ue.angle,Re(Math.atan2(Le.y,Math.hypot(Le.x,Le.z)),-.68,.68),1-Math.exp(-_*5.3))),c.position.copy(ne),c.rotation.set(.13*Ss(ue.seed+M*2),ue.yaw,ue.angle,"YZX"),c.scale.setScalar(ae*a_(ue.scale,he)),c.updateMatrix();let Se=te.count++;te.setMatrixAt(Se,c.matrix),te.setColorAt(Se,u.setRGB(ue.seed,ue.w,ee)),I===3&&K<18&&t.cloud.add(ne.x,ne.y,ne.z,1.32*ae,.22+.31*ee,.19,.84,.98),K<15&&K>2&&ue.scale>.46&&(p.copy(ne).project(w),om(p.x)<.91&&om(p.y)<.89&&p.z<1&&e.sweep(w.position,ne,.21)>.99&&b[I]++)}R.active=!0}for(let R of o)R.visible=R.count>0,R.visible&&(R.instanceMatrix.needsUpdate=!0,R.instanceColor.needsUpdate=!0);return b}}function um(i){if(wo)return wo;let e=414,t=230,n=new _n(e,t),s=i.getRenderTarget(),r=new Ze,a=i.getClearAlpha();i.getClearColor(r);let o=new dn(23,e/t,.1,10),l=new Qi,c=hm();o.position.set(.33,.067,1.74),o.lookAt(0,0,0);let f=[Ee.dark,Ee.canyon,Ee.time,Ee.focus],h=f.map(p=>p.value);f.forEach(p=>p.value=0);let d=document.createElement("canvas");d.width=e,d.height=t;let u=d.getContext("2d");wo=[];try{i.setRenderTarget(n),i.setClearColor(0,0);for(let p=0;p<5;p++){let b=lm(p),g=new Jn(b,c,1);g.setColorAt(0,new Ze(.917,.58,0)),g.setMatrixAt(0,new pt().makeTranslation(0,p===4?-.059:0,0)),l.add(g),i.setRenderTarget(n),i.clear(),i.render(l,o);let m=new Uint8Array(e*t*4);i.readRenderTargetPixels(n,0,0,e,t,m),u.putImageData(new ImageData(new Uint8ClampedArray(m.buffer),e,t),0,0),wo.push(d.toDataURL()),l.remove(g),g.dispose(),b.dispose()}}finally{i.setRenderTarget(s),i.setClearColor(r,a),f.forEach((p,b)=>p.value=h[b]),n.dispose(),c.dispose()}return wo}var sn,Ss,Fi,tu,om,cm,a_,Pw,wo,nu=xt(()=>{$t();Vt();la();({sin:sn,cos:Ss,PI:Fi,pow:tu,abs:om,max:cm,min:a_,sqrt:Pw}=Math)});function eh(i){let e=i+".sightings",t=new Map,n=[0,0,0,0,0],s=0,r=-1;try{for(let[a,o]of JSON.parse(localStorage.getItem(e)||"[]"))Number.isInteger(a)&&Ql[a]&&Number.isFinite(o)&&t.set(a,o)}catch{}return{get count(){return t.size},get last(){return r},reset(){n.fill(0),s=0,r=-1,iu("noticed").hidden=!0},log(a,o,l,c,f){let h=a.sightings;for(let d=0;d<Ql.length;d++)if(!t.has(d)&&(n[d]=!f&&h[d]>1?n[d]+l:0,!(n[d]<.32))){t.set(d,c);try{localStorage.setItem(e,JSON.stringify([...t]))}catch{}o>s&&(r=d,s=o+3.4,iu("noticed").textContent="\u56FE\u9274\u6536\u5F55\u3000\xB7\u3000"+Ql[d][0])}iu("noticed").hidden=o>=s||f},show(a){let o=um(a);return Ql.map(([l,c,f],h)=>t.has(h)?'<article class="plate"><img alt="'+l+'" src="'+o[h]+'"><div><b>'+l+"</b><small>"+c+"\u3000\xB7\u3000\u9996\u6B21\u89C1\u4E8E "+t.get(h).toFixed(1)+" m</small><p>"+f+"</p></div></article>":'<article class="empty"><b>0'+(h+1)+"\u3000"+c+"</b><p>\u8FD8\u6CA1\u6709\u89C2\u5BDF\u5230\u8FD9\u91CC\u7684\u9C7C\u7FA4\u3002</p></article>").join("")}}}var Ql,iu,su=xt(()=>{nu();Ql=[["\u9010\u6D6A\u94F6\u68AD","\u65E5\u7167\u6D45\u6D77\u3001\u94F6\u9C7C\u62F1","\u9C7C\u7FA4\u8F6C\u8EAB\u7684\u4E00\u77AC\u95F4\uFF0C\u94F6\u5149\u4ECE\u961F\u9996\u4F20\u5230\u961F\u5C3E\u3002\u5CA9\u62F1\u5916\u7684\u6025\u6D41\u6B63\u597D\u80FD\u628A\u5B83\u4EEC\u9001\u53BB\u5317\u8FB9\u7684\u4EA7\u5375\u573A\u3002"],["\u53CC\u5E26\u8776\u9C7C","\u56DE\u65CB\u6E7E\u7901\u4E1B","\u5C3E\u5DF4\u524D\u9762\u4E5F\u6709\u4E00\u53EA\u201C\u773C\u775B\u201D\u3002\u8FFD\u5B83\u7684\u9C7C\u5E38\u5E38\u51B2\u9519\u4E86\u65B9\u5411\u3002\u5B83\u53EA\u5F80\u73CA\u745A\u91CC\u4E00\u94BB\uFF0C\u5C31\u4E0D\u89C1\u4E86\u3002"],["\u91D1\u7EBF\u9CB9","\u91D1\u85FB\u6797\u3001\u6696\u6D41\u5165\u53E3","\u9633\u5149\u4E00\u504F\uFF0C\u84DD\u80CC\u5C31\u6697\u4E0B\u6765\uFF0C\u53EA\u6709\u8EAB\u4FA7\u7684\u91D1\u7EBF\u8FD8\u5728\u3002\u5E7C\u9CD0\u6BCF\u6B21\u9760\u8FD1\uFF0C\u5B83\u4EEC\u90FD\u4F1A\u7ED9\u4E24\u7247\u957F\u9CCD\u8BA9\u8DEF\u3002"],["\u661F\u706F\u9C7C","\u65E0\u5149\u6D77\u6C9F","\u53D1\u51FA\u4E24\u58F0\u77ED\u9E23\uFF0C\u7B49\u90A3\u5708\u6D9F\u6F2A\u62B5\u8FBE\u3002\u5B83\u4EEC\u8179\u4FA7\u7684\u5C0F\u706F\u4F1A\u4ECE\u8FD1\u5230\u8FDC\u4EAE\u8D77\u6765\uFF0C\u66FF\u5F7C\u6B64\u62A5\u51FA\u4F4D\u7F6E\u3002"],["\u767D\u5E06\u7FBD\u9C7C","\u7901\u77F3\u80CC\u6D41\u9762\u3001\u94F6\u9C7C\u62F1","\u7EC6\u957F\u7684\u80CC\u9CCD\u50CF\u4E00\u9762\u767D\u5E06\u3002\u77F3\u62F1\u4E0B\u7684\u6C34\u6D41\u5F88\u6025\uFF0C\u5B83\u4EEC\u6CBF\u7740\u5CA9\u58C1\u80CC\u9762\u7684\u56DE\u6D41\uFF0C\u6162\u6162\u6E38\u56DE\u539F\u5730\u3002"]],iu=i=>document.getElementById(i)});function dm(i,e,t){let n=[],s=fe(),r=fe(),a=fe(),o=fe(),l=fe(),c=fe();for(let p of i){p.instanceMatrix.setUsage(ei),p.frustumCulled=!1;for(let b=0;b<p.count;b++){let g=new pt;p.getMatrixAt(b,g);let m=fe().setFromMatrixPosition(g),y=fe().setFromMatrixScale(g);n.push({mesh:p,i:b,m:g,rest:m,pos:m.clone(),radius:y.x,height:y.y})}}let f=e.map((p,b)=>({mesh:p,i:b,rest:fe(),radius:2.21,height:2.3,pos:fe()}));function h(){for(let p of f)p.rest.copy(p.mesh.position),p.rest.x+=p.i===1?3.65:-3.65,p.rest.y+=1.38,p.pos.copy(p.rest);for(let p of n)p.pos.copy(p.rest)}function d(p,b,g,m,y){r.subVectors(p,b),r.y-=Re(r.y,0,m);let v=r.length();v<g&&(v<.19&&r.set(y,.03,0),r.y*=.52,r.normalize(),p.addScaledVector(r,g-v+.033))}function u(p,b,g,m,y,v){s.subVectors(m,g.position);for(let x of[n,f])for(let S of x){let{mesh:A,i:T,m:E,rest:M,pos:_,radius:w,height:O}=S;if((!E?!A.visible:!A.parent.visible)||Math.abs(M.z-m.z)>58)continue;let D=p*2.1+M.x+M.y;c.copy(M),c.y+=.59*Math.sin(D*.53)-.35*Math.cos(.39*D),c.x+=.44*Math.sin(D*.44+.6*M.x),c.z+=.31*Math.cos(D*.376+M.y);let U=T%2?-1:1,k=.72*w,R=Re(r.subVectors(c,g.position).dot(s)/Math.max(.1,s.lengthSq()),0,1.2);a.copy(g.position).addScaledVector(s,R);for(let I of[c,_]){I===_&&_.lerp(c,1-Math.exp(-b*3.46));let L=I===_?1.32:2.29;if(d(I,a,k+L,O*2.17,U),d(I,m,k+L,O*2.17,U),d(I,g.position,k+L,O*2.17,U),y.visible)for(let z=-1;z<=1;z++)l.set(z*1.73,.12,.28).applyQuaternion(y.quaternion).add(y.position),d(I,l,k+L*.77,O*1.76,U);for(let z=0;z<4;z++){let V=t.range(I);if(V>=k+.35)break;t.normal(I,o),o.lengthSq()<.14&&o.set(0,1,0),I.addScaledVector(o,k+.37-V)}}if(E){if(E.setPosition(_),A.setMatrixAt(T,E),_.distanceTo(m)<31){let I=Ee.dark.value>.6?.12:.199;v.cloud.add(_.x,_.y,_.z,w*3.74,I+.046*Math.sin(D),1,.415,.176)}}else{A.position.copy(_);let I=Math.abs(_.distanceTo(Ee.fromPos.value)-(p-Ee.pulse.value)*16);v.cloud.add(_.x,_.y,_.z,8,.38+.54*Math.exp(-I*.36),1,.41,.16)}}for(let x of i)x.parent.visible&&(x.instanceMatrix.needsUpdate=!0)}return{reset:h,update:u}}var pm=xt(()=>{$t();Vt()});function ru(){let i=[],e=[],t=[];function n(r,a,o){let l=i.length/3;for(let c=0;c<=r;c++)for(let f=0;f<=a;f++){let h=c/r,d=f/a;i.push(...o(h,d*2-1)),t.push(h,d),c&&f&&e.push(l-a-2,l-a-1,l,l-a-2,l,l-1),l++}}function s(){let r=new ot;return r.setAttribute("position",new Je(i,3)),r.setAttribute("uv",new Je(t,2)),r.setIndex(e),r.computeVertexNormals(),r}return{grid:n,finish:s}}function o_(){let{grid:i,finish:e}=ru();for(let t=0;t<4;t++){let r=function(a){let o=.21+.79*a;return fe(o*en(n)+.17*wt(a*5.7+n),a*s,o*wt(n)+.16*wt(a*6.8+n*.5))},n=t*2.399+1.8,s=3.61+.69*wt(12.3*t+1);i(23,5,(a,o)=>{let l=r(a),c=.028*(1.1-a*.74);return[l.x+en(o*ki)*c,l.y,l.z+wt(o*ki)*c]});for(let a=0;a<11;a++){let o=r(.074+a*.091),l=n+2.405*a,c=.96+.32*en(7*a+t),f=.108+.047*en(14*a+2*t);i(11,3,(h,d)=>{let u=l+.63*h+wt(h*4.7+t)*.27,p=h*c*(.73-.42*h+.11*wt(h*5+a)),b=f*(.042+th(wt(ki*h),.62))*(1+.26*wt(h*25+n))*d,g=h*3.6+n+a,m=b*en(g)+.064*h*wt(h*7+a);return[o.x+p*en(u)-m*wt(u),o.y+c*h*(.92-.14*en(h*4.8+t))+.031*wt(7*h+t)+b*wt(g),o.z+p*wt(u)+m*en(u)]})}}return e()}function c_(){let{grid:i,finish:e}=ru();for(let t=0;t<32;t++){let n=t*2.399,s=Math.sqrt(t/32),r=.33+.48*(.5+.5*wt(t*16.21));i(8,5,(a,o)=>{let l=s*(.31+.315*a*a),c=(.022+.014*en(n))*(.94-.54*a+1.14*nt(a,.72,.9))*(a===1?.04:1);return[l*en(n)+c*en(ki*o)+.21*a*a,r*a+.042*en(a*4+t),l*wt(n)+c*wt(ki*o)]})}return e()}function mm(i){return new dt({uniforms:Ee,side:Bt,vertexShader:ln+`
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
   }`,fragmentShader:ln+ti+`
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
   }`,defines:{UNDERGROWTH:i?1:0}})}function l_(){let{grid:i,finish:e}=ru(),t=[];for(let r=0;r<8;r++){let a=r*2.399,o=r?.84+.37*wt(r*1.76):0,l=r===0?4.88:1.2+2.38*(.54+.45*en(7.9*r)),c=r===0?.69:.26+.18*(.5+.5*en(a)),f=h=>[en(a)*o+.15*h*h*wt(a),l*h,wt(a)*o+.21*h*h];t.push(f(1)),i(21,18,(h,d)=>{let u=Math.round(h*21),p=u<18?u/18:[.999,1.024,.996,.54][u-18],[b,g,m]=f(p),v=(u<18?1.64-.89*p+.33*th(wt(p*13+a),6):[.76,.59,.392,.255][u-18])*c*(1+.131*wt(ki*7*d+3*p)+.117*en(4*ki*d-1.42*p)+.081*wt(13*d+38*p));return[b+v*en(ki*d),g+.122*wt(11*d+a)+.067*en(18*d+4*p),m+v*wt(ki*d)]})}let n=e(),s=[];for(let r=0;r<n.attributes.position.count;r++){let a=n.attributes.uv.getX(r),o=.094+.048*wt(24*a)+.073*th(wt(a*26),12);s.push(o,o*1.16,o*1.23)}return n.setAttribute("color",new Je(s,3)),{geo:n,lips:t}}function gm(i){let{geo:e,lips:t}=l_(),n=An("rock"),s=o_(),r=mm(0),a=c_(),o=mm(1),l=58034978,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,f=new Xt,h=[],d=[];function u(p,b,g,m){if(!m.length)return;let y=new Jn(b,g,m.length);m.forEach(([v,x,S,A,T,E,M],_)=>{f.position.set(v,x,S),f.rotation.y=E,f.scale.set(A,T,A),f.updateMatrix(),y.setMatrixAt(_,f.matrix),y.setColorAt(_,new Ze(M))}),y.computeBoundingSphere(),p.add(y)}for(let p=0;p<626;p+=36){let b=new Kn;i.add(b),d.push({cell:b,start:p});let g=[],m=[],y=[];for(let v=0;v<58;v++){let x=p+36*c(),S=v%2?1:-1,A=7.05+6.91*c()+(S>0?3.2*nt(x,77,97)*(1-nt(x,134,156)):0),T=x<63,E=x>63&&x<182,M=x>508&&x<590;if(!(T||E||M)||!E&&v>20)continue;let _=ht(x)+S*A,w=-x,O=pn(_,x),P=(.52+1.59*c())*(E?1.32:T?.52:.85),D=E?[14586143,11044654,12740133,14856505]:[5677928,9680747,13144126,6799765];g.push([_,O-.26,w,.63+c()*.52,P,v*4.12,D[v%4]])}for(let v=0;v<13;v++){let x=p+c()*36;if(x<348||x>498)continue;let S=v%2===0?1:-1,A=ht(x)+S*(8.7+c()*8.4),T=-x,E=pn(A,x)-.34,M=.86+c()*1.61,_=.52+c()*.94,w=v*2.24,O=en(w),P=wt(w);m.push([A,E,T,_,M,w,11913680]);for(let D=0;D<8;D++){let[U,k,R]=t[D],I=A+_*(O*U+P*R),L=E+M*k,z=T+_*(-P*U+O*R);(D===0||D===3)&&h.push([I,L,z,.66+.36*M]),D>0&&y.push([I,L-.17,z,_*.73,M*.36,3*D,[1831389,8551402,16746547,3648767][(D+v)%4]])}for(let D=0;D<6;D++){let U=v+ki*D/3,k=A+2.07*_*en(U),R=T+2.07*_*wt(U);y.push([k,pn(k,-R)-.08,R,_*.93,.69+c(),U,D%3?4639975:16214598])}}u(b,s,r,g),u(b,e,n,m),u(b,a,o,y)}return(p,b,g,m)=>{for(let{cell:v,start:x}of d)v.visible=x<b+76&&x+36>b-25;if(b<282||b>525)return;let y=0;for(let[v,x,S,A]of h){if(y++,-S<b-6||-S>b+44||Math.abs(v-m.x)>22)continue;let T=.64+.22*wt(2*p+S),E=1-nt(Math.hypot(v-m.x,S+b),13,37);g.cloud.add(v,x+.14,S,4.36*A,T*E*.65,.18,.74,.97),g.cloud.add(v,x+.09,S,1.28*A,T*E*.45,1,.41,.18);for(let M=0;M<23;M++){let _=(M*.618+p*(.127+.016*wt(M*2.13))+y*.7)%1,w=3.91*M+2.7*_+p*.4,O=A*(.19+_*1.52),P=v+_*_*1.96+O*en(w),D=S+O*wt(w),U=x+_*A*7.8,k=th(1-_,.85)*T*E;g.cloud.add(P,U,D,(.95+_*3.36)*A,.24*k,.15,.54,.76),M%4===1&&g.cloud.add(P,U,D,.11*A,k,.52,.94,1,1)}}}}var wt,en,ki,Bw,th,bm=xt(()=>{$t();Vt();la();({sin:wt,cos:en,PI:ki,abs:Bw,pow:th}=Math)});function xm(i,e,t){let c=t||new Uint8Array(23328624);if(!t){let D=function(X,Q,W,Z,te,be,xe,ue,Fe){let ke=Math.max(Math.abs(X-Z),Math.abs(Q-te),Math.abs(W-be)),B=Math.max(Math.abs(xe-Z),Math.abs(ue-te),Math.abs(Fe-be)),ne=Math.max(Math.abs(X-xe),Math.abs(Q-ue),Math.abs(W-Fe));if(Math.max(ke,B,ne)<.85){P((X+Z+xe)/3,(Q+te+ue)/3,(W+be+Fe)/3);return}if(B>ke&&B>=ne){let ae=(Z+xe)*.5,le=(te+ue)*.5,ce=(be+Fe)*.5;D(X,Q,W,Z,te,be,ae,le,ce),D(X,Q,W,xe,ue,Fe,ae,le,ce)}else if(ne>ke){let ae=(X+xe)*.5,le=(Q+ue)*.5,ce=(W+Fe)*.5;D(Z,te,be,X,Q,W,ae,le,ce),D(Z,te,be,xe,ue,Fe,ae,le,ce)}else{let ae=(X+Z)*.5,le=(Q+te)*.5,ce=(W+be)*.5;D(xe,ue,Fe,X,Q,W,ae,le,ce),D(xe,ue,Fe,Z,te,be,ae,le,ce)}},V=function(X,Q,W){let Z=-1;for(let te=0,be=X;te<W;te++,be+=Q){let xe=c[be];if(xe===255)continue;let ue=-1/0;for(;Z>=0;){let Fe=I[Z];if(ue=(xe-z[Z])/(2*(te-Fe))+.5*(te+Fe),ue>L[Z])break;Z--}++Z,I[Z]=te,L[Z]=Z?ue:-1/0,z[Z]=xe}if(!(Z<0)){L[Z+1]=1/0,Z=0;for(let te=0,be=X;te<W;te++,be+=Q){for(;L[Z+1]<te;)++Z;let xe=I[Z]-te;c[be]=Math.min(255,z[Z]+xe*xe)}}};c.fill(255);let P=(X,Q,W)=>{let Z=Math.round(X),te=Math.round(Q),be=Math.round(W);Z>=0&&Z<138&&te>=0&&te<113&&be>=0&&be<1496&&(c[Z+138*te+15594*be]=0)},U=new pt,k=fe(),R=new Float32Array(0);i.updateMatrixWorld(!0),i.traverse(X=>{if(!X.isMesh||X.parent===e||X.material.userData?.caster!==1)return;let Q=X.geometry,W=Q.attributes.position,Z=Q.index?.array;R.length<W.count*3&&(R=new Float32Array(W.count*3));for(let te=0;te<(X.isInstancedMesh?X.count:1);te++)if(X.isInstancedMesh?(X.getMatrixAt(te,U),U.premultiply(X.matrixWorld)):U.copy(X.matrixWorld),!(Math.abs(U.elements[14]+301)>336)){for(let be=0,xe=0;be<W.count;be++){k.fromBufferAttribute(W,be).applyMatrix4(U);let ue=R[xe++]=k.x/.425+69,Fe=R[xe++]=k.y/.425+52,ke=R[xe++]=22-k.z/.425;P(ue,Fe,ke)}for(let be=0;be<(Z?Z.length:W.count);be+=3){let xe=3*(Z?Z[be]:be),ue=3*(Z?Z[be+1]:be+1),Fe=3*(Z?Z[be+2]:be+2),ke=R[xe],B=R[xe+1],ne=R[xe+2],ae=R[ue],le=R[ue+1],ce=R[ue+2],ve=R[Fe],ee=R[Fe+1],pe=R[Fe+2];Math.max(Math.abs(ke-ae),Math.abs(B-le),Math.abs(ne-ce),Math.abs(ke-ve),Math.abs(B-ee),Math.abs(ne-pe))<.45||D(ke,B,ne,ae,le,ce,ve,ee,pe)}}}),R=null;let I=new Int32Array(1496),L=new Float32Array(1497),z=new Uint8Array(1496);for(let X=0;X<23328624;X+=138)V(X,1,138);for(let X=0;X<23328624;X+=15594)for(let Q=0;Q<138;Q++)V(X+Q,138,113);for(let X=0;X<15594;X++)V(X,15594,1496);let J=Uint8Array.from({length:256},(X,Q)=>Math.round(Math.sqrt(Q)*16));for(let X=0;X<23328624;X++)c[X]=J[c[X]]}function f(P,D,U){if(P=P/.425+69,D=D/.425+52,U=22-U/.425,P<0||P>=137||D<0||D>=112||U<0||U>=1495)return 6;let k=P|0,R=D|0,I=U|0,L=k+138*R+15594*I;P-=k,D-=R,U-=I;let z=ze(ze(c[L],c[L+1],P),ze(c[L+138],c[L+138+1],P),D),V=ze(ze(c[L+15594],c[L+15594+1],P),ze(c[L+138+15594],c[L+138+15594+1],P),D);return ze(z,V,U)*.425/16}function h(P){return f(P.x,P.y,P.z)}let d=fe(),u=fe(),p=fe(),b=fe(),g=fe();function m(P,D){let{x:U,y:k,z:R}=P,I=.32;return D.set(f(U+I,k,R)-f(U-I,k,R),f(U,k+I,R)-f(U,k-I,R),f(U,k,R+I)-f(U,k,R-I)).normalize()}function y(P,D,U){g.subVectors(D,P);let k=g.length();if(k<1e-4)return 1;let R=0;for(let I=0;I<44;I++){let L=h(p.copy(P).addScaledVector(g,R/k))-U;if(L<=.001)return R/k;if(R>=k)return 1;R=Math.min(k,R+Math.max(.032,.83*L))}return R/k}function v(P,D,U,k,R=6){for(let I=0;I<R;I++){let L=0;for(let z of U){let V=z.w;p.copy(z).applyQuaternion(D).add(P);let J=V-h(p);J>L&&(L=J,b.copy(p))}if(L<=.001)return!0;m(b,d),k&&L>.24&&(u.subVectors(k,P),u.lengthSq()>1e-5&&d.dot(u)<0&&d.copy(u).normalize()),d.lengthSq()<.1&&d.set(0,1,0),P.addScaledVector(d,Math.min(.44,L+.012))}return!1}let x=(P,D,U,k)=>Object.assign(fe(P,D,U),{w:k}),S=[x(0,.06,0,.95),x(0,.09,-.46,.77),x(0,.02,.64,.77),x(0,-.13,1.19,.76),x(0,-.18,1.73,.82)],A=[x(0,0,0,1.02),x(0,.09,-.81,.91),x(0,.12,.74,.78),x(-.41,-.35,1.63,.7),x(-.84,-.82,2.44,.92)];for(let P of[-1,1])for(let D=1;D<6;D++){let U=D/5;A.push(x(P*U*2.22,.058,U*U*.83-.34,.81+.24*U*U))}let T=fe(),E=fe(),M=fe(),_=fe(),w=fe();function O(P,D,U,k,R=!1){E.copy(P);let I=R?3.38:3.87;function L(J){_.subVectors(J,U);let X=_.length();X<I&&(X<.36&&_.set(0,1,-1),_.z-=.36*(I-X),_.y+=.44*(I-X),J.copy(U).addScaledVector(_.normalize(),I))}if(L(P),v(P,D,A,null,10)&&P.distanceToSquared(U)>=(I-.07)**2)return!0;let V=1/0;for(let J=0;J<62;J++){let X=.78+Math.floor(J/10)*1.18,Q=J*2.39996;if(w.set(Math.cos(Q)*X,Math.sin(Q)*X+.31*X,-.41*X*Math.sin(2.67*J)),M.copy(E).add(w),L(M),h(M)<.94||!v(M,D,A,null,5)||M.distanceTo(U)<I-.13)continue;let W=M.distanceToSquared(E)+.39*M.distanceToSquared(k)+Math.max(0,M.z-U.z+2.4)*2.1;if(W<V&&(V=W,T.copy(M)),J>=9&&V<X*X)break}return V<1/0?(P.copy(T),!0):(P.copy(k),!1)}return{range:h,dist:f,normal:m,sweep:y,fit:v,body:S,fins:A,lead:O}}var vm=xt(()=>{$t();Vt()});function ym(i,e,t,n){let r=new Float32Array(93e3),a=2395,o=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296;for(let g=0;g<r.length;g++)r[g]=o();let l=new ot;l.setAttribute("position",new At(r,3));let c=new Ri(l,new dt({uniforms:{...Ee,age:{value:0}},depthWrite:!1,transparent:!0,blending:Zn,vertexShader:`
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
  }`}));c.frustumCulled=!1,e.add(c);let f=new Ri(l,new dt({uniforms:Ee,depthWrite:!1,transparent:!0,blending:Zn,vertexShader:`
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
  }`}));f.frustumCulled=!1,i.add(f);let h=t.neighbours,d=!1,u=0,p=fe(),b=fe();return(g,m,y,v)=>{c.visible=y>=0&&y<14.1,c.material.uniforms.age.value=y,h.visible=v>.18,v>.94&&!d?(d=!0,u=m,p.set(-1.4,.83,-4.73).applyMatrix4(g.matrixWorld),b.set(1,0,0).transformDirection(g.matrixWorld),h.quaternion.copy(g.quaternion)):v<.2&&(d=!1),d?(h.position.copy(p).addScaledVector(b,.32*(m-u)-.43),h.position.y+=.046*$(h_(u,m))):h.visible=!1}}function h_(i,e){return(e-i)*1.4}var _m=xt(()=>{$t();Vt()});async function Mm(){let i=async f=>{let h=await sr("rock_face_04_"+f+"_2k.jpg");return h.colorSpace=gn,h.wrapS=h.wrapT=gs,h.anisotropy=4,h.needsUpdate=!0,h},[e,t,n,s]=await Promise.all(["diff","nor_gl","arm","disp"].map(i));Ee.cliffD={value:e},Ee.cliffN={value:t},Ee.cliffA={value:n};let r=s.image,a=document.createElement("canvas"),o=a.getContext("2d");a.width=r.width,a.height=r.height,o.drawImage(r,0,0);let l=o.getImageData(0,0,r.width,r.height).data,c=(f,h)=>l[((Math.floor(f*r.width)&r.width-1)+r.width*(Math.floor(-h*r.height)&r.height-1))*4]/255;return s.dispose(),f=>{let{position:h,normal:d}=f.attributes;for(let u=0;u<h.count;u++){let p=h.getX(u),b=h.getY(u),g=h.getZ(u),m=d.getX(u),y=d.getY(u),v=d.getZ(u),S=-.188*(c(.205*g,.173*b)*m*m+c(.21*p,.21*g)*y*y+c(.205*p,.173*b)*v*v-.47);h.setXYZ(u,p+S*m,b+S*y,g+S*v)}return f.computeVertexNormals(),f}}var wm=xt(()=>{rr();$t();Vt()});function Sm(i,e){let t=new $i({side:Bt,colorWrite:!1}),n=[],s=new Map;e.traverse(h=>{if(!h.isMesh||!h.material.userData?.caster)return;let d=h.material;if(d.userData.caster===1){h.layers.enable(1);return}s.has(d)||s.set(d,new dt({side:Bt,colorWrite:!1,uniforms:d.uniforms,vertexColors:!0,vertexShader:d.vertexShader,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"})),h.layers.enable(2),n.push([h,d,s.get(d)])});let r=e,a=fe(-.61,.88,-.47).normalize();function o(h,d,u,p,b){let g=new _s(-h,h,h,-h,.12,157),m=new es(d,d,$n),y=new _n(d,d,{depthTexture:m});return g.layers.set(u),p.value=m,v=>{g.position.copy(v).addScaledVector(a,75),g.lookAt(v),g.updateMatrixWorld(),b.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),i.setRenderTarget(y),i.render(r,g)}}let l=o(43,2048,1,Ee.sunDepth,Ee.sunVP),c=o(5.6,1536,2,Ee.localDepth,Ee.localVP),f=fe(999,0,999);return(h,d,u,p=e)=>{if(r!==p&&(r=p,f.set(999,0,999)),f.distanceToSquared(h)>49&&(r.overrideMaterial=t,l(h.clone().add(fe(0,2,-19))),r.overrideMaterial=null,f.copy(h)),r!==e){r.overrideMaterial=t,c(h),r.overrideMaterial=null,i.setRenderTarget(null);return}for(let[b,g,m]of n)b.material=m;c(u>.5?d.position:h.clone().add(fe(.6,0,-1.9)));for(let[b,g]of n)b.material=g;i.setRenderTarget(null)}}var Tm=xt(()=>{$t();Vt()});async function Em(i,e){let t={},n=["rock_face_01","coast_rocks_05","coastal_cliff_02","sea-fan-coral","staghorn-coral-specimen","table-coral","brain-coral-specimen"];await Promise.all(n.map(async(o,l)=>{let c=Kp(ca[o]);c.computeBoundingBox();let f=c.boundingBox,h=f.getCenter(fe()),d=f.getSize(fe());if(c.translate(-h.x,-f.min.y,-h.z),c.scale(1/d.x,1/d.y,1/d.z),l>=3){let g=[.125,.256,.157,.251][l-3],m=c.getAttribute("position"),y=c.index?.array||Array.from({length:m.count},(x,S)=>S),v=[];for(let x=0;x<y.length;x+=3){let S=y[x],A=y[x+1],T=y[x+2];Math.min(m.getY(S),m.getY(A),m.getY(T))>=g&&v.push(S,A,T)}c.setIndex(v),c.translate(0,-g,0),c.scale(1,1/(1-g),1)}let u=await sr(o+"_diff_2k.jpg");u.flipY=!1,u.colorSpace=gn,u.anisotropy=4,u.needsUpdate=!0;let p=u,b=u;if(l<3){let g=async m=>{let y=await sr(o+"_"+m+"_2k.jpg");return y.flipY=!1,y.anisotropy=4,y.colorSpace=gn,y};[p,b]=await Promise.all([g("nor_gl"),g("arm")])}t[l]={geo:c,map:u,normals:p,packedSurface:b}}));let s=new Map;function r(o,l,c,f,h,d,u,p=0,b=0,g=0,m=16777215,y=i){let v=o+":"+m,{geo:x,map:S,normals:A,packedSurface:T}=t[o];if(!s.has(v)){let M=An("scan");M.vertexColors=!1,M.vertexShader=M.vertexShader.replace("max(color.rgb","max(swatch").replace("void main(){","uniform vec3 swatch;void main(){"),M.uniforms={...Ee,albedo:{value:S},hasRelief:{value:o<3?1:0},normals:{value:A},packedSurface:{value:T},swatch:{value:new Ze(m)}},s.set(v,M)}let E=new vt(x,s.get(v));return E.position.set(l,c,-f),E.rotation.set(g,p,b),E.scale.set(h,d,u),y.add(E),E}function a(o,l,c,f,h=0){let d=r(1,o,l-.77*f,c,f*2.65,1.15*f,f*2.43,h,0,0,9546427);d.updateMatrixWorld();function u(p,b,g,m,y,v,x,S,A=0){let T=o+b*f,E=c+g*f,M=new ro(fe(T,l+f*1.7,-E),fe(0,-1,0)).intersectObject(d,!1)[0];M&&r(p,T,M.point.y-.061*f,E,m*f,y*f,v*f,x,A,.1*Math.cos(E),S)}u(3,0,0,.68,.56,.33,h+.63,13001540,-.18),u(4,-.29,-.24,.82,.72,.81,h,16754523,-.14),u(5,.41,-.27,.79,.52,.72,.7+h,14842950,.09),u(6,.07,-.56,.52,.43,.48,.3+h,16757596,.06)}for(let[o,l,c,f,h,d,u]of[[-19,-2,16,32,18,7,1.42],[20,-1,24,45,20,8,-1.4],[-20,-6,65,46,21,9,1.48],[18,-4,103,45,21,8,-1.49],[-19,-5,135,38,22,8,1.59],[18,-5,160,45,19,8,-1.44],[-19,-6,189,40,22,7,1.61],[15,-6,198,31,22,7,-1.42],[1.8,-8,243,29,23,6,-1.37],[-4.1,-8,248,22,21,5,1.49],[-23,-3,238,37,20,6,1.53],[-3,-2,274,45,21,7,1.48],[21.7,-3,269,36,18,5,-1.52],[20,-3,328,33,20,6,-1.49],[-17,-9,352,36,23,7,1.4],[22,-9,530,51,20,10,-1.6],[-17,-3,566,41,21,12,1.4]])r(2,o,l,c,f,h,d,u,0,0,10137531);for(let[o,l,c,f,h]of[[-3.4,1.4,1,1.72,.64],[5.9,1.03,1.8,1.96,-.85],[-3,.35,9.2,1.56,.25],[7,1.54,9,1.79,-.3],[-5,.7,28,2.5,.3],[6,.15,33,2.3,-.42],[-6,2.47,45,2,.25],[-6,1,64,1.84,.16],[12,1,91,2.3,-.74],[-7.8,-.5,117,1.8,.7],[-9,1.3,139,2,.52],[5,1,167,2.6,-.37],[-7,1,173,2,.12],[-1.58,4.56,202,1.02,-.39],[4.48,6.97,202,1.09,-.53],[4.25,7.15,201.91,.88,.61],[5.52,8.38,203,1.05,.36],[-8.83,6.72,202,1.31,.79],[4.76,8.58,204,1.13,-.74],[-3.42,10.1,211.65,1.21,-.41],[-1.5,12.21,212,1.38,.35],[-11.6,5.51,216,1.55,.73],[-8,4,235,1.27,-.38],[-8,3,263,2,.5],[10,1,275,1.68,-.85],[6,1,313,2,.12],[4,1.4,536,2,-.31],[7,1,562,2.3,-.46],[-4,1,588,2.6,.49]])a(o,l,c,f,h);for(let[o,l,c,f,h,d,u]of[[-7,1,1,6,3,4,.8],[7,1,4,6,3,4,-.6],[-6,-2,17,8,6,7,.5],[9,-1,26,9,6,6,-.7],[-10.92,-2.41,199,6,7.4,8,.13],[5,-4,200,5,11.3,6,-.57],[6.87,1.75,204,4.95,7.38,6,-.45],[-2,-3,202,6,8,6,0],[7.8,3.4,205,5,4,6,-.78],[-2,2,213,7,8,6,.22],[13.7,6,218,4,9.3,5,-.7],[-20,8,220,5,8,6,.57],[-14,16.9,225,16.5,7.7,7,0]])r(0,o,l,c,f,h,d,u,0,0,9479602);for(let o=0;o<5;o++){let l=Math.sin(o*4.56)*.37,c=.2*Math.sin(o*14.84);r(0,l,.26,c,.46,.376+Math.cos(o*4)*.083,.51,o,0,0,13092524,e),r(4,l,.61,c,.28,.22,.26,o,0,0,16756597,e)}}var Am=xt(()=>{$t();rr();Vt()});function Rm(i){let e=Array.from({length:64},()=>fe()),t=[[],[]],n={...Ee,energy:{value:0},paths:{value:e}},s=`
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
 }`;function r(c,f){let h=new ot,d=[],u=[];for(let g=0;g<c;g++){let m=[Math.random(),Math.random(),(g%2?1:-1)*(.001+.999*Math.random())];d.push(...m),u.push(0),f&&(d.push(...m),u.push(1))}h.setAttribute("position",new Je(d,3)),h.setAttribute("lengthwise",new Je(u,1));let p=new dt({uniforms:n,vertexShader:s,depthWrite:!1,transparent:!0,blending:Zn,fragmentShader:"varying float opacity,spark;void main(){"+(f?"gl_FragColor=vec4(mix(vec3(.097,.329,.382),vec3(.264,.573,.621),spark),opacity*.294);":"float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(vec3(.23,.54,.63),vec3(.71,.93,1.),spark),opacity*pow(max(0.,1.-r),1.23));")+"}"}),b=f?new Gs(h,p):new Ri(h,p);return b.frustumCulled=!1,i.parent.add(b),b}let a=r(65700,!1),o=r(62700,!0),l=fe();return(c,f,h)=>{if(n.energy.value=f?Math.min(1,c*.24):0,a.visible=o.visible=n.energy.value>.055&&i.visible,!a.visible){t[0].length=t[1].length=0;return}for(let d=0;d<2;d++){let u=t[d],p=2.37*Ee.swell.value-1.98-1.73*.487;if(l.set(d?2.218:-2.218,.121+.677*(1-.51*Ee.canyon.value)*Math.sin(p),.487).applyQuaternion(i.quaternion).add(i.position),u.length){let m=h*Math.max(0,5.6-c*.82);for(let y=0;y<u.length;y++)u[y].z+=m}(!u.length||u[0].distanceTo(l)>1.75)&&u.splice(0,u.length,l.clone()),u[0].distanceToSquared(l)>.0013&&u.unshift(l.clone()),u.length>222&&u.pop();let b=0,g=0;for(let m=0;m<32;m++){let y=m*7.24/31,v=e[d*32+m];for(;b<u.length-1;){let x=u[b].distanceTo(u[b+1]);if(g+x>=y)break;g+=x,b++}b===u.length-1?(v.copy(u[b]),v.z+=y-g):v.copy(u[b]).lerp(u[b+1],(y-g)/Math.max(1e-4,u[b].distanceTo(u[b+1])))}}}}var Cm=xt(()=>{$t();Vt()});function Pm(i){let e=new Ae,t=new pt,n=new G,s=new es(1,1,$n),r=new _n(1,1,{samples:4,depthTexture:s});r.texture.generateMipmaps=!0,r.texture.minFilter=Ii;let a=new vt(new mi(2,2),new dt({uniforms:{...Ee,tracer:{value:t},origin:{value:n},feed:{value:r.texture},depths:{value:s},pixels:{value:e}},vertexShader:"varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`,depthTest:!1,depthWrite:!1})),o=new _s(-1,1,1,-1,0,1);return a.frustumCulled=!1,(l,c)=>{i.getDrawingBufferSize(e),t.multiplyMatrices(Ee.sunVP.value,c.matrixWorld),n.setFromMatrixPosition(t),t.multiply(c.projectionMatrixInverse),(r.width!==e.x||r.height!==e.y)&&r.setSize(e.x,e.y),i.setRenderTarget(r),i.render(l,c),i.setRenderTarget(null),i.render(a,o)}}var Im=xt(()=>{$t();Vt()});function nh(i){let e=new au(i,5200),t=Array.from({length:1450},()=>[se(-22,22),se(-14,26),se(0,62),se(.011,.083),se(.15,.78)]),n=[],s=[],r=[],a=0;function o(l,c=0){for(let f=0;f<120;f++){let h=fe(se(-1,1),se(-1,1),se(-1,1)).normalize().multiplyScalar(se(.65,4));s.push({p:l.clone(),u:h,t:0,color:c})}}return{cloud:e,burst:o,reset(){n=[],s=[],r=[]},tick(l,c,f,h,d,u){let p=f.position;for(let[b,g,m,y,v]of t){let x=(m+p.z+c*.18+6e3)%62-53;e.add(b+3*$(c*.15+g),g-9*Ee.dark.value+.72*$(c*.4+b),p.z+x,y,v*(.78+.2*$(g+c)),.65,1,1)}if(d>=0&&d<7)for(let b=0;b<l*130;b++)r.push([u.x+se(-14,14),u.y+se(-1,3),u.z+se(-7,7),se(.04,.25),0]);for(r=r.filter(b=>(b[4]+=l,b[1]-=l*2.1,e.add(b[0]+.2*$(c+b[1]),b[1],b[2],b[3],.88-b[4]*.25,1,.91,.63),b[4]<3.7)),a+=l*(9+h*36+26*($(c*1.85)>.82));a>=1;)a--,n.push({p:p.clone().add(fe(se(-.17,.17),.12,-.25)),r:se(.012,.055),a:se(0,5),t:0});n=n.filter(b=>(b.t+=l,b.p.y+=l*(1.17+b.r*6),e.add(b.p.x+.13*$(c*3+b.a),b.p.y,b.p.z+.56*b.t,b.r*(1+b.t*.56),.72-b.t*.32,.63,.93,1,1),b.t<2.18)),s=s.filter(b=>(b.p.addScaledVector(b.u,l),b.u.multiplyScalar(1-l*.46),b.t+=l,e.add(...b.p.toArray(),.16,1-b.t*.55,b.color?1:.3,b.color?.78:1,b.color?.23:1),b.t<1.82))}}}var au,ou=xt(()=>{$t();Vt();au=class{constructor(e,t){this.g=new ot;for(let n of["position","tint","params"])this.g.setAttribute(n,new At(new Float32Array(t*3),3).setUsage(ei));this.pool=new Ri(this.g,new dt({uniforms:Ee,depthWrite:!1,transparent:!0,blending:Zn,vertexShader:`attribute vec3 params,tint;varying vec4 color2;varying float style;uniform float ratio;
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
   }`})),this.pool.frustumCulled=!1,this.pool.renderOrder=9,e.add(this.pool),this.i=0}add(e,t,n,s,r,a=.45,o=.94,l=1,c=0){this.i>=this.g.attributes.position.count||(this.g.attributes.position.setXYZ(this.i,e,t,n),this.g.attributes.tint.setXYZ(this.i,a,o,l),this.g.attributes.params.setXYZ(this.i++,s,r,c))}end(){this.g.setDrawRange(0,this.i);for(let e of Object.values(this.g.attributes))e.needsUpdate=!0;this.i=0}}});async function ih(i){await jp();let e=new jl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),t=Pm(e),n=new dn(58,1,.06,180),s=new Qi;function r(k=1){n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix();let R=Math.min(devicePixelRatio*1.32,Math.sqrt(218e4/(innerWidth*innerHeight)))*k;e.setPixelRatio(R),e.setSize(innerWidth,innerHeight,!1),Ee.ratio.value=innerHeight*R*.9}r();let a=await sr("tides.png");a.flipY=!1,a.anisotropy=4,Ee.atlas.value=a,$l(s);let o=k=>ca[k],l=(k,R)=>new vt(o(k),An(R)),c=l("Diver","diver"),f=l("Manta","ray"),h=l("Elder","adult"),d=l("Crown","fan"),u=l("Glove","glove");s.add(c,f,h,n),n.add(u),f.add(d);let p=am(s,await Mm()),b=nh(s),g=Rm(f);p.island(h),await _o(95),await Em(s,h);let m=gm(s);await _o(97);let y=xm(s,h,await window.tide.depth());h.scale.setScalar(16.4);let v=[];for(let k=0;k<3;k++){let R=new vt(p.jell,p.jm);R.scale.setScalar(2.55),s.add(R),v.push(R)}let x=dm(p.jellies,v,y),S=Array.from({length:3},(k,R)=>{let I=new vt(o("Elder"),h.material);return I.position.set(-29+27*R,10+R*6,-638-R*9),I.scale.setScalar(9+R*1.5),I.rotation.y=1.86,s.add(I),I}),A=new vt(new mi(1,1).rotateX(-tt/2),new dt({transparent:!0,depthWrite:!1,uniforms:Ee,vertexShader:"varying vec2 point;void main(){point=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 point;void main(){gl_FragColor=vec4(.0,.028,.085,.55*(1.-smoothstep(.05,.52,length(point))));}"}));s.add(A);let T=fm(s,y,b),E=ym(s,h,p,b),M=Sm(e,s),_=fe(),w=fe(),O=fe(),P=fe(),D=!1;function U(k,R,I){for(let L=0;L<770;L++){let z=Math.sin(L*29.482),V=(L*.618034+I*(.083+z*.009))%1,J=V*5.95+2.38+.153*z,X=R*(.94+.38*z*z+.063*$(3*J+I)),Q=k.x+me(J)*X,W=k.y+$(J)*X*.69,Z=k.z+(V-.5)*10+1.07*$(L),te=Math.pow(Math.sin(V*tt),1.63);b.cloud.add(Q,W,Z,.031+.091*z*z,te*(.39+.43*$(L*.38+I*2)),.49,.87,.98),L%6===0&&b.cloud.add(Q,W,Z,.69,te*.103,.19,.67,.84)}}return{renderer:e,cam:n,shadows:M,finish:t,seaFloor:y,medusa:x,resetCamera:()=>{D=!1},scene:s,player:c,ray:f,adult:h,land:p,moons:v,remote:S,fx:b,resize:r,drift:U,draw(k,R,I){let{s:L,pos:z,boost:V,speed:J,awake:X,id:Q,bank:W,bond:Z,peek:te,yaw:be,pitch:xe}=I,ue=ni(L),Fe=nt(L,168,193)*(1-nt(L,204,224));if(Ee.canyon.value=nt(L,136,216)*(1-nt(L,299,355)),Ee.focus.value=te,Ee.time.value=k,Ee.dark.value=ue,Ee.rush.value=V,Ee.swell.value+=R*(.69+J*.083),Ee.light.value.copy(z),Ee.escort.value.copy(f.visible?f.position:z),p.step(L,k),c.position.copy(z),c.position.y+=.073*$(k*1.45),c.rotation.order="YXZ",c.rotation.set(.047*$(k*1.17)+I.tilt,-W*.47,-W*.67+.05*$(k*.8)),A.position.set(z.x,pn(z.x,L)+.085,-L),A.scale.set(2.6,1,3.2),L<380){let ee=nt(X,0,10),pe=nt(X,9,27);h.visible=L<132,h.position.set(3.32+46*pe,-4.21+14.37*ee+1.72*$(ee*tt)+7*pe,-47-30*pe),I.combat&&(h.position.y+=ee*7.7,h.position.z-=4.2),h.rotation.set(-.035+ee*.049,1.81-1.43*pe,-.075+.14*ee),h.scale.setScalar(16.4)}else h.visible=L>452,h.position.set(5+4*$(k*.15),12.8+1.1*$(k*.46),-624+$(k*.11)*4),h.scale.setScalar(16),h.rotation.set(.08,-1.97,.18);S.forEach((ee,pe)=>{ee.visible=L>505,ee.position.x=-36+27*pe+9*$(k*.12+pe),ee.rotation.z=.23*$(k*.6+pe)});for(let ee=0;ee<3;ee++){let pe=v[ee];pe.visible=L>240&&L<565}if(f.visible&&te<.15)for(let ee of[-1,1]){let pe=fe(ee*.5,.08,-.46).applyQuaternion(f.quaternion).add(f.position);b.cloud.add(pe.x,pe.y,pe.z,.61,.4,1,.38,.06)}let ke=ze(49+V*5,34,te)+(n.aspect<1?18:0);n.fov=ke,n.updateProjectionMatrix();let B=f.visible&&f.position.distanceTo(z)<12,ne=B?te:0,ae=3.85+V*.23-.756*Fe,le=z.clone().add(fe((1.26+.119*Fe)*Re(n.aspect/.98,.22,1)+$(be)*ae,1.41+.12*Fe+xe*3.6+$(k*.86)*.048,me(be)*ae)),ce=z.clone().add(fe((.92+.078*Fe)*Re(n.aspect/.98,.22,1),-.05-.823*Fe+I.tilt*1.12,-4.7));if(I.combat){let ee=I.combat,pe=Re((n.aspect-1)*2,0,1),Xe=ee.menu?pe:0,We=n.aspect<1?1:0,N=5.3+We*1.46+V*.6;n.fov=50+V*5+ee.punch+We*24,n.updateProjectionMatrix(),le.copy(z).add(fe(.83+pe*.52+$(k*.55)*.045,1.68+.04*$(k*.92),N)),ce.copy(ee.focus),ce.y+=.31,ce.x-=Xe*4.55,le.x-=Xe*2.1,ee.shake>0&&(le.x+=ee.shake*$(k*93),le.y+=ee.shake*me(k*112)),ee.menu&&(c.visible=!1)}if(I.id===1){let ee=$(Math.PI*Re(X/11,0,1));ce.y+=ee*2.88,le.z+=ee*1.26,ce.x+=ee*.48}if(ne>0){let ee=f.rotation.y,pe=fe(-2.292,.315,-1.675).applyAxisAngle(fe(0,1,0),ee+Re(be,-.19,.24)).add(f.position),Xe=fe(-.419,.153,-1.113).applyAxisAngle(fe(0,1,0),ee).add(f.position),We=$(ne*Math.PI);le.lerp(pe,ne),le.y+=We*1.39,le.x-=We*1.32,ce.lerp(Xe,ne)}if(c.visible=ne<.63&&!I.combat?.menu,u.visible=ne>.62,u.position.set(-.126-(1-ne)*1.19+.007*$(k*1.3),-.025+.005*$(k*1.67),-.974),u.rotation.set(.317,.19,.445),u.scale.setScalar(.908),I.id===17){let ee=nt(I.age,1.3,10);le.x+=5*ee,le.z+=5*ee,le.y+=2.3*ee,ce.z-=21*ee,ce.y+=4*ee}_.copy(z),_.y+=.25,w.copy(f.position),_.lerp(w,nt(ne,.27,.91)),y.range(_)<.67&&_.copy(ne>.53?w:z),P.copy(le);let ve=y.sweep(_,P,.58);if(ve<1&&(ve=qn(0,ve-.024),le.lerpVectors(_,P,ve),ve<.68)){let ee=P.clone();for(let pe of[1,-1,0]){let Xe=ee.copy(P);Xe.y+=pe===0?2:1.04,Xe.x+=pe*1.47;let We=y.sweep(_,Xe,.61);We>ve+.12&&(le.lerpVectors(_,Xe,We),ve=We)}}if(D&&le.distanceToSquared(O)<49&&y.sweep(_,O,.51)>.999){let ee=O.clone().lerp(le,1-Math.exp(-R*(ne>.01?39:23)));y.sweep(_,ee,.55)>.999&&le.copy(ee)}D=!0,O.copy(le),le.distanceToSquared(z)<1.21&&(c.visible=!1),n.position.copy(le),n.lookAt(ce),n.rotation.z+=W*(I.combat?.menu?0:.033)+(I.combat?.roll||0),n.updateMatrixWorld(),I.combat&&(c.rotation.z+=I.combat.roll*13.5),x.update(k,R,n,z,f,b),m(k,L,b,z),E(n,k,X,ne),I.sightings=T(k,R,n,c,f,h),g(J+4.15*Fe,Z&&te<.16,R),I.combat?.paint(n,k,R),b.tick(R,k,c,V,X,h.position),b.cloud.end(),M(z,f,ne),t(s,n)}}}var cu=xt(()=>{pm();bm();nu();vm();_m();wm();Tm();Am();Cm();Im();$t();rr();Vt();la();ou()});var ha,lu=xt(()=>{rr();Vt();ha=class{constructor(){this.samples={},this.stems={},this.next=0,this.mute=!1,this.music=1,this.master=.7,this.ready=Promise.resolve()}open(){if(this.ducked=!1,!window.AudioContext)return;if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext;this.out=e.createGain(),this.out.connect(e.destination),this.out.gain.value=0,this.ready=Promise.all(["water","score","reply","breath","rise","call"].map(async t=>{try{this.samples[t]=await e.decodeAudioData(await Jp(t+".mp3"))}catch{this.samples[t]=e.createBuffer(1,1,e.sampleRate)}})).then(()=>{this.loopEdges("score",5),this.loopEdges("water",1.75),this.bed=this.play("water",.6,0,0,!0),this.song=this.play("score",0,0,0,!0)})}play(e,t=1,n=0,s=0,r=!1,a=1){if(!this.ctx)return;if(!this.samples[e]){this.ready.then(()=>this.play(e,t,n,s,r,a));return}let o=this.ctx,l=o.createBufferSource(),c=o.createGain(),f=o.createStereoPanner();return l.buffer=this.samples[e],l.playbackRate.value=a,l.connect(c),c.connect(f),f.connect(this.out),f.pan.value=Re(n,-1,1),c.gain.value=t,l.loop=r,l.start(o.currentTime+s),c.gain}loopEdges(e,t){let n=this.ctx,s=this.samples[e],r=s.length,a=Math.round(t*s.sampleRate);if(r<=2*a)return;let o=n.createBuffer(s.numberOfChannels,r-a,s.sampleRate);for(let l=0;l<o.numberOfChannels;l++){let c=o.getChannelData(l),f=s.getChannelData(l);c.set(f.subarray(a));for(let h=0;h<a;h++){let d=h/a*1.570796;c[c.length-a+h]=f[r-a+h]*Math.cos(d)+f[h]*Math.sin(d)}}this.samples[e]=o}cue(e,t=0){let n=this.ctx;if(!n)return;let s={fire:[880,132,.103,.067,.29],hit:[1521,465,.06,.044,.31],break:[228,34,.49,.29,.76],hurt:[160,30,.38,.42,.72],dash:[198,570,.283,.105,.91],wave:[132,640,.42,.187,.32],blast:[340,52,.27,.16,.57],alert:[552,714,.152,.053,.18],beam:[1367,92,.37,.136,.73],ring:[1317,1822,.18,.048,.08],release:[409,82,.44,.21,.3]},[r,a,o,l,c]=s[e],f=n.currentTime;if(!this.foam){this.foam=n.createBuffer(1,n.sampleRate,n.sampleRate);let m=this.foam.getChannelData(0);for(let y=0;y<m.length;y++)m[y]=Math.random()*2-1}let h=n.createBufferSource(),d=n.createOscillator(),u=n.createBiquadFilter(),p=n.createGain(),b=n.createStereoPanner(),g=n.createGain();h.buffer=this.foam,u.type="lowpass",u.frequency.setValueAtTime(r*3,f),u.frequency.exponentialRampToValueAtTime(a*2,f+o),d.type=c>.45?"triangle":"sine",d.frequency.setValueAtTime(r,f),d.frequency.exponentialRampToValueAtTime(a,f+o),p.gain.setValueAtTime(1e-4,f),p.gain.linearRampToValueAtTime(l,f+.009),p.gain.exponentialRampToValueAtTime(1e-4,f+o),g.gain.value=c*2.5,b.pan.value=Re(t,-.96,.96),h.connect(u),u.connect(g),g.connect(p),d.connect(p),p.connect(b),b.connect(this.out),h.start(f,.2*Math.random(),o),d.start(f),d.stop(f+o)}duck(e=0){this.ducked=!0,this.ctx&&this.out.gain.setTargetAtTime(this.mute?0:this.master*e,this.ctx.currentTime,.075)}stop(){this.ctx?.suspend()}tick(e,t){let n=this.ctx;if(!n||this.ducked)return;this.out.gain.setTargetAtTime(this.mute?0:this.master,n.currentTime,.11),this.bed?.setTargetAtTime(.67+t.boost*.53,n.currentTime,.4);let s=t.id>=17?1.46:t.id>=12&&t.id<16?.13:t.bond?.94:0;this.song?.setTargetAtTime(s*this.music,n.currentTime,1.4),(this.next-=e)<0&&(this.next=5.3+Math.random()*2.8,this.play("breath",.18+.25*t.boost,.06,0,!1,1.05+Math.random()*.28))}}});var T_={};function p_(){try{let i=JSON.parse(localStorage.getItem(Co));if(i&&uu.includes(i.id)&&i.id>0&&[-1,0,1].includes(i.route))return i}catch{}return null}function du(){gr={id:H.id,route:Gt,elapsed:Ro,tally:Po,seen:[...Es]};try{localStorage.setItem(Co,JSON.stringify(gr))}catch{}}function Om(){gr=null;try{localStorage.removeItem(Co)}catch{}}function Ni(i,e=Gt){let t=e===1&&i>=6&&i<=8?u_[i-6]:f_[i];return km(...t)}function xn(i,e=3.3){Um=i,Nm=Ft+e}function jt(i,e){let t=Ye(i);t.textContent!==e&&(t.textContent=e)}function To(i){ch.reset(),Gt=i?.route||0,Ro=i?.elapsed||0,Po=i?.tally||0,Es=new Set(i?.seen||[]);let e=i?.id||0,t=e?Ni(e-1):fe(0,4.6,0),n=-t.z;H={pos:t,s:n,id:e,speed:0,bank:0,tilt:0,rise:0,side:0,peek:0,yaw:0,pitch:0,bond:e>=3,boost:0,awake:e?50:-1,age:0,assist:0,dash:0,pass:0,stop:0,lastPing:-10,waiting:0},zm=!1,Ui=null,fr=0,ur=0,Ao=!1,pa=!1,da.clear(),So=0,d_=0,bt.resetCamera(),bt.fx.reset(),Ee.pulse.value=-30,bt.ray.position.copy(t).add(fe(2,.35,-4)),bt.ray.rotation.set(0,0,0),bt.moons.forEach((s,r)=>s.position.copy(Ni(11+r)).add(fe(0,0,-1.7))),bt.medusa.reset(),Ye("cover").hidden=!0,Ye("veil").hidden=!0,Ye("hud").hidden=!1,fn="play",Yt.open(),Yt.next=0,xn(e?"\u6F6E\u6C34\u8FD8\u8BB0\u5F97\u4F60\u6765\u65F6\u7684\u65B9\u5411\u3002":"\u4E0D\u8FDC\u5904\u7684\u7901\u77F3\uFF0C\u6B63\u5728\u547C\u5438\u3002",4)}function Bm(){da.clear(),zm=!1,Ui=null,fr=ur=0,pa=!1}function Gm(){oh=fn,mr("book"),Ye("sightBook").onclick=()=>hu(!0),Ye("echoBook").onclick=()=>hu(!1),hu(!0)}function hu(i){if(Ye("entries").scrollTop=0,Ye("sightBook").setAttribute("aria-pressed",String(i)),Ye("echoBook").setAttribute("aria-pressed",String(!i)),jt("heading","\u6F6E\u58F0\u624B\u8BB0"),jt("resume","\u8FD4\u56DE"),i){jt("overline","\u7FA4 \u5C71 \u6D04 \u6E38\u3000 /\u3000 \u5DF2\u89C2\u5BDF "+ch.count+" \u79CD\u9C7C"),jt("story","\u8BA9\u9C7C\u7FA4\u5728\u89C6\u91CE\u4E2D\u505C\u7559\u7247\u523B\uFF0C\u5C31\u80FD\u7559\u4E0B\u89C2\u5BDF\u8BB0\u5F55\u3002"),Ye("entries").innerHTML=ch.show(bt.renderer);return}jt("overline","\u6D77 \u6D0B \u56DE \u58F0\u3000 /\u3000 "+dr.size+" \u4EFD\u8BB0\u5F55"),jt("heading","\u6F6E\u58F0\u624B\u8BB0"),jt("story",`\u6F5C\u8FD1\u91D1\u8272\u5149\u70B9\uFF0C\u53D1\u51FA\u547C\u5524\u3002
\u53D1\u73B0\u7684\u56DE\u58F0\u4F1A\u7559\u5728\u8FD9\u672C\u624B\u8BB0\u91CC\u3002`),Ye("entries").innerHTML=m_.map((e,t)=>'<article class="'+(dr.has(t)?"found":"empty")+'"><b>0'+(t+1)+"\u3000"+(dr.has(t)?Wm[t][3]:["\u56DE\u65CB\u6E7E\u5165\u53E3","\u91D1\u85FB\u6797\u6DF1\u5904","\u53CC\u5C94\u5CE1\u4E2D\u6BB5","\u9ED1\u6697\u7684\u8FB9\u7F18","\u6696\u6D41\u5165\u53E3"][t]+"\u3000\xB7\u3000\u672A\u53D1\u73B0")+"</b>"+(dr.has(t)?"<p>"+e+"</p>":"")+"</article>").join(""),jt("resume","\u8FD4\u56DE")}function mr(i){Ye("folios").hidden=i!=="book",Ye("entries").hidden=i!=="book",Ye("endLinks").hidden=i==="book"||i==="help",Bm(),fn=i,Yt.stop(),Ye("hud").hidden=!0,Ye("veil").hidden=!1,Ye("cover").hidden=!0,Ye("guide").hidden=i==="ending"||i==="book";let e=i==="ending",t=i==="help",n=Gt===1?"\u6C34\u6BCD\u5CE1":"\u94F6\u9C7C\u62F1";jt("heading",e?"\u7FA4\u5C71\u518D\u6B21\u51FA\u53D1":t?"\u7B2C\u4E00\u6B21\u4E0B\u6F5C":"\u60AC\u505C\u5728\u6C34\u4E2D"),jt("overline",e?"\u6F6E \u751F\u3000 /\u3000 \u822A \u7A0B \u5B8C \u6210":"\u7FA4 \u5C71 \u6D04 \u6E38\u3000 /\u3000 \u6F6E \u751F"),jt("resume",e?"\u518D\u6E38\u4E00\u6B21":t?"\u77E5\u9053\u4E86":"\u7EE7\u7EED\u6E38\u52A8"),jt("story",e?`\u5B83\u8FFD\u4E0A\u4E86\u6D04\u6E38\u7684\u65CF\u7FA4\u3002\u8FDC\u5904\u4F20\u6765\u4E24\u77ED\u4E00\u957F\u3002
\u4F60\u5728\u6D77\u56FE\u4E0A\uFF0C\u753B\u4E0B\u4E86\u7B2C\u4E00\u5EA7\u4F1A\u6E38\u52A8\u7684\u5C71\u3002

`+n+"\u3000\xB7\u3000"+Math.floor(Ro/60)+" \u5206 "+Math.round(Ro%60)+` \u79D2
\u4E58\u6D41\u52A0\u901F `+Po+" / 3\u3000\u3000\u6D77\u6D0B\u56DE\u58F0 "+Es.size+" / 5":t?"\u6E38\u5411\u6C34\u4E2D\u7684\u5149\u70B9\u3002\u9760\u8FD1\u540E\u53D1\u51FA\u53CC\u97F3\uFF0C\u677E\u5F00\u65B9\u5411\u952E\uFF0C\u7B49\u5E7C\u9CD0\u9760\u8FD1\u3002\u6309\u4F4F\u501F\u6D41\u5C31\u4F1A\u524D\u8FDB\uFF0C\u540C\u65F6\u53EF\u4EE5\u8C03\u8282\u5DE6\u53F3\u548C\u6DF1\u6D45\u3002":"\u677E\u5F00\u6309\u952E\u5C31\u80FD\u6162\u6162\u505C\u4E0B\u3002\u8BD5\u7740\u5728\u6C34\u6D41\u4E2D\u4FA7\u8EAB\uFF0C\u7528\u53D1\u5149\u7684\u6DA1\u6D41\u8C03\u6574\u65B9\u5411\u3002"),Ye("retry").hidden=i==="book"||t||!e&&H.id<7,Ye("backMenu").hidden=t,jt("retry",e?"\u4F53\u9A8C\u53E6\u4E00\u6761\u8DEF":"\u8FD4\u56DE\u5C94\u53E3")}function lh(){Bm(),fn="title",Yt.stop(),Ye("veil").hidden=!0,Ye("cover").hidden=!1,Ye("hud").hidden=!0,Ye("fresh").hidden=!gr,Ye("enter").disabled=!1,jt("enter",gr?"\u7EE7\u7EED\u65C5\u7A0B":"\u6F5C\u5165\u6D77\u5E95")}function fu(){if(fn==="book"){if(oh==="title")return lh();if(oh!=="play")return mr(oh)}if(fn==="ending"){To(null);return}if(fn==="help"){lh();return}fn="play",Ye("veil").hidden=!0,Ye("hud").hidden=Ao,Yt.open()}function Hm(){Yt.mute=sh=!sh,Ye("speaker").setAttribute("d",sh?"M17 9l5 6M22 9l-5 6":"M16 8q4 4 0 8M19 5q7 7 0 14"),Ye("mute").setAttribute("aria-label",sh?"\u6253\u5F00\u58F0\u97F3":"\u9759\u97F3")}function Lm(i,e){if(i==="Escape"){fn==="play"?mr("pause"):(fn==="pause"||fn==="help"||fn==="book")&&fu();return}if(fn==="book"&&i==="KeyJ"&&!e){fu();return}fn==="play"&&(da.add(i),!e&&((i==="KeyF"||i==="Enter")&&(pa=!0),i==="KeyJ"&&Gm(),i==="KeyH"&&(Ao=!Ao,Ye("hud").hidden=Ao),i==="KeyM"&&Hm()))}function g_(){Ye("enter").onclick=()=>To(gr),Ye("canyon").onclick=()=>{To({id:6,route:0,elapsed:0,tally:0,seen:[]}),H.s=194.3,H.pos.set(ht(H.s),10,-H.s),H.speed=3.7,bt.ray.position.copy(H.pos).add(fe(1.08,-.876,-5.38)),xn("\u5DE6\u8FB9\u662F\u94F6\u9C7C\u62F1\uFF0C\u53F3\u8FB9\u662F\u6C34\u6BCD\u5CE1\u3002",4)},Ye("fresh").onclick=()=>{Om(),To(null)},Ye("logbook").onclick=Ye("read").onclick=Ye("notes").onclick=Gm,Ye("mute").onclick=Hm,Ye("resume").onclick=fu,Ye("pause").onclick=()=>mr("pause"),Ye("how").onclick=()=>mr("help"),Ye("backMenu").onclick=lh,Ye("retry").onclick=()=>{To({id:6,route:0,tally:Po,seen:[...Es].filter(e=>e<2),elapsed:0}),du()},Ye("quality").onclick=()=>{Ts=Ts===1?.68:Ts===.68?1.27:1,Ts>=1&&ir(!0),bt.resize(Ts),jt("quality",(Ts===1?"\u7CBE\u7EC6":Ts<1?"\u6D41\u7545":"\u9AD8\u6E05")+"\u3000\u21BB")},Ye("soundLevel").oninput=e=>Yt.master=Number(e.target.value)/100,Ye("musicLevel").oninput=e=>Yt.music=Number(e.target.value)/100,Yt.music=.82,window.addEventListener("resize",()=>{bt.resize(Ts),fn==="pause"&&bt.renderer.render(bt.scene,bt.cam)}),addEventListener("keydown",e=>{e.metaKey||e.ctrlKey||e.altKey||(fn==="play"&&["Space","ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Enter","KeyF"].includes(e.code)&&e.preventDefault(),Lm(e.code,e.repeat))}),addEventListener("keyup",e=>da.delete(e.code));for(let e of document.querySelectorAll("[data-code]"))e.onpointerdown=t=>{t.preventDefault(),e.setPointerCapture(t.pointerId),Lm(e.dataset.code,!1)},e.onlostpointercapture=()=>da.delete(e.dataset.code);let i=Ye("playfield");i.onpointerdown=e=>{fn==="play"&&(Ui={x:e.clientX,y:e.clientY,begin:Ft},i.setPointerCapture(e.pointerId))},i.onpointermove=e=>{Ui&&(fr=Re((Ui.x-e.clientX)*.007,-2.95,2.95),ur=Re((e.clientY-Ui.y)*.005,-.75,.93))},i.onpointerup=e=>{Ui&&(nn(fr)+nn(ur)<.048&&Ft-Ui.begin<.4&&(pa=!0),Ui=null,fr=0,ur=0)},i.onpointercancel=()=>{Ui=null,fr=0,ur=0},addEventListener("blur",()=>{fn==="play"&&mr("pause")})}function lr(){let i=++H.id;H.age=0,H.stop=0,i===3&&(H.bond=!0),i===17?(Om(),H.speed=1.8,Yt.play("rise",.51,-.32,0,!1,.84),Yt.play("reply",.71,.22,3)):uu.includes(i)&&du()}function b_(){Ee.pulse.value=Ft,Ee.fromPos.value.copy(H.pos),Yt.play("call",.78),H.lastPing=Ft}function x_(i){bt.fx.burst(i,1),Yt.play("reply",.53,Re((i.x-H.pos.x)*.24,-1,1),.21,!1,1.46)}function rh(i,e=.82){Yt.play("reply",.85,(i.x-H.pos.x)*.19,e)}function fa(i){let e=i.x-H.pos.x,t=i.y-H.pos.y,n=[];return nn(e)>1.12&&n.push(e<0?"\u5411\u5DE6":"\u5411\u53F3"),nn(t)>1.05&&n.push(t>0?"\u4E0A\u6D6E":"\u4E0B\u6F5C"),n.join("\uFF0C")||"\u7EE7\u7EED\u5411\u524D"}function v_(i){Wm.forEach(([e,t,n,s],r)=>{if(Es.has(r)||nn(H.s-e)>41)return;let a=km(e,r===2?Gt*11:t,r===2&&Gt<0?11:n),o=a.distanceTo(H.pos);if(o<15&&i){Es.add(r),dr.add(r);try{localStorage.setItem(Vm,JSON.stringify([...dr]))}catch{}bt.fx.burst(a,1),xn("\u6536\u5F55\u56DE\u58F0\u3000\xB7\u3000"+s+"\u3000 "+Es.size+" / 5"),Yt.play("reply",.37,(a.x-H.pos.x)/11,.29,!1,1.78),uu.includes(H.id)&&du();return}bt.fx.cloud.add(...a.toArray(),3.4,.81,1,.53,.12);for(let l=0;l<41;l++){let c=Ft*1.3+l*2.4;bt.fx.cloud.add(a.x+.53*me(c),a.y+.66*$(c),a.z+.051*l-1,.21,.9,1,.73,.19)}o<15&&(![11,12,13].includes(H.id)||H.s<e+4)&&(pr="\u9644\u8FD1\u6709\u91D1\u8272\u56DE\u58F0\uFF0C"+Eo+"\u8BB0\u5F55\u3000\xB7\u3000"+Es.size+" / 5")})}function bn(i){pr||(pr=i)}function y_(i){hr.copy(H.pos);let e=H.pos,t=H.id,n=Number(Rn("KeyW")||Rn("ArrowUp"))-Number(Rn("KeyS")||Rn("ArrowDown")),s=Number(Rn("KeyD")||Rn("ArrowRight"))-Number(Rn("KeyA")||Rn("ArrowLeft")),r=Number(Rn("Space")||Rn("KeyE"))-Number(Rn("KeyC")||Rn("KeyX")),a=(Rn("ShiftLeft")||Rn("ShiftRight"))&&H.bond,o=!s&&!n&&!r&&!a,l=(Rn("KeyQ")||H.pass>0)&&H.bond&&bt.ray.visible&&bt.ray.position.distanceTo(e)<11;H.pass=qn(0,H.pass-i),H.peek=ze(H.peek,Number(l),1-Pt(-i*5)),H.yaw=ze(H.yaw,fr,1-Pt(-i*7)),H.pitch=ze(H.pitch,ur,1-Pt(-i*7));let c=Ni(t,t===6?e.x<ht(H.s)?-1:1:Gt),f=-c.z,h=f-H.s,d=Gt===1&&(t===7||t===8||t===9)||t>=11&&t<=14,u=a&&!d&&t!==6&&t!==17,p=n<0?-4.3:u?10.2:a||n>0?5.7:0;l&&(p=0),t===17&&(p=1.05),t===1&&(p=0),H.stop=o?H.stop+i:0;let b=o&&H.speed>2.8?1.15:4.9;H.speed=ze(H.speed,p,1-Pt(-b*i)),H.boost=ze(H.boost,Number(u),1-Pt(-3.1*i));let g=u&&h<12,m=c.x-e.x,y=c.y-e.y,v=g?1.36:h<7&&t!==6?.82:0,x=0;t===6&&(v=0,h<15&&nn(e.x-ht(H.s))<2.25&&!s&&(H.speed=0),h<18&&nn(e.x-ht(H.s))>2.2&&(v=1.2),!s&&h>=16&&(x=1.35*(ht(H.s+3)-ht(H.s))+.5*(ht(H.s)-e.x))),!u&&h>11&&t!==6&&H.speed>0&&(x=.92*(ht(H.s+3)-ht(H.s)));let S=s?s*5.22:Re(m*v,-5.2,5.2)+x,A=r?r*4.7:Re(y*v,-4.5,4.5);if(t===6&&H.s>203&&H.s<212&&s&&n>=0&&(e.x-ht(H.s))*s<Math.min(7.2,(H.s-203)*1.02+1.1)&&(H.speed=Math.min(H.speed,2.48)),t>=7&&t<=9&&H.s<315&&H.s>208&&H.speed>0){let D=Gt===1?1:-1,U=nt(H.s,304,316),k=ht(H.s+3)+ze(D*10.86,-1,U);s||(S=Re((k-e.x)*2.4,-6,6)),r||(A=Re((ze(D===1?6.1:11.45,5,U)-e.y)*1.74,-4,4)),H.s>303&&Math.abs(k-e.x)>3.4&&(H.speed=Math.min(4.26,H.speed))}(l||t===1||t===17)&&(S=A=0),H.side=ze(H.side,S,1-Pt(-6.8*i)),H.rise=ze(H.rise,A,1-Pt(-7.2*i)),H.tilt=ze(H.tilt,Re(H.rise*.103,-.52,.52),1-Pt(-i*5)),H.bank=ze(H.bank,H.side*.164,1-Pt(-i*5));let T=t>0?Math.min(H.s,-Ni(t-1).z-12):-3;H.s=Re(H.s+i*H.speed,T,t===17?601:f),e.z=-H.s;let E=ht(H.s);if(e.x=Re(e.x+H.side*i,E-16,E+16),t===6&&H.s>202&&H.s<=218){let D=2.2+Re((H.s-202)*.82,0,9.65);e.x=Re(e.x,E-D,E+D)}if(t>=7&&H.s>=218&&H.s<=305&&(Gt===1?e.x=E+Re(e.x-E,8.65,12.38):e.x=E+Re(e.x-E,-13.34,-8.76)),H.s>=188&&H.s<203.5&&t===6){let D=Re((204-H.s)*.61,2.15,8.3);e.x=Re(e.x,E-D,E+D)}t===7&&H.s<218&&(e.x=Re(e.x,E-11.1,E+11.1));let M=pn(e.x,H.s);e.y=Re(e.y+H.rise*i,qn(M+2.22,ze(-18,8.5,nt(H.s,178,189)*(1-nt(H.s,202,211))),Gt===-1&&H.s>233&&H.s<302?5:-30),H.s>233&&H.s<302?15.3:18-ni(H.s)*12);let _=bt.seaFloor,w=bt.player;w.rotation.set(H.tilt,-H.bank*.47,-H.bank*.67,"YXZ");let O=w.quaternion,P=hr.distanceTo(e);P>1.05&&e.lerp(hr,1-1.05/P),_.fit(e,O,_.body,hr)||(e.copy(hr),_.fit(e,O,_.body,null,9)),e.distanceToSquared(hr)>1.4&&(e.copy(hr),_.fit(e,O,_.body,null,3)),H.s=-e.z,H.bond&&H.speed>7&&(H.dash=Mo(H.dash+i,1))}function __(i){let e=bt.ray,t=H.id;ah.copy(e.position);let n=Gt===1&&t>=7&&t<=9||t>=11&&t<=14,s=t===0||t===1&&H.age<3.2||n&&(t!==7&&t!==11||H.age>2.5);e.visible=!s;let r=H.pos.clone(),a=0,o=0;if(t<3)r=Ni(2),r.y+=.32*$(Ft*1.8),r.x+=.6*me(Ft),a=2.62+.18*$(Ft*1.2),t===2&&(r.z=Mo(r.z,H.pos.z-3.05),r.x=ze(r.x,H.pos.x+.52,nt(H.s,21,29)));else if(t===17)r.x+=Mo(H.age*1.42,12),r.y+=.54*H.age,r.z-=4+H.age*2,a=-.55,o=-.21;else if(n)t===7?(r.x-=Mo(12,H.age*6.8),r.z=qn(-208.95,r.z-2.5+H.age*1.6),r.y+=1.2+H.age*4.8,a=1.47,o=-.36):(r.x+=Gt===1?-2-H.age*5:3+H.age*3,r.z-=4+H.age*5,r.y+=H.age*3.5);else{let c=H.boost,f=Ni(t,t===6?r.x<ht(H.s)?-1:1:Gt),h=1-nt(nn(r.z-f.z),1,20);if(r.z-=3.85+1.206*+(t===6)+c*.42+$(Ft*.77)*.26,t===6){let d=r.x-ht(H.s),u=nt(nn(d),3.9,7.3);r.z=ze(qn(-208.38,r.z),r.z,u),r.x+=Math.sign(d)*nt(nn(d),2.27,6.4)*1.36}r.x+=t===6?1.024:ze(1.66+.24*$(Ft*.83),1.6,c)+Re(f.x-r.x,-2,2)*h*.48,r.y+=.19-1.062*+(t===6)+.125*$(Ft*1.66)+Re(f.y-r.y,-2.2,2.2)*h*.54,a=H.pass>0?2.91:-H.bank*.6+.12*$(.65*Ft)-(t===6?.243:0),o=-H.bank*.6+(t===6?.042:.11)*$(Ft)-(t===6?.133:0)}if(t===6&&H.s>203){let c=H.pos.x<ht(H.s)?-1:1,f=nt(H.s,203,209);r.x=ze(r.x,ht(H.s+4)+c*10.7,f),r.y=ze(r.y,c<0?10.68:7.12,f),r.z=Math.min(r.z,H.pos.z-4.08)}if(!n&&Gt!==1&&t>=7&&t<=10&&H.s<318){let c=nt(H.s,296,313);r.x=ze(ht(H.s+4)-10.83,r.x,c),r.y=ze(11.24,r.y,c),a=ze(.043*$(Ft),a,c)}if(!n&&t>=3&&t<17&&(r.z-=Math.max(0,H.speed)*.163),e.visible){if(H.s<184||H.s>319){let c=r.x-ht(-r.z);r.x-=Math.sign(c)*qn(0,nn(c)-8.9)*.94,r.y=qn(r.y,pn(r.x,-r.z)+3.34)}bt.seaFloor.lead(r,e.quaternion,H.pos,ah,t<3||n)}t===0||t===1?e.position.copy(r):e.position.lerp(r,1-Pt(-i*(n?1.6:5.7)));let l=a-e.rotation.y;if(e.rotation.y+=Math.atan2($(l),me(l))*(1-Pt(-i*3.8)),e.rotation.z=ze(e.rotation.z,o,1-Pt(-i*3)),e.rotation.x=.045*me(Ft*1.48)+H.tilt*.32-.293*nt(H.s,175,191)*(1-nt(H.s,202,215)),e.visible){let c=bt.seaFloor;c.lead(e.position,e.quaternion,H.pos,ah,!0)||(c.lead(r,e.quaternion,H.pos,ah,!0),e.position.copy(r))}}function Fm(i,e,t,n=0){let s=Ye(i),r=e.clone().project(bt.cam),a=Re(r.x,-.79,.79),o=Re(r.y,-.57,.54);s.style.left=(a*.5+.5)*100+"%",s.style.top=(.5-o*.5)*innerHeight+n+"px",s.hidden=!1,jt(i,t)}function S_(i){Ft+=i,Ro+=i,pr="",H.age+=i,So=qn(0,So-i),H.awake>=0&&(H.awake+=i);let e=H.id;y_(i),__(i);let t=H.pos,n=H.s,s=Ni(e),r=-s.z-n,a=t.distanceTo(s),o=e>=11&&e<=13,l=e>=3&&e<=5||e===7||e===8||e===15,c=pa&&So===0;pa=!1,c&&(b_(),So=1.36);let f=t.x-ht(n),d=e!==1&&e!==17&&(!o||Ft-H.lastPing<5.7||a<15);if(Ye("target").hidden=Ye("fork").hidden=!0,e===0)a>9&&r<6?bn(fa(s)+"\uFF0C\u9760\u8FD1\u7901\u7FA4"):a>9?bn(ua?"\u6309\u4F4F \u2191 \u6E38\u5411\u524D\u65B9\u7901\u77F3":"\u6309\u4F4F W \u524D\u6E38\uFF0CA / D \u5DE6\u53F3\u79FB\u52A8"):(bn(Eo+"\u5411\u7901\u77F3\u53D1\u51FA\u4E24\u58F0\u77ED\u8BAF"),c&&(lr(),H.awake=0,Yt.play("rise",.88,0,.4),xn("\u542C\uFF0C\u811A\u4E0B\u4F20\u6765\u4E00\u58F0\u4F4E\u9E23\u3002")));else if(e===1)H.age>3.55&&xn("\u4E00\u6574\u5EA7\u73CA\u745A\u7901\uFF0C\u5C55\u5F00\u4E86\u53CC\u9CCD\u3002",2),H.age>=9.6&&(lr(),rh(Ni(2),0),xn("\u8FD8\u6709\u4E00\u53EA\u5C0F\u7684\u3002\u5B83\u597D\u50CF\u5728\u7B49\u4F60\u3002",4.4));else if(e===2)a>9?bn("\u8F7B\u8F7B\u6E38\u8FD1\uFF0C\u522B\u8FFD\u5F97\u592A\u5FEB"):Ft-H.lastPing>4.8?bn(Eo+"\u547C\u5524\u5E7C\u9CD0\uFF0C\u7136\u540E\u677E\u5F00\u65B9\u5411\u952E"):(bn("\u505C\u4E0B\u6765\uFF0C\u7B49\u5B83\u6E38\u5B8C\u6700\u540E\u4E00\u5C0F\u6BB5"),H.stop>.58&&(lr(),H.pass=2.64,bt.fx.burst(bt.ray.position),rh(s,.4),xn("\u4E24\u58F0\u77ED\u9E23\uFF0C\u672B\u5C3E\u53C8\u591A\u51FA\u4E00\u58F0\u3002",4.8)));else if(e===6){let g=Ni(6,1);bn(ua?"\u6309 \u2191 \u524D\u8FDB\uFF0C\u2190 / \u2192 \u9009\u62E9\u8DEF\u5F84":"\u6309 W \u524D\u8FDB\uFF0CA \u5165\u77F3\u62F1\uFF0CD \u5165\u6C34\u6BCD\u5CE1"),r<10&&nn(f)>6.1&&(Gt=f<0?-1:1,lr(),xn(Gt===1?"\u5B83\u7684\u9CCD\u592A\u5BBD\u4E86\u3002\u4F60\u4EEC\u5F97\u5728\u5CE1\u8C37\u53E6\u4E00\u7AEF\u4F1A\u5408\u3002":"\u9C7C\u7FA4\u5F00\u59CB\u4E0A\u5347\u4E86\u3002\u8DDF\u7D27\u5B83\uFF01",4),Gt===1&&Yt.play("reply",.63,-.74,1.8))}else if(l){let g=Gt===1&&e>=7&&e<=8;if(g?bn("\u6CBF\u6C34\u6BCD\u706F\u5149\u524D\u8FDB\u3000\xB7\u3000"+fa(s)):e===3&&H.pass===0?bn(ua?"\u6309\u4F4F\u300C\u501F\u6D41\u300D\u52A0\u901F\uFF0C\u53EF\u540C\u65F6\u63A7\u5236\u65B9\u5411":"\u6309\u4F4F Shift \u8DDF\u968F\u5C3E\u6D41\u52A0\u901F\uFF0C\u677E\u5F00\u6ED1\u884C"):H.age<4&&e===4?bn(ua?"\u677E\u5F00\u53EF\u6ED1\u884C":"\u677E\u5F00 Shift \u6ED1\u884C\uFF0C\u6309\u4F4F Q \u9760\u8FD1\u89C2\u5BDF"):r<8&&a>3.6&&bn(fa(s)+"\uFF0C\u7A7F\u8FC7\u6DA1\u6D41"),r<2.2&&a<=3.65)if(e===3&&H.dash<.12)bn(ua?"\u6309\u4F4F\u300C\u501F\u6D41\u300D\uFF0C\u7A7F\u8FC7\u773C\u524D\u7684\u6DA1\u6D41":"\u6309\u4F4F Shift \u501F\u6D41\uFF0C\u7A7F\u8FC7\u6DA1\u6D41");else{let m=H.boost>.56;e<=5&&m&&Po++,lr(),bt.fx.burst(s,1),g||Yt.play("breath",.24,.23,0,!1,1.65),e<=5&&xn((m?"\u4E58\u6D41\u52A0\u901F":"\u6ED1\u8FC7\u6DA1\u6D41")+"\u3000\xB7\u3000"+(e-2)+" / 3",2.1),e===8&&xn("\u4E24\u6761\u6696\u6D41\u5728\u524D\u9762\u91CD\u65B0\u6C47\u5408\u3002"),e===15&&xn("\u8FDC\u5904\u7684\u7FA4\u5C71\uFF0C\u6B63\u5728\u7B49\u5B83\u3002")}}else e===10?(r<18&&bn("\u987A\u7740\u94F6\u9C7C\u7FA4\u4E0B\u6F5C\u3000\xB7\u3000"+fa(s)),a<7&&(lr(),Yt.play("rise",.4,0,0,!1,.76),xn("\u4E71\u6D41\u51B2\u6563\u4E86\u4F60\u4EEC\u3002\u542C\uFF0C\u9ED1\u6697\u91CC\u8FD8\u6709\u58F0\u97F3\u3002",4.9))):o||e===9||e===14||e===16?(o&&H.age>=1.2&&H.age<1.2+i&&Yt.play("reply",.4,(s.x-t.x)*.17,0,!1,.7),c&&a<=10?(o?(x_(s),xn("\u6C34\u6BCD\u56DE\u5E94\u4E86\u3000\xB7\u3000"+(e-10)+" / 3",2.7)):(rh(s,.47),e===14&&(bt.ray.position.copy(t).add(fe(-6,2,-9)),H.pass=2.2,xn("\u5B83\u8BB0\u5F97\u4F60\u7684\u58F0\u97F3\u3002")),e===9&&(bt.ray.position.copy(t).add(fe(-4,3,-6)),xn("\u53C8\u89C1\u9762\u4E86\u3002\u4E00\u8D77\u5411\u4E0B\u3002")),e===16&&xn("\u4F60\u4EEC\u7684\u6697\u53F7\uFF0C\u7EC8\u4E8E\u4F20\u5230\u4E86\u8FDC\u65B9\u3002",5.4)),lr()):a<=10?bn(Eo+(o?"\u8BA9\u6C34\u6BCD\u53D1\u5149":e===16?"\u56DE\u5E94\u6700\u540E\u4E00\u58F0\u957F\u9E23":"\u56DE\u5E94\u540C\u4F34")):o?(bn(d?fa(s)+"\u3000\xB7\u3000\u8DDD\u79BB "+Math.ceil(a)+" \u7C73":Eo+"\u53D1\u9001\u58F0\u6CE2\uFF0C\u5BFB\u627E\u56DE\u58F0\u7684\u4F4D\u7F6E"),c&&Yt.play("reply",.47,(s.x-t.x)*.2,.6,!1,.81)):r<14&&bn(fa(s)+"\uFF0C\u9760\u8FD1\u58F0\u6E90")):e===17&&(H.age>5.9&&xn("\u5B83\u8F6C\u8FC7\u8EAB\uFF0C\u7B49\u4F60\u4E00\u8D77\u51FA\u53D1\u3002",2.4),H.age>=11&&mr("ending"));if(c&&e>=3&&H.bond&&!o&&e<9&&Gt!==1&&Ft-H.lastPing<.1&&rh(bt.ray.position),v_(c),d&&r<72&&e===H.id&&l&&bt.drift(s,3.3,Ft),d&&e===H.id&&!l&&e!==6){for(let g=0;g<22;g++){let m=.84*Ft+g*1.4;bt.fx.cloud.add(s.x+1.6*$(m),s.y+$(Ft*1.4+g),s.z+me(m),.22,.94,1,.8,.2)}bt.fx.cloud.add(...s.toArray(),3.7,.84,1,.83,.32)}bt.draw(Ft,i,H),Yt.tick(i,H),d&&e===H.id&&a>4.2&&H.peek<.3&&(Fm("target",s,(e===6?"\u5DE6 \xB7 \u94F6\u9C7C\u62F1":o?"\u56DE\u58F0":e===2?"\u5E7C\u9CD0":e===0?"\u7901\u7FA4":l?"\u6C34\u6D41":e===16?"\u65CF\u7FA4":"\u58F0\u6E90")+"\u3000"+Math.ceil(a)+" m",-Re(2350/(a+8),36,117)),e===6&&Fm("fork",Ni(6,1),"\u53F3 \xB7 \u6C34\u6BCD\u5CE1",6));let u=w_[H.id];Gt===1&&H.id===7&&(u="\u7A7F\u8FC7\u72ED\u7A84\u7684\u6C34\u6BCD\u5CE1"),Gt===1&&H.id===8&&(u="\u72EC\u81EA\u6E38\u8FC7\u7B2C\u4E8C\u9053\u4EAE\u6D41");let p=H.id===4||H.id===5&&n<158?"02\u3000\u91D1\u85FB\u6797":H.id===7||H.id===8?Gt===1?"03\u3000\u6C34\u6BCD\u5CE1":"03\u3000\u94F6\u9C7C\u62F1":n>375&&n<489?"04\u3000\u70ED\u6CC9\u70DF\u56F1\u7FA4":M_[H.id<3?0:H.id<6?1:H.id<10?2:H.id<15?3:4];jt("place",p),jt("goal",u);let b=31-t.y+ni(n)*44;ch.log(H,Ft,i,b,H.peek>.18||e===17),jt("depth",b.toFixed(1)+" m \u2193"),jt("sub",Ft<Nm?Um:""),(H.peek>.35||e===17)&&(pr=""),Ye("hint").hidden=!pr,jt("hint",pr),Ye("meter").hidden=H.peek>.35,jt("pace",(H.boost>.41?"\u501F\u6D41\u3000":"\u6F5C\u6E38\u3000")+Math.hypot(H.speed,H.side,H.rise).toFixed(1)+" m/s"),Ye("bar").style.width=Re(nn(H.speed)/10.2*100,3,100)+"%"}function qm(i){let e=Re((i-Dm)*.001,0,.07);Dm=i,fn==="play"&&S_(e),requestAnimationFrame(qm)}var Ye,Yt,Co,ch,km,f_,u_,uu,bt,Ft,Dm,fn,H,da,Ts,sh,Ao,Um,Nm,So,zm,Ui,fr,ur,pa,gr,Es,Ro,Gt,Po,d_,ua,Rn,oh,Vm,m_,dr,Wm,Eo,pr,hr,ah,M_,w_,Xm=xt(()=>{rr();su();cu();Vt();la();lu();Ye=i=>document.getElementById(i),Yt=new ha,Co="migrating.isles.tide.1",ch=eh(Co),km=(i,e,t)=>fe(ht(i)+e,t,-i),f_=[[14,-.5,4.9],[14,-.5,4.9],[29,1,5.5],[72,-4,7.6],[119,5,4.6],[170,-3,10],[218,-10.6,10.75],[251,-10.85,11.56],[282,-11,11.81],[317,-1,5],[352,3,1],[389,-6,-7],[432,6,-10.5],[476,-4,-6],[507,4,-2],[546,1,6],[584,-3,8],[591,0,9]],u_=[[218,9.89,5.96],[251,10.64,5.94],[282,10.65,6.33]],uu=[0,3,4,5,6,7,8,9,10,11,12,13,14,15,16],Ft=0,Dm=0,fn="loading",da=new Set,Ts=1,sh=!1,Ao=!1,Um="",Nm=0,So=0,zm=!1,Ui=null,fr=0,ur=0,pa=!1,gr=null,Es=new Set,Ro=0,Gt=0,Po=0,d_=0,ua=matchMedia("(pointer:coarse)").matches||innerWidth<761,Rn=i=>da.has(i);oh="title",Vm=Co+".log",m_=["\u7B2C\u4E00\u6B21\u542C\u89C1\u73CA\u745A\u6797\u53D1\u51FA\u8106\u54CD\u65F6\uFF0C\u6211\u4EE5\u4E3A\u662F\u6F5C\u6C34\u955C\u88C2\u4E86\u3002\u4E00\u7FA4\u900F\u660E\u7684\u5C0F\u867E\u6B63\u85CF\u5728\u679D\u6748\u95F4\u3002","\u6D77\u8349\u5148\u5411\u5DE6\u5F2F\uFF0C\u9C7C\u7FA4\u624D\u8DDF\u4E86\u8FC7\u53BB\u3002\u5728\u8FD9\u91CC\uFF0C\u6C34\u6D41\u6BD4\u6D77\u56FE\u66F4\u65E9\u544A\u8BC9\u4F60\u4E0B\u4E00\u6B21\u8F6C\u5F2F\u3002","\u6211\u5728\u5CA9\u58C1\u4E0A\u6572\u4E86\u4E24\u58F0\u3002\u5CE1\u8C37\u8FD8\u7ED9\u6211\u56DB\u58F0\u3002\u518D\u7B49\u4E00\u4F1A\u513F\uFF0C\u5E7C\u9CD0\u5728\u540E\u9762\u8865\u4E86\u90A3\u58F0\u719F\u6089\u7684\u957F\u97F3\u3002","\u6211\u4EEC\u7184\u706D\u5934\u706F\u3002\u51E0\u79D2\u949F\u540E\uFF0C\u6574\u5EA7\u5CE1\u8C37\u90FD\u4EAE\u4E86\u8D77\u6765\uFF0C\u50CF\u843D\u5728\u6D77\u5E95\u7684\u661F\u661F\u3002","\u539F\u6765\u6BCF\u5EA7\u5C71\u90FD\u6709\u81EA\u5DF1\u7684\u58F0\u97F3\u3002\u8FD9\u7247\u6D77\u4E0A\uFF0C\u4E00\u5E74\u53EA\u5408\u5531\u4E00\u6B21\u3002"],dr=new Set;try{dr=new Set(JSON.parse(localStorage.getItem(Vm)||"[]"))}catch{}Wm=[[48,6,6,"\u9E7F\u89D2\u73CA\u745A"],[141,-7,6.4,"\u91D1\u85FB\u6797"],[265,0,7.4,"\u5CE1\u8C37\u56DE\u97F3"],[363,-8,-2.5,"\u5FAE\u5149\u6C34\u6BCD"],[528,5,2.4,"\u6D04\u6E38\u4E4B\u6B4C"]];Eo=ua?"\u70B9\u300C\u547C\u5524\u300D":"\u6309 F ",pr="";hr=fe(),ah=fe();M_=["01\u3000\u65E5\u7167\u6D45\u6D77","02\u3000\u56DE\u65CB\u6E7E","03\u3000\u53CC\u5C94\u5CE1","04\u3000\u65E0\u5149\u6D77\u6C9F","05\u3000\u6696\u6D41\u5165\u53E3"],w_=["\u5411\u524D\uFF0C\u5524\u9192\u6C89\u7761\u7684\u6D77\u5E8A","\u671B\u5411\u5347\u8D77\u7684\u73CA\u745A\u6797","\u9760\u8FD1\u5E7C\u9CD0\uFF0C\u53D1\u51FA\u7B2C\u4E00\u58F0\u547C\u5524","\u8DDF\u4E0A\u5E7C\u9CD0\uFF0C\u501F\u6D41\u7A7F\u8FC7\u6DA1\u6D41","\u8D8A\u8FC7\u91D1\u85FB\u6797\u7684\u7B2C\u4E8C\u9053\u6DA1\u6D41","\u5411\u4E0A\u501F\u6D41\uFF0C\u7A7F\u8FC7\u6700\u540E\u4E00\u9053\u6DA1\u6D41","\u5728\u5CE1\u8C37\u5206\u5F00\u524D\u9009\u62E9\u4E00\u6761\u8DEF","\u7A7F\u8FC7\u7B2C\u4E00\u5EA7\u6D77\u8680\u62F1","\u7529\u5F00\u6697\u6D41\uFF0C\u7A7F\u8FC7\u7B2C\u4E8C\u5EA7\u62F1","\u547C\u5524\u540C\u4F34\uFF0C\u8FDB\u5165\u6DF1\u6C34","\u6F5C\u5165\u6D77\u6C9F\uFF0C\u5BFB\u627E\u5931\u6563\u7684\u65CF\u7FA4","\u627E\u5230\u7B2C\u4E00\u76CF\u4F1A\u56DE\u5E94\u7684\u6C34\u6BCD","\u5524\u4EAE\u7B2C\u4E8C\u76CF\u56DE\u97F3\u6C34\u6BCD","\u627E\u5230\u6700\u540E\u4E00\u76CF\u56DE\u97F3\u6C34\u6BCD","\u542C\u89C1\u4E86\u5417\uFF1F\u56DE\u5E94\u5B83\u7684\u547C\u5524","\u8DDF\u5B83\u4E00\u8D77\u56DE\u5230\u4EAE\u6C34","\u5411\u8FDC\u5904\u7684\u7FA4\u5C71\u9053\u522B","\u6E38\u5411\u6696\u6D41"];ih(Ye("playfield")).then(i=>{bt=i,g_(),gr=p_(),lh(),Jl(),requestAnimationFrame(qm)}).catch(i=>{window.tide.fail(i)})});function R_(i){let e=[];function t(h,d,u,p,b,g=1,m=1,y=1,v=0){h.scale(g,m,y),h.rotateZ(v),h.translate(d,u,p),h.index&&(h=h.toNonIndexed()),h.deleteAttribute("uv");let x=new Float32Array(h.attributes.position.count*4),S=new Ze(E_[b]);for(let A=0;A<x.length;A+=4)x[A]=S.r,x[A+1]=S.g,x[A+2]=S.b,x[A+3]=A_[b];h.setAttribute("dye",new At(x,4)),e.push(h)}function n(h,d,u,p,b=0,g=0){t(new Ci(h,d,7,40),b,g,u,p)}function s(h,d,u,p,b,g,m,y=0){t(new Gn(1,18,10),h,d,u,m,p,b,g,y)}function r(h,d,u,p,b,g,m,y){let v=new Kr;v.moveTo(-1+.22,-1),v.lineTo(.74,-1),v.lineTo(1,-.6),v.lineTo(1,.67),v.lineTo(.71,1),v.lineTo(-.79,1),v.lineTo(-1,.72),v.lineTo(-1,-.64),v.closePath();let S=new eo(v,{depth:1,bevelSegments:2,bevelSize:.073,bevelThickness:.09,steps:1});t(S,h,d,u,y,p,b,g,m)}function a(h,d,u,p,b=0,g=0){t(new Mn(h,h,u,28).rotateX(tt/2),b,g,d,p)}function o(h,d,u=0){for(let p=0;p<h;p++){let b=p*tt*2/h+u;d(me(b),$(b),b,p)}}let l=i==="ark",c=i==="pearl"||i==="gate"?5:i==="seal"||i==="vault"?7:i==="shade"?8:4;if(i==="gate")n(1,.026,0,5),n(1.086,.011,0,6),o(8,(h,d,u,p)=>{r(h,d,0,.059,.153,.035,u,2),s(1.04*h,1.04*d,.035,.062,.067,.046,5)});else if(i==="pearl")s(0,0,0,.35,.43,.35,5),n(.54,.033,0,6),o(3,(h,d,u)=>r(.43*h,.43*d,0,.14,.061,.1,u,3));else if(i==="mine")s(0,0,0,.57,.57,.56,1),n(.536,.037,.15,2),o(10,(h,d,u,p)=>{let b=p%2?.21:.27;t(new Hs(.123,b*2,7),.68*h,.68*d,.02,2,1,1,1,u-tt/2),s(.858*h,.858*d,.04,.044,.04,.039,4)}),n(.24,.039,.526,4),s(0,0,.48,.167,.167,.14,4);else{let h=i==="seal"||i==="vault"||i==="iris",d=h?.59:.68;s(0,0,-.12,d,d*.94,.64,1),a(.432,.41,.159,0),n(.488,.065,.36,2),n(.47,.021,.46,3),n(.319,.044,.49,c),s(0,0,.501,.247,.247,.116,c),s(-.072,.076,.607,.053,.037,.024,6),o(12,(u,p,b,g)=>{r(.554*u,.554*p,.069,.111,.097,.19,b,g%3===0?2:1),s(u*.423,p*.423,.459,.023,.023,.021,6),g%2===0&&r(u*.367,p*.367,.505,.042,.011,.018,b,6)}),h?(o(3,(u,p,b)=>{r(.67*u,.67*p,.04,.236,.147,.243,b,2),r(.699*u,.699*p,.292,.171,.112,.038,b,1),r(.741*u,.741*p,.335,.082,.018,.02,b,c)},tt*.5),i==="vault"&&n(.748,.027,-.19,5)):(o(l?8:3,(u,p,b,g)=>{let m=l?.59:.36,y=l?1.23:.83;r(.76*u,.76*p,-.23,.291,.171,.27,b,1),s(y*u,y*p,-.21,m,.244,.391,g%2===0?2:3,b);let v=y+.074;if(r(v*u,v*p,.069,m*.64,.111,.086,b,0),r(v*u,v*p,.171,m*.52,.024,.04,b,c),a(.19,-.153,.57,1,u*(y+m*.85),p*(y+m*.85)),n(.168,.023,.139,2,u*(y+m*.85),p*(y+m*.85)),n(.114,.016,.148,c,u*(y+m*.85),p*(y+m*.85)),l){let x=g%2?1:-1;for(let S=0;S<5;S++){let A=b+.047*x*S*S,T=1.62+S*.106;r(me(A)*T,$(A)*T,-.25-S*.105,.217-S*.021,.139,.187,A,S%2?2:1),r(me(A)*T,$(A)*T,-.041-S*.105,.086,.066,.024,A,c)}}},-tt/2),l&&(n(1.14,.053,-.38,6),n(1.85,.069,-.45,1),n(1.92,.032,-.45,4)))}let f=or(e);for(let h of e)h.dispose();return f}function C_(){return new dt({uniforms:{...Ee,charge:{value:0},blow:{value:0},veil:{value:0}},side:Bt,vertexShader:ln+`
 attribute vec4 dye;
 void main(){
  col=dye.rgb;lit=dye.a;coord=position;chart=uv;blink=0.;
  p=(modelMatrix*vec4(position,1.)).xyz;
  N=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:ln+ti+`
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
 }`})}function jm(i){let e={},t={},n=[],s=i.fx.cloud,r=S=>{e[S]||(e[S]=R_(S),t[S]=[]);let A=t[S].pop();return A||(A=new vt(e[S],C_()),i.scene.add(A)),n.push([A,S]),A.visible=!0,A},a=3500,o=new Float32Array(a*6),l=new Float32Array(a*6),c=new ot;c.setAttribute("position",new At(o,3).setUsage(ei)),c.setAttribute("color",new At(l,3).setUsage(ei));let f=new Gs(c,new dt({transparent:!0,depthWrite:!1,blending:Zn,vertexColors:!0,vertexShader:"varying vec3 c;void main(){c=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"}));f.frustumCulled=!1,f.renderOrder=8,i.scene.add(f);let h=0;function d(S,A,T,E=1){if(!(h>=o.length)){o[h]=S.x,o[h+1]=S.y,o[h+2]=S.z,o[h+3]=A.x,o[h+4]=A.y,o[h+5]=A.z;for(let M=0;M<6;M++)l[h+M]=T[M%3]*E;h+=6}}let u=[1,.36,.08],p=[.22,.9,1],b=[1,.14,.081],g=[],m=[];function y(S,A=0,T=35){for(let E=0;E<T;E++){let M=fe(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(1+Math.random()*6);m.push({p:S.clone(),vel:M,age:0,life:.24+Math.random()*.66,c:A===1?p:A===2?b:u})}}function v(S,A,T=0){g.push({start:S.clone(),end:A.clone(),age:0,type:T})}function x(S,A,T,E){for(let[w,O]of n)w.visible=!1,t[O].push(w);n.length=h=0;let M=[],_=S.nextRing();for(let w of S.targets){if(w.dead||w.p.z<A.position.z-48)continue;let O=r(w.kind);if(O.position.copy(w.p),O.scale.setScalar(w.radius),O.rotation.set(.13*$(T*1.4+w.seed),.18*me(T*1.7+w.seed),w.spin*T+w.seed),O.material.uniforms.blow.value=Re(w.flash*9,0,1),O.material.uniforms.charge.value=w.warn>0?1:0,O.material.uniforms.veil.value=w.shield?1:0,w.kind==="seal"&&M.push(w.p),w.kind==="gate"||w.kind==="pearl"){O.rotation.set(0,0,T*.68+w.seed);let U=1.12*(1-Re((Math.abs(i.ray.position.z-w.p.z)-1.18)/2,0,1));if(O.scale.setScalar(w.radius+U),s.add(w.p.x,w.p.y,w.p.z,w.radius*2.23,.22,.16,1,.85),w.net&&w===_){let k=w.p,R=O.scale.x*1.06,I=9.7,L=Re((21-(S.state.pos.z-k.z))/6,0,1);for(let z=-14;z<=14;z++){let V=z*.68,J=Math.sqrt(Math.max(0,R*R-V*V));for(let X of[-1,1]){let Q=(W,Z)=>fe(k.x+W*.87-Z*.493,k.y+W*.493+Z*.87,k.z);for(let W=0;W<2;W++){let Z=W?Q(V,X*J):Q(X*J,V),te=W?Q(V,X*I):Q(X*I,V);d(Z,te,b,L*(.66+.22*me(z+T*4))),J>0&&s.add(...Z.toArray(),.39,.81*L,1,.12,.08)}}}}continue}let P=w.warn>0,D=w.p;if(s.add(D.x,D.y,D.z+.54*w.radius,(P?3.32:1.77)*w.radius,P?.83:.58,...w.shield?p:P?b:u),w.shield)for(let U=0;U<48;U++){let k=U*tt/24+T*.21,R=w.radius*.83,I=L=>fe(D.x+R*me(L),D.y+R*$(L),D.z+.68*w.radius);d(I(k),I(k+.114),p,.67)}if(w.warn>0&&w.mark){let U=1-w.warn/w.warning,k=w.mark,R=fe().lerpVectors(w.p,k,.02),I=fe().lerpVectors(w.p,k,1);for(let L=0;L<38;L+=2){let z=(L+T*5%1)/38;d(fe().lerpVectors(R,I,z),fe().lerpVectors(R,I,z+.034),b,.43+.42*U)}if(w.laser&&w.warn<.29)for(let L=0;L<9;L++){let z=.046*L-.2;d(R.clone().add(fe(z,0,0)),I.clone().add(fe(z,0,0)),b,.86)}}}if(M.length){let w=i.ray.position;for(let O of M){let P=O.y-w.y;for(let D=-4;D<=4;D++){let U=w.clone().add(fe(.34*D,-.28+.127*$(D+T),D*.078)),k=fe().lerpVectors(O,U,.56);k.y-=.122+.1*$(D*.61+T*3),d(O,k,u,.44),d(k,U,u,.56)}for(let D=0;D<2;D++)d(O,w.clone().add(fe(D?.12:-.12,P*.16,0)),u,.88)}if(M.length>1)for(let O=0;O<M.length;O++){let P=M[O],D=M[(O+1)%M.length];for(let U=0;U<28;U++){let k=U/28,R=fe().lerpVectors(P,D,k),I=fe().lerpVectors(P,D,k+.024);d(R,I,u,.67)}}}for(let w=g.length-1;w>=0;w--){let O=g[w],P=O.type===2?b:p,D=1-O.age/.157,U=fe().lerpVectors(O.start,O.end,Re(O.age*6,0,1));for(let R=-3;R<=3;R++)d(U.clone().add(fe(.018*R,.008*R,0)),O.end,P,D*(R===0?1:.38));let k=fe().lerpVectors(O.start,O.end,Re(.55+O.age*7,0,1));s.add(...k.toArray(),1.5,D,...P),(O.age+=E)>.156&&g.splice(w,1)}for(let w=m.length-1;w>=0;w--){let O=m[w],P=1-O.age/O.life,D=O.p.clone().addScaledVector(O.vel,.043);d(O.p,D,O.c,P),s.add(O.p.x,O.p.y,O.p.z,.117+.32*P,P,...O.c),O.p.addScaledVector(O.vel,E),O.vel.multiplyScalar(Math.exp(-E*2.2)),(O.age+=E)>=O.life&&m.splice(w,1)}for(let w of S.bullets){let O=w.p,P=O.clone().addScaledVector(w.vel,-.057);d(O,P,b,.92),s.add(...O.toArray(),1.59,.96,1,.118,.012),s.add(...O.toArray(),.389,1,1,.77,.49)}if(S.pulse>0){let w=1-S.pulse/.79,O=S.origin;for(let P=0;P<84;P++){let D=P*tt/42;for(let U of[-1,1]){let k=I=>fe(O.x+me(I)*w*10,O.y+$(I)*w*7.9,O.z-w*(15+3*U*me(2*I))),R=k(D);d(R,k(D+.076),p,(1-w)*.91),P%3===0&&s.add(...R.toArray(),1.19,.43*(1-w),...p)}}}c.setDrawRange(0,h/3);for(let w of Object.values(c.attributes))w.needsUpdate=!0}return{paint:x,bolt:v,burst:y,reset(){m.length=g.length=0}}}var E_,A_,Ym=xt(()=>{$t();eu();Vt();E_=[529952,2505542,11757876,11914694,16739894,6618086,15717537,15903303,12154351],A_=[0,0,0,0,1,1,0,1,1]});function pu(i){let e=P_[i].join(""),t=n=>Array.from(e,(s,r)=>s===n?r:-1).filter(s=>s>=0);return{pilot:e.indexOf("@"),blocks:t("$"),holes:t("*"),walls:t("#")}}function mu(i,e){let t=i.pilot,n=t+e,s=n+e,r=(o,l)=>l<0||l>41||Math.abs(o%7-l%7)>1||i.walls.includes(l);if(r(t,n))return;let a=i.blocks;if(a.includes(n)){if(r(n,s)||a.includes(s))return;a=a.map(o=>o===n?s:o)}return{...i,pilot:n,blocks:a}}function Km(i){let e=[[i,[]]],t=new Set;for(let n=0;n<e.length&&n<125e3;n++){let[s,r]=e[n];if(gu(s))return r;for(let a of I_){let o=mu(s,a);if(!o)continue;let l=o.blocks.slice().sort((c,f)=>c-f).reduce((c,f)=>c*42+f,o.pilot);if(!t.has(l)){if(t.add(l),o.blocks!==s.blocks){let c=s.pilot+2*a,f=h=>o.walls.includes(h)||h<0||h>41||Math.abs(c%7-h%7)>1;if(!o.holes.includes(c)&&(f(c-1)||f(c+1))&&(f(c-7)||f(c+7)))continue}e.push([o,r.concat(a)])}}}}var P_,I_,gu,Jm=xt(()=>{P_=[[".......","..#..*.",".......","...$...","...@.#.","......."],[".......",".*...*.","..#.#..","..$.$..","...@...","......."],[".....#.",".#..*..","..$....",".#..$..",".*..#..","...@..."],["..*....",".##..*.","....$..",".$.#...","....#..","....@.."],["...*...",".#...*.","..$.$..","*....##","..$....",".....@."],["...#...",".#...*.","..$....","....$#.",".*.#...",".....@."],["*...#..","..$..*.","...#...","..$.$..",".#.....","..@..*."],[".*..#..","...$..*",".#..$..","...#...","..$....",".*...@."]];I_=[-7,1,7,-1];gu=i=>i.blocks.every(e=>i.holes.includes(e))});var zi,bu,uh,hh,pT,fh,Io,br,D_,Qm,ft,Ln,Zm,$m,Oi,Do,L_,ma,F_,dh,Lo=xt(()=>{Vt();Jm();({sin:zi,cos:bu,hypot:uh,abs:hh,PI:pT,min:fh,max:Io,atan2:br,round:D_,floor:Qm}=Math),ft=(i=0,e=0)=>({x:i,y:e}),Ln=(i,e)=>uh(i.x-e.x,i.y-e.y),Zm=(i,e)=>br(zi(e-i),bu(e-i)),$m=i=>i%2===0?1:-1,Oi=[{place:"\u7EEF\u73CA\u80B2\u573A",boss:"\u7EEF\u51A0\u72EE\u9C89",gate:1,phases:5,last:4,type:"\u62A4\u9001 \xB7 \u5F15\u8BF1",seal:"\u73CA\u679D",story:"\u62D6\u7F51\u60CA\u6563\u4E86\u9C7C\u82D7\u3002\u5E7C\u9CD0\u627E\u5230\u4E86\u51E0\u5904\u8FD8\u5728\u53D1\u5149\u7684\u73CA\u745A\u5DE2\uFF0C\u53EF\u9886\u8DEF\u7684\u9C7C\u90FD\u4E0D\u89C1\u4E86\u3002",brief:"\u9760\u8FD1\u91D1\u8272\u9C7C\u7FA4\uFF0C\u5B83\u4EEC\u4F1A\u8DDF\u7740\u4F60\u3002\u628A\u5B83\u4EEC\u5E26\u8FDB\u9752\u8272\u73CA\u745A\u5DE2\u3002\u7559\u5FC3\u6E38\u52A8\u7684\u523A\u7403\uFF0C\u51B2\u523A\u53EF\u4EE5\u7A7F\u8FC7\u5371\u9669\u533A\u3002",clash:"\u72EE\u9C89\u53EA\u76EF\u7740\u4F60\u3002\u6E38\u5230\u7F51\u7B3C\u540E\u9762\uFF0C\u7B49\u7EA2\u7EBF\u9501\u6B7B\u518D\u95EA\u5F00\uFF0C\u8BA9\u5B83\u81EA\u5DF1\u649E\u788E\u56DB\u5EA7\u7F51\u7B3C\u3002",end:"\u9C7C\u82D7\u4ECE\u7F51\u7B3C\u91CC\u6D8C\u4E86\u51FA\u6765\u3002\u72EE\u9C89\u6536\u8D77\u957F\u523A\uFF0C\u7ED9\u5E7C\u9CD0\u8BA9\u51FA\u4E00\u6761\u6C34\u9053\u3002"},{place:"\u9E23\u6676\u51B0\u7A79",boss:"\u6781\u5149\u6C34\u6BCD",gate:3,phases:8,last:4,type:"\u89C2\u5BDF \xB7 \u56DE\u58F0",seal:"\u51B0\u6676",story:"\u51B0\u4E0B\u85CF\u7740\u4E00\u6761\u7528\u58F0\u97F3\u6253\u5F00\u7684\u822A\u9053\u3002\u5E7C\u9CD0\u6572\u54CD\u7B2C\u4E00\u7C07\u51B0\u6676\uFF0C\u8FDC\u5904\u54CD\u8D77\u4E86\u56DE\u5E94\u3002",brief:"\u8BB0\u4F4F\u51B0\u6676\u4F9D\u6B21\u4EAE\u8D77\u7684\u7F16\u53F7\uFF0C\u518D\u6309\u987A\u5E8F\u6E38\u5230\u5B83\u4EEC\u4E0A\u9762\u3002\u53EF\u4EE5\u53CD\u590D\u91CD\u542C\uFF0C\u4E5F\u53EF\u4EE5\u8BF7\u6C42\u4E0B\u4E00\u6B65\u63D0\u793A\u3002",clash:"\u6781\u5149\u6C34\u6BCD\u628A\u56DE\u58F0\u6298\u4E86\u56DE\u6765\u3002\u4ECE\u6700\u540E\u4EAE\u8D77\u7684\u51B0\u6676\u5F00\u59CB\uFF0C\u5012\u7740\u6E38\u5B8C\u6BCF\u6BB5\u56DE\u58F0\u3002",end:"\u51B0\u58C1\u88C2\u5F00\u4E00\u9053\u94F6\u8272\u7684\u7F1D\uFF0C\u56DB\u9053\u56DE\u58F0\u5408\u6210\u4E86\u6210\u5E74\u5C7F\u9CD0\u7684\u547C\u5524\u3002"},{place:"\u96FE\u6C89\u8239\u575E",boss:"\u5B88\u706F\u9B9F\u9C47",gate:4,phases:5,last:4,type:"\u6F5C\u884C \xB7 \u6253\u635E",seal:"\u8239\u949F",story:"\u6253\u635E\u8239\u5728\u8FD9\u7247\u6697\u7901\u7559\u4E0B\u4E86\u65E7\u822A\u6807\u3002\u627E\u56DE\u822A\u6807\u7684\u94DC\u82AF\uFF0C\u624D\u80FD\u70B9\u4EAE\u901A\u5F80\u6DF1\u6D77\u7684\u822A\u7EBF\u3002",brief:"\u6E38\u8FDB\u91D1\u5708\u540E\u505C\u4F4F\u6253\u635E\u3002\u63A2\u706F\u626B\u8FC7\u6765\u65F6\u677E\u5F00\u65B9\u5411\u952E\u5C4F\u606F\uFF0C\u6216\u85CF\u8FDB\u9752\u8272\u6D77\u8349\u3002\u5149\u4E0B\u79FB\u52A8\u4F1A\u589E\u52A0\u8B66\u6212\u3002",clash:"\u5B88\u706F\u9B9F\u9C47\u6B63\u5728\u641C\u5BFB\u54CD\u58F0\u3002\u8D34\u8FD1\u56DB\u76CF\u951A\u706F\uFF0C\u9759\u6B62\u62C6\u9664\u3002\u5149\u91CC\u79FB\u52A8\u592A\u4E45\uFF0C\u5B83\u5C31\u4F1A\u6251\u8FC7\u6765\u3002",end:"\u6700\u540E\u4E00\u76CF\u951A\u706F\u7184\u706D\uFF0C\u9B9F\u9C47\u4E0D\u518D\u8FFD\u9010\u5012\u5F71\u3002\u8239\u949F\u91CD\u65B0\u6307\u5411\u6D77\u6C9F\u3002"},{place:"\u7194\u810A\u65AD\u5C42",boss:"\u7384\u6B66\u5DE8\u87AF",gate:5,phases:8,last:5,type:"\u63A8\u77F3 \xB7 \u6CC4\u538B",seal:"\u7384\u6B66",story:"\u6D77\u5E8A\u4E0B\u7684\u5CA9\u6D46\u9876\u5F00\u4E86\u70ED\u6CC9\u3002\u628A\u84DD\u8272\u51B7\u5CA9\u63A8\u5230\u6A59\u8272\u55B7\u53E3\u4E0A\uFF0C\u7ED9\u65B0\u751F\u7684\u73CA\u745A\u7559\u4E00\u7247\u51C9\u6C34\u3002",brief:"\u65B9\u5411\u952E\u6BCF\u6B21\u79FB\u52A8\u4E00\u683C\uFF0C\u9876\u4F4F\u51B7\u5CA9\u5373\u53EF\u63A8\u52A8\u3002\u77F3\u5934\u53EA\u80FD\u63A8\uFF0C\u4E0D\u80FD\u62C9\u3002\u652F\u6301\u64A4\u9500\u3001\u91CD\u7F6E\u4E0E\u5355\u6B65\u63D0\u793A\u3002",clash:"\u5DE8\u87AF\u6B63\u5728\u6572\u788E\u6D77\u5E8A\u3002\u518D\u5C01\u4F4F\u4E09\u7EC4\u55B7\u53E3\u3002\u7EA2\u5708\u843D\u4E0B\u524D\u79FB\u5F00\u6216\u95EA\u907F\uFF0C\u5DF2\u63A8\u597D\u7684\u77F3\u5934\u4E0D\u4F1A\u88AB\u9707\u6563\u3002",end:"\u84B8\u6C7D\u6563\u5F00\uFF0C\u5DE8\u87AF\u4ECE\u707C\u70ED\u7684\u7532\u58F3\u4E0B\u8131\u8EAB\u3002\u4E00\u6761\u5411\u4E0A\u7684\u6025\u6D41\u6258\u8D77\u4E86\u4F60\u4EEC\u3002"},{place:"\u9010\u96F7\u6D0B\u6D41",boss:"\u82CD\u96F7\u6D77\u86C7",gate:7,phases:6,last:3,type:"\u9A91\u9CD0 \xB7 \u7ADE\u901F",seal:"\u96F7\u9CDE",story:"\u6700\u540E\u4E09\u6761\u9501\u94FE\u62F4\u5728\u6D77\u86C7\u80CC\u4E0A\u3002\u8DB4\u7A33\uFF0C\u5E7C\u9CD0\u8981\u501F\u8FD9\u91CC\u7684\u9AD8\u901F\u6D0B\u6D41\u8FFD\u4E0A\u5B83\u3002",brief:"\u6A2A\u5411\u64CD\u63A7\u5E7C\u9CD0\uFF0C\u9006\u7740\u4FA7\u6D41\u7A7F\u8FC7\u91D1\u8272\u822A\u6807\u3002\u524D\u63A8\u52A0\u901F\uFF0C\u540E\u62C9\u51CF\u901F\u3002\u8EB2\u5F00\u6F29\u6DA1\uFF0C\u6BCF\u6BB5\u8FBE\u6807\u540E\u8FDB\u5165\u4E0B\u4E00\u6BB5\u3002",clash:"\u8FFD\u4E0A\u6D77\u86C7\uFF0C\u6536\u96C6\u822A\u6807\u7ED9\u9501\u94FE\u5145\u80FD\u3002\u51B2\u8FC7\u7EC8\u70B9\u65F6\u81EA\u52A8\u89E3\u5F00\u4E00\u6761\u3002\u7535\u5899\u53EA\u6709\u91D1\u8272\u822A\u6807\u5904\u7559\u6709\u7F3A\u53E3\u3002",end:"\u6D77\u86C7\u7529\u6389\u6700\u540E\u4E00\u6761\u9501\u94FE\u3002\u4E94\u679A\u6F6E\u5370\u540C\u65F6\u53D1\u4EAE\uFF0C\u8FDC\u65B9\u53EA\u5269\u6355\u635E\u6BCD\u8230\u3002"}],Do=i=>ft((i%7-3)*2.09,(2.5-Qm(i/7))*2.09),L_=[ft(-7.7,1.7),ft(-3.3,-3.7),ft(3.3,-3.7),ft(7.7,1.7)],ma=["#8dffec","#ffce79","#eaacff","#a6cdff"],F_=[["\u6D77\u8475\u6447\u7BEE","\u6591\u6593\u7901\u76D8","\u8D64\u679D\u8FF7\u6E7E","\u80B2\u5E7C\u6696\u6D41","\u649E\u7834\u7F51\u7B3C"],["\u521D\u9E23","\u6298\u5149\u957F\u5ECA","\u6D6E\u51B0\u5927\u5385","\u6F6E\u58F0\u7BA1\u98CE\u7434","\u955C\u4E2D\u5E94\u7B54","\u5BD2\u661F\u98A4\u97F3","\u53CC\u91CD\u5012\u5F71","\u6700\u540E\u7684\u56DE\u58F0"],["\u9508\u951A\u6E7E","\u503E\u8986\u7684\u8239\u8179","\u8D70\u79C1\u822A\u9053","\u9057\u5FD8\u7684\u706F\u5854","\u7184\u706D\u951A\u706F"],["\u7B2C\u4E00\u5757\u51B7\u5CA9","\u53CC\u751F\u6CC9","\u88C2\u9699","\u65AD\u6865","\u6CB8\u6C34\u6C60","\u5DE6\u87AF","\u53F3\u87AF","\u7532\u58F3\u4E4B\u4E0B"],["\u8DC3\u6D6A","\u9006\u98CE\u6E7E","\u6DA1\u773C","\u8FFD\u5C3E","\u65AD\u96F7","\u6700\u540E\u7684\u9501\u94FE"]],dh=class{constructor(e){this.g=e;let t=e.run;this.id=t.sea,this.def=Oi[this.id],this.part=t.part,this.name=F_[this.id][this.part],this.boss=this.part>=this.def.last,this.p=ft(0,-3.5),this.dir=0,this.v=ft(),this.cam=0,this.t=0,this.cool=0,this.dash=0,this.shield=1.3,this.focus=0,this.flash=0,this.charge=0,this.count=0,this.required=1,this.strike=0,this.pulse=0,this.hintTime=0,this.hintText="",this.wait=0,this.won=!1,this.shots=[],this.beast=ft(0,6),this.beast.angle=0,this.extra=[],this.goals=[],this.hazards=[],this.bounds=[-5.75,5.75];let n=this.part;if(this.id===0){if(this.boss)this.goals=[ft(-6.8,1),ft(6.8,1),ft(-4,-3.5),ft(4,-3.5)],this.beast=ft(0,6.7),this.origin=ft(0,6.7),this.attackTime=0;else{let s=[2,3,3,4][n];for(let r=0;r<s;r++){let a=$m(r+n)*6.9;this.goals.push({...ft(a,3+r*22),home:ft(-a*.95,14+r*22)});for(let o=0;o<=n;o++)this.hazards.push({...ft(0,6+r*22+o*3.15),seed:r*1.6+o*1.95})}this.bounds[1]=this.goals.at(-1).home.y+4}this.required=this.goals.length}else if(this.id===1){this.goals=L_.map(o=>({...o})),this.p=ft(0,0);let s=[3,4,5,6,3,4,5,6][n],r=-1;this.sequence=[];let a=(e.run.chartSeed||1789)+n*1291;for(let o=0;o<s;o++){a=Math.imul(a,1664525)+1013904223>>>0;let l=(a>>>13)%4;l===r&&(l=(l+1+a%3)%4),this.sequence.push(l),r=l}if(this.answer=this.boss?this.sequence.slice().reverse():this.sequence.slice(),n>=2){let o=n%4;this.goals=this.goals.map((l,c)=>this.goals[(c+o)%4])}this.required=s,this.replay(),this.beast=ft(0,5.2)}else if(this.id===2){if(this.boss)this.goals=[ft(-7.8,3.1),ft(7.8,3.1),ft(-6.7,-4),ft(6.7,-4)],this.beast=ft(0,5.8),this.hazards=[{...this.beast,reach:18}],this.extra=[ft(-3,0),ft(3,.6)];else{for(let s=0;s<3+(n>=2?1:0);s++){let r=$m(s+n);this.goals.push(ft(r*7.5,7+s*22)),this.hazards.push({...ft(-r*8.8,13+s*22),reach:20,seed:s*2.08}),this.extra.push(ft(r*1.4,1+s*22)),n>1&&this.hazards.push({...ft(r*9.5,19+s*22),reach:15,seed:s*3.7})}this.bounds[1]=this.goals.at(-1).y+5}this.required=this.goals.length,this.scare=0}else if(this.id===3)this.board=pu(n),this.undo=[],this.p=Do(this.board.pilot),this.lastKey=0,this.repeat=0,this.required=this.board.holes.length,this.hitIn=5.2,this.beast=ft(0,9.5);else{this.speed=9,this.p=ft(0,0),this.splits=0;let s=[14,17,20,15,17,20][n];this.required=Math.ceil(s*[.5,.58,.61,.58,.64,.69][n]);for(let r=0;r<s;r++){let a=6.45*zi(.99*r+n*.73)*(.85+.15*bu(.74*r+n));this.goals.push({x:a,y:24+r*18}),r>0&&this.hazards.push(ft(Re(-a*.68+3.7*zi(r*2.13),-8,8),16+r*18))}this.finish=this.goals.at(-1).y+8}}message(e,t=1.35){this.g.tell(e,t)}fx(e,t=!0){this.shots.push({x:e.x,y:e.y,t:this.t,ok:t}),this.g.sound(t?"ring":"alert",e.x*.066)}success(e){e.done=!0,this.fx(e),this.count++,this.g.run.points+=120}hurt(){this.shield>0||this.dash>0||this.won||(this.shield=1.6,this.flash=.51,this.fx(this.p,!1),this.g.sound("hurt"),this.g.run.hurt++,--this.g.run.hp<=0&&(this.g.run.hp=0,this.g.mode="dead",this.g.ui.end(!1)))}replay(){this.echo=-.6,this.lit=-1,this.was=-1}tick(e,t){let n=this.g,s=n.run;s.time+=e,this.t+=e,n.duration-=e,this.shots=this.shots.filter(r=>this.t-r.t<.84);for(let r of["cool","dash","shield","flash","hintTime","pulse","strike"])this[r]=Io(0,this[r]-e);if(!this.won)t.dash&&this.cool<=0&&(this.cool=1.47,this.shield=Io(this.shield,.48),this.dash=.24,this.burst=ft(t.x,t.y),n.sound("dash")),this.id!==3&&this.id!==4&&this.swim(e,t),this.id===0&&this.nursery(e,t),this.id===1&&this.echoes(e,t),this.id===2&&this.stealth(e,t),this.id===3&&this.boulders(e,t),this.id===4&&this.race(e,t),this.count>=this.required&&!this.won&&n.mode!=="dead"&&(this.id!==4||this.p.y>=this.finish)&&(this.won=!0,this.wait=1.45,this.finishStep());else if((this.wait-=e)<=0){n.nextSeaStep(this);return}t.dash=t.sonar=t.ult=!1,n.hurt=this.flash,n.state.boost=this.dash>0?1:this.id===4?.79:.26,n.state.id=this.id===2?13:5,n.state.bond=!0,n.audio.tick(e,n.state),n.seaView.draw(this,e)}finishStep(){let e=this.g,t=e.run;e.sound("release"),t.points+=this.boss?820:380,t.hp=fh(t.life,t.hp+1),this.flash=0,this.message(this.part===this.def.phases-1?"\u83B7\u5F97\u6F6E\u5370\u3000\xB7\u3000"+this.def.seal:"\u901A\u8FC7\u3000\xB7\u3000"+this.name,1.45),this.part===this.def.phases-1&&e.audio.play("reply",.59)}swim(e,t){let n=this.p,s=this.dash>0?13:this.id===2?4.48:this.id===1?5.84:5.08,r=t.x,a=t.y;this.dash>0&&(r=this.burst.x,a=this.burst.y);let o=1-Math.exp(-e*15);this.v.x=ze(this.v.x,r*s,o),this.v.y=ze(this.v.y,a*s,o),n.x=Re(n.x+this.v.x*e,-10.65,10.65),n.y=Re(n.y+this.v.y*e,...this.bounds),(r||a)&&(this.dir+=Zm(this.dir,br(r,a))*fh(1,e*12)),this.bounds[1]>9&&(this.cam=ze(this.cam,n.y+2.3,1-Math.exp(-e*6.7)))}nursery(e,t){let n=this.p;if(this.boss){let s=this.beast;this.attackTime+=e;let r=this.attackTime;if(r<2.74)s.x=8*zi(.9*this.t),s.y=7.6,this.origin=ft(s.x,s.y),this.mark=ft(n.x,n.y);else if(r<3.48)this.held||(this.held=!0,this.g.sound("alert"));else if(r<4.48){let a=this.origin,o=this.mark,l=uh(o.x-a.x,o.y-a.y)||1,c=fh(21,(r-3.48)*23);s.x=a.x+(o.x-a.x)*c/l,s.y=a.y+(o.y-a.y)*c/l;for(let f of this.goals)if(!f.done&&Ln(s,f)<2.08){this.success(f),this.g.run.saved++,this.g.sound("break"),this.strike=1.1,this.attackTime=4.48,this.back=ft(s.x,s.y);break}!this.strike&&Ln(n,s)<2&&this.hurt(),this.back=ft(s.x,s.y)}else{let a=Re((r-4.48)/1.5,0,1);s.x=ze(this.back.x,8*zi(.9*this.t),a),s.y=ze(this.back.y,7.6,a),a>=1&&(this.attackTime=0,this.held=!1)}s.angle=r<4.48?br(this.mark.x-this.origin.x,this.mark.y-this.origin.y):0}else{let s=this.goals[this.count];if(!s)return;!s.follows&&Ln(s,n)<1.66&&(s.follows=!0,this.fx(s),this.message("\u9C7C\u82D7\u8DDF\u4E0A\u4E86\u3000\xB7\u3000\u9001\u56DE\u9752\u8272\u73CA\u745A\u5DE2")),s.follows&&Ln(s.home,n)<1.79&&(this.success(s),this.g.run.saved++,this.g.audio.play("reply",.26));for(let r of this.hazards)r.repel=(r.repel||0)*Math.exp(-e*1.65),r.x=Re(7.65*zi(this.t*(.54+.04*this.part)+r.seed)+r.repel,-11,11),Ln(r,n)<1.31&&this.hurt();if(this.target=s.follows?s.home:s,t.sonar&&this.pulse<=0&&(this.pulse=2.15,this.g.sound("wave")),this.pulse>1.55)for(let r of this.hazards)Ln(r,n)<4&&(r.repel=(r.x>=n.x?1:-1)*5.1)}}echoes(e,t){if(t.sonar&&this.echo===null&&this.replay(),t.ult&&(this.hintTime=2.5,this.g.sound("wave")),this.echo!==null){this.echo+=e;let r=Qm(this.echo/.98),a=r>=0&&r<this.required&&this.echo%.98<.78?this.sequence[r]:-1;a!==this.lit&&a>=0&&(this.fx(this.goals[a]),this.g.audio.play(a<2?"call":"reply",.24,this.goals[a].x*.097,0,!1,[.81,1.24,.91,1.32][a])),this.lit=a,r>=this.required&&(this.echo=null,this.was=-1,this.message(this.boss?"\u5012\u5E8F\u56DE\u5E94\u3000\xB7\u3000\u4ECE\u6700\u540E\u4E00\u679A\u5F00\u59CB":"\u987A\u5E8F\u56DE\u5E94\u3000\xB7\u3000\u4ECE\u7B2C\u4E00\u679A\u5F00\u59CB"));return}let s=this.goals.findIndex(r=>Ln(r,this.p)<1.56);s>=0&&this.was!==s&&(s===this.answer[this.count]?(this.fx(this.goals[s]),this.count++,this.g.run.points+=95,this.hintTime=0):(this.fx(this.goals[s],!1),this.hintTime=2.2,this.message("\u56DE\u58F0\u504F\u4E86\u3000\xB7\u3000\u8DDF\u7740\u4EAE\u8D77\u7684\u51B0\u6676\u7EE7\u7EED"))),this.was=s}stealth(e,t){let n=this.p,s=this.beast;this.scare=Io(0,this.scare-e),this.hidden=this.extra.some(o=>Ln(n,o)<2.12)||uh(t.x,t.y)<.16;let r=!1;this.boss&&(s.x=4.55*zi(this.t*.6),s.y=6.8,this.hazards[0].x=s.x);for(let o of this.hazards){let l=br(-o.x,-6.8)+1.37*zi(this.t*(.89+this.part*.107)+(o.seed||0));o.angle=l,o.half=this.boss?.64:.44,this.boss&&(s.angle=l),Ln(n,o)<o.reach&&hh(Zm(l,br(n.x-o.x,n.y-o.y)))<o.half&&(r=!0)}this.litUp=r&&!this.hidden&&this.pulse<=3.8,this.charge=Re(this.charge+e*(this.litUp?1.13:-.75),0,1),this.charge>=1&&(this.hurt(),this.scare=1,this.charge=0,this.boss&&(this.strike=1));let a=this.goals.filter(o=>!o.done).sort((o,l)=>Ln(n,o)-Ln(n,l))[0];this.target=a,a&&Ln(a,n)<1.82&&uh(t.x,t.y)<.16?(this.focus+=e/(this.boss?2.6:1.84),this.focus>=1&&(this.success(a),this.focus=0,this.g.sound("release"))):this.focus=Io(0,this.focus-e*2.1),t.sonar&&this.pulse<=0&&(this.pulse=5.5,this.g.sound("wave")),this.pulse>3.8&&(this.litUp=!1,this.charge=0)}boulders(e,t){let n=this.board,s=t.step,r=s||(hh(t.x)>hh(t.y)?Math.sign(t.x):-7*Math.sign(t.y));if(t.step=0,this.repeat-=e,t.sonar)this.undo.length&&(n=this.undo.pop()),this.g.sound("wave");else if(t.ult)n=pu(this.part),this.undo=[],this.g.sound("wave");else if(t.hint){let a=Km(n);this.hintText=a?"\u4E0B\u4E00\u6B65\u3000"+{"-7":"\u2191\u3000\u5411\u4E0A",7:"\u2193\u3000\u5411\u4E0B","-1":"\u2190\u3000\u5411\u5DE6",1:"\u2192\u3000\u5411\u53F3"}[a[0]]:"\u63A8\u5165\u4E86\u6B7B\u89D2\uFF0C\u64A4\u9500\u4E0A\u4E00\u6B65\u6216\u91CD\u7F6E",this.hintTime=3.5}else if(r&&(r!==this.lastKey||this.repeat<=0||s)){this.repeat=this.lastKey===r?.21:.34;let a=mu(n,r);if(a){if(this.undo.push(n),a.blocks!==n.blocks){let o=n.pilot+2*r;a.holes.includes(o)?this.fx(Do(o)):this.g.sound("blast")}n=a}}if(t.hint=!1,n!==this.board){this.hintTime=0,this.board=n;let a=Do(n.pilot);this.dir=br(a.x-this.p.x,a.y-this.p.y),this.p=a}this.lastKey=r,this.count=n.blocks.filter(a=>n.holes.includes(a)).length,this.boss&&!gu(n)&&(this.hitIn-=e,this.hitIn<2.23&&!this.mark&&(this.mark={...this.p},this.g.sound("alert")),this.hitIn<=0&&(this.strike=.82,this.fx(this.mark,!1),this.g.sound("blast"),Ln(this.p,this.mark)<1.77&&this.hurt(),this.mark=null,this.hitIn=6.6-(this.part-5)*.58))}race(e,t){let n=this.p,s=this.part,r=this.dash?this.burst.x:t.x,a=s===0?0:1.58*zi(n.y*.052+s)*fh(1,s*.64);this.v.x=ze(this.v.x,r*(this.dash>0?19:10.6)+a,1-Math.exp(-e*11.8)),this.speed=ze(this.speed,9.5+2.8*t.y+(this.pulse>0?3.2:0),1-Math.exp(-e*4.9)),this.dir=br(this.v.x,this.speed)*.59,n.x=Re(n.x+this.v.x*e,-10.6,10.6),n.y+=this.speed*e,this.cam=n.y+4.3,t.sonar&&this.pulse<=0&&(this.pulse=2.7,this.g.sound("dash"));let o=this.goals[this.splits];o&&n.y>=o.y&&(hh(o.x-n.x)<2.56?this.success(o):this.boss&&this.hurt(),this.splits++),this.target=this.goals[this.splits];for(let l of this.hazards)Ln(l,n)<1.66&&this.dash<=0&&this.hurt();this.boss&&(this.beast=ft(zi(this.t*.83)*6.8,n.y+17),this.beast.angle=.56*bu(this.t*.83)),n.y>=this.finish&&this.count<this.required&&this.g.mode!=="dead"&&(this.g.mode="dead",this.g.ui.end(!1))}status(){let{id:e,def:t,boss:n,part:s,count:r,required:a}=this,o="",l="",c="\u3000"+r+" / "+a;return e===0?(o=(n?"\u649E\u788E\u7F51\u7B3C":this.goals[r]?.follows?"\u62A4\u9001\u9C7C\u82D7\u56DE\u5DE2":"\u9760\u8FD1\u91D1\u8272\u9C7C\u82D7")+c,l=n?this.held?"\u5DF2\u7ECF\u9501\u5B9A\uFF0C\u7ACB\u523B\u79BB\u5F00\u7EA2\u7EBF":"\u7AD9\u5728\u7F51\u7B3C\u540E\u65B9\uFF0C\u5F15\u5B83\u649E\u788E\u7F51\u7B3C":"\u9760\u8FD1\u9C7C\u82D7\u540E\u6E38\u5411\u9752\u8272\u5DE2\u7A74\u3000\xB7\u3000\u7528\u9A71\u6563\u63A8\u5F00\u523A\u7403"):e===1?(o=(this.echo!==null?"\u8BB0\u4F4F\u95EA\u5149\u987A\u5E8F":n?"\u5012\u5E8F\u6E38\u8FC7\u51B0\u6676":"\u987A\u5E8F\u6E38\u8FC7\u51B0\u6676")+c,l=this.echo!==null?"\u8BB0\u4F4F\u7F16\u53F7\uFF0C\u64AD\u653E\u7ED3\u675F\u540E\u518D\u6E38\u8FC7\u53BB":this.g.ui.touch?"\u70B9\u91CD\u542C\u53EF\u518D\u6B21\u64AD\u653E\uFF0C\u63D0\u793A\u4F1A\u70B9\u4EAE\u4E0B\u4E00\u679A":"F \u91CD\u542C\u3000\xB7\u3000E \u63D0\u793A\u4E0B\u4E00\u679A\u3000\xB7\u3000\u8FDB\u5165\u51B0\u6676\u5149\u5708\u4F5C\u7B54"):e===2?(o=(n?"\u9759\u6B62\u62C6\u9664\u951A\u706F":"\u9759\u6B62\u6253\u635E\u94DC\u82AF")+c,l=this.focus>0?"\u4FDD\u6301\u9759\u6B62\u3000"+D_(this.focus*100)+"%":this.litUp?"\u88AB\u7167\u5230\u4E86\uFF0C\u677E\u5F00\u65B9\u5411\u952E\uFF01":"\u5230\u91D1\u5708\u91CC\u505C\u4F4F\u3000\xB7\u3000\u9759\u6B62\u6216\u85CF\u8FDB\u9752\u8272\u6D77\u8349\u53EF\u907F\u5F00\u63A2\u706F"):e===3?(o="\u51B7\u5CA9\u5C01\u5835\u55B7\u53E3"+c,l=this.hintTime>0?this.hintText:this.mark?"\u5DE8\u87AF\u5373\u5C06\u843D\u4E0B\uFF0C\u79BB\u5F00\u7EA2\u5708\u6216\u539F\u5730\u95EA\u907F":"\u628A\u84DD\u8272\u51B7\u5CA9\u63A8\u5230\u6A59\u8272\u55B7\u53E3\u4E0A\u3000\xB7\u3000\u53EA\u80FD\u63A8\uFF0C\u4E0D\u80FD\u62C9"):(o="\u7A7F\u8FC7\u822A\u6807"+c+"\u3000"+Io(0,Math.ceil(this.finish-this.p.y))+" m",l=n?"\u5BF9\u51C6\u91D1\u8272\u7F3A\u53E3\u7A7F\u8FC7\u7535\u5899\u3000\xB7\u3000\u8FBE\u6807\u540E\u51B2\u7EBF\u89E3\u5F00\u9501\u94FE":"\u6A2A\u79FB\u7A7F\u6807\u3000\xB7\u3000\u4E0A\u63A8\u52A0\u901F\uFF0C\u4E0B\u62C9\u51CF\u901F\u3000\xB7\u3000\u907F\u5F00\u6F29\u6DA1"),this.won&&(l=""),{place:t.place,title:o,guide:l}}}});function xu(){let i=[],e=[],t=[],n=[];function s(c,f,h=0){let d=i.length/3,{position:u,normal:p}=c.attributes;for(let b=0;b<u.count;b++)i.push(u.getX(b),u.getY(b),u.getZ(b)),e.push(p.getX(b),p.getY(b),p.getZ(b)),t.push((f>>>16)/255,(f>>>8&255)/255,(f&255)/255,h);if(c.index)for(let b of c.index.array)n.push(d+b);else for(let b=0;b<u.count;b++)n.push(d+b);c.dispose()}function r(c,f,h,d,u,p,b,g=0,m=0,y=0,v=0){let x=d+u+p>2?28:14;s(new Gn(1,x,x/2).scale(d,u,p).rotateX(m).rotateY(y).rotateZ(v).translate(c,f,h),b,g)}function a(c,f,h,d,u=0){let[p,b,g]=c,[m,y,v]=f,x=fe(m-p,y-b,v-g),S=x.length(),A=new Mn(Array.isArray(h)?h[1]:h,Array.isArray(h)?h[0]:h,S,8);A.applyQuaternion(new pi().setFromUnitVectors(fe(0,1,0),x.normalize())),s(A.translate((p+m)/2,(b+y)/2,(g+v)/2),d,u)}function o(c,f,h,d=0,u=18){s(new Xs(new xs(c.map(p=>fe(...p))),u,f,6,!1),h,d)}function l(){let c=new ot;c.setIndex(n);for(let[f,h,d]of[["position",i,3],["normal",e,3],["stain",t,4]])c.setAttribute(f,new Je(h,d));return c}return{add:s,oval:r,line:a,curve:o,finish:l}}function vu(i=-1){let e={...Ee,flare:{value:0}};return new dt({uniforms:e,side:Bt,defines:{BEAST:i},vertexShader:ln+`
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
 }`,fragmentShader:ln+ti+`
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
 }`})}function k_(i){let{add:e,oval:t,line:n,curve:s,finish:r}=xu(),a=11943982,o=16766616,l=16740664,c=2375765,f=7400703,h=6457760,d=464682;function u(p,b,g,m,y=o){t(p,b,g,m,m,m,d),t(p,b+m*.57,g+m*.47,m*.76,m*.54,m*.62,y,.68),t(p,b+m*.865,g+m*.728,m*.43,m*.29,m*.39,d),t(p-m*.12,b+m*1.12,g+m*.82,m*.137,m*.11,m*.115,16777215,1)}if(i===0){t(0,0,0,1.2,1.24,2.36,a),t(0,-.32,1.4,.91,.64,1.12,8532791),t(0,.08,-2,.56,.53,1.5,a);for(let p=-6;p<=6;p++)n([0,0,-2.69],[p*.21,.17*me(p),-4.2+.028*p*p],[.137,.062],p%2?a:o),n([0,.68,p*.26],[.1*$(p),2.4-.036*p*p,p*.29-.77],[.18,.005],p%3?l:o,.23);for(let p of[-1,1]){u(p*.64,.66,1.43,.33),n([p*.57,.62,1.25],[p*1.04,1.85,1.22],[.129,.017],l,.54);for(let b=0;b<=18;b++){let g=.35+b*.112,m=2.15+1.5*$(b*.164),y=p*(.66+$(g)*m),v=me(g)*m-.44;n([p*.72,-.12,.5],[y,.15+.2*$(b*.37),v],[.225,.012],b%2?16749396:9839656),n([p*.81,.04,.38],[y*1.12,.28,v*1.06],[.074,.007],b%3?o:l,.37),b%2&&t(y*.89,.24,v*.88,.085,.064,.096,16770205,.69)}}}else if(i===1){t(0,0,0,3.41,1.72,3.41,8217026,.15);for(let p=0;p<36;p++){let b=p*Fo/36,g=$(b),m=me(b);t(g*2.84,-.35,m*2.84,.56,.49,.58,p%2?5471182:9988573,.54);let y=Array.from({length:12},(v,x)=>[g*(2.74-.082*x)+.3*$(x*.94+p),-.51-x*(.34+.12*$(p*3.38)),m*(2.74-.094*x)+.3*me(x+p)]);s(y,p%2?.043:.066,p%2?15706879:f,.57),s([[g*.32,1.7,m*.32],[g*1.96,1.46,m*1.96],[g*3.14,.69,m*3.14],[g*3.38,-.18,m*3.38]],.046,f,.75)}for(let p=0;p<5;p++)t(.82*$(Fo*p/5),1.66,.82*me(Fo*p/5),.57,.16,.33,16762094,.88,0,Fo*p/5)}else if(i===2){t(0,0,0,2,1.66,2.32,c),t(0,-.22,1.54,1.67,1.22,.88,1117218);for(let p=-12;p<=12;p++){let b=p*.125,g=1.53*$(b);for(let m of[-1,1]){let y=-.15+m*me(b)*1.13;n([g,y,1.99],[g*.93,y-m*(.25+.38*me(b)*(.5+.5*me(p*3.3))),2.57],[.099,.004],o,.35)}n([0,0,-1.57],[g*1.31,.52*me(b),-4.52+U_(g)*.36],[.22,.021],h)}for(let p of[-1,1]){u(p*1.09,1.04,1.28,.48,16360771);for(let b=0;b<11;b++)n([p*1.46,0,.73],[p*(2.6+.58*$(b*.32)),.18,-.23-b*.22],[.24,.04],c)}s([[0,1.2,0],[0,3.15,.42],[0,3.63,2.36],[0,2.27,3.69]],.084,h),t(0,2.19,3.69,.49,.56,.49,o,1)}else if(i===3){t(0,0,0,2.89,1.46,2.21,7810850);for(let p=0;p<22;p++){let b=p*Fo/22;t($(b)*2.27,.68,me(b)*1.61,.52,.49,.58,a),n([$(b)*2.34,.48,me(b)*1.75],[$(b)*3.42,1.08,me(b)*2.71],[.32,.009],l,.24)}for(let p of[-1,1]){u(p*1.21,1.04,1.59,.37,l);for(let b=0;b<4;b++){let g=[p*1.53,-.04,.62-.62*b],m=[p*(3.93+.37*$(b)),.7,1.4-b*1.34],y=[p*(5.44+.41*me(b)),-1.45,2.31-b*1.85];n(g,m,[.47,.38],a),t(...m,.49,.43,.48,l,.36),n(m,y,[.44,.031],7546659)}n([p*1.6,0,1],[p*3.49,.34,2.32],[.53,.48],a),t(p*3.81,.49,2.88,1.23,.98,1.17,13652267);for(let b of[-1,1])n([p*(3.82+b*.64),.51,3.08],[p*(3.65+b*.3),.57,5.05],[.65,.028],l,.21)}}else{for(let p=0;p<28;p++){let b=-.66*p,g=1.35-p*.039;t(0,0,b,g,g*.86,.97,c);for(let m of[-1,1])t(m*g*.88,.21,b,.13,g*.28,.57,f,.78),n([m*g*.54,.52*g,b],[m*1.39*g,1.58*g,b-1.7],[.29*g,.02],p%2?f:h,.52)}t(0,.11,.8,1.75,1.56,2.25,2508645),t(0,-.34,2.34,1.24,.81,1.53,h);for(let p of[-1,1]){u(p*1.11,.8,1.91,.39),s([[p*.86,.16,3.26],[p*2.8,.02,3.21],[p*4.5,-.25,1],[p*5,.48,-2.38]],.071,f,.83);for(let b=0;b<8;b++)n([p*.76,1,1.59-b*.3],[p*(2.6+.19*b),2.1-b*.21,-1.32-b*.47],[.31,.018],b%2?f:h,.37)}}return r()}function eg(i){let e=new vt(k_(i),vu(i));return e.frustumCulled=!1,e.layers.enable(2),e}var Fo,U_,tg=xt(()=>{$t();Vt();Fo=2*tt;U_=Math.abs});function H_(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function W_(i){let{add:e,oval:t,line:n,curve:s,finish:r}=xu(),a=(l,c,f,h=.044,d=.48)=>e(new Ci(l,h,7,44).rotateX(-tt/2).translate(0,c,0),f,d),o=(l,c,f,h,d,u,p,b=0,g=0)=>e(new bs(h,d,u).rotateZ(g).translate(l,c,f),p,b);if(i==="cage")As(14,(l,c)=>{let f=yt(c),h=lt(c);n([f,-.86,h],[.85*f,.68,.85*h],.047,l%2?xr:rn,.36),n([f*.85,.68,h*.85],[.4*f,1.02,h*.4],.044,xr)}),a(1,-.83,xr,.087),a(.89,.67,rn,.082),a(.42,1,rn),t(0,.26,0,.46,.32,.49,Fn,.77);else if(i==="bed"||i==="home"){let l=i==="home";As(22,(c,f)=>{let h=.31+.61*(c*39%11)/11,d=h*yt(f),u=h*lt(f),p=.52+.41*yt(c*7);s([[d,-.9,u],[d*.9+.11,0,u],[d*1.21,p+.18,u*1.32]],.067,l?4440487:11896627,.24,7),t(d*1.21,p+.18,u*1.32,.12,.19,.12,l?Fn:rn,.73)}),l&&a(1.5,-.41,Fn,.055,.87)}else if(i==="prism")As(7,(l,c)=>{let f=l===0?1.57:.68+.24*yt(l*1.37),h=l===0?0:.77*yt(c),d=l===0?0:.77*lt(c),u=.34*lt(c);e(new Mn(.24*f,.34*f,1.47*f,6).rotateZ(u).translate(h,-.26,d),12905215,.35),e(new Hs(.246*f,.67*f,6).rotateZ(u).translate(h-1.06*f*lt(u),-.26+1.06*f*yt(u),d),16777215,.81)}),a(1.53,-.38,16777215,.041,.93);else if(i==="lamp"||i==="diverBell")e(new Mn(.39,.72,.93,12),xr),t(0,.64,0,.43,.5,.43,i==="lamp"?rn:vi,.99),a(.5,.51,xr,.075),a(.69,-.34,rn,.07),As(6,(l,c)=>n([.65*yt(c),-.3,.65*lt(c)],[.26*yt(c),1,.26*lt(c)],.042,xr)),i==="lamp"&&a(1.63,-.44,rn,.05,.96);else if(i==="urchin")t(0,0,0,.63,.6,.63,3482436),As(45,l=>{let c=l*2.3999,f=l/23-1,h=Math.sqrt(1-f*f),d=h*yt(c),u=h*lt(c);n([d*.39,f*.39,u*.39],[d*1.07,f*1.07,u*1.07],[.104,.012],11483978,.29),t(d,f,u,.055,.055,.055,vi,.93)});else if(i==="fry"){t(0,0,0,.24,.36,.78,16760908,.35);for(let l of[-1,1])n([0,0,-.61],[.01,.4*l,-1.06],[.155,.036],16749358,.53),t(.219*l,.12,.29,.072,.091,.084,2102568),n([l*.21,.13,.02],[l*.55,.14,-.23],[.095,.022],16773081,.53)}else if(i==="ice"||i==="coal"){let l=i==="ice",c=new Ws(.97,1);c.scale(.96,.82,.96),e(c,l?2856635:3549238,l?.21:0),l&&(a(.86,.21,10349823,.078,.95),a(.82,-.3,ig,.052,.78)),As(6,(f,h)=>{n([0,.82,0],[.69*yt(h),.58,.69*lt(h)],.043,l?13106687:7748908,l?.9:.12)})}else if(i==="vent")a(.78,-.43,vi,.146,1),a(.47,-.32,rn,.142,1),t(0,-.51,0,.82,.21,.82,12663072,.63);else if(i==="pylon")e(new Mn(.115,.33,4.3,8).translate(0,-1.22,0),rn,.73),e(new no(.47).translate(0,1.1,0),16770977,1),a(.47,.23,rn,.067,.9);else if(i==="wreck"){As(15,c=>{let f=c*.68-4.8,h=2.23-.064*f*f;s([[-h,1.46,f],[-.75*h,.34,f],[0,0,f],[h*.75,.34,f],[h,.88+.44*lt(c),f]],.145,7685169,0,9),c%3&&o(0,.95,f,h*1.81,.08,.53,9723973)}),n([0,.45,-1],[.69,6.55,-1],[.23,.13],7685169),n([-2,5.21,-1],[3,5.21,-1],.105,7685169);for(let c of[-1,1])s([[0,.6,-4.5],[c*1.75,1,-2],[c*2.21,1,1],[0,.56,4.95]],.118,7685169),n([c*2,1.2,2.4],[.67,6.48,-1],.023,xr)}else if(i==="branch"){let l=function(c,f,h,d,u,p){let b=[c+u*1.27*lt(d),f+u*yt(d),h+u*.38*lt(p*3.73+c)];if(n([c,f,h],b,[u*.147,u*.074],p>1?12864843:16755828,p>0?.03:.29),p>0)for(let g of[-1,1])l(...b,d+g*.56+.12*lt(f*4),u*.67,p-1)};l(0,0,0,0,.85,5)}else i==="kelp"&&As(13,(l,c)=>{let f=yt(c),h=lt(c);s([[0,0,0],[f*.3,1,h*.3],[f,1.72,h*.81],[f*.74,2.64+lt(l*2),h]],.105,3313016,.08,7)});return r()}function q_(i){let e=new mi(125,560,96,270).rotateX(-tt/2).translate(0,0,-210),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s),a=t.getZ(s);t.setY(s,-4.2+.32*lt(.82*r+.15*a)+.36*lt(.34*r)*yt(.46*a)+.12*lt(a*5.33+r))}e.computeVertexNormals();let n=new dt({uniforms:Ee,defines:{BASIN:i},vertexShader:ln+"void main(){p=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:ln+ti+`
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
   }`});return new vt(e,n)}function sg(i){let e=new Qi,t=i.cam,n=i.player.clone(),s=i.ray.clone(),r=nh(e),a=[],o=[],l=new Map,c=new Xt,f=vu(),h=An("rock");$l(e),e.add(n,s);let d=(P,D=96)=>{if(l.has(P))return l.get(P);let U,k=f;if(P==="cliff"){U=ng(new to(1,2));let I=U.attributes.position;for(let L=0;L<I.count;L++){let z=I.getX(L),V=I.getY(L),J=I.getZ(L),X=1+.096*lt(8*z+2.8*V)*lt(J*11)+.057*yt(z*14+J*13-V);I.setXYZ(L,z*X,Math.sign(V)*V_(yu(V),.68)*X,J*X)}U.computeVertexNormals(),k=h}else P==="column"?(U=ng(new Mn(.81,1,1,7)),k=h):U=W_(P);let R=new Jn(U,k,D);return R.frustumCulled=!1,R.count=0,R.instanceMatrix.setUsage(ei),R.layers.enable(1),e.add(R),l.set(P,R),R},u=new Ze;function p(P,D,U,k,R=1,I=R,L=R,z=0,V=16777215,J=0){let X=d(P,P==="cliff"?470:P==="fry"||P==="column"?270:110);X.count>=X.instanceMatrix.count||(c.position.set(D,U,k),c.rotation.set(0,z,J),c.scale.set(R,I,L),c.updateMatrix(),X.setMatrixAt(X.count,c.matrix),X.setColorAt(X.count++,u.setHex(V,gn)))}function b(P,D,U,k,R,I,L,z){p("cliff",P,D,U,k,R,I,L,z)}let g=new Ci(1,.027,6,68).rotateX(-tt/2),m=[],y=r.cloud,v=0,x=-1,S=0,A;function T(P,D,U,k=-.31,R=.85){if(!m[v]){let L=new vt(g,new $i({transparent:!0,depthWrite:!1}));L.renderOrder=4,e.add(L),m.push(L)}let I=m[v++];I.visible=!0,I.material.color.setHex(U,gn),I.material.opacity=R,I.scale.setScalar(D),I.position.set(P.x,k,-P.y)}function E(P,D,U=3,k=.71,R=.6){y.add(P.x,R,-P.y,U,k,(D>>>16)/255,(D>>>8&255)/255,(D&255)/255)}function M(P,D){let U=P.id,k=O_(P.cam/12);for(let I=k-2;I<=k+(U===4?7:4);I++){let L=H_(190785*(I+21)+U*39119+P.part*3271);for(let z of[-1,1]){let V=-12*I;for(let J=0;J<6;J++){let X=2+L()*6,Q=16+L()*6;b(Q*z,-4.9,V-12*L(),2+L()*2,X,2+L()*3,L()*ga,10398643)}for(let J=0;J<15;J++){let X=z*(11.35+L()*4.5),Q=V-12*L(),W=.5+L()*1.58;if(b(X,-3.79,Q,W,1+L()*2.22,W*1.68,L()*ga,9805486),J%2&&b(z*(5.8+L()*5),-4.19,Q,L()+.22,.69,L()*1.13,L(),9869722),U===0&&J%2===0){let Z=.76+L();p("branch",X,-2.48,Q,Z,Z,Z,L()*ga,L()<.54?16747366:16709343)}U===0&&J%4===0&&p("bed",X,-1.16,Q,.32+L()*.4,.32,.49,L(),15753813),U===2&&J%3===0&&p("kelp",X,-3.25,Q,.97,1+L(),1,L()*ga)}if(U===1)for(let J=0;J<6;J++){let X=(13.91+L()*3.5)*z,Q=V-L()*12,W=1.4+L();p("prism",X,-1.48,Q,W,2.1+L()*3,W,L()*ga,L()<.5?6274029:8616657,(L()-.5)*.55)}if(U===2&&I%2===(z===1?0:1)&&p("wreck",z*13.28,-2.78,V-5,1.25,1.12,1.17,.25*z,13289644,.54*z),U===3||U===4)for(let J=0;J<12;J++){let X=4+L()*8,Q=z*(14.2+4*L());p("column",Q,-4.3,V-J,1+L(),X,1+L(),L(),11180215,.25*(L()-.5)),U===3&&y.add(Q,X*.45-4.2,V-J,3.11,.84,1,.16,.026)}}}for(let I=0;I<146;I++){let L=5.64*lt(D*.39+I*.036)+.14*I-10,z=P.cam+12*yt(D*.18+I*.013)+.91*lt(I*2.6)+4.9,V=.14+.1*yt(I*2.11);p("fry",L+.67*yt(I*2.7),-2+.4*yt(I*1.64),-z,V,V,V,D*.24+1.863+I*.016,8507374)}let R=G_[U];for(let I=0;I<650;I++){let L=13.3*lt(I*72.81),z=(I*2.379+D*.46+5e3)%34-16;y.add(L,1.41+3.3*lt(D*.47+I),-P.cam-z,.033+.053*yt(I)*yt(I),.45,(R>>>16)/255,(R>>8&255)/255,(R&255)/255)}}function _(P,D){let U=P.p,k=R=>yu(R.y-P.cam)<(P.id===4?68:24);if(P.id===0){P.goals.forEach((R,I)=>{if(P.boss){if(R.done)return;p("cage",R.x,.05,-R.y),T(R,1.28,rn),E(R,rn,3.5,.56)}else{let L=R.home;k(L)&&(p("home",L.x,-.56,-L.y),I===P.count&&(T(L,1.75,Fn),E(L,Fn,4)));let z=R.done?L:R.follows?P.p:R;if(!k(z))return;for(let V=0;V<17;V++){let J=.26+.17*yt(V*2.3),X=z.x+.76*yt(V*2+D*1.1),Q=z.y+.77*lt(D+V*1.17);R.follows&&!R.done&&(X-=lt(P.dir)*(1.44+V*.154),Q-=yt(P.dir)*(1.44+V*.154)),p("fry",X,.17+.34*lt(V*4+D),-Q,J,J,J,R.follows&&!R.done?tt-P.dir:1.9*V+D)}I===P.count&&!R.follows&&(T(R,1.56,rn),T(R,1.77+.14*lt(D*4),rn,.02,.62),E(R,rn,2.36))}});for(let R of P.hazards)k(R)&&(p("urchin",R.x,0,-R.y,1,1,1,D*.77),E(R,vi,2.48))}else if(P.id===1)P.goals.forEach((R,I)=>{let L=P.lit===I||P.echo===null&&P.hintTime>0&&P.answer[P.count]===I,z=[Fn,rn,15505151,ig][I];p("prism",R.x,-1.39,-R.y,1,L?1.49:1,1,I*tt/2,z),T(R,L?1.78:1.48,z),L&&(E(R,z,7.5,1),T(R,2.16+.13*lt(8*D),16777215,.21))});else if(P.id===2){for(let R of P.goals)!R.done&&k(R)&&(p("lamp",R.x,-.74,-R.y),T(R,1.68,rn),E(R,rn,3.83));for(let R of P.extra)if(k(R)){T(R,2.11,Fn,-.88,.38);for(let I=0;I<7;I++)p("kelp",R.x+1.19*lt(I),-3.94,-R.y+yt(I),.57,.99,.57,I)}if(!P.boss)for(let R of P.hazards)k(R)&&(p("diverBell",R.x,0,-R.y,1.27),E(R,vi,3))}else if(P.id===3){let R=P.board;for(let I=0;I<42;I++){let L=Do(I);if(p("column",L.x,-3.2,-L.y,1.125,4.11,1.125,.23,13292002),R.walls.includes(I)&&p("coal",L.x,-.15,-L.y,1.13),R.holes.includes(I)){let z=R.blocks.includes(I);z||p("vent",L.x,-.48,-L.y),T(L,.91,z?Fn:vi,-.53),E(L,z?Fn:vi,2.77,.73);for(let V=0;V<18;V++){let J=(D+V/18)%1;y.add(L.x+.43*lt(V),J*1.97-.71,-L.y+.43*yt(V),.19,.98*(1-J),z?.31:1,z?1:.48,z?.87:.11)}}R.blocks.includes(I)&&p("ice",L.x,-.16,-L.y)}P.mark&&T(P.mark,1.09,vi,.23)}else{for(let R of P.goals)if(R.y>=U.y-4&&k(R)){for(let I of[-1,1])p("pylon",R.x+2.56*I,.1,-R.y),E({x:R.x+2.56*I,y:R.y},rn,2.77,.89,1.1);for(let I=-5;I<=5;I++)y.add(R.x+I*.45,.021,-R.y-.44*yt(I*.27),.28,.92,1,.81,.39);if(P.boss)for(let I=-42;I<=42;I++)yu(I*.28-R.x)>2.56&&y.add(I*.28,.32*lt(I*1.7+D*12),-R.y,.88,1,1,.19,.12)}for(let R of P.hazards)if(k(R)&&R.y>U.y-4){for(let I=0;I<85;I++){let L=1.92*I/85,z=I*.194+6*D;y.add(R.x+yt(z)*L,.41-L*.37,-R.y+lt(z)*L,.42,.91,.97,.23,.46)}T(R,1.5,vi)}for(let R=0;R<370;R++){let I=lt(2.318*R)*11+.44*lt(R+D*2.5);y.add(I,-.66+.7*yt(R),-U.y-(R*1.127-D*6+5e3)%36,.08,.95,.36,.79,1)}}for(let R of P.shots){let I=(P.t-R.t)/.84;T(R,.47+2.13*I,R.ok?Fn:vi,.18,1-I),E(R,R.ok?Fn:vi,4.4,1-I)}P.id===3&&E(P.playerMarker,Fn,2.7,.29,.78),P.dash>0&&T(U,1.5-P.dash*4,Fn,.12,P.dash*4),P.id===0&&P.pulse>1.55&&T(U,(2.16-P.pulse)*8.7,Fn,.36,(P.pulse-1.55)*1.44)}function w(P){x!==P.id&&(a[x]&&(a[x].visible=!1),x=P.id,a[x]||(a[x]=q_(x),e.add(a[x])),a[x].visible=!0);for(let D of o)D&&(D.visible=!1);P.boss&&(o[x]||(o[x]=eg(x),e.add(o[x])),o[x].visible=!0),Ee.pulse.value=-44,r.reset(),S=0,A={...P.p}}function O(P,D){let U=P.g.time,k=P.p,R=P.id,I=R===4;Ee.time.value=U,Ee.dark.value=[.06,.42,.86,.74,.31][R],Ee.rush.value=P.dash?.75:I?.41:0,Ee.focus.value=0,Ee.canyon.value=[0,.36,.15,0,.71][R],Ee.swell.value+=D*(1.14+(P.dash?.74:0));let L=1-Math.exp(-D*19);A.x=ze(A.x,k.x,L),A.y=ze(A.y,k.y,L);let z=R===3?A.x:k.x,V=R===3?A.y:k.y;S+=B_(lt(P.dir-S),yt(P.dir-S))*L;let J=R===3?1.12:.28;if(P.id===0||P.id===1||P.id===2){let Q=9;for(let Z of P.goals)Z.done||(Q=z_(Q,Math.hypot(z-Z.x,V-Z.y)));let W=P.id===0&&!P.boss?.51:P.id===1?1.37:1.24;J+=Re((3.65-Q)*.58,0,1)*W}n.position.set(z,I?.92:J+.065*yt(U*2.1),-V),P.playerMarker={x:z,y:V,h:n.position.y},n.rotation.set(I?-.18:0,-S,I?-P.v.x*.026:0,"YXZ"),n.scale.setScalar(I?.91:1.07),s.visible=R!==3&&R!==1,s.position.set(I?z:z+2.31*Math.cos(S),I?.27:-1.56,-V+(I?0:1.32+2.01*lt(S))),s.scale.setScalar(I?1.16:.65),s.rotation.set(.03*yt(U*.95),-S,I?-P.v.x*.021:.11*yt(U*2),"YXZ"),Ee.light.value.copy(n.position),Ee.escort.value.copy(s.position);let X=N_(1,1.42/t.aspect);if(I)t.fov=66,t.position.set(z*.74,6.7*X,6.5*X-k.y),t.lookAt(z*.46,.25,-k.y-8.31);else{let Q=R===3?19.04:15.68,W=R===3?8.55:11.57,Z=R===3?-.32:P.boss?.56:0;t.fov=49,t.position.set(0,Q*X,W*X-P.cam-Z),t.lookAt(0,0,-P.cam-Z)}t.updateProjectionMatrix(),t.updateMatrixWorld(!0),v=0;for(let Q of l.values())Q.count=0;M(P,U),_(P,U);for(let Q=v;Q<m.length;Q++)m[Q].visible=!1;if(P.boss){let Q=P.beast,W=o[R],Z=[.97,1.15,1.04,1.04,1.51][R];W.position.set(Q.x,.34+.19*lt(U*2),-Q.y+(R===2||R===3?P.strike*1.73:0)),W.scale.setScalar(Z),W.rotation.set(.08*yt(U),R===4?Q.angle:R===3?0:R===1?U*.25:tt-(Q.angle||0),.059*lt(U*1.6)),W.material.uniforms.flare.value=P.strike,R===1&&E(Q,13014015,8,.66,2.13),R===2&&E({x:Q.x+3.7*lt(Q.angle),y:Q.y+3.7*yt(Q.angle)},rn,5.4,.99,2.72)}for(let Q of l.values())Q.visible=Q.count>0,Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0);r.tick(D,U,n,Ee.rush.value,-1,n.position),r.cloud.end(),i.shadows(n.position,s,0,e),i.finish(e,t)}return{start:w,draw:O}}var yu,N_,z_,O_,lt,yt,B_,V_,ga,Fn,rn,vi,ig,xr,As,G_,ng,rg=xt(()=>{$t();Vt();ou();tg();Lo();({abs:yu,max:N_,min:z_,floor:O_,sin:lt,cos:yt,atan2:B_,pow:V_}=Math),ga=tt*2,Fn=6092511,rn=16759378,vi=16735042,ig=6473727,xr=12154946,As=(i,e)=>{for(let t=0;t<i;t++)e(t,ga*t/i)},G_=[16742225,8768255,14195037,16669993,3268574];ng=i=>(i.setAttribute("color",new Je(new Float32Array(i.attributes.position.count*3).fill(1),3)),i)});function ii(i,e){let t=si(i,202,218)*(1-si(i,303,320)),n=5.32+.61*$(i*.084)+4.83*si(i,142,185)*(1-si(i,300,337))+t*(e===1?-3.61:1.15)-13.1*ni(i)+2.04*si(i,501,546);return fe(ht(i)+t*(e===1?10.44:-10.83),n,-i)}var ph,yi,Kt,Cn,X_,si,Bi,_u,j_,Mu,Y_,ag,mh,og=xt(()=>{Vt();la();Ym();Lo();rg();({hypot:ph,abs:yi,max:Kt,min:Cn,round:X_}=Math),si=(i,e,t)=>nt(i,e,t);Bi=[0,68,146,190,322,387,462,551,590],_u=[[{id:"split",title:"\u5206\u6D41\u955C",type:"\u8FDE\u9501",text:"\u51FB\u4E2D\u673A\u5668\u65F6\uFF0C\u7535\u5F27\u4F1A\u8DF3\u5230\u6700\u8FD1\u7684\u53E6\u4E00\u53F0\u673A\u5668\uFF0C\u8FFD\u52A0 65% \u4F24\u5BB3\u3002"},{id:"lance",title:"\u7A7F\u7532\u68AD",type:"\u7CBE\u51C6",text:"\u7784\u51C6\u540C\u4E00\u4E2A\u5F31\u70B9\u8FDE\u7EED\u5C04\u51FB\uFF0C\u7B2C\u4E8C\u53D1\u8D77\u4F24\u5BB3\u63D0\u9AD8 85%\u3002"},{id:"reef",title:"\u7901\u7532",type:"\u751F\u5B58",text:"\u8010\u4E45\u4E0A\u9650\u589E\u52A0 3 \u683C\uFF0C\u7ACB\u5373\u4FEE\u6EE1\u3002\u6BCF\u6B21\u7A7F\u8FC7\u84DD\u73AF\uFF0C\u8FD8\u4F1A\u4FEE\u590D 1 \u683C\u3002"}],[{id:"surge",title:"\u9006\u6D8C",type:"\u53CD\u51FB",text:"\u58F0\u6CE2\u51B7\u5374\u7F29\u77ED\u5230 2.3 \u79D2\uFF0C\u6210\u529F\u53CD\u51FB\u65F6\u6BCF\u679A\u5F39\u4F1A\u9020\u6210 6 \u70B9\u4F24\u5BB3\u3002"},{id:"jet",title:"\u53CC\u5C3E\u63A8\u8FDB",type:"\u673A\u52A8",text:"\u95EA\u907F\u51B7\u5374\u51CF\u534A\u3002\u53D1\u52A8\u65F6\u5411\u6700\u8FD1\u7684\u4E24\u4E2A\u76EE\u6807\u5404\u5C04\u51FA\u4E00\u679A\u8FFD\u8E2A\u68AD\u3002"},{id:"spark",title:"\u95EA\u7535\u9C7C\u7FA4",type:"\u7206\u53D1",text:"\u5C04\u901F\u63D0\u9AD8 45%\u3002\u51FB\u7834\u4E00\u53F0\u673A\u5668\u540E\uFF0C\u4E0B\u4E00\u53D1\u6709\u4E09\u500D\u5A01\u529B\u3002"}],[{id:"nova",title:"\u5DE8\u6D6A",type:"\u7206\u53D1",text:"\u5E7C\u9CD0\u7684\u5408\u51FB\u5A01\u529B\u7FFB\u500D\uFF0C\u7A7F\u900F\u62A4\u76FE\u3002\u9009\u62E9\u540E\u7ACB\u5373\u5145\u6EE1\u3002"},{id:"siphon",title:"\u9006\u6D41\u4FEE\u590D",type:"\u7EED\u822A",text:"\u6BCF\u51FB\u7834\u4E24\u4E2A\u76EE\u6807\u4FEE\u590D 1 \u683C\uFF0C\u7ACB\u5373\u4FEE\u6EE1\u8010\u4E45\u3002"},{id:"tide",title:"\u4F59\u9707",type:"\u53CD\u51FB",text:"\u53CD\u51FB\u65F6\u5411\u6240\u6709\u53EF\u89C1\u76EE\u6807\u53D1\u51FA\u51B2\u51FB\u6CE2\uFF0C\u5BF9\u6BCF\u4E2A\u76EE\u6807\u8FFD\u52A0 4 \u70B9\u4F24\u5BB3\u3002"}]],j_=[{id:-1,title:"\u94F6\u9C7C\u62F1",type:"\u7ADE\u901F\u3000/\u3000\u7A33\u59A5",text:"\u7A7F\u8FC7\u81F3\u5C11 4 \u4E2A\u84DD\u73AF\uFF0C\u83B7\u5F97 2 \u683C\u989D\u5916\u8010\u4E45\u3002\u77F3\u62F1\u91CC\u7684\u6025\u6D41\u4F1A\u628A\u4F60\u5411\u4FA7\u9762\u63A8\u3002"},{id:1,title:"\u6C34\u6BCD\u5CE1",type:"\u7A81\u56F4\u3000/\u3000\u9AD8\u98CE\u9669",text:"\u8FCE\u7740\u8FFD\u51FB\u5F00\u706B\uFF0C\u51FB\u7834\u81F3\u5C11 3 \u4E2A\u91D1\u8272\u8D27\u8231\u3002\u540E\u7EED\u6240\u6709\u5C04\u51FB\u4F24\u5BB3\u63D0\u5347 35%\u3002"}],Mu=()=>({step:0,route:0,tools:[],points:0,hp:8,life:8,time:0,streak:0,best:0,saved:0,rings:0,caches:0,charge:0,counters:0,shots:0,landed:0,kills:0,hurt:0,bonus:0}),Y_=["\u7834\u7F51","\u56DE\u65CB\u6E7E","\u91D1\u85FB\u6797","\u53CC\u5C94\u5CE1","\u6D77\u5CE1\u51FA\u53E3","\u65E0\u5149\u6D77\u6C9F","\u70ED\u6CC9\u65AD\u5C42","\u5C01\u9501\u7EBF","\u5F52\u822A"],ag=["\u5E7C\u9CD0\u88AB\u56F0\u4F4F\u4E86\uFF0C\u5148\u51FB\u788E\u4E09\u4E2A\u9501\u6263\u3002","\u5B83\u5728\u7ED9\u4F60\u5F15\u8DEF\u3002","\u6709\u673A\u5668\u6B63\u5728\u62D6\u8D70\u9C7C\u7FA4\u3002","\u4E24\u6761\u8DEF\u90FD\u901A\u5411\u6D77\u6C9F\u3002","\u7A7F\u8FC7\u6700\u540E\u4E00\u5C42\u62E6\u622A\u3002","\u5173\u6389\u706F\uFF0C\u8BA9\u58F0\u6CE2\u66FF\u4F60\u627E\u51FA\u4F0F\u5175\u3002","\u5CA9\u67F1\u540E\u8FD8\u6709\u4E24\u53F0\u9690\u5F62\u5B88\u536B\u3002","\u6700\u540E\u4E00\u9053\u5C01\u9501\u5C31\u5728\u524D\u9762\u3002","\u5B83\u4EEC\u53C8\u80FD\u987A\u7740\u6696\u6D41\u56DE\u5BB6\u4E86\u3002"],mh=class{constructor(e,t,n){this.world=e,this.audio=t,this.ui=n,this.gear=jm(e),this.seaView=sg(e),this.shotFrom=fe(),this.spare=fe(),this.origin=fe(),this.state={pos:fe(),combat:{focus:fe(),menu:!0,roll:0,punch:0,shake:0,paint:(...s)=>this.gear.paint(this,...s)}},this.air=this.state.combat,this.time=0,this.menu=!0,this.restart()}restart(e){this.run=e?structuredClone(e):Mu();let t=this.run,n=this.state;this.passage=null,t.seals??=[],t.chartSeed??=Math.floor(Math.random()*1e7),this.targets=[],this.bullets=[],this.pulse=this.parry=this.guard=this.dodge=this.dashCd=this.sonarCd=0,this.fire=this.shock=this.hurt=this.hit=this.combo=this.sonarLife=this.bonusShot=0,this.lastHit=null,this.notice="",this.duration=0,this.age=0,this.elapsed=0,this.lock=null,this.sweep=this.roll=0,this.dx=this.dy=this.vx=this.vy=this.kick=0,this.pan=!1,this.mode="arena",this.knot=0,this.seq=0,this.stop=0,this.wave=0,this.stage=t.step,this.dashX=0,this.dashY=0,this.wake=t.step?70:-1,this.gear.reset(),this.world.resetCamera(),this.world.fx.reset(),Ee.pulse.value=-45;let s=Bi[t.step];Object.assign(n,{s,id:0,boost:0,awake:this.wake,bank:0,speed:0,peek:0,tilt:0,pitch:0,yaw:0,bond:t.step>0,age:0}),n.pos.copy(ii(s,t.route)),this.air.focus.copy(ii(s+14,t.route)),this.air.punch=this.air.roll=this.air.shake=0,this.world.ray.position.copy(ii(s+6,t.route)),this.world.ray.rotation.set(0,0,0),this.world.moons.forEach((r,a)=>r.position.copy(ii(375+a*40,0))),this.world.medusa.reset(),t.step===8&&t.seals.length<Oi.length&&!Number.isInteger(t.sea)?this.leaveSea():Number.isInteger(t.sea)?this.enterSea(t.sea,t.part):t.after?(delete t.after,this.startFlow()):t.loot?(delete t.loot,this.advance()):this.place(!1)}own(e){return this.run.tools.includes(e)}tell(e,t=2){this.notice=e,this.duration=t}sound(e,t=0){this.menu||this.audio.cue(e,t)}open(e){this.menu=!1,this.air.menu=!1,this.restart(e),!this.passage&&(this.ui.save(e?.after||e?.loot?e:this.run),e?.after||this.tell(ag[this.stage],2.6))}practice(e,t=!1){this.menu=this.air.menu=!1,this.restart({...Mu(),step:Oi[e].gate,saved:1,sea:e,part:t?Oi[e].last:0,practice:!0,bossOnly:t})}enterSea(e,t=0){let n=this.run;this.mode="sea",this.hurt=this.combo=this.dodge=this.pulse=this.guard=0,n.step=this.stage,n.sea=e,n.part=t,n.hp=Kt(n.hp,t&&e!==4?4:6),n.streak=0,this.targets.length=this.bullets.length=0,this.gear.reset(),this.duration=0,this.passage=new dh(this),this.ui.checkpoint(n),this.seaView.start(this.passage),t===0||t===Oi[e].last?this.ui.intro(this.passage):this.tell(this.passage.name,1.49)}nextSeaStep(e){let t=this.run;if(e.part+1<e.def.phases){this.enterSea(e.id,e.part+1);return}t.seals.push(e.id),t.charge=100,t.hp=t.life,delete t.sea,delete t.part,this.ui.harvest(e)}leaveSea(){this.passage=null,this.world.resetCamera(),this.world.fx.reset();let e=Oi.findIndex((s,r)=>s.gate<=this.stage&&!this.run.seals.includes(r));if(e!==-1){this.enterSea(e);return}let t=this.run,n=this.state;n.s=Bi[this.stage],n.pos.copy(ii(n.s,t.route)),this.air.focus.copy(ii(n.s+14,t.route)),this.world.ray.position.copy(ii(n.s+5.63,t.route)),this.world.ray.rotation.set(0,0,0),this.place()}challenge(){this.menu=this.air.menu=!1,this.restart({...Mu(),step:4,saved:1,charge:35}),this.nextWave()}nextWave(){let e=++this.wave;this.targets.length=this.bullets.length=0,this.seq=0,this.age=0,this.mode="arena",this.lastHit=null,this.sonarCd=this.dashCd=this.sonarLife=0,this.guard=.68;let t=Cn(5,e+2),n=[[-4.61,-.29],[.03,2.82],[4.5,.34],[.1,-2.52],[-3.76,2.79]],s=Math.random()<.5?1:-1;for(let r=0;r<t;r++){let[a,o]=n[r],l=e>1&&r===2||e>=7&&r===4,c=e>2&&r===0&&e%3!==1,f=r===1&&e%3!==0||r===3&&e>4,h=9+2*e+(r===1?2:0);this.add(c?"shade":"hunter",a*s,o,Bi[4]+12+r%3*1.87,h,.94,{arena:!0,weapon:!0,mirror:l,shield:l||c,laser:f,spread:e%2===0||r===0,swim:.77+.12*Cn(e,6),cd:.4+r*.56,warning:Kt(.54,1.13-.047*e),spin:r%2===0?.56:-.48})}this.tell("\u5B88\u6F6E\u3000\xB7\u3000\u7B2C "+e+" \u6CE2",1.44)}provisions(){let e=[{id:"mend",title:"\u7D27\u6025\u7EF4\u4FEE",type:"\u7EF4\u4FEE",text:"\u4FEE\u590D 4 \u683C\u8010\u4E45\uFF0C\u518D\u7ED9\u5408\u51FB\u8865\u5145 30% \u80FD\u91CF\u3002"},{id:"extra",title:"\u52A0\u56FA\u5185\u886C",type:"\u751F\u5B58",text:"\u8010\u4E45\u4E0A\u9650\u589E\u52A0 1 \u683C\uFF0C\u4FEE\u590D 2 \u683C\u8010\u4E45\u3002"},{id:"refill",title:"\u5F15\u6F6E\u5242",type:"\u7206\u53D1",text:"\u7ACB\u5373\u5145\u6EE1\u5408\u51FB\u80FD\u91CF\u3002"}],t=_u.flat().filter(s=>!this.own(s.id)),n=[];for(;n.length<2&&t.length;)n.push(t.splice(Math.floor(Math.random()*t.length),1)[0]);return this.offers=n.concat(e.slice(0,3-n.length)),this.offers}add(e,t,n,s,r,a,o={}){let l=ii(s,this.run.route).add(fe(t,n,0)),c=this.seq++*2.3999+.37,f={kind:e,hp:r,max:r,radius:a,p:l.clone(),fixed:l,seed:c,age:0,flash:0,spin:.3,cd:1.7+this.seq*.31,warn:0,warning:.94,mark:null,shield:!1,shootable:!0,dead:!1,arena:!1,...o};return this.targets.push(f),f}place(e=!0){let t=this.run,n=this.stage,s=Bi[n];if(this.mode="arena",this.age=0,this.knot=0,this.bullets.length=this.targets.length=0,this.lastHit=null,this.seq=0,this.sonarLife=0,this.vx=this.vy=this.dx=this.dy=0,this.world.resetCamera(),e&&(t.step=n,t.hp=Math.min(t.life,Math.max(3,t.hp)),this.ui.save(t),this.tell(ag[n],2.3)),n===0)for(let[r,a]of[[-3.72,.19],[3.72,.19],[0,-2.11]])this.add("seal",r,a,12.4,3,1.1,{arena:!0,spin:.21});else if(n===3)this.mode="fork",this.ui.pick("route",j_);else if(n===8)this.mode="ending",this.bullets=[],this.tell("\u4E00\u6761\u6D04\u6E38\u8DEF\uFF0C\u91CD\u65B0\u901A\u4E86\u3002",4.8),this.audio.play("reply",.75),this.audio.play("rise",.63,.1,.4);else if(n===7)this.boss=this.add("ark",0,0,s+18,124,2.51,{arena:!0,weapon:!0,cd:2.18,spin:.14,warning:1.16,shield:!0}),this.ports(3);else{let r=n===1?0:n===2?1:n===4?2:n===5?3:4,a=[2,3,3,2,3][r];for(let o=0;o<a;o++){let l=n===1&&o===1||n===4&&o!==1,c=r>=3&&(o%2===0||r===3),f=(o-(a-1)*.5)*(a===2?6.4:4.46),h=o%2?1.47:-.34;this.add(c?"shade":"hunter",f,h,s+13+o%2*2,[11,16,18,21,24][r],1.04,{arena:!0,weapon:!0,mirror:l,shield:l||c,swim:1.18+.21*r,cd:.45+o*.66,laser:n===2&&o===1||n===6&&o===1,warning:.98,spread:n===4||n===6&&o!==1,spin:(o%2?-1:1)*.57})}(n===2||n===4)&&this.add("vault",0,-2.63,s+11,5,.97,{arena:!0,spin:-.34})}}ports(e){this.boss.shield=!0,this.knot++;for(let t=0;t<e;t++)this.add("iris",0,0,Bi[7]+16,11,1.17,{arena:!0,orbit:t*tt*2/e,spin:-.48})}choose(e){let t=this.run;if(this.mode==="fork")t.route=e===0?-1:1,this.ui.save(t),this.startFlow();else if(this.mode==="loot"){let n=this.wave?this.offers:_u[[1,4,6].indexOf(this.stage)];if(!n[e])return;let s=n[e];if(s.id==="mend"?(t.hp=Cn(t.life,t.hp+4),t.charge=Cn(100,t.charge+30)):s.id==="extra"?(t.life++,t.hp=Cn(t.life,t.hp+2)):s.id==="refill"?t.charge=100:t.tools.push(s.id),s.id==="reef"&&(t.life+=3),(s.id==="reef"||s.id==="siphon")&&(t.hp=t.life),s.id==="nova"&&(t.charge=100),this.wave){this.nextWave();return}this.startFlow(),this.tell("\u5DF2\u88C5\u914D\u3000\xB7\u3000"+s.title)}}startFlow(){let e=this.stage,t=this.run,n=Bi[e];this.age=0,this.mode="flow",this.seq=0,this.targets.length=this.bullets.length=0,this.guard=1,this.pan=!1,this.lastHit=null,e===0&&(this.wake=0,this.state.bond=!0,this.audio.play("rise",.89),this.audio.play("reply",.62,.24,1.4));let s=(o,l,c)=>this.add("gate",l,c,o,1,1.56,{shootable:!1,net:e===0?o===30||o===41:e===3?(o-222)%22===11:o-n<25||o-n>42}),r=(o,l,c)=>this.add("mine",l,c,o,2,.94,{spin:.56}),a=(o,l,c)=>this.add("vault",l,c,o,3,.86);if(e===0){for(let[o,l,c]of[[13,-.42,0],[30,2.52,.96],[41,-2.58,.03],[55,1.84,1.24]])s(o,l,c);r(29,-1.3,.34),r(44,1.1,.24),a(56,-2.72,-.76),this.tell("\u5E7C\u9CD0\u8131\u56F0\u4E86\u3000\xB7\u3000\u7A7F\u8FC7\u84DD\u73AF\u79EF\u6512\u5408\u51FB\u80FD\u91CF",3.55)}else if(e===3)if(t.route===-1){for(let o=0;o<8;o++)s(222+o*11,1.74*$(o*1.82+.48),1.87*me(o*1.49)),o>1&&r(223+o*11,-1.8*$(o*1.82),-1.88*me(o*1.49));this.tell("\u94F6\u9C7C\u62F1\u3000\xB7\u3000\u7A7F\u8FC7 4 \u4E2A\u84DD\u73AF\uFF0C\u589E\u52A0 2 \u683C\u8010\u4E45",3)}else{for(let o=0;o<6;o++)a(225+15*o,1.44*$(2.49*o),1.53*me(o*2.1)),r(229+15*o,-.74*$(o),-.93*me(o)),o%2===0&&this.add("hunter",.79,2.12,235+15*o,6,.77,{weapon:!0,cd:.85,swim:.41});this.tell("\u6C34\u6BCD\u5CE1\u3000\xB7\u3000\u51FB\u7834 3 \u4E2A\u8D27\u8231\uFF0C\u5F3A\u5316\u706B\u529B",3)}else if(e===7)this.tell("\u6BCD\u8230\u89E3\u4F53\u3000\xB7\u3000\u8DDF\u4E0A\u5E7C\u9CD0\uFF0C\u56DE\u5230\u65CF\u7FA4",4),this.audio.play("rise",.85);else{let o=Bi[e+1]-n;for(let l=0;l<Math.floor(o/12);l++){let c=n+12+l*11.81,f=l%2===0?-1:1,h=1.4+.66*me(l*1.86+e);l%3===2||e===2&&l===1?a(c,f*2.2,me(l)*1.34):s(c,f*h,1.36*$(l*1.68+e)),r(c+.66,-f*1.53,-1.45*me(1.71*l)),e>2&&r(c+4,f*2.94,1.65*$(l*1.47+e)),e>=4&&l%3===1&&this.add("hunter",f*2.7,1.53,c+6,4,.82,{weapon:!0,cd:1.23,swim:.83})}this.tell(e===2?"\u53CC\u5C94\u5CE1\u5C31\u5728\u524D\u65B9":e>=4?"\u8FFD\u4E0A\u6BCD\u8230\u3000\xB7\u3000\u7559\u610F\u6DF1\u6D77\u4F0F\u5175":"\u91D1\u85FB\u6797\u3000\xB7\u3000\u770B\u51C6\u7A7A\u9699\u7A7F\u8FC7\u96F7\u533A")}}finishArena(){this.mode="cleared",this.age=0,this.bullets.length=0,this.stage>0&&!this.wave&&(this.run.hp=Cn(this.run.life,this.run.hp+1)),this.stage===0&&(this.run.saved++,this.audio.play("call",.42)),this.sound("release"),this.tell(this.wave?"\u7B2C "+this.wave+" \u6CE2\u6E05\u7A7A\u3000\xB7\u3000"+this.run.points+" \u5206":this.stage===7?"\u5C01\u9501\u89E3\u9664\u3000\xB7\u3000\u6BCD\u8230\u6C89\u6CA1":this.stage===0?"\u8131\u56F0\u3000\xB7\u3000\u5E7C\u9CD0\u56DE\u5E94\u4E86\u4F60":"\u6C34\u57DF\u5DF2\u6E05\u7A7A\u3000\uFF0B 1 \u8010\u4E45",1.35)}advance(){this.wave?(this.mode="loot",this.ui.pick("loot",this.provisions())):[1,4,6].includes(this.stage)?(this.mode="loot",this.ui.save({...this.run,loot:!0}),this.ui.pick("loot",_u[[1,4,6].indexOf(this.stage)])):this.startFlow()}arrive(){let e=this.run;this.stage===3&&(e.route===-1&&e.rings>=4&&(e.life+=2,e.hp=Cn(e.life,e.hp+2),e.bonus=1),e.route===1&&e.caches>=3&&(e.bonus=2)),++this.stage,this.leaveSea(),!this.passage&&this.stage===4&&this.tell(e.bonus===1?"\u7A7F\u73AF\u6210\u529F\u3000\xB7\u3000\u8010\u4E45\u4E0A\u9650 \uFF0B2":e.bonus===2?"\u8D27\u8231\u56DE\u6536\u6210\u529F\u3000\xB7\u3000\u706B\u529B \uFF0B35%":"\u9519\u8FC7\u5CE1\u8C37\u5956\u52B1\u3000\xB7\u3000\u7EE7\u7EED\u7A81\u7834",3)}points(e){let t=this.run;t.streak=this.combo>0?t.streak+1:1,this.combo=4.28,t.best=Kt(t.streak,t.best);let n=X_(e*Cn(4,1+.25*(t.streak-1))*(1+.18*Kt(0,this.wave-1)));return t.points+=n,t.charge=Cn(100,t.charge+6),n}damage(e,t,n=!1){if(!e||e.dead||e.shield||!e.shootable)return;let s=this.run;if(e.hp-=t,e.kind==="ark"&&this.knot===1&&(e.hp=Kt(62,e.hp)),e.flash=.09,this.hit=.111,this.gear.burst(e.p,1,4),s.charge=Cn(100,s.charge+.65),e.hp>0){n||this.sound("hit",(e.p.x-this.state.pos.x)*.068);return}if(e.dead=!0,e.kind==="vault"&&(s.saved++,this.stage===3&&s.caches++,this.audio.play("reply",.23,0,.1,!1,1.51),this.tell("\u83B7\u6551\u7684\u9C7C\u7FA4\u3000\uFF0B1",1.13),this.world.fx.burst(e.p,1)),e.kind==="iris"&&!this.targets.some(r=>r.kind==="iris"&&!r.dead)&&(this.boss.shield=!1,this.tell("\u62A4\u76FE\u74E6\u89E3\u3000\xB7\u3000\u96C6\u4E2D\u653B\u51FB\u6BCD\u8230\u6838\u5FC3",2.12)),this.gear.burst(e.p,0,e.kind==="ark"?168:44),this.world.fx.burst(e.p),this.sound("break",(e.p.x-this.state.pos.x)*.07),this.kick=Kt(this.kick,e.kind==="ark"?.23:.066),s.kills++,this.own("siphon")&&!(s.kills%2)&&(s.hp=Cn(s.life,s.hp+1)),this.own("spark")&&(this.bonusShot=1),this.ui.reward(e.p,this.points(e.kind==="ark"?1250:e.kind==="mine"?70:e.kind==="vault"?245:160)),e.kind==="mine")for(let r of this.targets)!r.dead&&e.p.distanceToSquared(r.p)<20&&this.damage(r,4,!0)}wound(e=1){if(this.guard>0||this.menu||this.mode==="dead"||this.mode==="ending")return;let t=this.run;t.hp=Kt(0,t.hp-e),t.hurt++,t.streak=0,this.hurt=.51,this.kick=.173,this.combo=0,this.guard=1.19,this.sound("hurt"),this.gear.burst(this.state.pos,2,38),t.hp||(this.mode="dead",this.ui.end(!1))}trigger(e,t){if(!(!["flow","arena"].includes(this.mode)||this.menu)){if(e==="dash"&&this.dashCd<=0){if(this.dodge=.303,this.guard=Kt(.42,this.guard),this.dashCd=this.own("jet")?.68:1.38,this.dashX=t.x,this.dashY=t.y,ph(t.x,t.y)<.28&&(this.dashX=this.dx>.15?-1:1,this.dashY=0),this.sound("dash"),this.gear.burst(this.state.pos,1,22),this.own("jet"))for(let n of this.nearest().slice(0,2))this.gear.bolt(this.state.pos,n.p),this.damage(n,3,!0)}else if(e==="sonar"&&this.sonarCd<=0){this.sonarCd=this.own("surge")?2.3:this.stage===1?2.6:3.85,this.sonarLife=3.48,this.pulse=.79,this.parry=.63,this.origin.copy(this.state.pos),Ee.fromPos.value.copy(this.origin),Ee.pulse.value=this.time,this.audio.play("call",.41,.06,0,!1,1.38),this.sound("wave");for(let n of this.targets){n.kind==="shade"&&(n.shield=!1);let s=n.p.distanceTo(this.state.pos);(this.own("tide")&&s<24||n.kind==="mine"&&s<9)&&this.damage(n,4,!0)}this.reflect(16)}else if(e==="ult"&&this.run.charge>=99.99&&this.stage>0){let n=this.nearest(!0).filter(s=>(!s.shield||this.own("nova")&&s.kind==="shade")&&s.p.distanceToSquared(this.state.pos)<865);if(!n.length){this.tell("\u7B49\u76EE\u6807\u9760\u8FD1\u518D\u5408\u51FB",1.2);return}this.guard=Kt(this.guard,1.66),this.pulse=.79,this.origin.copy(this.state.pos),this.parry=.42,this.audio.play("reply",.73,.16,0,!1,1.14),this.sound("wave"),this.gear.burst(this.world.ray.position,1,70),this.kick=.164;for(let s of n)this.own("nova")&&s.kind==="shade"&&(s.shield=!1),this.gear.bolt(this.world.ray.position,s.p),this.damage(s,this.own("nova")?16:8,!0);this.run.charge=0,this.tell("\u5C7F\u9CD0\u5408\u51FB",1.3)}}}nearest(e=!1){let t=this.state.pos;return this.targets.filter(n=>n.shootable&&!n.dead&&(e||!n.shield)&&t.z-n.p.z>-.92&&t.z-n.p.z<33).sort((n,s)=>n.p.distanceToSquared(t)-s.p.distanceToSquared(t))}reflect(e){let t=0;for(let n of this.bullets){if(n.spent||n.p.distanceToSquared(this.state.pos)>e*e)continue;n.spent=!0,t++;let s=this.targets.find(a=>a.mirror&&!a.dead&&a.shield),r=n.owner.shield&&n.owner.mirror?n.owner:s||(n.owner.dead||n.owner.shield?this.nearest()[0]:n.owner);r?.mirror&&r.shield&&(r.shield=!1,this.gear.burst(r.p,1,48),this.sound("break")),r&&(this.gear.bolt(n.p,r.p),this.damage(r,this.own("surge")?6:4,!0)),this.gear.burst(n.p,1,14)}t&&(this.run.counters+=t,this.points(t*90),this.sound("release"),this.guard=Kt(.42,this.guard),this.tell("\u58F0\u6CE2\u53CD\u51FB\u3000\xD7 "+t,1.21))}shoot(e,t,n){if(this.fire>0)return;let s=(n?.73:1)*(this.run.bonus===2?1.35:1);this.fire+=this.own("spark")?.101:.146;let r=this.state.pos,a=this.shotFrom.copy(r).add(fe(.43,.078,-.49)),o=t;if(this.run.shots++,e){if(o=e.p,e.shield)this.gear.burst(e.p,1,5),this.duration<.36&&this.tell(e.mirror?"\u53CD\u5F39\u7EA2\u5F39\uFF0C\u51FB\u788E\u84DD\u76FE":e.kind==="shade"?"\u58F0\u6CE2\u80FD\u8BA9\u6F5C\u4F0F\u673A\u663E\u5F62":"\u5148\u6467\u6BC1\u65CB\u8F6C\u7684\u4F9B\u80FD\u9501",1.06);else if(this.run.landed++,this.own("lance")&&e===this.lastHit&&(s*=1.85),this.bonusShot&&(this.bonusShot=0,s*=3),this.damage(e,s),this.own("split")){let l=this.nearest().filter(c=>c!==e&&c.p.distanceTo(e.p)<13)[0];l&&(this.gear.bolt(e.p,l.p),this.damage(l,.65*s,!0))}}this.lastHit=e,this.gear.bolt(a,o),this.sound("fire"),this.kick=Kt(.021,this.kick)}aim(e,t){let n=null,s=1/0,r=t.cursor,a=e.aspect;for(let o of this.targets){let l=o.screen||(o.screen=fe());l.copy(o.p).project(e);let c=o.p.distanceTo(e.position);if(o.inFrame=!(o.dead||l.z>1||l.z<0||c>41||yi(l.x)>1.08||yi(l.y)>1.15),!o.inFrame||(o.extent=o.radius*(o.kind==="ark"?.78:.92)*e.projectionMatrix.elements[5]/Kt(1,c),o.clear=this.world.seaFloor.sweep(e.position,o.p,.09)>.955,!o.shootable||!o.clear||c>(t.auto?25:35)||o.p.z>this.state.pos.z+.77||t.auto&&o.shield))continue;let f=ph((l.x-r.x)*a,l.y-r.y);if(!t.auto&&f>Kt(.066,o.extent*1.19+.022))continue;let h=t.auto?(o.shield?3:0)+c*.043+f*.26:f/(.12+o.extent)+(o.shield?.24:0);h<s&&(n=o,s=h)}if(this.lock=n,t.fire&&["flow","arena"].includes(this.mode)&&(!t.auto||n)){let o=fe(r.x,r.y,.8).unproject(e).sub(e.position).normalize().multiplyScalar(28).add(e.position);this.shoot(n,o,t.auto)}}attack(e){let t=this.state.pos;if(e.laser)this.gear.bolt(e.p,e.mark,2),ph(t.x-e.mark.x,t.y-e.mark.y)<1.72&&this.wound(2),this.sound("beam");else{let n=e.kind==="ark"?this.knot>1?7:5:e.spread?3:1;for(let s=0;s<n;s++){let r=s-(n-1)*.5,a=e.mark.clone(),o=.73*$(e.age*1.07);a.x+=r*1.67*me(o),a.y+=r*1.67*$(o);let l=a.sub(e.p).normalize().multiplyScalar(e.kind==="ark"?14:11.75);this.bullets.push({p:e.p.clone(),vel:l,owner:e,life:3.48})}this.sound("blast",Re((e.p.x-t.x)*.09,-1,1))}e.warn=0,e.mark=null,e.cd=e.kind==="ark"?this.knot>1?.74:1.17:Kt(.65,2.01+.31*me(e.seed+e.age)-this.wave*.115)}tickTargets(e){let t=this.run,n=this.state,s=n.pos,r=this.time;this.mode==="arena"&&this.stage===7&&this.knot===1&&!this.boss.shield&&this.boss.hp<=62&&!this.boss.dead&&(this.ports(4),this.boss.laser=!0,this.boss.cd=1,this.tell("\u6BCD\u8230\u8FC7\u8F7D\u3000\xB7\u3000\u7EA2\u8272\u5149\u675F\u53EA\u80FD\u95EA\u907F",2.25));for(let a of this.targets){if(a.dead)continue;a.age+=e,a.flash=Kt(0,a.flash-e);let o=a.p,l=a.fixed,c=s.z-l.z,f=a.kind;if(!(c>53)){if(o.copy(l),f==="seal")o.y+=.31*$(r*1.38),o.x+=.57*me(r*.51);else if(f==="ark")o.x+=1.24*$(r*.51),o.y+=.88*me(r*.68);else if(f==="iris"){let h=a.orbit+r*(this.knot===1?.48:-.66);o.copy(this.boss.p),o.x+=5.05*me(h),o.y+=3.34*$(h),o.z+=2.77+.47*$(h*2)}else o.x+=(a.swim||.17)*$(r*1.28+a.seed),o.y+=(a.swim||.25)*.79*$(r*1.58-a.seed);if(f==="shade"&&(a.shield=this.sonarLife<=0),f!=="seal"&&f!=="ark")for(let h=0;h<4;h++){let d=this.world.seaFloor.range(o);if(d>a.radius+.22)break;this.world.seaFloor.normal(o,this.spare),this.spare.lengthSq()<.08&&this.spare.set(0,1,0),o.addScaledVector(this.spare,Cn(.52,a.radius+.23-d))}if(!this.menu&&(a.weapon&&c<23&&c>2.81&&(a.warn>0?(a.warn-=e,a.warn<=0&&(this.attack(a),f==="ark"&&this.knot>1&&(a.laser=!a.laser))):(a.cd-=e)<=0&&(a.warn=a.warning,a.mark=s.clone(),this.mode==="flow"&&(a.mark.z-=n.speed*.7),this.sound("alert",(o.x-s.x)*.08))),this.mode==="flow")){if(f==="gate"&&yi(s.z-o.z)<.36&&ph(o.x-s.x,o.y-s.y)<1.71)this.gear.burst(o,1,29),this.sound("ring"),this.ui.reward(o,this.points(130)),t.charge=Cn(100,t.charge+14),this.stage===3&&t.rings++,this.own("reef")&&(t.hp=Cn(t.life,t.hp+1)),this.guard=Kt(this.guard,.58),a.dead=!0;else if(f==="gate"&&a.net&&s.z<=o.z){if(this.dodge>0){let h=this.points(155);this.tell("\u7A7F\u7F51\u95EA\u907F\u3000\uFF0B"+h,.8)}else this.wound(2),this.tell("\u7535\u7F51\u3000\xB7\u3000\u7A7F\u84DD\u73AF\u6216\u95EA\u907F",1.4);this.gear.burst(s,2,17),a.dead=!0}else f!=="gate"&&s.distanceToSquared(o)<2.31&&(this.dodge>0?this.damage(a,10):(this.wound(),this.gear.burst(o,2),a.dead=!0));o.z>s.z+2.86&&(a.dead=!0)}}}this.parry>0&&this.reflect(13.2);for(let a of this.bullets)if(!a.spent){if(a.life-=e,a.p.addScaledVector(a.vel,e),this.world.seaFloor.range(a.p)<.27){a.spent=!0;continue}a.p.distanceToSquared(s)<.876&&(this.dodge>0?(this.points(85),this.tell("\u64E6\u8EAB\u95EA\u907F",.78)):this.wound(),this.gear.burst(a.p,2,14),a.spent=!0)}this.bullets=this.bullets.filter(a=>!a.spent&&a.life>0&&a.p.z<s.z+3)}swim(e,t){let n=this.state,s=this.run,r=this.stage,a=this.mode==="flow",o=this.dodge>0,l=r===0&&this.age<7.6?3.6:r===3?s.route===1?5.55:6.61:6.28,c=a?l:0;n.speed=ze(n.speed,c,1-Pt(-e*7.6));let f=Bi[r+1]??590;a&&(n.s=Cn(f,n.s+e*Kt(1.6,n.speed)));let h=si(n.s,202,218)*(1-si(n.s,303,320)),d=ze(5.84,s.route===1?1.91:2.25,h),u=r===3&&s.route===-1?h*(1.61*$(this.time*1.53)+.76*me(this.time)):0,p=o?this.dashX*13.11:t.x*6.48+u,b=o?this.dashY*13.11:t.y*5.82,g=o?25:13;this.vx=ze(this.vx,p,1-Pt(-e*g)),this.vy=ze(this.vy,b,1-Pt(-e*g)),this.dx=Re(this.dx+e*this.vx,-d,d),this.dy=Re(this.dy+e*this.vy,-3.14,3.47);let m=si(n.s,190,201)*(1-si(n.s,213,220)),y=ii(n.s,s.route);if(this.menu)n.pos.copy(y);else{let S=this.mode==="cleared"||this.mode==="ending"?Pt(-e*2.8):1;this.dx*=S,this.dy*=S;let A=y.clone();A.x+=this.dx*(1-.88*m),A.y+=this.dy*(1-.68*m),A.y=Kt(A.y,pn(A.x,n.s)+2.28);let T=this.world.player;n.tilt=ze(n.tilt,this.vy*.034,1-Pt(-e*7)),n.bank=ze(n.bank,this.vx*.079,1-Pt(-e*8));let E=this.world.seaFloor;if(!E.fit(A,T.quaternion,E.body,null,9)||yi(A.z-y.z)>.58){for(let _ of[.66,.36,0])if(A.lerpVectors(y,A,_),E.fit(A,T.quaternion,E.body,null,10)&&yi(A.z-y.z)<.52)break}n.pos.copy(A),m<.01&&(this.dx=Re(A.x-y.x,-d,d),this.dy=Re(A.y-y.y,-3.14,3.47))}n.boost=ze(n.boost,o?1:a?.46:0,1-Pt(-e*7.15)),n.awake=this.wake<0?-1:this.wake*1.73+.99,n.id=this.mode==="ending"?17:r===0?0:r<=2?4:r<=4?7:r<7?13:16,n.bond=r!==0||a||this.mode==="cleared",n.age=this.age;let v=this.world.ray;if(v.visible=!0,!n.bond||this.menu)v.position.copy(ii(12.4,0)),v.position.y+=.31*$(this.time*1.38),v.position.x+=.57*me(this.time*.51),v.rotation.set(.23,2.91+.18*$(this.time*.61),-.12+.071*$(this.time));else{let S=ii(n.s+5.63,s.route),A=a?1:0;if(S.x+=ze(-3.46,1.35,A)*(1-h)+this.dx*.37,S.y+=ze(-.61,.62,A)+this.dy*.41+.44*$(this.time*1.48),a){let _=this.targets.find(w=>w.kind==="gate"&&!w.dead&&yi(S.z-w.p.z)<6.4);if(_){let w=1-si(yi(S.z-_.p.z-1.2),1.8,5.2);S.x=ze(S.x,_.p.x,w),S.y=ze(S.y,_.p.y,w)}for(let w of this.targets){if(w.dead||w.kind==="gate"||yi(S.z-w.p.z)>4.6||yi(S.x-w.p.x)>3.5)continue;let O=(1-si(yi(S.z-w.p.z-1.2),1.1,4.3))*(1-si(yi(S.x-w.p.x),2.57,3.5));S.y=ze(S.y,Kt(S.y,w.p.y+2.14),O)}}this.mode==="ending"&&(S.z-=this.age*2.23,S.y+=this.age*.6);let T=this.world.seaFloor;T.lead(S,v.quaternion,n.pos,v.position,!0);let E=v.position.clone();v.position.lerp(S,1-Pt(-e*(this.stage===0&&this.wake<2?.96:4.78)));let M=v.rotation.y;v.rotation.y+=Math.atan2($(-M),me(-M))*(1-Pt(-e*2.43)),v.rotation.x=-.11+.085*$(this.time*.72),v.rotation.z=ze(v.rotation.z,-n.bank*.54+.131*me(this.time*1.1),1-Pt(-e*3)),T.lead(v.position,v.quaternion,n.pos,E,!0)}let x=ii(n.s+(a?8:14),s.route);x.x+=this.dx*(a?.49:.11),x.y+=this.dy*(a?.51:.17),this.menu&&(x.y+=.31),this.air.focus.lerp(x,1-Pt(-e*6)),this.air.shake=this.kick,this.air.roll=o?.057*$(this.dodge/.303*tt)*this.dashX:0,this.air.punch=this.pulse*1.54}tick(e,t){let n=this.state;if(this.time+=e,this.passage){this.passage.tick(e,t);return}if(!this.menu){this.run.time+=e,this.age+=e,this.wake>=0&&(this.wake+=e),this.duration-=e,this.kick*=Pt(-e*14);for(let s of["dodge","dashCd","sonarCd","parry","pulse","hurt","hit","guard","combo","sonarLife"])this[s]=Kt(0,this[s]-e);this.fire=t.fire?Kt(-e,this.fire-e):Kt(0,this.fire-e),this.combo||(this.run.streak=0),t.dash&&this.trigger("dash",t),t.sonar&&this.trigger("sonar",t),t.ult&&this.trigger("ult",t),t.dash=t.sonar=t.ult=!1}this.swim(e,t),this.tickTargets(e),this.menu||(this.aim(this.world.cam,t),this.mode==="arena"&&this.targets.every(s=>s.dead)?this.finishArena():this.mode==="cleared"&&this.age>1.48?this.advance():this.mode==="flow"&&n.s>=Bi[this.stage+1]?this.arrive():this.mode==="ending"&&this.age>7.4&&(this.mode="won",this.ui.end(!0))),this.world.draw(this.time,e,n),this.menu||(this.audio.tick(e,n),this.ui.observe(n,this.time,e))}status(){if(this.passage)return this.passage.status();let e=this.stage,t=this.run,n=this.targets.filter(o=>!o.dead&&o.arena).length,s=e===3&&t.route?t.route===1?"\u6C34\u6BCD\u5CE1":"\u94F6\u9C7C\u62F1":Y_[e],r="",a="";if(this.mode==="arena"?e===0?(r="\u51FB\u788E\u9501\u6263\u3000"+(3-n)+" / 3",a=this.ui.touch?"\u70B9\u4F4F\u91D1\u8272\u9501\u6263\u5C04\u51FB\uFF0C\u6216\u6309\u4F4F\u53F3\u4FA7\u5C04\u51FB\u952E":"\u9F20\u6807\u7784\u51C6\u91D1\u8272\u9501\u6263\uFF0C\u6309\u4F4F\u5DE6\u952E\u5C04\u51FB"):e===7?(r=this.boss.shield?"\u6467\u6BC1\u4F9B\u80FD\u9501\u3000\xD7 "+(n-1):"\u653B\u51FB\u6BCD\u8230\u7684\u7EA2\u8272\u6838\u5FC3",this.boss.laser?a="\u5149\u675F\u5373\u5C06\u626B\u5C04\u3000\xB7\u3000\u4FA7\u5411\u95EA\u907F":a="\u58F0\u6CE2\u53EF\u4EE5\u628A\u6574\u6392\u70AE\u5F39\u6253\u56DE\u53BB"):(r=(e===1?"\u51FB\u9000\u6355\u635E\u673A":e===2?"\u89E3\u6551\u88AB\u56F0\u9C7C\u7FA4":e===4?"\u7A81\u7834\u5C01\u9501":e===5?"\u627E\u51FA\u6F5C\u4F0F\u673A":"\u6E05\u7406\u70ED\u6CC9\u5B88\u536B")+"\u3000\xD7 "+n,this.targets.some(o=>!o.dead&&o.kind==="shade"&&o.shield)?a=this.ui.touch?"\u4F7F\u7528\u58F0\u6CE2\u8BA9\u9690\u5F62\u76EE\u6807\u73B0\u8EAB":"\u6309 F \u58F0\u6CE2\u63A2\u6D4B\u3000\xB7\u3000\u7D2B\u8272\u6838\u5FC3\u663E\u5F62\u540E\u5F00\u706B":this.targets.some(o=>o.laser&&o.warn>0)?a="\u7EA2\u7EBF\u9501\u5B9A\u3000\xB7\u3000\u6A2A\u79FB\u8EB2\u5F00\u5149\u675F":(e===1||this.age<4)&&(a=this.ui.touch?"\u5DE6\u53F3\u6E38\u52A8\u907F\u5F00\u7EA2\u5F39\uFF0C\u70B9\u58F0\u6CE2\u53CD\u51FB":"\u7EA2\u5F39\u9760\u8FD1\u65F6\u6309 F \u53CD\u51FB\uFF0C\u7A7A\u683C\u5411\u79FB\u52A8\u65B9\u5411\u95EA\u907F")):this.mode==="flow"?(r="\u7A7F\u8D8A\u96F7\u533A\u3000"+Math.ceil(Bi[e+1]-this.state.s)+" m",e===3&&(r=t.route===-1?"\u6025\u6D41\u7A7F\u73AF\u3000"+t.rings+" / 4":"\u51FB\u7834\u8D27\u8231\u3000"+t.caches+" / 3"),e===7&&(r="\u5E26\u5E7C\u9CD0\u56DE\u5BB6"),e===0?a=this.ui.touch?"\u5DE6\u4FA7\u6447\u6746\u63A7\u5236\u6E38\u52A8\u3000\xB7\u3000\u7A7F\u84DD\u73AF\uFF0C\u51FB\u7834\u6C34\u96F7":"W S \u4E0A\u4E0B\u6E38\u52A8\u3000\xB7\u3000A D \u6A2A\u79FB\u3000\xB7\u3000\u7A7F\u84DD\u73AF\uFF0C\u51FB\u7834\u6C34\u96F7":e===3?a=t.route===-1?"\u5728\u6025\u6D41\u91CC\u8C03\u6574\u65B9\u5411\u3000\xB7\u3000\u84DD\u73AF +2 \u8010\u4E45\u5956\u52B1":"\u91D1\u8272\u8D27\u8231\u5F3A\u5316\u540E\u7EED\u706B\u529B\u3000\xB7\u3000\u63D0\u9632\u62E6\u622A\u5F39":e<7&&this.age<3.7&&(a="\u84DD\u73AF\u4E3A\u5408\u51FB\u5145\u80FD\u3000\xB7\u3000\u91D1\u8272\u8D27\u8231\u91CC\u6709\u88AB\u56F0\u7684\u9C7C")):r=this.mode==="ending"?"\u6D04\u6E38\u6210\u529F":"\u89E3\u9664\u5C01\u9501",t.charge>=99.99&&e>0&&n>0&&this.nearest().length>0&&(a=this.ui.touch?"\u5408\u51FB\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u51FB\u5408\u51FB":"\u6309 E \u91CA\u653E\u5C7F\u9CD0\u5408\u51FB\u3000\xB7\u3000\u540C\u65F6\u6253\u51FB\u6240\u6709\u66B4\u9732\u7684\u6838\u5FC3"),this.mode==="flow"&&this.nextRing()?.net&&(a=this.ui.touch?"\u5BF9\u51C6\u84DD\u73AF\u7A7F\u8FC7\u7535\u7F51\uFF0C\u4E5F\u53EF\u4EE5\u8D34\u8FD1\u540E\u95EA\u907F":"\u7EA2\u8272\u7535\u7F51\u3000\xB7\u3000\u6E38\u8FDB\u84DD\u73AF\uFF0C\u6216\u8D34\u8FD1\u540E\u6309\u7A7A\u683C\u7A7F\u7F51"),this.mode==="arena"&&this.targets.some(o=>o.mirror&&!o.dead&&o.shield)){let o=this.parryReady();r="\u53CD\u5F39\u7EA2\u5F39\u51FB\u788E\u84DD\u76FE",a=o?this.ui.touch?"\u73B0\u5728\u70B9\u51FB\u58F0\u6CE2\u53CD\u51FB\uFF01":"\u73B0\u5728\u6309 F \u53CD\u51FB\uFF01":this.ui.touch?"\u7EA2\u5F39\u98DE\u6765\u65F6\u70B9\u58F0\u6CE2":"\u770B\u5230\u7EA2\u5F39\u98DE\u6765\u65F6\u6309 F \u6216\u9F20\u6807\u53F3\u952E"}else this.mode==="arena"&&this.targets.some(o=>!o.dead&&o.laser&&o.warn>0)&&(a="\u5149\u675F\u65E0\u6CD5\u53CD\u5F39\u3000\xB7\u3000\u6A2A\u5411\u95EA\u907F");return this.wave&&(s="\u5B88\u6F6E\u3000/\u3000\u7B2C "+this.wave+" \u6CE2",this.mode==="arena"&&!this.targets.some(o=>o.mirror&&o.shield&&!o.dead)&&(r="\u51FB\u9000\u673A\u7FA4\u3000\xD7 "+n)),{place:s,title:r,guide:a}}parryReady(){return this.sonarCd<=0&&this.bullets.some(e=>e.p.distanceToSquared(this.state.pos)<245)}nextRing(){let e=this.state.pos;return this.targets.find(t=>!t.dead&&t.kind==="gate"&&e.z>=t.p.z&&e.z-t.p.z<21)}}});function hg(i,e,t){let n=innerWidth,s=innerHeight,r=Re(s/820,.75,1.6),a=({x:u,y:p},b=0)=>{let g=fe(u,b,-p).project(t);return[(1+g.x)*n*.5,(1-g.y)*s*.5]};i.clearRect(0,0,n,s),i.save(),i.lineJoin="round",i.lineCap="round",i.textAlign="center",i.textBaseline="middle",i.shadowColor="#02101fc9",i.shadowBlur=4;function o(u,p,b,g,m=16){i.font="600 "+m*r+"px system-ui",i.fillStyle=g,i.fillText(u,p,b)}function l(u,p,b,g,m=1,y=2){i.strokeStyle=g,i.lineWidth=y*r,i.beginPath(),i.arc(u,p,b*r,-ko/2,-ko/2+m*2*ko),i.stroke()}function c(u,p,b){i.fillStyle=p,i.beginPath(),u.forEach((g,m)=>m?i.lineTo(...a(g)):i.moveTo(...a(g))),i.closePath(),i.fill(),b&&(i.strokeStyle=b,i.lineWidth=1.4,i.stroke())}let f=e.playerMarker||e.p,[h,d]=a(f,f.h||0);if(e.id<4){let u=Re(22*r,13,33)*(e.id===3?1.16:.94);for(let p=0;p<4;p++){let b=ko*(p*.5+.125);i.strokeStyle=e.flash>.1?No:e.id===3?Uo:"#f6ffeda6",i.lineWidth=(e.id===3?2.2:1.5)*r,i.beginPath(),i.arc(h,d,u,b,b+.61),i.stroke()}}if(e.id===0&&e.boss&&e.mark&&e.attackTime<4.48){let u=e.origin,p=e.mark.x-u.x,b=e.mark.y-u.y,g=Math.hypot(p,b)||1,m=(y,v)=>({x:u.x+(y*p-v*b)/g,y:u.y+(y*b+v*p)/g});c([m(0,-.37),m(19,-1.14),m(19,1.14),m(0,.37)],e.held?"#ff4c3565":"#ffda842e",e.held?No:zo)}if(e.id===1){e.goals.forEach((p,b)=>{let[g,m]=a(p,1.87),y=e.lit===b||e.echo===null&&e.hintTime>0&&e.answer[e.count]===b;i.fillStyle=y?ma[b]:"#011423bf",i.beginPath(),i.arc(g,m,r*(y?24:15),0,ko*2),i.fill(),o(String(b+1),g,m+1,y?"#061724":ma[b],y?26:17),l(g,m,y?27:16,ma[b])});let u=32*r;for(let p=0;p<e.required;p++){let b=n*.5+u*(p-(e.required-1)*.5),g=s*.772,m=e.echo===null&&p<e.count,y=m?ma[e.answer[p]]:e.echo===null&&p===e.count?zo:"#ceeff5a1";e.echo!==null&&Math.floor(e.echo/.98)===p?o(e.sequence[p]+1,b,g,ma[e.sequence[p]],23):m?o(e.answer[p]+1,b,g,y):l(b,g,p===e.count?6:4,y)}}if(e.id===2){for(let u of e.hazards){if(Math.abs(u.y-e.cam)>20)continue;let p=[u];for(let b=-14;b<=14;b++){let g=u.angle+b/14*u.half,m={x:u.x+cg(g)*u.reach,y:u.y+lg(g)*u.reach};p.push(m)}u.y>e.cam-9&&c(p,e.pulse>3.8?"#50ffd620":e.litUp?"#ff512839":"#ffac4825","#ffcf8755")}l(h,d,35,"#041f2c66",1,3),l(h,d,35,e.focus?Uo:No,e.focus||e.charge,3),e.charge>.1?o("\u8B66\u6212 "+Math.round(e.charge*100)+"%",h,d+55*r,No,14):e.hidden&&!e.focus&&o("\u5C4F\u606F",h,d+52*r,Uo,13)}if(e.id===3&&e.mark){let[u,p]=a(e.mark,1.12);l(u,p,35,No),l(u,p,e.hitIn/2.23*35,zo),o(e.hitIn.toFixed(1),u,p-44*r,zo)}if(e.id===4&&n>760&&o(J_(e.speed*3.6)+" km/h",n*.918,s*.13,Uo,14),e.target&&!e.won){let[u,p]=a(e.target),b=Re(u,38,n-38),g=Re(p,s*.25,s*.76),m=K_(p-d,u-h);if(Math.hypot(p-d,u-h)>60*r){let v=e.id===0&&e.goals[e.count]?.follows,x=v?Uo:zo;i.save(),i.translate(h+lg(m)*49*r,d+cg(m)*49*r),i.rotate(m),i.scale(r,r),i.beginPath(),i.moveTo(10,0),i.lineTo(-6,-7),i.lineTo(-2,0),i.lineTo(-6,7),i.closePath(),i.fillStyle=x,i.fill(),i.restore(),e.id!==4&&o(e.id===2?"\u6253\u635E":v?"\u5F52\u5DE2":"\u9C7C\u82D7",b,g-34*r,x,14)}}i.restore()}var cg,lg,K_,ko,DT,LT,J_,Uo,No,zo,fg=xt(()=>{Lo();Vt();({sin:cg,cos:lg,atan2:K_,PI:ko,max:DT,min:LT,round:J_}=Math),Uo="#89ffdf",No="#ff684d",zo="#ffdf92"});var h2={};function Go(){Be("volume").value=Jt.level,Be("soundtrack").value=Jt.music,Rt("detail",Z_[Jt.quality]+"\u3000\u21BB"),ci.master=Jt.level/100,ci.music=Jt.music/100,ci.mute=Jt.mute,ci.ducked&&Jt.mute&&ci.duck(0),ya(pg,Jt)}function _h(){let i=Math.min(2,devicePixelRatio);Be("reticle").width=innerWidth*i,Be("reticle").height=innerHeight*i,mt.setTransform(i,0,0,i,0,0),yr?.resize($_())}function bg(){va.clear(),Vo=yh=!1,_r=null,Bo=[0,0],Be("pad").firstElementChild.style.transform="",Tt.step=0,Tt.hint=!1,Tt.dash=Tt.sonar=Tt.ult=Tt.auto=Tt.fire=!1}function Ho(i){bg(),Ht=i,Pn("harbour",i==="menu"),Pn("charts",i!=="play"&&i!=="menu"),Pn("flight",i==="play"&&!li),Pn("reticle",i==="play"&&!li),Vi.style.cursor=i==="play"&&!li?"none":"auto",i==="play"?(ci.open(),xh=performance.now(),document.activeElement?.blur()):i==="menu"?ci.stop():ci.duck(["seaIntro","harvest","loot","route","victory"].includes(i)?.42:0)}function Mh(i){oi=structuredClone(i),ya(as,oi)}function _i(){vr.length=0,it.menu=!0,it.air.menu=!0,it.restart(),li=!1,Ho("menu"),Be("sail").disabled=!1,Be("atlas").disabled=Be("trial").disabled=Be("brief").disabled=!1,Rt("sail",oi?"\u7EE7\u7EED\u884C\u52A8":"\u8425\u6551\u5E7C\u9CD0"),Number.isInteger(oi?.sea)&&Rt("record","\u4E0A\u6B21\u62B5\u8FBE\u3000\xB7\u3000"+Oi[oi.sea].place+"\u3000 /\u3000 \u7B2C "+(oi.part+1)+" \u6BB5"),Pn("newDive",!!oi),Number.isInteger(oi?.sea)||Rt("record","\u884C\u52A8\u6700\u9AD8\u5206\u3000"+Rs(bh)+"\u3000 /\u3000 \u5B88\u6F6E\u6700\u9AD8\u5206\u3000"+Rs(xa))}function Wo(i,e=!1){vr.length=0,bg(),li=!1,wu.reset(),Ho("play"),e?it.challenge():it.open(i),Tt.cursor.x=0,Tt.cursor.y=.03,ci.next=.23}function Mi(i,e,t,n){Pn("atlasList",i==="atlas"),Be("sheet").dataset.mode=i,Ho(i),Rt("sheetTop",t),Rt("headline",e),Rt("message",n),Rt("report",""),Be("sheet").scrollTop=0,Be("buttons").replaceChildren(),Be("choices").replaceChildren(),Su=[],Pn("preferences",i==="pause"||i==="help")}function qo(){Ho("play")}function vh(){Wo(it.wave?null:it.run.practice?mg:oi,!!it.wave)}function Ma(){let i=it.passage;Mi("pause","\u60AC\u505C","\u884C\u52A8\u6682\u505C\u3000/\u3000"+it.status().place,i?i.boss?i.def.clash:i.def.brief:"\u677E\u5F00\u79FB\u52A8\u952E\u53EF\u539F\u5730\u60AC\u505C\u3002\u6D77\u6D41\u63A8\u8FDB\u4E2D\u7684\u822A\u6BB5\u4F1A\u81EA\u52A8\u5411\u524D\u3002"),Rt("report",i?i.name+"\u3000\xB7\u3000"+(i.part+1)+" / "+i.def.phases+"\u3000\xB7\u3000"+(it.run.practice?"\u7EC3\u4E60":"\u6F6E\u5370 "+it.run.seals.length+" / 5"):"\u51FB\u7834 "+it.run.kills+"\u3000\xB7\u3000\u53CD\u51FB "+it.run.counters+"\u3000\xB7\u3000\u6700\u9AD8\u8FDE\u51FB "+it.run.best),Zt("\u7EE7\u7EED\u884C\u52A8",qo,!0),Zt("\u4E94\u6D77\u822A\u56FE",Tu),Zt("\u64CD\u4F5C\u6307\u5357",xg),Zt(it.wave?"\u91CD\u65B0\u6311\u6218":"\u672C\u6BB5\u91CD\u8BD5",vh),Zt("\u56DE\u5230\u6807\u9898",_i)}function xg(){let i=Ht==="pause"?Ma:_i;Mi("help","\u7834\u7F51\u884C\u52A8","\u6F5C\u822A\u624B\u518C",(ai?"\u5DE6\u4FA7\u6447\u6746\u79FB\u52A8\u3002\u6309\u4F4F\u53F3\u4E0B\u65B9\u5C04\u51FB\u952E\u53EF\u4EE5\u8F85\u52A9\u7784\u51C6\uFF0C\u4E5F\u80FD\u76F4\u63A5\u6309\u4F4F\u753B\u9762\u4E2D\u7684\u76EE\u6807\u3002":"W S \u4E0A\u6D6E\u548C\u4E0B\u6F5C\uFF0CA D \u5DE6\u53F3\u79FB\u52A8\u3002\u6309\u4F4F\u9F20\u6807\u5DE6\u952E\u8FDE\u7EED\u5C04\u51FB\uFF0C\u6309\u4F4F J \u53EF\u4EE5\u8F85\u52A9\u7784\u51C6\u3002")+`

\u84DD\u76FE\u673A\u53EA\u80FD\u7528\u53CD\u5F39\u7684\u7EA2\u5F39\u7834\u76FE\u3002\u7EA2\u5F39\u98DE\u6765\u65F6\u7528\u58F0\u6CE2\uFF0C\u9047\u5230\u7C97\u7EA2\u5149\u675F\u5219\u5411\u4FA7\u9762\u95EA\u907F\u3002\u6DF1\u6D77\u6F5C\u4F0F\u673A\u9700\u8981\u7528\u58F0\u6CE2\u63ED\u5F00\u3002

\u4ECE\u84DD\u73AF\u7A7F\u8FC7\u7535\u7F51\uFF0C\u7ED9\u5408\u51FB\u5145\u80FD\u3002\u8D34\u8FD1\u7535\u7F51\u65F6\u4E5F\u80FD\u95EA\u907F\u7A7F\u8FC7\u3002\u51FB\u7834\u91D1\u8272\u8D27\u8231\u53EF\u4EE5\u89E3\u6551\u9C7C\u7FA4\u3002`),Rt("report",ai?"\u8F7B\u70B9\u95EA\u907F\u3001\u58F0\u6CE2\u548C\u5408\u51FB\u6309\u94AE":`\u7A7A\u683C \u95EA\u907F\u3000 /\u3000 F \u6216\u53F3\u952E \u58F0\u6CE2\u3000 /\u3000 E \u5408\u51FB
Esc \u6682\u505C\u3000 /\u3000 M \u9759\u97F3\u3000 /\u3000 H \u9690\u85CF\u754C\u9762`),Zt("\u77E5\u9053\u4E86",i,!0)}function ug(i,e=!1){li=!1,wu.reset(),vr.length=0,Ho("play"),it.practice(i,e)}function Tu(){let i=Ht==="pause",e=_a(as+".visited",[]);Mi("atlas","\u4E94\u6D77\u822A\u56FE","\u81EA\u7531\u7EC3\u4E60\u3000 /\u3000 \u5DF2\u901A\u8FC7 "+e.length+" \u7247\u6D77\u57DF","\u9009\u62E9\u6D77\u57DF\u4ECE\u5934\u7EC3\u4E60\uFF0C\u6216\u76F4\u63A5\u6311\u6218\u53F3\u4FA7\u5B88\u5173\u8005\u3002\u7EC3\u4E60\u4E0D\u4F1A\u8986\u76D6\u4E3B\u7EBF\u5B58\u6863\u3002"),Be("atlasList").replaceChildren(),Oi.forEach((t,n)=>{let s=document.createElement("div"),r=document.createElement("button"),a=document.createElement("button");s.style.setProperty("--seaColor",["#ffa27a","#90d9ff","#ead397","#ff8975","#86f5de"][n]),r.innerHTML="<span>0"+(n+1)+"</span><strong>"+t.place+"</strong><span>"+t.type+"</span><span>"+(e.includes(n)?"\u2713":"\u2197")+"</span>",a.textContent=t.boss+"\u3000\u203A",r.onclick=()=>ug(n),a.onclick=()=>ug(n,!0),s.append(r,a),Be("atlasList").appendChild(s)}),Zt(i?"\u8FD4\u56DE\u6682\u505C":"\u8FD4\u56DE\u6807\u9898",i?Ma:_i)}function Q_(i){let e=i.def;Mi("seaIntro",i.boss?e.boss:e.place,(i.g.run.practice?"\u7EC3\u4E60":"\u4E3B\u7EBF")+"\u3000 /\u3000 \u7B2C "+(i.id+1)+" \u6D77\u57DF\u3000 /\u3000"+(i.boss?"\u5B88\u5173\u8005":e.type),i.boss?e.clash:e.story+`

`+e.brief),Rt("report",i.boss?"\u6F6E\u5370\u3000\xB7\u3000"+e.seal:"\u5B88\u5173\u8005\u3000\xB7\u3000"+e.boss+"\u3000\u3000 \u5171 "+e.phases+" \u6BB5"),Zt(i.boss?"\u8FCE\u6218":"\u6F5C\u5165",qo,!0),Zt("\u56DE\u5230\u6807\u9898",_i)}function e2(i){let e=_a(as+".visited",[]);!it.run.bossOnly&&!e.includes(i.id)&&ya(as+".visited",e.concat(i.id));let t=it.run;t.practice||Mh(t),Mi("harvest",i.def.seal+"\u6F6E\u5370",i.def.place+"\u3000 /\u3000 "+(t.practice?"\u7EC3\u4E60\u5B8C\u6210":"\u6F6E\u5370 "+t.seals.length+" / 5"),i.def.end),Rt("report",t.practice?"\u5DF2\u5B8C\u6210\u6D77\u57DF\u7EC3\u4E60\uFF0C\u4E3B\u7EBF\u5B58\u6863\u4FDD\u6301\u539F\u6837":"\u8010\u4E45\u5DF2\u4FEE\u590D\u3000\xB7\u3000\u5E7C\u9CD0\u5408\u51FB\u5DF2\u5145\u6EE1"),t.practice?Zt("\u518D\u9009\u4E00\u7247\u6D77\u57DF",Tu,!0):Zt("\u56DE\u5230\u6D04\u6E38\u822A\u7EBF",()=>{qo(),it.leaveSea()},!0),Zt("\u56DE\u5230\u6807\u9898",_i)}function t2(){Mi("trial","\u5B88\u6F6E\u6311\u6218","\u65E0\u5C3D\u5B88\u536B\u3000/\u3000\u6700\u9AD8\u5206 "+Rs(xa),`\u5B88\u4F4F\u6D77\u5CE1\uFF0C\u51FB\u9000\u4E00\u6CE2\u6BD4\u4E00\u6CE2\u66F4\u5F3A\u7684\u6355\u635E\u673A\u3002\u6BCF\u6CE2\u7ED3\u675F\u540E\uFF0C\u53EF\u4EE5\u9009\u4E00\u4EF6\u88C5\u5907\u7EE7\u7EED\u6218\u6597\uFF0C\u6216\u5E26\u7740\u5F97\u5206\u64A4\u79BB\u3002

\u5982\u679C\u8010\u4E45\u8017\u5C3D\uFF0C\u672C\u5C40\u5F97\u5206\u4E0D\u4F1A\u8BA1\u5165\u6700\u9AD8\u5206\u3002\u6311\u6218\u4E0D\u4F1A\u5F71\u54CD\u7834\u7F51\u884C\u52A8\u7684\u5B58\u6863\u3002`),Rt("report",ai?"\u6309\u4F4F\u5C04\u51FB\u3000\xB7\u3000\u58F0\u6CE2\u53CD\u5F39\u7EA2\u5F39\u7834\u76FE\u3000\xB7\u3000\u95EA\u907F\u5149\u675F":"\u9F20\u6807\u5C04\u51FB\u6216\u6309\u4F4F J\u3000\xB7\u3000F \u53CD\u5F39\u7EA2\u5F39\u7834\u76FE\u3000\xB7\u3000\u7A7A\u683C\u95EA\u907F\u5149\u675F"),Zt("\u8FCE\u51FB\u7B2C\u4E00\u6CE2",()=>Wo(null,!0),!0),Zt("\u56DE\u5230\u6807\u9898",_i)}function n2(i,e){let t=i==="route";it.wave?Mi("loot","\u7EE7\u7EED\u8FCE\u6218\uFF0C\u8FD8\u662F\u64A4\u79BB\uFF1F","\u5B88\u6F6E\u3000\u7B2C "+it.wave+" \u6CE2\u3000/\u3000\u5F53\u524D "+Rs(it.run.points)+" \u5206","\u8010\u4E45\u5269\u4F59 "+it.run.hp+" / "+it.run.life+"\u3002\u9009\u62E9\u8865\u7ED9\u540E\u8FDB\u5165\u4E0B\u4E00\u6CE2\uFF0C\u64A4\u79BB\u624D\u4F1A\u8BB0\u5F55\u672C\u5C40\u5206\u6570\u3002"):Mi(i,t?"\u8D70\u54EA\u4E00\u6761\u6C34\u9053\uFF1F":"\u6539\u88C5\u6F5C\u822A\u88C5\u5907",t?"\u53CC\u5C94\u5CE1\u3000 /\u3000 \u8DEF\u7EBF\u6289\u62E9":"\u6253\u635E\u6210\u529F\u3000 /\u3000 \u4E09\u9009\u4E00",t?"\u4E24\u6761\u6C34\u9053\u5728\u6D77\u6C9F\u524D\u6C47\u5408\u3002\u9519\u8FC7\u5956\u52B1\u4ECD\u53EF\u7EE7\u7EED\u524D\u8FDB\u3002":"\u9009\u62E9\u4E00\u4EF6\u88C5\u5907\uFF0C\u6548\u679C\u6301\u7EED\u5230\u8FD9\u6B21\u884C\u52A8\u7ED3\u675F\u3002"),Su=e,e.forEach((n,s)=>{let r=document.createElement("button");r.innerHTML="<small>0"+(s+1)+"\u3000/\u3000"+n.type+"</small><b>"+n.title+"</b><span>"+n.text+"</span>",r.onclick=()=>vg(s),Be("choices").appendChild(r)}),it.wave?Zt("\u5E26\u5206\u64A4\u79BB",()=>yg(!0),!0):Zt("\u7A0D\u540E\u7EE7\u7EED \xB7 \u8FD4\u56DE\u6807\u9898",_i)}function vg(i){if(!Su[i])return;let e=it.run;it.choose(i),qo(),ci.cue("ring"),it.mode==="flow"&&(e.after=!0,Mh(e),delete e.after)}function yg(i){let e=it.run;if(!i&&it.passage){let n=it.passage;Mi("defeat",e.hp?"\u672A\u8FBE\u6807":"\u9700\u8981\u4F11\u6574",n.def.place+"\u3000 /\u3000 "+n.name,e.hp?"\u822A\u6807\u4E0D\u8DB3\uFF0C\u653E\u6162\u901F\u5EA6\u66F4\u5BB9\u6613\u8F6C\u5F2F\u3002":n.boss?n.def.clash:n.def.brief),Rt("report","\u91CD\u8BD5\u4F1A\u56DE\u5230\u672C\u5C0F\u6BB5\u7684\u8D77\u70B9\u3002"),Zt("\u672C\u6BB5\u91CD\u8BD5",vh,!0),Zt("\u56DE\u5230\u6807\u9898",_i);return}if(it.wave){i&&(xa=Math.max(xa,e.points),ya(gg,xa)),Mi(i?"victory":"defeat",i?"\u6210\u529F\u64A4\u79BB":"\u9632\u7EBF\u5931\u5B88","\u5B88\u6F6E\u3000 /\u3000 \u5DF2\u5B88\u4F4F "+(it.wave-(i?0:1))+" \u6CE2",i?"\u672C\u6B21\u5F97\u5206\u5DF2\u7ED3\u7B97\u3002":"\u672C\u6B21\u6311\u6218\u672A\u80FD\u64A4\u79BB\uFF0C\u5206\u6570\u6CA1\u6709\u8BA1\u5165\u7EAA\u5F55\u3002"),Rt("report","\u672C\u5C40 "+Rs(e.points)+"\u3000\xB7\u3000\u6700\u9AD8\u5206 "+Rs(xa)+`
\u53CD\u51FB `+e.counters+" \u679A\u3000\xB7\u3000\u51FB\u7834 "+e.kills+" \u53F0\u3000\xB7\u3000\u6700\u9AD8\u8FDE\u51FB "+e.best),Zt("\u91CD\u65B0\u6311\u6218",vh,!0),Zt("\u56DE\u5230\u6807\u9898",_i);return}let t=e.points>=79e3?"S":e.points>=61e3?"A":e.points>=45e3?"B":"C";i&&(bh=Math.max(bh,e.points),ya(dg,bh),ya(as,null),oi=null),Mi(i?"victory":"defeat",i?"\u7FA4\u5C71\u91CD\u65B0\u6D04\u6E38":"\u6F5C\u822A\u670D\u5931\u538B",i?"\u884C\u52A8\u5B8C\u6210\u3000 /\u3000 \u8BC4\u4EF7 "+t:"\u6551\u63F4\u4E2D\u65AD\u3000 /\u3000 "+it.status().place,i?e.saved>=6?"\u5E7C\u9CD0\u5728\u4F60\u8EAB\u8FB9\u8F6C\u4E86\u4E00\u5708\u3002\u88AB\u4F60\u6551\u4E0B\u7684\u9C7C\u7FA4\uFF0C\u6B63\u6CBF\u7740\u5B83\u53D1\u4EAE\u7684\u5C3E\u6D41\u6E38\u5411\u8FDC\u6D77\u3002":"\u5E7C\u9CD0\u8DDF\u4E0A\u4E86\u65CF\u7FA4\u3002\u6D77\u6C9F\u91CC\u4F20\u6765\u4E24\u58F0\u77ED\u9E23\uFF0C\u53C8\u54CD\u8D77\u90A3\u4E00\u58F0\u719F\u6089\u7684\u957F\u97F3\u3002":"\u6BCD\u8230\u4ECD\u5728\u5C01\u9501\u5F52\u9014\u3002\u5DF2\u4FDD\u7559\u672C\u6BB5\u8D77\u70B9\u548C\u4E4B\u524D\u88C5\u914D\u7684\u88C5\u5907\u3002"),Rt("report","\u6F6E\u5370 "+e.seals.length+" / 5\u3000\xB7\u3000\u5F97\u5206 "+Rs(e.points)+"\u3000\xB7\u3000\u6700\u9AD8\u8FDE\u51FB "+e.best+`
\u6210\u529F\u53CD\u51FB `+e.counters+" \u679A\u3000\xB7\u3000\u83B7\u6551\u9C7C\u7FA4 "+Math.max(0,e.saved-1)+` \u7FA4
\u547D\u4E2D\u7387 `+Math.round(100*e.landed/Math.max(1,e.shots))+"%\u3000\xB7\u3000\u822A\u7A0B "+Math.floor(e.time/60)+" \u5206 "+Math.floor(e.time%60)+" \u79D2"),Zt(i?"\u518D\u6B21\u51FA\u53D1":"\u672C\u6BB5\u91CD\u8BD5",()=>Wo(i?null:oi),!0),Zt("\u56DE\u5230\u6807\u9898",_i)}function i2(i){Be("noticed").hidden=!0,i.practice?mg=structuredClone(i):Mh(i)}function _g(i){Tt.cursor.x=i.clientX/innerWidth*2-1,Tt.cursor.y=1-i.clientY/innerHeight*2}function r2(i){i.pointerId===_r&&(Vo=!1,_r=null)}function Mg(i){let e=Be("pad").getBoundingClientRect(),t=(i.clientX-e.x-e.width*.5)/35,n=(i.clientY-e.y-e.height*.5)/35,s=Math.max(1,Math.hypot(t,n));Bo=[t/s,-n/s],Be("pad").firstElementChild.style.transform="translate("+t/s*26+"px,"+n/s*26+"px)"}function a2(){let i=(s,r)=>Number(va.has(s)||va.has(r)),e=i("KeyD","ArrowRight")-i("KeyA","ArrowLeft")+Bo[0],t=i("KeyW","ArrowUp")-i("KeyS","ArrowDown")+Bo[1],n=Math.max(1,Math.hypot(e,t));return Tt.x=e/n,Tt.y=t/n,Tt.auto=va.has("KeyJ")||yh,Tt.fire=Vo||Tt.auto,Tt}function rs(i,e,t,n,s=0,r=ri,a=1.5){mt.strokeStyle=n,mt.lineWidth=a,mt.beginPath(),mt.arc(i,e,t,s,s+r),mt.stroke()}function c2(){let i=innerWidth,e=innerHeight,t=yr.cam,n=it.state.pos,s=Re(e/850,.78,1.36),r=fe(),a=it,o=c=>(r.copy(c).project(t),[(r.x+1)*i*.5,(1-r.y)*e*.5]);mt.clearRect(0,0,i,e),mt.lineCap="round",mt.shadowColor="#031527cc",mt.shadowBlur=4;for(let c of a.targets){if(c.dead||!c.inFrame||!c.shootable||!c.clear||n.z-c.p.z<-.9||n.z-c.p.z>29)continue;let[f,h]=o(c.p),d=Math.max(11*s,c.extent*e*.56),u=a.lock===c,p=c.warn>0?o2:c.shield?"#a199ff":c.kind==="vault"||c.kind==="seal"?Oo:u?gh:"#ffb28c",b=c.warn>0?a.time*1.1:-.22;for(let g=0;g<4;g++)rs(f,h,d,p,g*ri/4+b,.44,u?3:1.5);if(c.warn>0){rs(f,h,d+4,"#fa6445",-ri/4,ri*(1-c.warn/c.warning),3);let[g,m]=o(c.mark);if(r.z<1&&r.z>0){let y=Math.min(.22*e,(c.laser?1.72:.78)*e*.5*t.projectionMatrix.elements[5]/t.position.distanceTo(c.mark));rs(g,m,y,"#ff694fbb",0,ri,2),rs(g,m,y*c.warn/c.warning,"#ffbb79",0,ri,1)}}else if(c.hp<c.max&&c.kind!=="ark"){let g=Math.min(d*1.4,58),m=h-d-7;mt.fillStyle="#001924b0",mt.fillRect(f-g*.5,m,g,3),mt.fillStyle=gh,mt.fillRect(f-g*.5,m,g*Math.max(0,c.hp/c.max),3)}}for(let c=vr.length-1;c>=0;c--){let f=vr[c],h=a.time-f.t;if(h>.8){vr.splice(c,1);continue}let[d,u]=o(f.p);r.z>1||r.z<0||(mt.save(),mt.fillStyle=Oo,mt.textAlign="center",mt.font="600 "+Math.round(s*16)+"px system-ui",mt.globalAlpha=Math.min(1,2-h*2.5),mt.fillText("+"+f.n,d,u-(31+h*37)*s),mt.restore())}let l=a.nextRing();if(l){let[c,f]=o(l.p),h=l.p.x-n.x,d=l.p.y-n.y,u=Math.hypot(h,d),p=u<1.65?gh:Oo,b=Re(e*.5*t.projectionMatrix.elements[5]*l.radius/t.position.distanceTo(l.p),12,e*.33);if(r.z<1&&r.z>0){for(let g=0;g<4;g++)rs(c,f,b,p,g*ri/4+a.time,.36,2.5*s);if(u>1.65){let g=Math.atan2(-d,h);mt.save(),mt.translate(c,f),mt.rotate(g),mt.strokeStyle=Oo,mt.lineWidth=2.8*s,mt.beginPath(),mt.moveTo(-6*s,-8*s),mt.lineTo(5*s,0),mt.lineTo(-6*s,8*s),mt.stroke(),mt.restore()}}}for(let c of a.bullets){let[f,h]=o(c.p);if(r.z>1||r.z<0||c.p.z>n.z+1)continue;let d=Re(112/c.p.distanceTo(t.position),5,16)*s;rs(f,h,d,"#ff5934cc",0,ri,2),rs(f,h,2,"#fff6ba",0,ri,3)}if(!ai||Tt.auto||Vo){let c=Tt.auto&&a.lock?a.lock.screen:Tt.cursor,f=(1+c.x)*i*.5,h=(1-c.y)*e*.5,d=a.hit>0?Oo:a.lock?gh:"#fff";rs(f,h,1.1,d,0,ri,2.2);for(let u=0;u<4;u++)if(rs(f,h,(a.hit>0?8:11)*s,d,u*ri/4-.46,.92,1.6),a.hit>0){let p=(u+.5)*ri/4,b=Math.cos(p)*s,g=Math.sin(p)*s;mt.beginPath(),mt.moveTo(f+b*10,h+g*10),mt.lineTo(f+b*17,h+g*17),mt.stroke()}}}function ba(i,e,t,n){let s=Be(i),r=t<=0,a=r?e:i==="duo"?Math.floor(it.run.charge)+"%":t.toFixed(1);s.firstChild.textContent!==a&&(s.firstChild.textContent=a),s.setAttribute("aria-disabled",String(!r)),s.style.setProperty("--cd",Re((1-t/n)*100,0,100)+"%")}function l2(){let i=it,e=i.run,{guide:t,title:n,place:s}=i.status();Rt("area",i.wave?s:"0"+(i.stage+1)+"\u3000 /\u3000 "+s),Rt("objective",n),Rt("score",Rs(e.points)),Rt("chain",e.streak>1?"\xD7 "+e.streak:""),Be("ping").classList.toggle("now",i.parryReady()),Be("guidance").classList.toggle("now",i.parryReady()),Rt("announcement",i.duration>0?i.notice:""),Rt("guidance",t),Be("distance").style.width=(i.wave?i.combo/4.28*100:Math.min(100,i.state.s/5.9))+"%",Be("hitflare").style.opacity=i.hurt*1.7;let r=Be("heartbar");r.children.length!==e.life&&(r.innerHTML="<i></i>".repeat(e.life));for(let l=0;l<e.life;l++)r.children[l].classList.toggle("missing",l>=e.hp);Rt("tally","\u8010\u4E45 "+e.hp+" / "+e.life+(i.wave?"\u3000 \xB7\u3000\u51FB\u7834 "+e.kills:"\u3000 \xB7\u3000\u83B7\u6551\u9C7C\u7FA4 "+Math.max(0,e.saved-1)+"\u3000\xB7\u3000\u6F6E\u5370 "+e.seals.length+"/5"));let a=i.passage;if(Be("flight").dataset.sea=a?String(a.id):"",Pn("nudge",a?.id===3),Pn("assist",!a),a){Rt("area","0"+(a.id+1)+"\u3000 /\u3000 "+s+"\u3000 \xB7\u3000 "+(a.part+1)+" / "+a.def.phases),Rt("tally","\u8010\u4E45 "+e.hp+" / "+e.life+"\u3000 \xB7\u3000"+(e.practice?"\u81EA\u7531\u7EC3\u4E60":"\u6F6E\u5370 "+e.seals.length+" / 5")),Be("distance").style.width=(a.part+Math.min(1,a.count/a.required))/a.def.phases*100+"%",Pn("boss",a.boss),a.boss&&(Rt("bossName",a.def.boss+"\u3000 /\u3000 "+a.name),Be("bossHp").style.width=(1-(a.part-a.def.last+Math.min(1,a.count/a.required))/(a.def.phases-a.def.last))*100+"%"),Pn("duo",a.id===1||a.id===3);let l=["\u9A71\u6563","\u91CD\u542C","\u5E72\u6270","\u64A4\u9500","\u51B2\u6D6A"][a.id];Be("duo").lastElementChild.textContent=a.id===3?"\u91CD\u7F6E":"\u63D0\u793A",Be("ping").lastElementChild.textContent=l,ba("dodge",ai?"\u5C31\u7EEA":"\u7A7A\u683C",a.cool,1.47),ba("ping",ai?"\u4F7F\u7528":"F",a.pulse,[2.15,1,5.5,1,2.7][a.id]),ba("duo",ai?"\u4F7F\u7528":"E",0,1),Rt("controlStrip",a.id===3?"W A S D\u3000\u63A8\u77F3\u3000\u3000F\u3000\u64A4\u9500\u3000\u3000E\u3000\u91CD\u7F6E\u3000\u3000Q\u3000\u63D0\u793A":"W A S D\u3000\u6E38\u52A8\u3000\u3000\u7A7A\u683C\u3000\u95EA\u907F\u3000\u3000F\u3000"+l+"\u3000\u3000Esc\u3000\u6682\u505C"),a.id===1&&a.echo!==null&&a.lit>=0&&Rt("announcement","\u51B0\u6676\u3000"+(a.lit+1)),hg(mt,a,yr.cam);return}Pn("duo",!0),Be("duo").lastElementChild.textContent="\u5408\u51FB",Be("ping").lastElementChild.textContent="\u58F0\u6CE2",Rt("controlStrip","W A S D\u3000\u6E38\u52A8\u3000\u3000\u9F20\u6807\u3000\u7784\u51C6\u5C04\u51FB\u3000\u3000\u7A7A\u683C\u3000\u95EA\u907F\u3000\u3000F\u3000\u58F0\u6CE2\u53CD\u51FB");let o=i.stage===7&&i.mode==="arena";Pn("boss",o),o&&(Rt("bossName","\u6355\u635E\u6BCD\u8230\u3000/\u3000"+(i.knot===2?"\u8FC7\u8F7D":"\u5DE1\u730E")),Be("bossHp").style.width=100*i.boss.hp/i.boss.max+"%"),ba("dodge",ai?"\u5C31\u7EEA":"\u7A7A\u683C",i.dashCd,i.own("jet")?.68:1.38),ba("ping",ai?"\u5C31\u7EEA":"F",i.sonarCd,i.own("surge")?2.3:i.stage===1?2.6:3.85),ba("duo",ai?"\u5C31\u7EEA":"E",100-e.charge,100),c2()}function wg(i){if((Ht==="play"||Ht==="menu")&&(Ht==="play"||i-xh>32)){let e=Re((i-xh)/1e3,.001,.067);xh=i,it.tick(e,a2()),Ht==="play"&&!li&&l2()}requestAnimationFrame(wg)}var Be,Rt,Vi,mt,wu,ci,va,ai,as,dg,pg,_a,ya,yr,it,Ht,oi,bh,Su,xh,Vo,yh,Bo,_r,li,mg,vr,gg,xa,Jt,Tt,Pn,Rs,Z_,$_,Zt,s2,gh,Oo,o2,ri,Sg=xt(()=>{rr();cu();lu();og();Vt();Lo();fg();su();Be=i=>document.getElementById(i),Rt=(i,e)=>{Be(i).textContent!==e&&(Be(i).textContent=e)},Vi=Be("playfield"),mt=Be("reticle").getContext("2d"),wu=eh("migrating.isles.tide.1"),ci=new ha,va=new Set,ai=matchMedia("(pointer:coarse)").matches||innerWidth<=760,as="isles.breakwater.1",dg=as+".highest",pg=as+".prefs",_a=(i,e)=>{try{return JSON.parse(localStorage.getItem(i))??e}catch{return e}},ya=(i,e)=>{try{localStorage.setItem(i,JSON.stringify(e))}catch{}},Ht="boot",oi=_a(as,null),bh=_a(dg,0),Su=[],xh=0,Vo=!1,yh=!1,Bo=[0,0],_r=null,li=!1,mg=null,vr=[],gg=as+".waves",xa=_a(gg,0),Jt=_a(pg,{quality:0,level:67,music:68,mute:!1}),Tt={x:0,y:0,fire:!1,sonar:!1,dash:!1,ult:!1,auto:!1,cursor:{x:0,y:0}},Pn=(i,e)=>Be(i).hidden=!e,Rs=i=>String(i).padStart(6,"0"),Z_=["\u7CBE\u7EC6","\u6D41\u7545","\u9AD8\u6E05"],$_=()=>[1,.68,1.23][Jt.quality]||1;ai&&Jt.quality===1&&!Jt.webQuality&&(Jt.quality=0);Jt.webQuality=!0;Go();Be("volume").oninput=i=>{Jt.level=+i.target.value,Go()};Be("soundtrack").oninput=i=>{Jt.music=+i.target.value,Go()};Be("detail").onclick=()=>{Jt.quality=(Jt.quality+1)%3,Jt.quality!==1&&ir(!0),Go(),_h()};addEventListener("resize",_h);_h();Zt=(i,e,t=!1)=>{let n=document.createElement("button");n.textContent=i,n.onclick=e,t&&(n.className="go"),Be("buttons").appendChild(n)};s2={save:Mh,pick:n2,end:yg,touch:ai,checkpoint:i2,intro:Q_,harvest:e2,reward(i,e){vr.push({p:i.clone(),n:e,t:it.time})},observe:(i,e,t)=>wu.log(i,e,t,31-i.pos.y+44*Math.max(0,Math.min(1,-i.pos.y*.16)),!1)};Vi.onpointermove=i=>{Ht==="play"&&(_r==null||i.pointerId===_r)&&_g(i)};Vi.onpointerdown=i=>{if(Ht==="play"){if(i.button===2){Tt.sonar=!0;return}_g(i),_r=i.pointerId,Vi.setPointerCapture(_r),Vo=!0}};Vi.onlostpointercapture=Vi.onpointercancel=Vi.onpointerup=r2;Vi.oncontextmenu=i=>i.preventDefault();Be("pad").onpointerdown=i=>{i.currentTarget.setPointerCapture(i.pointerId),Mg(i)};Be("pad").onpointermove=i=>{i.currentTarget.hasPointerCapture(i.pointerId)&&Mg(i)};Be("pad").onlostpointercapture=()=>{Bo=[0,0],Be("pad").firstElementChild.style.transform=""};Be("assist").onpointerdown=i=>{yh=!0,i.currentTarget.setPointerCapture(i.pointerId)};Be("assist").onlostpointercapture=()=>yh=!1;Be("dodge").onpointerdown=()=>Tt.dash=!0;Be("ping").onpointerdown=()=>Tt.sonar=!0;Be("duo").onpointerdown=()=>Tt.ult=!0;Be("break").onclick=Ma;Be("atlas").onclick=Tu;Be("nudge").onclick=()=>Tt.hint=!0;Be("trial").onclick=()=>{yr&&t2()};Be("brief").onclick=()=>{yr&&xg()};Be("sail").onclick=()=>Wo(oi);Be("newDive").onclick=()=>Wo(null);Be("tour").onclick=()=>{location.hash="explore",location.reload()};addEventListener("keydown",i=>{if(i.metaKey||i.altKey||i.ctrlKey)return;let e=i.code;if(Ht==="play"&&(e==="Space"||e.startsWith("Arrow"))&&i.preventDefault(),!i.repeat){if(e==="KeyM"){Jt.mute=!Jt.mute,Go(),Ht==="play"&&it.tell(Jt.mute?"\u9759\u97F3":"\u6062\u590D\u58F0\u97F3",1);return}if((Ht==="seaIntro"||Ht==="harvest")&&(e==="Enter"||e==="Space")){i.preventDefault(),Be("buttons").firstElementChild.click();return}if(Ht==="loot"||Ht==="route"){e.startsWith("Digit")&&vg(Number(e.slice(-1))-1);return}if(e==="Escape"||e==="KeyP"){Ht==="atlas"?Be("buttons").firstElementChild.click():Ht==="play"?Ma():Ht==="pause"?qo():Ht==="help"&&Be("buttons").firstElementChild.click();return}if(Ht==="defeat"&&e==="KeyR"){vh();return}if(Ht==="play"){if(va.add(e),it.passage?.id===3){let t={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1,KeyW:-7,ArrowUp:-7,KeyS:7,ArrowDown:7}[e];t&&(Tt.step=t),e==="KeyQ"&&(Tt.hint=!0)}(e==="Space"||e==="ShiftLeft"||e==="ShiftRight")&&(Tt.dash=!0),(e==="KeyF"||e==="KeyK")&&(Tt.sonar=!0),(e==="KeyE"||e==="KeyL")&&(Tt.ult=!0),e==="KeyH"&&(li=!li,Pn("flight",!li),Pn("reticle",!li),Vi.style.cursor=li?"auto":"none")}}});addEventListener("keyup",i=>va.delete(i.code));addEventListener("blur",()=>{Ht==="play"&&Ma()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Ht==="play"&&Ma(),ci.stop())});gh="#a0fff1",Oo="#ffd585",o2="#ff7459",ri=Math.PI*2;ih(Vi).then(i=>{yr=i,_h(),it=new mh(yr,ci,s2),_i(),it.tick(.016,Tt),Be("cover").classList.add("ready"),Jl(Jt.quality),requestAnimationFrame(wg)}).catch(i=>{window.tide.fail(i)})});(window.tide.classic?Promise.resolve().then(()=>(Xm(),T_)):Promise.resolve().then(()=>(Sg(),h2))).catch(window.tide.fail);})();
