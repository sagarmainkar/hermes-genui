/* Third-party license notices
react 19.3.1
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


react-dom 19.3.1
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


scheduler 0.28.0
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
"use strict";(()=>{var P4=Object.create;var Yg=Object.defineProperty;var J4=Object.getOwnPropertyDescriptor;var eA=Object.getOwnPropertyNames;var tA=Object.getPrototypeOf,nA=Object.prototype.hasOwnProperty;var Ya=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var aA=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of eA(t))!nA.call(e,r)&&r!==n&&Yg(e,r,{get:()=>t[r],enumerable:!(a=J4(t,r))||a.enumerable});return e};var S=(e,t,n)=>(n=e!=null?P4(tA(e)):{},aA(t||!e||!e.__esModule?Yg(n,"default",{value:e,enumerable:!0}):n,e));var tx=Ya(ee=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp=Symbol.for("react.transitional.element"),rA=Symbol.for("react.portal"),oA=Symbol.for("react.fragment"),iA=Symbol.for("react.strict_mode"),lA=Symbol.for("react.profiler"),sA=Symbol.for("react.consumer"),uA=Symbol.for("react.context"),cA=Symbol.for("react.forward_ref"),dA=Symbol.for("react.suspense"),pA=Symbol.for("react.memo"),Vg=Symbol.for("react.lazy"),hA=Symbol.for("react.activity"),fA=Symbol.for("react.view_transition"),Gg=Symbol.iterator;function bA(e){return e===null||typeof e!="object"?null:(e=Gg&&e[Gg]||e["@@iterator"],typeof e=="function"?e:null)}var Fg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Zg=Object.assign,Qg={};function Ui(e,t,n){this.props=e,this.context=t,this.refs=Qg,this.updater=n||Fg}Ui.prototype.isReactComponent={};Ui.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ui.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Wg(){}Wg.prototype=Ui.prototype;function Yp(e,t,n){this.props=e,this.context=t,this.refs=Qg,this.updater=n||Fg}var Gp=Yp.prototype=new Wg;Gp.constructor=Yp;Zg(Gp,Ui.prototype);Gp.isPureReactComponent=!0;var Xg=Array.isArray;function Ip(){}var _e={H:null,A:null,T:null,S:null},Pg=Object.prototype.hasOwnProperty;function Xp(e,t,n){var a=n.ref;return{$$typeof:jp,type:e,key:t,ref:a!==void 0?a:null,props:n}}function mA(e,t){return Xp(e.type,t,e.props)}function qp(e){return typeof e=="object"&&e!==null&&e.$$typeof===jp}function gA(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var qg=/\/+/g;function Up(e,t){return typeof e=="object"&&e!==null&&e.key!=null?gA(""+e.key):t.toString(36)}function xA(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Ip,Ip):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function $i(e,t,n,a,r){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case jp:case rA:i=!0;break;case Vg:return i=e._init,$i(i(e._payload),t,n,a,r)}}if(i)return r=r(e),i=a===""?"."+Up(e,0):a,Xg(r)?(n="",i!=null&&(n=i.replace(qg,"$&/")+"/"),$i(r,t,n,"",function(u){return u})):r!=null&&(qp(r)&&(r=mA(r,n+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(qg,"$&/")+"/")+i)),t.push(r)),1;i=0;var l=a===""?".":a+":";if(Xg(e))for(var s=0;s<e.length;s++)a=e[s],o=l+Up(a,s),i+=$i(a,t,n,o,r);else if(s=bA(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,o=l+Up(a,s++),i+=$i(a,t,n,o,r);else if(o==="object"){if(typeof e.then=="function")return $i(xA(e),t,n,a,r);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Hu(e,t,n){if(e==null)return e;var a=[],r=0;return $i(e,a,"","",function(o){return t.call(n,o,r++)}),a}function yA(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Kg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Jg(e){var t=_e.T,n={};n.types=t!==null?t.types:null,_e.T=n;try{var a=e(),r=_e.S;r!==null&&r(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Ip,Kg)}catch(o){Kg(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),_e.T=t}}function ex(e){var t=_e.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Jg(ex.bind(null,e))}var vA={map:Hu,forEach:function(e,t,n){Hu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Hu(e,function(){t++}),t},toArray:function(e){return Hu(e,function(t){return t})||[]},only:function(e){if(!qp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ee.Activity=hA;ee.Children=vA;ee.Component=Ui;ee.Fragment=oA;ee.Profiler=lA;ee.PureComponent=Yp;ee.StrictMode=iA;ee.Suspense=dA;ee.ViewTransition=fA;ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=_e;ee.__COMPILER_RUNTIME={__proto__:null,c:function(e){return _e.H.useMemoCache(e)}};ee.addTransitionType=ex;ee.cache=function(e){return function(){return e.apply(null,arguments)}};ee.cacheSignal=function(){return null};ee.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Zg({},e.props),r=e.key;if(t!=null)for(o in t.key!==void 0&&(r=""+t.key),t)!Pg.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(a[o]=t[o]);var o=arguments.length-2;if(o===1)a.children=n;else if(1<o){for(var i=Array(o),l=0;l<o;l++)i[l]=arguments[l+2];a.children=i}return Xp(e.type,r,a)};ee.createContext=function(e){return e={$$typeof:uA,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:sA,_context:e},e};ee.createElement=function(e,t,n){var a,r={},o=null;if(t!=null)for(a in t.key!==void 0&&(o=""+t.key),t)Pg.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=t[a]);var i=arguments.length-2;if(i===1)r.children=n;else if(1<i){for(var l=Array(i),s=0;s<i;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(a in i=e.defaultProps,i)r[a]===void 0&&(r[a]=i[a]);return Xp(e,o,r)};ee.createRef=function(){return{current:null}};ee.forwardRef=function(e){return{$$typeof:cA,render:e}};ee.isValidElement=qp;ee.lazy=function(e){return{$$typeof:Vg,_payload:{_status:-1,_result:e},_init:yA}};ee.memo=function(e,t){return{$$typeof:pA,type:e,compare:t===void 0?null:t}};ee.startTransition=Jg;ee.unstable_useCacheRefresh=function(){return _e.H.useCacheRefresh()};ee.use=function(e){return _e.H.use(e)};ee.useActionState=function(e,t,n){return _e.H.useActionState(e,t,n)};ee.useCallback=function(e,t){return _e.H.useCallback(e,t)};ee.useContext=function(e){return _e.H.useContext(e)};ee.useDebugValue=function(){};ee.useDeferredValue=function(e,t){return _e.H.useDeferredValue(e,t)};ee.useEffect=function(e,t){return _e.H.useEffect(e,t)};ee.useEffectEvent=function(e){return _e.H.useEffectEvent(e)};ee.useId=function(){return _e.H.useId()};ee.useImperativeHandle=function(e,t,n){return _e.H.useImperativeHandle(e,t,n)};ee.useInsertionEffect=function(e,t){return _e.H.useInsertionEffect(e,t)};ee.useLayoutEffect=function(e,t){return _e.H.useLayoutEffect(e,t)};ee.useMemo=function(e,t){return _e.H.useMemo(e,t)};ee.useOptimistic=function(e,t){return _e.H.useOptimistic(e,t)};ee.useReducer=function(e,t,n){return _e.H.useReducer(e,t,n)};ee.useRef=function(e){return _e.H.useRef(e)};ee.useState=function(e){return _e.H.useState(e)};ee.useSyncExternalStore=function(e,t,n){return _e.H.useSyncExternalStore(e,t,n)};ee.useTransition=function(){return _e.H.useTransition()};ee.version="19.3.1"});var I=Ya((iL,nx)=>{"use strict";nx.exports=tx()});var px=Ya(je=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Zp(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,r=e[a];if(0<$u(r,t))e[a]=t,e[n]=r,n=a;else break e}}function Ga(e){return e.length===0?null:e[0]}function Iu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,r=e.length,o=r>>>1;a<o;){var i=2*(a+1)-1,l=e[i],s=i+1,u=e[s];if(0>$u(l,n))s<r&&0>$u(u,l)?(e[a]=u,e[s]=n,a=s):(e[a]=l,e[i]=n,a=i);else if(s<r&&0>$u(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function $u(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}je.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(ax=performance,je.unstable_now=function(){return ax.now()}):(Kp=Date,rx=Kp.now(),je.unstable_now=function(){return Kp.now()-rx});var ax,Kp,rx,xr=[],qr=[],wA=1,Jn=null,Zt=3,Qp=!1,ns=!1,as=!1,Wp=!1,lx=typeof setTimeout=="function"?setTimeout:null,sx=typeof clearTimeout=="function"?clearTimeout:null,ox=typeof setImmediate<"u"?setImmediate:null;function Uu(e){for(var t=Ga(qr);t!==null;){if(t.callback===null)Iu(qr);else if(t.startTime<=e)Iu(qr),t.sortIndex=t.expirationTime,Zp(xr,t);else break;t=Ga(qr)}}function Pp(e){if(as=!1,Uu(e),!ns)if(Ga(xr)!==null)ns=!0,ji||(ji=!0,Ii());else{var t=Ga(qr);t!==null&&Jp(Pp,t.startTime-e)}}var ji=!1,rs=-1,ux=5,cx=-1;function dx(){return Wp?!0:!(je.unstable_now()-cx<ux)}function Vp(){if(Wp=!1,ji){var e=je.unstable_now();cx=e;var t=!0;try{e:{ns=!1,as&&(as=!1,sx(rs),rs=-1),Qp=!0;var n=Zt;try{t:{for(Uu(e),Jn=Ga(xr);Jn!==null&&!(Jn.expirationTime>e&&dx());){var a=Jn.callback;if(typeof a=="function"){Jn.callback=null,Zt=Jn.priorityLevel;var r=a(Jn.expirationTime<=e);if(e=je.unstable_now(),typeof r=="function"){Jn.callback=r,Uu(e),t=!0;break t}Jn===Ga(xr)&&Iu(xr),Uu(e)}else Iu(xr);Jn=Ga(xr)}if(Jn!==null)t=!0;else{var o=Ga(qr);o!==null&&Jp(Pp,o.startTime-e),t=!1}}break e}finally{Jn=null,Zt=n,Qp=!1}t=void 0}}finally{t?Ii():ji=!1}}}var Ii;typeof ox=="function"?Ii=function(){ox(Vp)}:typeof MessageChannel<"u"?(Fp=new MessageChannel,ix=Fp.port2,Fp.port1.onmessage=Vp,Ii=function(){ix.postMessage(null)}):Ii=function(){lx(Vp,0)};var Fp,ix;function Jp(e,t){rs=lx(function(){e(je.unstable_now())},t)}je.unstable_IdlePriority=5;je.unstable_ImmediatePriority=1;je.unstable_LowPriority=4;je.unstable_NormalPriority=3;je.unstable_Profiling=null;je.unstable_UserBlockingPriority=2;je.unstable_cancelCallback=function(e){e.callback=null};je.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ux=0<e?Math.floor(1e3/e):5};je.unstable_getCurrentPriorityLevel=function(){return Zt};je.unstable_next=function(e){switch(Zt){case 1:case 2:case 3:var t=3;break;default:t=Zt}var n=Zt;Zt=t;try{return e()}finally{Zt=n}};je.unstable_requestPaint=function(){Wp=!0};je.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Zt;Zt=e;try{return t()}finally{Zt=n}};je.unstable_scheduleCallback=function(e,t,n){var a=je.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,e={id:wA++,callback:t,priorityLevel:e,startTime:n,expirationTime:r,sortIndex:-1},n>a?(e.sortIndex=n,Zp(qr,e),Ga(xr)===null&&e===Ga(qr)&&(as?(sx(rs),rs=-1):as=!0,Jp(Pp,n-a))):(e.sortIndex=r,Zp(xr,e),ns||Qp||(ns=!0,ji||(ji=!0,Ii()))),e};je.unstable_shouldYield=dx;je.unstable_wrapCallback=function(e){var t=Zt;return function(){var n=Zt;Zt=t;try{return e.apply(this,arguments)}finally{Zt=n}}}});var fx=Ya((sL,hx)=>{"use strict";hx.exports=px()});var gx=Ya(Qt=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kA=I();function mx(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Kr(){}var un={d:{f:Kr,r:function(){throw Error(mx(522))},D:Kr,C:Kr,L:Kr,m:Kr,X:Kr,S:Kr,M:Kr},p:0,findDOMNode:null},SA=Symbol.for("react.portal"),TA=Symbol.for("react.recoverable"),bx=Symbol.for("react.optimistic_key");function NA(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:SA,key:a==null?null:a===bx?bx:""+a,children:e,containerInfo:t,implementation:n}}var os=kA.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ju(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Qt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=un;Qt.browser=function(e){return{$$typeof:TA,_reason:e}};Qt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(mx(299));return NA(e,t,null,n)};Qt.flushSync=function(e){var t=os.T,n=un.p;try{if(os.T=null,un.p=2,e)return e()}finally{os.T=t,un.p=n,un.d.f()}};Qt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,un.d.C(e,t))};Qt.prefetchDNS=function(e){typeof e=="string"&&un.d.D(e)};Qt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=ju(n,t.crossOrigin),r=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?un.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:o}):n==="script"&&un.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Qt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=ju(t.as,t.crossOrigin);un.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&un.d.M(e)};Qt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=ju(n,t.crossOrigin);un.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Qt.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=ju(t.as,t.crossOrigin);un.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else un.d.m(e)};Qt.requestFormReset=function(e){un.d.r(e)};Qt.unstable_batchedUpdates=function(e,t){return e(t)};Qt.useFormState=function(e,t,n){return os.H.useFormState(e,t,n)};Qt.useFormStatus=function(){return os.H.useHostTransitionStatus()};Qt.version="19.3.1"});var vx=Ya((cL,yx)=>{"use strict";function xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xx)}catch(e){console.error(e)}}xx(),yx.exports=gx()});var iw=Ya(kd=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xt=fx(),o0=I(),AA=vx();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ks(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function l0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function s0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function wx(e){if(Ks(e)!==e)throw Error(z(188))}function CA(e){var t=e.alternate;if(!t){if(t=Ks(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,a=t;;){var r=n.return;if(r===null)break;var o=r.alternate;if(o===null){if(a=r.return,a!==null){n=a;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===n)return wx(r),e;if(o===a)return wx(r),t;o=o.sibling}throw Error(z(188))}if(n.return!==a.return)n=r,a=o;else{for(var i=!1,l=r.child;l;){if(l===n){i=!0,n=r,a=o;break}if(l===a){i=!0,a=r,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,a=r;break}if(l===a){i=!0,a=o,n=r;break}l=l.sibling}if(!i)throw Error(z(189))}}if(n.alternate!==a)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function u0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=u0(e),t!==null)return t;e=e.sibling}return null}function Mn(e,t,n,a,r,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,r,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Mn(e.child,t,n,a,r,o))return!0;e=e.sibling}return!1}function ui(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function kx(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function c0(e){var t=[null,null],n=ui(e);return n===null||d0(t,e,n.child,{foundSelf:!1}),t}function d0(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&d0(e,t,n.child,a))return!0;n=n.sibling}return!1}function gt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var Fi=null,Bh=null;function EA(e,t,n){return e===n?!0:e===t?(Fi=e,!0):!1}function MA(e,t,n){return e===n?(Bh=e,!1):e===t?(Bh!==null&&(Fi=e),!0):!1}function Sx(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Oh(e,t,n){for(var a=0,r=e;r;r=n(r))a++;r=0;for(var o=t;o;o=n(o))r++;for(;0<a-r;)e=n(e),a--;for(;0<r-a;)t=n(t),r--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Oe=Object.assign,RA=Symbol.for("react.element"),Yu=Symbol.for("react.transitional.element"),ps=Symbol.for("react.portal"),Zi=Symbol.for("react.fragment"),p0=Symbol.for("react.strict_mode"),zh=Symbol.for("react.profiler"),h0=Symbol.for("react.consumer"),Za=Symbol.for("react.context"),Gf=Symbol.for("react.forward_ref"),_h=Symbol.for("react.suspense"),Lh=Symbol.for("react.suspense_list"),Xf=Symbol.for("react.memo"),Qr=Symbol.for("react.lazy"),Dh=Symbol.for("react.activity"),BA=Symbol.for("react.legacy_hidden"),OA=Symbol.for("react.memo_cache_sentinel"),Hh=Symbol.for("react.view_transition"),zA=Symbol.for("react.recoverable"),Tx=Symbol.iterator;function is(e){return e===null||typeof e!="object"?null:(e=Tx&&e[Tx]||e["@@iterator"],typeof e=="function"?e:null)}var _A=Symbol.for("react.client.reference");function $h(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===_A?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Zi:return"Fragment";case zh:return"Profiler";case p0:return"StrictMode";case _h:return"Suspense";case Lh:return"SuspenseList";case Dh:return"Activity";case Hh:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ps:return"Portal";case Za:return e.displayName||"Context";case h0:return(e._context.displayName||"Context")+".Consumer";case Gf:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Xf:return t=e.displayName||null,t!==null?t:$h(e.type)||"Memo";case Qr:t=e._payload,e=e._init;try{return $h(e(t))}catch{}}return null}var hs=Array.isArray,P=o0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve=AA.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Qo={pending:!1,data:null,method:null,action:null},Uh=[],Qi=-1;function nr(e){return{current:e}}function $t(e){0>Qi||(e.current=Uh[Qi],Uh[Qi]=null,Qi--)}function He(e,t){Qi++,Uh[Qi]=e.current,e.current=t}var Ja=nr(null),Rs=nr(null),oo=nr(null),Ec=nr(null);function Mc(e,t){switch(He(oo,t),He(Rs,e),He(Ja,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?$y(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=$y(t),e=L1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}$t(Ja),He(Ja,e)}function ml(){$t(Ja),$t(Rs),$t(oo)}function Ih(e){var t=e.memoizedState;t!==null&&(Al._currentValue=t.memoizedState,He(Ec,e)),t=Ja.current;var n=L1(t,e.type);t!==n&&(He(Rs,e),He(Ja,n))}function Rc(e){Rs.current===e&&($t(Ja),$t(Rs)),Ec.current===e&&($t(Ec),Al._currentValue=Qo)}var eh,Nx;function Fr(e){if(eh===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);eh=t&&t[1]||"",Nx=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+eh+e+Nx}var th=!1;function nh(e,t){if(!e||th)return"";th=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(f){var d=f}Reflect.construct(e,[],p)}else{try{p.call()}catch(f){d=f}p=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(f){d=f}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(f){if(f&&d&&typeof f.stack=="string")return[f.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),i=o[0],l=o[1];if(i&&l){var s=i.split(`
`),u=l.split(`
`);for(r=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;r<u.length&&!u[r].includes("DetermineComponentFrameRoot");)r++;if(a===s.length||r===u.length)for(a=s.length-1,r=u.length-1;1<=a&&0<=r&&s[a]!==u[r];)r--;for(;1<=a&&0<=r;a--,r--)if(s[a]!==u[r]){if(a!==1||r!==1)do if(a--,r--,0>r||s[a]!==u[r]){var c=`
`+s[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=r);break}}}finally{th=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Fr(n):""}function LA(e,t){switch(e.tag){case 26:case 27:case 5:return Fr(e.type);case 16:return Fr("Lazy");case 13:return e.child!==t&&t!==null?Fr("Suspense Fallback"):Fr("Suspense");case 19:return Fr("SuspenseList");case 0:case 15:return nh(e.type,!1);case 11:return nh(e.type.render,!1);case 1:return nh(e.type,!0);case 31:return Fr("Activity");case 30:return Fr("ViewTransition");default:return""}}function Ax(e){try{var t="",n=null;do t+=LA(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var jh=Object.prototype.hasOwnProperty,qf=xt.unstable_scheduleCallback,ah=xt.unstable_cancelCallback,DA=xt.unstable_shouldYield,HA=xt.unstable_requestPaint,Yn=xt.unstable_now,$A=xt.unstable_getCurrentPriorityLevel,f0=xt.unstable_ImmediatePriority,b0=xt.unstable_UserBlockingPriority,Bc=xt.unstable_NormalPriority,UA=xt.unstable_LowPriority,m0=xt.unstable_IdlePriority,IA=xt.log,jA=xt.unstable_setDisableYieldValue,Vs=null,Gn=null;function Jr(e){if(typeof IA=="function"&&jA(e),Gn&&typeof Gn.setStrictMode=="function")try{Gn.setStrictMode(Vs,e)}catch{}}var Xn=Math.clz32?Math.clz32:XA,YA=Math.log,GA=Math.LN2;function XA(e){return e>>>=0,e===0?32:31-(YA(e)/GA|0)|0}var Gu=256,Xu=262144,qu=4194304;function qo(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ad(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var l=a&134217727;return l!==0?(a=l&~o,a!==0?r=qo(a):(i&=l,i!==0?r=qo(i):n||(n=l&~e,n!==0&&(r=qo(n))))):(l=a&~o,l!==0?r=qo(l):i!==0?r=qo(i):n||(n=a&~e,n!==0&&(r=qo(n)))),r===0?0:t!==0&&t!==r&&(t&o)===0&&(o=r&-r,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:r}function Fs(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function g0(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Xn(n),r=1<<a;t|=e[a],n&=~r}return t}function qA(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function x0(){var e=qu;return qu<<=1,(qu&62914560)===0&&(qu=4194304),e}function rh(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Zs(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function KA(e,t,n,a,r,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=i&~n;0<n;){var c=31-Xn(n),p=1<<c;l[c]=0,s[c]=-1;var d=u[c];if(d!==null)for(u[c]=null,c=0;c<d.length;c++){var h=d[c];h!==null&&(h.lane&=-536870913)}n&=~p}a!==0&&y0(e,a,0),o!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function y0(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Xn(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function v0(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Xn(n),r=1<<a;r&t|e[a]&t&&(e[a]|=t),n&=~r}}function w0(e,t){var n=t&-t;return n=(n&42)!==0?1:Kf(n),(n&(e.suspendedLanes|t))!==0?0:n}function Kf(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Vf(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function k0(){var e=ve.p;return e!==0?e:(e=window.event,e===void 0?32:aw(e.type))}function Cx(e,t){var n=ve.p;try{return ve.p=e,t()}finally{ve.p=n}}var Br=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Br,Rn="__reactProps$"+Br,Ml="__reactContainer$"+Br,Ex="__reactEvents$"+Br,VA="__reactListeners$"+Br,FA="__reactHandles$"+Br,Mx="__reactResources$"+Br,Qs="__reactMarker$"+Br,Oc="__reactLoad$"+Br;function rd(e){delete e[Dt],delete e[Rn],delete e[VA],delete e[FA]}function Fo(e){var t;if(t=e[Dt])return t;for(var n=e.parentNode;n;){if(t=n[Ml]||n[Dt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ky(e);e!==null;){if(n=e[Dt])return n;e=Ky(e)}return t}e=n,n=e.parentNode}return null}function Rl(e){if(e=e[Dt]||e[Ml]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function fs(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function il(e){var t=e[Mx];return t||(t=e[Mx]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Nt(e){e[Qs]=!0}function S0(e){e[Oc]=void 0}var T0=new Set,N0={};function ci(e,t){gl(e,t),gl(e+"Capture",t)}function gl(e,t){for(N0[e]=t,e=0;e<t.length;e++)T0.add(t[e])}var ZA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rx={},Bx={};function QA(e){return jh.call(Bx,e)?!0:jh.call(Rx,e)?!1:ZA.test(e)?Bx[e]=!0:(Rx[e]=!0,!1)}var be=!1;function Ox(){var e=be;return be=!1,e}function uc(e,t,n){if(QA(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Ku(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function yr(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function $n(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function A0(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function WA(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Yh(e){if(!e._valueTracker){var t=A0(e)?"checked":"value";e._valueTracker=WA(e,t,""+e[t])}}function C0(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=A0(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var PA=/[\n"\\]/g;function ra(e){return e.replace(PA,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Gh(e,t,n,a,r,o,i,l){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+$n(t)):e.value!==""+$n(t)&&(e.value=""+$n(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?oh(e,$n(e.value)):oh(e,$n(t)):n!=null?oh(e,$n(n)):a!=null&&e.removeAttribute("value"),r==null&&o!=null&&(e.defaultChecked=!!o),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+$n(l):e.removeAttribute("name")}function E0(e,t,n,a,r,o,i,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){Yh(e);return}n=n!=null?""+$n(n):"",t=t!=null?""+$n(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=l?e.checked:!!a,e.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),Yh(e)}function oh(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ll(e,t,n,a){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&a&&(e[n].defaultSelected=!0)}else{for(n=""+$n(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function M0(e,t,n){if(t!=null&&(t=""+$n(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+$n(n):""}function R0(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(z(92));if(hs(a)){if(1<a.length)throw Error(z(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=$n(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Yh(e)}function xl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var JA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function zx(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||JA.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function B0(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",be=!0);for(var r in t)a=t[r],t.hasOwnProperty(r)&&n[r]!==a&&(zx(e,r,a),be=!0)}else for(var o in t)t.hasOwnProperty(o)&&zx(e,o,t[o])}function Ff(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var eC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),tC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cc(e){return tC.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Qa(){}var Xh=null;function Zf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Wi=null,sl=null;function _x(e){var t=Rl(e);if(t&&(e=t.stateNode)){var n=e[Rn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Gh(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ra(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var r=a[Rn]||null;if(!r)throw Error(z(90));Gh(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&C0(a)}break e;case"textarea":M0(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ll(e,!!n.multiple,t,!1)}}}var ih=!1;function O0(e,t,n){if(ih)return e(t,n);ih=!0;try{var a=e(t);return a}finally{if(ih=!1,(Wi!==null||sl!==null)&&(xd(),Wi&&(t=Wi,e=sl,sl=Wi=null,_x(t),e)))for(t=0;t<e.length;t++)_x(e[t])}}function Bs(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Rn]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var Nr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qh=!1;if(Nr)try{Yi={},Object.defineProperty(Yi,"passive",{get:function(){qh=!0}}),window.addEventListener("test",Yi,Yi),window.removeEventListener("test",Yi,Yi)}catch{qh=!1}var Yi,eo=null,Qf=null,dc=null;function z0(){if(dc)return dc;var e,t=Qf,n=t.length,a,r="value"in eo?eo.value:eo.textContent,o=r.length;for(e=0;e<n&&t[e]===r[e];e++);var i=n-e;for(a=1;a<=i&&t[n-a]===r[o-a];a++);return dc=r.slice(e,1<a?1-a:void 0)}function pc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Vu(){return!0}function Lx(){return!1}function hn(e){function t(n,a,r,o,i){this._reactName=n,this._targetInst=r,this.type=a,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Vu:Lx,this.isPropagationStopped=Lx,this}return Oe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Vu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Vu)},persist:function(){},isPersistent:Vu}),t}var wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},od=hn(wo),Ws=Oe({},wo,{view:0,detail:0}),nC=hn(Ws),lh,sh,ls,id=Oe({},Ws,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ls&&(ls&&e.type==="mousemove"?(lh=e.screenX-ls.screenX,sh=e.screenY-ls.screenY):sh=lh=0,ls=e),lh)},movementY:function(e){return"movementY"in e?e.movementY:sh}}),Dx=hn(id),aC=Oe({},id,{dataTransfer:0}),rC=hn(aC),oC=Oe({},Ws,{relatedTarget:0}),uh=hn(oC),iC=Oe({},wo,{animationName:0,elapsedTime:0,pseudoElement:0}),lC=hn(iC),sC=Oe({},wo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),uC=hn(sC),cC=Oe({},wo,{data:0}),Hx=hn(cC),dC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fC(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=hC[e])?!!t[e]:!1}function Wf(){return fC}var bC=Oe({},Ws,{key:function(e){if(e.key){var t=dC[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=pc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?pC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wf,charCode:function(e){return e.type==="keypress"?pc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?pc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),mC=hn(bC),gC=Oe({},id,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$x=hn(gC),xC=Oe({},wo,{submitter:0}),yC=hn(xC),vC=Oe({},Ws,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wf}),wC=hn(vC),kC=Oe({},wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),SC=hn(kC),TC=Oe({},id,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),NC=hn(TC),AC=Oe({},wo,{newState:0,oldState:0,source:0}),CC=hn(AC),EC=[9,13,27,32],Pf=Nr&&"CompositionEvent"in window,gs=null;Nr&&"documentMode"in document&&(gs=document.documentMode);var MC=Nr&&"TextEvent"in window&&!gs,_0=Nr&&(!Pf||gs&&8<gs&&11>=gs),Ux=" ",Ix=!1;function L0(e,t){switch(e){case"keyup":return EC.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function D0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Pi=!1;function RC(e,t){switch(e){case"compositionend":return D0(t);case"keypress":return t.which!==32?null:(Ix=!0,Ux);case"textInput":return e=t.data,e===Ux&&Ix?null:e;default:return null}}function BC(e,t){if(Pi)return e==="compositionend"||!Pf&&L0(e,t)?(e=z0(),dc=Qf=eo=null,Pi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _0&&t.locale!=="ko"?null:t.data;default:return null}}var OC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jx(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!OC[e.type]:t==="textarea"}function H0(e,t,n,a){Wi?sl?sl.push(a):sl=[a]:Wi=a,t=ed(t,"onChange"),0<t.length&&(n=new od("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var xs=null,Os=null;function zC(e){O1(e,0)}function ld(e){var t=fs(e);if(C0(t))return e}function Yx(e,t){if(e==="change")return t}var $0=!1;Nr&&(Nr?(Zu="oninput"in document,Zu||(ch=document.createElement("div"),ch.setAttribute("oninput","return;"),Zu=typeof ch.oninput=="function"),Fu=Zu):Fu=!1,$0=Fu&&(!document.documentMode||9<document.documentMode));var Fu,Zu,ch;function Gx(){xs&&(xs.detachEvent("onpropertychange",U0),Os=xs=null)}function U0(e){if(e.propertyName==="value"&&ld(Os)){var t=[];H0(t,Os,e,Zf(e)),O0(zC,t)}}function _C(e,t,n){e==="focusin"?(Gx(),xs=t,Os=n,xs.attachEvent("onpropertychange",U0)):e==="focusout"&&Gx()}function LC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ld(Os)}function DC(e,t){if(e==="click")return ld(t)}function HC(e,t){if(e==="input"||e==="change")return ld(t)}function $C(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Kn=typeof Object.is=="function"?Object.is:$C;function zs(e,t){if(Kn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var r=n[a];if(!jh.call(t,r)||!Kn(e[r],t[r]))return!1}return!0}function Kh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xx(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qx(e,t){var n=Xx(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Xx(n)}}function I0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?I0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function j0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Kh(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Kh(e.document)}return t}function Jf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var UC=Nr&&"documentMode"in document&&11>=document.documentMode,Ji=null,Vh=null,ys=null,Fh=!1;function Kx(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Fh||Ji==null||Ji!==Kh(a)||(a=Ji,"selectionStart"in a&&Jf(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ys&&zs(ys,a)||(ys=a,a=ed(Vh,"onSelect"),0<a.length&&(t=new od("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Ji)))}function Go(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var el={animationend:Go("Animation","AnimationEnd"),animationiteration:Go("Animation","AnimationIteration"),animationstart:Go("Animation","AnimationStart"),transitionrun:Go("Transition","TransitionRun"),transitionstart:Go("Transition","TransitionStart"),transitioncancel:Go("Transition","TransitionCancel"),transitionend:Go("Transition","TransitionEnd")},dh={},Y0={};Nr&&(Y0=document.createElement("div").style,"AnimationEvent"in window||(delete el.animationend.animation,delete el.animationiteration.animation,delete el.animationstart.animation),"TransitionEvent"in window||delete el.transitionend.transition);function di(e){if(dh[e])return dh[e];if(!el[e])return e;var t=el[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Y0)return dh[e]=t[n];return e}var G0=di("animationend"),X0=di("animationiteration"),q0=di("animationstart"),IC=di("transitionrun"),jC=di("transitionstart"),YC=di("transitioncancel"),K0=di("transitionend"),V0=new Map,Zh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Zh.push("scrollEnd");function za(e,t){V0.set(e,t),ci(t,[e])}var GC=0;function Ar(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Oa.identifierPrefix;var n=GC++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Vx(e){if(e==null||typeof e=="string")return e;var t=null,n=bl;if(n!==null)for(var a=0;a<n.length;a++){var r=e[n[a]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function Or(e,t){return e=Vx(e),t=Vx(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var zc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ta=[],tl=0,eb=0;function sd(){for(var e=tl,t=eb=tl=0;t<e;){var n=ta[t];ta[t++]=null;var a=ta[t];ta[t++]=null;var r=ta[t];ta[t++]=null;var o=ta[t];if(ta[t++]=null,a!==null&&r!==null){var i=a.pending;i===null?r.next=r:(r.next=i.next,i.next=r),a.pending=r}o!==0&&F0(n,r,o)}}function ud(e,t,n,a){ta[tl++]=e,ta[tl++]=t,ta[tl++]=n,ta[tl++]=a,eb|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function tb(e,t,n,a){return ud(e,t,n,a),_c(e)}function pi(e,t){return ud(e,null,null,t),_c(e)}function F0(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var r=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(r=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,r&&t!==null&&(r=31-Xn(n),e=o.hiddenUpdates,a=e[r],a===null?e[r]=[t]:a.push(t),t.lane=n|536870912),o):null}function _c(e){if(50<Ms)throw Ms=0,kc=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var nl={};function XC(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Cn(e,t,n,a){return new XC(e,t,n,a)}function nb(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Sr(e,t){var n=e.alternate;return n===null?(n=Cn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Z0(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function hc(e,t,n,a,r,o){var i=0;if(a=e,typeof a=="function")nb(a)&&(i=1);else if(typeof a=="string")i=m3(e,n,Ja.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Dh:return e=Cn(31,n,t,r),e.elementType=Dh,e.lanes=o,e;case Zi:return Wo(n.children,r,o,t);case p0:i=8,r|=24;break;case zh:return e=Cn(12,n,t,r|2),e.elementType=zh,e.lanes=o,e;case _h:return e=Cn(13,n,t,r),e.elementType=_h,e.lanes=o,e;case Lh:return e=Cn(19,n,t,r),e.elementType=Lh,e.lanes=o,e;case BA:case Hh:return e=r|32,e=Cn(30,n,t,e),e.elementType=Hh,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Za:i=10;break e;case h0:i=9;break e;case Gf:i=11;break e;case Xf:i=14;break e;case Qr:i=16,a=null;break e}i=29,n=Error(z(130,e===null?"null":typeof e,"")),a=null}return t=Cn(i,n,t,r),t.elementType=e,t.type=a,t.lanes=o,t}function Wo(e,t,n,a){return e=Cn(7,e,a,t),e.lanes=n,e}function ph(e,t,n){return e=Cn(6,e,null,t),e.lanes=n,e}function Q0(e){var t=Cn(18,null,null,0);return t.stateNode=e,t}function hh(e,t,n){return t=Cn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Fx=new WeakMap;function oa(e,t){if(typeof e=="object"&&e!==null){var n=Fx.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ax(t)},Fx.set(e,t),t)}return{value:e,source:t,stack:Ax(t)}}var al=[],rl=0,Lc=null,_s=0,na=[],aa=0,mo=null,Wa=1,Pa="";function wr(e,t){al[rl++]=_s,al[rl++]=Lc,Lc=e,_s=t}function W0(e,t,n){na[aa++]=Wa,na[aa++]=Pa,na[aa++]=mo,mo=e;var a=Wa;e=Pa;var r=32-Xn(a)-1;a&=~(1<<r),n+=1;var o=32-Xn(t)+r;if(30<o){var i=r-r%5;o=(a&(1<<i)-1).toString(32),a>>=i,r-=i,Wa=1<<32-Xn(t)+r|n<<r|a,Pa=o+e}else Wa=1<<o|n<<r|a,Pa=e}function cd(e){e.return!==null&&(wr(e,1),W0(e,1,0))}function ab(e){for(;e===Lc;)Lc=al[--rl],al[rl]=null,_s=al[--rl],al[rl]=null;for(;e===mo;)mo=na[--aa],na[aa]=null,Pa=na[--aa],na[aa]=null,Wa=na[--aa],na[aa]=null}function P0(e,t){na[aa++]=Wa,na[aa++]=Pa,na[aa++]=mo,Wa=t.id,Pa=t.overflow,mo=e}var At=null,De=null,re=!1,io=null,ia=!1,Qh=Error(z(519));function go(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ls(oa(t,e)),Qh}function Zx(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Dt]=e,t[Rn]=a,n){case"dialog":le("cancel",t),le("close",t);break;case"iframe":case"object":case"embed":le("load",t);break;case"video":case"audio":for(n=0;n<Us.length;n++)le(Us[n],t);break;case"source":le("error",t);break;case"img":case"image":case"link":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"input":le("invalid",t),E0(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":le("invalid",t);break;case"textarea":le("invalid",t),R0(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||_1(t.textContent,n)?(a.popover!=null&&(le("beforetoggle",t),le("toggle",t)),a.onScroll!=null&&le("scroll",t),a.onScrollEnd!=null&&le("scrollend",t),a.onClick!=null&&(t.onclick=Qa),t=!0):t=!1,t||go(e,!0)}function Dc(e){for(At=e.return;At;)switch(At.tag){case 5:case 31:case 13:ia=!1;return;case 27:case 3:ia=!0;return;default:At=At.return}}function Gi(e){if(e!==At)return!1;if(!re)return Dc(e),re=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Lf(e.type,e.memoizedProps)),n=!n),n&&De&&go(e),Dc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));De=qy(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));De=qy(e)}else t===27?(t=De,ko(e.type)?(e=Uf,Uf=null,De=e):De=t):De=At?la(e.stateNode.nextSibling):null;return!0}function ti(){De=At=null,re=!1}function fh(){var e=io;return e!==null&&(Nn===null?Nn=e:Nn.push.apply(Nn,e),io=null),e}function Ls(e){io===null?io=[e]:io.push(e)}var Wh=nr(null),hi=null,kr=null;function to(e,t,n){He(Wh,t._currentValue),t._currentValue=n}function Tr(e){e._currentValue=Wh.current,$t(Wh)}function fc(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Ph(e,t,n,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var o=r.dependencies;if(o!==null){var i=r.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=r;for(var s=0;s<t.length;s++)if(l.context===t[s]){o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),fc(o.return,n,e),a||(i=null);break e}o=l.next}}else if(r.tag===18){if(i=r.return,i===null)throw Error(z(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),fc(i,n,e),i=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=n,i=r.alternate,i!==null&&(i.lanes|=n),fc(r.return,n,e),i=r.child,i=i!==null?i.sibling:null):i=r.child;if(i!==null)i.return=r;else for(i=r;i!==null;){if(i===e){i=null;break}if(r=i.sibling,r!==null){r.return=i.return,i=r;break}i=i.return}r=i}}function ni(e,t,n,a){e=null;for(var r=t,o=!1;r!==null;){if(!o){if((r.flags&524288)!==0)o=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var i=r.alternate;if(i===null)throw Error(z(387));if(i=i.memoizedProps,i!==null){var l=r.type;Kn(r.pendingProps.value,i.value)||(e!==null?e.push(l):e=[l])}}else if(r===Ec.current){if(i=r.alternate,i===null)throw Error(z(387));i.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Al):e=[Al])}r=r.return}return e!==null&&Ph(t,e,n,a),t.flags|=262144,e!==null}function Hc(e){for(e=e.firstContext;e!==null;){if(!Kn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ai(e){hi=e,kr=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ht(e){return J0(hi,e)}function Qu(e,t){return hi===null&&ai(e),J0(e,t)}function J0(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},kr===null){if(e===null)throw Error(z(308));kr=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else kr=kr.next=t;return n}var qC=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},KC=xt.unstable_scheduleCallback,VC=xt.unstable_NormalPriority,ut={$$typeof:Za,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rb(){return{controller:new qC,data:new Map,refCount:0}}function Ps(e){e.refCount--,e.refCount===0&&KC(VC,function(){e.controller.abort()})}function Qx(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var bs=null;function FC(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var vs=null,Jh=0,ri=0,ul=null;function ZC(e,t){if(vs===null){var n=vs=[];Jh=0,ri=Ob(),ul={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Jh++,t.then(Wx,Wx),t}function Wx(){if(--Jh===0&&(bs=null,vs!==null)){ul!==null&&(ul.status="fulfilled");var e=vs;vs=null,ri=0,ul=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function QC(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(r){n.push(r)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var r=0;r<n.length;r++)(0,n[r])(t)},function(r){for(a.status="rejected",a.reason=r,r=0;r<n.length;r++)(0,n[r])(void 0)}),a}var Px=P.S;P.S=function(e,t){if(g1=Yn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&ZC(e,t),bs!==null)for(var n=Sl;n!==null;)Qx(n,bs),n=n.next;if(n=e.types,n!==null){for(var a=Sl;a!==null;)Qx(a,n),a=a.next;if(ri!==0){a=bs,a===null&&(a=bs=[]);for(var r=0;r<n.length;r++){var o=n[r];a.indexOf(o)===-1&&a.push(o)}}}Px!==null&&Px(e,t)};var Po=nr(null);function ob(){var e=Po.current;return e!==null?e:Be.pooledCache}function bc(e,t){t===null?He(Po,Po.current):He(Po,t.pool)}function ev(){var e=ob();return e===null?null:{parent:ut._currentValue,pool:e}}var Bl=Error(z(460)),ib=Error(z(474)),dd=Error(z(542)),$c={then:function(){}};function Jx(e){return e=e.status,e==="fulfilled"||e==="rejected"}function tv(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Qa,Qa),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ty(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(Qa,Qa);else{if(e=Be,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=a}},function(a){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ty(e),e}throw Jo=t,Bl}}function Ko(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Jo=n,Bl):n}}var Jo=null;function ey(){if(Jo===null)throw Error(z(459));var e=Jo;return Jo=null,e}function ty(e){if(e===Bl||e===dd)throw Error(z(483))}var cl=null,Ds=0;function Wu(e){var t=Ds;return Ds+=1,cl===null&&(cl=[]),tv(cl,e,t)}function Vr(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Pu(e,t){throw t.$$typeof===RA?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function nv(e){function t(g,m){if(e){var b=g.deletions;b===null?(g.deletions=[m],g.flags|=16):b.push(m)}}function n(g,m){if(!e)return null;for(;m!==null;)t(g,m),m=m.sibling;return null}function a(g){for(var m=new Map;g!==null;)g.key===null?m.set(g.index,g):m.set(g.key,g),g=g.sibling;return m}function r(g,m){return g=Sr(g,m),g.index=0,g.sibling=null,g}function o(g,m,b){return g.index=b,e?(b=g.alternate,b!==null?(b=b.index,b<m?(g.flags|=2,m):b):(g.flags|=134217730,m)):(g.flags|=1048576,m)}function i(g){return e&&g.alternate===null&&(g.flags|=134217730),g}function l(g,m,b,y){return m===null||m.tag!==6?(m=ph(b,g.mode,y),m.return=g,m):(m=r(m,b),m.return=g,m)}function s(g,m,b,y){var w=b.type;return w===Zi?(g=c(g,m,b.props.children,y,b.key),Vr(g,b),g):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Qr&&Ko(w)===m.type)?(m=r(m,b.props),Vr(m,b),m.return=g,m):(m=hc(b.type,b.key,b.props,null,g.mode,y),Vr(m,b),m.return=g,m)}function u(g,m,b,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==b.containerInfo||m.stateNode.implementation!==b.implementation?(m=hh(b,g.mode,y),m.return=g,m):(m=r(m,b.children||[]),m.return=g,m)}function c(g,m,b,y,w){return m===null||m.tag!==7?(m=Wo(b,g.mode,y,w),m.return=g,m):(m=r(m,b),m.return=g,m)}function p(g,m,b){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=ph(""+m,g.mode,b),m.return=g,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Yu:return b=hc(m.type,m.key,m.props,null,g.mode,b),Vr(b,m),b.return=g,b;case ps:return m=hh(m,g.mode,b),m.return=g,m;case Qr:return m=Ko(m),p(g,m,b)}if(hs(m)||is(m))return m=Wo(m,g.mode,b,null),m.return=g,m;if(typeof m.then=="function")return p(g,Wu(m),b);if(m.$$typeof===Za)return p(g,Qu(g,m),b);Pu(g,m)}return null}function d(g,m,b,y){var w=m!==null?m.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return w!==null?null:l(g,m,""+b,y);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Yu:return b.key===w?s(g,m,b,y):null;case ps:return b.key===w?u(g,m,b,y):null;case Qr:return b=Ko(b),d(g,m,b,y)}if(hs(b)||is(b))return w!==null?null:c(g,m,b,y,null);if(typeof b.then=="function")return d(g,m,Wu(b),y);if(b.$$typeof===Za)return d(g,m,Qu(g,b),y);Pu(g,b)}return null}function h(g,m,b,y,w){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return g=g.get(b)||null,l(m,g,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Yu:return g=g.get(y.key===null?b:y.key)||null,s(m,g,y,w);case ps:return g=g.get(y.key===null?b:y.key)||null,u(m,g,y,w);case Qr:return y=Ko(y),h(g,m,b,y,w)}if(hs(y)||is(y))return g=g.get(b)||null,c(m,g,y,w,null);if(typeof y.then=="function")return h(g,m,b,Wu(y),w);if(y.$$typeof===Za)return h(g,m,b,Qu(m,y),w);Pu(m,y)}return null}function f(g,m,b,y){for(var w=null,k=null,T=m,O=m=0,M=null;T!==null&&O<b.length;O++){T.index>O?(M=T,T=null):M=T.sibling;var B=d(g,T,b[O],y);if(B===null){T===null&&(T=M);break}e&&T&&B.alternate===null&&t(g,T),m=o(B,m,O),k===null?w=B:k.sibling=B,k=B,T=M}if(O===b.length)return n(g,T),re&&wr(g,O),w;if(T===null){for(;O<b.length;O++)T=p(g,b[O],y),T!==null&&(m=o(T,m,O),k===null?w=T:k.sibling=T,k=T);return re&&wr(g,O),w}for(T=a(T);O<b.length;O++)M=h(T,g,O,b[O],y),M!==null&&(e&&(B=M.alternate,B!==null&&T.delete(B.key===null?O:B.key)),m=o(M,m,O),k===null?w=M:k.sibling=M,k=M);return e&&T.forEach(function(U){return t(g,U)}),re&&wr(g,O),w}function x(g,m,b,y){if(b==null)throw Error(z(151));for(var w=null,k=null,T=m,O=m=0,M=null,B=b.next();T!==null&&!B.done;O++,B=b.next()){T.index>O?(M=T,T=null):M=T.sibling;var U=d(g,T,B.value,y);if(U===null){T===null&&(T=M);break}e&&T&&U.alternate===null&&t(g,T),m=o(U,m,O),k===null?w=U:k.sibling=U,k=U,T=M}if(B.done)return n(g,T),re&&wr(g,O),w;if(T===null){for(;!B.done;O++,B=b.next())B=p(g,B.value,y),B!==null&&(m=o(B,m,O),k===null?w=B:k.sibling=B,k=B);return re&&wr(g,O),w}for(T=a(T);!B.done;O++,B=b.next())B=h(T,g,O,B.value,y),B!==null&&(e&&(M=B.alternate,M!==null&&T.delete(M.key===null?O:M.key)),m=o(B,m,O),k===null?w=B:k.sibling=B,k=B);return e&&T.forEach(function(H){return t(g,H)}),re&&wr(g,O),w}function v(g,m,b,y){if(typeof b=="object"&&b!==null&&b.type===Zi&&b.key===null&&b.props.ref===void 0&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case Yu:e:{for(var w=b.key;m!==null;){if(m.key===w){if(w=b.type,w===Zi){if(m.tag===7){n(g,m.sibling),y=r(m,b.props.children),Vr(y,b),y.return=g,g=y;break e}}else if(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Qr&&Ko(w)===m.type){n(g,m.sibling),y=r(m,b.props),Vr(y,b),y.return=g,g=y;break e}n(g,m);break}else t(g,m);m=m.sibling}b.type===Zi?(y=Wo(b.props.children,g.mode,y,b.key),Vr(y,b),y.return=g,g=y):(y=hc(b.type,b.key,b.props,null,g.mode,y),Vr(y,b),y.return=g,g=y)}return i(g);case ps:e:{for(w=b.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===b.containerInfo&&m.stateNode.implementation===b.implementation){n(g,m.sibling),y=r(m,b.children||[]),y.return=g,g=y;break e}else{n(g,m);break}else t(g,m);m=m.sibling}y=hh(b,g.mode,y),y.return=g,g=y}return i(g);case Qr:return b=Ko(b),v(g,m,b,y)}if(hs(b))return f(g,m,b,y);if(is(b)){if(w=is(b),typeof w!="function")throw Error(z(150));return b=w.call(b),x(g,m,b,y)}if(typeof b.then=="function")return v(g,m,Wu(b),y);if(b.$$typeof===Za)return v(g,m,Qu(g,b),y);Pu(g,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,m!==null&&m.tag===6?(n(g,m.sibling),y=r(m,b),y.return=g,g=y):(n(g,m),y=ph(b,g.mode,y),y.return=g,g=y),i(g)):n(g,m)}return function(g,m,b,y){try{Ds=0;var w=v(g,m,b,y);return cl=null,w}catch(T){if(T===Bl||T===dd)throw T;var k=Cn(29,T,null,g.mode);return k.lanes=y,k.return=g,k}}}var oi=nv(!0),av=nv(!1),Wr=!1;function lb(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ef(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function lo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function so(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(ye&2)!==0){var r=a.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),a.pending=t,t=_c(e),F0(e,null,n),t}return ud(e,a,t,n),_c(e)}function ws(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,v0(e,n)}}function bh(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var r=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?r=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?r=o=t:o=o.next=t}else r=o=t;n={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var tf=!1;function ks(){if(tf){var e=ul;if(e!==null)throw e}}function Ss(e,t,n,a){tf=!1;var r=e.updateQueue;Wr=!1;var o=r.firstBaseUpdate,i=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var s=l,u=s.next;s.next=null,i===null?o=u:i.next=u,i=s;var c=e.alternate;c!==null&&(c=c.updateQueue,l=c.lastBaseUpdate,l!==i&&(l===null?c.firstBaseUpdate=u:l.next=u,c.lastBaseUpdate=s))}if(o!==null){var p=r.baseState;i=0,c=u=s=null,l=o;do{var d=l.lane&-536870913,h=d!==l.lane;if(h?(de&d)===d:(a&d)===d){d!==0&&d===ri&&(tf=!0),c!==null&&(c=c.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var f=e,x=l;d=t;var v=n;switch(x.tag){case 1:if(f=x.payload,typeof f=="function"){p=f.call(v,p,d);break e}p=f;break e;case 3:f.flags=f.flags&-65537|128;case 0:if(f=x.payload,d=typeof f=="function"?f.call(v,p,d):f,d==null)break e;p=Oe({},p,d);break e;case 2:Wr=!0}}d=l.callback,d!==null&&(e.flags|=64,h&&(e.flags|=8192),h=r.callbacks,h===null?r.callbacks=[d]:h.push(d))}else h={lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},c===null?(u=c=h,s=p):c=c.next=h,i|=d;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;h=l,l=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);c===null&&(s=p),r.baseState=s,r.firstBaseUpdate=u,r.lastBaseUpdate=c,o===null&&(r.shared.lanes=0),vo|=i,e.lanes=i,e.memoizedState=p}}function rv(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function ov(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)rv(n[e],t)}var xo=nr(null),Uc=nr(0);function ny(e,t){e=Rr,He(Uc,e),He(xo,t),Rr=e|t.baseLanes}function nf(){He(Uc,Rr),He(xo,xo.current)}function sb(){Rr=Uc.current,$t(xo),$t(Uc)}var jt=nr(null),Wt=null;function uo(e){var t=e.alternate;He(Ut,Ut.current&1),He(jt,e),Wt===null&&(t===null||xo.current!==null||t.memoizedState!==null)&&(Wt=e)}function af(e){He(Ut,Ut.current),He(jt,e),Wt===null&&(Wt=e)}function iv(e){e.tag===22?(He(Ut,Ut.current),He(jt,e),Wt===null&&(Wt=e)):co()}function co(){He(Ut,Ut.current),He(jt,jt.current)}function Un(e){$t(jt),Wt===e&&(Wt=null),$t(Ut)}var Ut=nr(0);function Hs(e,t){He(jt,jt.current),He(Ut,t)}function ub(e){$t(Ut),$t(jt),Wt===e&&(Wt=null)}function Ic(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||$f(n)||Db(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Cr=0,ae=null,Ee=null,st=null,jc=!1,dl=!1,ii=!1,Yc=0,$s=0,pl=null,WC=0;function Je(){throw Error(z(321))}function cb(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Kn(e[n],t[n]))return!1;return!0}function db(e,t,n,a,r,o){return Cr=o,ae=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,P.H=e===null||e.memoizedState===null?Hv:$v,ii=!1,o=n(a,r),ii=!1,dl&&(o=sv(t,n,a,r)),lv(e),o}function lv(e){P.H=Gc;var t=Ee!==null&&Ee.next!==null;if(Cr=0,st=Ee=ae=null,jc=!1,$s=0,pl=null,t)throw Error(z(300));e===null||ct||(e=e.dependencies,e!==null&&Hc(e)&&(ct=!0))}function sv(e,t,n,a){ae=e;var r=0;do{if(dl&&(pl=null),$s=0,dl=!1,25<=r)throw Error(z(301));if(r+=1,st=Ee=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}P.H=o6,o=t(n,a)}while(dl);return o}function PC(){var e=P.H,t=e.useState()[0];return t=typeof t.then=="function"?Js(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(ae.flags|=1024),t}function pb(){var e=Yc!==0;return Yc=0,e}function hb(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function fb(e){if(jc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}jc=!1}Cr=0,st=Ee=ae=null,dl=!1,$s=Yc=0,pl=null}function pn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return st===null?ae.memoizedState=st=e:st=st.next=e,st}function it(){if(Ee===null){var e=ae.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=st===null?ae.memoizedState:st.next;if(t!==null)st=t,Ee=e;else{if(e===null)throw ae.alternate===null?Error(z(467)):Error(z(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},st===null?ae.memoizedState=st=e:st=st.next=e}return st}function pd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Js(e){var t=$s;return $s+=1,pl===null&&(pl=[]),e=tv(pl,e,t),t=ae,(st===null?t.memoizedState:st.next)===null&&(t=t.alternate,P.H=t===null||t.memoizedState===null?Hv:$v),e}function hd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Js(e);if(e.$$typeof===zA)return;if(e.$$typeof===Za)return Ht(e)}throw Error(z(438,String(e)))}function bb(e){var t=null,n=ae.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ae.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=pd(),ae.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=OA;return t.index++,n}function Er(e,t){return typeof t=="function"?t(e):t}function mc(e){var t=it();return mb(t,Ee,e)}function mb(e,t,n){var a=e.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=n;var r=e.baseQueue,o=a.pending;if(o!==null){if(r!==null){var i=r.next;r.next=o.next,o.next=i}t.baseQueue=r=o,a.pending=null}if(o=e.baseState,r===null)e.memoizedState=o;else{t=r.next;var l=i=null,s=null,u=t,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(de&p)===p:(Cr&p)===p){var d=u.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===ri&&(c=!0);else if((Cr&d)===d){u=u.next,d===ri&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=p,i=o):s=s.next=p,ae.lanes|=d,vo|=d;p=u.action,ii&&n(o,p),o=u.hasEagerState?u.eagerState:n(o,p)}else d={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=d,i=o):s=s.next=d,ae.lanes|=p,vo|=p;u=u.next}while(u!==null&&u!==t);if(s===null?i=o:s.next=l,!Kn(o,e.memoizedState)&&(ct=!0,c&&(n=ul,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,a.lastRenderedState=o}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function mh(e){var t=it(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var a=n.dispatch,r=n.pending,o=t.memoizedState;if(r!==null){n.pending=null;var i=r=r.next;do o=e(o,i.action),i=i.next;while(i!==r);Kn(o,t.memoizedState)||(ct=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function uv(e,t,n){var a=ae,r=it(),o=re;if(o){if(n===void 0)throw Error(z(407));n=n()}else n=t();var i=!Kn((Ee||r).memoizedState,n);if(i&&(r.memoizedState=n,ct=!0),r=r.queue,gb(pv.bind(null,a,r,e),[e]),e=r.getSnapshot!==t||i||st!==null&&(st.memoizedState.tag&1)!==0,yl(e?9:8,{destroy:void 0},dv.bind(null,a,r,n,t),null),e){if(a.flags|=2048,Be===null)throw Error(z(349));o||(Cr&127)!==0||cv(a,t,n)}return n}function cv(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ae.updateQueue,t===null?(t=pd(),ae.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function dv(e,t,n,a){t.value=n,t.getSnapshot=a,hv(t)&&fv(e)}function pv(e,t,n){return n(function(){hv(t)&&fv(e)})}function hv(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Kn(e,n)}catch{return!0}}function fv(e){var t=pi(e,2);t!==null&&En(t,e,2)}function rf(e){var t=pn();if(typeof e=="function"){var n=e;if(e=n(),ii){Jr(!0);try{n()}finally{Jr(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Er,lastRenderedState:e},t}function bv(e,t,n,a){return e.baseState=n,mb(e,Ee,typeof a=="function"?a:Er)}function JC(e,t,n,a,r){if(bd(e))throw Error(z(485));if(e=t.action,e!==null){var o={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};P.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,mv(t,o)):(o.next=n.next,t.pending=n.next=o)}}function mv(e,t){var n=t.action,a=t.payload,r=e.state;if(t.isTransition){var o=P.T,i={};i.types=o!==null?o.types:null,P.T=i;try{var l=n(r,a),s=P.S;s!==null&&s(i,l),ay(e,t,l)}catch(u){of(e,t,u)}finally{o!==null&&i.types!==null&&(o.types=i.types),P.T=o}}else try{o=n(r,a),ay(e,t,o)}catch(u){of(e,t,u)}}function ay(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){ry(e,t,a)},function(a){return of(e,t,a)}):ry(e,t,n)}function ry(e,t,n){t.status="fulfilled",t.value=n,gv(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,mv(e,n)))}function of(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,gv(t),t=t.next;while(t!==a)}e.action=null}function gv(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function xv(e,t){return t}function oy(e,t){if(re){var n=Be.formState;if(n!==null){e:{var a=ae;if(re){if(De){t:{for(var r=De,o=ia;r.nodeType!==8;){if(!o){r=null;break t}if(r=la(r.nextSibling),r===null){r=null;break t}}o=r.data,r=o==="F!"||o==="F"?r:null}if(r){De=la(r.nextSibling),a=r.data==="F!";break e}}go(a)}a=!1}a&&(t=n[0])}}return n=pn(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xv,lastRenderedState:t},n.queue=a,n=_v.bind(null,ae,a),a.dispatch=n,a=rf(!1),o=wb.bind(null,ae,!1,a.queue),a=pn(),r={state:t,dispatch:null,action:e,pending:null},a.queue=r,n=JC.bind(null,ae,r,o,n),r.dispatch=n,a.memoizedState=e,[t,n,!1]}function iy(e){var t=it();return yv(t,Ee,e)}function yv(e,t,n){if(t=mb(e,t,xv)[0],e=mc(Er)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Js(t)}catch(i){throw i===Bl?dd:i}else a=t;t=it();var r=t.queue,o=r.dispatch;return n!==t.memoizedState&&(ae.flags|=2048,yl(9,{destroy:void 0},e6.bind(null,r,n),null)),[a,o,e]}function e6(e,t){e.action=t}function ly(e){var t=it(),n=Ee;if(n!==null)return yv(t,n,e);it(),t=t.memoizedState,n=it();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function yl(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ae.updateQueue,t===null&&(t=pd(),ae.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function vv(){return it().memoizedState}function gc(e,t,n,a){var r=pn();ae.flags|=e,r.memoizedState=yl(1|t,{destroy:void 0},n,a===void 0?null:a)}function fd(e,t,n,a){var r=it();a=a===void 0?null:a;var o=r.memoizedState.inst;Ee!==null&&a!==null&&cb(a,Ee.memoizedState.deps)?r.memoizedState=yl(t,o,n,a):(ae.flags|=e,r.memoizedState=yl(1|t,o,n,a))}function sy(e,t){gc(8390656,8,e,t)}function gb(e,t){fd(2048,8,e,t)}function t6(e){ae.flags|=4;var t=ae.updateQueue;if(t===null)t=pd(),ae.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function wv(e){var t=it().memoizedState;return t6({ref:t,nextImpl:e}),function(){if((ye&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function kv(e,t){return fd(4,2,e,t)}function Sv(e,t){return fd(4,4,e,t)}function Tv(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Nv(e,t,n){n=n!=null?n.concat([e]):null,fd(4,4,Tv.bind(null,t,e),n)}function xb(){}function Av(e,t){var n=it();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&cb(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Cv(e,t){var n=it();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&cb(t,a[1]))return a[0];if(a=e(),ii){Jr(!0);try{e()}finally{Jr(!1)}}return n.memoizedState=[a,t],a}function yb(e,t,n){return n===void 0||(Cr&1073741824)!==0&&(de&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=y1(),ae.lanes|=e,vo|=e,n)}function Ev(e,t,n,a){return Kn(n,t)?n:xo.current!==null?(e=yb(e,n,a),Kn(e,t)||(ct=!0),e):(Cr&106)===0||(Cr&1073741824)!==0&&(de&261930)===0?(ct=!0,e.memoizedState=n):(e=y1(),ae.lanes|=e,vo|=e,t)}function Mv(e,t,n,a,r){var o=ve.p;ve.p=o!==0&&8>o?o:8;var i=P.T,l={};l.types=i!==null?i.types:null,P.T=l,wb(e,!1,t,n);try{var s=r(),u=P.S;if(u!==null&&u(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=QC(s,a);Ts(e,t,c,qn(e))}else Ts(e,t,a,qn(e))}catch(p){Ts(e,t,{then:function(){},status:"rejected",reason:p},qn())}finally{ve.p=o,i!==null&&l.types!==null&&(i.types=l.types),P.T=i}}function n6(){}function lf(e,t,n,a){if(e.tag!==5)throw Error(z(476));var r=Rv(e).queue;Mv(e,r,t,Qo,n===null?n6:function(){return Bv(e),n(a)})}function Rv(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Qo,baseState:Qo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Er,lastRenderedState:Qo},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Er,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Bv(e){var t=Rv(e);t.next===null&&(t=e.alternate.memoizedState),Ts(e,t.next.queue,{},qn())}function vb(){return Ht(Al)}function Ov(){return it().memoizedState}function zv(){return it().memoizedState}function a6(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=qn();e=lo(n);var a=so(t,e,n);a!==null&&(En(a,t,n),ws(a,t,n)),t={cache:rb()},e.payload=t;return}t=t.return}}function r6(e,t,n){var a=qn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},bd(e)?Lv(t,n):(n=tb(e,t,n,a),n!==null&&(En(n,e,a),Dv(n,t,a)))}function _v(e,t,n){var a=qn();Ts(e,t,n,a)}function Ts(e,t,n,a){var r={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(bd(e))Lv(t,r);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(r.hasEagerState=!0,r.eagerState=l,Kn(l,i))return ud(e,t,r,0),Be===null&&sd(),!1}catch{}if(n=tb(e,t,r,a),n!==null)return En(n,e,a),Dv(n,t,a),!0}return!1}function wb(e,t,n,a){if(a={lane:2,revertLane:Ob(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},bd(e)){if(t)throw Error(z(479))}else t=tb(e,n,a,2),t!==null&&En(t,e,2)}function bd(e){var t=e.alternate;return e===ae||t!==null&&t===ae}function Lv(e,t){dl=jc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Dv(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,v0(e,n)}}var Gc={readContext:Ht,use:hd,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useLayoutEffect:Je,useInsertionEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useSyncExternalStore:Je,useId:Je,useHostTransitionStatus:Je,useFormState:Je,useActionState:Je,useOptimistic:Je,useMemoCache:Je,useCacheRefresh:Je,useEffectEvent:Je},Hv={readContext:Ht,use:hd,useCallback:function(e,t){return pn().memoizedState=[e,t===void 0?null:t],e},useContext:Ht,useEffect:sy,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,gc(4194308,4,Tv.bind(null,t,e),n)},useLayoutEffect:function(e,t){return gc(4194308,4,e,t)},useInsertionEffect:function(e,t){gc(4,2,e,t)},useMemo:function(e,t){var n=pn();t=t===void 0?null:t;var a=e();if(ii){Jr(!0);try{e()}finally{Jr(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=pn();if(n!==void 0){var r=n(t);if(ii){Jr(!0);try{n(t)}finally{Jr(!1)}}}else r=t;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=r6.bind(null,ae,e),[a.memoizedState,e]},useRef:function(e){var t=pn();return e={current:e},t.memoizedState=e},useState:function(e){e=rf(e);var t=e.queue,n=_v.bind(null,ae,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:xb,useDeferredValue:function(e,t){var n=pn();return yb(n,e,t)},useTransition:function(){var e=rf(!1);return e=Mv.bind(null,ae,e.queue,!0,!1),pn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ae,r=pn();if(re){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),Be===null)throw Error(z(349));(de&127)!==0||cv(a,t,n)}r.memoizedState=n;var o={value:n,getSnapshot:t};return r.queue=o,sy(pv.bind(null,a,o,e),[e]),a.flags|=2048,yl(9,{destroy:void 0},dv.bind(null,a,o,n,t),null),n},useId:function(){var e=pn(),t=Be.identifierPrefix;if(re){var n=Pa,a=Wa;n=(a&~(1<<32-Xn(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Yc++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=WC++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:vb,useFormState:oy,useActionState:oy,useOptimistic:function(e){var t=pn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=wb.bind(null,ae,!0,n),n.dispatch=t,[e,t]},useMemoCache:bb,useCacheRefresh:function(){return pn().memoizedState=a6.bind(null,ae)},useEffectEvent:function(e){var t=pn(),n={impl:e};return t.memoizedState=n,function(){if((ye&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},$v={readContext:Ht,use:hd,useCallback:Av,useContext:Ht,useEffect:gb,useImperativeHandle:Nv,useInsertionEffect:kv,useLayoutEffect:Sv,useMemo:Cv,useReducer:mc,useRef:vv,useState:function(){return mc(Er)},useDebugValue:xb,useDeferredValue:function(e,t){var n=it();return Ev(n,Ee.memoizedState,e,t)},useTransition:function(){var e=mc(Er)[0],t=it().memoizedState;return[typeof e=="boolean"?e:Js(e),t]},useSyncExternalStore:uv,useId:Ov,useHostTransitionStatus:vb,useFormState:iy,useActionState:iy,useOptimistic:function(e,t){var n=it();return bv(n,Ee,e,t)},useMemoCache:bb,useCacheRefresh:zv,useEffectEvent:wv},o6={readContext:Ht,use:hd,useCallback:Av,useContext:Ht,useEffect:gb,useImperativeHandle:Nv,useInsertionEffect:kv,useLayoutEffect:Sv,useMemo:Cv,useReducer:mh,useRef:vv,useState:function(){return mh(Er)},useDebugValue:xb,useDeferredValue:function(e,t){var n=it();return Ee===null?yb(n,e,t):Ev(n,Ee.memoizedState,e,t)},useTransition:function(){var e=mh(Er)[0],t=it().memoizedState;return[typeof e=="boolean"?e:Js(e),t]},useSyncExternalStore:uv,useId:Ov,useHostTransitionStatus:vb,useFormState:ly,useActionState:ly,useOptimistic:function(e,t){var n=it();return Ee!==null?bv(n,Ee,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:bb,useCacheRefresh:zv,useEffectEvent:wv};function gh(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Oe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var sf={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=qn(),r=lo(a);r.payload=t,n!=null&&(r.callback=n),t=so(e,r,a),t!==null&&(En(t,e,a),ws(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=qn(),r=lo(a);r.tag=1,r.payload=t,n!=null&&(r.callback=n),t=so(e,r,a),t!==null&&(En(t,e,a),ws(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=qn(),a=lo(n);a.tag=2,t!=null&&(a.callback=t),t=so(e,a,n),t!==null&&(En(t,e,n),ws(t,e,n))}};function uy(e,t,n,a,r,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,i):t.prototype&&t.prototype.isPureReactComponent?!zs(n,a)||!zs(r,o):!0}function cy(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&sf.enqueueReplaceState(t,t.state,null)}function li(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Oe({},n));for(var r in e)n[r]===void 0&&(n[r]=e[r])}return n}function Uv(e){zc(e)}function Iv(e){console.error(e)}function jv(e){zc(e)}function Xc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function dy(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function uf(e,t,n){return n=lo(n),n.tag=3,n.payload={element:null},n.callback=function(){Xc(e,t)},n}function Yv(e){return e=lo(e),e.tag=3,e}function Gv(e,t,n,a){var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var o=a.value;e.payload=function(){return r(o)},e.callback=function(){dy(t,n,a)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){dy(t,n,a),typeof r!="function"&&(po===null?po=new Set([this]):po.add(this));var l=a.stack;this.componentDidCatch(a.value,{componentStack:l!==null?l:""})})}function i6(e,t,n,a,r){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&ni(t,n,r,!0),n=jt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Wt===null?Pc():n.alternate===null&&et===0&&(et=3),n.flags&=-257,n.flags|=65536,n.lanes=r,a===$c?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Th(e,a,r)),!1;case 22:return n.flags|=65536,a===$c?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Th(e,a,r)),!1}throw Error(z(435,n.tag))}return Th(e,a,r),Pc(),!1}if(re)return t=jt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,a!==Qh&&(e=Error(z(422),{cause:a}),Ls(oa(e,n)))):(a!==Qh&&(t=Error(z(423),{cause:a}),Ls(oa(t,n))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=oa(a,n),r=uf(e.stateNode,a,r),bh(e,r),et!==4&&(et=2)),!1;var o=Error(z(520),{cause:a});if(o=oa(o,n),Es===null?Es=[o]:Es.push(o),et!==4&&(et=2),t===null)return!0;a=oa(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=r&-r,n.lanes|=e,e=uf(n.stateNode,a,e),bh(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(po===null||!po.has(o))))return n.flags|=65536,r&=-r,n.lanes|=r,r=Yv(r),Gv(r,e,n,a),bh(n,r),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var kb=Error(z(461)),ct=!1;function mt(e,t,n,a){t.child=e===null?av(t,null,n,a):oi(t,e.child,n,a)}function py(e,t,n,a,r){n=n.render;var o=t.ref;if("ref"in a){var i={};for(var l in a)l!=="ref"&&(i[l]=a[l])}else i=a;return ai(t),a=db(e,t,n,i,o,r),l=pb(),e!==null&&!ct?(hb(e,t,r),Mr(e,t,r)):(re&&l&&cd(t),t.flags|=1,mt(e,t,a,r),t.child)}function hy(e,t,n,a,r){if(e===null){var o=n.type;return typeof o=="function"&&!nb(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,Xv(e,t,o,a,r)):(e=hc(n.type,null,a,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Tb(e,r)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:zs,n(i,a)&&e.ref===t.ref)return Mr(e,t,r)}return t.flags|=1,e=Sr(o,a),e.ref=t.ref,e.return=t,t.child=e}function Xv(e,t,n,a,r){if(e!==null){var o=e.memoizedProps;if(zs(o,a)&&e.ref===t.ref)if(ct=!1,t.pendingProps=a=o,Tb(e,r))(e.flags&131072)!==0&&(ct=!0);else return t.lanes=e.lanes,Mr(e,t,r)}return cf(e,t,n,a,r)}function qv(e,t,n,a){var r=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~o}else a=0,t.child=null;return fy(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&bc(t,o!==null?o.cachePool:null),o!==null?ny(t,o):nf(),iv(t);else return a=t.lanes=536870912,fy(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(bc(t,o.cachePool),ny(t,o),co(),t.memoizedState=null):(e!==null&&bc(t,null),nf(),co());return mt(e,t,r,n),t.child}function Ns(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function fy(e,t,n,a,r){var o=ob();return o=o===null?null:{parent:ut._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&bc(t,null),nf(),iv(t),e!==null&&ni(e,t,a,!0),t.childLanes=r,null}function xc(e,t){return t=md({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function by(e,t,n){return oi(t,e.child,null,n),e=xc(t,t.pendingProps),e.flags|=2,Un(t),t.memoizedState=null,e}function l6(e,t,n){var a=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(re){if(a.mode==="hidden")return e=xc(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ns(null,e);if(af(t),(e=De)?(e=q1(e,ia),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:mo!==null?{id:Wa,overflow:Pa}:null,retryLane:536870912,hydrationErrors:null},n=Q0(e),n.return=t,t.child=n,At=t,De=null)):e=null,e===null)throw go(t);return t.lanes=536870912,null}return xc(t,a)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(af(t),r)if(t.flags&256)t.flags&=-257,t=by(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(ct||ni(e,t,n,!1),r=(n&e.childLanes)!==0,ct||r){if(xo.current===null){if(a=Be,a!==null&&(i=w0(a,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,pi(e,i),En(a,e,i),kb;Pc()}t=by(e,t,n)}else e=o.treeContext,De=la(i.nextSibling),At=t,re=!0,io=null,ia=!1,e!==null&&P0(t,e),t=xc(t,a),t.flags|=134221824;return t}return e=Sr(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function cf(e,t,n,a,r){return ai(t),n=db(e,t,n,a,void 0,r),a=pb(),e!==null&&!ct?(hb(e,t,r),Mr(e,t,r)):(re&&a&&cd(t),t.flags|=1,mt(e,t,n,r),t.child)}function my(e,t,n,a,r,o){return ai(t),t.updateQueue=null,n=sv(t,a,n,r),lv(e),a=pb(),e!==null&&!ct?(hb(e,t,o),Mr(e,t,o)):(re&&a&&cd(t),t.flags|=1,mt(e,t,n,o),t.child)}function gy(e,t,n,a,r){if(ai(t),t.stateNode===null){var o=nl,i=n.contextType;typeof i=="object"&&i!==null&&(o=Ht(i)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=sf,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},lb(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?Ht(i):nl,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(gh(t,n,i,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&sf.enqueueReplaceState(o,o.state,null),Ss(t,a,o,r),ks(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var l=t.memoizedProps,s=li(n,l);o.props=s;var u=o.context,c=n.contextType;i=nl,typeof c=="object"&&c!==null&&(i=Ht(c));var p=n.getDerivedStateFromProps;c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,c||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||u!==i)&&cy(t,o,a,i),Wr=!1;var d=t.memoizedState;o.state=d,Ss(t,a,o,r),ks(),u=t.memoizedState,l||d!==u||Wr?(typeof p=="function"&&(gh(t,n,p,a),u=t.memoizedState),(s=Wr||uy(t,n,s,a,d,u,i))?(c||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),o.props=a,o.state=u,o.context=i,a=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,ef(e,t),i=t.memoizedProps,c=li(n,i),o.props=c,p=t.pendingProps,d=o.context,u=n.contextType,s=nl,typeof u=="object"&&u!==null&&(s=Ht(u)),l=n.getDerivedStateFromProps,(u=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==p||d!==s)&&cy(t,o,a,s),Wr=!1,d=t.memoizedState,o.state=d,Ss(t,a,o,r),ks();var h=t.memoizedState;i!==p||d!==h||Wr||e!==null&&e.dependencies!==null&&Hc(e.dependencies)?(typeof l=="function"&&(gh(t,n,l,a),h=t.memoizedState),(c=Wr||uy(t,n,c,a,d,h,s)||e!==null&&e.dependencies!==null&&Hc(e.dependencies))?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,h,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,h,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=h),o.props=a,o.state=h,o.context=s,a=c):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,qi(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=oi(t,e.child,null,r),t.child=oi(t,null,n,r)):mt(e,t,n,r),t.memoizedState=o.state,e=t.child):e=Mr(e,t,r),e}function xy(e,t,n,a){return ti(),t.flags|=256,mt(e,t,n,a),t.child}var df={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function pf(e){return{baseLanes:e,cachePool:ev()}}function hf(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=jn),e}function Kv(e,t,n){var a=t.pendingProps,r=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(Ut.current&2)!==0),i&&(r=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(re){if(r?uo(t):co(),(e=De)?(e=q1(e,ia),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:mo!==null?{id:Wa,overflow:Pa}:null,retryLane:536870912,hydrationErrors:null},n=Q0(e),n.return=t,t.child=n,At=t,De=null)):e=null,e===null)throw go(t);return Db(e)?t.lanes=32:t.lanes=536870912,null}return o=a.children,a=a.fallback,r?(co(),r=t.mode,o=md({mode:"hidden",children:o},r),a=Wo(a,r,n,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=pf(n),a.childLanes=hf(e,i,n),t.memoizedState=df,Ns(null,a)):(uo(t),Sb(t,o))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return s6(e,t,o,i,a,s,l,n)}return r?(co(),r=a.fallback,o=t.mode,l=e.child,s=l.sibling,a=Sr(l,{mode:"hidden",children:a.children}),a.subtreeFlags=l.subtreeFlags&1206910976,s!==null?r=Sr(s,r):(r=Wo(r,o,n,null),r.flags|=2),r.return=t,a.return=t,a.sibling=r,t.child=a,Ns(null,a),a=t.child,r=e.child.memoizedState,r===null?r=pf(n):(o=r.cachePool,o!==null?(l=ut._currentValue,o=o.parent!==l?{parent:l,pool:l}:o):o=ev(),r={baseLanes:r.baseLanes|n,cachePool:o}),a.memoizedState=r,a.childLanes=hf(e,i,n),t.memoizedState=df,Ns(e.child,a)):(uo(t),n=e.child,e=n.sibling,n=Sr(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function Sb(e,t){return t=md({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function md(e,t){return e=Cn(22,e,null,t),e.lanes=0,e}function Ju(e,t,n){return oi(t,e.child,null,n),e=Sb(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function s6(e,t,n,a,r,o,i,l){if(n)return t.flags&256?(uo(t),t.flags&=-257,Ju(e,t,l)):t.memoizedState!==null?(co(),t.child=e.child,t.flags|=128,null):(co(),o=r.fallback,i=t.mode,r=md({mode:"visible",children:r.children},i),o=Wo(o,i,l,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,oi(t,e.child,null,l),r=t.child,r.memoizedState=pf(l),r.childLanes=hf(e,a,l),t.memoizedState=df,Ns(null,r));if(uo(t),Db(o)){if(a=o.nextSibling&&o.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(r=Error(z(419)),r.stack="",r.digest=a,Ls({value:r,source:null,stack:null})),Ju(e,t,l)}if(ct||ni(e,t,l,!1),a=(l&e.childLanes)!==0,ct||a){if(xo.current!==null)return Ju(e,t,l);if(a=Be,a!==null&&(r=w0(a,l),r!==0&&r!==i.retryLane))throw i.retryLane=r,pi(e,r),En(a,e,r),kb;return $f(o)||Pc(),Ju(e,t,l)}return $f(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,De=la(o.nextSibling),At=t,re=!0,io=null,ia=!1,e!==null&&P0(t,e),t=Sb(t,r.children),t.flags|=134221824,t)}function yy(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),fc(e.return,t,n)}function vy(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ic(n)===null&&(t=e),e=e.sibling}return t}function ec(e,t,n,a,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:r,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=r,i.treeForkCount=o)}function xh(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ff(e,t,n){var a=t.pendingProps,r=a.revealOrder,o=a.tail;a=a.children;var i=Ut.current;if(t.flags&128)return Hs(t,i),null;var l=(i&2)!==0;if(l?(i=i&1|2,t.flags|=128):i&=1,Hs(t,i),r==="backwards"&&e!==null?(xh(e),mt(e,t,a,n),xh(e)):mt(e,t,a,n),a=re?_s:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&yy(e,n,t);else if(e.tag===19)yy(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":n=vy(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null,xh(t)),ec(t,!0,r,null,o,a);break;case"unstable_legacy-backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Ic(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}ec(t,!0,n,null,o,a);break;case"together":ec(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=vy(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),ec(t,!1,r,n,o,a)}return t.child}function wy(e,t,n){var a=t.pendingProps;return to(t,t.type,a.value),mt(e,t,a.children,n),t.child}function Mr(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),vo|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ni(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=Sr(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Sr(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Tb(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Hc(e)))}function u6(e,t,n){switch(t.tag){case 3:Mc(t,t.stateNode.containerInfo),to(t,ut,e.memoizedState.cache),ti();break;case 27:case 5:Ih(t);break;case 4:Mc(t,t.stateNode.containerInfo);break;case 10:to(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,af(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return uo(t),t.flags|=128,null;a=ni(e,t,n,!1);var r=t.child.childLanes;return a||(n&r)!==0?Kv(e,t,n):(uo(t),e=Mr(e,t,n),e!==null?e.sibling:null)}uo(t);break;case 19:if(t.flags&128)return ff(e,t,n);if(r=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(ni(e,t,n,!1),a=(n&t.childLanes)!==0),r){if(a)return ff(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Hs(t,Ut.current),a)break;return null;case 22:return t.lanes=0,qv(e,t,n,t.pendingProps);case 24:to(t,ut,e.memoizedState.cache)}return Mr(e,t,n)}function Vv(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ct=!0;else{if(!Tb(e,n)&&(t.flags&128)===0)return ct=!1,u6(e,t,n);ct=(e.flags&131072)!==0}else ct=!1,re&&(t.flags&1048576)!==0&&W0(t,_s,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Ko(t.elementType),t.type=e,typeof e=="function")nb(e)?(a=li(e,a),t.tag=1,t=gy(null,t,e,a,n)):(t.tag=0,t=cf(null,t,e,a,n));else{if(e!=null){var r=e.$$typeof;if(r===Gf){t.tag=11,t=py(null,t,e,a,n);break e}else if(r===Xf){t.tag=14,t=hy(null,t,e,a,n);break e}else if(r===Za){t.tag=10,t.type=e,t=wy(null,t,n);break e}}throw t=$h(e)||e,Error(z(306,t,""))}}return t;case 0:return cf(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,r=li(a,t.pendingProps),gy(e,t,a,r,n);case 3:e:{if(Mc(t,t.stateNode.containerInfo),e===null)throw Error(z(387));a=t.pendingProps;var o=t.memoizedState;r=o.element,ef(e,t),Ss(t,a,null,n);var i=t.memoizedState;if(a=i.cache,to(t,ut,a),a!==o.cache&&Ph(t,[ut],n,!0),ks(),a=i.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=xy(e,t,a,n);break e}else if(a!==r){r=oa(Error(z(424)),t),Ls(r),t=xy(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,De=la(e.firstChild),At=t,re=!0,io=null,ia=!0,n=av(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(ti(),a===r){t=Mr(e,t,n);break e}mt(e,t,a,n)}t=t.child}return t;case 26:return qi(e,t),e===null?(n=Fy(t.type,null,t.pendingProps,null))?t.memoizedState=n:re||(t.stateNode=D1(t.type,t.pendingProps,oo.current,t)):t.memoizedState=Fy(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ih(t),e===null&&re&&(a=t.stateNode=K1(t.type,t.pendingProps,oo.current),At=t,ia=!0,r=De,ko(t.type)?(Uf=r,De=la(a.firstChild)):De=r),mt(e,t,t.pendingProps.children,n),qi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&re&&((r=a=De)&&(a=t3(a,t.type,t.pendingProps,ia),a!==null?(t.stateNode=a,At=t,De=la(a.firstChild),ia=!1,r=!0):r=!1),r||go(t)),Ih(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,a=o.children,Lf(r,o)?a=null:i!==null&&Lf(r,i)&&(t.flags|=32),t.memoizedState!==null&&(r=db(e,t,PC,null,null,n),Al._currentValue=r),qi(e,t),mt(e,t,a,n),t.child;case 6:return e===null&&re&&((e=n=De)&&(n=n3(n,t.pendingProps,ia),n!==null?(t.stateNode=n,At=t,De=null,e=!0):e=!1),e||go(t)),null;case 13:return Kv(e,t,n);case 4:return Mc(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=oi(t,null,a,n):mt(e,t,a,n),t.child;case 11:return py(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,qi(e,t),mt(e,t,a,n),t.child;case 8:return mt(e,t,t.pendingProps.children,n),t.child;case 12:return mt(e,t,t.pendingProps.children,n),t.child;case 10:return wy(e,t,n);case 9:return r=t.type._context,a=t.pendingProps.children,ai(t),r=Ht(r),a=a(r),t.flags|=1,mt(e,t,a,n),t.child;case 14:return hy(e,t,t.type,t.pendingProps,n);case 15:return Xv(e,t,t.type,t.pendingProps,n);case 19:return ff(e,t,n);case 31:return l6(e,t,n);case 22:return qv(e,t,n,t.pendingProps);case 24:return ai(t),a=Ht(ut),e===null?(r=ob(),r===null&&(r=Be,o=rb(),r.pooledCache=o,o.refCount++,o!==null&&(r.pooledCacheLanes|=n),r=o),t.memoizedState={parent:a,cache:r},lb(t),to(t,ut,r)):((e.lanes&n)!==0&&(ef(e,t),Ss(t,null,null,n),ks()),r=e.memoizedState,o=t.memoizedState,r.parent!==a?(r={parent:a,cache:a},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),to(t,ut,a)):(a=o.cache,to(t,ut,a),a!==r.cache&&Ph(t,[ut],n,!0))),mt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:re&&cd(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:qi(e,t),mt(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function vr(e){e.flags|=4}function yh(e,t,n,a,r){var o;if((o=(e.mode&32)!==0)&&(o=n===null?Wy(t,a):Wy(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(k1())e.flags|=8192;else throw Jo=$c,ib}else e.flags&=-16777217}function ky(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Q1(t))if(k1())e.flags|=8192;else throw Jo=$c,ib}function tc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?x0():536870912,e.lanes|=t,vl|=t)}function ss(e,t){if(!re)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Le(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function c6(e,t,n){var a=t.pendingProps;switch(ab(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Le(t),null;case 1:return Le(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Tr(ut),ml(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Gi(t)?vr(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,fh())),Le(t),null;case 26:var r=t.type,o=t.memoizedState;return e===null?(vr(t),o!==null?(Le(t),ky(t,o)):(Le(t),yh(t,r,null,a,n))):o?o!==e.memoizedState?(vr(t),Le(t),ky(t,o)):(Le(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&vr(t),Le(t),yh(t,r,e,a,n)),null;case 27:if(Rc(t),n=oo.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&vr(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Le(t),t.subtreeFlags&=-33554433,null}e=Ja.current,Gi(t)?Zx(t,e):(e=K1(r,a,n),t.stateNode=e,vr(t))}return Le(t),t.subtreeFlags&=-33554433,null;case 5:if(Rc(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&vr(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Le(t),t.subtreeFlags&=-33554433,null}if(o=Ja.current,Gi(t))Zx(t,o);else{var i=js(oo.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?i.createElement(r,{is:a.is}):i.createElement(r)}}o[Dt]=t,o[Rn]=a;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(It(o,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&vr(t)}}return Le(t),t.subtreeFlags&=-33554433,yh(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&vr(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(z(166));if(e=oo.current,Gi(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,r=At,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Dt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||_1(e.nodeValue,n)),e||go(t,!0)}else e=js(e).createTextNode(a),e[Dt]=t,t.stateNode=e}return Le(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Gi(t),n!==null){if(e===null){if(!a)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[Dt]=t}else ti(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),e=!1}else n=fh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Un(t),t):(Un(t),null);if((t.flags&128)!==0)throw Error(z(558))}return Le(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Gi(t),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(z(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(z(317));r[Dt]=t}else ti(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),r=!1}else r=fh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(Un(t),t):(Un(t),null)}return Un(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==r&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),tc(t,t.updateQueue),Le(t),null);case 4:return ml(),e===null&&zb(t.stateNode.containerInfo),t.flags|=67108864,Le(t),null;case 10:return Tr(t.type),Le(t),null;case 19:if(ub(t),a=t.memoizedState,a===null)return Le(t),null;if(r=(t.flags&128)!==0,o=a.rendering,o===null)if(r)ss(a,!1);else{if(et!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Ic(e),o!==null){for(t.flags|=128,ss(a,!1),e=o.updateQueue,t.updateQueue=e,tc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Z0(n,e),n=n.sibling;return Hs(t,Ut.current&1|2),re&&wr(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Yn()>Qc&&(t.flags|=128,r=!0,ss(a,!1),t.lanes=4194304)}else{if(!r)if(e=Ic(o),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,tc(t,e),ss(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!o.alternate&&!re)return Le(t),null}else 2*Yn()-a.renderingStartTime>Qc&&n!==536870912&&(t.flags|=128,r=!0,ss(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Yn(),e.sibling=null,o=Ut.current,o=r?o&1|2:o&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||re?Hs(t,o):(n=o,He(jt,t),He(Ut,n),Wt===null&&(Wt=t)),re&&wr(t,a.treeForkCount),e}return Le(t),null;case 22:case 23:return Un(t),sb(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Le(t),t.subtreeFlags&6&&(t.flags|=8192)):Le(t),n=t.updateQueue,n!==null&&tc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&$t(Po),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Tr(ut),Le(t),null;case 25:return null;case 30:return t.flags|=33554432,Le(t),null}throw Error(z(156,t.tag))}function d6(e,t){switch(ab(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Tr(ut),ml(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Rc(t),null;case 31:if(t.memoizedState!==null){if(Un(t),t.alternate===null)throw Error(z(340));ti()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Un(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));ti()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ub(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ml(),null;case 10:return Tr(t.type),null;case 22:case 23:return Un(t),sb(),e!==null&&$t(Po),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Tr(ut),null;case 25:return null;default:return null}}function Fv(e,t){switch(ab(t),t.tag){case 3:Tr(ut),ml();break;case 26:case 27:case 5:Rc(t);break;case 4:ml();break;case 31:t.memoizedState!==null&&Un(t);break;case 13:Un(t);break;case 19:ub(t);break;case 10:Tr(t.type);break;case 22:case 23:Un(t),sb(),e!==null&&$t(Po);break;case 24:Tr(ut)}}function eu(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var r=a.next;n=r;do{if((n.tag&e)===e){a=void 0;var o=n.create,i=n.inst;a=o(),i.destroy=a}n=n.next}while(n!==r)}}catch(l){Ae(t,t.return,l)}}function yo(e,t,n){try{var a=t.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var o=r.next;a=o;do{if((a.tag&e)===e){var i=a.inst,l=i.destroy;if(l!==void 0){i.destroy=void 0,r=t;var s=n,u=l;try{u()}catch(c){Ae(r,s,c)}}}a=a.next}while(a!==o)}}catch(c){Ae(t,t.return,c)}}function Zv(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{ov(t,n)}catch(a){Ae(e,e.return,a)}}}function Qv(e,t,n){n.props=li(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Ae(e,t,a)}}function Va(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,o=Ar(e.memoizedProps,r);(r.ref===null||r.ref.name!==o)&&(r.ref=I1(o)),a=r.ref;break;case 7:if(e.stateNode===null){var i=new Vn(e);Mn(e.child,!1,J6,i,void 0,void 0),e.stateNode=i}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){Ae(e,t,l)}}function Lt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(r){Ae(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(r){Ae(e,t,r)}else n.current=null}function qc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)X1(e.stateNode,t[n])}function Sy(e){for(var t=e.return;t!==null&&(Ab(t)&&X1(e.stateNode,t.stateNode),!Nb(t));)t=t.return}function As(e){for(var t=e.return;t!==null&&(Ab(t)&&e3(e.stateNode,t.stateNode),!Nb(t));)t=t.return}function Nb(e){return e.tag===5||e.tag===3||e.tag===27}function Ab(e){return e&&e.tag===7&&e.stateNode!==null}function bf(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(r){Ae(e,e.return,r)}}function vh(e,t,n){try{var a=e.stateNode;L6(a,e.type,n,t),a[Rn]=t}catch(r){Ae(e,e.return,r)}}function Wv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ko(e.type)||e.tag===4}function wh(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ko(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function mf(e,t,n,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(r,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(r),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Qa)),qc(e,a),be=!0;else if(r!==4&&(r===27&&(qc(e,a),a=null,ko(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(mf(e,t,n,a),e=e.sibling;e!==null;)mf(e,t,n,a),e=e.sibling}function Kc(e,t,n,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?n.insertBefore(r,t):n.appendChild(r),qc(e,a),be=!0;else if(r!==4&&(r===27&&(qc(e,a),a=null,ko(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Kc(e,t,n,a),e=e.sibling;e!==null;)Kc(e,t,n,a),e=e.sibling}function Pv(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);It(t,a,n),t[Dt]=e,t[Rn]=n}catch(o){Ae(e,e.return,o)}}var Vc=!1,In=null;function Ty(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Vc=!0)}var Fa=null;function Ny(){var e=Fa;return Fa=null,e}var An=0;function Ol(e,t,n,a,r){return An=0,Jv(e.child,t,n,a,r)}function Jv(e,t,n,a,r){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(a!==null){var l=Df(i);a.push(l),l.view&&(o=!0)}else o||Df(i).view&&(o=!0);Vc=!0,H1(i,An===0?t:t+"_"+An,n),An++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Jv(e.child,t,n,a,r)&&(o=!0));e=e.sibling}return o}function tr(e,t){for(;e!==null;)e.tag===5?$1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||tr(e.child,t)),e=e.sibling}function yc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(yc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=Or(t.default,t.share),t!=="none"&&(Ol(e,n,t,null,!1)||tr(e.child,!1))}e=e.sibling}}function gf(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,r=Ar(a,n),o=Or(a.default,n.paired?a.share:a.enter);o!=="none"?Ol(e,r,o,null,!1)?(yc(e),n.paired||t||wl(e,a.onEnter)):tr(e.child,!1):yc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gf(e,t),e=e.sibling;else yc(e)}function xf(e){if(In!==null&&In.size!==0){var t=In;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var r=t.get(a);if(r!==void 0){var o=Or(n.default,n.share);if(o!=="none"&&(Ol(e,a,o,null,!1)?(o=e.stateNode,r.paired=o,o.paired=r,wl(e,n.onShare)):tr(e.child,!1)),t.delete(a),t.size===0)break}}}xf(e)}e=e.sibling}}}function yf(e){if(e.tag===30){var t=e.memoizedProps,n=Ar(t,e.stateNode),a=In!==null?In.get(n):void 0,r=Or(t.default,a!==void 0?t.share:t.exit);r!=="none"&&(Ol(e,n,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,In.delete(n),wl(e,t.onShare)):wl(e,t.onExit):tr(e.child,!1)),In!==null&&xf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)yf(e),e=e.sibling;else In!==null&&xf(e)}function e1(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ar(t,e.stateNode);t=Or(t.default,t.update),e.flags&=-5,t!=="none"&&Ol(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&e1(e);e=e.sibling}}function vf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,tr(e.child,!1))}vf(e)}e=e.sibling}}function vc(e){if(e.tag===30)e.stateNode.paired=null,tr(e.child,!1),vf(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vc(e),e=e.sibling;else vf(e)}function t1(e){for(e=e.child;e!==null;)e.tag===30?tr(e.child,!1):(e.subtreeFlags&33554432)!==0&&t1(e),e=e.sibling}function Cb(e,t,n,a,r,o,i){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&An<o.length){var u=o[An],c=Df(s);(u.view||c.view)&&(l=!0);var p;if(p=(e.flags&4)===0)if(c.clip)p=!0;else{p=u.rect;var d=c.rect;p=p.y!==d.y||p.x!==d.x||p.height!==d.height||p.width!==d.width}p&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&H1(s,An===0?n:n+"_"+An,r),l&&(e.flags&4)!==0||(Fa===null&&(Fa=[]),Fa.push(s,An===0?a:a+"_"+An,t.memoizedProps)),An++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:Cb(e,t.child,n,a,r,o,i)&&(l=!0));t=t.sibling}return l}function n1(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,r=Ar(n,a),o=Or(n.default,n.update);if(t){a=a.clones;var i=a===null?null:a.map(j6)}else i=e.memoizedState,e.memoizedState=null;a=e;var l=e.child;An=0,r=Cb(a,l,r,r,o,i,!1),(e.flags&4)!==0&&r&&(t||wl(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&n1(e,t);e=e.sibling}}var St=!1,Se=!1,Xa=!1,kh=!1,Ay=typeof WeakSet=="function"?WeakSet:Set,Tt=null,qa=!1,ms=!1,Fc=!1,wf=!1;function p6(e,t,n){if(e=e.containerInfo,zf=Cl,e=j0(e),Jf(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var l=0,s=-1,u=-1,c=0,p=0,d=e,h=null;t:for(;;){for(var f;d!==a||o!==0&&d.nodeType!==3||(s=l+o),d!==i||r!==0&&d.nodeType!==3||(u=l+r),d.nodeType===3&&(l+=d.nodeValue.length),(f=d.firstChild)!==null;)h=d,d=f;for(;;){if(d===e)break t;if(h===a&&++c===o&&(s=l),h===i&&++p===r&&(u=l),(f=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=f}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(_f={focusedElem:e,selectionRange:a},Cl=!1,n=(n&335544064)===n,Tt=t,t=n?9270:1024;Tt!==null;){if(e=Tt,n&&(a=e.deletions,a!==null))for(o=0;o<a.length;o++)n&&yf(a[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&Ty(e),nc(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&yf(a),nc(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Ty(e),nc(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,Tt=a):(n&&e1(e),nc(n))}}In=null}function nc(e){for(;Tt!==null;){var t=Tt,n=e,a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&a!==null){n=void 0,r=a.memoizedProps,a=a.memoizedState;var o=t.stateNode;try{var i=li(t.type,r);n=o.getSnapshotBeforeUpdate(i,a),o.__reactInternalSnapshotBeforeUpdate=n}catch(l){Ae(t,t.return,l)}}break;case 3:if((r&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Hf(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Hf(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Ar(a.memoizedProps,a.stateNode),r=t.memoizedProps,r=Or(r.default,r.update),r!=="none"&&Ol(a,n,r,a.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(z(163))}if(a=t.sibling,a!==null){a.return=t.return,Tt=a;break}Tt=t.return}}function a1(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Ka(e,n),a&4&&eu(5,n);break;case 1:if(Ka(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){Ae(n,n.return,i)}else{var r=li(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Ae(n,n.return,i)}}a&64&&Zv(n),a&512&&Va(n,n.return);break;case 3:if(Ka(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{ov(e,t)}catch(i){Ae(n,n.return,i)}}break;case 27:t===null&&a&4&&Pv(n);case 26:case 5:Ka(e,n),t===null&&a&4&&bf(n),a&512&&Va(n,n.return);break;case 12:Ka(e,n);break;case 31:Ka(e,n),a&4&&l1(e,n);break;case 13:Ka(e,n),a&4&&s1(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=T6.bind(null,n),a3(e,n))));break;case 22:if(a=n.memoizedState!==null||St,!a){var o=t!==null&&t.memoizedState!==null||Se;t=St,r=Se,St=a,(Se=o)&&!r?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Ma(e,n,a)):Ka(e,n),St=t,Se=r}break;case 30:Ka(e,n),a&512&&Va(n,n.return);break;case 7:a&512&&Va(n,n.return);default:Ka(e,n)}}function kf(e,t){for(e=e.child;e!==null;)r1(e,t),e=e.sibling}function r1(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;r.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Ae(e,e.return,s)}Sf(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,be=!0}catch(s){Ae(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?Yy(l,!0):Yy(e.stateNode,!1)}catch(s){Ae(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&kf(e,t);break;default:kf(e,t)}}function Sf(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:r1(n,a);break e;case 22:n.memoizedState===null&&Sf(n,a);break e;default:Sf(n,a)}}e=e.sibling}}function o1(e){var t=e.alternate;t!==null&&(e.alternate=null,o1(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&rd(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ye=null,Tn=!1;function Ea(e,t,n){for(n=n.child;n!==null;)i1(e,t,n),n=n.sibling}function i1(e,t,n){if(Gn&&typeof Gn.onCommitFiberUnmount=="function")try{Gn.onCommitFiberUnmount(Vs,n)}catch{}switch(n.tag){case 26:Se||Lt(n,t),Ea(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Se&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Se||Lt(n,t),As(n);var a=Ye,r=Tn;ko(n.type)&&(Ye=n.stateNode,Tn=!1),Ea(e,t,n),V1(n.stateNode,n.type,n.memoizedProps),Ye=a,Tn=r;break;case 5:Se||Lt(n,t),As(n);case 6:if(n.tag===6&&As(n),a=Ye,r=Tn,Ye=null,Ea(e,t,n),Ye=a,Tn=r,Ye!==null)if(Tn)try{(Ye.nodeType===9?Ye.body:Ye.nodeName==="HTML"?Ye.ownerDocument.body:Ye).removeChild(n.stateNode),be=!0}catch(o){Ae(n,t,o)}else try{Ye.removeChild(n.stateNode),be=!0}catch(o){Ae(n,t,o)}break;case 18:Ye!==null&&(Tn?(e=Ye,jy(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),El(e)):jy(Ye,n.stateNode));break;case 4:a=Ye,r=Tn,Ye=n.stateNode.containerInfo,Tn=!0,Ea(e,t,n),Ye=a,Tn=r;break;case 0:case 11:case 14:case 15:yo(2,n,t),Se||yo(4,n,t),Ea(e,t,n);break;case 1:Se||(Lt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Qv(n,t,a)),Ea(e,t,n);break;case 21:Ea(e,t,n);break;case 22:Se=(a=Se)||n.memoizedState!==null,Ea(e,t,n),Se=a;break;case 30:Lt(n,t),Ea(e,t,n);break;case 7:Se||Lt(n,t),Ea(e,t,n);break;default:Ea(e,t,n)}}function l1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{El(e)}catch(n){Ae(t,t.return,n)}}}function s1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{El(e)}catch(n){Ae(t,t.return,n)}}function h6(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ay),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ay),t;default:throw Error(z(435,e.tag))}}function ac(e,t){var n=h6(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var r=N6.bind(null,e,a);a.then(r,r)}})}function cn(e,t,n){var a=t.deletions;if(a!==null)for(var r=0;r<a.length;r++){var o=a[r],i=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(ko(s.type)){Ye=s.stateNode,Tn=!1;break e}break;case 5:Ye=s.stateNode,Tn=!1;break e;case 3:case 4:Ye=s.stateNode.containerInfo,Tn=!0;break e}s=s.return}if(Ye===null)throw Error(z(160));i1(i,l,o),Ye=null,Tn=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)u1(t,e,n),t=t.sibling}var Ra=null;function u1(e,t,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var o=0;o<a.length;o++){var i=a[o];i.ref.impl=i.nextImpl}cn(t,e,n),dn(e),r&4&&(yo(3,e,e.return),eu(3,e),yo(5,e,e.return));break;case 1:cn(t,e,n),dn(e),r&512&&(Se||a===null||Lt(a,a.return)),r&64&&St&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Ra,cn(t,e,n),dn(e),r&512&&(Se||a===null||Lt(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(St)e.stateNode=D1(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,r=o.ownerDocument||o;t:switch(t){case"title":a=r.getElementsByTagName("title")[0],(!a||a[Qs]||a[Dt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(t),r.head.insertBefore(a,r.querySelector("head > title"))),It(a,t,n),a[Dt]=e,Nt(a),t=a;break e;case"link":if(o=Qy("link","href",r).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}a=r.createElement(t),It(a,t,n),r.head.appendChild(a);break;case"meta":if(o=Qy("meta","content",r).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}a=r.createElement(t),It(a,t,n),r.head.appendChild(a);break;default:throw Error(z(468,t))}a[Dt]=e,Nt(a),t=a}e.stateNode=t}else St||If(o,e.type,e.stateNode);else e.stateNode=Zy(o,n,e.memoizedProps);else r!==n?(r===null?(t=a.stateNode,t===null||Se||t.parentNode.removeChild(t)):r.count--,n===null?St||If(o,e.type,e.stateNode):Zy(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&vh(e,e.memoizedProps,a.memoizedProps);break;case 27:cn(t,e,n),dn(e),r&512&&(Se||a===null||Lt(a,a.return)),a!==null&&r&4&&vh(e,e.memoizedProps,a.memoizedProps);break;case 5:if(o=Xa,Xa=!1,cn(t,e,n),Xa=o,dn(e),r&512&&(Se||a===null||Lt(a,a.return)),e.flags&32){t=e.stateNode;try{xl(t,""),be=!0}catch(c){Ae(e,e.return,c)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,vh(e,t,a!==null?a.memoizedProps:t)),r&1024&&(kh=!0);break;case 6:if(cn(t,e,n),dn(e),r&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,be=!0}catch(c){Ae(e,e.return,c)}}break;case 3:if(be=!1,Tc=null,o=Ra,Ra=Ys(t.containerInfo),cn(t,e,n),Ra=o,dn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{El(t.containerInfo)}catch(c){Ae(e,e.return,c)}kh&&(kh=!1,c1(e)),be=!1;break;case 4:r=Xa,Xa=St,a=Ox(),o=Ra,Ra=Ys(e.stateNode.containerInfo),cn(t,e,n),dn(e),Ra=o,be&&ms&&(Fc=!0),be=a,Xa=r;break;case 12:cn(t,e,n),dn(e);break;case 31:cn(t,e,n),dn(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ac(e,t)));break;case 13:cn(t,e,n),dn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(gd=Yn()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ac(e,t)));break;case 22:o=e.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var l=St,s=Se,u=Xa;St=l||o,Xa=u||o,Se=s||i,cn(t,e,n),Se=s,Xa=u,St=l,dn(e),r&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||a===null||i||St||Se||(t=i||Se,n=St,a=Se,St=o||St,Se=t,Zr(e,2),St=n,Se=a),!o&&Xa||kf(e,o)),r&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ac(e,n))));break;case 19:cn(t,e,n),dn(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ac(e,t)));break;case 30:r&512&&(Se||a===null||Lt(a,a.return)),r=Ox(),o=ms,i=(n&335544064)===n,l=e.memoizedProps,ms=i&&Or(l.default,l.update)!=="none",cn(t,e,n),dn(e),i&&a!==null&&be&&(e.flags|=4),ms=o,be=r;break;case 21:break;case 7:r&512&&(Se||a===null||Lt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:cn(t,e,n),dn(e)}}function dn(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Wv(a)){n=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(Ab(r)){var o=r.stateNode;a===null?a=[o]:a.push(o)}if(Nb(r))break;r=r.return}var i=a;if(n==null)throw Error(z(160));switch(n.tag){case 27:var l=n.stateNode,s=wh(e);Kc(e,s,l,i);break;case 5:var u=n.stateNode;n.flags&32&&(xl(u,""),n.flags&=-33);var c=wh(e);Kc(e,c,u,i);break;case 3:case 4:var p=n.stateNode.containerInfo,d=wh(e);mf(e,d,p,i);break;default:throw Error(z(161))}}catch(h){Ae(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function c1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;c1(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Cl=!0,t.reset(),Cl=!1),e=e.sibling}}function Xi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)d1(t,e),t=t.sibling;else n1(t,!1)}function d1(e,t){var n=e.alternate;if(n===null)gf(e,!1);else switch(e.tag){case 3:if(wf=qa=!1,Ny(),Xi(t,e),!qa&&!Fc){if(e=Fa,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var r=e[a+1];$1(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),wf=!0}Fa=null;break;case 5:Xi(t,e);break;case 4:a=qa,qa=!1,Xi(t,e),qa&&(Fc=!0),qa=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?gf(e,!1):Xi(t,e));break;case 30:a=qa,r=Ny(),qa=!1,Xi(t,e),qa&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=Ar(o,i),i=Ar(n.memoizedProps,i);var l=Or(o.default,o.update);l==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,An=0,t=Cb(e,n,t,i,l,o,!0),An!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(wl(e,e.memoizedProps.onUpdate),Fa=r):r!==null&&(r.push.apply(r,Fa),Fa=r),qa=(e.flags&32)!==0?!0:a;break;default:Xi(t,e)}}function Ka(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)a1(e,t.alternate,t),t=t.sibling}function Zr(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:yo(4,n,n.return),Zr(n,a);break;case 1:Lt(n,n.return);var r=n.stateNode;typeof r.componentWillUnmount=="function"&&Qv(n,n.return,r),Zr(n,a);break;case 27:(a&2)!==0&&V1(n.stateNode,n.type,n.memoizedProps);case 5:Lt(n,n.return),n.tag!==5&&n.tag!==27||As(n),Zr(n,a);break;case 6:As(n);break;case 26:Lt(n,n.return),r=n.stateNode,n.memoizedState!==null||r===null||Se||r.parentNode.removeChild(r),Zr(n,a);break;case 22:n.memoizedState===null&&Zr(n,a);break;case 30:Lt(n,n.return),Zr(n,a);break;case 7:Lt(n,n.return);default:Zr(n,a)}e=e.sibling}}function Ma(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,r=e,o=t,i=o.flags,l=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:Ma(r,o,n),eu(4,o);break;case 1:if(Ma(r,o,n),a=o,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(c){Ae(a,a.return,c)}if(a=o,r=a.updateQueue,r!==null){var s=a.stateNode;try{var u=r.shared.hiddenCallbacks;if(u!==null)for(r.shared.hiddenCallbacks=null,r=0;r<u.length;r++)rv(u[r],s)}catch(c){Ae(a,a.return,c)}}l&&i&64&&Zv(o),Va(o,o.return);break;case 27:(n&2)!==0&&Pv(o);case 5:o.tag!==5&&o.tag!==27||Sy(o),Ma(r,o,n),l&&a===null&&i&4&&bf(o),Va(o,o.return);break;case 6:Sy(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||St||If(Ys(s.ownerDocument),o.type,s),Ma(r,o,n),l&&a===null&&i&4&&bf(o),Va(o,o.return);break;case 12:Ma(r,o,n);break;case 31:Ma(r,o,n),l&&i&4&&l1(r,o);break;case 13:Ma(r,o,n),l&&i&4&&s1(r,o);break;case 22:o.memoizedState===null&&Ma(r,o,n),Va(o,o.return);break;case 30:Ma(r,o,n),Va(o,o.return);break;case 7:Va(o,o.return);default:Ma(r,o,n)}t=t.sibling}}function Eb(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ps(n))}function Mb(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ps(e))}function ea(e,t,n,a){var r=(n&335544064)===n;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)p1(e,t,n,a),t=t.sibling;else r&&t1(t)}function p1(e,t,n,a){var r=(n&335544064)===n;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&vc(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:ea(e,t,n,a),o&2048&&eu(9,t);break;case 1:ea(e,t,n,a);break;case 3:ea(e,t,n,a),r&&wf&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&Ps(o)));break;case 12:if(o&2048){ea(e,t,n,a),o=t.stateNode;try{var i=t.memoizedProps,l=i.id,s=i.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(u){Ae(t,t.return,u)}}else ea(e,t,n,a);break;case 31:ea(e,t,n,a);break;case 13:ea(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,l=t.alternate,t.memoizedState!==null?(r&&l!==null&&l.memoizedState===null&&vc(l),i._visibility&2?ea(e,t,n,a):Cs(e,t)):(r&&l!==null&&l.memoizedState!==null&&vc(t),i._visibility&2?ea(e,t,n,a):(i._visibility|=2,Ki(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),o&2048&&Eb(l,t);break;case 24:ea(e,t,n,a),o&2048&&Mb(t.alternate,t);break;case 30:r&&(o=t.alternate,o!==null&&(tr(o.child,!0),tr(t.child,!0))),ea(e,t,n,a);break;default:ea(e,t,n,a)}}function Ki(e,t,n,a,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,l=n,s=a,u=i.flags;switch(i.tag){case 0:case 11:case 15:Ki(o,i,l,s,r),eu(8,i);break;case 23:break;case 22:var c=i.stateNode;i.memoizedState!==null?c._visibility&2?Ki(o,i,l,s,r):Cs(o,i):(c._visibility|=2,Ki(o,i,l,s,r)),r&&u&2048&&Eb(i.alternate,i);break;case 24:Ki(o,i,l,s,r),r&&u&2048&&Mb(i.alternate,i);break;default:Ki(o,i,l,s,r)}t=t.sibling}}function Cs(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,r=a.flags;switch(a.tag){case 22:Cs(n,a),r&2048&&Eb(a.alternate,a);break;case 24:Cs(n,a),r&2048&&Mb(a.alternate,a);break;default:Cs(n,a)}t=t.sibling}}var Vo=8192;function Xo(e,t,n){if(e.subtreeFlags&Vo)for(e=e.child;e!==null;)h1(e,t,n),e=e.sibling}function h1(e,t,n){switch(e.tag){case 26:Xo(e,t,n),e.flags&Vo&&(e.memoizedState!==null?g3(n,Ra,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Py(n,e)));break;case 5:Xo(e,t,n),e.flags&Vo&&(e=e.stateNode,(t&335544128)===t&&Py(n,e));break;case 3:case 4:var a=Ra;Ra=Ys(e.stateNode.containerInfo),Xo(e,t,n),Ra=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Vo,Vo=16777216,Xo(e,t,n),Vo=a):Xo(e,t,n));break;case 30:if((e.flags&Vo)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,In===null&&(In=new Map),In.set(a,r)}Xo(e,t,n);break;default:Xo(e,t,n)}}function f1(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function us(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Tt=a,m1(a,e)}f1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)b1(e),e=e.sibling}function b1(e){switch(e.tag){case 0:case 11:case 15:us(e),e.flags&2048&&yo(9,e,e.return);break;case 3:us(e);break;case 12:us(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,wc(e)):us(e);break;default:us(e)}}function wc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Tt=a,m1(a,e)}f1(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:yo(8,t,t.return),wc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,wc(t));break;default:wc(t)}e=e.sibling}}function m1(e,t){for(;Tt!==null;){var n=Tt;switch(n.tag){case 0:case 11:case 15:yo(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ps(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Tt=a;else e:for(n=e;Tt!==null;){a=Tt;var r=a.sibling,o=a.return;if(o1(a),a===n){Tt=null;break e}if(r!==null){r.return=o,Tt=r;break e}Tt=o}}}var f6={getCacheForType:function(e){var t=Ht(ut),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ht(ut).controller.signal}},b6=typeof WeakMap=="function"?WeakMap:Map,ye=0,Be=null,se=null,de=0,Te=0,Hn=null,no=!1,zl=!1,Rb=!1,Rr=0,et=0,vo=0,ei=0,Zc=0,jn=0,vl=0,Es=null,Nn=null,Tf=!1,gd=0,g1=0,Qc=1/0,Wc=null,po=null,Ke=0,Oa=null,si=null,er=0,Nf=0,Af=null,x1=null,hl=null,fl=null,bl=null,Ms=0,kc=null;function qn(){return(ye&2)!==0&&de!==0?de&-de:P.T!==null?Ob():k0()}function y1(){if(jn===0)if((de&536870912)===0||re){var e=Xu;Xu<<=1,(Xu&3932160)===0&&(Xu=262144),jn=e}else jn=536870912;return e=jt.current,e!==null&&(e.flags|=32),jn}function wl(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=I1(Ar(e.memoizedProps,n))),fl===null&&(fl=[]),fl.push(t.bind(null,a))}}function En(e,t,n){(e===Be&&(Te===2||Te===9)||e.cancelPendingCommit!==null)&&(kl(e,0),ao(e,de,jn,!1)),Zs(e,n),((ye&2)===0||e!==Be)&&(e===Be&&((ye&2)===0&&(ei|=n),et===4&&ao(e,de,jn,!1)),ar(e))}function v1(e,t,n){if((ye&6)!==0)throw Error(z(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Fs(e,t),r=a?x6(e,t):Sh(e,t,!0),o=a;do{if(r===0){zl&&!a&&ao(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!m6(n)){r=Sh(e,t,!1),o=!1;continue}if(r===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var l=e;r=Es;var s=l.current.memoizedState.isDehydrated;if(s&&(kl(l,i).flags|=256),i=Sh(l,i,!1),i!==2&&i!==6){if(Rb&&!s){l.errorRecoveryDisabledLanes|=o,ei|=o,r=4;break e}o=Nn,Nn=r,o!==null&&(Nn===null?Nn=o:Nn.push.apply(Nn,o))}r=i}if(o=!1,r!==2)continue}}if(r===1){kl(e,0),ao(e,t,0,!0);break}e:{switch(a=e,o=r,o){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ao(a,t,jn,!no);break e;case 2:Nn=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(r=gd+300-Yn(),10<r)){if(ao(a,t,jn,!no),ad(a,0,!0)!==0)break e;er=t,a.timeoutHandle=_b(Cy.bind(null,a,n,Nn,Wc,Tf,t,jn,ei,vl,no,o,"Throttled",-0,0),r);break e}Cy(a,n,Nn,Wc,Tf,t,jn,ei,vl,no,o,null,-0,0)}}break}while(!0);ar(e)}function Cy(e,t,n,a,r,o,i,l,s,u,c,p,d,h){e.timeoutHandle=-1;var f=t.subtreeFlags,x=(o&335544064)===o;if(p=null,(x||f&8192||(f&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qa},In=null,h1(t,o,p),x&&(f=p,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(f.count++,f.waitingForViewTransition=!0,f=Gs.bind(f),x.finished.then(f,f))),f=(o&62914560)===o?gd-Yn():(o&4194048)===o?g1-Yn():0,f=x3(p,f),f!==null)){er=o,e.cancelPendingCommit=f(My.bind(null,e,t,o,n,a,r,i,l,s,u,c,p,null,d,h)),ao(e,o,i,!u);return}My(e,t,o,n,a,r,i,l,s,u,c,p)}function m6(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var r=n[a],o=r.getSnapshot;r=r.value;try{if(!Kn(o(),r))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ao(e,t,n,a){t=g0(e,t),t&=~Zc,t&=~ei,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var r=t;0<r;){var o=31-Xn(r),i=1<<o;a[o]=-1,r&=~i}n!==0&&y0(e,n,t)}function xd(){return(ye&6)===0?(tu(0,!1),!1):!0}function Bb(){if(se!==null){if(Te===0)var e=se.return;else e=se,kr=hi=null,fb(e),cl=null,Ds=0,e=se;for(;e!==null;)Fv(e.alternate,e),e=e.return;se=null}}function kl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,$6(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),er=0,Bb(),Be=e,se=n=Sr(e.current,null),de=t,Te=0,Hn=null,no=!1,zl=Fs(e,t),Rb=!1,vl=jn=Zc=ei=vo=et=0,Nn=Es=null,Tf=!1,Rr=g0(e,t),sd(),n}function w1(e,t){ae=null,P.H=Gc,t===Bl||t===dd?(t=ey(),Te=3):t===ib?(t=ey(),Te=4):Te=t===kb?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Hn=t,se===null&&(et=1,Xc(e,oa(t,e.current)))}function k1(){var e=jt.current;return e===null?!0:(de&4194048)===de?Wt===null:(de&62914560)===de||(de&536870912)!==0?e===Wt:!1}function S1(){var e=P.H;return P.H=Gc,e===null?Gc:e}function T1(){var e=P.A;return P.A=f6,e}function Pc(){et=4,no||(de&4194048)!==de&&jt.current!==null||(zl=!0),(vo&134217727)===0&&(ei&134217727)===0||Be===null||ao(Be,de,jn,!1)}function Sh(e,t,n){var a=ye;ye|=2;var r=S1(),o=T1();(Be!==e||de!==t)&&(Wc=null,kl(e,t)),t=!1;var i=et;e:do try{if(Te!==0&&se!==null){var l=se,s=Hn;switch(Te){case 8:Bb(),i=6;break e;case 3:case 2:case 9:case 6:jt.current===null&&(t=!0);var u=Te;if(Te=0,Hn=null,ol(e,l,s,u),n&&zl){i=0;break e}break;default:u=Te,Te=0,Hn=null,ol(e,l,s,u)}}g6(),i=et;break}catch(c){w1(e,c)}while(!0);return t&&e.shellSuspendCounter++,kr=hi=null,ye=a,P.H=r,P.A=o,se===null&&(Be=null,de=0,sd()),i}function g6(){for(;se!==null;)N1(se)}function x6(e,t){var n=ye;ye|=2;var a=S1(),r=T1();Be!==e||de!==t?(Wc=null,Qc=Yn()+500,kl(e,t)):zl=Fs(e,t);e:do try{if(Te!==0&&se!==null){t=se;var o=Hn;t:switch(Te){case 1:Te=0,Hn=null,ol(e,t,o,1);break;case 2:case 9:if(Jx(o)){Te=0,Hn=null,Ey(t);break}t=function(){Te!==2&&Te!==9||Be!==e||(Te=7),ar(e)},o.then(t,t);break e;case 3:Te=7;break e;case 4:Te=5;break e;case 7:Jx(o)?(Te=0,Hn=null,Ey(t)):(Te=0,Hn=null,ol(e,t,o,7));break;case 5:var i=null;switch(se.tag){case 26:i=se.memoizedState;case 5:case 27:var l=se;if(i?Q1(i):l.stateNode.complete){Te=0,Hn=null;var s=l.sibling;if(s!==null)se=s;else{var u=l.return;u!==null?(se=u,yd(u)):se=null}break t}}Te=0,Hn=null,ol(e,t,o,5);break;case 6:Te=0,Hn=null,ol(e,t,o,6);break;case 8:Bb(),et=6;break e;default:throw Error(z(462))}}y6();break}catch(c){w1(e,c)}while(!0);return kr=hi=null,P.H=a,P.A=r,ye=n,se!==null?0:(Be=null,de=0,sd(),et)}function y6(){for(;se!==null&&!DA();)N1(se)}function N1(e){var t=Vv(e.alternate,e,Rr);e.memoizedProps=e.pendingProps,t===null?yd(e):se=t}function Ey(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=my(n,t,t.pendingProps,t.type,void 0,de);break;case 11:t=my(n,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:fb(t);var a=t;a===At&&(re?(Dc(a),a.tag===5&&a.stateNode!=null&&(De=a.stateNode)):(Dc(a),re=!0));default:Fv(n,t),t=se=Z0(t,Rr),t=Vv(n,t,Rr)}e.memoizedProps=e.pendingProps,t===null?yd(e):se=t}function ol(e,t,n,a){kr=hi=null,fb(t),cl=null,Ds=0;var r=t.return;try{if(i6(e,r,t,n,de)){et=1,Xc(e,oa(n,e.current)),se=null;return}}catch(o){if(r!==null)throw se=r,o;et=1,Xc(e,oa(n,e.current)),se=null;return}t.flags&32768?(re||a===1?e=!0:zl||(de&536870912)!==0?e=!1:(no=e=!0,(a===2||a===9||a===3||a===6)&&(a=jt.current,a!==null&&a.tag===13&&(a.flags|=16384))),A1(t,e)):yd(t)}function yd(e){var t=e;do{if((t.flags&32768)!==0){A1(t,no);return}e=t.return;var n=c6(t.alternate,t,Rr);if(n!==null){se=n;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);et===0&&(et=5)}function A1(e,t){do{var n=d6(e.alternate,e);if(n!==null){n.flags&=32767,se=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=n}while(e!==null);et=6,se=null}function My(e,t,n,a,r,o,i,l,s,u,c,p){e.cancelPendingCommit=null;do vd();while(Ke!==0);if((ye&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===Be&&(se=Be=null,de=0),si=t,Oa=e,er=n,Af=r,x1=a,v6(e,t,n,i,l,s,p)}}function v6(e,t,n,a,r,o,i){var l=t.lanes|t.childLanes;if(Nf=l,l|=eb,KA(e,n,l,a,r,o),fl=null,(n&335544064)===n?(bl=FC(e),a=10262):(bl=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,A6(Bc,function(){return Rf(),null})):(e.callbackNode=null,e.callbackPriority=0),Vc=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=P.T,P.T=null,r=ve.p,ve.p=2,o=ye,ye|=4;try{p6(e,t,n)}finally{ye=o,ve.p=r,P.T=a}}Ke=1,Vc?hl=X6(i,e.containerInfo,bl,Cf,Ef,k6,Mf,Rf,w6,null,null):(Cf(),Ef(),Mf())}function w6(e){if(Ke!==0){var t=Oa.onRecoverableError;t(e,{componentStack:null})}}function k6(){Ke===3&&(Ke=0,d1(si,Oa),Ke=4)}function Cf(){if(Ke===1){Ke=0;var e=Oa,t=si,n=er,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=P.T,P.T=null;var r=ve.p;ve.p=2;var o=ye;ye|=4;try{ms=Fc=!1,u1(t,e,n),n=_f;var i=j0(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(i!==l&&l&&l.ownerDocument&&I0(l.ownerDocument.documentElement,l)){if(s!==null&&Jf(l)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(c,l.value.length);else{var p=l.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var h=d.getSelection(),f=l.textContent.length,x=Math.min(s.start,f),v=s.end===void 0?x:Math.min(s.end,f);!h.extend&&x>v&&(i=v,v=x,x=i);var g=qx(l,x),m=qx(l,v);if(g&&m&&(h.rangeCount!==1||h.anchorNode!==g.node||h.anchorOffset!==g.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var b=p.createRange();b.setStart(g.node,g.offset),h.removeAllRanges(),x>v?(h.addRange(b),h.extend(m.node,m.offset)):(b.setEnd(m.node,m.offset),h.addRange(b))}}}}for(p=[],h=l;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var y=p[l];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Cl=!!zf,_f=zf=null}finally{ye=o,ve.p=r,P.T=a}}e.current=t,Ke=2}}function Ef(){if(Ke===2){Ke=0;var e=Oa,t=si,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=P.T,P.T=null;var a=ve.p;ve.p=2;var r=ye;ye|=4;try{a1(e,t.alternate,t)}finally{ye=r,ve.p=a,P.T=n}}Ke=3}}function Mf(){if(Ke===4||Ke===3){Ke=0;var e=hl;hl=null,HA();var t=Oa,n=si,a=er,r=x1,o=(a&335544064)===a?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?Ke=5:(Ke=0,si=Oa=null,C1(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(po=null),Vf(a),n=n.stateNode,Gn&&typeof Gn.onCommitFiberRoot=="function")try{Gn.onCommitFiberRoot(Vs,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=P.T,o=ve.p,ve.p=2,P.T=null;try{for(var i=t.onRecoverableError,l=0;l<r.length;l++){var s=r[l];i(s.value,{componentStack:s.stack})}}finally{P.T=n,ve.p=o}}if(r=fl,i=bl,bl=null,r!==null&&(fl=null,i===null&&(i=[]),e!==null))for(s=0;s<r.length;s++)n=(0,r[s])(i),n!==void 0&&e.finished.finally(n);(er&3)!==0&&vd(),ar(t),o=t.pendingLanes,(a&261930)!==0&&(o&42)!==0?t===kc?Ms++:(Ms=0,kc=t):(Ms=0,kc=null),tu(0,!1)}}function C1(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ps(t)))}function vd(){return hl!==null&&(hl.skipTransition(),hl=null),Cf(),Ef(),Mf(),Rf()}function Rf(){if(Ke!==5)return!1;var e=Oa,t=Nf;Nf=0;var n=Vf(er),a=P.T,r=ve.p;try{ve.p=32>n?32:n,P.T=null,n=Af,Af=null;var o=Oa,i=er;if(Ke=0,si=Oa=null,er=0,(ye&6)!==0)throw Error(z(331));var l=ye;if(ye|=4,b1(o.current),p1(o,o.current,i,n),ye=l,tu(0,!1),Gn&&typeof Gn.onPostCommitFiberRoot=="function")try{Gn.onPostCommitFiberRoot(Vs,o)}catch{}return!0}finally{ve.p=r,P.T=a,C1(e,t)}}function Ry(e,t,n){t=oa(n,t),t=uf(e.stateNode,t,2),e=so(e,t,2),e!==null&&(Zs(e,2),ar(e))}function Ae(e,t,n){if(e.tag===3)Ry(e,e,n);else for(;t!==null;){if(t.tag===3){Ry(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(po===null||!po.has(a))){e=oa(n,e),n=Yv(2),a=so(t,n,2),a!==null&&(Gv(n,a,t,e),Zs(a,2),ar(a));break}}t=t.return}}function Th(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new b6;var r=new Set;a.set(t,r)}else r=a.get(t),r===void 0&&(r=new Set,a.set(t,r));r.has(n)||(Rb=!0,r.add(n),e=S6.bind(null,e,t,n),t.then(e,e))}function S6(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Be===e&&(de&n)===n&&((et===4||et===3&&(de&62914560)===de&&300>Yn()-gd)&&(ye&2)===0?kl(e,0):Zc|=n,vl===de&&(vl=0)),ar(e)}function E1(e,t){t===0&&(t=x0()),e=pi(e,t),e!==null&&(Zs(e,t),ar(e))}function T6(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),E1(e,n)}function N6(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(z(314))}a!==null&&a.delete(t),E1(e,n)}function A6(e,t){return qf(e,t)}var Sl=null,Vi=null,Bf=!1,Jc=!1,Nh=!1,ro=0;function ar(e){e!==Vi&&e.next===null&&(Vi===null?Sl=Vi=e:Vi=Vi.next=e),Jc=!0,Bf||(Bf=!0,E6())}function tu(e,t){if(!Nh&&Jc){Nh=!0;do for(var n=!1,a=Sl;a!==null;){if(!t)if(e!==0){var r=a.pendingLanes;if(r===0)var o=0;else{var i=a.suspendedLanes,l=a.pingedLanes;o=(1<<31-Xn(42|e)+1)-1,o&=r&~(i&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,By(a,o))}else o=de,o=ad(a,a===Be?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||Fs(a,o)||(n=!0,By(a,o));a=a.next}while(n);Nh=!1}}function C6(){M1()}function M1(){Jc=Bf=!1;var e=0;ro!==0&&H6()&&(e=ro);for(var t=Yn(),n=null,a=Sl;a!==null;){var r=a.next,o=R1(a,t);o===0?(a.next=null,n===null?Sl=r:n.next=r,r===null&&(Vi=n)):(n=a,(e!==0||(o&3)!==0)&&(Jc=!0)),a=r}Ke!==0&&Ke!==5||tu(e,!1),ro!==0&&(ro=0)}function R1(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Xn(o),l=1<<i,s=r[i];s===-1?((l&n)===0||(l&a)!==0)&&(r[i]=qA(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}if(t=Be,n=de,n=ad(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Te===2||Te===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&ah(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Fs(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&ah(a),Vf(n)){case 2:case 8:n=b0;break;case 32:n=Bc;break;case 268435456:n=m0;break;default:n=Bc}return a=B1.bind(null,e),n=qf(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&ah(a),e.callbackPriority=2,e.callbackNode=null,2}function B1(e,t){if(Ke!==0&&Ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(vd()&&e.callbackNode!==n)return null;var a=de;return a=ad(e,e===Be?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(v1(e,a,t),R1(e,Yn()),e.callbackNode!=null&&e.callbackNode===n?B1.bind(null,e):null)}function By(e,t){if(vd())return null;v1(e,t,!0)}function E6(){U6(function(){(ye&6)!==0?qf(f0,C6):M1()})}function Ob(){if(ro===0){var e=ri;e===0&&(e=Gu,Gu<<=1,(Gu&261888)===0&&(Gu=256)),ro=e}return ro}function Oy(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:cc(e)}function M6(e,t,n,a,r){if(t==="submit"&&n&&n.stateNode===r){var o=Oy((r[Rn]||null).action),i=a.submitter;i&&(t=(t=i[Rn]||null)?Oy(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var l=new od("action","action",null,a,r);e.push({event:l,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ro!==0){var s=new FormData(r,i);lf(n,{pending:!0,data:s,method:r.method,action:o},null,s)}}else typeof o=="function"&&(l.preventDefault(),s=new FormData(r,i),lf(n,{pending:!0,data:s,method:r.method,action:o},o,s))},currentTarget:r}]})}}for(rc=0;rc<Zh.length;rc++)oc=Zh[rc],zy=oc.toLowerCase(),_y=oc[0].toUpperCase()+oc.slice(1),za(zy,"on"+_y);var oc,zy,_y,rc;za(G0,"onAnimationEnd");za(X0,"onAnimationIteration");za(q0,"onAnimationStart");za("dblclick","onDoubleClick");za("focusin","onFocus");za("focusout","onBlur");za(IC,"onTransitionRun");za(jC,"onTransitionStart");za(YC,"onTransitionCancel");za(K0,"onTransitionEnd");gl("onMouseEnter",["mouseout","mouseover"]);gl("onMouseLeave",["mouseout","mouseover"]);gl("onPointerEnter",["pointerout","pointerover"]);gl("onPointerLeave",["pointerout","pointerover"]);ci("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ci("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ci("onBeforeInput",["compositionend","keypress","textInput","paste"]);ci("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ci("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ci("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Us="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),R6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Us));function O1(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],r=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var i=a.length-1;0<=i;i--){var l=a[i],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=u;try{o(r)}catch(c){zc(c)}r.currentTarget=null,o=s}else for(i=0;i<a.length;i++){if(l=a[i],s=l.instance,u=l.currentTarget,l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=u;try{o(r)}catch(c){zc(c)}r.currentTarget=null,o=s}}}}function le(e,t){var n=t[Ex];n===void 0&&(n=t[Ex]=new Set);var a=e+"__bubble";n.has(a)||(z1(t,e,2,!1),n.add(a))}function Ah(e,t,n){var a=0;t&&(a|=4),z1(n,e,a,t)}var ic="_reactListening"+Math.random().toString(36).slice(2);function zb(e){if(!e[ic]){e[ic]=!0,T0.forEach(function(n){n!=="selectionchange"&&(R6.has(n)||Ah(n,!1,e),Ah(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ic]||(t[ic]=!0,Ah("selectionchange",!1,t))}}function z1(e,t,n,a){switch(aw(t)){case 2:var r=k3;break;case 8:r=S3;break;default:r=Ib}n=r.bind(null,t,n,e),r=void 0,!qh||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function Ch(e,t,n,a,r){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var l=a.stateNode.containerInfo;if(l===r)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===r)return;i=i.return}for(;l!==null;){if(i=Fo(l),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=o=i;continue e}l=l.parentNode}}a=a.return}O0(function(){var u=o,c=Zf(n),p=[];e:{var d=V0.get(e);if(d!==void 0){var h=od,f=e;switch(e){case"keypress":if(pc(n)===0)break e;case"keydown":case"keyup":h=mC;break;case"focusin":f="focus",h=uh;break;case"focusout":f="blur",h=uh;break;case"beforeblur":case"afterblur":h=uh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Dx;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=rC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=wC;break;case G0:case X0:case q0:h=lC;break;case K0:h=SC;break;case"scroll":case"scrollend":h=nC;break;case"wheel":h=NC;break;case"copy":case"cut":case"paste":h=uC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=$x;break;case"submit":h=yC;break;case"toggle":case"beforetoggle":h=CC}var x=(t&4)!==0,v=!x&&(e==="scroll"||e==="scrollend"),g=x?d!==null?d+"Capture":null:d;x=[];for(var m=u,b;m!==null;){var y=m;if(b=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||b===null||g===null||(y=Bs(m,g),y!=null&&x.push(Is(m,y,b))),v)break;m=m.return}0<x.length&&(d=new h(d,f,null,n,c),p.push({event:d,listeners:x}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",h&&n!==Xh&&(f=n.relatedTarget||n.fromElement)&&(Fo(f)||f[Ml]))break e;(d||h)&&(f=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,d?(h=n.relatedTarget||n.toElement,d=u,h=h?Fo(h):null,h!==null&&(v=Ks(h),x=h.tag,h!==v||x!==5&&x!==27&&x!==6)&&(h=null)):(d=null,h=u),d!==h&&(x=Dx,y="onMouseLeave",g="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(x=$x,y="onPointerLeave",g="onPointerEnter",m="pointer"),v=d==null?f:fs(d),b=h==null?f:fs(h),f=new x(y,m+"leave",d,n,c),f.target=v,f.relatedTarget=b,y=null,Fo(c)===u&&(x=new x(g,m+"enter",h,n,c),x.target=b,x.relatedTarget=v,y=x),v=y,x=d&&h?Oh(d,h,B6):null,d!==null&&Ly(p,f,d,x,!1),h!==null&&v!==null&&Ly(p,v,h,x,!0)))}e:{if(d=u?fs(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var w=Yx;else if(jx(d))if($0)w=HC;else{w=LC;var k=_C}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&Ff(u.elementType)&&(w=Yx):w=DC;if(w&&(w=w(e,u))){H0(p,w,n,c);break e}k&&k(e,d,u)}switch(k=u?fs(u):window,e){case"focusin":(jx(k)||k.contentEditable==="true")&&(Ji=k,Vh=u,ys=null);break;case"focusout":ys=Vh=Ji=null;break;case"mousedown":Fh=!0;break;case"contextmenu":case"mouseup":case"dragend":Fh=!1,Kx(p,n,c);break;case"selectionchange":if(UC)break;case"keydown":case"keyup":Kx(p,n,c)}var T;if(Pf)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Pi?L0(e,n)&&(O="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(O="onCompositionStart");O&&(_0&&n.locale!=="ko"&&(Pi||O!=="onCompositionStart"?O==="onCompositionEnd"&&Pi&&(T=z0()):(eo=c,Qf="value"in eo?eo.value:eo.textContent,Pi=!0)),k=ed(u,O),0<k.length&&(O=new Hx(O,e,null,n,c),p.push({event:O,listeners:k}),T?O.data=T:(T=D0(n),T!==null&&(O.data=T)))),(T=MC?RC(e,n):BC(e,n))&&(O=ed(u,"onBeforeInput"),0<O.length&&(k=new Hx("onBeforeInput","beforeinput",null,n,c),p.push({event:k,listeners:O}),k.data=T)),M6(p,e,u,n,c)}O1(p,t)})}function Is(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ed(e,t){for(var n=t+"Capture",a=[];e!==null;){var r=e,o=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||o===null||(r=Bs(e,n),r!=null&&a.unshift(Is(e,r,o)),r=Bs(e,t),r!=null&&a.push(Is(e,r,o))),e.tag===3)return a;e=e.return}return[]}function B6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ly(e,t,n,a,r){for(var o=t._reactName,i=[];n!==null&&n!==a;){var l=n,s=l.alternate,u=l.stateNode;if(l=l.tag,s!==null&&s===a)break;l!==5&&l!==26&&l!==27||u===null||(s=u,r?(u=Bs(n,o),u!=null&&i.unshift(Is(n,u,s))):r||(u=Bs(n,o),u!=null&&i.push(Is(n,u,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var O6=/\r\n?/g,z6=/\u0000|\uFFFD/g;function Dy(e){return(typeof e=="string"?e:""+e).replace(O6,`
`).replace(z6,"")}function _1(e,t){return t=Dy(t),Dy(e)===t}function Ne(e,t,n,a,r,o){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||xl(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&xl(e,""+a);else return;break;case"className":Ku(e,"class",a);break;case"tabIndex":Ku(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Ku(e,n,a);break;case"style":B0(e,a,o);return;case"data":if(t!=="object"){Ku(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=cc(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Ne(e,t,"name",r.name,r,null),Ne(e,t,"formEncType",r.formEncType,r,null),Ne(e,t,"formMethod",r.formMethod,r,null),Ne(e,t,"formTarget",r.formTarget,r,null)):(Ne(e,t,"encType",r.encType,r,null),Ne(e,t,"method",r.method,r,null),Ne(e,t,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=cc(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Qa);return;case"onScroll":a!=null&&le("scroll",e);return;case"onScrollEnd":a!=null&&le("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(r.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=cc(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":le("beforetoggle",e),le("toggle",e),uc(e,"popover",a);break;case"xlinkActuate":yr(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":yr(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":yr(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":yr(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":yr(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":yr(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":yr(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":yr(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":yr(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":uc(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=eC.get(n)||n,uc(e,n,a);else return}be=!0}function Of(e,t,n,a,r,o){switch(n){case"style":B0(e,a,o);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(r.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")xl(e,a);else if(typeof a=="number"||typeof a=="bigint")xl(e,""+a);else return;break;case"onScroll":a!=null&&le("scroll",e);return;case"onScrollEnd":a!=null&&le("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Qa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!N0.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(r=n.endsWith("Capture"),o=n.slice(2,r?n.length-7:void 0),t=e[Rn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,r),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,a,r);break e}be=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):uc(e,n,a)}return}be=!0}function It(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",e),le("load",e);var a=!1,r=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Ne(e,t,o,i,n,null)}}r&&Ne(e,t,"srcSet",n.srcSet,n,null),a&&Ne(e,t,"src",n.src,n,null);return;case"input":le("invalid",e);var l=o=i=r=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var c=n[a];if(c!=null)switch(a){case"name":r=c;break;case"type":i=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":o=c;break;case"defaultValue":l=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(z(137,t));break;default:Ne(e,t,a,c,n,null)}}E0(e,o,l,s,u,i,r,!1);return;case"select":le("invalid",e),a=i=o=null;for(r in n)if(n.hasOwnProperty(r)&&(l=n[r],l!=null))switch(r){case"value":o=l;break;case"defaultValue":i=l;break;case"multiple":a=l;default:Ne(e,t,r,l,n,null)}t=o,n=i,e.multiple=!!a,t!=null?ll(e,!!a,t,!1):n!=null&&ll(e,!!a,n,!0);return;case"textarea":le("invalid",e),o=r=a=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":a=l;break;case"defaultValue":r=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:Ne(e,t,i,l,n,null)}R0(e,a,r,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Ne(e,t,s,a,n,null));return;case"dialog":le("beforetoggle",e),le("toggle",e),le("cancel",e),le("close",e);break;case"iframe":case"object":le("load",e);break;case"video":case"audio":for(a=0;a<Us.length;a++)le(Us[a],e);break;case"image":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"embed":case"source":case"link":le("error",e),le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Ne(e,t,u,a,n,null)}return;default:if(Ff(t)){for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!==void 0&&Of(e,t,c,a,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(a=n[l],a!=null&&Ne(e,t,l,a,n,null))}var _6={};function L6(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,o=null,i=null,l=null,s=null,u=null,c=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=p;default:a.hasOwnProperty(h)||Ne(e,t,h,null,a,p)}}for(var d in a){var h=a[d];if(p=n[d],a.hasOwnProperty(d)&&(h!=null||p!=null))switch(d){case"type":h!==p&&(be=!0),o=h;break;case"name":h!==p&&(be=!0),r=h;break;case"checked":h!==p&&(be=!0),u=h;break;case"defaultChecked":h!==p&&(be=!0),c=h;break;case"value":h!==p&&(be=!0),i=h;break;case"defaultValue":h!==p&&(be=!0),l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(z(137,t));break;default:h!==p&&Ne(e,t,d,h,a,p)}}Gh(e,i,l,s,u,c,o,r);return;case"select":h=i=l=d=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":h=s;default:a.hasOwnProperty(o)||Ne(e,t,o,null,a,s)}for(r in a)if(o=a[r],s=n[r],a.hasOwnProperty(r)&&(o!=null||s!=null))switch(r){case"value":o!==s&&(be=!0),d=o;break;case"defaultValue":o!==s&&(be=!0),l=o;break;case"multiple":o!==s&&(be=!0),i=o;default:o!==s&&Ne(e,t,r,o,a,s)}t=l,n=i,a=h,d!=null?ll(e,!!n,d,!1):!!a!=!!n&&(t!=null?ll(e,!!n,t,!0):ll(e,!!n,n?[]:"",!1));return;case"textarea":h=d=null;for(l in n)if(r=n[l],n.hasOwnProperty(l)&&r!=null&&!a.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Ne(e,t,l,null,a,r)}for(i in a)if(r=a[i],o=n[i],a.hasOwnProperty(i)&&(r!=null||o!=null))switch(i){case"value":r!==o&&(be=!0),d=r;break;case"defaultValue":r!==o&&(be=!0),h=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(z(91));break;default:r!==o&&Ne(e,t,i,r,a,o)}M0(e,d,h);return;case"option":for(var f in n)d=n[f],n.hasOwnProperty(f)&&d!=null&&!a.hasOwnProperty(f)&&(f==="selected"?e.selected=!1:Ne(e,t,f,null,a,d));for(s in a)d=a[s],h=n[s],a.hasOwnProperty(s)&&d!==h&&(d!=null||h!=null)&&(s==="selected"?(d!==h&&(be=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol"):Ne(e,t,s,d,a,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)d=n[x],n.hasOwnProperty(x)&&d!=null&&!a.hasOwnProperty(x)&&Ne(e,t,x,null,a,d);for(u in a)if(d=a[u],h=n[u],a.hasOwnProperty(u)&&d!==h&&(d!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(z(137,t));break;default:Ne(e,t,u,d,a,h)}return;default:if(Ff(t)){for(var v in n)d=n[v],n.hasOwnProperty(v)&&d!==void 0&&!a.hasOwnProperty(v)&&Of(e,t,v,void 0,a,d);for(c in a)d=a[c],h=n[c],!a.hasOwnProperty(c)||d===h||d===void 0&&h===void 0||Of(e,t,c,d,a,h);return}}for(var g in n)d=n[g],n.hasOwnProperty(g)&&d!=null&&!a.hasOwnProperty(g)&&Ne(e,t,g,null,a,d);for(p in a)d=a[p],h=n[p],!a.hasOwnProperty(p)||d===h||d==null&&h==null||Ne(e,t,p,d,a,h)}function Hy(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function D6(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var r=n[a],o=r.transferSize,i=r.initiatorType,l=r.duration;if(o&&l&&Hy(i)){for(i=0,l=r.responseEnd,a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>l)break;var c=s.transferSize,p=s.initiatorType;c&&Hy(p)&&(s=s.responseEnd,i+=c*(s<l?1:(l-u)/(s-u)))}if(--a,t+=8*(o+i)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var zf=null,_f=null;function js(e){return e.nodeType===9?e:e.ownerDocument}function $y(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function L1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function D1(e,t,n,a){return n=js(n).createElement(e),n[Dt]=a,n[Rn]=t,It(n,e,t),Nt(n),n}function Lf(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Eh=null;function H6(){var e=window.event;return e&&e.type==="popstate"?e===Eh?!1:(Eh=e,!0):(Eh=null,!1)}var _b=typeof setTimeout=="function"?setTimeout:void 0,$6=typeof clearTimeout=="function"?clearTimeout:void 0,Uy=typeof Promise=="function"?Promise:void 0,Iy=typeof requestAnimationFrame=="function"?requestAnimationFrame:_b,U6=typeof queueMicrotask=="function"?queueMicrotask:typeof Uy<"u"?function(e){return Uy.resolve(null).then(e).catch(I6)}:_b;function I6(e){setTimeout(function(){throw e})}function ko(e){return e==="head"}function jy(e,t){var n=t,a=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(r),El(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Rh(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Rh(n);for(var o=n.firstChild;o;){var i=o.nextSibling,l=o.nodeName;o[Qs]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&Rh(e.ownerDocument.body);n=r}while(n);El(t)}function Yy(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function H1(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var r=a=0;r<t.length;r++){var o=t[r];0<o.width&&0<o.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function $1(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function U1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Df(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return U1(t,n,e)}function j6(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return U1(t,n,e)}function Y6(e){return e.documentElement.clientHeight}function G6(e){this.addEventListener("load",e),this.addEventListener("error",e)}function X6(e,t,n,a,r,o,i,l,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var d=u.defaultView,h=d.navigation&&d.navigation.transition,f=u.fonts.status;a();var x=[];if(f==="loaded"&&(Y6(u),u.fonts.status==="loading"&&x.push(u.fonts.ready)),f=x.length,e!==null)for(var v=e.suspenseyImages,g=0,m=0;m<v.length;m++){var b=v[m];if(!b.complete){var y=b.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<d.innerHeight&&y.left<d.innerWidth){if(g+=W1(b),g>Nc){x.length=f;break}b=new Promise(G6.bind(b)),x.push(b)}}}if(0<x.length)return d=Promise.race([Promise.all(x),new Promise(function(w){return setTimeout(w,500)})]).then(r,r),(h?Promise.allSettled([h.finished,d]):d).then(o,o);if(r(),h)return h.finished.then(o,o);o()},types:n});u.__reactViewTransition=c;var p=[];return c.ready.then(function(){for(var d=u.documentElement.getAnimations({subtree:!0}),h=0;h<d.length;h++){var f=d[h],x=f.effect,v=x.pseudoElement;if(v!=null&&v.startsWith("::view-transition")){p.push(f),f=x.getKeyframes();for(var g=v=void 0,m=!0,b=0;b<f.length;b++){var y=f[b],w=y.width;if(v===void 0)v=w;else if(v!==w){m=!1;break}if(w=y.height,g===void 0)g=w;else if(g!==w){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&v!==void 0&&g!==void 0&&(x.setKeyframes(f),m=getComputedStyle(x.target,x.pseudoElement),m.width!==v||m.height!==g)&&(m=f[0],m.width=v,m.height=g,m=f[f.length-1],m.width=v,m.height=g,x.setKeyframes(f))}}i()},function(d){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&s(d)}finally{a(),r(),i()}}),c.finished.finally(function(){for(var d=0;d<p.length;d++)p[d].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),l()}),c}catch{return a(),r(),i(),null}}function Zo(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Zo.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Oe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Zo.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],r=0;r<n.length;r++){var o=n[r].effect;o!==null&&o.target===e&&o.pseudoElement===t&&a.push(n[r])}return a};Zo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function I1(e){return{name:e,group:new Zo("group",e),imagePair:new Zo("image-pair",e),old:new Zo("old",e),new:new Zo("new",e)}}function Vn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Vn.prototype.addEventListener=function(e,t,n){var a=null,r=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(j1(o,e,t,n)===-1){var i=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(r=i.removeEventListener.bind(i,e,t,n),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Tl(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:r}),Mn(this._fragmentFiber.child,!1,q6,e,l,a)}this._eventListeners=o}};function q6(e,t,n,a){return gt(e).addEventListener(t,n,a),!1}Vn.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=j1(a,e,t,n),t!==-1)){var r=a[t];n=r.attachedListener;var o=r.cleanup;r=Tl(r.optionsOrUseCapture),Mn(this._fragmentFiber.child,!1,K6,e,n,r),a.splice(t,1),o!==null&&o()}};function K6(e,t,n,a){return gt(e).removeEventListener(t,n,a),!1}function Tl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Gy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function j1(e,t,n,a){if(e.length===0)return-1;a=Gy(a);for(var r=0;r<e.length;r++){var o=e[r];if(o.type===t&&o.listener===n&&Gy(o.optionsOrUseCapture)===a)return r}return-1}Vn.prototype.dispatchEvent=function(e){var t=ui(this._fragmentFiber);if(t===null)return!0;t=gt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var r=0;r<n.length;r++){var o=n[r];a.addEventListener(o.type,o.attachedListener,Tl(o.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(r=0;r<n.length;r++)o=n[r],a.removeEventListener(o.type,o.attachedListener,Tl(o.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Vn.prototype.focus=function(e){Mn(this._fragmentFiber.child,!0,Y1,e,void 0,void 0)};function Y1(e,t){return e.tag===6?!1:(e=gt(e),r3(e,t))}Vn.prototype.focusLast=function(e){var t=[];Mn(this._fragmentFiber.child,!0,Lb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Y1(t[n],e);n--);};function Lb(e,t){return t.push(e),!1}Vn.prototype.blur=function(){var e=ui(this._fragmentFiber);e!==null&&(e=gt(e),e=js(e).activeElement,e!==null&&Mn(this._fragmentFiber.child,!1,V6,e,void 0,void 0))};function V6(e,t){return e.tag===6?!1:(e=gt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Vn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Mn(this._fragmentFiber.child,!1,F6,e,void 0,void 0)};function F6(e,t){return e.tag===6||(e=gt(e),t.observe(e)),!1}Vn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Mn(this._fragmentFiber.child,!1,Z6,e,void 0,void 0);for(var n=t=0;n<Ba.length;n++){var a=Ba[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Ba[t++]=a}Ba.length=t}};function Z6(e,t){return e.tag===6||(e=gt(e),t.unobserve(e)),!1}var Ba=[],Mh=!1;function Q6(e,t,n){Ba.push({fragmentInstance:e,observer:t,instance:n}),Mh||(Mh=!0,o3(function(){Mh=!1;var a=Ba;Ba=[];for(var r=0;r<a.length;r++){var o=a[r];o.observer.unobserve(o.instance)}}))}Vn.prototype.getClientRects=function(){var e=[];return Mn(this._fragmentFiber.child,!1,W6,e,void 0,void 0),e};function W6(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=gt(e),t.push.apply(t,e.getClientRects());return!1}Vn.prototype.getRootNode=function(e){var t=ui(this._fragmentFiber);return t===null?this:gt(t).getRootNode(e)};Vn.prototype.compareDocumentPosition=function(e){var t=ui(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Mn(this._fragmentFiber.child,!1,Lb,n,void 0,void 0);var a=gt(t);if(n.length===0){if(n=a,kx(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var r=a=n.compareDocumentPosition(e);return n===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=c0(t)[1],n===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=gt(n).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=gt(n[0]),r=gt(n[n.length-1]);var o=kx(this._fragmentFiber)?t.parentElement:a;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),l=r.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=a&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||o&&r===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!o&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||P6(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function P6(e,t,n,a,r){var o=Fo(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=r.ownerDocument,r===o||r===o.documentElement||r===o.body;e:{for(o=t,t=ui(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=Oh(n,o,Sx),t===null?t=!1:(Mn(t,!0,EA,o,n),o=Fi,Fi=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===a)&&(t=Oh(a,o,Sx),t===null?t=!1:(Mn(t,!0,MA,o,a),o=Fi,Bh=Fi=null,t=o!==null)),t):!1}function Xy(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Vn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];Mn(this._fragmentFiber.child,!1,Lb,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=c0(this._fragmentFiber);if(a=n?a[1]||a[0]||ui(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=gt(a),Xy(e,n);return}if(a=gt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var r=t[a];r.tag===6?(r=gt(r),Xy(r,n)):gt(r).scrollIntoView(e),a+=n?-1:1}};function J6(e,t){return e=gt(e),G1(e,t),!1}function G1(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function X1(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];e.addEventListener(r.type,r.attachedListener,Tl(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,l=0;l<Ba.length;l++){var s=Ba[l];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(Ba[i++]=s)}Ba.length=i,o.observe(e)}),G1(e,t))}function e3(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];e.removeEventListener(r.type,r.attachedListener,Tl(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?Q6(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Hf(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Hf(n),rd(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function t3(e,t,n,a){for(;e.nodeType===1;){var r=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Qs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=la(e.nextSibling),e===null)break}return null}function n3(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=la(e.nextSibling),e===null))return null;return e}function q1(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=la(e.nextSibling),e===null))return null;return e}function $f(e){return e.data==="$?"||e.data==="$~"}function Db(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function a3(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function la(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Uf=null;function qy(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return la(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Ky(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function r3(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function o3(e){Iy(function(){Iy(function(t){return e(t)})})}function K1(e,t,n){switch(t=js(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function V1(e,t,n){for(var a in n){var r=n[a];n.hasOwnProperty(a)&&r!=null&&Ne(e,t,a,null,_6,r)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Qa&&(e.onclick=null),rd(e)}function Rh(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);rd(e)}var sa=new Map,Vy=new Set;function Ys(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var zr=ve.d;ve.d={f:i3,r:l3,D:s3,C:u3,L:c3,m:d3,X:h3,S:p3,M:f3};function i3(){var e=zr.f(),t=xd();return e||t}function l3(e){var t=Rl(e);t!==null&&t.tag===5&&t.type==="form"?Bv(t):zr.r(e)}var _l=typeof document>"u"?null:document;function F1(e,t,n){var a=_l;if(a&&typeof t=="string"&&t){var r=ra(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof n=="string"&&(r+='[crossorigin="'+n+'"]'),Vy.has(r)||(Vy.add(r),e={rel:e,crossOrigin:n,href:t},a.querySelector(r)===null&&(t=a.createElement("link"),It(t,"link",e),Nt(t),a.head.appendChild(t)))}}function s3(e){zr.D(e),F1("dns-prefetch",e,null)}function u3(e,t){zr.C(e,t),F1("preconnect",e,t)}function c3(e,t,n){zr.L(e,t,n);var a=_l;if(a&&e&&t){var r='link[rel="preload"][as="'+ra(t)+'"]';t==="image"&&n&&n.imageSrcSet?(r+='[imagesrcset="'+ra(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(r+='[imagesizes="'+ra(n.imageSizes)+'"]')):r+='[href="'+ra(e)+'"]';var o=r;switch(t){case"style":o=Nl(e);break;case"script":o=Ll(e)}if(!(sa.has(o)||(e=Oe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),sa.set(o,e),a.querySelector(r)!==null||t==="style"&&a.querySelector(nu(o))||t==="script"&&a.querySelector(au(o))))){var i=a.createElement("link");It(i,"link",e),t==="style"&&(i[Oc]=!0,i.onload=i.onerror=function(){S0(i)}),Nt(i),a.head.appendChild(i)}}}function d3(e,t){zr.m(e,t);var n=_l;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+ra(a)+'"][href="'+ra(e)+'"]',o=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Ll(e)}if(!sa.has(o)&&(e=Oe({rel:"modulepreload",href:e},t),sa.set(o,e),n.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(au(o)))return}a=n.createElement("link"),It(a,"link",e),Nt(a),n.head.appendChild(a)}}}function p3(e,t,n){zr.S(e,t,n);var a=_l;if(a&&e){var r=il(a).hoistableStyles,o=Nl(e);t=t||"default";var i=r.get(o);if(!i){var l={loading:0,preload:null};if(i=a.querySelector(nu(o)))l.loading=5;else{e=Oe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=sa.get(o))&&Hb(e,n);var s=i=a.createElement("link");Nt(s),It(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Sc(i,t,a)}i={type:"stylesheet",instance:i,count:1,state:l},r.set(o,i)}}}function h3(e,t){zr.X(e,t);var n=_l;if(n&&e){var a=il(n).hoistableScripts,r=Ll(e),o=a.get(r);o||(o=n.querySelector(au(r)),o||(e=Oe({src:e,async:!0},t),(t=sa.get(r))&&$b(e,t),o=n.createElement("script"),Nt(o),It(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(r,o))}}function f3(e,t){zr.M(e,t);var n=_l;if(n&&e){var a=il(n).hoistableScripts,r=Ll(e),o=a.get(r);o||(o=n.querySelector(au(r)),o||(e=Oe({src:e,async:!0,type:"module"},t),(t=sa.get(r))&&$b(e,t),o=n.createElement("script"),Nt(o),It(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(r,o))}}function Fy(e,t,n,a){var r=(r=oo.current)?Ys(r):null;if(!r)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Nl(n.href),t=il(r).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Nl(n.href);var o=il(r).hoistableStyles,i=o.get(e);if(i||(r=r.ownerDocument||r,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=r.querySelector(nu(e)))?o._p||(i.instance=o,i.state.loading=5):(o=sa.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},sa.set(e,o)),b3(r,e,o,i.state))),t&&a===null)throw Error(z(528,""));return i}if(t&&a!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ll(n),t=il(r).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function Nl(e){return'href="'+ra(e)+'"'}function nu(e){return'link[rel="stylesheet"]['+e+"]"}function Z1(e){return Oe({},e,{"data-precedence":e.precedence,precedence:null})}function b3(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Oc]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Oc]=!0,t.onload=t.onerror=S0.bind(null,t),It(t,"link",n),Nt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Ll(e){return'[src="'+ra(e)+'"]'}function au(e){return"script[async]"+e}function Zy(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+ra(n.href)+'"]');if(a)return t.instance=a,Nt(a),a;var r=Oe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Nt(a),It(a,"style",r),Sc(a,n.precedence,e),t.instance=a;case"stylesheet":r=Nl(n.href);var o=e.querySelector(nu(r));if(o)return t.state.loading|=4,t.instance=o,Nt(o),o;a=Z1(n),(r=sa.get(r))&&Hb(a,r),o=(e.ownerDocument||e).createElement("link"),Nt(o);var i=o;return i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),It(o,"link",a),t.state.loading|=4,Sc(o,n.precedence,e),t.instance=o;case"script":return o=Ll(n.src),(r=e.querySelector(au(o)))?(t.instance=r,Nt(r),r):(a=n,(r=sa.get(o))&&(a=Oe({},n),$b(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Nt(r),It(r,"link",a),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Sc(a,n.precedence,e));return t.instance}function Sc(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,o=r,i=0;i<a.length;i++){var l=a[i];if(l.dataset.precedence===t)o=l;else if(o!==r)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hb(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function $b(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Tc=null;function Qy(e,t,n){if(Tc===null){var a=new Map,r=Tc=new Map;r.set(n,a)}else r=Tc,a=r.get(n),a||(a=new Map,r.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),r=0;r<n.length;r++){var o=n[r];if(!(o[Qs]||o[Dt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var l=a.get(i);l?l.push(o):a.set(i,[o])}}return a}function If(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function m3(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Wy(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Q1(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function W1(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Py(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=W1(t),e.suspenseyImages.push(t)),e=y3.bind(e),t.decode().then(e,e))}function g3(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var r=Nl(a.href),o=t.querySelector(nu(r));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Gs.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,Nt(o);return}o=t.ownerDocument||t,a=Z1(a),(r=sa.get(r))&&Hb(a,r),o=o.createElement("link"),Nt(o);var i=o;i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),It(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Gs.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Nc=0;function x3(e,t){return e.stylesheets&&e.count===0&&Ac(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&Ac(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Nc===0&&(Nc=62500*D6());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ac(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Nc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function P1(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Ac(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Gs(){this.count--,P1(this)}function y3(){this.imgCount--,P1(this)}var td=null;function Ac(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,td=new Map,t.forEach(v3,e),td=null,Gs.call(e))}function v3(e,t){if(!(t.state.loading&4)){var n=td.get(e);if(n)var a=n.get(null);else{n=new Map,td.set(e,n);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<r.length;o++){var i=r[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),a=i)}a&&n.set(null,a)}r=t.instance,i=r.getAttribute("data-precedence"),o=n.get(i)||a,o===a&&n.set(null,r),n.set(i,r),this.count++,a=Gs.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),o?o.parentNode.insertBefore(r,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var Al={$$typeof:Za,Provider:null,Consumer:null,_currentValue:Qo,_currentValue2:Qo,_threadCount:0};function w3(e,t,n,a,r,o,i,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rh(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rh(0),this.hiddenUpdates=rh(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function J1(e,t,n,a,r,o,i,l,s,u,c,p){return e=new w3(e,t,n,i,s,u,c,p,l),t=1,o===!0&&(t|=24),o=Cn(3,null,null,t),e.current=o,o.stateNode=e,t=rb(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},lb(o),e}function ew(e){return e?(e=nl,e):nl}function tw(e,t,n,a,r,o){r=ew(r),a.context===null?a.context=r:a.pendingContext=r,a=lo(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=so(e,a,t),n!==null&&(En(n,e,t),ws(n,e,t))}function Jy(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ub(e,t){Jy(e,t),(e=e.alternate)&&Jy(e,t)}function nw(e){if(e.tag===13||e.tag===31){var t=pi(e,67108864);t!==null&&En(t,e,67108864),Ub(e,67108864)}}function e0(e){if(e.tag===13||e.tag===31){var t=qn();t=Kf(t);var n=pi(e,t);n!==null&&En(n,e,t),Ub(e,t)}}var Cl=!0;function k3(e,t,n,a){var r=P.T;P.T=null;var o=ve.p;try{ve.p=2,Ib(e,t,n,a)}finally{ve.p=o,P.T=r}}function S3(e,t,n,a){var r=P.T;P.T=null;var o=ve.p;try{ve.p=8,Ib(e,t,n,a)}finally{ve.p=o,P.T=r}}function Ib(e,t,n,a){if(Cl){var r=jf(a);if(r===null)Ch(e,t,a,nd,n),t0(e,a);else if(N3(r,e,t,n,a))a.stopPropagation();else if(t0(e,a),t&4&&-1<T3.indexOf(e)){for(;r!==null;){var o=Rl(r);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=qo(o.pendingLanes);if(i!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;i;){var s=1<<31-Xn(i);l.entanglements[1]|=s,i&=~s}ar(o),(ye&6)===0&&(Qc=Yn()+500,tu(0,!1))}}break;case 31:case 13:l=pi(o,2),l!==null&&En(l,o,2),xd(),Ub(o,2)}if(o=jf(a),o===null&&Ch(e,t,a,nd,n),o===r)break;r=o}r!==null&&a.stopPropagation()}else Ch(e,t,a,null,n)}}function jf(e){return e=Zf(e),jb(e)}var nd=null;function jb(e){if(nd=null,e=Fo(e),e!==null){var t=Ks(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=l0(t),e!==null)return e;e=null}else if(n===31){if(e=s0(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return nd=e,null}function aw(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch($A()){case f0:return 2;case b0:return 8;case Bc:case UA:return 32;case m0:return 268435456;default:return 32}default:return 32}}var Yf=!1,ho=null,fo=null,bo=null,Xs=new Map,qs=new Map,Pr=[],T3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function t0(e,t){switch(e){case"focusin":case"focusout":ho=null;break;case"dragenter":case"dragleave":fo=null;break;case"mouseover":case"mouseout":bo=null;break;case"pointerover":case"pointerout":Xs.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":qs.delete(t.pointerId)}}function cs(e,t,n,a,r,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[r]},t!==null&&(t=Rl(t),t!==null&&nw(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function N3(e,t,n,a,r){switch(t){case"focusin":return ho=cs(ho,e,t,n,a,r),!0;case"dragenter":return fo=cs(fo,e,t,n,a,r),!0;case"mouseover":return bo=cs(bo,e,t,n,a,r),!0;case"pointerover":var o=r.pointerId;return Xs.set(o,cs(Xs.get(o)||null,e,t,n,a,r)),!0;case"gotpointercapture":return o=r.pointerId,qs.set(o,cs(qs.get(o)||null,e,t,n,a,r)),!0}return!1}function rw(e){var t=Fo(e.target);if(t!==null){var n=Ks(t);if(n!==null){if(t=n.tag,t===13){if(t=l0(n),t!==null){e.blockedOn=t,Cx(e.priority,function(){e0(n)});return}}else if(t===31){if(t=s0(n),t!==null){e.blockedOn=t,Cx(e.priority,function(){e0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Cc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=jf(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Xh=a,n.target.dispatchEvent(a),Xh=null}else return t=Rl(n),t!==null&&nw(t),e.blockedOn=n,!1;t.shift()}return!0}function n0(e,t,n){Cc(e)&&n.delete(t)}function A3(){Yf=!1,ho!==null&&Cc(ho)&&(ho=null),fo!==null&&Cc(fo)&&(fo=null),bo!==null&&Cc(bo)&&(bo=null),Xs.forEach(n0),qs.forEach(n0)}function lc(e,t){e.blockedOn===t&&(e.blockedOn=null,Yf||(Yf=!0,xt.unstable_scheduleCallback(xt.unstable_NormalPriority,A3)))}var sc=null;function a0(e){sc!==e&&(sc=e,xt.unstable_scheduleCallback(xt.unstable_NormalPriority,function(){sc===e&&(sc=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],r=e[t+2];if(typeof a!="function"){if(jb(a||n)===null)continue;break}var o=Rl(n);o!==null&&(e.splice(t,3),t-=3,lf(o,{pending:!0,data:r,method:n.method,action:a},a,r))}}))}function El(e){function t(s){return lc(s,e)}ho!==null&&lc(ho,e),fo!==null&&lc(fo,e),bo!==null&&lc(bo,e),Xs.forEach(t),qs.forEach(t);for(var n=0;n<Pr.length;n++){var a=Pr[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Pr.length&&(n=Pr[0],n.blockedOn===null);)rw(n),n.blockedOn===null&&Pr.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var r=n[a],o=n[a+1],i=r[Rn]||null;if(typeof o=="function")i||a0(n);else if(i){var l=null;if(o&&o.hasAttribute("formAction")){if(r=o,i=o[Rn]||null)l=i.formAction;else if(jb(r)!==null)continue}else l=i.action;typeof l=="function"?n[a+1]=l:(n.splice(a,3),a-=3),a0(n)}}}function ow(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return r=i})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function Yb(e){this._internalRoot=e}wd.prototype.render=Yb.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,a=qn();tw(n,a,e,t,null,null)};wd.prototype.unmount=Yb.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;tw(e.current,2,null,e,null,null),xd(),t[Ml]=null}};function wd(e){this._internalRoot=e}wd.prototype.unstable_scheduleHydration=function(e){if(e){var t=k0();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Pr.length&&t!==0&&t<Pr[n].priority;n++);Pr.splice(n,0,e),n===0&&rw(e)}};var r0=o0.version;if(r0!=="19.3.1")throw Error(z(527,r0,"19.3.1"));ve.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=CA(t),e=e!==null?u0(e):null,e=e===null?null:e.stateNode,e};var C3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ds=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ds.isDisabled&&ds.supportsFiber))try{Vs=ds.inject(C3),Gn=ds}catch{}var ds;kd.createRoot=function(e,t){if(!i0(e))throw Error(z(299));var n=!1,a="",r=Uv,o=Iv,i=jv;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=J1(e,1,!1,null,null,n,a,null,r,o,i,ow),e[Ml]=t.current,zb(e),new Yb(t)};kd.hydrateRoot=function(e,t,n){if(!i0(e))throw Error(z(299));var a=!1,r="",o=Uv,i=Iv,l=jv,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=J1(e,1,!0,t,n??null,a,r,s,o,i,l,ow),t.context=ew(null),n=t.current,a=qn(),a=Kf(a),r=lo(a),r.callback=null,so(n,r,a),n=a,t.current.lanes=n,Zs(t,n),ar(t),e[Ml]=t.current,zb(e),new wd(t)};kd.version="19.3.1"});var uw=Ya((pL,sw)=>{"use strict";function lw(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lw)}catch(e){console.error(e)}}lw(),sw.exports=iw()});var ok=Ya(Sd=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v5=Symbol.for("react.transitional.element"),w5=Symbol.for("react.fragment");function rk(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var r in t)r!=="key"&&(n[r]=t[r])}else n=t;return t=n.ref,{$$typeof:v5,type:e,key:a,ref:t!==void 0?t:null,props:n}}Sd.Fragment=w5;Sd.jsx=rk;Sd.jsxs=rk});var N=Ya((FD,ik)=>{"use strict";ik.exports=ok()});var Ig=S(I(),1),Q4=S(uw(),1);var cw=`/* Hermes GenUI: every class starts with hb- so nothing leaks into the app.
   Colours come from Hermes's own theme variables, so blocks follow the active theme (built in or installed) and light
   and dark mode. A theme only gives Hermes a few seed colours; Hermes mixes them into its --ui-* variables, and its own
   buttons, lines and cards use those. Blocks read the same variables, so they match any theme without knowing its
   name. Each one keeps a fallback, for older hosts and pages drawn outside Hermes. */
/* Type follows the chat. Hermes Desktop keeps a reply's text size in --conversation-text-font-size (14px at 100%,
   times the reader's text-size setting), and --hb-px is one pixel of it. Every size in the blocks is written
   calc(N * var(--hb-px, 1px)), so a board at 150% is the board at 100% made 1.5x, its tables and paragraphs too.
   Where the variable is missing (hermes dashboard, a page, anything drawn outside a board) N px is exactly what
   always shipped. The unit never drops below 1px: smaller chat text (compact density, a text size under 100%)
   leaves a board at the size it always drew, bigger text still grows it. The host draws three pieces beside a board
   rather than inside it, the drawing note, the living row and the send note, so they carry the unit too. Measured
   in real Chrome by tests/test_text_scale_chrome.py. */
.hb-blocks, .hb-tag, .hb-state, .hb-live, .hb-send-note { --hb-px: max(1px, calc(var(--conversation-text-font-size, 14px) / 14)); }
.hb-blocks {
  --hb-ink: var(--foreground, #1f2328);
  --hb-ink-2: var(--ui-text-secondary, color-mix(in srgb, var(--hb-ink) 80%, transparent));
  --hb-muted: var(--ui-text-tertiary, color-mix(in srgb, var(--hb-ink) 55%, transparent));
  --hb-line: var(--ui-stroke-tertiary, color-mix(in srgb, var(--hb-ink) 10%, transparent));
  --hb-card: var(--ui-bg-card, color-mix(in srgb, var(--hb-ink) 3%, transparent));
  --hb-well: var(--ui-bg-quaternary, color-mix(in srgb, var(--hb-ink) 6%, transparent));
  /* The theme's accent: Hermes's own controls use --ui-accent. Some themes keep a pale "primary" for text on dark
     chrome (Midnight, Ember, Mono, Slate), so the primary is only the fallback. */
  --hb-accent: var(--ui-accent, var(--theme-primary, #2f6fed));
  --hb-accent-soft: color-mix(in srgb, var(--hb-accent) 13%, transparent);
  --hb-accent-ink: color-mix(in srgb, var(--hb-accent) 85%, var(--hb-ink));
  /* Text on a solid accent fill: Hermes picks black or white to read on the theme's accent; white only as a fallback. */
  --hb-on-accent: var(--dt-midground-foreground, #fff);
  --hb-good: var(--ui-success, #1a7f37);
  --hb-warn: #c2410c;
  /* A red for a value in a bad band (a load over its limit): the theme's destructive colour. */
  --hb-bad: var(--ui-danger, var(--dt-destructive, #b42318));
  /* The page behind the blocks, for the few marks that must hide what's under them (a progress checkpoint). */
  --hb-surface: var(--background, Canvas);
  /* A raised card (a chart's hover card). */
  --hb-shadow: 0 8px 28px rgba(15, 20, 30, 0.14), 0 1px 3px rgba(15, 20, 30, 0.1);
  /* One curve for everything that moves: transform, opacity and entrance animations. A colour or border
     fade keeps the browser's own ease, which is right for a tint. */
  --hb-ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  /* Series colours in the order they are handed out, checked so neighbours stay apart for colour-blind readers:
     blue, amber, green, violet, cyan, red, lime, pink. */
  --hb-chart-1: #4f7cff;
  --hb-chart-2: #f59e0b;
  --hb-chart-3: #10b981;
  --hb-chart-4: #8b5cf6;
  --hb-chart-5: #06b6d4;
  --hb-chart-6: #ef4444;
  --hb-chart-7: #84cc16;
  --hb-chart-8: #ec4899;

  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 8px 0;
  /* A board stops at a comfortable reading width on a wide screen. A host can lift this cap when it gives
     the board a whole page or wide pane. */
  max-width: 1100px;
  color: var(--hb-ink);
  font-family: var(--dt-font-sans, inherit);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
}
/* A host that gives a board a wide page or pane can opt into filling that space; chat leaves the 1100px
   reading width unchanged. */
[data-hb-fill] .hb-blocks, .hb-blocks[data-hb-fill] { max-width: none; }
/* Dark mode (Hermes puts .dark on the page): the warning orange lightened to read on a dark background, a deeper
   shadow. */
.dark .hb-blocks {
  --hb-warn: #f0883e;
  --hb-bad: var(--ui-danger, var(--dt-destructive, #f0796c));
  --hb-shadow: 0 8px 28px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(0, 0, 0, 0.4);
}
/* A stronger line, for chart axes, checkboxes and inputs. */
.hb-blocks { --hb-line-strong: var(--ui-stroke-secondary, color-mix(in srgb, var(--hb-ink) 18%, transparent)); }
.hb-blocks * { box-sizing: border-box; }
/* The chat wraps text "anywhere", which lets a label in a flex row shrink to one letter per line. Blocks wrap only
   between words (long words still break when they must). */
.hb-blocks { overflow-wrap: break-word; }
/* The chat's prose styles give images, figures and tables their own margins; blocks place their own. */
.hb-blocks img, .hb-blocks figure, .hb-blocks table { margin: 0; }
/* Block placement: a board puts a block off the left by drawing it inside a .hb-place box, which fills the column
   or cell just as the block did and keeps a plain block layout inside. That is the point: a block in a plain block
   context sizes exactly as it sized unwrapped (a capped card stays its cap, a fit-content table keeps hugging), and
   the auto margin then shares out only the space the block left over. A block that fills the width (a long line, a
   table card, prose) shifts by nothing. Never auto-margin a block in a flex column: the margin stops the stretch
   and the block collapses to its content. Left is how blocks sit already, so a board with no ask anywhere grows no
   .hb-place at all.
   The two classes compound on purpose: a block's own root reset (.hb-chart { margin: 0 } in chart.css, the host's
   figure margin in the line above) ties a single placement class on specificity and wins on load order alone \u2014
   block css is joined after tokens. Compounded, the ask (0,2,0) outranks every root reset (0,1,0 and 0,1,1), so a
   chart asked to center centers like every other card (measured in real Chrome: symmetric margins, never flush
   left). Placed cards keep the width caps their own rules give them; those are duplicated through the wrapper in
   each block's css. */
.hb-place { display: flow-root; }
.hb-place.hb-place-center > * { margin-inline: auto; }
.hb-place.hb-place-right > * { margin-inline-start: auto; margin-inline-end: 0; }
/* Text voice: how the words inside a block read (the model's \`text_align\`, the block's word or the board's
   default). The voice is a class on the block's wrapper and reaches the words by inheritance; a text-align only
   moves words that sit in a line box filling the available width, so where a block keeps its words in a
   shrink-wrapped box, the voice first opens that box (below). The box stays exactly where placement put it, and
   only blocks whose draw is words (heading, text, stat, callout) ever carry it. Left is how words read anyway,
   so a board with no ask grows no class and no wrapper. */
.hb-ta-center { text-align: center; }
.hb-ta-right { text-align: right; }
/* The line width a voice needs: text-align is no property of a shrink-wrapped flex item \u2014 a body that hugs its
   words has no free line for the words to travel on. heading and text are block boxes that already fill their
   column; a lone stat card fills its column and its label, value and change lines stretch across the card; only
   the callout sets its words in a non-growing body beside the fixed icon, so where a voice asks, that body is
   opened to the row beside the icon. Scoped to the voice classes on purpose: a callout nobody asked about keeps
   every rect it always had. A new text-bearing kind joins TEXT_BEARING (core/Blocks.tsx) only once its words
   measure at their voice in the Chrome probe (tests/test_layout_alignment.py). */
.hb-ta-center .hb-callout-body, .hb-ta-right .hb-callout-body { flex: 1 1 auto; min-width: 0; }
/* A placed kpis row (maintainer note 2): the cards are no ordinary card \u2014 the row is one grid whose auto-fill
   tracks eat the whole column and park the cards left, so an auto margin on a box that wide never moves
   (and the wrapper, display:flow-root, fills the width by design). Placed, the empty tracks collapse
   (auto-fit) and the used ones gather where the ask put them; the grid's box keeps filling the column and a
   card's own rects stay exactly as the unplaced row measured them. Left asks grow no wrapper at all, so the
   shipped default row is untouched by these rules \u2014 every selector here sits under a placement class. */
.hb-place.hb-place-center > .hb-kpis,
.hb-place.hb-place-right > .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(130px, 200px)); }
.hb-place.hb-place-center > .hb-kpis { justify-content: center; }
.hb-place.hb-place-right > .hb-kpis { justify-content: end; }
/* The follow-up strip: the quiet line of taps (core/FollowUps.tsx) a board grows when its envelope offers
   follow-ups. The row is width:0 + min-width:100% on purpose \u2014 the same trick a shipped tools row uses:
   it fills the board's column without ever contributing its own width to a fit-content hug, so the strip can
   never widen a board that hugs. Pills WRAP their labels and the row WRAPS its pills: the whole message is the
   point of the tap, so no board is too narrow to read one \u2014 height may grow, width never, nothing clips, no
   nowrap and no ellipsis. Pinned in real Chrome by tests/test_follow_ups_chrome.py. */
.hb-followups {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 8px;
  width: 0;
  min-width: 100%;
  box-sizing: border-box;
  padding: 2px 0 0;
}
.hb-followups .hb-pill {
  flex: 0 1 auto;
  min-width: 0;
  min-height: 28px;
  padding: 4px 12px;
  font-size: calc(12 * var(--hb-px, 1px));
}
.hb-followups .hb-followup-label { min-width: 0; white-space: normal; overflow-wrap: anywhere; }
/* The word the strip says is only ever the host's own answer to the LAST tap (core/FollowUps.tsx), and it
   follows the row's rule: WRAP, never clip \u2014 height may grow, width never. At rest it carries no text and
   costs the board nothing. */
.hb-followups-said {
  flex: 0 1 auto;
  min-width: 0;
  white-space: normal;
  overflow-wrap: anywhere;
  font-size: calc(12 * var(--hb-px, 1px));
  color: var(--hb-muted);
}

/* The provenance footer: one quiet line a board grows under itself. It speaks only the board's own source
   data that the flow has not already shown \u2014 a board drawing a source block says its sources there, once,
   and the line echoes nothing (maintainer note 2026-11-25) \u2014 plus, when and only when the plugin host itself
   knows this view keeps refreshing (a kept dashboard), the word Live, which stands alone when the page has
   no source block at all (Today's shape). Nothing new is asked of the model; the parts are plain spans of
   the line's own voice. The badge always carries its word; colour (the existing good green for Live) only
   sits beside it. A board with nothing to say and no live host never grows this node at all. */
.hb-provenance {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  margin-top: 2px;
  font-size: calc(11.5 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-provenance-dot { opacity: 0.7; }
.hb-provenance-badge {
  padding: 0 7px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 999px;
  font-size: calc(10.5 * var(--hb-px, 1px));
  color: var(--hb-ink-2);
}
.hb-provenance-badge[data-live="live"] {
  color: var(--hb-good);
  border-color: color-mix(in srgb, var(--hb-good) 45%, transparent);
}
`;var dw=`/* Pieces several blocks share: cards, chips, pill buttons and the motion they use. */
/* A block that threw while drawing: a quiet one-line note in its place (core/Blocks.tsx). */
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-block-failed, :is(.hb-blocks, .hb-tag) p.hb-block-failed {
  margin: 0;
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
/* Cards */
.hb-card {
  background: var(--hb-card);
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  padding: 14px 16px;
}
.hb-card-title {
  font-size: calc(16 * var(--hb-px, 1px));
  line-height: calc(22 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
}
/* Chips */
.hb-chip {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 4px;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: calc(18 * var(--hb-px, 1px));
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-chip-soft { background: var(--hb-accent-soft); color: var(--hb-accent-ink); }
.hb-chip-good { background: color-mix(in srgb, var(--hb-good) 14%, transparent); color: var(--hb-good); }
.hb-chip-warn { background: color-mix(in srgb, var(--hb-warn) 13%, transparent); color: var(--hb-warn); }
.hb-chip-plain { background: var(--hb-well); color: var(--hb-ink-2); }
/* Pill buttons that act (actions, button, a form's Send): soft for buttons in a reply, solid for a form's Send. */
.hb-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  max-width: 100%;
  padding: 7px 14px;
  border: 0;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
  font: inherit;
  font-size: calc(13.5 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: calc(18 * var(--hb-px, 1px));
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.1s var(--hb-ease-out);
}
.hb-pill svg { flex: none; }
.hb-pill:hover { background: color-mix(in srgb, var(--hb-accent) 22%, transparent); }
.hb-pill:active { transform: scale(0.97); }
.hb-pill:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-pill-solid { background: var(--hb-accent); color: var(--hb-on-accent); }
.hb-pill-solid:hover { background: color-mix(in srgb, var(--hb-accent) 86%, #000); }
.hb-pill:disabled { opacity: 0.45; cursor: default; transform: none; }
.hb-pill-solid:disabled:hover { background: var(--hb-accent); }
/* Motion: a panel appearing (section, tabs, photo overlay) and a bar growing (bar, progress). */
.hb-appear { animation: hb-appear 0.22s var(--hb-ease-out); }
@keyframes hb-appear { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@keyframes hb-grow { from { transform: scaleX(0); } }
@media (prefers-reduced-motion: reduce) {
  .hb-pill { transition: none; }
  .hb-appear { animation: none; }
}
`;var pw=`/* The block tag's own states */
.hb-state {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0;
  padding: 10px 14px;
  max-width: 100%;
  border-radius: 14px;
  background: color-mix(in srgb, var(--foreground, #1f2328) 5%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(13 * var(--hb-px, 1px));
}
.hb-pulse { animation: hb-pulse 1.2s ease-in-out infinite; }
@keyframes hb-pulse { 50% { opacity: 0.45; } }
@media (prefers-reduced-motion: reduce) {
  .hb-pulse { animation: none; }
}

/* --- Living Boards ---------------------------------------------------------------------------
   The quiet row a live board says under itself, and the pointer a later tag of the same address
   draws instead of a second board. Both sit OUTSIDE .hb-blocks (the board's own DOM is untouched)
   and animate nothing: with no motion of their own there is nothing for prefers-reduced-motion
   to still. Colors ride the app's own variables with fallbacks, as the chrome row's do. */
.hb-live {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  align-items: center;
  margin-top: 10px;
  padding: 6px 10px;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 10%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--background, #ffffff) 60%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.hb-live-line { display: inline-flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.hb-live-mark { color: var(--ui-success, #1a7f37); }
.hb-live-version { font-weight: 600; color: var(--foreground, #1f2328); }
.hb-live-addr {
  font-family: ui-monospace, monospace;
  font-size: calc(11 * var(--hb-px, 1px));
  padding: 1px 6px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--foreground, #1f2328) 7%, transparent);
}
.hb-live-history, .hb-live-back, .hb-link-chip {
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  padding: 1px 10px;
  cursor: pointer;
}
.hb-live-history[aria-pressed="true"], .hb-link-chip[aria-expanded="true"] {
  border-color: var(--theme-primary, #e0a83c);
  color: var(--foreground, #1f2328);
}
.hb-links { display: inline-flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.hb-links-label { font-style: italic; }
.hb-link { display: contents; }
.hb-linked {
  width: 100%;
  margin-top: 4px;
  padding: 10px 12px;
  border: 1px dashed color-mix(in srgb, var(--foreground, #1f2328) 22%, transparent);
  border-radius: 10px;
}
.hb-linked-head {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 8px;
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  overflow-wrap: anywhere;
}
.hb-linked-gone { color: var(--ui-text-tertiary, #6b7280); font-style: italic; }
.hb-live-pointer {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  margin: 6px 0;
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(13 * var(--hb-px, 1px));
  overflow-wrap: anywhere;
}
/* Export affordance (host/ExportChrome.tsx): deterministic host acts \u2014 a chart's PNG (the SVG kinds and
   the DOM-drawn bars alike), a table's CSV, and the whole board's Markdown (from the ONE host writer, the
   /blocks/<id>/markdown door) or JSON (the stored envelope the page already holds). The board menu sits in
   the tag's top corner, in ONE STACK with #72's expand button: the expand owns the
   very top (6px), the board menu rides below it (42px), its popover below both (74px) \u2014 all at the tag's right
   edge, never sharing a spot. A block's own corner control (host/ExportChrome.tsx cornerOf) knows this stack's
   width and band and slides LEFT of it, clamped inside its own block. The per-block corner buttons live in a layer OUTSIDE .hb-blocks: the
   board's drawing stays exactly what it always was, the one mounted instance is never re-rendered by the
   chrome, and the walk pairs data with the elements the reader is looking at. Every exportable block's
   button is ALWAYS in the DOM and in the tab order (keyboard readers reach it without a mouse); at rest
   it is merely invisible and unreachable to the pointer (opacity 0, pointer-events none \u2014 neither keeps
   focus away), and the pointer lights its corner while any focus, especially a keyboard one, shows it
   whole. The menu's word (a failure) and the corner's word (no 2D painting here) WRAP: they may grow
   taller, never wider than their box, the rule every status word here keeps. Controls sit outside
   .hb-blocks, so --hb-* tokens are undefined here: the app tokens, with fallbacks. The tag itself takes
   position:relative and no part in layout beyond what it had \u2014 it only anchors the layer and the menu. */
.hb-export {
  position: absolute;
  top: 42px;
  right: 6px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 85%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  cursor: pointer;
  opacity: 0;
}

/* Expand / full-screen board (host/BlockTag.tsx): the images strip's full-size overlay pattern, raised to a
   whole board \u2014 the photo scrim's own numbers (fixed, same z, same appear animation) and the same way of
   closing (Escape, the scrim, a close control). One honest correction: a stateless photo may be re-drawn at
   full size, a board may not \u2014 its blocks carry live state. So the host wrapper (.hb-board-host) is a plain
   block container at rest, costing the inline board nothing, and IS the dialog while expanded: the ONE drawn
   .hb-blocks is lifted into it, not duplicated, and settles back into flow on close. The control lives
   OUTSIDE .hb-blocks and out of flow (absolute); it stays quiet until the pointer is on the board or the key
   reaches it. Inside the dialog the board's 1100px reading cap lifts, so full-width blocks ride the wider
   container, while every .hb-blocks > X cap (the 720px cards, the fit-content table) is the board's own rule
   and keeps its number in both views. Chrome measures exactly that (tests/test_expand_fullscreen.py). */
.hb-tag { position: relative; }
.hb-expand {
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 85%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  cursor: pointer;
  opacity: 0;
}
.hb-tag:hover .hb-expand, .hb-expand:focus-visible { opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .hb-expand { transition: none; }
}
.hb-board-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  background: rgba(0, 0, 0, 0.82);
  animation: hb-appear 0.18s ease-out;
}
/* The wider container, in the ONE shipped rule: the expanded board box is a single element \u2014 it sheds the
   reading cap and its margin (folded into the panel's own padding) and carries the paper of its own accord.
   The caps are .hb-blocks > X rules, scoped to the blocks themselves \u2014 this selector reaches none of them. */
.hb-board-overlay .hb-blocks {
  box-sizing: border-box;
  width: min(1600px, 100%);
  max-width: none;
  max-height: 100%;
  overflow: auto;
  margin: 0;
  padding: 24px;
  border-radius: 16px;
  background: var(--background, Canvas);
}
/* The expanded box caps its height and scrolls, so its blocks keep their own height: as flex items they would
   otherwise shrink to fit, and a card that clips its overflow (a table) collapses to a thin strip. */
.hb-board-overlay .hb-blocks > *,
.hb-board-overlay .hb-blocks > .hb-slot > * { flex-shrink: 0; }  /* a slot draws no box: its block is the item */
.hb-overlay-close {
  position: absolute;
  top: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 9px;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  cursor: pointer;
}
.hb-overlay-close:hover { background: rgba(0, 0, 0, 0.65); }

.hb-tag:hover .hb-export, .hb-export:focus-visible, .hb-export[aria-expanded="true"] { opacity: 1; }
.hb-export-menu {
  position: absolute;
  top: 74px;
  right: 6px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 150px;
  max-width: 240px;
  padding: 4px;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 10px;
  background: var(--background, #ffffff);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}
.hb-export-menu > button {
  display: block;
  width: 100%;
  padding: 6px 10px;
  border: 0;
  border-radius: 7px;
  background: none;
  color: var(--foreground, #1f2328);
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  text-align: left;
  cursor: pointer;
}
.hb-export-menu > button:hover, .hb-export-menu > button:focus-visible {
  background: color-mix(in srgb, var(--foreground, #1f2328) 7%, transparent);
}
.hb-export-failed {
  padding: 4px 10px 6px;
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  white-space: normal;
  overflow-wrap: anywhere;
}
.hb-export-layer { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
.hb-export-btn {
  position: absolute;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 88%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  cursor: pointer;
  opacity: 0;              /* invisible at rest, never in the pointer's way \u2014 and still in the tab order */
  pointer-events: none;
}
.hb-export-btn.lit, .hb-export-btn:hover, .hb-export-btn:focus-visible {
  opacity: 1;
  pointer-events: auto;
  color: var(--foreground, #1f2328);
  background: var(--background, #ffffff);
}
.hb-export-said {
  position: absolute;
  max-width: 220px;
  padding: 4px 8px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 90%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  white-space: normal;
  overflow-wrap: anywhere;
}
/* Where a tap went when it did not reach the chat (host/spoken.tsx): one quiet line under the board. It sits in the
   reply beside the board, outside .hb-blocks and .hb-tag, and is a div, not a paragraph, so the host rules for
   reply paragraphs (their font size and gap) never reach it. */
.hb-send-note { margin: 6px 2px 0; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var hw=`/* Small pieces: heading, text, divider, badge, link, image, bar */
.hb-heading { font-size: calc(16 * var(--hb-px, 1px)); line-height: calc(22 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: -0.01em; margin-top: 4px; }
.hb-text { color: var(--hb-ink-2); }
.hb-text strong { color: var(--hb-ink); font-weight: 650; }
.hb-divider { height: 1px; background: var(--hb-line); margin: 2px 0; }

.hb-badge { display: flex; align-items: center; }
.hb-link a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-accent-ink);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.hb-image { margin: 0; display: flex; flex-direction: column; gap: 6px; }
.hb-image img {
  display: block;
  width: 100%;
  max-height: 300px;
  object-fit: cover;
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  background: var(--hb-well);
}
.hb-image figcaption { padding: 0 4px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-bar { display: flex; flex-direction: column; justify-content: center; gap: 6px; padding: 11px 14px; }
.hb-bar-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; font-size: calc(13 * var(--hb-px, 1px)); }
.hb-bar-label { flex: 1 0 auto; font-weight: 600; color: var(--hb-ink-2); }
.hb-bar-amount { color: var(--hb-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-bar-track { height: 8px; border-radius: 999px; background: var(--hb-accent-soft); overflow: hidden; }
.hb-bar-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-accent); }
.hb-bar-fill { transform-origin: left; animation: hb-grow 0.9s var(--hb-ease-out); }
@media (prefers-reduced-motion: reduce) {
  .hb-bar-fill { animation: none; }
}
`;var fw=`.hb-source { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-source a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
.hb-source-list { display: flex; flex-direction: column; gap: 5px; }
.hb-source-head { color: var(--hb-ink-2); font-weight: 600; }
.hb-source-rows { display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 0; list-style: none; }
.hb-source-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: 5px; min-width: 0; }
.hb-source-n { color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-source-kind {
  padding: 1px 6px; border-radius: 999px; font-size: calc(10 * var(--hb-px, 1px)); line-height: calc(15 * var(--hb-px, 1px));
  background: var(--hb-well); color: var(--hb-ink-2);
}
.hb-source-kind-web { background: var(--hb-accent-soft); color: var(--hb-accent-ink); }
.hb-source-kind-tool { color: var(--hb-good); }
.hb-source-kind-derived { color: var(--hb-warn); }
.hb-source-accessed { color: var(--hb-muted); }
.hb-source-note { flex-basis: 100%; padding-left: 16px; color: var(--hb-ink-2); }
`;var bw=`.hb-callout strong { color: var(--hb-ink); font-weight: 650; }
.hb-callout {
  display: flex;
  gap: 10px;
  padding: 11px 14px;
  border-radius: 14px;
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(19 * var(--hb-px, 1px));
}
.hb-callout-icon { flex: none; margin-top: 1px; }
.hb-callout-body { min-width: 0; color: var(--hb-ink-2); }
.hb-callout-title { font-weight: 700; color: var(--hb-ink); }
.hb-callout-info { background: var(--hb-accent-soft); }
.hb-callout-info .hb-callout-icon { color: var(--hb-accent-ink); }
.hb-callout-tip { background: color-mix(in srgb, var(--hb-good) 11%, transparent); }
.hb-callout-tip .hb-callout-icon { color: var(--hb-good); }
.hb-callout-warn { background: color-mix(in srgb, var(--hb-warn) 10%, transparent); }
.hb-callout-warn .hb-callout-icon { color: var(--hb-warn); }
`;var mw=`/* Headline numbers */
/* Cards keep a readable width (130-200px) instead of stretching across a wide chat. */
.hb-kpis {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 200px));
  gap: 8px;
}
.hb-kpi { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 10px 12px; }
.hb-kpi-label { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 500; color: var(--hb-muted); }
.hb-kpi-value {
  font-size: calc(22 * var(--hb-px, 1px));
  line-height: 1.2;
  font-weight: 650;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.hb-kpi-value-text { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 700; }
/* A value nobody measured: the words in the quiet text colour, so the card doesn't read as a figure. */
.hb-kpi-value-empty { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-kpi-change { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; font-variant-numeric: tabular-nums; }
.hb-kpi-up { color: var(--hb-good); }
.hb-kpi-down { color: var(--hb-warn); }
.hb-kpi-flat { color: var(--hb-muted); }
/* A card where a fall is the good news (invert_tone): the two directions keep their class and swap their tone. */
.hb-kpi-change.hb-kpi-invert.hb-kpi-up { color: var(--hb-warn); }
.hb-kpi-change.hb-kpi-invert.hb-kpi-down { color: var(--hb-good); }
.hb-kpi-spark { display: block; width: 100%; height: 28px; margin-top: 6px; overflow: visible; }
.hb-kpi-spark path {
  fill: none;
  stroke: var(--hb-chart-1);
  stroke-width: 1.75;
  stroke-linejoin: round;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
/* A tile with details: a tap anywhere on it opens them, the \u24D8 is in its top-right corner (the label keeps clear of it),
   and the open details take the one place after the row (core/info/ItemPeek.tsx). */
.hb-kpi-info { position: relative; cursor: pointer; }
.hb-kpi-info > .hb-kpi-label { padding-inline-end: 22px; }
.hb-kpi-info > .hb-info-mark { position: absolute; top: 8px; right: 8px; }
`;var gw=`/* Cards: a compact wall of project cards. One border, one radius, one padding per card \u2014 no nested panels. A 2-up grid
   on a wide board, a single column when narrow. Colours are tokens only, so light/dark and every theme follow. */
.hb-cards { display: grid; gap: var(--hb-gap, 10px); align-items: start; }  /* a short card keeps its own height */
/* A board that states columns: 2, and a board that says nothing at all, keep the auto-fit that shipped boards draw. */
.hb-cards-2,
.hb-cards-auto { grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); }
.hb-cards-1 { grid-template-columns: minmax(0, 1fr); }
/* Three up needs about 1100px of THE WALL, not of the window: the same board is drawn in a chat column, in the
   Mission Control pane (~380-700px) and in the webapp, so the wall measures its own frame and collapses to two
   below ~1100px and to one below ~720px. 1099 (not 1100) because a board stops at a 1100px reading width in chat
   (tokens.css): that board is exactly the consumer's ask \u2014 three 360px cards, six on a screen \u2014 and must not
   collapse. The media queries are the fallback for engines without container queries; the container rules come
   last, so a narrow pane wins over a wide window. */
.hb-cards-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (max-width: 1099px) { .hb-cards-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 720px) { .hb-cards-3 { grid-template-columns: minmax(0, 1fr); } }
.hb-cards-frame { container-type: inline-size; }
@container (max-width: 1099px) { .hb-cards-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (max-width: 720px) { .hb-cards-3 { grid-template-columns: minmax(0, 1fr); } }

/* A two-up wall that holds a hero: the hero takes the whole row and the cards beside it sit in exactly two tracks.
   An auto-fit would put three ordinary cards on a 1000px wall, which is not what "2-up beside a hero" means (the spec
   asks for the hero full width and the rest 2-up). The wall measures itself, so a chat column, a narrow pane and the
   webapp all collapse to one track below ~620px \u2014 about the width where two 300px cards stop fitting. */
.hb-cards-2.hb-cards-hero,
.hb-cards-auto.hb-cards-hero { grid-template-columns: repeat(2, minmax(0, 1fr)); }
@media (max-width: 620px) { .hb-cards-2.hb-cards-hero, .hb-cards-auto.hb-cards-hero { grid-template-columns: minmax(0, 1fr); } }
@container (max-width: 620px) { .hb-cards-2.hb-cards-hero, .hb-cards-auto.hb-cards-hero { grid-template-columns: minmax(0, 1fr); } }

/* Shelves: labelled groups of cards inside one block, each group its own wall. */
.hb-cards-shelves { display: flex; flex-direction: column; gap: 18px; }
.hb-card-shelf { display: flex; flex-direction: column; gap: 8px; }
.hb-card-shelf-label {
  margin: 0;
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--hb-muted);
}

.hb-cards > .hb-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: var(--hb-card-pad-y, 14px) var(--hb-card-pad-x, 16px);
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-card);
  min-width: 0;
}

/* A card that asks for the whole row (span 2 on a two-up wall): same anatomy, a slightly larger title. */
.hb-card-wide { grid-column: 1 / -1; }
.hb-card-wide .hb-card-title { font-size: calc(17 * var(--hb-px, 1px)); line-height: calc(22 * var(--hb-px, 1px)); }

.hb-card-head { display: flex; align-items: flex-start; gap: 10px; }
.hb-card-titles { min-width: 0; flex: 1; }
:where(.hb-cards > .hb-card) .hb-card-title { margin: 0; font-size: calc(15.5 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); font-weight: 650; letter-spacing: -0.01em; }

.hb-card-chip {
  flex: none;
  align-self: flex-start;
  padding: 2px 10px;
  border: 1px solid currentColor;
  border-radius: 999px;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 700;
  line-height: calc(18 * var(--hb-px, 1px));
  letter-spacing: 0.02em;
  text-transform: capitalize;
}

/* The status chip is the card's headline word (12px, bold, tone-coloured); the tags beside it are the small print. Up to three tiny tags: muted and unchanging, never the colour of \`needs\`. They truncate
   instead of wrapping, and the row does not exist at all when a card has none. */
.hb-card-tags { display: flex; flex: none; gap: 4px; margin: 0; padding: 0; list-style: none; max-width: 45%; }
.hb-card-tag, :is(.hb-blocks, .hb-tag) li.hb-card-tag {
  min-width: 0;
  padding: 1px 6px;
  border: 1px solid var(--hb-line);
  border-radius: 999px;
  background: var(--hb-well);
  color: var(--hb-muted);
  font-size: calc(10 * var(--hb-px, 1px));
  font-weight: 500;
  line-height: calc(14 * var(--hb-px, 1px));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hb-card-band { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
.hb-card-ring-wrap { flex: 0 0 auto; min-width: 64px; max-width: 100%; display: flex; flex-direction: column; align-items: center; }
.hb-card-ring { flex: none; }
.hb-card-ring-caption { margin: 0; text-align: center; white-space: normal; overflow-wrap: break-word; word-break: keep-all; max-width: 100%; hyphens: none; font-size: calc(11 * var(--hb-px, 1px)); line-height: calc(14 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
/* The stage word is ONE caption line under the ring (11px, whole). It may be as wide as the card's content; only a label
   with spaces may wrap, and only at the spaces. Never truncated, abbreviated, ellipsised or broken inside a word. */
.hb-card-ring-wrap-sm { min-width: 52px; margin-right: 12px; /* the 12px the small ring gives up stay as margin */ }

.hb-card-metrics { flex: 1 1 120px; min-width: 0; margin: 0; display: flex; flex-direction: column; gap: 3px; }
.hb-card-metric { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); }
.hb-card-metric dt { color: var(--hb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-card-metric dd { margin: 0; display: flex; align-items: center; gap: 6px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-card-spark { flex: none; width: 64px; height: 20px; overflow: visible; }
.hb-card-spark path { fill: none; stroke: var(--hb-accent); stroke-width: 1.5; opacity: 0.75; vector-effect: non-scaling-stroke; }

/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-card-needs, :is(.hb-blocks, .hb-tag) p.hb-card-needs { display: flex; align-items: center; gap: 7px; margin: 0; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); }
.hb-card-dot { flex: none; width: 7px; height: 7px; border-radius: 999px; background: currentColor; }

.hb-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px; }
.hb-card-fresh { font-size: calc(10.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
/* A stale card's figures are old: the freshness line dims and a plain word says so (never colour alone). */
.hb-card-fresh-dim { opacity: 0.65; }
.hb-card-stale {
  flex: none;
  padding: 0 6px;
  border: 1px solid var(--hb-line);
  border-radius: 999px;
  color: var(--hb-muted);
  font-size: calc(10 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: calc(15 * var(--hb-px, 1px));
  letter-spacing: 0.02em;
}
.hb-card-acts { display: flex; align-items: center; gap: 8px; margin-left: auto; flex: none; }
.hb-card-action {
  flex: none;
  padding: 3px 9px;
  border: 1px solid var(--hb-line);
  border-radius: 8px;
  background: transparent;
  color: var(--hb-accent-ink);
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}
.hb-card-action:hover { background: var(--hb-accent-soft); }
.hb-card-action:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }

/* A card's second action is the quieter one: a plain text link, no border, no fill. */
.hb-card-secondary {
  flex: none;
  padding: 0;
  border: 0;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}
.hb-card-secondary:hover { color: var(--hb-accent-ink); }
.hb-card-secondary:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }

/* Compact boards retighten the card's own rhythm (the padding already follows the density tokens). */
.hb-blocks[data-density="compact"] .hb-cards > .hb-card { gap: 6px; }
.hb-blocks[data-density="compact"] .hb-card-metrics { gap: 2px; }

.hb-tone-good { color: var(--hb-good); }
.hb-tone-warn { color: var(--hb-warn); }
.hb-tone-bad { color: var(--hb-warn); }
.hb-tone-neutral { color: var(--hb-muted); }

@media (prefers-reduced-motion: reduce) {
  .hb-card-action { transition: none; }
}


/* Card facts: owner \xB7 milestone \xB7 trend \xB7 budget \xB7 ARR (only the ones set). */
.hb-card-facts { display: flex; flex-wrap: wrap; gap: 10px 16px; margin: 8px 0 0; padding: 8px 0 0; border-top: 1px dashed var(--hb-line); }
.hb-card-facts > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.hb-card-facts dt { font-size: calc(9.5 * var(--hb-px, 1px)); text-transform: uppercase; letter-spacing: 0.05em; color: var(--hb-muted); }
.hb-card-facts dd { margin: 0; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink); }

/* Keep headers and actions inside cards in narrow containers. */
.hb-card-foot { flex-wrap: wrap; }
.hb-card-acts { flex: 0 1 auto; min-width: 0; max-width: 100%; flex-wrap: wrap; }
.hb-card-action, .hb-card-secondary {
  max-width: 100%;
  min-width: 0;
  white-space: normal;
  overflow-wrap: anywhere;
}
.hb-card-head { flex-wrap: wrap; }
.hb-card-titles { flex: 1 1 120px; }

/* A card with details: a tap on its body opens them (its buttons and links keep their own), the \u24D8 ends its head row, and
   the open details take a row of their own right after it, the notch under the \u24D8 (ItemPeek.tsx). */
.hb-card-open { cursor: pointer; }
.hb-card-head > .hb-info-mark { margin: -1px -4px -1px 0; }
.hb-cards > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
`;var xw=`/* Tasks: work-order / action-item cards. */
.hb-tasks { margin: 0; padding: 14px 16px 10px; }
.hb-task-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.hb-task-hit { display: flex; gap: 10px; align-items: flex-start; width: 100%; text-align: left; background: none; border: 0; padding: 6px 8px; border-radius: 10px; font: inherit; color: inherit; }
button.hb-task-hit { cursor: pointer; }
button.hb-task-hit:hover { background: var(--hb-well); }
.hb-task-box { flex: none; width: 18px; text-align: center; font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; line-height: calc(20 * var(--hb-px, 1px)); }
.hb-task-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.hb-task-title { font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; line-height: calc(19 * var(--hb-px, 1px)); }
.hb-task-done { text-decoration: line-through; color: var(--hb-muted); }
.hb-task-meta { display: flex; flex-wrap: wrap; gap: 8px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-task-owner { color: var(--hb-ink-2); }
.hb-task-prio { text-transform: uppercase; letter-spacing: 0.03em; font-weight: 700; font-size: calc(10 * var(--hb-px, 1px)); }
.hb-task-note { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
/* A task with details: the \u24D8 ends its row, level with the title; the open details take a line of their own under it,
   the notch under the \u24D8. A task without \`run\` opens them on a tap anywhere. */
.hb-task-has { display: flex; flex-wrap: wrap; align-items: flex-start; }
.hb-task-has > .hb-task-hit { flex: 1 1 0; width: auto; min-width: 0; }
.hb-task-has > .hb-info-mark { margin: 4px 8px 0 0; }
.hb-task-has > .hb-info-peek { flex: 1 0 100%; margin: 4px 0 8px; }
.hb-task-open { cursor: pointer; }
.hb-task-open:hover { background: var(--hb-well); }
`;var yw=`/* Result: a delivered result card. */
.hb-result { margin: 0; padding: 14px 16px 12px; border: 1px solid var(--hb-line); border-radius: 14px; background: var(--hb-card); }
.hb-result-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 650; margin-bottom: 6px; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-result-body, :is(.hb-blocks, .hb-tag) p.hb-result-body { margin: 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.5; color: var(--hb-ink); white-space: pre-wrap; }
.hb-result-sources { margin: 10px 0 0; padding: 0 0 0 16px; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-result-sources a { color: var(--hb-accent-ink); }
.hb-result-model { margin-top: 8px; font-size: calc(10.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
`;var vw=`/* Suggestions: proposed changes to accept or skip. */
.hb-suggestions { margin: 0; padding: 14px 16px 10px; }
.hb-sug-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.hb-sug { display: flex; flex-direction: column; gap: 3px; padding: 9px 11px; border: 1px solid var(--hb-line); border-radius: 10px; background: var(--hb-card); }
.hb-sug-text { font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; }
.hb-sug-reason { font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-sug-actions { display: flex; gap: 8px; margin-top: 4px; }
.hb-sug-btn { padding: 3px 11px; border-radius: 8px; font: inherit; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; cursor: pointer; border: 1px solid var(--hb-line); background: transparent; }
.hb-sug-accept { color: var(--hb-good); border-color: color-mix(in srgb, var(--hb-good) 45%, transparent); }
.hb-sug-accept:hover { background: color-mix(in srgb, var(--hb-good) 12%, transparent); }
.hb-sug-skip { color: var(--hb-muted); }
.hb-sug-skip:hover { background: var(--hb-well); }
.hb-sug-btn:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var ww=`/* Timeline */
.hb-timeline { display: flex; flex-direction: column; gap: 14px; }
.hb-timeline-group { display: flex; flex-direction: column; }
.hb-timeline-group > .hb-chip { margin-bottom: 10px; }
.hb-stop { display: grid; grid-template-columns: 46px 22px 1fr; column-gap: 8px; }
.hb-stop-time {
  padding-top: 2px;
  text-align: right;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-stop-rail { display: flex; flex-direction: column; align-items: center; }
.hb-stop-dot {
  display: grid;
  place-items: center;
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-stop-pip { width: 6px; height: 6px; border-radius: 999px; background: var(--hb-accent); }
.hb-stop-line { flex: 1; width: 1px; margin: 4px 0; background: var(--hb-line); }
.hb-stop-body { min-width: 0; }
.hb-stop-body-gap { padding-bottom: 14px; }
.hb-stop-title { font-size: calc(14.5 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); font-weight: 600; }
.hb-stop-place {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 1px;
  font-size: calc(12.5 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-stop-note { margin-top: 3px; font-size: calc(13 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
/* A stop with details: the \u24D8 sits after the title, a tap anywhere on the stop opens them, and the open details sit
   under the stop, in line with the rail. */
.hb-stop-open { cursor: pointer; }
.hb-stop-title .hb-info-mark { margin-inline-start: 6px; margin-block: -2px; }
.hb-timeline-group > .hb-info-peek { margin: 0 0 14px 54px; }
`;var kw=`/* Containers. A row's small cards (stats, badges) end at the same height; a tall block never sits in a row
   (layout/read.ts draws that row as a stack). */
.hb-row { display: flex; flex-wrap: wrap; align-items: stretch; gap: 8px; }
.hb-row-cell { flex: 1 1 140px; min-width: 0; display: flex; flex-direction: column; }
.hb-row-cell > * { flex: 1; }
/* A block placed inside a row cell: the wrapper takes the flex:1 above and the block fills it, ending at the same
   height it would have sitting there directly. */
.hb-row-cell > .hb-place > * { height: 100%; }
/* Grid: each cell keeps its block's own height, top-aligned in its row. */
.hb-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; align-items: start; }
.hb-grid-cell { min-width: 0; display: flex; flex-direction: column; }
.hb-row-cell-own { flex: none; align-self: center; }
.hb-section { display: flex; flex-direction: column; gap: 8px; }
.hb-section-body { display: flex; flex-direction: column; gap: 10px; }
.hb-section .hb-card { background: var(--hb-well); border-color: transparent; }
.hb-section-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.hb-section-toggle .hb-card-title { flex: 1; min-width: 0; }
.hb-chevron { flex: none; color: var(--hb-muted); transition: transform 0.2s var(--hb-ease-out); }
.hb-chevron-open { transform: rotate(90deg); }
/* Tabs: underlined tab buttons in a bar that scrolls sideways when they don't fit, above one panel of blocks. */
.hb-tabs { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-tab-bar {
  display: flex;
  gap: 2px;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  border-bottom: 1px solid var(--hb-line);
}
.hb-tab-bar::-webkit-scrollbar { display: none; }
.hb-tab {
  flex: none;
  margin-bottom: -1px;
  padding: 7px 12px 8px;
  border: 0;
  border-bottom: 2px solid transparent;
  border-radius: 8px 8px 0 0;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  font-size: calc(13.5 * var(--hb-px, 1px));
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s, background 0.15s;
}
.hb-tab:hover { color: var(--hb-ink-2); background: var(--hb-well); }
.hb-tab-on, .hb-tab-on:hover { color: var(--hb-accent-ink); border-bottom-color: var(--hb-accent); background: none; }
.hb-tab:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
.hb-tab-badge { display: inline-block; min-width: 18px; margin-left: 6px; padding: 0 5px; border-radius: 99px;
  background: var(--hb-well); color: var(--hb-ink-2); font-size: calc(11 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); text-align: center;
  font-variant-numeric: tabular-nums; vertical-align: 1px; }
.hb-tab-on .hb-tab-badge { background: var(--hb-accent); color: var(--hb-on-accent); }
.hb-tab-panel { display: flex; flex-direction: column; gap: 10px; min-width: 0; }

/* Columns: dashboards side by side, each block at its own height (a short card beside a tall one stays short). */
.hb-columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 10px; align-items: start; }
.hb-column { min-width: 0; display: flex; flex-direction: column; gap: 10px; }
/* Beside other blocks a table's card fills its column or cell (on its own it hugs its columns); a place around it
   changes nothing about that. */
:is(.hb-column, .hb-grid-cell) > .hb-table-card,
:is(.hb-column, .hb-grid-cell) > .hb-place > .hb-table-card { width: auto; }
`;var Sw=`/* Charts are drawn at their real width and fill their place inside a layout block (a column, a cell, a tab). At the
   top of a reply, placed or not, they stop at 720px; a long line (60+ points) takes the board's full width. */
.hb-chart { margin: 0; padding: 14px 16px 10px; }
.hb-blocks > .hb-chart:not(.hb-chart-wide),
.hb-blocks > .hb-place > .hb-chart:not(.hb-chart-wide),
.hb-blocks > .hb-slot > .hb-chart:not(.hb-chart-wide),
.hb-blocks > .hb-slot > .hb-place > .hb-chart:not(.hb-chart-wide) { max-width: 720px; }
.hb-chart-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.hb-chart-title {
  display: block;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
}
.hb-chart-figure { display: flex; align-items: baseline; gap: 8px; margin-top: 2px; min-width: 0; }
.hb-chart-big {
  font-size: calc(28 * var(--hb-px, 1px));
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.hb-chart-at {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(12 * var(--hb-px, 1px));
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-chart-other { margin-left: 8px; }
.hb-chart-plot { position: relative; margin-top: 8px; }
.hb-chart-svg { display: block; width: 100%; overflow: visible; touch-action: pan-y; user-select: none; }
.hb-chart-svg:focus-visible, .hb-pie-svg:focus-visible, .hb-hbar-grid:focus-visible {
  outline: 2px solid var(--hb-accent);
  outline-offset: 4px;
  border-radius: 4px;
}
.hb-chart-source { margin-top: 2px; text-align: right; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-chart-caveat { margin-top: 6px; font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.35; color: var(--hb-muted); overflow-wrap: anywhere; }
.hb-chart-axis-note { margin-top: 4px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }

/* Marks and text inside the drawings */
.hb-chart-axis, .hb-chart-tick { font-size: calc(11 * var(--hb-px, 1px)); fill: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-chart-value { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 500; fill: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-chart-end { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
/* Text drawn over lines (a change line's Start label): a rim of the page's colour behind the letters. */
.hb-chart-halo { paint-order: stroke; stroke: var(--hb-surface); stroke-width: 3px; stroke-linejoin: round; }
.hb-chart-rule { stroke: var(--hb-line); }
.hb-chart-rule-strong { stroke: var(--hb-line-strong); }
/* A waterfall's connector: the balance carried across to the next bar. A guide, so the gridline's colour, not the
   darker one an axis takes. */
.hb-waterfall-link { stroke: var(--hb-line); stroke-width: 1; }
.hb-chart-dot { stroke: var(--hb-surface); stroke-width: 2; }
/* Where a column has no value: a tick on the baseline in the no-data colour, so an unknown is not read as a zero. */
.hb-chart-gap { fill: var(--hb-well); }
/* A range's band: its series colour, soft, with the line colour as its edge. */
.hb-chart-band { fill-opacity: 0.2; stroke: var(--hb-line-strong); stroke-width: 1.25; }
.hb-chart-svg g, .hb-hbar-bar { transition: opacity 0.15s var(--hb-ease-out); }
.hb-chart-draw { animation: hb-chart-draw 1.2s var(--hb-ease-out) forwards; }
@keyframes hb-chart-draw { to { stroke-dashoffset: 0; } }

/* The hover card (ChartTip) */
.hb-tip {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 120px;
  padding: 8px 10px;
  border: 1px solid var(--hb-line);
  border-radius: 8px;
  background: var(--hb-surface);
  box-shadow: var(--hb-shadow);
  color: var(--hb-ink);
  font-size: calc(12.5 * var(--hb-px, 1px));
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 120ms var(--hb-ease-out);
}
.hb-tip-on { opacity: 1; }
.hb-tip-title, .hb-tip-note { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-tip-row { display: flex; align-items: center; gap: 8px; }
.hb-tip-row i { flex: none; width: 8px; height: 8px; border-radius: 2px; }
.hb-tip-name { flex: 1; color: var(--hb-ink-2); }
.hb-tip-value { margin-left: 12px; font-weight: 600; }
/* A point with details says so, and the chart shows a hand over it: "Tap" on a touch screen, "Click" with a mouse. */
.hb-tip-more { margin-top: 2px; padding-top: 5px; border-top: 1px solid var(--hb-line); font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600;
  color: var(--hb-accent-ink); }
.hb-tip-click { display: none; }
@media (hover: hover) and (pointer: fine) {
  .hb-tip-tap { display: none; }
  .hb-tip-click { display: inline; }
}
.hb-chart:has(.hb-tip-on .hb-tip-more) { cursor: pointer; }

@media (prefers-reduced-motion: reduce) {
  .hb-chart-draw { animation: none; stroke-dashoffset: 0; }
  .hb-tip, .hb-chart-svg g, .hb-hbar-bar, .hb-slice, .hb-pie-legend tr { transition: none; }
}

.hb-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin-top: 6px;
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: calc(16 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-legend-item { display: inline-flex; align-items: center; gap: 6px; }
.hb-legend-dot { flex: none; width: 10px; height: 10px; border-radius: 999px; }
.hb-legend-value { color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }

/* Pie and donut: the legend sits beside the drawing from 440px wide, below it when narrower. It stops at 420px so
   amounts stay near their names when the donut fills a wide section. */
.hb-pie { container-type: inline-size; }
.hb-pie-body { position: relative; display: flex; flex-direction: column; gap: 14px; margin-top: 10px; }
@container (min-width: 440px) {
  .hb-pie-body { flex-direction: row; align-items: center; gap: 20px; }
  .hb-pie-body .hb-pie-svg { margin: 0; }
}
.hb-pie-svg { display: block; flex: none; margin: 0 auto; user-select: none; }
.hb-pie-total { font-size: calc(17 * var(--hb-px, 1px)); font-weight: 650; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
.hb-slice { cursor: pointer; stroke: var(--hb-surface); stroke-width: 2; stroke-linejoin: round; transition: opacity 0.15s var(--hb-ease-out); }
.hb-pie-legend { flex: 1; min-width: 0; max-width: 420px; border-collapse: collapse; font-size: calc(13 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); font-variant-numeric: tabular-nums; }
.hb-pie-legend tr { cursor: pointer; transition: opacity 0.15s var(--hb-ease-out); }
.hb-pie-legend td { font-size: calc(13 * var(--hb-px, 1px)); padding: 3px 12px 3px 0; vertical-align: top; }
.hb-pie-legend td:last-child { padding-right: 0; }
.hb-pie-swatch { width: 10px; }
.hb-pie-swatch i { display: block; width: 10px; height: 10px; margin-top: 4px; border-radius: 3px; }
.hb-pie-name { width: 100%; color: var(--hb-ink-2); overflow-wrap: anywhere; }
.hb-pie-value { text-align: right; font-weight: 600; white-space: nowrap; }
.hb-pie-share { text-align: right; color: var(--hb-muted); white-space: nowrap; }

/* Horizontal bars: label | bar | value on each row. */
.hb-hbar-box { position: relative; margin: 10px 0 4px; }
.hb-hbar-grid {
  display: grid;
  grid-template-columns: fit-content(40%) minmax(0, 1fr) max-content;
  gap: 8px 12px;
  align-items: center;
  font-size: calc(13 * var(--hb-px, 1px));
}
.hb-hbar-label { min-width: 64px; line-height: calc(17 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
.hb-hbar-tracks, .hb-hbar-values { display: flex; flex-direction: column; gap: 4px; }
/* A bar is as tall as the line of its value, so the two stay level when the type grows with the chat. */
.hb-hbar-track { position: relative; height: calc(14 * var(--hb-px, 1px)); }
.hb-hbar-zero { position: absolute; top: -4px; bottom: -4px; width: 1px; background: var(--hb-line-strong); }
.hb-hbar-bar { position: absolute; top: 0; bottom: 0; border-radius: 3px; }
.hb-hbar-value { line-height: calc(14 * var(--hb-px, 1px)); text-align: right; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-hbar-many .hb-hbar-track { height: calc(12 * var(--hb-px, 1px)); }
.hb-hbar-many .hb-hbar-value { font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(12 * var(--hb-px, 1px)); }
.hb-hbar-up { color: var(--hb-good); }
.hb-hbar-down { color: var(--hb-warn); }

/* The drill-down detail (ChartDetail.tsx): one datum, focused, over the whole window \u2014 the same scrim, the same
   z and appear as the photo strip's full-size view. It mounts BESIDE the chart figure, never inside the card: a
   card that transforms or contains its own box \u2014 every entrance animation does, and Chrome measures a fixed
   descendant then resolving to that box, not the window (probed on Chrome 157; the container-type the pie already
   carries alone does NOT contain fixed) \u2014 would shrink an inside-mounted overlay to the card. Out of flow, the
   sibling mount costs the board's widths nothing \u2014 Chrome measures exactly that (tests/test_chart_drilldown_overlay.py). */
.hb-chart-detail {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  background: rgba(0, 0, 0, 0.82);
  animation: hb-appear 0.18s ease-out;
}
/* Gate its own entrance AFTER the rule that declares it, so the cascade actually settles it: with reduced
   motion the scrim rests at the window's true corner (Chrome measures the -4px the animation starts at). */
@media (prefers-reduced-motion: reduce) {
  .hb-chart-detail { animation: none; }
}
.hb-chart-detail-card {
  box-sizing: border-box;
  width: min(440px, 100%);
  max-height: 100%;  /* long details scroll inside the card, within the window, never off-screen */
  overflow: auto;
  overscroll-behavior: contain;
  padding: 20px 22px 18px;
  border-radius: 16px;
  background: var(--hb-surface);
  box-shadow: var(--hb-shadow);
  color: var(--hb-ink);
}
.hb-chart-detail-where { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--hb-muted); }
.hb-chart-detail-title { margin-top: 2px; font-size: calc(24 * var(--hb-px, 1px)); line-height: 1.15; font-weight: 800; letter-spacing: -0.02em; overflow-wrap: anywhere; }
/* A point's details (point_info), drawn with the board's blocks under the values. */
.hb-chart-detail-info { display: flex; flex-direction: column; gap: 12px; min-width: 0; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--hb-line); }
.hb-chart-detail-ask { margin-top: 14px; }
.hb-detail-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--hb-line);
  font-size: calc(14 * var(--hb-px, 1px));
  font-variant-numeric: tabular-nums;
}
.hb-detail-row i { flex: none; width: 10px; height: 10px; border-radius: 3px; }
.hb-detail-name { flex: 1; min-width: 0; color: var(--hb-ink-2); overflow-wrap: anywhere; }
.hb-detail-value { font-weight: 700; text-align: right; overflow-wrap: anywhere; }
.hb-detail-note { margin-top: 10px; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-detail-source { margin-top: 12px; padding-top: 8px; border-top: 1px solid var(--hb-line); font-size: calc(11.5 * var(--hb-px, 1px)); text-align: right; color: var(--hb-muted); }

/* The dialog's close control, riding in its corner over the scrim \u2014 the same shape the photo strip and the
   host's own full-size layers use (the class is shared so one rule styles every corner close). */
.hb-overlay-close {
  position: absolute;
  top: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 9px;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  cursor: pointer;
}
.hb-overlay-close:hover { background: rgba(0, 0, 0, 0.65); }

/* The stats kinds (gauge, bullet, funnel, pareto, radar, control, bubble, box, treemap \u2014 StatFrame.tsx): every one is a
   single svg drawn at the card's measured width, so nothing here scales text or shapes; type is 11px and up. */
.hb-stat .hb-chart-plot { margin-top: 10px; }
.hb-gauge-big { font-weight: 800; letter-spacing: -0.03em; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
.hb-gauge-sub { font-size: calc(12 * var(--hb-px, 1px)); fill: var(--hb-muted); }
.hb-funnel-label, .hb-bullet-label { fill: var(--hb-ink-2); font-size: calc(12 * var(--hb-px, 1px)); }
.hb-funnel-value { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 650; font-variant-numeric: tabular-nums; }
.hb-funnel-conv { font-variant-numeric: tabular-nums; }
.hb-bullet-num { font-size: calc(12 * var(--hb-px, 1px)); }
.hb-radar-name { fill: var(--hb-ink-2); font-size: calc(12 * var(--hb-px, 1px)); }
.hb-bubble-name { fill: var(--hb-ink-2); font-size: calc(11.5 * var(--hb-px, 1px)); }
.hb-treemap-label { font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 650; fill: var(--hb-ink); pointer-events: none; }
.hb-treemap-value { font-size: calc(12 * var(--hb-px, 1px)); fill: var(--hb-ink-2); font-variant-numeric: tabular-nums; pointer-events: none; }
.hb-treemap-tile { cursor: pointer; }
.hb-pareto-bar, .hb-box-box { transition: opacity 0.15s var(--hb-ease-out); }
`;var Tw=`/* Photos */
.hb-photos { margin: 0; display: flex; flex-direction: column; gap: 8px; }
.hb-photo-strip {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 6px;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}
.hb-photo {
  position: relative;
  flex: 0 0 220px;
  min-width: 0;
  height: auto;
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-card);
  color: inherit;
  font: inherit;
  scroll-snap-align: start;
}
.hb-photo-open {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: stretch;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: zoom-in;
}
.hb-photo-open:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
.hb-photo-download {
  position: absolute;
  right: 8px;
  bottom: 8px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  font: inherit;
  font-size: calc(16 * var(--hb-px, 1px));
  line-height: 1;
  text-decoration: none;
  opacity: 0;
  transition: opacity 0.12s var(--hb-ease-out);
}
.hb-photo:hover .hb-photo-download,
.hb-photo:focus-within .hb-photo-download { opacity: 1; }
.hb-photo-label {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: zoom-in;
}
.hb-photo-label:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-photo-download:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
@media (hover: none) { .hb-photo-download { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .hb-photo-download { transition: none; } }
/* Four or more pictures read better as a grid: same cards and tokens, no sideways scroll. No model-written field. */
.hb-photos-grid .hb-photo-strip { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); overflow: visible; }
.hb-photos-grid .hb-photo { flex: initial; width: auto; }
/* In the full gallery the control sits on the right of the caption row, centred with it; the strip keeps it on the image. */
.hb-photos-grid .hb-photo-text { flex-direction: row; align-items: center; gap: 8px; }
.hb-photos-grid .hb-photo-download { position: static; flex: 0 0 28px; opacity: 1; }
@media (max-width: 520px) { .hb-photos-grid .hb-photo-strip { grid-template-columns: 1fr; } }
.hb-photo img { display: block; width: 100%; height: 150px; object-fit: cover; background: var(--hb-well); }
/* In the gallery each photo keeps the shape of a photo: the width sets the height, so a wide window adds columns. */
.hb-photos-grid .hb-photo img { height: auto; aspect-ratio: 4 / 3; }
.hb-photo-text { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px 10px; }
.hb-photo-caption {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(17 * var(--hb-px, 1px));
  font-weight: 600;
}
.hb-photo-source { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-photo-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 32px;
  background: rgba(0, 0, 0, 0.82);
  cursor: zoom-out;
  animation: hb-appear 0.18s var(--hb-ease-out);
}
.hb-photo-overlay img { margin: 0; max-width: 100%; max-height: calc(100% - 48px); border-radius: 10px; object-fit: contain; }
.hb-photo-overlay-text { max-width: 720px; text-align: center; font-size: calc(14 * var(--hb-px, 1px)); color: rgba(255, 255, 255, 0.92); }
.hb-photo-overlay-text span { color: rgba(255, 255, 255, 0.6); }
/* A photo with details: the \u24D8 rides its top-right corner on a frosted dot (it lies over the picture; the download
   control keeps the bottom-right). In a sideways strip the open details take the one place after it; in the grid
   they are a row right after the photo's own row (spanning every column, the photo's row filled first), so on a
   phone, where the grid is one column, they open under the photo tapped. */
.hb-photo-info > .hb-info-mark { position: absolute; top: 8px; right: 8px; z-index: 1; }
.hb-photo-info > .hb-info-mark:not([aria-expanded="true"]) { color: #fff; background: rgba(12, 8, 24, 0.42); backdrop-filter: blur(6px); }
.hb-photos .hb-info-peeks > .hb-info-peek-at > .hb-info-peek { margin-top: 0; }
.hb-photos-grid .hb-photo-strip:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-photos-grid .hb-photo-strip > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
`;var Nw=`/* Tables */
/* A table keeps its natural width (columns close together); the card hugs it. It scrolls inside the card: sideways
   when wider than the chat, down past 520px with the header kept in view. */
.hb-table-card { width: fit-content; max-width: 100%; padding: 4px 0 0; overflow: hidden; }
.hb-table-caption { padding: 10px 16px 2px; }
/* A structured table puts its caption in a real caption element, which would take its size from the table and so
   from the Desktop rule that sets every table in a reply to the smaller tool size. It carries the grid size itself. */
.hb-table-structured .hb-table-caption { font-size: calc(13 * var(--hb-px, 1px)); }
.hb-table-scroll { max-height: 520px; overflow: auto; }
.hb-table {
  border-collapse: separate;
  border-spacing: 0;
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(20 * var(--hb-px, 1px));
  font-variant-numeric: tabular-nums;
}
/* With 3 or more columns, a narrow chat scrolls the table rather than squeezing every column. */
.hb-table-wide { min-width: 420px; }
/* The size sits on the cells, not only on the table: Desktop gives every <table> in a reply its own smaller
   tool size (redesign.css, .aui-md table), which cells would otherwise inherit. */
.hb-table th, .hb-table td {
  font-size: calc(13.5 * var(--hb-px, 1px));
  height: 36px;
  padding: 8px 12px;
  border: 0;
  border-bottom: 1px solid var(--hb-line);
  background: none;
  text-align: left;
  vertical-align: middle;
  white-space: nowrap;
}
/* The header stays in view as the rows scroll; it is painted like the card so rows don't show through. */
.hb-table th {
  position: sticky;
  top: 0;
  z-index: 1;
  height: 34px;
  padding: 0;
  border-bottom-color: var(--hb-line-strong);
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
}
.hb-table th button {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 34px;
  padding: 0 12px;
  border: 0;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: pointer;
}
.hb-table th.hb-num button { justify-content: flex-end; }
.hb-table .hb-first, .hb-table th.hb-first button { padding-left: 16px; }
.hb-table td:last-child, .hb-table th:last-child button { padding-right: 16px; }
.hb-table tbody tr:last-child td { border-bottom: 0; }
.hb-table td.hb-first { font-weight: 600; }
.hb-table td.hb-num { text-align: right; }
.hb-table td.hb-wrap { min-width: 180px; white-space: normal; }
/* Sorting: a faint \u2195 on the header under the pointer, \u2191 or \u2193 on the sorted one. */
.hb-sort { opacity: 0; font-weight: 400; letter-spacing: 0; transition: opacity 0.12s var(--hb-ease-out); }
.hb-table th:hover .hb-sort, .hb-table th button:focus-visible .hb-sort { opacity: 0.6; }
.hb-table th.hb-sorted .hb-sort { opacity: 1; color: var(--hb-ink-2); }
/* The best row: an accent edge on its first cell and a chip; the best column: an accent line under its header. */
.hb-table tr.hb-best td.hb-first { box-shadow: inset 3px 0 0 var(--hb-accent); }
.hb-table th.hb-best-col { box-shadow: inset 0 -2px 0 var(--hb-accent); }
.hb-table .hb-chip { margin-left: 8px; vertical-align: 1px; padding: 0 7px; font-size: calc(11 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); letter-spacing: 0; text-transform: none; }
.hb-table th .hb-chip { margin-left: 4px; }
/* Changes: green for a rise, orange for a fall, with a small bar growing from the middle. */
.hb-table td.hb-up { color: var(--hb-good); }
.hb-table td.hb-down { color: var(--hb-warn); }
.hb-mini { display: inline-block; position: relative; width: 56px; height: 8px; margin-right: 8px; vertical-align: 0; }
.hb-mini-zero { position: absolute; top: -3px; bottom: -3px; left: 50%; width: 1px; background: var(--hb-line-strong); }
.hb-mini-bar { position: absolute; top: 0; bottom: 0; border-radius: 2px; background: currentColor; }
.hb-table td.hb-table-empty { color: var(--hb-muted); font-weight: 400; text-align: center; }
@media (prefers-reduced-motion: reduce) { .hb-sort { transition: none; } }
.hb-section .hb-table-card { background: none; border: 0; }
/* Structured tables: typed columns, local filter, pages, aggregates and source chips. */
/* Wider than the chat (a phone), the table scrolls sideways inside its card instead of being cut off. */
.hb-table-structured .hb-table-x { overflow-x: auto; overflow-y: hidden; }
.hb-table-structured .hb-table-grid > tbody > tr > td.hb-wrap { overflow-wrap: anywhere; }
.hb-table-structured .hb-table-grid { width: 100%; border-collapse: collapse; font-size: calc(13 * var(--hb-px, 1px)); }
/* The cell size is set on the cells of the grid itself, not on every cell below the card: a plain table opened in
   the details of a row is still a plain table and keeps its 13.5. */
.hb-table-grid > :is(thead, tbody, tfoot) > tr > td { font-size: calc(13 * var(--hb-px, 1px)); }
.hb-table-structured th, .hb-table-structured td { padding: 7px 10px; border-bottom: 1px solid var(--hb-line); text-align: left; vertical-align: top; }
.hb-table-structured th { color: var(--hb-ink-2); font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 700; }
.hb-table-structured .hb-align-right { text-align: right; font-variant-numeric: tabular-nums; }
.hb-table-structured .hb-align-center { text-align: center; }
.hb-table-structured tfoot td { color: var(--hb-ink-2); font-weight: 600; border-top: 1px solid var(--hb-line-strong); }
.hb-table-aggregate-label { color: var(--hb-muted); font-size: calc(11 * var(--hb-px, 1px)); font-weight: 400; }
.hb-table-sources { display: flex; flex-wrap: wrap; gap: 3px 8px; }
.hb-table-sources a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-table-source-hint { margin-left: 4px; color: var(--hb-muted); }
.hb-table-bar { display: flex; align-items: center; gap: 6px; min-width: 90px; }
.hb-table-bar-fill { display: block; flex: 1 1 auto; height: 6px; border-radius: 999px; background: var(--hb-accent); }
.hb-table-bar-value { flex: none; font-variant-numeric: tabular-nums; }
.hb-table-tools { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-top: 8px; }
.hb-table-tools input { min-width: 140px; max-width: 240px; padding: 5px 9px; border: 1px solid var(--hb-line-strong); border-radius: 8px; background: var(--hb-well); color: var(--hb-ink); font: inherit; font-size: calc(12 * var(--hb-px, 1px)); }
.hb-table-tools input:focus-visible, .hb-table-pages button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-table-pages { display: flex; align-items: center; gap: 8px; color: var(--hb-muted); font-size: calc(11.5 * var(--hb-px, 1px)); }
.hb-table-pages button { min-width: 26px; min-height: 26px; border: 1px solid var(--hb-line-strong); border-radius: 8px; background: var(--hb-well); color: var(--hb-ink); cursor: pointer; }
.hb-table-pages button:disabled { opacity: 0.4; cursor: default; }
/* The interactive card hugs its table. Both rows below it fill the card without contributing a width of their
   own, so the search field, the send pill and the page buttons wrap INSIDE the hug: opting in costs the tick
   column, never the width of a control, and a narrow card grows taller instead of wider. Scoped to the card
   that asked for ticks, so a plain structured table keeps #41's geometry exactly. */
.hb-table-interactive .hb-table-tools { width: 0; min-width: 100%; }
.hb-table-interactive .hb-table-tools input { flex: 1 1 140px; min-width: 0; }
/* The tick column: one checkbox, vertically centred, with the full row still clickable through its label-free cell. */
.hb-table-structured .hb-pick { width: 1%; padding-right: 0; vertical-align: middle; }
.hb-table-structured .hb-pick input { width: 15px; height: 15px; margin: 0; cursor: pointer; accent-color: var(--hb-accent); }
.hb-table-structured .hb-pick input:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-table-send { flex: none; }
/* The word after a tap WRAPS: a card hugging a narrow table grows taller rather than ever cutting the recovery
   instructions off, and it costs no width because it is pinned to the card it was given. The region is always
   there (and always announced); empty, it takes no space at all. */
.hb-table-status { width: 0; min-width: 100%; color: var(--hb-ink-2); font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(17 * var(--hb-px, 1px));
  white-space: normal; overflow-wrap: anywhere; }
.hb-table-status:not(:empty) { padding: 4px 16px 10px; }
/* A row with details: a tap on it opens them (not on its tick box or a link), in a row of their own under it. The
   first column stays in view while the table scrolls sideways, painted like the sticky header (the card's colour on
   the page's) so cells don't show through: the card's colour and a picked row's tint can both be see-through, and on
   a phone a tapped row stays hovered. Its header sits over the headers that slide under it. */
.hb-table-structured .hb-table-row-open { cursor: pointer; }
.hb-table-structured .hb-table-row-open:hover > td { background: var(--hb-well); }
.hb-table-structured .hb-table-sticky-first { position: sticky; left: 0; z-index: 1;
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface); }
.hb-table-structured .hb-table-row-open:hover > td.hb-table-sticky-first {
  background: linear-gradient(var(--hb-well), var(--hb-well)), linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface); }
.hb-table-structured th.hb-table-sticky-first { z-index: 2; }
.hb-table-structured .hb-table-sticky-first .hb-info-mark { margin-inline-start: 6px; margin-block: -2px; }
.hb-table-structured .hb-info-peek-row > td { padding: 0 8px 10px; border-bottom: 1px solid var(--hb-line); cursor: auto; }
/* While a row's details are open, the card fills the board (a narrow table's details get the board's width, not the
   table's) and is their size container: the details are as wide as the part of the table in view (100cqw) and stay put
   at its left edge while a wide table scrolls sideways. */
.hb-table-structured:has(.hb-info-peek-row) { width: 100%; container-type: inline-size; }
.hb-table-structured .hb-info-peek-row .hb-info-peek { margin-top: 4px; white-space: normal; position: sticky; left: 8px;
  box-sizing: border-box; width: calc(100cqw - 16px); }
`;var Aw=`/* List */
/* The list measures itself, so a narrow one (a phone, a side column) can drop what the words cannot spare. */
.hb-list { padding: 4px 0; overflow: hidden; container-type: inline-size; }
.hb-list-heading { padding: 8px 16px 2px; font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); }
.hb-list-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-top: 1px solid var(--hb-line);
  color: inherit;
  text-decoration: none;
}
.hb-list > .hb-list-row:first-child, .hb-list-heading + .hb-list-row { border-top: 0; }
.hb-list-link, .hb-list-open { cursor: pointer; transition: background 0.15s; }
.hb-list-link:hover, .hb-list-open:hover { background: var(--hb-well); }
/* A row with details: the \u24D8 closes the row at its right end. A row that sends or links keeps its own tap, so its \u24D8
   sits beside it: this wrapper draws the row line, and the button or link inside fills the rest. */
.hb-list-split { display: flex; align-items: center; border-top: 1px solid var(--hb-line); }
.hb-list > .hb-list-split:first-child, .hb-list-heading + .hb-list-split { border-top: 0; }
.hb-list-split > .hb-list-row { flex: 1 1 auto; min-width: 0; border-top: 0; padding-inline-end: 10px; }
.hb-list-split > .hb-info-mark { margin-inline-end: 16px; }
/* The open details sit under their row, inset like the row's own padding, the notch over the \u24D8. */
.hb-list > .hb-info-peek { margin: 4px 12px 10px; }
.hb-list-rank {
  flex: none;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.hb-list-photo { flex: none; width: 44px; height: 44px; border-radius: 12px; object-fit: cover; background: var(--hb-well); }
.hb-list-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-list-initial {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  color: #fff;
  font-size: calc(15 * var(--hb-px, 1px));
  font-weight: 700;
}
.hb-list-body { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.hb-list-title { font-size: calc(14.5 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); font-weight: 600; overflow-wrap: anywhere; }
.hb-list-subtitle {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 1px;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-list-value { flex: none; font-size: calc(14 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
/* The bar and the value share one right-hand block, so every track starts at the same x. In a list with bars the value
   column has a fixed width; a list without bars keeps the value at its natural width, as before. */
.hb-list-tail { flex: none; display: flex; align-items: center; gap: 8px; }
.hb-list-bars .hb-list-value { width: 6.5rem; text-align: right; overflow: hidden; text-overflow: ellipsis; }
.hb-list-bar { flex: none; width: 64px; height: 6px; border-radius: 999px; background: var(--hb-accent-soft); overflow: hidden; }
/* A narrow list keeps the names readable: the bars go (the value says the same), the value takes its natural width
   and the row tightens, so a 320px phone row reads "Apollo Hospitals \xB7 +28.9%", not one letter a line. */
@container (max-width: 380px) {
  .hb-list-row { gap: 10px; }
  .hb-list-bars .hb-list-bar { display: none; }
  .hb-list-bars .hb-list-value { width: auto; }
}
.hb-list-bar-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-accent); }
.hb-list-chevron { flex: none; color: var(--hb-muted); }
.hb-section .hb-list { padding: 0; }

/* List rows that send a message when tapped */
.hb-list-button {
  width: 100%;
  margin: 0;
  border: 0;
  border-top: 1px solid var(--hb-line);
  background: none;
  font: inherit;
  text-align: left;
}
.hb-list-button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
`;var Cw=`/* Heatmap */
.hb-heatmap { display: flex; flex-direction: column; gap: 8px; }
.hb-heat-grid { display: grid; gap: 4px; align-items: center; }
.hb-heat-col {
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
}
.hb-heat-row {
  max-width: 96px;
  padding-right: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
}
.hb-heat-cell {
  display: grid;
  place-items: center;
  min-width: 0;
  height: 32px;
  margin: 0;
  padding: 0 2px;
  overflow: hidden;
  border: 0;
  border-radius: 8px;
  color: var(--hb-ink);
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.hb-heat-cell:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; }
.hb-heat-picked { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-heat-picked b { font-weight: 600; color: var(--hb-ink); }
`;var Ew=`/* Flash cards: a grid of cards, each turning over in 3D on a tap to a softly tinted answer. A card grows with its
   text: both faces sit in one grid cell, so the longer side sets its height, and the cards in a row share the row's. */
.hb-flip { display: flex; flex-direction: column; gap: 8px; }
/* At most --hb-flip-cols columns (set from the card count so the last row isn't a lone card), at least 200px each. */
.hb-flip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(max(200px, calc((100% - (var(--hb-flip-cols, 4) - 1) * 10px) / var(--hb-flip-cols, 4))), 1fr));
  gap: 10px;
}
.hb-flip-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  perspective: 1000px;
}
.hb-flip-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 150px;
  transform-style: preserve-3d;
  transition: transform 0.5s var(--hb-ease-out);
}
/* A photo on any card makes every card at least as tall as a photo card needs, so the rows stay even. */
.hb-flip-tall .hb-flip-inner { min-height: 220px; }
.hb-flip-turned { transform: rotateY(180deg); }
.hb-flip-face {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow: hidden;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--hb-line);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
.hb-flip-front { background: var(--hb-card); }
.hb-flip-card:hover .hb-flip-front { border-color: var(--hb-line-strong); }
/* The answer side: a soft wash of the accent over the page colour, text in the normal ink. */
.hb-flip-back {
  transform: rotateY(180deg);
  background: linear-gradient(var(--hb-accent-soft), var(--hb-accent-soft)), var(--hb-surface);
  border-color: color-mix(in srgb, var(--hb-accent) 30%, transparent);
}
.hb-flip-card:focus-visible .hb-flip-face { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-flip-label {
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-flip-back .hb-flip-label { color: var(--hb-accent-ink); }
.hb-flip-question, .hb-flip-answer { flex: 1; display: flex; align-items: center; min-height: 0; }
.hb-flip-question { font-size: calc(14.5 * var(--hb-px, 1px)); line-height: 1.35; font-weight: 600; }
.hb-flip-answer { font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.45; }
.hb-flip-foot { display: flex; justify-content: space-between; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-flip-back img { display: block; flex: none; width: calc(100% + 28px); height: 96px; margin: -12px -14px 4px; object-fit: cover; }
@media (prefers-reduced-motion: reduce) {
  .hb-flip-inner, .hb-flip-turned { transition: none; transform: none; }
  .hb-flip-face, .hb-flip-back { transform: none; backface-visibility: visible; -webkit-backface-visibility: visible; transition: opacity 0.2s var(--hb-ease-out); }
  .hb-flip-inner:not(.hb-flip-turned) .hb-flip-back, .hb-flip-turned .hb-flip-front { opacity: 0; }
}
`;var Mw=`/* Flow: boxes joined by arrows, left to right (.hb-flow-right) or top to bottom (.hb-flow-down). A group is a dashed
   frame with its label (and count) on top; the lit box (from a steps block) gets the accent outline; boxes a walk
   hasn't reached are dimmed; a box's chips fade in when they change; a tapped box's note opens in a panel under the
   diagram. */
.hb-flow { display: flex; flex-direction: column; gap: 10px; }
.hb-flow-box { position: relative; width: 100%; min-width: 0; }
.hb-flow-chain { display: flex; margin: 0; padding: 0; list-style: none; }
.hb-flow-step { display: flex; align-items: center; min-width: 0; }
.hb-flow-right { flex-direction: row; align-items: stretch; }
.hb-flow-right .hb-flow-chain { flex-direction: row; }
.hb-flow-right .hb-flow-step { flex: 1 1 0; align-items: stretch; }
.hb-flow-right .hb-flow-arrow { align-self: center; }
.hb-flow-down, .hb-flow-down .hb-flow-chain { flex-direction: column; align-items: stretch; }
.hb-flow-down .hb-flow-step { flex-direction: column; align-items: stretch; }
.hb-flow-arrow { display: grid; place-items: center; flex: none; width: 24px; color: var(--hb-muted); }
.hb-flow-down .hb-flow-arrow { width: auto; height: 22px; }
.hb-flow-down .hb-flow-arrow svg { transform: rotate(90deg); }
.hb-flow-node {
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  gap: 6px;
  min-width: 0;
  min-height: 44px;
  margin: 0;
  padding: 8px 10px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 10px;
  background: var(--hb-surface);
  color: inherit;
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: 1.3;
  font-weight: 600;
  text-align: left;
  transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
}
.hb-flow-right .hb-flow-node { flex-direction: column; justify-content: center; text-align: center; }
button.hb-flow-node { cursor: pointer; }
button.hb-flow-node:hover { border-color: var(--hb-accent); }
button.hb-flow-node:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-flow-open { background: var(--hb-accent-soft); border-color: color-mix(in srgb, var(--hb-accent) 45%, transparent); }
.hb-flow-lit { border-color: var(--hb-accent); box-shadow: 0 0 0 2px var(--hb-accent); }
.hb-flow-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-flow-label { min-width: 0; }
.hb-flow-more { margin-left: auto; color: var(--hb-muted); font-weight: 400; }
.hb-flow-right .hb-flow-more { position: absolute; top: 2px; right: 6px; font-size: calc(12 * var(--hb-px, 1px)); }
.hb-flow-group {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 6px;
  border: 1px dashed var(--hb-line-strong);
  border-radius: 12px;
  background: var(--hb-card);
}
.hb-flow-group-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; }
.hb-flow-down .hb-flow-group-head { justify-content: flex-start; }
.hb-flow-group-label { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); text-align: center; }
.hb-flow-down .hb-flow-group-label { text-align: left; }
.hb-flow-down .hb-flow-node { flex-wrap: wrap; }
.hb-flow-holds { display: flex; flex-wrap: wrap; gap: 3px; animation: hb-flow-fade 0.2s var(--hb-ease-out); }
.hb-flow-right .hb-flow-holds { justify-content: center; }
.hb-flow-down .hb-flow-holds { flex-basis: 100%; }
@keyframes hb-flow-fade { from { opacity: 0; transform: translateY(-2px); } }
.hb-flow-chip {
  padding: 1px 6px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: var(--hb-well);
  color: var(--hb-ink-2);
  font: calc(11.5 * var(--hb-px, 1px))/calc(16 * var(--hb-px, 1px)) ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 400;
  white-space: nowrap;
}
.hb-flow-chip-accent { background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 700; }
/* A box the pass hasn't reached yet: faint, its chips only outlined. */
.hb-flow-idle { color: var(--hb-muted); }
.hb-flow-idle .hb-flow-holds { opacity: 0.6; }
.hb-flow-idle .hb-flow-chip { border-style: dashed; border-color: var(--hb-line-strong); background: none; color: var(--hb-muted); font-family: inherit; }
.hb-flow-packet {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  border-radius: 999px;
  background: var(--hb-accent);
  box-shadow: 0 0 0 4px var(--hb-accent-soft), 0 0 14px var(--hb-accent);
  opacity: 0;
  pointer-events: none;
}
.hb-flow-right .hb-flow-group > .hb-flow-chain { flex: 1; }
.hb-flow-panel {
  padding: 10px 12px;
  border-radius: 10px;
  background: linear-gradient(var(--hb-accent-soft), var(--hb-accent-soft)), var(--hb-surface);
  border: 1px solid color-mix(in srgb, var(--hb-accent) 30%, transparent);
}
.hb-flow-panel-title { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-accent-ink); }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-flow-note, :is(.hb-blocks, .hb-tag) p.hb-flow-note { margin: 2px 0 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.5; }
@media (prefers-reduced-motion: reduce) {
  .hb-flow-node { transition: none; }
  .hb-flow-holds { animation: none; }
}
`;var Rw=`/* Steps: one step at a time; its place top right, the step's title and text, an optional photo, then a row of dots
   and Back / Next. */
.hb-steps { display: flex; flex-direction: column; gap: 10px; }
.hb-steps-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.hb-steps-place {
  margin-left: auto;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-steps-body { display: flex; flex-direction: column; gap: 4px; min-height: 64px; }
.hb-steps-title { font-size: calc(15 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); font-weight: 650; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-steps-text, :is(.hb-blocks, .hb-tag) p.hb-steps-text { margin: 0; font-size: calc(14 * var(--hb-px, 1px)); line-height: 1.5; color: var(--hb-ink-2); }
.hb-steps-photo { display: block; width: 100%; max-height: 220px; margin-top: 6px; border-radius: 10px; object-fit: cover; }
.hb-steps-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.hb-steps-dots { display: flex; flex-wrap: wrap; gap: 2px; }
/* Each dot is a 24px target with a small mark inside. */
.hb-steps-dot {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.hb-steps-dot::after {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--hb-line-strong);
  transition: background 0.15s;
}
.hb-steps-dot-on::after { width: 18px; background: var(--hb-accent); }
.hb-steps-dot:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; border-radius: 999px; }
.hb-steps-moves { display: flex; gap: 6px; margin-left: auto; }
@media (prefers-reduced-motion: reduce) {
  .hb-steps-dot::after { transition: none; }
}
`;var Bw=`/* Layers: the stack on a canvas beside the slab's note, Back / Next and the slab list (side by side when there is
   room, else the list under the drawing). The note and Back / Next use the steps block's classes. */
.hb-layers { display: flex; flex-direction: column; gap: 10px; container-type: inline-size; }
.hb-layers-body { display: grid; gap: 14px; }
@container (min-width: 640px) { .hb-layers-body { grid-template-columns: minmax(0, 1fr) 230px; align-items: start; } }
.hb-layers-stage { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.hb-layers-canvas {
  display: block;
  width: 100%;
  height: clamp(280px, 52cqi, 440px);
  border: 1px solid var(--hb-line);
  border-radius: 12px;
  background: var(--hb-surface);
  cursor: grab;
  touch-action: pan-y;
}
.hb-layers-canvas:active { cursor: grabbing; }
.hb-layers-canvas:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-layers-hint, .hb-layers-caption, :is(.hb-blocks, .hb-tag) :is(p.hb-layers-hint, p.hb-layers-caption) { margin: 0; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-layers-caption, :is(.hb-blocks, .hb-tag) p.hb-layers-caption { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
.hb-layers-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
/* Top slab first, as in the drawing. */
.hb-layers-list { display: flex; flex-direction: column-reverse; gap: 4px; margin: 0; padding: 0; list-style: none; }
.hb-layers-slab {
  width: 100%;
  min-height: 32px;
  padding: 5px 10px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 8px;
  background: var(--hb-surface);
  color: var(--hb-ink-2);
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  text-align: left;
  cursor: pointer;
}
.hb-layers-slab[aria-pressed="true"] { border-color: var(--hb-accent); background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 650; }
.hb-layers-slab:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var Ow=`/* Progress: a track toward a goal, with checkpoints, threshold bands and segments */
.hb-progress {
  /* The card, its icon, the fill and the ring take the tone of the value: good by default, warn or bad from a band. */
  --hb-tone: var(--hb-good);
  background: color-mix(in srgb, var(--hb-tone) 9%, transparent);
  border-color: color-mix(in srgb, var(--hb-tone) 22%, transparent);
}
.hb-progress-tone-warn { --hb-tone: var(--hb-warn); }
.hb-progress-tone-bad { --hb-tone: var(--hb-bad); }
.hb-progress-head { display: flex; align-items: center; gap: 8px; }
.hb-progress-head .hb-card-title { min-width: 0; }
.hb-progress-icon { display: flex; color: var(--hb-tone); }
.hb-progress-amount {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-ink-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-progress-amount svg { color: var(--hb-tone); }
.hb-progress-pct {
  margin-left: 10px;
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 650;
  color: var(--hb-tone);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-progress-track {
  display: block;
  height: 8px;
  margin: 16px 0 4px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, var(--hb-tone) 20%, transparent);
}
.hb-progress-fill { transform-origin: left; animation: hb-grow 0.9s var(--hb-ease-out); }
.hb-progress-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-tone); }
.hb-progress-nodes { position: relative; height: 24px; margin-top: 16px; }
.hb-progress-track-steps { position: absolute; top: 8px; margin: 0; }
.hb-progress-fill-steps { position: absolute; top: 8px; height: 8px; }

/* A marked track: the ticks and their labels are placed over and under the bar, so the wrapper holds the positions. */
.hb-progress-line { position: relative; margin: 16px 0 4px; }
.hb-progress-line .hb-progress-track { position: relative; margin: 0; }
.hb-progress-track-zoned { position: relative; }
.hb-progress-band { position: absolute; top: 0; bottom: 0; }
.hb-progress-band-good { background: color-mix(in srgb, var(--hb-good) 34%, transparent); }
.hb-progress-band-warn { background: color-mix(in srgb, var(--hb-warn) 34%, transparent); }
.hb-progress-band-bad { background: color-mix(in srgb, var(--hb-bad) 34%, transparent); }
.hb-progress-mark {
  position: absolute;
  top: -3px;
  width: 2px;
  height: 14px;
  margin-left: -1px;
  border-radius: 1px;
  background: var(--hb-ink-2);
  opacity: 0.55;
  pointer-events: none;
}
.hb-progress-mark-labels { position: relative; height: 15px; margin-top: 6px; }
.hb-progress-mark-labels span {
  position: absolute;
  transform: translateX(-50%);
  max-width: 45%;
  overflow: hidden;
  font-size: calc(11 * var(--hb-px, 1px));
  line-height: calc(15 * var(--hb-px, 1px));
  font-weight: 500;
  color: var(--hb-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* Parts of one track: each starts where the last ended, cut apart by a hairline of the panel behind them. The track
   under them stays neutral, so the part that is still empty never reads as another green stage. */
.hb-progress-track-parts { background: var(--hb-well); }
.hb-progress-seg { position: absolute; top: 0; bottom: 0; }
.hb-progress-seg + .hb-progress-seg { border-left: 2px solid var(--hb-surface); }
.hb-progress-seg-good { background: var(--hb-good); }
.hb-progress-seg-warn { background: var(--hb-warn); }
.hb-progress-seg-bad { background: var(--hb-bad); }
.hb-progress-dot-good { background: var(--hb-good); }
.hb-progress-dot-warn { background: var(--hb-warn); }
.hb-progress-dot-bad { background: var(--hb-bad); }

/* Ring and gauge: one stroked path, the toned part drawn over the track, the figure in the middle. */
.hb-progress-ring { position: relative; width: 132px; margin: 10px auto 2px; }
.hb-progress-ring svg { display: block; width: 100%; height: auto; overflow: visible; }
.hb-progress-ring-track {
  fill: none;
  stroke: color-mix(in srgb, var(--hb-tone) 20%, transparent);
  stroke-width: 10;
  stroke-linecap: round;
}
.hb-progress-ring-fill { fill: none; stroke: var(--hb-tone); stroke-width: 10; }
.hb-progress-ring-good { stroke: var(--hb-good); }
.hb-progress-ring-warn { stroke: var(--hb-warn); }
.hb-progress-ring-bad { stroke: var(--hb-bad); }
/* A tick across the ring, in the same ink as the bar's mark, so it reads on a pale and on a dark card. */
.hb-progress-ring-mark { stroke: var(--hb-ink-2); stroke-width: 3; stroke-linecap: round; opacity: 0.55; }
.hb-progress-ring-pct {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: calc(20 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--hb-ink);
  font-variant-numeric: tabular-nums;
}
.hb-progress-ring-dash .hb-progress-ring-pct { padding-bottom: 12px; }

@media (prefers-reduced-motion: reduce) {
  .hb-progress-fill { animation: none; }
}
`;var zw=`/* Streak */
.hb-streak { padding: 0; overflow: hidden; }
.hb-streak-head { display: flex; align-items: center; gap: 12px; padding: 14px 16px 12px; }
.hb-streak-label {
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--hb-accent-ink);
}
.hb-streak-count {
  font-size: calc(32 * var(--hb-px, 1px));
  line-height: calc(38 * var(--hb-px, 1px));
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.hb-streak-count span { text-transform: capitalize; }
.hb-streak-medal {
  flex: none;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-left: auto;
  border-radius: 999px;
  color: #fff;
  background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--hb-chart-2) 45%, #fff), var(--hb-chart-2) 55%,
    color-mix(in srgb, var(--hb-chart-2) 75%, #000));
  box-shadow: 0 8px 20px -8px color-mix(in srgb, var(--hb-chart-2) 70%, transparent);
}
.hb-streak-week { display: grid; padding: 12px 8px; border-top: 1px solid var(--hb-line); }
.hb-streak-day { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.hb-streak-day-label { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-streak-done {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-streak-date {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  font-size: calc(16 * var(--hb-px, 1px));
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-streak-dot { width: 4px; height: 4px; border-radius: 999px; }
.hb-streak-today .hb-streak-day-label, .hb-streak-today .hb-streak-date { font-weight: 700; color: var(--hb-ink); }
.hb-streak-today .hb-streak-dot { background: var(--hb-ink-2); }
`;var _w=`/* A row of pill buttons (the pills themselves are in styles/shared.css). */
.hb-actions { display: flex; flex-wrap: wrap; gap: 8px; }
`;var Lw=`/* Tiles: cover cards. Every card keeps the cover shape \u2014 its height comes from its aspect-ratio, never from the
   text, so rows stay even however long a reason is. The reason reads in up to three lines (the reader cuts it to
   about 120 characters between words), in full white with a shadow, and the photo stays bright: only the caption
   block darkens behind the text, there is no overlay over the whole card. */
.hb-tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.hb-tile {
  position: relative;
  display: block;
  aspect-ratio: 1 / 1.05;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 20px;
  color: #fff;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: transform 0.15s var(--hb-ease-out);
}
.hb-tile:hover { transform: translateY(-1px); }
.hb-tile:active { transform: scale(0.98); }
.hb-tile:disabled { cursor: default; transform: none; }
.hb-tile-static { cursor: default; }
.hb-tile-static:hover,
.hb-tile-static:active { transform: none; }
/* A tile with details sits in a cell that takes its place in the grid, the \u24D8 in the cell's top-right corner on a
   frosted dot (it lies over a photo). A tile with neither run nor ask opens its details on a tap. The open details
   are a row of the grid right after the tile's own row: they span every column, and dense packing fills the tile's
   row first, so on a phone, where the grid wraps, they open under the tile tapped. */
.hb-tile-cell { position: relative; min-width: 0; }
.hb-tile-cell > .hb-tile { width: 100%; }
.hb-tile-open { cursor: pointer; }
.hb-tile-cell > .hb-info-mark { position: absolute; top: 8px; right: 8px; z-index: 1; }
.hb-tile-cell > .hb-info-mark:not([aria-expanded="true"]) { color: #fff; background: rgba(12, 8, 24, 0.42); backdrop-filter: blur(6px); }
.hb-tiles:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-tiles > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
.hb-tile:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tile img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hb-tile-icon {
  position: absolute;
  top: 12px;
  left: 12px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(8px);
}
/* The scrim is localized: it is the caption block's own background, so it fades in over the text and nowhere
   else \u2014 the photo above the caption keeps its full brightness. It is already dark by the title (the top third of
   the fade does most of the work), so a title over snow or sky reads as well as the lines under it. */
.hb-tile-text {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 30px 12px 12px 14px;
  background: linear-gradient(180deg, rgba(12, 8, 24, 0) 0%, rgba(12, 8, 24, 0.46) 34%, rgba(12, 8, 24, 0.72) 100%);
}
.hb-tile-title { font-size: calc(15.5 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: -0.01em; text-shadow: 0 1px 8px rgba(0, 0, 0, 0.3); }
.hb-tile-subtitle {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: calc(12.5 * var(--hb-px, 1px));
  line-height: calc(16 * var(--hb-px, 1px));
  color: #fff;
  text-shadow: 0 1px 2px rgba(12, 8, 24, 0.55);
}
@media (prefers-reduced-motion: reduce) {
  .hb-tile { transition: none; }
}
`;var Dw=`/* Checklist */
.hb-checklist { display: flex; flex-direction: column; }
.hb-checklist-head { display: flex; align-items: baseline; gap: 8px; }
.hb-checklist-head .hb-card-title { flex: 1; min-width: 0; }
.hb-checklist-count {
  margin-left: auto;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-checklist-count-done { color: var(--hb-good); }
.hb-checklist-track { display: block; height: 6px; margin: 8px 0 4px; overflow: hidden; border-radius: 999px; background: var(--hb-well); }
.hb-checklist-fill { display: block; width: 100%; height: 100%; border-radius: 999px; background: var(--hb-good); transform-origin: left; transition: transform 0.3s var(--hb-ease-out); }
.hb-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.hb-checklist-compact { display: flex; gap: 4px; margin: 8px 0 4px; }
.hb-check-seg {
  flex: 1 1 0; min-width: 8px; height: 18px; padding: 0; border: 1px solid var(--hb-line-strong);
  border-radius: 5px; background: var(--hb-well); cursor: pointer; transition: background 0.15s, border-color 0.15s;
}
.hb-check-seg.hb-check-active { border-color: var(--hb-accent); background: var(--hb-accent-soft); }
.hb-check-seg.hb-check-blocked { border-color: var(--hb-warn); background: color-mix(in srgb, var(--hb-warn) 22%, transparent); }
.hb-check-seg.hb-check-skipped { border-style: dashed; border-color: var(--hb-muted); }
.hb-check-seg.hb-check-on { border-color: var(--hb-good); background: var(--hb-good); }
.hb-check-seg.hb-check-pointer { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-check-seg:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-checklist-group-label { padding: 10px 0 2px; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); }
.hb-check {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 7px 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
/* An item with details: the \u24D8 ends the row, level with the first line; the tick button takes the rest. The open details
   sit under the row, the notch under the \u24D8. */
.hb-checklist-row-info { display: flex; align-items: flex-start; }
.hb-checklist-row-info > .hb-check { flex: 1 1 0; width: auto; min-width: 0; }
.hb-checklist-row-info > .hb-info-mark { margin: 6px 0 0 8px; }
.hb-checklist-group > .hb-info-peek, .hb-checklist-plain > .hb-info-peek { margin: 2px 0 8px; }
.hb-check:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 8px; }
.hb-check-mark {
  flex: none;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin-top: 0.5px;
  border: 2px solid var(--hb-line-strong);
  border-radius: 999px;
  color: var(--hb-muted);
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: background 0.15s, border-color 0.15s;
}
/* The state is a shape on the same 22px mark, so no icon has to carry it: a dot for the item being worked on, a bar
   for one that cannot move, a dashed ring for one dropped on purpose. */
.hb-check-mark::after { content: ""; display: block; border-radius: 999px; }
.hb-check-active .hb-check-mark { border-color: var(--hb-accent); }
.hb-check-active .hb-check-mark::after { width: 8px; height: 8px; background: var(--hb-accent); }
.hb-check-blocked .hb-check-mark { border-color: var(--hb-warn); }
.hb-check-blocked .hb-check-mark::after { width: 10px; height: 2px; background: var(--hb-warn); }
.hb-check-skipped .hb-check-mark { border-style: dashed; border-color: var(--hb-muted); }
.hb-check-pointer .hb-check-mark { border-color: var(--hb-accent); }
.hb-check-on .hb-check-mark { border-color: var(--hb-good); background: var(--hb-good); color: var(--hb-surface); }
.hb-check-text { flex: 1; min-width: 0; font-size: calc(14.5 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); transition: color 0.15s; }
.hb-check-line { display: flex; align-items: baseline; gap: 8px; }
.hb-check-label { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.hb-check-state { flex: none; font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); white-space: nowrap; }
.hb-check-blocked .hb-check-state { color: var(--hb-warn); }
.hb-check-owner { flex: none; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); white-space: nowrap; }
.hb-check-note { display: block; margin-top: 2px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); color: var(--hb-muted); overflow-wrap: anywhere; }
.hb-check-source { display: block; margin-top: 1px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-check-on .hb-check-text { color: var(--hb-muted); }
.hb-check-on .hb-check-label { text-decoration: line-through; text-decoration-thickness: 1px; }
@media (prefers-reduced-motion: reduce) {
  .hb-checklist-fill, .hb-check-mark, .hb-check-text, .hb-check-seg { transition: none; }
}
`;var Hw=`/* Calculator; a form's slider uses the same .hb-calc-head, .hb-calc-label, .hb-calc-value and .hb-range. */
.hb-calc { display: flex; flex-direction: column; }
/* At the top of a reply sliders stop at 720px rather than stretching across a wide board, placed or not; in a
   layout block they fill their place. */
.hb-blocks > .hb-calc, .hb-blocks > .hb-place > .hb-calc,
.hb-blocks > .hb-slot > .hb-calc, .hb-blocks > .hb-slot > .hb-place > .hb-calc { max-width: 720px; }
.hb-calc-slider { display: block; padding: 8px 0; }
.hb-calc-head { display: flex; align-items: baseline; gap: 8px; }
.hb-calc-label { flex: 1; min-width: 0; font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-calc-value { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-range { display: block; width: 100%; margin: 8px 0 0; accent-color: var(--hb-accent); cursor: pointer; }
.hb-calc-ends { display: flex; justify-content: space-between; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-calc-results { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; margin-top: 8px; }
/* A calculator's live chart sits in the calculator's card, so it drops its own card look. */
.hb-calc > .hb-chart { margin-top: 10px; padding: 10px 0 0; border: 0; border-top: 1px solid var(--hb-line); border-radius: 0; background: none; }
.hb-calc-result { min-width: 0; padding: 10px 14px; border-radius: 14px; background: var(--hb-accent-soft); }
.hb-calc-result-label { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-accent-ink); }
.hb-calc-result-value {
  margin-top: 2px;
  font-size: calc(20 * var(--hb-px, 1px));
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
`;var $w=`/* Simulation: a title with the view switch, then Play, the time scrubber and the sliders, then the piles of dots or
   the line chart. The sliders use the calculator's .hb-calc-slider and .hb-range; the legend the chart's. */
.hb-sim { display: flex; flex-direction: column; gap: 12px; container-type: inline-size; }
.hb-blocks > .hb-sim, .hb-blocks > .hb-place > .hb-sim,
.hb-blocks > .hb-slot > .hb-sim, .hb-blocks > .hb-slot > .hb-place > .hb-sim { max-width: 720px; }
.hb-sim-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; }
.hb-sim-switch { display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; background: var(--hb-well); }
.hb-sim-switch button {
  min-height: 30px;
  padding: 5px 12px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--hb-ink-2);
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  cursor: pointer;
}
.hb-sim-switch button[aria-pressed="true"] { background: var(--hb-surface); color: var(--hb-ink); box-shadow: 0 1px 2px var(--hb-line-strong); }
.hb-sim-switch button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; }
.hb-sim-controls { display: grid; grid-template-columns: 1fr; gap: 0 18px; align-items: center; }
@container (min-width: 560px) { .hb-sim-controls { grid-template-columns: auto 1fr 1fr; } }
.hb-sim-play { justify-self: start; }
.hb-sim-piles { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
.hb-sim-pile { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hb-sim-pile-name { font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-sim-amount { font-size: calc(20 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; }
.hb-sim-canvas { display: block; width: 100%; border-bottom: 1px solid var(--hb-line-strong); }
.hb-sim-chart { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.hb-sim-chart svg { display: block; overflow: visible; }
.hb-sim-chart text { font-size: calc(11 * var(--hb-px, 1px)); fill: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-sim-grid { stroke: var(--hb-line); }
.hb-sim-line { fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
.hb-sim-point { fill: currentColor; stroke: var(--hb-surface); stroke-width: 2; }
`;var Uw=`/* Form: at most 720px wide at the top of a reply (like a calculator), placed or not, filling its place in a
   layout block. */
.hb-blocks > .hb-form, .hb-blocks > .hb-place > .hb-form,
.hb-blocks > .hb-slot > .hb-form, .hb-blocks > .hb-slot > .hb-place > .hb-form { max-width: 720px; }
.hb-form-field { display: block; padding: 8px 0; }
.hb-form fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
.hb-form-sent fieldset { opacity: 0.6; }
.hb-form-label { display: block; margin-bottom: 6px; font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-input {
  display: block;
  width: 100%;
  min-width: 0;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 12px;
  background: var(--hb-surface);
  color: var(--hb-ink);
  font: inherit;
  font-size: calc(14 * var(--hb-px, 1px));
  color-scheme: light dark;
}
textarea.hb-input { height: auto; padding: 8px 12px; line-height: calc(20 * var(--hb-px, 1px)); resize: vertical; }
.hb-input:focus { outline: 2px solid var(--hb-accent); outline-offset: -1px; }
.hb-input::placeholder { color: var(--hb-muted); }
.hb-options { display: flex; flex-wrap: wrap; gap: 8px; }
.hb-option {
  min-height: 34px;
  max-width: 100%;
  margin: 0;
  padding: 6px 14px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 999px;
  background: none;
  color: var(--hb-ink);
  font: inherit;
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  text-align: left;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.hb-option:hover { background: var(--hb-well); }
.hb-option-on, .hb-option-on:hover { border-color: var(--hb-accent); background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 600; }
.hb-option:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-option:disabled { cursor: default; }
.hb-form-foot { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: 8px; }
.hb-form-done { flex: 1; font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-good); }
/* Form extras: group headings, option notes, a select's note and a slider's end words */
.hb-form-group { padding: 12px 0 0; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); }
.hb-option-note { display: block; font-size: calc(11.5 * var(--hb-px, 1px)); line-height: calc(15 * var(--hb-px, 1px)); font-weight: 400; color: var(--hb-muted); }
.hb-option-on .hb-option-note { color: var(--hb-accent-ink); }
.hb-form-note { display: block; margin-top: 4px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-form-ends { display: flex; justify-content: space-between; gap: 8px; margin-top: 2px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
@media (prefers-reduced-motion: reduce) {
  .hb-option { transition: none; }
}
`;var Iw=`/* briefing: Today's sky band. Fixed sky gradients with white text (every stop at least 4.5:1, a test checks); the counts
   sit on soft tinted chips, not loud badges. */
.hb-brief { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 8px; padding: 14px 18px;
  border-radius: 18px; color: #fff; background: linear-gradient(160deg, #1d4fa3, #3a6cc0); }
.hb-brief::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .5; }
.hb-brief > * { position: relative; z-index: 1; }
.hb-brief-clear { background: linear-gradient(160deg, #1d4fa3 0%, #2c62bd 60%, #3a6cc0 100%); }
.hb-brief-cloud { background: linear-gradient(160deg, #3f4c63 0%, #55637c 60%, #66748c 100%); }
.hb-brief-rain { background: linear-gradient(160deg, #34435b 0%, #4d5e78 55%, #5f708a 100%); }
.hb-brief-rain::after { background: repeating-linear-gradient(105deg, transparent 0 13px, rgba(255, 255, 255, .08) 13px 14px); }
.hb-brief-snow { background: linear-gradient(160deg, #4a5d7c 0%, #5a6d8c 60%, #627592 100%); }
.hb-brief-storm { background: linear-gradient(160deg, #262f45 0%, #44506b 60%, #5a6680 100%); }
.hb-brief-fog { background: linear-gradient(160deg, #525a68 0%, #646d7b 60%, #6b7482 100%); }
.hb-brief-night { background: linear-gradient(160deg, #141b38 0%, #2a3566 60%, #45508a 100%); }
.hb-brief-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 6px 16px; }
.hb-brief-hello { display: flex; flex-direction: column; min-width: 0; }
.hb-brief-date { font-size: calc(12 * var(--hb-px, 1px)); opacity: .85; }
.hb-brief h2 { margin: 2px 0 0; font-size: calc(19 * var(--hb-px, 1px)); line-height: 1.2; font-weight: 700; letter-spacing: -0.01em; color: #fff; }
.hb-brief-wx { display: flex; flex-direction: column; align-items: flex-end; text-align: right; }
.hb-brief-temp { font-size: calc(26 * var(--hb-px, 1px)); line-height: 1; font-weight: 700; font-variant-numeric: tabular-nums; }
.hb-brief-sky { margin-top: 2px; font-size: calc(12 * var(--hb-px, 1px)); opacity: .9; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-brief-line, :is(.hb-blocks, .hb-tag) p.hb-brief-line { margin: 0; font-size: calc(15 * var(--hb-px, 1px)); line-height: 1.4; font-weight: 600; }
.hb-brief-bad, .hb-brief-good { padding: 1px 6px; border-radius: 6px; }
.hb-brief-bad { background: rgba(255, 110, 110, .3); }
.hb-brief-good { background: rgba(110, 230, 160, .26); }
`;var jw=`/* tracker: Needs you | Handled. Small and quiet: an 11px state pill, 18px count badges, a 3px coloured edge by
   state, outline help buttons, one solid pay link. */
.hb-tr { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-tr-switch { align-self: flex-start; display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; background: var(--hb-well); }
.hb-tr-switch button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px;
  border-radius: 999px; font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-tr-switch button[aria-selected="true"] { background: var(--hb-surface); color: var(--hb-ink); box-shadow: 0 1px 3px rgba(15, 20, 30, .14); }
.hb-tr-switch button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tr-badge { min-width: 18px; height: 18px; padding: 0 6px; border-radius: 999px; display: inline-grid; place-items: center;
  font-size: calc(11 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; background: var(--hb-line-strong); color: var(--hb-ink); }
.hb-tr-badge-red { background: #d63b2f; color: #fff; }
.hb-tr-badge-green { background: var(--hb-good); color: #fff; }
.hb-tr-pulse { animation: hb-tr-pulse 1.2s ease 1; }
@keyframes hb-tr-pulse { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--hb-good) 60%, transparent); }
  100% { box-shadow: 0 0 0 8px transparent; } }
.hb-tr-list { display: flex; flex-direction: column; gap: 8px; }
.hb-tr-card, .hb-tr-row { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 10px 12px;
  border: 1px solid var(--hb-line); border-left: 3px solid var(--hb-line-strong); border-radius: 12px; background: var(--hb-card); }
.hb-tr-overdue { border-left-color: #d63b2f; }
.hb-tr-today, .hb-tr-soon { border-left-color: #e08a1e; }
.hb-tr-closed { border-left-color: var(--hb-good); background: color-mix(in srgb, var(--hb-good) 7%, var(--hb-card)); }
.hb-tr-protected { border-left-color: #d63b2f; }
.hb-tr-top { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.hb-tr-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; line-height: 1.3; min-width: 0; overflow-wrap: anywhere; }
.hb-tr-amount { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-tr-pill { align-self: flex-start; display: inline-flex; align-items: center; gap: 5px; padding: 3px 7px; border-radius: 999px;
  font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.2; font-weight: 600; background: var(--hb-well); color: var(--hb-muted); }
.hb-tr-pill::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.hb-tr-pill-overdue { color: #c4321f; background: color-mix(in srgb, #d63b2f 12%, transparent); }
.hb-tr-pill-today, .hb-tr-pill-soon { color: #9a5a00; background: color-mix(in srgb, #e08a1e 14%, transparent); }
.dark .hb-tr-pill-overdue { color: #ff9a8a; }
.dark .hb-tr-pill-today, .dark .hb-tr-pill-soon { color: #ffc46b; }
.hb-tr-acts { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.hb-tr-go, .hb-tr-help { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; padding: 4px 10px; border-radius: 999px; line-height: 1.3; }
.hb-tr-go { background: var(--hb-accent); color: var(--hb-on-accent); text-decoration: none; }
.hb-tr-help { all: unset; cursor: pointer; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; padding: 3px 10px; border-radius: 999px;
  border: 1px solid var(--hb-accent); color: var(--hb-accent-ink); }
.hb-tr-go:focus-visible, .hb-tr-help:focus-visible, .hb-tr-link:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tr-verb { font-size: calc(11 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); white-space: nowrap; }
.hb-tr-closed .hb-tr-verb { color: var(--hb-good); }
.hb-tr-protected .hb-tr-verb { color: #c4321f; }
.dark .hb-tr-protected .hb-tr-verb { color: #ff9a8a; }
.hb-tr-why { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-tr-link { all: unset; cursor: pointer; align-self: flex-start; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); text-decoration: underline;
  text-underline-offset: 3px; }
.hb-tr-details summary { cursor: pointer; width: max-content; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-tr-details dl { display: grid; grid-template-columns: max-content 1fr; gap: 3px 10px; margin: 6px 0 0; padding: 8px 10px;
  border-radius: 8px; background: var(--hb-well); font-size: calc(12 * var(--hb-px, 1px)); }
.hb-tr-details dt { color: var(--hb-muted); }
.hb-tr-details dd { margin: 0; min-width: 0; overflow-wrap: anywhere; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-tr-empty, :is(.hb-blocks, .hb-tag) p.hb-tr-empty { margin: 0; font-size: calc(13 * var(--hb-px, 1px)); color: var(--hb-muted); }
@media (prefers-reduced-motion: reduce) { .hb-tr-pulse { animation: none; } }
`;var Yw=`/* prepared: photo ideas, two by two, captions on a dark scrim; small, quiet buttons. */
.hb-prep { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-prep-label { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--hb-muted); }
.hb-prep-group { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border: 1px solid var(--hb-line);
  border-radius: 12px; background: var(--hb-card); }
.hb-prep-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.hb-prep-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; }
.hb-prep-date { font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); white-space: nowrap; }
.hb-prep-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.hb-prep-idea { all: unset; cursor: pointer; position: relative; overflow: hidden; border-radius: 10px; aspect-ratio: 4 / 3;
  max-width: 100%; background: linear-gradient(140deg, #6b7a99, #a3b0c7); }
.hb-prep-idea img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hb-prep-idea:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-prep-cap { position: absolute; inset: auto 0 0 0; padding: 16px 8px 6px; color: #fff; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600;
  line-height: 1.25; background: linear-gradient(180deg, transparent, rgba(10, 8, 20, .72)); display: flex; flex-direction: column; }
.hb-prep-cap small { font-size: calc(10.5 * var(--hb-px, 1px)); font-weight: 500; opacity: .85; }
.hb-prep-ask { all: unset; cursor: pointer; align-self: flex-start; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; padding: 3px 10px;
  border-radius: 999px; border: 1px solid var(--hb-accent); color: var(--hb-accent-ink); }
.hb-prep-ask:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var Gw=`/* calendar: one flat, wide strip after Odie's Today. Date | next event and the day's events | the week. It stacks on
   a phone. */
.hb-blocks .hb-cal { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 18px;
  padding: 12px 16px; border-radius: 22px;
  background: linear-gradient(110deg, color-mix(in srgb, #8a63d2 12%, var(--hb-card)),
    color-mix(in srgb, #e86aa6 9%, var(--hb-card)) 80%); }
@media (max-width: 760px) { .hb-blocks .hb-cal { grid-template-columns: auto minmax(0, 1fr); }
  .hb-cal-week { grid-column: 1 / -1; } }

.hb-cal-date { display: flex; flex-direction: column; align-items: center; min-width: 76px; padding-right: 16px;
  border-right: 1px solid var(--hb-line); }
.hb-cal-weekday { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--hb-ink-2); }
.hb-cal-day { font-size: calc(44 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
.hb-cal-month { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); white-space: nowrap; }

.hb-cal-mid { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.hb-cal-next-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; min-width: 0; }
.hb-cal-title { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-ink-2); }
.hb-cal-next { display: inline-flex; align-items: baseline; gap: 8px; min-width: 0; }
.hb-cal-next-when { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-accent); }
.hb-cal-next-time { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; }
.hb-cal-next-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-cal-ask { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 12px;
  border-radius: 99px; background: var(--hb-ink); color: var(--hb-surface, #fff); font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600;
  margin-left: auto; }
.hb-cal-ask:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-cal-events { list-style: none; margin: 0; padding: 0 28px 2px 0; display: flex; gap: 5px; overflow-x: auto; overflow-y: hidden;
  scrollbar-width: none; mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
  -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent); }
.hb-cal-events li { flex: 0 0 auto; display: inline-flex; align-items: baseline; gap: 4px; padding: 2px 8px;
  border-radius: 99px; background: color-mix(in srgb, var(--hb-surface, #fff) 70%, transparent);
  border: 1px solid var(--hb-line); font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.5; white-space: nowrap; }
.hb-cal-event-time { font-weight: 700; color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-cal-event-title { font-weight: 500; }
.hb-cal-empty { font-size: calc(13 * var(--hb-px, 1px)); color: var(--hb-muted); }

.hb-cal-week { list-style: none; margin: 0; padding: 3px; display: grid; grid-template-columns: repeat(7, 30px); gap: 2px;
  border-radius: 16px; background: color-mix(in srgb, var(--hb-surface, #fff) 70%, transparent); border: 1px solid var(--hb-line); }
@media (max-width: 760px) { .hb-cal-week { grid-template-columns: repeat(7, minmax(0, 1fr)); } }
.hb-cal-week li { display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 3px 0; border-radius: 10px;
  font-size: calc(10 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-cal-week li b { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-cal-week li i { width: 4px; height: 4px; border-radius: 50%; }
.hb-cal-week li.has-events i { background: var(--hb-accent); }
.hb-cal-week li.is-selected { background: var(--hb-ink); color: var(--hb-surface, #fff); }
.hb-cal-week li.is-selected b { color: var(--hb-surface, #fff); }
.hb-cal-week li.is-selected.has-events i { background: var(--hb-surface, #fff); }
/* An event with details: a tap anywhere on it opens them, the \u24D8 follows its name (smaller than elsewhere, with no
   height of its own, so the pill keeps its size; its centre stays within 2px of where the peek's notch aims), and the
   open details take one full-width row of the card (core/info/ItemPeek.tsx): after the strip when wide, between the
   events and the week when stacked on a phone. Shut, the row draws nothing (info.css), so it adds no grid gap. */
.hb-cal-event-open { cursor: pointer; }
.hb-cal-event-open > .hb-info-mark { width: 18px; height: 18px; margin: -4px 0; }
.hb-cal-event-open > .hb-info-mark svg { width: 14px; height: 14px; }
.hb-cal > .hb-info-peeks { grid-column: 1 / -1; }
.hb-cal > .hb-info-peeks > .hb-info-peek-at > .hb-info-peek { margin-top: 0; }
@media (max-width: 760px) { .hb-cal > .hb-info-peeks { order: 1; } .hb-cal > .hb-cal-week { order: 2; } }
`;var Xw=`/* upnext: Odie's Up Next cards. Each card takes its kind's two pastel colours (--ka, --kb from EventArt's kindVars),
   and the deep night pair in dark mode (--kda, --kdb). */
.hb-up { display: flex; flex-direction: column; gap: 10px; container-type: inline-size; }
.hb-up-row { --up-n: 2; }
/* Only whole cards: as many as fit the width (about 160px or more each), never one sliced at the edge. The rest
   scroll in, a card at a time. */
@container (min-width: 520px) { .hb-up-row { --up-n: 3; } }
@container (min-width: 700px) { .hb-up-row { --up-n: 4; } }
@container (min-width: 880px) { .hb-up-row { --up-n: 5; } }
@container (min-width: 1060px) { .hb-up-row { --up-n: 6; } }
.hb-up-heading { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-ink-2); }
.hb-up-row { display: flex; gap: 12px; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; padding: 2px 0 8px;
  scrollbar-width: none; }
.hb-up-card { all: unset; box-sizing: border-box; cursor: pointer; scroll-snap-align: start; flex: 0 0 calc((100% - (var(--up-n) - 1) * 12px) / var(--up-n));
  min-width: 0; min-height: 168px; padding: 12px; border-radius: 24px; display: flex; flex-direction: column;
  background: linear-gradient(150deg, var(--ka), var(--kb)); color: #1d1a2c; border: 1px solid rgba(255, 255, 255, .6);
  box-shadow: 0 14px 30px -22px rgba(40, 30, 70, .45); transition: transform .15s var(--hb-ease-out); }
.dark .hb-up-card { background: linear-gradient(150deg, var(--kda), var(--kdb)); color: #f4f2fb; border-color: rgba(255, 255, 255, .08); }
.hb-up-card:hover { transform: translateY(-2px); }
.hb-up-card:active { transform: scale(.98); }
.hb-up-card:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
/* A card with details sits in a cell that takes its place in the row; the \u24D8 is in the cell's bottom-right corner,
   where nothing else of the card is (the art is top-right). The open details sit once after the row (in the compact
   grid, right after the card: see there). */
.hb-up-cell { position: relative; display: flex; flex: 0 0 calc((100% - (var(--up-n) - 1) * 12px) / var(--up-n)); min-width: 0;
  scroll-snap-align: start; }
.hb-up-cell > .hb-up-card { flex: 1 1 auto; }
.hb-up-cell > .hb-info-mark { position: absolute; right: 8px; bottom: 8px; z-index: 1; opacity: .7; }
.hb-up-cell > .hb-info-mark:not([aria-expanded="true"]):not(:hover) { color: #1d1a2c; }
.dark .hb-up-cell > .hb-info-mark:not([aria-expanded="true"]):not(:hover) { color: #f4f2fb; }
.hb-up-cell > .hb-info-mark:hover, .hb-up-cell > .hb-info-mark[aria-expanded="true"] { opacity: 1; }
.hb-up .hb-info-peeks > .hb-info-peek-at > .hb-info-peek { margin-top: 0; }
.hb-up-top { display: flex; align-items: flex-start; justify-content: space-between; }
.hb-up-top > span { display: flex; flex-direction: column; }
.hb-up-weekday { display: inline-flex; align-items: center; gap: 6px; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; opacity: .75; }
.hb-up-source { display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%;
  background: rgba(255, 255, 255, .85); color: #4a4560; }
.dark .hb-up-source { background: rgba(255, 255, 255, .14); color: #f4f2fb; }
.hb-up-day { font-size: calc(32 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
.hb-up-title { margin-top: 10px; font-size: calc(14.5 * var(--hb-px, 1px)); line-height: 1.25; font-weight: 600; display: -webkit-box;
  -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 36px; }
.hb-up-meta { margin-top: auto; padding-top: 6px; font-size: calc(12.5 * var(--hb-px, 1px)); opacity: .7; font-variant-numeric: tabular-nums; }
/* A tracked item's state: a small pill (dot + words) on a translucent ground, so the card's own colours stay. Red only
   for overdue; amber for today and soon. */
.hb-up-state { align-self: flex-start; display: inline-flex; align-items: center; gap: 5px; margin-top: 6px;
  padding: 3px 7px; border-radius: 999px; font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.2; font-weight: 600;
  background: rgba(255, 255, 255, .78); }
.dark .hb-up-state { background: rgba(0, 0, 0, .32); }
.hb-up-state::before { content: ""; flex: none; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.hb-up-state-overdue { color: #c4321f; }
.hb-up-state-today, .hb-up-state-soon { color: #9a5a00; }
.dark .hb-up-state-overdue { color: #ff9a8a; }
.dark .hb-up-state-today, .dark .hb-up-state-soon { color: #ffc46b; }
/* Compact (Today): smaller cards in rows that fit the width, no sideways scroll; at most two rows. */
.hb-up-compact { display: grid; grid-template-columns: repeat(auto-fit, minmax(124px, 1fr)); gap: 8px; overflow: visible;
  padding: 0; grid-auto-rows: auto; }
.hb-up-compact .hb-up-card { min-height: 112px; padding: 10px; border-radius: 16px; }
.hb-up-compact .hb-up-day { font-size: calc(22 * var(--hb-px, 1px)); }
.hb-up-compact .hb-up-title { margin-top: 6px; font-size: calc(13 * var(--hb-px, 1px)); min-height: 0; }
.hb-up-compact .hb-up-meta { font-size: calc(11.5 * var(--hb-px, 1px)); }
/* At most 8 cards (4 at 480px or less). Only cards count: an open peek's wrapper is a child of the grid too, and
   would otherwise push the last card shown out. */
.hb-up-compact > :nth-child(n+9 of .hb-up-card, .hb-up-cell) { display: none; }
@container (max-width: 480px) {
  .hb-up-compact { grid-template-columns: 1fr 1fr; }
  .hb-up-compact > :nth-child(n+5 of .hb-up-card, .hb-up-cell) { display: none; }
}
/* The compact grid wraps, so a card's open details sit right after it, as a full-width row under the card's own row;
   dense lets the cards after it fill the rest of that row. (The grid is auto-fit: while the peek is open, a grid with
   fewer cards than fit in a row keeps its empty tracks, so those cards are narrower until it closes.) */
.hb-up-compact:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-up-compact > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
@media (prefers-reduced-motion: reduce) { .hb-up-card { transition: none; } .hb-up-card:hover { transform: none; } }
`;var qw=`/* weather: one wide strip after Odie's Today. Big temperature | sky in place, high and tonight's low. */
.hb-blocks .hb-weather { display: flex; align-items: center; gap: 22px; padding: 16px 26px; border-radius: 22px;
  background: linear-gradient(105deg, color-mix(in srgb, #7aa7ff 22%, var(--hb-card)),
    color-mix(in srgb, #ffd66b 24%, var(--hb-card)) 100%); }
.hb-weather-temp { font-size: calc(44 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums; }
.hb-weather-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hb-weather-where { font-size: calc(16 * var(--hb-px, 1px)); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-weather-range { font-size: calc(13.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var Kw=`/* Widget: one authored tree of layout, content, controls, structure and embedded blocks. Everything is drawn with the
   plugin's own pieces (cards, chips, pills, the chart and table blocks) and the shared tokens; a widget carries no
   style of its own, so nothing here is written by the model. */
.hb-widget {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 14px 16px;
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  background: var(--hb-card);
}
/* The gap a layout element asked for; xs through lg keep to the spacing the rest of the blocks use. */
.hb-widget-gap-xs { gap: 4px; }
.hb-widget-gap-sm { gap: 6px; }
.hb-widget-gap-md { gap: 10px; }
.hb-widget-gap-lg { gap: 14px; }
.hb-widget-stack, .hb-widget-row, .hb-widget-grid, .hb-widget-surface { display: flex; flex-direction: column; min-width: 0; }
.hb-widget-row { flex-direction: row; flex-wrap: wrap; align-items: flex-start; }
/* A row shares its width between the parts, as the block rows do; a pill or a chip keeps its own. */
.hb-widget-row > * { flex: 1 1 140px; min-width: 0; display: flex; flex-direction: column; }
.hb-widget-row > .hb-widget-button, .hb-widget-row > .hb-widget-badge { flex: 0 0 auto; }
.hb-widget-grid { display: grid; align-items: start; }
.hb-widget-grid-1 { grid-template-columns: minmax(0, 1fr); }
.hb-widget-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.hb-widget-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.hb-widget-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (max-width: 560px) {
  .hb-widget-grid-3, .hb-widget-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.hb-widget-surface {
  gap: 10px;
  padding: 14px 16px;
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  background: var(--hb-card);
}
/* Content */
.hb-widget-text { min-width: 0; }
.hb-widget-tone-muted { color: var(--hb-muted); }
.hb-widget-tone-good { color: var(--hb-good); }
.hb-widget-tone-warn { color: var(--hb-warn); }
.hb-widget-tone-bad { color: var(--hb-bad); }
.hb-widget-tone-info { color: var(--hb-accent-ink); }
.hb-widget-figure { min-width: 0; padding: 2px 0; }
.hb-widget-figure-label { font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-widget-figure-value {
  font-size: calc(24 * var(--hb-px, 1px));
  line-height: calc(30 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}
.hb-widget-badge { display: flex; align-items: center; gap: 6px; }
.hb-widget-chip-bad { background: color-mix(in srgb, var(--hb-bad) 14%, transparent); color: var(--hb-bad); }
/* Controls: the shared input and range pieces, with the label and the value now on one line above. */
.hb-widget-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 6px 0; }
.hb-widget-field-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.hb-widget-label { font-size: calc(13.5 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-widget-value { font-size: calc(13 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-widget-check { flex-direction: row; align-items: center; gap: 8px; }
.hb-widget-check input { width: 18px; height: 18px; margin: 0; accent-color: var(--hb-accent); }
.hb-widget-button { display: flex; align-items: center; }
/* A figure the expression could not produce, or a binding that could not be evaluated: one quiet line. */
.hb-widget-note { display: block; margin: 0; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-warn); }
.hb-widget-repeat { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
`;var Vw=`/* calendar_add: one event and the button that saves it to a calendar (the pill itself is in styles/shared.css). */
.hb-cal-add {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 11px 14px;
  border-radius: 14px;
  background: var(--hb-well);
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(19 * var(--hb-px, 1px));
}
.hb-cal-add-title { font-weight: 700; color: var(--hb-ink); }
.hb-cal-add-when { color: var(--hb-accent-ink); font-weight: 600; }
.hb-cal-add-place, .hb-cal-add-note { color: var(--hb-ink-2); }
.hb-cal-add-button { margin-top: 8px; }
`;var Fw=`/* person: a round photo or initials, then the name and the role. */
.hb-person { display: flex; align-items: center; gap: 12px; min-width: 0; }
.hb-person-photo {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: 0.02em;
}
.hb-person-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hb-person-words { min-width: 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: calc(19 * var(--hb-px, 1px)); }
.hb-person-name { font-weight: 700; color: var(--hb-ink); overflow-wrap: anywhere; }
.hb-person-name a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-person-role { color: var(--hb-ink-2); }
`;var Zw=`/* quote: the words in quotes, then the stars and "\u2014 author \xB7 source". */
.hb-quote {
  margin: 0;
  padding: 2px 0 2px 12px;
  border-left: 3px solid var(--hb-accent-soft);
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(19 * var(--hb-px, 1px));
}
.hb-quote-text { margin: 0; color: var(--hb-ink); font-style: italic; overflow-wrap: anywhere; }
.hb-quote-by {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  margin-top: 4px;
  color: var(--hb-muted);
  font-size: calc(12.5 * var(--hb-px, 1px));
}
.hb-quote-by a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-quote-stars {
  position: relative;
  display: inline-block;
  color: var(--hb-line-strong);
  font-size: calc(13 * var(--hb-px, 1px));
  letter-spacing: 1px;
  line-height: 1;
}
.hb-quote-stars-fill {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  white-space: nowrap;
  color: var(--hb-warn);
}
`;var Qw=`/* Details (core/info): the \u24D8 mark an item or a block with details carries, the panel it opens beside the \u24D8 on a
   wide board (direction A of mockups/popover-ux-2026-12-06.html) and the inline peek it opens under the item on a
   narrow board, or when the panel has no room (direction C). */

/* The board's panel is placed in board coordinates (InfoPanel.tsx). */
.hb-blocks { position: relative; }

/* The mark: a quiet 22px circle, accent-tinted on hover and filled while its details are open. The ::after grows
   the tap target to 40px without moving anything around it. */
.hb-info-mark {
  appearance: none;
  box-sizing: border-box;
  position: relative;
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  line-height: 0;
  vertical-align: middle;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.hb-info-mark::after { content: ""; position: absolute; inset: -9px; border-radius: 999px; }
.hb-info-mark:hover { background: var(--hb-accent-soft); color: var(--hb-accent-ink); }
.hb-info-mark:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-info-mark[aria-expanded="true"] { background: var(--hb-accent); color: var(--hb-on-accent); }

/* A block with details of its own: the mark sits in its top-right corner and the open details right under it.
   The wrapper is a column, so the block keeps filling its row cell when it sits in a row.
   --hb-info-end is how far the mark sits from the block's right edge; the words that run to that edge keep clear of it
   (end padding, below). Controls of the host own the same corner, so the mark moves left of them (checked in a
   browser against the real stylesheets):
     - the board's Expand button (and the board menu under it) sit 6px\u201334px from the board's right edge, on the first
       block's top right: the first block's mark moves to 42px;
     - the Export button (host/ExportChrome.tsx: every chart and every table, and only those) sits at its block's own
       corner, 8px\u201334px, or, for a block whose top is within 80px of the board's top (the first block, or the one
       after a short heading), slid left of Expand at 46px\u201372px (cornerOf). CSS cannot know which, so a chart's or a
       table's mark always sits at 76px, clear of both.
   A kpis row's tiles carry marks of their own in their corners, so a kpis row with details of its own makes a strip
   above the row for its mark. */
.hb-info-corner { --hb-info-end: 8px; position: relative; display: flex; flex-direction: column; min-width: 0; }
.hb-info-corner > :first-child { flex: 1 1 auto; }
.hb-info-corner > .hb-info-mark { position: absolute; top: 8px; right: var(--hb-info-end); z-index: 1; }
/* The first block, plain or inside the .hb-place box an aligned board gives it. :where() keeps this rule at the weight
   of one class, so the chart and table rule under it wins however the first block is wrapped. */
:where(.hb-blocks > .hb-slot:first-child, .hb-blocks > .hb-slot:first-child > .hb-place) > .hb-info-corner { --hb-info-end: 42px; }
.hb-info-corner:has(> :is(.hb-chart, .hb-table-card)) { --hb-info-end: 76px; }
.hb-info-corner:has(> .hb-kpis) { padding-top: 30px; }
/* Words that run to the right edge keep clear of the mark. */
.hb-blocks .hb-info-corner > .hb-callout, .hb-blocks .hb-info-corner > .hb-kpi, .hb-blocks .hb-info-corner > .hb-weather {
  padding-inline-end: calc(var(--hb-info-end) + 28px);
}
/* A chart's headline row (its title and change chip; a pie's or a bar list's title stands alone), a table's caption,
   a calculator's title and its first slider's label row. */
.hb-info-corner > .hb-chart .hb-chart-head, .hb-info-corner > .hb-chart > .hb-chart-title,
.hb-info-corner > .hb-table-card .hb-table-caption, .hb-info-corner > .hb-calc > .hb-card-title,
.hb-info-corner > .hb-calc > .hb-calc-slider:first-child .hb-calc-head { padding-inline-end: calc(var(--hb-info-end) + 14px); }
/* A table with no caption starts with its header row: the mark gets a strip of its own above it. */
.hb-info-corner > .hb-table-card:not(:has(.hb-table-caption)) { padding-top: 30px; }
/* The width caps a top-level block takes as a direct child of its slot (chart.css, calculator.css, form.css,
   simulate.css) move to the wrapper, so the mark stays on the card's own corner. */
.hb-blocks > .hb-slot > .hb-info-corner:has(> .hb-chart:not(.hb-chart-wide), > .hb-calc, > .hb-form, > .hb-sim),
.hb-blocks > .hb-slot > .hb-place > .hb-info-corner:has(> .hb-chart:not(.hb-chart-wide), > .hb-calc, > .hb-form, > .hb-sim) {
  max-width: 720px;
}
/* A placed kpis row (tokens.css) gathers its cards the same way through the wrapper. */
.hb-place.hb-place-center > .hb-info-corner > .hb-kpis,
.hb-place.hb-place-right > .hb-info-corner > .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(130px, 200px)); }
.hb-place.hb-place-center > .hb-info-corner > .hb-kpis { justify-content: center; }
.hb-place.hb-place-right > .hb-info-corner > .hb-kpis { justify-content: end; }

/* The inline peek: part of the board's own flow, under its item, with a notch pointing up at it. The notch sits at
   --hb-info-notch-x across the peek: InfoPeek.tsx moves it under the \u24D8 the details belong to (22px is only where it
   stands until then). When it opens it scrolls into view (InfoPeek.tsx), stopping this far short of the chat's
   edges: the chat's composer floats over the bottom of the chat (about 55px on a phone), so its foot stays clear. */
.hb-info-peek {
  --hb-info-notch-x: 22px;
  scroll-margin: 12px 0 80px;
  position: relative;
  display: flex;
  flex-direction: column;
  margin-top: 10px;
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-surface);
  color: var(--hb-ink);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
  text-align: start;
  cursor: auto;
  animation: hb-info-appear 0.22s var(--hb-ease-out);
}
/* An item in a strip or a grid (ItemPeek.tsx) sends its peek through a wrapper that draws no box. A sideways strip's
   open details sit once, after the strip, in this place of their own; a grid's follow their item as a row. */
.hb-info-peek-at { display: contents; }
.hb-info-peeks:empty { display: none; }
.hb-info-peek-notch {
  position: absolute;
  top: -7px;
  left: calc(var(--hb-info-notch-x) - 6px);
  width: 12px;
  height: 12px;
  transform: rotate(45deg);
  border: 1px solid var(--hb-line);
  border-right: 0;
  border-bottom: 0;
  background: var(--hb-surface);
}
.hb-info-peek > .hb-info-head { padding: 10px 8px 0 14px; }
.hb-info-peek .hb-info-title { font-size: calc(15 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); }
.hb-info-peek > .hb-info-body { padding: 8px 14px 14px; }

/* The anchored panel: floats over the board beside its \u24D8, at most 560px tall (the details scroll inside it), with a
   notch on the side facing the \u24D8 at --hb-info-notch along that side. Its width (340px, or 480px with a chart or a
   table inside) and its place are set by InfoPanel.tsx. */
.hb-info-panel {
  position: absolute;
  z-index: 10;
  display: flex;
  flex-direction: column;
  max-height: min(560px, calc(100vh - 16px));
  border: 1px solid var(--hb-line-strong);
  border-radius: 16px;
  background: var(--hb-surface);
  color: var(--hb-ink);
  box-shadow: var(--hb-shadow);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
  text-align: start;
  cursor: auto;
}
/* While a photo (or a chart's detail) is open large from inside the panel, the panel stops being a stacking context,
   so the full-window layer stacks against the whole page rather than under the panel's own z-index. */
.hb-info-panel:has(.hb-photo-overlay, .hb-chart-detail) { z-index: auto; }
/* It slides in from its \u24D8: the animation starts once it is placed (data-side), never while it is measured. */
.hb-info-panel[data-side] { animation: hb-info-slide 0.2s var(--hb-ease-out); }
.hb-info-panel[data-side="right"] { --hb-info-from: translateX(-6px); }
.hb-info-panel[data-side="left"] { --hb-info-from: translateX(6px); }
.hb-info-panel[data-side="below"] { --hb-info-from: translateY(-6px); }
.hb-info-panel[data-side="above"] { --hb-info-from: translateY(6px); }
.hb-info-panel-notch {
  position: absolute;
  width: 12px;
  height: 12px;
  border: 1px solid var(--hb-line-strong);
  border-top: 0;
  border-right: 0;
  background: var(--hb-surface);
}
.hb-info-panel[data-side="right"] > .hb-info-panel-notch {
  left: -7px; top: calc(var(--hb-info-notch) - 6px);
  transform: rotate(45deg);
}
.hb-info-panel[data-side="left"] > .hb-info-panel-notch {
  right: -7px; top: calc(var(--hb-info-notch) - 6px);
  transform: rotate(225deg);
}
.hb-info-panel[data-side="below"] > .hb-info-panel-notch {
  top: -7px; left: calc(var(--hb-info-notch) - 6px);
  transform: rotate(135deg);
}
.hb-info-panel[data-side="above"] > .hb-info-panel-notch {
  bottom: -7px; left: calc(var(--hb-info-notch) - 6px);
  transform: rotate(-45deg);
}
.hb-info-panel > .hb-info-head { align-items: flex-start; padding: 14px 12px 0 16px; }
.hb-info-panel .hb-info-title { font-size: calc(16 * var(--hb-px, 1px)); line-height: calc(22 * var(--hb-px, 1px)); }
.hb-info-panel > .hb-info-body {
  min-height: 0;
  padding: 12px 16px 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

/* What the peek and the panel share: the head (title, the item's time or place, \u2715) and the body. The title takes
   focus only by script, when the panel opens. */
.hb-info-head { flex: none; display: flex; align-items: center; gap: 6px; }
.hb-info-heading { flex: 1; min-width: 0; }
.hb-info-title { font-weight: 700; letter-spacing: -0.01em; }
.hb-info-title:focus { outline: none; }
.hb-info-meta { margin-top: 1px; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-info-close {
  appearance: none;
  box-sizing: border-box;
  flex: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--hb-muted);
  cursor: pointer;
}
.hb-info-close:hover { background: var(--hb-well); color: var(--hb-ink); }
.hb-info-close:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; }
.hb-info-body { display: flex; flex-direction: column; gap: 12px; min-width: 0; }

/* Details laid out by GenUI (InfoContent.tsx): the collage, the captions line, the facts list and the action row.
   The peek's body is .hb-info-compact: photos two side by side, tighter facts, buttons full width. */

/* The collage: one large photo and two small beside it (direction A), or two side by side in the peek (C). Over a
   photo, words are white on a dark fade whatever the theme, as on the images block's own strip and overlay. */
.hb-collage {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 6px;
  height: 156px;
}
.hb-collage-3 > :first-child { grid-row: 1 / 3; }
.hb-collage-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: minmax(0, 1fr); }
.hb-collage-1 { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); height: 176px; }
.hb-collage-compact { height: 116px; }
.hb-collage-compact.hb-collage-1 { height: 150px; }
.hb-collage-tile {
  appearance: none;
  position: relative;
  display: block;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 12px;
  overflow: hidden;
  background: var(--hb-well);
  color: #fff;
  font: inherit;
  text-align: start;
  cursor: zoom-in;
}
.hb-collage-tile:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-collage-tile img { display: block; width: 100%; height: 100%; object-fit: cover; }
.hb-collage-text {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  flex-direction: column;
  padding: 18px 8px 6px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
  font-size: calc(11 * var(--hb-px, 1px));
  line-height: calc(14 * var(--hb-px, 1px));
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
}
.hb-collage-caption, .hb-collage-source { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-collage-caption { font-weight: 600; }
.hb-collage-source { font-size: calc(10 * var(--hb-px, 1px)); opacity: 0.8; }
.hb-collage-more {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.45);
  font-size: calc(18 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
}

/* Opened out ("+N" tapped): every photo in an even grid, three across (two in the peek), and the way back under it. */
.hb-collage-all { height: auto; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: none; }
.hb-collage-all > .hb-collage-tile { height: 96px; }
.hb-collage-all.hb-collage-compact { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.hb-collage-all.hb-collage-compact > .hb-collage-tile { height: 104px; }
.hb-collage-fewer {
  appearance: none;
  grid-column: 1 / -1;
  justify-self: start;
  align-self: start;
  margin: 0;
  padding: 2px 0;
  border: 0;
  background: none;
  color: var(--hb-accent-ink);
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  cursor: pointer;
}
.hb-collage-fewer:hover { text-decoration: underline; text-underline-offset: 3px; }
.hb-collage-fewer:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }

/* Photos the host doesn't load leave their captions behind, as one quiet line. */
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-info-captions, :is(.hb-blocks, .hb-tag) p.hb-info-captions { margin: 0; font-size: calc(12.5 * var(--hb-px, 1px)); line-height: calc(17 * var(--hb-px, 1px)); color: var(--hb-muted); }

/* The facts list: a quiet label and its value per line, hairlines between, labels in one column. */
.hb-info-facts {
  display: grid;
  grid-template-columns: fit-content(45%) minmax(0, 1fr);
  margin: 0;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
}
.hb-info-fact { display: contents; }
/* (margin: 0 because the chat around a board gives a bare dt a top margin, which would drop each label below its
   value; tests/test_info_layout.py, TestFactsInTheHostChat.) */
.hb-info-facts dt { margin: 0; padding: 6px 14px 6px 0; font-weight: 500; color: var(--hb-muted); }
.hb-info-facts dd {
  margin: 0;
  padding: 6px 0;
  color: var(--hb-ink);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.hb-info-fact + .hb-info-fact > dt,
.hb-info-fact + .hb-info-fact > dd { border-top: 1px solid var(--hb-line); }
.hb-info-compact .hb-info-facts { font-size: calc(12.5 * var(--hb-px, 1px)); line-height: calc(17 * var(--hb-px, 1px)); }
.hb-info-compact .hb-info-facts dt { padding: 3px 12px 3px 0; }
.hb-info-compact .hb-info-facts dd { padding: 3px 0; }

/* The action row: the links, buttons and calendar_add the details end with, on one line that wraps. A calendar_add
   card takes a line of its own. In the peek every button is full width, one under the other. */
.hb-info-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; }
.hb-info-actions > * { min-width: 0; }
.hb-info-actions > .hb-cal-add { flex-basis: 100%; }
.hb-info-actions .hb-link a { min-height: 36px; }
.hb-info-compact .hb-info-actions { flex-direction: column; align-items: stretch; gap: 8px; }
/* (A link line's box may be display: contents, host/blockTag.css, so its own link is centred too.) */
.hb-info-compact .hb-info-actions > .hb-link,
.hb-info-compact .hb-info-actions > .hb-link > a { align-self: center; }
.hb-info-compact .hb-info-actions .hb-pill { width: 100%; justify-content: center; }

@keyframes hb-info-appear { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@keyframes hb-info-slide { from { opacity: 0; transform: var(--hb-info-from, none); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .hb-info-mark { transition: none; }
  .hb-info-peek, .hb-info-panel[data-side] { animation: none; }
}
`;var Ww=`/* The Today page: an assembled dashboard. Only its header is the page's own; everything under it is catalog blocks. */
.hb-dash { box-sizing: border-box; height: 100%; overflow-y: auto; padding: 28px clamp(16px, 4vw, 40px) 48px;
  background: var(--hb-surface); color: var(--hb-ink); }
/* The page takes the whole window: no chat-column cap on it or the board inside it. */
.hb-blocks.hb-dash, .hb-dash > .hb-blocks { max-width: none; }
.hb-dash-head { margin-bottom: 18px; }
.hb-dash-date { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-dash-head h1 { margin: 6px 0 0; font-size: clamp(28px, 4vw, 36px); line-height: 1.12; font-weight: 700;
  letter-spacing: -0.025em; }
.hb-dash-sub { color: var(--hb-muted); }
/* On the Today page, a row of numbers spans the page's width; in chat it keeps its compact 200px cards. */
.hb-dash .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
/* A lone number (one stock's price) stays a card, not a banner. */
.hb-dash .hb-kpis:has(> :only-child) { grid-template-columns: minmax(150px, 320px); }
/* A designed page's snapshot line under the header: label \xB7 updated 09:12 \xB7 (why it failed) \xB7 \u21BB Refresh. */
.hb-refresh { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin: -6px 0 16px; font-size: calc(13 * var(--hb-px, 1px));
  color: var(--hb-muted); }
.hb-refresh-label { font-weight: 700; color: var(--hb-ink-2); }
.hb-refresh-error { color: var(--hb-warn, #b7791f); }
.hb-refresh-button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; height: 28px;
  padding: 0 12px; border-radius: 99px; border: 1px solid var(--hb-line); color: var(--hb-ink); font-weight: 600; }
.hb-refresh-button:disabled { cursor: default; opacity: .6; }
.hb-refresh-button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var Pw=`/* The \u2726 button in the message box and its list (prompts/). It sits in Hermes's own composer, so it wears Hermes's own
   look: the button copies the composer's ghost icon buttons (control-classes.ts: GHOST_ICON_BTN) and the panel copies
   the app's floating menus (components/ui/menu.ts: menuSurfaceClass, menuItemClass), through the same CSS variables,
   with fallbacks for older hosts and pages outside Hermes. */
.hb-prompts-anchor {
  --hb-pr-ink: var(--foreground, var(--color-foreground, #1f2328));
  --hb-pr-muted: var(--ui-text-tertiary, color-mix(in srgb, var(--hb-pr-ink) 54%, transparent));
  --hb-pr-line: var(--ui-stroke-secondary, color-mix(in srgb, var(--hb-pr-ink) 14%, transparent));
  --hb-pr-row-hover: var(--ui-control-active-background, color-mix(in srgb, var(--hb-pr-ink) 7%, transparent));
  --hb-pr-accent: var(--ui-accent, var(--theme-primary, #2f6fed));
  --hb-pr-danger: var(--ui-danger, var(--dt-destructive, #b42318));
  --hb-pr-surface: var(--ui-bg-elevated, var(--popover, var(--background, Canvas)));
  --hb-pr-radius: var(--radius-md, 0.375rem);
  /* The theme's field colour. Hermes's older --ui-bg-input is #fcfcfc in the dark theme too, which left the blanks
     and the prompt box white, their light text hard to read. */
  --hb-pr-field: var(--portal-surface-field, var(--ui-bg-input, var(--background, Canvas)));
  display: inline-flex;
  color: var(--hb-pr-ink);
  font-family: var(--dt-font-sans, inherit);
}
.hb-prompts-anchor button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; margin: 0;
  padding: 0; }
.hb-prompts-anchor button:disabled { opacity: 0.5; cursor: default; }
.hb-prompts-anchor button:focus-visible { outline: 2px solid var(--hb-pr-accent); outline-offset: 1px; }

/* The button: the same box, icon size, muted colour and hover as the mic beside it. The accent only while the list is
   open, or for the one turn. */
.hb-prompts-anchor .hb-pr-spark {
  width: var(--composer-control-size, 1.5rem); height: var(--composer-control-size, 1.5rem); flex: none;
  display: inline-flex; align-items: center; justify-content: center; border-radius: var(--hb-pr-radius);
  color: var(--hb-pr-muted);
}
.hb-prompts-anchor .hb-pr-spark:hover {
  background: var(--chrome-action-hover, var(--ui-control-hover-background, var(--hb-pr-row-hover)));
  color: var(--hb-pr-ink);
}
.hb-prompts-anchor .hb-pr-spark.hb-pr-on,
.hb-prompts-anchor .hb-pr-spark.hb-pr-on:hover {
  background: color-mix(in srgb, var(--hb-pr-accent) 10%, transparent); color: var(--hb-pr-accent);
}
/* A phone: Hermes widens --composer-control-size to 2.75rem itself; this is only for hosts that don't. */
.hb-prompts-anchor .hb-pr-spark.hb-pr-narrow { min-width: 2.5rem; min-height: 2.5rem; }
.hb-pr-glyph { width: 0.875rem; height: 0.875rem; fill: currentColor; display: block; }
/* The turn: only the middle and end frames are given, so the start is the button's own look, and with no fill mode
   nothing of it stays once it ends or is cut short (PromptButton also drops the class after 1s). */
@keyframes hb-pr-turn {
  40% { color: var(--hb-pr-accent); }
  70% { color: var(--hb-pr-accent); }
  to { transform: rotate(360deg); }
}
.hb-pr-glyph.hb-pr-spin {
  animation: hb-pr-turn 0.8s var(--hb-ease-out, cubic-bezier(0.2, 0.8, 0.2, 1)) 1 none;
}
/* The same turn under a second name: a tap mid-turn switches to it, and a new name starts the turn over. */
@keyframes hb-pr-turn-again {
  40% { color: var(--hb-pr-accent); }
  70% { color: var(--hb-pr-accent); }
  to { transform: rotate(360deg); }
}
.hb-pr-glyph.hb-pr-spin.hb-pr-again { animation-name: hb-pr-turn-again; }
/* With a mouse, the \u2726 turns and takes the accent as the pointer comes onto it ("you're looking at me"); a tap or click
   turns it too (PromptButton). Not on touch screens, where :hover sticks after a tap. */
@media (hover: hover) and (pointer: fine) {
  .hb-prompts-anchor .hb-pr-spark:hover { color: var(--hb-pr-accent); }
  .hb-prompts-anchor .hb-pr-spark:hover .hb-pr-glyph {
    animation: hb-pr-turn 0.8s var(--hb-ease-out, cubic-bezier(0.2, 0.8, 0.2, 1)) 1 none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .hb-pr-glyph.hb-pr-spin, .hb-pr-glyph.hb-pr-spin.hb-pr-again, .hb-prompts-anchor .hb-pr-spark:hover .hb-pr-glyph {
    animation: none;
  }
}

/* The panel above the button (placed in PromptButton.tsx), or a bottom sheet on a phone: the app's menu surface. */
.hb-pr-panel {
  position: fixed; z-index: 60; display: flex; flex-direction: column; overflow: hidden; outline: none; padding: 0;
  border: 1px solid var(--hb-pr-line); border-radius: var(--radius-lg, 0.5rem);
  background: color-mix(in srgb, var(--hb-pr-surface) 96%, transparent);
  -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
  color: var(--color-popover-foreground, var(--hb-pr-ink));
  box-shadow: var(--shadow-md, 0 4px 16px rgba(0, 0, 0, 0.08), 0 16px 32px -24px rgba(0, 0, 0, 0.18));
  font-size: var(--conversation-text-font-size, 0.875rem); text-align: left;
}
/* The panel renders inside the composer's actions slot, so the Webapp's rule that centres composer buttons in the
   message-box row (margin-block on every \`button\` there, very specific) hits our list buttons too and makes the rows
   overlap. Nothing inside the panel belongs to that row. */
.hb-pr-panel button { margin-block: 0 !important; }
/* The sheet keeps one height, so it doesn't jump between the list and a row's screen. Its bottom padding keeps the
   rows and the sticky bar clear of the home indicator. */
.hb-pr-panel.hb-pr-sheet {
  width: 100vw; height: 72vh; border-radius: var(--radius-xl, 1rem) var(--radius-xl, 1rem) 0 0;
  border-width: 1px 0 0; padding: 0 0 env(safe-area-inset-bottom, 0px);
}
/* Plugins get no portals, so the sheet lives inside the message box's own layer, and the Webapp's coloured edge
   line under the box (a higher layer) would cut across the sheet's first row. Hide that line while the sheet is open;
   where there is no such line, this matches nothing. */
body:has(.hb-pr-sheet) .portal-composer-edge { visibility: hidden; }
.hb-pr-scrim { position: fixed; z-index: 59; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.4); }

/* The phone sheet in the app's page layer (host/pageLayer.tsx). A real iPhone cut the in-box sheet down to the message
   box, so the sheet goes into the app's own dialog, drawn at page level with its own dim. The dialog's centred box
   becomes a tall bottom sheet: a strip of the dimmed chat stays above it, to show where you are and to tap closed.
   The app styles its box with utility classes in a cascade layer, and under 640px wide makes every dialog the whole
   window with a rule of four attributes and classes (portal-floating.css). This selector is one stronger, so the \u2726
   sheet keeps its own shape without !important; other dialogs are untouched. */
:root:root [data-slot="dialog-content"].hb-pr-layer:not([data-variant]) {
  inset: auto 0 0 0; translate: none; transform: none; animation: hb-pr-rise 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
  width: 100%; max-width: none; height: 88dvh; max-height: calc(100dvh - env(safe-area-inset-top, 0px) - 44px);
  padding: 0; overflow: hidden; border-width: 1px 0 0;
  border-radius: var(--radius-xl, 1rem) var(--radius-xl, 1rem) 0 0;
  --dialog-body-padding: 0; --dialog-max-h: 100dvh;
}
.hb-pr-layer > :has(> .hb-pr-paged) { display: flex; flex-direction: column; flex: 1; min-height: 0; padding: 0;
  overflow: hidden; }
@keyframes hb-pr-rise { from { transform: translateY(100%); } }
@media (prefers-reduced-motion: reduce) {
  :root:root [data-slot="dialog-content"].hb-pr-layer:not([data-variant]) { animation: none; }
}
/* The sheet inside it carries the \u2726 list's own variables (the anchor class), so it looks the same out of the box. */
.hb-pr-panel.hb-pr-sheet.hb-pr-paged {
  position: relative; inset: auto; display: flex; flex: 1; min-height: 0; width: 100%; height: auto;
  border: 0; border-radius: inherit; box-shadow: none; background: var(--hb-pr-surface);
  -webkit-backdrop-filter: none; backdrop-filter: none; padding: 0 0 env(safe-area-inset-bottom, 0px);
}
/* A grab pill, as a cue only: the dim above and \u2715 close it. */
.hb-pr-paged::before { content: ""; flex: none; width: 36px; height: 4px; margin: 8px auto 2px; border-radius: 2px;
  background: var(--hb-pr-line); }
.hb-pr-paged .hb-pr-list, .hb-pr-paged .hb-pr-scroll { overscroll-behavior: contain; }
.hb-pr-paged .hb-pr-tablist { display: flex; flex: 1; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-tab { flex: 1; height: 2.25rem; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-icon { width: 2.75rem; height: 2.75rem; }
.hb-pr-paged .hb-pr-narrow .hb-pr-row { min-height: 60px; gap: 12px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-glyph-box { width: 36px; height: 36px; font-size: 16px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-phead b { font-size: 1.0625rem; }
.hb-pr-paged .hb-pr-narrow .hb-pr-scroll { padding: 4px 16px 16px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-fold summary { min-height: 44px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-bar { padding: 10px 16px; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-bar .hb-pr-btn { height: 3rem; font-size: 1rem;
  border-radius: 0.625rem; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-bar .hb-pr-primary { flex: 1.6; }

.hb-prompts { position: relative; display: flex; flex-direction: column; min-height: 0; flex: 1; font-size: 0.75rem;
  line-height: 1.4; }

/* Tabs: the app's segmented tab list (components/ui/tabs.tsx), made compact, over a hairline. */
.hb-pr-tabs { display: flex; align-items: center; gap: 4px; padding: 6px 6px 6px 8px; flex: none;
  border-bottom: 1px solid var(--hb-pr-line); }
.hb-pr-tablist { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border-radius: var(--radius-lg, 0.5rem);
  background: var(--color-muted, var(--dt-muted, color-mix(in srgb, var(--hb-pr-ink) 6%, transparent))); }
.hb-prompts-anchor .hb-pr-tab {
  height: 1.375rem; padding: 0 10px; border-radius: var(--hb-pr-radius); font-weight: 500; white-space: nowrap;
  color: var(--color-muted-foreground, var(--hb-pr-muted));
}
.hb-prompts-anchor .hb-pr-tab[aria-selected="true"] {
  background: var(--background, Canvas); color: var(--hb-pr-ink);
  box-shadow: var(--shadow-xs, 0 1px 2px rgba(0, 0, 0, 0.05));
}
.hb-pr-count { margin-left: 5px; color: var(--hb-pr-muted); }
.hb-pr-grow { flex: 1; }
.hb-prompts-anchor .hb-pr-icon {
  width: var(--composer-control-size, 1.5rem); height: var(--composer-control-size, 1.5rem); flex: none;
  display: inline-flex; align-items: center; justify-content: center; border-radius: var(--hb-pr-radius);
  color: var(--hb-pr-muted); font-size: 1rem; line-height: 1;
}
.hb-prompts-anchor .hb-pr-icon:hover:not(:disabled) {
  background: var(--chrome-action-hover, var(--ui-control-hover-background, var(--hb-pr-row-hover)));
  color: var(--hb-pr-ink);
}

/* Two panes: the rows, a hairline, the selected row's preview. */
.hb-pr-body { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 232px) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr); }
.hb-pr-left { min-height: 0; display: flex; flex-direction: column; border-right: 1px solid var(--hb-pr-line); }
.hb-pr-pane { min-height: 0; display: flex; flex-direction: column; }
.hb-pr-scroll { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; padding: 12px 14px;
  display: flex; flex-direction: column; gap: 10px; }

/* Rows: glyph, bold title, one muted line of the blocks it draws. Only the selected row is lit (hover selects): no
   :hover or :focus-within highlight of its own, so two rows never light at once. */
.hb-pr-list { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; padding: 4px; outline: none; }
.hb-pr-row { display: flex; align-items: flex-start; gap: 10px; padding: 7px 8px; border-radius: var(--hb-pr-radius);
  cursor: pointer; user-select: none; }
.hb-pr-row[aria-selected="true"] { background: var(--hb-pr-row-hover); }
.hb-pr-list:focus-visible .hb-pr-row[aria-selected="true"] { box-shadow: inset 0 0 0 1.5px var(--hb-pr-accent); }
/* One pane (a phone) has no preview to follow the selection, so the first row would only look pressed: there the tint
   is for the keyboard, and a tap shows its own. */
.hb-pr-onepane .hb-pr-list:not(:focus-visible) .hb-pr-row[aria-selected="true"] { background: none; }
.hb-pr-onepane .hb-pr-row:active { background: var(--hb-pr-row-hover); }
.hb-pr-glyph-box { width: 26px; height: 26px; flex: none; margin-top: 1px; display: grid; place-items: center;
  border-radius: var(--hb-pr-radius); font-size: 13px; color: var(--hb-pr-accent);
  background: color-mix(in srgb, var(--hb-pr-accent) 10%, transparent); }
.hb-pr-rowtext { display: flex; flex-direction: column; min-width: 0; }
.hb-pr-title { font-weight: 600; font-size: 0.78rem; line-height: 1.3; overflow: hidden; text-overflow: ellipsis;
  white-space: nowrap; }
.hb-pr-sub { font-size: 0.6875rem; color: var(--hb-pr-muted); line-height: 1.35; margin-top: 1px;
  display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }

/* The preview: title and block count, the blanks as fields, the sketch, the full prompt folded. */
.hb-pr-phead { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.hb-pr-phead b { font-size: 0.875rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-pr-phead span { font-size: 0.6875rem; color: var(--hb-pr-muted); white-space: nowrap; }
.hb-pr-fields { display: flex; flex-wrap: wrap; gap: 6px; }
.hb-pr-field { display: inline-flex; align-items: stretch; max-width: 100%; overflow: hidden; cursor: text;
  border: 1px solid var(--hb-pr-line); border-radius: var(--hb-pr-radius); font-size: 0.72rem;
  background: var(--hb-pr-field); }
.hb-pr-field:focus-within { border-color: var(--hb-pr-accent); }
.hb-pr-flabel { padding: 3px 7px; color: var(--hb-pr-muted); white-space: nowrap; border-right: 1px solid var(--hb-pr-line);
  background: color-mix(in srgb, var(--hb-pr-ink) 3%, transparent); }
.hb-pr-field input { min-width: 3ch; max-width: 100%; border: 0; outline: 0; margin: 0; padding: 3px 7px; font: inherit;
  font-weight: 500; color: var(--hb-pr-accent); background: none; }
.hb-pr-blank { color: var(--hb-pr-accent); font-weight: 500; }
.hb-pr-fold summary { cursor: pointer; color: var(--hb-pr-muted); font-size: 0.72rem; list-style: none; width: max-content; }
.hb-pr-fold summary::-webkit-details-marker { display: none; }
.hb-pr-fold summary::before { content: "\u25B8 "; }
.hb-pr-fold[open] summary::before { content: "\u25BE "; }
.hb-pr-full { white-space: pre-wrap; overflow-wrap: anywhere; margin-top: 6px; padding: 8px 10px; font-size: 0.72rem;
  line-height: 1.5; border: 1px solid var(--hb-pr-line); border-radius: var(--hb-pr-radius);
  background: color-mix(in srgb, var(--hb-pr-ink) 3%, transparent); }

/* The action bar, pinned to the bottom of the preview (and of a row's screen in one pane). */
.hb-pr-bar { flex: none; display: flex; align-items: center; gap: 6px; padding: 8px 14px;
  border-top: 1px solid var(--hb-pr-line); }
.hb-pr-ask { color: var(--hb-pr-muted); }
.hb-pr-use kbd { margin-left: 6px; font: inherit; font-size: 0.625rem; opacity: 0.6; }

.hb-pr-empty { padding: 16px 12px 12px; text-align: center; color: var(--hb-pr-muted); }
.hb-pr-empty .hb-pr-btn { margin-top: 10px; }
.hb-prompts-anchor .hb-pr-btn {
  height: 1.625rem; padding: 0 12px; border-radius: var(--hb-pr-radius); border: 1px solid var(--hb-pr-line); flex: none;
  font-weight: 500; display: inline-flex; align-items: center; justify-content: center;
}
.hb-prompts-anchor .hb-pr-btn:hover:not(:disabled) { background: var(--hb-pr-row-hover); }
.hb-prompts-anchor .hb-pr-primary { background: var(--hb-pr-ink); border-color: var(--hb-pr-ink);
  color: var(--background, Canvas); }
.hb-prompts-anchor .hb-pr-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--hb-pr-ink) 90%, transparent);
}
.hb-prompts-anchor .hb-pr-danger { border-color: var(--hb-pr-danger); color: var(--hb-pr-danger); }
.hb-pr-error { padding: 4px 14px; color: var(--hb-pr-danger); }

/* The paste box: the preview pane on a wide window, its own screen in one pane. */
.hb-pr-paste { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.hb-pr-addhead { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 12px 14px 4px; }
.hb-pr-box { flex: 1; min-height: 6rem; margin: 6px 14px; resize: none; padding: 8px 10px; font: inherit;
  border-radius: var(--hb-pr-radius); color: var(--hb-pr-ink); background: var(--hb-pr-field);
  border: 1px solid var(--hb-pr-line); }
.hb-pr-box:focus { border-color: var(--hb-pr-accent); outline: none; }
.hb-pr-hint { flex: 1; color: var(--hb-pr-muted); }
.hb-pr-hint kbd { font: 0.6875rem ui-monospace, Menlo, monospace; padding: 0 4px; border: 1px solid var(--hb-pr-line);
  border-radius: 4px; }

/* One pane: the rows fill the panel; a row's screen (or the paste screen) slides over them from the right. */
.hb-pr-under { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.hb-pr-screen { position: absolute; inset: 0; z-index: 1; display: flex; flex-direction: column; outline: none;
  background: var(--hb-pr-surface); animation: hb-pr-slide 0.22s var(--hb-ease-out, cubic-bezier(0.2, 0.8, 0.2, 1)); }
@keyframes hb-pr-slide { from { transform: translateX(100%); } }
@media (prefers-reduced-motion: reduce) { .hb-pr-screen { animation: none; } }
.hb-pr-dhead { flex: none; display: flex; align-items: center; gap: 4px; padding: 6px 8px; min-width: 0; }
.hb-prompts-anchor .hb-pr-back { font-size: 1.25rem; }
.hb-pr-onepane .hb-pr-scroll { padding-top: 4px; }

/* A phone: rows at least 44px with room for two lines of blocks, targets of 40px or more, 16px in the fields and
   the box so the browser does not zoom in. */
.hb-pr-narrow { font-size: 0.875rem; }
.hb-pr-narrow .hb-pr-tabs { border-bottom: 0; padding: 8px 8px 4px 10px; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-tab { height: 2.5rem; padding: 0 14px; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-icon { width: 2.5rem; height: 2.5rem; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-btn { height: 2.5rem; padding: 0 14px; }
.hb-pr-narrow .hb-pr-list { padding: 0 8px 8px; }
.hb-pr-narrow .hb-pr-row { min-height: 44px; padding: 10px 8px; align-items: center; }
.hb-pr-narrow .hb-pr-glyph-box { width: 32px; height: 32px; font-size: 15px; }
.hb-pr-narrow .hb-pr-title { font-size: 0.9375rem; }
.hb-pr-narrow .hb-pr-sub { font-size: 0.75rem; -webkit-line-clamp: 2; }
.hb-pr-narrow .hb-pr-phead b { font-size: 1rem; }
.hb-pr-narrow .hb-pr-field { font-size: 0.875rem; }
.hb-pr-narrow .hb-pr-field input { font-size: 16px; padding: 9px 8px; }
.hb-pr-narrow .hb-pr-flabel { display: flex; align-items: center; padding: 0 8px; }
.hb-pr-narrow .hb-pr-fold summary { display: flex; align-items: center; min-height: 40px; font-size: 0.8125rem; }
.hb-pr-narrow .hb-pr-full { font-size: 0.8125rem; }
.hb-pr-narrow .hb-pr-bar { gap: 8px; padding: 10px 14px; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-bar .hb-pr-btn { flex: 1; height: 2.75rem; border-radius: var(--radius-lg, 0.5rem); }
.hb-pr-narrow .hb-pr-bar .hb-pr-grow { display: none; }
.hb-pr-narrow .hb-pr-addhead { padding: 8px 10px; }
.hb-pr-narrow .hb-pr-box { font-size: 16px; }

/* The sketch: one plain shape per block, in the text colour at low strength and the accent, so it reads on light
   and dark themes alike. Hover a shape for its name. */
.hb-pr-sketch {
  --sk: color-mix(in srgb, currentColor 9%, transparent);
  --sk2: color-mix(in srgb, currentColor 18%, transparent);
  --ska: color-mix(in srgb, var(--hb-pr-accent) 28%, transparent);
  --skb: color-mix(in srgb, var(--hb-pr-accent) 62%, transparent);
  display: flex; flex-direction: column; gap: 6px; padding: 8px; border: 1px solid var(--hb-pr-line);
  border-radius: var(--radius-lg, 0.5rem); background: color-mix(in srgb, currentColor 2%, transparent);
}
.hb-pr-sketch i { display: block; font-style: normal; }
.hb-pr-sb { position: relative; border-radius: 6px; transition: box-shadow 0.15s; }
.hb-pr-sb:hover { box-shadow: 0 0 0 1.5px var(--hb-pr-accent); }
.hb-pr-sb:hover::after { content: attr(data-name); position: absolute; right: 4px; top: -9px; z-index: 2;
  padding: 1px 5px; border-radius: 4px; font-size: 0.6rem; white-space: nowrap; pointer-events: none;
  background: var(--hb-pr-accent); color: var(--background, Canvas); }
.hb-pr-sk-strip { display: flex; gap: 3px; }
.hb-pr-sk-strip i { flex: 1; height: 26px; border-radius: 4px; background: var(--sk); position: relative; }
.hb-pr-sk-strip i::after { content: ""; position: absolute; right: 3px; top: 3px; width: 5px; height: 5px;
  border-radius: 50%; background: var(--sk2); }
.hb-pr-sk-cal { display: grid; grid-template-columns: repeat(8, 1fr); gap: 2px; }
.hb-pr-sk-cal i { height: 7px; border-radius: 2px; background: var(--sk); }
.hb-pr-sk-cal i.on { background: var(--ska); }
.hb-pr-sk-tabs { display: flex; gap: 3px; }
.hb-pr-sk-tabs i { width: 34px; height: 8px; border-radius: 3px; background: var(--sk); }
.hb-pr-sk-tabs i:first-child { background: var(--sk2); }
.hb-pr-sk-tl { display: flex; flex-direction: column; gap: 3px; margin: 5px 0 0 3px; padding-left: 9px;
  border-left: 2px solid var(--sk); }
.hb-pr-sk-tl i { height: 7px; border-radius: 2px; background: var(--sk); position: relative; }
.hb-pr-sk-tl i::before { content: ""; position: absolute; left: -13px; top: 0; width: 7px; height: 7px;
  border-radius: 50%; background: var(--sk2); }
.hb-pr-sk-tbl { display: flex; flex-direction: column; gap: 2px; }
.hb-pr-sk-tbl i { height: 7px; border-radius: 2px; background: var(--sk); }
.hb-pr-sk-tbl i:first-child { background: var(--sk2); }
.hb-pr-sk-svg { display: block; width: 100%; height: 46px; }
.hb-pr-sk-svg.hb-pr-sk-short { height: 24px; }
.hb-pr-sk-stroke { fill: none; stroke: var(--skb); stroke-width: 2; vector-effect: non-scaling-stroke; }
.hb-pr-sk-axis { stroke: var(--sk2); vector-effect: non-scaling-stroke; }
.hb-pr-sk-fill { fill: var(--sk2); }
.hb-pr-sk-hot { fill: var(--skb); }
.hb-pr-sk-btns { display: flex; gap: 4px; }
.hb-pr-sk-btns i { width: 58px; height: 12px; border-radius: 999px; border: 1.5px solid var(--sk2); }
.hb-pr-sk-kp { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px; }
.hb-pr-sk-kp i { height: 22px; border-radius: 4px; background: var(--sk); }
.hb-pr-sk-call { height: 14px; border-radius: 5px; background: color-mix(in srgb, var(--hb-pr-accent) 14%, transparent);
  border-left: 3px solid var(--hb-pr-accent); }
.hb-pr-sk-wx { height: 20px; border-radius: 5px; background: linear-gradient(90deg, var(--ska), var(--sk)); }
.hb-pr-sk-flow { display: flex; align-items: center; gap: 3px; }
.hb-pr-sk-flow i { flex: 1; height: 14px; border-radius: 4px; background: var(--sk); }
.hb-pr-sk-flow b { font-size: 9px; font-weight: 400; color: var(--sk2); }
.hb-pr-sk-flip { display: flex; gap: 3px; }
.hb-pr-sk-flip i { width: 22px; height: 28px; border-radius: 4px; background: var(--sk); transform: rotate(-4deg); }
.hb-pr-sk-flip i:nth-child(2) { transform: rotate(3deg); }
.hb-pr-sk-prog { height: 8px; border-radius: 4px; background: var(--sk); overflow: hidden; }
.hb-pr-sk-prog i { width: 62%; height: 100%; background: var(--ska); }
.hb-pr-sk-calc { display: flex; flex-direction: column; gap: 6px; padding: 3px 0; }
.hb-pr-sk-calc i { height: 4px; border-radius: 2px; background: var(--sk); position: relative; }
.hb-pr-sk-calc i::after { content: ""; position: absolute; left: var(--p); top: -3px; width: 10px; height: 10px;
  box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--sk2); background: var(--hb-pr-surface); }
.hb-pr-sk-heat { display: grid; grid-template-columns: repeat(12, 1fr); gap: 2px; }
.hb-pr-sk-heat i { height: 6px; border-radius: 1px; background: var(--sk); }
.hb-pr-sk-heat i.on { background: var(--ska); }
.hb-pr-sk-heat i.hot { background: var(--skb); }
.hb-pr-sk-streak { display: flex; gap: 3px; }
.hb-pr-sk-streak i { width: 14px; height: 14px; border-radius: 50%; background: var(--sk); }
.hb-pr-sk-streak i.on { background: var(--skb); }
.hb-pr-sk-sec { display: flex; flex-direction: column; gap: 3px; padding: 4px 6px; border: 1px solid var(--sk2);
  border-radius: 6px; }
.hb-pr-sk-sec + .hb-pr-sk-sec { margin-top: 3px; }
.hb-pr-sk-sec u { display: block; width: 40%; height: 6px; border-radius: 2px; background: var(--sk2); }
.hb-pr-sk-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; }
.hb-pr-sk-tiles i { height: 34px; border-radius: 5px; background: linear-gradient(160deg, var(--sk), var(--sk2)); }
.hb-pr-sk-chk { display: flex; flex-direction: column; gap: 3px; }
.hb-pr-sk-chk i { height: 7px; margin-left: 11px; border-radius: 2px; background: var(--sk); position: relative; }
.hb-pr-sk-chk i::before { content: ""; position: absolute; left: -11px; top: 0; width: 7px; height: 7px;
  box-sizing: border-box; border: 1.5px solid var(--sk2); border-radius: 2px; }
`;var g5=[cw,dw,pw,hw,fw,bw,mw,gw,xw,yw,vw,ww,kw,Sw,Tw,Nw,Aw,Cw,Ew,Mw,Rw,Bw,Ow,zw,_w,Lw,Dw,Hw,$w,Uw,Iw,jw,Yw,Gw,Xw,qw,Kw,Vw,Fw,Zw,Qw,Ww,Pw],Jw=g5.join(`
`);var sn=S(I(),1);var gr=S(I(),1);var ek=new WeakSet;function nk(e){return e==="auto"||e==="scroll"||e==="overlay"}function tk(e,t){return!nk(getComputedStyle(e).overflowY)||e.scrollHeight<=e.clientHeight+1?!1:t>0?e.scrollTop+e.clientHeight<e.scrollHeight-1:e.scrollTop>0}function x5(e){return nk(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+1}function y5(e,t){if(e.defaultPrevented||e.ctrlKey||ek.has(e))return;let n=e.deltaMode===1?16:e.deltaMode===2?600:1,a=e.deltaY*n;if(!a||Math.abs(a)<=Math.abs(e.deltaX*n))return;let r=null;for(let o=e.target;o&&o!==t;o=o.parentElement){if(tk(o,a))return;!r&&x5(o)&&(r=o)}if(r){for(let o=r.parentElement;o;o=o.parentElement)if(tk(o,a)){ek.add(e),e.preventDefault(),o.scrollTop+=a;return}}}function ak(e){let t=n=>y5(n,e);return e.addEventListener("wheel",t,{passive:!1}),()=>e.removeEventListener("wheel",t)}var _a=S(I(),1),ck=S(N(),1),Gb=(0,_a.createContext)({walks:new Map,setWalk:()=>{}});function lk({children:e}){let[t,n]=(0,_a.useState)(()=>new Map),a=(0,_a.useCallback)((o,i)=>{n(l=>{let s=l.get(o);if(s===i||s&&i&&s.steps===i.steps&&s.at===i.at&&s.from===i.from)return l;let u=new Map(l);return i===void 0?u.delete(o):u.set(o,i),u})},[]),r=(0,_a.useMemo)(()=>({walks:t,setWalk:a}),[t,a]);return(0,ck.jsx)(Gb.Provider,{value:r,children:e})}function sk(e){let{walks:t}=(0,_a.useContext)(Gb);return e===void 0?void 0:t.get(e)}function uk(){return(0,_a.useContext)(Gb).setWalk}var iu=S(I(),1);var bk=S(I(),1);var dk=["mail","rupee","bell","cal","check","clock","chart","photo","spark","chat","brain","sun","moon","sunset","note","globe","search","heart","plane","bed","food","walk","pin","trophy","lock","star","leaf","flame","ticket","info","alert"];function D(e){return typeof e=="number"&&isFinite(e)?e:null}function Xb(e,t){let n=e.slice(0,t);return/[\ud800-\udbff]$/.test(n)?n.slice(0,-1):n}function L(e,t=120){if(typeof e!="string")return;let n=e.trim();if(n)return Xb(n,t)}var k5=/^[\s\u001c-\u001f\u0085]*$/;function Td(e){return[...e.filter(t=>typeof t=="string"&&!k5.test(t)),...e]}function E(e,t=120){for(let n of e){let a=L(n,t);if(a!==void 0)return a}}function So(e,t){if(e.length<=t)return e;let n=e.slice(0,t-1);/[\uD800-\uDBFF]$/.test(n)&&(n=n.slice(0,-1));let a=n.search(/\s\S*$/);return`${(a>t/2?n.slice(0,a):n).replace(/[\s,;:.–—-]+$/,"")}\u2026`}function Ve(e,t=120){let n=E(e,1/0);return n===void 0?void 0:So(n,t)}function te(e){return e.find(t=>Array.isArray(t))}function To(e){if(dk.includes(e))return e}function pk(e){return typeof e=="string"&&/^[0-9a-f]{8}$/.test(e)?e:void 0}function hk(e){if(!(typeof e!="number"||!Number.isInteger(e)||e<1||e>9999))return e}function ru(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="left"||t==="center"||t==="right"?t:void 0}function No(e){if(typeof e=="string"&&/^[a-z][a-z0-9_-]{0,23}$/.test(e))return e}function we(e){if(typeof e=="string"&&/^https:\/\//.test(e))return e}function ou(e,t,n){if(e==null)return;let a=we(e);return a||t.at(n).drop(`${n} must be an https link; left out`),a}var S5=/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?(?:[/?#]|$)/i;function fk(e){if(typeof e!="string")return;let t=e.trim();if(/^https:\/\//i.test(t)||S5.test(t))return t}function _(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}var Dl=class e{path;dropped;constructor(t="",n=[]){this.path=t,this.dropped=n}at(t){let n=this.path?`${this.path}.${t}`:String(t);return new e(n,this.dropped)}drop(t){return this.dropped.push({path:this.path,why:t}),null}};function $(e,t,n,a){return e.length>t&&n.drop(`kept the first ${t} ${a} of ${e.length}`),e.slice(0,t)}function rr(e,t=120){return D(e)!==null?String(e):L(e,t)}function _r(e,t=120){for(let n of e){let a=rr(n,t);if(a!==void 0)return a}}var T5=/@\w[\w-]*:|@(?:diff|staged)\b/,fn="a button's message can't start with / @ or ! or carry @-references";function ze(e){if(typeof e!="string")return!1;let t=e.replace(/[\p{Cf}\p{Cc}]/gu,n=>n===`
`||n==="	"?n:"").trim();return/^[/@!]/.test(t)||T5.test(t)}var qb=()=>{},ue=(0,bk.createContext)({send:async()=>"nowhere",fill:qb}),mk=120,La={sent:"Sent to chat.",drafted:"In the composer \u2014 press Send.",blocked:"Blocked from sending \u2014 in the composer \u2014 press Send.",failed:"Send failed \u2014 nothing was sent or kept.",closed:"Not sent \u2014 open this board's chat to answer.",nowhere:"No chat here.",unknown:"Delivery unconfirmed \u2014 check this board's chat and composer before retrying."};var Nd=S(I(),1),J=(0,Nd.createContext)({externalResources:!0,trackerManagement:!0,chatActions:!0,completeDraftedForms:!0});function Yt(){let{remoteImages:e,externalResources:t}=(0,Nd.useContext)(J);return e??t}var gk=S(N(),1),N5={mail:'<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',rupee:'<path d="M7 5h10M7 9h10M13 19 8 13h2a4 4 0 0 0 0-8"/>',bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',note:'<path d="M6 4h9l4 4v12H6z"/><path d="M14 4v5h5M9 13h7M9 17h5"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',chart:'<path d="M4 19h16"/><path d="m5 15 4-5 4 3 6-7"/>',photo:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 4 3 3-2 4 3"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',chat:'<path d="M20 12a8 8 0 0 1-11.5 7.2L4 20l1-4.2A8 8 0 1 1 20 12z"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',moon:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',sunset:'<path d="M4 18h16M7 14a5 5 0 0 1 10 0M12 4v3M4.9 8.9l1.4 1.4M19.1 8.9l-1.4 1.4"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',plane:'<path d="M10.5 13.5 3 11l1.5-1.5 7.5 1L16 6.5a2 2 0 0 1 3 3L15 13.5l1 7.5L14.5 22.5 12 15z"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7h3"/>',walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 2.5 2V21M9 12l2-4 3 1 2 3M11 8l-2 5"/>',pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9.5 17h5"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',star:'<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7"/>',flame:'<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-1.5-2-1.5-3C7 10 6 12.5 6 15a6 6 0 0 0 6 6z"/>',ticket:'<path d="M4 8a2 2 0 0 0 0 4v4h16v-4a2 2 0 0 1 0-4V4H4zM14 4v16" transform="translate(0 2) scale(1 .9)"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',alert:'<path d="M12 4.5 21 19.5H3z"/><path d="M12 10.5v4M12 17v.01"/>'};function fe({name:e,size:t=16,stroke:n=2}){return(0,gk.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",dangerouslySetInnerHTML:{__html:N5[e]}})}var ua=S(N(),1);function xk({items:e}){let{send:t}=(0,iu.useContext)(ue),{chatActions:n}=(0,iu.useContext)(J);return(0,ua.jsx)("div",{className:"hb-actions",children:e.map((a,r)=>(0,ua.jsxs)("button",{type:"button",className:"hb-pill",title:n?a.run:"No chat here.",disabled:!n,onClick:n?()=>t(a.run):void 0,children:[(0,ua.jsx)(fe,{name:"spark",size:14,stroke:2.2}),a.label]},r))})}function yk({label:e,run:t,url:n}){let{send:a}=(0,iu.useContext)(ue),{externalResources:r,chatActions:o}=(0,iu.useContext)(J);return t?(0,ua.jsx)("div",{className:"hb-actions",children:(0,ua.jsxs)("button",{type:"button",className:"hb-pill",title:o?t:"No chat here.",disabled:!o,onClick:o?()=>a(t):void 0,children:[(0,ua.jsx)(fe,{name:"spark",size:14,stroke:2.2}),e]})}):(0,ua.jsx)("div",{className:"hb-actions",children:r?(0,ua.jsxs)("a",{className:"hb-pill",href:n,target:"_blank",rel:"noreferrer",children:[(0,ua.jsx)(fe,{name:"globe",size:14,stroke:2.2}),e]}):(0,ua.jsxs)("span",{role:"note",children:[e," (link unavailable)"]})})}var A5=3;function vk(e,t){let n=te([e.items,e.buttons]);if(!n)return t.drop("actions needs items");let a=[];return n.forEach((r,o)=>{let i=E([r?.label,r?.text],40),l=E([r?.run,r?.ask,r?.message],300);if(!i||!l){t.at("items").at(o).drop("button needs a label and a run message");return}if(ze(l)){t.at("items").at(o).drop(fn);return}a.push({label:i,run:l})}),a.length?{type:"actions",items:$(a,A5,t,"buttons")}:t.drop("actions has no usable button")}function wk(e,t){let n=E([e.label,e.text],40);if(!n)return t.drop("button needs a label");let a=E([e.run,e.ask,e.message],300),r=we(e.url);return!a&&!r?t.drop("button needs run or an https url"):ze(a)?t.drop(fn):_({type:"button",label:n,run:a,url:r})}var Md=S(I(),1);function Ad(){return typeof navigator<"u"&&navigator.language?navigator.language:"en-US"}function kk(){return/-IN$/.test(Ad())}function Kb(e,t){return e.toLocaleString("en-IN",{maximumFractionDigits:t})}function Cd(e,t="%"){if(e==null||!isFinite(e))return"";let n=Math.abs(e).toFixed(1),a=t==="pt"?" pt":"%";return e>0?`\u25B2 ${n}${a}`:e<0?`\u25BC ${n}${a}`:`${n}${a}`}var C5=/^([$₹€£¥])(Cr|K|M|B)?$/,E5=/^([$₹€£¥])(\s?\p{L}[\p{L} .]{0,11})$/u;function or(e,t){let n=C5.exec(t??""),a=n??E5.exec(t??"");if(!a)return null;let[,r,o=""]=a,i=Math.abs(e),l=i>=1e3?0:n?o?1:2:i>=100?1:2,s=r==="\u20B9"?Kb(i,l):dt(i,{digits:l});return`${e<0?"-":""}${r}${s}${o==="Cr"?" Cr":o}`}function dt(e,{digits:t}={}){let n=Math.abs(e);return t===void 0&&(t=n>=1e3?0:n>=100?1:2),e.toLocaleString(Ad(),{maximumFractionDigits:t})}function Sk(e,t=Ad()){return new Intl.NumberFormat(t,{notation:"compact",maximumSignificantDigits:3}).format(e)}function Ed(e,t=1){return`${dt(e,{digits:t})}%`}function Da(e,t){let n=or(e,t);if(n!==null)return n;let a=dt(e);if(t==="%")return`${a}%`;if(!t)return a;let r=/^[a-z]{3,}s$/i.test(t);return e===1&&r?`${a} ${t.slice(0,-1)}`:`${a} ${t}`}var lu=S(N(),1);function Z({text:e}){let t=[],n=/\*\*(.+?)\*\*/g,a=0;for(let r of e.matchAll(n))r.index>a&&t.push(e.slice(a,r.index)),t.push((0,lu.jsx)("strong",{children:r[1]},r.index)),a=r.index+r[0].length;return a<e.length&&t.push(e.slice(a)),(0,lu.jsx)(lu.Fragment,{children:t})}var Ge=S(N(),1);function Tk({text:e}){return(0,Ge.jsx)("div",{className:"hb-heading",children:(0,Ge.jsx)(Z,{text:e})})}function Nk({text:e}){return(0,Ge.jsx)("div",{className:"hb-text",children:(0,Ge.jsx)(Z,{text:e})})}function Ak(){return(0,Ge.jsx)("div",{className:"hb-divider",role:"separator"})}function Ck({text:e,tone:t}){return(0,Ge.jsx)("div",{className:"hb-badge",children:(0,Ge.jsx)("span",{className:`hb-chip hb-chip-${t??"plain"}`,children:e})})}function Rd({text:e,url:t}){let{externalResources:n}=(0,Md.useContext)(J);return n?(0,Ge.jsx)("div",{className:"hb-link",children:(0,Ge.jsxs)("a",{href:t,target:"_blank",rel:"noreferrer",children:[(0,Ge.jsx)(fe,{name:"globe",size:14,stroke:2.2}),e]})}):(0,Ge.jsxs)("div",{className:"hb-text",role:"note",children:[e," (link unavailable)"]})}function Ek({url:e,caption:t}){let n=Yt(),[a,r]=(0,Md.useState)(!1);return n?a?null:(0,Ge.jsxs)("figure",{className:"hb-image",children:[(0,Ge.jsx)("img",{src:e,alt:t??"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>r(!0)}),t&&(0,Ge.jsx)("figcaption",{children:t})]}):(0,Ge.jsxs)("div",{className:"hb-text",role:"note",children:[t&&(0,Ge.jsx)("div",{children:t}),"Image unavailable in this view."]})}function M5(e,t,n){if(e===null)return"no data";if(t===100&&!n)return`${e}%`;let a=or(e,n);if(a!==null)return`${a} / ${or(t,n)}`;let r=`${dt(e,{digits:3})} / ${dt(t,{digits:3})}`;return n?`${r} ${n}`:r}function Bd({label:e,value:t,max:n,unit:a}){let r=t===null?0:Math.max(0,Math.min(1,t/n));return(0,Ge.jsxs)("div",{className:"hb-card hb-bar",children:[(0,Ge.jsxs)("div",{className:"hb-bar-head",children:[(0,Ge.jsx)("span",{className:"hb-bar-label",children:e}),(0,Ge.jsx)("span",{className:"hb-bar-amount",children:M5(t,n,a)})]}),(0,Ge.jsx)("div",{className:"hb-bar-track",children:(0,Ge.jsx)("span",{className:"hb-bar-fill",style:{width:`${r*100}%`}})})]})}function Mk(e,t){let n=E([e.text,e.title],80);return n?{type:"heading",text:n}:t.drop("heading needs text")}function Rk(e,t){let n=Ve([e.text,e.content,e.body],600);return n?{type:"text",text:n}:t.drop("text needs text")}function Bk(){return{type:"divider"}}function R5(e){let t=typeof e=="string"?e.toLowerCase():"";if(["good","success","positive","ok"].includes(t))return"good";if(["warn","warning","bad","negative","danger"].includes(t))return"warn"}function Ok(e,t){let n=Ve([e.text,e.label],40);return n?_({type:"badge",text:n,tone:R5(e.tone)}):t.drop("badge needs text")}function zk(e,t){let n=we(e.url)??we(e.href);return n?{type:"link",text:E([e.text,e.label,e.title],80)??B5(n),url:n}:t.drop("link needs an https url")}function B5(e){try{return new URL(e).hostname.replace(/^www\./,"")}catch{return e}}function _k(e,t){let n=we(e.url)??we(e.src)??we(e.image);return n?_({type:"image",url:n,caption:E([e.caption,e.alt,e.title],80)}):t.drop("image needs an https url")}function Od(e,t){let n=E([e.label,e.title],40);if(!n)return t.drop("bar needs a label");let a=D(e.value);if(a===null&&e.value!==null)return t.drop("bar needs a numeric value");let r=D(e.max)??D(e.goal)??D(e.total)??100;return r<=0&&(r=100),_({type:"bar",label:n,value:a,max:r,unit:L(e.unit,12)})}var Cm=S(I(),1);var Gt=S(I(),1);var O5=/^\d+(?:\.[A-Za-z_]+(?:\.\d+)*)*$/;function Vb(e){return Array.isArray(e)?e.some(Vb):e===null||typeof e!="object"?!1:typeof e.type=="string"?!0:Object.values(e).some(Vb)}function Fb(e,t){if(!t&&Vb(e))return"\u25C7";if(e===null||typeof e!="object")return JSON.stringify(e)??"null";if(Array.isArray(e))return`[${e.map(o=>Fb(o,!1)).join(",")}]`;let n=e,a=typeof n.type=="string"&&typeof n.path=="string"&&O5.test(n.path);return`{${Object.keys(n).filter(o=>!(a&&o==="path")).sort().map(o=>`${JSON.stringify(o)}:${Fb(n[o],!1)}`).join(",")}}`}function Zb(e){let t=Fb(e,!0),n=2166136261;for(let a=0;a<t.length;a++)n^=t.charCodeAt(a),n=Math.imul(n,16777619)>>>0;return n.toString(16)}var z5=0,_5=e=>`${Zb(e)}:~${z5+=1}`,L5=new WeakMap,D5=new WeakMap;function zd(e,t){L5.set(e,t)}function Qb(e){return D5.get(e)}function Lk(e){return _5(e)}function Wb(e){return`k:${e}`}var fi=new Map,H5=new Set;var em=new Map,Pb=new Map,Jb=new Map,$5=150;function U5(e){let t=e?.state;return t&&typeof t=="object"&&!Array.isArray(t)?{...t}:{}}function tm(e,t){if(e===t)return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object"||Array.isArray(e)!==Array.isArray(t))return!1;let n=e,a=t,r=Object.keys(n);return r.length===Object.keys(a).length&&r.every(o=>Object.prototype.hasOwnProperty.call(a,o)&&tm(n[o],a[o]))}async function I5(e,t,n,a){await e(`/blocks/${t}/state`,{method:"PUT",body:{state:a}}),n.confirmed={...a};for(let r of n.failedEdits.keys())Object.prototype.hasOwnProperty.call(a,r)&&n.failedEdits.delete(r)}function nm(e,t){let n=fi.get(t);if(n&&!n.released)return n.loaded;let a={state:{},confirmed:{},failedEdits:n?.failedEdits??new Map,loaded:Promise.resolve({}),saving:n?.saving??Promise.resolve(),ready:!1,released:!1},r=()=>e(`/blocks/${t}/state`),o=n?n.saving.then(r):r();return a.loaded=o.then(i=>{let l=U5(i);a.confirmed=l,Object.assign(a.state,l);for(let[s,u]of a.failedEdits){let c=l[s];tm(c,u.value)||!tm(c,u.previous)?fi.get(t)===a&&!a.released&&a.failedEdits.delete(s):a.state[s]=u.value}return a.ready=!0,a.state},()=>(fi.get(t)===a&&(a.failedEdits.size>0?a.released=!0:fi.delete(t)),{})),fi.set(t,a),a.loaded}function j5(e){let t=fi.get(e);return t!==void 0&&t.ready?t.state:null}async function Dk(e,t,n,a){let r=nm(e,t),o=fi.get(t);if(!o)return;let i=()=>{if(o.ready)return o.state[n]=a,{...o.state}},l=o.ready?Promise.resolve(i()):r.then(i);o.saving=o.saving.then(async()=>{let s=await l;if(s!==void 0)try{await I5(e,t,o,s)}catch{o.failedEdits.set(n,{value:a,previous:o.confirmed[n]})}}).then(()=>{},()=>{}),await o.saving}function Hk(e){return H5.has(e)}function $k(e,t){return e[t]}function Uk(e,t){let n=`${e}\0${t}`;return em.has(n)?{value:em.get(n)}:void 0}function am(e,t,n,a,r,o){n!==null&&em.set(`${t}\0${n}`,r);let i=j5(t);if(i!==null&&o!=="never"&&(i[a]=r),!e||o==="never")return;if(o==="now"){Dk(e,t,a,r);return}let l=`${t}\0${a}`;Pb.set(l,{rest:e,value:r}),Jb.has(l)||Jb.set(l,setTimeout(()=>{Jb.delete(l);let s=Pb.get(l);if(s!==void 0){Pb.delete(l);let u=l.indexOf("\0");Dk(s.rest,l.slice(0,u),l.slice(u+1),s.value)}},$5))}function Ik(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t].sort((n,a)=>n-a)}function jk(e,t){if(!Array.isArray(e))return null;let n=new Set;for(let a of e)Number.isInteger(a)&&a>=0&&a<t&&n.add(a);return[...n].sort((a,r)=>a-r)}var ir=(0,Gt.createContext)(null),Ao=(0,Gt.createContext)(null),lr=(0,Gt.createContext)(""),Lr=(0,Gt.createContext)(null);function ca(e){let{rest:t,blockId:n}=(0,Gt.useContext)(ue),a=(0,Gt.useContext)(ir),r=(0,Gt.useContext)(Ao),o=(0,Gt.useContext)(Lr),i=(0,Gt.useContext)(lr),l=a===null?null:JSON.stringify([i,a,e.field??""]),s=n!==void 0&&a!==null&&Hk(n),u=a===null?null:`${a}${e.field??""}`,c=`${e.path??""}${e.field??""}`,p=e.door==="identity",d=e.standaloneDurable===!0&&!p&&e.path!==void 0&&e.path.length>0?c:null,h=(p||s)&&u!==null,f=h&&u!==null?Wb(u):c,x=(0,Gt.useRef)(!1),[v,g]=(0,Gt.useState)(()=>{if(r!==null)return l===null?e.initial():r.has(l)?e.revive(r.get(l))??e.initial():d!==null&&o!==null?e.revive(o.read(d))??e.initial():e.initial();if(n===void 0||u===null||!h)return e.initial();let b=Uk(n,u);return b===void 0?e.initial():e.revive(b.value)??e.initial()});return(0,Gt.useEffect)(()=>{if(r!==null||!t||n===void 0||p&&u===null)return;let b=!0;return nm(t,n).then(y=>{if(!b||x.current||(e.skip?.()??!1))return;let w=$k(y,f);if(w===void 0)return;let k=e.revive(w);k!==null&&(g(k),u!==null&&am(void 0,n,u,f,e.stored(k),"never"))}),()=>{b=!1}},[t,n,f,s,r]),[v,(b,y=!0)=>{if(y&&(x.current=!0),g(b),r!==null){if(y&&l!==null){let k=e.stored(b);r.set(l,k),d!==null&&o!==null&&o.edit(d,k)}return}if(n===void 0||!y||p&&u===null)return;let w=t?e.door==="always"?"now":"coalesce":"never";am(t,n,u,f,e.stored(b),w)}]}var Y5=["line","bar","area","stacked","hbar","combo","pie","donut","scatter","waterfall","histogram","range","gauge","bullet","funnel","pareto","radar","control","bubble","box","treemap"],G5={doughnut:"donut",stackedbar:"stacked",horizontalbar:"hbar",barh:"hbar",hist:"histogram",rangebar:"range",floatingbar:"range",dial:"gauge",speedometer:"gauge",bulletgraph:"bullet",heatmap:"treemap"};function su(e){if(typeof e!="string")return"line";let t=e.toLowerCase().replace(/[\s_-]/g,""),n=Y5.find(a=>a===t);return n||(G5[t]??"line")}function Hd(e){return e==="stacked"||e==="area"?6:e==="scatter"||e==="bullet"||e==="bubble"?2:e==="box"?8:e==="waterfall"||e==="histogram"||e==="range"||e==="funnel"||e==="pareto"||e==="control"||e==="treemap"||e==="gauge"?1:3}function qk(e,t,n,a,r){return e!=="combo"||t===0?!1:a==="right"?!0:n!==void 0&&n!==r}var rm="(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sep(t(ember)?)?|oct(ober)?|nov(ember)?|dec(ember)?)\\.?",Ld="('?\\d{2}|\\d{4})",Yk=`(fy\\s*)?${Ld}([-/]\\d{2,4})?`,X5=["-?\\d+(\\.\\d+)?",`${rm}(\\s*[-'\u2019/]?\\s*${Ld})?`,`\\d{1,2}\\s+${rm}(,?\\s+${Ld})?`,`${rm}\\s+\\d{1,2}(,?\\s+\\d{4})?`,`q[1-4](\\s*[-'\u2019]?\\s*${Yk})?`,`${Yk}\\s*-?\\s*q[1-4]`,`fy\\s*${Ld}([-/]\\d{2,4})?`,"\\d{4}-\\d{2}(-\\d{2}([t ].*)?)?","\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}","(year|yr|month|week|wk|day|hour|hr)s?\\s*\\d+"].map(e=>new RegExp(`^${e}$`,"i"));function q5(e){let t=String(e).trim();return X5.some(n=>n.test(t))}function bi(e){if(e.type!=="bar")return e.type;let{x:t}=e;return t.every(q5)?"bar":t.some(a=>String(a).length>12)||t.length>=2&&t.length<=3||e.series.length===1&&t.length>=9?"hbar":"bar"}function $l(e){let t=bi(e),n=[e.title?.trim()||e.series[0].name||"Chart",`${t} chart`],a=t!=="pie"&&t!=="donut"&&t!=="hbar";e.xLabel&&(a||t==="hbar")&&n.push(`${e.xLabel}${a?" along the bottom":" along the bars"}`),e.yLabel&&a&&n.push(`${e.yLabel} up the side`);let r=e.series[0].unit??e.unit,o=e.series[0].data.filter(l=>l!==null);if(o.length&&t!=="pie"&&t!=="donut"){let l=om(e.series[0].data),s=l===null?"":`, ${l>=0?"up":"down"} ${Math.abs(l).toFixed(1)}%`;n.push(`${C(o[0],r)} to ${C(o[o.length-1],r)}${s}`)}let i=V5(e);return i.length&&n.push(i.length<=4?`${i.join(", ")} no data`:`${i.length} of ${e.x.length} labels with no data`),e.caveat&&n.push(e.caveat),n.join(". ")}function om(e){let t=e.filter(n=>n!==null);return t.length<2||t[0]===0?null:(t[t.length-1]-t[0])/Math.abs(t[0])*100}var Gk=8;function Kk(e,t){let n=[];if(t.forEach((l,s)=>{l!==null&&l>0&&s<e.length&&n.push({label:e[s],value:l})}),n.length<=Gk)return{x:n.map(l=>l.label),data:n.map(l=>l.value)};let a=[...n].sort((l,s)=>s.value-l.value),r=new Set(a.slice(0,Gk-1)),o=n.filter(l=>r.has(l)),i=0;for(let l of n)r.has(l)||(i+=l.value);return{x:[...o.map(l=>l.label),"Other"],data:[...o.map(l=>l.value),i]}}function Vk(e,t){let n=new Array(t).fill(0),a=new Array(t).fill(0);return e.map(r=>{let o=[];for(let i=0;i<t;i++){let l=r.data[i]??null;l===null?o.push(null):l>=0?(o.push({from:n[i],to:n[i]+l}),n[i]+=l):(o.push({from:a[i],to:a[i]+l}),a[i]+=l)}return o})}function Fk(e,t){let n=null;for(let a of e){let r=a.data[t]??null;r!==null&&(n=(n??0)+r)}return n}function uu(e){let t=[];return e.forEach((n,a)=>{for(let r of n.points??[])Dd(r.x)===null||Dd(r.y)===null||t.push({series:a,point:r,x:r.x,y:r.y})}),t.sort((n,a)=>n.x-a.x||n.y-a.y||n.series-a.series)}var Dd=e=>typeof e=="number"&&isFinite(e)?e:null,im=e=>typeof e=="number"||typeof e=="string"&&e.trim()!==""&&isFinite(Number(e));function lm(e){let t=e.x.length>0&&e.x.every(im);return e.x.map((n,a)=>e.labels?.[a]||(t?void 0:String(n))||void 0)}function $d(e){return e.type==="scatter"?(e.series[0]?.points??[]).flatMap(t=>t.label?[t.label]:[]):e.type==="bubble"?lm(e).map((t,n)=>t??`Point ${n+1}`):e.x.map(String)}function Ud(e){let t=0,n=!1,a=!1;return e.map(r=>{if(n)return null;if(r.total===!0){let l=Dd(r.value);return!a&&l!==null&&(t=l),{label:r.label,from:0,to:t,total:!0}}let o=Dd(r.value);if(o===null)return n=!0,null;let i={label:r.label,from:t,to:t+o,total:!1};return t+=o,a=!0,i})}var K5=/^(.+?)\s+(?:against|by|vs\.?)\s+(.+)$/i;function cu(e){let t=typeof e=="string"?K5.exec(e.trim()):null;if(!t)return{};let n=Xk(t[1]),a=Xk(t[2]);return a&&n?{x:a,y:n}:{}}function Xk(e){return e.trim().toLowerCase().replace(/[\s:,.?!]+$/,"")||void 0}function Hl(e,t){if(!e.length)return{min:0,max:1};let n=Math.min(...e),a=Math.max(...e);t&&(n=Math.min(0,n));let r=(a-n||Math.abs(a)||1)*.08;return{min:t&&n>=0?0:n-r,max:a+r}}function oe(e){return`var(--hb-chart-${e%8+1})`}function Id(e){let t=e*100;return t<10?`${+t.toFixed(1)}%`:`${Math.round(t)}%`}function sm(e,t){let n=e.filter(r=>r!==null),a=n.reduce((r,o)=>r+o,0);if(!(n.some(r=>r<0)||a<=0))return`${Id(t/a)} of total`}function Ct(e,t){return e[t].name??(e.length===1?"Value":`Series ${t+1}`)}function V5(e){return e.x.filter((t,n)=>e.series.every(a=>a.data[n]===null||a.data[n]===void 0)).map(String)}function jd(e,t){if(e.type==="scatter"){let i=uu(e.series);return{left:Hl(i.map(l=>l.y),!1),right:null,x:Hl(i.map(l=>l.x),!1)}}if(t){let i=t.flat().flatMap(l=>l===null?[]:[l.from,l.to]);return{left:Hl(i,!0),right:null}}if(e.type==="range"){let i=e.series.flatMap(l=>(l.span??[]).flatMap(s=>s?_d([s.low,s.high,s.now]):[]));return{left:Hl(i.length?i:_d(e.series[0].data),!1),right:null}}let n=e.series.filter(i=>!i.right).flatMap(i=>_d(i.data)),a=e.series.filter(i=>i.right).flatMap(i=>_d(i.data)),r=e.type==="bar"||e.type==="combo"||e.type==="histogram",o=a.length?Hl(a,!1):null;return{left:Hl(n,r),right:o}}function um(e){let t=0,n=-1,a=-1;return e.forEach((r,o)=>{r!==null&&(t+=r,r>a&&(a=r,n=o))}),{total:t,tallest:n}}function _d(e){return e.filter(t=>t!==null)}var du=1e5,F5=12;function C(e,t,{full:n=!1}={}){let a=(t?.length??0)>1?or(e,t):null;if(a!==null)return a;if(t==="%")return Ed(e);let r=Math.abs(e),o=t==="\u20B9"||t==="INR",i=o?"\u20B9":t&&/^[$€£¥]$/.test(t)?t:"",l=!n&&r>=du,s=r>=1e3?0:2,u=l?Sk(r,o||kk()?"en-IN":void 0):o?Kb(r,s):dt(r,{digits:s}),c=`${e<0?"-":""}${i}${u}`;return i||!t||t==="pts"||t.length>F5?c:`${c} ${t}`}function pu(e,t,n,{full:a=!1}={}){if(e===null||t===null){let r=e??t;return r===null?"\u2013":C(r,n,{full:a})}return`${C(e,n,{full:a})}\u2013${C(t,n,{full:a})}`}var Pk={min:[1,10],max:[1,10],round:[1,2],abs:[1,1],if:[3,3],emi:[3,3],sip:[3,3],pct:[2,2],prepay_years:[4,4],prepay_interest:[4,4],balance:[4,4],principal_paid:[4,4],interest_paid:[4,4],sip_value:[3,3]};function Co(e){return Object.hasOwn(Pk,e)}var Yd=/\s*(?:((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(<=|>=|==|!=|[-+*/^(),<>]))/iy;function Z5(e){if(e.length>300)throw new Error("formula too long");let t=[];for(Yd.lastIndex=0;Yd.lastIndex<e.length;){let n=Yd.lastIndex;if(/^\s*$/.test(e.slice(n)))break;let a=Yd.exec(e);if(!a)throw new Error(`can't read "${e.slice(n).trim().slice(0,12)}"`);t.push(a[1]??a[2]??a[3])}return t}function ur(e){let t=Z5(e),n=0,a=0,r=()=>t[n],o=f=>{let x=t[n];if(f!==void 0&&x!==f)throw new Error(`expected ${f}`);return n+=1,x},i=()=>{if(a+=1,a>30)throw new Error("formula nests too deep")};function l(){let f=s();return["<","<=",">",">=","==","!="].includes(r())?{kind:"binary",op:o(),left:f,right:s()}:f}function s(){let f=u();for(;r()==="+"||r()==="-";)f={kind:"binary",op:o(),left:f,right:u()};return f}function u(){let f=c();for(;r()==="*"||r()==="/";)f={kind:"binary",op:o(),left:f,right:c()};return f}function c(){i();let f;return r()==="-"?(o(),f={kind:"negate",arg:c()}):r()==="+"?(o(),f=c()):f=p(),a-=1,f}function p(){let f=d();return r()==="^"?(o(),{kind:"binary",op:"^",left:f,right:c()}):f}function d(){let f=o();if(f===void 0)throw new Error("formula ends too soon");if(/^[\d.]/.test(f))return{kind:"number",value:Number(f)};if(f==="("){let m=l();return o(")"),m}if(!/^[A-Za-z_]/.test(f))throw new Error(`unexpected "${f}"`);if(r()!=="(")return{kind:"name",name:f};if(!Co(f))throw new Error(`unknown helper ${f}()`);o("(");let x=[l()];for(;r()===",";)o(),x.push(l());o(")");let[v,g]=Pk[f];if(x.length<v||x.length>g)throw new Error(`${f}() takes ${v===g?v:`${v}-${g}`} values`);return{kind:"call",fn:f,args:x}}let h=l();if(n<t.length)throw new Error(`unexpected "${t[n]}"`);return h}function sr(e,t=new Set){return e.kind==="name"&&t.add(e.name),e.kind==="negate"&&sr(e.arg,t),e.kind==="binary"&&(sr(e.left,t),sr(e.right,t)),e.kind==="call"&&e.args.forEach(n=>sr(n,t)),[...t]}function Gd(e){return{left:e}}function Jk(e,t=1){if(e&&(e.left-=t,e.left<0))throw new Error("too much work")}function mi(e,t,n){try{let a=typeof e=="string"?ur(e):e,r=e2(a,t,n);return Number.isFinite(r)?r:null}catch{return null}}function e2(e,t,n){Jk(n);let a=r=>e2(r,t,n);switch(e.kind){case"number":return e.value;case"name":{let r=t.get(e.name);if(r===void 0)throw new Error(`unknown name ${e.name}`);return r}case"negate":return-a(e.arg);case"binary":return Q5(e.op,a(e.left),a(e.right));case"call":return e.fn==="if"?a(e.args[0])!==0?a(e.args[1]):a(e.args[2]):W5(e.fn,e.args.map(a),n)}}function Q5(e,t,n){return e==="+"?t+n:e==="-"?t-n:e==="*"?t*n:e==="/"?t2(t,n):e==="^"?t**n:{"<":t<n,"<=":t<=n,">":t>n,">=":t>=n,"==":t===n,"!=":t!==n}[e]?1:0}function t2(e,t){if(t===0)throw new Error("division by zero");return e/t}function W5(e,t,n){switch(e){case"min":return Math.min(...t);case"max":return Math.max(...t);case"abs":return Math.abs(t[0]);case"round":return P5(t[0],t[1]??0);case"pct":return t2(t[0],t[1])*100;case"emi":return Xd(t[0],t[1],t[2]);case"sip":return Qk(t[0],t[1],t[2]);case"prepay_years":return Wk(t[0],t[1],t[2],t[3],n).months/12;case"prepay_interest":return Wk(t[0],t[1],t[2],t[3],n).interest;case"balance":return n2(t[0],t[1],t[2],t[3]);case"principal_paid":return a2(t[0],t[1],t[2],t[3]);case"interest_paid":return J5(t[0],t[1],t[2],t[3]);case"sip_value":return Qk(t[0],t[1],t[2])}throw new Error(`unknown helper ${e}()`)}function P5(e,t){let n=10**Math.round(t);return Math.round(e*n)/n}var Zk=100;function cm(e){if(!(e<=Zk))throw new Error(`a loan term is at most ${Zk} years`);return e*12}function Xd(e,t,n){let a=cm(n);if(a<=0)throw new Error("emi needs a term");let r=t/12/100;if(r===0)return e/a;let o=(1+r)**a;return e*r*o/(o-1)}function Qk(e,t,n){let a=n*12,r=t/12/100;return r===0?e*a:e*((1+r)**a-1)/r*(1+r)}function n2(e,t,n,a){let r=cm(n);if(r<=0)throw new Error("balance needs a term");let o=a*12;if(o<=0)return e;if(o>=r)return 0;let i=t/12/100;if(i===0)return e*(1-o/r);let l=(1+i)**o;return Math.max(0,e*l-Xd(e,t,n)*(l-1)/i)}function a2(e,t,n,a){return e-n2(e,t,n,a)}function J5(e,t,n,a){let r=Math.min(Math.max(a*12,0),n*12);return Xd(e,t,n)*r-a2(e,t,n,a)}function Wk(e,t,n,a,r){if(a<0)throw new Error("the yearly extra can't be negative");let o=Xd(e,t,n),i=t/12/100,l=Math.ceil(cm(n)),s=e,u=0,c=0;for(;s>.005&&c<l;){Jk(r),c+=1;let p=s*i;u+=p,s=Math.max(0,s+p-o),c%12===0&&(s=Math.max(0,s-a))}return{months:c,interest:u}}var dm=200,eE=3,hm=1e6,tE=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function r2(e,t,n){if(!e||typeof e!="object"||Array.isArray(e))return n.drop("chart must be an object")??void 0;let a=e.x&&typeof e.x=="object"?e.x:{},r=L(a.name,24),o=!r||!tE.test(r)?'x needs a name like "y"':t.includes(r)?`x name "${r}" is an input's id`:Co(r)?`x name "${r}" is a helper's name`:null;if(o)return n.drop(o)??void 0;let i=pm(a.from)??0,l=pm(a.to),s=pm(a.step)??1;if(l===null)return n.drop("x needs from, to and step (numbers or formulas)")??void 0;let u=[];if((te([e.series])??[]).forEach((p,d)=>{let h=n.at("series").at(d),f=E([p?.name,p?.label],40),x=E([p?.formula,p?.expr],300);if(!f||!x)return h.drop("series needs a name and a formula");aE(x,[...t,r],h),u.push({name:f,formula:x})}),!u.length)return n.drop("chart has no usable series")??void 0;let c=su(e.kind);return _({kind:c==="area"||c==="bar"?c:"line",title:E([e.title],80),unit:E([e.unit],12),x:_({name:r,from:i,to:l,step:s,label:nE(E([a.label],40),r)}),series:$(u,eE,n,"series")})}function nE(e,t){if(!e)return;let n=`{${t}}`,a=e.match(/\{[^{}]*\}/g)??[];return(a.length===1?e.replace(a[0],n):e).split(n).map(o=>o.replace(/[{}]/g,"")).join(n).trim()||void 0}function pm(e){return D(e)??L(e,300)??null}function aE(e,t,n){try{let a=sr(ur(e)).filter(r=>!t.includes(r));a.length&&n.drop(`formula uses ${a.join(", ")}, which no input has; leaves gaps`)}catch(a){n.drop(`formula can't be read (${a.message}); leaves gaps`)}}function o2(e,t){let n=Gd(hm),a=d=>typeof d=="number"?d:mi(d,t,n),r=a(e.x.from),o=a(e.x.to),i=a(e.x.step);if(r===null||o===null||i===null)return null;let l=rE(r,o,i);if(!l.length)return null;let s=e.series.map(d=>oE(d.formula)),u=e.series.map((d,h)=>{let f=l.map(x=>{let v=s[h];return v?mi(v,new Map(t).set(e.x.name,x),n):null});return{name:d.name,data:f,right:!1}});if(u.every(d=>d.data.every(h=>h===null)))return null;let c=d=>e.x.label?e.x.label.split(`{${e.x.name}}`).join(String(d)):String(d),p=e.kind==="area"&&u.length>1?"line":e.kind;return _({type:p,title:e.title,x:l.map(c),series:u,unit:e.unit,figure:!1})}function rE(e,t,n){if(!(n>0)||t<e)return[];let a=i=>Math.floor((t-e)/i+1e-9)+1,r=n;if(a(r)>dm&&(r=n*Math.ceil(a(r)/dm)),!Number.isFinite(a(r)))return[];let o=Math.min(a(r),dm);return Array.from({length:o},(i,l)=>Math.round((e+l*r)*1e9)/1e9)}function oE(e){try{return ur(e)}catch{return null}}var tn=S(I(),1);var qd=S(I(),1),Et=(0,qd.createContext)(!1),Eo=(0,qd.createContext)(null),cr=(0,qd.createContext)({remoteImages:!0,openOutside:!0});function Pt(e,t=11){return e.length*t*.6}function Kd(e,t,n){if(e<=1||t<=0)return[0];let a=Math.max(1,Math.ceil(n/t)),r=[];for(let o=0;o<e;o+=a)r.push(o);return r}var iE=96,lE=14,sE=56;function fm(e,t,n){let a=Math.min(e/Math.max(t,1),iE),r=Math.min(Math.max(a*.6/n,lE),sE),o=Math.min(r,a*.9/n);return{slot:a,bar:o,start:(e-a*t)/2}}function hu(e,t,n,a,r=4){let o=u=>+u.toFixed(1),i=Math.min(r,t/2,Math.abs(n-a)),l=a<n?1:-1,s=e+t;return`M${o(e)},${o(n)}V${o(a+l*i)}Q${o(e)},${o(a)} ${o(e+i)},${o(a)}H${o(s-i)}Q${o(s)},${o(a)} ${o(s)},${o(a+l*i)}V${o(n)}Z`}var uE=12;function Mo(e){let t=[],n=null;return e.forEach((a,r)=>{if(a===null){n=null;return}n||(n={from:r,pts:[]},t.push(n)),n.pts.push(a)}),t}function gi(e,t=!1){if(t)return cE(e);if(e.length>uE)return dE(e);let n=a=>+a.toFixed(1);return e.map(([a,r],o)=>`${o?"L":"M"}${n(a)},${n(r)}`).join("")}function cE(e){if(!e.length)return"";let t=a=>+a.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let a=1;a<e.length;a++)n+=`L${t(e[a][0])},${t(e[a-1][1])}L${t(e[a][0])},${t(e[a][1])}`;return n}function dE(e){if(!e.length)return"";let t=a=>+a.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let a=0;a<e.length-1;a++){let r=e[a-1]??e[a],o=e[a],i=e[a+1],l=e[a+2]??i;n+=` C${t(o[0]+(i[0]-r[0])/6)},${t(o[1]+(i[1]-r[1])/6)} ${t(i[0]-(l[0]-o[0])/6)},${t(i[1]-(l[1]-o[1])/6)} ${t(i[0])},${t(i[1])}`}return n}function Vd(e,t=14,n=1/0){let a=e.map((i,l)=>l).sort((i,l)=>e[i]-e[l]),r=a.map(i=>e[i]);for(let i=1;i<r.length;i++)r[i]=Math.max(r[i],r[i-1]+t);if(r.length&&r[r.length-1]>n){r[r.length-1]=n;for(let i=r.length-2;i>=0;i--)r[i]=Math.min(r[i],r[i+1]-t)}let o=new Array(e.length);return a.forEach((i,l)=>o[i]=r[l]),o}function Fn(e,t,n=3){e===t&&([e,t]=[e-1,t+1]);let a=(t-e)/n,r=10**Math.floor(Math.log10(a)),o=r*([1,2,2.5,5].find(l=>a/r<=l)??10),i=[];for(let l=Math.floor(e/o);l<=Math.ceil(t/o);l++)i.push(+(l*o).toFixed(10));return i}var s2=210,pE=220,bm=10,u2=26,c2=16,Fd=8,hE=16,fE=14,bE=12,mE=80,i2=16,Fe=8;function mm(e){return e.type==="line"&&e.tone==="change"&&e.series.length===1}function xi(e){let t=e.find(a=>a!==null)??null,n=e.length-1;for(;n>=0&&e[n]===null;)n--;return{first:t,last:n}}function Zd(e,t,n){if(!mm(e))return oe(t);let a=xi(e.series[0].data).first??n;return n>=a?"var(--hb-good)":"var(--hb-warn)"}var fu=(e,t)=>t.unit??e.unit;function d2(e,t,n){let a=e.x.length,r=e.type==="bar"||e.type==="stacked"||e.type==="combo"||e.type==="histogram"||e.type==="range",o=bi(e),i=o!=="hbar"&&o!=="pie"&&o!=="donut",l=i&&e.xLabel?hE:0,s=i&&e.yLabel?fE:0,u=(e.height??(r?s2:pE))+l+s,c=u-u2-l,p=e.type==="line"?SE(e):[],d=gE(e),h=d.length?Fe+Math.max(...d.map(F=>Pt(C(F,e.unit)))):0,f=(r?4:Fd)+h,x=p.length?Math.min(110,14+Math.max(...p.map(F=>Pt(F.text,11.5)))):0,v=t-(x||(r?4:Fd)),g=v-f,m=e.type==="bar"?e.series.length:1,b=fm(g,a,m),y=F=>r?f+b.start+b.slot*(F+.5):f+(a===1?g/2:g*F/(a-1)),w=r?b.slot:a>1?g/(a-1):0,k=(e.type==="bar"||e.type==="histogram")&&a*m<=bE&&e.series.every(F=>F.data.every(Ft=>Ft===null||Pt(C(Ft,fu(e,F)),11.5)<=b.slot/m)),T=bm+(k?c2:0)+s,O=({min:F,max:Ft})=>ja=>T+(c-T)*(1-(ja-F)/(Ft-F||1)),M=O(d.length?{min:d[0],max:d[d.length-1]}:n.left),B=n.right?O(n.right):M,U=F=>F.right?B:M,H=Math.max(...e.x.map(F=>Pt(String(F)))),A=r?H+8:Math.max(mE,H+12),Y=Kd(a,w,A),xe=p.map(F=>M(F.value)),Ie=Vd(xe,14,c),j=p.map((F,Ft)=>({series:F.series,at:F.at,text:F.text,dotY:xe[Ft],y:Ie[Ft],dot:Zd(e,F.series,F.value),ink:e.series.length===1?"var(--hb-ink)":oe(F.series)}));return{W:t,H:u,left:f,right:v,top:T,base:c,slotted:r,slot:b.slot,bar:b.bar,xAt:y,yAt:M,yOf:U,xLabels:Y,valueLabels:k,ends:j,ticks:d}}function gE(e){if(e.type==="line"&&e.series.length<2)return[];if(e.type!=="line"&&e.type!=="range")return[];let t=e.type==="range"?e.series.flatMap(n=>(n.span??[]).flatMap(a=>a?[a.low,a.high,a.now]:[])).filter(n=>n!==null):e.series.flatMap(n=>n.data.filter(a=>a!==null));return t.length?Fn(Math.min(...t),Math.max(...t)):[]}var xE=6,yE=14,vE=9,wE=6;function p2(e,t,n,a,r){let o=kE(e,t,n),i=a-Math.min(a,...o),l=Math.max(a,...o)-a,s=a-xE,u=a+yE;return i>l?u<=r+wE?u:s:s-vE>=0?s:u}function kE(e,t,n){let a=[];return e.forEach(([r,o],i)=>{r>=t&&r<=n&&a.push(o);let l=e[i+1];if(l)for(let s of[t,n])r<s&&l[0]>s&&a.push(o+(l[1]-o)*(s-r)/(l[0]-r))}),a}function SE(e){let t=e.series.length===1;return e.series.flatMap((n,a)=>{let r=xi(n.data).last;if(r<0)return[];let o=n.data[r],i=Ct(e.series,a),l=t?C(o,fu(e,n)):i.length>i2?`${i.slice(0,i2-1)}\u2026`:i;return[{series:a,at:r,value:o,text:l}]})}function gm(e,t,n){if(e.type==="histogram")return EE(e,t,n);if(e.type==="range")return ME(e,t,n);let a=[],r=n.base,o=0;return e.series.forEach((i,l)=>{let s=i.data[t]??null;s!==null&&(a.push({colour:Zd(e,l,s),name:Ct(e.series,l),value:C(s,fu(e,i),{full:!0})}),o+=Math.max(s,0),r=Math.min(r,n.yOf(i)(e.type==="stacked"||e.type==="area"?o:s)))}),{x:n.xAt(t),y:r,title:String(e.x[t]),rows:a,note:a.length?TE(e,t):"no data"}}function TE(e,t){if(e.series.length!==1||e.type!=="line")return;let n=e.series[0].data,a=n[t]??null,r=n.findIndex(i=>i!==null),o=n[r];if(!(a===null||t<=r||o===0))return`${Cd((a-o)/Math.abs(o)*100)} since start`}var NE=230,AE=30;function l2(e){return Fn(e.min,e.max)}function h2(e,t,n){let a=l2(n.x??{min:0,max:1}),r=l2(n.left),o=NE,i=o-AE,l=bm+6,s=r.length?Fe+Math.max(...r.map(m=>Pt(C(m,e.unit)))):0,u=Fd+s,c=t-Fd,p=a[0]??0,d=a[a.length-1]??1,h=r[0]??0,f=r[r.length-1]??1,x=m=>u+(c-u)*(m-p)/(d-p||1),v=m=>i-(i-l)*(m-h)/(f-h||1),g=uu(e.series).map(m=>({...m,cx:x(m.x),cy:v(m.y)}));return{W:t,H:o,left:u,right:c,top:l,base:i,xAt:x,yAt:v,xTicks:a,yTicks:r,dots:g}}function xm(e,t,n){let a=n.dots[t],r=cu(e.title),o=e.series[a.series].unit??e.unit;return{x:a.cx,y:a.cy,title:a.point.label??Ct(e.series,a.series),rows:[{colour:oe(a.series),name:`${r.x??"x"} ${C(a.x)}`,value:`${r.y??"y"} ${C(a.y,o,{full:!0})}`}]}}var CE=8;function f2(e,t){let n=Ud(e.series[0]?.points??[]),a=n.length,r=n.flatMap(b=>b===null?[]:[b.from,b.to]),o=r.length?Fn(Math.min(0,...r),Math.max(0,...r)):[0],i=s2,l=i-u2,u=4+(Fe+Math.max(...o.map(b=>Pt(C(b,e.unit))))),c=t-4,p=fm(c-u,a,1),d=b=>u+p.start+p.slot*(b+.5),h=n.filter(b=>b!==null),f=h.map(b=>Qd(b,e.unit)),x=h.length<=CE&&f.every(b=>Pt(b,11.5)<=p.slot-4),v=bm+(x?c2:0),g=b=>l-(l-v)*(b-o[0])/(o[o.length-1]-o[0]||1),m=e.x.map(b=>So(String(b),Math.max(6,Math.floor((p.slot-6)/(11*.6)))));return{W:t,H:i,left:u,right:c,top:v,base:l,slot:p.slot,bar:p.bar,xAt:d,yAt:g,ticks:o,valueLabels:x,labels:m,bars:n}}function Qd(e,t){if(e.total)return C(e.to,t);let n=e.to-e.from;return`${n>0?"+":""}${C(n,t)}`}function ym(e,t,n){let a=n.bars[t],r=e.series[0]?.unit??e.unit,i=a.to-a.from>=0;return{x:n.xAt(t),y:n.yAt(Math.max(a.from,a.to)),title:String(e.x[t]),rows:[{colour:a.total?oe(0):i?"var(--hb-good)":"var(--hb-warn)",name:a.total?"Total":i?"\u25B2 increase":"\u25BC decrease",value:Qd(a,r)}],note:`balance ${C(a.to,r,{full:!0})}`}}function EE(e,t,n){let a=e.series[0],r=a.data[t]??null,o=r===null?[]:[{colour:oe(0),name:a.name??"Count",value:C(r,fu(e,a),{full:!0})}];return{x:n.xAt(t),y:r===null?n.base:n.yAt(r),title:String(e.x[t]),rows:o,note:r===null?"not counted":void 0}}function ME(e,t,n){let a=e.series[0],r=a.span?.[t]??{low:null,high:null,now:null},o=fu(e,a),l=r.low!==null&&r.high!==null?[{colour:oe(0),name:a.name??"Range",value:pu(r.low,r.high,o,{full:!0})}]:[],s=[r.high,r.now].flatMap(u=>u===null?[]:[n.yAt(u)]);return{x:n.xAt(t),y:s.length?Math.min(...s):n.base,title:String(e.x[t]),rows:l,note:RE(r,o)}}function RE(e,t){if(e.now===null)return e.low===null?"no window":void 0;let n=`now ${C(e.now,t,{full:!0})}`;return e.low===null||e.high===null?n:e.now<e.low?`${n}, below the band`:e.now>e.high?`${n}, above the band`:n}var Wd=S(I(),1),BE=560;function Jt(e){let[t,n]=(0,Wd.useState)(0);return(0,Wd.useLayoutEffect)(()=>{let a=e.current;if(!a)return;let r=()=>n(Math.round(a.getBoundingClientRect().width));if(r(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(r);return o.observe(a),()=>o.disconnect()},[e]),t||BE}function OE(e,t,n,a=!1){let r=t==="ArrowRight"||a&&t==="ArrowDown",o=t==="ArrowLeft"||a&&t==="ArrowUp";if(t==="Escape")return null;if(r)return e===null?0:Math.min(n-1,e+1);if(o)return e===null?n-1:Math.max(0,e-1)}function da(e,t,n,a=!1,r){return{tabIndex:0,onKeyDown:o=>{if(r&&(o.key==="Enter"||o.key===" ")){o.preventDefault(),r();return}let i=OE(t,o.key,e,a);i!==void 0&&(o.preventDefault(),n(i))},onBlur:o=>{o.relatedTarget&&n(null)}}}var Dr=S(I(),1);var Yl=S(I(),1);var Bn=S(I(),1);var Pd=S(I(),1),g2=S(N(),1),b2=(0,Pd.createContext)({board:void 0,text:void 0});function Ul({board:e,text:t,children:n}){return(0,g2.jsx)(b2.Provider,{value:{board:e,text:t},children:n})}function m2(){return(0,Pd.useContext)(b2)}var zE=new Set(["link","button","calendar_add"]),_E=new Set(["link","calendar_add"]);function x2(e,t){let n=[],a=vm(e,t,n),r,o=a[0];t.remoteImages&&o?.type==="images"&&(r=o.images,a.shift());let i=a.length;for(;i>0&&zE.has(a[i-1].type);)i-=1;let l=a.slice(0,i),s=a.slice(i),u,c=l.findIndex(wm);if(c>=0){let[p]=l.splice(c,1);u=p.rows.map(([d,h])=>[d??"",h??""])}return{...r&&{collage:r},...n.length&&{captions:n},...u&&{facts:u,factsAt:c},body:l,actions:s}}function y2(e,t){let n=[];return{blocks:vm(e,t,n),captions:n}}function vm(e,t,n){let a=[],r=!t.remoteImages,o=!t.openOutside;for(let i of e)if(!(!t.openOutside&&_E.has(i.type))){if(o&&i.type==="button"&&i.url){if(i.run){let{url:l,...s}=i;a.push(s)}continue}if(!t.remoteImages&&i.type==="images"){for(let l of i.images)l.caption&&n.push(l.caption);continue}if(!t.remoteImages&&i.type==="image"){i.caption&&n.push(i.caption);continue}if(!t.remoteImages&&i.type==="person"&&i.image){let{image:l,...s}=i;a.push(s);continue}if(i.type==="list"&&i.items.some(l=>r&&l.image||o&&l.url)){a.push({...i,items:i.items.map(({image:l,url:s,...u})=>({...u,...l&&!r?{image:l}:{},...s&&!o?{url:s}:{}}))});continue}if(i.type==="row"||i.type==="section"){let l=vm(i.children,t,n);if(!l.length)continue;a.push(l.length===i.children.length&&l.every((s,u)=>s===i.children[u])?i:{...i,children:l});continue}a.push(i)}return a}function wm(e){return e.type==="table"&&!("structured"in e)&&!e.caption&&!e.highlight&&e.columns.length===2&&e.columns.every(t=>!t.trim())&&e.rows.length<=8}var Ro=S(I(),1);var v2=S(I(),1),Il=class{constructor(t){this.ownerAvailable=t}ownerAvailable;active=!1;pending=new Map;records=new Map;listeners=new Set;available(){return this.active&&this.ownerAvailable()}activate(){this.active=!0}dispose(){this.active=!1,this.pending.clear(),this.records.clear()}getRecord(t){return this.records.get(t)??null}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});begin(t,n){if(!this.active||!this.ownerAvailable()||t.length===0)return null;let a={},r={...n,rows:[...n.rows]};return this.pending.set(a,{path:t,record:r}),a}finish(t,n,a){let r=this.pending.get(t);if(this.pending.delete(t),!r||!this.active||!this.ownerAvailable()||n!=="sent")return;let{path:o,record:i}=r;this.records.set(o,i);for(let l of[...this.listeners])if(this.listeners.has(l))try{l()}catch{}this.active&&this.ownerAvailable()&&this.records.get(o)===i&&a?.(o,i)}},yi=(0,v2.createContext)(null),w2=()=>()=>{};var vi=S(N(),1);function Jd({children:e}){let t=(0,Ro.useContext)(Ao)!==null;return(0,vi.jsx)(Et.Provider,{value:!0,children:t?(0,vi.jsx)(LE,{children:e}):e})}function LE({children:e}){let t=(0,Ro.useContext)(yi),[n]=(0,Ro.useState)(()=>new Map),[a]=(0,Ro.useState)(()=>new Il(()=>t?.available()??!1));return(0,Ro.useLayoutEffect)(()=>(a.activate(),()=>{a.dispose(),n.clear()}),[a,n]),(0,vi.jsx)(Lr.Provider,{value:null,children:(0,vi.jsx)(Ao.Provider,{value:n,children:(0,vi.jsx)(lr.Provider,{value:"",children:(0,vi.jsx)(yi.Provider,{value:a,children:e})})})})}var k2=0,jl=[];function Bo(){return jl.push(++k2),k2}function Oo(e){let t=jl.indexOf(e);t>=0&&jl.splice(t,1)}function dr(e){return jl.length>0&&jl[jl.length-1]===e}var pt=S(N(),1),pa={line:"Point",bar:"Column",area:"Point",stacked:"Part",hbar:"Row",combo:"Point",pie:"Slice",donut:"Slice",scatter:"Point",waterfall:"Step",histogram:"Bin",range:"Span",gauge:"Reading",bullet:"Row",funnel:"Stage",pareto:"Category",radar:"Axis",control:"Reading",bubble:"Bubble",box:"Group",treemap:"Tile"},DE='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function S2({detail:e,onClose:t,info:n,ask:a}){let r=(0,Bn.useRef)(null),o=(0,Bn.useRef)(null),i=(0,Bn.useContext)(Eo),l=(0,Bn.useContext)(cr),s=(0,Bn.useMemo)(()=>n?y2(n,l):void 0,[n,l]),{fill:u,canFill:c}=(0,Bn.useContext)(ue),{chatActions:p}=(0,Bn.useContext)(J),d=(0,Bn.useRef)(0);return(0,Bn.useEffect)(()=>{let h=Bo();return d.current=h,()=>Oo(h)},[]),(0,Bn.useEffect)(()=>{r.current?.focus();let h=f=>{if(f.key==="Escape"){if(!dr(d.current))return;f.stopImmediatePropagation(),t()}else if(f.key==="Tab"){if(!dr(d.current))return;f.preventDefault(),f.stopImmediatePropagation();let x=[...o.current?.querySelectorAll(DE)??[]],v=x.indexOf(document.activeElement),g=v<0?0:(v+(f.shiftKey?-1:1)+x.length)%x.length;x[g]?.focus()}};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[t]),(0,pt.jsxs)("div",{ref:o,className:"hb-chart-detail",role:"dialog","aria-modal":"true","aria-label":`Chart details: ${e.datum}`,onClick:h=>h.target===h.currentTarget&&t(),children:[(0,pt.jsx)("button",{ref:r,type:"button",className:"hb-overlay-close","aria-label":"Close chart details",onClick:t,children:(0,pt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:(0,pt.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})}),(0,pt.jsxs)("div",{className:"hb-chart-detail-card",children:[(0,pt.jsxs)("div",{className:"hb-chart-detail-where",children:[e.kind,e.chartTitle?` \xB7 ${e.chartTitle}`:""]}),(0,pt.jsx)("div",{className:"hb-chart-detail-title",children:e.datum}),e.rows.map((h,f)=>(0,pt.jsxs)("div",{className:"hb-detail-row",children:[(0,pt.jsx)("i",{style:{background:h.colour}}),(0,pt.jsx)("span",{className:"hb-detail-name",children:h.name}),(0,pt.jsx)("b",{className:"hb-detail-value",children:h.value})]},f)),e.note&&(0,pt.jsx)("div",{className:"hb-detail-note",children:e.note}),s&&i&&(s.blocks.length>0||s.captions.length>0)&&(0,pt.jsx)("div",{className:"hb-chart-detail-info",children:(0,pt.jsx)(Ul,{children:(0,pt.jsxs)(Jd,{children:[s.captions.length>0&&(0,pt.jsx)("p",{className:"hb-info-captions",children:s.captions.join(" \xB7 ")}),i(s.blocks)]})})}),a&&(!p||u!==qb&&c!==!1)&&(0,pt.jsx)("button",{type:"button",className:"hb-pill hb-chart-detail-ask",disabled:!p,title:p?void 0:"No chat here.",onClick:p?()=>{u(a),t()}:void 0,children:"Ask about this point"}),e.source&&(0,pt.jsx)("div",{className:"hb-detail-source",children:e.source})]})]})}var T2=S(N(),1),bu=(0,Yl.createContext)(void 0),HE=(e,t,n=[],a=n.length)=>{let r=n.slice(0,10),o=Math.max(0,a-r.length),i=r.length?`${r.join(", ")}${o?` and ${o} more`:""}`:o?`and ${o} more`:"";return`Tell me more about ${e}${t?` in "${t}"`:""}${a?` (${a}): ${i}`:""}`};function $E(e){let t=n=>{for(let a of n){if(a.type==="table"){let r=a,o=r.rows??[],i=r.columns?.[0]?.id;return{names:o.map(s=>Array.isArray(s)?s[0]:(i===void 0?void 0:s.cells?.[i])?.text??"").filter(Boolean),total:o.length}}if(a.type==="list"){let o=(a.items??[]).map(i=>i.title??i.text).filter(Boolean);return{names:o,total:o.length}}if(["row","section","grid","columns"].includes(a.type)){let r=t(a.children??[]);if(r)return r}}};return t(e)??{names:[],total:0}}function ha({detail:e,onClose:t}){let n=(0,Yl.useContext)(bu),[a]=(0,Yl.useState)(n),r=e.x,o=a&&r!==void 0&&Object.hasOwn(a,r)?a[r]:void 0,i=o?$E(o):{names:[],total:0},{names:l,total:s}=i,u=r!==void 0?HE(e.datum,e.chartTitle,l,s):void 0;return(0,T2.jsx)(S2,{detail:e,onClose:t,info:o,ask:u})}var bn=S(N(),1),km=12;function UE(e,t,n,a,r){let o=e+km;o+n>r-2&&(o=Math.max(2,e-km-n));let i=t-a-km;return i<-8&&(i=t+14),{left:o,top:i}}function fa({tip:e}){let t=(0,Dr.useRef)(null),[n,a]=(0,Dr.useState)(e);e&&e!==n&&a(e);let r=e??n,o=(0,Dr.useContext)(bu),l=!(0,Dr.useContext)(Et)&&!!o&&r?.key!==void 0&&Object.hasOwn(o,r.key);return(0,Dr.useLayoutEffect)(()=>{let s=t.current;if(!s||!e)return;let u=s.offsetParent,{left:c,top:p}=UE(e.x,e.y,s.offsetWidth,s.offsetHeight,u?.clientWidth??0);s.style.left=`${c}px`,s.style.top=`${p}px`},[e]),(0,bn.jsx)("div",{ref:t,className:`hb-tip${e?" hb-tip-on":""}`,role:"status","aria-live":"polite",children:r&&(0,bn.jsxs)(bn.Fragment,{children:[(0,bn.jsx)("div",{className:"hb-tip-title",children:r.title}),r.rows.map((s,u)=>(0,bn.jsxs)("div",{className:"hb-tip-row",children:[(0,bn.jsx)("i",{style:{background:s.colour}}),(0,bn.jsx)("span",{className:"hb-tip-name",children:s.name}),(0,bn.jsx)("b",{className:"hb-tip-value",children:s.value})]},u)),r.note&&(0,bn.jsx)("div",{className:"hb-tip-note",children:r.note}),l&&(0,bn.jsxs)("div",{className:"hb-tip-more",children:[(0,bn.jsx)("span",{className:"hb-tip-tap",children:"Tap for details"}),(0,bn.jsx)("span",{className:"hb-tip-click",children:"Click for details"})]})]})})}var wi=S(N(),1);function ki({series:e,at:t,unit:n}){return(0,wi.jsx)("div",{className:"hb-legend",children:e.map((a,r)=>{let o=t===void 0?null:a.data[t]??null;return(0,wi.jsxs)("span",{className:"hb-legend-item",children:[(0,wi.jsx)("i",{className:"hb-legend-dot",style:{background:oe(r)}}),Ct(e,r),o!==null&&(0,wi.jsx)("span",{className:"hb-legend-value",children:C(o,a.unit??n)}),a.right&&(0,wi.jsx)("span",{className:"hb-legend-note",children:"(right scale)"})]},r)})})}var Me=S(N(),1);function N2({spec:e,layout:t,gid:n,hover:a}){let{xAt:r,yAt:o,left:i,right:l,top:s,base:u}=t,c=e.series.length===1,p=mm(e)?xi(e.series[0].data).first:null,d=o(0),h=!c&&d>s&&d<u;return(0,Me.jsxs)("g",{children:[t.ticks.length?(0,Me.jsx)(Sm,{spec:e,layout:t}):(0,Me.jsx)("line",{x1:i,x2:l,y1:u,y2:u,className:"hb-chart-rule"}),h&&(0,Me.jsx)("line",{x1:i,x2:l,y1:d,y2:d,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),p!==null&&(0,Me.jsx)(YE,{spec:e,layout:t,gid:n,start:p}),e.series.map((f,x)=>{let v=Mo(jE(f.data,t));if(!v.length)return null;let g=p!==null?`url(#change-${n})`:oe(x),m=xi(f.data).last;return(0,Me.jsxs)("g",{children:[v.filter(b=>b.pts.length>1).map((b,y)=>(0,Me.jsx)("path",{d:gi(b.pts,e.stepped),fill:"none",stroke:g,strokeWidth:c?2.25:1.75,strokeLinejoin:"round",strokeLinecap:"round",pathLength:1,strokeDasharray:"1",strokeDashoffset:"1",className:"hb-chart-line hb-chart-draw"},y)),v.filter(b=>b.pts.length===1&&b.from!==m).map((b,y)=>(0,Me.jsx)("circle",{cx:b.pts[0][0],cy:b.pts[0][1],r:"2.5",fill:g,className:"hb-chart-dot"},y))]},x)}),t.ends.map(f=>(0,Me.jsxs)("g",{children:[(0,Me.jsx)("circle",{cx:r(f.at),cy:f.dotY,r:"3.5",fill:f.dot,className:"hb-chart-dot"}),(0,Me.jsx)("text",{x:r(f.at)+8,y:f.y+4,className:"hb-chart-end",style:{fill:f.ink},children:f.text})]},f.series)),a!==null&&(0,Me.jsxs)("g",{children:[(0,Me.jsx)(Tm,{layout:t,at:a}),e.series.map((f,x)=>{let v=f.data[a]??null;return v===null?null:(0,Me.jsx)("circle",{cx:r(a),cy:o(v),r:"4",fill:Zd(e,x,v),className:"hb-chart-dot"},x)})]})]})}function Sm({spec:e,layout:t}){let{left:n,right:a,yAt:r}=t;return(0,Me.jsx)("g",{children:t.ticks.map(o=>(0,Me.jsxs)("g",{children:[(0,Me.jsx)("line",{x1:n,x2:a,y1:r(o),y2:r(o),className:"hb-chart-rule"}),(0,Me.jsx)("text",{x:n-Fe,y:r(o)+4,textAnchor:"end",className:"hb-chart-tick",children:C(o,e.unit)})]},o))})}function IE(e,{xAt:t,yAt:n}){return e.flatMap((a,r)=>a===null?[]:[[t(r),n(a)]])}function jE(e,{xAt:t,yAt:n}){return e.map((a,r)=>a===null?null:[t(r),n(a)])}function YE({spec:e,layout:t,gid:n,start:a}){let{left:r,right:o,top:i,base:l,yAt:s}=t,u=s(a),c=Math.min(1,Math.max(0,(u-i)/(l-i||1))),p=`Start ${C(a,e.series[0].unit??e.unit)}`,d=p2(IE(e.series[0].data,t),r,r+2+Pt(p),u,l);return(0,Me.jsxs)("g",{children:[(0,Me.jsx)("defs",{children:(0,Me.jsxs)("linearGradient",{id:`change-${n}`,gradientUnits:"userSpaceOnUse",x1:"0",x2:"0",y1:i,y2:l,children:[(0,Me.jsx)("stop",{offset:c,style:{stopColor:"var(--hb-good)"}}),(0,Me.jsx)("stop",{offset:c,style:{stopColor:"var(--hb-warn)"}})]})}),(0,Me.jsx)("line",{x1:r,x2:o,y1:u,y2:u,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),(0,Me.jsx)("text",{x:r+2,y:d,className:"hb-chart-axis hb-chart-halo",children:p})]})}function Tm({layout:e,at:t}){let n=e.xAt(t);return(0,Me.jsx)("line",{x1:n,x2:n,y1:e.top,y2:e.base,className:"hb-chart-rule-strong"})}var me=S(N(),1),GE=2,Si=(e,t)=>e===null||e===t?1:.55;function A2({x:e,width:t,zero:n}){let a=Math.min(4,t);return(0,me.jsx)("rect",{x:e+(t-a)/2,y:n-4,width:a,height:8,rx:"1",className:"hb-chart-gap"})}function ep({layout:e}){let t=e.yAt(0);return(0,me.jsx)("line",{x1:e.left,x2:e.right,y1:t,y2:t,className:"hb-chart-rule-strong"})}function C2({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o}=t,i=e.series.length,l=r(0);return(0,me.jsxs)("g",{children:[e.series.map((s,u)=>s.data.map((c,p)=>{let d=a(p)-o*i/2+u*o,h=i>1?o-GE:o;if(c===null)return(0,me.jsx)("g",{opacity:Si(n,p),children:(0,me.jsx)(A2,{x:d,width:h,zero:l})},`${u}-${p}`);let f=r(c);return(0,me.jsxs)("g",{opacity:Si(n,p),children:[(0,me.jsx)("path",{d:hu(d,h,l,f),fill:oe(u),className:"hb-chart-bar"}),t.valueLabels&&(0,me.jsx)("text",{x:d+h/2,y:c<0?f+14:f-6,textAnchor:"middle",className:"hb-chart-value",children:C(c,s.unit??e.unit)})]},`${u}-${p}`)})),(0,me.jsx)(ep,{layout:t})]})}function E2({bands:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o}=t;return(0,me.jsxs)("g",{children:[e.map((i,l)=>i.map((s,u)=>s===null||s.from===s.to?null:(0,me.jsx)("rect",{x:a(u)-o/2,y:Math.min(r(s.from),r(s.to)),width:o,height:Math.max(Math.abs(r(s.from)-r(s.to))-2,1),rx:"3",fill:oe(l),opacity:Si(n,u)},`${l}-${u}`))),(0,me.jsx)(ep,{layout:t})]})}function M2({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o}=t,i=r(0);return(0,me.jsxs)("g",{children:[e.series[0].data.map((l,s)=>l===null?(0,me.jsx)("g",{opacity:Si(n,s),children:(0,me.jsx)(A2,{x:a(s)-o/2,width:o,zero:i})},s):(0,me.jsx)("path",{d:hu(a(s)-o/2,o,i,r(l)),fill:oe(0),opacity:Si(n,s),className:"hb-chart-bar"},s)),(0,me.jsx)(ep,{layout:t}),e.series.slice(1).map((l,s)=>{let u=t.yOf(l),c=l.data.map((h,f)=>h===null?null:[a(f),u(h)]),p=Mo(c);if(!p.length)return null;let d=oe(s+1);return(0,me.jsxs)("g",{children:[p.filter(h=>h.pts.length>1).map((h,f)=>(0,me.jsx)("path",{d:gi(h.pts,e.stepped),fill:"none",stroke:d,strokeWidth:"2.25",strokeLinejoin:"round",strokeLinecap:"round"},f)),p.flatMap(h=>h.pts).map(([h,f],x)=>(0,me.jsx)("circle",{cx:h,cy:f,r:"3.5",fill:d,className:"hb-chart-dot"},x))]},s)})]})}function R2({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,slot:o}=t,i=r(0),l=Math.max(o-1,1),s=e.series[0].unit??e.unit;return(0,me.jsxs)("g",{children:[e.series[0].data.map((u,c)=>u===null?null:(0,me.jsxs)("g",{opacity:Si(n,c),children:[u!==0&&(0,me.jsx)("rect",{x:a(c)-l/2,y:Math.min(r(u),i),width:l,height:Math.max(Math.abs(i-r(u)),1),rx:"2",fill:oe(0),className:"hb-chart-bar"}),t.valueLabels&&(0,me.jsx)("text",{x:a(c),y:r(u)-6,textAnchor:"middle",className:"hb-chart-value",children:C(u,s)})]},c)),(0,me.jsx)(ep,{layout:t})]})}function B2({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o,left:i,right:l,base:s}=t;return(0,me.jsxs)("g",{children:[(0,me.jsx)("line",{x1:i,x2:l,y1:s,y2:s,className:"hb-chart-rule"}),(e.series[0].span??[]).map((u,c)=>{if(!u||u.low===null&&u.high===null&&u.now===null)return null;let p=a(c),d=u.low,h=u.high;return(0,me.jsxs)("g",{opacity:Si(n,c),children:[d!==null&&h!==null&&(0,me.jsx)("rect",{x:p-o/2,y:r(h),width:o,height:Math.max(r(d)-r(h),1),rx:"3",fill:oe(0),className:"hb-chart-band"}),u.now!==null&&(0,me.jsx)("circle",{cx:p,cy:r(u.now),r:"4",fill:oe(0),className:"hb-chart-dot"})]},c)})]})}var Hr=S(N(),1);function O2({bands:e,layout:t}){return(0,Hr.jsxs)("g",{children:[(0,Hr.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),e.map((n,a)=>(0,Hr.jsx)(XE,{bands:n,layout:t,colour:oe(a)},a))]})}function XE({bands:e,layout:t,colour:n}){let a=e.map((r,o)=>r===null?null:[t.xAt(o),t.yAt(r.to)]);return(0,Hr.jsx)("g",{children:Mo(a).filter(r=>r.pts.length>1).map((r,o)=>{let i=r.pts.map((u,c)=>t.yAt(e[r.from+c].from)),l=gi(r.pts.map(([u],c)=>[u,i[c]]).reverse()).replace(/^M/,"L"),s=gi(r.pts);return(0,Hr.jsxs)("g",{children:[(0,Hr.jsx)("path",{d:`${s} ${l} Z`,fill:n,fillOpacity:".3"}),(0,Hr.jsx)("path",{d:s,fill:"none",stroke:n,strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round"})]},o)})})}var ba=S(I(),1);function z2(e){let t=e.series.flatMap(o=>o.data.filter(i=>i!==null)),n=Math.min(0,...t),a=Math.max(0,...t),r=a-n||1;return{lo:n,hi:a,span:r,zeroAt:-n/r*100}}function _2(e,t,n){let a=Math.max(Math.abs(e)/t*100,1.5);return{left:e<0?n-a:n,width:a}}var Ze=S(N(),1);function L2({spec:e}){let[t,n]=(0,ba.useState)(null),[a,r]=(0,ba.useState)(null),[o,i]=(0,ba.useState)(null),l=(0,ba.useContext)(Et),s=(0,ba.useRef)(null),u=(0,ba.useRef)(null),c=(0,ba.useRef)([]),{lo:p,span:d,zeroAt:h}=z2(e),f=e.series.length===1,x=p<0,v=(B,U)=>!f||!x?oe(B):U>=0?"var(--hb-good)":"var(--hb-warn)",g=B=>e.series[B].unit??e.unit,m=B=>_2(B,d,h);function b(B){let U=[];return e.series.forEach((H,A)=>{let Y=H.data[B]??null;Y!==null&&U.push({colour:v(A,Y),name:Ct(e.series,A),value:C(Y,g(A),{full:!0})})}),U}function y(B){r(B);let U=B===null?null:c.current[B];if(B===null||!U||!s.current)return n(null);let H=h;e.series.forEach(xe=>{let Ie=xe.data[B]??null;if(Ie===null)return;let{left:j,width:F}=m(Ie);H=Math.max(H,j+F)});let A=U.getBoundingClientRect(),Y=s.current.getBoundingClientRect();n({x:A.left-Y.left+A.width*H/100,y:A.top-Y.top,title:String(e.x[B]),rows:b(B),key:String(e.x[B])})}function w(B){y(B),!l&&i({at:B,detail:{datum:String(e.x[B]),x:String(e.x[B]),chartTitle:e.title,kind:pa.hbar,rows:b(B),source:e.source}})}let k=()=>{i(null),u.current?.focus()},T=B=>{(B!==null||!o)&&y(B)},O=B=>a===null||a===B?1:.55,M=B=>({onPointerEnter:()=>T(B),onPointerDown:()=>T(B),onClick:()=>w(B)});return(0,Ze.jsxs)(Ze.Fragment,{children:[(0,Ze.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Ze.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!f&&(0,Ze.jsx)(ki,{series:e.series}),(0,Ze.jsxs)("div",{ref:s,className:"hb-hbar-box",children:[(0,Ze.jsx)("div",{ref:u,className:`hb-hbar-grid${f?"":" hb-hbar-many"}`,role:"img","aria-label":$l(e),style:e.height?{minHeight:e.height}:void 0,...da(e.x.length,a,T,!0,()=>a!==null&&w(a)),onPointerLeave:()=>T(null),children:e.x.map((B,U)=>(0,Ze.jsxs)(ba.Fragment,{children:[(0,Ze.jsx)("div",{className:"hb-hbar-label",...M(U),children:B}),(0,Ze.jsx)("div",{className:"hb-hbar-tracks",ref:H=>{c.current[U]=H},...M(U),children:e.series.map((H,A)=>{let Y=H.data[U]??null,xe=Y===null?null:m(Y);return(0,Ze.jsxs)("div",{className:"hb-hbar-track",children:[x&&(0,Ze.jsx)("div",{className:"hb-hbar-zero",style:{left:`${h}%`}}),Y!==null&&xe&&(0,Ze.jsx)("div",{className:"hb-hbar-bar",style:{left:`${xe.left}%`,width:`${xe.width}%`,background:v(A,Y),opacity:O(U)}})]},A)})}),(0,Ze.jsx)("div",{className:"hb-hbar-values",...M(U),children:e.series.map((H,A)=>{let Y=H.data[U]??null,xe=f&&x&&Y!==null?Y>=0?" hb-hbar-up":" hb-hbar-down":"";return(0,Ze.jsx)("span",{className:`hb-hbar-value${xe}`,children:Y===null?"\u2013":C(Y,g(A))},A)})})]},U))}),(0,Ze.jsx)(fa,{tip:t})]}),e.xLabel&&(0,Ze.jsx)("div",{className:"hb-chart-axis-note",children:e.xLabel}),e.caveat&&(0,Ze.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Ze.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,Ze.jsx)(ha,{detail:o.detail,onClose:k})]})}var en=(e,t,n)=>Math.min(n,Math.max(t,e)),gu=e=>e.filter(t=>typeof t=="number"&&isFinite(t)),zo=e=>e.series[0]?.unit??e.unit;function xu(e,t,n=11){if(Pt(e,n)<=t)return e;let a=Math.max(1,Math.floor(t/(n*.6))-1);return a>=e.length?e:`${e.slice(0,a).trimEnd()}\u2026`}function qE(e,t){let n=C(Math.abs(e),t);return e>0?`+${n}`:e<0?`\u2212${n}`:n}var pr=(e,t=11)=>e.reduce((n,a)=>Math.max(n,Pt(a,t)),0);function KE(e,t){return t<=1?"var(--hb-accent)":e===0?"var(--hb-bad)":e===t-1?"var(--hb-good)":"var(--hb-warn)"}function D2(e,t){let n=e.series[0]?.data[0]??null,a=typeof n=="number"&&isFinite(n)?n:null,r=typeof e.min=="number"?e.min:0,o=typeof e.target=="number"?e.target:void 0,i=typeof e.max=="number"&&e.max>r?e.max:Math.max(r+1,a??0,o??0),l=g=>en((g-r)/(i-r||1),0,1),s=en(Math.round(Math.min(t/2,150)*.2),12,26),u=Math.max(40,Math.min(t/2-s/2-4,150)),c=t/2,p=Math.round(u+s/2+6),d=(g,m=u)=>{let b=Math.PI*(1-g);return[c+m*Math.cos(b),p-m*Math.sin(b)]},h=(g,m)=>{let[b,y]=d(g),[w,k]=d(m);return`M ${b.toFixed(2)} ${y.toFixed(2)} A ${u} ${u} 0 0 1 ${w.toFixed(2)} ${k.toFixed(2)}`},f=(e.bands??[]).map(l),x=f.map((g,m)=>({from:m===0?0:f[m-1],to:g,tone:KE(m,f.length)})).filter(g=>g.to>g.from),v=p+s/2+16;return{W:t,H:v+6,cx:c,cy:p,R:u,sw:s,min:r,max:i,value:a,target:o,t:l,pt:d,arc:h,bands:x,bigSize:Math.round(en(u*.34,20,36)),minLabel:{x:d(0)[0]-s/2,y:v,text:C(r,e.unit),anchor:"start"},maxLabel:{x:d(1)[0]+s/2,y:v,text:C(i,e.unit),anchor:"end"}}}function H2(e,t){let n=e.x.map(String),a=Math.max(n.length,1),r=e.series.slice(0,3),o=en(Math.round(e.height??t*.72),280,440),i=Math.min(120,pr(n)+12),l=Math.max(60,Math.min(o/2-28,t/2-i)),s=t/2,u=o/2,c=(x,v)=>{let g=Math.PI*2*x/a-Math.PI/2;return[s+Math.cos(g)*v,u+Math.sin(g)*v]},p=Math.max(1,...r.flatMap(x=>gu(x.data))),d=Fn(0,p,4).at(-1),h=n.map((x,v)=>{let[g,m]=c(v,l),b=Math.PI*2*v/a-Math.PI/2,y=Math.cos(b),w=Math.sin(b),k=Math.abs(y)<.25?"middle":y>0?"start":"end",[T,O]=c(v,l+10);return{i:v,label:x,x:g,y:m,lx:T,ly:w<-.5?O-4:w>.5?O+12:O+4,anchor:k}}),f=r.map(x=>({points:n.map((v,g)=>{let m=x.data[g];return c(g,l*en(typeof m=="number"?m/d:0,0,1))})}));return{W:t,H:o,cx:s,cy:u,R:l,n:a,top:u-l,niceMax:d,axes:h,polys:f,at:c,rings:[.25,.5,.75,1].map(x=>({f:x,label:C(d*x,zo(e))}))}}function $2(e,t){let n=e.series[0]?.data??[],a=e.x.map((w,k)=>({src:k,label:String(w),v:n[k]})).filter(w=>typeof w.v=="number"&&w.v>0).sort((w,k)=>k.v-w.v),r=a.reduce((w,k)=>w+k.v,0),o=Fn(0,a[0]?.v??1,4),i=o[o.length-1],l=zo(e),s=Math.round(pr(o.map(w=>C(w,l))))+Fe+6,u=t-44,c=22,p=en(Math.round(e.height??280),200,480),d=p-36,h=Math.max(a.length,1),f=(u-s)/h,x=w=>d-w/i*(d-c),v=w=>d-w*(d-c),g=pr(a.map(w=>w.label)),m=f>=Math.min(g,96)?1:Math.ceil(56/f),b=0,y=a.map((w,k)=>{b+=w.v;let T=r>0?b/r:0;return{src:w.src,label:w.label,text:xu(w.label,Math.max(f-2,36)),shown:k%m===0,v:w.v,cum:T,share:r>0?w.v/r:0,x:s+f*(k+.5),w:en(f*.62,8,64),barTop:x(w.v),cumY:v(T),valueLabel:C(w.v,l)}});return{W:t,H:p,left:s,right:u,top:c,base:d,slot:f,ticks:o,cumTicks:[0,.25,.5,.75,1],yAt:x,cumAt:v,items:y}}function U2(e,t){let n=e.series[0]?.data??[],a=gu(n),r=a.length?a.reduce((M,B)=>M+B,0)/a.length:0,o=a.length?Math.sqrt(a.reduce((M,B)=>M+(B-r)**2,0)/a.length):0,i=r+3*o,l=r-3*o,s=zo(e),u=Fn(Math.min(l,...a),Math.max(i,...a),4),c=u[0],p=u[u.length-1],d=[`UCL ${C(i,s)}`,`mean ${C(r,s)}`,`LCL ${C(l,s)}`],h=Math.round(pr(u.map(M=>C(M,s))))+Fe+6,f=t-Math.round(pr(d))-14,x=14,v=en(Math.round(e.height??260),180,480),g=v-32,m=e.x.length,b=M=>g-(M-c)/(p-c||1)*(g-x),y=M=>m<=1?(h+f)/2:h+M/(m-1)*(f-h),w=n.flatMap((M,B)=>typeof M=="number"&&isFinite(M)?[{i:B,v:M,x:y(B),y:b(M),out:o>0&&M>i?"above":o>0&&M<l?"below":null}]:[]),[k,T,O]=Vd([b(i),b(r),b(l)],13);return{W:t,H:v,left:h,right:f,top:x,base:g,mean:r,sd:o,ucl:i,lcl:l,meanY:b(r),uclY:b(i),lclY:b(l),limitLabels:[{text:d[0],y:k},{text:d[1],y:T},{text:d[2],y:O}],ticks:u,yAt:b,xAt:y,points:w,outside:w.filter(M=>M.out).length,xLabels:Kd(m,m>1?(f-h)/(m-1):0,56)}}function I2(e,t){let n=e.series[0]?.data??[],a=e.series[1]?.data??[],r=e.x.length>0&&e.x.every(im),o=e.x.map((A,Y)=>({i:Y,x:r?Number(A):Y,y:n[Y],s:a[Y]})).filter(A=>typeof A.y=="number"&&isFinite(A.y)),i=zo(e),l=Fn(Math.min(...o.map(A=>A.y),0),Math.max(...o.map(A=>A.y),1),4),s=Math.round(pr(l.map(A=>C(A,i))))+Fe+8,u=t-10,c=20,p=en(Math.round(e.height??t*.55),260,440),d=p-34,h=en(t*.05,14,28),f=5,x=Math.max(1,...o.map(A=>typeof A.s=="number"?A.s:0)),v=Math.min(...o.map(A=>A.x)),g=Math.max(...o.map(A=>A.x)),m=Math.min(...o.map(A=>A.y)),b=Math.max(...o.map(A=>A.y)),y=A=>g===v?(s+u)/2:s+h+(A-v)/(g-v)*(u-s-2*h),w=A=>b===m?(c+d)/2:d-h-(A-m)/(b-m)*(d-c-2*h),k=A=>typeof A=="number"&&A>0?f+Math.sqrt(A/x)*(h-f):6,T=new Set(o.slice().sort((A,Y)=>(Y.s??0)-(A.s??0)).slice(0,8).map(A=>A.i)),O=lm(e),M=o.map(A=>{let Y=O[A.i];return{i:A.i,x:A.x,y:A.y,size:typeof A.s=="number"?A.s:null,cx:y(A.x),cy:w(A.y),r:k(A.s??null),name:Y,showName:!!Y&&(o.length<=12||T.has(A.i))}}),B=(A,Y,xe)=>{let Ie=A.filter(j=>j>=Y&&j<=xe);return Ie.length>=2?Ie:[Y,xe]},U=r?B(Fn(v,g,4),v,g).map(A=>({text:C(A),x:y(A)})):M.filter((A,Y,xe)=>Y%Math.max(1,Math.ceil(64/((u-s)/Math.max(xe.length,1))))===0).map(A=>({text:xu(String(e.x[A.i]),72),x:A.cx})),H=B(Fn(m,b,4),m,b).map(A=>({v:A,y:w(A),text:C(A,i)}));return{W:t,H:p,left:s,right:u,top:c,base:d,rMax:h,numericX:r,dots:M,xTicks:U,yTicks:H}}function Nm(e,t){if(!e.length)return 0;let n=(e.length-1)*t,a=Math.floor(n),r=e[Math.min(a+1,e.length-1)];return e[a]+(r-e[a])*(n-a)}function j2(e,t){let n=e.series.map((v,g)=>({label:String(e.x[g]??v.name??`Group ${g+1}`),v:gu(v.data).sort((m,b)=>m-b)})).filter(v=>v.v.length),a=n.flatMap(v=>v.v),r=zo(e),o=Fn(Math.min(...a),Math.max(...a),4),i=o[0],l=o[o.length-1],s=Math.round(pr(o.map(v=>C(v,r))))+Fe+6,u=t-10,c=14,p=en(Math.round(e.height??280),200,480),d=p-32,h=(u-s)/Math.max(n.length,1),f=v=>d-(v-i)/(l-i||1)*(d-c),x=n.map((v,g)=>({label:v.label,n:v.v.length,min:v.v[0],q1:Nm(v.v,.25),med:Nm(v.v,.5),q3:Nm(v.v,.75),max:v.v[v.v.length-1],x:s+h*(g+.5),w:en(h*.5,14,72)}));return{W:t,H:p,left:s,right:u,top:c,base:d,ticks:o,yAt:f,groups:x}}function Y2(e,t){let n=e.series[0]?.data??[],a=e.x.map((h,f)=>({src:f,label:String(h),v:n[f]})).filter(h=>typeof h.v=="number"&&h.v>=0),r=Math.max(1,...a.map(h=>h.v)),o=Math.round(en(pr(a.map(h=>h.label))+4,56,t*.3)),i=o+12,l=t-56,s=Math.max(l-i,40),u=i+s/2,c=38,p=26,d=zo(e);return{W:t,H:a.length*c+8,labelW:o,convX:t-4,rowH:c,barH:p,rows:a.map((h,f)=>{let x=f>0?a[f-1].v:h.v,v=Math.max(4,h.v/r*s),g=C(h.v,d);return{src:h.src,label:h.label,text:xu(h.label,o),v:h.v,conv:f>0&&x>0?Math.round(h.v/x*100):null,ofFirst:a[0].v>0?h.v/a[0].v:null,y:4+f*c,x:u-v/2,w:v,valueText:g,inside:v>=Pt(g,12)+14}})}}function G2(e,t){let n=e.series[0]?.data??[],a=e.series[1]?.data??[],r=e.bands??[],o=Math.max(1,...gu([...n,...a]),...r),i=Fn(0,o,4),l=i[i.length-1],s=zo(e),u=e.x.map((b,y)=>{let w=n[y],k=a[y];return`${typeof w=="number"?C(w,s):"\u2013"}${typeof k=="number"?` / ${C(k,s)}`:""}`}),c=Math.round(en(pr(e.x.map(String))+4,56,t*.3)),p=Math.round(pr(u,12))+8,d=c+12,h=Math.max(t-p-12,d+40),f=b=>d+en(b,0,l)/l*(h-d),x=36,v=e.x.map((b,y)=>{let w=typeof n[y]=="number"&&isFinite(n[y])?n[y]:null,k=typeof a[y]=="number"&&isFinite(a[y])?a[y]:null;return{i:y,label:String(b),text:xu(String(b),c),y:4+y*x,x:d,barW:w===null?0:f(w)-d,value:w,target:k,targetX:k===null?null:f(k),valueText:u[y],hit:w!==null&&k!==null&&w>=k}}),g=r.map((b,y)=>({from:y===0?0:r[y-1],to:b})).filter(b=>b.to>b.from),m=4+v.length*x+10;return{W:t,H:m+10,x0:d,x1:h,labelW:c,valueW:p,rowH:x,rows:v,bands:g.map(b=>({from:f(b.from),to:f(b.to)})),ticks:i.map(b=>({text:C(b,s),x:f(b)})),axisY:m}}function mu(e,t,n){if(e.length===1){n.push(t);return}let a=e.reduce((u,c)=>u+c,0)||1,r=0,o=1;for(let u=0;u<e.length-1;u++)if(r+=e[u],r>=a/2){o=u+1;break}let i=e.slice(0,o).reduce((u,c)=>u+c,0)/a,l=e.slice(0,o),s=e.slice(o);t.w>=t.h?(mu(l,{...t,w:t.w*i},n),mu(s,{...t,x:t.x+t.w*i,w:t.w*(1-i)},n)):(mu(l,{...t,h:t.h*i},n),mu(s,{...t,y:t.y+t.h*i,h:t.h*(1-i)},n))}function X2(e,t){let n=e.series[0]?.data??[],a=e.change??null,r=a!==null,o=e.x.map((f,x)=>({i:x,label:String(f),w:n[x]??null})).filter(f=>typeof f.w=="number"&&f.w>0).sort((f,x)=>x.w-f.w),i=en(Math.round(e.height??t*.56),240,420),l=[];o.length&&mu(o.map(f=>f.w),{x:0,y:0,w:t,h:i},l);let s=o.reduce((f,x)=>f+x.w,0)||1,u=o[0]?.w??1,c=Math.max(0,...gu(a??[]).map(Math.abs)),p=e.changeUnit??"%",d=zo(e),h=o.map((f,x)=>{let v=a?a[f.i]??null:null,g=l[x],m=g.x+1,b=g.y+1,y=Math.max(g.w-2,1),w=Math.max(g.h-2,1),k=r?v===null||c===0?0:Math.min(1,Math.abs(v)/c):f.w/u,T=(xe,Ie)=>`color-mix(in srgb, var(${xe}) ${Math.round(Ie)}%, var(--hb-surface))`,O=r?v===null||v===0?"var(--hb-well)":T(v>0?"--hb-good":"--hb-bad",16+54*k):T("--hb-accent",14+34*k),M=v===null?"":qE(v,p),B=e.sizeBy==="move"?"":C(f.w,d),U=r?M:B,H=f.w/s,A=y>=46&&w>=24,Y=[f.label,M,B?`size ${B}`:"",`${Math.round(H*1e3)/10}% of the whole`].filter(Boolean).join(" \xB7 ");return{i:f.i,label:f.label,x:m,y:b,w:y,h:w,weight:f.w,change:v,changeText:M,weightText:B,share:H,fill:O,depth:k,showLabel:A,showSecond:A&&!!U&&w>=42&&y>=54,text:xu(f.label,y-14,12),second:U,tip:Y}});return{W:t,H:i,heat:r,tiles:h,maxAbs:c}}var ma=S(I(),1);var On=S(N(),1);function Mt(e,t){let n=(0,ma.useRef)(null),a=(0,ma.useRef)(null),r=Jt(n),[o,i]=(0,ma.useState)(null),[l,s]=(0,ma.useState)(null),u=(0,ma.useContext)(Et),c=(0,ma.useRef)(null),p=(0,ma.useMemo)(()=>t(r),[e,r]),d=w=>{let k=a.current?.getBoundingClientRect();return!k||!k.width||!k.height?null:p.locate((w.clientX-k.left)/k.width*r,(w.clientY-k.top)/k.height*p.H)},h=(0,ma.useMemo)(()=>new Set($d(e)),[e]),f=w=>{let k=p.tip(w);return k&&{...k,key:h.has(k.title)?k.title:void 0}},x=o===null?null:f(o),v=w=>{let k=f(w);return k&&{datum:k.title,x:k.key,chartTitle:e.title,kind:pa[e.type],rows:k.rows,note:p.note?.(w)??k.note,source:e.source}},g=w=>{let k=w===null?null:v(w);k&&!u&&s(k)},m=()=>{s(null),a.current?.focus()},b=w=>{(w!==null||!l)&&i(w)},y={ref:a,...da(p.n,o,b,p.vertical??!1,()=>g(o)),onPointerDown:w=>{c.current={x:w.clientX,y:w.clientY},i(d(w))},onPointerMove:w=>{(w.buttons||w.pointerType==="mouse")&&i(d(w))},onPointerLeave:()=>b(null),onClick:w=>{let k=c.current;k&&Math.abs(w.clientX-k.x)+Math.abs(w.clientY-k.y)<8&&g(d(w))}};return{plot:n,width:r,hover:o,tip:x,drill:l,close:m,svgProps:y,m:p}}function Rt({spec:e,fallback:t,frame:n,height:a,label:r,children:o,legend:i,note:l}){return(0,On.jsxs)(On.Fragment,{children:[(0,On.jsxs)("figure",{className:`hb-card hb-chart hb-stat hb-stat-${e.type}`,children:[(0,On.jsx)("figcaption",{className:"hb-chart-head",children:(0,On.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??t})}),(0,On.jsxs)("div",{ref:n.plot,className:"hb-chart-plot",children:[(0,On.jsx)("svg",{...n.svgProps,width:"100%",height:a,viewBox:`0 0 ${n.width} ${a}`,className:"hb-chart-svg",role:"img","aria-label":r,children:o}),(0,On.jsx)(fa,{tip:n.tip})]}),i,l,e.caveat&&(0,On.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,On.jsx)("div",{className:"hb-chart-source",children:e.source})]}),n.drill&&(0,On.jsx)(ha,{detail:n.drill,onClose:n.close})]})}var zn=(e,t)=>e===null||e===t?1:.55;var ga=S(N(),1);function q2({spec:e}){let t=Mt(e,o=>{let i=D2(e,o),l=i.value!==null&&i.target!==void 0&&i.value>=i.target,s=l?"var(--hb-good)":"var(--hb-accent)",u=f=>i.pt(i.t(f)),c=`${C(i.min,e.unit)} to ${C(i.max,e.unit)}`,p=i.value!==null&&i.target!==void 0?l?`${C(i.value-i.target,e.unit)} past the target`:`${C(i.target-i.value,e.unit)} short of the target`:void 0,d=[];if(i.value!==null){let[f,x]=u(i.value);d.push({x:f,y:x,title:e.title??"Gauge",rows:[{colour:s,name:"Value",value:C(i.value,e.unit)},...i.target!==void 0?[{colour:"var(--hb-ink)",name:"Target",value:C(i.target,e.unit)}]:[],{colour:"var(--hb-line-strong)",name:"Scale",value:c}],note:p})}if(i.target!==void 0){let[f,x]=u(i.target);d.push({x:f,y:x,title:"Target",rows:[{colour:"var(--hb-ink)",name:"Target",value:C(i.target,e.unit)},...i.value!==null?[{colour:s,name:"Value",value:C(i.value,e.unit)}]:[]],note:p})}let h=(f,x)=>{if(i.target!==void 0){let[v,g]=u(i.target);if(Math.hypot(v-f,g-x)<=14&&i.value!==null)return 1}return i.value!==null&&x<=i.cy+16&&Math.hypot(f-i.cx,x-i.cy)<=i.R+i.sw/2+6?0:null};return{...i,n:d.length,locate:h,tip:f=>d[f]??null,tone:s}}),n=t.m,[a,r]=n.target===void 0?[null,null]:[n.pt(n.t(n.target),n.R-n.sw/2-3),n.pt(n.t(n.target),n.R+n.sw/2+3)];return(0,ga.jsx)(Rt,{spec:e,fallback:"Gauge",frame:t,height:n.H,label:VE(e,n.value,n.min,n.max,n.target),children:(0,ga.jsxs)("g",{"aria-hidden":"true",children:[(0,ga.jsx)("path",{className:"hb-gauge-track",d:n.arc(0,1),stroke:"var(--hb-line)",fill:"none",strokeWidth:n.sw,strokeLinecap:"round"}),n.bands.map((o,i)=>(0,ga.jsx)("path",{className:"hb-gauge-band",d:n.arc(o.from,o.to),stroke:o.tone,strokeOpacity:.3,fill:"none",strokeWidth:n.sw},i)),n.value!==null&&n.t(n.value)>0&&(0,ga.jsx)("path",{className:"hb-gauge-value",d:n.arc(0,n.t(n.value)),stroke:n.tone,fill:"none",strokeWidth:n.sw,strokeLinecap:"round",opacity:t.hover===0||t.hover===null?1:.7}),a&&r&&(0,ga.jsx)("line",{className:"hb-gauge-target",x1:a[0],y1:a[1],x2:r[0],y2:r[1],stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,ga.jsx)("text",{className:"hb-gauge-big",x:n.cx,y:n.cy-4,textAnchor:"middle",style:{fontSize:n.bigSize},children:n.value===null?"\u2013":C(n.value,e.unit)}),n.target!==void 0&&(0,ga.jsxs)("text",{className:"hb-gauge-sub",x:n.cx,y:n.cy+14,textAnchor:"middle",children:["target ",C(n.target,e.unit)]}),(0,ga.jsx)("text",{className:"hb-gauge-min hb-chart-axis",x:n.minLabel.x,y:n.minLabel.y,textAnchor:n.minLabel.anchor,children:n.minLabel.text}),(0,ga.jsx)("text",{className:"hb-gauge-max hb-chart-axis",x:n.maxLabel.x,y:n.maxLabel.y,textAnchor:n.maxLabel.anchor,children:n.maxLabel.text})]})})}function VE(e,t,n,a,r){let o=t===null?"no value":C(t,e.unit);return`${e.title||"Gauge"}: ${o} on a scale ${C(n,e.unit)} to ${C(a,e.unit)}${r!==void 0?`, target ${C(r,e.unit)}`:""}`}var _n=S(N(),1);function K2({spec:e}){let t=Mt(e,a=>{let r=G2(e,a),o=e.series[0]?.unit??e.unit;return{...r,n:r.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/r.rowH);return s>=0&&s<r.rows.length?s:null},tip:i=>{let l=r.rows[i];if(!l)return null;let s=l.value!==null&&l.target!==null?l.hit?`${C(l.value-l.target,o)} past the target`:`${C(l.target-l.value,o)} short of the target`:void 0;return{x:l.x+Math.max(l.barW,4),y:l.y+4,title:l.label,note:s,rows:[{colour:l.hit?"var(--hb-good)":"var(--hb-accent)",name:e.series[0]?.name??"Actual",value:l.value===null?"\u2013":C(l.value,o)},...l.target!==null?[{colour:"var(--hb-ink)",name:e.series[1]?.name??"Target",value:C(l.target,o)}]:[]]}}}}),n=t.m;return(0,_n.jsx)(Rt,{spec:e,fallback:"Bullet",frame:t,height:n.H,label:`${e.title??"Bullet"}: ${n.rows.map(a=>`${a.label} ${a.valueText}`).join(", ")}`,children:(0,_n.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map((a,r)=>(0,_n.jsxs)("g",{children:[(0,_n.jsx)("line",{x1:a.x,x2:a.x,y1:4,y2:n.axisY-8,className:"hb-chart-rule"}),(0,_n.jsx)("text",{x:a.x,y:n.axisY+6,textAnchor:"middle",className:"hb-chart-tick",children:a.text})]},r)),n.rows.map((a,r)=>(0,_n.jsxs)("g",{opacity:zn(t.hover,r),children:[(0,_n.jsx)("text",{className:"hb-chart-axis hb-bullet-label",x:0,y:a.y+18,children:a.text}),(0,_n.jsx)("rect",{className:"hb-bullet-track",x:n.x0,y:a.y+6,width:n.x1-n.x0,height:18,rx:3,fill:"var(--hb-well)"}),n.bands.map((o,i)=>(0,_n.jsx)("rect",{className:"hb-bullet-band",x:o.from,y:a.y+6,width:o.to-o.from,height:18,fill:"var(--hb-ink)",fillOpacity:.05+.05*(i+1)},i)),a.value!==null&&(0,_n.jsx)("rect",{className:"hb-bullet-value",x:n.x0,y:a.y+11,width:Math.max(a.barW,0),height:8,rx:2,fill:a.hit?"var(--hb-good)":"var(--hb-accent)"}),a.targetX!==null&&(0,_n.jsx)("line",{className:"hb-bullet-target",x1:a.targetX,x2:a.targetX,y1:a.y+3,y2:a.y+27,stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,_n.jsx)("text",{className:"hb-chart-value hb-bullet-num",x:n.W,y:a.y+19,textAnchor:"end",children:a.valueText})]},r))]})})}var hr=S(N(),1);function V2({spec:e}){let t=Mt(e,a=>{let r=Y2(e,a),o=e.series[0]?.unit??e.unit;return{...r,n:r.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/r.rowH);return s>=0&&s<r.rows.length?s:null},tip:i=>{let l=r.rows[i];if(!l)return null;let s=[l.conv===null?"":`${l.conv}% of the stage before`,l.ofFirst===null||i===0?"":`${Math.round(l.ofFirst*1e3)/10}% of the first`].filter(Boolean).join(" \xB7 ");return{x:l.x+l.w/2,y:l.y,title:l.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:C(l.v,o)}],note:s||void 0}}}}),n=t.m;return(0,hr.jsx)(Rt,{spec:e,fallback:"Funnel",frame:t,height:n.H,label:`${e.title??"Funnel"}: ${n.rows.map(a=>`${a.label} ${a.valueText}`).join(", ")}`,children:(0,hr.jsx)("g",{"aria-hidden":"true",children:n.rows.map((a,r)=>(0,hr.jsxs)("g",{opacity:zn(t.hover,r),children:[(0,hr.jsx)("text",{className:"hb-chart-axis hb-funnel-label",x:0,y:a.y+n.barH/2+4,children:a.text}),(0,hr.jsx)("rect",{className:"hb-funnel-bar",x:a.x,y:a.y,width:a.w,height:n.barH,rx:4,fill:"var(--hb-accent)",children:(0,hr.jsxs)("title",{children:[a.label,": ",a.valueText]})}),(0,hr.jsx)("text",{className:a.inside?"hb-funnel-value hb-funnel-in":"hb-funnel-value hb-funnel-out",y:a.y+n.barH/2+4.5,x:a.inside?a.x+a.w/2:a.x+a.w+6,textAnchor:a.inside?"middle":"start",fill:a.inside?"var(--hb-on-accent)":"var(--hb-ink)",children:a.valueText}),(0,hr.jsx)("text",{className:"hb-chart-axis hb-funnel-conv",x:n.convX,y:a.y+n.barH/2+4,textAnchor:"end",children:a.conv===null?"":`${a.conv}%`})]},r))})})}var mn=S(N(),1);function F2({spec:e}){let t=Mt(e,r=>{let o=$2(e,r),i=e.series[0]?.unit??e.unit;return{...o,n:o.items.length,locate:(l,s)=>s<o.top-14||s>o.H||l<o.left||l>o.right?null:Math.min(o.items.length-1,Math.max(0,Math.floor((l-o.left)/o.slot))),tip:l=>{let s=o.items[l];return s?{x:s.x,y:s.barTop,title:s.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:C(s.v,i)}],note:`${Math.round(s.share*100)}% of the total \xB7 ${Math.round(s.cum*100)}% cumulative`}:null}}}),n=t.m,a=n.items.map(r=>`${r.x},${r.cumY}`).join(" ");return(0,mn.jsx)(Rt,{spec:e,fallback:"Pareto",frame:t,height:n.H,label:`${e.title??"Pareto"}: ${n.items.map(r=>`${r.label} ${r.valueLabel}`).join(", ")}; the first ${n.items.length?n.items.findIndex(r=>r.cum>=.8)+1:0} make 80%`,children:(0,mn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(r=>(0,mn.jsxs)("g",{children:[(0,mn.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(r),y2:n.yAt(r),className:"hb-chart-rule"}),(0,mn.jsx)("text",{x:n.left-Fe,y:n.yAt(r)+4,textAnchor:"end",className:"hb-chart-tick",children:C(r,e.unit)})]},r)),n.cumTicks.map(r=>(0,mn.jsx)("text",{x:n.right+Fe,y:n.cumAt(r)+4,className:"hb-chart-tick",children:`${Math.round(r*100)}%`},r)),n.items.map((r,o)=>(0,mn.jsxs)("g",{opacity:zn(t.hover,o),children:[(0,mn.jsx)("rect",{className:"hb-pareto-bar",x:r.x-r.w/2,y:r.barTop,width:r.w,height:Math.max(n.base-r.barTop,0),rx:3,fill:"var(--hb-accent)",children:(0,mn.jsx)("title",{children:`${r.label}: ${r.valueLabel} \xB7 ${Math.round(r.cum*100)}% cumulative`})}),(0,mn.jsx)("text",{className:"hb-chart-value",x:r.x,y:r.barTop-5,textAnchor:"middle",children:r.valueLabel}),r.shown&&(0,mn.jsx)("text",{className:"hb-chart-axis",x:r.x,y:n.base+17,textAnchor:"middle",children:r.text})]},o)),(0,mn.jsx)("polyline",{className:"hb-pareto-cum",points:a,fill:"none",stroke:"var(--hb-ink-2)",strokeWidth:2,strokeLinejoin:"round"}),n.items.map((r,o)=>(0,mn.jsx)("circle",{className:"hb-pareto-dot",cx:r.x,cy:r.cumY,r:3.5,fill:"var(--hb-surface)",stroke:"var(--hb-ink-2)",strokeWidth:2},o))]})})}var Ln=S(N(),1),yu=e=>e===0?"var(--hb-accent)":oe(e);function Z2({spec:e}){let t=e.series.slice(0,3),n=Mt(e,r=>{let o=H2(e,r);return{...o,n:o.axes.length,locate:(i,l)=>{if(Math.hypot(i-o.cx,l-o.cy)>o.R+90)return null;let s=0,u=1/0;return o.axes.forEach((c,p)=>{let d=Math.abs(Math.atan2(l-o.cy,i-o.cx)-Math.atan2(c.y-o.cy,c.x-o.cx));d>Math.PI&&(d=2*Math.PI-d),d<u&&([s,u]=[p,d])}),s},tip:i=>{let l=o.axes[i];if(!l)return null;let s=Math.max(...t.map(p=>typeof p.data[i]=="number"?p.data[i]:0),0),[u,c]=o.at(i,o.R*Math.min(1,s/o.niceMax));return{x:u,y:c,title:l.label,rows:t.map((p,d)=>({colour:yu(d),name:Ct(t,d),value:typeof p.data[i]=="number"?C(p.data[i],p.unit??e.unit):"\u2013"}))}}}}),a=n.m;return(0,Ln.jsx)(Rt,{spec:e,fallback:"Radar",frame:n,height:a.H,label:`${e.title??"Radar"} across ${e.x.join(", ")}`,legend:t.length>1?(0,Ln.jsx)("div",{className:"hb-legend",children:t.map((r,o)=>(0,Ln.jsxs)("span",{className:"hb-legend-item",children:[(0,Ln.jsx)("i",{className:"hb-legend-dot",style:{background:yu(o)}}),Ct(t,o)]},o))}):void 0,children:(0,Ln.jsxs)("g",{"aria-hidden":"true",children:[a.rings.map(r=>(0,Ln.jsx)("polygon",{fill:"none",className:"hb-chart-rule",strokeWidth:1,points:a.axes.map((o,i)=>a.at(i,a.R*r.f).join(",")).join(" ")},r.f)),a.axes.map(r=>(0,Ln.jsx)("line",{x1:a.cx,y1:a.cy,x2:r.x,y2:r.y,className:"hb-chart-rule",strokeWidth:1},r.i)),a.rings.map(r=>(0,Ln.jsx)("text",{x:a.cx+4,y:a.cy-a.R*r.f-3,className:"hb-chart-tick hb-chart-halo",children:r.label},r.f)),a.polys.map((r,o)=>(0,Ln.jsxs)("g",{children:[(0,Ln.jsx)("polygon",{className:"hb-radar-area",points:r.points.map(i=>i.join(",")).join(" "),fill:yu(o),fillOpacity:.18,stroke:yu(o),strokeWidth:2,strokeLinejoin:"round"}),r.points.map((i,l)=>(0,Ln.jsx)("circle",{cx:i[0],cy:i[1],r:3.5,fill:yu(o),stroke:"var(--hb-surface)",strokeWidth:1.5,opacity:n.hover===null||n.hover===l?1:.55},l))]},o)),a.axes.map(r=>(0,Ln.jsx)("text",{className:"hb-radar-name hb-chart-axis",x:r.lx,y:r.ly,textAnchor:r.anchor,style:n.hover===r.i?{fill:"var(--hb-ink)",fontWeight:600}:void 0,children:r.label},r.i))]})})}var Bt=S(N(),1);function Q2({spec:e}){let t=Mt(e,o=>{let i=U2(e,o),l=e.series[0]?.unit??e.unit;return{...i,n:i.points.length,locate:(s,u)=>{if(u<i.top-10||u>i.H)return null;let c=-1,p=1/0;return i.points.forEach((d,h)=>{let f=Math.abs(d.x-s);f<p&&([c,p]=[h,f])}),c<0?null:c},tip:s=>{let u=i.points[s];return u?{x:u.x,y:u.y,title:String(e.x[u.i]),rows:[{colour:u.out?"var(--hb-bad)":"var(--hb-accent)",name:e.series[0]?.name??"Reading",value:C(u.v,l)}],note:u.out?`${u.out==="above"?"above the upper":"below the lower"} limit (${C(u.out==="above"?i.ucl:i.lcl,l)})`:`within the limits (mean ${C(i.mean,l)})`}:null}}}),n=t.m,a=e.x.length-1,r=o=>o===0&&a>0?"start":o===a&&a>0?"end":"middle";return(0,Bt.jsx)(Rt,{spec:e,fallback:"Control chart",frame:t,height:n.H,label:`${e.title??"Control chart"}: mean ${C(n.mean,e.unit)}, ${n.outside} point${n.outside===1?"":"s"} outside the limits`,note:(0,Bt.jsxs)("div",{className:"hb-chart-axis-note",children:["mean ",C(n.mean,e.unit)," \xB7 UCL ",C(n.ucl,e.unit)," \xB7 LCL ",C(n.lcl,e.unit),n.outside>0?` \xB7 ${n.outside} outside`:""]}),children:(0,Bt.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(o=>(0,Bt.jsxs)("g",{children:[(0,Bt.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(o),y2:n.yAt(o),className:"hb-chart-rule"}),(0,Bt.jsx)("text",{x:n.left-Fe,y:n.yAt(o)+4,textAnchor:"end",className:"hb-chart-tick",children:C(o,e.unit)})]},o)),(0,Bt.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.uclY,y2:n.uclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,Bt.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.lclY,y2:n.lclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,Bt.jsx)("line",{className:"hb-control-mean",x1:n.left,x2:n.right,y1:n.meanY,y2:n.meanY,stroke:"var(--hb-ink-2)",strokeWidth:1.5}),n.limitLabels.map(o=>(0,Bt.jsx)("text",{x:n.right+8,y:o.y+4,className:"hb-chart-tick",children:o.text},o.text)),(0,Bt.jsx)("polyline",{className:"hb-control-line",points:n.points.map(o=>`${o.x},${o.y}`).join(" "),fill:"none",stroke:"var(--hb-accent)",strokeWidth:2,strokeLinejoin:"round"}),n.points.map((o,i)=>o.out?(0,Bt.jsxs)("g",{opacity:zn(t.hover,i),children:[(0,Bt.jsx)("circle",{className:"hb-control-ring",cx:o.x,cy:o.y,r:10,fill:"none",stroke:"var(--hb-bad)",strokeWidth:2}),(0,Bt.jsx)("circle",{className:"hb-control-out",cx:o.x,cy:o.y,r:5.5,fill:"var(--hb-bad)",stroke:"var(--hb-surface)",strokeWidth:1.5})]},o.i):(0,Bt.jsx)("circle",{className:"hb-control-dot",cx:o.x,cy:o.y,r:t.hover===i?5.5:3.5,fill:"var(--hb-accent)",stroke:"var(--hb-surface)",strokeWidth:1.5},o.i)),n.xLabels.map(o=>(0,Bt.jsx)("text",{x:n.xAt(o),y:n.base+19,textAnchor:r(o),className:"hb-chart-axis",children:String(e.x[o])},o))]})})}var gn=S(N(),1);function W2({spec:e}){let t=Mt(e,i=>{let l=I2(e,i),s=e.series[0]?.unit??e.unit;return{...l,n:l.dots.length,locate:(u,c)=>{let p=-1,d=1/0,h=1/0;return l.dots.forEach((f,x)=>{let v=Math.hypot(f.cx-u,f.cy-c)-f.r;v<=0?f.r<=d&&([p,d,h]=[x,f.r,-1/0]):v<=10&&h!==-1/0&&v<h&&([p,h]=[x,v])}),p<0?null:p},tip:u=>{let c=l.dots[u];return c?{x:c.cx,y:c.cy-c.r,title:c.name??`Point ${c.i+1}`,rows:[...l.numericX?[{colour:"var(--hb-line-strong)",name:e.xLabel??"x",value:C(c.x)}]:[],{colour:"var(--hb-accent)",name:Ct(e.series,0),value:C(c.y,s)},...c.size!==null?[{colour:"var(--hb-accent)",name:e.series[1]?Ct(e.series,1):"Size",value:C(c.size,e.series[1]?.unit)}]:[]]}:null}}}),n=t.m,a=e.series[0]?.unit??e.unit,r=n.dots.map((i,l)=>l).sort((i,l)=>n.dots[l].r-n.dots[i].r||i-l),o=e.yLabel??e.series[0]?.name;return(0,gn.jsx)(Rt,{spec:e,fallback:"Bubble",frame:t,height:n.H,label:`${e.title??"Bubble"}: ${n.dots.length} points${e.series[1]?`, bubble size is ${Ct(e.series,1)}`:""}`,note:e.series[1]?(0,gn.jsxs)("div",{className:"hb-chart-axis-note",children:["Bubble size = ",Ct(e.series,1)]}):void 0,children:(0,gn.jsxs)("g",{"aria-hidden":"true",children:[n.yTicks.map(i=>(0,gn.jsxs)("g",{children:[(0,gn.jsx)("line",{x1:n.left,x2:n.right,y1:i.y,y2:i.y,className:"hb-chart-rule"}),(0,gn.jsx)("text",{x:n.left-Fe,y:i.y+4,textAnchor:"end",className:"hb-chart-tick",children:i.text})]},i.v)),(0,gn.jsx)("line",{x1:n.left,x2:n.right,y1:n.base,y2:n.base,className:"hb-chart-rule-strong"}),n.xTicks.map((i,l)=>(0,gn.jsx)("text",{x:i.x,y:n.base+17,textAnchor:"middle",className:"hb-chart-axis",children:i.text},l)),o&&(0,gn.jsx)("text",{x:n.left,y:n.top-8,className:"hb-chart-axis",children:o}),e.xLabel&&(0,gn.jsx)("text",{x:n.right,y:n.H-2,textAnchor:"end",className:"hb-chart-axis",children:e.xLabel}),r.map(i=>{let l=n.dots[i];return(0,gn.jsx)("circle",{className:"hb-bubble-dot",cx:l.cx,cy:l.cy,r:l.r,fill:"var(--hb-accent)",fillOpacity:.35,stroke:"var(--hb-accent)",strokeWidth:2,opacity:zn(t.hover,i),children:(0,gn.jsx)("title",{children:`${l.name??`Point ${l.i+1}`}: ${C(l.y,a)}${l.size!==null?` \xB7 size ${C(l.size)}`:""}`})},l.i)}),n.dots.map(i=>{if(!i.showName||!i.name)return null;let l=i.cx+i.r+4+Pt(i.name)<=n.W;return(0,gn.jsx)("text",{className:"hb-bubble-name hb-chart-axis hb-chart-halo",x:l?i.cx+i.r+4:i.cx-i.r-4,y:i.cy+4,textAnchor:l?"start":"end",children:i.name},i.i)})]})})}var Xt=S(N(),1);function P2({spec:e}){let t=Mt(e,r=>{let o=j2(e,r),i=e.series[0]?.unit??e.unit,l=(o.right-o.left)/Math.max(o.groups.length,1);return{...o,n:o.groups.length,locate:(s,u)=>u<o.top-8||u>o.H||s<o.left||s>o.right?null:Math.min(o.groups.length-1,Math.max(0,Math.floor((s-o.left)/l))),tip:s=>{let u=o.groups[s];return u?{x:u.x,y:o.yAt(u.max),title:u.label,note:`${u.n} value${u.n===1?"":"s"}`,rows:[{colour:"var(--hb-line-strong)",name:"Max",value:C(u.max,i)},{colour:"var(--hb-accent)",name:"Upper quartile",value:C(u.q3,i)},{colour:"var(--hb-accent)",name:"Median",value:C(u.med,i)},{colour:"var(--hb-accent)",name:"Lower quartile",value:C(u.q1,i)},{colour:"var(--hb-line-strong)",name:"Min",value:C(u.min,i)}]}:null}}}),n=t.m;if(!n.groups.length)return null;let a=n.groups.map(r=>r.med).sort((r,o)=>r-o);return(0,Xt.jsx)(Rt,{spec:e,fallback:"Box plot",frame:t,height:n.H,label:`${e.title??"Box plot"} across ${n.groups.length} group${n.groups.length===1?"":"s"}: ${n.groups.map(r=>`${r.label} median ${C(r.med,e.unit)}`).join(", ")}`,note:n.groups.length>1?(0,Xt.jsxs)("div",{className:"hb-chart-axis-note",children:["middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest (median of medians ",C((a[Math.floor((a.length-1)/2)]+a[Math.ceil((a.length-1)/2)])/2,e.unit),")"]}):(0,Xt.jsx)("div",{className:"hb-chart-axis-note",children:"middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest"}),children:(0,Xt.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(r=>(0,Xt.jsxs)("g",{children:[(0,Xt.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(r),y2:n.yAt(r),className:"hb-chart-rule"}),(0,Xt.jsx)("text",{x:n.left-Fe,y:n.yAt(r)+4,textAnchor:"end",className:"hb-chart-tick",children:C(r,e.unit)})]},r)),n.groups.map((r,o)=>(0,Xt.jsxs)("g",{opacity:zn(t.hover,o),children:[(0,Xt.jsx)("line",{className:"hb-box-whisker",x1:r.x,x2:r.x,y1:n.yAt(r.min),y2:n.yAt(r.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Xt.jsx)("line",{x1:r.x-r.w*.25,x2:r.x+r.w*.25,y1:n.yAt(r.max),y2:n.yAt(r.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Xt.jsx)("line",{x1:r.x-r.w*.25,x2:r.x+r.w*.25,y1:n.yAt(r.min),y2:n.yAt(r.min),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Xt.jsx)("rect",{className:"hb-box-box",x:r.x-r.w/2,y:n.yAt(r.q3),width:r.w,height:Math.max(2,n.yAt(r.q1)-n.yAt(r.q3)),rx:3,fill:"var(--hb-accent-soft)",stroke:"var(--hb-accent)",strokeWidth:2}),(0,Xt.jsx)("line",{className:"hb-box-median",x1:r.x-r.w/2,x2:r.x+r.w/2,y1:n.yAt(r.med),y2:n.yAt(r.med),stroke:"var(--hb-accent)",strokeWidth:3,strokeLinecap:"round"}),(0,Xt.jsx)("text",{className:"hb-chart-value hb-chart-halo",x:r.x+r.w/2+5,y:n.yAt(r.med)+4,children:C(r.med,e.unit)}),(0,Xt.jsx)("text",{className:"hb-chart-axis",x:r.x,y:n.base+19,textAnchor:"middle",children:r.label})]},o))]})})}var xn=S(N(),1);function J2({spec:e}){let t=Mt(e,a=>{let r=X2(e,a);return{...r,n:r.tiles.length,locate:(o,i)=>{let l=r.tiles.findIndex(s=>o>=s.x-1&&o<=s.x+s.w+1&&i>=s.y-1&&i<=s.y+s.h+1);return l<0?null:l},tip:o=>{let i=r.tiles[o];return i?{x:i.x+i.w/2,y:i.y+6,title:i.label,rows:[...r.heat&&i.changeText?[{colour:i.change!==null&&i.change<0?"var(--hb-bad)":"var(--hb-good)",name:"Change",value:i.changeText}]:[],...i.weightText?[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Size",value:i.weightText}]:[],{colour:"var(--hb-line-strong)",name:"Share",value:`${Math.round(i.share*1e3)/10}%`}],note:i.showLabel?void 0:"Too small to label on the map"}:null}}}),n=t.m;return n.tiles.length?(0,xn.jsx)(Rt,{spec:e,fallback:n.heat?"Heatmap":"Treemap",frame:t,height:n.H,label:`${e.title??(n.heat?"Heatmap":"Treemap")}: ${n.tiles.length} parts${n.heat?", coloured by change":""}`,legend:n.heat?(0,xn.jsxs)("div",{className:"hb-legend",children:[(0,xn.jsxs)("span",{className:"hb-legend-item",children:[(0,xn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-good)"}}),"Up"]}),(0,xn.jsxs)("span",{className:"hb-legend-item",children:[(0,xn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-bad)"}}),"Down"]})]}):void 0,note:n.heat?(0,xn.jsxs)("div",{className:"hb-chart-axis-note",children:[e.sizeBy==="move"?"Tile size = size of the move":"Tile size = weight"," \xB7 deeper colour = bigger move"]}):void 0,children:(0,xn.jsx)("g",{children:n.tiles.map((a,r)=>(0,xn.jsxs)("g",{opacity:zn(t.hover,r),children:[(0,xn.jsx)("rect",{className:"hb-treemap-tile",x:a.x,y:a.y,width:a.w,height:a.h,rx:3,fill:a.fill,stroke:t.hover===r?"var(--hb-ink)":"none",strokeWidth:2,children:(0,xn.jsx)("title",{children:a.tip})}),a.showLabel&&(0,xn.jsx)("text",{className:"hb-treemap-label",x:a.x+7,y:a.y+17,children:a.text}),a.showSecond&&(0,xn.jsx)("text",{className:"hb-treemap-value",x:a.x+7,y:a.y+33,children:a.second})]},a.i))})}):null}var Do=S(I(),1);var Re=S(N(),1),vu=168,Lo=vu/2,_o=80,eS=52;function wu(e,t){let n=e*2*Math.PI;return[+(Lo+t*Math.sin(n)).toFixed(2),+(Lo-t*Math.cos(n)).toFixed(2)]}function FE(e,t,n){let a=Math.min(t,e+.9999),r=a-e>.5?1:0,[o,i]=wu(e,_o),[l,s]=wu(a,_o);if(n===0)return`M${Lo},${Lo} L${o},${i} A${_o},${_o} 0 ${r} 1 ${l},${s} Z`;let[u,c]=wu(a,n),[p,d]=wu(e,n);return`M${o},${i} A${_o},${_o} 0 ${r} 1 ${l},${s} L${u},${c} A${n},${n} 0 ${r} 0 ${p},${d} Z`}function ZE(e){return e.length<=15?e:`${e.slice(0,14)}\u2026`}function Am(e,t){return e==="Other"?"var(--hb-muted)":oe(t)}function tS({spec:e}){let[t,n]=(0,Do.useState)(null),[a,r]=(0,Do.useState)(null),[o,i]=(0,Do.useState)(null),l=(0,Do.useContext)(Et),s=(0,Do.useRef)(null),u=e.height??vu,c=u/vu,p=e.series[0].data,d=p.reduce((H,A)=>H+A,0),h=e.series[0].unit??e.unit,f=e.type==="donut",x=f?eS:0,v=[],g=0;for(let H of p)v.push({start:g,end:g+H/d}),g+=H/d;let m=h==="%",b=p.indexOf(Math.max(...p)),y=e.center&&(e.center.value||e.center.label)?{value:e.center.value,label:e.center.label}:m?{value:Id(p[b]/d),label:String(e.x[b])}:{value:C(d,h),label:"Total"};function w(H){let A=String(e.x[H]);return[{colour:Am(A,H),name:Ct(e.series,0),value:C(p[H],h,{full:!0})}]}function k(H){n(H);let A=s.current,Y=A?.parentElement;if(H===null||!A||!Y)return r(null);let[xe,Ie]=wu((v[H].start+v[H].end)/2,f?(_o+eS)/2:_o*.6),j=A.getBoundingClientRect(),F=Y.getBoundingClientRect();r({x:j.left-F.left+xe*c,y:j.top-F.top+Ie*c,title:String(e.x[H]),rows:w(H),note:m?void 0:sm(p,p[H]),key:String(e.x[H])})}function T(H){k(H),!l&&i({at:H,detail:{datum:String(e.x[H]),x:String(e.x[H]),chartTitle:e.title,kind:pa[e.type],rows:w(H),note:m?void 0:sm(p,p[H]),source:e.source}})}let O=()=>{i(null),s.current?.focus()},M=H=>{(H!==null||!o)&&k(H)},B=H=>t!==null?t===H?1:.5:e.highlight!==void 0?e.highlight===H?1:.55:1,U=H=>A=>A.pointerType==="mouse"&&M(H);return(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsxs)("figure",{className:"hb-card hb-chart hb-pie",children:[(0,Re.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!f&&(0,Re.jsxs)("div",{className:"hb-chart-figure",children:[(0,Re.jsx)("span",{className:"hb-chart-big",children:y.value}),(0,Re.jsx)("span",{className:"hb-chart-at",children:y.label})]}),(0,Re.jsxs)("div",{className:"hb-pie-body",children:[(0,Re.jsxs)("svg",{ref:s,width:u,height:u,viewBox:`0 0 ${vu} ${vu}`,className:"hb-pie-svg",role:"img","aria-label":$l(e),...da(p.length,t,M,!1,()=>t!==null&&T(t)),children:[v.map((H,A)=>(0,Re.jsx)("path",{d:FE(H.start,H.end,x),fill:Am(String(e.x[A]),A),opacity:B(A),className:"hb-slice",onClick:()=>T(A),onPointerEnter:U(A),onPointerLeave:U(null)},A)),f&&(0,Re.jsxs)("g",{textAnchor:"middle",pointerEvents:"none",children:[(0,Re.jsx)("text",{x:Lo,y:Lo-2,className:"hb-pie-total",children:y.value}),(0,Re.jsx)("text",{x:Lo,y:Lo+15,className:"hb-chart-axis",children:ZE(y.label)})]})]}),(0,Re.jsx)("table",{className:"hb-pie-legend",children:(0,Re.jsx)("tbody",{children:p.map((H,A)=>(0,Re.jsxs)("tr",{onClick:()=>T(A),onPointerEnter:U(A),onPointerLeave:U(null),style:{opacity:B(A)},children:[(0,Re.jsx)("td",{className:"hb-pie-swatch",children:(0,Re.jsx)("i",{style:{background:Am(String(e.x[A]),A)}})}),(0,Re.jsx)("td",{className:"hb-pie-name",children:e.x[A]}),!m&&(0,Re.jsx)("td",{className:"hb-pie-value",children:C(H,h)}),(0,Re.jsx)("td",{className:"hb-pie-share",children:Id(H/d)})]},A))})}),(0,Re.jsx)(fa,{tip:a})]}),e.caveat&&(0,Re.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Re.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,Re.jsx)(ha,{detail:o.detail,onClose:O})]})}var Zn=S(I(),1);var Qe=S(N(),1),QE=28;function aS({spec:e}){let t=(0,Zn.useRef)(null),n=(0,Zn.useRef)(null),a=Jt(t),[r,o]=(0,Zn.useState)(null),[i,l]=(0,Zn.useState)(null),s=(0,Zn.useContext)(Et),u=(0,Zn.useRef)(null),c=(0,Zn.useMemo)(()=>jd(e,null),[e]),p=(0,Zn.useMemo)(()=>h2(e,a,c),[e,a,c]),d=(0,Zn.useMemo)(()=>r===null||!p.dots[r]?null:{...xm(e,r,p),key:nS(p.dots[r])},[e,r,p]);function h(b){let y=f(b);y!==void 0&&o(y)}function f(b){let y=n.current?.getBoundingClientRect();if(!y||!y.width)return;let w=(b.clientX-y.left)/y.width*p.W,k=(b.clientY-y.top)/y.height*p.H,T=-1,O=QE;return p.dots.forEach((M,B)=>{let U=Math.hypot(M.cx-w,M.cy-k);U<=O&&([T,O]=[B,U])}),T<0?null:T}function x(b){let y=xm(e,b,p);return{datum:y.title,x:nS(p.dots[b]),chartTitle:e.title,kind:pa.scatter,rows:y.rows,note:`Point ${b+1} of ${p.dots.length}`,source:e.source}}let v=b=>b!==null&&!s&&l({at:b,detail:x(b)}),g=()=>{l(null),n.current?.focus()},m=b=>{(b!==null||!i)&&o(b)};return(0,Qe.jsxs)(Qe.Fragment,{children:[(0,Qe.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Qe.jsx)("figcaption",{className:"hb-chart-head",children:(0,Qe.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Scatter"})}),(0,Qe.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Qe.jsxs)("svg",{ref:n,width:"100%",height:p.H,viewBox:`0 0 ${p.W} ${p.H}`,className:"hb-chart-svg",role:"img","aria-label":JE(e,p),...da(p.dots.length,r,m,!1,()=>v(r)),onPointerDown:b=>{u.current={x:b.clientX,y:b.clientY},h(b)},onPointerMove:b=>(b.buttons||b.pointerType==="mouse")&&h(b),onPointerLeave:()=>m(null),onClick:b=>{let y=u.current;if(y&&Math.abs(b.clientX-y.x)+Math.abs(b.clientY-y.y)<8){let w=f(b)??null;w!==null&&(o(w),v(w))}},children:[(0,Qe.jsx)(WE,{spec:e,layout:p}),p.dots.map((b,y)=>(0,Qe.jsx)("circle",{cx:b.cx,cy:b.cy,r:"4",fill:oe(b.series),opacity:r===null||r===y?1:.55,className:"hb-chart-dot",children:(0,Qe.jsx)("title",{children:PE(e,b)})},`${b.series}-${y}`))]}),(0,Qe.jsx)(fa,{tip:d})]}),e.series.length>1&&(0,Qe.jsx)(ki,{series:e.series}),e.source&&(0,Qe.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Qe.jsx)(ha,{detail:i.detail,onClose:g})]})}function WE({spec:e,layout:t}){return(0,Qe.jsxs)("g",{"aria-hidden":"true",children:[t.yTicks.map(n=>(0,Qe.jsxs)("g",{children:[(0,Qe.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Qe.jsx)("text",{x:t.left-Fe,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:C(n,e.unit)})]},n)),(0,Qe.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),t.xTicks.map(n=>(0,Qe.jsx)("text",{x:t.xAt(n),y:t.H-8,textAnchor:"middle",className:"hb-chart-axis",children:C(n)},n))]})}function nS(e){return e.series===0?e.point.label:void 0}function PE(e,t){let n=cu(e.title),a=`${n.x??"x"} ${C(t.x)}, ${n.y??"y"} ${C(t.y)}`;return t.point.label?`${a}, ${t.point.label}`:a}function JE(e,t){let n=e.title??"Scatter",a=t.dots;if(!a.length)return`${n}: no points with two numbers`;let r=cu(e.title),o=l=>{let s=Math.min(...l),u=Math.max(...l);return s===u?C(s):`${C(s)} to ${C(u)}`},i=`${a.length} point${a.length===1?"":"s"}`;return`${n}: ${r.x??"x"} ${o(a.map(l=>l.x))}, ${r.y??"y"} ${o(a.map(l=>l.y))}, ${i}`}var Ha=S(I(),1);var Ce=S(N(),1);function rS({spec:e}){let t=(0,Ha.useRef)(null),n=(0,Ha.useRef)(null),a=Jt(t),[r,o]=(0,Ha.useState)(null),[i,l]=(0,Ha.useState)(null),s=(0,Ha.useContext)(Et),u=(0,Ha.useRef)(null),c=(0,Ha.useMemo)(()=>f2(e,a),[e,a]),p=r===null||!c.bars[r]?null:{...ym(e,r,c),key:String(e.x[r])},d=e.series[0]?.unit??e.unit,h=c.bars.length-1,f=r??(c.bars[h]?h:null),x=f===null?null:c.bars[f];function v(k){let T=g(k);T!==void 0&&o(T)}function g(k){let T=n.current?.getBoundingClientRect();if(!T||!T.width)return;let O=(k.clientX-T.left)/T.width*c.W,M=-1,B=c.slot/2;return c.bars.forEach((U,H)=>{if(U===null)return;let A=Math.abs(c.xAt(H)-O);A<=B&&([M,B]=[H,A])}),M<0?null:M}function m(k){let T=ym(e,k,c),O=c.bars[k]?.total?"Total":pa.waterfall;return{datum:T.title,x:String(e.x[k]),chartTitle:e.title,kind:O,rows:T.rows,note:T.note,source:e.source}}let b=k=>{k===null||s||!c.bars[k]||l({at:k,detail:m(k)})},y=()=>{l(null),n.current?.focus()},w=k=>{(k!==null||!i)&&o(k)};return(0,Ce.jsxs)(Ce.Fragment,{children:[(0,Ce.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Ce.jsx)("figcaption",{className:"hb-chart-head",children:(0,Ce.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Waterfall"})}),e.figure!==!1&&x!==null&&(0,Ce.jsxs)("div",{className:"hb-chart-figure",children:[(0,Ce.jsx)("span",{className:"hb-chart-big",children:C(x.to,d)}),(0,Ce.jsx)("span",{className:"hb-chart-at",children:e.x[f]})]}),(0,Ce.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Ce.jsxs)("svg",{ref:n,width:"100%",height:c.H,viewBox:`0 0 ${c.W} ${c.H}`,className:"hb-chart-svg",role:"img","aria-label":aM(e,c),...da(c.bars.length,r,w,!1,()=>b(r)),onPointerDown:k=>{u.current={x:k.clientX,y:k.clientY},v(k)},onPointerMove:k=>(k.buttons||k.pointerType==="mouse")&&v(k),onPointerLeave:()=>w(null),onClick:k=>{let T=u.current;if(T&&Math.abs(k.clientX-T.x)+Math.abs(k.clientY-T.y)<8){let O=g(k)??null;O!==null&&(o(O),b(O))}},children:[(0,Ce.jsx)(tM,{spec:e,layout:c}),(0,Ce.jsx)("g",{"aria-hidden":"true",children:c.bars.map((k,T)=>{let O=T?c.bars[T-1]:null;if(!k||!O)return null;let M=c.yAt(O.to);return(0,Ce.jsx)("line",{x1:c.xAt(T-1)+c.bar/2,x2:c.xAt(T)-c.bar/2,y1:M,y2:M,className:"hb-waterfall-link"},T)})}),c.bars.map((k,T)=>k===null?null:(0,Ce.jsx)("path",{d:hu(c.xAt(T)-c.bar/2,c.bar,c.yAt(k.from),c.yAt(k.to)),fill:eM(k),opacity:r===null||r===T?1:.55,className:"hb-chart-bar",children:(0,Ce.jsx)("title",{children:nM(k,String(e.x[T]),d)})},T)),c.valueLabels&&c.bars.map((k,T)=>k===null?null:(0,Ce.jsx)("text",{x:c.xAt(T),y:k.to>=k.from?c.yAt(k.to)-6:c.yAt(k.to)+14,textAnchor:"middle",className:"hb-chart-value",children:Qd(k,d)},T)),(0,Ce.jsx)("g",{"aria-hidden":"true",children:c.labels.map((k,T)=>(0,Ce.jsx)("text",{x:c.xAt(T),y:c.H-7,textAnchor:"middle",className:"hb-chart-axis",children:k},T))})]}),(0,Ce.jsx)(fa,{tip:p})]}),e.source&&(0,Ce.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Ce.jsx)(ha,{detail:i.detail,onClose:y})]})}function eM(e){return e.total?oe(0):e.to>=e.from?"var(--hb-good)":"var(--hb-warn)"}function tM({spec:e,layout:t}){return(0,Ce.jsxs)("g",{"aria-hidden":"true",children:[t.ticks.map(n=>(0,Ce.jsxs)("g",{children:[(0,Ce.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Ce.jsx)("text",{x:t.left-Fe,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:C(n,e.unit)})]},n)),(0,Ce.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(0),y2:t.yAt(0),className:"hb-chart-rule-strong"})]})}function nM(e,t,n){if(e.total)return`${t}, total ${C(e.to,n)}`;let a=e.to-e.from;return`${t}, ${a<0?"minus":"plus"} ${C(Math.abs(a),n)}, balance ${C(e.to,n)}`}function aM(e,t){let n=t.bars.filter(o=>o!==null),a=e.title??"Waterfall";if(!n.length)return`${a}: no point with a value`;let r=e.series[0]?.unit??e.unit;return`${a}: ${n.length} of ${e.x.length} bars, balance ${C(n[n.length-1].to,r)}`}var X=S(N(),1),rM=60;function Gl({spec:e,pointInfo:t}){return(0,X.jsx)(bu.Provider,{value:t,children:(0,X.jsx)(oM,{spec:e})})}function oM({spec:e}){return e.type==="gauge"?(0,X.jsx)(q2,{spec:e}):e.type==="bullet"?(0,X.jsx)(K2,{spec:e}):e.type==="funnel"?(0,X.jsx)(V2,{spec:e}):e.type==="pareto"?(0,X.jsx)(F2,{spec:e}):e.type==="radar"?(0,X.jsx)(Z2,{spec:e}):e.type==="control"?(0,X.jsx)(Q2,{spec:e}):e.type==="bubble"?(0,X.jsx)(W2,{spec:e}):e.type==="box"?(0,X.jsx)(P2,{spec:e}):e.type==="treemap"?(0,X.jsx)(J2,{spec:e}):e.type==="pie"||e.type==="donut"?(0,X.jsx)(tS,{spec:e}):e.type==="scatter"?(0,X.jsx)(aS,{spec:e}):e.type==="waterfall"?(0,X.jsx)(rS,{spec:e}):bi(e)==="hbar"?(0,X.jsx)(L2,{spec:e}):(0,X.jsx)(iM,{spec:e})}function iM({spec:e}){let t=(0,tn.useRef)(null),n=(0,tn.useRef)(null),a=Jt(t),[r,o]=(0,tn.useState)(null),[i,l]=(0,tn.useState)(null),s=(0,tn.useRef)(null),u=(0,tn.useContext)(Et),c=(0,tn.useId)().replace(/[^a-zA-Z0-9]/g,""),p=e.x.length,d=e.type==="stacked"||e.type==="area",h=(0,tn.useMemo)(()=>d?Vk(e.series,p):null,[e,p,d]),f=(0,tn.useMemo)(()=>jd(e,h),[e,h]),x=(0,tn.useMemo)(()=>d2(e,a,f),[e,a,f]),v=(0,tn.useMemo)(()=>r===null?null:{...gm(e,r,x),key:String(e.x[r])},[e,r,x]);function g(M){let B=m(M);B!==null&&o(B)}function m(M){let B=n.current?.getBoundingClientRect();if(!B||!B.width)return null;let U=(M.clientX-B.left)/B.width*x.W,H=0;for(let A=1;A<p;A++)Math.abs(x.xAt(A)-U)<Math.abs(x.xAt(H)-U)&&(H=A);return H}function b(M){let B=gm(e,M,x);return{datum:B.title,x:String(e.x[M]),chartTitle:e.title,kind:pa[e.type],rows:B.rows,note:B.note,source:e.source}}let y=M=>M!==null&&!u&&l({at:M,detail:b(M)}),w=()=>{l(null),n.current?.focus()},k=M=>{(M!==null||!i)&&o(M)},T=e.type==="combo"||e.type==="bar"&&e.series.length>1||e.type==="line"&&e.series.length>1,O=e.type==="line"&&p>=rM;return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("figure",{className:`hb-card hb-chart${O?" hb-chart-wide":""}`,children:[(0,X.jsx)(sM,{spec:e,hover:r}),(0,X.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,X.jsxs)("svg",{ref:n,width:"100%",height:x.H,viewBox:`0 0 ${x.W} ${x.H}`,className:"hb-chart-svg",role:"img","aria-label":$l(e),...da(p,r,k,!1,()=>y(r)),onPointerDown:M=>{s.current={x:M.clientX,y:M.clientY},g(M)},onPointerMove:M=>(M.buttons||M.pointerType==="mouse")&&g(M),onPointerLeave:()=>k(null),onClick:M=>{let B=s.current;if(B&&Math.abs(M.clientX-B.x)+Math.abs(M.clientY-B.y)<8){let U=m(M);U!==null&&(o(U),y(U))}},children:[(0,X.jsx)(uM,{spec:e,layout:x}),(0,X.jsx)(cM,{spec:e,layout:x}),e.type==="range"&&x.ticks.length>0&&(0,X.jsx)(Sm,{spec:e,layout:x}),e.type==="line"&&(0,X.jsx)(N2,{spec:e,layout:x,gid:c,hover:r}),e.type==="bar"&&(0,X.jsx)(C2,{spec:e,layout:x,hover:r}),e.type==="stacked"&&h&&(0,X.jsx)(E2,{bands:h,layout:x,hover:r}),e.type==="area"&&h&&(0,X.jsx)(O2,{bands:h,layout:x}),e.type==="combo"&&(0,X.jsx)(M2,{spec:e,layout:x,hover:r}),e.type==="histogram"&&(0,X.jsx)(R2,{spec:e,layout:x,hover:r}),e.type==="range"&&(0,X.jsx)(B2,{spec:e,layout:x,hover:r}),(e.type==="area"||e.type==="combo")&&r!==null&&(0,X.jsx)(Tm,{layout:x,at:r})]}),(0,X.jsx)(fa,{tip:v})]}),T&&(0,X.jsx)(ki,{series:e.series}),d&&e.series.length>1&&(0,X.jsx)(ki,{series:e.series,at:r??oS(e),unit:e.unit}),e.caveat&&(0,X.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,X.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,X.jsx)(ha,{detail:i.detail,onClose:w})]})}function oS(e){let{last:t}=xi(e.series[0].data);return t<0?e.x.length-1:t}function lM(e){return e.type!=="histogram"?oS(e):Math.max(um(e.series[0].data).tallest,0)}function sM({spec:e,hover:t}){let n=e.type==="stacked"||e.type==="area",a=e.type==="line"?om(e.series[0].data):null,r=t??lM(e),o=e.series[0],i=n?e.unit:o.unit??e.unit,l=e.type==="histogram",s=e.type==="range"?o.span?.[r]??null:null,u=l?um(o.data):null,c=l?o.data[r]??null:s?s.now??pu(s.low,s.high,i):n?Fk(e.series,r):o.data[r]??null,p=n?[]:e.series.slice(1),d=e.figure!==!1,h=[t!==null||l||s?String(e.x[r]):"",u?`${u.total} counted`:"",s&&s.now!==null&&s.low!==null&&s.high!==null?pu(s.low,s.high,i):""].filter(Boolean).join(" \xB7 ");return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("figcaption",{className:"hb-chart-head",children:[(0,X.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),a!==null&&d&&(0,X.jsxs)("span",{className:`hb-chip ${a>=0?"hb-chip-good":"hb-chip-warn"}`,children:[a>=0?"\u25B2":"\u25BC"," ",Math.abs(a).toFixed(1),"%"]})]}),d&&(0,X.jsxs)("div",{className:"hb-chart-figure",children:[(0,X.jsx)("span",{className:"hb-chart-big",children:c===null?"\u2013":typeof c=="string"?c:C(c,i)}),(0,X.jsxs)("span",{className:"hb-chart-at",children:[h,p.map((f,x)=>{let v=f.data[r]??null;return v===null?null:(0,X.jsxs)("span",{className:"hb-chart-other",children:[f.name?`${f.name} `:"",C(v,f.unit??e.unit)]},x)})]})]})]})}function uM({spec:e,layout:t}){let n=e.x.length-1,a=r=>t.slotted?"middle":r===0&&n>0?"start":r===n&&n>0?"end":"middle";return(0,X.jsx)("g",{children:t.xLabels.map(r=>(0,X.jsx)("text",{x:t.xAt(r),y:t.base+19,textAnchor:a(r),className:"hb-chart-axis",children:String(e.x[r])},r))})}function cM({spec:e,layout:t}){return(0,X.jsxs)("g",{children:[e.yLabel&&(0,X.jsx)("text",{x:t.left,y:t.top-6,className:"hb-chart-axis",children:e.yLabel}),e.xLabel&&(0,X.jsx)("text",{x:t.left,y:t.H-2,className:"hb-chart-axis",children:e.xLabel})]})}var tt=S(N(),1);function iS({title:e,inputs:t,outputs:n,chart:a}){let[r,o]=ca({door:"identity",initial:()=>Object.fromEntries(t.map(u=>[u.id,u.value])),revive:u=>{if(!u||typeof u!="object"||Array.isArray(u))return null;let c=new Set(t.map(d=>d.id)),p={};for(let[d,h]of Object.entries(u))c.has(d)&&typeof h=="number"&&isFinite(h)&&(p[d]=h);return p},stored:u=>u}),i=(0,Cm.useMemo)(()=>new Map(t.map(u=>[u.id,r[u.id]??u.value])),[t,r]),l=(u,c)=>o({...r,[u]:c}),s=(0,Cm.useMemo)(()=>a?o2(a,i):null,[a,i]);return(0,tt.jsxs)("div",{className:"hb-card hb-calc",children:[e&&(0,tt.jsx)("div",{className:"hb-card-title",children:(0,tt.jsx)(Z,{text:e})}),t.map(u=>(0,tt.jsx)(Em,{input:u,value:i.get(u.id)??u.value,onMove:c=>l(u.id,c)},u.id)),n.length>0&&(0,tt.jsx)("div",{className:"hb-calc-results",children:n.map((u,c)=>(0,tt.jsx)(dM,{output:u,values:i},c))}),s&&(0,tt.jsx)(Gl,{spec:s})]})}function Em({input:e,value:t,onMove:n}){return(0,tt.jsxs)("label",{className:"hb-calc-slider",children:[(0,tt.jsxs)("span",{className:"hb-calc-head",children:[(0,tt.jsx)("span",{className:"hb-calc-label",children:(0,tt.jsx)(Z,{text:e.label})}),(0,tt.jsx)("span",{className:"hb-calc-value",children:Da(t,e.unit)})]}),(0,tt.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:t,onChange:a=>n(Number(a.target.value))}),(0,tt.jsxs)("span",{className:"hb-calc-ends",children:[(0,tt.jsx)("span",{children:Da(e.min,e.unit)}),(0,tt.jsx)("span",{children:Da(e.max,e.unit)})]})]})}function dM({output:e,values:t}){let n=mi(e.formula,t);return(0,tt.jsxs)("div",{className:"hb-calc-result",children:[(0,tt.jsx)("div",{className:"hb-calc-result-label",children:(0,tt.jsx)(Z,{text:e.label})}),(0,tt.jsx)("div",{className:"hb-calc-result-value","aria-live":"polite",children:n===null?"\u2013":Da(n,e.unit)})]})}var pM=6,hM=6,fM=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function lS(e,t){let n=[];if((te([e.inputs,e.sliders])??[]).forEach((c,p)=>{let d=t.at("inputs").at(p),h=Mm(c,d);if(h){if(n.some(f=>f.id===h.id)){d.drop(`input id "${h.id}" is used twice`);return}n.push(h)}}),!n.length)return t.drop("calculator has no usable input");let r=$(n,pM,t,"inputs"),o=r.map(c=>c.id),i=[];(te([e.outputs,e.results])??[]).forEach((c,p)=>{let d=bM(c,o,t.at("outputs").at(p));d&&i.push(d)});let s=E([e.title],80),u=e.chart===void 0?void 0:r2(e.chart,o,t.at("chart"));return _({type:"calculator",title:s,inputs:r,outputs:$(i,hM,t,"outputs"),chart:u})}function Mm(e,t){if(!e||typeof e!="object")return t.drop("input is not an object");let n=E([e.id,e.name,e.key],24);if(!n||!fM.test(n)||Co(n))return t.drop(`input needs an id like "p" or "rate" (got ${JSON.stringify(n??null)})`);let a=E([e.label,e.title],40)??n,r=D(e.value)??D(e.default),o=D(e.min)??0,i=D(e.max)??mM(r);if(i<=o)return t.drop("input's max must be above its min");let l=gM(D(e.step))??Rm((i-o)/100),s=Math.min(i,Math.max(o,r??o));return _({id:n,label:a,min:o,max:i,step:l,value:s,unit:E([e.unit],12)})}function bM(e,t,n){if(!e||typeof e!="object")return n.drop("output is not an object");let a=E([e.label,e.title,e.name],40),r=E([e.formula,e.expr,e.value],300);if(!a||!r)return n.drop("output needs a label and a formula");try{let o=sr(ur(r)).filter(i=>!t.includes(i));o.length&&n.drop(`formula uses ${o.join(", ")}, which no input has; shows \u2013`)}catch(o){n.drop(`formula can't be read (${o.message}); shows \u2013`)}return _({label:a,formula:r,unit:E([e.unit],12)})}function mM(e){return e!==null&&e>0?e*2:100}function gM(e){return e!==null&&e>0?e:null}function Rm(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return n<1.5?t:n<3.5?2*t:n<7.5?5*t:10*t}var Dm=S(I(),1);var Qn=S(I(),1),Xl=S(N(),1),sS=(0,Qn.createContext)(null);function Ho({has:e,inline:t=!1,children:n}){let[a,r]=(0,Qn.useState)(null),o=(0,Qn.useCallback)((i,l)=>{r(s=>l!=null?{owner:i,peek:l}:s?.owner===i?null:s)},[]);return(0,Xl.jsxs)(sS.Provider,{value:t?null:o,children:[n,e&&!t&&(0,Xl.jsx)("div",{className:"hb-info-peeks",children:a&&(0,Xl.jsx)("div",{className:"hb-info-peek-at",children:a.peek},a.owner)})]})}function xa({peek:e}){let t=(0,Qn.useContext)(sS),n=(0,Qn.useId)();return(0,Qn.useLayoutEffect)(()=>{t?.(n,e)}),(0,Qn.useLayoutEffect)(()=>()=>t?.(n,null),[t,n]),e==null||t?null:(0,Xl.jsx)("div",{className:"hb-info-peek-at",children:e})}var va=S(I(),1);var nt=S(I(),1),Bm=S(N(),1),xM=560,Ti=(0,nt.createContext)(null),Om=(0,nt.createContext)(0);function uS({boardRef:e,children:t}){let n=vM(e),a=n>=xM,[r,o]=(0,nt.useState)(null),i=(0,nt.useRef)(0),l=(0,nt.useCallback)(h=>{let f=++i.current;o(x=>x?.id===h.id?null:{...h,mode:a?"panel":"peek",opening:f})},[a]),s=(0,nt.useCallback)(()=>o(null),[]),u=(0,nt.useCallback)((h,f)=>{o(x=>x&&tp(x,h.id,h.anchor,f)&&!yM(x,h)?{...h,mode:x.mode,opening:x.opening}:x)},[]),c=(0,nt.useCallback)(h=>{o(f=>f&&f.id===h&&f.mode!=="peek"?{...f,mode:"peek"}:f)},[]);(0,nt.useLayoutEffect)(()=>{let h=a?"panel":"peek";o(f=>f&&f.mode!==h?{...f,mode:h}:f)},[a]);let[,p]=(0,nt.useReducer)(h=>h+1,0);(0,nt.useLayoutEffect)(()=>{o(h=>h&&!h.anchor.isConnected?null:h)});let d=(0,nt.useMemo)(()=>({wide:a,open:r,toggle:l,close:s,update:u,showPeek:c,recheck:p}),[a,r,l,s,u,c]);return(0,Bm.jsx)(Ti.Provider,{value:d,children:(0,Bm.jsx)(Om.Provider,{value:n,children:t})})}function tp(e,t,n,a){return e.anchor===n?!0:e.id===t&&!e.anchor.isConnected&&(a===void 0||a===e.anchor)}function yM(e,t){return e.id===t.id&&e.anchor===t.anchor&&e.title===t.title&&e.meta===t.meta&&(e.info===t.info||JSON.stringify(e.info)===JSON.stringify(t.info))}function vM(e){let[t,n]=(0,nt.useState)(0);return(0,nt.useLayoutEffect)(()=>{let a=e.current;if(!a)return;let r=()=>n(Math.round(a.getBoundingClientRect().width));if(r(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(r);return o.observe(a),()=>o.disconnect()},[e]),t}var Ni=S(N(),1);function zm(e){return e==="Details"?e:`Details: ${e}`}function cS({title:e,expanded:t,onToggle:n,ref:a}){let r=i=>{i.stopPropagation(),n()},o=i=>{(i.key==="Enter"||i.key===" ")&&i.stopPropagation()};return(0,Ni.jsx)("button",{ref:a,type:"button",className:"hb-info-mark","aria-expanded":t,"aria-label":zm(e),onClick:r,onKeyDown:o,children:(0,Ni.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Ni.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,Ni.jsx)("path",{d:"M12 11v5.5"}),(0,Ni.jsx)("circle",{cx:"12",cy:"7.6",r:"0.7",fill:"currentColor"})]})})}var ya=S(I(),1);var ku=S(I(),1);var Ua=S(I(),1);var Ai=S(I(),1);var ke=S(N(),1),wM=4;function dS({block:e}){let t=Yt(),[n,a]=(0,Ai.useState)(new Set),[r,o]=(0,Ai.useState)(null);if(!t)return(0,ke.jsxs)("div",{className:"hb-text",role:"note",children:[e.title?`${e.title} \u2014 `:"","Photos hidden"]});let i=e.images.map((u,c)=>({photo:u,i:c})).filter(({photo:u})=>!n.has(u.url));if(!i.length)return null;let l=u=>a(c=>new Set(c).add(u)),s=i.length>=wM;return(0,ke.jsxs)("figure",{className:s?"hb-photos hb-photos-grid":"hb-photos",children:[e.title&&(0,ke.jsx)("figcaption",{className:"hb-chart-title",children:e.title}),(0,ke.jsx)(Ho,{has:i.some(({photo:u})=>u.info?.length),inline:s,children:(0,ke.jsx)("div",{className:"hb-photo-strip",children:i.map(({photo:u,i:c})=>(0,ke.jsx)(kM,{photo:u,grid:s,id:`images.${c}`,onOpen:()=>o(u),onFail:()=>l(u.url)},u.url))})}),r&&(0,ke.jsx)(_m,{photo:r,onClose:()=>o(null)})]})}function kM({photo:e,grid:t,id:n,onOpen:a,onFail:r}){let o=Xe({info:e.info,title:e.infoTitle??e.caption??"Photo",id:n}),{externalResources:i}=(0,Ai.useContext)(J),l=i?(0,ke.jsx)("a",{className:"hb-photo-download",href:e.url,download:e.caption||"photo","aria-label":`Download ${e.caption??"photo"}`,onClick:p=>p.stopPropagation(),children:(0,ke.jsx)("span",{"aria-hidden":"true",children:"\u2193"})}):null,s=(0,ke.jsx)("img",{src:e.url,alt:e.caption??"",loading:"lazy",referrerPolicy:"no-referrer",onError:r}),u=(0,ke.jsxs)(ke.Fragment,{children:[e.caption&&(0,ke.jsx)("span",{className:"hb-photo-caption",children:e.caption}),e.source&&(0,ke.jsx)("span",{className:"hb-photo-source",children:e.source})]}),c=t?(0,ke.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,ke.jsx)("button",{type:"button",className:"hb-photo-open",onClick:a,"aria-label":e.caption??"Open photo",children:s}),(0,ke.jsxs)("div",{className:"hb-photo-text",children:[(0,ke.jsx)("button",{type:"button",className:"hb-photo-label",onClick:a,children:u}),l]}),o.mark]}):(0,ke.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,ke.jsxs)("button",{type:"button",className:"hb-photo-open",onClick:a,"aria-label":e.caption??"Open photo",children:[s,(e.caption||e.source)&&(0,ke.jsx)("span",{className:"hb-photo-text",children:u})]}),l,o.mark]});return o.has?(0,ke.jsxs)(ke.Fragment,{children:[c,(0,ke.jsx)(xa,{peek:o.peek})]}):c}function _m({photo:e,onClose:t}){return(0,Ai.useEffect)(()=>{let n=Bo(),a=r=>{r.key!=="Escape"||!dr(n)||(r.stopImmediatePropagation(),t())};return window.addEventListener("keydown",a),()=>{window.removeEventListener("keydown",a),Oo(n)}},[t]),(0,ke.jsxs)("div",{className:"hb-photo-overlay",role:"dialog","aria-label":e.caption??"Photo",onClick:t,children:[(0,ke.jsx)("img",{src:e.url,alt:e.caption??"",referrerPolicy:"no-referrer"}),(e.caption||e.source)&&(0,ke.jsxs)("div",{className:"hb-photo-overlay-text",children:[e.caption,e.source&&(0,ke.jsxs)("span",{children:[" \xB7 ",e.source]})]})]})}var $a=S(N(),1);function pS({photos:e,compact:t}){let[n,a]=(0,Ua.useState)(new Set),[r,o]=(0,Ua.useState)(null),[i,l]=(0,Ua.useState)(!1),s=(0,Ua.useRef)(null),u=(0,Ua.useRef)(null),c=(0,Ua.useCallback)(()=>o(null),[]);(0,Ua.useLayoutEffect)(()=>{let y=u.current;u.current=null,y!==null&&s.current?.querySelectorAll(".hb-collage-tile")[y]?.focus()},[i]);let p=e.filter(y=>!n.has(y.url));if(!p.length)return null;let d=t?2:3,h=p.slice(0,d),f=p.length-h.length,x=y=>a(w=>new Set(w).add(y)),v=()=>{u.current=d-1,l(!0)},g=(y,w=0)=>(0,$a.jsxs)("button",{type:"button",className:"hb-collage-tile",...w?{onClick:v,"aria-label":`Show all ${p.length} photos`,"aria-expanded":!1}:{onClick:()=>o(y),"aria-label":y.caption??"Open photo"},children:[(0,$a.jsx)("img",{src:y.url,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>x(y.url)}),w>0?(0,$a.jsxs)("span",{className:"hb-collage-more","aria-hidden":"true",children:["+",w]}):(y.caption||y.source)&&(0,$a.jsxs)("span",{className:"hb-collage-text","aria-hidden":"true",children:[y.caption&&(0,$a.jsx)("span",{className:"hb-collage-caption",children:y.caption}),y.source&&(0,$a.jsx)("span",{className:"hb-collage-source",children:y.source})]})]},y.url),m=i&&f>0,b=m?["hb-collage","hb-collage-all"]:["hb-collage",`hb-collage-${h.length}`];return t&&b.push("hb-collage-compact"),(0,$a.jsxs)("div",{ref:s,className:b.join(" "),children:[m?p.map(y=>g(y)):h.map((y,w)=>g(y,w===h.length-1?f:0)),m&&(0,$a.jsx)("button",{type:"button",className:"hb-collage-fewer","aria-expanded":!0,onClick:()=>{u.current=d-1,l(!1)},children:"Fewer photos"}),r&&(0,$a.jsx)(_m,{photo:r,onClose:c})]})}var $r=S(N(),1);function hS({title:e,meta:t,onClose:n,titleId:a,titleRef:r}){return(0,$r.jsxs)("div",{className:"hb-info-head",children:[(0,$r.jsxs)("div",{className:"hb-info-heading",children:[(0,$r.jsx)("div",{className:"hb-info-title",id:a,ref:r,...r?{tabIndex:-1}:{},children:e}),t&&(0,$r.jsx)("div",{className:"hb-info-meta",children:t})]}),(0,$r.jsx)("button",{type:"button",className:"hb-info-close","aria-label":"Close details",onClick:n,children:(0,$r.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,$r.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})})]})}var yt=S(N(),1);function np({title:e,meta:t,info:n,compact:a,onClose:r,titleId:o,titleRef:i}){let l=(0,ku.useContext)(Eo),s=(0,ku.useContext)(cr),{collage:u,captions:c,facts:p,factsAt:d,body:h,actions:f}=(0,ku.useMemo)(()=>x2(n,s),[n,s]),x=l?l([...h,...f]):[],v=d??h.length;return(0,yt.jsxs)(yt.Fragment,{children:[(0,yt.jsx)(hS,{title:e,meta:t,onClose:r,titleId:o,titleRef:i}),(0,yt.jsx)("div",{className:a?"hb-info-body hb-info-compact":"hb-info-body",children:(0,yt.jsx)(Ul,{children:(0,yt.jsxs)(Jd,{children:[u&&(0,yt.jsx)(pS,{photos:u,compact:a}),c&&(0,yt.jsx)("p",{className:"hb-info-captions",children:c.join(" \xB7 ")}),x.slice(0,v),p&&(0,yt.jsx)(SM,{facts:p}),x.slice(v,h.length),f.length>0&&(0,yt.jsx)("div",{className:"hb-info-actions",children:x.slice(h.length)})]})})})]})}function SM({facts:e}){return(0,yt.jsx)("dl",{className:"hb-info-facts",children:e.map(([t,n],a)=>(0,yt.jsxs)("div",{className:"hb-info-fact",children:[(0,yt.jsx)("dt",{children:(0,yt.jsx)(Z,{text:t})}),(0,yt.jsx)("dd",{children:(0,yt.jsx)(Z,{text:n})})]},a))})}var Su=S(N(),1),fS=14;function bS({title:e,meta:t,info:n,onClose:a}){let r=(0,ya.useRef)(null),o=(0,ya.useContext)(Ti)?.open?.anchor,i=(0,ya.useRef)(o);i.current=o;let l=()=>{let u=r.current,c=i.current;if(!u||!c?.isConnected)return;let p=c.getBoundingClientRect(),d=u.getBoundingClientRect(),h=p.left+p.width/2-(d.left+u.clientLeft),f=fS,x=Math.max(d.width-fS,f);u.style.setProperty("--hb-info-notch-x",`${Math.round(Math.min(Math.max(h,f),x))}px`)};(0,ya.useLayoutEffect)(l),(0,ya.useEffect)(()=>{window.addEventListener("scroll",l,!0),window.addEventListener("resize",l);let u=typeof ResizeObserver>"u"||!r.current?null:new ResizeObserver(l);return u?.observe(r.current),()=>{window.removeEventListener("scroll",l,!0),window.removeEventListener("resize",l),u?.disconnect()}},[]);let s=(0,ya.useRef)(a);return s.current=a,(0,ya.useEffect)(()=>{let u=Bo(),c=p=>{if(p.key!=="Escape"||!dr(u))return;let d=document.activeElement;d&&d!==document.body&&!d.closest(".hb-blocks")||(p.stopImmediatePropagation(),s.current())};return window.addEventListener("keydown",c),()=>{window.removeEventListener("keydown",c),Oo(u)}},[]),(0,ya.useEffect)(()=>{let u=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;r.current?.scrollIntoView?.({block:"nearest",behavior:u?"auto":"smooth"})},[]),(0,Su.jsxs)("section",{ref:r,className:"hb-info-peek",role:"region","aria-label":zm(e),children:[(0,Su.jsx)("span",{className:"hb-info-peek-notch","aria-hidden":"true"}),(0,Su.jsx)(np,{title:e,meta:t,info:n,compact:!0,onClose:a})]})}var Lm=S(N(),1),TM={has:!1,mark:null,peek:null,open:()=>{}};function Xe({info:e,title:t,meta:n,id:a}){let r=(0,va.useContext)(Et),o=(0,va.useContext)(Eo),i=(0,va.useContext)(ir),l=(0,va.useContext)(Ti),s=(0,va.useRef)(null),u=`${i??""}#${a}`,c=(0,va.useRef)(void 0);(0,va.useLayoutEffect)(()=>{let x=s.current,v=c.current;c.current=x,!(r||!l||!o||!l.open||!tp(l.open,u,x,v))&&(!e?.length||!x?l.close():l.update({id:u,info:e,title:t,...n?{meta:n}:{},anchor:x},v))});let p=(0,va.useRef)(l?.recheck);if(p.current=l?.recheck,(0,va.useLayoutEffect)(()=>()=>p.current?.(),[]),!e?.length||r||!l||!o)return TM;let d=!!l.open&&tp(l.open,u,s.current,c.current),h=()=>{let x=s.current;x&&l.toggle({id:u,info:e,title:t,...n?{meta:n}:{},anchor:x})},f=()=>{l.close(),s.current?.focus({preventScroll:!0})};return{has:!0,mark:(0,Lm.jsx)(cS,{ref:s,title:t,expanded:d,onToggle:h}),peek:d&&l.open?.mode==="peek"?(0,Lm.jsx)(bS,{title:t,meta:n,info:e,onClose:f}):null,open:h}}var pe=S(N(),1),ap=e=>{let[t,n,a]=e.split("-").map(Number);return new Date(t,n-1,a)},Hm=(e,t)=>e.toDateString()===t.toDateString();function NM(e,t){let n=ap(e);if(Hm(n,t))return"Today";let a=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);if(Hm(n,a))return"Tomorrow";let r=(n.getTime()-new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime())/864e5;return r>0&&r<7?n.toLocaleDateString("en-GB",{weekday:"long"}):`${n.toLocaleDateString("en-GB",{weekday:"short"})} ${n.getDate()} `+n.toLocaleDateString("en-GB",{month:"short"})}function AM(e,t,n){if(!Hm(ap(t),n))return e[0];let a=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`;return e.find(r=>(r.end??r.start)>a)??e.at(-1)}function CM({event:e,id:t}){let n=e.end?`${e.start}\u2013${e.end}`:e.start,a=Xe({info:e.info,title:e.infoTitle??e.title,meta:e.place?`${n} \xB7 ${e.place}`:n,id:t});return a.has?(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)("li",{title:e.place,className:"hb-cal-event-open",onClick:a.open,children:[(0,pe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,pe.jsx)("span",{className:"hb-cal-event-title",children:e.title}),a.mark]}),(0,pe.jsx)(xa,{peek:a.peek})]}):(0,pe.jsxs)("li",{title:e.place,children:[(0,pe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,pe.jsx)("span",{className:"hb-cal-event-title",children:e.title})]})}function mS({date:e,title:t,events:n,week:a,ask:r}){let{fill:o}=(0,Dm.useContext)(ue),{chatActions:i}=(0,Dm.useContext)(J),l=new Date,s=ap(e),u=AM(n,e,l);return(0,pe.jsx)("div",{className:"hb-card hb-cal",children:(0,pe.jsxs)(Ho,{has:n.some(c=>c.info?.length),children:[(0,pe.jsxs)("div",{className:"hb-cal-date",children:[(0,pe.jsx)("span",{className:"hb-cal-weekday",children:s.toLocaleDateString("en-GB",{weekday:"long"})}),(0,pe.jsx)("span",{className:"hb-cal-day",children:s.getDate()}),(0,pe.jsx)("span",{className:"hb-cal-month",children:s.toLocaleDateString("en-GB",{month:"long",year:"numeric"})})]}),(0,pe.jsxs)("div",{className:"hb-cal-mid",children:[(0,pe.jsxs)("div",{className:"hb-cal-next-row",children:[t&&(0,pe.jsx)("span",{className:"hb-cal-title",children:t}),u&&(0,pe.jsxs)("span",{className:"hb-cal-next",children:[(0,pe.jsx)("span",{className:"hb-cal-next-when",children:NM(e,l)}),(0,pe.jsx)("span",{className:"hb-cal-next-time",children:u.end?`${u.start}\u2013${u.end}`:u.start}),(0,pe.jsx)("span",{className:"hb-cal-next-title",children:u.title})]}),r&&(0,pe.jsxs)("button",{type:"button",className:"hb-cal-ask",disabled:!i,onClick:i?()=>o(r):void 0,children:[(0,pe.jsx)(fe,{name:"spark",size:14})," Ask about it"]})]}),n.length?(0,pe.jsx)("ul",{className:"hb-cal-events",children:n.map((c,p)=>(0,pe.jsx)(CM,{event:c,id:`events.${p}`},p))}):(0,pe.jsx)("div",{className:"hb-cal-empty",children:"Nothing planned"})]}),a.length>0&&(0,pe.jsx)("ul",{className:"hb-cal-week","aria-label":"This week",children:a.map(c=>{let p=ap(c.date),d=[c.date===e?"is-selected":"",c.count>0?"has-events":""].filter(Boolean).join(" ");return(0,pe.jsxs)("li",{className:d,"aria-label":`${p.toLocaleDateString("en-GB",{weekday:"long",day:"numeric"})}: ${c.count} events`,children:[(0,pe.jsx)("span",{children:p.toLocaleDateString("en-GB",{weekday:"narrow"})}),(0,pe.jsx)("b",{children:p.getDate()}),(0,pe.jsx)("i",{"aria-hidden":"true"})]},c.date)})})]})})}var gS=new Set(["images","image","text","heading","table","chart","kpis","stat","list","link","button","actions","badge","callout","source","divider","row","section","calendar_add","person","quote","weather"]),rp=new Set(["row","section","grid","columns","tabs","heading","text","divider","badge","include"]);function $m(e){let{info:t,infoTitle:n}=e;return{...t&&{info:t},...n&&{infoTitle:n}}}var EM=6,MM=12,RM=60,Tu=0;function xS(){return Tu>0}function Um(e,t){return typeof e=="string"&&gS.has(e)?!1:(t.drop(`left out of details: ${e}`),!0)}function yS(e,t,n){if(!Array.isArray(e)){t.drop("details must be a list of blocks");return}let a=[];Tu++;try{e.forEach((r,o)=>{let i=t.at(o);r&&typeof r=="object"&&Um(r.type,i)||a.push(...n(r,i,0))})}finally{Tu--}for(let r of a)r.type==="section"&&(r.collapsed=!1);if(!a.length){t.drop("details have no block it can draw");return}return $(a,EM,t,"blocks")}function BM(e,t,n,a){if(e!=null){if(Tu>0){t.drop("details inside details are left out");return}return yS(e,t,a)}}function qe(e,t,n,a){if(!e||typeof e!="object"||e.info===void 0||e.info===null)return{};let r=BM(e.info,t.at("info"),n,a);if(!r)return{};let o=L(e.info_title,RM);return o?{info:r,infoTitle:o}:{info:r}}function vS(e,t,n,a,r){if(e==null)return;if(Tu>0){n.drop("details inside details are left out");return}if(typeof e!="object"||Array.isArray(e)){n.drop("point_info must map x labels to lists of blocks");return}let o=new Set(t.map(String)),i=[];for(let[s,u]of Object.entries(e)){let c=n.at(s);if(!o.has(s)){c.drop(`no such x label: ${s}`);continue}let p=yS(u,c,r);p&&i.push([s,p])}let l=$(i,MM,n,"labels");return l.length?Object.fromEntries(l):void 0}var OM=/^\d{4}-\d{2}-\d{2}$/;function wS(e){let t=E([e],40);if(!t)return;let n=/(?:T|^)(\d{1,2}):(\d{2})/.exec(t);return n?`${n[1].padStart(2,"0")}:${n[2]}`:void 0}var kS=e=>{let t=E([e],40)?.slice(0,10);return t&&OM.test(t)?t:void 0};function SS(e,t,n,a){let r=kS(e.date??e.day);if(!r)return t.drop("calendar needs date as YYYY-MM-DD");let o=[];(te([e.events,e.items])??[]).forEach((l,s)=>{let u=E([l?.title,l?.name],80),c=wS(l?.start??l?.time);if(!u||!c){t.at("events").at(s).drop("event needs a title and a start");return}o.push(_({title:u,start:c,end:wS(l?.end),place:E([l?.place,l?.location],60),...qe(l,t.at("events").at(s),n,a)}))});let i=[];return(te([e.week])??[]).forEach(l=>{let s=kS(l?.date);s&&i.push({date:s,count:Math.max(0,D(l?.count)??0)})}),_({type:"calendar",date:r,title:E([e.title],60),events:$(o.sort((l,s)=>l.start.localeCompare(s.start)),12,t,"events"),week:$(i,7,t,"week"),ask:E([e.ask],120)})}function TS(e){return null}var zM=/^(\d{4})-(\d{2})-(\d{2})$/,_M=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/,LM=160,DM=160,HM=600;function NS(e){if(typeof e!="string")return!1;let t=zM.exec(e)??_M.exec(e);if(!t)return!1;let[n,a,r,o=0,i=0]=t.slice(1).map(Number),l=new Date(Date.UTC(n,a-1,r,o,i));return l.getUTCFullYear()===n&&l.getUTCMonth()===a-1&&l.getUTCDate()===r&&o<24&&i<60}function AS(e,t){let n=Ve([e.title,e.name,e.summary],LM);if(!n)return t.drop("calendar_add needs a title");let a=E([e.start,e.starts,e.date],40);if(!NS(a))return t.drop("calendar_add start must be YYYY-MM-DD or YYYY-MM-DDTHH:MM, a real date");let r=E([e.end,e.ends],40);return r!==void 0&&!NS(r)?(t.at("end").drop("end must be YYYY-MM-DD or YYYY-MM-DDTHH:MM; left out"),r=void 0):r!==void 0&&$M(a,r)&&(t.at("end").drop("end is before start; left out"),r=void 0),_({type:"calendar_add",title:n,start:a,end:r,place:Ve([e.place,e.location],DM),note:Ve([e.note,e.description],HM)})}function $M(e,t){return e.length!==t.length?t.slice(0,10)<e.slice(0,10):t<e}var op=S(I(),1);var Ur=S(N(),1);function UM(e){let t=e.trim().split(/\s+/).filter(Boolean),n=Array.from(t[0]??"")[0]??"",a=t.length>1?Array.from(t[t.length-1])[0]:"";return(n+a).toLocaleUpperCase()}function CS({name:e,role:t,image:n,url:a}){let{remoteImages:r,openOutside:o}=(0,op.useContext)(cr),[i,l]=(0,op.useState)(!1);return(0,Ur.jsxs)("div",{className:"hb-person",children:[(0,Ur.jsx)("div",{className:"hb-person-photo","aria-hidden":"true",children:n&&r&&!i?(0,Ur.jsx)("img",{src:n,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(!0)}):UM(e)}),(0,Ur.jsxs)("div",{className:"hb-person-words",children:[(0,Ur.jsx)("div",{className:"hb-person-name",children:a&&o?(0,Ur.jsx)("a",{href:a,target:"_blank",rel:"noreferrer",children:e}):e}),t&&(0,Ur.jsx)("div",{className:"hb-person-role",children:t})]})]})}var IM=120,jM=160;function ES(e,t){let n=Ve([e.name],IM);return n?_({type:"person",name:n,role:E(Td([e.role,e.subtitle]),jM),image:ou(e.image??e.photo,t,"image"),url:ou(e.url,t,"url")}):t.drop("person needs a name")}var MS=S(I(),1);var yn=S(N(),1),ip=5;function YM(e){return`Rated ${Math.round(e*10)/10} of ${ip}`}function RS({text:e,source:t,author:n,rating:a,url:r}){let{openOutside:o}=(0,MS.useContext)(cr),i=r&&o?(0,yn.jsx)("a",{href:r,target:"_blank",rel:"noreferrer",children:t}):t;return(0,yn.jsxs)("figure",{className:"hb-quote",children:[(0,yn.jsx)("blockquote",{className:"hb-quote-text",children:`\u201C${e}\u201D`}),(0,yn.jsxs)("figcaption",{className:"hb-quote-by",children:[a!==void 0&&(0,yn.jsxs)("span",{className:"hb-quote-stars",role:"img","aria-label":YM(a),children:[(0,yn.jsx)("span",{className:"hb-quote-stars-fill",style:{width:`${a/ip*100}%`},"aria-hidden":"true",children:"\u2605".repeat(ip)}),(0,yn.jsx)("span",{"aria-hidden":"true",children:"\u2605".repeat(ip)})]}),(0,yn.jsx)("span",{children:n?(0,yn.jsxs)(yn.Fragment,{children:["\u2014 ",n," \xB7 ",i]}):(0,yn.jsxs)(yn.Fragment,{children:["\u2014 ",i]})})]})]})}var GM=600,XM=120,qM=120;function BS(e,t){let n=Ve(Td([e.text,e.quote]),GM);if(!n)return t.drop("quote needs text");let a=Ve([e.source],XM);if(!a)return t.drop("quote needs a source: the site or person it came from");let r=D(e.rating)??void 0;return e.rating!=null&&(r===void 0||r<0||r>5)&&(t.at("rating").drop("rating is 0 to 5; left out"),r=void 0),_({type:"quote",text:n,source:a,author:E([e.author],qM),rating:r,url:ou(e.url,t,"url")})}var fr=S(N(),1),KM={info:"info",tip:"spark",warn:"alert"};function OS({tone:e,title:t,text:n}){return(0,fr.jsxs)("div",{className:`hb-callout hb-callout-${e}`,children:[(0,fr.jsx)("span",{className:"hb-callout-icon",children:(0,fr.jsx)(fe,{name:KM[e],size:17,stroke:2.2})}),(0,fr.jsxs)("div",{className:"hb-callout-body",children:[t&&(0,fr.jsx)("div",{className:"hb-callout-title",children:(0,fr.jsx)(Z,{text:t})}),(0,fr.jsx)("div",{children:(0,fr.jsx)(Z,{text:n})})]})]})}var Im=S(I(),1);var zS=S(I(),1),R=S(N(),1),lp={medical:{day:["#d9f4ee","#c4e2f4"],night:["#12403f","#183a5c"]},meeting:{day:["#e4e7ff","#ccd6ff"],night:["#23285e","#2e2f72"]},call:{day:["#dcebff","#cbe3ff"],night:["#173a63","#1c4f7a"]},birthday:{day:["#ffe2ea","#ffd6bd"],night:["#5a2236","#6b3426"]},celebration:{day:["#ffe6f1","#e8daff"],night:["#4f2347","#3a2a6b"]},travel:{day:["#d8edff","#ffe6cc"],night:["#173a63","#5b3a24"]},meal:{day:["#ffecd8","#ffd9c4"],night:["#5a3320","#5a2a2a"]},fitness:{day:["#e0f6e3","#cdeef0"],night:["#164a35","#154548"]},card:{day:["#ece6ff","#fbe1ea"],night:["#34296b","#5a2440"]},bill:{day:["#efe9ff","#e2ecff"],night:["#2f2a66","#23366b"]},insurance:{day:["#dff2eb","#e6ecff"],night:["#144636","#263a66"]},delivery:{day:["#fff0d6","#f4e1c8"],night:["#4f3a18","#4a3423"]},school:{day:["#fff4cc","#e0eeff"],night:["#4d4314","#1f3b63"]},show:{day:["#f3dcff","#ffd8e8"],night:["#4a2268","#5c2242"]},general:{day:["#eef0f6","#e5e0f5"],night:["#2a2d3e","#332c4a"]}};function _S(e){let t=lp[e]??lp.general;return{"--ka":t.day[0],"--kb":t.day[1],"--kda":t.night[0],"--kdb":t.night[1]}}function LS({kind:e,size:t=120}){let n=(0,zS.useId)().replace(/[^a-zA-Z0-9]/g,""),a=r=>`url(#${n}${r})`;return(0,R.jsxs)("svg",{width:t,height:t,viewBox:"0 0 120 120","aria-hidden":"true",children:[(0,R.jsxs)("defs",{children:[(0,R.jsxs)("linearGradient",{id:`${n}a`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffffff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#dfe3ee"})]}),(0,R.jsxs)("linearGradient",{id:`${n}teal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#5fd3c4"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2a8fb0"})]}),(0,R.jsxs)("linearGradient",{id:`${n}metal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#f4f6fa"}),(0,R.jsx)("stop",{offset:".5",stopColor:"#b9c1cf"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#7f8898"})]}),(0,R.jsxs)("linearGradient",{id:`${n}navy`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#5a6ad8"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2f3a8f"})]}),(0,R.jsxs)("linearGradient",{id:`${n}pink`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffb6c8"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f07a9b"})]}),(0,R.jsxs)("linearGradient",{id:`${n}cream`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#fff6e6"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f6dcb8"})]}),(0,R.jsxs)("linearGradient",{id:`${n}gold`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffe08a"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f2a33a"})]}),(0,R.jsxs)("linearGradient",{id:`${n}sky`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#7cc4ff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#3f7de0"})]}),(0,R.jsxs)("linearGradient",{id:`${n}violet`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#b7a3ff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#6f5ae6"})]}),(0,R.jsxs)("linearGradient",{id:`${n}green`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#8be0a4"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2fae86"})]}),(0,R.jsxs)("linearGradient",{id:`${n}kraft`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#e9c592"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#c08a52"})]}),(0,R.jsxs)("linearGradient",{id:`${n}coral`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffb08a"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f0636b"})]})]}),(0,R.jsx)("ellipse",{cx:"60",cy:"108",rx:"34",ry:"5",fill:"rgba(40,30,60,.12)"}),VM(e,a)]})}function VM(e,t){switch(e){case"medical":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M36 18 C30 40 34 56 52 60 C70 56 74 40 68 18",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:"36",cy:"16",r:"5",fill:t("metal")}),(0,R.jsx)("circle",{cx:"68",cy:"16",r:"5",fill:t("metal")}),(0,R.jsx)("path",{d:"M52 60 C52 76 58 88 76 88",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:"84",cy:"86",r:"14",fill:t("metal")}),(0,R.jsx)("circle",{cx:"84",cy:"86",r:"8",fill:"#dfe6ef",stroke:"#9aa4b4",strokeWidth:"1.5"}),(0,R.jsx)("circle",{cx:"80",cy:"82",r:"2.5",fill:"#fff",opacity:".9"})]});case"meeting":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"46",y:"22",width:"28",height:"16",rx:"6",fill:"none",stroke:"#3a4594",strokeWidth:"5"}),(0,R.jsx)("rect",{x:"20",y:"34",width:"80",height:"58",rx:"12",fill:t("navy")}),(0,R.jsx)("rect",{x:"20",y:"34",width:"80",height:"22",rx:"12",fill:"#6c7ce6",opacity:".55"}),(0,R.jsx)("rect",{x:"53",y:"52",width:"14",height:"12",rx:"3",fill:t("gold")}),(0,R.jsx)("path",{d:"M26 40 h68",stroke:"#fff",strokeOpacity:".35",strokeWidth:"2",strokeLinecap:"round"})]});case"call":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"16",y:"36",width:"64",height:"48",rx:"12",fill:t("sky")}),(0,R.jsx)("path",{d:"M80 52 L104 38 V82 L80 68 Z",fill:"#2f63c4"}),(0,R.jsx)("circle",{cx:"34",cy:"50",r:"5",fill:"#fff",opacity:".85"}),(0,R.jsx)("path",{d:"M24 44 h22",stroke:"#fff",strokeOpacity:".4",strokeWidth:"2",strokeLinecap:"round"})]});case"birthday":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"26",y:"66",width:"68",height:"30",rx:"8",fill:t("pink")}),(0,R.jsx)("path",{d:"M26 72 q8 8 17 0 t17 0 t17 0 t17 0",fill:"#fff4f7"}),(0,R.jsx)("rect",{x:"36",y:"44",width:"48",height:"24",rx:"7",fill:t("cream")}),(0,R.jsx)("path",{d:"M36 50 q6 6 12 0 t12 0 t12 0 t12 0",fill:"#fff"}),[48,60,72].map(n=>(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:n-2.5,y:"28",width:"5",height:"16",rx:"2",fill:n===60?"#7cc4ff":"#b7a3ff"}),(0,R.jsx)("path",{d:`M${n} 18 q4 5 0 9 q-4 -4 0 -9`,fill:t("gold")})]},n)),(0,R.jsxs)("g",{transform:"translate(96 32)",children:[[0,72,144,216,288].map(n=>(0,R.jsx)("ellipse",{cx:"0",cy:"-7",rx:"4.5",ry:"7",fill:"#ff8fb0",transform:`rotate(${n})`},n)),(0,R.jsx)("circle",{r:"4",fill:t("gold")})]})]});case"celebration":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"24",y:"50",width:"72",height:"46",rx:"8",fill:t("violet")}),(0,R.jsx)("rect",{x:"20",y:"38",width:"80",height:"18",rx:"6",fill:"#9b86f5"}),(0,R.jsx)("rect",{x:"55",y:"38",width:"10",height:"58",fill:t("gold")}),(0,R.jsx)("path",{d:"M60 38 C44 18 30 30 46 38 Z M60 38 C76 18 90 30 74 38 Z",fill:t("gold")})]});case"travel":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M20 86 a14 14 0 0 1 22 -12 a18 18 0 0 1 34 4 a12 12 0 0 1 4 24 H26 a12 12 0 0 1 -6 -16 z",fill:"#ffffff",opacity:".95"}),(0,R.jsxs)("g",{transform:"rotate(-18 60 46)",children:[(0,R.jsx)("path",{d:"M14 50 C40 44 80 44 104 48 C110 50 110 54 104 56 C80 60 40 60 14 54 Z",fill:t("sky")}),(0,R.jsx)("path",{d:"M54 50 L40 24 L50 24 L74 50 Z M54 56 L44 76 L54 76 L72 56 Z",fill:"#2f63c4"}),(0,R.jsx)("path",{d:"M18 50 L10 38 L18 38 L28 50 Z",fill:"#2f63c4"}),[66,74,82,90].map(n=>(0,R.jsx)("circle",{cx:n,cy:"50",r:"2",fill:"#fff"},n))]})]});case"meal":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M28 50 h56 v26 a22 22 0 0 1 -22 22 h-12 a22 22 0 0 1 -22 -22 z",fill:t("coral")}),(0,R.jsx)("path",{d:"M84 56 a12 12 0 0 1 0 24",fill:"none",stroke:"#e5556a",strokeWidth:"6"}),(0,R.jsx)("ellipse",{cx:"56",cy:"50",rx:"28",ry:"5",fill:"#7a3b2a",opacity:".8"}),[44,56,68].map(n=>(0,R.jsx)("path",{d:`M${n} 40 q-6 -8 0 -14 q6 -6 0 -14`,fill:"none",stroke:"#c9b6d8",strokeWidth:"3",strokeLinecap:"round"},n))]});case"fitness":return(0,R.jsxs)("g",{transform:"rotate(-20 60 60)",children:[(0,R.jsx)("rect",{x:"34",y:"56",width:"52",height:"8",rx:"4",fill:t("metal")}),(0,R.jsx)("rect",{x:"18",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,R.jsx)("rect",{x:"86",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,R.jsx)("rect",{x:"10",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"}),(0,R.jsx)("rect",{x:"100",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"})]});case"card":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M58 16 h36 v70 l-6 -4 l-6 4 l-6 -4 l-6 4 l-6 -4 l-6 4 z",fill:"#fff",stroke:"#e3dcf2"}),[30,40,50].map(n=>(0,R.jsx)("path",{d:`M64 ${n} h24`,stroke:"#c9c1e0",strokeWidth:"3",strokeLinecap:"round"},n)),(0,R.jsxs)("g",{transform:"rotate(-12 50 70)",children:[(0,R.jsx)("rect",{x:"12",y:"50",width:"78",height:"48",rx:"9",fill:t("violet")}),(0,R.jsx)("rect",{x:"12",y:"62",width:"78",height:"9",fill:"#4a3bb0",opacity:".7"}),(0,R.jsx)("rect",{x:"22",y:"78",width:"16",height:"11",rx:"2.5",fill:t("gold")}),(0,R.jsx)("path",{d:"M56 86 h24",stroke:"#fff",strokeOpacity:".7",strokeWidth:"3",strokeLinecap:"round"})]})]});case"bill":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M30 14 h60 v84 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 z",fill:"#fff",stroke:"#dfe3f0"}),(0,R.jsx)("circle",{cx:"60",cy:"40",r:"15",fill:t("violet")}),(0,R.jsx)("path",{d:"M60 30 v20 M65 35.5 c0 -2.5 -2.2 -3.5 -5 -3.5 c-3 0 -5 1.5 -5 3.8 c0 5.7 10 2.7 10 8.4 c0 2.4 -2.2 3.8 -5 3.8 c-2.8 0 -5 -1.1 -5 -3.6",fill:"none",stroke:"#fff",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"}),[64,72,80].map((n,a)=>(0,R.jsx)("path",{d:`M40 ${n} h${a===2?22:40}`,stroke:"#cfd4e6",strokeWidth:"3",strokeLinecap:"round"},n))]});case"insurance":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 14 L94 26 V54 C94 78 78 94 60 102 C42 94 26 78 26 54 V26 Z",fill:t("green")}),(0,R.jsx)("path",{d:"M60 22 L86 31 V54 C86 73 74 86 60 93 Z",fill:"#fff",opacity:".18"}),(0,R.jsx)("path",{d:"M44 58 L56 70 L78 46",fill:"none",stroke:"#fff",strokeWidth:"7",strokeLinecap:"round",strokeLinejoin:"round"})]});case"delivery":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 18 L100 36 V82 L60 100 L20 82 V36 Z",fill:t("kraft")}),(0,R.jsx)("path",{d:"M20 36 L60 54 L100 36",fill:"none",stroke:"#a86f3a",strokeWidth:"2"}),(0,R.jsx)("path",{d:"M60 54 V100",stroke:"#a86f3a",strokeWidth:"2"}),(0,R.jsx)("path",{d:"M40 27 L80 45 V60 L72 56 V49 L33 31 Z",fill:"#f6e2bf"})]});case"school":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 24 L108 44 L60 64 L12 44 Z",fill:t("navy")}),(0,R.jsx)("path",{d:"M32 54 V76 C32 84 88 84 88 76 V54 L60 66 Z",fill:"#3a4594"}),(0,R.jsx)("path",{d:"M100 47 V74",stroke:t("gold"),strokeWidth:"3"}),(0,R.jsx)("circle",{cx:"100",cy:"78",r:"5",fill:t("gold")})]});case"show":return(0,R.jsxs)("g",{transform:"rotate(-10 60 60)",children:[(0,R.jsx)("path",{d:"M14 36 h92 v14 a10 10 0 0 0 0 20 v14 h-92 v-14 a10 10 0 0 0 0 -20 z",fill:t("coral")}),(0,R.jsx)("path",{d:"M78 38 v44",stroke:"#fff",strokeOpacity:".7",strokeWidth:"2.5",strokeDasharray:"4 5"}),(0,R.jsx)("path",{d:"M30 52 h36 M30 64 h24",stroke:"#fff",strokeOpacity:".85",strokeWidth:"4",strokeLinecap:"round"}),(0,R.jsx)("path",{d:"M92 52 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1 z",fill:t("gold")})]});default:return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"22",y:"24",width:"76",height:"74",rx:"14",fill:"#fff",stroke:"#e1e4ef"}),(0,R.jsx)("path",{d:"M22 38 a14 14 0 0 1 14 -14 h48 a14 14 0 0 1 14 14 v8 h-76 z",fill:t("coral")}),(0,R.jsx)("rect",{x:"38",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),(0,R.jsx)("rect",{x:"76",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),[0,1,2].map(n=>[0,1,2,3].map(a=>(0,R.jsx)("rect",{x:34+a*14,y:56+n*12,width:"8",height:"6",rx:"2",fill:n===1&&a===2?"#f0636b":"#d8dceb"},`${n}${a}`)))]})}}var We=S(N(),1),FM=e=>{let[t,n,a]=e.split("-").map(Number);return new Date(t,n-1,a)};function ZM({item:e,compact:t,id:n}){let{fill:a}=(0,Im.useContext)(ue),{chatActions:r}=(0,Im.useContext)(J),o=Xe({info:e.info,title:e.infoTitle??e.title,meta:e.time??e.amount,id:n}),i=FM(e.date),l=(0,We.jsxs)("button",{type:"button",className:"hb-up-card",style:_S(e.kind),disabled:!r,onClick:r?()=>a(e.ask??`Tell me about ${e.title}`):void 0,children:[(0,We.jsxs)("span",{className:"hb-up-top",children:[(0,We.jsxs)("span",{children:[(0,We.jsxs)("span",{className:"hb-up-weekday",children:[i.toLocaleDateString("en-GB",{weekday:"short"}),e.source&&(0,We.jsx)("span",{className:"hb-up-source",title:e.source==="mail"?"From mail":"From calendar",children:(0,We.jsx)(fe,{name:e.source==="mail"?"mail":"cal",size:11,stroke:2.4})})]}),(0,We.jsx)("span",{className:"hb-up-day",children:i.getDate()})]}),(0,We.jsx)(LS,{kind:e.kind,size:t?36:56})]}),(0,We.jsx)("span",{className:"hb-up-title",children:e.title}),e.state&&e.stateText&&(0,We.jsx)("span",{className:`hb-up-state hb-up-state-${e.state}`,children:e.stateText}),(e.time||e.amount)&&(0,We.jsx)("span",{className:"hb-up-meta",children:e.time??e.amount})]});return o.has?(0,We.jsxs)(We.Fragment,{children:[(0,We.jsxs)("div",{className:"hb-up-cell",children:[l,o.mark]}),(0,We.jsx)(xa,{peek:o.peek})]}):l}function DS({title:e,items:t,compact:n}){return(0,We.jsxs)("div",{className:"hb-up",children:[e&&(0,We.jsx)("div",{className:"hb-up-heading",children:e}),(0,We.jsx)(Ho,{has:t.some(a=>a.info?.length),inline:n,children:(0,We.jsx)("div",{className:n?"hb-up-row hb-up-compact":"hb-up-row",children:t.map((a,r)=>(0,We.jsx)(ZM,{item:a,compact:n,id:`items.${r}`},r))})})]})}var QM=["overdue","today","soon"],WM={flight:"travel",trip:"travel",train:"travel",appointment:"medical",dentist:"medical",doctor:"medical",order:"delivery",package:"delivery",parcel:"delivery",shopping:"delivery",payment:"bill",invoice:"bill",dinner:"meal",lunch:"meal",brunch:"meal",gym:"fitness",workout:"fitness",run:"fitness",wedding:"celebration",party:"celebration",concert:"show",event:"show",class:"school"};function PM(e){let t=E([e],30)?.toLowerCase()??"";return t in lp?t:WM[t]??"general"}function HS(e,t,n,a){let r=[];return(te([e.items,e.events])??[]).forEach((o,i)=>{let l=E([o?.date],40)?.slice(0,10),s=E([o?.title,o?.name],80);if(!l||!/^\d{4}-\d{2}-\d{2}$/.test(l)||!s){t.at("items").at(i).drop("item needs a date and a title");return}let u=o?.source==="mail"||o?.source==="calendar"?o.source:void 0,c=QM.includes(o?.state)?o.state:void 0;r.push(_({date:l,title:s,kind:PM(o?.kind),time:E([o?.time],20),amount:_r([o?.amount],20),source:u,ask:E([o?.ask],160),state:c,stateText:c?E([o?.stateText],40):void 0,...qe(o,t.at("items").at(i),n,a)}))}),r.length?_({type:"upnext",title:E([e.title],60),items:$(r,12,t,"items"),compact:e.compact===!0?!0:void 0}):t.drop("upnext has no item with a date and a title")}var Ci=S(N(),1),jm=e=>`${Math.round(e)}\xB0`;function $S({temp:e,place:t,condition:n,high:a,low:r}){let o=[a!==void 0?`High ${jm(a)}`:null,r!==void 0?`${jm(r)} tonight`:null].filter(Boolean).join(" \xB7 ");return(0,Ci.jsxs)("div",{className:"hb-card hb-weather",children:[(0,Ci.jsx)("span",{className:"hb-weather-temp",children:jm(e)}),(0,Ci.jsxs)("span",{className:"hb-weather-text",children:[(0,Ci.jsx)("span",{className:"hb-weather-where",children:n?`${n} in ${t}`:t}),o&&(0,Ci.jsx)("span",{className:"hb-weather-range",children:o})]})]})}function US(e,t){let n=D(e.temp),a=E([e.place,e.city],80);return n===null||!a?(t.drop("weather needs a temp and a place"),null):_({type:"weather",temp:n,place:a,condition:E([e.condition,e.sky],40),high:D(e.high)??void 0,low:D(e.low)??void 0})}var ka=S(I(),1);var Ot=S(N(),1);function JM(e){return typeof e.value=="number"&&!e.unit&&Number.isInteger(e.value)&&e.value>=1800&&e.value<=2100}var e8=/^[$₹€£¥]$/;function IS(e,{full:t=!1}={}){if(e.value===null)return"no data";if(typeof e.value=="string")return e.value;if(JM(e))return String(e.value);let n=!t&&Math.abs(e.value)>=du;if(n&&e.unit&&e8.test(e.unit))return C(e.value,e.unit);let a=or(e.value,e.unit);if(a!==null)return a;let r=n?C(e.value):dt(e.value,{digits:Math.abs(e.value)>=1e3?0:1});return e.unit==="%"||e.unit?.startsWith("/")?`${r}${e.unit}`:e.unit?`${r} ${e.unit}`:r}function ql({item:e,trendColour:t,mark:n,onTap:a}){let r=IS(e),o=IS(e,{full:!0}),i=Cd(e.change,e.change_unit),l=typeof e.value=="string",s=e.value===null,u=["hb-kpi-value",l?"hb-kpi-value-text":"",s?"hb-kpi-value-empty":""].filter(Boolean).join(" ");return(0,Ot.jsxs)("div",{className:n?"hb-card hb-kpi hb-kpi-info":"hb-card hb-kpi",onClick:a,children:[(0,Ot.jsx)("div",{className:"hb-kpi-label",children:e.label}),(0,Ot.jsx)("div",{className:u,title:o!==r?o:void 0,children:r}),i&&(0,Ot.jsx)("div",{className:n8(e),children:i}),e.trend&&(0,Ot.jsx)(a8,{values:e.trend,colour:t}),n]})}function t8({item:e,trendColour:t,id:n}){let a=Xe({info:e.info,title:e.infoTitle??e.label,id:n});return a.has?(0,Ot.jsxs)(Ot.Fragment,{children:[(0,Ot.jsx)(ql,{item:e,trendColour:t,mark:a.mark,onTap:a.open}),(0,Ot.jsx)(xa,{peek:a.peek})]}):(0,Ot.jsx)(ql,{item:e,trendColour:t})}function GS({items:e}){let t=e.filter(n=>n.trend).length>=2;return(0,Ot.jsx)(Ho,{has:e.some(n=>n.info?.length),children:(0,Ot.jsx)("div",{className:"hb-kpis",children:e.map((n,a)=>(0,Ot.jsx)(t8,{item:n,trendColour:t?oe(a):void 0,id:`items.${a}`},a))})})}function n8(e){let t=e.change??0;return`hb-kpi-change ${t>0?"hb-kpi-up":t<0?"hb-kpi-down":"hb-kpi-flat"}${e.invert_tone?" hb-kpi-invert":""}`}var XS=120,Ym=28,jS=2;function a8({values:e,colour:t}){return(0,Ot.jsx)("svg",{className:"hb-kpi-spark",viewBox:`0 0 ${XS} ${Ym}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,Ot.jsx)("path",{d:r8(e),style:t?{stroke:t}:void 0})})}function r8(e){let t=e.filter(u=>u!==null);if(!t.length)return"";let n=Math.min(...t),a=Math.max(...t),r=Ym-2*jS,o=u=>a===n?Ym/2:jS+(1-(u-n)/(a-n))*r,i=u=>u/(e.length-1)*XS,l="",s=!1;return e.forEach((u,c)=>{if(u===null){s=!1;return}l+=`${s?"L":"M"}${YS(i(c))} ${YS(o(u))}`,s=!0}),l}function YS(e){return Math.round(e*10)/10}var Gm=S(I(),1);var qt=S(N(),1);function o8({item:e,index:t}){let{externalResources:n}=(0,Gm.useContext)(J),a=e.url&&n?(0,qt.jsx)("a",{href:e.url,target:"_blank",rel:"noreferrer",children:e.label}):(0,qt.jsxs)("span",{children:[e.label,e.url&&!n?" (link unavailable)":""]});return(0,qt.jsxs)("li",{className:"hb-source-row",children:[(0,qt.jsx)("span",{className:"hb-source-n","aria-hidden":"true",children:t+1}),a,e.kind&&(0,qt.jsx)("span",{className:`hb-source-kind hb-source-kind-${e.kind}`,children:e.kind}),e.accessed&&(0,qt.jsxs)("span",{className:"hb-source-accessed",children:["accessed ",e.accessed]}),e.note&&(0,qt.jsx)("span",{className:"hb-source-note",children:e.note})]})}function Kl({text:e,url:t,title:n,items:a}){let{externalResources:r}=(0,Gm.useContext)(J);return a?.length?(0,qt.jsxs)("div",{className:"hb-source hb-source-list",children:[n&&(0,qt.jsx)("div",{className:"hb-source-head",children:n}),(0,qt.jsx)("ol",{className:"hb-source-rows",children:a.map((o,i)=>(0,qt.jsx)(o8,{item:o,index:i},`${o.label}-${i}`))})]}):e?t?r?(0,qt.jsx)("div",{className:"hb-source",children:(0,qt.jsx)("a",{href:t,target:"_blank",rel:"noreferrer",children:e})}):(0,qt.jsxs)("div",{className:"hb-source",children:[e," (link unavailable)"]}):(0,qt.jsx)("div",{className:"hb-source",children:e}):null}var oT=S(I(),1);var zt=S(I(),1);function Ei(e){return!e||e==="\u2013"}function Ir(e){let t=e.replace(/,/g,"").replace(/^−/,"-"),n=/^([-+]?)[^\d\-+]{0,3}([-+]?\d+(?:\.\d+)?)/.exec(t);if(!n)return null;let a=Number(n[2]);return n[1]==="-"?-a:a}function qS(e,t){let n=e.map((r,o)=>o);if(!t)return n;let a=t.direction==="up"?1:-1;return n.sort((r,o)=>{let i=e[r][t.column]??"",l=e[o][t.column]??"";return Ei(i)||Ei(l)?i8(i,l):a*l8(i,l)})}function i8(e,t){let n=Ei(e),a=Ei(t);return n&&a?0:n?1:-1}function l8(e,t){let n=Ir(e),a=Ir(t);return n!==null&&a!==null?n-a:e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}function KS(e,t){return!e||e.column!==t?{column:t,direction:"up"}:e.direction==="up"?{column:t,direction:"down"}:null}function sp(e,t){let n=e.map(a=>a[t]??"").filter(a=>!Ei(a));return n.length>0&&n.every(a=>Ir(a)!==null)}function up(e,t="text"){return(t==="text"||t==="link")&&e.length>28}function wa(e,t){return e?e.value===void 0?e.text:t.kind==="currency"?or(e.value,t.unit)??dt(e.value):t.kind==="percent"?Ed(e.value):t.kind==="number"||t.kind==="bar"?dt(e.value):e.text:"\u2013"}function VS(e,t){if(!sp(e,t)||!e.some(o=>/^[-+−]/.test(o[t]??"")))return!1;let n=e.map(o=>(o[t]??"").trim()).filter(o=>!Ei(o)),a=n.every(o=>o.endsWith("%")),r=n.every(o=>/^[-+−]/.test(o)||Ir(o)===0);return a||r}function FS(e){let t=Ir(e);return t===null||t===0?null:t>0?"up":"down"}function ZS(e,t){let n=t>0?Math.abs(e)/t*50:0;return{left:e<0?50-n:50,width:n}}var s8=/^([-+−]?)([$₹€£¥]?)(\d{1,3}(?:,\d{2,3})+|\d+)(\.\d+)?$/;function QS(e){let t=s8.exec(e.trim());if(!t)return null;let[,n,a,r,o=""]=t;if(!a&&!r.includes(","))return null;let i=Number(r.replace(/,/g,"")+o);if(i<du)return null;let l=n==="-"||n==="\u2212"?-i:i,s=a||void 0,u=n==="+"?"+":"";return{short:u+C(l,s),full:u+C(l,s,{full:!0})}}function u8(e,t){let n=[];for(let a of t){let r=e.cells[a.id];r&&(n.push(r.text,wa(r,a)),r.value!==void 0&&n.push(String(r.value)))}for(let a of e.sources)n.push(a.label);return n.filter(Boolean).join(" ")}function WS(e,t,n){let a=n.trim().toLowerCase();return a?u8(e,t).toLowerCase().includes(a):!0}function br(e,t){return JSON.stringify([t.map(n=>{let a=e.cells[n.id];return a?[n.id,a.text,a.value??null,a.url??null]:null}),e.sources.map(n=>[n.label,n.url??null])])}function PS(e,t,n){if(!n.length)return n;let a=new Set(e.map(r=>br(r,t)));return n.filter(r=>a.has(r))}function Xm(e,t,n){let a=new Set(n);return e.filter(r=>a.has(br(r,t)))}function c8(e,t){let n=e.sources.map(o=>o.label).join(", "),a=t.some(o=>o.kind==="sources"),r=t.map(o=>o.kind==="sources"?n||wa(void 0,o):wa(e.cells[o.id],o));return!a&&n&&r.push(`[${n}]`),r.join(" | ")}function JS(e,t,n,a){let r=Xm(n,t,a);return[`${e?`${e}:`:"Table:"}`,t.map(o=>o.label).join(" | "),...r.map(o=>c8(o,t))].join(`
`)}var d8=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function mr(e,t){return e>>>t|e<<32-t}function p8(e){let t=new TextEncoder().encode(e),n=new Uint8Array(Math.ceil((t.length+9)/64)*64);n.set(t),n[t.length]=128;let a=new DataView(n.buffer),r=t.length*8;a.setUint32(n.length-8,Math.floor(r/4294967296)),a.setUint32(n.length-4,r>>>0);let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),i=new Uint32Array(64);for(let l=0;l<n.length;l+=64){for(let v=0;v<16;v++)i[v]=a.getUint32(l+v*4);for(let v=16;v<64;v++){let g=i[v-15],m=i[v-2],b=mr(g,7)^mr(g,18)^g>>>3,y=mr(m,17)^mr(m,19)^m>>>10;i[v]=i[v-16]+b+i[v-7]+y>>>0}let s=o[0],u=o[1],c=o[2],p=o[3],d=o[4],h=o[5],f=o[6],x=o[7];for(let v=0;v<64;v++){let g=mr(d,6)^mr(d,11)^mr(d,25),m=d&h^~d&f,b=x+g+m+d8[v]+i[v]>>>0,y=mr(s,2)^mr(s,13)^mr(s,22),w=s&u^s&c^u&c,k=y+w>>>0;x=f,f=h,h=d,d=p+b>>>0,p=c,c=u,u=s,s=b+k>>>0}o[0]=o[0]+s>>>0,o[1]=o[1]+u>>>0,o[2]=o[2]+c>>>0,o[3]=o[3]+p>>>0,o[4]=o[4]+d>>>0,o[5]=o[5]+h>>>0,o[6]=o[6]+f>>>0,o[7]=o[7]+x>>>0}return Array.from(o,l=>l.toString(16).padStart(8,"0")).join("")}function eT(e){let t=["genui-sent-rows-v1",e.caption??null,e.columns.map(n=>[n.id,n.label,n.kind,n.align??null,n.tone??null,n.max??null,n.unit??null]),e.rows.map(n=>[e.columns.map(a=>{let r=n.cells[a.id];return r?[r.text,r.value??null,r.url??null,r.tone??null]:null}),n.sources.map(a=>[a.label,a.url??null])]),e.filterable,e.interactive,e.page,e.aggregates.map(n=>[n.column,n.op,n.label])];return`sha256:${p8(JSON.stringify(t))}`}function tT(e,t){if(!e.interactive||e.rows.length>30||t.length===0)return null;let n=new Set(t),a=[];return e.rows.forEach((r,o)=>{n.has(br(r,e.columns))&&a.push(o)}),a.length===0?null:{kind:"sentRows",version:1,table:eT(e),rows:a}}function nT(e,t){if(!t.interactive||t.rows.length>30||e===null||typeof e!="object"||Array.isArray(e))return null;let n=e;if(Object.keys(n).length!==4||!Object.hasOwn(n,"kind")||!Object.hasOwn(n,"version")||!Object.hasOwn(n,"table")||!Object.hasOwn(n,"rows")||n.kind!=="sentRows"||n.version!==1||typeof n.table!="string"||!/^sha256:[0-9a-f]{64}$/.test(n.table)||n.table!==eT(t)||!Array.isArray(n.rows)||n.rows.length===0||n.rows.length>t.rows.length)return null;let a=[],r=-1;for(let l of n.rows){if(typeof l!="number"||!Number.isInteger(l)||l<0||l>=t.rows.length||l<=r)return null;a.push(l),r=l}let o=new Set(a.map(l=>br(t.rows[l],t.columns))),i=new Set(a);for(let l=0;l<t.rows.length;l++)if(o.has(br(t.rows[l],t.columns))!==i.has(l))return null;return{kind:"sentRows",version:1,table:n.table,rows:a}}var K=S(N(),1),cp=10;function h8(e,t){let n=e.map(a=>a.cells[t.column]?.value).filter(a=>a!==void 0);return t.op==="count"?n.length:n.length?t.op==="sum"?n.reduce((a,r)=>a+r,0):t.op==="avg"?n.reduce((a,r)=>a+r,0)/n.length:t.op==="min"?Math.min(...n):Math.max(...n):null}function f8(e){return{sum:"Total",avg:"Average",min:"Lowest",max:"Highest",count:"Count"}[e]}function b8(e){return e?"Send":"Select"}function aT(e){let{caption:t,columns:n,rows:a,filterable:r,page:o,aggregates:i,interactive:l,path:s}=e,u=(0,zt.useContext)(yi),c=(0,zt.useContext)(Lr),p=u!==null&&l&&typeof s=="string"&&s.length>0?s:null,d=(0,zt.useSyncExternalStore)(u?.subscribe??w2,()=>p!==null&&u!==null?u.getRecord(p):null,()=>null),h=p!==null?nT(d??c?.read(p),e):null,f=new Set(h?.rows??[]),[x,v]=(0,zt.useState)(""),[g,m]=(0,zt.useState)(o),[b,y]=(0,zt.useState)([]),[w,k]=(0,zt.useState)(null),T=(0,zt.useRef)(0),{send:O}=(0,zt.useContext)(ue),{chatActions:M}=(0,zt.useContext)(J),B=PS(a,n,b);B.length!==b.length&&y(B);let U=r||l,H=(0,zt.useMemo)(()=>U?a.filter(he=>WS(he,n,x)):a,[a,n,x,U]),A=Math.max(1,Math.ceil(H.length/cp)),Y=Math.min(g,A),xe=H.slice((Y-1)*cp,Y*cp),Ie=(0,zt.useMemo)(()=>{let he=new Map,Ca=new Map;for(let kn of a){let Dn=br(kn,n),Sn=he.get(Dn)??0;he.set(Dn,Sn+1),Ca.set(kn,`${Dn}#${Sn}`)}return Ca},[a,n]),j=Xm(a,n,b),F=JS(t,n,a,b),Ft=n.length+(l?1:0),ja=a.some(he=>he.info?.length);return(0,K.jsxs)("div",{className:`hb-card hb-table-card hb-table hb-table-structured${l?" hb-table-interactive":""}`,children:[(0,K.jsx)("div",{className:"hb-table-x",children:(0,K.jsxs)("table",{className:"hb-table-grid",children:[t&&(0,K.jsx)("caption",{className:"hb-table-caption",children:t}),(0,K.jsx)("thead",{children:(0,K.jsxs)("tr",{children:[l&&(0,K.jsx)("th",{className:"hb-pick",scope:"col","aria-label":"Select"}),n.map((he,Ca)=>(0,K.jsx)("th",{scope:"col",className:rT(he.align,ja&&Ca===0),children:he.label},he.id))]})}),(0,K.jsxs)("tbody",{children:[xe.map((he,Ca)=>{let kn=br(he,n),Dn=n[0]?wa(he.cells[n[0].id],n[0]):"";return(0,K.jsx)(m8,{row:he,rows:a,columns:n,id:`rows.${a.indexOf(he)}`,first:Dn,span:Ft,sticky:ja,previouslySent:f.has(a.indexOf(he)),pick:l?{checked:b.includes(kn),onChange:()=>y(Sn=>Sn.includes(kn)?Sn.filter($p=>$p!==kn):[...Sn,kn]),label:`Select row ${Dn||`#${(Y-1)*cp+Ca+1}`}`}:null},Ie.get(he)??br(he,n))}),!xe.length&&(0,K.jsx)("tr",{children:(0,K.jsx)("td",{colSpan:Ft,className:"hb-table-empty-cell",children:U&&x.trim()?`Nothing matches \u201C${x.trim()}\u201D.`:"No rows match."})})]}),i.length>0&&(0,K.jsx)("tfoot",{children:(0,K.jsxs)("tr",{children:[l&&(0,K.jsx)("td",{className:"hb-pick"}),n.map((he,Ca)=>{let kn=i.find(Sn=>Sn.column===he.id);if(!kn)return(0,K.jsx)("td",{},he.id);let Dn=h8(H,kn);return(0,K.jsxs)("td",{children:[(0,K.jsx)("span",{className:"hb-table-aggregate-label",children:Ca===0?kn.label:f8(kn.op)}),Dn!==null?` ${dt(Dn)}`:` ${wa(void 0,he)}`]},he.id)})]})})]})}),(U||A>1||l)&&(0,K.jsxs)("div",{className:"hb-table-tools",children:[U&&(0,K.jsx)("input",{type:"search",value:x,placeholder:"Filter rows","aria-label":"Filter rows",onChange:he=>{v(he.target.value),m(1)}}),l&&(0,K.jsxs)("button",{type:"button",className:"hb-pill hb-table-send",title:M?j.length?F:"Tick a row, then send it":"No chat here.","aria-label":j.length?`Send ${j.length} selected ${j.length===1?"row":"rows"} to the chat`:"Select a row to send to the chat",disabled:!M||!j.length,onClick:async()=>{if(!M||!j.length)return;let he=p!==null?tT(e,b):null,Ca=u!==null&&p!==null&&he!==null?u.begin(p,he):null,kn=++T.current;k({text:F,where:"pending"});let Dn="unknown";try{let Sn=await O(F,{force:!0});typeof Sn=="string"&&Object.prototype.hasOwnProperty.call(La,Sn)&&(Dn=Sn)}catch{}u!==null&&Ca!==null&&u.finish(Ca,Dn,c!==null?(Sn,$p)=>{c.edit(Sn,$p)}:void 0),kn===T.current&&k({text:F,where:Dn})},children:[(0,K.jsx)(fe,{name:"spark",size:14,stroke:2.2}),(0,K.jsx)("span",{className:"hb-pill-label",children:b8(j.length)})]}),A>1&&(0,K.jsxs)("div",{className:"hb-table-pages",children:[(0,K.jsx)("button",{type:"button",disabled:Y===1,onClick:()=>m(Math.max(1,Y-1)),"aria-label":"Previous page",children:"\u2039"}),(0,K.jsxs)("span",{children:["Page ",Y," of ",A]}),(0,K.jsx)("button",{type:"button",disabled:Y===A,onClick:()=>m(Math.min(A,Y+1)),"aria-label":"Next page",children:"\u203A"})]})]}),l&&(0,K.jsx)("div",{className:"hb-table-status",role:"status","aria-live":"polite",children:M?w&&w.text===F?w.where==="pending"?"Pending\u2026":La[w.where]:"":"Sending unavailable in this view."})]})}function rT(e,t,n=!1){let a=[e?`hb-align-${e}`:"",t?"hb-table-sticky-first":"",n?"hb-wrap":""].filter(Boolean);return a.length?a.join(" "):void 0}function m8({row:e,rows:t,columns:n,id:a,first:r,span:o,sticky:i,pick:l,previouslySent:s}){let{externalResources:u}=(0,zt.useContext)(J),c=Xe({info:e.info,title:e.infoTitle??r,id:a}),p=d=>{d.target.closest("a, button, input, .hb-pick")||c.open()};return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("tr",{className:c.has?"hb-table-row-open":void 0,onClick:c.has?p:void 0,children:[l&&(0,K.jsx)("td",{className:"hb-pick",children:(0,K.jsx)("input",{type:"checkbox",checked:l.checked,onChange:l.onChange,"aria-label":l.label})}),n.map((d,h)=>(0,K.jsxs)("td",{className:rT(d.align,i&&h===0,up(e.cells[d.id]?.text??"",d.kind)),children:[d.kind==="sources"?(0,K.jsx)("span",{className:"hb-table-sources",children:e.sources.length?e.sources.map((f,x)=>u&&f.url?(0,K.jsx)("a",{href:f.url,target:"_blank",rel:"noreferrer",children:f.label},x):(0,K.jsx)("span",{children:f.label},x)):(0,K.jsx)("span",{className:"hb-table-empty",children:wa(void 0,d)})}):d.kind==="bar"?(0,K.jsxs)("span",{className:"hb-table-bar",children:[(0,K.jsx)("span",{className:"hb-table-bar-fill",style:{width:`${Math.min(100,Math.max(0,(e.cells[d.id]?.value??0)/(d.max??Math.max(1,...t.map(f=>f.cells[d.id]?.value??0)))*100))}%`}}),(0,K.jsx)("span",{className:"hb-table-bar-value",children:wa(e.cells[d.id],d)})]}):d.kind==="badge"?(0,K.jsx)("span",{className:`hb-chip hb-chip-${e.cells[d.id]?.tone??d.tone??"plain"}`,children:wa(e.cells[d.id],d)}):d.kind==="link"&&u&&e.cells[d.id]?.url?(0,K.jsx)("a",{href:e.cells[d.id].url,target:"_blank",rel:"noreferrer",children:wa(e.cells[d.id],d)}):(0,K.jsx)("span",{children:wa(e.cells[d.id],d)}),h===0&&s&&(0,K.jsx)("span",{className:"hb-chip hb-chip-good hb-table-previously-sent",role:"img","aria-label":`Previously sent row ${r||`#${t.indexOf(e)+1}`}`,title:"Previously sent",children:" \u2713 Sent"}),h===0&&e.sources.length>0&&d.kind!=="sources"&&(0,K.jsx)("span",{className:"hb-table-source-hint","aria-label":`Sources: ${e.sources.map(f=>f.label).join(", ")}`,children:"\u2022"}),h===0&&c.mark]},d.id))]}),c.peek&&(0,K.jsx)("tr",{className:"hb-info-peek-row",children:(0,K.jsx)("td",{colSpan:o,children:c.peek})})]})}var $e=S(N(),1),g8=3;function dp(e){if("structured"in e&&e.structured)return(0,$e.jsx)(aT,{...e});let{columns:t,rows:n,highlight:a,caption:r}=e,[o,i]=(0,oT.useState)(null),l=qS(n,o),s=a&&"row"in a?a.row:-1,u=a&&"column"in a?a.column:-1,c=t.map((v,g)=>sp(n,g)),p=t.map((v,g)=>VS(n,g)),d=t.map((v,g)=>p[g]?y8(n,g):0),h=n.length>=g8,f=t.every(v=>!v.trim()),x=(v,g,m="")=>[c[v]?"hb-num":"",v===0?"hb-first":"",v===u?"hb-best-col":"",up(g)?"hb-wrap":"",m].filter(Boolean).join(" ");return(0,$e.jsxs)("div",{className:"hb-card hb-table-card",children:[r&&(0,$e.jsx)("div",{className:"hb-chart-title hb-table-caption",children:(0,$e.jsx)(Z,{text:r})}),(0,$e.jsx)("div",{className:"hb-table-scroll",children:(0,$e.jsxs)("table",{className:t.length>=3?"hb-table hb-table-wide":"hb-table",children:[!f&&(0,$e.jsx)("thead",{children:(0,$e.jsx)("tr",{children:t.map((v,g)=>(0,$e.jsx)("th",{"aria-sort":w8(o,g),className:x(g,v,o?.column===g?"hb-sorted":""),children:(0,$e.jsxs)("button",{type:"button",onClick:()=>i(KS(o,g)),children:[(0,$e.jsx)("span",{children:v}),(0,$e.jsx)("span",{className:"hb-sort","aria-hidden":"true",children:v8(o,g)}),g===u&&(0,$e.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]})},g))})}),(0,$e.jsxs)("tbody",{children:[!n.length&&(0,$e.jsx)("tr",{children:(0,$e.jsx)("td",{className:"hb-table-empty",colSpan:t.length,children:"No rows to show."})}),l.map(v=>(0,$e.jsx)("tr",{className:v===s?"hb-best":void 0,children:n[v].map((g,m)=>{let b=QS(g),y=p[m]?FS(g):null,w=p[m]&&h?Ir(g):null;return(0,$e.jsxs)("td",{className:x(m,g,y?`hb-${y}`:""),title:b?.full,children:[w!==null&&(0,$e.jsx)(x8,{value:w,largest:d[m]}),b?b.short:(0,$e.jsx)(Z,{text:g}),m===0&&v===s&&(0,$e.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]},m)})},v))]})]})})]})}function x8({value:e,largest:t}){let{left:n,width:a}=ZS(e,t);return(0,$e.jsxs)("span",{className:"hb-mini","aria-hidden":"true",children:[(0,$e.jsx)("span",{className:"hb-mini-zero"}),(0,$e.jsx)("span",{className:"hb-mini-bar",style:{left:`${n}%`,width:`${a}%`}})]})}function y8(e,t){return Math.max(0,...e.map(n=>Math.abs(Ir(n[t])??0)))}function v8(e,t){return!e||e.column!==t?"\u2195":e.direction==="up"?"\u2191":"\u2193"}function w8(e,t){if(!(!e||e.column!==t))return e.direction==="up"?"ascending":"descending"}var k8="divided by zero",sT="non-finite result",pp="unknown reference",S8="unknown operator",$o="wrong operand type",Nu={add:2,sub:2,mul:2,div:2,eq:2,lt:2,lte:2,and:2,or:2,not:1,if:3},II=Object.keys(Nu),T8=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,iT=new Set(["__proto__","prototype","constructor"]),N8=200,A8=6,at=e=>({value:e,error:null}),nn=e=>({value:null,error:e});function hp(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Vl(e){return typeof e=="number"&&isFinite(e)}function fp(e){if(typeof e!="string")return!1;let t=e.split(".");if(t.length!==2)return!1;let[n,a]=t;return iT.has(n)||iT.has(a)?!1:(n==="data"||n==="state"||n==="computed"||n==="item")&&T8.test(a)}function qm(e,t=[]){if(!hp(e))return t;if(typeof e.get=="string"){let a=e.get;return a.startsWith("computed.")&&t.push(a.slice(9)),t}let n=e.args;if(Array.isArray(n))for(let a of n)qm(a,t);return t}function bp(e,t=0){if(t>A8)return"expression nested too deep";if(e===null||typeof e=="boolean")return null;if(typeof e=="number")return isFinite(e)?null:"non-finite literal";if(typeof e=="string")return e.length<=N8?null:"string too long";if(!hp(e))return"not an expression";if("get"in e)return fp(e.get)?null:"bad reference";let n=e.op;if(typeof n!="string"||!Object.hasOwn(Nu,n))return"unknown operator";let a=e.args;if(!Array.isArray(a)||a.length!==Nu[n])return"wrong arity";for(let r of a){let o=bp(r,t+1);if(o)return o}return null}function Mi(e,t,n){if(e===null)return at(null);if(typeof e=="boolean"||typeof e=="string")return at(e);if(typeof e=="number")return isFinite(e)?at(e):nn(sT);if(!hp(e))return nn($o);if("get"in e)return C8(e.get,t,n);let a=e.op;if(typeof a!="string"||!Object.hasOwn(Nu,a))return nn(S8);let r=e.args,o=Nu[a];if(!Array.isArray(r)||r.length!==o)return nn($o);let i=l=>Mi(r[l],t,n);switch(a){case"add":case"sub":case"mul":case"div":return E8(a,i(0),i(1));case"eq":return M8(i(0),i(1));case"lt":case"lte":return R8(a,i(0),i(1));case"and":case"or":return B8(a,i(0),i(1));case"not":{let l=i(0);return l.error?l:l.value===null?at(null):typeof l.value!="boolean"?nn($o):at(!l.value)}case"if":{let l=i(0);return l.error?l:l.value===null?at(null):typeof l.value!="boolean"?nn($o):i(l.value?1:2)}}}function C8(e,t,n){if(!fp(e))return nn(pp);let[a,r]=e.split(".");if(a==="computed"&&n){let l=n(r);if(l)return l}let o=a==="data"?t.data:a==="state"?t.state:a==="computed"?t.computed:t.item;if(!hp(o)||!Object.hasOwn(o,r))return nn(pp);let i=o[r];return i===void 0?nn(pp):at(i)}function E8(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return at(null);if(!Vl(t.value)||!Vl(n.value))return nn($o);if(e==="div"&&n.value===0)return nn(k8);let a=e==="add"?t.value+n.value:e==="sub"?t.value-n.value:e==="mul"?t.value*n.value:t.value/n.value;return isFinite(a)?at(a):nn(sT)}function M8(e,t){return e.error?e:t.error?t:e.value===null||t.value===null?at(null):Vl(e.value)&&Vl(t.value)||typeof e.value=="string"&&typeof t.value=="string"||typeof e.value=="boolean"&&typeof t.value=="boolean"?at(e.value===t.value):lT(e.value)&&lT(t.value)?at(!1):at(null)}function R8(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return at(null);let a=Vl(t.value)&&Vl(n.value),r=typeof t.value=="string"&&typeof n.value=="string";if(!a&&!r)return nn($o);let o=t.value,i=n.value;return at(e==="lt"?o<i:o<=i)}function B8(e,t,n){return t.error?t:t.value===null?at(null):typeof t.value!="boolean"?nn($o):e==="and"&&!t.value?at(!1):e==="or"&&t.value?at(!0):n.error?n:n.value===null?at(null):typeof n.value!="boolean"?nn($o):at(e==="and"?t.value&&n.value:t.value||n.value)}function lT(e){return e===null||typeof e=="number"||typeof e=="string"||typeof e=="boolean"}function uT(e,t){let n={},a={},r=new Set,o=i=>{if(!Object.hasOwn(e,i))return;if(Object.hasOwn(n,i))return{value:n[i],error:a[i]};if(r.has(i))return nn(pp);r.add(i);let l=Mi(e[i],{...t,computed:n},o);return r.delete(i),n[i]=l.value,a[i]=l.error,l};for(let i of Object.keys(e))o(i);return{values:n,errors:a}}var O8=200;function gp(e,t,n=0,a){let r=su(e?.kind),o;if(r==="gauge")o=L8(e,t);else if(r==="box")o=D8(e,t);else if(r==="treemap")o=H8(e,t);else{let l=r==="scatter"||r==="waterfall";if(o=l?_8(e,r,t):z8(e),!o)return l?null:t.drop("chart needs x labels and at least one series");r==="bubble"&&$8(e,o),r==="bullet"&&cT(e,o)}if(!o)return null;let i=a?vS(e?.point_info,$d(o),t.at("point_info"),n,a):void 0;return i?{type:"chart",spec:o,pointInfo:i}:{type:"chart",spec:o}}function mp(e,t){if(typeof e!="string")return;let n=e.trim();if(n)return n.length>t?`${Xb(n,t-1).trimEnd()}\u2026`:n}function z8(e){let t=Array.isArray(e.series)?e.series:[],n=su(e.kind),a=typeof e.unit=="string"?e.unit:void 0,r=n==="range",o=t;if(r&&Array.isArray(e.points)){let u=t[0]&&typeof t[0]=="object"?t[0]:{};!Array.isArray(u.points)&&!Array.isArray(u.low)&&!Array.isArray(u.high)&&(o=[{...u,points:e.points},...t.slice(1)])}if(!o.length)return null;let i=Array.isArray(e.x)?e.x.map(String):[],l=o.filter(u=>u&&(Array.isArray(u.data)||r&&(Array.isArray(u.low)||Array.isArray(u.high)||Array.isArray(u.points)))).slice(0,Hd(n)).map((u,c)=>r?K8(u,i):j8(u,c,n,a));if(r&&!i.length&&l[0]?.span?.length){let u=o[0]?.points;i=l[0].span.map((c,p)=>{let d=Array.isArray(u)?u[p]:void 0,h=d&&typeof d=="object"?d.label??d.x:void 0;return h==null?`Point ${p+1}`:String(h)})}if(!i.length||!l.length||l.every(u=>u.data.every(c=>c===null)))return null;if(n==="pie"||n==="donut"){let u=Kk(i,l[0].data);if(!u.x.length)return null;i=u.x,l=[{...l[0],data:u.data}]}let s=Fl(e,n,i,l,a);return(n==="pie"||n==="donut")&&I8(s,e,i),s}function _8(e,t,n){let a=Array.isArray(e.series)?e.series:[];if(Array.isArray(e.points)){let l=a[0]&&typeof a[0]=="object"?a[0]:{};Array.isArray(l.points)||(a=[{...l,points:e.points},...a.slice(1)])}if(!a.length)return n.drop(t==="scatter"?"scatter needs series with points":"waterfall needs series with points");let r=$(a,Hd(t),n,`${t} series`).map((l,s)=>t==="scatter"?Y8(l,s,n):X8(l,n));if(t==="scatter")return uu(r).length?Fl(e,t,[],r,e.unit):n.drop("scatter needs a point with a number on both scales");let o=r[0].points??[];if(Ud(o).every(l=>l===null))return n.drop("waterfall needs a point with a value or a total");let i=o.map((l,s)=>l.label??(l.total?`Total ${s+1}`:`Step ${s+1}`));return Fl(e,t,i,r,e.unit)}function L8(e,t){let n=Array.isArray(e.series)?e.series:[],a=n[0]&&typeof n[0]=="object"?n[0]:null,r=a&&Array.isArray(a.data)?a.data:null,o=r?r.map(l=>D(l)).find(l=>l!==null)??null:null;if(o===null)return t.drop("a gauge needs one number");let i=Fl(e,"gauge",[],[{data:[o]}],e.unit);return cT(e,i),i}function D8(e,t){let n=Array.isArray(e.series)?e.series:[],a=Array.isArray(e.x)?e.x.map(String):[],r=n.filter(o=>o&&Array.isArray(o.data)).map((o,i)=>({name:typeof o.name=="string"?o.name:void 0,data:o.data.map(l=>D(l)).filter(l=>l!==null),label:a[i]})).filter(o=>o.data.length).slice(0,Hd("box"));return r.length?Fl(e,"box",r.map((o,i)=>o.label??o.name??`Group ${i+1}`),r.map(o=>({name:o.name,data:o.data})),e.unit):t.drop("a box plot needs a group with numbers")}function H8(e,t){let n=Array.isArray(e.x)?e.x.map(String):[];if(!n.length)return t.drop("a treemap needs x labels");let r=(Array.isArray(e.series)?e.series:[]).find(c=>c&&Array.isArray(c.data)),o=n.map((c,p)=>D(r?.data?.[p])),i=Array.isArray(e.change)?n.map((c,p)=>D(e.change[p])):null;i&&!i.some(c=>c!==null)&&(i=null);let l=String(e.kind??"").toLowerCase().replace(/[\s_-]/g,"")==="heatmap";!i&&l&&o.some(c=>c!==null&&c<0)&&(i=o,o=null);let s;if(i&&!(o&&o.some(c=>c!==null&&c>0))&&(o=i.map(c=>c===null?null:Math.abs(c)),s="move"),!o||!o.some(c=>c!==null&&c>0))return t.drop("a treemap needs a positive size or a change");let u=Fl(e,"treemap",n,[{name:typeof r?.name=="string"?r.name:void 0,data:o}],e.unit);return i&&(u.change=i,u.changeUnit=typeof e.changeUnit=="string"?e.changeUnit:s&&typeof e.unit=="string"?e.unit:"%",s&&(u.sizeBy=s)),u}function $8(e,t){if(!Array.isArray(e.labels))return;let n=t.x.map((a,r)=>mp(e.labels[r],40)??"");n.some(Boolean)&&(t.labels=n)}function cT(e,t){for(let n of["min","max","target"]){let a=D(e[n]);a!==null&&(t[n]=a)}if(Array.isArray(e.bands)){let n=e.bands.map(a=>D(a)).filter(a=>a!==null);n.length&&(t.bands=n)}}function Fl(e,t,n,a,r){let o={type:t,title:typeof e.title=="string"?e.title:void 0,x:n,series:a,unit:typeof r=="string"?r:void 0,source:typeof e.source=="string"?e.source:void 0};typeof e.figure=="boolean"&&(o.figure=e.figure),e.tone==="change"&&(o.tone="change");let i=mp(e.caveat,120);if(i&&(o.caveat=i),t!=="pie"&&t!=="donut"){let l=mp(e.xLabel,40),s=mp(e.yLabel,40),u=bi(o);if(l&&u!=="hbar"&&(o.xLabel=l),s&&u!=="hbar"&&(o.yLabel=s),u==="hbar"){let c=l??s;c&&(o.xLabel=c)}}return e.stepped===!0&&(o.stepped=!0),typeof e.height=="number"&&isFinite(e.height)&&(o.height=Math.round(Math.min(480,Math.max(120,e.height)))),e.sortDesc===!0&&(t==="bar"||t==="hbar")&&U8(o),o}function U8(e){let t=e.series[0]?.data??[],n=e.x.map((a,r)=>r).sort((a,r)=>{let o=t[a]??null,i=t[r]??null;return o===null&&i===null?a-r:o===null?1:i===null?-1:i-o||a-r});e.x=n.map(a=>e.x[a]),e.series=e.series.map(a=>({...a,data:n.map(r=>a.data[r]??null)}))}function I8(e,t,n){let a=t.center;if(a&&typeof a=="object"){let i=typeof a.label=="string"?a.label.trim().slice(0,24):"",l=typeof a.value=="string"?a.value.trim().slice(0,12):typeof a.value=="number"&&isFinite(a.value)?String(a.value).slice(0,12):"";(i||l)&&(e.center={label:i,value:l})}if(!Number.isInteger(t.highlight)||!Array.isArray(t.x))return;let r=t.x[t.highlight];if(typeof r>"u")return;let o=n.indexOf(String(r));o<0||(e.highlight=o)}function j8(e,t,n,a){let r=typeof e.name=="string"?e.name:void 0,o=e.data.map(s=>{let u=D(s);return u!==null&&n==="histogram"&&u<0?null:u}),i=typeof e.unit=="string"?e.unit:void 0,l=qk(n,t,i,e.axis,a);return{name:r,data:o,unit:i,right:l}}function Y8(e,t,n){let a=Array.isArray(e?.points)?e.points:[],r=$(a,O8,n.at(`series.${t}`),"points").flatMap((o,i)=>{let l=G8(o,n.at(`series.${t}.points.${i}`));return l?[l]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:r}}function G8(e,t){let n=D(e?.x);return n===null?t.drop("a point needs a number on both scales"):_({x:n,y:D(e?.y),label:L(e?.label,40)})}function X8(e,t){let a=(Array.isArray(e?.points)?e.points:[]).flatMap((r,o)=>{let i=q8(r,t.at(`points.${o}`));return i?[i]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:a}}function q8(e,t){return!e||typeof e!="object"||Array.isArray(e)?t.drop("a point is an object with a label and a value"):_({label:L(e.label,40),value:D(e.value),total:e.total===!0?!0:void 0})}function K8(e,t){let n=Array.isArray(e.points)?e.points:null,a=n&&!Array.isArray(e.low)&&!Array.isArray(e.high),r=a?n.length:t.length,o=Array.isArray(e.low)?e.low:[],i=Array.isArray(e.high)?e.high:[],l=Array.isArray(e.now)?e.now:[],s=Array.from({length:r},(d,h)=>{let f=a&&n[h]&&typeof n[h]=="object"?n[h]:null,x=D(a?f?.low:o[h]),v=D(a?f?.high:i[h]),g=D(a?f?.now:l[h]);return x===null||v===null?{low:null,high:null,now:g}:x<=v?{low:x,high:v,now:g}:{low:v,high:x,now:g}}),u=s.map(d=>d.low!==null&&d.high!==null?(d.low+d.high)/2:d.now),c=typeof e.name=="string"?e.name:void 0,p=typeof e.unit=="string"?e.unit:void 0;return{name:c,data:u,unit:p,right:!1,span:s}}var V8=2,F8=60,Z8=1e15;function dT(e){let t=D(e.value);t===null&&(t=L(e.value,40)??null);let n=typeof e.unit=="string"?e.unit:void 0,a="previous"in e,r=Q8(e.change_unit,n,a),o=a?W8(e.previous,t,r):D(e.change);o!==null&&Math.abs(o)>=Z8&&(o=null);let i={label:e.label,value:t,unit:n,change:o,change_unit:r};i.unit===void 0&&delete i.unit,i.change===null&&delete i.change,e.invert_tone===!0&&(i.invert_tone=!0);let l=P8(e.trend);return l&&(i.trend=l),i}function Q8(e,t,n){return e==="%"||e==="pt"?e:n&&t==="%"?"pt":"%"}function W8(e,t,n){let a=D(e);if(a===null||typeof t!="number")return null;let r=t-a;return n==="pt"?r:a===0?null:r/Math.abs(a)*100}function P8(e){if(!Array.isArray(e))return;let t=e.slice(-F8).map(a=>D(a));return t.filter(a=>a!==null).length>=V8?t:void 0}function pT(e,t,n,a){if(!Array.isArray(e.items))return t.drop("kpis needs items");let r=[];return e.items.forEach((o,i)=>{if(!o||typeof o.label!="string"){t.at("items").at(i).drop("item has no label");return}r.push({...dT(o),...qe(o,t.at("items").at(i),n,a)})}),r.length?{type:"kpis",items:$(r,4,t,"items")}:t.drop("kpis has no item with a label")}function xp(e,t){let n=E([e.label,e.title],40);return n?{type:"stat",...dT({...e,label:n})}:t.drop("stat needs a label")}var J8=["web","file","tool","derived"],hT=32,eR=/^(\d{4}-\d{2}-\d{2})/;function Uo(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function tR(e){let t=Uo(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function nR(e,t){let n=Uo(e?.label,80);if(!n)return t.drop("source item needs a label"),null;let a=J8.find(s=>s===e?.kind),r=eR.exec(Uo(e?.accessed,32)??"")?.[1],o={label:n},i=tR(e?.url),l=Uo(e?.note,160);return i&&(o.url=i),a&&(o.kind=a),r&&(o.accessed=r),l&&(o.note=l),o}function yp(e,t){let n=Uo(e.title,80);if(Array.isArray(e.items)){let s=e.items.map((u,c)=>nR(u,t.at("items").at(c))).filter(u=>u!==null).slice(0,hT);if(e.items.length>hT&&t.drop("source keeps 32 items"),s.length)return{type:"source",...n?{title:n}:{},items:s}}let a=[];if(Array.isArray(e.sources))for(let l of e.sources)l&&Uo(l.name??l.title??l.label,80)&&a.push(l);let r=Uo(e.text,500)??"";if(r||(r=a.map(l=>Uo(l.name??l.title??l.label,80)).join(" \xB7 ")),!r)return t.drop("source needs text");let i=[e.url,...a.map(l=>l.url)].find(l=>typeof l=="string"&&/^https?:\/\/[^\s<>]+$/i.test(l.trim()));return{type:"source",text:r,...i?{url:String(i).trim().slice(0,500)}:{},...n?{title:n}:{}}}var Vm=8,Fm=30,Zm=500,aR=["text","number","currency","percent","date","badge","link","bar","sources"],rR=["sum","avg","min","max","count"],mT=["accent","good","warn","neutral"];function Wn(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function jr(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function gT(e){let t=jr(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function fT(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,4)){let a=Wn(n)?E([n.label,n.name,n.title],40):jr(n,40);if(!a)continue;let r={label:a},o=gT(Wn(n)?n.url:void 0);o&&(r.url=o),t.push(r)}return t}function oR(e,t){let n=Array.isArray(e)?e.slice(0,Vm):[],a=new Set,r=n.map((o,i)=>{if(!Wn(o))return{id:`c${i}`,label:jr(o,40)??`Column ${i+1}`,kind:"text"};let l=E([o.label,o.title,o.name],40)??`Column ${i+1}`,s=jr(o.id??o.key,40)?.replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase()??`c${i}`;a.has(s)&&(s=`${s}-${i}`),a.add(s);let u={id:s,label:l,kind:aR.find(f=>f===o.kind)??"text"},c=["left","right","center"].find(f=>f===o.align),p=mT.find(f=>f===o.tone),d=D(o.max),h=jr(o.unit,12);return c&&(u.align=c),p&&(u.tone=p),d!==null&&d>0&&(u.max=d),h&&(u.unit=h),u});return Array.isArray(e)&&e.length>Vm&&t.drop("table keeps 8 columns"),r}function iR(e,t){if(Wn(e)){let r=D(e.value??e.number),i={text:Ve([e.text,e.label,e.value],Zm)??""};r!==null&&(i.value=r);let l=gT(e.url??e.href);l&&(i.url=l);let s=mT.find(u=>u===e.tone);return s&&(i.tone=s),i.text||i.value!==void 0?i:null}if(t.kind==="sources")return null;if(typeof e=="number")return{text:String(e),value:e};let n=jr(e,1/0),a=n&&So(n,Zm);if(!a)return null;if(t.kind==="number"||t.kind==="currency"||t.kind==="percent"||t.kind==="bar"){let r=Number(n.replace(/,/g,""));return isFinite(r)?{text:a,value:r}:null}return{text:a}}function lR(e){return e.replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase()}function sR(e,t){return e[t.id]!=null?t.id:e[t.label]!=null?t.label:Object.keys(e).find(n=>e[n]!=null&&lR(n)===t.id)}function uR(e,t,n){if(!Array.isArray(e))return[];let a=[];return e.slice(0,4).forEach((r,o)=>{let i=jr(Wn(r)?r.column??r.id:void 0,40),l=t.find(c=>c.id===i)??t[o];if(!l){n.drop("aggregate points to an unknown column");return}let s=rR.find(c=>c===(Wn(r)?r.op:void 0))??"sum",u=E([Wn(r)?r.label:void 0,l.label],20)??s;a.push({column:l.id,op:s,label:u})}),a}function cR(e,t,n,a,r){let o=Array.isArray(e.columns)&&e.columns.every(p=>Wn(p)&&jr(p.id,40));if(e.interactive===!0&&!o)return t.drop("interactive needs a column object with an id for every column");if(e.interactive===!0){let p=e.columns.map(d=>jr(d.id,40));if(new Set(p).size!==p.length)return t.drop("interactive needs a different id for every column")}let i=oR(e.columns,t.at("columns"));if(!i.length)return t.drop("table needs columns");let l=Array.isArray(e.rows)?e.rows:[],s=i.some(p=>p.id==="info"),u=[];if(l.slice(0,Fm).forEach((p,d)=>{let h={},f=!1,x=fT(Wn(p)?p.sources??p.sourceIds:void 0);if(i.forEach((v,g)=>{let m=Wn(p)&&Wn(p.cells)?p.cells:p,b=Wn(m)?m:null,y=b?sR(b,v):void 0,w=b&&y!==void 0?b[y]:Array.isArray(m)?m[g]:void 0;if(v.kind==="sources"){x.push(...fT(Array.isArray(w)?w:w?[w]:[]));return}let k=iR(w,v);k&&(h[v.id]=k,f=!0)}),f||x.length){let v=r&&!s&&qe(p,t.at("rows").at(d),a,r);u.push({cells:h,sources:x,...v})}}),l.length>Fm&&t.drop("table keeps 30 rows"),!u.length)return t.drop("table needs at least one row");let c=D(e.page);return _({type:"table",caption:n,structured:!0,columns:i,rows:u,filterable:e.filterable===!0,interactive:e.interactive===!0,path:e.interactive===!0?t.path:void 0,page:c!==null&&c>=1&&c<=10?Math.floor(c):1,aggregates:uR(e.aggregates,i,t.at("aggregates"))})}function vp(e,t,n=0,a){let r=E([e.caption,e.title],100);if(Array.isArray(e.columns)&&e.columns.some(Wn)||e.filterable===!0||e.page!==void 0||Array.isArray(e.aggregates))return cR(e,t,r,n,a);let i=te([e.rows,e.data])??[],l=Km(te([e.columns,e.headers,e.header])),s=i;if(!l.length){let d=i[0];Array.isArray(d)?(l=Km(d),s=i.slice(1)):d&&typeof d=="object"&&(l=Km(Object.keys(d)))}if(!l.length)return t.drop("table needs columns");l=$(l,Vm,t.at("columns"),"columns");let u=[];s.forEach((d,h)=>{let f=dR(d,l,t.at("rows").at(h));f&&u.push(f)}),u.length||t.drop("table has no rows");let c=$(u,Fm,t.at("rows"),"rows"),p=hR(e.highlight,l,c,t.at("highlight"));return _({type:"table",columns:l,rows:c,highlight:p,caption:r})}function Km(e){return e?e.map(t=>t&&typeof t=="object"?E([t.label,t.name,t.title],40)??"":rr(t,40)??""):[]}function dR(e,t,n){let a;if(Array.isArray(e))a=e;else if(e&&typeof e=="object")a=pR(e,t);else return n.drop("row is not a list of cells");if(a.length>t.length)return n.drop(`row has ${a.length} cells, table has ${t.length} columns`);let r=a.map(xT);for(;r.length<t.length;)r.push("");return r}function pR(e,t){let n=new Map(Object.entries(e).map(([a,r])=>[a.toLowerCase(),r]));return t.map(a=>n.get(a.toLowerCase()))}function xT(e){if(e===null)return"\u2013";if(e===!0)return"Yes";if(e===!1)return"No";let t=rr(e,1/0);return t===void 0?"":So(t,Zm)}function hR(e,t,n,a){if(e==null)return;let r;if(D(e)!==null)r={row:e};else if(typeof e=="string")r=fR(e,t,n);else if(typeof e=="object"){D(e.row)!==null&&(r={row:e.row});let i=D(e.column)??D(e.col);!r&&i!==null&&(r={column:i})}if(!r){a.drop("highlight should be {row: n} or {column: n}");return}if(!("row"in r?bT(r.row,n.length):bT(r.column,t.length))){a.drop("highlight is outside the table");return}return r}function fR(e,t,n){let a=xT(e).toLowerCase(),r=a?n.findIndex(l=>l[0].toLowerCase()===a):-1;if(r>=0)return{row:r};let o=L(e)?.toLowerCase(),i=t.findIndex(l=>l.toLowerCase()===o);if(i>=0)return{column:i}}function bT(e,t){return Number.isInteger(e)&&e>=0&&e<t}var yT=1,vT=16,wT=32,kT=200,ST=8,wp=100,TT=8,kp=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,Pm=new Set(["__proto__","prototype","constructor"]),bR=new Set(["fetch","tool","tools","include"]),Io=Symbol("invalid expression"),mR=["xs","sm","md","lg"],gR=["muted","good","warn","bad","info"],xR=["number","slider","select","checkbox","text"],yR=["stat","bar","chart","table","source"];function an(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Jm(e){return typeof e=="string"&&kp.test(e)?e:void 0}function vR(e){return mR.includes(e)?e:void 0}function eg(e){return gR.includes(e)?e:void 0}function NT(e,t){if(!an(e))return t.drop("widget must be an object");if(e.version!==yT)return t.drop("widget version must be 1");let n=Jm(e.id);if(!n)return t.drop("widget needs an id");let a=E([e.title],120);if(!a)return t.drop("widget needs a title");let r=wR(e.data,t.at("data"));if(!r)return null;let o=kR(e.state,t.at("state"));if(!o)return null;let i=NR(e.computed,t.at("computed"));if(!i)return null;if(!Array.isArray(e.view))return t.drop("widget needs a view list");let l={data:r,state:o,seen:new Set,budget:{used:0},depth:1,inRepeat:!1},s=Zl(e.view,t.at("view"),l);return{type:"widget",version:yT,id:n,title:a,data:r,state:o,computed:i,view:s}}function wR(e,t){if(e==null)return{};if(!an(e))return t.drop("widget data must be an object");let n=Qm(e,0);return n?t.drop(n):e}function Qm(e,t){if(t>12)return"widget data is nested too deep";if(Array.isArray(e)){for(let n of e){let a=Qm(n,t+1);if(a)return a}return null}if(!an(e))return null;if(e.type==="include")return"widget data can't carry an include block";for(let[n,a]of Object.entries(e)){if(bR.has(n))return`widget data can't carry "${n}"`;let r=Qm(a,t+1);if(r)return r}return null}function kR(e,t){if(e==null)return{};if(!an(e))return t.drop("widget state must be an object");let n=Object.keys(e);if(n.length>vT)return t.drop(`widget state keeps ${vT} entries`);let a={};for(let r of n){if(!kp.test(r)||Pm.has(r))return t.at(r).drop("state name must be a letter, then letters, digits, _ or -");let o=SR(e[r],t.at(r));if(!o)return null;a[r]=o}return a}function SR(e,t){if(!an(e))return t.drop("a state entry must be an object");let n=E([e.label],40);if(!n)return t.drop("a state entry needs a label");if(e.type==="number"){let a=D(e.initial),r=D(e.min),o=D(e.max),i=D(e.step);return a===null||r===null||o===null||i===null?t.drop("a number needs finite initial, min, max and step"):r>o?t.drop("a number's min is above its max"):a<r||a>o?t.drop("a number's initial is outside min and max"):i<=0?t.drop("a number's step must be above zero"):{type:"number",label:n,initial:a,min:r,max:o,step:i}}if(e.type==="string"){if(typeof e.initial!="string")return t.drop("a string's initial must be text");let a=D(e.maxLength);if(a===null||a<1||!Number.isInteger(a))return t.drop("a string needs a whole maxLength above zero");if(e.initial.length>a)return t.drop("a string's initial is longer than maxLength");let r={type:"string",label:n,initial:e.initial,maxLength:a},o=TR(e.options,a,t);if(o){if(!o.includes(e.initial))return t.drop("a string's initial must be one of the options");r.options=o}return r}return e.type==="boolean"?typeof e.initial!="boolean"?t.drop("a boolean's initial must be true or false"):{type:"boolean",label:n,initial:e.initial}:t.drop('a state entry type must be "number", "string" or "boolean"')}function TR(e,t,n){if(e===void 0)return;if(!Array.isArray(e)){n.drop("options must be a list of text");return}let a=[];for(let r of e){let o=L(r,t);if(o===void 0){n.drop("an option must be text within maxLength");continue}a.includes(o)||a.push(o)}return a.length>24&&n.drop("options keeps 24 entries"),a.slice(0,24)}function NR(e,t){if(e==null)return{};if(!an(e))return t.drop("widget computed must be an object");let n=Object.keys(e);if(n.length>wT)return t.drop(`widget computed keeps ${wT} entries`);let a={};for(let o of n){if(!kp.test(o)||Pm.has(o))return t.at(o).drop("computed name must be a letter, then letters, digits, _ or -");let i=bp(e[o]);if(i)return t.at(o).drop(`computed "${o}": ${i}`);a[o]=e[o]}let r=AR(a);return r?t.drop(`computed has a cycle through "${r}"`):a}function AR(e){let t=new Map,n=a=>{if(t.get(a)==="done")return null;if(t.get(a)==="open")return a;t.set(a,"open");for(let r of qm(e[a])){if(!Object.hasOwn(e,r))continue;let o=n(r);if(o)return o}return t.set(a,"done"),null};for(let a of Object.keys(e)){let r=n(a);if(r)return r}return null}function Zl(e,t,n){let a=[];return e.forEach((r,o)=>{let i=CR(r,t.at(o),n);i&&a.push(i)}),a}function CR(e,t,n){if(!an(e))return t.drop("an element must be an object");if(n.depth>ST)return t.drop(`widget elements nest ${ST} deep`);if(n.budget.used>=kT)return t.drop(`widget keeps ${kT} elements`);let a=Jm(e.id);if(!a)return t.drop("an element needs an id (a letter, then letters, digits, _ or -)");if(n.seen.has(a))return t.drop(`element id "${a}" is used twice`);switch(n.seen.add(a),n.budget.used+=1,e.kind){case"stack":case"row":case"grid":case"surface":return ER(e,t,n,a);case"text":return MR(e,t,a);case"number":return RR(e,t,a);case"badge":return BR(e,t,a);case"divider":return{kind:"divider",id:a};case"image":return OR(e,t,a);case"link":return zR(e,t,a);case"input":return _R(e,t,n,a);case"button":return LR(e,t,n,a);case"when":return $R(e,t,n,a);case"repeat":return UR(e,t,n,a);case"block":return IR(e,t,a);default:return t.drop(`unknown element kind "${String(e.kind)}"`)}}function ER(e,t,n,a){if(!Array.isArray(e.children))return t.drop(`${e.kind} needs a children list`);let r=Zl(e.children,t.at("children"),{...n,depth:n.depth+1}),o={id:a,gap:vR(e.gap),children:r};if(e.kind==="grid"){let i=D(e.columns)??2;return!Number.isInteger(i)||i<1||i>4?t.drop("a grid has 1 to 4 columns"):{kind:"grid",...o,columns:i}}return{kind:e.kind,...o}}function MR(e,t,n){let a=L(e.text,600),r=Ri(e.expr);return r===Io?t.drop("text expression is malformed"):a===void 0&&r===void 0?t.drop("text needs text or an expression"):ng({kind:"text",id:n,text:a,expr:r,tone:eg(e.tone)})}function RR(e,t,n){let a=Ri(e.expr);return a===Io?t.drop("number expression is malformed"):a===void 0?t.drop("number needs an expression"):ng({kind:"number",id:n,expr:a,label:L(e.label,40),unit:L(e.unit,12),tone:eg(e.tone)})}function BR(e,t,n){let a=L(e.text,40),r=Ri(e.expr);return r===Io?t.drop("badge expression is malformed"):a===void 0&&r===void 0?t.drop("badge needs text or an expression"):ng({kind:"badge",id:n,text:a,expr:r,tone:eg(e.tone)})}function OR(e,t,n){let a=we(e.url);if(!a)return t.drop("image needs a literal https url");let r=L(e.alt,200);return r?{kind:"image",id:n,url:a,alt:r}:t.drop("image needs alt text")}function zR(e,t,n){let a=we(e.url);if(!a)return t.drop("link needs a literal https url");let r=L(e.text,80);return r?{kind:"link",id:n,text:r,url:a}:t.drop("link needs text")}function _R(e,t,n,a){let r=xR.includes(e.control)?e.control:null;if(!r)return t.drop("input control must be number, slider, select, checkbox or text");let o=tg(e.state);if(!o||!Object.hasOwn(n.state,o))return t.drop("input needs a declared state name");let i=n.state[o],l=r==="number"||r==="slider"?"number":r==="checkbox"?"boolean":"string";if(i.type!==l)return t.drop(`a ${r} input needs a ${l} state entry`);if(r==="select"&&(!("options"in i)||!i.options?.length))return t.drop("a select input needs options on its state entry");if(r==="text"&&"options"in i&&i.options?.length)return t.drop("a text input can't change a state with options");let s=L(e.label,40);return s?{kind:"input",id:a,control:r,state:o,label:s}:t.drop("input needs a visible label")}function LR(e,t,n,a){let r=L(e.label,60);if(!r)return t.drop("button needs a label");let o=DR(e.action,t.at("action"),n);return o?{kind:"button",id:a,label:r,action:o}:null}function DR(e,t,n){if(!an(e))return t.drop("button needs an action");if(e.op==="reset")return{op:"reset"};if(e.op==="set"){let a=tg(e.state);if(!a||!Object.hasOwn(n.state,a))return t.drop("set needs a declared state name");let r=Ri(e.value);return r===Io?t.drop("set value expression is malformed"):r===void 0?t.drop("set needs a value expression"):{op:"set",state:a,value:r}}if(e.op==="fill"){let a=L(e.message,300);if(!a)return t.drop("fill needs a message");if(ze(a))return t.drop("a fill message can't start with / @ or ! or carry @-references");let r=HR(e.fields,n,t);return r?{op:"fill",message:a,fields:r}:null}return t.drop("a button action must be set, reset or fill")}function HR(e,t,n){if(e===void 0)return[];if(!Array.isArray(e))return n.drop("fill fields must be a list of state names");let a=[];for(let r of e){let o=tg(r);if(!o||!Object.hasOwn(t.state,o))return n.drop("fill fields must name declared state entries");a.includes(o)||a.push(o)}return a.length>TT?n.drop(`fill keeps ${TT} fields`):a}function $R(e,t,n,a){let r=Ri(e.test);if(r===Io)return t.drop("when test expression is malformed");if(r===void 0)return t.drop("when needs a test expression");if(!Array.isArray(e.then))return t.drop("when needs a then list");if(e.else!==void 0&&!Array.isArray(e.else))return t.drop("else must be a list");let o={...n,depth:n.depth+1};return{kind:"when",id:a,test:r,then:Zl(e.then,t.at("then"),o),else:Array.isArray(e.else)?Zl(e.else,t.at("else"),o):[]}}function UR(e,t,n,a){if(n.inRepeat)return t.drop("a repeat cannot nest inside another repeat");let r=Ri(e.items);if(r===Io)return t.drop("repeat items expression is malformed");let o=r===void 0?"":r.get;if(!fp(o)||!o.startsWith("data."))return t.drop("repeat items must reference a data list");let i=n.data[o.slice(5)];if(!Array.isArray(i))return t.drop("repeat items must reference a data list");let l=Jm(e.key);if(!l)return t.drop("repeat needs a key field name");if(!Array.isArray(e.template)||!e.template.length)return t.drop("repeat needs a template list");if(e.empty!==void 0&&!Array.isArray(e.empty))return t.drop("repeat empty must be a list");i.length>wp&&t.drop(`repeat keeps the first ${wp} items`);let s=i.slice(0,wp);if(s.length&&!XR({key:l},s))return t.drop(`repeat needs a unique "${l}" on every item`);let u={...n,depth:n.depth+1,inRepeat:!0};return{kind:"repeat",id:a,items:r,key:l,template:Zl(e.template,t.at("template"),u),empty:Array.isArray(e.empty)?Zl(e.empty,t.at("empty"),u):[]}}function AT(e,t){let n=t.items.get,a=e.data[n.slice(5)];return Array.isArray(a)?a.slice(0,wp):[]}function IR(e,t,n){if(!an(e.spec))return t.drop("block needs a spec object");let a=e.spec.type;if(a==="include"||a==="widget")return t.drop(`widget can't embed ${a}`);if(!yR.includes(a))return t.drop("widget can embed stat, bar, chart, table or source");let r=a,o=jR(e.bindings,r,e.spec,t.at("bindings"));if(o===null)return null;let i=ET(e.spec);for(let l of Object.keys(o))Wm(i,l.split("/").slice(1),YR(r));return ag(r,i)?{kind:"block",id:n,spec:e.spec,bindings:o}:t.drop(`embedded ${r} doesn't read`)}function jR(e,t,n,a){if(e===void 0)return{};if(!an(e))return a.drop("bindings must be an object of pointer \u2192 expression");let r={};for(let[o,i]of Object.entries(e)){let l=GR(o,t);if(!l){a.drop(`binding "${o}" is not allowed on ${t}`);continue}let s=Ri(i);if(s===Io){a.drop(`binding "${o}" is not a valid expression`);continue}if(s===void 0){a.drop(`binding "${o}" needs an expression`);continue}if(!l.exists(n)){a.drop(`binding "${o}" points outside the ${t}`);continue}r[o]=s}return r}function YR(e){return e==="bar"||e==="stat"||e==="chart"?0:" "}function GR(e,t){if(t==="stat")return e==="/value"?{exists:()=>!0}:null;if(t==="bar")return e==="/value"||e==="/max"?{exists:()=>!0}:null;if(t==="chart"){let n=/^\/series\/(\d+)\/data\/(\d+)$/.exec(e);if(!n)return null;let a=Number(n[1]),r=Number(n[2]);return{exists:o=>{let i=o.series;if(!Array.isArray(i)||!an(i[a]))return!1;let l=i[a].data;return Array.isArray(l)&&r<l.length}}}if(t==="table"){let n=/^\/rows\/(\d+)\/(\d+|[A-Za-z0-9_-]+)$/.exec(e);if(!n)return null;let a=Number(n[1]),r=n[2];return{exists:o=>{let i=o.rows;if(!Array.isArray(i))return!1;let l=i[a];return Array.isArray(l)?Number(r)<l.length:an(l)}}}return null}function Ri(e){if(e!==void 0)return bp(e)===null?e:Io}function tg(e){let t=typeof e=="string"?e.trim():"",n=t.startsWith("state.")?t.slice(6):t;return kp.test(n)&&!Pm.has(n)?n:void 0}function ng(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}function CT(e,t,n,a){let r=ET(e),o=[];for(let[i,l]of Object.entries(t)){let s=Mi(l,n,a),u=i.split("/").slice(1);if(s.error){o.push(`${i}: ${s.error}`),u[0]!=="max"&&Wm(r,u,null);continue}let c=Wm(r,u,s.value);c&&o.push(`${i}: ${c}`)}return{spec:r,errors:o}}function Wm(e,t,n){let a=t[0];if(a==="value"||a==="max")return n===null?a!=="value"?"max needs a number":(e[a]=null,null):typeof n!="number"||!isFinite(n)?"not a finite number":a==="max"&&n<=0?"max must be above zero":(e[a]=n,null);if(a==="series"&&t.length===4){if(n!==null&&(typeof n!="number"||!isFinite(n)))return"a chart point must be a number or null";let r=e.series;if(!Array.isArray(r))return"the chart has no series";let o=r[Number(t[1])];return!an(o)||!Array.isArray(o.data)?"the chart point is outside the series":(o.data[Number(t[3])]=n,null)}if(a==="rows"&&t.length===3){if(!(n===null||typeof n=="string"||typeof n=="number"||typeof n=="boolean"))return"not a table cell";let o=e.rows;if(!Array.isArray(o))return"the table has no rows";let i=o[Number(t[1])];if(Array.isArray(i))return i[Number(t[2])]=n,null;if(an(i)){let l=an(i.cells)?i.cells:i;return l[t[2]]=n,null}return"the table row is outside the table"}return"not an allowed binding target"}function ET(e){return JSON.parse(JSON.stringify(e))}function ag(e,t){let n=new Dl;switch(e){case"stat":return xp(t,n);case"bar":return Od(t,n);case"chart":return gp(t,n);case"table":return vp(t,n);case"source":return yp(t,n)}}function rg(e,t){if(!an(t))return null;let n=t[e.key];return typeof n=="string"&&n?n:typeof n=="number"&&isFinite(n)?String(n):null}function XR(e,t){let n=new Set;for(let a of t){let r=rg(e,a);if(r===null||n.has(r))return!1;n.add(r)}return!0}function Au(e,t){let n=e.min+Math.round((t-e.min)/e.step)*e.step;return Math.min(e.max,Math.max(e.min,n))}function og(e){return Object.fromEntries(Object.entries(e).map(([t,n])=>[t,n.type==="number"?Au(n,n.initial):n.initial]))}var q=S(N(),1);function MT({block:e}){return(0,q.jsx)(qR,{block:e},e.id)}function qR({block:e}){let{fill:t}=(0,ka.useContext)(ue),{chatActions:n}=(0,ka.useContext)(J),a=Yt(),r=`hb-widget-${(0,ka.useId)().replace(/[^A-Za-z0-9_-]/g,"")}`,[o,i]=(0,ka.useState)(()=>og(e.state)),l=(0,ka.useMemo)(()=>uT(e.computed,{data:e.data,state:o}),[e,o]),s=c=>Object.hasOwn(e.computed,c)?{value:l.values[c],error:l.errors[c]??null}:void 0,u={block:e,remoteImages:a,chatActions:n,values:o,computed:l.values,uid:r,resolve:s,set:(c,p)=>i(d=>({...d,[c]:p})),reset:()=>i(og(e.state)),fill:t};return(0,q.jsx)("div",{className:"hb-widget",role:"group","aria-label":e.title,children:Ql(e.view,u,null,[])})}function Ql(e,t,n,a){return e.map(r=>(0,q.jsx)(ka.Fragment,{children:KR(r,t,n,a)},`${a.join("/")}/${r.id}`))}function KR(e,t,n,a){let r={data:t.block.data,state:t.values,computed:t.computed,item:n},o=l=>Mi(l??null,r,t.resolve),i=[...a,e.id];switch(e.kind){case"stack":case"row":case"surface":return(0,q.jsx)("div",{className:`hb-widget-${e.kind} hb-widget-gap-${e.gap??"md"}`,children:Ql(e.children,t,n,i)});case"grid":return(0,q.jsx)("div",{className:`hb-widget-grid hb-widget-grid-${e.columns} hb-widget-gap-${e.gap??"md"}`,children:Ql(e.children,t,n,i)});case"text":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,q.jsxs)("div",{className:`hb-widget-text hb-widget-tone-${e.tone??"plain"}`,children:[(0,q.jsx)(Z,{text:Sp(l.value)}),l.error&&(0,q.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"number":{let l=o(e.expr);return(0,q.jsxs)("div",{className:`hb-widget-figure hb-widget-tone-${e.tone??"plain"}`,children:[e.label&&(0,q.jsx)("div",{className:"hb-widget-figure-label",children:e.label}),(0,q.jsx)("div",{className:"hb-widget-figure-value",children:l.error?"unavailable":typeof l.value=="number"?Da(l.value,e.unit):Sp(l.value)}),l.error&&(0,q.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"badge":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,q.jsxs)("div",{className:"hb-widget-badge",children:[(0,q.jsx)("span",{className:`hb-chip ${WR(e.tone)}`,children:Sp(l.value)}),l.error&&(0,q.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"divider":return(0,q.jsx)("div",{className:"hb-divider",role:"separator"});case"image":return t.remoteImages?(0,q.jsx)("figure",{className:"hb-image",children:(0,q.jsx)("img",{src:e.url,alt:e.alt,loading:"lazy",referrerPolicy:"no-referrer"})}):(0,q.jsxs)("div",{className:"hb-widget-note",role:"note",children:[e.alt," (image unavailable)"]});case"link":return(0,q.jsx)(Rd,{type:"link",text:e.text,url:e.url});case"input":return VR(e.state,e.control,e.label,t,i);case"button":return(0,q.jsx)("div",{className:"hb-widget-button",children:(0,q.jsx)("button",{type:"button",className:"hb-pill",disabled:e.action.op==="fill"&&!t.chatActions,onClick:()=>ZR(e.action,t,n,r),children:e.label})});case"when":{let l=o(e.test),s=l.value===!0?e.then:l.value===!1?e.else:[];return(0,q.jsxs)(q.Fragment,{children:[Ql(s,t,n,i),l.error&&(0,q.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"repeat":{let l=AT(t.block,e);return l.length?(0,q.jsx)("div",{className:"hb-widget-repeat",children:l.map((s,u)=>{let c=rg(e,s)??String(u),p=s!==null&&typeof s=="object"&&!Array.isArray(s)?s:null;return(0,q.jsx)(ka.Fragment,{children:Ql(e.template,t,p,[...i,c])},c)})}):(0,q.jsx)(q.Fragment,{children:Ql(e.empty,t,n,i)})}case"block":return(0,q.jsx)(PR,{spec:e.spec,bindings:e.bindings,scope:r,resolve:t.resolve})}}function VR(e,t,n,a,r){let o=a.block.state[e],i=`${a.uid}-${r.join("-")}`,l=a.values[e];if(!o)return null;if(t==="checkbox"&&o.type==="boolean")return(0,q.jsxs)("label",{className:"hb-widget-field hb-widget-check",htmlFor:i,children:[(0,q.jsx)("input",{id:i,type:"checkbox",checked:l===!0,onChange:s=>a.set(e,s.target.checked)}),(0,q.jsx)("span",{className:"hb-widget-label",children:n})]});if(o.type==="number"&&(t==="number"||t==="slider")){let s=Au(o,typeof l=="number"?l:o.initial);return(0,q.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,q.jsxs)("span",{className:"hb-widget-field-head",children:[(0,q.jsx)("span",{className:"hb-widget-label",children:n}),(0,q.jsx)("span",{className:"hb-widget-value",children:dt(s)})]}),(0,q.jsx)("input",{id:i,className:t==="slider"?"hb-range":"hb-input",type:t==="slider"?"range":"number",min:o.min,max:o.max,step:o.step,value:s,onChange:u=>{let c=Number(u.target.value);u.target.value!==""&&isFinite(c)&&a.set(e,Au(o,c))}})]})}return o.type==="string"&&t==="select"?(0,q.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,q.jsx)("span",{className:"hb-widget-label",children:n}),(0,q.jsx)("select",{id:i,className:"hb-input",value:typeof l=="string"?l:o.initial,onChange:s=>a.set(e,s.target.value),children:(o.options??[]).map(s=>(0,q.jsx)("option",{value:s,children:s},s))})]}):o.type==="string"?(0,q.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,q.jsx)("span",{className:"hb-widget-label",children:n}),(0,q.jsx)("input",{id:i,className:"hb-input",type:"text",maxLength:o.maxLength,value:typeof l=="string"?l:o.initial,onChange:s=>a.set(e,s.target.value.slice(0,o.maxLength))})]}):null}function FR(e,t){if(e.type==="number")return typeof t=="number"&&isFinite(t)?Au(e,t):null;if(e.type==="boolean")return typeof t=="boolean"?t:null;if(typeof t!="string")return null;let n=t.slice(0,e.maxLength);return e.options&&!e.options.includes(n)?null:n}function ZR(e,t,n,a){if(e.op==="reset"){t.reset();return}if(e.op==="fill"){t.chatActions&&t.fill(QR(e,t));return}let r=t.block.state[e.state];if(!r)return;let o=Mi(e.value,{...a,item:n},t.resolve);if(o.error||o.value===null)return;let i=FR(r,o.value);i!==null&&t.set(e.state,i)}function QR(e,t){let n=e.fields.map(a=>`${t.block.state[a]?.label??a}: ${Sp(t.values[a])}`);return n.length?`${e.message}

${n.join(`
`)}`:e.message}function Sp(e){return typeof e=="number"?dt(e):typeof e=="string"?e:typeof e=="boolean"?e?"true":"false":"unknown"}function WR(e){return e==="good"?"hb-chip-good":e==="warn"?"hb-chip-warn":e==="bad"?"hb-widget-chip-bad":e==="info"?"hb-chip-soft":"hb-chip-plain"}function PR({spec:e,bindings:t,scope:n,resolve:a}){let{spec:r,errors:o}=CT(e,t,n,a),i=ag(e.type,r);return(0,q.jsxs)(q.Fragment,{children:[i&&JR(i),o.map(l=>(0,q.jsx)("div",{className:"hb-widget-note",role:"note",children:l},l))]})}function JR(e){switch(e.type){case"stat":return(0,q.jsx)(ql,{item:e});case"bar":return(0,q.jsx)(Bd,{...e});case"chart":return(0,q.jsx)(Gl,{spec:e.spec});case"table":return(0,q.jsx)(dp,{...e});case"source":return(0,q.jsx)(Kl,{...e})}}var eB={info:"info",note:"info",neutral:"info",tip:"tip",success:"tip",good:"tip",idea:"tip",warn:"warn",warning:"warn",caution:"warn",danger:"warn",alert:"warn",error:"warn"};function RT(e,t){let n=E([e.tone,e.variant],20)?.toLowerCase()??"info",a=eB[n]??"info",r=E([e.title],80),o=Ve([e.text,e.body,e.message,e.content],400);return!o&&r&&(o=r,r=void 0),o?_({type:"callout",tone:a,title:r,text:o}):t.drop("callout needs text")}var ig=S(I(),1);var G=S(N(),1),tB={active:"good",done:"good",parked:"warn",archived:"neutral"},nB={good:"var(--hb-good)",warn:"var(--hb-warn)",bad:"var(--hb-warn)",neutral:"var(--hb-accent)"};function zT(e){return e===2||e==="auto"}function _T({items:e,columns:t,shelves:n}){let a=t===1?1:t===2?2:t===3?3:"auto";return n&&n.length?(0,G.jsx)("div",{className:"hb-cards-shelves",children:n.map((r,o)=>(0,G.jsx)(aB,{shelf:r,layout:a,path:`shelves.${o}.items`},o))}):(0,G.jsx)(LT,{cards:e??[],layout:a,path:"items"})}function LT({cards:e,layout:t,path:n}){let a=zT(t)&&e.some(o=>o.span===2),r=(0,G.jsx)("div",{className:a?`hb-cards hb-cards-${t} hb-cards-hero`:`hb-cards hb-cards-${t}`,children:e.map((o,i)=>(0,G.jsx)(rB,{card:o,layout:t,id:`${n}.${i}`},i))});return t===3||a?(0,G.jsx)("div",{className:"hb-cards-frame",children:r}):r}function aB({shelf:e,layout:t,path:n}){return(0,G.jsxs)("section",{className:"hb-card-shelf","aria-label":e.label,children:[(0,G.jsx)("h4",{className:"hb-card-shelf-label",children:e.label}),(0,G.jsx)(LT,{cards:e.items,layout:t,path:n})]})}function rB({card:e,layout:t,id:n}){let{send:a}=(0,ig.useContext)(ue),{chatActions:r,externalResources:o}=(0,ig.useContext)(J),i=Xe({info:e.info,title:e.infoTitle??e.title,id:n}),l=i.has?f=>{f.target.closest("a, button")||i.open()}:void 0,s=e.ring||e.metrics&&e.metrics.length,u=e.action,c=e.secondary,d=["hb-card",e.span===2&&zT(t)?"hb-card-wide":"",i.has?"hb-card-open":""].filter(Boolean).join(" "),h=(0,G.jsxs)("article",{className:d,"aria-label":hB(e),onClick:l,children:[(0,G.jsxs)("header",{className:"hb-card-head",children:[(0,G.jsx)("div",{className:"hb-card-titles",children:(0,G.jsx)("h3",{className:"hb-card-title",children:e.title})}),e.status&&(0,G.jsx)("span",{className:`hb-card-chip hb-tone-${tB[e.status]??"neutral"}`,children:e.status}),e.tags&&e.tags.length>0&&(0,G.jsx)("ul",{className:"hb-card-tags","aria-label":"tags",children:e.tags.map((f,x)=>(0,G.jsx)("li",{className:"hb-card-tag",children:f},x))}),i.mark]}),s&&(0,G.jsxs)("div",{className:"hb-card-band",children:[e.ring&&(0,G.jsx)(uB,{ring:e.ring}),e.metrics&&e.metrics.length>0&&(0,G.jsx)("dl",{className:"hb-card-metrics",children:e.metrics.map((f,x)=>(0,G.jsxs)("div",{className:"hb-card-metric",children:[(0,G.jsx)("dt",{children:f.label}),(0,G.jsxs)("dd",{className:sg(f.value)?"hb-tone-neutral":`hb-tone-${f.tone??"neutral"}`,children:[(0,G.jsx)("span",{className:"hb-card-value",children:f.value}),f.trend&&f.trend.length>1&&(0,G.jsx)(dB,{values:f.trend})]})]},x))})]}),(0,G.jsx)(oB,{card:e}),(0,G.jsx)(lB,{card:e}),(e.freshness||e.stale||u||c)&&(0,G.jsxs)("footer",{className:"hb-card-foot",children:[(0,G.jsx)("span",{className:e.stale?"hb-card-fresh hb-card-fresh-dim":"hb-card-fresh",children:e.freshness??""}),e.stale&&(0,G.jsx)("span",{className:"hb-card-stale",children:"stale"}),(u||c)&&(0,G.jsxs)("span",{className:"hb-card-acts",children:[u&&(u.run?(0,G.jsx)("button",{type:"button",className:"hb-card-action",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>a(u.run):void 0,children:u.label}):u.url?o?(0,G.jsx)("a",{className:"hb-card-action",href:u.url,target:"_blank",rel:"noreferrer",children:u.label}):(0,G.jsx)("button",{type:"button",className:"hb-card-action",disabled:!0,title:"External links unavailable here.",children:u.label}):null),c&&(c.run?(0,G.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>a(c.run):void 0,children:c.label}):c.url?o?(0,G.jsx)("a",{className:"hb-card-secondary",href:c.url,target:"_blank",rel:"noreferrer",children:c.label}):(0,G.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!0,title:"External links unavailable here.",children:c.label}):null)]})]})]});return i.has?(0,G.jsxs)(G.Fragment,{children:[h,(0,G.jsx)(xa,{peek:i.peek})]}):h}function oB({card:e}){let n=[["owner",e.owner],["milestone",e.milestone],["trend",e.trend],["budget",e.budget],["ARR",e.arr]].filter(([,a])=>a);return n.length?(0,G.jsx)("dl",{className:"hb-card-facts",children:n.map(([a,r])=>(0,G.jsxs)("div",{children:[(0,G.jsx)("dt",{children:a}),(0,G.jsx)("dd",{className:a==="trend"?iB(r):void 0,children:r})]},a))}):null}function iB(e){let t=e.trim(),n=t.startsWith("-")||/down|▼|↓/i.test(t),a=t.startsWith("+")||/up|▲|↑/i.test(t);return`hb-tone-${n?"bad":a?"good":"neutral"}`}function lB({card:e}){return e.needs?.text?(0,G.jsxs)("p",{className:`hb-card-needs hb-tone-${e.needs.tone??"warn"}`,children:[(0,G.jsx)("span",{className:"hb-card-dot"}),e.needs.text]}):pB(e)?(0,G.jsxs)("p",{className:"hb-card-needs hb-tone-neutral",children:[(0,G.jsx)("span",{className:"hb-card-dot"}),"unknown"]}):null}var sB={sm:52,md:64};function uB({ring:e}){let n=2*Math.PI*16,a=n/4*.9,r=e.label??(e.at!==void 0?e.stages[e.at]:"unknown"),o=nB[e.tone??"neutral"]??"var(--hb-accent)",i=e.size==="sm",l=sB[i?"sm":"md"];return(0,G.jsxs)("div",{className:i?"hb-card-ring-wrap hb-card-ring-wrap-sm":"hb-card-ring-wrap",children:[(0,G.jsxs)("svg",{className:i?"hb-card-ring hb-card-ring-sm":"hb-card-ring",viewBox:"0 0 40 40",width:l,height:l,role:"img","aria-label":OT(e),children:[(0,G.jsx)("title",{children:OT(e)}),e.stages.map((s,u)=>{let c=e.at===u;return(0,G.jsx)("circle",{cx:"20",cy:"20",r:16,fill:"none",stroke:c?o:"var(--hb-line-strong, var(--hb-line))",strokeOpacity:c?1:.55,strokeWidth:c?4.6:3,strokeLinecap:"round",strokeDasharray:`${a} ${n-a}`,transform:`rotate(${u*90-90} 20 20)`},u)})]}),(0,G.jsx)("span",{className:"hb-card-ring-caption",title:r,children:r})]})}var DT=64,lg=20;function cB(e){let t=Math.min(...e),n=Math.max(...e),a=1.5,r=lg-2*a,o=l=>n===t?lg/2:a+(1-(l-t)/(n-t))*r,i=l=>l/(e.length-1)*DT;return e.map((l,s)=>`${s?"L":"M"}${BT(i(s))} ${BT(o(l))}`).join("")}function BT(e){return Math.round(e*10)/10}function dB({values:e}){return(0,G.jsx)("svg",{className:"hb-card-spark",viewBox:`0 0 ${DT} ${lg}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,G.jsx)("path",{d:cB(e)})})}function sg(e){return e.trim().toLowerCase()==="unknown"}function pB(e){let t=(e.metrics??[]).some(a=>sg(a.value)),n=e.ring?.label?sg(e.ring.label):!1;return t||n}function OT(e){let t=`Lifecycle ${e.stages.join(" to ")}`,n=e.at!==void 0?`, now ${e.stages[e.at]}`:"",a=e.label?`, health ${e.label}`:"";return`${t}${n}${a}`}function hB(e){let t=e.status?`, ${e.status}`:"",n=e.needs?.text?`, needs you: ${e.needs.text}`:"",a=e.tags&&e.tags.length?`, ${e.tags.join(", ")}`:"",r=e.stale?", stale":"";return`${e.title}${t}${n}${a}${r}`}var fB=14,bB=3,mB=3,gB=24,xB=["active","parked","done","archived"],yB=["good","warn","bad","neutral"],vB=2,wB=60;function ug(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return yB.includes(t)?t:void 0}function kB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return xB.includes(t)?t:void 0}function SB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="sm"?"sm":t==="md"?"md":void 0}function $T(e,t,n,a){let r=te([e.items,e.cards]),o=r?UT(r,t.at("items"),n,a):[],i=o.length?o:void 0,l=!i&&Array.isArray(e.shelves)?TB(e.shelves,t.at("shelves"),n,a):void 0;if(!i&&!l)return t.drop("cards needs items or shelves");let s=e.columns===1?1:e.columns===2?2:e.columns===3?3:void 0;return _({type:"cards",columns:s,items:i,shelves:l})}function UT(e,t,n,a){let r=[];return e.forEach((o,i)=>{let l=NB(o);if(!l){t.at(i).drop("card has no title");return}if([l.action,l.secondary].find(u=>u?.run&&ze(u.run))){t.at(i).drop(fn);return}r.push({...l,...qe(o,t.at(i),n,a)})}),r.length?$(r,fB,t,"cards"):[]}function TB(e,t,n,a){let r=[];return e.forEach((o,i)=>{let l=o&&typeof o=="object"?L(o.label,60):void 0;if(!l){t.at(i).drop("shelf has no label");return}let s=Array.isArray(o.items)?UT(o.items,t.at(i).at("items"),n,a):[];if(!s.length){t.at(i).drop("shelf has no card with a title");return}r.push({label:l,items:s})}),r.length?r:void 0}function NB(e){if(!e||typeof e!="object")return null;let t=L(e.title,80);return t?_({title:t,id:L(e.id,40),status:kB(e.status),span:e.span===1||e.span===2?e.span:void 0,ring:CB(e.ring),metrics:EB(e.metrics),needs:BB(e.needs),freshness:L(e.freshness,60),stale:typeof e.stale=="boolean"?e.stale:void 0,tags:RB(e.tags),action:HT(e.action),secondary:HT(e.secondary),owner:L(e.owner,40),milestone:L(e.milestone,60),trend:L(e.trend,20),budget:L(e.budget,40),arr:L(e.arr,40)}):null}function AB(e){return typeof e=="string"&&e.trim()!==""?e.trim():void 0}function CB(e){if(!e||typeof e!="object"||!Array.isArray(e.stages))return;let t=e.stages.filter(r=>typeof r=="string"&&r.trim()!=="").map(r=>r.trim()).slice(0,4);if(t.length!==4)return;let n=Number.isInteger(e.at)&&e.at>=0&&e.at<=3?e.at:void 0,a=SB(e.size);return _({stages:t,at:n,label:AB(e.label),tone:ug(e.tone),size:a})}function EB(e){if(!Array.isArray(e))return;let t=[];for(let n of e){if(!n||typeof n!="object")continue;let a=L(n.label,60),r=L(n.value,60)??(D(n.value)!==null?String(n.value):void 0);if(!(!a||r===void 0)&&(t.push(_({label:a,value:r,tone:ug(n.tone),trend:MB(n.trend)})),t.length>=bB))break}return t.length?t:void 0}function MB(e){if(!Array.isArray(e))return;let t=e.map(D).filter(n=>n!==null);return t.length>=vB?t.slice(-wB):void 0}function RB(e){if(!Array.isArray(e))return;let t=[];for(let n of e){let a=L(n,gB);if(a&&t.push(a),t.length>=mB)break}return t.length?t:void 0}function BB(e){if(!e||typeof e!="object")return;let t=L(e.text,160);return t?_({text:t,tone:ug(e.tone)}):void 0}function HT(e){if(!e||typeof e!="object")return;let t=L(e.label,60);if(t)return _({label:t,run:L(e.run,300),url:fk(e.url)})}var cg=S(I(),1);var lt=S(N(),1),OB={todo:"\u25CB",doing:"\u25D0",blocked:"\u2715",done:"\u25CF"},zB={todo:"neutral",doing:"good",blocked:"bad",done:"good"},_B={low:"neutral",med:"warn",high:"bad"};function IT({items:e,title:t}){let{send:n}=(0,cg.useContext)(ue),{chatActions:a}=(0,cg.useContext)(J);return(0,lt.jsxs)("figure",{className:"hb-tasks",children:[t&&(0,lt.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,lt.jsx)("ul",{className:"hb-task-list",children:e.map((r,o)=>(0,lt.jsx)(LB,{task:r,id:`items.${o}`,onRun:a&&r.run?()=>n(r.run):void 0},o))})]})}function LB({task:e,id:t,onRun:n}){let a=Xe({info:e.info,title:e.infoTitle??e.title,meta:[e.owner,e.due].filter(Boolean).join(" \xB7 ")||void 0,id:t}),r=e.status??"todo",o=(0,lt.jsxs)(lt.Fragment,{children:[(0,lt.jsx)("span",{className:`hb-task-box hb-tone-${zB[r]}`,"aria-hidden":"true",children:OB[r]}),(0,lt.jsxs)("span",{className:"hb-task-text",children:[(0,lt.jsx)("span",{className:`hb-task-title${r==="done"?" hb-task-done":""}`,children:e.title}),(e.owner||e.due||e.priority)&&(0,lt.jsxs)("span",{className:"hb-task-meta",children:[e.owner&&(0,lt.jsx)("span",{className:"hb-task-owner",children:e.owner}),e.due&&(0,lt.jsx)("span",{className:"hb-task-due",children:e.due}),e.priority&&(0,lt.jsx)("span",{className:`hb-task-prio hb-tone-${_B[e.priority]}`,children:e.priority})]}),e.note&&(0,lt.jsx)("span",{className:"hb-task-note",children:e.note})]})]}),i=`${e.title}, ${r}${e.owner?`, ${e.owner}`:""}`,l=e.run?(0,lt.jsx)("button",{type:"button",className:"hb-task-hit",disabled:!n,title:n?void 0:"No chat here.",onClick:n,children:o}):a.has?(0,lt.jsx)("div",{className:"hb-task-hit hb-task-static hb-task-open",onClick:a.open,children:o}):(0,lt.jsx)("div",{className:"hb-task-hit hb-task-static",children:o});return(0,lt.jsxs)("li",{className:a.has?"hb-task hb-task-has":"hb-task","aria-label":i,children:[l,a.mark,a.peek]})}var DB=40,HB=["todo","doing","blocked","done"],$B=["low","med","high"];function UB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return HB.includes(t)?t:void 0}function IB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return $B.includes(t)?t:void 0}function jT(e,t,n,a){let r=Array.isArray(e.items)?e.items:void 0;if(!r)return t.drop("tasks needs items");let o=[];return r.forEach((i,l)=>{let s=i&&typeof i=="object"?L(i.title,140):void 0;if(!s){t.at("items").at(l).drop("task needs a title");return}if(ze(i.run)){t.at("items").at(l).drop(fn);return}o.push(_({title:s,owner:L(i.owner,40),due:L(i.due,40),status:UB(i.status),priority:IB(i.priority),note:L(i.note,200),run:L(i.run,300),...qe(i,t.at("items").at(l),n,a)}))}),o.length?_({type:"tasks",title:L(e.title,80),items:$(o,DB,t,"tasks")}):t.drop("tasks has no titled task")}var YT=S(I(),1);var Yr=S(N(),1);function GT({title:e,body:t,sources:n,model:a}){let{externalResources:r}=(0,YT.useContext)(J);return(0,Yr.jsxs)("figure",{className:"hb-result",children:[e&&(0,Yr.jsx)("figcaption",{className:"hb-result-title",children:e}),(0,Yr.jsx)("p",{className:"hb-result-body",children:t}),n&&n.length>0&&(0,Yr.jsx)("ul",{className:"hb-result-sources",children:n.map((o,i)=>(0,Yr.jsx)("li",{children:r&&o.url?(0,Yr.jsx)("a",{href:o.url,target:"_blank",rel:"noreferrer",children:o.label}):o.label},i))}),a&&(0,Yr.jsxs)("div",{className:"hb-result-model",children:["by ",a]})]})}var jB=6;function XT(e,t){let n=L(e.body,2e3);if(!n)return t.drop("result needs body text");let a=Array.isArray(e.sources)?e.sources.map(r=>{let o=r&&typeof r=="object"?L(r.label,80):void 0;return o?_({label:o,url:we(r.url)}):null}).filter(Boolean).slice(0,jB):[];return _({type:"result",title:L(e.title,80),body:n,sources:a.length?a:void 0,model:L(e.model,60)})}var dg=S(I(),1);var Ia=S(N(),1);function qT({items:e,title:t}){let{send:n}=(0,dg.useContext)(ue),{chatActions:a}=(0,dg.useContext)(J);return(0,Ia.jsxs)("figure",{className:"hb-suggestions",children:[t&&(0,Ia.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,Ia.jsx)("ul",{className:"hb-sug-list",children:e.map((r,o)=>(0,Ia.jsxs)("li",{className:"hb-sug",children:[(0,Ia.jsx)("span",{className:"hb-sug-text",children:r.text}),r.reason&&(0,Ia.jsx)("span",{className:"hb-sug-reason",children:r.reason}),(r.accept||r.skip)&&(0,Ia.jsxs)("span",{className:"hb-sug-actions",children:[r.accept&&(0,Ia.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-accept",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>n(r.accept):void 0,children:"Accept"}),r.skip&&(0,Ia.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-skip",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>n(r.skip):void 0,children:"Skip"})]})]},o))})]})}var YB=20;function KT(e,t){let n=Array.isArray(e.items)?e.items:void 0;if(!n)return t.drop("suggestions needs items");let a=[];return n.forEach((r,o)=>{if(!r||typeof r!="object"){t.at("items").at(o).drop("suggestion needs text");return}let i=L(r.text,200);if(!i){t.at("items").at(o).drop("suggestion needs text");return}if(ze(r.accept)||ze(r.skip)){t.at("items").at(o).drop(fn);return}a.push(_({text:i,reason:L(r.reason,200),accept:L(r.accept,300),skip:L(r.skip,300)}))}),a.length?_({type:"suggestions",title:L(e.title,80),items:$(a,YB,t,"suggestions")}):t.drop("suggestions has no suggestion with text")}var ZT=S(I(),1);var GB="unknown";function XB(e){return typeof e=="string"&&e.trim().toLowerCase()===GB}function qB(e,t){if(!(t in e))return"absent";let n=e[t];return n===null?"null":XB(n)?"unknown":"known"}function KB(e,t){return t.filter(n=>["null","unknown"].includes(qB(e,n)))}function Pn(e,t=300){return typeof e=="string"?e.trim().slice(0,t):""}function VT(e,t,n=300){for(let a of t){let r=Pn(e[a],n);if(r)return r}return""}function VB(e){let t=[];(Pn(e.run)||Pn(e.url)||Pn(e.ask))&&t.push({label:VT(e,["title","name","label","text"]),run:Pn(e.run)||void 0,url:Pn(e.url)||void 0,ask:Pn(e.ask)||void 0});for(let n of["action","secondary"]){let a=e[n];if(a&&typeof a=="object"&&Pn(a.label)){let r=a;t.push({label:Pn(r.label,40),run:Pn(r.run)||void 0,url:Pn(r.url)||void 0,ask:Pn(r.ask)||void 0})}}return t}function FT(e,t,n,a={}){let r=typeof t=="string"?{title:t}:t&&typeof t=="object"?t:{},o=VT(r,a.titleFields??["title","name","label","text"],a.titleLimit??300),i=Pn(r.id,40)||String(n),l=a.detail??"",s=KB(r,a.unknown??[]),u=[l,s.length?`unknown: ${s.join(", ")}`:""].filter(Boolean).join("; ");return{kind:e,index:n,identity:i,title:o,detail:l,actions:VB(r),stateKey:`${e}:${i}`,accessibilityLabel:o,accessibilityDescription:u,unknownFields:s}}var ge=S(N(),1),QT={pending:void 0,active:"In progress",blocked:"Blocked",skipped:"Skipped"};function pg(e,t,n){let a=FT("checklist",e,t,{titleFields:["text","title"],detail:e.note,unknown:["owner","note","state"]}),r=n?"done":e.state?QT[e.state]?.toLowerCase()??e.state:"not started",o=e.sourceIds?.length?`, sources ${e.sourceIds.join(", ")}`:"";return`${a.accessibilityLabel}, ${r}${o}`}function WT({title:e,numbered:t,items:n,ticked:a,path:r,density:o}){let[i,l]=PB(r,a,n.length),s=(0,ZT.useId)(),u=i.length,c=u===n.length,p=n.filter((g,m)=>!i.includes(m)),d=p.filter(g=>g.state==="blocked").length,h=p.filter(g=>g.state==="skipped").length,f=n.some(g=>g.state)?QB(n,i):-1,x=o==="compact"&&!n.some(g=>g.info?.length);function v(g,m){let b=i.includes(m),y=b?void 0:g.state,w=y?QT[y]:void 0,k=`${s}-label-${m}`,T=w?`${s}-state-${m}`:void 0,O=g.owner?`${s}-owner-${m}`:void 0,M=g.note?`${s}-note-${m}`:void 0,B=g.sourceIds?.length?`${s}-source-${m}`:void 0,U=[T,O,M,B].filter(Boolean).join(" ")||void 0,H=["hb-check",b?"hb-check-on":y?`hb-check-${y}`:"",f===m?"hb-check-pointer":""];return(0,ge.jsx)(FB,{item:g,id:`items.${m}`,children:(0,ge.jsxs)("button",{type:"button",role:"checkbox","aria-checked":b,"aria-current":f===m?"step":void 0,"aria-labelledby":k,"aria-describedby":U,onClick:()=>l(m),className:H.join(" ").trim(),children:[(0,ge.jsx)("span",{className:"hb-check-mark",children:b?(0,ge.jsx)(fe,{name:"check",size:13,stroke:3}):t?m+1:null}),(0,ge.jsxs)("span",{className:"hb-check-text",children:[(0,ge.jsxs)("span",{className:"hb-check-line",children:[(0,ge.jsx)("span",{className:"hb-check-label",id:k,children:(0,ge.jsx)(Z,{text:g.text})}),w&&(0,ge.jsx)("span",{className:"hb-check-state",id:T,children:w}),g.owner&&(0,ge.jsx)("span",{className:"hb-check-owner",id:O,children:g.owner})]}),g.note&&(0,ge.jsx)("span",{className:"hb-check-note",id:M,children:g.note}),g.sourceIds?.length&&(0,ge.jsxs)("span",{className:"hb-check-source",id:B,children:["sources ",g.sourceIds.join(", ")]})]})]})},m)}return(0,ge.jsxs)("div",{className:"hb-card hb-checklist",children:[(0,ge.jsxs)("div",{className:"hb-checklist-head",children:[e&&(0,ge.jsx)("span",{className:"hb-card-title",children:(0,ge.jsx)(Z,{text:e})}),(0,ge.jsx)("span",{className:c?"hb-checklist-count hb-checklist-count-done":"hb-checklist-count","aria-live":"polite",children:ZB(u,n.length,d,h)})]}),(0,ge.jsx)("div",{className:"hb-checklist-track","aria-hidden":"true",children:(0,ge.jsx)("span",{className:"hb-checklist-fill",style:{transform:`scaleX(${u/(n.length||1)})`}})}),x&&(0,ge.jsx)("div",{className:"hb-checklist-compact",role:"group","aria-label":e??"Phases",children:n.map((g,m)=>{let b=i.includes(m),y=b?void 0:g.state,w=["hb-check-seg",b?"hb-check-on":y?`hb-check-${y}`:"",f===m?"hb-check-pointer":""];return(0,ge.jsx)("button",{type:"button",role:"checkbox","aria-checked":b,"aria-current":f===m?"step":void 0,"aria-label":pg(g,m,b),title:pg(g,m,b),onClick:()=>l(m),className:w.join(" ").trim(),children:(0,ge.jsx)("span",{className:"hb-sr",children:pg(g,m,b)})},m)})}),!x&&WB(n).map((g,m)=>g.label?(0,ge.jsxs)("div",{className:"hb-checklist-group",role:"group","aria-labelledby":`${s}-group-${m}`,children:[(0,ge.jsx)("div",{className:"hb-checklist-group-label",id:`${s}-group-${m}`,children:(0,ge.jsx)(Z,{text:g.label})}),g.rows.map(({item:b,index:y})=>v(b,y))]},m):(0,ge.jsx)("div",{className:"hb-checklist-plain",children:g.rows.map(({item:b,index:y})=>v(b,y))},m))]})}function FB({item:e,id:t,children:n}){let a=Xe({info:e.info,title:e.infoTitle??e.text,id:t});return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:a.has?"hb-checklist-row hb-checklist-row-info":"hb-checklist-row",children:[n,a.mark]}),a.peek]})}function ZB(e,t,n,a){let r=e===t?"All done":`${e} of ${t} done`,o=[n?`${n} blocked`:"",a?`${a} skipped`:""].filter(Boolean);return o.length?`${r}, ${o.join(", ")}`:r}function QB(e,t){let n=r=>!t.includes(r),a=e.findIndex((r,o)=>r.state==="active"&&n(o));return a>=0?a:e.findIndex((r,o)=>r.state==="pending"&&n(o))}function WB(e){let t=[];return e.forEach((n,a)=>{let r=t[t.length-1],o={item:n,index:a};n.group?r?.label===n.group?r.rows.push(o):t.push({label:n.group,rows:[o]}):r&&!r.label?r.rows.push(o):t.push({rows:[o]})}),t}function PB(e,t,n){let[a,r]=ca({path:e,door:"always",standaloneDurable:!0,initial:()=>t,revive:o=>jk(o,n),stored:o=>o});return[a,o=>r(Ik(a,o))]}var JB="item state is pending, active, done, blocked or skipped",eO={pending:"pending",todo:"pending","to do":"pending",active:"active","in progress":"active",doing:"active",done:"done",complete:"done",completed:"done",blocked:"blocked",skipped:"skipped"},tO=40;function JT(e,t,n,a){let r=nO(e,t,n,a);if(!r.length)return t.drop("checklist has no item with text");let o=$(r,tO,t,"items"),i=[],l=[];o.forEach((p,d)=>{i.push(_({text:p.text,group:p.group,id:p.id,state:p.state,owner:p.owner,note:p.note,sourceIds:p.sourceIds,info:p.info,infoTitle:p.infoTitle})),p.done&&l.push(d)});let s=e.numbered===!0||e.ordered===!0,u=E([e.title,e.label],80),c=rO(e.density);return _({type:"checklist",title:u,numbered:s,items:i,ticked:l,path:t.path,density:c})}function nO(e,t,n,a){let r=[];return te([e.items,e.tasks,e.steps])?.forEach((l,s)=>{let u=PT(l,void 0,t.at("items").at(s),n,a);u?r.push(u):t.at("items").at(s).drop("item has no text")}),(te([e.groups,e.sections])??[]).forEach((l,s)=>{let u=E([l?.label,l?.title,l?.name],60);(te([l?.items,l?.tasks])??[]).forEach((p,d)=>{let h=PT(p,u,t.at("groups").at(s).at("items").at(d),n,a);h?r.push(h):t.at("groups").at(s).at("items").at(d).drop("item has no text")})}),r}function PT(e,t,n,a,r){if(typeof e=="string"){let u=E([e],160);return u?{text:u,group:t,done:!1}:null}if(!e||typeof e!="object")return null;let o=E([e.text,e.title,e.label,e.name],160);if(!o)return null;let i=E([e.group,e.section,e.category],60)??t,l=typeof e.id=="string"&&e.id.trim()?e.id.trim().slice(0,40):void 0,s=oO(e.state,n);return{text:o,group:i,id:l,done:e.done===!0||e.checked===!0||s==="done",state:s==="done"?void 0:s,owner:E([e.owner],40),note:E([e.note],120),sourceIds:aO(e.sourceIds??e.sources,n),...qe(e,n,a,r)}}function aO(e,t){if(!Array.isArray(e))return;let n=e.map(a=>typeof a=="string"&&a.trim()?a.trim().slice(0,40):void 0).filter(a=>a!==void 0).slice(0,4);return e.length>4&&t.drop("item keeps 4 source ids"),n.length?n:void 0}function rO(e){return typeof e=="string"&&e.trim().toLowerCase()==="compact"?"compact":void 0}function oO(e,t){if(e!=null){if(typeof e=="string"){let n=eO[e.trim().toLowerCase()];if(n)return n}t.drop(JB)}}var hg=S(I(),1);function eN(e){if(e<=4)return Math.max(1,e);let t=n=>e%n||n;return t(3)/3>t(4)/4?3:4}var ht=S(N(),1);function tN({title:e,cards:t}){let n=Yt(),[a,r]=(0,hg.useState)(()=>t.map(()=>!1)),o=l=>r(s=>s.map((u,c)=>c===l?!u:u)),i=n&&t.some(l=>l.image);return(0,ht.jsxs)("div",{className:"hb-flip",children:[e&&(0,ht.jsx)("div",{className:"hb-card-title",children:e}),(0,ht.jsx)("div",{className:i?"hb-flip-grid hb-flip-tall":"hb-flip-grid",style:{"--hb-flip-cols":eN(t.length)},children:t.map((l,s)=>(0,ht.jsx)(iO,{card:l,place:`${s+1} of ${t.length}`,turned:a[s]===!0,onTurn:()=>o(s)},s))})]})}function iO({card:e,place:t,turned:n,onTurn:a}){let r=Yt(),[o,i]=(0,hg.useState)(!1),l=r&&e.image&&!o?e.image:void 0,s=n?`${e.front}: ${e.back}`:`${e.front}, tap to see the answer`;return(0,ht.jsx)("button",{type:"button",className:"hb-flip-card",onClick:a,"aria-pressed":n,"aria-label":s,children:(0,ht.jsxs)("span",{className:n?"hb-flip-inner hb-flip-turned":"hb-flip-inner",children:[(0,ht.jsxs)("span",{className:"hb-flip-face hb-flip-front",children:[(0,ht.jsx)("span",{className:"hb-flip-label",children:t}),(0,ht.jsx)("span",{className:"hb-flip-question",children:(0,ht.jsx)(Z,{text:e.front})}),(0,ht.jsxs)("span",{className:"hb-flip-foot",children:[(0,ht.jsx)("span",{children:"Tap to turn"}),(0,ht.jsx)("span",{"aria-hidden":"true",children:"\u21BB"})]})]}),(0,ht.jsxs)("span",{className:"hb-flip-face hb-flip-back",children:[l&&(0,ht.jsx)("img",{src:l,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,ht.jsx)("span",{className:"hb-flip-label",children:"Answer"}),(0,ht.jsx)("span",{className:"hb-flip-answer",children:(0,ht.jsx)(Z,{text:e.back})})]})]})})}var lO=140,sO=260;function nN(e,t){let n=Array.isArray(e.cards)?e.cards:[],a=[];return n.forEach((r,o)=>{let i=Ve([r?.front,r?.question],lO),l=Ve([r?.back,r?.answer],sO);if(!i||!l){t.at("cards").at(o).drop("card needs a front and a back");return}a.push(_({front:i,back:l,image:we(r.image)}))}),a.length?_({type:"flip",title:L(e.title,60),cards:$(a,12,t,"cards")}):t.drop("flip has no cards")}var vn=S(I(),1);function Wl(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function rN(e,t,n){let a=t.left>=e.right-1||e.left>=t.right-1,r=l=>({x:(l.left+l.right)/2,y:(l.top+l.bottom)/2});if(!n)return a?[{x:e.right,y:r(e).y},{x:t.left,y:r(e).y}]:[{x:r(e).x,y:e.bottom},{x:r(t).x,y:t.top}];if(a){let l={x:r(e).x,y:e.top},s={x:r(t).x,y:t.top};return aN(l,{x:(l.x+s.x)/2,y:Math.min(e.top,t.top)-40},s)}let o={x:e.right,y:r(e).y},i={x:t.right,y:r(t).y};return aN(o,{x:Math.max(e.right,t.right)+34,y:(o.y+i.y)/2},i)}function aN(e,t,n,a=16){return Array.from({length:a+1},(r,o)=>{let i=o/a,l=1-i;return{x:l*l*e.x+2*l*i*t.x+i*i*n.x,y:l*l*e.y+2*l*i*t.y+i*i*n.y}})}function fg(e,t,n,a){let r=e.map(c=>c.holds??[]),o=c=>c===void 0?-1:e.findIndex(p=>p.id===c),i=bg(e,n),l=new Set,s=t.map(()=>0),u;for(let c of n.slice(0,a+1)){let p=o(c.node);p===0&&l.size&&(l=new Set,s=t.map(()=>0)),p>=0&&l.add(p);for(let[h,f]of Object.entries(c.holds??{})){let x=o(h);x>=0&&(r[x]=f)}let d=t.findIndex(h=>p>=h.from&&p<=h.to);if(d>=0){let h=t[d].count??1/0;s[d]=Math.min(h,Math.max(1,s[d])+(c.tick??0))}u=p>=0?p:void 0}return{holds:r,seen:i&&n.length?l:null,lit:u,layers:s}}function bg(e,t){return e.some(n=>n.holds)||t.some(n=>n.holds||n.send||n.tick)}var ie=S(N(),1),uO=88,cO=24,dO=16,pO=104,hO=420,fO=260,bO=3e3,mO=[];function gO(e,t,n,a=!1){return e*(a?pO:uO)+(e-1)*cO+t*dO<=n}function xO(e,t){let n=[];for(let a=0;a<e;a++){let r=t.find(o=>o.from===a);r?(n.push({start:a,end:r.to,group:r}),a=r.to):n.push({start:a,end:a})}return n}function iN({id:e,title:t,direction:n,nodes:a,groups:r=[]}){let o=(0,vn.useRef)(null),i=(0,vn.useRef)(null),l=(0,vn.useRef)([]),s=Jt(o),[u,c]=(0,vn.useState)(null),p=sk(e),d=p?.steps??mO,h=(0,vn.useMemo)(()=>fg(a,r,d,p?.at??0),[a,r,d,p?.at]),x=vO(p,a,r,h,i,l,o)??h,v=bg(a,d),g=x.holds.some(T=>T.length>0),m=(0,vn.useId)(),b=n==="down"||!gO(a.length,r.length,s,g),y=u===null?void 0:a[u],w=(T,O,M)=>(0,ie.jsxs)("li",{className:"hb-flow-step",children:[M&&(0,ie.jsx)(oN,{}),(0,ie.jsx)(wO,{node:T,chips:x.holds[O],lit:x.lit===O,idle:x.seen!==null&&!x.seen.has(O),open:u===O,panelId:m,boxRef:B=>{l.current[O]=B},onTap:()=>c(B=>B===O?null:O)})]},O);function k(T){T.key==="Escape"&&u!==null&&c(null)}return(0,ie.jsxs)("div",{className:"hb-card hb-flow",onKeyDown:k,children:[t&&(0,ie.jsx)("div",{className:"hb-card-title",children:t}),(0,ie.jsxs)("div",{ref:o,className:"hb-flow-box",children:[(0,ie.jsx)("ol",{className:`hb-flow-chain ${b?"hb-flow-down":"hb-flow-right"}`,children:xO(a.length,r).map(({start:T,end:O,group:M})=>M?(0,ie.jsxs)("li",{className:"hb-flow-step",style:{flexGrow:O-T+1},children:[T>0&&(0,ie.jsx)(oN,{}),(0,ie.jsxs)("div",{className:"hb-flow-group",children:[(0,ie.jsxs)("div",{className:"hb-flow-group-head",children:[(0,ie.jsx)("span",{className:"hb-flow-group-label",children:M.label}),M.count!==void 0&&(0,ie.jsx)(yO,{layer:x.layers[r.indexOf(M)],count:M.count})]}),(0,ie.jsx)("ol",{className:"hb-flow-chain",children:a.slice(T,O+1).map((B,U)=>w(B,T+U,U>0))})]})]},T):(0,ie.jsx)(vn.Fragment,{children:w(a[T],T,T>0)},T))}),v&&p&&(0,ie.jsx)("div",{ref:i,className:"hb-flow-packet","aria-hidden":"true"})]}),y?.note&&(0,ie.jsxs)("div",{id:m,className:"hb-flow-panel",role:"region","aria-label":y.label,children:[(0,ie.jsx)("div",{className:"hb-flow-panel-title",children:y.label}),(0,ie.jsx)("p",{className:"hb-flow-note",children:(0,ie.jsx)(Z,{text:y.note})})]})]})}function yO({layer:e,count:t}){return(0,ie.jsx)("span",{className:"hb-chip hb-chip-soft hb-flow-count",children:e?`layer ${e} of ${t}`:`\xD7 ${t}`})}function vO(e,t,n,a,r,o,i){let[l,s]=(0,vn.useState)(null);return(0,vn.useLayoutEffect)(()=>{let u=e&&e.from!==null&&e.at===e.from+1?e.steps[e.at]:void 0,c=r.current;if(!e||!u||!(u.send||u.tick)||!c||typeof c.animate!="function"||Wl()){s(null);return}let p=fg(t,n,e.steps,e.from),d=!0,h=null,f=v=>{let g=o.current[v],m=i.current?.getBoundingClientRect();if(!g||!m)return null;let b=g.getBoundingClientRect();return{left:b.left-m.left,top:b.top-m.top,right:b.right-m.left,bottom:b.bottom-m.top}},x=async(v,g,m)=>{let b=f(v),y=f(g);if(!b||!y)return d;let w=rN(b,y,g<=v);c.style.opacity="1",h=c.animate(w.map(k=>({transform:`translate(${k.x}px, ${k.y}px)`})),{duration:m,easing:"ease-in-out",fill:"forwards"});try{return await h.finished,d}catch{return!1}finally{c.style.opacity="0"}};return s(p),(async()=>{let v=u.tick?n.findIndex(g=>a.lit!==void 0&&a.lit>=g.from&&a.lit<=g.to):-1;if(v>=0){let{from:g,to:m}=n[v],b=Math.min(fO,bO/(2*u.tick));for(let y=1;y<=u.tick;y++){let w=p.layers.map((k,T)=>T===v?Math.min(n[v].count??1/0,Math.max(1,k)+y):k);if(!await x(m,g,b)||(s({...p,lit:g,layers:w}),!await x(g,m,b)))return;s({...p,lit:m,layers:w})}}u.send&&p.lit!==void 0&&a.lit!==void 0&&!await x(p.lit,a.lit,hO)||d&&s(null)})(),()=>{d=!1,h?.cancel()}},[e]),l}function wO({node:e,chips:t,lit:n,idle:a,open:r,panelId:o,boxRef:i,onTap:l}){let s=`hb-flow-node${n?" hb-flow-lit":""}${r?" hb-flow-open":""}${a?" hb-flow-idle":""}`,u=t.length>0&&(0,ie.jsx)(kO,{chips:t},JSON.stringify(t)),c=(0,ie.jsxs)(ie.Fragment,{children:[e.icon&&(0,ie.jsx)("span",{className:"hb-flow-icon",children:(0,ie.jsx)(fe,{name:e.icon,size:14})}),(0,ie.jsx)("span",{className:"hb-flow-label",children:e.label})]});return e.note?(0,ie.jsxs)("button",{ref:i,type:"button",className:s,"aria-expanded":r,"aria-controls":r?o:void 0,"aria-current":n?"step":void 0,onClick:l,children:[c,(0,ie.jsx)("span",{className:"hb-flow-more","aria-hidden":"true",children:r?"\u2212":"+"}),u]}):(0,ie.jsxs)("div",{ref:i,className:s,"aria-current":n?"step":void 0,children:[c,u]})}function kO({chips:e}){return(0,ie.jsx)("span",{className:"hb-flow-holds",children:e.map((t,n)=>(0,ie.jsx)("span",{className:t.accent?"hb-flow-chip hb-flow-chip-accent":"hb-flow-chip",children:t.text},n))})}function oN(){return(0,ie.jsx)("span",{className:"hb-flow-arrow","aria-hidden":"true",children:(0,ie.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,ie.jsx)("path",{d:"M4 12h15M13 6l6 6-6 6"})})})}var SO=10,TO=3,NO=10,AO=16,CO="group needs a label and a run of node ids next to each other";function lN(e,t){let n=te([e.nodes,e.stages])??[],a=[],r=new Set;if(n.forEach((l,s)=>{let u=E([l?.label,l?.title,l?.name],40);if(!u){t.at("nodes").at(s).drop("node needs a label");return}let c=No(l.id);c!==void 0&&r.has(c)&&(c=void 0),c!==void 0&&r.add(c);let p=mg(l.holds,t.at("nodes").at(s).at("holds"));a.push(_({id:c,label:u,icon:To(l.icon),note:E([l.note,l.text,l.description],280),holds:p}))}),a.length<2)return t.drop("flow needs at least 2 nodes");let o=$(a,SO,t,"nodes"),i=EO(e.groups,o,t);return _({type:"flow",id:No(e.id),title:L(e.title,80),direction:e.direction==="down"?"down":"right",nodes:o,groups:i.length?i:void 0})}function EO(e,t,n){if(!Array.isArray(e))return[];let a=[],r=new Set;return e.forEach((o,i)=>{let l=n.at("groups").at(i),s=L(o?.label,40),c=(Array.isArray(o?.nodes)?o.nodes:[]).map(x=>t.findIndex(v=>v.id!==void 0&&v.id===x)),p=c[0],d=c.length>0&&c.every((x,v)=>x>=0&&x===p+v);if(!s||!d){l.drop(CO);return}if(c.some(x=>r.has(x))){l.drop("groups can't share nodes");return}c.forEach(x=>r.add(x));let h=D(o.count),f=h!==null&&Number.isInteger(h)&&h>=2&&h<=100?h:void 0;o.count!==void 0&&f===void 0&&l.drop("count is a whole number from 2 to 100; left out"),a.push(_({label:s,from:p,to:c[c.length-1],count:f}))}),$(a,TO,n,"groups")}function mg(e,t){if(!Array.isArray(e))return;let n=[];for(let a of e){let r=rr(a&&typeof a=="object"?a.text:a,AO);r!==void 0&&n.push(_({text:r,accent:a?.tone==="accent"?!0:void 0}))}return $(n,NO,t,"chips")}var _t=S(I(),1);var uN=S(I(),1),Cu=Object.freeze({status:null,record:null}),cN=()=>()=>{};function sN(e){return e==="pending"||e==="sent"||e==="unknown"}var Tp=class{active=!1;entries=new Map;listeners=new Set;activate(){this.active=!0}dispose(){this.active=!1,this.entries.clear()}getSnapshot(t){return this.entries.get(t)?.snapshot??Cu}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});publish(t,n){this.entries.set(t,n);for(let a of[...this.listeners])if(this.listeners.has(a))try{a()}catch{}}begin(t){let n=this.getSnapshot(t);if(!this.active||n.record!==null||sN(n.status)||n.status==="drafted"||n.status==="blocked")return null;let a={};return this.publish(t,{snapshot:Object.freeze({status:"pending",record:null}),token:a}),a}finish(t,n,a,r,o){if(!this.active||this.entries.get(t)?.token!==n)return;let i={snapshot:Object.freeze({status:a,record:a==="sent"?r:null}),token:null};this.publish(t,i),a==="sent"&&this.active&&this.entries.get(t)===i&&o?.(r)}edit(t){let n=this.getSnapshot(t);return!this.active||n.record!==null||sN(n.status)?!1:(n.status!==null&&this.publish(t,{snapshot:Cu,token:null}),!0)}},Np=(0,uN.createContext)(null);var MO=12,RO=60,BO=100,gg=80,OO=80,zO=40,dN=20,_O=60,Eu=500,LO=["select","radio","checkbox","text","slider"],DO=/^[A-Za-z_][\w-]{0,39}$/,HO=["__proto__","constructor","prototype"],$O={select:"select",dropdown:"select",radio:"radio",choice:"radio",checkbox:"checkbox",checkboxes:"checkbox",multi:"checkbox",multiselect:"checkbox",text:"text",input:"text",textarea:"text",slider:"slider",range:"slider"};function hN(e,t){let n=te([e.fields,e.inputs,e.questions]);if(!n)return t.drop("form needs fields");let a=[];if(n.forEach((l,s)=>{let u=t.at("fields").at(s),c=jO(l,u);if(c){if(a.some(p=>p.id===c.id)){u.drop(`field id "${c.id}" is used twice`);return}a.push(c)}}),!a.length)return t.drop("form has no usable field");let r=E([e.title,e.label],80),o=UO(E([e.id,e.name],60),r),i=E([e.submit,e.button],24)??"Send";return _({type:"form",id:o,title:r,submit:i,fields:$(a,MO,t,"fields"),path:t.path})}function UO(e,t){return e||(t??"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"form-1"}function IO(e,t=BO){if(e.length<=t)return e;let n=e.slice(0,t-1),a=n.lastIndexOf(" ");return`${(a>t/2?n.slice(0,a):n).trimEnd()}\u2026`}function jO(e,t){if(!e||typeof e!="object")return t.drop("field is not an object");let n=String(e.kind??e.type??"").trim().toLowerCase(),a=$O[n];if(!a)return t.drop(`field kind "${n}" isn't one of ${LO.join(", ")}`);let r=E([e.id,e.name,e.key],200);if(!r)return t.drop("field needs an id");if(!DO.test(r))return t.drop('field id must be a word like "where" (letters, digits, _ or -)');if(HO.includes(r))return t.drop(`field id "${r}" is reserved`);let o=E([e.label,e.title],400),i=E([e.group,e.section],zO),l=_({id:r,label:o?IO(o):r,group:i,required:e.required===!0});if(a==="text")return XO(e,n,l);if(a==="slider")return qO(e,l,t);let s=GO(te([e.options,e.choices])??[],t);if(!s.length)return t.drop(`${a} needs options`);let u=s.map(d=>d.value);if(a==="checkbox"){let d=YO(e.value).map(h=>String(h)).filter(h=>u.includes(h));return{...l,kind:a,options:s,value:[...new Set(d)]}}let c=_r([e.value,e.default]),p=c!==void 0&&u.includes(c)?c:void 0;return _({...l,kind:a,options:s,value:p})}function YO(e){return Array.isArray(e)?e:e===void 0?[]:[e]}function GO(e,t){let n=[];for(let a of e){let r=!!a&&typeof a=="object",o=r?_r([a.value,a.id,a.label],gg):_r([a],gg);if(o===void 0||n.some(s=>s.value===o))continue;let i=(r?E([a.label,a.name],gg):void 0)??o,l=r?E([a.note,a.description],OO):void 0;n.push(_({value:o,label:i,note:l}))}return $(n,RO,t,"options")}function XO(e,t,n){let a=E([e.placeholder,e.hint],_O),r=e.multiline===!0||t==="textarea",o=E([e.value,e.default],Eu);return _({...n,kind:"text",placeholder:a,multiline:r,value:o})}function qO(e,t,n){let a=D(e.min)??0,r=D(e.max)??100;if(a>=r)return n.drop("slider needs min below max");let o=D(e.step),i=o!==null&&o>0?o:Rm((r-a)/100),l=xg(D(e.value)??D(e.default)??a,a,r,i);return _({...t,kind:"slider",min:a,max:r,step:i,value:l,unit:E([e.unit],12),ends:KO(e.ends)})}function KO(e){if(!Array.isArray(e)||e.length!==2)return;let t=E([e[0]],dN),n=E([e[1]],dN);return t&&n?[t,n]:void 0}function xg(e,t,n,a){let r=Math.min(n,Math.max(t,e)),o=Math.min(n,t+Math.round((r-t)/a)*a);return Number(o.toFixed(Math.max(pN(a),pN(t))))}function pN(e){let t=String(e),n=t.indexOf(".");return n===-1?0:t.length-n-1}function Mu(e){let t={};for(let n of e.fields)n.kind==="checkbox"?t[n.id]=[...n.value]:n.kind==="slider"?t[n.id]=n.value:n.kind==="text"?t[n.id]=n.value??"":t[n.id]=n.value??null;return t}function fN(e){return typeof e=="number"?!0:Array.isArray(e)?e.length>0:typeof e=="string"&&e.trim()!==""}function bN(e,t,n){return n?!1:e.fields.every(a=>!a.required||fN(t[a.id]))}function VO(e,t){if(!fN(t??null))return"";if(e.kind==="slider")return Da(t,e.unit);if(e.kind==="text")return String(t).trim().split(/\s*\n\s*/).join(" / ");let n=a=>e.options.find(r=>r.value===a)?.label??a;return e.kind==="checkbox"?t.map(n).join(", "):n(String(t))}function yg(e,t){let n=e[t].group;return n?e[t-1]?.group!==n:!1}function mN(e,t){let n=[e.title?`Form: ${e.title} (${e.id})`:`Form: ${e.id}`];return e.fields.forEach((a,r)=>{yg(e.fields,r)&&n.push(`\u2014 ${a.group} \u2014`),n.push(`${a.label}: ${VO(a,t[a.id])||"(none)"}`)}),n.join(`
`)}function gN(e){return{sent:!0,values:{...e}}}function vg(e,t){if(!e||typeof e!="object"||e.sent!==!0)return null;let n=e.values,a=Mu(t);if(!n||typeof n!="object"||Array.isArray(n))return a;for(let r of t.fields){if(!Object.prototype.hasOwnProperty.call(n,r.id))continue;let o=yN(r,n[r.id]);o!==void 0&&(a[r.id]=o)}return a}function xN(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=Mu(t);for(let r of t.fields){if(!Object.prototype.hasOwnProperty.call(n,r.id))continue;let o=yN(r,n[r.id]);o!==void 0&&(a[r.id]=o)}return a}function yN(e,t){if(e.kind==="slider")return typeof t=="number"&&isFinite(t)?xg(t,e.min,e.max,e.step):void 0;if(e.kind==="text")return typeof t=="string"&&t.length<=Eu?t:void 0;let n=e.options.map(a=>a.value);return e.kind==="checkbox"?Array.isArray(t)?n.filter(a=>t.includes(a)):void 0:t===null?null:typeof t=="string"&&n.includes(t)?t:void 0}var ne=S(N(),1);function vN(e){let{send:t,blockId:n,sessionScope:a}=(0,_t.useContext)(ue),r=(0,_t.useContext)(ir),{chatActions:o,completeDraftedForms:i}=(0,_t.useContext)(J),l=(0,_t.useContext)(Np),s=(0,_t.useContext)(Lr),u=(0,_t.useContext)(lr),c=JSON.stringify(e),p=l!==null&&r!==null?JSON.stringify([u,r,c]):null,d=(0,_t.useSyncExternalStore)(l?.subscribe??cN,()=>l!==null&&p!==null?l.getSnapshot(p):Cu,()=>Cu),[h,f]=ca({door:"identity",field:"~v",initial:()=>Mu(e),revive:j=>xN(j,e),stored:j=>j}),[x,v]=ca({path:e.path,door:"always",standaloneDurable:!0,initial:()=>null,revive:j=>vg(j,e)!==null?j:null,stored:j=>j}),g=x??d.record,[m,b]=(0,_t.useState)(null),y=p===null?m:d.status,w=(0,_t.useRef)(null),k=(0,_t.useRef)(null),T=(0,_t.useRef)({record:g,setRecord:v});(0,_t.useLayoutEffect)(()=>{T.current={record:g,setRecord:v}});function O(j){w.current=j,b(j)}(0,_t.useLayoutEffect)(()=>{let j={};return k.current=j,w.current==="pending"&&O("unknown"),()=>{k.current=null}},[n,a,r,c,o]);let M=g!==null,U=(g!==null?vg(g,e):null)??h,H=M||y==="pending"||y==="unknown"||y==="sent",Y=o&&!H&&!(y==="drafted"||y==="blocked")&&bN(e,U,M);function xe(j,F){if(l!==null&&p!==null){if(T.current.record!==null||!l.edit(p))return;f({...U,[j]:F});return}T.current.record!==null||w.current==="pending"||w.current==="unknown"||w.current==="sent"||(w.current!==null&&O(null),f({...U,[j]:F}))}async function Ie(){let j=k.current;if(!Y||T.current.record!==null)return;let F=null;if(l!==null&&p!==null){if(F=l.begin(p),F===null)return}else{if(j===null||w.current==="pending"||w.current==="sent"||w.current==="unknown"||w.current==="drafted"||w.current==="blocked")return;O("pending")}let Ft=gN(U),ja="unknown";try{let he=await t(mN(e,Ft.values));typeof he=="string"&&Object.prototype.hasOwnProperty.call(La,he)&&(ja=he)}catch{}if(l!==null&&p!==null&&F!==null){l.finish(p,F,ja,Ft,s!==null&&e.path.length>0?he=>{s.edit(e.path,he)}:void 0);return}if(k.current===j){if(T.current.record!==null){O("sent");return}(ja==="sent"||ja==="drafted"&&i===!0&&l===null)&&T.current.setRecord(Ft),O(ja)}}return(0,ne.jsxs)("form",{className:M?"hb-card hb-form hb-form-sent":"hb-card hb-form","aria-disabled":H,onSubmit:j=>{j.preventDefault(),Ie()},onKeyDown:j=>{let F=j.target;j.defaultPrevented||j.key!=="Enter"||j.nativeEvent.isComposing||j.keyCode===229||j.altKey||j.ctrlKey||j.metaKey||j.shiftKey||!(F instanceof HTMLInputElement)||F.type!=="text"||F.form!==j.currentTarget||(j.preventDefault(),j.repeat||Ie())},children:[e.title&&(0,ne.jsx)("div",{className:"hb-card-title",children:(0,ne.jsx)(Z,{text:e.title})}),(0,ne.jsx)("fieldset",{disabled:H,children:e.fields.map((j,F)=>(0,ne.jsxs)("div",{children:[yg(e.fields,F)&&(0,ne.jsx)("div",{className:"hb-form-group",children:(0,ne.jsx)(Z,{text:j.group})}),(0,ne.jsx)(FO,{field:j,value:U[j.id],onChange:Ft=>xe(j.id,Ft)})]},j.id))}),(0,ne.jsxs)("div",{className:"hb-form-foot",children:[!o&&!M&&(0,ne.jsx)("span",{role:"note",children:"Sending unavailable in this view."}),M&&(0,ne.jsx)("span",{className:"hb-form-done",role:"status",children:"\u2713 Sent"}),!M&&y!==null&&y!=="sent"&&(0,ne.jsx)("span",{className:"hb-form-note",role:"status",children:y==="pending"?"Sending\u2026":La[y]}),(0,ne.jsx)("button",{type:"submit",className:"hb-pill hb-pill-solid",disabled:!Y,onClick:j=>{j.preventDefault(),Ie()},children:e.submit})]})]})}function FO({field:e,value:t,onChange:n}){if(e.kind==="slider"){let a=typeof t=="number"?t:e.value;return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsxs)("span",{className:"hb-calc-head",children:[(0,ne.jsx)("span",{className:"hb-calc-label",children:(0,ne.jsx)(Z,{text:e.label})}),(0,ne.jsx)("span",{className:"hb-calc-value",children:Da(a,e.unit)})]}),(0,ne.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:a,onChange:r=>n(Number(r.target.value))}),e.ends&&(0,ne.jsxs)("span",{className:"hb-form-ends",children:[(0,ne.jsx)("span",{children:e.ends[0]}),(0,ne.jsx)("span",{children:e.ends[1]})]})]})}if(e.kind==="text"){let r={className:"hb-input",value:typeof t=="string"?t:"",maxLength:Eu,placeholder:e.placeholder};return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(Z,{text:e.label})}),e.multiline?(0,ne.jsx)("textarea",{...r,rows:3,onChange:o=>n(o.target.value)}):(0,ne.jsx)("input",{type:"text",...r,onChange:o=>n(o.target.value)})]})}if(e.kind==="select"){let a=e.options.find(r=>r.value===t);return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(Z,{text:e.label})}),(0,ne.jsxs)("select",{className:"hb-input",value:a?a.value:"",onChange:r=>n(r.target.value),children:[!a&&(0,ne.jsx)("option",{value:"",disabled:!0,children:"Choose\u2026"}),e.options.map(r=>(0,ne.jsx)("option",{value:r.value,children:r.label},r.value))]}),a?.note&&(0,ne.jsx)("span",{className:"hb-form-note",children:a.note})]})}return(0,ne.jsx)(ZO,{field:e,value:t,onChange:n})}function ZO({field:e,value:t,onChange:n}){let a=e.kind==="radio",r=a?[String(t??"")]:Array.isArray(t)?t:[];function o(i){if(a)return n(i.value);let l=r.includes(i.value)?r.filter(s=>s!==i.value):[...r,i.value];n(e.options.map(s=>s.value).filter(s=>l.includes(s)))}return(0,ne.jsxs)("div",{className:"hb-form-field",role:a?"radiogroup":"group","aria-label":e.label,children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(Z,{text:e.label})}),(0,ne.jsx)("div",{className:"hb-options",children:e.options.map(i=>{let l=r.includes(i.value);return(0,ne.jsxs)("button",{type:"button",role:a?"radio":"checkbox","aria-checked":l,onClick:()=>o(i),className:l?"hb-option hb-option-on":"hb-option",children:[i.label,i.note&&(0,ne.jsx)("span",{className:"hb-option-note",children:i.note})]},i.value)})})]})}var Cp=S(I(),1);function wN(e){let t=1/0,n=-1/0;for(let a of e)for(let r of a)r!==null&&(t=Math.min(t,r),n=Math.max(n,r));return t===1/0?{low:0,high:0}:{low:t,high:n}}function kN(e,t,n){if(e===null)return"var(--hb-well)";let a,r;if(n==="diverging"){let i=Math.max(Math.abs(t.low),Math.abs(t.high));a=e<0?"--hb-warn":"--hb-good",r=i===0?0:Math.abs(e)/i}else{let i=t.high-t.low;a="--hb-accent",r=i===0?1:(e-t.low)/i}let o=Math.round(10+60*r);return`color-mix(in srgb, var(${a}) ${o}%, transparent)`}function Ap(e,t){if(e===null)return"\u2013";let n=Number.isInteger(e)?String(e):e.toFixed(1);return t?t==="%"?`${n}%`:`${n} ${t}`:n}var Sa=S(N(),1),QO=6;function SN({title:e,rows:t,cols:n,values:a,unit:r,scale:o}){let[i,l]=(0,Cp.useState)(null),s=wN(a),u=n.length<=QO;return(0,Sa.jsxs)("div",{className:"hb-card hb-heatmap",children:[e&&(0,Sa.jsx)("div",{className:"hb-card-title",children:e}),(0,Sa.jsxs)("div",{className:"hb-heat-grid",style:{gridTemplateColumns:`minmax(0, max-content) repeat(${n.length}, minmax(0, 1fr))`},role:"table","aria-label":e??"Heat map",children:[(0,Sa.jsx)("span",{}),n.map((c,p)=>(0,Sa.jsx)("span",{className:"hb-heat-col",role:"columnheader",children:c},p)),t.map((c,p)=>(0,Sa.jsxs)(Cp.Fragment,{children:[(0,Sa.jsx)("span",{className:"hb-heat-row",role:"rowheader",children:c}),n.map((d,h)=>{let f=a[p][h];return(0,Sa.jsx)("button",{type:"button",className:"hb-heat-cell",style:{background:kN(f,s,o)},onClick:()=>l({row:p,col:h}),"aria-label":`${c}, ${d}: ${f===null?"no data":Ap(f,r)}`,children:u&&f!==null?Ap(f,r):""},h)})]},p))]}),i&&(0,Sa.jsxs)("div",{className:"hb-heat-picked",children:[t[i.row]," \xB7 ",n[i.col],": ",(0,Sa.jsx)("b",{children:Ap(a[i.row][i.col],r)})]})]})}var TN=12;function AN(e,t){let n=NN(e.cols),a=NN(e.rows),r=Array.isArray(e.values)?e.values:[];if(!n.length||!a.length||!r.length)return t.drop("heatmap needs rows, cols and values");let o=$(n,TN,t,"cols"),i=[],l=[];if(a.forEach((c,p)=>{let d=r[p];if(!Array.isArray(d)){t.at("values").at(p).drop(`no values for row "${c}"`);return}if(d.length<o.length){t.at("values").at(p).drop(`row "${c}" has ${d.length} values, the heatmap has ${o.length} columns`);return}i.push(c),l.push(o.map((h,f)=>D(d[f])))}),!i.length)return t.drop("heatmap has no usable row");let s=$(i,TN,t,"rows"),u=l.slice(0,s.length);return _({type:"heatmap",title:L(e.title,80),rows:s,cols:o,values:u,unit:L(e.unit,12),scale:WO(e.scale,u)})}function NN(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let a=rr(n,24);a!==void 0&&t.push(a)}return t}function WO(e,t){return e==="sequential"||e==="diverging"?e:t.some(a=>a.some(r=>r!==null&&r<0))?"diverging":"sequential"}function CN(e,t,n,a){let r=Array.isArray(e.images)?e.images:Array.isArray(e.photos)?e.photos:[],o=[];return r.forEach((i,l)=>{let s=we(i?.url)??we(i?.src);if(!s){t.at("images").at(l).drop("photo needs an https url");return}o.push(_({url:s,caption:E([i.caption,i.alt,i.title],120),source:E([i.source,i.credit],60),...qe(i,t.at("images").at(l),n,a)}))}),o.length?_({type:"images",title:L(e.title,60),images:$(o,12,t,"photos")}):t.drop("images has no https photo")}var Ep=S(I(),1);var Pl=S(I(),1);var PO=new WeakMap;function EN(e,t,n="test"){PO.set(e,{state:t,origin:n})}var wg=S(N(),1);function JO(e,t){return`s:${((0,Pl.isValidElement)(e)?e.key:null)??t}`}function ez({child:e}){let t=(0,Pl.useRef)(null);return(0,Pl.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let a=()=>EN(n,n.firstElementChild?"ready":"skipped","renderer");a();let r=new MutationObserver(a);return r.observe(n,{childList:!0}),()=>r.disconnect()},[]),(0,wg.jsx)("div",{ref:t,className:"hb-slot",style:{display:"contents"},children:e})}function jo(e){return(Array.isArray(e)?e:[e]).map((n,a)=>(0,wg.jsx)(ez,{child:n},JO(n,a)))}var vt=S(N(),1);function kg(e,t){return`c:${((0,Ep.isValidElement)(e)?e.key:null)??t}`}var tz=["badge","button","link"];function MN({kinds:e,children:t}){return(0,vt.jsx)("div",{className:"hb-row",children:t.map((n,a)=>(0,vt.jsx)("div",{className:tz.includes(e[a])?"hb-row-cell hb-row-cell-own":"hb-row-cell",children:n},kg(n,a)))})}function RN({children:e}){return(0,vt.jsx)("div",{className:"hb-grid",children:e.map((t,n)=>(0,vt.jsx)("div",{className:"hb-grid-cell",children:t},kg(t,n)))})}function BN({children:e}){return(0,vt.jsx)("div",{className:"hb-columns",children:e.map((t,n)=>(0,vt.jsx)("div",{className:"hb-column",children:t},kg(t,n)))})}function ON({title:e,collapsed:t,children:n}){let[a,r]=(0,Ep.useState)(!t);return t?(0,vt.jsxs)("div",{className:"hb-card hb-section",children:[(0,vt.jsxs)("button",{type:"button",className:"hb-section-toggle",onClick:()=>r(!a),"aria-expanded":a,children:[(0,vt.jsx)("span",{className:"hb-card-title",children:(0,vt.jsx)(Z,{text:e??""})}),(0,vt.jsx)("svg",{className:a?"hb-chevron hb-chevron-open":"hb-chevron",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,vt.jsx)("path",{d:"M9 6l6 6-6 6"})})]}),a&&(0,vt.jsx)("div",{className:"hb-section-body hb-appear",children:jo(n)})]}):(0,vt.jsxs)("div",{className:"hb-card hb-section",children:[e&&(0,vt.jsx)("div",{className:"hb-card-title",children:(0,vt.jsx)(Z,{text:e})}),(0,vt.jsx)("div",{className:"hb-section-body",children:jo(n)})]})}var nz=["chart","timeline","images","table","section","grid","list","heatmap","flip","progress","streak","actions","tiles","checklist","calculator","form"],az=3,rz=6,oz=3;function Ru(e,t,n,a){let r=e.type,o=te([e.children,e.items,e.blocks,e.content])??[],l=n>(r==="section"||r==="columns"?0:1),s=l?n:n+1,u=[];if(o.forEach((d,h)=>{u.push(...a(d,t.at("children").at(h),s))}),!u.length)return t.drop(`${r} has no children it can draw`),[];let c=E([e.title,e.label],60);if(l)return t.drop(`${r} nested too deep; drawn in place`),r==="section"&&c?[{type:"heading",text:c},...u]:u;if(r==="section"){let d=e.collapsed===!0,h=c;return!h&&d&&(h="Details"),[_({type:"section",title:h,collapsed:d,children:u})]}if(r==="columns")return u.length===1?u:[{type:"columns",children:$(u,oz,t,"children")}];let p=u.find(d=>nz.includes(d.type));return r==="row"&&p?(t.drop(`a ${p.type} can't sit in a row; drawn as a stack`),u):u.length===1?u:r==="row"?(u=$(u,az,t,"children"),[{type:"row",children:u}]):(u=$(u,rz,t,"children"),[{type:"grid",children:u}])}var iz=6,lz=30,sz=999;function Sg(e,t,n,a,r=!1){let o=te([e.tabs,e.items])??[],i=n>0||r,l=[];for(let s=0;s<o.length;s++){let u=uz(o[s],t.at("tabs").at(s),n,a);if(u&&(l.push(u),i))break}return l.length?i?(t.drop("tabs go at the top level only; first tab drawn in place"),l[0].children):l.length===1?(t.drop("tabs has only one tab; drawn in place"),l[0].children):[{type:"tabs",tabs:$(l,iz,t,"tabs")}]:(t.drop("tabs has no tab it can draw"),[])}function uz(e,t,n,a){if(!e||typeof e!="object"||Array.isArray(e))return t.drop("tab is not an object");let r=E([e.label,e.title],lz);if(!r)return t.drop("tab needs a label");let o=cz(te([e.children,e.items,e.blocks,e.content])??[],t,n,a);if(!o.length)return t.drop("tab has no children it can draw");let i=e.badge;return Number.isInteger(i)&&i>=1&&i<=sz?{label:r,children:o,badge:i}:{label:r,children:o}}function cz(e,t,n,a){let r=[];return e.forEach((o,i)=>{let l=t.at("children").at(i);n===0&&o?.type==="tabs"?r.push(...Sg(o,l,0,a,!0)):r.push(...a(o,l,n))}),r}var Bi=S(I(),1);var Gr=S(N(),1);function dz(e,t,n){return n==="ArrowRight"?(e+1)%t:n==="ArrowLeft"?(e-1+t)%t:e}function zN({labels:e,badges:t=[],panel:n}){let a=(0,Bi.useContext)(Ao),r=(0,Bi.useContext)(lr),[o,i]=ca({door:"identity",initial:()=>0,revive:p=>Number.isInteger(p)&&p>=0?p:null,stored:p=>p}),l=o<e.length?o:0,s=(0,Bi.useRef)([]),u=(0,Bi.useId)().replace(/[^a-zA-Z0-9]/g,"");return(0,Gr.jsxs)("div",{className:"hb-tabs",children:[(0,Gr.jsx)("div",{className:"hb-tab-bar",role:"tablist",onKeyDown:p=>{let d=dz(l,e.length,p.key);d!==l&&(p.preventDefault(),i(d),s.current[d]?.focus())},children:e.map((p,d)=>(0,Gr.jsxs)("button",{type:"button",role:"tab",id:`${u}-tab-${d}`,"aria-controls":`${u}-panel`,"aria-selected":d===l,tabIndex:d===l?0:-1,className:d===l?"hb-tab hb-tab-on":"hb-tab",ref:h=>{s.current[d]=h},onClick:()=>i(d),"aria-label":t[d]?`${p}, ${t[d]} open`:void 0,children:[(0,Gr.jsx)(Z,{text:p}),t[d]?(0,Gr.jsx)("span",{className:"hb-tab-badge","aria-hidden":"true",children:t[d]}):null]},d))}),(0,Gr.jsx)("div",{className:"hb-tab-panel hb-appear",role:"tabpanel",id:`${u}-panel`,"aria-labelledby":`${u}-tab-${l}`,children:a===null?jo(n(l)):(0,Gr.jsx)(lr.Provider,{value:`${r}/${l}`,children:jo(n(l))})},l)]})}var Bu=S(I(),1);var _N=[1,3,8,4,6];function LN(e,t,n){return e.image&&!n?"image":e.icon?"icon":t||Tg(e.title)===null?"none":"initial"}function Tg(e){let t=e.match(/[\p{L}\p{N}]/u);return t?t[0].toLocaleUpperCase():null}function DN(e){let t=e.replaceAll("**","").split(" \xB7 ")[0].trim().toLowerCase(),n=0;for(let a of t)n=(n*31+a.codePointAt(0))%1000003;return`var(--hb-chart-${_N[n%_N.length]})`}var ce=S(N(),1);function HN({title:e,ranked:t,items:n,max:a}){let r=n.some(i=>i.bar!==void 0),o=a??Math.max(0,...n.map(i=>i.bar??0));return(0,ce.jsxs)("div",{className:r?"hb-card hb-list hb-list-bars":"hb-card hb-list",children:[e&&(0,ce.jsx)("div",{className:"hb-list-heading",children:(0,ce.jsx)(Z,{text:e})}),n.map((i,l)=>(0,ce.jsx)(pz,{item:i,rank:t?l+1:null,ceiling:o,id:`items.${l}`},l))]})}function pz({item:e,rank:t,ceiling:n,id:a}){let{send:r}=(0,Bu.useContext)(ue),{externalResources:o,chatActions:i}=(0,Bu.useContext)(J),l=Yt(),s=Xe({info:e.info,title:e.infoTitle??e.title,id:a}),[u,c]=(0,Bu.useState)(!1),p=LN(e,t!==null,u||!l),d=n>0?Math.max(0,Math.min(1,(e.bar??0)/n))*100:0,h=(0,ce.jsxs)(ce.Fragment,{children:[t!==null&&(0,ce.jsx)("span",{className:"hb-list-rank",children:t}),p==="image"&&(0,ce.jsx)("img",{className:"hb-list-photo",src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>c(!0)}),p==="icon"&&e.icon&&(0,ce.jsx)("span",{className:"hb-list-icon",children:(0,ce.jsx)(fe,{name:e.icon,size:17,stroke:2.2})}),p==="initial"&&(0,ce.jsx)("span",{className:"hb-list-initial",style:{background:DN(e.title)},"aria-hidden":"true",children:Tg(e.title)}),(0,ce.jsxs)("span",{className:"hb-list-body",children:[(0,ce.jsx)("span",{className:"hb-list-title",children:(0,ce.jsx)(Z,{text:e.title})}),e.subtitle&&(0,ce.jsx)("span",{className:"hb-list-subtitle",children:(0,ce.jsx)(Z,{text:e.subtitle})})]}),(e.bar!==void 0||e.value)&&(0,ce.jsxs)("span",{className:"hb-list-tail",children:[e.bar!==void 0&&(0,ce.jsx)("span",{className:"hb-list-bar","aria-hidden":"true",children:(0,ce.jsx)("span",{className:"hb-list-bar-fill",style:{width:`${d}%`}})}),e.value&&(0,ce.jsx)("span",{className:"hb-list-value",children:(0,ce.jsx)(Z,{text:e.value})})]}),(e.run?i:o&&e.url)&&(0,ce.jsx)(hz,{})]});if(e.run||o&&e.url){let f=e.run,x=f?(0,ce.jsx)("button",{type:"button",className:"hb-list-row hb-list-link hb-list-button",title:i?f:"No chat here.",disabled:!i,onClick:i?()=>r(f):void 0,children:h}):(0,ce.jsx)("a",{className:"hb-list-row hb-list-link",href:e.url,target:"_blank",rel:"noreferrer",children:h});return s.has?(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("div",{className:"hb-list-split",children:[x,s.mark]}),s.peek]}):(0,ce.jsxs)(ce.Fragment,{children:[x,s.peek]})}return(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("div",{className:s.has?"hb-list-row hb-list-open":"hb-list-row",onClick:s.has?s.open:void 0,children:[h,s.mark]}),s.peek]})}function hz(){return(0,ce.jsx)("svg",{className:"hb-list-chevron",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ce.jsx)("path",{d:"M9 6l6 6-6 6"})})}var Na=S(I(),1);var Mp=S(I(),1);function Rp(e,t){let n=e.getContext?.("2d");if(!n)return null;let a=window.devicePixelRatio||1,r=e.clientWidth,o=t??e.clientHeight;return e.width=Math.round(r*a),e.height=Math.round(o*a),n.setTransform(a,0,0,a,0,0),{ctx:n,width:r,height:o}}function Oi(e,t){let n=e.style.color;e.style.color=`var(${t})`;let a=getComputedStyle(e).color;return e.style.color=n,a}function Bp(){let[e,t]=(0,Mp.useState)(0);return(0,Mp.useEffect)(()=>{let n=()=>t(o=>o+1),a=typeof MutationObserver>"u"?null:new MutationObserver(n);a?.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]});let r=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)"):null;return r?.addEventListener?.("change",n),()=>{a?.disconnect(),r?.removeEventListener?.("change",n)}},[]),e}var Ta={width:2.4,depth:1.5,thick:.16,gap:.34,open:.5,pull:.6};function fz([e,t,n],a,r){let o=e*Math.cos(a)+n*Math.sin(a),i=-e*Math.sin(a)+n*Math.cos(a);return{x:o,y:t*Math.cos(r)-i*Math.sin(r),depth:t*Math.sin(r)+i*Math.cos(r)}}function $N(e,t,n,a,r,o){let i=e*Ta.thick+(e-1)*Ta.gap+Ta.open,l=Math.hypot(Ta.width,Ta.depth+Ta.pull),s=Math.min(r*.6/l,o*.9/(i*Math.cos(a)+l*Math.sin(a))),u=r*.36,c=o/2,p=([x,v,g])=>{let m=fz([x,v-i/2,g],n,a);return{x:u+m.x*s,y:c-m.y*s}},d=Ta.width/2,h=Ta.depth/2,f=0;return Array.from({length:e},(x,v)=>{let g=(t[v]??0)*Ta.pull,m=Ta.open*(t[v]??0)/2,b=f+m,y=b+Ta.thick;f=y+Ta.gap+m;let w=(B,U)=>({corners:B.map(p),strength:U}),k=[],T=Math.sin(n)>0?-d:d;Math.sin(n)!==0&&k.push(w([[T,b,g-h],[T,b,g+h],[T,y,g+h],[T,y,g-h]],.62)),k.push(w([[-d,b,g+h],[d,b,g+h],[d,y,g+h],[-d,y,g+h]],.5));let O=w([[-d,y,g-h],[d,y,g-h],[d,y,g+h],[-d,y,g+h]],.22);k.push(O);let M=O.corners.reduce((B,U)=>U.x>B.x?U:B);return{faces:k,label:{x:M.x+12,y:M.y+2}}})}function bz(e,t,n){let a=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){let i=e[r],l=e[o];i.y>n!=l.y>n&&t<(l.x-i.x)*(n-i.y)/(l.y-i.y)+i.x&&(a=!a)}return a}function UN(e,t,n){for(let a=e.length-1;a>=0;a--)if(e[a].faces.some(r=>bz(r.corners,t,n)))return a;return null}var Pe=S(N(),1),IN=40,mz=28,gz=30,xz=340,yz={blue:"--hb-chart-1",amber:"--hb-chart-2",green:"--hb-chart-3",violet:"--hb-chart-4",accent:"--hb-accent",grey:"--hb-muted"},jN=e=>e*Math.PI/180;function YN({title:e,caption:t,layers:n}){let a=(0,Na.useRef)(null),r=(0,Na.useRef)([]),o=(0,Na.useRef)(null),[i,l]=(0,Na.useState)(0),[s,u]=(0,Na.useState)(mz),c=vz(i,n.length),p=Jt(a),d=Bp(),h=n[i],f=k=>l(Math.max(0,Math.min(n.length-1,k))),x=k=>u(T=>Math.max(-IN,Math.min(IN,T+k)));(0,Na.useEffect)(()=>{let k=a.current,T=k&&Rp(k);!k||!T||(r.current=$N(n.length,c,jN(s),jN(gz),T.width,T.height),wz(T.ctx,k,T.width,T.height,r.current,n.map(O=>O.tone),n.map(O=>O.label),c))},[c,s,p,d,n]);function v(k){o.current={x:k.clientX,moved:0},k.currentTarget.setPointerCapture?.(k.pointerId)}function g(k){if(!o.current)return;let T=k.clientX-o.current.x;o.current={x:k.clientX,moved:o.current.moved+Math.abs(T)},x(T*.5)}function m(k){if(o.current&&o.current.moved<5){let T=k.currentTarget.getBoundingClientRect(),O=UN(r.current,k.clientX-T.left,k.clientY-T.top);O!==null&&f(O)}o.current=null}function b(k){let T={ArrowLeft:()=>x(-5),ArrowRight:()=>x(5),ArrowUp:()=>f(i+1),ArrowDown:()=>f(i-1)};T[k.key]&&(k.preventDefault(),k.stopPropagation(),T[k.key]())}function y(k){k.key!=="ArrowLeft"&&k.key!=="ArrowRight"||(k.preventDefault(),f(i+(k.key==="ArrowRight"?1:-1)))}let w=h.note?` ${h.note.replace(/\*\*/g,"")}`:"";return(0,Pe.jsxs)("div",{className:"hb-card hb-layers",children:[e&&(0,Pe.jsx)("div",{className:"hb-card-title",children:e}),(0,Pe.jsxs)("div",{className:"hb-layers-body",children:[(0,Pe.jsxs)("div",{className:"hb-layers-stage",children:[(0,Pe.jsx)("canvas",{ref:a,className:"hb-layers-canvas",tabIndex:0,role:"img","aria-label":`${e??"Layers"} in 3D, ${h.label} pulled out, ${i+1} of ${n.length}.${w}`,onPointerDown:v,onPointerMove:g,onPointerUp:m,onPointerCancel:()=>{o.current=null},onKeyDown:b}),(0,Pe.jsx)("p",{className:"hb-layers-hint",children:"Drag the drawing, or use \u2190 \u2192 on it, to turn it; \u2191 \u2193 change the slab."}),t&&(0,Pe.jsx)("p",{className:"hb-layers-caption",children:t})]}),(0,Pe.jsxs)("div",{className:"hb-layers-side",onKeyDown:y,children:[(0,Pe.jsxs)("div",{className:"hb-steps-head",children:[(0,Pe.jsx)("div",{className:"hb-steps-title",children:h.label}),(0,Pe.jsx)("span",{className:"hb-steps-place",children:`${i+1} of ${n.length}`})]}),(0,Pe.jsx)("div",{className:"hb-steps-body","aria-live":"polite",children:h.note&&(0,Pe.jsx)("p",{className:"hb-steps-text",children:(0,Pe.jsx)(Z,{text:h.note})})}),(0,Pe.jsx)("div",{className:"hb-steps-foot",children:(0,Pe.jsxs)("div",{className:"hb-steps-moves",children:[(0,Pe.jsx)("button",{type:"button",className:"hb-pill",disabled:i===0,onClick:()=>f(i-1),children:"Back"}),(0,Pe.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:i===n.length-1,onClick:()=>f(i+1),children:"Next"})]})}),(0,Pe.jsx)("ol",{className:"hb-layers-list","aria-label":"Slabs",children:n.map((k,T)=>(0,Pe.jsx)("li",{children:(0,Pe.jsx)("button",{type:"button",className:"hb-layers-slab","aria-pressed":T===i,onClick:()=>f(T),children:k.label})},T))})]})]})]})}function vz(e,t){let[n,a]=(0,Na.useState)(()=>Array.from({length:t},(o,i)=>i===e?1:0)),r=(0,Na.useRef)(n);return r.current=n,(0,Na.useEffect)(()=>{let o=Array.from({length:t},(u,c)=>c===e?1:0);if(Wl()||typeof requestAnimationFrame!="function")return a(o);let i=r.current,l=performance.now(),s=requestAnimationFrame(function u(c){let p=Math.min(1,(c-l)/xz),d=p<.5?2*p*p:1-(-2*p+2)**2/2;a(o.map((h,f)=>(i[f]??0)+(h-(i[f]??0))*d)),p<1&&(s=requestAnimationFrame(u))});return()=>cancelAnimationFrame(s)},[e,t]),n}function wz(e,t,n,a,r,o,i,l){let s=Oi(t,"--hb-surface"),u=Oi(t,"--hb-ink"),c=Oi(t,"--hb-accent"),p=getComputedStyle(t).fontFamily||"system-ui";e.clearRect(0,0,n,a),e.lineWidth=1,e.textBaseline="middle",r.forEach((d,h)=>{let f=(l[h]??0)>.5,x=f?c:Oi(t,yz[o[h]]);d.faces.forEach((v,g)=>{let m=g===d.faces.length-1;e.beginPath(),v.corners.forEach((b,y)=>y?e.lineTo(b.x,b.y):e.moveTo(b.x,b.y)),e.closePath(),e.shadowColor=c,e.shadowBlur=f&&m?18*(l[h]??0):0,e.globalAlpha=1,e.fillStyle=s,e.fill(),e.shadowBlur=0,e.globalAlpha=m&&f?.45:v.strength,e.fillStyle=x,e.fill(),e.globalAlpha=.28,e.strokeStyle=u,e.stroke()}),e.globalAlpha=f?1:.65,e.fillStyle=f?c:u,e.font=`${f?700:600} 12.5px ${p}`,e.fillText(i[h],d.label.x,d.label.y)}),e.globalAlpha=1}var kz=["blue","amber","green","violet","accent","grey"];function GN(e,t){let n=[];return(te([e.layers,e.levels])??[]).forEach((a,r)=>{let o=E([a?.label,a?.title,a?.name],24);if(!o)return t.at("layers").at(r).drop("layer needs a label");let i=kz.includes(a.tone)?a.tone:"blue";n.push(_({label:o,tone:i,note:E([a.note,a.text,a.description],280)}))}),n.length<2?t.drop("layers needs at least 2 slabs"):_({type:"layers",title:L(e.title,80),caption:L(e.caption,200),layers:$(n,12,t,"layers")})}var Sz=12;function XN(e,t,n,a){let r=te([e.items,e.rows]);if(!r)return t.drop("list needs items");let o=[];if(r.forEach((s,u)=>{let c=Tz(s);if(!c){t.at("items").at(u).drop("row has no title");return}if(ze(c.run)){t.at("items").at(u).drop(fn);return}o.push({...c,...qe(s,t.at("items").at(u),n,a)})}),!o.length)return t.drop("list has no row with a title");let i=e.ranked===!0||e.numbered===!0,l=typeof e.max=="number"&&isFinite(e.max)&&e.max>0?e.max:void 0;return _({type:"list",title:E([e.title],60),ranked:i,max:l,items:$(o,Sz,t,"rows")})}function Tz(e){if(typeof e=="string"){let o=E([e],80);return o?{title:o}:null}if(!e||typeof e!="object")return null;let t=E([e.title,e.name,e.label],80),n=t??E([e.text],160);if(!n)return null;let a=t?e.text:void 0,r=typeof e.bar=="number"&&isFinite(e.bar)&&e.bar>=0?e.bar:void 0;return _({title:n,subtitle:Ve([e.subtitle,e.description,e.detail,e.note,a],160),value:Nz(e,r),bar:r,icon:To(e.icon),image:we(e.image),run:E([e.run],300),url:we(e.url)})}function Nz(e,t){for(let n of["value","price","rating","score","meta","badge"]){if(!(n in e))continue;if(e[n]===null)return"\u2013";let a=_r([e[n]],30);if(a!==void 0)return a}return t===void 0?void 0:_r([t],30)}var Q=S(N(),1);function Az(e,t,n){if(e===null||t===null)return 0;if(!n.length)return Math.max(0,Math.min(1,e/t));if(e<=n[0].at)return 0;for(let a=1;a<n.length;a++)if(e<n[a].at)return(a-1+(e-n[a-1].at)/(n[a].at-n[a-1].at))/(n.length-1);return 1}function Cz(e,t,n){let a=e===null?"no data":C(e,n);if(t===null)return e===null?"no data / no data":`${a} / no data`;let r=C(t),o=C(t,n);return!n||o!==r&&o!==`${r} ${n}`?`${a} / ${o}`:`${e===null?a:C(e)} / ${r} ${n}`}function Ez(e,t){return e===null||t===null?0:Math.round(Math.max(0,Math.min(1,e/t))*100)}function Mz(e,t,n="good",a=1/0){if(e===null)return n;let r=t.filter(l=>l.tone!==void 0).sort((l,s)=>l.at-s.at);if(!r.length)return n;let o=0,i;for(let l of r){let s=Math.min(l.at,a);if(!(s<=o)){if(e<=s)return l.tone;o=s,i=l.tone}}return i??n}var es=(e,t)=>e===null||t===null?0:Math.max(0,Math.min(1,e/t)),zi=e=>`${Math.round(e*1e4)/100}%`;function Rz(e,t){let n=[],a=0;for(let r of[...e].sort((o,i)=>o.at-i.at)){if(!r.tone)continue;let o=Math.max(a,es(r.at,t));o>a&&n.push({from:a,to:o,tone:r.tone}),a=o}return n}function VN({title:e,value:t,goal:n,unit:a,steps:r,shape:o="line",show_percent:i,tone:l,thresholds:s=[],segments:u=[]}){let c=s.length?s:[],p=c.length?[]:r,d=o==="circle"||o==="dashboard",h=d?es(t,n):Az(t,n,p),f=Ez(t,n),x=Mz(t,c,l??"good",n??1/0);return(0,Q.jsxs)("div",{className:`hb-card hb-progress hb-progress-tone-${x}`,children:[(0,Q.jsxs)("div",{className:"hb-progress-head",children:[(0,Q.jsx)("span",{className:"hb-progress-icon",children:(0,Q.jsx)(fe,{name:"trophy",size:19,stroke:2.2})}),(0,Q.jsx)("span",{className:"hb-card-title",children:e}),(0,Q.jsxs)("span",{className:"hb-progress-amount",children:[(0,Q.jsx)(fe,{name:"flame",size:15,stroke:2.2}),Cz(t,n,a)]}),i&&!d&&(0,Q.jsxs)("span",{className:"hb-progress-pct",children:[f,"%"]})]}),d?(0,Q.jsx)(Dz,{shape:o,share:h,percent:i?f:null,marks:c,segments:u,goal:n}):u.length?(0,Q.jsx)(zz,{segments:u,goal:n,unit:a}):p.length?(0,Q.jsx)(_z,{steps:p,value:t,share:h,unit:a}):(0,Q.jsx)(Bz,{share:h,marks:c,goal:n,unit:a})]})}function Bz({share:e,marks:t,goal:n,unit:a}){let r=Rz(t,n),o=`hb-progress-track${t.length?" hb-progress-track-zoned":""}`,i=(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)("div",{className:o,children:[r.map((l,s)=>(0,Q.jsx)("span",{className:`hb-progress-band hb-progress-band-${l.tone}`,style:{left:zi(l.from),width:zi(l.to-l.from)}},s)),(0,Q.jsx)("span",{className:"hb-progress-fill",style:{width:zi(e)}})]}),t.map((l,s)=>(0,Q.jsx)("span",{className:"hb-progress-mark",style:{left:zi(es(l.at,n))}},s)),(0,Q.jsx)(Oz,{marks:t,goal:n,unit:a})]});return t.length?(0,Q.jsx)("div",{className:"hb-progress-line",children:i}):i}function Oz({marks:e,goal:t,unit:n}){let a=e.filter(r=>r.label!==void 0);return a.length?(0,Q.jsx)("div",{className:"hb-progress-mark-labels",children:a.map((r,o)=>(0,Q.jsx)("span",{style:{left:zi(Math.min(.96,Math.max(.04,es(r.at,t))))},children:typeof r.label=="number"?C(r.label,n):r.label},o))}):null}function zz({segments:e,goal:t,unit:n}){let a=0,r=e.map((o,i)=>{let l=a;return a=Math.min(1,a+(t===null?0:Math.max(0,o.value/t))),{key:i,left:l,width:a-l,label:o.label,value:o.value,tone:o.tone??"good"}});return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("div",{className:"hb-progress-track hb-progress-track-zoned hb-progress-track-parts",children:r.filter(o=>o.width>0).map(o=>(0,Q.jsx)("span",{className:`hb-progress-seg hb-progress-seg-${o.tone}`,style:{left:zi(o.left),width:zi(o.width)}},o.key))}),r.some(o=>o.label)&&(0,Q.jsx)("div",{className:"hb-legend",children:r.filter(o=>o.label).map(o=>(0,Q.jsxs)("span",{className:"hb-legend-item",children:[(0,Q.jsx)("i",{className:`hb-legend-dot hb-progress-dot-${o.tone}`}),o.label,(0,Q.jsx)("span",{className:"hb-legend-value",children:C(o.value,n)})]},o.key))})]})}function _z({steps:e,value:t,share:n,unit:a}){let r=e.length,o=`${50/r}%`,i=(r-1)/r*100;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)("div",{className:"hb-progress-nodes",children:[(0,Q.jsx)("span",{className:"hb-progress-track hb-progress-track-steps",style:{left:o,right:o}}),(0,Q.jsx)("span",{className:"hb-progress-fill hb-progress-fill-steps",style:{left:o,width:`${i*n}%`}}),e.map((l,s)=>{let u=t!==null&&t>=l.at;return(0,Q.jsx)("span",{className:u?"hb-progress-node hb-progress-node-done":"hb-progress-node",style:{left:`${(s+.5)/r*100}%`},children:(0,Q.jsx)(fe,{name:u?"check":"lock",size:12,stroke:2.6})},s)})]}),(0,Q.jsx)("div",{className:"hb-progress-labels",style:{gridTemplateColumns:`repeat(${r}, minmax(0, 1fr))`},children:e.map((l,s)=>(0,Q.jsx)("span",{children:typeof l.label=="number"?C(l.label,a):l.label},s))})]})}var Jl=50;function qN(e,t,n){let o=((n==="dashboard"?-135:0)+(n==="dashboard"?270:360)*e)*Math.PI/180;return[60+t*Math.sin(o),60-t*Math.cos(o)]}function Lz(e){return 2*Math.PI*Jl*(e==="dashboard"?270/360:1)}function KN(e){return`rotate(${e==="dashboard"?135:-90} 60 60)`}function Dz({shape:e,share:t,percent:n,marks:a,segments:r,goal:o}){let i=Lz(e),l=e==="dashboard"?(0,Q.jsx)("path",{className:"hb-progress-ring-track",d:"M 25 95 A 50 50 0 1 1 95 95"}):(0,Q.jsx)("circle",{className:"hb-progress-ring-track",cx:"60",cy:"60",r:Jl}),s=0,u=r.map(c=>{let p=s;return s=Math.min(1,s+(o===null?0:Math.max(0,c.value/o))),{from:p,to:s,tone:c.tone??"good"}});return(0,Q.jsxs)("div",{className:`hb-progress-ring${e==="dashboard"?" hb-progress-ring-dash":""}`,children:[(0,Q.jsxs)("svg",{viewBox:"0 0 120 120","aria-hidden":"true",children:[l,u.length?u.filter(c=>c.to>c.from).map((c,p)=>(0,Q.jsx)("circle",{className:`hb-progress-ring-fill hb-progress-ring-${c.tone}`,cx:"60",cy:"60",r:Jl,transform:KN(e),strokeDasharray:`${i*(c.to-c.from)} ${i}`,strokeDashoffset:-i*c.from},p)):(0,Q.jsx)("circle",{className:"hb-progress-ring-fill",cx:"60",cy:"60",r:Jl,transform:KN(e),strokeDasharray:`${i*t} ${i}`}),a.map((c,p)=>{let[d,h]=qN(es(c.at,o),Jl-9,e),[f,x]=qN(es(c.at,o),Jl+9,e);return(0,Q.jsx)("line",{className:"hb-progress-ring-mark",x1:d,y1:h,x2:f,y2:x},p)})]}),n!==null&&(0,Q.jsxs)("span",{className:"hb-progress-ring-pct",children:[n,"%"]})]})}var Hz={good:"good",success:"good",positive:"good",ok:"good",warn:"warn",warning:"warn",caution:"warn",bad:"bad",danger:"bad",negative:"bad",error:"bad"},$z={line:"line",bar:"line",circle:"circle",ring:"circle",dashboard:"dashboard",gauge:"dashboard"};function Ng(e){return typeof e=="string"?Hz[e.toLowerCase()]:void 0}function Uz(e){return typeof e=="string"?$z[e.toLowerCase()]:void 0}function Iz(e,t){let n=L(e?.label,28)??D(e?.label),a=D(e?.at);return n==null||a===null?t.drop("checkpoint needs a label and a number `at`"):{label:n,at:a}}function jz(e,t){let n=D(e?.at);if(n===null)return t.drop("threshold needs a number `at`");let a=L(e?.label,28)??D(e?.label);return _({at:n,label:a===null?void 0:a,tone:Ng(e?.tone)})}function Yz(e,t){let n=D(e?.value);return n===null||n<0?t.drop("segment needs a number `value` of 0 or more"):_({value:n,label:L(e?.label,28),tone:Ng(e?.tone)})}function FN(e,t){let n=L(e.title,40);if(!n)return t.drop("progress needs a title");let a=D(e.value);if(a===null&&e.value!==null)return t.drop("progress needs a numeric value");let r=D(e.goal);if(r===null&&e.goal!==null||r!==null&&r<=0)return t.drop("progress needs a goal above 0");let o=[];(Array.isArray(e.thresholds)?e.thresholds:[]).forEach((p,d)=>{let h=jz(p,t.at("thresholds").at(d));h&&o.push(h)}),o.sort((p,d)=>p.at-d.at);let l=[],s=Array.isArray(e.steps)?e.steps:[];o.length&&s.length?t.at("steps").drop("thresholds replace steps"):(s.forEach((p,d)=>{let h=Iz(p,t.at("steps").at(d));h&&l.push(h)}),l.sort((p,d)=>p.at-d.at));let u=[];return(Array.isArray(e.segments)?e.segments:[]).forEach((p,d)=>{let h=Yz(p,t.at("segments").at(d));h&&u.push(h)}),_({type:"progress",title:n,value:a,goal:r,unit:L(e.unit,12),shape:Uz(e.shape),show_percent:e.show_percent===!0?!0:void 0,tone:Ng(e.tone),steps:$(l,6,t,"checkpoints"),thresholds:o.length?$(o,6,t,"thresholds"):void 0,segments:u.length?$(u,5,t,"segments"):void 0})}var ZN=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/,Gz=4,Xz=8,qz=3,Kz=1e3,Vz=60,Fz=10;function QN(e,t){let n=Zz(e.t);if(!n)return t.drop("t needs a name (not a helper's) and to above 0");let a=new Set([n.name]),r=[],o=e.values&&typeof e.values=="object"&&!Array.isArray(e.values)?e.values:{};for(let[c,p]of Object.entries(o)){let d=D(p);if(!ZN.test(c)||Co(c)||a.has(c)||d===null){t.at("values").drop(`value "${c}" left out: a new name and a number, please`);continue}a.add(c),r.push([c,d])}let i=[];(te([e.inputs,e.sliders])??[]).forEach((c,p)=>{let d=Mm(c,t.at("inputs").at(p));if(d){if(a.has(d.id))return t.at("inputs").at(p).drop(`name "${d.id}" is used twice`);a.add(d.id),i.push(d)}});let l=e.view&&typeof e.view=="object"?e.view:{},s=[];if((te([l.piles,l.series,e.piles,e.series])??[]).forEach((c,p)=>{let d=Qz(c,a,t.at("view").at("piles").at(p));d&&s.push(d)}),!s.length)return t.drop("simulate has no pile it can work out");let u=D(l.per);return _({type:"simulate",title:E([e.title],80),t:n,inputs:$(i,Gz,t,"inputs"),values:$(r,Xz,t,"values"),view:l.kind==="chart"?"chart":"dots",per:u!==null&&u>0?u:void 0,start:L(l.start,40),piles:$(s,qz,t,"piles"),unit:L(e.unit,12),source:L(e.source,120)})}function Zz(e){if(!e||typeof e!="object")return null;let t=L(e.name,24),n=D(e.to);if(!t||!ZN.test(t)||Co(t)||n===null||n<=0)return null;let a=D(e.step),r=Math.max(a!==null&&a>0?a:1,n/Kz),o=D(e.speed),i=o!==null&&o>0?Math.min(Vz,n/o):Fz;return _({name:t,to:n,step:r,unit:L(e.unit,12),seconds:i})}function Qz(e,t,n){let a=E([e?.name,e?.label],40),r=E([e?.formula,e?.expr],300);if(!a||!r)return n.drop("pile needs a name and a formula");try{let o=sr(ur(r)).filter(i=>!t.has(i));if(o.length)return n.drop(`formula uses ${o.join(", ")}, which nothing gives`)}catch(o){return n.drop(`formula can't be read (${o.message})`)}return _({name:a,formula:r,adds:E([e.adds],40)})}var on=S(I(),1);var Ou=S(I(),1);function Ag(e,t){return Math.round(Math.floor(e/t+1e-9)*t*1e9)/1e9}function WN(e,t){let n=[];for(let a=0;a*t<=e+1e-9;a++)n.push(Ag(a*t,t));return n}function Op(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1+1e-9?1:n<=2?2:n<=5?5:10)*t}function PN(e,t){return t>0?e!==void 0&&t/e<=600?e:Op(t/(e===void 0?150:600)):e??1}function JN(e,t,n,a){let o=[t,...n.slice(0,a+1)].findIndex(i=>e<i);return o<0?a+1:o}var rn=S(N(),1),Wz=280,Pz=14;function e4({piles:e,amounts:t,start:n,per:a,most:r,playing:o,unit:i,label:l}){let s=t.map(p=>Math.max(0,Math.round((p??0)/a))),u=Math.max(0,Math.round(n/a)),c=Math.max(1,...r.map(p=>Math.round(p/a)));return(0,rn.jsxs)(rn.Fragment,{children:[(0,rn.jsx)("div",{className:"hb-sim-piles",children:e.map((p,d)=>(0,rn.jsx)(Jz,{k:d,name:p.name,amount:t[d],counts:s,startDots:u,tallest:c,playing:o,unit:i},d))}),(0,rn.jsxs)("div",{className:"hb-legend",children:[(0,rn.jsxs)("span",{className:"hb-legend-item",children:[(0,rn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(0)}}),`${l??"Start"} (a dot is ${C(a,i,{full:!0})})`]}),e.map((p,d)=>(0,rn.jsxs)("span",{className:"hb-legend-item",children:[(0,rn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(d+1)}}),p.adds??p.name]},d))]})]})}function Jz({k:e,name:t,amount:n,counts:a,startDots:r,tallest:o,playing:i,unit:l}){let s=(0,Ou.useRef)(null),u=(0,Ou.useRef)([]),c=Jt(s),p=Bp(),d=a[e],h=Math.max(20,Math.floor(c/Pz)),f=c/h,x=Math.ceil(o/h)*f,v=n===null?"\u2013":C(n,l,{full:!0});return(0,Ou.useEffect)(()=>{let g=s.current;if(!g)return;let m=i&&!Wl(),b=0,y=()=>{let w=Rp(g,x);if(!w)return;let k=performance.now(),T=[1,2,3,4].map(M=>Oi(g,`--hb-chart-${M}`));for(u.current.length=Math.min(u.current.length,d);u.current.length<d;)u.current.push(m?k:0);let O=!1;w.ctx.clearRect(0,0,w.width,w.height);for(let M=0;M<d;M++){let B=Math.min(1,(k-u.current[M])/Wz);B<1&&(O=!0),w.ctx.fillStyle=T[JN(M,r,a,e)],w.ctx.beginPath(),w.ctx.arc(M%h*f+f/2,w.height-(Math.floor(M/h)*f+f/2),f*.38*B,0,Math.PI*2),w.ctx.fill()}O&&(b=requestAnimationFrame(y))};return y(),()=>cancelAnimationFrame(b)},[d,a.join(),r,c,x,p]),(0,rn.jsxs)("div",{className:"hb-sim-pile",children:[(0,rn.jsx)("div",{className:"hb-sim-pile-name",children:t}),(0,rn.jsx)("div",{className:"hb-sim-amount",children:v}),(0,rn.jsx)("canvas",{ref:s,className:"hb-sim-canvas",style:{height:x},role:"img","aria-label":`${t}: ${v}, ${d} dots`})]})}var n4=S(I(),1);var wn=S(N(),1),zu=220,Xr={left:52,right:12,top:10,bottom:22};function a4({piles:e,lines:t,times:n,index:a,unit:r}){let o=(0,n4.useRef)(null),i=Jt(o),l=n[n.length-1],s=Math.max(1e-9,...t.flat().map(m=>m??0)),u=Op(s/4),c=Math.ceil(s/u)*u,p=Op(l/5),d=m=>Xr.left+m/l*(i-Xr.left-Xr.right),h=m=>zu-Xr.bottom-m/c*(zu-Xr.top-Xr.bottom),f=Array.from({length:Math.round(c/u)+1},(m,b)=>b*u),x=Array.from({length:Math.floor(l/p+1e-9)+1},(m,b)=>b*p),v=n[a],g=e.map((m,b)=>`${m.name} ${t4(t[b][a],r)}`).join(", ");return(0,wn.jsxs)("div",{ref:o,className:"hb-sim-chart",children:[(0,wn.jsxs)("svg",{width:"100%",height:zu,viewBox:`0 0 ${i} ${zu}`,role:"img","aria-label":`Line chart at ${C(v)}: ${g}`,children:[f.map(m=>(0,wn.jsxs)("g",{children:[(0,wn.jsx)("line",{x1:Xr.left,x2:i-Xr.right,y1:h(m),y2:h(m),className:"hb-sim-grid"}),(0,wn.jsx)("text",{x:Xr.left-6,y:h(m)+4,textAnchor:"end",children:C(m,r)})]},m)),x.map(m=>(0,wn.jsx)("text",{x:d(m),y:zu-6,textAnchor:"middle",children:C(m)},m)),e.map((m,b)=>{let y=Mo(t[b].slice(0,a+1).map((k,T)=>k===null?null:[d(n[T]),h(k)])),w=t[b][a];return(0,wn.jsxs)("g",{style:{color:oe(b+1)},children:[y.map((k,T)=>(0,wn.jsx)("polyline",{points:k.pts.map(([O,M])=>`${O.toFixed(1)},${M.toFixed(1)}`).join(" "),className:"hb-sim-line"},T)),w!==null&&(0,wn.jsx)("circle",{cx:d(v),cy:h(w),r:4.5,className:"hb-sim-point"})]},b)})]}),(0,wn.jsx)("div",{className:"hb-legend",children:e.map((m,b)=>(0,wn.jsxs)("span",{className:"hb-legend-item",children:[(0,wn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(b+1)}}),m.name,(0,wn.jsx)("span",{className:"hb-legend-value",children:t4(t[b][a],r)})]},b))})]})}function t4(e,t){return e==null?"\u2013":C(e,t,{full:!0})}var rt=S(N(),1);function o4(e){let{title:t,t:n,inputs:a,values:r,piles:o,unit:i,source:l}=e,s=(0,on.useRef)(null),u=(0,on.useRef)(n.to),[c,p]=ca({door:"identity",initial:()=>Object.fromEntries(a.map(A=>[A.id,A.value])),revive:A=>{if(!A||typeof A!="object"||Array.isArray(A))return null;let Y=new Set(a.map(Ie=>Ie.id)),xe={};for(let[Ie,j]of Object.entries(A))Y.has(Ie)&&typeof j=="number"&&isFinite(j)&&(xe[Ie]=j);return xe},stored:A=>A}),d=(0,on.useMemo)(()=>new Map(Object.entries(c)),[c]),[h,f]=ca({door:"identity",field:"~view",initial:()=>e.view,revive:A=>A==="dots"||A==="chart"?A:null,stored:A=>A}),[x,v]=(0,on.useState)(n.to),[g,m]=(0,on.useState)(!1),b=(0,on.useMemo)(()=>o.map(A=>ur(A.formula)),[o]),y=(0,on.useMemo)(()=>new Map([...r,...d]),[r,d]),w=(0,on.useMemo)(()=>WN(n.to,n.step),[n]),k=(0,on.useMemo)(()=>r4(b,y,n.name,w),[b,y,n.name,w]),T=(0,on.useMemo)(()=>{let A=new Map([...r,...a.map(xe=>[xe.id,xe.max])]),Y=r4(b,A,n.name,[n.to]);return b.map((xe,Ie)=>Math.max(0,Y[Ie][0]??0,...k[Ie].map(j=>j??0)))},[b,r,a,k,n]),O=PN(e.per,T.reduce((A,Y)=>A+Y,0)),M=Math.round(x/n.step),B=k.map(A=>A[M]??null);t_(g,()=>m(!1),u,n,v),n_(s,g,()=>m(!1));function U(){if(g)return m(!1);u.current>=n.to&&(u.current=0,v(0)),m(!0)}function H(A){m(!1),u.current=A,v(A)}return(0,rt.jsxs)("div",{ref:s,className:"hb-card hb-sim",children:[(0,rt.jsxs)("div",{className:"hb-sim-head",children:[t&&(0,rt.jsx)("div",{className:"hb-card-title",children:(0,rt.jsx)(Z,{text:t})}),(0,rt.jsxs)("div",{className:"hb-sim-switch",role:"group","aria-label":"View",children:[(0,rt.jsx)("button",{type:"button","aria-pressed":h==="dots",onClick:()=>f("dots"),children:"Dots"}),(0,rt.jsx)("button",{type:"button","aria-pressed":h==="chart",onClick:()=>f("chart"),children:"Line chart"})]})]}),(0,rt.jsxs)("div",{className:"hb-sim-controls",children:[(0,rt.jsxs)("button",{type:"button",className:"hb-pill hb-pill-solid hb-sim-play",onClick:U,children:[(0,rt.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",children:(0,rt.jsx)("path",{d:g?"M7 5h3.5v14H7zM13.5 5H17v14h-3.5z":"M8 5.5v13l10.5-6.5z"})}),g?"Pause":"Play"]}),(0,rt.jsxs)("label",{className:"hb-calc-slider hb-sim-time",children:[(0,rt.jsxs)("span",{className:"hb-calc-head",children:[(0,rt.jsx)("span",{className:"hb-calc-label",children:n.unit?e_(n.unit):n.name}),(0,rt.jsx)("span",{className:"hb-calc-value",children:`${C(x)} of ${C(n.to)}`})]}),(0,rt.jsx)("input",{type:"range",className:"hb-range",min:0,max:n.to,step:n.step,value:x,"aria-label":n.unit??n.name,onChange:A=>H(Number(A.target.value))})]}),a.map(A=>(0,rt.jsx)(Em,{input:A,value:d.get(A.id)??A.value,onMove:Y=>p({...c,[A.id]:Y})},A.id))]}),h==="dots"?(0,rt.jsx)(e4,{piles:o,amounts:B,start:k[0][0]??0,per:O,most:T,playing:g,unit:i,label:e.start}):(0,rt.jsx)(a4,{piles:o,lines:k,times:w,index:M,unit:i}),l&&(0,rt.jsx)(Kl,{text:l})]})}function e_(e){return e.charAt(0).toUpperCase()+e.slice(1)}function r4(e,t,n,a){let r=Gd(hm);return e.map(o=>a.map(i=>mi(o,new Map(t).set(n,i),r)))}function t_(e,t,n,a,r){(0,on.useEffect)(()=>{if(!e)return;let o=performance.now(),i=requestAnimationFrame(function l(s){if(n.current=Math.min(a.to,n.current+(s-o)/1e3*(a.to/a.seconds)),o=s,r(Ag(n.current,a.step)),n.current>=a.to)return t();i=requestAnimationFrame(l)});return()=>cancelAnimationFrame(i)},[e])}function n_(e,t,n){(0,on.useEffect)(()=>{if(!t||!e.current||typeof IntersectionObserver>"u")return;let a=new IntersectionObserver(([r])=>{r.isIntersecting||n()});return a.observe(e.current),()=>a.disconnect()},[t])}function i4(e,t){let n=te([e.items,e.steps])??[],a=[];return n.forEach((r,o)=>{let i=E([r?.title,r?.label],80);if(!i){t.at("items").at(o).drop("step needs a title");return}let l=D(r.tick);a.push(_({title:i,text:E([r.text,r.body,r.description],600),node:No(r.node),image:we(r.image),holds:a_(r.holds,t.at("items").at(o).at("holds")),send:r.send===!0?!0:void 0,tick:l!==null&&Number.isInteger(l)&&l>=1&&l<=20?l:void 0}))}),a.length?_({type:"steps",title:L(e.title,80),for:No(e.for)??No(e.flow),items:$(a,12,t,"steps")}):t.drop("steps has no titled step")}function a_(e,t){if(!e||typeof e!="object"||Array.isArray(e))return;let n={};for(let[a,r]of Object.entries(e).slice(0,10)){let o=No(a),i=o===void 0?void 0:mg(r,t.at(o));o!==void 0&&i!==void 0&&(n[o]=i)}return Object.keys(n).length?n:void 0}var Yo=S(I(),1);var Kt=S(N(),1);function l4({title:e,for:t,items:n}){let a=Yt(),[r,o]=(0,Yo.useState)(0),[i,l]=(0,Yo.useState)(()=>new Set),s=uk(),u=(0,Yo.useRef)(null),c=n[r],p=f=>o(Math.max(0,Math.min(n.length-1,f)));(0,Yo.useEffect)(()=>{t!==void 0&&s(t,{steps:n,at:r,from:u.current}),u.current=r},[t,n,r,s]),(0,Yo.useEffect)(()=>()=>{t!==void 0&&s(t,void 0)},[t,s]);function d(f){if(f.key==="ArrowRight")p(r+1);else if(f.key==="ArrowLeft")p(r-1);else return;f.preventDefault()}let h=a&&c.image&&!i.has(r)?c.image:void 0;return(0,Kt.jsxs)("div",{className:"hb-card hb-steps",role:"group","aria-label":e??"Steps",onKeyDown:d,children:[(0,Kt.jsxs)("div",{className:"hb-steps-head",children:[e&&(0,Kt.jsx)("div",{className:"hb-card-title",children:e}),(0,Kt.jsx)("span",{className:"hb-steps-place",children:`${r+1} of ${n.length}`})]}),(0,Kt.jsxs)("div",{className:"hb-steps-body","aria-live":"polite",children:[(0,Kt.jsx)("div",{className:"hb-steps-title",children:c.title}),c.text&&(0,Kt.jsx)("p",{className:"hb-steps-text",children:(0,Kt.jsx)(Z,{text:c.text})}),h&&(0,Kt.jsx)("img",{className:"hb-steps-photo",src:h,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(f=>new Set(f).add(r))},r)]}),(0,Kt.jsxs)("div",{className:"hb-steps-foot",children:[(0,Kt.jsx)("div",{className:"hb-steps-dots",children:n.map((f,x)=>(0,Kt.jsx)("button",{type:"button",className:x===r?"hb-steps-dot hb-steps-dot-on":"hb-steps-dot","aria-label":`Step ${x+1}: ${f.title}`,"aria-current":x===r?"step":void 0,onClick:()=>p(x)},x))}),(0,Kt.jsxs)("div",{className:"hb-steps-moves",children:[(0,Kt.jsx)("button",{type:"button",className:"hb-pill",disabled:r===0,onClick:()=>p(r-1),children:"Back"}),(0,Kt.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:r===n.length-1,onClick:()=>p(r+1),children:"Next"})]})]})]})}function s4(e,t){let n=D(e.count);if(n===null)return t.drop("streak needs a numeric count");let a=[];(Array.isArray(e.days)?e.days:[]).forEach((l,s)=>{let u=L(l?.label,4);if(!u){t.at("days").at(s).drop("day has no label");return}a.push(_({label:u,date:L(l.date,3),done:l.done===!0,today:l.today===!0}))});let o=L(e.label,30)??"Current streak",i=L(e.unit,12)??"days";return{type:"streak",count:n,label:o,unit:i,days:$(a,7,t,"days")}}var Vt=S(N(),1);function r_(e,t){return e===1&&t.endsWith("s")?t.slice(0,-1):t}function u4({count:e,label:t,unit:n,days:a}){return(0,Vt.jsxs)("div",{className:"hb-card hb-streak",children:[(0,Vt.jsxs)("div",{className:"hb-streak-head",children:[(0,Vt.jsxs)("div",{children:[(0,Vt.jsx)("div",{className:"hb-streak-label",children:t}),(0,Vt.jsxs)("div",{className:"hb-streak-count",children:[dt(e,{digits:3})," ",(0,Vt.jsx)("span",{children:r_(e,n)})]})]}),(0,Vt.jsx)("span",{className:"hb-streak-medal",children:(0,Vt.jsx)(fe,{name:"star",size:24,stroke:2.4})})]}),a.length>0&&(0,Vt.jsx)("div",{className:"hb-streak-week",style:{gridTemplateColumns:`repeat(${a.length}, minmax(0, 1fr))`},children:a.map((r,o)=>(0,Vt.jsxs)("div",{className:r.today?"hb-streak-day hb-streak-today":"hb-streak-day",children:[(0,Vt.jsx)("span",{className:"hb-streak-day-label",children:r.label}),r.done?(0,Vt.jsx)("span",{className:"hb-streak-done",children:(0,Vt.jsx)(fe,{name:"check",size:15,stroke:2.6})}):(0,Vt.jsx)("span",{className:"hb-streak-date",children:r.date??"\xB7"}),(0,Vt.jsx)("span",{className:"hb-streak-dot"})]},o))})]})}var o_=8,Cg=120,i_=["title","label","name","caption","text"],l_=["subtitle","value","text","caption","note","description"];function s_(e){let t=So(e,Cg);if(t===e)return t;let n=e.slice(0,Cg-1),a=n.search(/\s\S*$/);if(a>Cg/2)return t;let r=n.slice(0,Math.max(a,0)).replace(/[\s,;:.–—-]+$/,"");return r?`${r}\u2026`:""}function c4(e,t,n,a){let r=te([e.items,e.tiles]);if(!r)return t.drop("tiles needs items");let o=[];return r.forEach((i,l)=>{let s=u_(i);if(!s){t.at("items").at(l).drop("tile has no title");return}if(ze(s.ask)||ze(s.run)){t.at("items").at(l).drop(fn);return}o.push({...s,...qe(i,t.at("items").at(l),n,a)})}),o.length?{type:"tiles",items:$(o,o_,t,"tiles")}:t.drop("tiles has no item with a title")}function u_(e){if(!e||typeof e!="object")return null;let t=i_.find(r=>L(e[r])!==void 0);if(!t)return null;let n=[];for(let r of l_){let o=rr(e[r],1/0);r!==t&&o!==void 0&&n.push(o)}let a=n.length&&s_(n.join(" \xB7 "))||void 0;return _({title:L(e[t],40),subtitle:a,image:we(e.image),icon:To(e.icon),ask:L(e.ask,300),run:L(e.run,300)})}var _u=S(I(),1);var wt=S(N(),1),d4=[1,4,8,3,6];function p4({items:e}){return(0,wt.jsx)("div",{className:"hb-tiles",children:e.map((t,n)=>(0,wt.jsx)(d_,{tile:t,wash:d4[n%d4.length],id:`items.${n}`},n))})}function c_(e,t,n){if(e.run)return()=>t(e.run);if(e.ask)return()=>n(e.ask)}function d_({tile:e,wash:t,id:n}){let{send:a,fill:r}=(0,_u.useContext)(ue),{chatActions:o}=(0,_u.useContext)(J),i=Yt(),l=Xe({info:e.info,title:e.infoTitle??e.title,id:n}),[s,u]=(0,_u.useState)(!1),c=c_(e,a,r),p=`var(--hb-chart-${t})`,d=(0,wt.jsxs)(wt.Fragment,{children:[i&&e.image&&!s&&(0,wt.jsx)("img",{src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>u(!0)}),e.icon&&(0,wt.jsx)("span",{className:"hb-tile-icon",children:(0,wt.jsx)(fe,{name:e.icon,size:18,stroke:2.2})}),(0,wt.jsxs)("span",{className:"hb-tile-text",children:[(0,wt.jsx)("span",{className:"hb-tile-title",children:e.title}),e.subtitle&&(0,wt.jsx)("span",{className:"hb-tile-subtitle",children:e.subtitle})]})]}),h={background:`linear-gradient(140deg, ${p}, color-mix(in srgb, ${p} 55%, #140c24))`},f=l.has&&!c?l.open:void 0,x=c?(0,wt.jsx)("button",{type:"button",className:"hb-tile",disabled:!o,onClick:o?c:void 0,title:o?e.run:"No chat here.",style:h,children:d}):(0,wt.jsx)("div",{className:f?"hb-tile hb-tile-static hb-tile-open":"hb-tile hb-tile-static",style:h,onClick:f,children:d});return l.has?(0,wt.jsxs)(wt.Fragment,{children:[(0,wt.jsxs)("div",{className:"hb-tile-cell",children:[x,l.mark]}),(0,wt.jsx)(xa,{peek:l.peek})]}):x}var h4=12;function f4(e,t,n,a){let r=p_(e,t);if(!r)return t.drop("timeline needs groups");let o=[];return r.forEach(({group:i,at:l})=>{let s=te([i?.items,i?.events,i?.stops,i?.steps]);if(!s){l.drop("group has no items list");return}let u=[];if(s.forEach((c,p)=>{let d=h_(c);if(!d){l.at("items").at(p).drop("stop has no title");return}u.push({...d,...qe(c,l.at("items").at(p),n,a)})}),!u.length){l.drop("group has no stop with a title");return}o.push({label:L(i.label,50)??"",items:$(u,12,l,"stops")})}),o.length?_({type:"timeline",title:L(e.title,60),groups:$(o,14,t,"groups")}):t.drop("timeline has no group with a stop")}function p_(e,t){if(Array.isArray(e.groups))return e.groups.map((a,r)=>({group:a,at:t.at("groups").at(r)}));let n=te([e.events,e.items,e.steps,e.stops]);return n?[{group:{label:"",items:n},at:t}]:null}function h_(e){if(!e||typeof e!="object")return null;let t=E([e.title,e.name,e.label,e.activity,e.event],80),n=L(e.time,60),a=Ve([e.note,e.text,e.description,e.detail],160);return!t&&n&&n.length>h4&&(t=n,n=void 0),t?_({time:n?.slice(0,h4),title:t,place:E([e.place,e.location],60),note:a,icon:To(e.icon)}):null}var kt=S(N(),1),Eg=e=>`${Math.round(e)}\xB0`;function f_({counts:e}){let t=[];e.need?(e.overdue&&t.push((0,kt.jsxs)("span",{className:"hb-brief-bad",children:[e.overdue," overdue"]},"o")),t.push((0,kt.jsxs)("span",{children:[e.need," need you"]},"n"))):t.push((0,kt.jsx)("span",{children:"Nothing needs you today"},"n"));let n=e.handled?(0,kt.jsxs)("span",{className:"hb-brief-good",children:["\u2713 ",e.handled," handled"]}):null,a=t.flatMap((r,o)=>o?[", ",r]:[r]);return(0,kt.jsxs)("p",{className:"hb-brief-line",children:[a,n&&(0,kt.jsxs)(kt.Fragment,{children:[", and ",n]}),"."]})}function b4({greeting:e,date:t,place:n,temp:a,condition:r,high:o,low:i,sky:l,counts:s}){let u=[o!==void 0?`H ${Eg(o)}`:null,i!==void 0?`L ${Eg(i)}`:null].filter(Boolean).join(" \xB7 ");return(0,kt.jsxs)("section",{className:`hb-brief hb-brief-${l}`,children:[(0,kt.jsxs)("div",{className:"hb-brief-top",children:[(0,kt.jsxs)("div",{className:"hb-brief-hello",children:[(t||n)&&(0,kt.jsx)("span",{className:"hb-brief-date",children:[t,n].filter(Boolean).join(" \xB7 ")}),(0,kt.jsx)("h2",{children:e})]}),a!==void 0&&(0,kt.jsxs)("div",{className:"hb-brief-wx",children:[(0,kt.jsx)("span",{className:"hb-brief-temp",children:Eg(a)}),(0,kt.jsx)("span",{className:"hb-brief-sky",children:[r,u].filter(Boolean).join(" \xB7 ")})]})]}),(0,kt.jsx)(f_,{counts:s})]})}var b_=["clear","cloud","rain","snow","storm","fog","night"],Mg=e=>{let t=D(e);return t!==null&&t>=0?Math.floor(t):0};function m4(e,t){let n=E([e.greeting],80);if(!n)return t.drop("briefing needs a greeting");let a=e.counts??{};return _({type:"briefing",greeting:n,date:E([e.date],40),place:E([e.place],60),temp:D(e.temp)??void 0,condition:E([e.condition],40),high:D(e.high)??void 0,low:D(e.low)??void 0,sky:b_.includes(e.sky)?e.sky:"clear",counts:{overdue:Mg(a.overdue),need:Mg(a.need),handled:Mg(a.handled)}})}var _i=S(I(),1);var ln=S(N(),1);function m_({idea:e,group:t}){let{fill:n}=(0,_i.useContext)(ue),{chatActions:a}=(0,_i.useContext)(J),r=Yt(),[o,i]=(0,_i.useState)(!1);return(0,ln.jsxs)("button",{type:"button",className:"hb-prep-idea",disabled:!a,onClick:a?()=>n(`Tell me more about ${e.title} for ${t}`):void 0,children:[r&&!o&&(0,ln.jsx)("img",{src:e.photo,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,ln.jsxs)("span",{className:"hb-prep-cap",children:[e.title,e.note&&(0,ln.jsx)("small",{children:e.note})]})]})}function g_({group:e}){let{fill:t}=(0,_i.useContext)(ue),{chatActions:n}=(0,_i.useContext)(J);return(0,ln.jsxs)("article",{className:"hb-prep-group",children:[(0,ln.jsxs)("div",{className:"hb-prep-head",children:[(0,ln.jsx)("span",{className:"hb-prep-title",children:e.title}),e.date&&(0,ln.jsx)("span",{className:"hb-prep-date",children:e.date})]}),(0,ln.jsx)("div",{className:"hb-prep-grid",children:e.ideas.map((a,r)=>(0,ln.jsx)(m_,{idea:a,group:e.title},r))}),e.ask&&(0,ln.jsx)("button",{type:"button",className:"hb-prep-ask",disabled:!n,onClick:n?()=>t(e.ask.text):void 0,children:e.ask.label})]})}function g4({groups:e}){return(0,ln.jsxs)("div",{className:"hb-prep",children:[(0,ln.jsx)("span",{className:"hb-prep-label",children:"Prepared for you"}),e.map((t,n)=>(0,ln.jsx)(g_,{group:t},n))]})}function x4(e,t){let n=[];return(Array.isArray(e.groups)?e.groups:[]).slice(0,2).forEach((a,r)=>{let o=E([a?.title],60),i=(Array.isArray(a?.ideas)?a.ideas:[]).map(u=>{let c=E([u?.title],40),p=we(u?.photo);return!c||!p||ze(c)?null:_({title:c,note:E([u?.note],80),photo:p,link:we(u?.link)})}).filter(Boolean).slice(0,4);if(!o||i.length<2){t.at("groups").at(r).drop("a group needs a title and 2-4 ideas");return}let l=E([a?.ask?.label],40),s=E([a?.ask?.text],160);n.push(_({title:o,date:E([a?.date],30),ideas:i,ask:l&&s&&!ze(s)?{label:l,text:s}:void 0}))}),n.length?{type:"prepared",groups:n}:t.drop("prepared has no group with ideas")}var x_=["overdue","today","soon","open"],y_=["closed","tracking","protected"],y4=(e,t,n)=>(Array.isArray(e)?e:[]).map(a=>E([a],n)).filter(a=>!!a).slice(0,t);function v4(e){if(!e||typeof e!="object")return;let t=_({from:E([e.from],120),received:E([e.received],40),about:y4(e.about,4,60),trail:y4(e.trail,8,80)});return t.from||t.about.length||t.trail.length?t:void 0}function w4(e,t){let n=[];(Array.isArray(e.need)?e.need:[]).slice(0,20).forEach((r,o)=>{let i=E([r?.id],40),l=E([r?.title],80);if(!i||!l){t.at("need").at(o).drop("card needs an id and a title");return}let s=E([r?.help],120),u=we(r?.link?.url),c=E([r?.link?.label],40);n.push(_({id:i,title:l,amount:E([r?.amount],20),state:x_.includes(r?.state)?r.state:"open",stateText:E([r?.stateText],60),help:s&&!ze(s)?s:void 0,link:u&&c?{label:c,url:u}:void 0,details:v4(r?.details)}))});let a=[];return(Array.isArray(e.handled)?e.handled:[]).slice(0,6).forEach((r,o)=>{let i=E([r?.id],40),l=E([r?.title],80);if(!i||!l||!y_.includes(r?.kind)){t.at("handled").at(o).drop("row needs an id, a title, a kind");return}a.push(_({id:i,title:l,amount:E([r?.amount],20),kind:r.kind,verb:E([r?.verb],30)??"",why:E([r?.why],120),reopen:r?.reopen===!0?!0:void 0,details:v4(r?.details)}))}),{type:"tracker",need:n,handled:a}}var Aa=S(I(),1);var V=S(N(),1),k4="hermes-genui.tracker.view",Rg="hermes-genui.tracker.handled";function Bg(e){try{return localStorage.getItem(e)}catch{return null}}function S4(e,t){try{localStorage.setItem(e,t)}catch{}}function T4({d:e}){return e?(0,V.jsxs)("details",{className:"hb-tr-details",children:[(0,V.jsx)("summary",{children:"Details"}),(0,V.jsxs)("dl",{children:[e.from&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("dt",{children:"From"}),(0,V.jsx)("dd",{children:e.from})]}),e.received&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("dt",{children:"Received"}),(0,V.jsx)("dd",{children:e.received})]}),e.about.length>0&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("dt",{children:"About"}),(0,V.jsx)("dd",{children:e.about.join(" \xB7 ")})]}),e.trail.length>0&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("dt",{children:"So far"}),(0,V.jsx)("dd",{children:e.trail.join(" \u2192 ")})]})]})]}):null}function v_({card:e}){let{fill:t}=(0,Aa.useContext)(ue),{externalResources:n,chatActions:a}=(0,Aa.useContext)(J);return(0,V.jsxs)("article",{className:`hb-tr-card hb-tr-${e.state}`,children:[(0,V.jsxs)("div",{className:"hb-tr-top",children:[(0,V.jsx)("span",{className:"hb-tr-title",children:e.title}),e.amount&&(0,V.jsx)("span",{className:"hb-tr-amount",children:e.amount})]}),e.stateText&&(0,V.jsx)("span",{className:`hb-tr-pill hb-tr-pill-${e.state}`,children:e.stateText}),(e.link||e.help)&&(0,V.jsxs)("div",{className:"hb-tr-acts",children:[e.link&&(n?(0,V.jsxs)("a",{className:"hb-tr-go",href:e.link.url,target:"_blank",rel:"noreferrer",children:[e.link.label," \u2197"]}):(0,V.jsxs)("span",{children:[e.link.label," (link unavailable)"]})),e.help&&(0,V.jsx)("button",{type:"button",className:"hb-tr-help",disabled:!a,onClick:a?()=>t(e.help):void 0,children:e.help})]}),(0,V.jsx)(T4,{d:e.details})]})}function w_({row:e,onReopen:t}){let{trackerManagement:n}=(0,Aa.useContext)(J);return(0,V.jsxs)("article",{className:`hb-tr-row hb-tr-${e.kind}`,children:[(0,V.jsxs)("div",{className:"hb-tr-top",children:[(0,V.jsxs)("span",{className:"hb-tr-title",children:[e.title,e.amount?` \xB7 ${e.amount}`:""]}),(0,V.jsx)("span",{className:"hb-tr-verb",children:e.kind==="closed"?`\u2713 ${e.verb}`:e.verb})]}),e.why&&(0,V.jsx)("span",{className:"hb-tr-why",children:e.why}),n&&e.reopen&&(0,V.jsx)("button",{type:"button",className:"hb-tr-link",onClick:()=>t(e.id),children:"Reopen"}),(0,V.jsx)(T4,{d:e.details})]})}function N4({need:e,handled:t}){let{rest:n}=(0,Aa.useContext)(ue),{trackerManagement:a}=(0,Aa.useContext)(J),[r,o]=(0,Aa.useState)(()=>a&&Bg(k4)==="done"?"done":"need"),[i,l]=(0,Aa.useState)([]),[s,u]=(0,Aa.useState)(!1),c=a?t.filter(f=>!i.includes(f.id)):t;(0,Aa.useEffect)(()=>{if(!a)return;let f=Number(Bg(Rg));S4(Rg,String(t.length)),Bg(Rg)!==null&&Number.isFinite(f)&&t.length>f&&f>0&&u(!0)},[t.length,a]);let p=f=>{o(f),a&&S4(k4,f)},d=f=>{a&&(l(x=>[...x,f]),n?.(`/assistant/items/${f}`,{method:"POST",body:{status:"suggested"}}))},h=e.some(f=>f.state==="overdue");return(0,V.jsxs)("div",{className:"hb-tr",children:[!a&&(0,V.jsx)("div",{className:"hb-text",role:"note",children:"Tracker snapshot. Reopening items is unavailable in this view."}),(0,V.jsxs)("div",{className:"hb-tr-switch",role:"tablist","aria-label":"Needs you or handled",children:[(0,V.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="need",onClick:()=>p("need"),children:["Needs you ",(0,V.jsx)("span",{className:`hb-tr-badge${h?" hb-tr-badge-red":""}`,children:e.length})]}),(0,V.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="done",onClick:()=>p("done"),children:["Handled ",(0,V.jsxs)("span",{className:`hb-tr-badge hb-tr-badge-green${a&&s?" hb-tr-pulse":""}`,children:["\u2713 ",c.length]})]})]}),(0,V.jsx)("div",{className:"hb-tr-list",role:"tabpanel",children:r==="need"?e.length?e.map(f=>(0,V.jsx)(v_,{card:f},f.id)):(0,V.jsx)("p",{className:"hb-tr-empty",children:"Nothing needs you right now."}):c.length?c.map(f=>(0,V.jsx)(w_,{row:f,onReopen:d},f.id)):(0,V.jsx)("p",{className:"hb-tr-empty",children:"When a payment, renewal or delivery mail arrives, it lands here with the reason."})})]})}var ot=S(N(),1);function A4({title:e,groups:t}){return(0,ot.jsxs)("div",{className:"hb-card hb-timeline",children:[e&&(0,ot.jsx)("div",{className:"hb-card-title",children:e}),t.map((n,a)=>(0,ot.jsxs)("div",{className:"hb-timeline-group",children:[n.label&&(0,ot.jsx)("span",{className:"hb-chip hb-chip-soft",children:n.label}),n.items.map((r,o)=>(0,ot.jsx)(k_,{stop:r,last:o===n.items.length-1,id:`groups.${a}.items.${o}`},o))]},a))]})}function k_({stop:e,last:t,id:n}){let a=Xe({info:e.info,title:e.infoTitle??e.title,meta:[e.time,e.place].filter(Boolean).join(" \xB7 ")||void 0,id:n}),r=(0,ot.jsxs)("div",{className:a.has?"hb-stop hb-stop-open":"hb-stop",onClick:a.has?a.open:void 0,children:[(0,ot.jsx)("span",{className:"hb-stop-time",children:e.time??""}),(0,ot.jsxs)("span",{className:"hb-stop-rail",children:[(0,ot.jsx)("span",{className:"hb-stop-dot",children:e.icon?(0,ot.jsx)(fe,{name:e.icon,size:12,stroke:2.4}):(0,ot.jsx)("span",{className:"hb-stop-pip"})}),!t&&(0,ot.jsx)("span",{className:"hb-stop-line"})]}),(0,ot.jsxs)("div",{className:t?"hb-stop-body":"hb-stop-body hb-stop-body-gap",children:[(0,ot.jsxs)("div",{className:"hb-stop-title",children:[e.title,a.mark]}),e.place&&(0,ot.jsxs)("div",{className:"hb-stop-place",children:[(0,ot.jsx)(fe,{name:"pin",size:12,stroke:2.2}),e.place]}),e.note&&(0,ot.jsx)("div",{className:"hb-stop-note",children:e.note})]})]});return(0,ot.jsxs)(ot.Fragment,{children:[r,a.peek]})}var W=S(N(),1);var ts={chart:{read:gp,Component:({block:e})=>(0,W.jsx)(Gl,{spec:e.spec,pointInfo:e.pointInfo})},kpis:{read:pT,Component:({block:e})=>(0,W.jsx)(GS,{items:e.items})},source:{read:yp,Component:({block:e})=>(0,W.jsx)(Kl,{...e})},timeline:{read:f4,Component:({block:e})=>(0,W.jsx)(A4,{...e})},images:{read:CN,Component:({block:e})=>(0,W.jsx)(dS,{block:e})},callout:{read:RT,Component:({block:e})=>(0,W.jsx)(OS,{...e})},calendar_add:{read:AS,Component:({block:e})=>(0,W.jsx)(TS,{...e})},person:{read:ES,Component:({block:e})=>(0,W.jsx)(CS,{...e})},quote:{read:BS,Component:({block:e})=>(0,W.jsx)(RS,{...e})},calendar:{read:SS,Component:({block:e})=>(0,W.jsx)(mS,{...e})},upnext:{read:HS,Component:({block:e})=>(0,W.jsx)(DS,{...e})},weather:{read:US,Component:({block:e})=>(0,W.jsx)($S,{...e})},widget:{read:NT,Component:({block:e})=>(0,W.jsx)(MT,{block:e})},briefing:{read:m4,Component:({block:e})=>(0,W.jsx)(b4,{...e})},tracker:{read:w4,Component:({block:e})=>(0,W.jsx)(N4,{...e})},prepared:{read:x4,Component:({block:e})=>(0,W.jsx)(g4,{...e})},table:{read:vp,Component:({block:e})=>(0,W.jsx)(dp,{...e})},list:{read:XN,Component:({block:e})=>(0,W.jsx)(HN,{...e})},progress:{read:FN,Component:({block:e})=>(0,W.jsx)(VN,{...e})},streak:{read:s4,Component:({block:e})=>(0,W.jsx)(u4,{...e})},heatmap:{read:AN,Component:({block:e})=>(0,W.jsx)(SN,{...e})},flip:{read:nN,Component:({block:e})=>(0,W.jsx)(tN,{...e})},flow:{read:lN,Component:({block:e})=>(0,W.jsx)(iN,{...e})},steps:{read:i4,Component:({block:e})=>(0,W.jsx)(l4,{...e})},layers:{read:GN,Component:({block:e})=>(0,W.jsx)(YN,{...e})},heading:{read:Mk,Component:({block:e})=>(0,W.jsx)(Tk,{text:e.text})},text:{read:Rk,Component:({block:e})=>(0,W.jsx)(Nk,{text:e.text})},stat:{read:xp,Component:({block:e})=>(0,W.jsx)(ql,{item:e})},divider:{read:Bk,Component:()=>(0,W.jsx)(Ak,{})},badge:{read:Ok,Component:({block:e})=>(0,W.jsx)(Ck,{...e})},link:{read:zk,Component:({block:e})=>(0,W.jsx)(Rd,{...e})},image:{read:_k,Component:({block:e})=>(0,W.jsx)(Ek,{...e})},bar:{read:Od,Component:({block:e})=>(0,W.jsx)(Bd,{...e})},actions:{read:vk,Component:({block:e})=>(0,W.jsx)(xk,{items:e.items})},button:{read:wk,Component:({block:e})=>(0,W.jsx)(yk,{...e})},tiles:{read:c4,Component:({block:e})=>(0,W.jsx)(p4,{items:e.items})},cards:{read:$T,Component:({block:e})=>(0,W.jsx)(_T,{...e})},tasks:{read:jT,Component:({block:e})=>(0,W.jsx)(IT,{...e})},result:{read:XT,Component:({block:e})=>(0,W.jsx)(GT,{...e})},suggestions:{read:KT,Component:({block:e})=>(0,W.jsx)(qT,{...e})},checklist:{read:JT,Component:({block:e})=>(0,W.jsx)(WT,{...e})},calculator:{read:lS,Component:({block:e})=>(0,W.jsx)(iS,{...e})},simulate:{read:QN,Component:({block:e})=>(0,W.jsx)(o4,{...e})},form:{read:hN,Component:({block:e})=>(0,W.jsx)(vN,{...e})},row:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(MN,{kinds:e.children.map(n=>n.type),children:t(e.children)})},section:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(ON,{title:e.title,collapsed:e.collapsed,children:t(e.children)})},grid:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(RN,{children:t(e.children)})},columns:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(BN,{children:t(e.children)})},tabs:{read:Sg,Component:({block:e,draw:t})=>(0,W.jsx)(zN,{labels:e.tabs.map(n=>n.label),badges:e.tabs.map(n=>n.badge),panel:n=>t(e.tabs[n].children)})}};var Di=S(I(),1);var Li=S(N(),1),S_="Pending\u2026";function C4({items:e}){let{send:t}=(0,Di.useContext)(ue),{chatActions:n}=(0,Di.useContext)(J),[a,r]=(0,Di.useState)(null),o=(0,Di.useRef)(0);return(0,Li.jsxs)("div",{className:"hb-followups",children:[e.map((i,l)=>(0,Li.jsxs)("button",{type:"button",className:"hb-pill",title:n?i.run:"No chat here.",disabled:!n,onClick:async()=>{if(!n)return;let s=++o.current;r("pending");let u="unknown";try{let c=await t(i.run,{force:!0});typeof c=="string"&&Object.prototype.hasOwnProperty.call(La,c)&&(u=c)}catch{}s===o.current&&r(u)},children:[(0,Li.jsx)(fe,{name:"spark",size:14,stroke:2.2}),(0,Li.jsx)("span",{className:"hb-followup-label",children:i.label})]},l)),(0,Li.jsx)("span",{className:"hb-followups-said",role:"status","aria-live":"polite",children:n?a==="pending"?S_:a?La[a]:"":""})]})}var AK=Object.keys(ts);function zp(e){let t=e,n,a,r,o,i,l,s=new Dl;Og(t)&&Array.isArray(t.blocks)&&(typeof t.type!="string"&&(n=hk(t.version),a=L(t.updated_at,40),r=T_(t.links,s.at("links")),o=ru(t.align),i=ru(t.text_align),l=N_(t.follow_ups,s.at("follow_ups"))),t=t.blocks),Og(t)&&typeof t.type=="string"&&(t=[t]);let u=[];Array.isArray(t)&&t.forEach((p,d)=>{u.push(...zg(p,s.at(d),0))});let c={blocks:u,dropped:s.dropped};return n!==void 0&&(c.version=n),a!==void 0&&(c.updatedAt=a),r!==void 0&&(c.links=r),o!==void 0&&(c.align=o),i!==void 0&&(c.textAlign=i),l!==void 0&&(c.followUps=l),c}function _g(e){return e.align}function Lg(e){return e.text_align}function Og(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function T_(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((r,o)=>{let i=pk(typeof r=="string"?r:r?.id);if(!i){t.at(o).drop("a link must name a board by its address");return}let l=typeof r=="object"&&r!==null?L(r.note,80):void 0;n.push(l?{id:i,note:l}:{id:i})});let a=$(n,3,t,"links");return a.length?a:void 0}function N_(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((r,o)=>{let i=E([r?.label,r?.text],1/0),l=E([r?.run,r?.ask,r?.message],1/0);if(!i||!l){t.at(o).drop("button needs a label and a run message");return}if(ze(l)){t.at(o).drop(fn);return}n.push({label:i,run:l})});let a=$(n,4,t,"follow-ups");return a.length?a:void 0}function zg(e,t,n){if(!Og(e))return t.drop("not a block object"),[];let a=e.type;if(xS()&&Um(a,t))return[];let r=Object.hasOwn(ts,a)?ts[a]:void 0;if(!r)return t.drop(`unknown type "${a}"`),[];let o=r.read(e,t,n,zg);if(!o)return[];let i=Array.isArray(o)?o:[o];e.info!=null&&rp.has(a)?t.at("info").drop(`${a} takes no details of its own`):i.length===1&&Object.assign(i[0],qe(e,t,n,zg));let l=ru(e.align);if(l)for(let u of i)_g(u)===void 0&&Object.assign(u,{align:l});let s=ru(e.text_align);if(s)for(let u of i)Lg(u)===void 0&&Object.assign(u,{text_align:s});return i}var ft=S(I(),1);var A_=24,C_=8,_p=(e,t,n)=>Math.max(t,Math.min(n,e));function E4(e,t,n,a,r=8,o=C_){let i=Math.max(t.left,a.left)+o,l=Math.max(t.top,a.top)+o,s=Math.min(t.left+t.width,a.left+a.width)-o,u=Math.min(t.top+t.height,a.top+a.height)-o,{width:c,height:p}=n,d=e.left+e.width/2,h=e.top+e.height/2,f=(m,b)=>m>=i&&b>=l&&m+c<=s&&b+p<=u,x=(m,b,y)=>f(b,y)?{side:m,left:b-t.left,top:y-t.top}:null,v=_p(h-A_,l,u-p),g=_p(d-c/2,i,s-c);return x("right",e.left+e.width+r,v)??x("left",e.left-r-c,v)??x("below",g,e.top+e.height+r)??x("above",g,e.top-r-p)}function M4(e){let t=e.find(wm),n=a=>a.type==="chart"||a.type==="table"&&a!==t||(a.type==="row"||a.type==="section")&&a.children.some(n);return e.some(n)?480:340}var Hi=S(N(),1);function O4(){let e=(0,ft.useContext)(Ti);(0,ft.useContext)(Om);let t=e?.open;return!e?.wide||!t||t.mode!=="panel"||!t.anchor.isConnected?null:(0,Hi.jsx)(R_,{open:t,onClose:e.close,onNoRoom:e.showPeek},t.opening)}var R4=18,B4=({left:e,top:t,width:n,height:a})=>({left:e,top:t,width:n,height:a});function E_(e){let t=e.lastIndexOf("#");return t>0?e.slice(0,t):null}var M_=(e,t)=>e.side===t.side&&e.left===t.left&&e.top===t.top&&e.notch===t.notch;function R_({open:e,onClose:t,onNoRoom:n}){let a=(0,ft.useRef)(null),r=(0,ft.useRef)(null),o=(0,ft.useId)(),[i,l]=(0,ft.useState)(null),s=(0,ft.useRef)(e.anchor);s.current=e.anchor,(0,ft.useLayoutEffect)(()=>{let d=a.current,h=d?.parentElement;if(!d||!h||!e.anchor.isConnected)return;let f=e.anchor.getBoundingClientRect(),x=h.getBoundingClientRect(),v=d.getBoundingClientRect(),g={left:0,top:0,width:window.innerWidth,height:window.innerHeight},m=E4(B4(f),B4(x),{width:v.width,height:v.height},g);if(!m){n(e.id);return}let b=m.side==="right"||m.side==="left",y=b?f.top+f.height/2-x.top-m.top:f.left+f.width/2-x.left-m.left,w={...m,notch:_p(y,R4,(b?v.height:v.width)-R4)};l(k=>k&&M_(k,w)?k:w)});let[,u]=(0,ft.useReducer)(d=>d+1,0);(0,ft.useEffect)(()=>{let d=h=>{let f=a.current,x=f?.parentElement;x&&h.target instanceof Node&&x.contains(h.target)&&!f.contains(h.target)&&u()};return window.addEventListener("scroll",d,!0),window.addEventListener("resize",u),()=>{window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",u)}},[]);let c=i!==null;(0,ft.useLayoutEffect)(()=>{c&&r.current?.focus({preventScroll:!0})},[c]),(0,ft.useLayoutEffect)(()=>{let d=a.current;return()=>{let h=s.current;d?.contains(document.activeElement)&&h.isConnected&&h.focus({preventScroll:!0})}},[]),(0,ft.useEffect)(()=>{let d=Bo(),h=x=>{x.key!=="Escape"||!dr(d)||(x.stopImmediatePropagation(),t())},f=x=>{if(!dr(d))return;let v=x.target;v&&(a.current?.contains(v)||s.current.contains(v))||t()};return window.addEventListener("keydown",h),document.addEventListener("pointerdown",f,!0),()=>{window.removeEventListener("keydown",h),document.removeEventListener("pointerdown",f,!0),Oo(d)}},[t]);let p={width:M4(e.info),left:i?.left??0,top:i?.top??0,...i?{"--hb-info-notch":`${i.notch}px`}:{visibility:"hidden"}};return(0,Hi.jsxs)("div",{ref:a,className:"hb-info-panel",role:"dialog","aria-modal":"false","aria-labelledby":o,"data-side":i?.side,style:p,children:[(0,Hi.jsx)("span",{className:"hb-info-panel-notch","aria-hidden":"true"}),(0,Hi.jsx)(ir.Provider,{value:E_(e.id),children:(0,Hi.jsx)(np,{title:e.title,meta:e.meta,info:e.info,compact:!1,onClose:t,titleId:o,titleRef:r})})]})}var Ue=S(N(),1),B_=new Set(["heading","text","stat","callout"]);function O_({block:e}){let t=ts[e.type];if(!t)return null;let{Component:n}=t,a=(0,Ue.jsx)(Dg,{block:e,children:(0,Ue.jsx)(n,{block:e,draw:Hg})});return z_(e)?(0,Ue.jsx)(L_,{block:e,children:a}):a}function z_(e){return!!$m(e).info?.length&&!rp.has(e.type)}function __(e){let t=e;for(let n of[t.title,t.spec?.title,t.label,t.place])if(typeof n=="string"&&n.trim())return n;return"Details"}function L_({block:e,children:t}){let{info:n,infoTitle:a}=$m(e),{has:r,mark:o,peek:i}=Xe({info:n,title:a??__(e),id:"block"});return r?(0,Ue.jsxs)("div",{className:"hb-info-corner",children:[t,o,i]}):t}var Dg=class extends gr.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(t,n){console.error(`hermes-genui: a "${this.props.block.type}" block failed to draw`,this.props.block,t)}render(){return this.state.failed?(0,Ue.jsx)("p",{className:"hb-block-failed",role:"note",children:"This part couldn't be drawn."}):this.props.children}};function D_(e,t,n){let a=Qb(e);if(a!==void 0)return zd(e,a),a;if(n){let r=Lk(e);return zd(e,r),r}return zd(e,String(t)),t}function H_({block:e,flat:t}){let n=(0,gr.useContext)(ir),a=n===null?t:`${n}/${t}`;return(0,Ue.jsx)(ir.Provider,{value:a,children:(0,Ue.jsx)($_,{block:e})})}function Hg(e){let t=new Map,n=e.some(a=>Qb(a)!==void 0);return e.map((a,r)=>{let o=Zb(a),i=t.get(o)??0;return t.set(o,i+1),(0,Ue.jsx)(H_,{block:a,flat:`${o}:${i}`},D_(a,r,n))})}function $_({block:e}){let{board:t,text:n}=m2(),a=_g(e)??t??"left",r=B_.has(e.type)?Lg(e)??n??"left":"left",o=(0,Ue.jsx)(O_,{block:e});if(a==="left"&&r==="left")return o;let i=["hb-place"];return a!=="left"&&i.push(`hb-place-${a}`),r!=="left"&&i.push(`hb-ta-${r}`),(0,Ue.jsx)("div",{className:i.join(" "),...a!=="left"?{"data-align":a}:{},...r!=="left"?{"data-text-align":r}:{},children:o})}function z4({blocks:e,boardAlign:t,boardTextAlign:n,live:a,boardFollowUps:r}){let o=U_(e)?[]:G_(e),i=(0,gr.useRef)(null);return(0,gr.useEffect)(()=>i.current?ak(i.current):void 0,[]),(0,Ue.jsx)(Ul,{board:t,text:n,children:(0,Ue.jsx)(Eo.Provider,{value:Hg,children:(0,Ue.jsx)(uS,{boardRef:i,children:(0,Ue.jsxs)("div",{className:"hb-blocks",ref:i,children:[(0,Ue.jsx)(lk,{children:jo(Hg(e))}),!!r?.length&&(0,Ue.jsx)(C4,{items:r}),(o.length>0||a===!0)&&(0,Ue.jsx)(X_,{parts:o,live:a}),(0,Ue.jsx)(O4,{})]})})})})}function U_(e){return e.some(t=>t.type==="source")}var I_=8,j_=/^\d{4}-\d{2}-\d{2}$/;function Y_(e){return e.replace(/\s+/g," ").trim()}function G_(e){let t=new Set,n=[],a=r=>{let o=r?Y_(r):"";!o||t.has(o)||(t.add(o),n.push(o))};for(let r of e)if(r.type==="source")if(r.items?.length)for(let o of r.items)a(o.label),a(o.accessed);else a(r.text);return n}function X_({parts:e,live:t}){let n=[],a=(r,o)=>{n.length&&n.push((0,Ue.jsx)("span",{className:"hb-provenance-dot","aria-hidden":"true",children:"\xB7"},`${r}-dot`)),n.push((0,Ue.jsx)(gr.Fragment,{children:o},r))};for(let[r,o]of e.entries()){if(r>=I_){a("more",(0,Ue.jsx)("span",{className:"hb-provenance-more",children:"\u2026"}));break}a(`part-${r}`,(0,Ue.jsx)("span",{className:j_.test(o)?"hb-provenance-time":"hb-provenance-source",children:o}))}return t===!0&&a("live",(0,Ue.jsx)("span",{className:"hb-provenance-badge","data-live":"live",children:"Live"})),(0,Ue.jsx)("div",{className:"hb-provenance",children:n})}var q_="hb-standalone-state";function Lp(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Lu(e){return Lp(e)&&typeof e.version=="number"&&Number.isSafeInteger(e.version)&&e.version>1}function _4(e,t){try{let n=e.querySelectorAll(`[id="${q_}"]`);if(n.length!==1)return;let a=n[0];if(a.tagName!=="SCRIPT"||a.getAttribute("type")!=="application/json")return;let r=JSON.parse(a.textContent??"");if(!Lp(r)||r.current!==!0||r.boardVersion!==1||!Object.hasOwn(r,"state")||!Lp(r.state)||Lp(t)&&Object.hasOwn(t,"version")&&t.version!==1)return;let o=zp(t);return o.blocks.length===0||o.version!==void 0&&o.version!==1?void 0:r.state}catch{return}}var bt=S(N(),1),K_={send:async()=>"nowhere",fill:()=>{}},V_=Object.freeze({available:!1,status:"idle"}),L4=()=>V_,D4=()=>()=>{},H4=()=>"unavailable";function U4(e){let t=Lu(e.data)?{...e,coordinator:void 0,persistence:void 0}:e,[n,a]=(0,sn.useState)(()=>({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:0}));return(!Object.is(n.data,t.data)||n.coordinator!==t.coordinator||n.persistence!==t.persistence)&&a({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:n.generation+1}),(0,bt.jsx)(F_,{...t},n.generation)}function F_(e){let{persistence:t}=e,[n]=(0,sn.useState)(()=>({})),[a,r]=(0,sn.useState)(void 0);return(0,sn.useLayoutEffect)(()=>{if(t===void 0)return;let o=t.claimOwner(n);if(r(o===null?null:{read:o}),o!==null)return()=>t.releaseOwner(n)},[t,n]),t===void 0?(0,bt.jsx)($4,{...e}):a===void 0?null:(0,bt.jsx)($4,{...e,persistence:a===null?void 0:t,snapshotRead:a?.read})}function $4({data:e,remoteImages:t,coordinator:n,persistence:a,snapshotRead:r}){let[o]=(0,sn.useState)(()=>new Map),[i]=(0,sn.useState)(()=>new Il(()=>n?.getSnapshot().available===!0));(0,sn.useLayoutEffect)(()=>(i.activate(),()=>i.dispose()),[i]);let[l]=(0,sn.useState)(()=>new Tp);(0,sn.useLayoutEffect)(()=>(l.activate(),()=>l.dispose()),[l]);let[s,u]=(0,sn.useState)(()=>new Set),[c]=(0,sn.useState)(()=>a!==void 0&&a.getStatus()!=="unavailable"),p=(0,sn.useSyncExternalStore)(a?.subscribe??D4,a?.getStatus??H4,H4),d=a===void 0?null:{read:r??(w=>a.read(w)),edit:(w,k)=>{let T=a.edit(w,k);return u(O=>{if(O.has(w)===!T)return O;let M=new Set(O);return T?M.delete(w):M.add(w),M}),T}},h=s.size>0,f=p==="unknown"?"Save unconfirmed":p==="unavailable"?h||c?"Local only":"":p==="saving"?h?"Saving\u2026 (some changes not saved)":"Saving\u2026":p==="failed"||h?"Not saved":p==="saved"?"Saved":"",x=(0,sn.useSyncExternalStore)(n?.subscribe??D4,n?.getSnapshot??L4,L4),v=zp(e);if(v.blocks.length===0)return(0,bt.jsx)("p",{role:"note",children:"This board couldn't be drawn."});let g=x.available&&n!==void 0,m=g?{send:n.send,fill:w=>{n.fill(w)}}:K_,b=x.status,y=b==="idle"?"":b==="pending"?"Pending\u2026":La[b];return(0,bt.jsx)(cr.Provider,{value:{remoteImages:t===!0,openOutside:!1},children:(0,bt.jsx)(J.Provider,{value:{externalResources:!1,remoteImages:t===!0,trackerManagement:!1,chatActions:g,completeDraftedForms:!1},children:(0,bt.jsxs)(ue.Provider,{value:m,children:[(0,bt.jsxs)("div",{className:"hb-standalone-action-status","data-status":b,children:[n&&(g||b!=="idle")&&(0,bt.jsxs)("p",{className:"hb-text hb-standalone-action-feedback",role:"status","aria-live":"polite","aria-atomic":"true",children:[y&&`Board action: ${y}`,b==="pending"&&" Wait for this action to finish."]}),Lu(e)?(0,bt.jsx)("p",{className:"hb-text",role:"note",children:"Answers here are not saved. Chat actions are off."}):!g&&(0,bt.jsx)("p",{className:"hb-text",role:"note",children:"No chat here."})]}),f&&(0,bt.jsx)("p",{className:"hb-text hb-standalone-state-feedback",role:"status","aria-live":"polite","aria-atomic":"true","data-save-status":p,children:`Board state: ${f}`}),(0,bt.jsx)(Lr.Provider,{value:d,children:(0,bt.jsx)(Ao.Provider,{value:o,children:(0,bt.jsx)(lr.Provider,{value:"",children:(0,bt.jsx)(Np.Provider,{value:l,children:(0,bt.jsx)(yi.Provider,{value:i,children:(0,bt.jsx)(z4,{blocks:v.blocks,boardAlign:v.align,boardTextAlign:v.textAlign,boardFollowUps:v.followUps})})})})})})]})})})}var I4=new TextEncoder,Z_=/[\uD800-\uDFFF]/u;function j4(e){if(Z_.test(e))throw new Error("Invalid Unicode string");return e}function Du(e,t=new Set,n=0){if(n>128)throw new Error("JSON nesting exceeds local bound");if(e===null||typeof e=="boolean")return e;if(typeof e=="string")return j4(e);if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e!="object"||e===null)throw new Error("Not a JSON value");if(t.has(e))throw new Error("Circular JSON value");t.add(e);try{if(Array.isArray(e)){if(Object.getPrototypeOf(e)!==Array.prototype||e.length>20480||Reflect.ownKeys(e).length!==e.length+1)throw new Error("Invalid JSON array");let o=[];for(let i=0;i<e.length;i++){let l=Object.getOwnPropertyDescriptor(e,String(i));if(!l||!l.enumerable||!("value"in l))throw new Error("Invalid JSON array entry");o.push(Du(l.value,t,n+1))}return o}let a=Object.getPrototypeOf(e);if(a!==Object.prototype&&a!==null)throw new Error("Not a plain JSON object");let r=Object.create(null);for(let o of Reflect.ownKeys(e)){if(typeof o!="string")throw new Error("Invalid JSON object key");j4(o);let i=Object.getOwnPropertyDescriptor(e,o);if(!i||!i.enumerable||!("value"in i))throw new Error("Invalid JSON object entry");r[o]=Du(i.value,t,n+1)}return r}finally{t.delete(e)}}function Q_(e){let t=JSON.stringify(e),a=(t.match(/"(?:\\.|[^"\\])*"|[:,]/gs)??[]).reduce((i,l)=>i+(l===":"||l===","?1:0),0),r=I4.encode(t).length+a,o=I4.encode(JSON.stringify({state:e})).length;return r<=20480&&o<=32768}function Dp(e){if(e===null||typeof e!="object"||Array.isArray(e))return null;try{let t=Du(e);return Q_(t)?t:null}catch{return null}}var Hp=class{constructor(t,n){this.transport=n;this.state=Dp(t),this.status=this.state!==null&&typeof n=="function"?"idle":"unavailable"}transport;state;status;dirty=!1;disposed=!1;ownerToken=null;ownerActive=!1;inFlight=null;timer=null;listeners=new Set;getStatus=()=>this.status;ownerSuspended(){return this.ownerToken!==null&&!this.ownerActive}claimOwner(t){if(this.disposed||this.ownerToken!==null&&this.ownerToken!==t)return null;this.ownerToken=t,this.ownerActive=!0;let n=this.state===null?null:Dp(this.state);return a=>{if(!(n===null||!Object.hasOwn(n,a)))return Du(n[a])}}releaseOwner(t){this.disposed||this.ownerToken!==t||!this.ownerActive||(this.ownerActive=!1,queueMicrotask(()=>{!this.disposed&&this.ownerToken===t&&!this.ownerActive&&this.dispose()}))}read(t){if(!(this.disposed||this.state===null||!Object.hasOwn(this.state,t)))return Du(this.state[t])}subscribe=t=>this.disposed?()=>{}:(this.listeners.add(t),()=>{this.listeners.delete(t)});setStatus(t){if(this.status!==t){this.status=t;for(let n of[...this.listeners])if(this.listeners.has(n))try{n()}catch{}}}clearTimer(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}edit(t,n){if(this.disposed||this.ownerSuspended()||this.state===null||this.status==="unavailable"||this.status==="failed"||this.status==="unknown"||typeof t!="string"||t.length===0)return!1;let a=Object.assign(Object.create(null),this.state);a[t]=n;let r=Dp(a);return r===null?!1:(this.state=r,this.dirty=!0,this.status!=="saving"&&this.dispatch(),!0)}dispatch(){if(this.disposed||this.ownerSuspended()||!this.dirty||this.state===null||!this.transport||this.inFlight!==null||this.status==="failed"||this.status==="unknown"||this.status==="unavailable")return;let t=Dp(this.state);if(t===null){this.setStatus("failed");return}let n={};this.dirty=!1,this.inFlight=n,this.setStatus("saving"),!(this.disposed||this.ownerSuspended()||this.inFlight!==n)&&(this.timer=setTimeout(()=>this.finish(n,"unknown"),3e4),this.complete(n,t,this.transport))}async complete(t,n,a){let r="unknown";try{r=await a(n)}catch{r="unknown"}this.finish(t,r)}finish(t,n){if(this.disposed||this.ownerSuspended()||this.inFlight!==t)return;this.inFlight=null,this.clearTimer();let a=n==="saved"||n==="failed"?n:"unknown";if(a==="saved"&&this.dirty){this.dispatch();return}this.setStatus(a)}dispose(){this.disposed||(this.disposed=!0,this.ownerActive=!1,this.inFlight=null,this.clearTimer(),this.state=null,this.dirty=!1,this.setStatus("unavailable"),this.listeners.clear())}};function Y4(e,t){let n;try{if(t!==null&&typeof t=="object"){let a=t,r=a.saveState;if(typeof r=="function"){let o=r.bind(a);n=async i=>{try{let l=o(i);if(l===null||typeof l!="object"&&typeof l!="function"||typeof l.then!="function")return"unknown";let s=await l;return s==="saved"||s==="failed"?s:"unknown"}catch{return"unknown"}}}}}catch{}return new Hp(e,n)}var W_=500,G4=256*1024,P_=3e4;function X4(e){return typeof e=="string"&&e.length<=G4&&e.trim().length>0&&new TextEncoder().encode(e).byteLength<=G4}function $g(e){switch(e){case"drafted":case"failed":case"closed":case"unknown":return e;default:return"unknown"}}function J_(e){return e==="sent"||e==="blocked"?e:$g(e)}function q4(e){let t;try{if(e&&typeof e=="object"){let o=e,i=o.send,l=o.draft;typeof i=="function"&&typeof l=="function"&&(t={send:i.bind(o),draft:l.bind(o)})}}catch{}let n=!1,a=new Set;function r(o,i){if(n)return Promise.resolve("closed");if(!t)return Promise.resolve("nowhere");if(!X4(i))return Promise.resolve("failed");let l=t[o];return new Promise(s=>{let u=!1,c,p=h=>{u||(u=!0,clearTimeout(c),a.delete(d),s(h))},d=()=>p("unknown");a.add(d),c=setTimeout(d,P_);try{let h=l(i);if(h===null||typeof h!="object"&&typeof h!="function"||typeof h.then!="function"){p("unknown");return}Promise.resolve(h).then(f=>p(o==="send"?J_(f):$g(f)),d)}catch{d()}})}return{get available(){return!n&&t!==void 0},async send(o,i){if(n)return"closed";if(!t)return"nowhere";if(!X4(o))return"failed";let l=ze(o),s=l||o.length>W_||i?.force!==!0&&o.length>mk,u=await r(s?"draft":"send",o);return l&&u==="drafted"?"blocked":u},async draft(o){let i=await r("draft",o);return i==="nowhere"?i:$g(i)},dispose(){if(!n){n=!0;for(let o of[...a])o();a.clear(),t=void 0}}}}function K4(e){let t=q4(e),n=new Set,a=!1,r=!1,o=Object.freeze({available:t.available,status:"idle"});function i(s){let u=!a&&t.available;if(!(o.status===s&&o.available===u)){o=Object.freeze({available:u,status:s});for(let c of[...n])if(n.has(c))try{c()}catch{}}}async function l(s){if(a)return"closed";if(!t.available)return"nowhere";if(r)return"failed";if(r=!0,i("pending"),a)return r=!1,"closed";let u="unknown";try{u=await s()}catch{}return r=!1,a?"unknown":(i(u),u)}return{getSnapshot:()=>o,subscribe(s){return a?()=>{}:(n.add(s),()=>{n.delete(s)})},send(s,u){return l(()=>t.send(s,u))},fill(s){return l(()=>t.draft(s))},dispose(){a||(a=!0,t.dispose(),i(r?"unknown":o.status),n.clear())}}}function eL(e,t){let n=e.trim().toLowerCase().split(/\s+/),a=n.includes("light"),r=n.includes("dark");return r&&!a?!0:a&&!r?!1:t}function V4(e){let t=e.documentElement,n=e.defaultView;if(!n)return()=>{};let a=t.classList.contains("hb-standalone-page"),r=t.classList.contains("dark");t.classList.add("hb-standalone-page");let o=n.matchMedia?.("(prefers-color-scheme: dark)"),i=()=>{let l=n.getComputedStyle(t).colorScheme??"";t.classList.toggle("dark",eL(l,o?.matches??!1))};return i(),o?.addEventListener("change",i),()=>{o?.removeEventListener("change",i),t.classList.toggle("hb-standalone-page",a),t.classList.toggle("dark",r)}}function F4(e,t){let n=e.ownerDocument.defaultView;if(!n)return()=>{};let a=0,r=!1,o=()=>{if(r)return;let l=Math.ceil(e.getBoundingClientRect().height);!Number.isFinite(l)||l<=0||l===a||(a=l,t(l))},i=typeof n.ResizeObserver=="function"?new n.ResizeObserver(o):null;return i?.observe(e),n.addEventListener("resize",o),o(),()=>{r||(r=!0,i?.disconnect(),n.removeEventListener("resize",o))}}var Z4=`/* Host declarations win over these zero-specificity defaults.
   Keep the shared GenUI stylesheet as the actual block theme. */
:where(html.hb-standalone-page) {
  color-scheme: light dark;
  --foreground: #1f2328;
  --background: #ffffff;

  /* Older hosts may supply the contract's original variable names
     without the newer Hermes aliases. */
  --ui-text-tertiary: var(
    --muted-foreground,
    color-mix(in srgb, var(--foreground) 70%, transparent)
  );
  --ui-accent: var(--accent, var(--theme-primary, #2f6fed));
  --ui-stroke-tertiary: var(
    --border,
    color-mix(in srgb, var(--foreground) 10%, transparent)
  );
  --ui-bg-card: var(
    --card,
    color-mix(in srgb, var(--foreground) 3%, transparent)
  );

  color: var(--foreground);
  background-color: var(--background);
  font-family: system-ui, sans-serif;
}

:where(html.hb-standalone-page.dark) {
  --foreground: #e6edf3;
  --background: #0d1117;
  --ui-success: #3fb950;
}

/* Use a contrasting accent foreground where the browser supports
   it. Otherwise the shared renderer retains its existing fallback.
   An explicit host foreground token still takes precedence. */
@supports (color: contrast-color(red)) {
  :where(html.hb-standalone-page) {
    --dt-midground-foreground: contrast-color(var(--ui-accent));
  }
}

/* Natural content height, independent of the host viewport.
   A formatting context contains the board's outer margins without
   creating a new containing block for fixed chart overlays. */
:where(html.hb-standalone-page) > body {
  margin: 0;
}

:where(html.hb-standalone-page) #hb-standalone-root {
  display: flow-root;
  box-sizing: border-box;
  min-width: 0;
}

/* Disabled controls retain their labels and data but must not advertise
   an available action. Scope this presentation to standalone pages:
   the shared/native renderer keeps its existing styles. */
html.hb-standalone-page .hb-blocks button:disabled {
  cursor: default;
  transform: none;
  transition: none;
}

/* Quiet action controls, including a disabled Send button. Keep the
   foreground legible rather than fading the entire control. */
html.hb-standalone-page .hb-blocks button:disabled:is(
  .hb-card-action,
  .hb-card-secondary,
  .hb-sug-btn,
  .hb-pill,
  .hb-cal-ask,
  .hb-prep-ask,
  .hb-tr-help
) {
  color: var(--hb-ink-2);
  background: var(--hb-well);
  border-color: var(--hb-line-strong);
  text-decoration: none;
  opacity: 1;
  box-shadow: none;
}

/* Secondary actions retain their quieter, unfilled form. */
html.hb-standalone-page .hb-blocks button.hb-card-secondary:disabled {
  background: transparent;
}

/* These rows still convey meaningful information. Suppress their
   interactive highlight without dimming status or priority colors. */
html.hb-standalone-page .hb-blocks button:disabled:is(
  .hb-task-hit,
  .hb-list-button
) {
  background-color: transparent;
}

/* Standalone acknowledgement presentation.
   Keep these rules outside the shared native form stylesheet. */

html.hb-standalone-page
.hb-standalone-action-feedback:empty {
  margin: 0;
  padding: 0;
}

/* Use the host's theme tokens here: this status area lives
   outside the shared hb-blocks container. */
html.hb-standalone-page
.hb-standalone-action-status:not([data-status="idle"]) {
  box-sizing: border-box;
  max-width: 720px;
  margin: 0 0 12px;
  padding: 12px 14px;
  border: 1px solid var(--ui-stroke-tertiary);
  border-radius: 12px;
  background: var(--ui-bg-card);
  color: var(--foreground);
  overflow-wrap: anywhere;
}

html.hb-standalone-page
.hb-standalone-action-status:not([data-status="idle"])
> .hb-standalone-action-feedback {
  margin: 0;
  font-size: 14px;
  line-height: 1.45;
  font-weight: 500;
}

html.hb-standalone-page
.hb-standalone-action-status:not([data-status="idle"])
> [role="note"] {
  margin: 6px 0 0;
  font-size: 12px;
  line-height: 1.4;
  color: var(--ui-text-tertiary);
}

/* Let the acknowledgement occupy the available width instead
   of competing with the submit button in a narrow flex row. */
html.hb-standalone-page .hb-form-foot {
  flex-wrap: wrap;
  gap: 8px 12px;
  min-width: 0;
}

html.hb-standalone-page
.hb-form-foot > :is(.hb-form-note, [role="note"]) {
  flex: 1 1 100%;
  min-width: 0;
  margin: 0;
  font-size: 12.5px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

html.hb-standalone-page .hb-form-foot > [role="note"] {
  color: var(--hb-muted);
}

html.hb-standalone-page .hb-form-foot > .hb-form-done {
  min-width: 0;
}

html.hb-standalone-page .hb-form-foot > button {
  flex: 0 1 auto;
  max-width: 100%;
  margin-left: auto;
  overflow-wrap: anywhere;
}

/* A locked form with its own pending or uncertain status
   already explains why submission is unavailable.
   Keep the board-wide connection notice visible. */
html.hb-standalone-page
.hb-form[aria-disabled="true"]
.hb-form-foot:has(> .hb-form-note[role="status"])
> [role="note"] {
  display: none;
}
`;var jg=S(N(),1),Ug=new WeakSet;function nL(e){try{return e.defaultView?.hermes}catch{return}}function aL({doc:e,data:t,target:n,onHeight:a,coordinator:r,persistence:o,remoteImages:i}){return(0,Ig.useLayoutEffect)(()=>V4(e),[e]),(0,Ig.useLayoutEffect)(()=>{if(a)return F4(n,a)},[n,a]),(0,jg.jsx)(U4,{data:t,remoteImages:i,coordinator:r,persistence:o})}function W4(e,t){let n=e.getElementById("hb-standalone-root");if(!n||Ug.has(e))return null;let a=n.getAttribute("data-remote-images")==="1",r=e.getElementById("hb-standalone-data"),o=null;if(r?.tagName==="SCRIPT"&&r.getAttribute("type")==="application/json")try{o=JSON.parse(r.textContent??"")}catch{}if(!e.getElementById("hb-standalone-styles")){let f=e.createElement("style");f.id="hb-standalone-styles",f.textContent=Z4+`
`+Jw,e.head.append(f)}let i=(0,Q4.createRoot)(n),l=Lu(o)?void 0:nL(e),s=K4(l),u=Y4(_4(e,o),l),c=e.defaultView;Ug.add(e);let p=()=>{u.dispose(),s.dispose()};c?.addEventListener("pagehide",p);let d=!1,h={render(f){i.render(f)},unmount(){if(!d){d=!0,c?.removeEventListener("pagehide",p),p();try{i.unmount()}finally{Ug.delete(e)}}}};try{i.render((0,jg.jsx)(aL,{doc:e,data:o,target:n,onHeight:t,coordinator:s,persistence:u,remoteImages:a}))}catch(f){throw h.unmount(),f}return h}W4(document);})();
