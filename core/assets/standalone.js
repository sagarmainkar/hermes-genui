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
"use strict";(()=>{var sC=Object.create;var Zx=Object.defineProperty;var cC=Object.getOwnPropertyDescriptor;var uC=Object.getOwnPropertyNames;var hC=Object.getPrototypeOf,dC=Object.prototype.hasOwnProperty;var Ta=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var pC=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of uC(t))!dC.call(e,a)&&a!==n&&Zx(e,a,{get:()=>t[a],enumerable:!(r=cC(t,a))||r.enumerable});return e};var S=(e,t,n)=>(n=e!=null?sC(hC(e)):{},pC(t||!e||!e.__esModule?Zx(n,"default",{value:e,enumerable:!0}):n,e));var u0=Ta(ye=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cf=Symbol.for("react.transitional.element"),fC=Symbol.for("react.portal"),bC=Symbol.for("react.fragment"),mC=Symbol.for("react.strict_mode"),gC=Symbol.for("react.profiler"),yC=Symbol.for("react.consumer"),xC=Symbol.for("react.context"),vC=Symbol.for("react.forward_ref"),wC=Symbol.for("react.suspense"),kC=Symbol.for("react.memo"),n0=Symbol.for("react.lazy"),SC=Symbol.for("react.activity"),TC=Symbol.for("react.view_transition"),Qx=Symbol.iterator;function NC(e){return e===null||typeof e!="object"?null:(e=Qx&&e[Qx]||e["@@iterator"],typeof e=="function"?e:null)}var r0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},a0=Object.assign,o0={};function _l(e,t,n){this.props=e,this.context=t,this.refs=o0,this.updater=n||r0}_l.prototype.isReactComponent={};_l.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};_l.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function i0(){}i0.prototype=_l.prototype;function uf(e,t,n){this.props=e,this.context=t,this.refs=o0,this.updater=n||r0}var hf=uf.prototype=new i0;hf.constructor=uf;a0(hf,_l.prototype);hf.isPureReactComponent=!0;var Jx=Array.isArray;function sf(){}var at={H:null,A:null,T:null,S:null},l0=Object.prototype.hasOwnProperty;function df(e,t,n){var r=n.ref;return{$$typeof:cf,type:e,key:t,ref:r!==void 0?r:null,props:n}}function AC(e,t){return df(e.type,t,e.props)}function pf(e){return typeof e=="object"&&e!==null&&e.$$typeof===cf}function MC(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var e0=/\/+/g;function lf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?MC(""+e.key):t.toString(36)}function CC(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(sf,sf):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ll(e,t,n,r,a){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case cf:case fC:i=!0;break;case n0:return i=e._init,Ll(i(e._payload),t,n,r,a)}}if(i)return a=a(e),i=r===""?"."+lf(e,0):r,Jx(a)?(n="",i!=null&&(n=i.replace(e0,"$&/")+"/"),Ll(a,t,n,"",function(c){return c})):a!=null&&(pf(a)&&(a=AC(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(e0,"$&/")+"/")+i)),t.push(a)),1;i=0;var l=r===""?".":r+":";if(Jx(e))for(var s=0;s<e.length;s++)r=e[s],o=l+lf(r,s),i+=Ll(r,t,n,o,a);else if(s=NC(e),typeof s=="function")for(e=s.call(e),s=0;!(r=e.next()).done;)r=r.value,o=l+lf(r,s++),i+=Ll(r,t,n,o,a);else if(o==="object"){if(typeof e.then=="function")return Ll(CC(e),t,n,r,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Pu(e,t,n){if(e==null)return e;var r=[],a=0;return Ll(e,r,"","",function(o){return t.call(n,o,a++)}),r}function EC(e){if(e._status===-1){var t=e._result,n=t();n.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r,n.status===void 0&&(n.status="fulfilled",n.value=r))},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r,n.status===void 0&&(n.status="rejected",n.reason=r))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var t0=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function s0(e){var t=at.T,n={};n.types=t!==null?t.types:null,at.T=n;try{var r=e(),a=at.S;a!==null&&a(n,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(sf,t0)}catch(o){t0(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),at.T=t}}function c0(e){var t=at.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else s0(c0.bind(null,e))}var zC={map:Pu,forEach:function(e,t,n){Pu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Pu(e,function(){t++}),t},toArray:function(e){return Pu(e,function(t){return t})||[]},only:function(e){if(!pf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ye.Activity=SC;ye.Children=zC;ye.Component=_l;ye.Fragment=bC;ye.Profiler=gC;ye.PureComponent=uf;ye.StrictMode=mC;ye.Suspense=wC;ye.ViewTransition=TC;ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=at;ye.__COMPILER_RUNTIME={__proto__:null,c:function(e){return at.H.useMemoCache(e)}};ye.addTransitionType=c0;ye.cache=function(e){return function(){return e.apply(null,arguments)}};ye.cacheSignal=function(){return null};ye.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var r=a0({},e.props),a=e.key;if(t!=null)for(o in t.key!==void 0&&(a=""+t.key),t)!l0.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(r[o]=t[o]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var i=Array(o),l=0;l<o;l++)i[l]=arguments[l+2];r.children=i}return df(e.type,a,r)};ye.createContext=function(e){return e={$$typeof:xC,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:yC,_context:e},e};ye.createElement=function(e,t,n){var r,a={},o=null;if(t!=null)for(r in t.key!==void 0&&(o=""+t.key),t)l0.call(t,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(a[r]=t[r]);var i=arguments.length-2;if(i===1)a.children=n;else if(1<i){for(var l=Array(i),s=0;s<i;s++)l[s]=arguments[s+2];a.children=l}if(e&&e.defaultProps)for(r in i=e.defaultProps,i)a[r]===void 0&&(a[r]=i[r]);return df(e,o,a)};ye.createRef=function(){return{current:null}};ye.forwardRef=function(e){return{$$typeof:vC,render:e}};ye.isValidElement=pf;ye.lazy=function(e){return{$$typeof:n0,_payload:{_status:-1,_result:e},_init:EC}};ye.memo=function(e,t){return{$$typeof:kC,type:e,compare:t===void 0?null:t}};ye.startTransition=s0;ye.unstable_useCacheRefresh=function(){return at.H.useCacheRefresh()};ye.use=function(e){return at.H.use(e)};ye.useActionState=function(e,t,n){return at.H.useActionState(e,t,n)};ye.useCallback=function(e,t){return at.H.useCallback(e,t)};ye.useContext=function(e){return at.H.useContext(e)};ye.useDebugValue=function(){};ye.useDeferredValue=function(e,t){return at.H.useDeferredValue(e,t)};ye.useEffect=function(e,t){return at.H.useEffect(e,t)};ye.useEffectEvent=function(e){return at.H.useEffectEvent(e)};ye.useId=function(){return at.H.useId()};ye.useImperativeHandle=function(e,t,n){return at.H.useImperativeHandle(e,t,n)};ye.useInsertionEffect=function(e,t){return at.H.useInsertionEffect(e,t)};ye.useLayoutEffect=function(e,t){return at.H.useLayoutEffect(e,t)};ye.useMemo=function(e,t){return at.H.useMemo(e,t)};ye.useOptimistic=function(e,t){return at.H.useOptimistic(e,t)};ye.useReducer=function(e,t,n){return at.H.useReducer(e,t,n)};ye.useRef=function(e){return at.H.useRef(e)};ye.useState=function(e){return at.H.useState(e)};ye.useSyncExternalStore=function(e,t,n){return at.H.useSyncExternalStore(e,t,n)};ye.useTransition=function(){return at.H.useTransition()};ye.version="19.3.1"});var G=Ta((bU,h0)=>{"use strict";h0.exports=u0()});var w0=Ta(ht=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function gf(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<qu(a,t))e[r]=t,e[n]=a,n=r;else break e}}function Na(e){return e.length===0?null:e[0]}function Ku(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,a=e.length,o=a>>>1;r<o;){var i=2*(r+1)-1,l=e[i],s=i+1,c=e[s];if(0>qu(l,n))s<a&&0>qu(c,l)?(e[r]=c,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<a&&0>qu(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function qu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}ht.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(d0=performance,ht.unstable_now=function(){return d0.now()}):(ff=Date,p0=ff.now(),ht.unstable_now=function(){return ff.now()-p0});var d0,ff,p0,eo=[],_o=[],RC=1,Lr=null,zn=3,yf=!1,oc=!1,ic=!1,xf=!1,m0=typeof setTimeout=="function"?setTimeout:null,g0=typeof clearTimeout=="function"?clearTimeout:null,f0=typeof setImmediate<"u"?setImmediate:null;function Gu(e){for(var t=Na(_o);t!==null;){if(t.callback===null)Ku(_o);else if(t.startTime<=e)Ku(_o),t.sortIndex=t.expirationTime,gf(eo,t);else break;t=Na(_o)}}function vf(e){if(ic=!1,Gu(e),!oc)if(Na(eo)!==null)oc=!0,Hl||(Hl=!0,Dl());else{var t=Na(_o);t!==null&&wf(vf,t.startTime-e)}}var Hl=!1,lc=-1,y0=5,x0=-1;function v0(){return xf?!0:!(ht.unstable_now()-x0<y0)}function bf(){if(xf=!1,Hl){var e=ht.unstable_now();x0=e;var t=!0;try{e:{oc=!1,ic&&(ic=!1,g0(lc),lc=-1),yf=!0;var n=zn;try{t:{for(Gu(e),Lr=Na(eo);Lr!==null&&!(Lr.expirationTime>e&&v0());){var r=Lr.callback;if(typeof r=="function"){Lr.callback=null,zn=Lr.priorityLevel;var a=r(Lr.expirationTime<=e);if(e=ht.unstable_now(),typeof a=="function"){Lr.callback=a,Gu(e),t=!0;break t}Lr===Na(eo)&&Ku(eo),Gu(e)}else Ku(eo);Lr=Na(eo)}if(Lr!==null)t=!0;else{var o=Na(_o);o!==null&&wf(vf,o.startTime-e),t=!1}}break e}finally{Lr=null,zn=n,yf=!1}t=void 0}}finally{t?Dl():Hl=!1}}}var Dl;typeof f0=="function"?Dl=function(){f0(bf)}:typeof MessageChannel<"u"?(mf=new MessageChannel,b0=mf.port2,mf.port1.onmessage=bf,Dl=function(){b0.postMessage(null)}):Dl=function(){m0(bf,0)};var mf,b0;function wf(e,t){lc=m0(function(){e(ht.unstable_now())},t)}ht.unstable_IdlePriority=5;ht.unstable_ImmediatePriority=1;ht.unstable_LowPriority=4;ht.unstable_NormalPriority=3;ht.unstable_Profiling=null;ht.unstable_UserBlockingPriority=2;ht.unstable_cancelCallback=function(e){e.callback=null};ht.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):y0=0<e?Math.floor(1e3/e):5};ht.unstable_getCurrentPriorityLevel=function(){return zn};ht.unstable_next=function(e){switch(zn){case 1:case 2:case 3:var t=3;break;default:t=zn}var n=zn;zn=t;try{return e()}finally{zn=n}};ht.unstable_requestPaint=function(){xf=!0};ht.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=zn;zn=e;try{return t()}finally{zn=n}};ht.unstable_scheduleCallback=function(e,t,n){var r=ht.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:RC++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>r?(e.sortIndex=n,gf(_o,e),Na(eo)===null&&e===Na(_o)&&(ic?(g0(lc),lc=-1):ic=!0,wf(vf,n-r))):(e.sortIndex=a,gf(eo,e),oc||yf||(oc=!0,Hl||(Hl=!0,Dl()))),e};ht.unstable_shouldYield=v0;ht.unstable_wrapCallback=function(e){var t=zn;return function(){var n=zn;zn=t;try{return e.apply(this,arguments)}finally{zn=n}}}});var S0=Ta((gU,k0)=>{"use strict";k0.exports=w0()});var A0=Ta(Rn=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var BC=G();function N0(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Do(){}var Yn={d:{f:Do,r:function(){throw Error(N0(522))},D:Do,C:Do,L:Do,m:Do,X:Do,S:Do,M:Do},p:0,findDOMNode:null},OC=Symbol.for("react.portal"),LC=Symbol.for("react.recoverable"),T0=Symbol.for("react.optimistic_key");function _C(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:OC,key:r==null?null:r===T0?T0:""+r,children:e,containerInfo:t,implementation:n}}var sc=BC.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Vu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Yn;Rn.browser=function(e){return{$$typeof:LC,_reason:e}};Rn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(N0(299));return _C(e,t,null,n)};Rn.flushSync=function(e){var t=sc.T,n=Yn.p;try{if(sc.T=null,Yn.p=2,e)return e()}finally{sc.T=t,Yn.p=n,Yn.d.f()}};Rn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Yn.d.C(e,t))};Rn.prefetchDNS=function(e){typeof e=="string"&&Yn.d.D(e)};Rn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,r=Vu(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Yn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n==="script"&&Yn.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Rn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Vu(t.as,t.crossOrigin);Yn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Yn.d.M(e)};Rn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,r=Vu(n,t.crossOrigin);Yn.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Rn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Vu(t.as,t.crossOrigin);Yn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Yn.d.m(e)};Rn.requestFormReset=function(e){Yn.d.r(e)};Rn.unstable_batchedUpdates=function(e,t){return e(t)};Rn.useFormState=function(e,t,n){return sc.H.useFormState(e,t,n)};Rn.useFormStatus=function(){return sc.H.useHostTransitionStatus()};Rn.version="19.3.1"});var E0=Ta((xU,C0)=>{"use strict";function M0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(M0)}catch(e){console.error(e)}}M0(),C0.exports=A0()});var b2=Ta(zd=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vt=S0(),f1=G(),DC=E0();function D(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function b1(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Vc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function m1(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function g1(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function z0(e){if(Vc(e)!==e)throw Error(D(188))}function HC(e){var t=e.alternate;if(!t){if(t=Vc(e),t===null)throw Error(D(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return z0(a),e;if(o===r)return z0(a),t;o=o.sibling}throw Error(D(188))}if(n.return!==r.return)n=a,r=o;else{for(var i=!1,l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i)throw Error(D(189))}}if(n.alternate!==r)throw Error(D(190))}if(n.tag!==3)throw Error(D(188));return n.stateNode.current===n?e:t}function y1(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=y1(e),t!==null)return t;e=e.sibling}return null}function ir(e,t,n,r,a,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,a,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&ir(e.child,t,n,r,a,o))return!0;e=e.sibling}return!1}function Qi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function R0(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function x1(e){var t=[null,null],n=Qi(e);return n===null||v1(t,e,n.child,{foundSelf:!1}),t}function v1(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v1(e,t,n.child,r))return!0;n=n.sibling}return!1}function Kt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(D(559))}}var Fl=null,Jf=null;function $C(e,t,n){return e===n?!0:e===t?(Fl=e,!0):!1}function IC(e,t,n){return e===n?(Jf=e,!1):e===t?(Jf!==null&&(Fl=e),!0):!1}function B0(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function eb(e,t,n){for(var r=0,a=e;a;a=n(a))r++;a=0;for(var o=t;o;o=n(o))a++;for(;0<r-a;)e=n(e),r--;for(;0<a-r;)t=n(t),a--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var nt=Object.assign,UC=Symbol.for("react.element"),Wu=Symbol.for("react.transitional.element"),bc=Symbol.for("react.portal"),Pl=Symbol.for("react.fragment"),w1=Symbol.for("react.strict_mode"),tb=Symbol.for("react.profiler"),k1=Symbol.for("react.consumer"),Ra=Symbol.for("react.context"),um=Symbol.for("react.forward_ref"),nb=Symbol.for("react.suspense"),rb=Symbol.for("react.suspense_list"),hm=Symbol.for("react.memo"),Uo=Symbol.for("react.lazy"),ab=Symbol.for("react.activity"),jC=Symbol.for("react.legacy_hidden"),XC=Symbol.for("react.memo_cache_sentinel"),ob=Symbol.for("react.view_transition"),YC=Symbol.for("react.recoverable"),O0=Symbol.iterator;function cc(e){return e===null||typeof e!="object"?null:(e=O0&&e[O0]||e["@@iterator"],typeof e=="function"?e:null)}var FC=Symbol.for("react.client.reference");function ib(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===FC?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Pl:return"Fragment";case tb:return"Profiler";case w1:return"StrictMode";case nb:return"Suspense";case rb:return"SuspenseList";case ab:return"Activity";case ob:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case bc:return"Portal";case Ra:return e.displayName||"Context";case k1:return(e._context.displayName||"Context")+".Consumer";case um:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case hm:return t=e.displayName||null,t!==null?t:ib(e.type)||"Memo";case Uo:t=e._payload,e=e._init;try{return ib(e(t))}catch{}}return null}var mc=Array.isArray,me=f1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xe=DC.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ii={pending:!1,data:null,method:null,action:null},lb=[],ql=-1;function $a(e){return{current:e}}function yn(e){0>ql||(e.current=lb[ql],lb[ql]=null,ql--)}function lt(e,t){ql++,lb[ql]=e.current,e.current=t}var _a=$a(null),Oc=$a(null),Vo=$a(null),Dh=$a(null);function Hh(e,t){switch(lt(Vo,t),lt(Oc,e),lt(_a,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Gv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Gv(t),e=Fk(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}yn(_a),lt(_a,e)}function ds(){yn(_a),yn(Oc),yn(Vo)}function sb(e){var t=e.memoizedState;t!==null&&(ks._currentValue=t.memoizedState,lt(Dh,e)),t=_a.current;var n=Fk(t,e.type);t!==n&&(lt(Oc,e),lt(_a,n))}function $h(e){Oc.current===e&&(yn(_a),yn(Oc)),Dh.current===e&&(yn(Dh),ks._currentValue=Ii)}var kf,L0;function $o(e){if(kf===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);kf=t&&t[1]||"",L0=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+kf+e+L0}var Sf=!1;function Tf(e,t){if(!e||Sf)return"";Sf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(f){var h=f}Reflect.construct(e,[],d)}else{try{d.call()}catch(f){h=f}d=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(f){h=f}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(f){if(f&&h&&typeof f.stack=="string")return[f.stack,h.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=r.DetermineComponentFrameRoot(),i=o[0],l=o[1];if(i&&l){var s=i.split(`
`),c=l.split(`
`);for(a=r=0;r<s.length&&!s[r].includes("DetermineComponentFrameRoot");)r++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(r===s.length||a===c.length)for(r=s.length-1,a=c.length-1;1<=r&&0<=a&&s[r]!==c[a];)a--;for(;1<=r&&0<=a;r--,a--)if(s[r]!==c[a]){if(r!==1||a!==1)do if(r--,a--,0>a||s[r]!==c[a]){var u=`
`+s[r].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=r&&0<=a);break}}}finally{Sf=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?$o(n):""}function PC(e,t){switch(e.tag){case 26:case 27:case 5:return $o(e.type);case 16:return $o("Lazy");case 13:return e.child!==t&&t!==null?$o("Suspense Fallback"):$o("Suspense");case 19:return $o("SuspenseList");case 0:case 15:return Tf(e.type,!1);case 11:return Tf(e.type.render,!1);case 1:return Tf(e.type,!0);case 31:return $o("Activity");case 30:return $o("ViewTransition");default:return""}}function _0(e){try{var t="",n=null;do t+=PC(e,n),n=e,e=e.return;while(e);return t}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var cb=Object.prototype.hasOwnProperty,dm=Vt.unstable_scheduleCallback,Nf=Vt.unstable_cancelCallback,qC=Vt.unstable_shouldYield,GC=Vt.unstable_requestPaint,wr=Vt.unstable_now,KC=Vt.unstable_getCurrentPriorityLevel,S1=Vt.unstable_ImmediatePriority,T1=Vt.unstable_UserBlockingPriority,Ih=Vt.unstable_NormalPriority,VC=Vt.unstable_LowPriority,N1=Vt.unstable_IdlePriority,WC=Vt.log,ZC=Vt.unstable_setDisableYieldValue,Wc=null,kr=null;function Yo(e){if(typeof WC=="function"&&ZC(e),kr&&typeof kr.setStrictMode=="function")try{kr.setStrictMode(Wc,e)}catch{}}var Sr=Math.clz32?Math.clz32:e3,QC=Math.log,JC=Math.LN2;function e3(e){return e>>>=0,e===0?32:31-(QC(e)/JC|0)|0}var Zu=256,Qu=262144,Ju=4194304;function Li(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function hd(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var a=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var l=r&134217727;return l!==0?(r=l&~o,r!==0?a=Li(r):(i&=l,i!==0?a=Li(i):n||(n=l&~e,n!==0&&(a=Li(n))))):(l=r&~o,l!==0?a=Li(l):i!==0?a=Li(i):n||(n=r&~e,n!==0&&(a=Li(n)))),a===0?0:t!==0&&t!==a&&(t&o)===0&&(o=a&-a,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:a}function Zc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function A1(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Sr(n),a=1<<r;t|=e[r],n&=~a}return t}function t3(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function M1(){var e=Ju;return Ju<<=1,(Ju&62914560)===0&&(Ju=4194304),e}function Af(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Qc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function n3(e,t,n,r,a,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(n=i&~n;0<n;){var u=31-Sr(n),d=1<<u;l[u]=0,s[u]=-1;var h=c[u];if(h!==null)for(c[u]=null,u=0;u<h.length;u++){var p=h[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&C1(e,r,0),o!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function C1(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Sr(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function E1(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Sr(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}function z1(e,t){var n=t&-t;return n=(n&42)!==0?1:pm(n),(n&(e.suspendedLanes|t))!==0?0:n}function pm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function fm(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function R1(){var e=Xe.p;return e!==0?e:(e=window.event,e===void 0?32:d2(e.type))}function D0(e,t){var n=Xe.p;try{return Xe.p=e,t()}finally{Xe.p=n}}var fo=Math.random().toString(36).slice(2),mn="__reactFiber$"+fo,lr="__reactProps$"+fo,Ns="__reactContainer$"+fo,H0="__reactEvents$"+fo,r3="__reactListeners$"+fo,a3="__reactHandles$"+fo,$0="__reactResources$"+fo,Jc="__reactMarker$"+fo,Uh="__reactLoad$"+fo;function dd(e){delete e[mn],delete e[lr],delete e[r3],delete e[a3]}function Hi(e){var t;if(t=e[mn])return t;for(var n=e.parentNode;n;){if(t=n[Ns]||n[mn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=t1(e);e!==null;){if(n=e[mn])return n;e=t1(e)}return t}e=n,n=e.parentNode}return null}function As(e){if(e=e[mn]||e[Ns]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function gc(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(D(33))}function ns(e){var t=e[$0];return t||(t=e[$0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function an(e){e[Jc]=!0}function B1(e){e[Uh]=void 0}var O1=new Set,L1={};function Ji(e,t){ps(e,t),ps(e+"Capture",t)}function ps(e,t){for(L1[e]=t,e=0;e<t.length;e++)O1.add(t[e])}var o3=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),I0={},U0={};function i3(e){return cb.call(U0,e)?!0:cb.call(I0,e)?!1:o3.test(e)?U0[e]=!0:(I0[e]=!0,!1)}var $e=!1;function j0(){var e=$e;return $e=!1,e}function gh(e,t,n){if(i3(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var r=t.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function eh(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function to(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function gr(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function _1(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function l3(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var a=r.get,o=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ub(e){if(!e._valueTracker){var t=_1(e)?"checked":"value";e._valueTracker=l3(e,t,""+e[t])}}function D1(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=_1(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}var s3=/[\n"\\]/g;function Ir(e){return e.replace(s3,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function hb(e,t,n,r,a,o,i,l){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+gr(t)):e.value!==""+gr(t)&&(e.value=""+gr(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?Mf(e,gr(e.value)):Mf(e,gr(t)):n!=null?Mf(e,gr(n)):r!=null&&e.removeAttribute("value"),a==null&&o!=null&&(e.defaultChecked=!!o),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+gr(l):e.removeAttribute("name")}function H1(e,t,n,r,a,o,i,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){ub(e);return}n=n!=null?""+gr(n):"",t=t!=null?""+gr(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}r=r??a,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=l?e.checked:!!r,e.defaultChecked=!!r,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),ub(e)}function Mf(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function rs(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+gr(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function $1(e,t,n){if(t!=null&&(t=""+gr(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+gr(n):""}function I1(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(D(92));if(mc(r)){if(1<r.length)throw Error(D(93));r=r[0]}n=r}n==null&&(n=""),t=n}n=gr(t),e.defaultValue=n,r=e.textContent,r===n&&r!==""&&r!==null&&(e.value=r),ub(e)}function fs(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var c3=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function X0(e,t,n){var r=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?r?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":r?e.setProperty(t,n):typeof n!="number"||n===0||c3.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function U1(e,t,n){if(t!=null&&typeof t!="object")throw Error(D(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",$e=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(X0(e,a,r),$e=!0)}else for(var o in t)t.hasOwnProperty(o)&&X0(e,o,t[o])}function bm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var u3=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),h3=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yh(e){return h3.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ba(){}var db=null;function mm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Gl=null,as=null;function Y0(e){var t=As(e);if(t&&(e=t.stateNode)){var n=e[lr]||null;e:switch(e=t.stateNode,t.type){case"input":if(hb(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ir(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[lr]||null;if(!a)throw Error(D(90));hb(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&D1(r)}break e;case"textarea":$1(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&rs(e,!!n.multiple,t,!1)}}}var Cf=!1;function j1(e,t,n){if(Cf)return e(t,n);Cf=!0;try{var r=e(t);return r}finally{if(Cf=!1,(Gl!==null||as!==null)&&(Ad(),Gl&&(t=Gl,e=as,as=Gl=null,Y0(t),e)))for(t=0;t<e.length;t++)Y0(e[t])}}function Lc(e,t){var n=e.stateNode;if(n===null)return null;var r=n[lr]||null;if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(D(231,t,typeof n));return n}var lo=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),pb=!1;if(lo)try{$l={},Object.defineProperty($l,"passive",{get:function(){pb=!0}}),window.addEventListener("test",$l,$l),window.removeEventListener("test",$l,$l)}catch{pb=!1}var $l,Fo=null,gm=null,xh=null;function X1(){if(xh)return xh;var e,t=gm,n=t.length,r,a="value"in Fo?Fo.value:Fo.textContent,o=a.length;for(e=0;e<n&&t[e]===a[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===a[o-r];r++);return xh=a.slice(e,1<r?1-r:void 0)}function vh(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function th(){return!0}function F0(){return!1}function Gn(e){function t(n,r,a,o,i){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?th:F0,this.isPropagationStopped=F0,this}return nt(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=th)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=th)},persist:function(){},isPersistent:th}),t}var ui={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pd=Gn(ui),eu=nt({},ui,{view:0,detail:0}),d3=Gn(eu),Ef,zf,uc,fd=nt({},eu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ym,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==uc&&(uc&&e.type==="mousemove"?(Ef=e.screenX-uc.screenX,zf=e.screenY-uc.screenY):zf=Ef=0,uc=e),Ef)},movementY:function(e){return"movementY"in e?e.movementY:zf}}),P0=Gn(fd),p3=nt({},fd,{dataTransfer:0}),f3=Gn(p3),b3=nt({},eu,{relatedTarget:0}),Rf=Gn(b3),m3=nt({},ui,{animationName:0,elapsedTime:0,pseudoElement:0}),g3=Gn(m3),y3=nt({},ui,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),x3=Gn(y3),v3=nt({},ui,{data:0}),q0=Gn(v3),w3={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},k3={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},S3={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function T3(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=S3[e])?!!t[e]:!1}function ym(){return T3}var N3=nt({},eu,{key:function(e){if(e.key){var t=w3[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=vh(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?k3[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ym,charCode:function(e){return e.type==="keypress"?vh(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?vh(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),A3=Gn(N3),M3=nt({},fd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),G0=Gn(M3),C3=nt({},ui,{submitter:0}),E3=Gn(C3),z3=nt({},eu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ym}),R3=Gn(z3),B3=nt({},ui,{propertyName:0,elapsedTime:0,pseudoElement:0}),O3=Gn(B3),L3=nt({},fd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_3=Gn(L3),D3=nt({},ui,{newState:0,oldState:0,source:0}),H3=Gn(D3),$3=[9,13,27,32],xm=lo&&"CompositionEvent"in window,vc=null;lo&&"documentMode"in document&&(vc=document.documentMode);var I3=lo&&"TextEvent"in window&&!vc,Y1=lo&&(!xm||vc&&8<vc&&11>=vc),K0=" ",V0=!1;function F1(e,t){switch(e){case"keyup":return $3.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function P1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Kl=!1;function U3(e,t){switch(e){case"compositionend":return P1(t);case"keypress":return t.which!==32?null:(V0=!0,K0);case"textInput":return e=t.data,e===K0&&V0?null:e;default:return null}}function j3(e,t){if(Kl)return e==="compositionend"||!xm&&F1(e,t)?(e=X1(),xh=gm=Fo=null,Kl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Y1&&t.locale!=="ko"?null:t.data;default:return null}}var X3={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function W0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!X3[e.type]:t==="textarea"}function q1(e,t,n,r){Gl?as?as.push(r):as=[r]:Gl=r,t=sd(t,"onChange"),0<t.length&&(n=new pd("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var wc=null,_c=null;function Y3(e){jk(e,0)}function bd(e){var t=gc(e);if(D1(t))return e}function Z0(e,t){if(e==="change")return t}var G1=!1;lo&&(lo?(rh="oninput"in document,rh||(Bf=document.createElement("div"),Bf.setAttribute("oninput","return;"),rh=typeof Bf.oninput=="function"),nh=rh):nh=!1,G1=nh&&(!document.documentMode||9<document.documentMode));var nh,rh,Bf;function Q0(){wc&&(wc.detachEvent("onpropertychange",K1),_c=wc=null)}function K1(e){if(e.propertyName==="value"&&bd(_c)){var t=[];q1(t,_c,e,mm(e)),j1(Y3,t)}}function F3(e,t,n){e==="focusin"?(Q0(),wc=t,_c=n,wc.attachEvent("onpropertychange",K1)):e==="focusout"&&Q0()}function P3(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return bd(_c)}function q3(e,t){if(e==="click")return bd(t)}function G3(e,t){if(e==="input"||e==="change")return bd(t)}function K3(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Nr=typeof Object.is=="function"?Object.is:K3;function Dc(e,t){if(Nr(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!cb.call(t,a)||!Nr(e[a],t[a]))return!1}return!0}function fb(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function J0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ev(e,t){var n=J0(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=J0(n)}}function V1(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?V1(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function W1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=fb(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=fb(e.document)}return t}function vm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var V3=lo&&"documentMode"in document&&11>=document.documentMode,Vl=null,bb=null,kc=null,mb=!1;function tv(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;mb||Vl==null||Vl!==fb(r)||(r=Vl,"selectionStart"in r&&vm(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),kc&&Dc(kc,r)||(kc=r,r=sd(bb,"onSelect"),0<r.length&&(t=new pd("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Vl)))}function Bi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Wl={animationend:Bi("Animation","AnimationEnd"),animationiteration:Bi("Animation","AnimationIteration"),animationstart:Bi("Animation","AnimationStart"),transitionrun:Bi("Transition","TransitionRun"),transitionstart:Bi("Transition","TransitionStart"),transitioncancel:Bi("Transition","TransitionCancel"),transitionend:Bi("Transition","TransitionEnd")},Of={},Z1={};lo&&(Z1=document.createElement("div").style,"AnimationEvent"in window||(delete Wl.animationend.animation,delete Wl.animationiteration.animation,delete Wl.animationstart.animation),"TransitionEvent"in window||delete Wl.transitionend.transition);function el(e){if(Of[e])return Of[e];if(!Wl[e])return e;var t=Wl[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Z1)return Of[e]=t[n];return e}var Q1=el("animationend"),J1=el("animationiteration"),ew=el("animationstart"),W3=el("transitionrun"),Z3=el("transitionstart"),Q3=el("transitioncancel"),tw=el("transitionend"),nw=new Map,gb="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");gb.push("scrollEnd");function pa(e,t){nw.set(e,t),Ji(t,[e])}var J3=0;function so(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=da.identifierPrefix;var n=J3++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function nv(e){if(e==null||typeof e=="string")return e;var t=null,n=hs;if(n!==null)for(var r=0;r<n.length;r++){var a=e[n[r]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function bo(e,t){return e=nv(e),t=nv(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var jh=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Dr=[],Zl=0,wm=0;function md(){for(var e=Zl,t=wm=Zl=0;t<e;){var n=Dr[t];Dr[t++]=null;var r=Dr[t];Dr[t++]=null;var a=Dr[t];Dr[t++]=null;var o=Dr[t];if(Dr[t++]=null,r!==null&&a!==null){var i=r.pending;i===null?a.next=a:(a.next=i.next,i.next=a),r.pending=a}o!==0&&rw(n,a,o)}}function gd(e,t,n,r){Dr[Zl++]=e,Dr[Zl++]=t,Dr[Zl++]=n,Dr[Zl++]=r,wm|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function km(e,t,n,r){return gd(e,t,n,r),Xh(e)}function tl(e,t){return gd(e,null,null,t),Xh(e)}function rw(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var a=!1,o=e.return;o!==null;)o.childLanes|=n,r=o.alternate,r!==null&&(r.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(a=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,a&&t!==null&&(a=31-Sr(n),e=o.hiddenUpdates,r=e[a],r===null?e[a]=[t]:r.push(t),t.lane=n|536870912),o):null}function Xh(e){if(50<Bc)throw Bc=0,zh=null,Error(D(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ql={};function eE(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ar(e,t,n,r){return new eE(e,t,n,r)}function Sm(e){return e=e.prototype,!(!e||!e.isReactComponent)}function oo(e,t){var n=e.alternate;return n===null?(n=ar(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function aw(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function wh(e,t,n,r,a,o){var i=0;if(r=e,typeof r=="function")Sm(r)&&(i=1);else if(typeof r=="string")i=A8(e,n,_a.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case ab:return e=ar(31,n,t,a),e.elementType=ab,e.lanes=o,e;case Pl:return Ui(n.children,a,o,t);case w1:i=8,a|=24;break;case tb:return e=ar(12,n,t,a|2),e.elementType=tb,e.lanes=o,e;case nb:return e=ar(13,n,t,a),e.elementType=nb,e.lanes=o,e;case rb:return e=ar(19,n,t,a),e.elementType=rb,e.lanes=o,e;case jC:case ob:return e=a|32,e=ar(30,n,t,e),e.elementType=ob,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case Ra:i=10;break e;case k1:i=9;break e;case um:i=11;break e;case hm:i=14;break e;case Uo:i=16,r=null;break e}i=29,n=Error(D(130,e===null?"null":typeof e,"")),r=null}return t=ar(i,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ui(e,t,n,r){return e=ar(7,e,r,t),e.lanes=n,e}function Lf(e,t,n){return e=ar(6,e,null,t),e.lanes=n,e}function ow(e){var t=ar(18,null,null,0);return t.stateNode=e,t}function _f(e,t,n){return t=ar(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var rv=new WeakMap;function Ur(e,t){if(typeof e=="object"&&e!==null){var n=rv.get(e);return n!==void 0?n:(t={value:e,source:t,stack:_0(t)},rv.set(e,t),t)}return{value:e,source:t,stack:_0(t)}}var Jl=[],es=0,Yh=null,Hc=0,Hr=[],$r=0,oi=null,Oa=1,La="";function ro(e,t){Jl[es++]=Hc,Jl[es++]=Yh,Yh=e,Hc=t}function iw(e,t,n){Hr[$r++]=Oa,Hr[$r++]=La,Hr[$r++]=oi,oi=e;var r=Oa;e=La;var a=32-Sr(r)-1;r&=~(1<<a),n+=1;var o=32-Sr(t)+a;if(30<o){var i=a-a%5;o=(r&(1<<i)-1).toString(32),r>>=i,a-=i,Oa=1<<32-Sr(t)+a|n<<a|r,La=o+e}else Oa=1<<o|n<<a|r,La=e}function yd(e){e.return!==null&&(ro(e,1),iw(e,1,0))}function Tm(e){for(;e===Yh;)Yh=Jl[--es],Jl[es]=null,Hc=Jl[--es],Jl[es]=null;for(;e===oi;)oi=Hr[--$r],Hr[$r]=null,La=Hr[--$r],Hr[$r]=null,Oa=Hr[--$r],Hr[$r]=null}function lw(e,t){Hr[$r++]=Oa,Hr[$r++]=La,Hr[$r++]=oi,Oa=t.id,La=t.overflow,oi=e}var on=null,it=null,Ne=!1,Wo=null,jr=!1,yb=Error(D(519));function ii(e){var t=Error(D(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw $c(Ur(t,e)),yb}function av(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[mn]=e,t[lr]=r,n){case"dialog":Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":case"embed":Ee("load",t);break;case"video":case"audio":for(n=0;n<Xc.length;n++)Ee(Xc[n],t);break;case"source":Ee("error",t);break;case"img":case"image":case"link":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"input":Ee("invalid",t),H1(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ee("invalid",t);break;case"textarea":Ee("invalid",t),I1(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||r.suppressHydrationWarning===!0||Yk(t.textContent,n)?(r.popover!=null&&(Ee("beforetoggle",t),Ee("toggle",t)),r.onScroll!=null&&Ee("scroll",t),r.onScrollEnd!=null&&Ee("scrollend",t),r.onClick!=null&&(t.onclick=Ba),t=!0):t=!1,t||ii(e,!0)}function Fh(e){for(on=e.return;on;)switch(on.tag){case 5:case 31:case 13:jr=!1;return;case 27:case 3:jr=!0;return;default:on=on.return}}function Il(e){if(e!==on)return!1;if(!Ne)return Fh(e),Ne=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||nm(e.type,e.memoizedProps)),n=!n),n&&it&&ii(e),Fh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(D(317));it=e1(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(D(317));it=e1(e)}else t===27?(t=it,hi(e.type)?(e=im,im=null,it=e):it=t):it=on?Xr(e.stateNode.nextSibling):null;return!0}function Fi(){it=on=null,Ne=!1}function Df(){var e=Wo;return e!==null&&(nr===null?nr=e:nr.push.apply(nr,e),Wo=null),e}function $c(e){Wo===null?Wo=[e]:Wo.push(e)}var xb=$a(null),nl=null,ao=null;function Po(e,t,n){lt(xb,t._currentValue),t._currentValue=n}function io(e){e._currentValue=xb.current,yn(xb)}function kh(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function vb(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var i=a.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=a;for(var s=0;s<t.length;s++)if(l.context===t[s]){o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),kh(o.return,n,e),r||(i=null);break e}o=l.next}}else if(a.tag===18){if(i=a.return,i===null)throw Error(D(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),kh(i,n,e),i=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,i=a.alternate,i!==null&&(i.lanes|=n),kh(a.return,n,e),i=a.child,i=i!==null?i.sibling:null):i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===e){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}}function Pi(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if((a.flags&524288)!==0)o=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var i=a.alternate;if(i===null)throw Error(D(387));if(i=i.memoizedProps,i!==null){var l=a.type;Nr(a.pendingProps.value,i.value)||(e!==null?e.push(l):e=[l])}}else if(a===Dh.current){if(i=a.alternate,i===null)throw Error(D(387));i.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(ks):e=[ks])}a=a.return}return e!==null&&vb(t,e,n,r),t.flags|=262144,e!==null}function Ph(e){for(e=e.firstContext;e!==null;){if(!Nr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function qi(e){nl=e,ao=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function gn(e){return sw(nl,e)}function ah(e,t){return nl===null&&qi(e),sw(e,t)}function sw(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ao===null){if(e===null)throw Error(D(308));ao=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ao=ao.next=t;return n}var tE=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,r){e.push(r)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},nE=Vt.unstable_scheduleCallback,rE=Vt.unstable_NormalPriority,Ht={$$typeof:Ra,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Nm(){return{controller:new tE,data:new Map,refCount:0}}function tu(e){e.refCount--,e.refCount===0&&nE(rE,function(){e.controller.abort()})}function ov(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var yc=null;function aE(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Sc=null,wb=0,Gi=0,os=null;function oE(e,t){if(Sc===null){var n=Sc=[];wb=0,Gi=Jm(),os={status:"pending",value:void 0,then:function(r){n.push(r)}}}return wb++,t.then(iv,iv),t}function iv(){if(--wb===0&&(yc=null,Sc!==null)){os!==null&&(os.status="fulfilled");var e=Sc;Sc=null,Gi=0,os=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function iE(e,t){var n=[],r={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){r.status="fulfilled",r.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(r.status="rejected",r.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),r}var lv=me.S;me.S=function(e,t){if(Ak=wr(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&oE(e,t),yc!==null)for(var n=xs;n!==null;)ov(n,yc),n=n.next;if(n=e.types,n!==null){for(var r=xs;r!==null;)ov(r,n),r=r.next;if(Gi!==0){r=yc,r===null&&(r=yc=[]);for(var a=0;a<n.length;a++){var o=n[a];r.indexOf(o)===-1&&r.push(o)}}}lv!==null&&lv(e,t)};var ji=$a(null);function Am(){var e=ji.current;return e!==null?e:tt.pooledCache}function Sh(e,t){t===null?lt(ji,ji.current):lt(ji,t.pool)}function cw(){var e=Am();return e===null?null:{parent:Ht._currentValue,pool:e}}var Ms=Error(D(460)),Mm=Error(D(474)),xd=Error(D(542)),qh={then:function(){}};function sv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function uw(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ba,Ba),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,uv(e),e===void 0&&!("reason"in t)?Error(D(600)):e;default:if(typeof t.status=="string")t.then(Ba,Ba);else{if(e=tt,e!==null&&100<e.shellSuspendCounter)throw Error(D(482));e=t,e.status="pending",e.then(function(r){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=r}},function(r){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=r}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,uv(e),e}throw Xi=t,Ms}}function _i(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Xi=n,Ms):n}}var Xi=null;function cv(){if(Xi===null)throw Error(D(459));var e=Xi;return Xi=null,e}function uv(e){if(e===Ms||e===xd)throw Error(D(483))}var is=null,Ic=0;function oh(e){var t=Ic;return Ic+=1,is===null&&(is=[]),uw(is,e,t)}function Ho(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ih(e,t){throw t.$$typeof===UC?Error(D(525)):(e=Object.prototype.toString.call(t),Error(D(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function hw(e){function t(b,g){if(e){var m=b.deletions;m===null?(b.deletions=[g],b.flags|=16):m.push(g)}}function n(b,g){if(!e)return null;for(;g!==null;)t(b,g),g=g.sibling;return null}function r(b){for(var g=new Map;b!==null;)b.key===null?g.set(b.index,b):g.set(b.key,b),b=b.sibling;return g}function a(b,g){return b=oo(b,g),b.index=0,b.sibling=null,b}function o(b,g,m){return b.index=m,e?(m=b.alternate,m!==null?(m=m.index,m<g?(b.flags|=2,g):m):(b.flags|=134217730,g)):(b.flags|=1048576,g)}function i(b){return e&&b.alternate===null&&(b.flags|=134217730),b}function l(b,g,m,v){return g===null||g.tag!==6?(g=Lf(m,b.mode,v),g.return=b,g):(g=a(g,m),g.return=b,g)}function s(b,g,m,v){var w=m.type;return w===Pl?(b=u(b,g,m.props.children,v,m.key),Ho(b,m),b):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Uo&&_i(w)===g.type)?(g=a(g,m.props),Ho(g,m),g.return=b,g):(g=wh(m.type,m.key,m.props,null,b.mode,v),Ho(g,m),g.return=b,g)}function c(b,g,m,v){return g===null||g.tag!==4||g.stateNode.containerInfo!==m.containerInfo||g.stateNode.implementation!==m.implementation?(g=_f(m,b.mode,v),g.return=b,g):(g=a(g,m.children||[]),g.return=b,g)}function u(b,g,m,v,w){return g===null||g.tag!==7?(g=Ui(m,b.mode,v,w),g.return=b,g):(g=a(g,m),g.return=b,g)}function d(b,g,m){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=Lf(""+g,b.mode,m),g.return=b,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Wu:return m=wh(g.type,g.key,g.props,null,b.mode,m),Ho(m,g),m.return=b,m;case bc:return g=_f(g,b.mode,m),g.return=b,g;case Uo:return g=_i(g),d(b,g,m)}if(mc(g)||cc(g))return g=Ui(g,b.mode,m,null),g.return=b,g;if(typeof g.then=="function")return d(b,oh(g),m);if(g.$$typeof===Ra)return d(b,ah(b,g),m);ih(b,g)}return null}function h(b,g,m,v){var w=g!==null?g.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return w!==null?null:l(b,g,""+m,v);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Wu:return m.key===w?s(b,g,m,v):null;case bc:return m.key===w?c(b,g,m,v):null;case Uo:return m=_i(m),h(b,g,m,v)}if(mc(m)||cc(m))return w!==null?null:u(b,g,m,v,null);if(typeof m.then=="function")return h(b,g,oh(m),v);if(m.$$typeof===Ra)return h(b,g,ah(b,m),v);ih(b,m)}return null}function p(b,g,m,v,w){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return b=b.get(m)||null,l(g,b,""+v,w);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Wu:return b=b.get(v.key===null?m:v.key)||null,s(g,b,v,w);case bc:return b=b.get(v.key===null?m:v.key)||null,c(g,b,v,w);case Uo:return v=_i(v),p(b,g,m,v,w)}if(mc(v)||cc(v))return b=b.get(m)||null,u(g,b,v,w,null);if(typeof v.then=="function")return p(b,g,m,oh(v),w);if(v.$$typeof===Ra)return p(b,g,m,ah(g,v),w);ih(g,v)}return null}function f(b,g,m,v){for(var w=null,k=null,T=g,A=g=0,E=null;T!==null&&A<m.length;A++){T.index>A?(E=T,T=null):E=T.sibling;var M=h(b,T,m[A],v);if(M===null){T===null&&(T=E);break}e&&T&&M.alternate===null&&t(b,T),g=o(M,g,A),k===null?w=M:k.sibling=M,k=M,T=E}if(A===m.length)return n(b,T),Ne&&ro(b,A),w;if(T===null){for(;A<m.length;A++)T=d(b,m[A],v),T!==null&&(g=o(T,g,A),k===null?w=T:k.sibling=T,k=T);return Ne&&ro(b,A),w}for(T=r(T);A<m.length;A++)E=p(T,b,A,m[A],v),E!==null&&(e&&(M=E.alternate,M!==null&&T.delete(M.key===null?A:M.key)),g=o(E,g,A),k===null?w=E:k.sibling=E,k=E);return e&&T.forEach(function(H){return t(b,H)}),Ne&&ro(b,A),w}function y(b,g,m,v){if(m==null)throw Error(D(151));for(var w=null,k=null,T=g,A=g=0,E=null,M=m.next();T!==null&&!M.done;A++,M=m.next()){T.index>A?(E=T,T=null):E=T.sibling;var H=h(b,T,M.value,v);if(H===null){T===null&&(T=E);break}e&&T&&H.alternate===null&&t(b,T),g=o(H,g,A),k===null?w=H:k.sibling=H,k=H,T=E}if(M.done)return n(b,T),Ne&&ro(b,A),w;if(T===null){for(;!M.done;A++,M=m.next())M=d(b,M.value,v),M!==null&&(g=o(M,g,A),k===null?w=M:k.sibling=M,k=M);return Ne&&ro(b,A),w}for(T=r(T);!M.done;A++,M=m.next())M=p(T,b,A,M.value,v),M!==null&&(e&&(E=M.alternate,E!==null&&T.delete(E.key===null?A:E.key)),g=o(M,g,A),k===null?w=M:k.sibling=M,k=M);return e&&T.forEach(function(I){return t(b,I)}),Ne&&ro(b,A),w}function x(b,g,m,v){if(typeof m=="object"&&m!==null&&m.type===Pl&&m.key===null&&m.props.ref===void 0&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Wu:e:{for(var w=m.key;g!==null;){if(g.key===w){if(w=m.type,w===Pl){if(g.tag===7){n(b,g.sibling),v=a(g,m.props.children),Ho(v,m),v.return=b,b=v;break e}}else if(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Uo&&_i(w)===g.type){n(b,g.sibling),v=a(g,m.props),Ho(v,m),v.return=b,b=v;break e}n(b,g);break}else t(b,g);g=g.sibling}m.type===Pl?(v=Ui(m.props.children,b.mode,v,m.key),Ho(v,m),v.return=b,b=v):(v=wh(m.type,m.key,m.props,null,b.mode,v),Ho(v,m),v.return=b,b=v)}return i(b);case bc:e:{for(w=m.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===m.containerInfo&&g.stateNode.implementation===m.implementation){n(b,g.sibling),v=a(g,m.children||[]),v.return=b,b=v;break e}else{n(b,g);break}else t(b,g);g=g.sibling}v=_f(m,b.mode,v),v.return=b,b=v}return i(b);case Uo:return m=_i(m),x(b,g,m,v)}if(mc(m))return f(b,g,m,v);if(cc(m)){if(w=cc(m),typeof w!="function")throw Error(D(150));return m=w.call(m),y(b,g,m,v)}if(typeof m.then=="function")return x(b,g,oh(m),v);if(m.$$typeof===Ra)return x(b,g,ah(b,m),v);ih(b,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,g!==null&&g.tag===6?(n(b,g.sibling),v=a(g,m),v.return=b,b=v):(n(b,g),v=Lf(m,b.mode,v),v.return=b,b=v),i(b)):n(b,g)}return function(b,g,m,v){try{Ic=0;var w=x(b,g,m,v);return is=null,w}catch(T){if(T===Ms||T===xd)throw T;var k=ar(29,T,null,b.mode);return k.lanes=v,k.return=b,k}}}var Ki=hw(!0),dw=hw(!1),jo=!1;function Cm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function kb(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Zo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Qo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(je&2)!==0){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,t=Xh(e),rw(e,null,n),t}return gd(e,r,t,n),Xh(e)}function Tc(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,E1(e,n)}}function Hf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?a=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?a=o=t:o=o.next=t}else a=o=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Sb=!1;function Nc(){if(Sb){var e=os;if(e!==null)throw e}}function Ac(e,t,n,r){Sb=!1;var a=e.updateQueue;jo=!1;var o=a.firstBaseUpdate,i=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var s=l,c=s.next;s.next=null,i===null?o=c:i.next=c,i=s;var u=e.alternate;u!==null&&(u=u.updateQueue,l=u.lastBaseUpdate,l!==i&&(l===null?u.firstBaseUpdate=c:l.next=c,u.lastBaseUpdate=s))}if(o!==null){var d=a.baseState;i=0,u=c=s=null,l=o;do{var h=l.lane&-536870913,p=h!==l.lane;if(p?(Be&h)===h:(r&h)===h){h!==0&&h===Gi&&(Sb=!0),u!==null&&(u=u.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var f=e,y=l;h=t;var x=n;switch(y.tag){case 1:if(f=y.payload,typeof f=="function"){d=f.call(x,d,h);break e}d=f;break e;case 3:f.flags=f.flags&-65537|128;case 0:if(f=y.payload,h=typeof f=="function"?f.call(x,d,h):f,h==null)break e;d=nt({},d,h);break e;case 2:jo=!0}}h=l.callback,h!==null&&(e.flags|=64,p&&(e.flags|=8192),p=a.callbacks,p===null?a.callbacks=[h]:p.push(h))}else p={lane:h,tag:l.tag,payload:l.payload,callback:l.callback,next:null},u===null?(c=u=p,s=d):u=u.next=p,i|=h;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;p=l,l=p.next,p.next=null,a.lastBaseUpdate=p,a.shared.pending=null}}while(!0);u===null&&(s=d),a.baseState=s,a.firstBaseUpdate=c,a.lastBaseUpdate=u,o===null&&(a.shared.lanes=0),ci|=i,e.lanes=i,e.memoizedState=d}}function pw(e,t){if(typeof e!="function")throw Error(D(191,e));e.call(t)}function fw(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)pw(n[e],t)}var li=$a(null),Gh=$a(0);function hv(e,t){e=po,lt(Gh,e),lt(li,t),po=e|t.baseLanes}function Tb(){lt(Gh,po),lt(li,li.current)}function Em(){po=Gh.current,yn(li),yn(Gh)}var wn=$a(null),Bn=null;function Jo(e){var t=e.alternate;lt(xn,xn.current&1),lt(wn,e),Bn===null&&(t===null||li.current!==null||t.memoizedState!==null)&&(Bn=e)}function Nb(e){lt(xn,xn.current),lt(wn,e),Bn===null&&(Bn=e)}function bw(e){e.tag===22?(lt(xn,xn.current),lt(wn,e),Bn===null&&(Bn=e)):ei()}function ei(){lt(xn,xn.current),lt(wn,wn.current)}function yr(e){yn(wn),Bn===e&&(Bn=null),yn(xn)}var xn=$a(0);function Uc(e,t){lt(wn,wn.current),lt(xn,t)}function zm(e){yn(xn),yn(wn),Bn===e&&(Bn=null)}function Kh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||rg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var co=0,ke=null,Qe=null,Dt=null,Vh=!1,ls=!1,Vi=!1,Wh=0,jc=0,ss=null,lE=0;function Nt(){throw Error(D(321))}function Rm(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Nr(e[n],t[n]))return!1;return!0}function Bm(e,t,n,r,a,o){return co=o,ke=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,me.H=e===null||e.memoizedState===null?qw:Gw,Vi=!1,o=n(r,a),Vi=!1,ls&&(o=gw(t,n,r,a)),mw(e),o}function mw(e){me.H=Zh;var t=Qe!==null&&Qe.next!==null;if(co=0,Dt=Qe=ke=null,Vh=!1,jc=0,ss=null,t)throw Error(D(300));e===null||$t||(e=e.dependencies,e!==null&&Ph(e)&&($t=!0))}function gw(e,t,n,r){ke=e;var a=0;do{if(ls&&(ss=null),jc=0,ls=!1,25<=a)throw Error(D(301));if(a+=1,Dt=Qe=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}me.H=bE,o=t(n,r)}while(ls);return o}function sE(){var e=me.H,t=e.useState()[0];return t=typeof t.then=="function"?nu(t):t,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(ke.flags|=1024),t}function Om(){var e=Wh!==0;return Wh=0,e}function Lm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function _m(e){if(Vh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Vh=!1}co=0,Dt=Qe=ke=null,ls=!1,jc=Wh=0,ss=null}function qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Dt===null?ke.memoizedState=Dt=e:Dt=Dt.next=e,Dt}function Rt(){if(Qe===null){var e=ke.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var t=Dt===null?ke.memoizedState:Dt.next;if(t!==null)Dt=t,Qe=e;else{if(e===null)throw ke.alternate===null?Error(D(467)):Error(D(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},Dt===null?ke.memoizedState=Dt=e:Dt=Dt.next=e}return Dt}function vd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function nu(e){var t=jc;return jc+=1,ss===null&&(ss=[]),e=uw(ss,e,t),t=ke,(Dt===null?t.memoizedState:Dt.next)===null&&(t=t.alternate,me.H=t===null||t.memoizedState===null?qw:Gw),e}function wd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return nu(e);if(e.$$typeof===YC)return;if(e.$$typeof===Ra)return gn(e)}throw Error(D(438,String(e)))}function Dm(e){var t=null,n=ke.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=ke.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=vd(),ke.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=XC;return t.index++,n}function uo(e,t){return typeof t=="function"?t(e):t}function Th(e){var t=Rt();return Hm(t,Qe,e)}function Hm(e,t,n){var r=e.queue;if(r===null)throw Error(D(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var i=a.next;a.next=o.next,o.next=i}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var l=i=null,s=null,c=t,u=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(Be&d)===d:(co&d)===d){var h=c.revertLane;if(h===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Gi&&(u=!0);else if((co&h)===h){c=c.next,h===Gi&&(u=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=d,i=o):s=s.next=d,ke.lanes|=h,ci|=h;d=c.action,Vi&&n(o,d),o=c.hasEagerState?c.eagerState:n(o,d)}else h={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=h,i=o):s=s.next=h,ke.lanes|=d,ci|=d;c=c.next}while(c!==null&&c!==t);if(s===null?i=o:s.next=l,!Nr(o,e.memoizedState)&&($t=!0,u&&(n=os,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function $f(e){var t=Rt(),n=t.queue;if(n===null)throw Error(D(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var i=a=a.next;do o=e(o,i.action),i=i.next;while(i!==a);Nr(o,t.memoizedState)||($t=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function yw(e,t,n){var r=ke,a=Rt(),o=Ne;if(o){if(n===void 0)throw Error(D(407));n=n()}else n=t();var i=!Nr((Qe||a).memoizedState,n);if(i&&(a.memoizedState=n,$t=!0),a=a.queue,$m(ww.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||i||Dt!==null&&(Dt.memoizedState.tag&1)!==0,bs(e?9:8,{destroy:void 0},vw.bind(null,r,a,n,t),null),e){if(r.flags|=2048,tt===null)throw Error(D(349));o||(co&127)!==0||xw(r,t,n)}return n}function xw(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ke.updateQueue,t===null?(t=vd(),ke.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function vw(e,t,n,r){t.value=n,t.getSnapshot=r,kw(t)&&Sw(e)}function ww(e,t,n){return n(function(){kw(t)&&Sw(e)})}function kw(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Nr(e,n)}catch{return!0}}function Sw(e){var t=tl(e,2);t!==null&&or(t,e,2)}function Ab(e){var t=qn();if(typeof e=="function"){var n=e;if(e=n(),Vi){Yo(!0);try{n()}finally{Yo(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:uo,lastRenderedState:e},t}function Tw(e,t,n,r){return e.baseState=n,Hm(e,Qe,typeof r=="function"?r:uo)}function cE(e,t,n,r,a){if(Sd(e))throw Error(D(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};me.T!==null?n(!0):o.isTransition=!1,r(o),n=t.pending,n===null?(o.next=t.pending=o,Nw(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Nw(e,t){var n=t.action,r=t.payload,a=e.state;if(t.isTransition){var o=me.T,i={};i.types=o!==null?o.types:null,me.T=i;try{var l=n(a,r),s=me.S;s!==null&&s(i,l),dv(e,t,l)}catch(c){Mb(e,t,c)}finally{o!==null&&i.types!==null&&(o.types=i.types),me.T=o}}else try{o=n(a,r),dv(e,t,o)}catch(c){Mb(e,t,c)}}function dv(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(r){pv(e,t,r)},function(r){return Mb(e,t,r)}):pv(e,t,n)}function pv(e,t,n){t.status="fulfilled",t.value=n,Aw(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Nw(e,n)))}function Mb(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status="rejected",t.reason=n,Aw(t),t=t.next;while(t!==r)}e.action=null}function Aw(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Mw(e,t){return t}function fv(e,t){if(Ne){var n=tt.formState;if(n!==null){e:{var r=ke;if(Ne){if(it){t:{for(var a=it,o=jr;a.nodeType!==8;){if(!o){a=null;break t}if(a=Xr(a.nextSibling),a===null){a=null;break t}}o=a.data,a=o==="F!"||o==="F"?a:null}if(a){it=Xr(a.nextSibling),r=a.data==="F!";break e}}ii(r)}r=!1}r&&(t=n[0])}}return n=qn(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mw,lastRenderedState:t},n.queue=r,n=Yw.bind(null,ke,r),r.dispatch=n,r=Ab(!1),o=Xm.bind(null,ke,!1,r.queue),r=qn(),a={state:t,dispatch:null,action:e,pending:null},r.queue=a,n=cE.bind(null,ke,a,o,n),a.dispatch=n,r.memoizedState=e,[t,n,!1]}function bv(e){var t=Rt();return Cw(t,Qe,e)}function Cw(e,t,n){if(t=Hm(e,t,Mw)[0],e=Th(uo)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var r=nu(t)}catch(i){throw i===Ms?xd:i}else r=t;t=Rt();var a=t.queue,o=a.dispatch;return n!==t.memoizedState&&(ke.flags|=2048,bs(9,{destroy:void 0},uE.bind(null,a,n),null)),[r,o,e]}function uE(e,t){e.action=t}function mv(e){var t=Rt(),n=Qe;if(n!==null)return Cw(t,n,e);Rt(),t=t.memoizedState,n=Rt();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function bs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=ke.updateQueue,t===null&&(t=vd(),ke.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Ew(){return Rt().memoizedState}function Nh(e,t,n,r){var a=qn();ke.flags|=e,a.memoizedState=bs(1|t,{destroy:void 0},n,r===void 0?null:r)}function kd(e,t,n,r){var a=Rt();r=r===void 0?null:r;var o=a.memoizedState.inst;Qe!==null&&r!==null&&Rm(r,Qe.memoizedState.deps)?a.memoizedState=bs(t,o,n,r):(ke.flags|=e,a.memoizedState=bs(1|t,o,n,r))}function gv(e,t){Nh(8390656,8,e,t)}function $m(e,t){kd(2048,8,e,t)}function hE(e){ke.flags|=4;var t=ke.updateQueue;if(t===null)t=vd(),ke.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function zw(e){var t=Rt().memoizedState;return hE({ref:t,nextImpl:e}),function(){if((je&2)!==0)throw Error(D(440));return t.impl.apply(void 0,arguments)}}function Rw(e,t){return kd(4,2,e,t)}function Bw(e,t){return kd(4,4,e,t)}function Ow(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Lw(e,t,n){n=n!=null?n.concat([e]):null,kd(4,4,Ow.bind(null,t,e),n)}function Im(){}function _w(e,t){var n=Rt();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Rm(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Dw(e,t){var n=Rt();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Rm(t,r[1]))return r[0];if(r=e(),Vi){Yo(!0);try{e()}finally{Yo(!1)}}return n.memoizedState=[r,t],r}function Um(e,t,n){return n===void 0||(co&1073741824)!==0&&(Be&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Ck(),ke.lanes|=e,ci|=e,n)}function Hw(e,t,n,r){return Nr(n,t)?n:li.current!==null?(e=Um(e,n,r),Nr(e,t)||($t=!0),e):(co&106)===0||(co&1073741824)!==0&&(Be&261930)===0?($t=!0,e.memoizedState=n):(e=Ck(),ke.lanes|=e,ci|=e,t)}function $w(e,t,n,r,a){var o=Xe.p;Xe.p=o!==0&&8>o?o:8;var i=me.T,l={};l.types=i!==null?i.types:null,me.T=l,Xm(e,!1,t,n);try{var s=a(),c=me.S;if(c!==null&&c(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=iE(s,r);Mc(e,t,u,Tr(e))}else Mc(e,t,r,Tr(e))}catch(d){Mc(e,t,{then:function(){},status:"rejected",reason:d},Tr())}finally{Xe.p=o,i!==null&&l.types!==null&&(i.types=l.types),me.T=i}}function dE(){}function Cb(e,t,n,r){if(e.tag!==5)throw Error(D(476));var a=Iw(e).queue;$w(e,a,t,Ii,n===null?dE:function(){return Uw(e),n(r)})}function Iw(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ii,baseState:Ii,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:uo,lastRenderedState:Ii},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:uo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Uw(e){var t=Iw(e);t.next===null&&(t=e.alternate.memoizedState),Mc(e,t.next.queue,{},Tr())}function jm(){return gn(ks)}function jw(){return Rt().memoizedState}function Xw(){return Rt().memoizedState}function pE(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Tr();e=Zo(n);var r=Qo(t,e,n);r!==null&&(or(r,t,n),Tc(r,t,n)),t={cache:Nm()},e.payload=t;return}t=t.return}}function fE(e,t,n){var r=Tr();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Sd(e)?Fw(t,n):(n=km(e,t,n,r),n!==null&&(or(n,e,r),Pw(n,t,r)))}function Yw(e,t,n){var r=Tr();Mc(e,t,n,r)}function Mc(e,t,n,r){var a={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Sd(e))Fw(t,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(a.hasEagerState=!0,a.eagerState=l,Nr(l,i))return gd(e,t,a,0),tt===null&&md(),!1}catch{}if(n=km(e,t,a,r),n!==null)return or(n,e,r),Pw(n,t,r),!0}return!1}function Xm(e,t,n,r){if(r={lane:2,revertLane:Jm(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Sd(e)){if(t)throw Error(D(479))}else t=km(e,n,r,2),t!==null&&or(t,e,2)}function Sd(e){var t=e.alternate;return e===ke||t!==null&&t===ke}function Fw(e,t){ls=Vh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Pw(e,t,n){if((n&4194048)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,E1(e,n)}}var Zh={readContext:gn,use:wd,useCallback:Nt,useContext:Nt,useEffect:Nt,useImperativeHandle:Nt,useLayoutEffect:Nt,useInsertionEffect:Nt,useMemo:Nt,useReducer:Nt,useRef:Nt,useState:Nt,useDebugValue:Nt,useDeferredValue:Nt,useTransition:Nt,useSyncExternalStore:Nt,useId:Nt,useHostTransitionStatus:Nt,useFormState:Nt,useActionState:Nt,useOptimistic:Nt,useMemoCache:Nt,useCacheRefresh:Nt,useEffectEvent:Nt},qw={readContext:gn,use:wd,useCallback:function(e,t){return qn().memoizedState=[e,t===void 0?null:t],e},useContext:gn,useEffect:gv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Nh(4194308,4,Ow.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Nh(4194308,4,e,t)},useInsertionEffect:function(e,t){Nh(4,2,e,t)},useMemo:function(e,t){var n=qn();t=t===void 0?null:t;var r=e();if(Vi){Yo(!0);try{e()}finally{Yo(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=qn();if(n!==void 0){var a=n(t);if(Vi){Yo(!0);try{n(t)}finally{Yo(!1)}}}else a=t;return r.memoizedState=r.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},r.queue=e,e=e.dispatch=fE.bind(null,ke,e),[r.memoizedState,e]},useRef:function(e){var t=qn();return e={current:e},t.memoizedState=e},useState:function(e){e=Ab(e);var t=e.queue,n=Yw.bind(null,ke,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Im,useDeferredValue:function(e,t){var n=qn();return Um(n,e,t)},useTransition:function(){var e=Ab(!1);return e=$w.bind(null,ke,e.queue,!0,!1),qn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=ke,a=qn();if(Ne){if(n===void 0)throw Error(D(407));n=n()}else{if(n=t(),tt===null)throw Error(D(349));(Be&127)!==0||xw(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,gv(ww.bind(null,r,o,e),[e]),r.flags|=2048,bs(9,{destroy:void 0},vw.bind(null,r,o,n,t),null),n},useId:function(){var e=qn(),t=tt.identifierPrefix;if(Ne){var n=La,r=Oa;n=(r&~(1<<32-Sr(r)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Wh++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=lE++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:jm,useFormState:fv,useActionState:fv,useOptimistic:function(e){var t=qn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Xm.bind(null,ke,!0,n),n.dispatch=t,[e,t]},useMemoCache:Dm,useCacheRefresh:function(){return qn().memoizedState=pE.bind(null,ke)},useEffectEvent:function(e){var t=qn(),n={impl:e};return t.memoizedState=n,function(){if((je&2)!==0)throw Error(D(440));return n.impl.apply(void 0,arguments)}}},Gw={readContext:gn,use:wd,useCallback:_w,useContext:gn,useEffect:$m,useImperativeHandle:Lw,useInsertionEffect:Rw,useLayoutEffect:Bw,useMemo:Dw,useReducer:Th,useRef:Ew,useState:function(){return Th(uo)},useDebugValue:Im,useDeferredValue:function(e,t){var n=Rt();return Hw(n,Qe.memoizedState,e,t)},useTransition:function(){var e=Th(uo)[0],t=Rt().memoizedState;return[typeof e=="boolean"?e:nu(e),t]},useSyncExternalStore:yw,useId:jw,useHostTransitionStatus:jm,useFormState:bv,useActionState:bv,useOptimistic:function(e,t){var n=Rt();return Tw(n,Qe,e,t)},useMemoCache:Dm,useCacheRefresh:Xw,useEffectEvent:zw},bE={readContext:gn,use:wd,useCallback:_w,useContext:gn,useEffect:$m,useImperativeHandle:Lw,useInsertionEffect:Rw,useLayoutEffect:Bw,useMemo:Dw,useReducer:$f,useRef:Ew,useState:function(){return $f(uo)},useDebugValue:Im,useDeferredValue:function(e,t){var n=Rt();return Qe===null?Um(n,e,t):Hw(n,Qe.memoizedState,e,t)},useTransition:function(){var e=$f(uo)[0],t=Rt().memoizedState;return[typeof e=="boolean"?e:nu(e),t]},useSyncExternalStore:yw,useId:jw,useHostTransitionStatus:jm,useFormState:mv,useActionState:mv,useOptimistic:function(e,t){var n=Rt();return Qe!==null?Tw(n,Qe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Dm,useCacheRefresh:Xw,useEffectEvent:zw};function If(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:nt({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Eb={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Tr(),a=Zo(r);a.payload=t,n!=null&&(a.callback=n),t=Qo(e,a,r),t!==null&&(or(t,e,r),Tc(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Tr(),a=Zo(r);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Qo(e,a,r),t!==null&&(or(t,e,r),Tc(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Tr(),r=Zo(n);r.tag=2,t!=null&&(r.callback=t),t=Qo(e,r,n),t!==null&&(or(t,e,n),Tc(t,e,n))}};function yv(e,t,n,r,a,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!Dc(n,r)||!Dc(a,o):!0}function xv(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Eb.enqueueReplaceState(t,t.state,null)}function Wi(e,t){var n=t;if("ref"in t){n={};for(var r in t)r!=="ref"&&(n[r]=t[r])}if(e=e.defaultProps){n===t&&(n=nt({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function Kw(e){jh(e)}function Vw(e){console.error(e)}function Ww(e){jh(e)}function Qh(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(r){setTimeout(function(){throw r})}}function vv(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function zb(e,t,n){return n=Zo(n),n.tag=3,n.payload={element:null},n.callback=function(){Qh(e,t)},n}function Zw(e){return e=Zo(e),e.tag=3,e}function Qw(e,t,n,r){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var o=r.value;e.payload=function(){return a(o)},e.callback=function(){vv(t,n,r)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){vv(t,n,r),typeof a!="function"&&(ti===null?ti=new Set([this]):ti.add(this));var l=r.stack;this.componentDidCatch(r.value,{componentStack:l!==null?l:""})})}function mE(e,t,n,r,a){if(n.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(t=n.alternate,t!==null&&Pi(t,n,a,!0),n=wn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Bn===null?id():n.alternate===null&&At===0&&(At=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===qh?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),qf(e,r,a)),!1;case 22:return n.flags|=65536,r===qh?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),qf(e,r,a)),!1}throw Error(D(435,n.tag))}return qf(e,r,a),id(),!1}if(Ne)return t=wn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==yb&&(e=Error(D(422),{cause:r}),$c(Ur(e,n)))):(r!==yb&&(t=Error(D(423),{cause:r}),$c(Ur(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ur(r,n),a=zb(e.stateNode,r,a),Hf(e,a),At!==4&&(At=2)),!1;var o=Error(D(520),{cause:r});if(o=Ur(o,n),Rc===null?Rc=[o]:Rc.push(o),At!==4&&(At=2),t===null)return!0;r=Ur(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=zb(n.stateNode,r,e),Hf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(ti===null||!ti.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Zw(a),Qw(a,e,n,r),Hf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ym=Error(D(461)),$t=!1;function Gt(e,t,n,r){t.child=e===null?dw(t,null,n,r):Ki(t,e.child,n,r)}function wv(e,t,n,r,a){n=n.render;var o=t.ref;if("ref"in r){var i={};for(var l in r)l!=="ref"&&(i[l]=r[l])}else i=r;return qi(t),r=Bm(e,t,n,i,o,a),l=Om(),e!==null&&!$t?(Lm(e,t,a),ho(e,t,a)):(Ne&&l&&yd(t),t.flags|=1,Gt(e,t,r,a),t.child)}function kv(e,t,n,r,a){if(e===null){var o=n.type;return typeof o=="function"&&!Sm(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,Jw(e,t,o,r,a)):(e=wh(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Pm(e,a)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Dc,n(i,r)&&e.ref===t.ref)return ho(e,t,a)}return t.flags|=1,e=oo(o,r),e.ref=t.ref,e.return=t,t.child=e}function Jw(e,t,n,r,a){if(e!==null){var o=e.memoizedProps;if(Dc(o,r)&&e.ref===t.ref)if($t=!1,t.pendingProps=r=o,Pm(e,a))(e.flags&131072)!==0&&($t=!0);else return t.lanes=e.lanes,ho(e,t,a)}return Rb(e,t,n,r,a)}function ek(e,t,n,r){var a=r.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(r=t.child=e.child,a=0;r!==null;)a=a|r.lanes|r.childLanes,r=r.sibling;r=a&~o}else r=0,t.child=null;return Sv(e,t,o,n,r)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sh(t,o!==null?o.cachePool:null),o!==null?hv(t,o):Tb(),bw(t);else return r=t.lanes=536870912,Sv(e,t,o!==null?o.baseLanes|n:n,n,r)}else o!==null?(Sh(t,o.cachePool),hv(t,o),ei(),t.memoizedState=null):(e!==null&&Sh(t,null),Tb(),ei());return Gt(e,t,a,n),t.child}function Cc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Sv(e,t,n,r,a){var o=Am();return o=o===null?null:{parent:Ht._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&Sh(t,null),Tb(),bw(t),e!==null&&Pi(e,t,r,!0),t.childLanes=a,null}function Ah(e,t){return t=Td({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Tv(e,t,n){return Ki(t,e.child,null,n),e=Ah(t,t.pendingProps),e.flags|=2,yr(t),t.memoizedState=null,e}function gE(e,t,n){var r=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ne){if(r.mode==="hidden")return e=Ah(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Cc(null,e);if(Nb(t),(e=it)?(e=e2(e,jr),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:oi!==null?{id:Oa,overflow:La}:null,retryLane:536870912,hydrationErrors:null},n=ow(e),n.return=t,t.child=n,on=t,it=null)):e=null,e===null)throw ii(t);return t.lanes=536870912,null}return Ah(t,r)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(Nb(t),a)if(t.flags&256)t.flags&=-257,t=Tv(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(D(558));else if($t||Pi(e,t,n,!1),a=(n&e.childLanes)!==0,$t||a){if(li.current===null){if(r=tt,r!==null&&(i=z1(r,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,tl(e,i),or(r,e,i),Ym;id()}t=Tv(e,t,n)}else e=o.treeContext,it=Xr(i.nextSibling),on=t,Ne=!0,Wo=null,jr=!1,e!==null&&lw(t,e),t=Ah(t,r),t.flags|=134221824;return t}return e=oo(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function jl(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(D(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Rb(e,t,n,r,a){return qi(t),n=Bm(e,t,n,r,void 0,a),r=Om(),e!==null&&!$t?(Lm(e,t,a),ho(e,t,a)):(Ne&&r&&yd(t),t.flags|=1,Gt(e,t,n,a),t.child)}function Nv(e,t,n,r,a,o){return qi(t),t.updateQueue=null,n=gw(t,r,n,a),mw(e),r=Om(),e!==null&&!$t?(Lm(e,t,o),ho(e,t,o)):(Ne&&r&&yd(t),t.flags|=1,Gt(e,t,n,o),t.child)}function Av(e,t,n,r,a){if(qi(t),t.stateNode===null){var o=Ql,i=n.contextType;typeof i=="object"&&i!==null&&(o=gn(i)),o=new n(r,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Eb,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=r,o.state=t.memoizedState,o.refs={},Cm(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?gn(i):Ql,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(If(t,n,i,r),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&Eb.enqueueReplaceState(o,o.state,null),Ac(t,r,o,a),Nc(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!0}else if(e===null){o=t.stateNode;var l=t.memoizedProps,s=Wi(n,l);o.props=s;var c=o.context,u=n.contextType;i=Ql,typeof u=="object"&&u!==null&&(i=gn(u));var d=n.getDerivedStateFromProps;u=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||c!==i)&&xv(t,o,r,i),jo=!1;var h=t.memoizedState;o.state=h,Ac(t,r,o,a),Nc(),c=t.memoizedState,l||h!==c||jo?(typeof d=="function"&&(If(t,n,d,r),c=t.memoizedState),(s=jo||yv(t,n,s,r,h,c,i))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),o.props=r,o.state=c,o.context=i,r=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,kb(e,t),i=t.memoizedProps,u=Wi(n,i),o.props=u,d=t.pendingProps,h=o.context,c=n.contextType,s=Ql,typeof c=="object"&&c!==null&&(s=gn(c)),l=n.getDerivedStateFromProps,(c=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==d||h!==s)&&xv(t,o,r,s),jo=!1,h=t.memoizedState,o.state=h,Ac(t,r,o,a),Nc();var p=t.memoizedState;i!==d||h!==p||jo||e!==null&&e.dependencies!==null&&Ph(e.dependencies)?(typeof l=="function"&&(If(t,n,l,r),p=t.memoizedState),(u=jo||yv(t,n,u,r,h,p,s)||e!==null&&e.dependencies!==null&&Ph(e.dependencies))?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,p,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,p,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),o.props=r,o.state=p,o.context=s,r=u):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)}return o=r,jl(e,t),r=(t.flags&128)!==0,o||r?(o=t.stateNode,n=r&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&r?(t.child=Ki(t,e.child,null,a),t.child=Ki(t,null,n,a)):Gt(e,t,n,a),t.memoizedState=o.state,e=t.child):e=ho(e,t,a),e}function Mv(e,t,n,r){return Fi(),t.flags|=256,Gt(e,t,n,r),t.child}var Bb={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ob(e){return{baseLanes:e,cachePool:cw()}}function Lb(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=vr),e}function tk(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(xn.current&2)!==0),i&&(a=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ne){if(a?Jo(t):ei(),(e=it)?(e=e2(e,jr),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:oi!==null?{id:Oa,overflow:La}:null,retryLane:536870912,hydrationErrors:null},n=ow(e),n.return=t,t.child=n,on=t,it=null)):e=null,e===null)throw ii(t);return rg(e)?t.lanes=32:t.lanes=536870912,null}return o=r.children,r=r.fallback,a?(ei(),a=t.mode,o=Td({mode:"hidden",children:o},a),r=Ui(r,a,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=Ob(n),r.childLanes=Lb(e,i,n),t.memoizedState=Bb,Cc(null,r)):(Jo(t),Fm(t,o))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return yE(e,t,o,i,r,s,l,n)}return a?(ei(),a=r.fallback,o=t.mode,l=e.child,s=l.sibling,r=oo(l,{mode:"hidden",children:r.children}),r.subtreeFlags=l.subtreeFlags&1206910976,s!==null?a=oo(s,a):(a=Ui(a,o,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,Cc(null,r),r=t.child,a=e.child.memoizedState,a===null?a=Ob(n):(o=a.cachePool,o!==null?(l=Ht._currentValue,o=o.parent!==l?{parent:l,pool:l}:o):o=cw(),a={baseLanes:a.baseLanes|n,cachePool:o}),r.memoizedState=a,r.childLanes=Lb(e,i,n),t.memoizedState=Bb,Cc(e.child,r)):(Jo(t),n=e.child,e=n.sibling,n=oo(n,{mode:"visible",children:r.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function Fm(e,t){return t=Td({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Td(e,t){return e=ar(22,e,null,t),e.lanes=0,e}function lh(e,t,n){return Ki(t,e.child,null,n),e=Fm(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function yE(e,t,n,r,a,o,i,l){if(n)return t.flags&256?(Jo(t),t.flags&=-257,lh(e,t,l)):t.memoizedState!==null?(ei(),t.child=e.child,t.flags|=128,null):(ei(),o=a.fallback,i=t.mode,a=Td({mode:"visible",children:a.children},i),o=Ui(o,i,l,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,Ki(t,e.child,null,l),a=t.child,a.memoizedState=Ob(l),a.childLanes=Lb(e,r,l),t.memoizedState=Bb,Cc(null,a));if(Jo(t),rg(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var s=r.dgst;return r=s,r!==""&&(a=Error(D(419)),a.stack="",a.digest=r,$c({value:a,source:null,stack:null})),lh(e,t,l)}if($t||Pi(e,t,l,!1),r=(l&e.childLanes)!==0,$t||r){if(li.current!==null)return lh(e,t,l);if(r=tt,r!==null&&(a=z1(r,l),a!==0&&a!==i.retryLane))throw i.retryLane=a,tl(e,a),or(r,e,a),Ym;return om(o)||id(),lh(e,t,l)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,it=Xr(o.nextSibling),on=t,Ne=!0,Wo=null,jr=!1,e!==null&&lw(t,e),t=Fm(t,a.children),t.flags|=134221824,t)}function Cv(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),kh(e.return,t,n)}function Ev(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Kh(n)===null&&(t=e),e=e.sibling}return t}function sh(e,t,n,r,a,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=a,i.treeForkCount=o)}function Uf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function _b(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;r=r.children;var i=xn.current;if(t.flags&128)return Uc(t,i),null;var l=(i&2)!==0;if(l?(i=i&1|2,t.flags|=128):i&=1,Uc(t,i),a==="backwards"&&e!==null?(Uf(e),Gt(e,t,r,n),Uf(e)):Gt(e,t,r,n),r=Ne?Hc:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cv(e,n,t);else if(e.tag===19)Cv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=Ev(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Uf(t)),sh(t,!0,a,null,o,r);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Kh(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}sh(t,!0,n,null,o,r);break;case"together":sh(t,!1,null,null,void 0,r);break;case"independent":t.memoizedState=null;break;default:n=Ev(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),sh(t,!1,a,n,o,r)}return t.child}function zv(e,t,n){var r=t.pendingProps;return Po(t,t.type,r.value),Gt(e,t,r.children,n),t.child}function ho(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ci|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Pi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(D(153));if(t.child!==null){for(e=t.child,n=oo(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=oo(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Pm(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ph(e)))}function xE(e,t,n){switch(t.tag){case 3:Hh(t,t.stateNode.containerInfo),Po(t,Ht,e.memoizedState.cache),Fi();break;case 27:case 5:sb(t);break;case 4:Hh(t,t.stateNode.containerInfo);break;case 10:Po(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Nb(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Jo(t),t.flags|=128,null;r=Pi(e,t,n,!1);var a=t.child.childLanes;return r||(n&a)!==0?tk(e,t,n):(Jo(t),e=ho(e,t,n),e!==null?e.sibling:null)}Jo(t);break;case 19:if(t.flags&128)return _b(e,t,n);if(a=(e.flags&128)!==0,r=(n&t.childLanes)!==0,r||(Pi(e,t,n,!1),r=(n&t.childLanes)!==0),a){if(r)return _b(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Uc(t,xn.current),r)break;return null;case 22:return t.lanes=0,ek(e,t,n,t.pendingProps);case 24:Po(t,Ht,e.memoizedState.cache)}return ho(e,t,n)}function nk(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)$t=!0;else{if(!Pm(e,n)&&(t.flags&128)===0)return $t=!1,xE(e,t,n);$t=(e.flags&131072)!==0}else $t=!1,Ne&&(t.flags&1048576)!==0&&iw(t,Hc,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=_i(t.elementType),t.type=e,typeof e=="function")Sm(e)?(r=Wi(e,r),t.tag=1,t=Av(null,t,e,r,n)):(t.tag=0,t=Rb(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===um){t.tag=11,t=wv(null,t,e,r,n);break e}else if(a===hm){t.tag=14,t=kv(null,t,e,r,n);break e}else if(a===Ra){t.tag=10,t.type=e,t=zv(null,t,n);break e}}throw t=ib(e)||e,Error(D(306,t,""))}}return t;case 0:return Rb(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Wi(r,t.pendingProps),Av(e,t,r,a,n);case 3:e:{if(Hh(t,t.stateNode.containerInfo),e===null)throw Error(D(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,kb(e,t),Ac(t,r,null,n);var i=t.memoizedState;if(r=i.cache,Po(t,Ht,r),r!==o.cache&&vb(t,[Ht],n,!0),Nc(),r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Mv(e,t,r,n);break e}else if(r!==a){a=Ur(Error(D(424)),t),$c(a),t=Mv(e,t,r,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,it=Xr(e.firstChild),on=t,Ne=!0,Wo=null,jr=!0,n=dw(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Fi(),r===a){t=ho(e,t,n);break e}Gt(e,t,r,n)}t=t.child}return t;case 26:return jl(e,t),e===null?(n=r1(t.type,null,t.pendingProps,null))?t.memoizedState=n:Ne||(t.stateNode=Pk(t.type,t.pendingProps,Vo.current,t)):t.memoizedState=r1(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return sb(t),e===null&&Ne&&(r=t.stateNode=t2(t.type,t.pendingProps,Vo.current),on=t,jr=!0,a=it,hi(t.type)?(im=a,it=Xr(r.firstChild)):it=a),Gt(e,t,t.pendingProps.children,n),jl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ne&&((a=r=it)&&(r=h8(r,t.type,t.pendingProps,jr),r!==null?(t.stateNode=r,on=t,it=Xr(r.firstChild),jr=!1,a=!0):a=!1),a||ii(t)),sb(t),a=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,r=o.children,nm(a,o)?r=null:i!==null&&nm(a,i)&&(t.flags|=32),t.memoizedState!==null&&(a=Bm(e,t,sE,null,null,n),ks._currentValue=a),jl(e,t),Gt(e,t,r,n),t.child;case 6:return e===null&&Ne&&((e=n=it)&&(n=d8(n,t.pendingProps,jr),n!==null?(t.stateNode=n,on=t,it=null,e=!0):e=!1),e||ii(t)),null;case 13:return tk(e,t,n);case 4:return Hh(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ki(t,null,r,n):Gt(e,t,r,n),t.child;case 11:return wv(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,jl(e,t),Gt(e,t,r,n),t.child;case 8:return Gt(e,t,t.pendingProps.children,n),t.child;case 12:return Gt(e,t,t.pendingProps.children,n),t.child;case 10:return zv(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,qi(t),a=gn(a),r=r(a),t.flags|=1,Gt(e,t,r,n),t.child;case 14:return kv(e,t,t.type,t.pendingProps,n);case 15:return Jw(e,t,t.type,t.pendingProps,n);case 19:return _b(e,t,n);case 31:return gE(e,t,n);case 22:return ek(e,t,n,t.pendingProps);case 24:return qi(t),r=gn(Ht),e===null?(a=Am(),a===null&&(a=tt,o=Nm(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Cm(t),Po(t,Ht,a)):((e.lanes&n)!==0&&(kb(e,t),Ac(t,null,null,n),Nc()),a=e.memoizedState,o=t.memoizedState,a.parent!==r?(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Po(t,Ht,r)):(r=o.cache,Po(t,Ht,r),r!==a.cache&&vb(t,[Ht],n,!0))),Gt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!=="auto"?t.flags|=e===null?18882560:18874368:Ne&&yd(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:jl(e,t),Gt(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(D(156,t.tag))}function no(e){e.flags|=4}function jf(e,t,n,r,a){var o;if((o=(e.mode&32)!==0)&&(o=n===null?i1(t,r):i1(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Rk())e.flags|=8192;else throw Xi=qh,Mm}else e.flags&=-16777217}function Rv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!o2(t))if(Rk())e.flags|=8192;else throw Xi=qh,Mm}function ch(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?M1():536870912,e.lanes|=t,ms|=t)}function hc(e,t){if(!Ne)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function ot(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&1206910976,r|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function vE(e,t,n){var r=t.pendingProps;switch(Tm(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ot(t),null;case 1:return ot(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),io(Ht),ds(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Il(t)?no(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Df())),ot(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(no(t),o!==null?(ot(t),Rv(t,o)):(ot(t),jf(t,a,null,r,n))):o?o!==e.memoizedState?(no(t),ot(t),Rv(t,o)):(ot(t),t.flags&=-16777217):(e=e.memoizedProps,e!==r&&no(t),ot(t),jf(t,a,e,r,n)),null;case 27:if($h(t),n=Vo.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&no(t);else{if(!r){if(t.stateNode===null)throw Error(D(166));return ot(t),t.subtreeFlags&=-33554433,null}e=_a.current,Il(t)?av(t,e):(e=t2(a,r,n),t.stateNode=e,no(t))}return ot(t),t.subtreeFlags&=-33554433,null;case 5:if($h(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&no(t);else{if(!r){if(t.stateNode===null)throw Error(D(166));return ot(t),t.subtreeFlags&=-33554433,null}if(o=_a.current,Il(t))av(t,o);else{var i=Fc(Vo.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof r.is=="string"?i.createElement("select",{is:r.is}):i.createElement("select"),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is=="string"?i.createElement(a,{is:r.is}):i.createElement(a)}}o[mn]=t,o[lr]=r;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(vn(o,a,r),a){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&no(t)}}return ot(t),t.subtreeFlags&=-33554433,jf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&no(t);else{if(typeof r!="string"&&t.stateNode===null)throw Error(D(166));if(e=Vo.current,Il(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=on,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[mn]=t,e=!!(e.nodeValue===n||r!==null&&r.suppressHydrationWarning===!0||Yk(e.nodeValue,n)),e||ii(t,!0)}else e=Fc(e).createTextNode(r),e[mn]=t,t.stateNode=e}return ot(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Il(t),n!==null){if(e===null){if(!r)throw Error(D(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(D(557));e[mn]=t}else Fi(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ot(t),e=!1}else n=Df(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(yr(t),t):(yr(t),null);if((t.flags&128)!==0)throw Error(D(558))}return ot(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Il(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(D(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(D(317));a[mn]=t}else Fi(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ot(t),a=!1}else a=Df(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(yr(t),t):(yr(t),null)}return yr(t),(t.flags&128)!==0?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ch(t,t.updateQueue),ot(t),null);case 4:return ds(),e===null&&eg(t.stateNode.containerInfo),t.flags|=67108864,ot(t),null;case 10:return io(t.type),ot(t),null;case 19:if(zm(t),r=t.memoizedState,r===null)return ot(t),null;if(a=(t.flags&128)!==0,o=r.rendering,o===null)if(a)hc(r,!1);else{if(At!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Kh(e),o!==null){for(t.flags|=128,hc(r,!1),e=o.updateQueue,t.updateQueue=e,ch(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)aw(n,e),n=n.sibling;return Uc(t,xn.current&1|2),Ne&&ro(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&wr()>ad&&(t.flags|=128,a=!0,hc(r,!1),t.lanes=4194304)}else{if(!a)if(e=Kh(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,ch(t,e),hc(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!o.alternate&&!Ne)return ot(t),null}else 2*wr()-r.renderingStartTime>ad&&n!==536870912&&(t.flags|=128,a=!0,hc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e!==null?e.sibling=o:t.child=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=wr(),e.sibling=null,o=xn.current,o=a?o&1|2:o&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!n||Ne?Uc(t,o):(n=o,lt(wn,t),lt(xn,n),Bn===null&&(Bn=t)),Ne&&ro(t,r.treeForkCount),e}return ot(t),null;case 22:case 23:return yr(t),Em(),r=t.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(t.flags|=8192):r&&(t.flags|=8192),r?(n&536870912)!==0&&(t.flags&128)===0&&(ot(t),t.subtreeFlags&6&&(t.flags|=8192)):ot(t),n=t.updateQueue,n!==null&&ch(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&yn(ji),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),io(Ht),ot(t),null;case 25:return null;case 30:return t.flags|=33554432,ot(t),null}throw Error(D(156,t.tag))}function wE(e,t){switch(Tm(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return io(Ht),ds(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return $h(t),null;case 31:if(t.memoizedState!==null){if(yr(t),t.alternate===null)throw Error(D(340));Fi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(yr(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(D(340));Fi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return zm(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ds(),null;case 10:return io(t.type),null;case 22:case 23:return yr(t),Em(),e!==null&&yn(ji),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return io(Ht),null;case 25:return null;default:return null}}function rk(e,t){switch(Tm(t),t.tag){case 3:io(Ht),ds();break;case 26:case 27:case 5:$h(t);break;case 4:ds();break;case 31:t.memoizedState!==null&&yr(t);break;case 13:yr(t);break;case 19:zm(t);break;case 10:io(t.type);break;case 22:case 23:yr(t),Em(),e!==null&&yn(ji);break;case 24:io(Ht)}}function ru(e,t){try{var n=t.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var a=r.next;n=a;do{if((n.tag&e)===e){r=void 0;var o=n.create,i=n.inst;r=o(),i.destroy=r}n=n.next}while(n!==a)}}catch(l){Ke(t,t.return,l)}}function si(e,t,n){try{var r=t.updateQueue,a=r!==null?r.lastEffect:null;if(a!==null){var o=a.next;r=o;do{if((r.tag&e)===e){var i=r.inst,l=i.destroy;if(l!==void 0){i.destroy=void 0,a=t;var s=n,c=l;try{c()}catch(u){Ke(a,s,u)}}}r=r.next}while(r!==o)}}catch(u){Ke(t,t.return,u)}}function ak(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{fw(t,n)}catch(r){Ke(e,e.return,r)}}}function ok(e,t,n){n.props=Wi(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(r){Ke(e,t,r)}}function Ea(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var a=e.stateNode,o=so(e.memoizedProps,a);(a.ref===null||a.ref.name!==o)&&(a.ref=Vk(o)),r=a.ref;break;case 7:if(e.stateNode===null){var i=new Ar(e);ir(e.child,!1,c8,i,void 0,void 0),e.stateNode=i}r=e.stateNode;break;default:r=e.stateNode}typeof n=="function"?e.refCleanup=n(r):n.current=r}}catch(l){Ke(e,t,l)}}function bn(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r=="function")try{r()}catch(a){Ke(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Ke(e,t,a)}else n.current=null}function Jh(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Jk(e.stateNode,t[n])}function Bv(e){for(var t=e.return;t!==null&&(Gm(t)&&Jk(e.stateNode,t.stateNode),!qm(t));)t=t.return}function Ec(e){for(var t=e.return;t!==null&&(Gm(t)&&u8(e.stateNode,t.stateNode),!qm(t));)t=t.return}function qm(e){return e.tag===5||e.tag===3||e.tag===27}function Gm(e){return e&&e.tag===7&&e.stateNode!==null}function Db(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&r.focus();break e;case"img":n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(a){Ke(e,e.return,a)}}function Xf(e,t,n){try{var r=e.stateNode;PE(r,e.type,n,t),r[lr]=t}catch(a){Ke(e,e.return,a)}}function ik(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hi(e.type)||e.tag===4}function Yf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ik(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hi(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Hb(e,t,n,r){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ba)),Jh(e,r),$e=!0;else if(a!==4&&(a===27&&(Jh(e,r),r=null,hi(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Hb(e,t,n,r),e=e.sibling;e!==null;)Hb(e,t,n,r),e=e.sibling}function ed(e,t,n,r){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Jh(e,r),$e=!0;else if(a!==4&&(a===27&&(Jh(e,r),r=null,hi(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(ed(e,t,n,r),e=e.sibling;e!==null;)ed(e,t,n,r),e=e.sibling}function lk(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);vn(t,r,n),t[mn]=e,t[lr]=n}catch(o){Ke(e,e.return,o)}}var td=!1,xr=null;function Ov(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(td=!0)}var za=null;function Lv(){var e=za;return za=null,e}var rr=0;function Cs(e,t,n,r,a){return rr=0,sk(e.child,t,n,r,a)}function sk(e,t,n,r,a){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(r!==null){var l=rm(i);r.push(l),l.view&&(o=!0)}else o||rm(i).view&&(o=!0);td=!0,qk(i,rr===0?t:t+"_"+rr,n),rr++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||sk(e.child,t,n,r,a)&&(o=!0));e=e.sibling}return o}function Ha(e,t){for(;e!==null;)e.tag===5?Gk(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ha(e.child,t)),e=e.sibling}function Mh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Mh(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(D(544));var n=t.name;t=bo(t.default,t.share),t!=="none"&&(Cs(e,n,t,null,!1)||Ha(e.child,!1))}e=e.sibling}}function $b(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,a=so(r,n),o=bo(r.default,n.paired?r.share:r.enter);o!=="none"?Cs(e,a,o,null,!1)?(Mh(e),n.paired||t||gs(e,r.onEnter)):Ha(e.child,!1):Mh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)$b(e,t),e=e.sibling;else Mh(e)}function Ib(e){if(xr!==null&&xr.size!==0){var t=xr;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,r=n.name;if(r!=null&&r!=="auto"){var a=t.get(r);if(a!==void 0){var o=bo(n.default,n.share);if(o!=="none"&&(Cs(e,r,o,null,!1)?(o=e.stateNode,a.paired=o,o.paired=a,gs(e,n.onShare)):Ha(e.child,!1)),t.delete(r),t.size===0)break}}}Ib(e)}e=e.sibling}}}function Ub(e){if(e.tag===30){var t=e.memoizedProps,n=so(t,e.stateNode),r=xr!==null?xr.get(n):void 0,a=bo(t.default,r!==void 0?t.share:t.exit);a!=="none"&&(Cs(e,n,a,null,!1)?r!==void 0?(a=e.stateNode,r.paired=a,a.paired=r,xr.delete(n),gs(e,t.onShare)):gs(e,t.onExit):Ha(e.child,!1)),xr!==null&&Ib(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ub(e),e=e.sibling;else xr!==null&&Ib(e)}function ck(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=so(t,e.stateNode);t=bo(t.default,t.update),e.flags&=-5,t!=="none"&&Cs(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&ck(e);e=e.sibling}}function jb(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ha(e.child,!1))}jb(e)}e=e.sibling}}function Ch(e){if(e.tag===30)e.stateNode.paired=null,Ha(e.child,!1),jb(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ch(e),e=e.sibling;else jb(e)}function uk(e){for(e=e.child;e!==null;)e.tag===30?Ha(e.child,!1):(e.subtreeFlags&33554432)!==0&&uk(e),e=e.sibling}function Km(e,t,n,r,a,o,i){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&rr<o.length){var c=o[rr],u=rm(s);(c.view||u.view)&&(l=!0);var d;if(d=(e.flags&4)===0)if(u.clip)d=!0;else{d=c.rect;var h=u.rect;d=d.y!==h.y||d.x!==h.x||d.height!==h.height||d.width!==h.width}d&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&qk(s,rr===0?n:n+"_"+rr,a),l&&(e.flags&4)!==0||(za===null&&(za=[]),za.push(s,rr===0?r:r+"_"+rr,t.memoizedProps)),rr++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:Km(e,t.child,n,r,a,o,i)&&(l=!0));t=t.sibling}return l}function hk(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,a=so(n,r),o=bo(n.default,n.update);if(t){r=r.clones;var i=r===null?null:r.map(ZE)}else i=e.memoizedState,e.memoizedState=null;r=e;var l=e.child;rr=0,a=Km(r,l,a,a,o,i,!1),(e.flags&4)!==0&&a&&(t||gs(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&hk(e,t);e=e.sibling}}var nn=!1,Pe=!1,Aa=!1,Ff=!1,_v=typeof WeakSet=="function"?WeakSet:Set,rn=null,Ma=!1,xc=!1,nd=!1,Xb=!1;function kE(e,t,n){if(e=e.containerInfo,em=Ss,e=W1(e),vm(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var a=r.getSelection&&r.getSelection();if(a&&a.rangeCount!==0){r=a.anchorNode;var o=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{r.nodeType,i.nodeType}catch{r=null;break e}var l=0,s=-1,c=-1,u=0,d=0,h=e,p=null;t:for(;;){for(var f;h!==r||o!==0&&h.nodeType!==3||(s=l+o),h!==i||a!==0&&h.nodeType!==3||(c=l+a),h.nodeType===3&&(l+=h.nodeValue.length),(f=h.firstChild)!==null;)p=h,h=f;for(;;){if(h===e)break t;if(p===r&&++u===o&&(s=l),p===i&&++d===a&&(c=l),(f=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=f}r=s===-1||c===-1?null:{start:s,end:c}}else r=null}r=r||{start:0,end:0}}else r=null;for(tm={focusedElem:e,selectionRange:r},Ss=!1,n=(n&335544064)===n,rn=t,t=n?9270:1024;rn!==null;){if(e=rn,n&&(r=e.deletions,r!==null))for(o=0;o<r.length;o++)n&&Ub(r[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&Ov(e),uh(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Ub(r),uh(n);continue}else if(r!==null&&r.memoizedState!==null){n&&Ov(e),uh(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,rn=r):(n&&ck(e),uh(n))}}xr=null}function uh(e){for(;rn!==null;){var t=rn,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var i=Wi(t.type,a);n=o.getSnapshotBeforeUpdate(i,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(l){Ke(t,t.return,l)}}break;case 3:if((a&1024)!==0){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)am(r);else if(n===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":am(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=so(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=bo(a.default,a.update),a!=="none"&&Cs(r,n,a,r.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(D(163))}if(r=t.sibling,r!==null){r.return=t.return,rn=r;break}rn=t.return}}function dk(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Ca(e,n),r&4&&ru(5,n);break;case 1:if(Ca(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){Ke(n,n.return,i)}else{var a=Wi(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Ke(n,n.return,i)}}r&64&&ak(n),r&512&&Ea(n,n.return);break;case 3:if(Ca(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{fw(e,t)}catch(i){Ke(n,n.return,i)}}break;case 27:t===null&&r&4&&lk(n);case 26:case 5:Ca(e,n),t===null&&r&4&&Db(n),r&512&&Ea(n,n.return);break;case 12:Ca(e,n);break;case 31:Ca(e,n),r&4&&mk(e,n);break;case 13:Ca(e,n),r&4&&gk(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=LE.bind(null,n),p8(e,n))));break;case 22:if(r=n.memoizedState!==null||nn,!r){var o=t!==null&&t.memoizedState!==null||Pe;t=nn,a=Pe,nn=r,(Pe=o)&&!a?(r=2,(n.subtreeFlags&8772)!==0&&(r|=1),ca(e,n,r)):Ca(e,n),nn=t,Pe=a}break;case 30:Ca(e,n),r&512&&Ea(n,n.return);break;case 7:r&512&&Ea(n,n.return);default:Ca(e,n)}}function Yb(e,t){for(e=e.child;e!==null;)pk(e,t),e=e.sibling}function pk(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var a=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;a.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Ke(e,e.return,s)}Fb(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,$e=!0}catch(s){Ke(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?Zv(l,!0):Zv(e.stateNode,!1)}catch(s){Ke(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Yb(e,t);break;default:Yb(e,t)}}function Fb(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:pk(n,r);break e;case 22:n.memoizedState===null&&Fb(n,r);break e;default:Fb(n,r)}}e=e.sibling}}function fk(e){var t=e.alternate;t!==null&&(e.alternate=null,fk(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&dd(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var dt=null,tr=!1;function sa(e,t,n){for(n=n.child;n!==null;)bk(e,t,n),n=n.sibling}function bk(e,t,n){if(kr&&typeof kr.onCommitFiberUnmount=="function")try{kr.onCommitFiberUnmount(Wc,n)}catch{}switch(n.tag){case 26:Pe||bn(n,t),sa(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Pe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Pe||bn(n,t),Ec(n);var r=dt,a=tr;hi(n.type)&&(dt=n.stateNode,tr=!1),sa(e,t,n),n2(n.stateNode,n.type,n.memoizedProps),dt=r,tr=a;break;case 5:Pe||bn(n,t),Ec(n);case 6:if(n.tag===6&&Ec(n),r=dt,a=tr,dt=null,sa(e,t,n),dt=r,tr=a,dt!==null)if(tr)try{(dt.nodeType===9?dt.body:dt.nodeName==="HTML"?dt.ownerDocument.body:dt).removeChild(n.stateNode),$e=!0}catch(o){Ke(n,t,o)}else try{dt.removeChild(n.stateNode),$e=!0}catch(o){Ke(n,t,o)}break;case 18:dt!==null&&(tr?(e=dt,Wv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ts(e)):Wv(dt,n.stateNode));break;case 4:r=dt,a=tr,dt=n.stateNode.containerInfo,tr=!0,sa(e,t,n),dt=r,tr=a;break;case 0:case 11:case 14:case 15:si(2,n,t),Pe||si(4,n,t),sa(e,t,n);break;case 1:Pe||(bn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"&&ok(n,t,r)),sa(e,t,n);break;case 21:sa(e,t,n);break;case 22:Pe=(r=Pe)||n.memoizedState!==null,sa(e,t,n),Pe=r;break;case 30:bn(n,t),sa(e,t,n);break;case 7:Pe||bn(n,t),sa(e,t,n);break;default:sa(e,t,n)}}function mk(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ts(e)}catch(n){Ke(t,t.return,n)}}}function gk(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ts(e)}catch(n){Ke(t,t.return,n)}}function SE(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new _v),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new _v),t;default:throw Error(D(435,e.tag))}}function hh(e,t){var n=SE(e);t.forEach(function(r){if(!n.has(r)){n.add(r);var a=_E.bind(null,e,r);r.then(a,a)}})}function Fn(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],i=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(hi(s.type)){dt=s.stateNode,tr=!1;break e}break;case 5:dt=s.stateNode,tr=!1;break e;case 3:case 4:dt=s.stateNode.containerInfo,tr=!0;break e}s=s.return}if(dt===null)throw Error(D(160));bk(i,l,o),dt=null,tr=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)yk(t,e,n),t=t.sibling}var ua=null;function yk(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var o=0;o<r.length;o++){var i=r[o];i.ref.impl=i.nextImpl}Fn(t,e,n),Pn(e),a&4&&(si(3,e,e.return),ru(3,e),si(5,e,e.return));break;case 1:Fn(t,e,n),Pn(e),a&512&&(Pe||r===null||bn(r,r.return)),a&64&&nn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ua,Fn(t,e,n),Pn(e),a&512&&(Pe||r===null||bn(r,r.return)),a&4)if(a=r!==null?r.memoizedState:null,n=e.memoizedState,r===null)if(n===null)if(e.stateNode===null)if(nn)e.stateNode=Pk(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case"title":r=a.getElementsByTagName("title")[0],(!r||r[Jc]||r[mn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector("head > title"))),vn(r,t,n),r[mn]=e,an(r),t=r;break e;case"link":if(o=o1("link","href",a).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(r=o[i],r.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&r.getAttribute("rel")===(n.rel==null?null:n.rel)&&r.getAttribute("title")===(n.title==null?null:n.title)&&r.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}r=a.createElement(t),vn(r,t,n),a.head.appendChild(r);break;case"meta":if(o=o1("meta","content",a).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(r=o[i],r.getAttribute("content")===(n.content==null?null:""+n.content)&&r.getAttribute("name")===(n.name==null?null:n.name)&&r.getAttribute("property")===(n.property==null?null:n.property)&&r.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}r=a.createElement(t),vn(r,t,n),a.head.appendChild(r);break;default:throw Error(D(468,t))}r[mn]=e,an(r),t=r}e.stateNode=t}else nn||lm(o,e.type,e.stateNode);else e.stateNode=a1(o,n,e.memoizedProps);else a!==n?(a===null?(t=r.stateNode,t===null||Pe||t.parentNode.removeChild(t)):a.count--,n===null?nn||lm(o,e.type,e.stateNode):a1(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Xf(e,e.memoizedProps,r.memoizedProps);break;case 27:Fn(t,e,n),Pn(e),a&512&&(Pe||r===null||bn(r,r.return)),r!==null&&a&4&&Xf(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=Aa,Aa=!1,Fn(t,e,n),Aa=o,Pn(e),a&512&&(Pe||r===null||bn(r,r.return)),e.flags&32){t=e.stateNode;try{fs(t,""),$e=!0}catch(u){Ke(e,e.return,u)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Xf(e,t,r!==null?r.memoizedProps:t)),a&1024&&(Ff=!0);break;case 6:if(Fn(t,e,n),Pn(e),a&4){if(e.stateNode===null)throw Error(D(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,$e=!0}catch(u){Ke(e,e.return,u)}}break;case 3:if($e=!1,Bh=null,o=ua,ua=Pc(t.containerInfo),Fn(t,e,n),ua=o,Pn(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Ts(t.containerInfo)}catch(u){Ke(e,e.return,u)}Ff&&(Ff=!1,xk(e)),$e=!1;break;case 4:a=Aa,Aa=nn,r=j0(),o=ua,ua=Pc(e.stateNode.containerInfo),Fn(t,e,n),Pn(e),ua=o,$e&&xc&&(nd=!0),$e=r,Aa=a;break;case 12:Fn(t,e,n),Pn(e);break;case 31:Fn(t,e,n),Pn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,hh(e,t)));break;case 13:Fn(t,e,n),Pn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Nd=wr()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,hh(e,t)));break;case 22:o=e.memoizedState!==null,i=r!==null&&r.memoizedState!==null;var l=nn,s=Pe,c=Aa;nn=l||o,Aa=c||o,Pe=s||i,Fn(t,e,n),Pe=s,Aa=c,nn=l,Pn(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||i||nn||Pe||(t=i||Pe,n=nn,r=Pe,nn=o||nn,Pe=t,Io(e,2),nn=n,Pe=r),!o&&Aa||Yb(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,hh(e,n))));break;case 19:Fn(t,e,n),Pn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,hh(e,t)));break;case 30:a&512&&(Pe||r===null||bn(r,r.return)),a=j0(),o=xc,i=(n&335544064)===n,l=e.memoizedProps,xc=i&&bo(l.default,l.update)!=="none",Fn(t,e,n),Pn(e),i&&r!==null&&$e&&(e.flags|=4),xc=o,$e=a;break;case 21:break;case 7:a&512&&(Pe||r===null||bn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Fn(t,e,n),Pn(e)}}function Pn(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(ik(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Gm(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(qm(a))break;a=a.return}var i=r;if(n==null)throw Error(D(160));switch(n.tag){case 27:var l=n.stateNode,s=Yf(e);ed(e,s,l,i);break;case 5:var c=n.stateNode;n.flags&32&&(fs(c,""),n.flags&=-33);var u=Yf(e);ed(e,u,c,i);break;case 3:case 4:var d=n.stateNode.containerInfo,h=Yf(e);Hb(e,h,d,i);break;default:throw Error(D(161))}}catch(p){Ke(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function xk(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;xk(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ss=!0,t.reset(),Ss=!1),e=e.sibling}}function Ul(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)vk(t,e),t=t.sibling;else hk(t,!1)}function vk(e,t){var n=e.alternate;if(n===null)$b(e,!1);else switch(e.tag){case 3:if(Xb=Ma=!1,Lv(),Ul(t,e),!Ma&&!nd){if(e=za,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var a=e[r+1];Gk(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Xb=!0}za=null;break;case 5:Ul(t,e);break;case 4:r=Ma,Ma=!1,Ul(t,e),Ma&&(nd=!0),Ma=r;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?$b(e,!1):Ul(t,e));break;case 30:r=Ma,a=Lv(),Ma=!1,Ul(t,e),Ma&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=so(o,i),i=so(n.memoizedProps,i);var l=bo(o.default,o.update);l==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,rr=0,t=Km(e,n,t,i,l,o,!0),rr!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(gs(e,e.memoizedProps.onUpdate),za=a):a!==null&&(a.push.apply(a,za),za=a),Ma=(e.flags&32)!==0?!0:r;break;default:Ul(t,e)}}function Ca(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)dk(e,t.alternate,t),t=t.sibling}function Io(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:si(4,n,n.return),Io(n,r);break;case 1:bn(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&ok(n,n.return,a),Io(n,r);break;case 27:(r&2)!==0&&n2(n.stateNode,n.type,n.memoizedProps);case 5:bn(n,n.return),n.tag!==5&&n.tag!==27||Ec(n),Io(n,r);break;case 6:Ec(n);break;case 26:bn(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||Pe||a.parentNode.removeChild(a),Io(n,r);break;case 22:n.memoizedState===null&&Io(n,r);break;case 30:bn(n,n.return),Io(n,r);break;case 7:bn(n,n.return);default:Io(n,r)}e=e.sibling}}function ca(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var r=t.alternate,a=e,o=t,i=o.flags,l=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:ca(a,o,n),ru(4,o);break;case 1:if(ca(a,o,n),r=o,a=r.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(u){Ke(r,r.return,u)}if(r=o,a=r.updateQueue,a!==null){var s=r.stateNode;try{var c=a.shared.hiddenCallbacks;if(c!==null)for(a.shared.hiddenCallbacks=null,a=0;a<c.length;a++)pw(c[a],s)}catch(u){Ke(r,r.return,u)}}l&&i&64&&ak(o),Ea(o,o.return);break;case 27:(n&2)!==0&&lk(o);case 5:o.tag!==5&&o.tag!==27||Bv(o),ca(a,o,n),l&&r===null&&i&4&&Db(o),Ea(o,o.return);break;case 6:Bv(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||nn||lm(Pc(s.ownerDocument),o.type,s),ca(a,o,n),l&&r===null&&i&4&&Db(o),Ea(o,o.return);break;case 12:ca(a,o,n);break;case 31:ca(a,o,n),l&&i&4&&mk(a,o);break;case 13:ca(a,o,n),l&&i&4&&gk(a,o);break;case 22:o.memoizedState===null&&ca(a,o,n),Ea(o,o.return);break;case 30:ca(a,o,n),Ea(o,o.return);break;case 7:Ea(o,o.return);default:ca(a,o,n)}t=t.sibling}}function Vm(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&tu(n))}function Wm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&tu(e))}function _r(e,t,n,r){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)wk(e,t,n,r),t=t.sibling;else a&&uk(t)}function wk(e,t,n,r){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ch(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:_r(e,t,n,r),o&2048&&ru(9,t);break;case 1:_r(e,t,n,r);break;case 3:_r(e,t,n,r),a&&Xb&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&tu(o)));break;case 12:if(o&2048){_r(e,t,n,r),o=t.stateNode;try{var i=t.memoizedProps,l=i.id,s=i.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(c){Ke(t,t.return,c)}}else _r(e,t,n,r);break;case 31:_r(e,t,n,r);break;case 13:_r(e,t,n,r);break;case 23:break;case 22:i=t.stateNode,l=t.alternate,t.memoizedState!==null?(a&&l!==null&&l.memoizedState===null&&Ch(l),i._visibility&2?_r(e,t,n,r):zc(e,t)):(a&&l!==null&&l.memoizedState!==null&&Ch(t),i._visibility&2?_r(e,t,n,r):(i._visibility|=2,Xl(e,t,n,r,(t.subtreeFlags&10256)!==0||!1))),o&2048&&Vm(l,t);break;case 24:_r(e,t,n,r),o&2048&&Wm(t.alternate,t);break;case 30:a&&(o=t.alternate,o!==null&&(Ha(o.child,!0),Ha(t.child,!0))),_r(e,t,n,r);break;default:_r(e,t,n,r)}}function Xl(e,t,n,r,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,l=n,s=r,c=i.flags;switch(i.tag){case 0:case 11:case 15:Xl(o,i,l,s,a),ru(8,i);break;case 23:break;case 22:var u=i.stateNode;i.memoizedState!==null?u._visibility&2?Xl(o,i,l,s,a):zc(o,i):(u._visibility|=2,Xl(o,i,l,s,a)),a&&c&2048&&Vm(i.alternate,i);break;case 24:Xl(o,i,l,s,a),a&&c&2048&&Wm(i.alternate,i);break;default:Xl(o,i,l,s,a)}t=t.sibling}}function zc(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,a=r.flags;switch(r.tag){case 22:zc(n,r),a&2048&&Vm(r.alternate,r);break;case 24:zc(n,r),a&2048&&Wm(r.alternate,r);break;default:zc(n,r)}t=t.sibling}}var Di=8192;function Oi(e,t,n){if(e.subtreeFlags&Di)for(e=e.child;e!==null;)kk(e,t,n),e=e.sibling}function kk(e,t,n){switch(e.tag){case 26:Oi(e,t,n),e.flags&Di&&(e.memoizedState!==null?M8(n,ua,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&l1(n,e)));break;case 5:Oi(e,t,n),e.flags&Di&&(e=e.stateNode,(t&335544128)===t&&l1(n,e));break;case 3:case 4:var r=ua;ua=Pc(e.stateNode.containerInfo),Oi(e,t,n),ua=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Di,Di=16777216,Oi(e,t,n),Di=r):Oi(e,t,n));break;case 30:if((e.flags&Di)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var a=e.stateNode;a.paired=null,xr===null&&(xr=new Map),xr.set(r,a)}Oi(e,t,n);break;default:Oi(e,t,n)}}function Sk(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function dc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rn=r,Nk(r,e)}Sk(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Tk(e),e=e.sibling}function Tk(e){switch(e.tag){case 0:case 11:case 15:dc(e),e.flags&2048&&si(9,e,e.return);break;case 3:dc(e);break;case 12:dc(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Eh(e)):dc(e);break;default:dc(e)}}function Eh(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rn=r,Nk(r,e)}Sk(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:si(8,t,t.return),Eh(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Eh(t));break;default:Eh(t)}e=e.sibling}}function Nk(e,t){for(;rn!==null;){var n=rn;switch(n.tag){case 0:case 11:case 15:si(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:tu(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,rn=r;else e:for(n=e;rn!==null;){r=rn;var a=r.sibling,o=r.return;if(fk(r),r===n){rn=null;break e}if(a!==null){a.return=o,rn=a;break e}rn=o}}}var TE={getCacheForType:function(e){var t=gn(Ht),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return gn(Ht).controller.signal}},NE=typeof WeakMap=="function"?WeakMap:Map,je=0,tt=null,ze=null,Be=0,qe=0,mr=null,qo=!1,Es=!1,Zm=!1,po=0,At=0,ci=0,Yi=0,rd=0,vr=0,ms=0,Rc=null,nr=null,Pb=!1,Nd=0,Ak=0,ad=1/0,od=null,ti=null,mt=0,da=null,Zi=null,Da=0,qb=0,Gb=null,Mk=null,cs=null,us=null,hs=null,Bc=0,zh=null;function Tr(){return(je&2)!==0&&Be!==0?Be&-Be:me.T!==null?Jm():R1()}function Ck(){if(vr===0)if((Be&536870912)===0||Ne){var e=Qu;Qu<<=1,(Qu&3932160)===0&&(Qu=262144),vr=e}else vr=536870912;return e=wn.current,e!==null&&(e.flags|=32),vr}function gs(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Vk(so(e.memoizedProps,n))),us===null&&(us=[]),us.push(t.bind(null,r))}}function or(e,t,n){(e===tt&&(qe===2||qe===9)||e.cancelPendingCommit!==null)&&(ys(e,0),Go(e,Be,vr,!1)),Qc(e,n),((je&2)===0||e!==tt)&&(e===tt&&((je&2)===0&&(Yi|=n),At===4&&Go(e,Be,vr,!1)),Ia(e))}function Ek(e,t,n){if((je&6)!==0)throw Error(D(327));var r=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Zc(e,t),a=r?CE(e,t):Pf(e,t,!0),o=r;do{if(a===0){Es&&!r&&Go(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!AE(n)){a=Pf(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var l=e;a=Rc;var s=l.current.memoizedState.isDehydrated;if(s&&(ys(l,i).flags|=256),i=Pf(l,i,!1),i!==2&&i!==6){if(Zm&&!s){l.errorRecoveryDisabledLanes|=o,Yi|=o,a=4;break e}o=nr,nr=a,o!==null&&(nr===null?nr=o:nr.push.apply(nr,o))}a=i}if(o=!1,a!==2)continue}}if(a===1){ys(e,0),Go(e,t,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error(D(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Go(r,t,vr,!qo);break e;case 2:nr=null;break;case 3:case 5:break;default:throw Error(D(329))}if((t&62914560)===t&&(a=Nd+300-wr(),10<a)){if(Go(r,t,vr,!qo),hd(r,0,!0)!==0)break e;Da=t,r.timeoutHandle=tg(Dv.bind(null,r,n,nr,od,Pb,t,vr,Yi,ms,qo,o,"Throttled",-0,0),a);break e}Dv(r,n,nr,od,Pb,t,vr,Yi,ms,qo,o,null,-0,0)}}break}while(!0);Ia(e)}function Dv(e,t,n,r,a,o,i,l,s,c,u,d,h,p){e.timeoutHandle=-1;var f=t.subtreeFlags,y=(o&335544064)===o;if(d=null,(y||f&8192||(f&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ba},xr=null,kk(t,o,d),y&&(f=d,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(f.count++,f.waitingForViewTransition=!0,f=qc.bind(f),y.finished.then(f,f))),f=(o&62914560)===o?Nd-wr():(o&4194048)===o?Ak-wr():0,f=C8(d,f),f!==null)){Da=o,e.cancelPendingCommit=f($v.bind(null,e,t,o,n,r,a,i,l,s,c,u,d,null,h,p)),Go(e,o,i,!c);return}$v(e,t,o,n,r,a,i,l,s,c,u,d)}function AE(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!Nr(o(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Go(e,t,n,r){t=A1(e,t),t&=~rd,t&=~Yi,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var a=t;0<a;){var o=31-Sr(a),i=1<<o;r[o]=-1,a&=~i}n!==0&&C1(e,n,t)}function Ad(){return(je&6)===0?(au(0,!1),!1):!0}function Qm(){if(ze!==null){if(qe===0)var e=ze.return;else e=ze,ao=nl=null,_m(e),is=null,Ic=0,e=ze;for(;e!==null;)rk(e.alternate,e),e=e.return;ze=null}}function ys(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,KE(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Da=0,Qm(),tt=e,ze=n=oo(e.current,null),Be=t,qe=0,mr=null,qo=!1,Es=Zc(e,t),Zm=!1,ms=vr=rd=Yi=ci=At=0,nr=Rc=null,Pb=!1,po=A1(e,t),md(),n}function zk(e,t){ke=null,me.H=Zh,t===Ms||t===xd?(t=cv(),qe=3):t===Mm?(t=cv(),qe=4):qe=t===Ym?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,mr=t,ze===null&&(At=1,Qh(e,Ur(t,e.current)))}function Rk(){var e=wn.current;return e===null?!0:(Be&4194048)===Be?Bn===null:(Be&62914560)===Be||(Be&536870912)!==0?e===Bn:!1}function Bk(){var e=me.H;return me.H=Zh,e===null?Zh:e}function Ok(){var e=me.A;return me.A=TE,e}function id(){At=4,qo||(Be&4194048)!==Be&&wn.current!==null||(Es=!0),(ci&134217727)===0&&(Yi&134217727)===0||tt===null||Go(tt,Be,vr,!1)}function Pf(e,t,n){var r=je;je|=2;var a=Bk(),o=Ok();(tt!==e||Be!==t)&&(od=null,ys(e,t)),t=!1;var i=At;e:do try{if(qe!==0&&ze!==null){var l=ze,s=mr;switch(qe){case 8:Qm(),i=6;break e;case 3:case 2:case 9:case 6:wn.current===null&&(t=!0);var c=qe;if(qe=0,mr=null,ts(e,l,s,c),n&&Es){i=0;break e}break;default:c=qe,qe=0,mr=null,ts(e,l,s,c)}}ME(),i=At;break}catch(u){zk(e,u)}while(!0);return t&&e.shellSuspendCounter++,ao=nl=null,je=r,me.H=a,me.A=o,ze===null&&(tt=null,Be=0,md()),i}function ME(){for(;ze!==null;)Lk(ze)}function CE(e,t){var n=je;je|=2;var r=Bk(),a=Ok();tt!==e||Be!==t?(od=null,ad=wr()+500,ys(e,t)):Es=Zc(e,t);e:do try{if(qe!==0&&ze!==null){t=ze;var o=mr;t:switch(qe){case 1:qe=0,mr=null,ts(e,t,o,1);break;case 2:case 9:if(sv(o)){qe=0,mr=null,Hv(t);break}t=function(){qe!==2&&qe!==9||tt!==e||(qe=7),Ia(e)},o.then(t,t);break e;case 3:qe=7;break e;case 4:qe=5;break e;case 7:sv(o)?(qe=0,mr=null,Hv(t)):(qe=0,mr=null,ts(e,t,o,7));break;case 5:var i=null;switch(ze.tag){case 26:i=ze.memoizedState;case 5:case 27:var l=ze;if(i?o2(i):l.stateNode.complete){qe=0,mr=null;var s=l.sibling;if(s!==null)ze=s;else{var c=l.return;c!==null?(ze=c,Md(c)):ze=null}break t}}qe=0,mr=null,ts(e,t,o,5);break;case 6:qe=0,mr=null,ts(e,t,o,6);break;case 8:Qm(),At=6;break e;default:throw Error(D(462))}}EE();break}catch(u){zk(e,u)}while(!0);return ao=nl=null,me.H=r,me.A=a,je=n,ze!==null?0:(tt=null,Be=0,md(),At)}function EE(){for(;ze!==null&&!qC();)Lk(ze)}function Lk(e){var t=nk(e.alternate,e,po);e.memoizedProps=e.pendingProps,t===null?Md(e):ze=t}function Hv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Nv(n,t,t.pendingProps,t.type,void 0,Be);break;case 11:t=Nv(n,t,t.pendingProps,t.type.render,t.ref,Be);break;case 5:_m(t);var r=t;r===on&&(Ne?(Fh(r),r.tag===5&&r.stateNode!=null&&(it=r.stateNode)):(Fh(r),Ne=!0));default:rk(n,t),t=ze=aw(t,po),t=nk(n,t,po)}e.memoizedProps=e.pendingProps,t===null?Md(e):ze=t}function ts(e,t,n,r){ao=nl=null,_m(t),is=null,Ic=0;var a=t.return;try{if(mE(e,a,t,n,Be)){At=1,Qh(e,Ur(n,e.current)),ze=null;return}}catch(o){if(a!==null)throw ze=a,o;At=1,Qh(e,Ur(n,e.current)),ze=null;return}t.flags&32768?(Ne||r===1?e=!0:Es||(Be&536870912)!==0?e=!1:(qo=e=!0,(r===2||r===9||r===3||r===6)&&(r=wn.current,r!==null&&r.tag===13&&(r.flags|=16384))),_k(t,e)):Md(t)}function Md(e){var t=e;do{if((t.flags&32768)!==0){_k(t,qo);return}e=t.return;var n=vE(t.alternate,t,po);if(n!==null){ze=n;return}if(t=t.sibling,t!==null){ze=t;return}ze=t=e}while(t!==null);At===0&&(At=5)}function _k(e,t){do{var n=wE(e.alternate,e);if(n!==null){n.flags&=32767,ze=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ze=e;return}ze=e=n}while(e!==null);At=6,ze=null}function $v(e,t,n,r,a,o,i,l,s,c,u,d){e.cancelPendingCommit=null;do Cd();while(mt!==0);if((je&6)!==0)throw Error(D(327));if(t!==null){if(t===e.current)throw Error(D(177));e===tt&&(ze=tt=null,Be=0),Zi=t,da=e,Da=n,Gb=a,Mk=r,zE(e,t,n,i,l,s,d)}}function zE(e,t,n,r,a,o,i){var l=t.lanes|t.childLanes;if(qb=l,l|=wm,n3(e,n,l,r,a,o),us=null,(n&335544064)===n?(hs=aE(e),r=10262):(hs=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,DE(Ih,function(){return Zb(),null})):(e.callbackNode=null,e.callbackPriority=0),td=!1,r=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||r){r=me.T,me.T=null,a=Xe.p,Xe.p=2,o=je,je|=4;try{kE(e,t,n)}finally{je=o,Xe.p=a,me.T=r}}mt=1,td?cs=e8(i,e.containerInfo,hs,Kb,Vb,BE,Wb,Zb,RE,null,null):(Kb(),Vb(),Wb())}function RE(e){if(mt!==0){var t=da.onRecoverableError;t(e,{componentStack:null})}}function BE(){mt===3&&(mt=0,vk(Zi,da),mt=4)}function Kb(){if(mt===1){mt=0;var e=da,t=Zi,n=Da,r=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||r){r=me.T,me.T=null;var a=Xe.p;Xe.p=2;var o=je;je|=4;try{xc=nd=!1,yk(t,e,n),n=tm;var i=W1(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(i!==l&&l&&l.ownerDocument&&V1(l.ownerDocument.documentElement,l)){if(s!==null&&vm(l)){var c=s.start,u=s.end;if(u===void 0&&(u=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(u,l.value.length);else{var d=l.ownerDocument||document,h=d&&d.defaultView||window;if(h.getSelection){var p=h.getSelection(),f=l.textContent.length,y=Math.min(s.start,f),x=s.end===void 0?y:Math.min(s.end,f);!p.extend&&y>x&&(i=x,x=y,y=i);var b=ev(l,y),g=ev(l,x);if(b&&g&&(p.rangeCount!==1||p.anchorNode!==b.node||p.anchorOffset!==b.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var m=d.createRange();m.setStart(b.node,b.offset),p.removeAllRanges(),y>x?(p.addRange(m),p.extend(g.node,g.offset)):(m.setEnd(g.node,g.offset),p.addRange(m))}}}}for(d=[],p=l;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<d.length;l++){var v=d[l];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Ss=!!em,tm=em=null}finally{je=o,Xe.p=a,me.T=r}}e.current=t,mt=2}}function Vb(){if(mt===2){mt=0;var e=da,t=Zi,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=me.T,me.T=null;var r=Xe.p;Xe.p=2;var a=je;je|=4;try{dk(e,t.alternate,t)}finally{je=a,Xe.p=r,me.T=n}}mt=3}}function Wb(){if(mt===4||mt===3){mt=0;var e=cs;cs=null,GC();var t=da,n=Zi,r=Da,a=Mk,o=(r&335544064)===r?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?mt=5:(mt=0,Zi=da=null,Dk(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(ti=null),fm(r),n=n.stateNode,kr&&typeof kr.onCommitFiberRoot=="function")try{kr.onCommitFiberRoot(Wc,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=me.T,o=Xe.p,Xe.p=2,me.T=null;try{for(var i=t.onRecoverableError,l=0;l<a.length;l++){var s=a[l];i(s.value,{componentStack:s.stack})}}finally{me.T=n,Xe.p=o}}if(a=us,i=hs,hs=null,a!==null&&(us=null,i===null&&(i=[]),e!==null))for(s=0;s<a.length;s++)n=(0,a[s])(i),n!==void 0&&e.finished.finally(n);(Da&3)!==0&&Cd(),Ia(t),o=t.pendingLanes,(r&261930)!==0&&(o&42)!==0?t===zh?Bc++:(Bc=0,zh=t):(Bc=0,zh=null),au(0,!1)}}function Dk(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,tu(t)))}function Cd(){return cs!==null&&(cs.skipTransition(),cs=null),Kb(),Vb(),Wb(),Zb()}function Zb(){if(mt!==5)return!1;var e=da,t=qb;qb=0;var n=fm(Da),r=me.T,a=Xe.p;try{Xe.p=32>n?32:n,me.T=null,n=Gb,Gb=null;var o=da,i=Da;if(mt=0,Zi=da=null,Da=0,(je&6)!==0)throw Error(D(331));var l=je;if(je|=4,Tk(o.current),wk(o,o.current,i,n),je=l,au(0,!1),kr&&typeof kr.onPostCommitFiberRoot=="function")try{kr.onPostCommitFiberRoot(Wc,o)}catch{}return!0}finally{Xe.p=a,me.T=r,Dk(e,t)}}function Iv(e,t,n){t=Ur(n,t),t=zb(e.stateNode,t,2),e=Qo(e,t,2),e!==null&&(Qc(e,2),Ia(e))}function Ke(e,t,n){if(e.tag===3)Iv(e,e,n);else for(;t!==null;){if(t.tag===3){Iv(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ti===null||!ti.has(r))){e=Ur(n,e),n=Zw(2),r=Qo(t,n,2),r!==null&&(Qw(n,r,t,e),Qc(r,2),Ia(r));break}}t=t.return}}function qf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new NE;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(Zm=!0,a.add(n),e=OE.bind(null,e,t,n),t.then(e,e))}function OE(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,tt===e&&(Be&n)===n&&((At===4||At===3&&(Be&62914560)===Be&&300>wr()-Nd)&&(je&2)===0?ys(e,0):rd|=n,ms===Be&&(ms=0)),Ia(e)}function Hk(e,t){t===0&&(t=M1()),e=tl(e,t),e!==null&&(Qc(e,t),Ia(e))}function LE(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Hk(e,n)}function _E(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(D(314))}r!==null&&r.delete(t),Hk(e,n)}function DE(e,t){return dm(e,t)}var xs=null,Yl=null,Qb=!1,ld=!1,Gf=!1,Ko=0;function Ia(e){e!==Yl&&e.next===null&&(Yl===null?xs=Yl=e:Yl=Yl.next=e),ld=!0,Qb||(Qb=!0,$E())}function au(e,t){if(!Gf&&ld){Gf=!0;do for(var n=!1,r=xs;r!==null;){if(!t)if(e!==0){var a=r.pendingLanes;if(a===0)var o=0;else{var i=r.suspendedLanes,l=r.pingedLanes;o=(1<<31-Sr(42|e)+1)-1,o&=a&~(i&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,Uv(r,o))}else o=Be,o=hd(r,r===tt?o:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(o&3)===0||Zc(r,o)||(n=!0,Uv(r,o));r=r.next}while(n);Gf=!1}}function HE(){$k()}function $k(){ld=Qb=!1;var e=0;Ko!==0&&GE()&&(e=Ko);for(var t=wr(),n=null,r=xs;r!==null;){var a=r.next,o=Ik(r,t);o===0?(r.next=null,n===null?xs=a:n.next=a,a===null&&(Yl=n)):(n=r,(e!==0||(o&3)!==0)&&(ld=!0)),r=a}mt!==0&&mt!==5||au(e,!1),Ko!==0&&(Ko=0)}function Ik(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Sr(o),l=1<<i,s=a[i];s===-1?((l&n)===0||(l&r)!==0)&&(a[i]=t3(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}if(t=tt,n=Be,n=hd(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(qe===2||qe===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Nf(r),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Zc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Nf(r),fm(n)){case 2:case 8:n=T1;break;case 32:n=Ih;break;case 268435456:n=N1;break;default:n=Ih}return r=Uk.bind(null,e),n=dm(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Nf(r),e.callbackPriority=2,e.callbackNode=null,2}function Uk(e,t){if(mt!==0&&mt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Cd()&&e.callbackNode!==n)return null;var r=Be;return r=hd(e,e===tt?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Ek(e,r,t),Ik(e,wr()),e.callbackNode!=null&&e.callbackNode===n?Uk.bind(null,e):null)}function Uv(e,t){if(Cd())return null;Ek(e,t,!0)}function $E(){VE(function(){(je&6)!==0?dm(S1,HE):$k()})}function Jm(){if(Ko===0){var e=Gi;e===0&&(e=Zu,Zu<<=1,(Zu&261888)===0&&(Zu=256)),Ko=e}return Ko}function jv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:yh(e)}function IE(e,t,n,r,a){if(t==="submit"&&n&&n.stateNode===a){var o=jv((a[lr]||null).action),i=r.submitter;i&&(t=(t=i[lr]||null)?jv(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var l=new pd("action","action",null,r,a);e.push({event:l,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ko!==0){var s=new FormData(a,i);Cb(n,{pending:!0,data:s,method:a.method,action:o},null,s)}}else typeof o=="function"&&(l.preventDefault(),s=new FormData(a,i),Cb(n,{pending:!0,data:s,method:a.method,action:o},o,s))},currentTarget:a}]})}}for(dh=0;dh<gb.length;dh++)ph=gb[dh],Xv=ph.toLowerCase(),Yv=ph[0].toUpperCase()+ph.slice(1),pa(Xv,"on"+Yv);var ph,Xv,Yv,dh;pa(Q1,"onAnimationEnd");pa(J1,"onAnimationIteration");pa(ew,"onAnimationStart");pa("dblclick","onDoubleClick");pa("focusin","onFocus");pa("focusout","onBlur");pa(W3,"onTransitionRun");pa(Z3,"onTransitionStart");pa(Q3,"onTransitionCancel");pa(tw,"onTransitionEnd");ps("onMouseEnter",["mouseout","mouseover"]);ps("onMouseLeave",["mouseout","mouseover"]);ps("onPointerEnter",["pointerout","pointerover"]);ps("onPointerLeave",["pointerout","pointerover"]);Ji("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ji("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ji("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ji("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ji("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ji("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),UE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xc));function jk(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=c;try{o(a)}catch(u){jh(u)}a.currentTarget=null,o=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,c=l.currentTarget,l=l.listener,s!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=c;try{o(a)}catch(u){jh(u)}a.currentTarget=null,o=s}}}}function Ee(e,t){var n=t[H0];n===void 0&&(n=t[H0]=new Set);var r=e+"__bubble";n.has(r)||(Xk(t,e,2,!1),n.add(r))}function Kf(e,t,n){var r=0;t&&(r|=4),Xk(n,e,r,t)}var fh="_reactListening"+Math.random().toString(36).slice(2);function eg(e){if(!e[fh]){e[fh]=!0,O1.forEach(function(n){n!=="selectionchange"&&(UE.has(n)||Kf(n,!1,e),Kf(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[fh]||(t[fh]=!0,Kf("selectionchange",!1,t))}}function Xk(e,t,n,r){switch(d2(t)){case 2:var a=B8;break;case 8:a=O8;break;default:a=lg}n=a.bind(null,t,n,e),a=void 0,!pb||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Vf(e,t,n,r,a){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===a)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===a)return;i=i.return}for(;l!==null;){if(i=Hi(l),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){r=o=i;continue e}l=l.parentNode}}r=r.return}j1(function(){var c=o,u=mm(n),d=[];e:{var h=nw.get(e);if(h!==void 0){var p=pd,f=e;switch(e){case"keypress":if(vh(n)===0)break e;case"keydown":case"keyup":p=A3;break;case"focusin":f="focus",p=Rf;break;case"focusout":f="blur",p=Rf;break;case"beforeblur":case"afterblur":p=Rf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=P0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=f3;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=R3;break;case Q1:case J1:case ew:p=g3;break;case tw:p=O3;break;case"scroll":case"scrollend":p=d3;break;case"wheel":p=_3;break;case"copy":case"cut":case"paste":p=x3;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=G0;break;case"submit":p=E3;break;case"toggle":case"beforetoggle":p=H3}var y=(t&4)!==0,x=!y&&(e==="scroll"||e==="scrollend"),b=y?h!==null?h+"Capture":null:h;y=[];for(var g=c,m;g!==null;){var v=g;if(m=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||m===null||b===null||(v=Lc(g,b),v!=null&&y.push(Yc(g,v,m))),x)break;g=g.return}0<y.length&&(h=new p(h,f,null,n,u),d.push({event:h,listeners:y}))}}if((t&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",p&&n!==db&&(f=n.relatedTarget||n.fromElement)&&(Hi(f)||f[Ns]))break e;(h||p)&&(f=u.window===u?u:(p=u.ownerDocument)?p.defaultView||p.parentWindow:window,h?(p=n.relatedTarget||n.toElement,h=c,p=p?Hi(p):null,p!==null&&(x=Vc(p),y=p.tag,p!==x||y!==5&&y!==27&&y!==6)&&(p=null)):(h=null,p=c),h!==p&&(y=P0,v="onMouseLeave",b="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(y=G0,v="onPointerLeave",b="onPointerEnter",g="pointer"),x=h==null?f:gc(h),m=p==null?f:gc(p),f=new y(v,g+"leave",h,n,u),f.target=x,f.relatedTarget=m,v=null,Hi(u)===c&&(y=new y(b,g+"enter",p,n,u),y.target=m,y.relatedTarget=x,v=y),x=v,y=h&&p?eb(h,p,jE):null,h!==null&&Fv(d,f,h,y,!1),p!==null&&x!==null&&Fv(d,x,p,y,!0)))}e:{if(h=c?gc(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var w=Z0;else if(W0(h))if(G1)w=G3;else{w=P3;var k=F3}else p=h.nodeName,!p||p.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&bm(c.elementType)&&(w=Z0):w=q3;if(w&&(w=w(e,c))){q1(d,w,n,u);break e}k&&k(e,h,c)}switch(k=c?gc(c):window,e){case"focusin":(W0(k)||k.contentEditable==="true")&&(Vl=k,bb=c,kc=null);break;case"focusout":kc=bb=Vl=null;break;case"mousedown":mb=!0;break;case"contextmenu":case"mouseup":case"dragend":mb=!1,tv(d,n,u);break;case"selectionchange":if(V3)break;case"keydown":case"keyup":tv(d,n,u)}var T;if(xm)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else Kl?F1(e,n)&&(A="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(A="onCompositionStart");A&&(Y1&&n.locale!=="ko"&&(Kl||A!=="onCompositionStart"?A==="onCompositionEnd"&&Kl&&(T=X1()):(Fo=u,gm="value"in Fo?Fo.value:Fo.textContent,Kl=!0)),k=sd(c,A),0<k.length&&(A=new q0(A,e,null,n,u),d.push({event:A,listeners:k}),T?A.data=T:(T=P1(n),T!==null&&(A.data=T)))),(T=I3?U3(e,n):j3(e,n))&&(A=sd(c,"onBeforeInput"),0<A.length&&(k=new q0("onBeforeInput","beforeinput",null,n,u),d.push({event:k,listeners:A}),k.data=T)),IE(d,e,c,n,u)}jk(d,t)})}function Yc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function sd(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||o===null||(a=Lc(e,n),a!=null&&r.unshift(Yc(e,a,o)),a=Lc(e,t),a!=null&&r.push(Yc(e,a,o))),e.tag===3)return r;e=e.return}return[]}function jE(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Fv(e,t,n,r,a){for(var o=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,c=l.stateNode;if(l=l.tag,s!==null&&s===r)break;l!==5&&l!==26&&l!==27||c===null||(s=c,a?(c=Lc(n,o),c!=null&&i.unshift(Yc(n,c,s))):a||(c=Lc(n,o),c!=null&&i.push(Yc(n,c,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var XE=/\r\n?/g,YE=/\u0000|\uFFFD/g;function Pv(e){return(typeof e=="string"?e:""+e).replace(XE,`
`).replace(YE,"")}function Yk(e,t){return t=Pv(t),Pv(e)===t}function Ge(e,t,n,r,a,o){switch(n){case"children":if(typeof r=="string")t==="body"||t==="textarea"&&r===""||fs(e,r);else if(typeof r=="number"||typeof r=="bigint")t!=="body"&&fs(e,""+r);else return;break;case"className":eh(e,"class",r);break;case"tabIndex":eh(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":eh(e,n,r);break;case"style":U1(e,r,o);return;case"data":if(t!=="object"){eh(e,"data",r);break}case"src":case"href":if(r===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(n);break}r=yh(r),e.setAttribute(n,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Ge(e,t,"name",a.name,a,null),Ge(e,t,"formEncType",a.formEncType,a,null),Ge(e,t,"formMethod",a.formMethod,a,null),Ge(e,t,"formTarget",a.formTarget,a,null)):(Ge(e,t,"encType",a.encType,a,null),Ge(e,t,"method",a.method,a,null),Ge(e,t,"target",a.target,a,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(n);break}r=yh(r),e.setAttribute(n,r);break;case"onClick":r!=null&&(e.onclick=Ba);return;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(D(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(D(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}n=yh(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,r):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":r===!0?e.setAttribute(n,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,r):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case"popover":Ee("beforetoggle",e),Ee("toggle",e),gh(e,"popover",r);break;case"xlinkActuate":to(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":to(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":to(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":to(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":to(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":to(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":to(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":to(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":to(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":gh(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=u3.get(n)||n,gh(e,n,r);else return}$e=!0}function Jb(e,t,n,r,a,o){switch(n){case"style":U1(e,r,o);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(D(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(D(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof r=="string")fs(e,r);else if(typeof r=="number"||typeof r=="bigint")fs(e,""+r);else return;break;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Ba);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!L1.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),o=n.slice(2,a?n.length-7:void 0),t=e[lr]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,a),typeof r=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}$e=!0,n in e?e[n]=r:r===!0?e.setAttribute(n,""):gh(e,n,r)}return}$e=!0}function vn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",e),Ee("load",e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":r=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(D(137,t));default:Ge(e,t,o,i,n,null)}}a&&Ge(e,t,"srcSet",n.srcSet,n,null),r&&Ge(e,t,"src",n.src,n,null);return;case"input":Ee("invalid",e);var l=o=i=a=null,s=null,c=null;for(r in n)if(n.hasOwnProperty(r)){var u=n[r];if(u!=null)switch(r){case"name":a=u;break;case"type":i=u;break;case"checked":s=u;break;case"defaultChecked":c=u;break;case"value":o=u;break;case"defaultValue":l=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(D(137,t));break;default:Ge(e,t,r,u,n,null)}}H1(e,o,l,s,c,i,a,!1);return;case"select":Ee("invalid",e),r=i=o=null;for(a in n)if(n.hasOwnProperty(a)&&(l=n[a],l!=null))switch(a){case"value":o=l;break;case"defaultValue":i=l;break;case"multiple":r=l;default:Ge(e,t,a,l,n,null)}t=o,n=i,e.multiple=!!r,t!=null?rs(e,!!r,t,!1):n!=null&&rs(e,!!r,n,!0);return;case"textarea":Ee("invalid",e),o=a=r=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":r=l;break;case"defaultValue":a=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(D(91));break;default:Ge(e,t,i,l,n,null)}I1(e,r,a,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(r=n[s],r!=null)&&(s==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":Ge(e,t,s,r,n,null));return;case"dialog":Ee("beforetoggle",e),Ee("toggle",e),Ee("cancel",e),Ee("close",e);break;case"iframe":case"object":Ee("load",e);break;case"video":case"audio":for(r=0;r<Xc.length;r++)Ee(Xc[r],e);break;case"image":Ee("error",e),Ee("load",e);break;case"details":Ee("toggle",e);break;case"embed":case"source":case"link":Ee("error",e),Ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(r=n[c],r!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(D(137,t));default:Ge(e,t,c,r,n,null)}return;default:if(bm(t)){for(u in n)n.hasOwnProperty(u)&&(r=n[u],r!==void 0&&Jb(e,t,u,r,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null&&Ge(e,t,l,r,n,null))}var FE={};function PE(e,t,n,r){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,o=null,i=null,l=null,s=null,c=null,u=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=d;default:r.hasOwnProperty(p)||Ge(e,t,p,null,r,d)}}for(var h in r){var p=r[h];if(d=n[h],r.hasOwnProperty(h)&&(p!=null||d!=null))switch(h){case"type":p!==d&&($e=!0),o=p;break;case"name":p!==d&&($e=!0),a=p;break;case"checked":p!==d&&($e=!0),c=p;break;case"defaultChecked":p!==d&&($e=!0),u=p;break;case"value":p!==d&&($e=!0),i=p;break;case"defaultValue":p!==d&&($e=!0),l=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(D(137,t));break;default:p!==d&&Ge(e,t,h,p,r,d)}}hb(e,i,l,s,c,u,o,a);return;case"select":p=i=l=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":p=s;default:r.hasOwnProperty(o)||Ge(e,t,o,null,r,s)}for(a in r)if(o=r[a],s=n[a],r.hasOwnProperty(a)&&(o!=null||s!=null))switch(a){case"value":o!==s&&($e=!0),h=o;break;case"defaultValue":o!==s&&($e=!0),l=o;break;case"multiple":o!==s&&($e=!0),i=o;default:o!==s&&Ge(e,t,a,o,r,s)}t=l,n=i,r=p,h!=null?rs(e,!!n,h,!1):!!r!=!!n&&(t!=null?rs(e,!!n,t,!0):rs(e,!!n,n?[]:"",!1));return;case"textarea":p=h=null;for(l in n)if(a=n[l],n.hasOwnProperty(l)&&a!=null&&!r.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Ge(e,t,l,null,r,a)}for(i in r)if(a=r[i],o=n[i],r.hasOwnProperty(i)&&(a!=null||o!=null))switch(i){case"value":a!==o&&($e=!0),h=a;break;case"defaultValue":a!==o&&($e=!0),p=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(D(91));break;default:a!==o&&Ge(e,t,i,a,r,o)}$1(e,h,p);return;case"option":for(var f in n)h=n[f],n.hasOwnProperty(f)&&h!=null&&!r.hasOwnProperty(f)&&(f==="selected"?e.selected=!1:Ge(e,t,f,null,r,h));for(s in r)h=r[s],p=n[s],r.hasOwnProperty(s)&&h!==p&&(h!=null||p!=null)&&(s==="selected"?(h!==p&&($e=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol"):Ge(e,t,s,h,r,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in n)h=n[y],n.hasOwnProperty(y)&&h!=null&&!r.hasOwnProperty(y)&&Ge(e,t,y,null,r,h);for(c in r)if(h=r[c],p=n[c],r.hasOwnProperty(c)&&h!==p&&(h!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(D(137,t));break;default:Ge(e,t,c,h,r,p)}return;default:if(bm(t)){for(var x in n)h=n[x],n.hasOwnProperty(x)&&h!==void 0&&!r.hasOwnProperty(x)&&Jb(e,t,x,void 0,r,h);for(u in r)h=r[u],p=n[u],!r.hasOwnProperty(u)||h===p||h===void 0&&p===void 0||Jb(e,t,u,h,r,p);return}}for(var b in n)h=n[b],n.hasOwnProperty(b)&&h!=null&&!r.hasOwnProperty(b)&&Ge(e,t,b,null,r,h);for(d in r)h=r[d],p=n[d],!r.hasOwnProperty(d)||h===p||h==null&&p==null||Ge(e,t,d,h,r,p)}function qv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function qE(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),r=0;r<n.length;r++){var a=n[r],o=a.transferSize,i=a.initiatorType,l=a.duration;if(o&&l&&qv(i)){for(i=0,l=a.responseEnd,r+=1;r<n.length;r++){var s=n[r],c=s.startTime;if(c>l)break;var u=s.transferSize,d=s.initiatorType;u&&qv(d)&&(s=s.responseEnd,i+=u*(s<l?1:(l-c)/(s-c)))}if(--r,t+=8*(o+i)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var em=null,tm=null;function Fc(e){return e.nodeType===9?e:e.ownerDocument}function Gv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Fk(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Pk(e,t,n,r){return n=Fc(n).createElement(e),n[mn]=r,n[lr]=t,vn(n,e,t),an(n),n}function nm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wf=null;function GE(){var e=window.event;return e&&e.type==="popstate"?e===Wf?!1:(Wf=e,!0):(Wf=null,!1)}var tg=typeof setTimeout=="function"?setTimeout:void 0,KE=typeof clearTimeout=="function"?clearTimeout:void 0,Kv=typeof Promise=="function"?Promise:void 0,Vv=typeof requestAnimationFrame=="function"?requestAnimationFrame:tg,VE=typeof queueMicrotask=="function"?queueMicrotask:typeof Kv<"u"?function(e){return Kv.resolve(null).then(e).catch(WE)}:tg;function WE(e){setTimeout(function(){throw e})}function hi(e){return e==="head"}function Wv(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(r===0){e.removeChild(a),Ts(t);return}r--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")r++;else if(n==="html")Qf(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Qf(n);for(var o=n.firstChild;o;){var i=o.nextSibling,l=o.nodeName;o[Jc]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&Qf(e.ownerDocument.body);n=a}while(n);Ts(t)}function Zv(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=r}while(n)}function qk(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var r=1;else for(var a=r=0;a<t.length;a++){var o=t[a];0<o.width&&0<o.height&&r++}r===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Gk(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Kk(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function rm(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Kk(t,n,e)}function ZE(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Kk(t,n,e)}function QE(e){return e.documentElement.clientHeight}function JE(e){this.addEventListener("load",e),this.addEventListener("error",e)}function e8(e,t,n,r,a,o,i,l,s){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var h=c.defaultView,p=h.navigation&&h.navigation.transition,f=c.fonts.status;r();var y=[];if(f==="loaded"&&(QE(c),c.fonts.status==="loading"&&y.push(c.fonts.ready)),f=y.length,e!==null)for(var x=e.suspenseyImages,b=0,g=0;g<x.length;g++){var m=x[g];if(!m.complete){var v=m.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<h.innerHeight&&v.left<h.innerWidth){if(b+=i2(m),b>Oh){y.length=f;break}m=new Promise(JE.bind(m)),y.push(m)}}}if(0<y.length)return h=Promise.race([Promise.all(y),new Promise(function(w){return setTimeout(w,500)})]).then(a,a),(p?Promise.allSettled([p.finished,h]):h).then(o,o);if(a(),p)return p.finished.then(o,o);o()},types:n});c.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var h=c.documentElement.getAnimations({subtree:!0}),p=0;p<h.length;p++){var f=h[p],y=f.effect,x=y.pseudoElement;if(x!=null&&x.startsWith("::view-transition")){d.push(f),f=y.getKeyframes();for(var b=x=void 0,g=!0,m=0;m<f.length;m++){var v=f[m],w=v.width;if(x===void 0)x=w;else if(x!==w){g=!1;break}if(w=v.height,b===void 0)b=w;else if(b!==w){g=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}g&&x!==void 0&&b!==void 0&&(y.setKeyframes(f),g=getComputedStyle(y.target,y.pseudoElement),g.width!==x||g.height!==b)&&(g=f[0],g.width=x,g.height=b,g=f[f.length-1],g.width=x,g.height=b,y.setKeyframes(f))}}i()},function(h){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&s(h)}finally{r(),a(),i()}}),u.finished.finally(function(){for(var h=0;h<d.length;h++)d[h].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),l()}),u}catch{return r(),a(),i(),null}}function $i(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}$i.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:nt({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};$i.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],a=0;a<n.length;a++){var o=n[a].effect;o!==null&&o.target===e&&o.pseudoElement===t&&r.push(n[a])}return r};$i.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Vk(e){return{name:e,group:new $i("group",e),imagePair:new $i("image-pair",e),old:new $i("old",e),new:new $i("new",e)}}function Ar(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ar.prototype.addEventListener=function(e,t,n){var r=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(Wk(o,e,t,n)===-1){var i=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),r!==null&&(a=i.removeEventListener.bind(i,e,t,n),r.addEventListener("abort",a,{once:!0}),a=r.removeEventListener.bind(r,"abort",a)),r=vs(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:a}),ir(this._fragmentFiber.child,!1,t8,e,l,r)}this._eventListeners=o}};function t8(e,t,n,r){return Kt(e).addEventListener(t,n,r),!1}Ar.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Wk(r,e,t,n),t!==-1)){var a=r[t];n=a.attachedListener;var o=a.cleanup;a=vs(a.optionsOrUseCapture),ir(this._fragmentFiber.child,!1,n8,e,n,a),r.splice(t,1),o!==null&&o()}};function n8(e,t,n,r){return Kt(e).removeEventListener(t,n,r),!1}function vs(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Qv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Wk(e,t,n,r){if(e.length===0)return-1;r=Qv(r);for(var a=0;a<e.length;a++){var o=e[a];if(o.type===t&&o.listener===n&&Qv(o.optionsOrUseCapture)===r)return a}return-1}Ar.prototype.dispatchEvent=function(e){var t=Qi(this._fragmentFiber);if(t===null)return!0;t=Kt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var o=n[a];r.addEventListener(o.type,o.attachedListener,vs(o.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(a=0;a<n.length;a++)o=n[a],r.removeEventListener(o.type,o.attachedListener,vs(o.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)};Ar.prototype.focus=function(e){ir(this._fragmentFiber.child,!0,Zk,e,void 0,void 0)};function Zk(e,t){return e.tag===6?!1:(e=Kt(e),f8(e,t))}Ar.prototype.focusLast=function(e){var t=[];ir(this._fragmentFiber.child,!0,ng,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Zk(t[n],e);n--);};function ng(e,t){return t.push(e),!1}Ar.prototype.blur=function(){var e=Qi(this._fragmentFiber);e!==null&&(e=Kt(e),e=Fc(e).activeElement,e!==null&&ir(this._fragmentFiber.child,!1,r8,e,void 0,void 0))};function r8(e,t){return e.tag===6?!1:(e=Kt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ar.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ir(this._fragmentFiber.child,!1,a8,e,void 0,void 0)};function a8(e,t){return e.tag===6||(e=Kt(e),t.observe(e)),!1}Ar.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),ir(this._fragmentFiber.child,!1,o8,e,void 0,void 0);for(var n=t=0;n<ha.length;n++){var r=ha[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):ha[t++]=r}ha.length=t}};function o8(e,t){return e.tag===6||(e=Kt(e),t.unobserve(e)),!1}var ha=[],Zf=!1;function i8(e,t,n){ha.push({fragmentInstance:e,observer:t,instance:n}),Zf||(Zf=!0,b8(function(){Zf=!1;var r=ha;ha=[];for(var a=0;a<r.length;a++){var o=r[a];o.observer.unobserve(o.instance)}}))}Ar.prototype.getClientRects=function(){var e=[];return ir(this._fragmentFiber.child,!1,l8,e,void 0,void 0),e};function l8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=Kt(e),t.push.apply(t,e.getClientRects());return!1}Ar.prototype.getRootNode=function(e){var t=Qi(this._fragmentFiber);return t===null?this:Kt(t).getRootNode(e)};Ar.prototype.compareDocumentPosition=function(e){var t=Qi(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ir(this._fragmentFiber.child,!1,ng,n,void 0,void 0);var r=Kt(t);if(n.length===0){if(n=r,R0(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=r=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=x1(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=Kt(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Kt(n[0]),a=Kt(n[n.length-1]);var o=R0(this._fragmentFiber)?t.parentElement:r;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),l=a.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=r&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||o&&a===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!o&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||s8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function s8(e,t,n,r,a){var o=Hi(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=a.ownerDocument,a===o||a===o.documentElement||a===o.body;e:{for(o=t,t=Qi(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=eb(n,o,B0),t===null?t=!1:(ir(t,!0,$C,o,n),o=Fl,Fl=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===r)&&(t=eb(r,o,B0),t===null?t=!1:(ir(t,!0,IC,o,r),o=Fl,Jf=Fl=null,t=o!==null)),t):!1}function Jv(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ar.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(D(566));var t=[];ir(this._fragmentFiber.child,!1,ng,t,void 0,void 0);var n=e!==!1;if(t.length===0){var r=x1(this._fragmentFiber);if(r=n?r[1]||r[0]||Qi(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=Kt(r),Jv(e,n);return}if(r=Kt(r),r.nodeType!==9){if(r.nodeType===11){n="host"in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=Kt(a),Jv(a,n)):Kt(a).scrollIntoView(e),r+=n?-1:1}};function c8(e,t){return e=Kt(e),Qk(e,t),!1}function Qk(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Jk(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];e.addEventListener(a.type,a.attachedListener,vs(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,l=0;l<ha.length;l++){var s=ha[l];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(ha[i++]=s)}ha.length=i,o.observe(e)}),Qk(e,t))}function u8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];e.removeEventListener(a.type,a.attachedListener,vs(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?i8(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function am(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":am(n),dd(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function h8(e,t,n,r){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Jc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Xr(e.nextSibling),e===null)break}return null}function d8(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Xr(e.nextSibling),e===null))return null;return e}function e2(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Xr(e.nextSibling),e===null))return null;return e}function om(e){return e.data==="$?"||e.data==="$~"}function rg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function p8(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var r=function(){t(),n.removeEventListener("DOMContentLoaded",r)};n.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Xr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var im=null;function e1(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Xr(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function t1(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function f8(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return r}function b8(e){Vv(function(){Vv(function(t){return e(t)})})}function t2(e,t,n){switch(t=Fc(n),e){case"html":if(e=t.documentElement,!e)throw Error(D(452));return e;case"head":if(e=t.head,!e)throw Error(D(453));return e;case"body":if(e=t.body,!e)throw Error(D(454));return e;default:throw Error(D(451))}}function n2(e,t,n){for(var r in n){var a=n[r];n.hasOwnProperty(r)&&a!=null&&Ge(e,t,r,null,FE,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ba&&(e.onclick=null),dd(e)}function Qf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);dd(e)}var Yr=new Map,n1=new Set;function Pc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var mo=Xe.d;Xe.d={f:m8,r:g8,D:y8,C:x8,L:v8,m:w8,X:S8,S:k8,M:T8};function m8(){var e=mo.f(),t=Ad();return e||t}function g8(e){var t=As(e);t!==null&&t.tag===5&&t.type==="form"?Uw(t):mo.r(e)}var zs=typeof document>"u"?null:document;function r2(e,t,n){var r=zs;if(r&&typeof t=="string"&&t){var a=Ir(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),n1.has(a)||(n1.add(a),e={rel:e,crossOrigin:n,href:t},r.querySelector(a)===null&&(t=r.createElement("link"),vn(t,"link",e),an(t),r.head.appendChild(t)))}}function y8(e){mo.D(e),r2("dns-prefetch",e,null)}function x8(e,t){mo.C(e,t),r2("preconnect",e,t)}function v8(e,t,n){mo.L(e,t,n);var r=zs;if(r&&e&&t){var a='link[rel="preload"][as="'+Ir(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Ir(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Ir(n.imageSizes)+'"]')):a+='[href="'+Ir(e)+'"]';var o=a;switch(t){case"style":o=ws(e);break;case"script":o=Rs(e)}if(!(Yr.has(o)||(e=nt({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Yr.set(o,e),r.querySelector(a)!==null||t==="style"&&r.querySelector(ou(o))||t==="script"&&r.querySelector(iu(o))))){var i=r.createElement("link");vn(i,"link",e),t==="style"&&(i[Uh]=!0,i.onload=i.onerror=function(){B1(i)}),an(i),r.head.appendChild(i)}}}function w8(e,t){mo.m(e,t);var n=zs;if(n&&e){var r=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Ir(r)+'"][href="'+Ir(e)+'"]',o=a;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Rs(e)}if(!Yr.has(o)&&(e=nt({rel:"modulepreload",href:e},t),Yr.set(o,e),n.querySelector(a)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(iu(o)))return}r=n.createElement("link"),vn(r,"link",e),an(r),n.head.appendChild(r)}}}function k8(e,t,n){mo.S(e,t,n);var r=zs;if(r&&e){var a=ns(r).hoistableStyles,o=ws(e);t=t||"default";var i=a.get(o);if(!i){var l={loading:0,preload:null};if(i=r.querySelector(ou(o)))l.loading=5;else{e=nt({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Yr.get(o))&&ag(e,n);var s=i=r.createElement("link");an(s),vn(s,"link",e),s._p=new Promise(function(c,u){s.onload=c,s.onerror=u}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Rh(i,t,r)}i={type:"stylesheet",instance:i,count:1,state:l},a.set(o,i)}}}function S8(e,t){mo.X(e,t);var n=zs;if(n&&e){var r=ns(n).hoistableScripts,a=Rs(e),o=r.get(a);o||(o=n.querySelector(iu(a)),o||(e=nt({src:e,async:!0},t),(t=Yr.get(a))&&og(e,t),o=n.createElement("script"),an(o),vn(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}function T8(e,t){mo.M(e,t);var n=zs;if(n&&e){var r=ns(n).hoistableScripts,a=Rs(e),o=r.get(a);o||(o=n.querySelector(iu(a)),o||(e=nt({src:e,async:!0,type:"module"},t),(t=Yr.get(a))&&og(e,t),o=n.createElement("script"),an(o),vn(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}function r1(e,t,n,r){var a=(a=Vo.current)?Pc(a):null;if(!a)throw Error(D(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=ws(n.href),t=ns(a).hoistableStyles,r=t.get(n),r||(r={type:"style",instance:null,count:0,state:null},t.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ws(n.href);var o=ns(a).hoistableStyles,i=o.get(e);if(i||(a=a.ownerDocument||a,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=a.querySelector(ou(e)))?o._p||(i.instance=o,i.state.loading=5):(o=Yr.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Yr.set(e,o)),N8(a,e,o,i.state))),t&&r===null)throw Error(D(528,""));return i}if(t&&r!==null)throw Error(D(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Rs(n),t=ns(a).hoistableScripts,r=t.get(n),r||(r={type:"script",instance:null,count:0,state:null},t.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(D(444,e))}}function ws(e){return'href="'+Ir(e)+'"'}function ou(e){return'link[rel="stylesheet"]['+e+"]"}function a2(e){return nt({},e,{"data-precedence":e.precedence,precedence:null})}function N8(e,t,n,r){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Uh]!==!0){r.loading=1;return}}else t=e.createElement("link"),t[Uh]=!0,t.onload=t.onerror=B1.bind(null,t),vn(t,"link",n),an(t),e.head.appendChild(t);r.preload=t,t.addEventListener("load",function(){return r.loading|=1}),t.addEventListener("error",function(){return r.loading|=2})}function Rs(e){return'[src="'+Ir(e)+'"]'}function iu(e){return"script[async]"+e}function a1(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var r=e.querySelector('style[data-href~="'+Ir(n.href)+'"]');if(r)return t.instance=r,an(r),r;var a=nt({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),an(r),vn(r,"style",a),Rh(r,n.precedence,e),t.instance=r;case"stylesheet":a=ws(n.href);var o=e.querySelector(ou(a));if(o)return t.state.loading|=4,t.instance=o,an(o),o;r=a2(n),(a=Yr.get(a))&&ag(r,a),o=(e.ownerDocument||e).createElement("link"),an(o);var i=o;return i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),vn(o,"link",r),t.state.loading|=4,Rh(o,n.precedence,e),t.instance=o;case"script":return o=Rs(n.src),(a=e.querySelector(iu(o)))?(t.instance=a,an(a),a):(r=n,(a=Yr.get(o))&&(r=nt({},n),og(r,a)),e=e.ownerDocument||e,a=e.createElement("script"),an(a),vn(a,"link",r),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(D(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(r=t.instance,t.state.loading|=4,Rh(r,n.precedence,e));return t.instance}function Rh(e,t,n){for(var r=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=r.length?r[r.length-1]:null,o=a,i=0;i<r.length;i++){var l=r[i];if(l.dataset.precedence===t)o=l;else if(o!==a)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function ag(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function og(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Bh=null;function o1(e,t,n){if(Bh===null){var r=new Map,a=Bh=new Map;a.set(n,r)}else a=Bh,r=a.get(n),r||(r=new Map,a.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var o=n[a];if(!(o[Jc]||o[mn]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var l=r.get(i);l?l.push(o):r.set(i,[o])}}return r}function lm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function A8(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function i1(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function o2(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function i2(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function l1(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=i2(t),e.suspenseyImages.push(t)),e=E8.bind(e),t.decode().then(e,e))}function M8(e,t,n,r){if(n.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=ws(r.href),o=t.querySelector(ou(a));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=qc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,an(o);return}o=t.ownerDocument||t,r=a2(r),(a=Yr.get(a))&&ag(r,a),o=o.createElement("link"),an(o);var i=o;i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),vn(o,"link",r),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=qc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Oh=0;function C8(e,t){return e.stylesheets&&e.count===0&&Lh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Lh(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Oh===0&&(Oh=62500*qE());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Lh(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Oh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(a)}}:null}function l2(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Lh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function qc(){this.count--,l2(this)}function E8(){this.imgCount--,l2(this)}var cd=null;function Lh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,cd=new Map,t.forEach(z8,e),cd=null,qc.call(e))}function z8(e,t){if(!(t.state.loading&4)){var n=cd.get(e);if(n)var r=n.get(null);else{n=new Map,cd.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<a.length;o++){var i=a[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),r=i)}r&&n.set(null,r)}a=t.instance,i=a.getAttribute("data-precedence"),o=n.get(i)||r,o===r&&n.set(null,a),n.set(i,a),this.count++,r=qc.bind(this),a.addEventListener("load",r),a.addEventListener("error",r),o?o.parentNode.insertBefore(a,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var ks={$$typeof:Ra,Provider:null,Consumer:null,_currentValue:Ii,_currentValue2:Ii,_threadCount:0};function R8(e,t,n,r,a,o,i,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Af(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Af(0),this.hiddenUpdates=Af(null),this.identifierPrefix=r,this.onUncaughtError=a,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function s2(e,t,n,r,a,o,i,l,s,c,u,d){return e=new R8(e,t,n,i,s,c,u,d,l),t=1,o===!0&&(t|=24),o=ar(3,null,null,t),e.current=o,o.stateNode=e,t=Nm(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:r,isDehydrated:n,cache:t},Cm(o),e}function c2(e){return e?(e=Ql,e):Ql}function u2(e,t,n,r,a,o){a=c2(a),r.context===null?r.context=a:r.pendingContext=a,r=Zo(t),r.payload={element:n},o=o===void 0?null:o,o!==null&&(r.callback=o),n=Qo(e,r,t),n!==null&&(or(n,e,t),Tc(n,e,t))}function s1(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ig(e,t){s1(e,t),(e=e.alternate)&&s1(e,t)}function h2(e){if(e.tag===13||e.tag===31){var t=tl(e,67108864);t!==null&&or(t,e,67108864),ig(e,67108864)}}function c1(e){if(e.tag===13||e.tag===31){var t=Tr();t=pm(t);var n=tl(e,t);n!==null&&or(n,e,t),ig(e,t)}}var Ss=!0;function B8(e,t,n,r){var a=me.T;me.T=null;var o=Xe.p;try{Xe.p=2,lg(e,t,n,r)}finally{Xe.p=o,me.T=a}}function O8(e,t,n,r){var a=me.T;me.T=null;var o=Xe.p;try{Xe.p=8,lg(e,t,n,r)}finally{Xe.p=o,me.T=a}}function lg(e,t,n,r){if(Ss){var a=sm(r);if(a===null)Vf(e,t,r,ud,n),u1(e,r);else if(_8(a,e,t,n,r))r.stopPropagation();else if(u1(e,r),t&4&&-1<L8.indexOf(e)){for(;a!==null;){var o=As(a);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=Li(o.pendingLanes);if(i!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;i;){var s=1<<31-Sr(i);l.entanglements[1]|=s,i&=~s}Ia(o),(je&6)===0&&(ad=wr()+500,au(0,!1))}}break;case 31:case 13:l=tl(o,2),l!==null&&or(l,o,2),Ad(),ig(o,2)}if(o=sm(r),o===null&&Vf(e,t,r,ud,n),o===a)break;a=o}a!==null&&r.stopPropagation()}else Vf(e,t,r,null,n)}}function sm(e){return e=mm(e),sg(e)}var ud=null;function sg(e){if(ud=null,e=Hi(e),e!==null){var t=Vc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=m1(t),e!==null)return e;e=null}else if(n===31){if(e=g1(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ud=e,null}function d2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(KC()){case S1:return 2;case T1:return 8;case Ih:case VC:return 32;case N1:return 268435456;default:return 32}default:return 32}}var cm=!1,ni=null,ri=null,ai=null,Gc=new Map,Kc=new Map,Xo=[],L8="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function u1(e,t){switch(e){case"focusin":case"focusout":ni=null;break;case"dragenter":case"dragleave":ri=null;break;case"mouseover":case"mouseout":ai=null;break;case"pointerover":case"pointerout":Gc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Kc.delete(t.pointerId)}}function pc(e,t,n,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},t!==null&&(t=As(t),t!==null&&h2(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function _8(e,t,n,r,a){switch(t){case"focusin":return ni=pc(ni,e,t,n,r,a),!0;case"dragenter":return ri=pc(ri,e,t,n,r,a),!0;case"mouseover":return ai=pc(ai,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return Gc.set(o,pc(Gc.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,Kc.set(o,pc(Kc.get(o)||null,e,t,n,r,a)),!0}return!1}function p2(e){var t=Hi(e.target);if(t!==null){var n=Vc(t);if(n!==null){if(t=n.tag,t===13){if(t=m1(n),t!==null){e.blockedOn=t,D0(e.priority,function(){c1(n)});return}}else if(t===31){if(t=g1(n),t!==null){e.blockedOn=t,D0(e.priority,function(){c1(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function _h(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=sm(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);db=r,n.target.dispatchEvent(r),db=null}else return t=As(n),t!==null&&h2(t),e.blockedOn=n,!1;t.shift()}return!0}function h1(e,t,n){_h(e)&&n.delete(t)}function D8(){cm=!1,ni!==null&&_h(ni)&&(ni=null),ri!==null&&_h(ri)&&(ri=null),ai!==null&&_h(ai)&&(ai=null),Gc.forEach(h1),Kc.forEach(h1)}function bh(e,t){e.blockedOn===t&&(e.blockedOn=null,cm||(cm=!0,Vt.unstable_scheduleCallback(Vt.unstable_NormalPriority,D8)))}var mh=null;function d1(e){mh!==e&&(mh=e,Vt.unstable_scheduleCallback(Vt.unstable_NormalPriority,function(){mh===e&&(mh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],a=e[t+2];if(typeof r!="function"){if(sg(r||n)===null)continue;break}var o=As(n);o!==null&&(e.splice(t,3),t-=3,Cb(o,{pending:!0,data:a,method:n.method,action:r},r,a))}}))}function Ts(e){function t(s){return bh(s,e)}ni!==null&&bh(ni,e),ri!==null&&bh(ri,e),ai!==null&&bh(ai,e),Gc.forEach(t),Kc.forEach(t);for(var n=0;n<Xo.length;n++){var r=Xo[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Xo.length&&(n=Xo[0],n.blockedOn===null);)p2(n),n.blockedOn===null&&Xo.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var a=n[r],o=n[r+1],i=a[lr]||null;if(typeof o=="function")i||d1(n);else if(i){var l=null;if(o&&o.hasAttribute("formAction")){if(a=o,i=o[lr]||null)l=i.formAction;else if(sg(a)!==null)continue}else l=i.action;typeof l=="function"?n[r+1]=l:(n.splice(r,3),r-=3),d1(n)}}}function f2(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return a=i})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function cg(e){this._internalRoot=e}Ed.prototype.render=cg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(D(409));var n=t.current,r=Tr();u2(n,r,e,t,null,null)};Ed.prototype.unmount=cg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;u2(e.current,2,null,e,null,null),Ad(),t[Ns]=null}};function Ed(e){this._internalRoot=e}Ed.prototype.unstable_scheduleHydration=function(e){if(e){var t=R1();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Xo.length&&t!==0&&t<Xo[n].priority;n++);Xo.splice(n,0,e),n===0&&p2(e)}};var p1=f1.version;if(p1!=="19.3.1")throw Error(D(527,p1,"19.3.1"));Xe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(D(188)):(e=Object.keys(e).join(","),Error(D(268,e)));return e=HC(t),e=e!==null?y1(e):null,e=e===null?null:e.stateNode,e};var H8={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:me,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(fc=__REACT_DEVTOOLS_GLOBAL_HOOK__,!fc.isDisabled&&fc.supportsFiber))try{Wc=fc.inject(H8),kr=fc}catch{}var fc;zd.createRoot=function(e,t){if(!b1(e))throw Error(D(299));var n=!1,r="",a=Kw,o=Vw,i=Ww;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=s2(e,1,!1,null,null,n,r,null,a,o,i,f2),e[Ns]=t.current,eg(e),new cg(t)};zd.hydrateRoot=function(e,t,n){if(!b1(e))throw Error(D(299));var r=!1,a="",o=Kw,i=Vw,l=Ww,s=null;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=s2(e,1,!0,t,n??null,r,a,s,o,i,l,f2),t.context=c2(null),n=t.current,r=Tr(),r=pm(r),a=Zo(r),a.callback=null,Qo(n,a,r),n=r,t.current.lanes=n,Qc(t,n),Ia(t),e[Ns]=t.current,eg(e),new Ed(t)};zd.version="19.3.1"});var y2=Ta((wU,g2)=>{"use strict";function m2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m2)}catch(e){console.error(e)}}m2(),g2.exports=b2()});var vS=Ta(Rd=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dz=Symbol.for("react.transitional.element"),Hz=Symbol.for("react.fragment");function xS(e,t,n){var r=null;if(n!==void 0&&(r=""+n),t.key!==void 0&&(r=""+t.key),"key"in t){n={};for(var a in t)a!=="key"&&(n[a]=t[a])}else n=t;return t=n.ref,{$$typeof:Dz,type:e,key:r,ref:t!==void 0?t:null,props:n}}Rd.Fragment=Hz;Rd.jsx=xS;Rd.jsxs=xS});var C=Ta((bX,wS)=>{"use strict";wS.exports=vS()});var Kx=S(G(),1),iC=S(y2(),1);var x2=`/* Hermes GenUI: every class starts with hb- so nothing leaks into the app.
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
`;var v2=`/* Pieces several blocks share: cards, chips, pill buttons and the motion they use. */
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
`;var w2=`/* The block tag's own states */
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
/* While a details sheet is up (core/info/InfoSheet.tsx) the board's tools rest. A tap on a touch screen leaves the
   board "hovered", which would light them under the sheet's dim. (After the hover rules above, so it wins.) */
.hb-tag:has(.hb-info-sheet-layer) :is(.hb-expand, .hb-export, .hb-export-layer) { opacity: 0; pointer-events: none; }
/* Where a tap went when it did not reach the chat (host/spoken.tsx): one quiet line under the board. It sits in the
   reply beside the board, outside .hb-blocks and .hb-tag, and is a div, not a paragraph, so the host rules for
   reply paragraphs (their font size and gap) never reach it. */
.hb-send-note { margin: 6px 2px 0; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var k2=`/* Small pieces: heading, text, divider, badge, link, image, bar */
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
`;var S2=`.hb-source { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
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
`;var T2=`.hb-callout strong { color: var(--hb-ink); font-weight: 650; }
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
`;var N2=`/* Headline numbers */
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
/* Counting up: the figure keeps its place unseen, and the count is laid over it. Only the figure takes room, so a
   count that is for a moment wider than its figure never changes the tile's size. */
.hb-kpi-value-counting { position: relative; }
.hb-kpi-value-counting > [aria-hidden="true"] { position: absolute; left: 0; top: 0; white-space: nowrap; }
.hb-kpi-settled { opacity: 0; }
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
`;var A2=`/* Cards: a compact wall of project cards. One border, one radius, one padding per card \u2014 no nested panels. A 2-up grid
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
`;var M2=`/* Tasks: work-order / action-item cards. */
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
`;var C2=`/* Result: a delivered result card. */
.hb-result { margin: 0; padding: 14px 16px 12px; border: 1px solid var(--hb-line); border-radius: 14px; background: var(--hb-card); }
.hb-result-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 650; margin-bottom: 6px; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-result-body, :is(.hb-blocks, .hb-tag) p.hb-result-body { margin: 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.5; color: var(--hb-ink); white-space: pre-wrap; }
.hb-result-sources { margin: 10px 0 0; padding: 0 0 0 16px; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-result-sources a { color: var(--hb-accent-ink); }
.hb-result-model { margin-top: 8px; font-size: calc(10.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
`;var E2=`/* Suggestions: proposed changes to accept or skip. */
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
`;var z2=`/* Timeline */
.hb-timeline { display: flex; flex-direction: column; gap: 14px; }
.hb-timeline-group { display: flex; flex-direction: column; }
.hb-timeline-group > .hb-chip { margin-bottom: 10px; }
.hb-stop { display: grid; grid-template-columns: 46px 22px 1fr; column-gap: 8px; }
/* Times that are long words ("Afternoon") get a column that holds one whole. */
.hb-timeline[data-times="words"] .hb-stop { grid-template-columns: calc(68 * var(--hb-px, 1px)) 22px 1fr; }
.hb-timeline[data-times="words"] .hb-info-peek { margin-left: calc(76 * var(--hb-px, 1px)); }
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
`;var R2=`/* Containers. A row's small cards (stats, badges) end at the same height; a tall block never sits in a row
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
`;var B2=`/* Charts are drawn at their real width and fill their place inside a layout block (a column, a cell, a tab). At the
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
`;var O2=`/* Photos */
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
`;var L2=`/* Tables */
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
/* The track is as long in every row, so a bar's share of it can be compared with the rows above and below. */
.hb-table-bar-track { flex: 1 1 60px; min-width: 48px; height: 6px; border-radius: 999px; background: var(--hb-well); overflow: hidden; }
.hb-table-bar-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-accent); }
.hb-table-bar-value { flex: none; text-align: right; font-variant-numeric: tabular-nums; }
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
`;var _2=`/* List */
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
`;var D2=`/* Heatmap */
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
`;var H2=`/* Flash cards: a grid of cards, each turning over in 3D on a tap to a softly tinted answer. A card grows with its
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
`;var $2=`/* A story (Story.tsx): slides like a presentation's. A slide is a stage measured in units of its own width: --hb-story-u
   is one of them (1/960 of a wide slide), so the same slide fills a chat card and a projector. How a slide is laid out
   is on it as data-layout (layouts.ts); the theme's colours are in themes.css.
   Every motion starts from data-on, which the story sets on the slide it rests on. What arrives on a slide is animated
   from where it comes to where it is (fill: backwards), so once it is there nothing is left on it: a transform that
   stayed would hold a chart's full-window detail inside the slide. */
.hb-story { display: flex; flex-direction: column; gap: 8px; color: var(--hb-ink); }
.hb-story-card {
  position: relative;
  display: flex;
  flex-direction: column;
  max-width: 880px;
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-story-paper, var(--hb-card));
  transition: background-color 0.28s ease;
}
.hb-place-center > .hb-story > .hb-story-card { margin-inline: auto; }
.hb-place-right > .hb-story > .hb-story-card { margin-inline-start: auto; }

/* Where you are: one thin piece per slide, filled up to the one shown. Each is a button 14px tall for the finger. */
.hb-story-progress { display: flex; gap: 4px; padding: 6px 14px 0; }
.hb-story-seg {
  flex: 1;
  display: flex;
  align-items: center;
  height: 14px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.hb-story-seg::before {
  content: "";
  flex: 1;
  height: 2px;
  border-radius: 1px;
  background: var(--hb-line-strong);
  transition: background-color 0.3s ease;
}
.hb-story-seg-done::before { background: var(--hb-ink); }
.hb-story-seg:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; border-radius: 4px; }

/* The stage. The slides lie on each other in a stack that stays where it is, while the row under it scrolls and stops
   (one empty pane per slide). Story.tsx hands each slide --hb-story-shown as the row moves: 1 when the row is on it, 0
   from half-way to its neighbour, so one slide is gone before the next comes. */
.hb-story-track {
  display: grid;
  grid-template-columns: repeat(var(--hb-story-count), 100%);
  grid-template-rows: 100%;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  outline: none;
}
.hb-story-card[data-shape="tall"] > .hb-story-track { aspect-ratio: 4 / 5; }
.hb-story-track::-webkit-scrollbar { display: none; }
.hb-story-track:focus-visible { box-shadow: inset 0 0 0 2px var(--hb-accent); }
.hb-story-showing .hb-story-track:focus-visible { box-shadow: none; }
.hb-story-pane { grid-row: 1; scroll-snap-align: center; scroll-snap-stop: always; }
.hb-story-stack {
  grid-row: 1;
  grid-column: 1 / -1;
  position: sticky;
  left: 0;
  z-index: 1;
  display: grid;
  grid-template: 100% / 100%;
  width: calc(100% / var(--hb-story-count));
  height: 100%;
  min-width: 0;
}
.hb-story-slide { position: relative; grid-area: 1 / 1; min-width: 0; min-height: 0; overflow: hidden; opacity: var(--hb-story-shown, 0); }
.hb-story-slide[data-on="true"] { z-index: 1; }

/* --- What is on a slide ------------------------------------------------------------------------------------------- */
.hb-story-body {
  --hb-story-tight: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  /* The foot of the slide is its footer's: what scrolls stops above it. */
  height: calc(100% - 44 * var(--hb-story-u));
  padding: calc(46 * var(--hb-story-u)) calc(60 * var(--hb-story-u)) calc(6 * var(--hb-story-u));
  overflow-x: hidden;
  overflow-y: auto;
  /* A slide scrolled to its end does not pull the page behind it. */
  overscroll-behavior-y: contain;
  scrollbar-width: thin;
}
.hb-story-slide[data-dense="true"] .hb-story-body {
  --hb-story-tight: 0.84;
  padding-block: calc(32 * var(--hb-story-u)) calc(4 * var(--hb-story-u));
}
.hb-story-title, :is(.hb-blocks, .hb-tag) h3.hb-story-title {
  margin: 0;
  max-width: 100%;
  font-family: var(--hb-story-face, inherit);
  font-size: calc(var(--hb-story-title, 34) * var(--hb-story-tight) * var(--hb-story-u));
  line-height: 1.14;
  font-weight: var(--hb-story-weight, 680);
  letter-spacing: var(--hb-story-track-in, -0.025em);
  text-wrap: balance;
  overflow-wrap: break-word;
  color: var(--hb-ink);
}
.hb-story-text, :is(.hb-blocks, .hb-tag) p.hb-story-text {
  margin: calc(10 * var(--hb-story-tight) * var(--hb-story-u)) 0 0;
  max-width: 46ch;
  font-family: var(--hb-story-text-face, inherit);
  font-size: calc(var(--hb-story-words, 19) * var(--hb-story-tight) * var(--hb-story-u));
  line-height: 1.42;
  text-wrap: pretty;
  color: var(--hb-ink-2);
}
.hb-story-foot { margin-top: calc(24 * var(--hb-story-tight) * var(--hb-story-u)); }
.hb-story-foot > .hb-pill { min-height: 32px; padding: 0 calc(16 * var(--hb-story-u)); font-size: max(12.5px, calc(15 * var(--hb-story-u))); }
.hb-story-footer {
  position: absolute;
  right: calc(60 * var(--hb-story-u));
  bottom: calc(18 * var(--hb-story-u));
  left: calc(60 * var(--hb-story-u));
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: max(10px, calc(11.5 * var(--hb-story-u)));
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
  color: var(--hb-muted);
}
.hb-story-footer > span:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* A slide still too full scrolls: its last lines fade, so it shows there is more. */
.hb-story-slide[data-scrolls="true"]::after { content: ""; position: absolute; right: 0; bottom: calc(44 * var(--hb-story-u)); left: 0; height: calc(28 * var(--hb-story-u)); background: linear-gradient(transparent, var(--hb-story-paper, var(--hb-surface))); pointer-events: none; }

/* title, section, statement: words alone, on the left, in the middle of the height. (A title slide has no footer.) */
.hb-story-slide[data-layout="title"] .hb-story-body { height: 100%; padding-bottom: calc(46 * var(--hb-story-u)); }
.hb-story-slide:is([data-layout="title"], [data-layout="section"], [data-layout="statement"]) .hb-story-body { justify-content: safe center; }
.hb-story-slide[data-layout="title"] { --hb-story-title: 68; --hb-story-words: 25; --hb-story-weight: 720; }
.hb-story-slide[data-layout="title"] .hb-story-title { line-height: 1.04; max-width: 15ch; }
.hb-story-slide[data-layout="title"] .hb-story-text { margin-top: calc(18 * var(--hb-story-u)); max-width: 36ch; text-wrap: balance; }
/* The closing slide is a little quieter than the opening one. */
.hb-story-slide[data-layout="title"]:last-child:not(:first-child) { --hb-story-title: 52; --hb-story-words: 22; }
.hb-story-slide[data-layout="title"]:last-child:not(:first-child) .hb-story-title { max-width: 20ch; }
.hb-story-slide[data-layout="section"] { --hb-story-title: 52; }
.hb-story-slide[data-layout="statement"] { --hb-story-title: 48; --hb-story-words: 22; }
.hb-story-slide[data-layout="statement"] .hb-story-title { max-width: 21ch; }
.hb-story-slide[data-layout="statement"] .hb-story-text { margin-top: calc(18 * var(--hb-story-u)); }
.hb-story-words-rule { display: block; width: calc(64 * var(--hb-story-u)); height: max(3px, calc(4 * var(--hb-story-u))); margin-bottom: calc(26 * var(--hb-story-u)); background: var(--hb-accent); transform-origin: left; }
.hb-story-by, :is(.hb-blocks, .hb-tag) p.hb-story-by { margin: calc(34 * var(--hb-story-u)) 0 0; font-size: max(11px, calc(15 * var(--hb-story-u))); line-height: 1.4; color: var(--hb-muted); }
.hb-story-section { display: block; margin-bottom: calc(12 * var(--hb-story-u)); font-size: calc(16 * var(--hb-story-u)); font-weight: 700; font-variant-numeric: tabular-nums; color: var(--hb-accent-ink); }

/* number: one figure as large as the slide allows; what it is above it, what it means at the foot. */
.hb-story-slide[data-layout="number"] { --hb-story-title: 25; --hb-story-words: 19; }
.hb-story-slide[data-layout="number"] .hb-story-title { color: var(--hb-accent-ink); }
.hb-story-slide[data-layout="number"] .hb-story-text { max-width: 60ch; }
.hb-story-figure { flex: 1; display: flex; flex-direction: column; justify-content: center; min-width: 0; }
.hb-story-figure-number {
  font-family: var(--hb-story-face, inherit);
  font-size: calc(var(--hb-story-size, 100) * var(--hb-story-tight) * var(--hb-story-u));
  line-height: 1.05;
  font-weight: var(--hb-story-weight, 700);
  letter-spacing: -0.04em;
  white-space: nowrap;
  color: var(--hb-ink);
}
.hb-story-figure-rule { width: calc(56 * var(--hb-story-u)); height: max(3px, calc(4 * var(--hb-story-u))); margin-top: calc(14 * var(--hb-story-u)); background: var(--hb-accent); transform-origin: left; }
.hb-story-figure-label { font-family: var(--hb-story-text-face, inherit); margin-top: calc(16 * var(--hb-story-u)); font-size: calc(24 * var(--hb-story-tight) * var(--hb-story-u)); line-height: 1.35; color: var(--hb-ink-2); }

/* points: one under another, each marked with a short dash; what explains a point is under it, quieter. */
.hb-story-points, :is(.hb-blocks, .hb-tag) ul.hb-story-points {
  --hb-story-point: 27;
  display: flex;
  flex-direction: column;
  gap: calc(20 * var(--hb-story-tight) * var(--hb-story-u));
  margin: 0;
  padding: 0;
  list-style: none;
}
.hb-story-points[data-many="true"], :is(.hb-blocks, .hb-tag) ul.hb-story-points[data-many="true"] { --hb-story-point: 22; gap: calc(14 * var(--hb-story-tight) * var(--hb-story-u)); }
.hb-story-slide[data-layout="points"] .hb-story-points { flex: 1; justify-content: center; padding-top: calc(16 * var(--hb-story-u)); }
.hb-story-point, :is(.hb-blocks, .hb-tag) li.hb-story-point {
  position: relative;
  font-family: var(--hb-story-text-face, inherit);
  margin: 0;
  padding: 0 0 0 calc(32 * var(--hb-story-u));
  font-size: calc(var(--hb-story-point) * var(--hb-story-tight) * var(--hb-story-u));
  line-height: 1.28;
  color: var(--hb-ink);
}
.hb-story-point::marker { content: ""; }
.hb-story-point::before {
  content: "";
  position: absolute;
  top: calc(0.64em - 1.5px);
  left: 0;
  width: calc(15 * var(--hb-story-u));
  height: max(2px, calc(3 * var(--hb-story-u)));
  background: var(--hb-accent);
}
.hb-story-point-head { display: block; }
.hb-story-point-detail { display: block; margin-top: 0.2em; font-size: 0.68em; line-height: 1.4; color: var(--hb-muted); }
.hb-story-point > span { transition: opacity 0.26s var(--hb-ease-out), transform 0.26s var(--hb-ease-out); }
/* A point that waits shows its dash, so the room sees how many are to come. */
.hb-story-point[data-out="false"]::before { opacity: 0.3; }
.hb-story-point[data-out="false"] > span { opacity: 0; transform: translateY(calc(8 * var(--hb-story-u))); transition-duration: 0.12s; }

/* visual and compare: the words, then what the slide shows. Beside each other, the words take a little over a third. */
.hb-story-blocks { flex: 1; display: flex; flex-direction: column; justify-content: safe center; gap: calc(16 * var(--hb-story-u)); min-width: 0; min-height: 0; margin-top: calc(18 * var(--hb-story-tight) * var(--hb-story-u)); }
.hb-story-block { min-width: 0; font-size: calc(14 * var(--hb-px, 1px)); }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="true"] .hb-story-body { flex-direction: row; align-items: center; gap: calc(44 * var(--hb-story-u)); }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="true"] .hb-story-words { flex: 0 0 36%; min-width: 0; }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="true"] .hb-story-blocks { align-self: stretch; margin-top: 0; }
/* A film is what the slide is for: it takes a little more. */
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="true"]:has(.hb-motion) .hb-story-words { flex-basis: 30%; }
/* A low block (a row of boxes, a bar) sits a little above the middle, nearer its words. */
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="false"] .hb-story-blocks:has(> :is([data-kind="flow"], [data-kind="progress"], [data-kind="kpis"]):only-child) { padding-bottom: calc(56 * var(--hb-story-u)); }
.hb-story-slide[data-beside="true"] .hb-story-points { --hb-story-point: 20; gap: calc(14 * var(--hb-story-tight) * var(--hb-story-u)); margin-top: calc(20 * var(--hb-story-u)); }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-layout="compare"] .hb-story-blocks { flex-direction: row; align-items: center; justify-content: center; gap: calc(32 * var(--hb-story-u)); }
.hb-story-slide[data-layout="compare"] .hb-story-block { flex: 1 1 0; }

/* The slide has the title; one a block brings is a quiet label over it. */
.hb-story-block :is(.hb-card-title, .hb-list-heading) { font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600; letter-spacing: 0; color: var(--hb-muted); }
/* A block on a slide has the slide for its ground: drawings lose their card, tiles and tables keep theirs. */
.hb-story-block > .hb-chart, .hb-story-block > .hb-info-corner > .hb-chart,
.hb-story-block > :is(.hb-motion, .hb-flow, .hb-drawing, .hb-timeline) { max-width: none; padding: 0; border: 0; background: none; box-shadow: none; }
.hb-story-block .hb-kpis { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: calc(14 * var(--hb-story-u)); }
.hb-story-block .hb-kpi { padding: calc(18 * var(--hb-story-u)) calc(18 * var(--hb-story-u)); }
.hb-story-block .hb-table-card { width: 100%; }
.hb-story-block .hb-table { width: 100%; min-width: 0; }
.hb-story-block .hb-table :is(td:not(.hb-num), th, th button) { min-width: 0; white-space: normal; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-table { font-size: calc(12 * var(--hb-px, 1px)); }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-table :is(td, th) { min-width: 0; padding-inline: 6px; white-space: normal; overflow-wrap: break-word; }
.hb-story-block .hb-table-caption { white-space: normal; }
/* A column's name may take two lines; its button grows with it. */
.hb-story-block .hb-table th button { height: auto; min-height: 34px; padding-block: 6px; line-height: 1.3; text-align: left; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-table th button { padding-inline: 0; }
.hb-story-block .hb-table :is(td, th) { height: calc(34 * var(--hb-px, 1px)); }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-dense="true"] .hb-story-block .hb-table :is(td, th) { height: calc(27 * var(--hb-px, 1px)); padding-block: 3px; }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-dense="true"] .hb-story-block .hb-table th button { min-height: 0; padding-block: 3px; }
.hb-story-block .hb-table-scroll { max-height: none; }
/* A calculator with a chart: what is set on the left, what comes of it on the right. */
.hb-story-card:not([data-shape="tall"]) .hb-story-block > .hb-calc:has(> .hb-chart) { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); column-gap: calc(36 * var(--hb-story-u)); align-items: center; max-width: none; padding: 0; border: 0; background: none; box-shadow: none; }
.hb-story-card:not([data-shape="tall"]) .hb-story-block > .hb-calc:has(> .hb-chart) > * { grid-column: 1; }
.hb-story-card:not([data-shape="tall"]) .hb-story-block > .hb-calc:has(> .hb-chart) > .hb-chart { grid-column: 2; grid-row: 1 / span 12; margin: 0; padding: 0; border: 0; }
/* A ring takes a little under half its place, so the names beside it keep their words whole. */
.hb-story-card:not([data-shape="tall"]) .hb-story-block .hb-pie-svg { width: 44%; height: auto; }
/* A long timeline runs on in a second column. */
.hb-story-card:not([data-shape="tall"]) .hb-story-block:is([data-timeline="two"], [data-timeline="crowded"], [data-timeline="packed"]) > .hb-timeline { display: block; columns: 2; column-gap: calc(40 * var(--hb-story-u)); }
.hb-story-card:not([data-shape="tall"]) .hb-story-block[data-timeline="packed"] > .hb-timeline { columns: 3; column-gap: calc(24 * var(--hb-story-u)); }
.hb-story-block .hb-timeline .hb-stop { break-inside: avoid; }
.hb-story-block .hb-timeline-group { display: block; }
.hb-story-block .hb-timeline:has(.hb-timeline-group ~ .hb-timeline-group) .hb-timeline-group { break-inside: avoid; }
.hb-story-block .hb-timeline > .hb-card-title { margin-bottom: calc(8 * var(--hb-px, 1px)); }
.hb-story-block:is([data-timeline="crowded"], [data-timeline="packed"]) .hb-stop-note { display: none; }
.hb-story-block[data-timeline="packed"] .hb-stop-place { display: none; }
.hb-story-card:not([data-shape="tall"]) .hb-story-block[data-timeline="packed"] .hb-stop { grid-template-columns: calc(48 * var(--hb-px, 1px)) 22px 1fr; }
.hb-story-block .hb-timeline-group > .hb-chip { display: inline-block; break-after: avoid; }
.hb-story-block .hb-timeline-group + .hb-timeline-group { margin-top: calc(10 * var(--hb-px, 1px)); }
.hb-story-block .hb-stop { grid-template-columns: calc(74 * var(--hb-px, 1px)) 22px 1fr; }
.hb-story-block .hb-stop-time { overflow-wrap: normal; }
/* A flow's boxes have the slide's height to breathe in, and what they hold keeps inside them. */
.hb-story-card:not([data-shape="tall"]) .hb-story-block .hb-flow-node { min-height: calc(128 * var(--hb-story-u)); gap: calc(10 * var(--hb-story-u)); padding: calc(14 * var(--hb-story-u)) calc(10 * var(--hb-story-u)); }
.hb-story-block .hb-flow-chip { min-width: 0; max-width: 100%; white-space: normal; overflow-wrap: anywhere; font-family: inherit; }
/* What opens a box is offered to the pointer, not shown to a room. */
.hb-story-block .hb-flow-node:not(:hover, :focus-visible, [aria-expanded="true"]) .hb-flow-more { opacity: 0; }
.hb-story-block .hb-flow-icon { width: calc(26 * var(--hb-px, 1px)); height: calc(26 * var(--hb-px, 1px)); }
.hb-story-block .hb-flow-icon svg { width: 62%; height: 62%; }
/* One tile alone is the slide's one number: no tile, the figure as large as on a number slide. */
.hb-story-block .hb-kpis:has(> .hb-kpi:only-child) .hb-kpi { gap: calc(6 * var(--hb-story-u)); padding: 0; border: 0; background: none; }
.hb-story-block .hb-kpi:only-child .hb-kpi-label { font-size: calc(22 * var(--hb-story-u)); }
.hb-story-block .hb-kpi:only-child .hb-kpi-value:not(.hb-kpi-value-text, .hb-kpi-value-empty) { font-size: calc(112 * var(--hb-story-u)); line-height: 1.05; letter-spacing: -0.04em; font-family: var(--hb-story-face, inherit); }
.hb-story-block .hb-kpi:only-child .hb-kpi-change { font-size: calc(22 * var(--hb-story-u)); }
.hb-story-block .hb-kpi:only-child .hb-kpi-spark { max-width: 44%; height: calc(80 * var(--hb-story-u)); margin-top: calc(14 * var(--hb-story-u)); }
/* The words on a film's axes, a little larger (Motion.tsx, useLabelPx, keeps the same size). */
.hb-story-block :is(.hb-motion-tick, .hb-motion-axis-name, .hb-motion-label, .hb-motion-total) { font-size: min(14px, calc(11 * var(--hb-px, 1px))); }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-kpi:last-child:nth-child(odd) { grid-column: 1 / -1; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-kpis { grid-auto-flow: row; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-kpi { padding: 12px; }

/* A phone held upright: one column, the type a little smaller. */
.hb-story-card[data-shape="tall"] .hb-story-body { height: calc(100% - 38 * var(--hb-story-u)); padding: calc(26 * var(--hb-story-u)) calc(22 * var(--hb-story-u)) calc(4 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-footer { right: calc(22 * var(--hb-story-u)); left: calc(22 * var(--hb-story-u)); bottom: calc(14 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-slide { --hb-story-title: 26; --hb-story-words: 16; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="title"] { --hb-story-title: 42; --hb-story-words: 19; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="title"]:last-child:not(:first-child) { --hb-story-title: 36; --hb-story-words: 18; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="section"] { --hb-story-title: 36; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="statement"] { --hb-story-title: 32; --hb-story-words: 18; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="number"] { --hb-story-title: 21; --hb-story-words: 16; }
.hb-story-card[data-shape="tall"] .hb-story-figure-label { font-size: calc(19 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-points { --hb-story-point: 20; gap: calc(16 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-points[data-many="true"] { --hb-story-point: 18; gap: calc(12 * var(--hb-story-u)); }
/* With little on it, a phone's slide keeps its title and its words together, in the middle. */
.hb-story-card[data-shape="tall"] .hb-story-slide:is([data-layout="number"], [data-layout="points"]) .hb-story-body { justify-content: safe center; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="points"] .hb-story-points { flex: none; padding-top: calc(26 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-figure { flex: none; padding-block: calc(30 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-point { padding-left: calc(24 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-point-detail { font-size: 0.8em; }

/* --- How things arrive -------------------------------------------------------------------------------------------- */
/* The slide itself: the one that leaves fades out, the one that comes fades in from the side it comes from (from
   nowhere for a fade, from a little further off for a zoom). A swipe has already done this with the finger. */
.hb-story-slide[data-arrival="forward"] { --hb-story-from: translateX(calc(24 * var(--hb-story-u))); }
.hb-story-slide[data-arrival="back"] { --hb-story-from: translateX(calc(-24 * var(--hb-story-u))); }
.hb-story-track[data-transition="fade"] .hb-story-slide { --hb-story-from: none; }
.hb-story-track[data-transition="zoom"] .hb-story-slide:not([data-arrival="swipe"]) { --hb-story-from: scale(0.94); }
.hb-story-slide[data-on="true"]:is([data-arrival="forward"], [data-arrival="back"], [data-arrival="jump"]) { animation: hb-story-enter 0.32s var(--hb-ease-out) 0.08s backwards; }
@keyframes hb-story-enter { from { opacity: 0; transform: var(--hb-story-from, none); } }
.hb-story-slide[data-leaving="true"] { animation: hb-story-leave 0.14s ease-out; }
@keyframes hb-story-leave { from { opacity: 1; } to { opacity: 0; } }
/* Going forward, what is on it follows: the title, its words, then what it shows. */
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-title { animation: hb-story-arrive 0.42s var(--hb-ease-out) 0.14s backwards; }
.hb-story-slide[data-on="true"][data-arrival="forward"] :is(.hb-story-text, .hb-story-by, .hb-story-section) { animation: hb-story-arrive 0.42s var(--hb-ease-out) 0.24s backwards; }
.hb-story-slide[data-on="true"][data-arrival="forward"] :is(.hb-story-block, .hb-story-stage, .hb-story-foot) { animation: hb-story-arrive 0.48s var(--hb-ease-out) 0.32s backwards; }
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-block + .hb-story-block { animation-delay: 0.44s; }
.hb-story-slide[data-on="true"][data-arrival="forward"] :is(.hb-story-words-rule, .hb-story-figure-rule) { animation: hb-story-grow-in 0.6s var(--hb-ease-out) 0.3s backwards; }
@keyframes hb-story-arrive { from { opacity: 0; transform: translateY(calc(14 * var(--hb-story-u))); } }
@keyframes hb-story-grow-in { from { transform: scaleX(0); } }
/* In a reply nothing waits behind a press: the points come by themselves. */
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-points[data-steps="false"] .hb-story-point { animation: hb-story-arrive 0.42s var(--hb-ease-out) backwards; animation-delay: calc(0.32s + var(--hb-story-i, 0) * 0.11s); }
/* A chart on a slide draws itself as its slide comes, not before: a line from its start, columns from the ground up,
   rows from the left, a ring as it settles. */
.hb-story-slide:not([data-on="true"]) .hb-chart-draw { animation: none; }
.hb-story-slide[data-on="true"] .hb-chart-draw { animation-delay: 0.45s; }
.hb-story-block .hb-chart-bar { transform-box: fill-box; transform-origin: 50% 100%; }
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-block .hb-chart-bar { animation: hb-story-up 0.7s var(--hb-ease-out) 0.45s backwards; }
@keyframes hb-story-up { from { transform: scaleY(0); } }
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-block .hb-hbar-bar { transform-origin: left; animation: hb-story-grow-in 0.7s var(--hb-ease-out) 0.45s backwards; }
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-block .hb-pie-svg { animation: hb-story-settle 0.6s var(--hb-ease-out) 0.4s backwards; }
@keyframes hb-story-settle { from { opacity: 0; transform: scale(0.86); } }

/* While a story plays, the rows of a list on the slide arrive one at a time, as points do: each a little after the one
   before (a list's heading, when it has one, is its first child and simply takes the first turn). Rows past the tenth
   arrive with the tenth. The slide waits for them: show.ts (rowsArriveMs) keeps the same times. */
.hb-story[data-playing="true"] .hb-story-slide[data-on="true"] .hb-list > * {
  animation: hb-story-arrive 0.45s var(--hb-ease-out) backwards;
  animation-delay: calc(0.3s + var(--hb-story-turn, 9) * 0.35s);
}
.hb-story .hb-list > :nth-child(1) { --hb-story-turn: 0; }
.hb-story .hb-list > :nth-child(2) { --hb-story-turn: 1; }
.hb-story .hb-list > :nth-child(3) { --hb-story-turn: 2; }
.hb-story .hb-list > :nth-child(4) { --hb-story-turn: 3; }
.hb-story .hb-list > :nth-child(5) { --hb-story-turn: 4; }
.hb-story .hb-list > :nth-child(6) { --hb-story-turn: 5; }
.hb-story .hb-list > :nth-child(7) { --hb-story-turn: 6; }
.hb-story .hb-list > :nth-child(8) { --hb-story-turn: 7; }
.hb-story .hb-list > :nth-child(9) { --hb-story-turn: 8; }

/* --- Under the slides: where you are, the theme, "Present", and two arrows for a mouse (a finger swipes) ------------ */
.hb-story-nav { display: flex; align-items: center; justify-content: flex-end; gap: 6px; padding: 8px 12px 10px; border-top: 1px solid var(--hb-line); }
.hb-story-showing .hb-story-nav { border-top-color: transparent; }
.hb-story-count { margin-right: auto; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-story-arrow {
  display: none;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 16px;
  background: var(--hb-well);
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-story-arrow:hover { background: var(--hb-line-strong); }
.hb-story-arrow:disabled { opacity: 0.35; cursor: default; background: var(--hb-well); }
.hb-story :is(.hb-story-arrow, .hb-story-present, .hb-story-theme):focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
@media (hover: hover) {
  .hb-story-arrow { display: inline-flex; }
}
/* "Theme" and "Present", and "Play" on the full screen: words with a thin line round them. */
.hb-story-present {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  margin: 0;
  padding: 0 12px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 16px;
  background: none;
  color: var(--hb-ink-2);
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 550;
  cursor: pointer;
}
.hb-story-present:hover, .hb-story-present[aria-expanded="true"] { background: var(--hb-well); color: var(--hb-ink); }

/* --- Shown full screen, as a presentation --------------------------------------------------------------------------
   A <dialog> opened as a modal: it lies over everything on the page, and Escape closes it. The screen round a slide is
   the slide's own colour, so there are no bars beside it. */
.hb-story-show {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  /* The screen as it is now: on a phone, without the part a browser's own bars cover. */
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  overflow: hidden;
  overscroll-behavior: contain;
  background: var(--hb-story-ground, Canvas);
  color: var(--hb-ink);
}
.hb-story-show::backdrop { background: rgba(0, 0, 0, 0.5); }
.hb-story-showing { height: 100%; background: var(--hb-story-paper, var(--hb-story-ground, Canvas)); transition: background-color 0.28s ease; }
.hb-story-showing > .hb-story-card {
  flex: 1;
  min-height: 0;
  max-width: none;
  border: 0;
  border-radius: 0;
  background: none;
  padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
}
.hb-story-showing .hb-story-progress { align-items: center; gap: 5px; height: 40px; padding: 0 16px; }
.hb-story-showing .hb-story-close { display: inline-flex; flex: 0 0 auto; margin-left: 8px; }
/* The slide is as large as a 16:9 one can be, and the line on top and the buttons lie over its edges. They go while
   nobody uses them (data-idle), and the slide's own foot shows in their place. */
.hb-story-showing .hb-story-track { flex: 0 1 auto; width: min(100%, calc(100dvh * 16 / 9)); min-height: 0; margin: auto; }
.hb-story-showing > .hb-story-card:not([data-shape="tall"]) > :is(.hb-story-progress, .hb-story-nav) { position: absolute; right: env(safe-area-inset-right, 0px); left: env(safe-area-inset-left, 0px); z-index: 2; transition: opacity 0.3s ease; }
.hb-story-showing > .hb-story-card:not([data-shape="tall"]) > .hb-story-progress { top: env(safe-area-inset-top, 0px); }
.hb-story-showing > .hb-story-card:not([data-shape="tall"]) > .hb-story-nav { bottom: env(safe-area-inset-bottom, 0px); }
.hb-story-showing > .hb-story-card:not([data-shape="tall"]) .hb-story-footer { opacity: 0; transition: opacity 0.3s ease; }
.hb-story-showing[data-idle="true"] > .hb-story-card:not([data-shape="tall"]) .hb-story-footer { opacity: 1; }
.hb-story-showing[data-idle="true"] > .hb-story-card:not([data-shape="tall"]) > :is(.hb-story-progress, .hb-story-nav):not(:has(:focus-visible, [aria-expanded="true"])) { opacity: 0; pointer-events: none; }
.hb-story-showing[data-idle="true"] { cursor: none; }
/* The closing slide's button talks to the chat, which nobody sees now: it stays on the card. */
.hb-story-showing .hb-story-foot { display: none; }
.hb-story-showing > .hb-story-card[data-shape="tall"] > .hb-story-track { flex: 1; width: 100%; aspect-ratio: auto; margin: 0; }
.hb-story-showing .hb-story-nav { padding: 8px 16px 10px; border-top: 0; }
.hb-story-showing .hb-story-arrow { display: inline-flex; }
/* Playing: the piece of the slide shown fills as its time runs (Story.tsx gives the time). */
.hb-story-seg-filling::before {
  background: linear-gradient(to right, var(--hb-ink) 50%, var(--hb-line-strong) 50%) 100% 0 / 200% 100%;
  animation: hb-story-fill var(--hb-story-stay, 6000ms) linear both;
}
@keyframes hb-story-fill { to { background-position: 0 0; } }

.hb-story-count-up { font-variant-numeric: tabular-nums; }
/* Words for a screen reader only: where the story is now. */
.hb-story-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@keyframes hb-story-in { to { opacity: 1; } }
@keyframes hb-story-grow { to { transform: scaleX(1); } }

/* --- One small picture (bars, a line, a flow of stops, a photo) ----------------------------------------------------- */
.hb-story-stage { --hb-px: calc(1.35 * var(--hb-story-u)); position: relative; display: flex; align-items: center; justify-content: center; width: 100%; min-width: 0; }
.hb-story-stage[data-kind="flow"] { --hb-px: calc(1.8 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-stage { --hb-px: calc(1.1 * var(--hb-story-u)); }
/* A photo runs to the slide's own edge. */
.hb-story-stage[data-kind="photo"] { flex: 1; min-height: 220px; border-radius: calc(8 * var(--hb-story-u)); overflow: hidden; }

/* ---------- bars: each grows from the left, one after another ---------- */
.hb-story-bars { display: flex; flex-direction: column; gap: calc(14 * var(--hb-px, 1px)); width: 100%; }
/* Few bars: the words above, the bar under them. */
.hb-story-bar-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; column-gap: 12px; row-gap: 6px; }
.hb-story-bar-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: calc(13 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
.hb-story-bar-value { font-size: calc(16 * var(--hb-px, 1px)); font-weight: 650; letter-spacing: -0.01em; color: var(--hb-ink); }
.hb-story-bar-room { grid-column: 1 / -1; height: calc(12 * var(--hb-px, 1px)); border-radius: 6px; background: var(--hb-line); overflow: hidden; }
.hb-story-bar { display: block; height: 100%; min-width: 0; border-radius: 5px; background: var(--hb-accent); transform: scaleX(0); transform-origin: left; }
.hb-story-bar-quiet .hb-story-bar { background: var(--hb-muted); }
.hb-story-bar-quiet .hb-story-bar-value { color: var(--hb-ink-2); font-weight: 600; }
.hb-story-slide[data-on="true"] .hb-story-bar { animation: hb-story-grow 0.9s var(--hb-ease-out) both; animation-delay: calc(0.2s + var(--hb-story-i, 0) * 0.15s); }
/* More bars: one tight row each (label, bar, value), so six still fit. */
.hb-story-bars-tight { gap: calc(10 * var(--hb-px, 1px)); }
.hb-story-bars-tight .hb-story-bar-row { grid-template-columns: minmax(0, 34%) minmax(0, 1fr) auto; align-items: center; }
.hb-story-bars-tight .hb-story-bar-label { font-size: calc(12.5 * var(--hb-px, 1px)); }
.hb-story-bars-tight .hb-story-bar-value { order: 3; min-width: calc(var(--hb-story-value-ch, 4) * 1ch); text-align: right; font-size: calc(12.5 * var(--hb-px, 1px)); }
.hb-story-bars-tight .hb-story-bar-room { grid-column: auto; order: 2; height: calc(9 * var(--hb-px, 1px)); }

/* ---------- line: it draws itself; a marked point lands as the line reaches it ---------- */
.hb-story-line { display: block; width: 100%; height: 100%; }
.hb-story-line-axis { stroke: var(--hb-line-strong); stroke-width: 1.5; stroke-linecap: round; }
.hb-story-line-path { fill: none; stroke: var(--hb-ink); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; }
.hb-story-line-area { fill: var(--hb-accent-soft); opacity: 0; }
.hb-story-line-landing { opacity: 0; }
.hb-story-line-end { fill: var(--hb-ink); }
.hb-story-line-mark { fill: var(--hb-accent); stroke: var(--hb-surface); stroke-width: 2; }
.hb-story-line-drop { stroke: var(--hb-accent); stroke-width: 1.5; stroke-dasharray: 2 4; stroke-linecap: round; opacity: 0.7; }
.hb-story-line-value { font-size: 11.5px; font-weight: 650; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
.hb-story-line-value-marked { fill: var(--hb-accent-ink); }
.hb-story-line-tick { font-size: 11px; fill: var(--hb-muted); }
.hb-story-line-tick-marked { fill: var(--hb-accent-ink); font-weight: 600; }
/* 1.6s to draw, 0.2s after the slide arrives: Story.tsx times the landings with the same two numbers. */
.hb-story-slide[data-on="true"] .hb-story-line-path { animation: hb-story-draw 1.6s linear 0.2s both; }
@keyframes hb-story-draw { to { stroke-dashoffset: 0; } }
.hb-story-slide[data-on="true"] .hb-story-line-landing { animation: hb-story-in 0.35s ease both; }
.hb-story-slide[data-on="true"] .hb-story-line-area { animation: hb-story-in 0.9s ease 1.5s both; }

/* ---------- flow: stops light one after another as a dot travels along them ---------- */
.hb-story-flow { position: relative; display: flex; align-items: flex-start; width: 100%; padding: 0 6px; }
.hb-story-stop { position: relative; flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.hb-story-node {
  /* (Above the travelling dot, which passes under each stop and comes out the other side.) */
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(42 * var(--hb-px, 1px));
  height: calc(42 * var(--hb-px, 1px));
  border-radius: 50%;
  border: 1.5px solid var(--hb-line-strong);
  /* (The page colour under the card's wash, so the rail does not show through a stop.) */
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
  color: var(--hb-muted);
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}
.hb-story-stop-label { max-width: 100%; padding: 0 3px; font-size: calc(12 * var(--hb-px, 1px)); line-height: 1.25; text-align: center; color: var(--hb-ink-2); overflow-wrap: anywhere; }
/* The rail runs from the first stop's middle to the last one's: half a stop in from each side. */
.hb-story-flow-rail, .hb-story-flow-dot { position: absolute; top: calc(21 * var(--hb-px, 1px)); }
.hb-story-flow-rail {
  left: calc(6px + (100% - 12px) / var(--hb-story-n) / 2);
  right: calc(6px + (100% - 12px) / var(--hb-story-n) / 2);
  height: 1.5px;
  margin-top: -0.75px;
  background: var(--hb-line-strong);
}
.hb-story-flow-dot {
  left: calc(6px + (100% - 12px) / var(--hb-story-n) / 2);
  width: 8px;
  height: 8px;
  margin: -4px 0 0 -4px;
  border-radius: 4px;
  background: var(--hb-accent);
  opacity: 0;
  z-index: 1;
}
/* The dot sets off 0.3s after the slide arrives and takes 0.7s from one stop to the next; a stop lights as the dot
   gets to it. (Duration and delay are written out: in the shorthand a lone time is the duration.) */
.hb-story-slide[data-on="true"] .hb-story-flow-dot {
  animation-name: hb-story-travel;
  animation-timing-function: linear;
  animation-duration: calc((var(--hb-story-n) - 1) * 0.7s + 0.8s);
  animation-delay: 0.3s;
  animation-fill-mode: backwards;
}
@keyframes hb-story-travel {
  0% { left: calc(6px + (100% - 12px) / var(--hb-story-n) / 2); opacity: 0; }
  6% { opacity: 1; }
  72% { left: calc(100% - 6px - (100% - 12px) / var(--hb-story-n) / 2); opacity: 1; }
  88% { left: calc(100% - 6px - (100% - 12px) / var(--hb-story-n) / 2); opacity: 0; }
  100% { left: calc(100% - 6px - (100% - 12px) / var(--hb-story-n) / 2); opacity: 0; }
}
.hb-story-slide[data-on="true"] .hb-story-node {
  animation: hb-story-light 0.35s ease both;
  animation-delay: calc(0.3s + var(--hb-story-i, 0) * ((var(--hb-story-n) - 1) * 0.7s + 0.8s) * 0.72 / (var(--hb-story-n) - 1));
}
@keyframes hb-story-light { to { border-color: var(--hb-accent); color: var(--hb-accent-ink); } }

/* ---------- photo: it fills the stage and drifts closer, very slowly ---------- */
.hb-story-photo { position: absolute; inset: 0; margin: 0; }
.hb-story-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.hb-story-slide[data-on="true"] .hb-story-photo img { animation: hb-story-drift 7s ease-out both; }
@keyframes hb-story-drift { from { transform: scale(1); } to { transform: scale(1.07); } }
.hb-story-photo figcaption {
  position: absolute;
  left: 8px;
  bottom: 8px;
  max-width: calc(100% - 16px);
  padding: 3px 8px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: calc(11.5 * var(--hb-px, 1px));
  line-height: 1.35;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hb-story-nophoto { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 0 20px; color: var(--hb-muted); font-size: calc(13 * var(--hb-px, 1px)); text-align: center; }

/* ---------- icon: a line drawing above a slide's words, drawing itself ---------- */
.hb-story-icon { display: block; margin-bottom: calc(22 * var(--hb-story-u)); color: var(--hb-accent-ink); }
.hb-story-icon svg { display: block; width: calc(60 * var(--hb-story-u)); height: calc(60 * var(--hb-story-u)); }
/* (No icon's stroke is longer than 160 of its own units, so a dash that long hides it whole.) */
.hb-story-icon svg * { stroke-dasharray: 160; stroke-dashoffset: 160; }
.hb-story-slide[data-on="true"] .hb-story-icon svg * { animation: hb-story-stroke 1.8s ease-out 0.15s both; }
@keyframes hb-story-stroke { to { stroke-dashoffset: 0; } }

/* Less motion asked for: every picture shows its last frame at once, slides change in one cut, nothing travels. */
@media (prefers-reduced-motion: reduce) {
  .hb-story-seg::before, .hb-story-card, .hb-story-showing, .hb-story-point { transition: none; }
  .hb-story-point > span { transition: none; }
  .hb-story-point[data-out="false"] > span { transform: none; }
  .hb-story-slide, .hb-story-slide[data-on="true"] * { animation-duration: 1ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; }
  .hb-story-flow-dot { display: none; }
}
`;var I2=`/* The themes of a story (themes.ts): the board's tones, said again inside the story, so a chart or a table on a slide
   wears them too. "plain" says nothing: it is the app's own look. data-deck names the theme; data-flood is on while the
   slide shown is set on the theme's solid colour (signal's title and number slides), so the buttons round it change with
   it. --hb-story-paper is the colour of the slide and of the screen round it. */
.hb-story[data-deck="ink"] {
  --hb-story-paper: #101826;
  --hb-surface: #101826;
  --hb-ink: #f4f6fa;
  --hb-ink-2: #c5ccd8;
  --hb-muted: #8e98a8;
  --hb-line: rgb(255 255 255 / 0.12);
  --hb-line-strong: rgb(255 255 255 / 0.24);
  --hb-card: rgb(255 255 255 / 0.05);
  --hb-well: rgb(255 255 255 / 0.08);
  --hb-accent: #5b9dff;
  --hb-accent-soft: rgb(91 157 255 / 0.18);
  --hb-accent-ink: #8bb8ff;
  --hb-on-accent: #0b1220;
  --hb-good: #5fd39a;
  --hb-warn: #f7a35c;
  --hb-bad: #ff8a80;
  --hb-chart-1: #6ea8ff;
  --hb-chart-2: #ffb74a;
  --hb-chart-3: #4fd1a5;
  --hb-chart-4: #b79cff;
  --hb-chart-5: #4dd0e1;
  --hb-chart-6: #ff7a7a;
  --hb-story-weight: 700;
  --hb-story-track-in: -0.03em;
}
:where(.dark) .hb-story[data-deck="ink"] { --hb-story-paper: #000; --hb-surface: #000; }

.hb-story[data-deck="paper"] {
  --hb-story-paper: #f6f1e7;
  --hb-surface: #f6f1e7;
  --hb-ink: #1b1712;
  --hb-ink-2: #40372d;
  --hb-muted: #73695b;
  --hb-line: rgb(27 23 18 / 0.14);
  --hb-line-strong: rgb(27 23 18 / 0.28);
  --hb-card: #fffdf7;
  --hb-well: rgb(27 23 18 / 0.05);
  --hb-accent: #8c2f1c;
  --hb-accent-soft: rgb(140 47 28 / 0.12);
  --hb-accent-ink: #8c2f1c;
  --hb-on-accent: #fff;
  --hb-good: #3f6f4a;
  --hb-warn: #a8541a;
  --hb-chart-1: #8c2f1c;
  --hb-chart-2: #1f5f8b;
  --hb-chart-3: #b7791f;
  --hb-chart-4: #3f6f4a;
  --hb-chart-5: #6b4a86;
  --hb-chart-6: #5a6470;
  --hb-story-face: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  --hb-story-text-face: var(--hb-story-face);
  --hb-story-weight: 600;
  --hb-story-track-in: -0.015em;
}
.dark .hb-story[data-deck="paper"] {
  --hb-story-paper: #1c1814;
  --hb-surface: #1c1814;
  --hb-ink: #f0e6d2;
  --hb-ink-2: #d3c6ae;
  --hb-muted: #a2947d;
  --hb-line: rgb(255 240 215 / 0.15);
  --hb-line-strong: rgb(255 240 215 / 0.3);
  --hb-card: #272019;
  --hb-well: rgb(255 240 215 / 0.07);
  --hb-accent: #e5805f;
  --hb-accent-soft: rgb(229 128 95 / 0.16);
  --hb-accent-ink: #e5805f;
  --hb-on-accent: #1c1814;
  --hb-good: #8fc49a;
  --hb-warn: #e8a45f;
  --hb-chart-1: #e5805f;
  --hb-chart-2: #7fb3d9;
  --hb-chart-3: #e0b25a;
  --hb-chart-4: #8fc49a;
  --hb-chart-5: #b9a0d4;
  --hb-chart-6: #a9b0ba;
}
/* Paper's opening slide is a title page: in the middle, under a thin double rule, its second line in italics. */
.hb-story[data-deck="paper"] .hb-story-slide[data-layout="title"] .hb-story-words { display: flex; flex-direction: column; align-items: center; text-align: center; }
.hb-story[data-deck="paper"] .hb-story-slide[data-layout="title"] .hb-story-words-rule { width: calc(120 * var(--hb-story-u)); height: calc(5 * var(--hb-story-u) + 2px); border-block: 1px solid var(--hb-ink); background: none; transform-origin: center; }
.hb-story[data-deck="paper"] .hb-story-slide[data-layout="title"] .hb-story-title { max-width: 18ch; }
.hb-story[data-deck="paper"] .hb-story-slide[data-layout="title"] .hb-story-text { font-style: italic; }
.hb-story[data-deck="paper"] .hb-story-figure-number { letter-spacing: -0.02em; font-variant-numeric: lining-nums; }

.hb-story[data-deck="signal"] {
  --hb-story-paper: #fbfbfd;
  --hb-surface: #fbfbfd;
  --hb-ink: #0e1320;
  --hb-ink-2: #353c4d;
  --hb-muted: #6b7385;
  --hb-line: rgb(14 19 32 / 0.1);
  --hb-line-strong: rgb(14 19 32 / 0.2);
  --hb-card: #fff;
  --hb-well: rgb(14 19 32 / 0.045);
  --hb-accent: #1f44e0;
  --hb-accent-soft: rgb(31 68 224 / 0.12);
  --hb-accent-ink: #1a38b8;
  --hb-on-accent: #fff;
  --hb-chart-1: #1f44e0;
  --hb-chart-2: #f08a24;
  --hb-chart-3: #12a37f;
  --hb-chart-4: #7c5cff;
  --hb-chart-5: #0fa3c7;
  --hb-chart-6: #e5484d;
  --hb-story-weight: 750;
  --hb-story-track-in: -0.035em;
}
.dark .hb-story[data-deck="signal"] {
  --hb-story-paper: #0c0f1a;
  --hb-surface: #0c0f1a;
  --hb-ink: #eef1f8;
  --hb-ink-2: #c3c9d8;
  --hb-muted: #8a93a6;
  --hb-line: rgb(255 255 255 / 0.12);
  --hb-line-strong: rgb(255 255 255 / 0.22);
  --hb-card: rgb(255 255 255 / 0.05);
  --hb-well: rgb(255 255 255 / 0.08);
  --hb-accent: #5b7cff;
  --hb-accent-soft: rgb(91 124 255 / 0.18);
  --hb-accent-ink: #93a8ff;
  --hb-chart-1: #6f8cff;
  --hb-chart-2: #ffad4d;
  --hb-chart-3: #3fd0a6;
  --hb-chart-4: #a48bff;
  --hb-chart-5: #44c8e8;
  --hb-chart-6: #ff7b7f;
}
/* The solid slides. The tones are the whole story's while one is shown; the words of the slide it replaces are gone in
   the time the colour takes to change. */
.hb-story[data-deck="signal"][data-flood="true"] {
  --hb-story-paper: #1f44e0;
  --hb-surface: #1f44e0;
  --hb-ink: #fff;
  --hb-ink-2: rgb(255 255 255 / 0.88);
  --hb-muted: rgb(255 255 255 / 0.74);
  --hb-line: rgb(255 255 255 / 0.18);
  --hb-line-strong: rgb(255 255 255 / 0.36);
  --hb-card: rgb(255 255 255 / 0.08);
  --hb-well: rgb(255 255 255 / 0.14);
  --hb-accent: #fff;
  --hb-accent-soft: rgb(255 255 255 / 0.18);
  --hb-accent-ink: #fff;
  --hb-on-accent: #1f44e0;
}
/* Signal's opening slide sits at the bottom left, with no rule. */
.hb-story[data-deck="signal"] .hb-story-slide[data-layout="title"] .hb-story-body { justify-content: safe flex-end; }
.hb-story[data-deck="signal"] .hb-story-slide[data-layout="title"] .hb-story-words-rule { display: none; }

/* Dark slides on a light page: the tones that Hermes' dark mode gives a board (styles/tokens.css). */
.hb-story-card.dark {
  --hb-warn: #f0883e;
  --hb-bad: var(--ui-danger, var(--dt-destructive, #f0796c));
  --hb-shadow: 0 8px 28px rgb(0 0 0 / 0.5), 0 1px 3px rgb(0 0 0 / 0.4);
}

/* --- The row of themes -------------------------------------------------------------------------------------------- */
.hb-story-theme-row {
  position: absolute;
  right: 12px;
  bottom: 52px;
  z-index: 3;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 72px));
  gap: 4px;
  padding: 10px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 14px;
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
  box-shadow: var(--hb-shadow);
}
.hb-story-theme { display: flex; flex-direction: column; align-items: center; gap: 6px; margin: 0; padding: 7px 2px; border: 0; border-radius: 9px; background: none; font: inherit; font-size: calc(11.5 * var(--hb-px, 1px)); line-height: 1.2; color: var(--hb-ink); cursor: pointer; }
.hb-story-theme:hover { background: var(--hb-well); }
.hb-story-theme[aria-pressed="true"] { background: var(--hb-well); font-weight: 600; }
.hb-story-swatch { display: grid; place-items: center; width: 56px; height: 34px; border: 1px solid var(--hb-line-strong); border-radius: 4px; font-size: 15px; line-height: 1; font-weight: 700; }
.hb-story-theme[aria-pressed="true"] .hb-story-swatch { outline: 2px solid var(--hb-ink); outline-offset: 2px; }
.hb-story-swatch[data-swatch="plain"] { background: #fff; color: #1f2328; }
.hb-story-swatch[data-swatch="ink"] { background: #101826; color: #f4f6fa; }
.hb-story-swatch[data-swatch="paper"] { background: #f6f1e7; color: #8c2f1c; font-family: "Iowan Old Style", Palatino, Georgia, serif; }
.hb-story-swatch[data-swatch="signal"] { background: #1f44e0; color: #fff; }
`;var U2=`/* A motion block (Motion.tsx): a race of bars or bubbles on two axes, with one player under it. The marks wear the
   charts' colours; everything else (names, values, axes, the time written large) wears the text tones. */
.hb-motion { display: flex; flex-direction: column; gap: 10px; margin: 0; min-width: 0; }

/* The time, written large behind the drawing: read at a glance, never in the way. */
.hb-motion-stamp {
  font-weight: 700;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  fill: var(--hb-ink);
  color: var(--hb-ink);
  opacity: 0.09;
  pointer-events: none;
  user-select: none;
}

/* Race: rows laid over each other and moved to their place, so a bar slides up as it overtakes. */
.hb-motion-race { position: relative; overflow: hidden; }
.hb-motion-race > .hb-motion-stamp {
  position: absolute;
  right: 4px;
  bottom: -6px;
  font-size: calc(56 * var(--hb-px, 1px));
  line-height: 1;
}
.hb-motion-row {
  position: absolute;
  inset: 0 0 auto 0;
  display: flex;
  align-items: center;
  gap: 10px;
  height: var(--hb-motion-row, 30px);
  will-change: transform;
}
.hb-motion-name {
  flex: 0 0 auto;
  width: calc(var(--hb-motion-name-ch, 8) * 1ch);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(13 * var(--hb-px, 1px));
  color: var(--hb-ink-2);
}
/* The track wears the value's own type, so the room kept for a value (in ch) is measured in its letters. */
.hb-motion-track {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
/* The unit, once, above the bars' far end. */
.hb-motion-unit {
  position: absolute;
  top: 0;
  right: 0;
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: 18px;
  color: var(--hb-muted);
}
/* The longest bar leaves room for the longest value after it; the others are a share of that. */
.hb-motion-bar {
  flex: 0 0 auto;
  width: calc((100% - var(--hb-motion-value-ch, 6) * 1ch - 8px) * var(--hb-motion-share, 0));
  min-width: 2px;
  /* A little over half its row: 16px of 30. */
  height: calc(var(--hb-motion-row, 30px) * 0.54);
  border-radius: 0 4px 4px 0;
}
.hb-motion-value { flex: 0 0 auto; white-space: nowrap; color: var(--hb-ink); }

/* Lines: the names above with their values of the moment, the lines growing under them. */
.hb-motion-lines { min-width: 0; }
.hb-motion-lines svg { display: block; overflow: visible; }
.hb-motion-line { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.hb-motion-head { stroke: var(--hb-card); stroke-width: 2; }
.hb-motion-nowline { stroke: var(--hb-line-strong); stroke-width: 1; }
.hb-motion-legend { display: flex; flex-wrap: wrap; gap: 0 4px; margin: 0 -6px 4px; }
.hb-motion-key {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  /* Room for a finger: the name is small, the place to tap is not. */
  min-height: 36px;
  padding: 0 6px;
  border: 0;
  border-radius: 8px;
  background: none;
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  color: var(--hb-ink-2);
  cursor: pointer;
}
.hb-motion-key:disabled { cursor: default; }
.hb-motion-key[aria-pressed="true"] { background: color-mix(in srgb, var(--hb-ink) 7%, transparent); }
/* What takes a tap in a drawing: a slice, a bar's whole column, the plot of the lines. Nothing to see. */
.hb-motion-hit { fill: transparent; pointer-events: all; cursor: pointer; }
.hb-motion-donut .hb-motion-slice { cursor: pointer; }
.hb-motion-plot { position: relative; }
.hb-motion-key:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }
.hb-motion-key-mark { flex: 0 0 auto; width: 12px; height: 3px; border-radius: 2px; }
/* A value keeps the room of the longest one, so the names stay put while the numbers run. */
.hb-motion-key-value {
  min-width: calc(var(--hb-motion-value-ch, 3) * 1ch);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--hb-ink);
}

/* A donut: the ring, with the time and the whole in its middle. */
.hb-motion-donut, .hb-motion-stack { min-width: 0; }
.hb-motion-ring { position: relative; margin: 6px auto 0; }
.hb-motion-ring svg, .hb-motion-stack svg { display: block; overflow: visible; }
.hb-motion-slice { stroke: var(--hb-card); stroke-width: 2; stroke-linejoin: round; }
/* A moment with nothing to split: the ring's place, in the quietest tone. */
.hb-motion-track { fill: none; stroke: var(--hb-line); }
.hb-motion-hub {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  pointer-events: none;
}
.hb-motion-hub-now {
  font-size: calc(26 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
  color: var(--hb-ink);
}
.hb-motion-hub-whole, .hb-motion-hub-name { font-size: calc(12.5 * var(--hb-px, 1px)); font-variant-numeric: tabular-nums; color: var(--hb-muted); }
/* A picked slice: its value, then its name, kept inside the ring. */
.hb-motion-hub-picked { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; font-variant-numeric: tabular-nums; color: var(--hb-ink); }
.hb-motion-hub-picked, .hb-motion-hub-name { max-width: 52%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Stacked bars: a thin line of the card between two pieces, the total over the bar the film is at. */
.hb-motion-piece { stroke: var(--hb-card); stroke-width: 1.5; }
.hb-motion-total { font-size: 11px; font-weight: 600; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }

/* Bubbles */
.hb-motion-bubbles { min-width: 0; }
.hb-motion-bubbles svg { display: block; overflow: visible; }
.hb-motion-grid { stroke: var(--hb-line); stroke-width: 1; }
.hb-motion-axis { stroke: var(--hb-line-strong); stroke-width: 1; }
.hb-motion-tick, .hb-motion-axis-name { font-size: 11px; fill: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-motion-axis-name { fill: var(--hb-ink-2); }
.hb-motion-bubble { stroke: var(--hb-card); stroke-width: 1.5; fill-opacity: 0.82; cursor: pointer; outline: none; }
.hb-motion-bubble:focus-visible { stroke: var(--hb-ink); stroke-width: 2; }
.hb-motion-label { font-size: 11px; fill: var(--hb-ink-2); pointer-events: none; }
.hb-motion-path { fill: none; stroke-width: 1.5; stroke-dasharray: 2 4; stroke-linecap: round; opacity: 0.8; }
.hb-motion-readout, :is(.hb-blocks, .hb-tag) p.hb-motion-readout {
  margin: 4px 0 0;
  min-height: calc(18 * var(--hb-px, 1px));
  font-size: calc(12.5 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}

/* The player: play, the time as a slider, the time in words. */
.hb-motion-player { display: flex; align-items: center; gap: 10px; }
.hb-motion-play {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--hb-line-strong);
  border-radius: 50%;
  background: none;
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-motion-play:hover { background: var(--hb-well); }
.hb-motion-play:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-motion-time {
  flex: 1;
  min-width: 0;
  /* Taller than the track it shows, so a finger finds it. */
  height: 36px;
  margin: 0;
  appearance: none;
  -webkit-appearance: none;
  background: none;
  cursor: pointer;
}
.hb-motion-time::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(to right, var(--hb-ink) var(--hb-motion-done, 0%), var(--hb-line-strong) var(--hb-motion-done, 0%));
}
.hb-motion-time::-moz-range-track { height: 4px; border-radius: 2px; background: var(--hb-line-strong); }
.hb-motion-time::-moz-range-progress { height: 4px; border-radius: 2px; background: var(--hb-ink); }
.hb-motion-time::-webkit-slider-thumb {
  appearance: none;
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  margin-top: -8px;
  border: 0;
  border-radius: 50%;
  background: var(--hb-ink);
}
.hb-motion-time::-moz-range-thumb { width: 20px; height: 20px; border: 0; border-radius: 50%; background: var(--hb-ink); }
.hb-motion-time:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }
.hb-motion-now {
  flex: 0 0 auto;
  min-width: 4ch;
  text-align: right;
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--hb-ink);
}
`;var j2=`/* A drawing (Drawing.tsx): the model's SVG as an image, in the room the board gives it, never taller than a screen
   can show. \`color\` here is what the drawing's currentColor becomes; the transition is there for its end, which tells the
   drawing that the colour changed. */
.hb-drawing { display: flex; flex-direction: column; gap: 8px; margin: 0; min-width: 0; color: var(--hb-ink); transition: color 1ms; }
.hb-drawing-picture {
  display: block;
  width: 100%;
  max-height: 440px;
  object-fit: contain;
  border-radius: 12px;
  background: var(--hb-well);
  user-select: none;
}
.hb-drawing-caption, .hb-drawing-missing, :is(.hb-blocks, .hb-tag) p.hb-drawing-missing {
  margin: 0;
  font-size: calc(12.5 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
`;var X2=`/* Notes (Notes.tsx): a study note set like a book, a page at a time. The type is a serif face the reader's device
   already has; the page wears the board's own tones (no paper, no colour of its own).

   How the pages are made: the text (.hb-notes-flow) is one column of a fixed height, so what does not fit runs on
   into a next column to its right, and so on. The book (.hb-notes-book) is a window on those columns, put on one
   page at a time. The space between two columns is twice the page's side margin, which makes one page
   exactly one card's width: page n starts at n card-widths. */
.hb-notes {
  --hb-notes-serif: ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  --hb-notes-side: calc(20 * var(--hb-px, 1px));
  /* A page keeps a book's upright shape in a narrow card, and stops growing in a wide one. */
  --hb-notes-page: clamp(460px, 150cqw, 600px);
  container-type: inline-size;
  position: relative;
  padding: 0;
  min-width: 0;
  overflow: hidden;
  /* The turning leaves stand out of the page in depth; they stay inside the card's rounded corners. */
  isolation: isolate;
}
.hb-notes-book {
  position: relative;
  height: var(--hb-notes-page);
  /* The book is moved from page to page by Notes.tsx, never by the reader's own scrolling: a sideways swipe turns a
     page (the finger is followed there), and an up-and-down one is the chat's. */
  overflow: hidden;
  touch-action: pan-y;
  /* Pages run left to right whatever the host's direction is; the arithmetic counts on it. */
  direction: ltr;
  /* How many columns a page has, for Notes.tsx to read: an open book turns its pages another way. */
  --hb-notes-columns: 1;
}
.hb-notes-book:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
.hb-notes-flow {
  box-sizing: border-box;
  height: 100%;
  padding: calc(22 * var(--hb-px, 1px)) var(--hb-notes-side) calc(8 * var(--hb-px, 1px));
  column-count: 1;
  column-gap: calc(2 * var(--hb-notes-side));
  column-fill: auto;
  orphans: 2;
  widows: 2;
}
/* Room for every page (the flowing text alone stops short of the last page's far margin). */
.hb-notes-room { position: absolute; top: 0; left: 0; height: 1px; pointer-events: none; }

/* A page turning (turn.ts): for the length of a turn, copies of pages lie over the book, cut along the crease of
   the folding sheet. Flat geometry only, so every browser draws the same turn. */
.hb-notes-leaves {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--hb-notes-page);
  pointer-events: none;
  /* As the book: the copies' pages run left to right too. */
  direction: ltr;
  /* Paper that hides what lies under it: the card's own tone, on the page's ground. */
  --hb-notes-paper: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
}
/* How much paper has lifted, 0 (none) to 1; turn.ts keeps it. The shadows follow it. */
.hb-notes-turn { --hb-notes-lift: 0; }
.hb-notes-turn, .hb-notes-turn-part, .hb-notes-leaf, .hb-notes-flap-lift, .hb-notes-flap {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
/* A still copy of a page. */
.hb-notes-leaf { background: var(--hb-notes-paper); transform-origin: 0 0; }
.hb-notes-leaf-page { position: relative; overflow: hidden; }
/* A copy is a still picture: whatever moved when its page was first drawn (a chart drawing itself) is at its end. */
.hb-notes-leaf * {
  animation-delay: 0s !important;
  animation-duration: 0.001s !important;
  animation-iteration-count: 1 !important;
  transition: none !important;
}
/* The part of the sheet folded over, seen from the back: paper a shade deeper than the page, and the soft shadow
   lifted paper casts on what it lies over. */
.hb-notes-flap-lift {
  filter: drop-shadow(0 1px calc(16px * var(--hb-notes-lift)) rgb(0 0 0 / calc(0.34 * var(--hb-notes-lift))));
}
.hb-notes-flap {
  /* Plain paper where a browser does not mix colours. */
  background: var(--hb-notes-paper);
  background: linear-gradient(color-mix(in srgb, var(--hb-ink) 5%, transparent), color-mix(in srgb, var(--hb-ink) 5%, transparent)), var(--hb-notes-paper);
}
.hb-notes-leaf-back { background: none; }
/* A phone's page has a blank back: the print of its front shows through, faintly and the wrong way round. */
.hb-notes-leaf-through { opacity: 0.07; }
/* Shading laid along the crease (turn.ts places and sizes it). */
.hb-notes-turn-band { position: absolute; top: 0; left: 0; transform-origin: 0 0; }
/* Across the folded paper, from its far edge (left) to the crease (right): it rounds over, so it catches the light
   just before the crease and falls into shade at it. */
.hb-notes-turn-curl {
  background: linear-gradient(to right,
    rgb(0 0 0 / 0.1) 0%, rgb(0 0 0 / 0.02) 35%, rgb(255 255 255 / 0.1) 70%, rgb(0 0 0 / 0.04) 86%, rgb(0 0 0 / 0.2) 100%);
}
/* On the page uncovered, from the crease (left) outwards: the shadow under the lifted paper. */
.hb-notes-turn-cast {
  background: linear-gradient(to right, rgb(0 0 0 / 0.3), rgb(0 0 0 / 0.08) 45%, rgb(0 0 0 / 0));
  opacity: var(--hb-notes-lift);
}

/* The cover: the first page, to itself. The title in the middle of the page, a short line under it, then who it is
   by; a picture, when the note has one, above them. Nothing else: a book's cover is quiet. */
.hb-notes {
  /* One page's room for text: the page less the flow's own top and bottom margins. */
  --hb-notes-text-room: calc(var(--hb-notes-page) - 32 * var(--hb-px, 1px));
}
.hb-notes-front {
  box-sizing: border-box;
  height: var(--hb-notes-text-room);
  padding: 0 calc(8 * var(--hb-px, 1px)) calc(20 * var(--hb-px, 1px));
  display: flex;
  flex-direction: column;
  align-items: center;
  /* In the middle of the page; a cover with more than fits starts at the top and is cut at the foot, so nothing of
     it runs on to the opening page. */
  justify-content: safe center;
  overflow: hidden;
  gap: calc(14 * var(--hb-px, 1px));
  text-align: center;
  break-inside: avoid;
  break-after: column;
}
/* As wide as the page, for a drawing: it has no width of its own, and shrank to a dot. */
.hb-notes-front-picture { width: 100%; min-width: 0; max-width: 100%; }
/* The cover's picture is shown whole, at most two fifths of the page tall: with a title of four lines and the line
   under it, that still fits a phone's page. */
.hb-notes-front-picture :is(img, svg) {
  display: block;
  width: auto;
  max-width: 100%;
  max-height: calc(var(--hb-notes-page) * 0.42);
  margin: 0 auto;
  object-fit: contain;
}
.hb-notes-front-picture figcaption { display: none; }
.hb-notes-front-title, :is(.hb-blocks, .hb-tag) p.hb-notes-front-title {
  margin: 0;
  font-family: var(--hb-notes-serif);
  font-size: calc(30 * var(--hb-px, 1px));
  line-height: 1.12;
  font-weight: 600;
  letter-spacing: -0.012em;
  text-wrap: balance;
  color: var(--hb-ink);
  /* A very long title is cut after four lines here; the opening page has it whole. */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  overflow: hidden;
  flex: 0 0 auto;
}
.hb-notes-front-line { flex: 0 0 auto; width: calc(36 * var(--hb-px, 1px)); height: 1px; background: var(--hb-line-strong); }
.hb-notes-front-by, :is(.hb-blocks, .hb-tag) p.hb-notes-front-by {
  margin: 0;
  font-family: var(--hb-notes-serif);
  font-size: calc(14.5 * var(--hb-px, 1px));
  font-style: italic;
  color: var(--hb-muted);
  /* One line: a longer one ends in an ellipsis. */
  flex: 0 0 auto;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* The opening page: the title again, the opening paragraph and the contents, to itself. */
.hb-notes-cover { break-after: column; }
.hb-notes-title, :is(.hb-blocks, .hb-tag) h2.hb-notes-title {
  margin: 0 0 calc(14 * var(--hb-px, 1px));
  padding-bottom: calc(14 * var(--hb-px, 1px));
  border-bottom: 1px solid var(--hb-line-strong);
  font-family: var(--hb-notes-serif);
  font-size: calc(27 * var(--hb-px, 1px));
  line-height: 1.14;
  font-weight: 600;
  letter-spacing: -0.012em;
  text-wrap: balance;
  color: var(--hb-ink);
}
/* The contents: each section's number and title; a tap turns to its page. The list is never split: when it does
   not fit under a long opening it moves to the next page whole, as a contents page. */
.hb-notes-contents, :is(.hb-blocks, .hb-tag) ol.hb-notes-contents {
  list-style: none;
  margin: calc(14 * var(--hb-px, 1px)) 0 0;
  padding: calc(8 * var(--hb-px, 1px)) 0 0;
  border-top: 1px solid var(--hb-line);
  break-inside: avoid;
}
.hb-notes-contents li { margin: 0; padding: 0; }
.hb-notes-entry {
  display: flex;
  align-items: baseline;
  gap: calc(10 * var(--hb-px, 1px));
  width: 100%;
  margin: 0;
  padding: calc(3.5 * var(--hb-px, 1px)) 0;
  border: 0;
  background: none;
  font-family: var(--hb-notes-serif);
  font-size: calc(15 * var(--hb-px, 1px));
  line-height: 1.25;
  text-align: left;
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-notes-entry:hover { color: var(--hb-accent); }
.hb-notes-entry:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }

/* Under the pages: where you are, and two arrows for a mouse (a finger swipes). */
.hb-notes-nav {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  min-height: 32px;
  padding: calc(6 * var(--hb-px, 1px)) var(--hb-notes-side) calc(12 * var(--hb-px, 1px));
}
.hb-notes-count { margin-right: auto; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-notes-arrow {
  display: none;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 16px;
  background: var(--hb-well);
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-notes-arrow:hover { background: var(--hb-line-strong); }
.hb-notes-arrow:disabled { opacity: 0.35; cursor: default; background: var(--hb-well); }
.hb-notes-arrow:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
@media (hover: hover) {
  .hb-notes-arrow { display: inline-flex; }
}
.hb-notes-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* The prose: a book's measure and leading. */
.hb-notes-intro, .hb-notes-text, :is(.hb-blocks, .hb-tag) p:is(.hb-notes-intro, .hb-notes-text) {
  margin: 0 0 calc(10 * var(--hb-px, 1px));
  font-family: var(--hb-notes-serif);
  font-size: calc(16 * var(--hb-px, 1px));
  line-height: 1.58;
  color: var(--hb-ink);
  text-wrap: pretty;
  hyphens: auto;
  overflow-wrap: break-word;
}
.hb-notes-intro strong, .hb-notes-text strong { font-weight: 700; }
/* The opening paragraph begins with a large first letter, three lines deep. */
.hb-notes-intro::first-letter {
  float: left;
  margin: calc(5 * var(--hb-px, 1px)) calc(8 * var(--hb-px, 1px)) 0 0;
  font-size: calc(54 * var(--hb-px, 1px));
  line-height: 0.76;
  font-weight: 600;
}
.hb-notes-intro { margin-bottom: calc(6 * var(--hb-px, 1px)); }

/* A section is a chapter: it starts on a page of its own. */
.hb-notes-section { margin-top: 0; break-before: column; }
.hb-notes-heading, :is(.hb-blocks, .hb-tag) h3.hb-notes-heading {
  display: flex;
  align-items: baseline;
  gap: calc(9 * var(--hb-px, 1px));
  margin: 0;
  font-family: var(--hb-notes-serif);
  font-size: calc(18.5 * var(--hb-px, 1px));
  line-height: 1.25;
  font-weight: 700;
  color: var(--hb-ink);
  break-after: avoid;
  /* A heading is never left at the foot of a page with its text overleaf. Safari does not keep a heading with what
     follows, so the heading's own box, which is never split, reaches two lines down into its text and gives that
     room back with a margin: where those two lines do not fit, the heading goes over with them. */
  break-inside: avoid;
  padding-bottom: calc(52 * var(--hb-px, 1px));
  margin-bottom: calc(-45 * var(--hb-px, 1px));
}
/* The section's number, in the quiet tone and old-style figures where the face has them. */
.hb-notes-number {
  flex: 0 0 auto;
  font-weight: 400;
  font-variant-numeric: oldstyle-nums;
  color: var(--hb-muted);
}

/* A figure: another block inside the text. It keeps its own card. */
.hb-notes-figure {
  /* Under the large first letter, not beside it, when a chapter's text is only a line or two. */
  clear: both;
  margin: calc(12 * var(--hb-px, 1px)) 0;
  min-width: 0;
  break-inside: avoid;
  /* A figure taller than a page is kept to one, and scrolls up and down inside it. */
  max-height: calc(var(--hb-notes-page) - 44 * var(--hb-px, 1px));
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  /* A sideways swipe that starts on a figure turns the page, as one on the text does. */
  touch-action: pan-y;
}
/* A plate: a figure to look at for a while (a picture, a film of numbers), on a page of its own after its chapter's text, in the middle of the page and
   shown whole. */
.hb-notes-plate {
  box-sizing: border-box;
  height: var(--hb-notes-text-room);
  max-height: none;
  margin: 0;
  padding-bottom: calc(20 * var(--hb-px, 1px));
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  break-before: column;
}
.hb-notes-plate[data-kind="image"] :is(img, svg) {
  display: block;
  width: auto;
  max-width: 100%;
  max-height: calc(var(--hb-notes-page) * 0.72);
  margin: 0 auto;
  object-fit: contain;
}
.hb-notes-plate figcaption { text-align: center; }
/* A plate whose picture did not load (a dead link) is no page at all, rather than an empty one. A host's "show the
   picture" button counts as the picture: it is still to come. */
.hb-notes-plate:not(:has(img, svg, button)) { display: none; }
/* A table in a note does not scroll under its header, so the header need not stick. (Safari does not paint a
   sticky cell on a page after the first.) */
.hb-notes-figure .hb-table :is(th, td) { position: static; }

/* A page is narrow and as tall as it is: what a figure would hide past its edge is set closer instead. A table's words
   wrap, flash cards stand two to a row, and a flow that runs down keeps each box to a line where it can. */
.hb-notes-figure .hb-table-card { width: 100%; }
.hb-notes-figure .hb-table { width: 100%; min-width: 0; }
.hb-notes-figure .hb-table :is(td, th) { min-width: 0; padding-inline: 8px; font-size: calc(12.5 * var(--hb-px, 1px)); line-height: 1.35; white-space: normal; overflow-wrap: break-word; }
.hb-notes-figure .hb-table td.hb-num { white-space: nowrap; }
.hb-notes-figure .hb-table th button { height: auto; min-height: 30px; padding: 5px 0; line-height: 1.25; letter-spacing: 0; text-align: left; white-space: normal; }
.hb-notes-figure .hb-flip-grid { grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 8px; }
.hb-notes-figure .hb-flip-inner { min-height: 104px; }
.hb-notes-figure .hb-flip-face { padding: 9px 11px; gap: 4px; }
.hb-notes-figure .hb-flip-question { font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.3; }
.hb-notes-figure .hb-flip-answer { font-size: calc(12.5 * var(--hb-px, 1px)); line-height: 1.35; }
.hb-notes-figure .hb-flow-down .hb-flow-node { min-height: 32px; padding-block: 5px; }
.hb-notes-figure .hb-flow-down .hb-flow-holds { flex-basis: auto; margin-left: auto; }
.hb-notes-figure .hb-flow-down .hb-flow-more { order: 1; }
.hb-notes-figure .hb-flow-down .hb-flow-node:has(.hb-flow-holds) .hb-flow-more { margin-left: 0; }
.hb-notes-figure .hb-flow-down .hb-flow-arrow { height: 16px; }

/* The rule to remember: a quiet box, the sentence in italics. */
.hb-notes-rule, :is(.hb-blocks, .hb-tag) p.hb-notes-rule {
  clear: both;
  display: flex;
  flex-direction: column;
  gap: calc(3 * var(--hb-px, 1px));
  margin: calc(12 * var(--hb-px, 1px)) 0 0;
  padding: calc(10 * var(--hb-px, 1px)) calc(14 * var(--hb-px, 1px)) calc(11 * var(--hb-px, 1px));
  border-left: 2px solid var(--hb-line-strong);
  border-radius: 0 6px 6px 0;
  background: var(--hb-well);
  break-inside: avoid;
}
.hb-notes-rule-name { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-notes-rule-text {
  font-family: var(--hb-notes-serif);
  font-size: calc(15.5 * var(--hb-px, 1px));
  line-height: 1.45;
  font-style: italic;
  color: var(--hb-ink);
  text-wrap: pretty;
}
/* The rule is set in italics, so a word it leans on stands upright, as in print. */
.hb-notes-rule-text em { font-style: normal; }

/* Where there is room, a page is two columns with a thin line between, as an open book: the cover on the left,
   the first section facing it. A heading stays with its text, and a figure or a rule is never split. */
@container (min-width: 700px) {
  .hb-notes-flow { column-count: 2; }
  .hb-notes-book { --hb-notes-columns: 2; }
  /* The line down the middle of the open book: on the card, so it stays put while the pages turn under it. */
  .hb-notes::before {
    content: "";
    position: absolute;
    left: 50%;
    top: calc(22 * var(--hb-px, 1px));
    width: 1px;
    height: calc(var(--hb-notes-page) - 44 * var(--hb-px, 1px));
    background: var(--hb-line);
    pointer-events: none;
  }
  /* The same line, drawn again inside a turn: over the lying pages, under the paper that folds across it. */
  .hb-notes-turn-spine {
    position: absolute;
    left: 50%;
    top: calc(22 * var(--hb-px, 1px));
    width: 1px;
    height: calc(100% - 44 * var(--hb-px, 1px));
    background: var(--hb-line);
  }
  .hb-notes-title, :is(.hb-blocks, .hb-tag) h2.hb-notes-title { font-size: calc(34 * var(--hb-px, 1px)); }
  .hb-notes-front-title, :is(.hb-blocks, .hb-tag) p.hb-notes-front-title { font-size: calc(38 * var(--hb-px, 1px)); }
}

/* On paper there is nothing to swipe: the whole note, top to bottom. */
@media print {
  .hb-notes-book { height: auto; overflow: visible; }
  .hb-notes-flow { height: auto; column-count: 1; }
  .hb-notes-cover, .hb-notes-front { break-after: auto; }
  .hb-notes-front, .hb-notes-plate { height: auto; }
  .hb-notes-section, .hb-notes-plate { break-before: auto; }
  /* The opening page's heading already says the title. */
  .hb-notes-front-title, .hb-notes-front-line { display: none; }
  .hb-notes-figure { max-height: none; overflow: visible; }
  .hb-notes-nav, .hb-notes-room, .hb-notes-leaves, .hb-notes::before { display: none; }
}
`;var Y2=`/* The looks of a note (looks.ts): newsprint, a cloth-bound book, a magazine. The markup is the same in every look, so
   changing one is a change of attributes: data-look names the look (cloth-green), data-paper its family (cloth).
   A plain note has no data-paper and nothing in the first part touches it.

   Colour that must reach the edge of a page: to its sides, with box-shadows as wide as the page's margins, which take
   no room in the text; to its top and foot, on a layer of its own (.hb-notes-edge; Notes.tsx says why). */

/* --- Paper and ink: the board's tones, said again inside the note, so a figure on the page wears them too ---------- */
.hb-notes[data-paper] {
  --hb-notes-paper-tone: #f7f1e3;
  --hb-notes-acc: #8c2f1c;
  --hb-notes-rule: #1a150f;
  --hb-notes-dot: rgb(0 0 0 / 0.035);
  --hb-ink: #16120d;
  --hb-ink-2: #3c332a;
  --hb-muted: #6d6355;
  --hb-line: rgb(26 21 15 / 0.16);
  --hb-line-strong: rgb(26 21 15 / 0.3);
  --hb-well: rgb(26 21 15 / 0.06);
  --hb-card: #fffdf6;
  --hb-surface: var(--hb-notes-paper-tone);
  --hb-accent: var(--hb-notes-acc);
  --hb-accent-soft: color-mix(in srgb, var(--hb-notes-acc) 15%, transparent);
  --hb-accent-ink: var(--hb-notes-acc);
  --hb-notes-serif: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  --hb-notes-display: Didot, "Bodoni 72", "Bodoni MT", "Playfair Display", Georgia, "Times New Roman", serif;
  --hb-notes-small: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  color: var(--hb-ink);
  background: radial-gradient(var(--hb-notes-dot) 1px, transparent 1px) 0 0 / 3px 3px, var(--hb-notes-paper-tone);
}
.dark .hb-notes[data-paper] {
  --hb-notes-paper-tone: #1e1914;
  --hb-notes-acc: #e5805f;
  --hb-notes-rule: #e9dcc3;
  --hb-notes-dot: rgb(255 240 215 / 0.03);
  --hb-ink: #f1e7d3;
  --hb-ink-2: #d5c8b0;
  --hb-muted: #a4967f;
  --hb-line: rgb(255 240 215 / 0.16);
  --hb-line-strong: rgb(255 240 215 / 0.32);
  --hb-well: rgb(255 240 215 / 0.07);
  --hb-card: #29221b;
}
/* A turning leaf is the same paper. */
.hb-notes[data-paper] .hb-notes-leaves {
  --hb-notes-paper: linear-gradient(var(--hb-notes-paper-tone), var(--hb-notes-paper-tone));
}

/* --- The layer of colour behind the text: one page wide each, at its page's place in the row of pages --------------- */
.hb-notes[data-paper] :is(.hb-notes-book, .hb-notes-leaf-page) { isolation: isolate; }
.hb-notes-edge { position: absolute; top: 0; left: 0; z-index: -1; width: 100%; pointer-events: none; print-color-adjust: exact; }
.hb-notes-edge-cover { height: 100%; }
.hb-notes-edge-foot { top: auto; bottom: 0; height: calc(16 * var(--hb-px, 1px)); }
.hb-notes-edge-head { left: calc(var(--hb-notes-column) * 100%); height: calc(26 * var(--hb-px, 1px)); }

/* --- What the three share ------------------------------------------------------------------------------------------ */
.hb-notes[data-paper] :is(.hb-notes-heading, .hb-notes-entry) .hb-notes-between { display: none; }
.hb-notes[data-paper] .hb-notes-second { display: block; }
.hb-notes[data-paper] p.hb-notes-front-title {
  font-family: var(--hb-notes-display);
  font-size: calc(var(--hb-notes-head) * var(--hb-px, 1px));
  font-weight: 700;
  /* The lines are set close: the last one's descenders need room of their own, or the clamp cuts them. */
  padding-bottom: 0.2em;
  overflow-wrap: anywhere;
  -webkit-line-clamp: 6;
  line-clamp: 6;
}
/* The cover has said the title; the opening page keeps it for a screen reader only. */
.hb-notes[data-paper] h2.hb-notes-title {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip-path: inset(50%);
}
.hb-notes[data-paper] ol.hb-notes-contents { clear: both; margin-top: 0; padding-top: 0; border-top: 0; }
.hb-notes[data-paper] .hb-notes-contents::before {
  content: "Inside";
  display: block;
  margin-bottom: calc(6 * var(--hb-px, 1px));
  font-family: var(--hb-notes-display);
  font-size: calc(32 * var(--hb-px, 1px));
  line-height: 1.1;
  font-weight: 700;
  color: var(--hb-ink);
}
.hb-notes[data-paper] .hb-notes-intro { margin-bottom: calc(16 * var(--hb-px, 1px)); }
.hb-notes[data-paper] .hb-notes-entry {
  padding: calc(8 * var(--hb-px, 1px)) 0;
  border-bottom: 1px solid var(--hb-line-strong);
  font-size: calc(16 * var(--hb-px, 1px));
}
.hb-notes[data-paper] .hb-notes-entry .hb-notes-number {
  min-width: calc(20 * var(--hb-px, 1px));
  font-family: var(--hb-notes-display);
  font-size: calc(24 * var(--hb-px, 1px));
  line-height: 1;
  font-weight: 700;
  font-variant-numeric: lining-nums;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper] .hb-notes-entry .hb-notes-second {
  margin-top: 2px;
  font-size: calc(13.5 * var(--hb-px, 1px));
  font-style: italic;
  color: var(--hb-muted);
}
/* A chapter always starts a page, so its heading needs none of the room a plain note's keeps for two lines of text. */
.hb-notes[data-paper] h3.hb-notes-heading { display: block; padding-bottom: 0; margin-bottom: calc(12 * var(--hb-px, 1px)); }
.hb-notes[data-paper] .hb-notes-heading-title { display: block; text-wrap: balance; }
.hb-notes[data-paper] .hb-notes-heading .hb-notes-number {
  display: block;
  font-family: var(--hb-notes-small);
  font-size: calc(11 * var(--hb-px, 1px));
  line-height: 1.3;
  font-weight: 800;
  font-variant-numeric: lining-nums;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper] .hb-notes-heading .hb-notes-number::before { content: "Chapter "; }
/* The first letter of a chapter, and of the opening paragraph, three lines deep in the look's colour. */
.hb-notes[data-paper] .hb-notes-intro::first-letter,
.hb-notes[data-paper] .hb-notes-heading + .hb-notes-text::first-letter {
  float: left;
  margin: 0;
  padding: calc(5 * var(--hb-px, 1px)) calc(8 * var(--hb-px, 1px)) 0 0;
  font-family: var(--hb-notes-display);
  font-size: calc(58 * var(--hb-px, 1px));
  line-height: 0.8;
  font-weight: 700;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper] p.hb-notes-rule { border: 0; border-radius: 0; background: none; padding: 0; margin-top: calc(16 * var(--hb-px, 1px)); }
.hb-notes[data-paper] .hb-notes-rule-name {
  font-family: var(--hb-notes-small);
  font-size: calc(10.5 * var(--hb-px, 1px));
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper] .hb-notes-rule-text { font-size: calc(18 * var(--hb-px, 1px)); line-height: 1.32; }

/* --- Newspaper ----------------------------------------------------------------------------------------------------- */
.hb-notes[data-paper="newspaper"] .hb-notes-front { justify-content: flex-start; align-items: stretch; gap: 0; padding: 0; }
.hb-notes[data-paper="newspaper"] .hb-notes-front > * { order: 3; }
.hb-notes[data-paper="newspaper"] p.hb-notes-front-by {
  order: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 calc(12 * var(--hb-px, 1px));
  padding-bottom: calc(6 * var(--hb-px, 1px));
  border-bottom: 1px solid var(--hb-notes-rule);
  font-family: var(--hb-notes-small);
  font-size: calc(10 * var(--hb-px, 1px));
  font-style: normal;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: normal;
  color: var(--hb-ink-2);
}
.hb-notes[data-paper="newspaper"] p.hb-notes-front-title {
  order: 1;
  margin: calc(14 * var(--hb-px, 1px)) 0 calc(4 * var(--hb-px, 1px));
  line-height: 0.96;
  text-transform: uppercase;
}
.hb-notes[data-paper="newspaper"] .hb-notes-front-line {
  order: 2;
  width: auto;
  height: auto;
  margin-bottom: calc(16 * var(--hb-px, 1px));
  padding: calc(5 * var(--hb-px, 1px)) 0;
  border-top: 1px solid var(--hb-notes-rule);
  border-bottom: 3px double var(--hb-notes-rule);
  background: none;
}
.hb-notes[data-paper="newspaper"] .hb-notes-front-line::before {
  content: attr(data-chapters);
  font-family: var(--hb-notes-serif);
  font-size: calc(11.5 * var(--hb-px, 1px));
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--hb-ink-2);
}
.hb-notes[data-paper="newspaper"] p.hb-notes-lead {
  margin: 0;
  font-family: var(--hb-notes-serif);
  font-size: calc(17 * var(--hb-px, 1px));
  line-height: 1.42;
  font-style: italic;
  text-align: left;
  text-wrap: pretty;
  color: var(--hb-ink-2);
}
.hb-notes[data-paper="newspaper"] .hb-notes-lead::before {
  content: "In brief";
  display: table;
  margin-bottom: calc(9 * var(--hb-px, 1px));
}
.hb-notes[data-paper="newspaper"] .hb-notes-lead::before,
.hb-notes[data-paper="newspaper"] .hb-notes-heading .hb-notes-number {
  width: fit-content;
  padding: calc(4 * var(--hb-px, 1px)) calc(9 * var(--hb-px, 1px));
  border-radius: 2px;
  background: var(--hb-notes-acc);
  color: var(--hb-notes-paper-tone);
  font-family: var(--hb-notes-small);
  font-size: calc(11 * var(--hb-px, 1px));
  line-height: 1.3;
  font-style: normal;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.hb-notes[data-paper="newspaper"] .hb-notes-contents::before { padding-bottom: calc(10 * var(--hb-px, 1px)); border-bottom: 3px double var(--hb-notes-rule); }
.hb-notes[data-paper="newspaper"] .hb-notes-heading-title {
  margin-top: calc(10 * var(--hb-px, 1px));
  padding-bottom: calc(11 * var(--hb-px, 1px));
  border-bottom: 1px solid var(--hb-line-strong);
  font-size: calc(29 * var(--hb-px, 1px));
  line-height: 1.05;
  font-weight: 900;
  letter-spacing: -0.01em;
}
.hb-notes[data-paper="newspaper"] .hb-notes-heading .hb-notes-second { font-style: italic; color: var(--hb-notes-acc); }
.hb-notes[data-paper="newspaper"] p.hb-notes-rule {
  padding: calc(10 * var(--hb-px, 1px)) 0;
  border-top: 3px solid var(--hb-notes-rule);
  border-bottom: 1px solid var(--hb-notes-rule);
}
.hb-notes[data-paper="newspaper"] .hb-notes-rule-text { font-size: calc(19 * var(--hb-px, 1px)); }

/* --- Cloth book ---------------------------------------------------------------------------------------------------- */
.hb-notes[data-paper="cloth"] { --hb-notes-cloth: #6b1d1a; --hb-notes-gold: #e3bf6c; }
.hb-notes[data-look="cloth-green"] { --hb-notes-cloth: #1f4a38; --hb-notes-acc: #22604a; }
.hb-notes[data-look="cloth-blue"] { --hb-notes-cloth: #1d355c; --hb-notes-acc: #27518f; }
.hb-notes[data-look="cloth-plum"] { --hb-notes-cloth: #54284f; --hb-notes-acc: #7b3a73; }
.dark .hb-notes[data-look="cloth-green"] { --hb-notes-acc: #7cc4a4; }
.dark .hb-notes[data-look="cloth-blue"] { --hb-notes-acc: #8fb4ee; }
.dark .hb-notes[data-look="cloth-plum"] { --hb-notes-acc: #d79bcf; }
.hb-notes[data-paper="cloth"] .hb-notes-front {
  position: relative;
  padding: calc(26 * var(--hb-px, 1px)) calc(24 * var(--hb-px, 1px));
  gap: calc(18 * var(--hb-px, 1px));
}
/* The cloth and its weave, over the whole page. */
.hb-notes-edge-cover {
  background:
    repeating-linear-gradient(0deg, rgb(255 255 255 / 0.035) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(90deg, rgb(0 0 0 / 0.09) 0 1px, transparent 1px 3px), var(--hb-notes-cloth);
}
/* The gold frame: a thin line and a thick one. */
.hb-notes[data-paper="cloth"] .hb-notes-front::after {
  content: "";
  position: absolute;
  inset: 0;
  border: 1px solid var(--hb-notes-gold);
  outline: 3px solid var(--hb-notes-gold);
  outline-offset: -9px;
  pointer-events: none;
}
.hb-notes[data-paper="cloth"] p.hb-notes-front-title { line-height: 1.08; color: var(--hb-notes-gold); }
.hb-notes[data-paper="cloth"] .hb-notes-front-line { width: auto; height: auto; background: none; line-height: 1; color: var(--hb-notes-gold); }
.hb-notes[data-paper="cloth"] .hb-notes-front-line::before { content: "\\25C6\\2002\\25C6\\2002\\25C6"; font-size: calc(9 * var(--hb-px, 1px)); }
.hb-notes[data-paper="cloth"] p.hb-notes-front-by { white-space: normal; line-height: 1.4; color: #f0dcae; }
.hb-notes[data-paper="cloth"] .hb-notes-piece { display: block; }
.hb-notes:is([data-paper="cloth"], [data-paper="newspaper"]) .hb-notes-piece .hb-notes-between { display: none; }
/* A drawing on the cloth writes its own words in the gold. */
.hb-notes[data-paper="cloth"] .hb-notes-front { --hb-ink: var(--hb-notes-gold); --hb-muted: #f0dcae; }
.hb-notes[data-paper="cloth"] .hb-notes-contents::before { content: "Contents"; text-align: center; color: var(--hb-notes-acc); }
.hb-notes[data-paper="cloth"] h3.hb-notes-heading { padding-top: calc(6 * var(--hb-px, 1px)); text-align: center; }
.hb-notes[data-paper="cloth"] .hb-notes-heading-title {
  margin-top: calc(8 * var(--hb-px, 1px));
  font-family: var(--hb-notes-display);
  font-size: calc(28 * var(--hb-px, 1px));
  line-height: 1.12;
}
.hb-notes[data-paper="cloth"] .hb-notes-heading .hb-notes-second {
  margin-top: calc(6 * var(--hb-px, 1px));
  font-family: var(--hb-notes-serif);
  font-size: calc(16 * var(--hb-px, 1px));
  font-weight: 400;
  font-style: italic;
  color: var(--hb-muted);
}
.hb-notes[data-paper="cloth"] .hb-notes-heading::after {
  content: "\\25C6";
  display: block;
  margin-top: calc(9 * var(--hb-px, 1px));
  font-size: calc(9 * var(--hb-px, 1px));
  line-height: 1;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper="cloth"] p.hb-notes-rule {
  padding: calc(16 * var(--hb-px, 1px)) calc(18 * var(--hb-px, 1px));
  border: 1px solid var(--hb-notes-acc);
  outline: 1px solid var(--hb-notes-acc);
  outline-offset: -5px;
  background: var(--hb-card);
  text-align: center;
}
.hb-notes[data-paper="cloth"] .hb-notes-rule-text { font-size: calc(17 * var(--hb-px, 1px)); }

/* --- Magazine: a colour for each chapter, six of them, then round again. --hb-notes-band is the colour under white
   words, day and night; --hb-notes-acc is the same colour as ink on the page. ---------------------------------------- */
.hb-notes[data-paper="magazine"] {
  --hb-notes-band-1: #a8361f; --hb-notes-band-2: #1d5f63; --hb-notes-band-3: #93650c; --hb-notes-band-4: #663259; --hb-notes-band-5: #27466f; --hb-notes-band-6: #3c5a2c;
  --hb-notes-acc-1: #a8361f; --hb-notes-acc-2: #1d5f63; --hb-notes-acc-3: #855a08; --hb-notes-acc-4: #663259; --hb-notes-acc-5: #27466f; --hb-notes-acc-6: #3c5a2c;
}
.dark .hb-notes[data-paper="magazine"] {
  --hb-notes-acc-1: #e5805f; --hb-notes-acc-2: #74c0c2; --hb-notes-acc-3: #e0b458; --hb-notes-acc-4: #d79bcf; --hb-notes-acc-5: #8fb4ee; --hb-notes-acc-6: #a5c68c;
}
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 1), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 1) { --hb-notes-band: var(--hb-notes-band-1); --hb-notes-acc: var(--hb-notes-acc-1); }
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 2), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 2) { --hb-notes-band: var(--hb-notes-band-2); --hb-notes-acc: var(--hb-notes-acc-2); }
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 3), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 3) { --hb-notes-band: var(--hb-notes-band-3); --hb-notes-acc: var(--hb-notes-acc-3); }
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 4), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 4) { --hb-notes-band: var(--hb-notes-band-4); --hb-notes-acc: var(--hb-notes-acc-4); }
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 5), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 5) { --hb-notes-band: var(--hb-notes-band-5); --hb-notes-acc: var(--hb-notes-acc-5); }
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 6), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 6) { --hb-notes-band: var(--hb-notes-band-6); --hb-notes-acc: var(--hb-notes-acc-6); }

.hb-notes[data-paper="magazine"] .hb-notes-front {
  justify-content: flex-start;
  align-items: stretch;
  gap: 0;
  padding: 0;
  text-align: left;
  /* The tiles' colour runs out to the page's edges: cut there, not at the text's own box. One piece all the same. */
  overflow: visible;
  contain: size;
  clip-path: inset(0 -20px);
}
.hb-notes[data-paper="magazine"] .hb-notes-front > * { order: 2; }
.hb-notes[data-paper="magazine"] .hb-notes-front-line { order: 0; width: auto; height: auto; background: none; }
.hb-notes[data-paper="magazine"] .hb-notes-front-line::before {
  content: attr(data-chapters);
  font-family: var(--hb-notes-small);
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper="magazine"] p.hb-notes-front-title { order: 1; margin: calc(10 * var(--hb-px, 1px)) 0 calc(3 * var(--hb-px, 1px)); line-height: 0.96; letter-spacing: -0.02em; }
.hb-notes[data-paper="magazine"] p.hb-notes-front-by { font-size: calc(13.5 * var(--hb-px, 1px)); }
.hb-notes[data-paper="magazine"] .hb-notes-front-picture { order: 3; margin-top: calc(16 * var(--hb-px, 1px)); }
.hb-notes-tiles { order: 3; display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: minmax(calc(60 * var(--hb-px, 1px)), calc(118 * var(--hb-px, 1px))); max-height: calc(240 * var(--hb-px, 1px)); margin-top: auto; }
.hb-notes-tile {
  --hb-notes-side-way: -20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2px;
  min-width: 0;
  margin: 0;
  padding: calc(9 * var(--hb-px, 1px)) calc(12 * var(--hb-px, 1px));
  border: 0;
  border-radius: 0;
  background: var(--hb-notes-band);
  /* Out to the page's side. */
  box-shadow: var(--hb-notes-side-way) 0 0 var(--hb-notes-band);
  font-family: var(--hb-notes-serif);
  font-size: calc(14.5 * var(--hb-px, 1px));
  line-height: 1.15;
  font-weight: 700;
  text-align: left;
  color: #fff;
  cursor: pointer;
  print-color-adjust: exact;
}
.hb-notes-tile:nth-child(odd) { padding-left: 0; }
.hb-notes-tile:nth-child(even) { --hb-notes-side-way: 20px; padding-right: 0; }
.hb-notes-tile:last-child:nth-child(odd) { grid-column: 1 / -1; box-shadow: -20px 0 0 var(--hb-notes-band), 20px 0 0 var(--hb-notes-band); }
.hb-notes-tile::before { content: attr(data-number); font-family: var(--hb-notes-display); font-size: calc(28 * var(--hb-px, 1px)); line-height: 0.9; opacity: 0.9; }
/* Many chapters: low tiles, the number beside the name. */
.hb-notes-tiles:has(.hb-notes-tile:nth-child(5)) .hb-notes-tile { flex-direction: row; justify-content: flex-start; align-items: center; gap: calc(9 * var(--hb-px, 1px)); font-size: calc(13 * var(--hb-px, 1px)); }
.hb-notes-tile span { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; overflow: hidden; }
.hb-notes-tile:hover { filter: brightness(1.12); }
.hb-notes-tile:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }

.hb-notes[data-paper="magazine"] h3.hb-notes-heading {
  position: relative;
  /* The number lies under the title inside the band only: neither may rise over a turning page. */
  isolation: isolate;
  margin-bottom: calc(18 * var(--hb-px, 1px));
  padding-bottom: calc(14 * var(--hb-px, 1px));
  background: var(--hb-notes-band);
  box-shadow: -20px 0 0 var(--hb-notes-band), 20px 0 0 var(--hb-notes-band);
  color: #fff;
  print-color-adjust: exact;
}
.hb-notes[data-paper="magazine"] .hb-notes-heading::after {
  content: attr(data-number);
  position: absolute;
  right: -8px;
  bottom: calc(12 * var(--hb-px, 1px));
  font-family: var(--hb-notes-display);
  font-size: calc(112 * var(--hb-px, 1px));
  line-height: 0.8;
  opacity: 0.2;
}
.hb-notes[data-paper="magazine"] .hb-notes-heading > span { position: relative; z-index: 1; }
.hb-notes[data-paper="magazine"] .hb-notes-heading .hb-notes-number { color: #fff; }
.hb-notes[data-paper="magazine"] .hb-notes-heading-title { margin-top: calc(22 * var(--hb-px, 1px)); font-family: var(--hb-notes-display); font-size: calc(29 * var(--hb-px, 1px)); line-height: 1.05; }
.hb-notes[data-paper="magazine"] .hb-notes-heading .hb-notes-second { margin-top: calc(6 * var(--hb-px, 1px)); font-family: var(--hb-notes-serif); font-size: calc(16 * var(--hb-px, 1px)); font-weight: 400; font-style: italic; }
.hb-notes[data-paper="magazine"] .hb-notes-figure { --hb-accent: var(--hb-notes-acc); --hb-accent-ink: var(--hb-notes-acc); --hb-accent-soft: color-mix(in srgb, var(--hb-notes-acc) 15%, transparent); }
.hb-notes[data-paper="magazine"] .hb-notes-text strong { color: var(--hb-notes-acc); }
.hb-notes[data-paper="magazine"] p.hb-notes-rule { padding: calc(13 * var(--hb-px, 1px)) calc(16 * var(--hb-px, 1px)) calc(14 * var(--hb-px, 1px)); border-radius: 4px; background: var(--hb-notes-band); print-color-adjust: exact; }
.hb-notes[data-paper="magazine"] :is(.hb-notes-rule-name, .hb-notes-rule-text) { color: #fff; }

/* --- Figures, printed: on paper a figure has no card of its own. It lies on the page between rules, its title in the
   look's display face, and its series wear the look's inks. The inks keep the board's order of hues apart enough to
   tell neighbours from each other; day and night each have their own set. ------------------------------------------- */
.hb-notes[data-paper] {
  --hb-chart-1: #a8361f; --hb-chart-2: #27518f; --hb-chart-3: #b27a10; --hb-chart-4: #2b7a6b;
  --hb-chart-5: #7b3a73; --hb-chart-6: #5d7a2a; --hb-chart-7: #6b5c4b; --hb-chart-8: #c2607a;
}
.dark .hb-notes[data-paper] {
  --hb-chart-1: #e5805f; --hb-chart-2: #8fb4ee; --hb-chart-3: #e0b458; --hb-chart-4: #74c0a8;
  --hb-chart-5: #d79bcf; --hb-chart-6: #a9c878; --hb-chart-7: #b9a992; --hb-chart-8: #ee9db2;
}
.hb-notes[data-paper] .hb-notes-figure .hb-card {
  padding: calc(10 * var(--hb-px, 1px)) 0;
  border: 0;
  border-radius: 0;
  background: none;
}
.hb-notes[data-paper] .hb-notes-figure :is(.hb-card-title, .hb-chart-title) {
  font-family: var(--hb-notes-display);
  font-size: calc(20 * var(--hb-px, 1px));
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: 0;
  white-space: normal;
  text-wrap: balance;
  color: var(--hb-ink);
}
/* Two headline numbers stand side by side on a phone's page too. */
.hb-notes[data-paper] .hb-notes-figure .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(calc(120 * var(--hb-px, 1px)), 1fr)); gap: 0 calc(16 * var(--hb-px, 1px)); }
/* The names above a film reach 6px past its card; a page has no card to reach into. */
.hb-notes[data-paper] .hb-notes-figure .hb-motion-legend { margin-inline: 0; }
.hb-notes[data-paper] .hb-notes-figure:not([data-kind="image"]) { border-top: 1px solid var(--hb-line-strong); border-bottom: 1px solid var(--hb-line-strong); }
/* On a page of its own a figure needs no rules to part it from the text. */
.hb-notes[data-paper] .hb-notes-plate:not([data-kind="image"]) { border: 0; }
.hb-notes[data-paper="newspaper"] .hb-notes-figure:not([data-kind="image"]) .hb-card { border-top: 3px solid var(--hb-notes-rule); }
.hb-notes[data-paper="newspaper"] .hb-notes-figure:not([data-kind="image"]) { border-top: 0; }
.hb-notes[data-paper="cloth"] .hb-notes-figure .hb-card-title { text-align: center; }
.hb-notes[data-paper="magazine"] .hb-notes-figure:not([data-kind="image"]) .hb-card { border-top: 6px solid var(--hb-notes-band); }
.hb-notes[data-paper="magazine"] .hb-notes-figure:not([data-kind="image"]) { border-top: 0; }
.hb-notes[data-paper="magazine"] .hb-notes-figure :is(.hb-card-title, .hb-chart-title) { color: var(--hb-notes-acc); }

/* --- The button that changes the look, on a plain note too --------------------------------------------------------- */
.hb-notes-nav { position: relative; z-index: 2; }
.hb-notes-look-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  margin: 0;
  padding: 0 12px;
  border: 0;
  border-radius: 16px;
  background: var(--hb-well);
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-notes-look-button:hover, .hb-notes-look-button[aria-expanded="true"] { background: var(--hb-line-strong); }
.hb-notes-look-row {
  position: absolute;
  right: calc(12 * var(--hb-px, 1px));
  bottom: calc(100% + 2px);
  left: calc(12 * var(--hb-px, 1px));
  max-width: 420px;
  margin-left: auto;
  padding: 10px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 14px;
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
  box-shadow: var(--hb-shadow);
}
.hb-notes-look-choices { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; }
.hb-notes-look-choice {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 7px 2px;
  border: 0;
  border-radius: 9px;
  background: none;
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  line-height: 1.2;
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-notes-look-choice:hover { background: var(--hb-well); }
.hb-notes-look-choice[aria-pressed="true"] { background: var(--hb-well); font-weight: 600; }
.hb-notes-look-swatch { display: grid; place-items: center; width: 40px; height: 50px; border: 1px solid var(--hb-line-strong); border-radius: 4px; font: 700 18px/1 Didot, "Bodoni 72", "Playfair Display", Georgia, serif; }
.hb-notes-look-choice[aria-pressed="true"] .hb-notes-look-swatch { outline: 2px solid var(--hb-ink); outline-offset: 2px; }
[data-swatch="newspaper"] { background: linear-gradient(#8c2f1c, #8c2f1c) 50% 8px / 24px 3px no-repeat #f7f1e3; color: #16120d; }
[data-swatch="cloth"] { background: #6b1d1a; color: #e3bf6c; }
[data-swatch="cloth-green"] { background: #1f4a38; }
[data-swatch="cloth-blue"] { background: #1d355c; }
[data-swatch="cloth-plum"] { background: #54284f; }
[data-swatch="magazine"] { background: linear-gradient(#1d5f63, #1d5f63) 0 100% / 50% 14px no-repeat, linear-gradient(#93650c, #93650c) 100% 100% / 50% 14px no-repeat, #a8361f; color: #fff; }
[data-swatch="plain"] { font-family: ui-serif, Georgia, serif; font-weight: 500; }
.hb-notes-look-cloths { display: flex; justify-content: center; gap: 10px; margin-top: 8px; padding-top: 10px; border-top: 1px solid var(--hb-line); }
.hb-notes-look-cloth { width: 30px; height: 30px; margin: 0; padding: 0; border: 2px solid transparent; border-radius: 15px; cursor: pointer; }
.hb-notes-look-cloth[aria-pressed="true"] { border-color: #e3bf6c; }
.hb-notes :is(.hb-notes-look-button, .hb-notes-look-choice, .hb-notes-look-cloth):focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }

/* Two pages side by side have room for a larger title. */
@container (min-width: 700px) {
  .hb-notes-edge { width: 50%; }
  /* Two columns to a page: a chapter's column is half as far along. */
  .hb-notes-edge-head { left: calc(var(--hb-notes-column) * 50%); }
  .hb-notes[data-paper] p.hb-notes-front-title { font-size: calc(var(--hb-notes-head) * 1.12 * var(--hb-px, 1px)); }
}

@media print {
  .hb-notes-looks, .hb-notes-edge { display: none; }
  /* The title at the head of the first page, as a plain note prints it; the cover stays on the screen. */
  .hb-notes[data-paper] .hb-notes-front { display: none; }
  .hb-notes[data-paper] h2.hb-notes-title { position: static; width: auto; height: auto; margin-bottom: 14px; clip-path: none; font-family: var(--hb-notes-display); }
}
`;var F2=`/* Flow: boxes joined by arrows, left to right (.hb-flow-right) or top to bottom (.hb-flow-down). A group is a dashed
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
`;var P2=`/* Steps: one step at a time; its place top right, the step's title and text, an optional photo, then a row of dots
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
`;var q2=`/* Layers: the stack on a canvas beside the slab's note, Back / Next and the slab list (side by side when there is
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
`;var G2=`/* Progress: a track toward a goal, with checkpoints, threshold bands and segments */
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
`;var K2=`/* Streak */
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
`;var V2=`/* A row of pill buttons (the pills themselves are in styles/shared.css). */
.hb-actions { display: flex; flex-wrap: wrap; gap: 8px; }
`;var W2=`/* Tiles: cover cards. Every card keeps the cover shape \u2014 its height comes from its aspect-ratio, never from the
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

/* Option cards (Tiles.tsx): tiles that say what an option is worth weighing by. A card on the board's own paper with
   a hairline: the figure large, the badge beside it, the title, the facts as quiet label and value lines, and a foot
   row that says what a tap does. Cards in one row are as tall as the tallest, and the foot row sits at the bottom of
   each, so the rows line up across cards. */
.hb-opts { min-width: 0; }
.hb-opts-strip { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; }
/* Open details are a row of the grid right after their card's own row, as for cover tiles. */
.hb-opts-strip:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-opts-strip > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
.hb-opt {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  margin: 0;
  padding: 14px;
  border: 1px solid var(--hb-line);
  border-radius: 22px;
  background: var(--hb-card);
  color: var(--hb-ink);
  font: inherit;
  text-align: start;
  transition: transform 0.15s var(--hb-ease-out), border-color 0.15s ease;
}
.hb-opt-open, .hb-opt-act { cursor: pointer; -webkit-tap-highlight-color: transparent; }
.hb-opt-open:active, .hb-opt-act:active { transform: scale(0.985); }
.hb-opt-act:disabled { cursor: default; transform: none; }
.hb-opt-pick { border-color: var(--hb-line-strong); }
.hb-opt-act:focus-visible, .hb-opt-more:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
@media (hover: hover) {
  .hb-opt-open:hover, .hb-opt-act:not(:disabled):hover { border-color: var(--hb-line-strong); }
}
/* A photo fills the card's top edge to edge, inside its rounding. */
.hb-opt-photo {
  display: block;
  margin: -14px -14px 2px;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 21px 21px 0 0;
  background: var(--hb-well);
}
.hb-opt-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.hb-opt-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.hb-opt-figure { display: flex; flex-direction: column; min-width: 0; }
/* A block's figures step down in size together as its longest one gets longer (figureSize), so each still fits
   beside its badge and the cards of one block read on one line. */
.hb-opt-value {
  font-size: calc(38 * var(--hb-px, 1px));
  line-height: 1;
  font-weight: 650;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-opt-value-long { font-size: calc(30 * var(--hb-px, 1px)); letter-spacing: -0.035em; }
.hb-opt-value-longer { font-size: calc(24 * var(--hb-px, 1px)); letter-spacing: -0.03em; }
.hb-opt-value-label {
  margin-top: 6px;
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: calc(16 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
/* The badge is a quiet chip; on the recommended card it is solid ink, the one strong mark on the row. A recommended
   card with no badge words carries a small solid tick in the same place. */
.hb-opt-badge { flex: none; }
.hb-opt-badge-pick { background: var(--hb-ink); color: var(--hb-surface); }
.hb-opt-tick {
  flex: none;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--hb-ink);
  color: var(--hb-surface);
}
.hb-opt-name {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: calc(18 * var(--hb-px, 1px));
  line-height: calc(23 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: -0.015em;
}
.hb-opt-name > svg { flex: none; color: var(--hb-muted); }
.hb-opt-title { flex: 1; min-width: 0; }
.hb-opt-sub {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: -5px;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-ink-2);
}
.hb-opt-facts {
  display: grid;
  grid-template-columns: fit-content(50%) minmax(0, 1fr);
  gap: 6px 14px;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
}
.hb-opt-fact { display: contents; }
.hb-opt-fact-label { color: var(--hb-muted); }
.hb-opt-fact-value { text-align: end; font-weight: 500; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
/* The foot row: "Look inside" on a card with details (the button the details belong to), or the words a tap sends
   on a card without. Pushed to the card's bottom. */
.hb-opt-more {
  appearance: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  margin: auto 0 0;
  padding: 10px 0 0;
  border: 0;
  border-top: 1px solid var(--hb-line);
  border-radius: 0;
  background: none;
  color: var(--hb-ink-2);
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  font-weight: 550;
  text-align: start;
  cursor: pointer;
}
.hb-opt-more > svg { flex: none; color: var(--hb-muted); }
.hb-opt-more-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-opt-act:disabled .hb-opt-more { cursor: default; }

/* On a phone: one row that swipes sideways and comes to rest a card at a time, the next card showing at the edge.
   The row may run past the board to the screen's edges: a host says how far that is with --hb-bleed (0 unless said),
   so the next card peeks in from the edge of the screen, not of the board. No scrollbar is drawn; the dots under the
   row say where it rests, the resting card's dot drawn long. */
.hb-opts-row > .hb-opts-strip {
  display: flex;
  margin-inline: calc(-1 * var(--hb-bleed, 0px));
  /* (Room above and below for a card's focus ring: the row clips what leaves it.) */
  padding: 4px var(--hb-bleed, 0px) 6px;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--hb-bleed, 0px);
  scrollbar-width: none;
}
.hb-opts-row > .hb-opts-strip::-webkit-scrollbar { display: none; }
.hb-opts-row > .hb-opts-strip > .hb-opt { flex: 0 0 min(78%, 320px); scroll-snap-align: start; }
/* The row clips what leaves it at its sides, so a card's focus ring is drawn just inside the card there. */
.hb-opts-row > .hb-opts-strip > .hb-opt-act:focus-visible { outline-offset: -2px; }
.hb-opts-dots { display: flex; justify-content: center; gap: 5px; margin-top: 6px; }
.hb-opts-dot {
  width: 5px;
  height: 5px;
  border-radius: 3px;
  background: var(--hb-line-strong);
  transition: width 0.25s var(--hb-ease-out), background-color 0.25s ease;
}
.hb-opts-dot-on { width: 14px; background: var(--hb-ink-2); }
@media (prefers-reduced-motion: reduce) {
  .hb-tile, .hb-opt, .hb-opts-dot { transition: none; }
}
`;var Z2=`/* Checklist */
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
`;var Q2=`/* Calculator; a form's slider uses the same .hb-calc-head, .hb-calc-label, .hb-calc-value and .hb-range. */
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
`;var J2=`/* Simulation: a title with the view switch, then Play, the time scrubber and the sliders, then the piles of dots or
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
`;var eS=`/* Form: at most 720px wide at the top of a reply (like a calculator), placed or not, filling its place in a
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
`;var tS=`/* briefing: Today's sky band. Fixed sky gradients with white text (every stop at least 4.5:1, a test checks); the counts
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
`;var nS=`/* tracker: Needs you | Handled. Small and quiet: an 11px state pill, 18px count badges, a 3px coloured edge by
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
`;var rS=`/* prepared: photo ideas, two by two, captions on a dark scrim; small, quiet buttons. */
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
`;var aS=`/* calendar: one flat, wide strip after Odie's Today. Date | next event and the day's events | the week. It stacks on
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
`;var oS=`/* upnext: Odie's Up Next cards. Each card takes its kind's two pastel colours (--ka, --kb from EventArt's kindVars),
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
`;var iS=`/* weather: one wide strip after Odie's Today. Big temperature | sky in place, high and tonight's low. */
.hb-blocks .hb-weather { display: flex; align-items: center; gap: 22px; padding: 16px 26px; border-radius: 22px;
  background: linear-gradient(105deg, color-mix(in srgb, #7aa7ff 22%, var(--hb-card)),
    color-mix(in srgb, #ffd66b 24%, var(--hb-card)) 100%); }
.hb-weather-temp { font-size: calc(44 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums; }
.hb-weather-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hb-weather-where { font-size: calc(16 * var(--hb-px, 1px)); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-weather-range { font-size: calc(13.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var lS=`/* Widget: one authored tree of layout, content, controls, structure and embedded blocks. Everything is drawn with the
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
`;var sS=`/* calendar_add: one event and the button that saves it to a calendar (the pill itself is in styles/shared.css). */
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
`;var cS=`/* person: a round photo or initials, then the name and the role. */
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
`;var uS=`/* quote: the words in quotes, then the stars and "\u2014 author \xB7 source". */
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
`;var hS=`/* Details (core/info): the \u24D8 mark an item or a block with details carries, the panel it opens beside the \u24D8 on a
   wide board (direction A of mockups/popover-ux-2026-12-06.html), the inline peek it opens under the item on a
   narrow board, or when the panel has no room (direction C), and the sheet it raises from the bottom of a phone's
   screen (InfoSheet.tsx). */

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

/* The details' main button (InfoContent.tsx): what the item's own tap used to do, under the body. The body scrolls
   in the panel and the sheet; this stays in view. A long message is cut with an ellipsis (its title says it whole). */
.hb-info-foot { flex: none; display: flex; }
.hb-info-act { width: 100%; min-height: 40px; justify-content: center; }
.hb-info-act-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-info-peek > .hb-info-foot { padding: 0 14px 14px; }
.hb-info-panel > .hb-info-foot { padding: 10px 16px 14px; border-top: 1px solid var(--hb-line); }

/* The sheet (InfoSheet.tsx): details on a phone. A fixed layer over the whole screen: a dim, and at its foot the
   sheet, at most 86% of the screen tall (the details scroll inside it) and clear of the home bar. Never inside a
   box that moves or clips: the layer is a child of the board root, like the panel.
   A swipe on the dim or the head moves nothing behind it (touch-action: none; InfoSheet.tsx stops the rest), and the
   details keep their own scroll to themselves (overscroll-behavior).
   The sheet carries no transform once it has risen, so a photo or a chart opened large from inside it (fixed layers
   of their own) still gets the whole screen. */
.hb-info-sheet-layer {
  --hb-sheet-dim: rgba(8, 9, 12, 0.44);
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background-color: var(--hb-sheet-dim);
  cursor: auto;
  touch-action: none;
  overscroll-behavior: contain;
  -webkit-tap-highlight-color: transparent;
  animation: hb-sheet-dim 0.3s ease-out;
  transition: background-color 0.24s ease-in;
}
.dark .hb-info-sheet-layer { --hb-sheet-dim: rgba(0, 0, 0, 0.6); }
.hb-info-sheet {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 560px;
  max-height: 86vh;
  max-height: min(86dvh, calc(100dvh - env(safe-area-inset-top, 0px) - 24px));
  padding-bottom: env(safe-area-inset-bottom, 0px);
  border-radius: 26px 26px 0 0;
  background: var(--hb-surface);
  color: var(--hb-ink);
  box-shadow: 0 0 0 1px var(--hb-line), 0 -18px 48px rgba(0, 0, 0, 0.22);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
  text-align: start;
  /* It rises on one long ease; let go after a short pull, it settles back on the board's own curve. */
  animation: hb-sheet-rise 0.46s cubic-bezier(0.19, 1, 0.22, 1);
  transition: transform 0.3s var(--hb-ease-out);
}
/* Leaving (InfoSheet.tsx keeps it drawn for as long as this takes): the sheet slides down from wherever it is, a
   finger's pull included, and the dim clears. */
.hb-info-sheet-layer[data-leaving] { background-color: transparent; animation: none; }
.hb-info-sheet-layer[data-leaving] > .hb-info-sheet {
  transform: translateY(100%);
  animation: none;
  transition: transform 0.24s cubic-bezier(0.4, 0, 1, 1);
}
/* The grab pill and the title row are where a finger pulls the sheet down. */
.hb-info-sheet-grab { flex: none; display: block; padding: 8px 0 2px; touch-action: none; cursor: grab; }
.hb-info-sheet-grab::before {
  content: "";
  display: block;
  width: 38px;
  height: 5px;
  margin: 0 auto;
  border-radius: 3px;
  background: var(--hb-line-strong);
}
.hb-info-sheet > .hb-info-head {
  align-items: flex-start;
  padding: 8px 14px 10px 20px;
  touch-action: none;
  cursor: grab;
  -webkit-user-select: none;
  user-select: none;
}
.hb-info-sheet .hb-info-title {
  font-size: calc(19 * var(--hb-px, 1px));
  line-height: calc(25 * var(--hb-px, 1px));
  font-weight: 650;
  letter-spacing: -0.02em;
}
.hb-info-sheet .hb-info-meta { margin-top: 2px; font-size: calc(13 * var(--hb-px, 1px)); }
.hb-info-sheet .hb-info-close { width: 34px; height: 34px; background: var(--hb-well); color: var(--hb-ink-2); cursor: pointer; }
.hb-info-sheet > .hb-info-body {
  flex: 1 1 auto;
  min-height: 0;
  gap: 14px;
  padding: 4px 20px 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;
}
/* The details scroll inside the sheet, so their blocks keep their own height: as flex items of a box with a capped
   height they would otherwise shrink to fit, and a card that clips its overflow (a list, a table) would lose its
   last rows. (A slot draws no box: its block is the item.) */
.hb-info-sheet > .hb-info-body > *,
.hb-info-sheet > .hb-info-body > .hb-slot > * { flex-shrink: 0; }
/* The item's headline, said again where the sheet covers the item: its figure and its badge. */
.hb-info-sum { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.hb-info-sum-figure { display: flex; flex-direction: column; min-width: 0; }
.hb-info-sum-value {
  font-size: calc(40 * var(--hb-px, 1px));
  line-height: 1.05;
  font-weight: 650;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.hb-info-sum-label { margin-top: 4px; font-size: calc(13 * var(--hb-px, 1px)); color: var(--hb-muted); }
/* A thumb reads these at arm's length: the facts get the room the peek saves. */
.hb-info-sheet .hb-info-facts { font-size: calc(14 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); }
.hb-info-sheet .hb-info-facts dt { padding: 9px 14px 9px 0; }
.hb-info-sheet .hb-info-facts dd { padding: 9px 0; }
.hb-info-sheet > .hb-info-foot { padding: 10px 16px 12px; border-top: 1px solid var(--hb-line); }
.hb-info-sheet .hb-info-act { min-height: 50px; font-size: calc(15.5 * var(--hb-px, 1px)); }

@keyframes hb-info-appear { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@keyframes hb-info-slide { from { opacity: 0; transform: var(--hb-info-from, none); } to { opacity: 1; transform: none; } }
@keyframes hb-sheet-rise { from { transform: translateY(100%); } to { transform: none; } }
@keyframes hb-sheet-dim { from { background-color: transparent; } }
@keyframes hb-sheet-fade { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .hb-info-mark { transition: none; }
  .hb-info-peek, .hb-info-panel[data-side] { animation: none; }
  /* The sheet appears where it rests, with a short fade, and is gone at once when closed. */
  .hb-info-sheet-layer { animation: none; transition: none; }
  .hb-info-sheet { animation: hb-sheet-fade 0.16s ease-out; transition: none; }
  .hb-info-sheet-layer[data-leaving] > .hb-info-sheet { transition: none; }
}
`;var dS=`/* The Today page: an assembled dashboard. Only its header is the page's own; everything under it is catalog blocks. */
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
`;var pS=`/* The \u2726 button in the message box and its list (prompts/). It sits in Hermes's own composer, so it wears Hermes's own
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
`;var Oz=[x2,v2,w2,k2,S2,T2,N2,A2,M2,C2,E2,z2,R2,B2,O2,L2,_2,D2,H2,$2,I2,U2,j2,X2,Y2,F2,P2,q2,G2,K2,V2,W2,Z2,Q2,J2,eS,tS,nS,rS,aS,oS,iS,lS,sS,cS,uS,hS,dS,pS],fS=Oz.join(`
`);var jn=S(G(),1);var Qa=S(G(),1);var bS=new WeakSet;function gS(e){return e==="auto"||e==="scroll"||e==="overlay"}function mS(e,t){return!gS(getComputedStyle(e).overflowY)||e.scrollHeight<=e.clientHeight+1?!1:t>0?e.scrollTop+e.clientHeight<e.scrollHeight-1:e.scrollTop>0}function Lz(e){return gS(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+1}function _z(e,t){if(e.defaultPrevented||e.ctrlKey||bS.has(e))return;let n=e.deltaMode===1?16:e.deltaMode===2?600:1,r=e.deltaY*n;if(!r||Math.abs(r)<=Math.abs(e.deltaX*n))return;let a=null;for(let o=e.target;o&&o!==t;o=o.parentElement){if(mS(o,r))return;!a&&Lz(o)&&(a=o)}if(a)for(let o=a.parentElement;o;o=o.parentElement){if(mS(o,r)){bS.add(e),e.preventDefault(),o.scrollTop+=r;return}if(getComputedStyle(o).position==="fixed")return}}function yS(e){let t=n=>_z(n,e);return e.addEventListener("wheel",t,{passive:!1}),()=>e.removeEventListener("wheel",t)}var fa=S(G(),1),NS=S(C(),1),ug=(0,fa.createContext)({walks:new Map,setWalk:()=>{}});function kS({children:e}){let[t,n]=(0,fa.useState)(()=>new Map),r=(0,fa.useCallback)((o,i)=>{n(l=>{let s=l.get(o);if(s===i||s&&i&&s.steps===i.steps&&s.at===i.at&&s.from===i.from)return l;let c=new Map(l);return i===void 0?c.delete(o):c.set(o,i),c})},[]),a=(0,fa.useMemo)(()=>({walks:t,setWalk:r}),[t,r]);return(0,NS.jsx)(ug.Provider,{value:a,children:e})}function SS(e){let{walks:t}=(0,fa.useContext)(ug);return e===void 0?void 0:t.get(e)}function TS(){return(0,fa.useContext)(ug).setWalk}var cu=S(G(),1);var zS=S(G(),1);var AS=["mail","rupee","bell","cal","check","clock","chart","photo","spark","chat","brain","sun","moon","sunset","note","globe","search","heart","plane","bed","food","walk","pin","trophy","lock","star","leaf","flame","ticket","info","alert"];function Y(e){return typeof e=="number"&&isFinite(e)?e:null}function hg(e,t){let n=e.slice(0,t);return/[\ud800-\udbff]$/.test(n)?n.slice(0,-1):n}function L(e,t=120){if(typeof e!="string")return;let n=e.trim();if(n)return hg(n,t)}var $z=/^[\s\u001c-\u001f\u0085]*$/;function Bd(e){return[...e.filter(t=>typeof t=="string"&&!$z.test(t)),...e]}function z(e,t=120){for(let n of e){let r=L(n,t);if(r!==void 0)return r}}function Wt(e,t){if(e.length<=t)return e;let n=e.slice(0,t-1);/[\uD800-\uDBFF]$/.test(n)&&(n=n.slice(0,-1));let r=n.search(/\s\S*$/);return`${(r>t/2?n.slice(0,r):n).replace(/[\s,;:.–—-]+$/,"")}\u2026`}function Ye(e,t=120){let n=z(e,1/0);return n===void 0?void 0:Wt(n,t)}function ne(e){return e.find(t=>Array.isArray(t))}function ba(e){if(AS.includes(e))return e}function MS(e){return typeof e=="string"&&/^[0-9a-f]{8}$/.test(e)?e:void 0}function CS(e){if(!(typeof e!="number"||!Number.isInteger(e)||e<1||e>9999))return e}function lu(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="left"||t==="center"||t==="right"?t:void 0}function di(e){if(typeof e=="string"&&/^[a-z][a-z0-9_-]{0,23}$/.test(e))return e}function De(e){if(typeof e=="string"&&/^https:\/\//.test(e))return e}function su(e,t,n){if(e==null)return;let r=De(e);return r||t.at(n).drop(`${n} must be an https link; left out`),r}var Iz=/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?(?:[/?#]|$)/i;function ES(e){if(typeof e!="string")return;let t=e.trim();if(/^https:\/\//i.test(t)||Iz.test(t))return t}function O(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}var Bs=class e{path;dropped;constructor(t="",n=[]){this.path=t,this.dropped=n}at(t){let n=this.path?`${this.path}.${t}`:String(t);return new e(n,this.dropped)}drop(t){return this.dropped.push({path:this.path,why:t}),null}};function F(e,t,n,r){return e.length>t&&n.drop(`kept the first ${t} ${r} of ${e.length}`),e.slice(0,t)}function Zt(e,t=120){return Y(e)!==null?String(e):L(e,t)}function ma(e,t=120){for(let n of e){let r=Zt(n,t);if(r!==void 0)return r}}var Uz=/@\w[\w-]*:|@(?:diff|staged)\b/,kn="a button's message can't start with / @ or ! or carry @-references";function Ve(e){if(typeof e!="string")return!1;let t=e.replace(/[\p{Cf}\p{Cc}]/gu,n=>n===`
`||n==="	"?n:"").trim();return/^[/@!]/.test(t)||Uz.test(t)}var dg=()=>{},Se=(0,zS.createContext)({send:async()=>"nowhere",fill:dg}),RS=120,ga={sent:"Sent to chat.",drafted:"In the composer \u2014 press Send.",blocked:"Blocked from sending \u2014 in the composer \u2014 press Send.",failed:"Send failed \u2014 nothing was sent or kept.",closed:"Not sent \u2014 open this board's chat to answer.",nowhere:"No chat here.",unknown:"Delivery unconfirmed \u2014 check this board's chat and composer before retrying."};var Od=S(G(),1),se=(0,Od.createContext)({externalResources:!0,trackerManagement:!0,chatActions:!0,completeDraftedForms:!0});function It(){let{remoteImages:e,externalResources:t}=(0,Od.useContext)(se);return e??t}var BS=S(C(),1),jz={mail:'<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',rupee:'<path d="M7 5h10M7 9h10M13 19 8 13h2a4 4 0 0 0 0-8"/>',bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',note:'<path d="M6 4h9l4 4v12H6z"/><path d="M14 4v5h5M9 13h7M9 17h5"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',chart:'<path d="M4 19h16"/><path d="m5 15 4-5 4 3 6-7"/>',photo:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 4 3 3-2 4 3"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',chat:'<path d="M20 12a8 8 0 0 1-11.5 7.2L4 20l1-4.2A8 8 0 1 1 20 12z"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',moon:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',sunset:'<path d="M4 18h16M7 14a5 5 0 0 1 10 0M12 4v3M4.9 8.9l1.4 1.4M19.1 8.9l-1.4 1.4"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',plane:'<path d="M10.5 13.5 3 11l1.5-1.5 7.5 1L16 6.5a2 2 0 0 1 3 3L15 13.5l1 7.5L14.5 22.5 12 15z"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7h3"/>',walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 2.5 2V21M9 12l2-4 3 1 2 3M11 8l-2 5"/>',pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9.5 17h5"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',star:'<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7"/>',flame:'<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-1.5-2-1.5-3C7 10 6 12.5 6 15a6 6 0 0 0 6 6z"/>',ticket:'<path d="M4 8a2 2 0 0 0 0 4v4h16v-4a2 2 0 0 1 0-4V4H4zM14 4v16" transform="translate(0 2) scale(1 .9)"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',alert:'<path d="M12 4.5 21 19.5H3z"/><path d="M12 10.5v4M12 17v.01"/>'};function Te({name:e,size:t=16,stroke:n=2}){return(0,BS.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",dangerouslySetInnerHTML:{__html:jz[e]}})}var Fr=S(C(),1);function OS({items:e}){let{send:t}=(0,cu.useContext)(Se),{chatActions:n}=(0,cu.useContext)(se);return(0,Fr.jsx)("div",{className:"hb-actions",children:e.map((r,a)=>(0,Fr.jsxs)("button",{type:"button",className:"hb-pill",title:n?r.run:"No chat here.",disabled:!n,onClick:n?()=>t(r.run):void 0,children:[(0,Fr.jsx)(Te,{name:"spark",size:14,stroke:2.2}),r.label]},a))})}function LS({label:e,run:t,url:n}){let{send:r}=(0,cu.useContext)(Se),{externalResources:a,chatActions:o}=(0,cu.useContext)(se);return t?(0,Fr.jsx)("div",{className:"hb-actions",children:(0,Fr.jsxs)("button",{type:"button",className:"hb-pill",title:o?t:"No chat here.",disabled:!o,onClick:o?()=>r(t):void 0,children:[(0,Fr.jsx)(Te,{name:"spark",size:14,stroke:2.2}),e]})}):(0,Fr.jsx)("div",{className:"hb-actions",children:a?(0,Fr.jsxs)("a",{className:"hb-pill",href:n,target:"_blank",rel:"noreferrer",children:[(0,Fr.jsx)(Te,{name:"globe",size:14,stroke:2.2}),e]}):(0,Fr.jsxs)("span",{role:"note",children:[e," (link unavailable)"]})})}var Xz=3;function _S(e,t){let n=ne([e.items,e.buttons]);if(!n)return t.drop("actions needs items");let r=[];return n.forEach((a,o)=>{let i=z([a?.label,a?.text],40),l=z([a?.run,a?.ask,a?.message],300);if(!i||!l){t.at("items").at(o).drop("button needs a label and a run message");return}if(Ve(l)){t.at("items").at(o).drop(kn);return}r.push({label:i,run:l})}),r.length?{type:"actions",items:F(r,Xz,t,"buttons")}:t.drop("actions has no usable button")}function DS(e,t){let n=z([e.label,e.text],40);if(!n)return t.drop("button needs a label");let r=z([e.run,e.ask,e.message],300),a=De(e.url);return!r&&!a?t.drop("button needs run or an https url"):Ve(r)?t.drop(kn):O({type:"button",label:n,run:r,url:a})}var Hd=S(G(),1);function Ld(){return typeof navigator<"u"&&navigator.language?navigator.language:"en-US"}function HS(){return/-IN$/.test(Ld())}function pg(e,t){return e.toLocaleString("en-IN",{maximumFractionDigits:t})}function _d(e,t="%"){if(e==null||!isFinite(e))return"";let n=Math.abs(e).toFixed(1),r=t==="pt"?" pt":"%";return e>0?`\u25B2 ${n}${r}`:e<0?`\u25BC ${n}${r}`:`${n}${r}`}var Yz=/^([$₹€£¥])(Cr|K|M|B)?$/,Fz=/^([$₹€£¥])(\s?\p{L}[\p{L} .]{0,11})$/u;function Ua(e,t){let n=Yz.exec(t??""),r=n??Fz.exec(t??"");if(!r)return null;let[,a,o=""]=r,i=Math.abs(e),l=i>=1e3?0:n?o?1:2:i>=100?1:2,s=a==="\u20B9"?pg(i,l):Ut(i,{digits:l});return`${e<0?"-":""}${a}${s}${o==="Cr"?" Cr":o}`}function Ut(e,{digits:t}={}){let n=Math.abs(e);return t===void 0&&(t=n>=1e3?0:n>=100?1:2),e.toLocaleString(Ld(),{maximumFractionDigits:t})}function pi(e,t=Ld()){return new Intl.NumberFormat(t,{notation:"compact",maximumSignificantDigits:3}).format(e)}function Dd(e,t=1){return`${Ut(e,{digits:t})}%`}function He(e,t){let n=Ua(e,t);if(n!==null)return n;let r=Ut(e);if(t==="%")return`${r}%`;if(!t)return r;let a=/^[a-z]{3,}s$/i.test(t);return e===1&&a?`${r} ${t.slice(0,-1)}`:`${r} ${t}`}var uu=S(C(),1);function ce({text:e}){let t=[],n=/\*\*(.+?)\*\*/g,r=0;for(let a of e.matchAll(n))a.index>r&&t.push(e.slice(r,a.index)),t.push((0,uu.jsx)("strong",{children:a[1]},a.index)),r=a.index+a[0].length;return r<e.length&&t.push(e.slice(r)),(0,uu.jsx)(uu.Fragment,{children:t})}var pt=S(C(),1);function $S({text:e}){return(0,pt.jsx)("div",{className:"hb-heading",children:(0,pt.jsx)(ce,{text:e})})}function IS({text:e}){return(0,pt.jsx)("div",{className:"hb-text",children:(0,pt.jsx)(ce,{text:e})})}function US(){return(0,pt.jsx)("div",{className:"hb-divider",role:"separator"})}function jS({text:e,tone:t}){return(0,pt.jsx)("div",{className:"hb-badge",children:(0,pt.jsx)("span",{className:`hb-chip hb-chip-${t??"plain"}`,children:e})})}function $d({text:e,url:t}){let{externalResources:n}=(0,Hd.useContext)(se);return n?(0,pt.jsx)("div",{className:"hb-link",children:(0,pt.jsxs)("a",{href:t,target:"_blank",rel:"noreferrer",children:[(0,pt.jsx)(Te,{name:"globe",size:14,stroke:2.2}),e]})}):(0,pt.jsxs)("div",{className:"hb-text",role:"note",children:[e," (link unavailable)"]})}function XS({url:e,caption:t}){let n=It(),[r,a]=(0,Hd.useState)(!1);return n?r?null:(0,pt.jsxs)("figure",{className:"hb-image",children:[(0,pt.jsx)("img",{src:e,alt:t??"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>a(!0)}),t&&(0,pt.jsx)("figcaption",{children:t})]}):(0,pt.jsxs)("div",{className:"hb-text",role:"note",children:[t&&(0,pt.jsx)("div",{children:t}),"Image unavailable in this view."]})}function Pz(e,t,n){if(e===null)return"no data";if(t===100&&!n)return`${e}%`;let r=Ua(e,n);if(r!==null)return`${r} / ${Ua(t,n)}`;let a=`${Ut(e,{digits:3})} / ${Ut(t,{digits:3})}`;return n?`${a} ${n}`:a}function Id({label:e,value:t,max:n,unit:r}){let a=t===null?0:Math.max(0,Math.min(1,t/n));return(0,pt.jsxs)("div",{className:"hb-card hb-bar",children:[(0,pt.jsxs)("div",{className:"hb-bar-head",children:[(0,pt.jsx)("span",{className:"hb-bar-label",children:e}),(0,pt.jsx)("span",{className:"hb-bar-amount",children:Pz(t,n,r)})]}),(0,pt.jsx)("div",{className:"hb-bar-track",children:(0,pt.jsx)("span",{className:"hb-bar-fill",style:{width:`${a*100}%`}})})]})}function YS(e,t){let n=z([e.text,e.title],80);return n?{type:"heading",text:n}:t.drop("heading needs text")}function FS(e,t){let n=Ye([e.text,e.content,e.body],600);return n?{type:"text",text:n}:t.drop("text needs text")}function PS(){return{type:"divider"}}function qz(e){let t=typeof e=="string"?e.toLowerCase():"";if(["good","success","positive","ok"].includes(t))return"good";if(["warn","warning","bad","negative","danger"].includes(t))return"warn"}function qS(e,t){let n=Ye([e.text,e.label],40);return n?O({type:"badge",text:n,tone:qz(e.tone)}):t.drop("badge needs text")}function GS(e,t){let n=De(e.url)??De(e.href);return n?{type:"link",text:z([e.text,e.label,e.title],80)??Gz(n),url:n}:t.drop("link needs an https url")}function Gz(e){try{return new URL(e).hostname.replace(/^www\./,"")}catch{return e}}function KS(e,t){let n=De(e.url)??De(e.src)??De(e.image);return n?O({type:"image",url:n,caption:z([e.caption,e.alt,e.title],80)}):t.drop("image needs an https url")}function Ud(e,t){let n=z([e.label,e.title],40);if(!n)return t.drop("bar needs a label");let r=Y(e.value);if(r===null&&e.value!==null)return t.drop("bar needs a numeric value");let a=Y(e.max)??Y(e.goal)??Y(e.total)??100;return a<=0&&(a=100),O({type:"bar",label:n,value:r,max:a,unit:L(e.unit,12)})}var Zg=S(G(),1);var Sn=S(G(),1);var Kz=/^\d+(?:\.[A-Za-z_]+(?:\.\d+)*)*$/;function fg(e){return Array.isArray(e)?e.some(fg):e===null||typeof e!="object"?!1:typeof e.type=="string"?!0:Object.values(e).some(fg)}function bg(e,t){if(!t&&fg(e))return"\u25C7";if(e===null||typeof e!="object")return JSON.stringify(e)??"null";if(Array.isArray(e))return`[${e.map(o=>bg(o,!1)).join(",")}]`;let n=e,r=typeof n.type=="string"&&typeof n.path=="string"&&Kz.test(n.path);return`{${Object.keys(n).filter(o=>!(r&&o==="path")).sort().map(o=>`${JSON.stringify(o)}:${bg(n[o],!1)}`).join(",")}}`}function mg(e){let t=bg(e,!0),n=2166136261;for(let r=0;r<t.length;r++)n^=t.charCodeAt(r),n=Math.imul(n,16777619)>>>0;return n.toString(16)}var Vz=0,Wz=e=>`${mg(e)}:~${Vz+=1}`,Zz=new WeakMap,Qz=new WeakMap;function jd(e,t){Zz.set(e,t)}function gg(e){return Qz.get(e)}function VS(e){return Wz(e)}function yg(e){return`k:${e}`}var rl=new Map,Jz=new Set;var wg=new Map,xg=new Map,vg=new Map,eR=150;function tR(e){let t=e?.state;return t&&typeof t=="object"&&!Array.isArray(t)?{...t}:{}}function kg(e,t){if(e===t)return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object"||Array.isArray(e)!==Array.isArray(t))return!1;let n=e,r=t,a=Object.keys(n);return a.length===Object.keys(r).length&&a.every(o=>Object.prototype.hasOwnProperty.call(r,o)&&kg(n[o],r[o]))}async function nR(e,t,n,r){await e(`/blocks/${t}/state`,{method:"PUT",body:{state:r}}),n.confirmed={...r};for(let a of n.failedEdits.keys())Object.prototype.hasOwnProperty.call(r,a)&&n.failedEdits.delete(a)}function Sg(e,t){let n=rl.get(t);if(n&&!n.released)return n.loaded;let r={state:{},confirmed:{},failedEdits:n?.failedEdits??new Map,loaded:Promise.resolve({}),saving:n?.saving??Promise.resolve(),ready:!1,released:!1},a=()=>e(`/blocks/${t}/state`),o=n?n.saving.then(a):a();return r.loaded=o.then(i=>{let l=tR(i);r.confirmed=l,Object.assign(r.state,l);for(let[s,c]of r.failedEdits){let u=l[s];kg(u,c.value)||!kg(u,c.previous)?rl.get(t)===r&&!r.released&&r.failedEdits.delete(s):r.state[s]=c.value}return r.ready=!0,r.state},()=>(rl.get(t)===r&&(r.failedEdits.size>0?r.released=!0:rl.delete(t)),{})),rl.set(t,r),r.loaded}function rR(e){let t=rl.get(e);return t!==void 0&&t.ready?t.state:null}async function WS(e,t,n,r){let a=Sg(e,t),o=rl.get(t);if(!o)return;let i=()=>{if(o.ready)return o.state[n]=r,{...o.state}},l=o.ready?Promise.resolve(i()):a.then(i);o.saving=o.saving.then(async()=>{let s=await l;if(s!==void 0)try{await nR(e,t,o,s)}catch{o.failedEdits.set(n,{value:r,previous:o.confirmed[n]})}}).then(()=>{},()=>{}),await o.saving}function ZS(e){return Jz.has(e)}function QS(e,t){return e[t]}function JS(e,t){let n=`${e}\0${t}`;return wg.has(n)?{value:wg.get(n)}:void 0}function Tg(e,t,n,r,a,o){n!==null&&wg.set(`${t}\0${n}`,a);let i=rR(t);if(i!==null&&o!=="never"&&(i[r]=a),!e||o==="never")return;if(o==="now"){WS(e,t,r,a);return}let l=`${t}\0${r}`;xg.set(l,{rest:e,value:a}),vg.has(l)||vg.set(l,setTimeout(()=>{vg.delete(l);let s=xg.get(l);if(s!==void 0){xg.delete(l);let c=l.indexOf("\0");WS(s.rest,l.slice(0,c),l.slice(c+1),s.value)}},eR))}function eT(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t].sort((n,r)=>n-r)}function tT(e,t){if(!Array.isArray(e))return null;let n=new Set;for(let r of e)Number.isInteger(r)&&r>=0&&r<t&&n.add(r);return[...n].sort((r,a)=>r-a)}var Pr=(0,Sn.createContext)(null),fi=(0,Sn.createContext)(null),ja=(0,Sn.createContext)(""),go=(0,Sn.createContext)(null);function On(e){let{rest:t,blockId:n}=(0,Sn.useContext)(Se),r=(0,Sn.useContext)(Pr),a=(0,Sn.useContext)(fi),o=(0,Sn.useContext)(go),i=(0,Sn.useContext)(ja),l=r===null?null:JSON.stringify([i,r,e.field??""]),s=n!==void 0&&r!==null&&ZS(n),c=r===null?null:`${r}${e.field??""}`,u=`${e.path??""}${e.field??""}`,d=e.door==="identity",h=e.standaloneDurable===!0&&!d&&e.path!==void 0&&e.path.length>0?u:null,p=(d||s)&&c!==null,f=p&&c!==null?yg(c):u,y=(0,Sn.useRef)(!1),[x,b]=(0,Sn.useState)(()=>{if(a!==null)return l===null?e.initial():a.has(l)?e.revive(a.get(l))??e.initial():h!==null&&o!==null?e.revive(o.read(h))??e.initial():e.initial();if(n===void 0||c===null||!p)return e.initial();let m=JS(n,c);return m===void 0?e.initial():e.revive(m.value)??e.initial()});return(0,Sn.useEffect)(()=>{if(a!==null||!t||n===void 0||d&&c===null)return;let m=!0;return Sg(t,n).then(v=>{if(!m||y.current||(e.skip?.()??!1))return;let w=QS(v,f);if(w===void 0)return;let k=e.revive(w);k!==null&&(b(k),c!==null&&Tg(void 0,n,c,f,e.stored(k),"never"))}),()=>{m=!1}},[t,n,f,s,a]),[x,(m,v=!0)=>{if(v&&(y.current=!0),b(m),a!==null){if(v&&l!==null){let k=e.stored(m);a.set(l,k),h!==null&&o!==null&&o.edit(h,k)}return}if(n===void 0||!v||d&&c===null)return;let w=t?e.door==="always"?"now":"coalesce":"never";Tg(t,n,c,f,e.stored(m),w)}]}var aR=["line","bar","area","stacked","hbar","combo","pie","donut","scatter","waterfall","histogram","range","gauge","bullet","funnel","pareto","radar","control","bubble","box","treemap"],oR={doughnut:"donut",stackedbar:"stacked",horizontalbar:"hbar",barh:"hbar",hist:"histogram",rangebar:"range",floatingbar:"range",dial:"gauge",speedometer:"gauge",bulletgraph:"bullet",heatmap:"treemap"};function hu(e){if(typeof e!="string")return"line";let t=e.toLowerCase().replace(/[\s_-]/g,""),n=aR.find(r=>r===t);return n||(oR[t]??"line")}function Pd(e){return e==="stacked"||e==="area"?6:e==="scatter"||e==="bullet"||e==="bubble"?2:e==="box"?8:e==="waterfall"||e==="histogram"||e==="range"||e==="funnel"||e==="pareto"||e==="control"||e==="treemap"||e==="gauge"?1:3}function oT(e,t,n,r,a){return e!=="combo"||t===0?!1:r==="right"?!0:n!==void 0&&n!==a}var Ng="(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sep(t(ember)?)?|oct(ober)?|nov(ember)?|dec(ember)?)\\.?",Yd="('?\\d{2}|\\d{4})",nT=`(fy\\s*)?${Yd}([-/]\\d{2,4})?`,iR=["-?\\d+(\\.\\d+)?",`${Ng}(\\s*[-'\u2019/]?\\s*${Yd})?`,`\\d{1,2}\\s+${Ng}(,?\\s+${Yd})?`,`${Ng}\\s+\\d{1,2}(,?\\s+\\d{4})?`,`q[1-4](\\s*[-'\u2019]?\\s*${nT})?`,`${nT}\\s*-?\\s*q[1-4]`,`fy\\s*${Yd}([-/]\\d{2,4})?`,"\\d{4}-\\d{2}(-\\d{2}([t ].*)?)?","\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}","(year|yr|month|week|wk|day|hour|hr)s?\\s*\\d+"].map(e=>new RegExp(`^${e}$`,"i"));function Ag(e){let t=String(e).trim();return iR.some(n=>n.test(t))}function al(e){if(e.type!=="bar")return e.type;let{x:t}=e;return t.every(Ag)?"bar":t.some(r=>String(r).length>12)||t.length>=2&&t.length<=3||e.series.length===1&&t.length>=9?"hbar":"bar"}function Ls(e){let t=al(e),n=[e.title?.trim()||e.series[0].name||"Chart",`${t} chart`],r=t!=="pie"&&t!=="donut"&&t!=="hbar";e.xLabel&&(r||t==="hbar")&&n.push(`${e.xLabel}${r?" along the bottom":" along the bars"}`),e.yLabel&&r&&n.push(`${e.yLabel} up the side`);let a=e.series[0].unit??e.unit,o=e.series[0].data.filter(l=>l!==null);if(o.length&&t!=="pie"&&t!=="donut"){let l=Mg(e.series[0].data),s=l===null?"":`, ${l>=0?"up":"down"} ${Math.abs(l).toFixed(1)}%`;n.push(`${R(o[0],a)} to ${R(o[o.length-1],a)}${s}`)}let i=sR(e);return i.length&&n.push(i.length<=4?`${i.join(", ")} no data`:`${i.length} of ${e.x.length} labels with no data`),e.caveat&&n.push(e.caveat),n.join(". ")}function Mg(e){let t=e.filter(n=>n!==null);return t.length<2||t[0]===0?null:(t[t.length-1]-t[0])/Math.abs(t[0])*100}var rT=8;function iT(e,t){let n=[];if(t.forEach((l,s)=>{l!==null&&l>0&&s<e.length&&n.push({label:e[s],value:l})}),n.length<=rT)return{x:n.map(l=>l.label),data:n.map(l=>l.value)};let r=[...n].sort((l,s)=>s.value-l.value),a=new Set(r.slice(0,rT-1)),o=n.filter(l=>a.has(l)),i=0;for(let l of n)a.has(l)||(i+=l.value);return{x:[...o.map(l=>l.label),"Other"],data:[...o.map(l=>l.value),i]}}function lT(e,t){let n=new Array(t).fill(0),r=new Array(t).fill(0);return e.map(a=>{let o=[];for(let i=0;i<t;i++){let l=a.data[i]??null;l===null?o.push(null):l>=0?(o.push({from:n[i],to:n[i]+l}),n[i]+=l):(o.push({from:r[i],to:r[i]+l}),r[i]+=l)}return o})}function sT(e,t){let n=null;for(let r of e){let a=r.data[t]??null;a!==null&&(n=(n??0)+a)}return n}function du(e){let t=[];return e.forEach((n,r)=>{for(let a of n.points??[])Fd(a.x)===null||Fd(a.y)===null||t.push({series:r,point:a,x:a.x,y:a.y})}),t.sort((n,r)=>n.x-r.x||n.y-r.y||n.series-r.series)}var Fd=e=>typeof e=="number"&&isFinite(e)?e:null,Cg=e=>typeof e=="number"||typeof e=="string"&&e.trim()!==""&&isFinite(Number(e));function Eg(e){let t=e.x.length>0&&e.x.every(Cg);return e.x.map((n,r)=>e.labels?.[r]||(t?void 0:String(n))||void 0)}function qd(e){return e.type==="scatter"?(e.series[0]?.points??[]).flatMap(t=>t.label?[t.label]:[]):e.type==="bubble"?Eg(e).map((t,n)=>t??`Point ${n+1}`):e.x.map(String)}function Gd(e){let t=0,n=!1,r=!1;return e.map(a=>{if(n)return null;if(a.total===!0){let l=Fd(a.value);return!r&&l!==null&&(t=l),{label:a.label,from:0,to:t,total:!0}}let o=Fd(a.value);if(o===null)return n=!0,null;let i={label:a.label,from:t,to:t+o,total:!1};return t+=o,r=!0,i})}var lR=/^(.+?)\s+(?:against|by|vs\.?)\s+(.+)$/i;function pu(e){let t=typeof e=="string"?lR.exec(e.trim()):null;if(!t)return{};let n=aT(t[1]),r=aT(t[2]);return r&&n?{x:r,y:n}:{}}function aT(e){return e.trim().toLowerCase().replace(/[\s:,.?!]+$/,"")||void 0}function Os(e,t){if(!e.length)return{min:0,max:1};let n=Math.min(...e),r=Math.max(...e);t&&(n=Math.min(0,n));let a=(r-n||Math.abs(r)||1)*.08;return{min:t&&n>=0?0:n-a,max:r+a}}function Ae(e){return`var(--hb-chart-${e%8+1})`}function Kd(e){let t=e*100;return t<10?`${+t.toFixed(1)}%`:`${Math.round(t)}%`}function zg(e,t){let n=e.filter(a=>a!==null),r=n.reduce((a,o)=>a+o,0);if(!(n.some(a=>a<0)||r<=0))return`${Kd(t/r)} of total`}function ln(e,t){return e[t].name??(e.length===1?"Value":`Series ${t+1}`)}function sR(e){return e.x.filter((t,n)=>e.series.every(r=>r.data[n]===null||r.data[n]===void 0)).map(String)}function Vd(e,t){if(e.type==="scatter"){let i=du(e.series);return{left:Os(i.map(l=>l.y),!1),right:null,x:Os(i.map(l=>l.x),!1)}}if(t){let i=t.flat().flatMap(l=>l===null?[]:[l.from,l.to]);return{left:Os(i,!0),right:null}}if(e.type==="range"){let i=e.series.flatMap(l=>(l.span??[]).flatMap(s=>s?Xd([s.low,s.high,s.now]):[]));return{left:Os(i.length?i:Xd(e.series[0].data),!1),right:null}}let n=e.series.filter(i=>!i.right).flatMap(i=>Xd(i.data)),r=e.series.filter(i=>i.right).flatMap(i=>Xd(i.data)),a=e.type==="bar"||e.type==="combo"||e.type==="histogram",o=r.length?Os(r,!1):null;return{left:Os(n,a),right:o}}function Rg(e){let t=0,n=-1,r=-1;return e.forEach((a,o)=>{a!==null&&(t+=a,a>r&&(r=a,n=o))}),{total:t,tallest:n}}function Xd(e){return e.filter(t=>t!==null)}var fu=1e5,cR=12;function R(e,t,{full:n=!1}={}){let r=(t?.length??0)>1?Ua(e,t):null;if(r!==null)return r;if(t==="%")return Dd(e);let a=Math.abs(e),o=t==="\u20B9"||t==="INR",i=o?"\u20B9":t&&/^[$€£¥]$/.test(t)?t:"",l=!n&&a>=fu,s=a>=1e3?0:2,c=l?pi(a,o||HS()?"en-IN":void 0):o?pg(a,s):Ut(a,{digits:s}),u=`${e<0?"-":""}${i}${c}`;return i||!t||t==="pts"||t.length>cR?u:`${u} ${t}`}function bu(e,t,n,{full:r=!1}={}){if(e===null||t===null){let a=e??t;return a===null?"\u2013":R(a,n,{full:r})}return`${R(e,n,{full:r})}\u2013${R(t,n,{full:r})}`}var dT={min:[1,10],max:[1,10],round:[1,2],abs:[1,1],if:[3,3],emi:[3,3],sip:[3,3],pct:[2,2],prepay_years:[4,4],prepay_interest:[4,4],balance:[4,4],principal_paid:[4,4],interest_paid:[4,4],sip_value:[3,3]};function bi(e){return Object.hasOwn(dT,e)}var Wd=/\s*(?:((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(<=|>=|==|!=|[-+*/^(),<>]))/iy;function uR(e){if(e.length>300)throw new Error("formula too long");let t=[];for(Wd.lastIndex=0;Wd.lastIndex<e.length;){let n=Wd.lastIndex;if(/^\s*$/.test(e.slice(n)))break;let r=Wd.exec(e);if(!r)throw new Error(`can't read "${e.slice(n).trim().slice(0,12)}"`);t.push(r[1]??r[2]??r[3])}return t}function Ya(e){let t=uR(e),n=0,r=0,a=()=>t[n],o=f=>{let y=t[n];if(f!==void 0&&y!==f)throw new Error(`expected ${f}`);return n+=1,y},i=()=>{if(r+=1,r>30)throw new Error("formula nests too deep")};function l(){let f=s();return["<","<=",">",">=","==","!="].includes(a())?{kind:"binary",op:o(),left:f,right:s()}:f}function s(){let f=c();for(;a()==="+"||a()==="-";)f={kind:"binary",op:o(),left:f,right:c()};return f}function c(){let f=u();for(;a()==="*"||a()==="/";)f={kind:"binary",op:o(),left:f,right:u()};return f}function u(){i();let f;return a()==="-"?(o(),f={kind:"negate",arg:u()}):a()==="+"?(o(),f=u()):f=d(),r-=1,f}function d(){let f=h();return a()==="^"?(o(),{kind:"binary",op:"^",left:f,right:u()}):f}function h(){let f=o();if(f===void 0)throw new Error("formula ends too soon");if(/^[\d.]/.test(f))return{kind:"number",value:Number(f)};if(f==="("){let g=l();return o(")"),g}if(!/^[A-Za-z_]/.test(f))throw new Error(`unexpected "${f}"`);if(a()!=="(")return{kind:"name",name:f};if(!bi(f))throw new Error(`unknown helper ${f}()`);o("(");let y=[l()];for(;a()===",";)o(),y.push(l());o(")");let[x,b]=dT[f];if(y.length<x||y.length>b)throw new Error(`${f}() takes ${x===b?x:`${x}-${b}`} values`);return{kind:"call",fn:f,args:y}}let p=l();if(n<t.length)throw new Error(`unexpected "${t[n]}"`);return p}function Xa(e,t=new Set){return e.kind==="name"&&t.add(e.name),e.kind==="negate"&&Xa(e.arg,t),e.kind==="binary"&&(Xa(e.left,t),Xa(e.right,t)),e.kind==="call"&&e.args.forEach(n=>Xa(n,t)),[...t]}function Zd(e){return{left:e}}function pT(e,t=1){if(e&&(e.left-=t,e.left<0))throw new Error("too much work")}function ol(e,t,n){try{let r=typeof e=="string"?Ya(e):e,a=fT(r,t,n);return Number.isFinite(a)?a:null}catch{return null}}function fT(e,t,n){pT(n);let r=a=>fT(a,t,n);switch(e.kind){case"number":return e.value;case"name":{let a=t.get(e.name);if(a===void 0)throw new Error(`unknown name ${e.name}`);return a}case"negate":return-r(e.arg);case"binary":return hR(e.op,r(e.left),r(e.right));case"call":return e.fn==="if"?r(e.args[0])!==0?r(e.args[1]):r(e.args[2]):dR(e.fn,e.args.map(r),n)}}function hR(e,t,n){return e==="+"?t+n:e==="-"?t-n:e==="*"?t*n:e==="/"?bT(t,n):e==="^"?t**n:{"<":t<n,"<=":t<=n,">":t>n,">=":t>=n,"==":t===n,"!=":t!==n}[e]?1:0}function bT(e,t){if(t===0)throw new Error("division by zero");return e/t}function dR(e,t,n){switch(e){case"min":return Math.min(...t);case"max":return Math.max(...t);case"abs":return Math.abs(t[0]);case"round":return pR(t[0],t[1]??0);case"pct":return bT(t[0],t[1])*100;case"emi":return Qd(t[0],t[1],t[2]);case"sip":return uT(t[0],t[1],t[2]);case"prepay_years":return hT(t[0],t[1],t[2],t[3],n).months/12;case"prepay_interest":return hT(t[0],t[1],t[2],t[3],n).interest;case"balance":return mT(t[0],t[1],t[2],t[3]);case"principal_paid":return gT(t[0],t[1],t[2],t[3]);case"interest_paid":return fR(t[0],t[1],t[2],t[3]);case"sip_value":return uT(t[0],t[1],t[2])}throw new Error(`unknown helper ${e}()`)}function pR(e,t){let n=10**Math.round(t);return Math.round(e*n)/n}var cT=100;function Bg(e){if(!(e<=cT))throw new Error(`a loan term is at most ${cT} years`);return e*12}function Qd(e,t,n){let r=Bg(n);if(r<=0)throw new Error("emi needs a term");let a=t/12/100;if(a===0)return e/r;let o=(1+a)**r;return e*a*o/(o-1)}function uT(e,t,n){let r=n*12,a=t/12/100;return a===0?e*r:e*((1+a)**r-1)/a*(1+a)}function mT(e,t,n,r){let a=Bg(n);if(a<=0)throw new Error("balance needs a term");let o=r*12;if(o<=0)return e;if(o>=a)return 0;let i=t/12/100;if(i===0)return e*(1-o/a);let l=(1+i)**o;return Math.max(0,e*l-Qd(e,t,n)*(l-1)/i)}function gT(e,t,n,r){return e-mT(e,t,n,r)}function fR(e,t,n,r){let a=Math.min(Math.max(r*12,0),n*12);return Qd(e,t,n)*a-gT(e,t,n,r)}function hT(e,t,n,r,a){if(r<0)throw new Error("the yearly extra can't be negative");let o=Qd(e,t,n),i=t/12/100,l=Math.ceil(Bg(n)),s=e,c=0,u=0;for(;s>.005&&u<l;){pT(a),u+=1;let d=s*i;c+=d,s=Math.max(0,s+d-o),u%12===0&&(s=Math.max(0,s-r))}return{months:u,interest:c}}var Og=200,bR=3,_g=1e6,mR=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function yT(e,t,n){if(!e||typeof e!="object"||Array.isArray(e))return n.drop("chart must be an object")??void 0;let r=e.x&&typeof e.x=="object"?e.x:{},a=L(r.name,24),o=!a||!mR.test(a)?'x needs a name like "y"':t.includes(a)?`x name "${a}" is an input's id`:bi(a)?`x name "${a}" is a helper's name`:null;if(o)return n.drop(o)??void 0;let i=Lg(r.from)??0,l=Lg(r.to),s=Lg(r.step)??1;if(l===null)return n.drop("x needs from, to and step (numbers or formulas)")??void 0;let c=[];if((ne([e.series])??[]).forEach((d,h)=>{let p=n.at("series").at(h),f=z([d?.name,d?.label],40),y=z([d?.formula,d?.expr],300);if(!f||!y)return p.drop("series needs a name and a formula");yR(y,[...t,a],p),c.push({name:f,formula:y})}),!c.length)return n.drop("chart has no usable series")??void 0;let u=hu(e.kind);return O({kind:u==="area"||u==="bar"?u:"line",title:z([e.title],80),unit:z([e.unit],12),x:O({name:a,from:i,to:l,step:s,label:gR(z([r.label],40),a)}),series:F(c,bR,n,"series")})}function gR(e,t){if(!e)return;let n=`{${t}}`,r=e.match(/\{[^{}]*\}/g)??[];return(r.length===1?e.replace(r[0],n):e).split(n).map(o=>o.replace(/[{}]/g,"")).join(n).trim()||void 0}function Lg(e){return Y(e)??L(e,300)??null}function yR(e,t,n){try{let r=Xa(Ya(e)).filter(a=>!t.includes(a));r.length&&n.drop(`formula uses ${r.join(", ")}, which no input has; leaves gaps`)}catch(r){n.drop(`formula can't be read (${r.message}); leaves gaps`)}}function xT(e,t){let n=Zd(_g),r=h=>typeof h=="number"?h:ol(h,t,n),a=r(e.x.from),o=r(e.x.to),i=r(e.x.step);if(a===null||o===null||i===null)return null;let l=xR(a,o,i);if(!l.length)return null;let s=e.series.map(h=>vR(h.formula)),c=e.series.map((h,p)=>{let f=l.map(y=>{let x=s[p];return x?ol(x,new Map(t).set(e.x.name,y),n):null});return{name:h.name,data:f,right:!1}});if(c.every(h=>h.data.every(p=>p===null)))return null;let u=h=>e.x.label?e.x.label.split(`{${e.x.name}}`).join(String(h)):String(h),d=e.kind==="area"&&c.length>1?"line":e.kind;return O({type:d,title:e.title,x:l.map(u),series:c,unit:e.unit,figure:!1})}function xR(e,t,n){if(!(n>0)||t<e)return[];let r=i=>Math.floor((t-e)/i+1e-9)+1,a=n;if(r(a)>Og&&(a=n*Math.ceil(r(a)/Og)),!Number.isFinite(r(a)))return[];let o=Math.min(r(a),Og);return Array.from({length:o},(i,l)=>Math.round((e+l*a)*1e9)/1e9)}function vR(e){try{return Ya(e)}catch{return null}}var dn=S(G(),1);var Jd=S(G(),1),sn=(0,Jd.createContext)(!1),mi=(0,Jd.createContext)(null),Fa=(0,Jd.createContext)({remoteImages:!0,openOutside:!0});function jt(e,t=11){return e.length*t*.6}function ep(e,t,n){if(e<=1||t<=0)return[0];let r=Math.max(1,Math.ceil(n/t)),a=[];for(let o=0;o<e;o+=r)a.push(o);return a}var wR=96,kR=14,SR=56,TR=1.8;function Dg(e,t,n,r=!1){let a=1;r&&(a=TR);let o=Math.min(e/Math.max(t,1),wR*a),i=Math.min(Math.max(o*.6/n,kR),SR*a),l=Math.min(i,o*.9/n);return{slot:o,bar:l,start:(e-o*t)/2}}function mu(e,t,n,r,a=4){let o=c=>+c.toFixed(1),i=Math.min(a,t/2,Math.abs(n-r)),l=r<n?1:-1,s=e+t;return`M${o(e)},${o(n)}V${o(r+l*i)}Q${o(e)},${o(r)} ${o(e+i)},${o(r)}H${o(s-i)}Q${o(s)},${o(r)} ${o(s)},${o(r+l*i)}V${o(n)}Z`}var NR=12;function gi(e){let t=[],n=null;return e.forEach((r,a)=>{if(r===null){n=null;return}n||(n={from:a,pts:[]},t.push(n)),n.pts.push(r)}),t}function il(e,t=!1){if(t)return AR(e);if(e.length>NR)return MR(e);let n=r=>+r.toFixed(1);return e.map(([r,a],o)=>`${o?"L":"M"}${n(r)},${n(a)}`).join("")}function AR(e){if(!e.length)return"";let t=r=>+r.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let r=1;r<e.length;r++)n+=`L${t(e[r][0])},${t(e[r-1][1])}L${t(e[r][0])},${t(e[r][1])}`;return n}function MR(e){if(!e.length)return"";let t=r=>+r.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let r=0;r<e.length-1;r++){let a=e[r-1]??e[r],o=e[r],i=e[r+1],l=e[r+2]??i;n+=` C${t(o[0]+(i[0]-a[0])/6)},${t(o[1]+(i[1]-a[1])/6)} ${t(i[0]-(l[0]-o[0])/6)},${t(i[1]-(l[1]-o[1])/6)} ${t(i[0])},${t(i[1])}`}return n}function tp(e,t=14,n=1/0){let r=e.map((i,l)=>l).sort((i,l)=>e[i]-e[l]),a=r.map(i=>e[i]);for(let i=1;i<a.length;i++)a[i]=Math.max(a[i],a[i-1]+t);if(a.length&&a[a.length-1]>n){a[a.length-1]=n;for(let i=a.length-2;i>=0;i--)a[i]=Math.min(a[i],a[i+1]-t)}let o=new Array(e.length);return r.forEach((i,l)=>o[i]=a[l]),o}function Tn(e,t,n=3){t-e<=1e-12*Math.max(Math.abs(e),Math.abs(t))&&([e,t]=[e-1,t+1]);let r=(t-e)/n,a=10**Math.floor(Math.log10(r)),o=a*([1,2,2.5,5].find(l=>r/a<=l)??10),i=[];for(let l=Math.floor(e/o);l<=Math.ceil(t/o);l++)i.push(+(l*o).toFixed(10));return i}var kT=210,CR=220,Hg=10,ST=26,TT=16,np=8,ER=16,zR=14,RR=12,BR=80,vT=16,gt=8;function $g(e){return e.type==="line"&&e.tone==="change"&&e.series.length===1}function ll(e){let t=e.find(r=>r!==null)??null,n=e.length-1;for(;n>=0&&e[n]===null;)n--;return{first:t,last:n}}function rp(e,t,n){if(!$g(e))return Ae(t);let r=ll(e.series[0].data).first??n;return n>=r?"var(--hb-good)":"var(--hb-warn)"}var gu=(e,t)=>t.unit??e.unit;function NT(e,t,n){let r=e.x.length,a=e.type==="bar"||e.type==="stacked"||e.type==="combo"||e.type==="histogram"||e.type==="range",o=al(e),i=o!=="hbar"&&o!=="pie"&&o!=="donut",l=i&&e.xLabel?ER:0,s=i&&e.yLabel?zR:0,c=(e.height??(a?kT:CR))+l+s,u=c-ST-l,d=e.type==="line"?IR(e):[],h=OR(e),p=h.length?gt+Math.max(...h.map(Q=>jt(R(Q,e.unit)))):0,f=(a?4:np)+p,y=d.length?Math.min(110,14+Math.max(...d.map(Q=>jt(Q.text,11.5)))):0,x=t-(y||(a?4:np)),b=x-f,g=e.type==="bar"?e.series.length:1,m=Dg(b,r,g,e.roomy),v=Q=>a?f+m.start+m.slot*(Q+.5):f+(r===1?b/2:b*Q/(r-1)),w=a?m.slot:r>1?b/(r-1):0,k=(e.type==="bar"||e.type==="histogram")&&r*g<=RR&&e.series.every(Q=>Q.data.every(ge=>ge===null||jt(R(ge,gu(e,Q)),11.5)<=m.slot/g)),T=Hg+(k?TT:0)+s,A=({min:Q,max:ge})=>J=>T+(u-T)*(1-(J-Q)/(ge-Q||1)),E=A(h.length?{min:h[0],max:h[h.length-1]}:n.left),M=n.right?A(n.right):E,H=Q=>Q.right?M:E,I=Math.max(...e.x.map(Q=>jt(String(Q)))),N=a?I+8:Math.max(BR,I+12),U=ep(r,w,N),j=d.map(Q=>E(Q.value)),Z=tp(j,14,u),P=d.map((Q,ge)=>({series:Q.series,at:Q.at,text:Q.text,dotY:j[ge],y:Z[ge],dot:rp(e,Q.series,Q.value),ink:e.series.length===1?"var(--hb-ink)":Ae(Q.series)}));return{W:t,H:c,left:f,right:x,top:T,base:u,slotted:a,slot:m.slot,bar:m.bar,xAt:v,yAt:E,yOf:H,xLabels:U,valueLabels:k,ends:P,ticks:h}}function OR(e){if(e.type==="line"&&e.series.length<2)return[];if(e.type!=="line"&&e.type!=="range")return[];let t=e.type==="range"?e.series.flatMap(n=>(n.span??[]).flatMap(r=>r?[r.low,r.high,r.now]:[])).filter(n=>n!==null):e.series.flatMap(n=>n.data.filter(r=>r!==null));return t.length?Tn(Math.min(...t),Math.max(...t)):[]}var LR=6,_R=14,DR=9,HR=6;function AT(e,t,n,r,a){let o=$R(e,t,n),i=r-Math.min(r,...o),l=Math.max(r,...o)-r,s=r-LR,c=r+_R;return i>l?c<=a+HR?c:s:s-DR>=0?s:c}function $R(e,t,n){let r=[];return e.forEach(([a,o],i)=>{a>=t&&a<=n&&r.push(o);let l=e[i+1];if(l)for(let s of[t,n])a<s&&l[0]>s&&r.push(o+(l[1]-o)*(s-a)/(l[0]-a))}),r}function IR(e){let t=e.series.length===1;return e.series.flatMap((n,r)=>{let a=ll(n.data).last;if(a<0)return[];let o=n.data[a],i=ln(e.series,r),l=t?R(o,gu(e,n)):i.length>vT?`${i.slice(0,vT-1)}\u2026`:i;return[{series:r,at:a,value:o,text:l}]})}function Ig(e,t,n){if(e.type==="histogram")return FR(e,t,n);if(e.type==="range")return PR(e,t,n);let r=[],a=n.base,o=0;return e.series.forEach((i,l)=>{let s=i.data[t]??null;s!==null&&(r.push({colour:rp(e,l,s),name:ln(e.series,l),value:R(s,gu(e,i),{full:!0})}),o+=Math.max(s,0),a=Math.min(a,n.yOf(i)(e.type==="stacked"||e.type==="area"?o:s)))}),{x:n.xAt(t),y:a,title:String(e.x[t]),rows:r,note:r.length?UR(e,t):"no data"}}function UR(e,t){if(e.series.length!==1||e.type!=="line")return;let n=e.series[0].data,r=n[t]??null,a=n.findIndex(i=>i!==null),o=n[a];if(!(r===null||t<=a||o===0))return`${_d((r-o)/Math.abs(o)*100)} since start`}var jR=230,XR=30;function wT(e){return Tn(e.min,e.max)}function MT(e,t,n){let r=wT(n.x??{min:0,max:1}),a=wT(n.left),o=jR,i=o-XR,l=Hg+6,s=a.length?gt+Math.max(...a.map(g=>jt(R(g,e.unit)))):0,c=np+s,u=t-np,d=r[0]??0,h=r[r.length-1]??1,p=a[0]??0,f=a[a.length-1]??1,y=g=>c+(u-c)*(g-d)/(h-d||1),x=g=>i-(i-l)*(g-p)/(f-p||1),b=du(e.series).map(g=>({...g,cx:y(g.x),cy:x(g.y)}));return{W:t,H:o,left:c,right:u,top:l,base:i,xAt:y,yAt:x,xTicks:r,yTicks:a,dots:b}}function Ug(e,t,n){let r=n.dots[t],a=pu(e.title),o=e.series[r.series].unit??e.unit;return{x:r.cx,y:r.cy,title:r.point.label??ln(e.series,r.series),rows:[{colour:Ae(r.series),name:`${a.x??"x"} ${R(r.x)}`,value:`${a.y??"y"} ${R(r.y,o,{full:!0})}`}]}}var YR=8;function CT(e,t){let n=Gd(e.series[0]?.points??[]),r=n.length,a=n.flatMap(m=>m===null?[]:[m.from,m.to]),o=a.length?Tn(Math.min(0,...a),Math.max(0,...a)):[0],i=kT,l=i-ST,c=4+(gt+Math.max(...o.map(m=>jt(R(m,e.unit))))),u=t-4,d=Dg(u-c,r,1,e.roomy),h=m=>c+d.start+d.slot*(m+.5),p=n.filter(m=>m!==null),f=p.map(m=>ap(m,e.unit)),y=p.length<=YR&&f.every(m=>jt(m,11.5)<=d.slot-4),x=Hg+(y?TT:0),b=m=>l-(l-x)*(m-o[0])/(o[o.length-1]-o[0]||1),g=e.x.map(m=>Wt(String(m),Math.max(6,Math.floor((d.slot-6)/(11*.6)))));return{W:t,H:i,left:c,right:u,top:x,base:l,slot:d.slot,bar:d.bar,xAt:h,yAt:b,ticks:o,valueLabels:y,labels:g,bars:n}}function ap(e,t){if(e.total)return R(e.to,t);let n=e.to-e.from;return`${n>0?"+":""}${R(n,t)}`}function jg(e,t,n){let r=n.bars[t],a=e.series[0]?.unit??e.unit,i=r.to-r.from>=0;return{x:n.xAt(t),y:n.yAt(Math.max(r.from,r.to)),title:String(e.x[t]),rows:[{colour:r.total?Ae(0):i?"var(--hb-good)":"var(--hb-warn)",name:r.total?"Total":i?"\u25B2 increase":"\u25BC decrease",value:ap(r,a)}],note:`balance ${R(r.to,a,{full:!0})}`}}function FR(e,t,n){let r=e.series[0],a=r.data[t]??null,o=a===null?[]:[{colour:Ae(0),name:r.name??"Count",value:R(a,gu(e,r),{full:!0})}];return{x:n.xAt(t),y:a===null?n.base:n.yAt(a),title:String(e.x[t]),rows:o,note:a===null?"not counted":void 0}}function PR(e,t,n){let r=e.series[0],a=r.span?.[t]??{low:null,high:null,now:null},o=gu(e,r),l=a.low!==null&&a.high!==null?[{colour:Ae(0),name:r.name??"Range",value:bu(a.low,a.high,o,{full:!0})}]:[],s=[a.high,a.now].flatMap(c=>c===null?[]:[n.yAt(c)]);return{x:n.xAt(t),y:s.length?Math.min(...s):n.base,title:String(e.x[t]),rows:l,note:qR(a,o)}}function qR(e,t){if(e.now===null)return e.low===null?"no window":void 0;let n=`now ${R(e.now,t,{full:!0})}`;return e.low===null||e.high===null?n:e.now<e.low?`${n}, below the band`:e.now>e.high?`${n}, above the band`:n}var op=S(G(),1),GR=560;function Bt(e){let[t,n]=(0,op.useState)(0);return(0,op.useLayoutEffect)(()=>{let r=e.current;if(!r)return;let a=()=>n(Math.round(r.getBoundingClientRect().width));if(a(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(a);return o.observe(r),()=>o.disconnect()},[e]),t||GR}function KR(e,t,n,r=!1){let a=t==="ArrowRight"||r&&t==="ArrowDown",o=t==="ArrowLeft"||r&&t==="ArrowUp";if(t==="Escape")return null;if(a)return e===null?0:Math.min(n-1,e+1);if(o)return e===null?n-1:Math.max(0,e-1)}function qr(e,t,n,r=!1,a){return{tabIndex:0,onKeyDown:o=>{if(a&&(o.key==="Enter"||o.key===" ")){o.preventDefault(),a();return}let i=KR(t,o.key,e,r);i!==void 0&&(o.preventDefault(),n(i))},onBlur:o=>{o.relatedTarget&&n(null)}}}var yo=S(G(),1);var $s=S(G(),1);var sr=S(G(),1);var ip=S(G(),1),RT=S(C(),1),ET=(0,ip.createContext)({board:void 0,text:void 0});function _s({board:e,text:t,children:n}){return(0,RT.jsx)(ET.Provider,{value:{board:e,text:t},children:n})}function zT(){return(0,ip.useContext)(ET)}var VR=new Set(["link","button","calendar_add"]),WR=new Set(["link","calendar_add"]);function BT(e,t){let n=[],r=Xg(e,t,n),a,o=r[0];t.remoteImages&&o?.type==="images"&&(a=o.images,r.shift());let i=r.length;for(;i>0&&VR.has(r[i-1].type);)i-=1;let l=r.slice(0,i),s=r.slice(i),c,u=l.findIndex(Yg);if(u>=0){let[d]=l.splice(u,1);c=d.rows.map(([h,p])=>[h??"",p??""])}return{...a&&{collage:a},...n.length&&{captions:n},...c&&{facts:c,factsAt:u},body:l,actions:s}}function OT(e,t){let n=[];return{blocks:Xg(e,t,n),captions:n}}function Xg(e,t,n){let r=[],a=!t.remoteImages,o=!t.openOutside;for(let i of e)if(!(!t.openOutside&&WR.has(i.type))){if(o&&i.type==="button"&&i.url){if(i.run){let{url:l,...s}=i;r.push(s)}continue}if(!t.remoteImages&&i.type==="images"){for(let l of i.images)l.caption&&n.push(l.caption);continue}if(!t.remoteImages&&i.type==="image"){i.caption&&n.push(i.caption);continue}if(!t.remoteImages&&i.type==="person"&&i.image){let{image:l,...s}=i;r.push(s);continue}if(i.type==="list"&&i.items.some(l=>a&&l.image||o&&l.url)){r.push({...i,items:i.items.map(({image:l,url:s,...c})=>({...c,...l&&!a?{image:l}:{},...s&&!o?{url:s}:{}}))});continue}if(i.type==="row"||i.type==="section"){let l=Xg(i.children,t,n);if(!l.length)continue;r.push(l.length===i.children.length&&l.every((s,c)=>s===i.children[c])?i:{...i,children:l});continue}r.push(i)}return r}function Yg(e){return e.type==="table"&&!("structured"in e)&&!e.caption&&!e.highlight&&e.columns.length===2&&e.columns.every(t=>!t.trim())&&e.rows.length<=8}var yi=S(G(),1);var LT=S(G(),1),Ds=class{constructor(t){this.ownerAvailable=t}ownerAvailable;active=!1;pending=new Map;records=new Map;listeners=new Set;available(){return this.active&&this.ownerAvailable()}activate(){this.active=!0}dispose(){this.active=!1,this.pending.clear(),this.records.clear()}getRecord(t){return this.records.get(t)??null}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});begin(t,n){if(!this.active||!this.ownerAvailable()||t.length===0)return null;let r={},a={...n,rows:[...n.rows]};return this.pending.set(r,{path:t,record:a}),r}finish(t,n,r){let a=this.pending.get(t);if(this.pending.delete(t),!a||!this.active||!this.ownerAvailable()||n!=="sent")return;let{path:o,record:i}=a;this.records.set(o,i);for(let l of[...this.listeners])if(this.listeners.has(l))try{l()}catch{}this.active&&this.ownerAvailable()&&this.records.get(o)===i&&r?.(o,i)}},sl=(0,LT.createContext)(null),_T=()=>()=>{};var cl=S(C(),1);function lp({children:e}){let t=(0,yi.useContext)(fi)!==null;return(0,cl.jsx)(sn.Provider,{value:!0,children:t?(0,cl.jsx)(ZR,{children:e}):e})}function ZR({children:e}){let t=(0,yi.useContext)(sl),[n]=(0,yi.useState)(()=>new Map),[r]=(0,yi.useState)(()=>new Ds(()=>t?.available()??!1));return(0,yi.useLayoutEffect)(()=>(r.activate(),()=>{r.dispose(),n.clear()}),[r,n]),(0,cl.jsx)(go.Provider,{value:null,children:(0,cl.jsx)(fi.Provider,{value:n,children:(0,cl.jsx)(ja.Provider,{value:"",children:(0,cl.jsx)(sl.Provider,{value:r,children:e})})})})}var DT=0,Hs=[];function Gr(){return Hs.push(++DT),DT}function Kr(e){let t=Hs.indexOf(e);t>=0&&Hs.splice(t,1)}function Ln(e){return Hs.length>0&&Hs[Hs.length-1]===e}var Xt=S(C(),1),Vr={line:"Point",bar:"Column",area:"Point",stacked:"Part",hbar:"Row",combo:"Point",pie:"Slice",donut:"Slice",scatter:"Point",waterfall:"Step",histogram:"Bin",range:"Span",gauge:"Reading",bullet:"Row",funnel:"Stage",pareto:"Category",radar:"Axis",control:"Reading",bubble:"Bubble",box:"Group",treemap:"Tile"},QR='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function HT({detail:e,onClose:t,info:n,ask:r}){let a=(0,sr.useRef)(null),o=(0,sr.useRef)(null),i=(0,sr.useContext)(mi),l=(0,sr.useContext)(Fa),s=(0,sr.useMemo)(()=>n?OT(n,l):void 0,[n,l]),{fill:c,canFill:u}=(0,sr.useContext)(Se),{chatActions:d}=(0,sr.useContext)(se),h=(0,sr.useRef)(0);return(0,sr.useEffect)(()=>{let p=Gr();return h.current=p,()=>Kr(p)},[]),(0,sr.useEffect)(()=>{a.current?.focus();let p=f=>{if(f.key==="Escape"){if(!Ln(h.current))return;f.stopImmediatePropagation(),t()}else if(f.key==="Tab"){if(!Ln(h.current))return;f.preventDefault(),f.stopImmediatePropagation();let y=[...o.current?.querySelectorAll(QR)??[]],x=y.indexOf(document.activeElement),b=x<0?0:(x+(f.shiftKey?-1:1)+y.length)%y.length;y[b]?.focus()}};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[t]),(0,Xt.jsxs)("div",{ref:o,className:"hb-chart-detail",role:"dialog","aria-modal":"true","aria-label":`Chart details: ${e.datum}`,onClick:p=>p.target===p.currentTarget&&t(),children:[(0,Xt.jsx)("button",{ref:a,type:"button",className:"hb-overlay-close","aria-label":"Close chart details",onClick:t,children:(0,Xt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:(0,Xt.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})}),(0,Xt.jsxs)("div",{className:"hb-chart-detail-card",children:[(0,Xt.jsxs)("div",{className:"hb-chart-detail-where",children:[e.kind,e.chartTitle?` \xB7 ${e.chartTitle}`:""]}),(0,Xt.jsx)("div",{className:"hb-chart-detail-title",children:e.datum}),e.rows.map((p,f)=>(0,Xt.jsxs)("div",{className:"hb-detail-row",children:[(0,Xt.jsx)("i",{style:{background:p.colour}}),(0,Xt.jsx)("span",{className:"hb-detail-name",children:p.name}),(0,Xt.jsx)("b",{className:"hb-detail-value",children:p.value})]},f)),e.note&&(0,Xt.jsx)("div",{className:"hb-detail-note",children:e.note}),s&&i&&(s.blocks.length>0||s.captions.length>0)&&(0,Xt.jsx)("div",{className:"hb-chart-detail-info",children:(0,Xt.jsx)(_s,{children:(0,Xt.jsxs)(lp,{children:[s.captions.length>0&&(0,Xt.jsx)("p",{className:"hb-info-captions",children:s.captions.join(" \xB7 ")}),i(s.blocks)]})})}),r&&(!d||c!==dg&&u!==!1)&&(0,Xt.jsx)("button",{type:"button",className:"hb-pill hb-chart-detail-ask",disabled:!d,title:d?void 0:"No chat here.",onClick:d?()=>{c(r),t()}:void 0,children:"Ask about this point"}),e.source&&(0,Xt.jsx)("div",{className:"hb-detail-source",children:e.source})]})]})}var $T=S(C(),1),yu=(0,$s.createContext)(void 0),JR=(e,t,n=[],r=n.length)=>{let a=n.slice(0,10),o=Math.max(0,r-a.length),i=a.length?`${a.join(", ")}${o?` and ${o} more`:""}`:o?`and ${o} more`:"";return`Tell me more about ${e}${t?` in "${t}"`:""}${r?` (${r}): ${i}`:""}`};function eB(e){let t=n=>{for(let r of n){if(r.type==="table"){let a=r,o=a.rows??[],i=a.columns?.[0]?.id;return{names:o.map(s=>Array.isArray(s)?s[0]:(i===void 0?void 0:s.cells?.[i])?.text??"").filter(Boolean),total:o.length}}if(r.type==="list"){let o=(r.items??[]).map(i=>i.title??i.text).filter(Boolean);return{names:o,total:o.length}}if(["row","section","grid","columns"].includes(r.type)){let a=t(r.children??[]);if(a)return a}}};return t(e)??{names:[],total:0}}function Wr({detail:e,onClose:t}){let n=(0,$s.useContext)(yu),[r]=(0,$s.useState)(n),a=e.x,o=r&&a!==void 0&&Object.hasOwn(r,a)?r[a]:void 0,i=o?eB(o):{names:[],total:0},{names:l,total:s}=i,c=a!==void 0?JR(e.datum,e.chartTitle,l,s):void 0;return(0,$T.jsx)(HT,{detail:e,onClose:t,info:o,ask:c})}var Kn=S(C(),1),Fg=12;function tB(e,t,n,r,a,o=0){let i=e+Fg;i+n>a-2&&(i=Math.max(2,e-Fg-n));let l=t-r-Fg;return l<-8&&(l=t+14,o>0&&l+r>o-2&&(l=Math.max(2,o-r-2))),{left:i,top:l}}function cr({tip:e}){let t=(0,yo.useRef)(null),[n,r]=(0,yo.useState)(e);e&&e!==n&&r(e);let a=e??n,o=(0,yo.useContext)(yu),l=!(0,yo.useContext)(sn)&&!!o&&a?.key!==void 0&&Object.hasOwn(o,a.key);return(0,yo.useLayoutEffect)(()=>{let s=t.current;if(!s||!e)return;let c=s.offsetParent,{left:u,top:d}=tB(e.x,e.y,s.offsetWidth,s.offsetHeight,c?.clientWidth??0,c?.clientHeight??0);s.style.left=`${u}px`,s.style.top=`${d}px`},[e]),(0,Kn.jsx)("div",{ref:t,className:`hb-tip${e?" hb-tip-on":""}`,role:"status","aria-live":"polite",children:a&&(0,Kn.jsxs)(Kn.Fragment,{children:[(0,Kn.jsx)("div",{className:"hb-tip-title",children:a.title}),a.rows.map((s,c)=>(0,Kn.jsxs)("div",{className:"hb-tip-row",children:[(0,Kn.jsx)("i",{style:{background:s.colour}}),(0,Kn.jsx)("span",{className:"hb-tip-name",children:s.name}),(0,Kn.jsx)("b",{className:"hb-tip-value",children:s.value})]},c)),a.note&&(0,Kn.jsx)("div",{className:"hb-tip-note",children:a.note}),l&&(0,Kn.jsxs)("div",{className:"hb-tip-more",children:[(0,Kn.jsx)("span",{className:"hb-tip-tap",children:"Tap for details"}),(0,Kn.jsx)("span",{className:"hb-tip-click",children:"Click for details"})]})]})})}var ul=S(C(),1);function hl({series:e,at:t,unit:n}){return(0,ul.jsx)("div",{className:"hb-legend",children:e.map((r,a)=>{let o=t===void 0?null:r.data[t]??null;return(0,ul.jsxs)("span",{className:"hb-legend-item",children:[(0,ul.jsx)("i",{className:"hb-legend-dot",style:{background:Ae(a)}}),ln(e,a),o!==null&&(0,ul.jsx)("span",{className:"hb-legend-value",children:R(o,r.unit??n)}),r.right&&(0,ul.jsx)("span",{className:"hb-legend-note",children:"(right scale)"})]},a)})})}var Je=S(C(),1);function IT({spec:e,layout:t,gid:n,hover:r}){let{xAt:a,yAt:o,left:i,right:l,top:s,base:c}=t,u=e.series.length===1,d=$g(e)?ll(e.series[0].data).first:null,h=o(0),p=!u&&h>s&&h<c;return(0,Je.jsxs)("g",{children:[t.ticks.length?(0,Je.jsx)(Pg,{spec:e,layout:t}):(0,Je.jsx)("line",{x1:i,x2:l,y1:c,y2:c,className:"hb-chart-rule"}),p&&(0,Je.jsx)("line",{x1:i,x2:l,y1:h,y2:h,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),d!==null&&(0,Je.jsx)(aB,{spec:e,layout:t,gid:n,start:d}),e.series.map((f,y)=>{let x=gi(rB(f.data,t));if(!x.length)return null;let b=d!==null?`url(#change-${n})`:Ae(y),g=ll(f.data).last;return(0,Je.jsxs)("g",{children:[x.filter(m=>m.pts.length>1).map((m,v)=>(0,Je.jsx)("path",{d:il(m.pts,e.stepped),fill:"none",stroke:b,strokeWidth:u?2.25:1.75,strokeLinejoin:"round",strokeLinecap:"round",pathLength:1,strokeDasharray:"1",strokeDashoffset:"1",className:"hb-chart-line hb-chart-draw"},v)),x.filter(m=>m.pts.length===1&&m.from!==g).map((m,v)=>(0,Je.jsx)("circle",{cx:m.pts[0][0],cy:m.pts[0][1],r:"2.5",fill:b,className:"hb-chart-dot"},v))]},y)}),t.ends.map(f=>(0,Je.jsxs)("g",{children:[(0,Je.jsx)("circle",{cx:a(f.at),cy:f.dotY,r:"3.5",fill:f.dot,className:"hb-chart-dot"}),(0,Je.jsx)("text",{x:a(f.at)+8,y:f.y+4,className:"hb-chart-end",style:{fill:f.ink},children:f.text})]},f.series)),r!==null&&(0,Je.jsxs)("g",{children:[(0,Je.jsx)(qg,{layout:t,at:r}),e.series.map((f,y)=>{let x=f.data[r]??null;return x===null?null:(0,Je.jsx)("circle",{cx:a(r),cy:o(x),r:"4",fill:rp(e,y,x),className:"hb-chart-dot"},y)})]})]})}function Pg({spec:e,layout:t}){let{left:n,right:r,yAt:a}=t;return(0,Je.jsx)("g",{children:t.ticks.map(o=>(0,Je.jsxs)("g",{children:[(0,Je.jsx)("line",{x1:n,x2:r,y1:a(o),y2:a(o),className:"hb-chart-rule"}),(0,Je.jsx)("text",{x:n-gt,y:a(o)+4,textAnchor:"end",className:"hb-chart-tick",children:R(o,e.unit)})]},o))})}function nB(e,{xAt:t,yAt:n}){return e.flatMap((r,a)=>r===null?[]:[[t(a),n(r)]])}function rB(e,{xAt:t,yAt:n}){return e.map((r,a)=>r===null?null:[t(a),n(r)])}function aB({spec:e,layout:t,gid:n,start:r}){let{left:a,right:o,top:i,base:l,yAt:s}=t,c=s(r),u=Math.min(1,Math.max(0,(c-i)/(l-i||1))),d=`Start ${R(r,e.series[0].unit??e.unit)}`,h=AT(nB(e.series[0].data,t),a,a+2+jt(d),c,l);return(0,Je.jsxs)("g",{children:[(0,Je.jsx)("defs",{children:(0,Je.jsxs)("linearGradient",{id:`change-${n}`,gradientUnits:"userSpaceOnUse",x1:"0",x2:"0",y1:i,y2:l,children:[(0,Je.jsx)("stop",{offset:u,style:{stopColor:"var(--hb-good)"}}),(0,Je.jsx)("stop",{offset:u,style:{stopColor:"var(--hb-warn)"}})]})}),(0,Je.jsx)("line",{x1:a,x2:o,y1:c,y2:c,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),(0,Je.jsx)("text",{x:a+2,y:h,className:"hb-chart-axis hb-chart-halo",children:d})]})}function qg({layout:e,at:t}){let n=e.xAt(t);return(0,Je.jsx)("line",{x1:n,x2:n,y1:e.top,y2:e.base,className:"hb-chart-rule-strong"})}var Ie=S(C(),1),oB=2,dl=(e,t)=>e===null||e===t?1:.55;function UT({x:e,width:t,zero:n}){let r=Math.min(4,t);return(0,Ie.jsx)("rect",{x:e+(t-r)/2,y:n-4,width:r,height:8,rx:"1",className:"hb-chart-gap"})}function sp({layout:e}){let t=e.yAt(0);return(0,Ie.jsx)("line",{x1:e.left,x2:e.right,y1:t,y2:t,className:"hb-chart-rule-strong"})}function jT({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t,i=e.series.length,l=a(0);return(0,Ie.jsxs)("g",{children:[e.series.map((s,c)=>s.data.map((u,d)=>{let h=r(d)-o*i/2+c*o,p=i>1?o-oB:o;if(u===null)return(0,Ie.jsx)("g",{opacity:dl(n,d),children:(0,Ie.jsx)(UT,{x:h,width:p,zero:l})},`${c}-${d}`);let f=a(u);return(0,Ie.jsxs)("g",{opacity:dl(n,d),children:[(0,Ie.jsx)("path",{d:mu(h,p,l,f),fill:Ae(c),className:"hb-chart-bar"}),t.valueLabels&&(0,Ie.jsx)("text",{x:h+p/2,y:u<0?f+14:f-6,textAnchor:"middle",className:"hb-chart-value",children:R(u,s.unit??e.unit)})]},`${c}-${d}`)})),(0,Ie.jsx)(sp,{layout:t})]})}function XT({bands:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t;return(0,Ie.jsxs)("g",{children:[e.map((i,l)=>i.map((s,c)=>s===null||s.from===s.to?null:(0,Ie.jsx)("rect",{x:r(c)-o/2,y:Math.min(a(s.from),a(s.to)),width:o,height:Math.max(Math.abs(a(s.from)-a(s.to))-2,1),rx:"3",fill:Ae(l),opacity:dl(n,c)},`${l}-${c}`))),(0,Ie.jsx)(sp,{layout:t})]})}function YT({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t,i=a(0);return(0,Ie.jsxs)("g",{children:[e.series[0].data.map((l,s)=>l===null?(0,Ie.jsx)("g",{opacity:dl(n,s),children:(0,Ie.jsx)(UT,{x:r(s)-o/2,width:o,zero:i})},s):(0,Ie.jsx)("path",{d:mu(r(s)-o/2,o,i,a(l)),fill:Ae(0),opacity:dl(n,s),className:"hb-chart-bar"},s)),(0,Ie.jsx)(sp,{layout:t}),e.series.slice(1).map((l,s)=>{let c=t.yOf(l),u=l.data.map((p,f)=>p===null?null:[r(f),c(p)]),d=gi(u);if(!d.length)return null;let h=Ae(s+1);return(0,Ie.jsxs)("g",{children:[d.filter(p=>p.pts.length>1).map((p,f)=>(0,Ie.jsx)("path",{d:il(p.pts,e.stepped),fill:"none",stroke:h,strokeWidth:"2.25",strokeLinejoin:"round",strokeLinecap:"round"},f)),d.flatMap(p=>p.pts).map(([p,f],y)=>(0,Ie.jsx)("circle",{cx:p,cy:f,r:"3.5",fill:h,className:"hb-chart-dot"},y))]},s)})]})}function FT({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,slot:o}=t,i=a(0),l=Math.max(o-1,1),s=e.series[0].unit??e.unit;return(0,Ie.jsxs)("g",{children:[e.series[0].data.map((c,u)=>c===null?null:(0,Ie.jsxs)("g",{opacity:dl(n,u),children:[c!==0&&(0,Ie.jsx)("rect",{x:r(u)-l/2,y:Math.min(a(c),i),width:l,height:Math.max(Math.abs(i-a(c)),1),rx:"2",fill:Ae(0),className:"hb-chart-bar"}),t.valueLabels&&(0,Ie.jsx)("text",{x:r(u),y:a(c)-6,textAnchor:"middle",className:"hb-chart-value",children:R(c,s)})]},u)),(0,Ie.jsx)(sp,{layout:t})]})}function PT({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o,left:i,right:l,base:s}=t;return(0,Ie.jsxs)("g",{children:[(0,Ie.jsx)("line",{x1:i,x2:l,y1:s,y2:s,className:"hb-chart-rule"}),(e.series[0].span??[]).map((c,u)=>{if(!c||c.low===null&&c.high===null&&c.now===null)return null;let d=r(u),h=c.low,p=c.high;return(0,Ie.jsxs)("g",{opacity:dl(n,u),children:[h!==null&&p!==null&&(0,Ie.jsx)("rect",{x:d-o/2,y:a(p),width:o,height:Math.max(a(h)-a(p),1),rx:"3",fill:Ae(0),className:"hb-chart-band"}),c.now!==null&&(0,Ie.jsx)("circle",{cx:d,cy:a(c.now),r:"4",fill:Ae(0),className:"hb-chart-dot"})]},u)})]})}var xo=S(C(),1);function qT({bands:e,layout:t}){return(0,xo.jsxs)("g",{children:[(0,xo.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),e.map((n,r)=>(0,xo.jsx)(iB,{bands:n,layout:t,colour:Ae(r)},r))]})}function iB({bands:e,layout:t,colour:n}){let r=e.map((a,o)=>a===null?null:[t.xAt(o),t.yAt(a.to)]);return(0,xo.jsx)("g",{children:gi(r).filter(a=>a.pts.length>1).map((a,o)=>{let i=a.pts.map((c,u)=>t.yAt(e[a.from+u].from)),l=il(a.pts.map(([c],u)=>[c,i[u]]).reverse()).replace(/^M/,"L"),s=il(a.pts);return(0,xo.jsxs)("g",{children:[(0,xo.jsx)("path",{d:`${s} ${l} Z`,fill:n,fillOpacity:".3"}),(0,xo.jsx)("path",{d:s,fill:"none",stroke:n,strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round"})]},o)})})}var Zr=S(G(),1);function GT(e){let t=e.series.flatMap(o=>o.data.filter(i=>i!==null)),n=Math.min(0,...t),r=Math.max(0,...t),a=r-n||1;return{lo:n,hi:r,span:a,zeroAt:-n/a*100}}function KT(e,t,n){let r=Math.max(Math.abs(e)/t*100,1.5);return{left:e<0?n-r:n,width:r}}var yt=S(C(),1);function VT({spec:e}){let[t,n]=(0,Zr.useState)(null),[r,a]=(0,Zr.useState)(null),[o,i]=(0,Zr.useState)(null),l=(0,Zr.useContext)(sn),s=(0,Zr.useRef)(null),c=(0,Zr.useRef)(null),u=(0,Zr.useRef)([]),{lo:d,span:h,zeroAt:p}=GT(e),f=e.series.length===1,y=d<0,x=(M,H)=>!f||!y?Ae(M):H>=0?"var(--hb-good)":"var(--hb-warn)",b=M=>e.series[M].unit??e.unit,g=M=>KT(M,h,p);function m(M){let H=[];return e.series.forEach((I,N)=>{let U=I.data[M]??null;U!==null&&H.push({colour:x(N,U),name:ln(e.series,N),value:R(U,b(N),{full:!0})})}),H}function v(M){a(M);let H=M===null?null:u.current[M];if(M===null||!H||!s.current)return n(null);let I=p;e.series.forEach(j=>{let Z=j.data[M]??null;if(Z===null)return;let{left:P,width:Q}=g(Z);I=Math.max(I,P+Q)});let N=H.getBoundingClientRect(),U=s.current.getBoundingClientRect();n({x:N.left-U.left+N.width*I/100,y:N.top-U.top,title:String(e.x[M]),rows:m(M),key:String(e.x[M])})}function w(M){v(M),!l&&i({at:M,detail:{datum:String(e.x[M]),x:String(e.x[M]),chartTitle:e.title,kind:Vr.hbar,rows:m(M),source:e.source}})}let k=()=>{i(null),c.current?.focus()},T=M=>{(M!==null||!o)&&v(M)},A=M=>r===null||r===M?1:.55,E=M=>({onPointerEnter:()=>T(M),onPointerDown:()=>T(M),onClick:()=>w(M)});return(0,yt.jsxs)(yt.Fragment,{children:[(0,yt.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,yt.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!f&&(0,yt.jsx)(hl,{series:e.series}),(0,yt.jsxs)("div",{ref:s,className:"hb-hbar-box",children:[(0,yt.jsx)("div",{ref:c,className:`hb-hbar-grid${f?"":" hb-hbar-many"}`,role:"img","aria-label":Ls(e),style:e.height?{minHeight:e.height}:void 0,...qr(e.x.length,r,T,!0,()=>r!==null&&w(r)),onPointerLeave:()=>T(null),children:e.x.map((M,H)=>(0,yt.jsxs)(Zr.Fragment,{children:[(0,yt.jsx)("div",{className:"hb-hbar-label",...E(H),children:M}),(0,yt.jsx)("div",{className:"hb-hbar-tracks",ref:I=>{u.current[H]=I},...E(H),children:e.series.map((I,N)=>{let U=I.data[H]??null,j=U===null?null:g(U);return(0,yt.jsxs)("div",{className:"hb-hbar-track",children:[y&&(0,yt.jsx)("div",{className:"hb-hbar-zero",style:{left:`${p}%`}}),U!==null&&j&&(0,yt.jsx)("div",{className:"hb-hbar-bar",style:{left:`${j.left}%`,width:`${j.width}%`,background:x(N,U),opacity:A(H)}})]},N)})}),(0,yt.jsx)("div",{className:"hb-hbar-values",...E(H),children:e.series.map((I,N)=>{let U=I.data[H]??null,j=f&&y&&U!==null?U>=0?" hb-hbar-up":" hb-hbar-down":"";return(0,yt.jsx)("span",{className:`hb-hbar-value${j}`,children:U===null?"\u2013":R(U,b(N))},N)})})]},H))}),(0,yt.jsx)(cr,{tip:t})]}),e.xLabel&&(0,yt.jsx)("div",{className:"hb-chart-axis-note",children:e.xLabel}),e.caveat&&(0,yt.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,yt.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,yt.jsx)(Wr,{detail:o.detail,onClose:k})]})}var _n=(e,t,n)=>Math.min(n,Math.max(t,e)),vu=e=>e.filter(t=>typeof t=="number"&&isFinite(t)),xi=e=>e.series[0]?.unit??e.unit;function wu(e,t,n=11){if(jt(e,n)<=t)return e;let r=Math.max(1,Math.floor(t/(n*.6))-1);return r>=e.length?e:`${e.slice(0,r).trimEnd()}\u2026`}function lB(e,t){let n=R(Math.abs(e),t);return e>0?`+${n}`:e<0?`\u2212${n}`:n}var Pa=(e,t=11)=>e.reduce((n,r)=>Math.max(n,jt(r,t)),0);function sB(e,t){return t<=1?"var(--hb-accent)":e===0?"var(--hb-bad)":e===t-1?"var(--hb-good)":"var(--hb-warn)"}function WT(e,t){let n=e.series[0]?.data[0]??null,r=typeof n=="number"&&isFinite(n)?n:null,a=typeof e.min=="number"?e.min:0,o=typeof e.target=="number"?e.target:void 0,i=typeof e.max=="number"&&e.max>a?e.max:Math.max(a+1,r??0,o??0),l=b=>_n((b-a)/(i-a||1),0,1),s=_n(Math.round(Math.min(t/2,150)*.2),12,26),c=Math.max(40,Math.min(t/2-s/2-4,150)),u=t/2,d=Math.round(c+s/2+6),h=(b,g=c)=>{let m=Math.PI*(1-b);return[u+g*Math.cos(m),d-g*Math.sin(m)]},p=(b,g)=>{let[m,v]=h(b),[w,k]=h(g);return`M ${m.toFixed(2)} ${v.toFixed(2)} A ${c} ${c} 0 0 1 ${w.toFixed(2)} ${k.toFixed(2)}`},f=(e.bands??[]).map(l),y=f.map((b,g)=>({from:g===0?0:f[g-1],to:b,tone:sB(g,f.length)})).filter(b=>b.to>b.from),x=d+s/2+16;return{W:t,H:x+6,cx:u,cy:d,R:c,sw:s,min:a,max:i,value:r,target:o,t:l,pt:h,arc:p,bands:y,bigSize:Math.round(_n(c*.34,20,36)),minLabel:{x:h(0)[0]-s/2,y:x,text:R(a,e.unit),anchor:"start"},maxLabel:{x:h(1)[0]+s/2,y:x,text:R(i,e.unit),anchor:"end"}}}function ZT(e,t){let n=e.x.map(String),r=Math.max(n.length,1),a=e.series.slice(0,3),o=_n(Math.round(e.height??t*.72),280,440),i=Math.min(120,Pa(n)+12),l=Math.max(60,Math.min(o/2-28,t/2-i)),s=t/2,c=o/2,u=(y,x)=>{let b=Math.PI*2*y/r-Math.PI/2;return[s+Math.cos(b)*x,c+Math.sin(b)*x]},d=Math.max(1,...a.flatMap(y=>vu(y.data))),h=Tn(0,d,4).at(-1),p=n.map((y,x)=>{let[b,g]=u(x,l),m=Math.PI*2*x/r-Math.PI/2,v=Math.cos(m),w=Math.sin(m),k=Math.abs(v)<.25?"middle":v>0?"start":"end",[T,A]=u(x,l+10);return{i:x,label:y,x:b,y:g,lx:T,ly:w<-.5?A-4:w>.5?A+12:A+4,anchor:k}}),f=a.map(y=>({points:n.map((x,b)=>{let g=y.data[b];return u(b,l*_n(typeof g=="number"?g/h:0,0,1))})}));return{W:t,H:o,cx:s,cy:c,R:l,n:r,top:c-l,niceMax:h,axes:p,polys:f,at:u,rings:[.25,.5,.75,1].map(y=>({f:y,label:R(h*y,xi(e))}))}}function QT(e,t){let n=e.series[0]?.data??[],r=e.x.map((w,k)=>({src:k,label:String(w),v:n[k]})).filter(w=>typeof w.v=="number"&&w.v>0).sort((w,k)=>k.v-w.v),a=r.reduce((w,k)=>w+k.v,0),o=Tn(0,r[0]?.v??1,4),i=o[o.length-1],l=xi(e),s=Math.round(Pa(o.map(w=>R(w,l))))+gt+6,c=t-44,u=22,d=_n(Math.round(e.height??280),200,480),h=d-36,p=Math.max(r.length,1),f=(c-s)/p,y=w=>h-w/i*(h-u),x=w=>h-w*(h-u),b=Pa(r.map(w=>w.label)),g=f>=Math.min(b,96)?1:Math.ceil(56/f),m=0,v=r.map((w,k)=>{m+=w.v;let T=a>0?m/a:0;return{src:w.src,label:w.label,text:wu(w.label,Math.max(f-2,36)),shown:k%g===0,v:w.v,cum:T,share:a>0?w.v/a:0,x:s+f*(k+.5),w:_n(f*.62,8,64),barTop:y(w.v),cumY:x(T),valueLabel:R(w.v,l)}});return{W:t,H:d,left:s,right:c,top:u,base:h,slot:f,ticks:o,cumTicks:[0,.25,.5,.75,1],yAt:y,cumAt:x,items:v}}function JT(e,t){let n=e.series[0]?.data??[],r=vu(n),a=r.length?r.reduce((M,H)=>M+H,0)/r.length:0,o=r.slice(1).map((M,H)=>Math.abs(M-r[H])),i=o.length?2.66*o.reduce((M,H)=>M+H,0)/o.length:0,l=a+i,s=a-i,c=xi(e),u=Tn(Math.min(s,...r),Math.max(l,...r),4),d=u[0],h=u[u.length-1],p=[`UCL ${R(l,c)}`,`mean ${R(a,c)}`,`LCL ${R(s,c)}`],f=Math.round(Pa(u.map(M=>R(M,c))))+gt+6,y=t-Math.round(Pa(p))-14,x=14,b=_n(Math.round(e.height??260),180,480),g=b-32,m=e.x.length,v=M=>g-(M-d)/(h-d||1)*(g-x),w=M=>m<=1?(f+y)/2:f+M/(m-1)*(y-f),k=n.flatMap((M,H)=>typeof M=="number"&&isFinite(M)?[{i:H,v:M,x:w(H),y:v(M),out:i>0&&M>l?"above":i>0&&M<s?"below":null}]:[]),[T,A,E]=tp([v(l),v(a),v(s)],13);return{W:t,H:b,left:f,right:y,top:x,base:g,mean:a,ucl:l,lcl:s,meanY:v(a),uclY:v(l),lclY:v(s),limitLabels:[{text:p[0],y:T},{text:p[1],y:A},{text:p[2],y:E}],ticks:u,yAt:v,xAt:w,points:k,outside:k.filter(M=>M.out).length,xLabels:ep(m,m>1?(y-f)/(m-1):0,56)}}function eN(e,t){let n=e.series[0]?.data??[],r=e.series[1]?.data??[],a=e.x.length>0&&e.x.every(Cg),o=e.x.map((N,U)=>({i:U,x:a?Number(N):U,y:n[U],s:r[U]})).filter(N=>typeof N.y=="number"&&isFinite(N.y)),i=xi(e),l=Tn(Math.min(...o.map(N=>N.y),0),Math.max(...o.map(N=>N.y),1),4),s=Math.round(Pa(l.map(N=>R(N,i))))+gt+8,c=t-10,u=20,d=_n(Math.round(e.height??t*.55),260,440),h=d-34,p=_n(t*.05,14,28),f=5,y=Math.max(1,...o.map(N=>typeof N.s=="number"?N.s:0)),x=Math.min(...o.map(N=>N.x)),b=Math.max(...o.map(N=>N.x)),g=Math.min(...o.map(N=>N.y)),m=Math.max(...o.map(N=>N.y)),v=N=>b===x?(s+c)/2:s+p+(N-x)/(b-x)*(c-s-2*p),w=N=>m===g?(u+h)/2:h-p-(N-g)/(m-g)*(h-u-2*p),k=N=>typeof N=="number"&&N>0?f+Math.sqrt(N/y)*(p-f):6,T=new Set(o.slice().sort((N,U)=>(U.s??0)-(N.s??0)).slice(0,8).map(N=>N.i)),A=Eg(e),E=o.map(N=>{let U=A[N.i];return{i:N.i,x:N.x,y:N.y,size:typeof N.s=="number"?N.s:null,cx:v(N.x),cy:w(N.y),r:k(N.s??null),name:U,showName:!!U&&(o.length<=12||T.has(N.i))}}),M=(N,U,j)=>{let Z=N.filter(P=>P>=U&&P<=j);return Z.length>=2?Z:[U,j]},H=a?M(Tn(x,b,4),x,b).map(N=>({text:R(N),x:v(N)})):E.filter((N,U,j)=>U%Math.max(1,Math.ceil(64/((c-s)/Math.max(j.length,1))))===0).map(N=>({text:wu(String(e.x[N.i]),72),x:N.cx})),I=M(Tn(g,m,4),g,m).map(N=>({v:N,y:w(N),text:R(N,i)}));return{W:t,H:d,left:s,right:c,top:u,base:h,rMax:p,numericX:a,dots:E,xTicks:H,yTicks:I}}function Gg(e,t){if(!e.length)return 0;let n=(e.length-1)*t,r=Math.floor(n),a=e[Math.min(r+1,e.length-1)];return e[r]+(a-e[r])*(n-r)}function tN(e,t){let n=e.series.map((x,b)=>({label:String(e.x[b]??x.name??`Group ${b+1}`),v:vu(x.data).sort((g,m)=>g-m)})).filter(x=>x.v.length),r=n.flatMap(x=>x.v),a=xi(e),o=Tn(Math.min(...r),Math.max(...r),4),i=o[0],l=o[o.length-1],s=Math.round(Pa(o.map(x=>R(x,a))))+gt+6,c=t-10,u=14,d=_n(Math.round(e.height??280),200,480),h=d-32,p=(c-s)/Math.max(n.length,1),f=x=>h-(x-i)/(l-i||1)*(h-u),y=n.map((x,b)=>({label:x.label,n:x.v.length,min:x.v[0],q1:Gg(x.v,.25),med:Gg(x.v,.5),q3:Gg(x.v,.75),max:x.v[x.v.length-1],x:s+p*(b+.5),w:_n(p*.5,14,72)}));return{W:t,H:d,left:s,right:c,top:u,base:h,ticks:o,yAt:f,groups:y}}function nN(e,t){let n=e.series[0]?.data??[],r=e.x.map((p,f)=>({src:f,label:String(p),v:n[f]})).filter(p=>typeof p.v=="number"&&p.v>=0),a=Math.max(1,...r.map(p=>p.v)),o=Math.round(_n(Pa(r.map(p=>p.label))+4,56,t*.3)),i=o+12,l=t-56,s=Math.max(l-i,40),c=i+s/2,u=38,d=26,h=xi(e);return{W:t,H:r.length*u+8,labelW:o,convX:t-4,rowH:u,barH:d,rows:r.map((p,f)=>{let y=f>0?r[f-1].v:p.v,x=Math.max(4,p.v/a*s),b=R(p.v,h);return{src:p.src,label:p.label,text:wu(p.label,o),v:p.v,conv:f>0&&y>0?Math.round(p.v/y*100):null,ofFirst:r[0].v>0?p.v/r[0].v:null,y:4+f*u,x:c-x/2,w:x,valueText:b,inside:x>=jt(b,12)+14}})}}function rN(e,t){let n=e.series[0]?.data??[],r=e.series[1]?.data??[],a=e.bands??[],o=Math.max(1,...vu([...n,...r]),...a),i=Tn(0,o,4),l=i[i.length-1],s=xi(e),c=e.x.map((m,v)=>{let w=n[v],k=r[v];return`${typeof w=="number"?R(w,s):"\u2013"}${typeof k=="number"?` / ${R(k,s)}`:""}`}),u=Math.round(_n(Pa(e.x.map(String))+4,56,t*.3)),d=Math.round(Pa(c,12))+8,h=u+12,p=Math.max(t-d-12,h+40),f=m=>h+_n(m,0,l)/l*(p-h),y=36,x=e.x.map((m,v)=>{let w=typeof n[v]=="number"&&isFinite(n[v])?n[v]:null,k=typeof r[v]=="number"&&isFinite(r[v])?r[v]:null;return{i:v,label:String(m),text:wu(String(m),u),y:4+v*y,x:h,barW:w===null?0:f(w)-h,value:w,target:k,targetX:k===null?null:f(k),valueText:c[v],hit:w!==null&&k!==null&&w>=k}}),b=a.map((m,v)=>({from:v===0?0:a[v-1],to:m})).filter(m=>m.to>m.from),g=4+x.length*y+10;return{W:t,H:g+10,x0:h,x1:p,labelW:u,valueW:d,rowH:y,rows:x,bands:b.map(m=>({from:f(m.from),to:f(m.to)})),ticks:i.map(m=>({text:R(m,s),x:f(m)})),axisY:g}}function xu(e,t,n){if(e.length===1){n.push(t);return}let r=e.reduce((c,u)=>c+u,0)||1,a=0,o=1;for(let c=0;c<e.length-1;c++)if(a+=e[c],a>=r/2){o=c+1;break}let i=e.slice(0,o).reduce((c,u)=>c+u,0)/r,l=e.slice(0,o),s=e.slice(o);t.w>=t.h?(xu(l,{...t,w:t.w*i},n),xu(s,{...t,x:t.x+t.w*i,w:t.w*(1-i)},n)):(xu(l,{...t,h:t.h*i},n),xu(s,{...t,y:t.y+t.h*i,h:t.h*(1-i)},n))}function aN(e,t){let n=e.series[0]?.data??[],r=e.change??null,a=r!==null,o=e.x.map((f,y)=>({i:y,label:String(f),w:n[y]??null})).filter(f=>typeof f.w=="number"&&f.w>0).sort((f,y)=>y.w-f.w),i=_n(Math.round(e.height??t*.56),240,420),l=[];o.length&&xu(o.map(f=>f.w),{x:0,y:0,w:t,h:i},l);let s=o.reduce((f,y)=>f+y.w,0)||1,c=o[0]?.w??1,u=Math.max(0,...vu(r??[]).map(Math.abs)),d=e.changeUnit??"%",h=xi(e),p=o.map((f,y)=>{let x=r?r[f.i]??null:null,b=l[y],g=b.x+1,m=b.y+1,v=Math.max(b.w-2,1),w=Math.max(b.h-2,1),k=a?x===null||u===0?0:Math.min(1,Math.abs(x)/u):f.w/c,T=(j,Z)=>`color-mix(in srgb, var(${j}) ${Math.round(Z)}%, var(--hb-surface))`,A=a?x===null||x===0?"var(--hb-well)":T(x>0?"--hb-good":"--hb-bad",16+54*k):T("--hb-accent",14+34*k),E=x===null?"":lB(x,d),M=e.sizeBy==="move"?"":R(f.w,h),H=a?E:M,I=f.w/s,N=v>=46&&w>=24,U=[f.label,E,M?`size ${M}`:"",`${Math.round(I*1e3)/10}% of the whole`].filter(Boolean).join(" \xB7 ");return{i:f.i,label:f.label,x:g,y:m,w:v,h:w,weight:f.w,change:x,changeText:E,weightText:M,share:I,fill:A,depth:k,showLabel:N,showSecond:N&&!!H&&w>=42&&v>=54,text:wu(f.label,v-14,12),second:H,tip:U}});return{W:t,H:i,heat:a,tiles:p,maxAbs:u}}var Qr=S(G(),1);var ur=S(C(),1);function cn(e,t){let n=(0,Qr.useRef)(null),r=(0,Qr.useRef)(null),a=Bt(n),[o,i]=(0,Qr.useState)(null),[l,s]=(0,Qr.useState)(null),c=(0,Qr.useContext)(sn),u=(0,Qr.useRef)(null),d=(0,Qr.useMemo)(()=>t(a),[e,a]),h=w=>{let k=r.current?.getBoundingClientRect();return!k||!k.width||!k.height?null:d.locate((w.clientX-k.left)/k.width*a,(w.clientY-k.top)/k.height*d.H)},p=(0,Qr.useMemo)(()=>new Set(qd(e)),[e]),f=w=>{let k=d.tip(w);return k&&{...k,key:p.has(k.title)?k.title:void 0}},y=o===null?null:f(o),x=w=>{let k=f(w);return k&&{datum:k.title,x:k.key,chartTitle:e.title,kind:Vr[e.type],rows:k.rows,note:d.note?.(w)??k.note,source:e.source}},b=w=>{let k=w===null?null:x(w);k&&!c&&s(k)},g=()=>{s(null),r.current?.focus()},m=w=>{(w!==null||!l)&&i(w)},v={ref:r,...qr(d.n,o,m,d.vertical??!1,()=>b(o)),onPointerDown:w=>{u.current={x:w.clientX,y:w.clientY},i(h(w))},onPointerMove:w=>{(w.buttons||w.pointerType==="mouse")&&i(h(w))},onPointerLeave:()=>m(null),onClick:w=>{let k=u.current;k&&Math.abs(w.clientX-k.x)+Math.abs(w.clientY-k.y)<8&&b(h(w))}};return{plot:n,width:a,hover:o,tip:y,drill:l,close:g,svgProps:v,m:d}}function un({spec:e,fallback:t,frame:n,height:r,label:a,children:o,legend:i,note:l}){return(0,ur.jsxs)(ur.Fragment,{children:[(0,ur.jsxs)("figure",{className:`hb-card hb-chart hb-stat hb-stat-${e.type}`,children:[(0,ur.jsx)("figcaption",{className:"hb-chart-head",children:(0,ur.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??t})}),(0,ur.jsxs)("div",{ref:n.plot,className:"hb-chart-plot",children:[(0,ur.jsx)("svg",{...n.svgProps,width:"100%",height:r,viewBox:`0 0 ${n.width} ${r}`,className:"hb-chart-svg",role:"img","aria-label":a,children:o}),(0,ur.jsx)(cr,{tip:n.tip})]}),i,l,e.caveat&&(0,ur.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,ur.jsx)("div",{className:"hb-chart-source",children:e.source})]}),n.drill&&(0,ur.jsx)(Wr,{detail:n.drill,onClose:n.close})]})}var hr=(e,t)=>e===null||e===t?1:.55;var Jr=S(C(),1);function oN({spec:e}){let t=cn(e,o=>{let i=WT(e,o),l=i.value!==null&&i.target!==void 0&&i.value>=i.target,s=l?"var(--hb-good)":"var(--hb-accent)",c=f=>i.pt(i.t(f)),u=`${R(i.min,e.unit)} to ${R(i.max,e.unit)}`,d=i.value!==null&&i.target!==void 0?l?`${R(i.value-i.target,e.unit)} past the target`:`${R(i.target-i.value,e.unit)} short of the target`:void 0,h=[];if(i.value!==null){let[f,y]=c(i.value);h.push({x:f,y,title:e.title??"Gauge",rows:[{colour:s,name:"Value",value:R(i.value,e.unit)},...i.target!==void 0?[{colour:"var(--hb-ink)",name:"Target",value:R(i.target,e.unit)}]:[],{colour:"var(--hb-line-strong)",name:"Scale",value:u}],note:d})}if(i.target!==void 0){let[f,y]=c(i.target);h.push({x:f,y,title:"Target",rows:[{colour:"var(--hb-ink)",name:"Target",value:R(i.target,e.unit)},...i.value!==null?[{colour:s,name:"Value",value:R(i.value,e.unit)}]:[]],note:d})}let p=(f,y)=>{if(i.target!==void 0){let[x,b]=c(i.target);if(Math.hypot(x-f,b-y)<=14&&i.value!==null)return 1}return i.value!==null&&y<=i.cy+16&&Math.hypot(f-i.cx,y-i.cy)<=i.R+i.sw/2+6?0:null};return{...i,n:h.length,locate:p,tip:f=>h[f]??null,tone:s}}),n=t.m,[r,a]=n.target===void 0?[null,null]:[n.pt(n.t(n.target),n.R-n.sw/2-3),n.pt(n.t(n.target),n.R+n.sw/2+3)];return(0,Jr.jsx)(un,{spec:e,fallback:"Gauge",frame:t,height:n.H,label:cB(e,n.value,n.min,n.max,n.target),children:(0,Jr.jsxs)("g",{"aria-hidden":"true",children:[(0,Jr.jsx)("path",{className:"hb-gauge-track",d:n.arc(0,1),stroke:"var(--hb-line)",fill:"none",strokeWidth:n.sw,strokeLinecap:"round"}),n.bands.map((o,i)=>(0,Jr.jsx)("path",{className:"hb-gauge-band",d:n.arc(o.from,o.to),stroke:o.tone,strokeOpacity:.3,fill:"none",strokeWidth:n.sw},i)),n.value!==null&&n.t(n.value)>0&&(0,Jr.jsx)("path",{className:"hb-gauge-value",d:n.arc(0,n.t(n.value)),stroke:n.tone,fill:"none",strokeWidth:n.sw,strokeLinecap:"round",opacity:t.hover===0||t.hover===null?1:.7}),r&&a&&(0,Jr.jsx)("line",{className:"hb-gauge-target",x1:r[0],y1:r[1],x2:a[0],y2:a[1],stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,Jr.jsx)("text",{className:"hb-gauge-big",x:n.cx,y:n.cy-4,textAnchor:"middle",style:{fontSize:n.bigSize},children:n.value===null?"\u2013":R(n.value,e.unit)}),n.target!==void 0&&(0,Jr.jsxs)("text",{className:"hb-gauge-sub",x:n.cx,y:n.cy+14,textAnchor:"middle",children:["target ",R(n.target,e.unit)]}),(0,Jr.jsx)("text",{className:"hb-gauge-min hb-chart-axis",x:n.minLabel.x,y:n.minLabel.y,textAnchor:n.minLabel.anchor,children:n.minLabel.text}),(0,Jr.jsx)("text",{className:"hb-gauge-max hb-chart-axis",x:n.maxLabel.x,y:n.maxLabel.y,textAnchor:n.maxLabel.anchor,children:n.maxLabel.text})]})})}function cB(e,t,n,r,a){let o=t===null?"no value":R(t,e.unit);return`${e.title||"Gauge"}: ${o} on a scale ${R(n,e.unit)} to ${R(r,e.unit)}${a!==void 0?`, target ${R(a,e.unit)}`:""}`}var dr=S(C(),1);function iN({spec:e}){let t=cn(e,r=>{let a=rN(e,r),o=e.series[0]?.unit??e.unit;return{...a,n:a.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/a.rowH);return s>=0&&s<a.rows.length?s:null},tip:i=>{let l=a.rows[i];if(!l)return null;let s=l.value!==null&&l.target!==null?l.hit?`${R(l.value-l.target,o)} past the target`:`${R(l.target-l.value,o)} short of the target`:void 0;return{x:l.x+Math.max(l.barW,4),y:l.y+4,title:l.label,note:s,rows:[{colour:l.hit?"var(--hb-good)":"var(--hb-accent)",name:e.series[0]?.name??"Actual",value:l.value===null?"\u2013":R(l.value,o)},...l.target!==null?[{colour:"var(--hb-ink)",name:e.series[1]?.name??"Target",value:R(l.target,o)}]:[]]}}}}),n=t.m;return(0,dr.jsx)(un,{spec:e,fallback:"Bullet",frame:t,height:n.H,label:`${e.title??"Bullet"}: ${n.rows.map(r=>`${r.label} ${r.valueText}`).join(", ")}`,children:(0,dr.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map((r,a)=>(0,dr.jsxs)("g",{children:[(0,dr.jsx)("line",{x1:r.x,x2:r.x,y1:4,y2:n.axisY-8,className:"hb-chart-rule"}),(0,dr.jsx)("text",{x:r.x,y:n.axisY+6,textAnchor:"middle",className:"hb-chart-tick",children:r.text})]},a)),n.rows.map((r,a)=>(0,dr.jsxs)("g",{opacity:hr(t.hover,a),children:[(0,dr.jsx)("text",{className:"hb-chart-axis hb-bullet-label",x:0,y:r.y+18,children:r.text}),(0,dr.jsx)("rect",{className:"hb-bullet-track",x:n.x0,y:r.y+6,width:n.x1-n.x0,height:18,rx:3,fill:"var(--hb-well)"}),n.bands.map((o,i)=>(0,dr.jsx)("rect",{className:"hb-bullet-band",x:o.from,y:r.y+6,width:o.to-o.from,height:18,fill:"var(--hb-ink)",fillOpacity:.05+.05*(i+1)},i)),r.value!==null&&(0,dr.jsx)("rect",{className:"hb-bullet-value",x:n.x0,y:r.y+11,width:Math.max(r.barW,0),height:8,rx:2,fill:r.hit?"var(--hb-good)":"var(--hb-accent)"}),r.targetX!==null&&(0,dr.jsx)("line",{className:"hb-bullet-target",x1:r.targetX,x2:r.targetX,y1:r.y+3,y2:r.y+27,stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,dr.jsx)("text",{className:"hb-chart-value hb-bullet-num",x:n.W,y:r.y+19,textAnchor:"end",children:r.valueText})]},a))]})})}var qa=S(C(),1);function lN({spec:e}){let t=cn(e,r=>{let a=nN(e,r),o=e.series[0]?.unit??e.unit;return{...a,n:a.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/a.rowH);return s>=0&&s<a.rows.length?s:null},tip:i=>{let l=a.rows[i];if(!l)return null;let s=[l.conv===null?"":`${l.conv}% of the stage before`,l.ofFirst===null||i===0?"":`${Math.round(l.ofFirst*1e3)/10}% of the first`].filter(Boolean).join(" \xB7 ");return{x:l.x+l.w/2,y:l.y,title:l.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:R(l.v,o)}],note:s||void 0}}}}),n=t.m;return(0,qa.jsx)(un,{spec:e,fallback:"Funnel",frame:t,height:n.H,label:`${e.title??"Funnel"}: ${n.rows.map(r=>`${r.label} ${r.valueText}`).join(", ")}`,children:(0,qa.jsx)("g",{"aria-hidden":"true",children:n.rows.map((r,a)=>(0,qa.jsxs)("g",{opacity:hr(t.hover,a),children:[(0,qa.jsx)("text",{className:"hb-chart-axis hb-funnel-label",x:0,y:r.y+n.barH/2+4,children:r.text}),(0,qa.jsx)("rect",{className:"hb-funnel-bar",x:r.x,y:r.y,width:r.w,height:n.barH,rx:4,fill:"var(--hb-accent)",children:(0,qa.jsxs)("title",{children:[r.label,": ",r.valueText]})}),(0,qa.jsx)("text",{className:r.inside?"hb-funnel-value hb-funnel-in":"hb-funnel-value hb-funnel-out",y:r.y+n.barH/2+4.5,x:r.inside?r.x+r.w/2:r.x+r.w+6,textAnchor:r.inside?"middle":"start",fill:r.inside?"var(--hb-on-accent)":"var(--hb-ink)",children:r.valueText}),(0,qa.jsx)("text",{className:"hb-chart-axis hb-funnel-conv",x:n.convX,y:r.y+n.barH/2+4,textAnchor:"end",children:r.conv===null?"":`${r.conv}%`})]},a))})})}var Vn=S(C(),1);function sN({spec:e}){let t=cn(e,a=>{let o=QT(e,a),i=e.series[0]?.unit??e.unit;return{...o,n:o.items.length,locate:(l,s)=>s<o.top-14||s>o.H||l<o.left||l>o.right?null:Math.min(o.items.length-1,Math.max(0,Math.floor((l-o.left)/o.slot))),tip:l=>{let s=o.items[l];return s?{x:s.x,y:s.barTop,title:s.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:R(s.v,i)}],note:`${Math.round(s.share*100)}% of the total \xB7 ${Math.round(s.cum*100)}% cumulative`}:null}}}),n=t.m,r=n.items.map(a=>`${a.x},${a.cumY}`).join(" ");return(0,Vn.jsx)(un,{spec:e,fallback:"Pareto",frame:t,height:n.H,label:`${e.title??"Pareto"}: ${n.items.map(a=>`${a.label} ${a.valueLabel}`).join(", ")}; the first ${n.items.length?n.items.findIndex(a=>a.cum>=.8)+1:0} make 80%`,children:(0,Vn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(a=>(0,Vn.jsxs)("g",{children:[(0,Vn.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(a),y2:n.yAt(a),className:"hb-chart-rule"}),(0,Vn.jsx)("text",{x:n.left-gt,y:n.yAt(a)+4,textAnchor:"end",className:"hb-chart-tick",children:R(a,e.unit)})]},a)),n.cumTicks.map(a=>(0,Vn.jsx)("text",{x:n.right+gt,y:n.cumAt(a)+4,className:"hb-chart-tick",children:`${Math.round(a*100)}%`},a)),n.items.map((a,o)=>(0,Vn.jsxs)("g",{opacity:hr(t.hover,o),children:[(0,Vn.jsx)("rect",{className:"hb-pareto-bar",x:a.x-a.w/2,y:a.barTop,width:a.w,height:Math.max(n.base-a.barTop,0),rx:3,fill:"var(--hb-accent)",children:(0,Vn.jsx)("title",{children:`${a.label}: ${a.valueLabel} \xB7 ${Math.round(a.cum*100)}% cumulative`})}),(0,Vn.jsx)("text",{className:"hb-chart-value",x:a.x,y:a.barTop-5,textAnchor:"middle",children:a.valueLabel}),a.shown&&(0,Vn.jsx)("text",{className:"hb-chart-axis",x:a.x,y:n.base+17,textAnchor:"middle",children:a.text})]},o)),(0,Vn.jsx)("polyline",{className:"hb-pareto-cum",points:r,fill:"none",stroke:"var(--hb-ink-2)",strokeWidth:2,strokeLinejoin:"round"}),n.items.map((a,o)=>(0,Vn.jsx)("circle",{className:"hb-pareto-dot",cx:a.x,cy:a.cumY,r:3.5,fill:"var(--hb-surface)",stroke:"var(--hb-ink-2)",strokeWidth:2},o))]})})}var pr=S(C(),1),ku=e=>e===0?"var(--hb-accent)":Ae(e);function cN({spec:e}){let t=e.series.slice(0,3),n=cn(e,a=>{let o=ZT(e,a);return{...o,n:o.axes.length,locate:(i,l)=>{if(Math.hypot(i-o.cx,l-o.cy)>o.R+90)return null;let s=0,c=1/0;return o.axes.forEach((u,d)=>{let h=Math.abs(Math.atan2(l-o.cy,i-o.cx)-Math.atan2(u.y-o.cy,u.x-o.cx));h>Math.PI&&(h=2*Math.PI-h),h<c&&([s,c]=[d,h])}),s},tip:i=>{let l=o.axes[i];if(!l)return null;let s=Math.max(...t.map(d=>typeof d.data[i]=="number"?d.data[i]:0),0),[c,u]=o.at(i,o.R*Math.min(1,s/o.niceMax));return{x:c,y:u,title:l.label,rows:t.map((d,h)=>({colour:ku(h),name:ln(t,h),value:typeof d.data[i]=="number"?R(d.data[i],d.unit??e.unit):"\u2013"}))}}}}),r=n.m;return(0,pr.jsx)(un,{spec:e,fallback:"Radar",frame:n,height:r.H,label:`${e.title??"Radar"} across ${e.x.join(", ")}`,legend:t.length>1?(0,pr.jsx)("div",{className:"hb-legend",children:t.map((a,o)=>(0,pr.jsxs)("span",{className:"hb-legend-item",children:[(0,pr.jsx)("i",{className:"hb-legend-dot",style:{background:ku(o)}}),ln(t,o)]},o))}):void 0,children:(0,pr.jsxs)("g",{"aria-hidden":"true",children:[r.rings.map(a=>(0,pr.jsx)("polygon",{fill:"none",className:"hb-chart-rule",strokeWidth:1,points:r.axes.map((o,i)=>r.at(i,r.R*a.f).join(",")).join(" ")},a.f)),r.axes.map(a=>(0,pr.jsx)("line",{x1:r.cx,y1:r.cy,x2:a.x,y2:a.y,className:"hb-chart-rule",strokeWidth:1},a.i)),r.rings.map(a=>(0,pr.jsx)("text",{x:r.cx+4,y:r.cy-r.R*a.f-3,className:"hb-chart-tick hb-chart-halo",children:a.label},a.f)),r.polys.map((a,o)=>(0,pr.jsxs)("g",{children:[(0,pr.jsx)("polygon",{className:"hb-radar-area",points:a.points.map(i=>i.join(",")).join(" "),fill:ku(o),fillOpacity:.18,stroke:ku(o),strokeWidth:2,strokeLinejoin:"round"}),a.points.map((i,l)=>(0,pr.jsx)("circle",{cx:i[0],cy:i[1],r:3.5,fill:ku(o),stroke:"var(--hb-surface)",strokeWidth:1.5,opacity:n.hover===null||n.hover===l?1:.55},l))]},o)),r.axes.map(a=>(0,pr.jsx)("text",{className:"hb-radar-name hb-chart-axis",x:a.lx,y:a.ly,textAnchor:a.anchor,style:n.hover===a.i?{fill:"var(--hb-ink)",fontWeight:600}:void 0,children:a.label},a.i))]})})}var hn=S(C(),1);function uN({spec:e}){let t=cn(e,o=>{let i=JT(e,o),l=e.series[0]?.unit??e.unit;return{...i,n:i.points.length,locate:(s,c)=>{if(c<i.top-10||c>i.H)return null;let u=-1,d=1/0;return i.points.forEach((h,p)=>{let f=Math.abs(h.x-s);f<d&&([u,d]=[p,f])}),u<0?null:u},tip:s=>{let c=i.points[s];return c?{x:c.x,y:c.y,title:String(e.x[c.i]),rows:[{colour:c.out?"var(--hb-bad)":"var(--hb-accent)",name:e.series[0]?.name??"Reading",value:R(c.v,l)}],note:c.out?`${c.out==="above"?"above the upper":"below the lower"} limit (${R(c.out==="above"?i.ucl:i.lcl,l)})`:`within the limits (mean ${R(i.mean,l)})`}:null}}}),n=t.m,r=e.x.length-1,a=o=>o===0&&r>0?"start":o===r&&r>0?"end":"middle";return(0,hn.jsx)(un,{spec:e,fallback:"Control chart",frame:t,height:n.H,label:`${e.title??"Control chart"}: mean ${R(n.mean,e.unit)}, ${n.outside} point${n.outside===1?"":"s"} outside the limits`,note:(0,hn.jsxs)("div",{className:"hb-chart-axis-note",children:["mean ",R(n.mean,e.unit)," \xB7 UCL ",R(n.ucl,e.unit)," \xB7 LCL ",R(n.lcl,e.unit),n.outside>0?` \xB7 ${n.outside} outside`:""]}),children:(0,hn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(o=>(0,hn.jsxs)("g",{children:[(0,hn.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(o),y2:n.yAt(o),className:"hb-chart-rule"}),(0,hn.jsx)("text",{x:n.left-gt,y:n.yAt(o)+4,textAnchor:"end",className:"hb-chart-tick",children:R(o,e.unit)})]},o)),(0,hn.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.uclY,y2:n.uclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,hn.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.lclY,y2:n.lclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,hn.jsx)("line",{className:"hb-control-mean",x1:n.left,x2:n.right,y1:n.meanY,y2:n.meanY,stroke:"var(--hb-ink-2)",strokeWidth:1.5}),n.limitLabels.map(o=>(0,hn.jsx)("text",{x:n.right+8,y:o.y+4,className:"hb-chart-tick",children:o.text},o.text)),(0,hn.jsx)("polyline",{className:"hb-control-line",points:n.points.map(o=>`${o.x},${o.y}`).join(" "),fill:"none",stroke:"var(--hb-accent)",strokeWidth:2,strokeLinejoin:"round"}),n.points.map((o,i)=>o.out?(0,hn.jsxs)("g",{opacity:hr(t.hover,i),children:[(0,hn.jsx)("circle",{className:"hb-control-ring",cx:o.x,cy:o.y,r:10,fill:"none",stroke:"var(--hb-bad)",strokeWidth:2}),(0,hn.jsx)("circle",{className:"hb-control-out",cx:o.x,cy:o.y,r:5.5,fill:"var(--hb-bad)",stroke:"var(--hb-surface)",strokeWidth:1.5})]},o.i):(0,hn.jsx)("circle",{className:"hb-control-dot",cx:o.x,cy:o.y,r:t.hover===i?5.5:3.5,fill:"var(--hb-accent)",stroke:"var(--hb-surface)",strokeWidth:1.5},o.i)),n.xLabels.map(o=>(0,hn.jsx)("text",{x:n.xAt(o),y:n.base+19,textAnchor:a(o),className:"hb-chart-axis",children:String(e.x[o])},o))]})})}var Wn=S(C(),1);function hN({spec:e}){let t=cn(e,i=>{let l=eN(e,i),s=e.series[0]?.unit??e.unit;return{...l,n:l.dots.length,locate:(c,u)=>{let d=-1,h=1/0,p=1/0;return l.dots.forEach((f,y)=>{let x=Math.hypot(f.cx-c,f.cy-u)-f.r;x<=0?f.r<=h&&([d,h,p]=[y,f.r,-1/0]):x<=10&&p!==-1/0&&x<p&&([d,p]=[y,x])}),d<0?null:d},tip:c=>{let u=l.dots[c];return u?{x:u.cx,y:u.cy-u.r,title:u.name??`Point ${u.i+1}`,rows:[...l.numericX?[{colour:"var(--hb-line-strong)",name:e.xLabel??"x",value:R(u.x)}]:[],{colour:"var(--hb-accent)",name:ln(e.series,0),value:R(u.y,s)},...u.size!==null?[{colour:"var(--hb-accent)",name:e.series[1]?ln(e.series,1):"Size",value:R(u.size,e.series[1]?.unit)}]:[]]}:null}}}),n=t.m,r=e.series[0]?.unit??e.unit,a=n.dots.map((i,l)=>l).sort((i,l)=>n.dots[l].r-n.dots[i].r||i-l),o=e.yLabel??e.series[0]?.name;return(0,Wn.jsx)(un,{spec:e,fallback:"Bubble",frame:t,height:n.H,label:`${e.title??"Bubble"}: ${n.dots.length} points${e.series[1]?`, bubble size is ${ln(e.series,1)}`:""}`,note:e.series[1]?(0,Wn.jsxs)("div",{className:"hb-chart-axis-note",children:["Bubble size = ",ln(e.series,1)]}):void 0,children:(0,Wn.jsxs)("g",{"aria-hidden":"true",children:[n.yTicks.map(i=>(0,Wn.jsxs)("g",{children:[(0,Wn.jsx)("line",{x1:n.left,x2:n.right,y1:i.y,y2:i.y,className:"hb-chart-rule"}),(0,Wn.jsx)("text",{x:n.left-gt,y:i.y+4,textAnchor:"end",className:"hb-chart-tick",children:i.text})]},i.v)),(0,Wn.jsx)("line",{x1:n.left,x2:n.right,y1:n.base,y2:n.base,className:"hb-chart-rule-strong"}),n.xTicks.map((i,l)=>(0,Wn.jsx)("text",{x:i.x,y:n.base+17,textAnchor:"middle",className:"hb-chart-axis",children:i.text},l)),o&&(0,Wn.jsx)("text",{x:n.left,y:n.top-8,className:"hb-chart-axis",children:o}),e.xLabel&&(0,Wn.jsx)("text",{x:n.right,y:n.H-2,textAnchor:"end",className:"hb-chart-axis",children:e.xLabel}),a.map(i=>{let l=n.dots[i];return(0,Wn.jsx)("circle",{className:"hb-bubble-dot",cx:l.cx,cy:l.cy,r:l.r,fill:"var(--hb-accent)",fillOpacity:.35,stroke:"var(--hb-accent)",strokeWidth:2,opacity:hr(t.hover,i),children:(0,Wn.jsx)("title",{children:`${l.name??`Point ${l.i+1}`}: ${R(l.y,r)}${l.size!==null?` \xB7 size ${R(l.size)}`:""}`})},l.i)}),n.dots.map(i=>{if(!i.showName||!i.name)return null;let l=i.cx+i.r+4+jt(i.name)<=n.W;return(0,Wn.jsx)("text",{className:"hb-bubble-name hb-chart-axis hb-chart-halo",x:l?i.cx+i.r+4:i.cx-i.r-4,y:i.cy+4,textAnchor:l?"start":"end",children:i.name},i.i)})]})})}var Nn=S(C(),1);function dN({spec:e}){let t=cn(e,a=>{let o=tN(e,a),i=e.series[0]?.unit??e.unit,l=(o.right-o.left)/Math.max(o.groups.length,1);return{...o,n:o.groups.length,locate:(s,c)=>c<o.top-8||c>o.H||s<o.left||s>o.right?null:Math.min(o.groups.length-1,Math.max(0,Math.floor((s-o.left)/l))),tip:s=>{let c=o.groups[s];return c?{x:c.x,y:o.yAt(c.max),title:c.label,note:`${c.n} value${c.n===1?"":"s"}`,rows:[{colour:"var(--hb-line-strong)",name:"Max",value:R(c.max,i)},{colour:"var(--hb-accent)",name:"Upper quartile",value:R(c.q3,i)},{colour:"var(--hb-accent)",name:"Median",value:R(c.med,i)},{colour:"var(--hb-accent)",name:"Lower quartile",value:R(c.q1,i)},{colour:"var(--hb-line-strong)",name:"Min",value:R(c.min,i)}]}:null}}}),n=t.m;if(!n.groups.length)return null;let r=n.groups.map(a=>a.med).sort((a,o)=>a-o);return(0,Nn.jsx)(un,{spec:e,fallback:"Box plot",frame:t,height:n.H,label:`${e.title??"Box plot"} across ${n.groups.length} group${n.groups.length===1?"":"s"}: ${n.groups.map(a=>`${a.label} median ${R(a.med,e.unit)}`).join(", ")}`,note:n.groups.length>1?(0,Nn.jsxs)("div",{className:"hb-chart-axis-note",children:["middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest (median of medians ",R((r[Math.floor((r.length-1)/2)]+r[Math.ceil((r.length-1)/2)])/2,e.unit),")"]}):(0,Nn.jsx)("div",{className:"hb-chart-axis-note",children:"middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest"}),children:(0,Nn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(a=>(0,Nn.jsxs)("g",{children:[(0,Nn.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(a),y2:n.yAt(a),className:"hb-chart-rule"}),(0,Nn.jsx)("text",{x:n.left-gt,y:n.yAt(a)+4,textAnchor:"end",className:"hb-chart-tick",children:R(a,e.unit)})]},a)),n.groups.map((a,o)=>(0,Nn.jsxs)("g",{opacity:hr(t.hover,o),children:[(0,Nn.jsx)("line",{className:"hb-box-whisker",x1:a.x,x2:a.x,y1:n.yAt(a.min),y2:n.yAt(a.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Nn.jsx)("line",{x1:a.x-a.w*.25,x2:a.x+a.w*.25,y1:n.yAt(a.max),y2:n.yAt(a.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Nn.jsx)("line",{x1:a.x-a.w*.25,x2:a.x+a.w*.25,y1:n.yAt(a.min),y2:n.yAt(a.min),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Nn.jsx)("rect",{className:"hb-box-box",x:a.x-a.w/2,y:n.yAt(a.q3),width:a.w,height:Math.max(2,n.yAt(a.q1)-n.yAt(a.q3)),rx:3,fill:"var(--hb-accent-soft)",stroke:"var(--hb-accent)",strokeWidth:2}),(0,Nn.jsx)("line",{className:"hb-box-median",x1:a.x-a.w/2,x2:a.x+a.w/2,y1:n.yAt(a.med),y2:n.yAt(a.med),stroke:"var(--hb-accent)",strokeWidth:3,strokeLinecap:"round"}),(0,Nn.jsx)("text",{className:"hb-chart-value hb-chart-halo",x:a.x+a.w/2+5,y:n.yAt(a.med)+4,children:R(a.med,e.unit)}),(0,Nn.jsx)("text",{className:"hb-chart-axis",x:a.x,y:n.base+19,textAnchor:"middle",children:a.label})]},o))]})})}var Zn=S(C(),1);function pN({spec:e}){let t=cn(e,r=>{let a=aN(e,r);return{...a,n:a.tiles.length,locate:(o,i)=>{let l=a.tiles.findIndex(s=>o>=s.x-1&&o<=s.x+s.w+1&&i>=s.y-1&&i<=s.y+s.h+1);return l<0?null:l},tip:o=>{let i=a.tiles[o];return i?{x:i.x+i.w/2,y:i.y+6,title:i.label,rows:[...a.heat&&i.changeText?[{colour:i.change!==null&&i.change<0?"var(--hb-bad)":"var(--hb-good)",name:"Change",value:i.changeText}]:[],...i.weightText?[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Size",value:i.weightText}]:[],{colour:"var(--hb-line-strong)",name:"Share",value:`${Math.round(i.share*1e3)/10}%`}],note:i.showLabel?void 0:"Too small to label on the map"}:null}}}),n=t.m;return n.tiles.length?(0,Zn.jsx)(un,{spec:e,fallback:n.heat?"Heatmap":"Treemap",frame:t,height:n.H,label:`${e.title??(n.heat?"Heatmap":"Treemap")}: ${n.tiles.length} parts${n.heat?", coloured by change":""}`,legend:n.heat?(0,Zn.jsxs)("div",{className:"hb-legend",children:[(0,Zn.jsxs)("span",{className:"hb-legend-item",children:[(0,Zn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-good)"}}),"Up"]}),(0,Zn.jsxs)("span",{className:"hb-legend-item",children:[(0,Zn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-bad)"}}),"Down"]})]}):void 0,note:n.heat?(0,Zn.jsxs)("div",{className:"hb-chart-axis-note",children:[e.sizeBy==="move"?"Tile size = size of the move":"Tile size = weight"," \xB7 deeper colour = bigger move"]}):void 0,children:(0,Zn.jsx)("g",{children:n.tiles.map((r,a)=>(0,Zn.jsxs)("g",{opacity:hr(t.hover,a),children:[(0,Zn.jsx)("rect",{className:"hb-treemap-tile",x:r.x,y:r.y,width:r.w,height:r.h,rx:3,fill:r.fill,stroke:t.hover===a?"var(--hb-ink)":"none",strokeWidth:2,children:(0,Zn.jsx)("title",{children:r.tip})}),r.showLabel&&(0,Zn.jsx)("text",{className:"hb-treemap-label",x:r.x+7,y:r.y+17,children:r.text}),r.showSecond&&(0,Zn.jsx)("text",{className:"hb-treemap-value",x:r.x+7,y:r.y+33,children:r.second})]},r.i))})}):null}var ki=S(G(),1);var et=S(C(),1),Su=168,wi=Su/2,vi=80,fN=52;function Tu(e,t){let n=e*2*Math.PI;return[+(wi+t*Math.sin(n)).toFixed(2),+(wi-t*Math.cos(n)).toFixed(2)]}function uB(e,t,n){let r=Math.min(t,e+.9999),a=r-e>.5?1:0,[o,i]=Tu(e,vi),[l,s]=Tu(r,vi);if(n===0)return`M${wi},${wi} L${o},${i} A${vi},${vi} 0 ${a} 1 ${l},${s} Z`;let[c,u]=Tu(r,n),[d,h]=Tu(e,n);return`M${o},${i} A${vi},${vi} 0 ${a} 1 ${l},${s} L${c},${u} A${n},${n} 0 ${a} 0 ${d},${h} Z`}function hB(e){return e.length<=15?e:`${e.slice(0,14)}\u2026`}function Kg(e,t){return e==="Other"?"var(--hb-muted)":Ae(t)}function bN({spec:e}){let[t,n]=(0,ki.useState)(null),[r,a]=(0,ki.useState)(null),[o,i]=(0,ki.useState)(null),l=(0,ki.useContext)(sn),s=(0,ki.useRef)(null),c=e.height??Su,u=c/Su,d=e.series[0].data,h=d.reduce((I,N)=>I+N,0),p=e.series[0].unit??e.unit,f=e.type==="donut",y=f?fN:0,x=[],b=0;for(let I of d)x.push({start:b,end:b+I/h}),b+=I/h;let g=p==="%",m=d.indexOf(Math.max(...d)),v=e.center&&(e.center.value||e.center.label)?{value:e.center.value,label:e.center.label}:g?{value:Kd(d[m]/h),label:String(e.x[m])}:{value:R(h,p),label:"Total"};function w(I){let N=String(e.x[I]);return[{colour:Kg(N,I),name:ln(e.series,0),value:R(d[I],p,{full:!0})}]}function k(I){n(I);let N=s.current,U=N?.parentElement;if(I===null||!N||!U)return a(null);let[j,Z]=Tu((x[I].start+x[I].end)/2,f?(vi+fN)/2:vi*.6),P=N.getBoundingClientRect(),Q=U.getBoundingClientRect();a({x:P.left-Q.left+j*u,y:P.top-Q.top+Z*u,title:String(e.x[I]),rows:w(I),note:g?void 0:zg(d,d[I]),key:String(e.x[I])})}function T(I){k(I),!l&&i({at:I,detail:{datum:String(e.x[I]),x:String(e.x[I]),chartTitle:e.title,kind:Vr[e.type],rows:w(I),note:g?void 0:zg(d,d[I]),source:e.source}})}let A=()=>{i(null),s.current?.focus()},E=I=>{(I!==null||!o)&&k(I)},M=I=>t!==null?t===I?1:.5:e.highlight!==void 0?e.highlight===I?1:.55:1,H=I=>N=>N.pointerType==="mouse"&&E(I);return(0,et.jsxs)(et.Fragment,{children:[(0,et.jsxs)("figure",{className:"hb-card hb-chart hb-pie",children:[(0,et.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!f&&(0,et.jsxs)("div",{className:"hb-chart-figure",children:[(0,et.jsx)("span",{className:"hb-chart-big",children:v.value}),(0,et.jsx)("span",{className:"hb-chart-at",children:v.label})]}),(0,et.jsxs)("div",{className:"hb-pie-body",children:[(0,et.jsxs)("svg",{ref:s,width:c,height:c,viewBox:`0 0 ${Su} ${Su}`,className:"hb-pie-svg",role:"img","aria-label":Ls(e),...qr(d.length,t,E,!1,()=>t!==null&&T(t)),children:[x.map((I,N)=>(0,et.jsx)("path",{d:uB(I.start,I.end,y),fill:Kg(String(e.x[N]),N),opacity:M(N),className:"hb-slice",onClick:()=>T(N),onPointerEnter:H(N),onPointerLeave:H(null)},N)),f&&(0,et.jsxs)("g",{textAnchor:"middle",pointerEvents:"none",children:[(0,et.jsx)("text",{x:wi,y:wi-2,className:"hb-pie-total",children:v.value}),(0,et.jsx)("text",{x:wi,y:wi+15,className:"hb-chart-axis",children:hB(v.label)})]})]}),(0,et.jsx)("table",{className:"hb-pie-legend",children:(0,et.jsx)("tbody",{children:d.map((I,N)=>(0,et.jsxs)("tr",{onClick:()=>T(N),onPointerEnter:H(N),onPointerLeave:H(null),style:{opacity:M(N)},children:[(0,et.jsx)("td",{className:"hb-pie-swatch",children:(0,et.jsx)("i",{style:{background:Kg(String(e.x[N]),N)}})}),(0,et.jsx)("td",{className:"hb-pie-name",children:e.x[N]}),!g&&(0,et.jsx)("td",{className:"hb-pie-value",children:R(I,p)}),(0,et.jsx)("td",{className:"hb-pie-share",children:Kd(I/h)})]},N))})}),(0,et.jsx)(cr,{tip:r})]}),e.caveat&&(0,et.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,et.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,et.jsx)(Wr,{detail:o.detail,onClose:A})]})}var Mr=S(G(),1);var xt=S(C(),1),dB=28;function gN({spec:e}){let t=(0,Mr.useRef)(null),n=(0,Mr.useRef)(null),r=Bt(t),[a,o]=(0,Mr.useState)(null),[i,l]=(0,Mr.useState)(null),s=(0,Mr.useContext)(sn),c=(0,Mr.useRef)(null),u=(0,Mr.useMemo)(()=>Vd(e,null),[e]),d=(0,Mr.useMemo)(()=>MT(e,r,u),[e,r,u]),h=(0,Mr.useMemo)(()=>a===null||!d.dots[a]?null:{...Ug(e,a,d),key:mN(d.dots[a])},[e,a,d]);function p(m){let v=f(m);v!==void 0&&o(v)}function f(m){let v=n.current?.getBoundingClientRect();if(!v||!v.width)return;let w=(m.clientX-v.left)/v.width*d.W,k=(m.clientY-v.top)/v.height*d.H,T=-1,A=dB;return d.dots.forEach((E,M)=>{let H=Math.hypot(E.cx-w,E.cy-k);H<=A&&([T,A]=[M,H])}),T<0?null:T}function y(m){let v=Ug(e,m,d);return{datum:v.title,x:mN(d.dots[m]),chartTitle:e.title,kind:Vr.scatter,rows:v.rows,note:`Point ${m+1} of ${d.dots.length}`,source:e.source}}let x=m=>m!==null&&!s&&l({at:m,detail:y(m)}),b=()=>{l(null),n.current?.focus()},g=m=>{(m!==null||!i)&&o(m)};return(0,xt.jsxs)(xt.Fragment,{children:[(0,xt.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,xt.jsx)("figcaption",{className:"hb-chart-head",children:(0,xt.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Scatter"})}),(0,xt.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,xt.jsxs)("svg",{ref:n,width:"100%",height:d.H,viewBox:`0 0 ${d.W} ${d.H}`,className:"hb-chart-svg",role:"img","aria-label":bB(e,d),...qr(d.dots.length,a,g,!1,()=>x(a)),onPointerDown:m=>{c.current={x:m.clientX,y:m.clientY},p(m)},onPointerMove:m=>(m.buttons||m.pointerType==="mouse")&&p(m),onPointerLeave:()=>g(null),onClick:m=>{let v=c.current;if(v&&Math.abs(m.clientX-v.x)+Math.abs(m.clientY-v.y)<8){let w=f(m)??null;w!==null&&(o(w),x(w))}},children:[(0,xt.jsx)(pB,{spec:e,layout:d}),d.dots.map((m,v)=>(0,xt.jsx)("circle",{cx:m.cx,cy:m.cy,r:"4",fill:Ae(m.series),opacity:a===null||a===v?1:.55,className:"hb-chart-dot",children:(0,xt.jsx)("title",{children:fB(e,m)})},`${m.series}-${v}`))]}),(0,xt.jsx)(cr,{tip:h})]}),e.series.length>1&&(0,xt.jsx)(hl,{series:e.series}),e.source&&(0,xt.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,xt.jsx)(Wr,{detail:i.detail,onClose:b})]})}function pB({spec:e,layout:t}){return(0,xt.jsxs)("g",{"aria-hidden":"true",children:[t.yTicks.map(n=>(0,xt.jsxs)("g",{children:[(0,xt.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,xt.jsx)("text",{x:t.left-gt,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:R(n,e.unit)})]},n)),(0,xt.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),t.xTicks.map(n=>(0,xt.jsx)("text",{x:t.xAt(n),y:t.H-8,textAnchor:"middle",className:"hb-chart-axis",children:R(n)},n))]})}function mN(e){return e.series===0?e.point.label:void 0}function fB(e,t){let n=pu(e.title),r=`${n.x??"x"} ${R(t.x)}, ${n.y??"y"} ${R(t.y)}`;return t.point.label?`${r}, ${t.point.label}`:r}function bB(e,t){let n=e.title??"Scatter",r=t.dots;if(!r.length)return`${n}: no points with two numbers`;let a=pu(e.title),o=l=>{let s=Math.min(...l),c=Math.max(...l);return s===c?R(s):`${R(s)} to ${R(c)}`},i=`${r.length} point${r.length===1?"":"s"}`;return`${n}: ${a.x??"x"} ${o(r.map(l=>l.x))}, ${a.y??"y"} ${o(r.map(l=>l.y))}, ${i}`}var ya=S(G(),1);var We=S(C(),1);function yN({spec:e}){let t=(0,ya.useRef)(null),n=(0,ya.useRef)(null),r=Bt(t),[a,o]=(0,ya.useState)(null),[i,l]=(0,ya.useState)(null),s=(0,ya.useContext)(sn),c=(0,ya.useRef)(null),u=(0,ya.useMemo)(()=>CT(e,r),[e,r]),d=a===null||!u.bars[a]?null:{...jg(e,a,u),key:String(e.x[a])},h=e.series[0]?.unit??e.unit,p=u.bars.length-1,f=a??(u.bars[p]?p:null),y=f===null?null:u.bars[f];function x(k){let T=b(k);T!==void 0&&o(T)}function b(k){let T=n.current?.getBoundingClientRect();if(!T||!T.width)return;let A=(k.clientX-T.left)/T.width*u.W,E=-1,M=u.slot/2;return u.bars.forEach((H,I)=>{if(H===null)return;let N=Math.abs(u.xAt(I)-A);N<=M&&([E,M]=[I,N])}),E<0?null:E}function g(k){let T=jg(e,k,u),A=u.bars[k]?.total?"Total":Vr.waterfall;return{datum:T.title,x:String(e.x[k]),chartTitle:e.title,kind:A,rows:T.rows,note:T.note,source:e.source}}let m=k=>{k===null||s||!u.bars[k]||l({at:k,detail:g(k)})},v=()=>{l(null),n.current?.focus()},w=k=>{(k!==null||!i)&&o(k)};return(0,We.jsxs)(We.Fragment,{children:[(0,We.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,We.jsx)("figcaption",{className:"hb-chart-head",children:(0,We.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Waterfall"})}),e.figure!==!1&&y!==null&&(0,We.jsxs)("div",{className:"hb-chart-figure",children:[(0,We.jsx)("span",{className:"hb-chart-big",children:R(y.to,h)}),(0,We.jsx)("span",{className:"hb-chart-at",children:e.x[f]})]}),(0,We.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,We.jsxs)("svg",{ref:n,width:"100%",height:u.H,viewBox:`0 0 ${u.W} ${u.H}`,className:"hb-chart-svg",role:"img","aria-label":xB(e,u),...qr(u.bars.length,a,w,!1,()=>m(a)),onPointerDown:k=>{c.current={x:k.clientX,y:k.clientY},x(k)},onPointerMove:k=>(k.buttons||k.pointerType==="mouse")&&x(k),onPointerLeave:()=>w(null),onClick:k=>{let T=c.current;if(T&&Math.abs(k.clientX-T.x)+Math.abs(k.clientY-T.y)<8){let A=b(k)??null;A!==null&&(o(A),m(A))}},children:[(0,We.jsx)(gB,{spec:e,layout:u}),(0,We.jsx)("g",{"aria-hidden":"true",children:u.bars.map((k,T)=>{let A=T?u.bars[T-1]:null;if(!k||!A)return null;let E=u.yAt(A.to);return(0,We.jsx)("line",{x1:u.xAt(T-1)+u.bar/2,x2:u.xAt(T)-u.bar/2,y1:E,y2:E,className:"hb-waterfall-link"},T)})}),u.bars.map((k,T)=>k===null?null:(0,We.jsx)("path",{d:mu(u.xAt(T)-u.bar/2,u.bar,u.yAt(k.from),u.yAt(k.to)),fill:mB(k),opacity:a===null||a===T?1:.55,className:"hb-chart-bar",children:(0,We.jsx)("title",{children:yB(k,String(e.x[T]),h)})},T)),u.valueLabels&&u.bars.map((k,T)=>k===null?null:(0,We.jsx)("text",{x:u.xAt(T),y:k.to>=k.from?u.yAt(k.to)-6:u.yAt(k.to)+14,textAnchor:"middle",className:"hb-chart-value",children:ap(k,h)},T)),(0,We.jsx)("g",{"aria-hidden":"true",children:u.labels.map((k,T)=>(0,We.jsx)("text",{x:u.xAt(T),y:u.H-7,textAnchor:"middle",className:"hb-chart-axis",children:k},T))})]}),(0,We.jsx)(cr,{tip:d})]}),e.source&&(0,We.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,We.jsx)(Wr,{detail:i.detail,onClose:v})]})}function mB(e){return e.total?Ae(0):e.to>=e.from?"var(--hb-good)":"var(--hb-warn)"}function gB({spec:e,layout:t}){return(0,We.jsxs)("g",{"aria-hidden":"true",children:[t.ticks.map(n=>(0,We.jsxs)("g",{children:[(0,We.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,We.jsx)("text",{x:t.left-gt,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:R(n,e.unit)})]},n)),(0,We.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(0),y2:t.yAt(0),className:"hb-chart-rule-strong"})]})}function yB(e,t,n){if(e.total)return`${t}, total ${R(e.to,n)}`;let r=e.to-e.from;return`${t}, ${r<0?"minus":"plus"} ${R(Math.abs(r),n)}, balance ${R(e.to,n)}`}function xB(e,t){let n=t.bars.filter(o=>o!==null),r=e.title??"Waterfall";if(!n.length)return`${r}: no point with a value`;let a=e.series[0]?.unit??e.unit;return`${r}: ${n.length} of ${e.x.length} bars, balance ${R(n[n.length-1].to,a)}`}var Vg=S(G(),1),Is=(0,Vg.createContext)(null),vo=(0,Vg.createContext)(null);var ie=S(C(),1),vB=60;function Us({spec:e,pointInfo:t}){let n=(0,dn.useContext)(vo),r=(0,dn.useMemo)(()=>n===null?e:{...e,height:n,roomy:!0},[e,n]);return(0,ie.jsx)(yu.Provider,{value:t,children:(0,ie.jsx)(wB,{spec:r})})}function wB({spec:e}){return e.type==="gauge"?(0,ie.jsx)(oN,{spec:e}):e.type==="bullet"?(0,ie.jsx)(iN,{spec:e}):e.type==="funnel"?(0,ie.jsx)(lN,{spec:e}):e.type==="pareto"?(0,ie.jsx)(sN,{spec:e}):e.type==="radar"?(0,ie.jsx)(cN,{spec:e}):e.type==="control"?(0,ie.jsx)(uN,{spec:e}):e.type==="bubble"?(0,ie.jsx)(hN,{spec:e}):e.type==="box"?(0,ie.jsx)(dN,{spec:e}):e.type==="treemap"?(0,ie.jsx)(pN,{spec:e}):e.type==="pie"||e.type==="donut"?(0,ie.jsx)(bN,{spec:e}):e.type==="scatter"?(0,ie.jsx)(gN,{spec:e}):e.type==="waterfall"?(0,ie.jsx)(yN,{spec:e}):al(e)==="hbar"?(0,ie.jsx)(VT,{spec:e}):(0,ie.jsx)(kB,{spec:e})}function kB({spec:e}){let t=(0,dn.useRef)(null),n=(0,dn.useRef)(null),r=Bt(t),[a,o]=(0,dn.useState)(null),[i,l]=(0,dn.useState)(null),s=(0,dn.useRef)(null),c=(0,dn.useContext)(sn),u=(0,dn.useId)().replace(/[^a-zA-Z0-9]/g,""),d=e.x.length,h=e.type==="stacked"||e.type==="area",p=(0,dn.useMemo)(()=>h?lT(e.series,d):null,[e,d,h]),f=(0,dn.useMemo)(()=>Vd(e,p),[e,p]),y=(0,dn.useMemo)(()=>NT(e,r,f),[e,r,f]),x=(0,dn.useMemo)(()=>a===null?null:{...Ig(e,a,y),key:String(e.x[a])},[e,a,y]);function b(E){let M=g(E);M!==null&&o(M)}function g(E){let M=n.current?.getBoundingClientRect();if(!M||!M.width)return null;let H=(E.clientX-M.left)/M.width*y.W,I=0;for(let N=1;N<d;N++)Math.abs(y.xAt(N)-H)<Math.abs(y.xAt(I)-H)&&(I=N);return I}function m(E){let M=Ig(e,E,y);return{datum:M.title,x:String(e.x[E]),chartTitle:e.title,kind:Vr[e.type],rows:M.rows,note:M.note,source:e.source}}let v=E=>E!==null&&!c&&l({at:E,detail:m(E)}),w=()=>{l(null),n.current?.focus()},k=E=>{(E!==null||!i)&&o(E)},T=e.type==="combo"||e.type==="bar"&&e.series.length>1||e.type==="line"&&e.series.length>1,A=e.type==="line"&&d>=vB;return(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsxs)("figure",{className:`hb-card hb-chart${A?" hb-chart-wide":""}`,children:[(0,ie.jsx)(TB,{spec:e,hover:a}),(0,ie.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,ie.jsxs)("svg",{ref:n,width:"100%",height:y.H,viewBox:`0 0 ${y.W} ${y.H}`,className:"hb-chart-svg",role:"img","aria-label":Ls(e),...qr(d,a,k,!1,()=>v(a)),onPointerDown:E=>{s.current={x:E.clientX,y:E.clientY},b(E)},onPointerMove:E=>(E.buttons||E.pointerType==="mouse")&&b(E),onPointerLeave:()=>k(null),onClick:E=>{let M=s.current;if(M&&Math.abs(E.clientX-M.x)+Math.abs(E.clientY-M.y)<8){let H=g(E);H!==null&&(o(H),v(H))}},children:[(0,ie.jsx)(NB,{spec:e,layout:y}),(0,ie.jsx)(AB,{spec:e,layout:y}),e.type==="range"&&y.ticks.length>0&&(0,ie.jsx)(Pg,{spec:e,layout:y}),e.type==="line"&&(0,ie.jsx)(IT,{spec:e,layout:y,gid:u,hover:a}),e.type==="bar"&&(0,ie.jsx)(jT,{spec:e,layout:y,hover:a}),e.type==="stacked"&&p&&(0,ie.jsx)(XT,{bands:p,layout:y,hover:a}),e.type==="area"&&p&&(0,ie.jsx)(qT,{bands:p,layout:y}),e.type==="combo"&&(0,ie.jsx)(YT,{spec:e,layout:y,hover:a}),e.type==="histogram"&&(0,ie.jsx)(FT,{spec:e,layout:y,hover:a}),e.type==="range"&&(0,ie.jsx)(PT,{spec:e,layout:y,hover:a}),(e.type==="area"||e.type==="combo")&&a!==null&&(0,ie.jsx)(qg,{layout:y,at:a})]}),(0,ie.jsx)(cr,{tip:x})]}),T&&(0,ie.jsx)(hl,{series:e.series}),h&&e.series.length>1&&(0,ie.jsx)(hl,{series:e.series,at:a??Wg(e),unit:e.unit}),e.caveat&&(0,ie.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,ie.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,ie.jsx)(Wr,{detail:i.detail,onClose:w})]})}function Wg(e){let{last:t}=ll(e.series[0].data);return t<0?e.x.length-1:t}function xN(e){return e.type!=="bar"&&e.type!=="combo"?!1:!e.x.every(Ag)}function SB(e){let t=e.series[0].data;if(e.type==="histogram")return Math.max(Rg(t).tallest,0);if(!xN(e))return Wg(e);let n=Wg(e);return t.forEach((r,a)=>{let o=t[n]??null;r!==null&&(o===null||r>o)&&(n=a)}),n}function TB({spec:e,hover:t}){let n=e.type==="stacked"||e.type==="area",r=e.type==="line"?Mg(e.series[0].data):null,a=t??SB(e),o=e.series[0],i=n?e.unit:o.unit??e.unit,l=e.type==="histogram",s=e.type==="range"?o.span?.[a]??null:null,c=l?Rg(o.data):null,u=l?o.data[a]??null:s?s.now??bu(s.low,s.high,i):n?sT(e.series,a):o.data[a]??null,d=n?[]:e.series.slice(1),h=e.figure!==!1,p=[t!==null||l||s||xN(e)?String(e.x[a]):"",c?`${c.total} counted`:"",s&&s.now!==null&&s.low!==null&&s.high!==null?bu(s.low,s.high,i):""].filter(Boolean).join(" \xB7 ");return(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsxs)("figcaption",{className:"hb-chart-head",children:[(0,ie.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),r!==null&&h&&(0,ie.jsxs)("span",{className:`hb-chip ${r>=0?"hb-chip-good":"hb-chip-warn"}`,children:[r>=0?"\u25B2":"\u25BC"," ",Math.abs(r).toFixed(1),"%"]})]}),h&&(0,ie.jsxs)("div",{className:"hb-chart-figure",children:[(0,ie.jsx)("span",{className:"hb-chart-big",children:u===null?"\u2013":typeof u=="string"?u:R(u,i)}),(0,ie.jsxs)("span",{className:"hb-chart-at",children:[p,d.map((f,y)=>{let x=f.data[a]??null;return x===null?null:(0,ie.jsxs)("span",{className:"hb-chart-other",children:[f.name?`${f.name} `:"",R(x,f.unit??e.unit)]},y)})]})]})]})}function NB({spec:e,layout:t}){let n=e.x.length-1,r=a=>t.slotted?"middle":a===0&&n>0?"start":a===n&&n>0?"end":"middle";return(0,ie.jsx)("g",{children:t.xLabels.map(a=>(0,ie.jsx)("text",{x:t.xAt(a),y:t.base+19,textAnchor:r(a),className:"hb-chart-axis",children:String(e.x[a])},a))})}function AB({spec:e,layout:t}){return(0,ie.jsxs)("g",{children:[e.yLabel&&(0,ie.jsx)("text",{x:t.left,y:t.top-6,className:"hb-chart-axis",children:e.yLabel}),e.xLabel&&(0,ie.jsx)("text",{x:t.left,y:t.H-2,className:"hb-chart-axis",children:e.xLabel})]})}var Mt=S(C(),1);function vN({title:e,inputs:t,outputs:n,chart:r}){let[a,o]=On({door:"identity",initial:()=>Object.fromEntries(t.map(c=>[c.id,c.value])),revive:c=>{if(!c||typeof c!="object"||Array.isArray(c))return null;let u=new Set(t.map(h=>h.id)),d={};for(let[h,p]of Object.entries(c))u.has(h)&&typeof p=="number"&&isFinite(p)&&(d[h]=p);return d},stored:c=>c}),i=(0,Zg.useMemo)(()=>new Map(t.map(c=>[c.id,a[c.id]??c.value])),[t,a]),l=(c,u)=>o({...a,[c]:u}),s=(0,Zg.useMemo)(()=>r?xT(r,i):null,[r,i]);return(0,Mt.jsxs)("div",{className:"hb-card hb-calc",children:[e&&(0,Mt.jsx)("div",{className:"hb-card-title",children:(0,Mt.jsx)(ce,{text:e})}),t.map(c=>(0,Mt.jsx)(Qg,{input:c,value:i.get(c.id)??c.value,onMove:u=>l(c.id,u)},c.id)),n.length>0&&(0,Mt.jsx)("div",{className:"hb-calc-results",children:n.map((c,u)=>(0,Mt.jsx)(MB,{output:c,values:i},u))}),s&&(0,Mt.jsx)(Us,{spec:s})]})}function Qg({input:e,value:t,onMove:n}){return(0,Mt.jsxs)("label",{className:"hb-calc-slider",children:[(0,Mt.jsxs)("span",{className:"hb-calc-head",children:[(0,Mt.jsx)("span",{className:"hb-calc-label",children:(0,Mt.jsx)(ce,{text:e.label})}),(0,Mt.jsx)("span",{className:"hb-calc-value",children:He(t,e.unit)})]}),(0,Mt.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:t,onChange:r=>n(Number(r.target.value))}),(0,Mt.jsxs)("span",{className:"hb-calc-ends",children:[(0,Mt.jsx)("span",{children:He(e.min,e.unit)}),(0,Mt.jsx)("span",{children:He(e.max,e.unit)})]})]})}function MB({output:e,values:t}){let n=ol(e.formula,t);return(0,Mt.jsxs)("div",{className:"hb-calc-result",children:[(0,Mt.jsx)("div",{className:"hb-calc-result-label",children:(0,Mt.jsx)(ce,{text:e.label})}),(0,Mt.jsx)("div",{className:"hb-calc-result-value","aria-live":"polite",children:n===null?"\u2013":He(n,e.unit)})]})}var CB=6,EB=6,zB=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function wN(e,t){let n=[];if((ne([e.inputs,e.sliders])??[]).forEach((u,d)=>{let h=t.at("inputs").at(d),p=Jg(u,h);if(p){if(n.some(f=>f.id===p.id)){h.drop(`input id "${p.id}" is used twice`);return}n.push(p)}}),!n.length)return t.drop("calculator has no usable input");let a=F(n,CB,t,"inputs"),o=a.map(u=>u.id),i=[];(ne([e.outputs,e.results])??[]).forEach((u,d)=>{let h=RB(u,o,t.at("outputs").at(d));h&&i.push(h)});let s=z([e.title],80),c=e.chart===void 0?void 0:yT(e.chart,o,t.at("chart"));return O({type:"calculator",title:s,inputs:a,outputs:F(i,EB,t,"outputs"),chart:c})}function Jg(e,t){if(!e||typeof e!="object")return t.drop("input is not an object");let n=z([e.id,e.name,e.key],24);if(!n||!zB.test(n)||bi(n))return t.drop(`input needs an id like "p" or "rate" (got ${JSON.stringify(n??null)})`);let r=z([e.label,e.title],40)??n,a=Y(e.value)??Y(e.default),o=Y(e.min)??0,i=Y(e.max)??BB(a);if(i<=o)return t.drop("input's max must be above its min");let l=OB(Y(e.step))??ey((i-o)/100),s=Math.min(i,Math.max(o,a??o));return O({id:n,label:r,min:o,max:i,step:l,value:s,unit:z([e.unit],12)})}function RB(e,t,n){if(!e||typeof e!="object")return n.drop("output is not an object");let r=z([e.label,e.title,e.name],40),a=z([e.formula,e.expr,e.value],300);if(!r||!a)return n.drop("output needs a label and a formula");try{let o=Xa(Ya(a)).filter(i=>!t.includes(i));o.length&&n.drop(`formula uses ${o.join(", ")}, which no input has; shows \u2013`)}catch(o){n.drop(`formula can't be read (${o.message}); shows \u2013`)}return O({label:r,formula:a,unit:z([e.unit],12)})}function BB(e){return e!==null&&e>0?e*2:100}function OB(e){return e!==null&&e>0?e:null}function ey(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return n<1.5?t:n<3.5?2*t:n<7.5?5*t:10*t}var iy=S(G(),1);var Cr=S(G(),1),js=S(C(),1),kN=(0,Cr.createContext)(null);function Ga({has:e,inline:t=!1,children:n}){let[r,a]=(0,Cr.useState)(null),o=(0,Cr.useCallback)((i,l)=>{a(s=>l!=null?{owner:i,peek:l}:s?.owner===i?null:s)},[]);return(0,js.jsxs)(kN.Provider,{value:t?null:o,children:[n,e&&!t&&(0,js.jsx)("div",{className:"hb-info-peeks",children:r&&(0,js.jsx)("div",{className:"hb-info-peek-at",children:r.peek},r.owner)})]})}function Er({peek:e}){let t=(0,Cr.useContext)(kN),n=(0,Cr.useId)();return(0,Cr.useLayoutEffect)(()=>{t?.(n,e)}),(0,Cr.useLayoutEffect)(()=>()=>t?.(n,null),[t,n]),e==null||t?null:(0,js.jsx)("div",{className:"hb-info-peek-at",children:e})}var ta=S(G(),1);var vt=S(G(),1);var cp=S(G(),1),LB=640,_B=`(max-width: ${LB}px)`;function SN(){return typeof window>"u"||typeof window.matchMedia!="function"?null:window.matchMedia(_B)}function DB(){return SN()?.matches===!0}function up(){let[e,t]=(0,cp.useState)(DB);return(0,cp.useEffect)(()=>{let n=SN();if(!n||typeof n.addEventListener!="function")return;let r=()=>t(n.matches===!0);return r(),n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[]),e}var ty=S(C(),1),TN=560,wo=(0,vt.createContext)(null),ny=(0,vt.createContext)(0);function HB(e,t){return e?"sheet":t>=TN?"panel":"peek"}function NN({boardRef:e,children:t}){let n=IB(e),r=n>=TN,a=up(),{detailSheet:o}=(0,vt.useContext)(se),l=HB(a&&o!==!1,n),[s,c]=(0,vt.useState)(null),u=(0,vt.useRef)(0),d=(0,vt.useCallback)(b=>{let g=++u.current;c(m=>m?.id===b.id?null:{...b,mode:l,opening:g})},[l]),h=(0,vt.useCallback)(()=>c(null),[]),p=(0,vt.useCallback)((b,g)=>{c(m=>m&&hp(m,b.id,b.anchor,g)&&!$B(m,b)?{...b,mode:m.mode,opening:m.opening}:m)},[]),f=(0,vt.useCallback)(b=>{c(g=>g&&g.id===b&&g.mode!=="peek"?{...g,mode:"peek"}:g)},[]);(0,vt.useLayoutEffect)(()=>{c(b=>b&&b.mode!==l?{...b,mode:l}:b)},[l]);let[,y]=(0,vt.useReducer)(b=>b+1,0);(0,vt.useLayoutEffect)(()=>{c(b=>b&&!b.anchor.isConnected?null:b)});let x=(0,vt.useMemo)(()=>({wide:r,open:s,toggle:d,close:h,update:p,showPeek:f,recheck:y}),[r,s,d,h,p,f]);return(0,ty.jsx)(wo.Provider,{value:x,children:(0,ty.jsx)(ny.Provider,{value:n,children:t})})}function hp(e,t,n,r){return e.anchor===n?!0:e.id===t&&!e.anchor.isConnected&&(r===void 0||r===e.anchor)}function $B(e,t){return e.id===t.id&&e.anchor===t.anchor&&e.title===t.title&&e.meta===t.meta&&JSON.stringify(e.act)===JSON.stringify(t.act)&&JSON.stringify(e.sum)===JSON.stringify(t.sum)&&(e.info===t.info||JSON.stringify(e.info)===JSON.stringify(t.info))}function IB(e){let[t,n]=(0,vt.useState)(0);return(0,vt.useLayoutEffect)(()=>{let r=e.current;if(!r)return;let a=()=>n(Math.round(r.getBoundingClientRect().width));if(a(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(a);return o.observe(r),()=>o.disconnect()},[e]),t}var pl=S(C(),1);function ry(e){return e==="Details"?e:`Details: ${e}`}function AN({title:e,expanded:t,onToggle:n,ref:r}){let a=i=>{i.stopPropagation(),n()},o=i=>{(i.key==="Enter"||i.key===" ")&&i.stopPropagation()};return(0,pl.jsx)("button",{ref:r,type:"button",className:"hb-info-mark","aria-expanded":t,"aria-label":ry(e),onClick:a,onKeyDown:o,children:(0,pl.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,pl.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,pl.jsx)("path",{d:"M12 11v5.5"}),(0,pl.jsx)("circle",{cx:"12",cy:"7.6",r:"0.7",fill:"currentColor"})]})})}var ea=S(G(),1);var bl=S(G(),1);var va=S(G(),1);var fl=S(G(),1);var Fe=S(C(),1),UB=4;function MN({block:e}){let t=It(),[n,r]=(0,fl.useState)(new Set),[a,o]=(0,fl.useState)(null);if(!t)return(0,Fe.jsxs)("div",{className:"hb-text",role:"note",children:[e.title?`${e.title} \u2014 `:"","Photos hidden"]});let i=e.images.map((c,u)=>({photo:c,i:u})).filter(({photo:c})=>!n.has(c.url));if(!i.length)return null;let l=c=>r(u=>new Set(u).add(c)),s=i.length>=UB;return(0,Fe.jsxs)("figure",{className:s?"hb-photos hb-photos-grid":"hb-photos",children:[e.title&&(0,Fe.jsx)("figcaption",{className:"hb-chart-title",children:e.title}),(0,Fe.jsx)(Ga,{has:i.some(({photo:c})=>c.info?.length),inline:s,children:(0,Fe.jsx)("div",{className:"hb-photo-strip",children:i.map(({photo:c,i:u})=>(0,Fe.jsx)(jB,{photo:c,grid:s,id:`images.${u}`,onOpen:()=>o(c),onFail:()=>l(c.url)},c.url))})}),a&&(0,Fe.jsx)(ay,{photo:a,onClose:()=>o(null)})]})}function jB({photo:e,grid:t,id:n,onOpen:r,onFail:a}){let o=ct({info:e.info,title:e.infoTitle??e.caption??"Photo",id:n}),{externalResources:i}=(0,fl.useContext)(se),l=i?(0,Fe.jsx)("a",{className:"hb-photo-download",href:e.url,download:e.caption||"photo","aria-label":`Download ${e.caption??"photo"}`,onClick:d=>d.stopPropagation(),children:(0,Fe.jsx)("span",{"aria-hidden":"true",children:"\u2193"})}):null,s=(0,Fe.jsx)("img",{src:e.url,alt:e.caption??"",loading:"lazy",referrerPolicy:"no-referrer",onError:a}),c=(0,Fe.jsxs)(Fe.Fragment,{children:[e.caption&&(0,Fe.jsx)("span",{className:"hb-photo-caption",children:e.caption}),e.source&&(0,Fe.jsx)("span",{className:"hb-photo-source",children:e.source})]}),u=t?(0,Fe.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,Fe.jsx)("button",{type:"button",className:"hb-photo-open",onClick:r,"aria-label":e.caption??"Open photo",children:s}),(0,Fe.jsxs)("div",{className:"hb-photo-text",children:[(0,Fe.jsx)("button",{type:"button",className:"hb-photo-label",onClick:r,children:c}),l]}),o.mark]}):(0,Fe.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,Fe.jsxs)("button",{type:"button",className:"hb-photo-open",onClick:r,"aria-label":e.caption??"Open photo",children:[s,(e.caption||e.source)&&(0,Fe.jsx)("span",{className:"hb-photo-text",children:c})]}),l,o.mark]});return o.has?(0,Fe.jsxs)(Fe.Fragment,{children:[u,(0,Fe.jsx)(Er,{peek:o.peek})]}):u}function ay({photo:e,onClose:t}){return(0,fl.useEffect)(()=>{let n=Gr(),r=a=>{a.key!=="Escape"||!Ln(n)||(a.stopImmediatePropagation(),t())};return window.addEventListener("keydown",r),()=>{window.removeEventListener("keydown",r),Kr(n)}},[t]),(0,Fe.jsxs)("div",{className:"hb-photo-overlay",role:"dialog","aria-label":e.caption??"Photo",onClick:t,children:[(0,Fe.jsx)("img",{src:e.url,alt:e.caption??"",referrerPolicy:"no-referrer"}),(e.caption||e.source)&&(0,Fe.jsxs)("div",{className:"hb-photo-overlay-text",children:[e.caption,e.source&&(0,Fe.jsxs)("span",{children:[" \xB7 ",e.source]})]})]})}var xa=S(C(),1);function CN({photos:e,compact:t}){let[n,r]=(0,va.useState)(new Set),[a,o]=(0,va.useState)(null),[i,l]=(0,va.useState)(!1),s=(0,va.useRef)(null),c=(0,va.useRef)(null),u=(0,va.useCallback)(()=>o(null),[]);(0,va.useLayoutEffect)(()=>{let v=c.current;c.current=null,v!==null&&s.current?.querySelectorAll(".hb-collage-tile")[v]?.focus()},[i]);let d=e.filter(v=>!n.has(v.url));if(!d.length)return null;let h=t?2:3,p=d.slice(0,h),f=d.length-p.length,y=v=>r(w=>new Set(w).add(v)),x=()=>{c.current=h-1,l(!0)},b=(v,w=0)=>(0,xa.jsxs)("button",{type:"button",className:"hb-collage-tile",...w?{onClick:x,"aria-label":`Show all ${d.length} photos`,"aria-expanded":!1}:{onClick:()=>o(v),"aria-label":v.caption??"Open photo"},children:[(0,xa.jsx)("img",{src:v.url,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>y(v.url)}),w>0?(0,xa.jsxs)("span",{className:"hb-collage-more","aria-hidden":"true",children:["+",w]}):(v.caption||v.source)&&(0,xa.jsxs)("span",{className:"hb-collage-text","aria-hidden":"true",children:[v.caption&&(0,xa.jsx)("span",{className:"hb-collage-caption",children:v.caption}),v.source&&(0,xa.jsx)("span",{className:"hb-collage-source",children:v.source})]})]},v.url),g=i&&f>0,m=g?["hb-collage","hb-collage-all"]:["hb-collage",`hb-collage-${p.length}`];return t&&m.push("hb-collage-compact"),(0,xa.jsxs)("div",{ref:s,className:m.join(" "),children:[g?d.map(v=>b(v)):p.map((v,w)=>b(v,w===p.length-1?f:0)),g&&(0,xa.jsx)("button",{type:"button",className:"hb-collage-fewer","aria-expanded":!0,onClick:()=>{c.current=h-1,l(!1)},children:"Fewer photos"}),a&&(0,xa.jsx)(ay,{photo:a,onClose:u})]})}var ko=S(C(),1);function EN({title:e,meta:t,onClose:n,titleId:r,titleRef:a}){return(0,ko.jsxs)("div",{className:"hb-info-head",children:[(0,ko.jsxs)("div",{className:"hb-info-heading",children:[(0,ko.jsx)("div",{className:"hb-info-title",id:r,ref:a,...a?{tabIndex:-1}:{},children:e}),t&&(0,ko.jsx)("div",{className:"hb-info-meta",children:t})]}),(0,ko.jsx)("button",{type:"button",className:"hb-info-close","aria-label":"Close details",onClick:n,children:(0,ko.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ko.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})})]})}var ft=S(C(),1);function Xs({title:e,meta:t,info:n,compact:r,onClose:a,titleId:o,titleRef:i,act:l,lead:s}){let c=(0,bl.useContext)(mi),u=(0,bl.useContext)(Fa),{collage:d,captions:h,facts:p,factsAt:f,body:y,actions:x}=(0,bl.useMemo)(()=>BT(n,u),[n,u]),b=c?c([...y,...x]):[],g=f??y.length,m=XB(l,n);return(0,ft.jsxs)(ft.Fragment,{children:[(0,ft.jsx)(EN,{title:e,meta:t,onClose:a,titleId:o,titleRef:i}),(0,ft.jsx)("div",{className:r?"hb-info-body hb-info-compact":"hb-info-body",children:(0,ft.jsx)(_s,{children:(0,ft.jsxs)(lp,{children:[s,d&&(0,ft.jsx)(CN,{photos:d,compact:r}),h&&(0,ft.jsx)("p",{className:"hb-info-captions",children:h.join(" \xB7 ")}),b.slice(0,g),p&&(0,ft.jsx)(FB,{facts:p}),b.slice(g,y.length),x.length>0&&(0,ft.jsx)("div",{className:"hb-info-actions",children:b.slice(y.length)})]})})}),m&&(0,ft.jsx)(YB,{act:m,onDone:a})]})}function zN(e){return e.trim().replace(/\s+/g," ").toLowerCase()}function XB(e,t){if(!e)return;let n=new Set,r=new Set;for(let i of t){let l=[];i.type==="button"&&(l=[i]),i.type==="actions"&&(l=i.items??[]);for(let s of l)s.run&&n.add(s.run),s.label&&r.add(zN(s.label))}let a=e.run!==void 0&&n.has(e.run),o=r.has(zN(e.label));if(!(a||o))return e}function YB({act:e,onDone:t}){let{send:n,fill:r}=(0,bl.useContext)(Se),{chatActions:a}=(0,bl.useContext)(se),o=()=>{e.run?n(e.run):e.ask&&r(e.ask),t()},i=e.run??e.ask;return(0,ft.jsx)("div",{className:"hb-info-foot",children:(0,ft.jsxs)("button",{type:"button",className:"hb-pill hb-pill-solid hb-info-act",disabled:!a,title:a?i:"No chat here.",onClick:a?o:void 0,children:[(0,ft.jsx)(Te,{name:e.run?"spark":"chat",size:15,stroke:2.2}),(0,ft.jsx)("span",{className:"hb-info-act-label",children:e.label})]})})}function FB({facts:e}){return(0,ft.jsx)("dl",{className:"hb-info-facts",children:e.map(([t,n],r)=>(0,ft.jsxs)("div",{className:"hb-info-fact",children:[(0,ft.jsx)("dt",{children:(0,ft.jsx)(ce,{text:t})}),(0,ft.jsx)("dd",{children:(0,ft.jsx)(ce,{text:n})})]},r))})}var Nu=S(C(),1),RN=14;function BN({title:e,meta:t,info:n,act:r,onClose:a}){let o=(0,ea.useRef)(null),i=(0,ea.useContext)(wo)?.open?.anchor,l=(0,ea.useRef)(i);l.current=i;let s=()=>{let u=o.current,d=l.current;if(!u||!d?.isConnected)return;let h=d.getBoundingClientRect(),p=u.getBoundingClientRect(),f=h.left+h.width/2-(p.left+u.clientLeft),y=RN,x=Math.max(p.width-RN,y);u.style.setProperty("--hb-info-notch-x",`${Math.round(Math.min(Math.max(f,y),x))}px`)};(0,ea.useLayoutEffect)(s),(0,ea.useEffect)(()=>{window.addEventListener("scroll",s,!0),window.addEventListener("resize",s);let u=typeof ResizeObserver>"u"||!o.current?null:new ResizeObserver(s);return u?.observe(o.current),()=>{window.removeEventListener("scroll",s,!0),window.removeEventListener("resize",s),u?.disconnect()}},[]);let c=(0,ea.useRef)(a);return c.current=a,(0,ea.useEffect)(()=>{let u=Gr(),d=h=>{if(h.key!=="Escape"||!Ln(u))return;let p=document.activeElement;p&&p!==document.body&&!p.closest(".hb-blocks")||(h.stopImmediatePropagation(),c.current())};return window.addEventListener("keydown",d),()=>{window.removeEventListener("keydown",d),Kr(u)}},[]),(0,ea.useEffect)(()=>{let u=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;o.current?.scrollIntoView?.({block:"nearest",behavior:u?"auto":"smooth"})},[]),(0,Nu.jsxs)("section",{ref:o,className:"hb-info-peek",role:"region","aria-label":ry(e),children:[(0,Nu.jsx)("span",{className:"hb-info-peek-notch","aria-hidden":"true"}),(0,Nu.jsx)(Xs,{title:e,meta:t,info:n,compact:!0,onClose:a,act:r})]})}var oy=S(C(),1),PB={ref:{current:null},expanded:!1},qB={has:!1,mark:null,peek:null,open:()=>{},opener:PB};function ct({info:e,title:t,meta:n,id:r,act:a,sum:o}){let i=(0,ta.useContext)(sn),l=(0,ta.useContext)(mi),s=(0,ta.useContext)(Pr),c=(0,ta.useContext)(wo),u=(0,ta.useRef)(null),d=`${s??""}#${r}`,h=g=>{let m={id:d,info:e??[],title:t,anchor:g};return n&&(m.meta=n),a&&(m.act=a),o&&(m.sum=o),m},p=(0,ta.useRef)(void 0);(0,ta.useLayoutEffect)(()=>{let g=u.current,m=p.current;p.current=g,!(i||!c||!l||!c.open||!hp(c.open,d,g,m))&&(!e?.length||!g?c.close():c.update(h(g),m))});let f=(0,ta.useRef)(c?.recheck);if(f.current=c?.recheck,(0,ta.useLayoutEffect)(()=>()=>f.current?.(),[]),!e?.length||i||!c||!l)return qB;let y=!!c.open&&hp(c.open,d,u.current,p.current),x=()=>{let g=u.current;g&&c.toggle(h(g))},b=()=>{c.close(),u.current?.focus({preventScroll:!0})};return{has:!0,mark:(0,oy.jsx)(AN,{ref:u,title:t,expanded:y,onToggle:x}),peek:y&&c.open?.mode==="peek"?(0,oy.jsx)(BN,{title:t,meta:n,info:e,act:a,onClose:b}):null,open:x,opener:{ref:u,expanded:y}}}var Oe=S(C(),1),dp=e=>{let[t,n,r]=e.split("-").map(Number);return new Date(t,n-1,r)},ly=(e,t)=>e.toDateString()===t.toDateString();function GB(e,t){let n=dp(e);if(ly(n,t))return"Today";let r=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);if(ly(n,r))return"Tomorrow";let a=(n.getTime()-new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime())/864e5;return a>0&&a<7?n.toLocaleDateString("en-GB",{weekday:"long"}):`${n.toLocaleDateString("en-GB",{weekday:"short"})} ${n.getDate()} `+n.toLocaleDateString("en-GB",{month:"short"})}function KB(e,t,n){if(!ly(dp(t),n))return e[0];let r=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`;return e.find(a=>(a.end??a.start)>r)??e.at(-1)}function VB({event:e,id:t}){let n=e.end?`${e.start}\u2013${e.end}`:e.start,r=ct({info:e.info,title:e.infoTitle??e.title,meta:e.place?`${n} \xB7 ${e.place}`:n,id:t});return r.has?(0,Oe.jsxs)(Oe.Fragment,{children:[(0,Oe.jsxs)("li",{title:e.place,className:"hb-cal-event-open",onClick:r.open,children:[(0,Oe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,Oe.jsx)("span",{className:"hb-cal-event-title",children:e.title}),r.mark]}),(0,Oe.jsx)(Er,{peek:r.peek})]}):(0,Oe.jsxs)("li",{title:e.place,children:[(0,Oe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,Oe.jsx)("span",{className:"hb-cal-event-title",children:e.title})]})}function ON({date:e,title:t,events:n,week:r,ask:a}){let{fill:o}=(0,iy.useContext)(Se),{chatActions:i}=(0,iy.useContext)(se),l=new Date,s=dp(e),c=KB(n,e,l);return(0,Oe.jsx)("div",{className:"hb-card hb-cal",children:(0,Oe.jsxs)(Ga,{has:n.some(u=>u.info?.length),children:[(0,Oe.jsxs)("div",{className:"hb-cal-date",children:[(0,Oe.jsx)("span",{className:"hb-cal-weekday",children:s.toLocaleDateString("en-GB",{weekday:"long"})}),(0,Oe.jsx)("span",{className:"hb-cal-day",children:s.getDate()}),(0,Oe.jsx)("span",{className:"hb-cal-month",children:s.toLocaleDateString("en-GB",{month:"long",year:"numeric"})})]}),(0,Oe.jsxs)("div",{className:"hb-cal-mid",children:[(0,Oe.jsxs)("div",{className:"hb-cal-next-row",children:[t&&(0,Oe.jsx)("span",{className:"hb-cal-title",children:t}),c&&(0,Oe.jsxs)("span",{className:"hb-cal-next",children:[(0,Oe.jsx)("span",{className:"hb-cal-next-when",children:GB(e,l)}),(0,Oe.jsx)("span",{className:"hb-cal-next-time",children:c.end?`${c.start}\u2013${c.end}`:c.start}),(0,Oe.jsx)("span",{className:"hb-cal-next-title",children:c.title})]}),a&&(0,Oe.jsxs)("button",{type:"button",className:"hb-cal-ask",disabled:!i,onClick:i?()=>o(a):void 0,children:[(0,Oe.jsx)(Te,{name:"spark",size:14})," Ask about it"]})]}),n.length?(0,Oe.jsx)("ul",{className:"hb-cal-events",children:n.map((u,d)=>(0,Oe.jsx)(VB,{event:u,id:`events.${d}`},d))}):(0,Oe.jsx)("div",{className:"hb-cal-empty",children:"Nothing planned"})]}),r.length>0&&(0,Oe.jsx)("ul",{className:"hb-cal-week","aria-label":"This week",children:r.map(u=>{let d=dp(u.date),h=[u.date===e?"is-selected":"",u.count>0?"has-events":""].filter(Boolean).join(" ");return(0,Oe.jsxs)("li",{className:h,"aria-label":`${d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric"})}: ${u.count} events`,children:[(0,Oe.jsx)("span",{children:d.toLocaleDateString("en-GB",{weekday:"narrow"})}),(0,Oe.jsx)("b",{children:d.getDate()}),(0,Oe.jsx)("i",{"aria-hidden":"true"})]},u.date)})})]})})}var LN=new Set(["images","image","text","heading","table","chart","kpis","stat","list","link","button","actions","badge","callout","source","divider","row","section","calendar_add","person","quote","weather"]),pp=new Set(["row","section","grid","columns","tabs","heading","text","divider","badge","include"]);function sy(e){let{info:t,infoTitle:n}=e;return{...t&&{info:t},...n&&{infoTitle:n}}}var WB=6,ZB=12,QB=60,Au=0;function _N(){return Au>0}function cy(e,t){return typeof e=="string"&&LN.has(e)?!1:(t.drop(`left out of details: ${e}`),!0)}function DN(e,t,n){if(!Array.isArray(e)){t.drop("details must be a list of blocks");return}let r=[];Au++;try{e.forEach((a,o)=>{let i=t.at(o);a&&typeof a=="object"&&cy(a.type,i)||r.push(...n(a,i,0))})}finally{Au--}for(let a of r)a.type==="section"&&(a.collapsed=!1);if(!r.length){t.drop("details have no block it can draw");return}return F(r,WB,t,"blocks")}function JB(e,t,n,r){if(e!=null){if(Au>0){t.drop("details inside details are left out");return}return DN(e,t,r)}}function bt(e,t,n,r){if(!e||typeof e!="object"||e.info===void 0||e.info===null)return{};let a=JB(e.info,t.at("info"),n,r);if(!a)return{};let o=L(e.info_title,QB);return o?{info:a,infoTitle:o}:{info:a}}function HN(e,t,n,r,a){if(e==null)return;if(Au>0){n.drop("details inside details are left out");return}if(typeof e!="object"||Array.isArray(e)){n.drop("point_info must map x labels to lists of blocks");return}let o=new Set(t.map(String)),i=[];for(let[s,c]of Object.entries(e)){let u=n.at(s);if(!o.has(s)){u.drop(`no such x label: ${s}`);continue}let d=DN(c,u,a);d&&i.push([s,d])}let l=F(i,ZB,n,"labels");return l.length?Object.fromEntries(l):void 0}var eO=/^\d{4}-\d{2}-\d{2}$/;function $N(e){let t=z([e],40);if(!t)return;let n=/(?:T|^)(\d{1,2}):(\d{2})/.exec(t);return n?`${n[1].padStart(2,"0")}:${n[2]}`:void 0}var IN=e=>{let t=z([e],40)?.slice(0,10);return t&&eO.test(t)?t:void 0};function UN(e,t,n,r){let a=IN(e.date??e.day);if(!a)return t.drop("calendar needs date as YYYY-MM-DD");let o=[];(ne([e.events,e.items])??[]).forEach((l,s)=>{let c=z([l?.title,l?.name],80),u=$N(l?.start??l?.time);if(!c||!u){t.at("events").at(s).drop("event needs a title and a start");return}o.push(O({title:c,start:u,end:$N(l?.end),place:z([l?.place,l?.location],60),...bt(l,t.at("events").at(s),n,r)}))});let i=[];return(ne([e.week])??[]).forEach(l=>{let s=IN(l?.date);s&&i.push({date:s,count:Math.max(0,Y(l?.count)??0)})}),O({type:"calendar",date:a,title:z([e.title],60),events:F(o.sort((l,s)=>l.start.localeCompare(s.start)),12,t,"events"),week:F(i,7,t,"week"),ask:z([e.ask],120)})}function jN(e){return null}var tO=/^(\d{4})-(\d{2})-(\d{2})$/,nO=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/,rO=160,aO=160,oO=600;function XN(e){if(typeof e!="string")return!1;let t=tO.exec(e)??nO.exec(e);if(!t)return!1;let[n,r,a,o=0,i=0]=t.slice(1).map(Number),l=new Date(Date.UTC(n,r-1,a,o,i));return l.getUTCFullYear()===n&&l.getUTCMonth()===r-1&&l.getUTCDate()===a&&o<24&&i<60}function YN(e,t){let n=Ye([e.title,e.name,e.summary],rO);if(!n)return t.drop("calendar_add needs a title");let r=z([e.start,e.starts,e.date],40);if(!XN(r))return t.drop("calendar_add start must be YYYY-MM-DD or YYYY-MM-DDTHH:MM, a real date");let a=z([e.end,e.ends],40);return a!==void 0&&!XN(a)?(t.at("end").drop("end must be YYYY-MM-DD or YYYY-MM-DDTHH:MM; left out"),a=void 0):a!==void 0&&iO(r,a)&&(t.at("end").drop("end is before start; left out"),a=void 0),O({type:"calendar_add",title:n,start:r,end:a,place:Ye([e.place,e.location],aO),note:Ye([e.note,e.description],oO)})}function iO(e,t){return e.length!==t.length?t.slice(0,10)<e.slice(0,10):t<e}var fp=S(G(),1);var So=S(C(),1);function lO(e){let t=e.trim().split(/\s+/).filter(Boolean),n=Array.from(t[0]??"")[0]??"",r=t.length>1?Array.from(t[t.length-1])[0]:"";return(n+r).toLocaleUpperCase()}function FN({name:e,role:t,image:n,url:r}){let{remoteImages:a,openOutside:o}=(0,fp.useContext)(Fa),[i,l]=(0,fp.useState)(!1);return(0,So.jsxs)("div",{className:"hb-person",children:[(0,So.jsx)("div",{className:"hb-person-photo","aria-hidden":"true",children:n&&a&&!i?(0,So.jsx)("img",{src:n,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(!0)}):lO(e)}),(0,So.jsxs)("div",{className:"hb-person-words",children:[(0,So.jsx)("div",{className:"hb-person-name",children:r&&o?(0,So.jsx)("a",{href:r,target:"_blank",rel:"noreferrer",children:e}):e}),t&&(0,So.jsx)("div",{className:"hb-person-role",children:t})]})]})}var sO=120,cO=160;function PN(e,t){let n=Ye([e.name],sO);return n?O({type:"person",name:n,role:z(Bd([e.role,e.subtitle]),cO),image:su(e.image??e.photo,t,"image"),url:su(e.url,t,"url")}):t.drop("person needs a name")}var qN=S(G(),1);var Qn=S(C(),1),bp=5;function uO(e){return`Rated ${Math.round(e*10)/10} of ${bp}`}function GN({text:e,source:t,author:n,rating:r,url:a}){let{openOutside:o}=(0,qN.useContext)(Fa),i=a&&o?(0,Qn.jsx)("a",{href:a,target:"_blank",rel:"noreferrer",children:t}):t;return(0,Qn.jsxs)("figure",{className:"hb-quote",children:[(0,Qn.jsx)("blockquote",{className:"hb-quote-text",children:`\u201C${e}\u201D`}),(0,Qn.jsxs)("figcaption",{className:"hb-quote-by",children:[r!==void 0&&(0,Qn.jsxs)("span",{className:"hb-quote-stars",role:"img","aria-label":uO(r),children:[(0,Qn.jsx)("span",{className:"hb-quote-stars-fill",style:{width:`${r/bp*100}%`},"aria-hidden":"true",children:"\u2605".repeat(bp)}),(0,Qn.jsx)("span",{"aria-hidden":"true",children:"\u2605".repeat(bp)})]}),(0,Qn.jsx)("span",{children:n?(0,Qn.jsxs)(Qn.Fragment,{children:["\u2014 ",n," \xB7 ",i]}):(0,Qn.jsxs)(Qn.Fragment,{children:["\u2014 ",i]})})]})]})}var hO=600,dO=120,pO=120;function KN(e,t){let n=Ye(Bd([e.text,e.quote]),hO);if(!n)return t.drop("quote needs text");let r=Ye([e.source],dO);if(!r)return t.drop("quote needs a source: the site or person it came from");let a=Y(e.rating)??void 0;return e.rating!=null&&(a===void 0||a<0||a>5)&&(t.at("rating").drop("rating is 0 to 5; left out"),a=void 0),O({type:"quote",text:n,source:r,author:z([e.author],pO),rating:a,url:su(e.url,t,"url")})}var Ka=S(C(),1),fO={info:"info",tip:"spark",warn:"alert"};function VN({tone:e,title:t,text:n}){return(0,Ka.jsxs)("div",{className:`hb-callout hb-callout-${e}`,children:[(0,Ka.jsx)("span",{className:"hb-callout-icon",children:(0,Ka.jsx)(Te,{name:fO[e],size:17,stroke:2.2})}),(0,Ka.jsxs)("div",{className:"hb-callout-body",children:[t&&(0,Ka.jsx)("div",{className:"hb-callout-title",children:(0,Ka.jsx)(ce,{text:t})}),(0,Ka.jsx)("div",{children:(0,Ka.jsx)(ce,{text:n})})]})]})}var uy=S(G(),1);var WN=S(G(),1),B=S(C(),1),mp={medical:{day:["#d9f4ee","#c4e2f4"],night:["#12403f","#183a5c"]},meeting:{day:["#e4e7ff","#ccd6ff"],night:["#23285e","#2e2f72"]},call:{day:["#dcebff","#cbe3ff"],night:["#173a63","#1c4f7a"]},birthday:{day:["#ffe2ea","#ffd6bd"],night:["#5a2236","#6b3426"]},celebration:{day:["#ffe6f1","#e8daff"],night:["#4f2347","#3a2a6b"]},travel:{day:["#d8edff","#ffe6cc"],night:["#173a63","#5b3a24"]},meal:{day:["#ffecd8","#ffd9c4"],night:["#5a3320","#5a2a2a"]},fitness:{day:["#e0f6e3","#cdeef0"],night:["#164a35","#154548"]},card:{day:["#ece6ff","#fbe1ea"],night:["#34296b","#5a2440"]},bill:{day:["#efe9ff","#e2ecff"],night:["#2f2a66","#23366b"]},insurance:{day:["#dff2eb","#e6ecff"],night:["#144636","#263a66"]},delivery:{day:["#fff0d6","#f4e1c8"],night:["#4f3a18","#4a3423"]},school:{day:["#fff4cc","#e0eeff"],night:["#4d4314","#1f3b63"]},show:{day:["#f3dcff","#ffd8e8"],night:["#4a2268","#5c2242"]},general:{day:["#eef0f6","#e5e0f5"],night:["#2a2d3e","#332c4a"]}};function ZN(e){let t=mp[e]??mp.general;return{"--ka":t.day[0],"--kb":t.day[1],"--kda":t.night[0],"--kdb":t.night[1]}}function QN({kind:e,size:t=120}){let n=(0,WN.useId)().replace(/[^a-zA-Z0-9]/g,""),r=a=>`url(#${n}${a})`;return(0,B.jsxs)("svg",{width:t,height:t,viewBox:"0 0 120 120","aria-hidden":"true",children:[(0,B.jsxs)("defs",{children:[(0,B.jsxs)("linearGradient",{id:`${n}a`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#ffffff"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#dfe3ee"})]}),(0,B.jsxs)("linearGradient",{id:`${n}teal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#5fd3c4"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#2a8fb0"})]}),(0,B.jsxs)("linearGradient",{id:`${n}metal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#f4f6fa"}),(0,B.jsx)("stop",{offset:".5",stopColor:"#b9c1cf"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#7f8898"})]}),(0,B.jsxs)("linearGradient",{id:`${n}navy`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#5a6ad8"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#2f3a8f"})]}),(0,B.jsxs)("linearGradient",{id:`${n}pink`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#ffb6c8"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#f07a9b"})]}),(0,B.jsxs)("linearGradient",{id:`${n}cream`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#fff6e6"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#f6dcb8"})]}),(0,B.jsxs)("linearGradient",{id:`${n}gold`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#ffe08a"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#f2a33a"})]}),(0,B.jsxs)("linearGradient",{id:`${n}sky`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#7cc4ff"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#3f7de0"})]}),(0,B.jsxs)("linearGradient",{id:`${n}violet`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#b7a3ff"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#6f5ae6"})]}),(0,B.jsxs)("linearGradient",{id:`${n}green`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#8be0a4"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#2fae86"})]}),(0,B.jsxs)("linearGradient",{id:`${n}kraft`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#e9c592"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#c08a52"})]}),(0,B.jsxs)("linearGradient",{id:`${n}coral`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,B.jsx)("stop",{offset:"0",stopColor:"#ffb08a"}),(0,B.jsx)("stop",{offset:"1",stopColor:"#f0636b"})]})]}),(0,B.jsx)("ellipse",{cx:"60",cy:"108",rx:"34",ry:"5",fill:"rgba(40,30,60,.12)"}),bO(e,r)]})}function bO(e,t){switch(e){case"medical":return(0,B.jsxs)("g",{children:[(0,B.jsx)("path",{d:"M36 18 C30 40 34 56 52 60 C70 56 74 40 68 18",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,B.jsx)("circle",{cx:"36",cy:"16",r:"5",fill:t("metal")}),(0,B.jsx)("circle",{cx:"68",cy:"16",r:"5",fill:t("metal")}),(0,B.jsx)("path",{d:"M52 60 C52 76 58 88 76 88",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,B.jsx)("circle",{cx:"84",cy:"86",r:"14",fill:t("metal")}),(0,B.jsx)("circle",{cx:"84",cy:"86",r:"8",fill:"#dfe6ef",stroke:"#9aa4b4",strokeWidth:"1.5"}),(0,B.jsx)("circle",{cx:"80",cy:"82",r:"2.5",fill:"#fff",opacity:".9"})]});case"meeting":return(0,B.jsxs)("g",{children:[(0,B.jsx)("rect",{x:"46",y:"22",width:"28",height:"16",rx:"6",fill:"none",stroke:"#3a4594",strokeWidth:"5"}),(0,B.jsx)("rect",{x:"20",y:"34",width:"80",height:"58",rx:"12",fill:t("navy")}),(0,B.jsx)("rect",{x:"20",y:"34",width:"80",height:"22",rx:"12",fill:"#6c7ce6",opacity:".55"}),(0,B.jsx)("rect",{x:"53",y:"52",width:"14",height:"12",rx:"3",fill:t("gold")}),(0,B.jsx)("path",{d:"M26 40 h68",stroke:"#fff",strokeOpacity:".35",strokeWidth:"2",strokeLinecap:"round"})]});case"call":return(0,B.jsxs)("g",{children:[(0,B.jsx)("rect",{x:"16",y:"36",width:"64",height:"48",rx:"12",fill:t("sky")}),(0,B.jsx)("path",{d:"M80 52 L104 38 V82 L80 68 Z",fill:"#2f63c4"}),(0,B.jsx)("circle",{cx:"34",cy:"50",r:"5",fill:"#fff",opacity:".85"}),(0,B.jsx)("path",{d:"M24 44 h22",stroke:"#fff",strokeOpacity:".4",strokeWidth:"2",strokeLinecap:"round"})]});case"birthday":return(0,B.jsxs)("g",{children:[(0,B.jsx)("rect",{x:"26",y:"66",width:"68",height:"30",rx:"8",fill:t("pink")}),(0,B.jsx)("path",{d:"M26 72 q8 8 17 0 t17 0 t17 0 t17 0",fill:"#fff4f7"}),(0,B.jsx)("rect",{x:"36",y:"44",width:"48",height:"24",rx:"7",fill:t("cream")}),(0,B.jsx)("path",{d:"M36 50 q6 6 12 0 t12 0 t12 0 t12 0",fill:"#fff"}),[48,60,72].map(n=>(0,B.jsxs)("g",{children:[(0,B.jsx)("rect",{x:n-2.5,y:"28",width:"5",height:"16",rx:"2",fill:n===60?"#7cc4ff":"#b7a3ff"}),(0,B.jsx)("path",{d:`M${n} 18 q4 5 0 9 q-4 -4 0 -9`,fill:t("gold")})]},n)),(0,B.jsxs)("g",{transform:"translate(96 32)",children:[[0,72,144,216,288].map(n=>(0,B.jsx)("ellipse",{cx:"0",cy:"-7",rx:"4.5",ry:"7",fill:"#ff8fb0",transform:`rotate(${n})`},n)),(0,B.jsx)("circle",{r:"4",fill:t("gold")})]})]});case"celebration":return(0,B.jsxs)("g",{children:[(0,B.jsx)("rect",{x:"24",y:"50",width:"72",height:"46",rx:"8",fill:t("violet")}),(0,B.jsx)("rect",{x:"20",y:"38",width:"80",height:"18",rx:"6",fill:"#9b86f5"}),(0,B.jsx)("rect",{x:"55",y:"38",width:"10",height:"58",fill:t("gold")}),(0,B.jsx)("path",{d:"M60 38 C44 18 30 30 46 38 Z M60 38 C76 18 90 30 74 38 Z",fill:t("gold")})]});case"travel":return(0,B.jsxs)("g",{children:[(0,B.jsx)("path",{d:"M20 86 a14 14 0 0 1 22 -12 a18 18 0 0 1 34 4 a12 12 0 0 1 4 24 H26 a12 12 0 0 1 -6 -16 z",fill:"#ffffff",opacity:".95"}),(0,B.jsxs)("g",{transform:"rotate(-18 60 46)",children:[(0,B.jsx)("path",{d:"M14 50 C40 44 80 44 104 48 C110 50 110 54 104 56 C80 60 40 60 14 54 Z",fill:t("sky")}),(0,B.jsx)("path",{d:"M54 50 L40 24 L50 24 L74 50 Z M54 56 L44 76 L54 76 L72 56 Z",fill:"#2f63c4"}),(0,B.jsx)("path",{d:"M18 50 L10 38 L18 38 L28 50 Z",fill:"#2f63c4"}),[66,74,82,90].map(n=>(0,B.jsx)("circle",{cx:n,cy:"50",r:"2",fill:"#fff"},n))]})]});case"meal":return(0,B.jsxs)("g",{children:[(0,B.jsx)("path",{d:"M28 50 h56 v26 a22 22 0 0 1 -22 22 h-12 a22 22 0 0 1 -22 -22 z",fill:t("coral")}),(0,B.jsx)("path",{d:"M84 56 a12 12 0 0 1 0 24",fill:"none",stroke:"#e5556a",strokeWidth:"6"}),(0,B.jsx)("ellipse",{cx:"56",cy:"50",rx:"28",ry:"5",fill:"#7a3b2a",opacity:".8"}),[44,56,68].map(n=>(0,B.jsx)("path",{d:`M${n} 40 q-6 -8 0 -14 q6 -6 0 -14`,fill:"none",stroke:"#c9b6d8",strokeWidth:"3",strokeLinecap:"round"},n))]});case"fitness":return(0,B.jsxs)("g",{transform:"rotate(-20 60 60)",children:[(0,B.jsx)("rect",{x:"34",y:"56",width:"52",height:"8",rx:"4",fill:t("metal")}),(0,B.jsx)("rect",{x:"18",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,B.jsx)("rect",{x:"86",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,B.jsx)("rect",{x:"10",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"}),(0,B.jsx)("rect",{x:"100",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"})]});case"card":return(0,B.jsxs)("g",{children:[(0,B.jsx)("path",{d:"M58 16 h36 v70 l-6 -4 l-6 4 l-6 -4 l-6 4 l-6 -4 l-6 4 z",fill:"#fff",stroke:"#e3dcf2"}),[30,40,50].map(n=>(0,B.jsx)("path",{d:`M64 ${n} h24`,stroke:"#c9c1e0",strokeWidth:"3",strokeLinecap:"round"},n)),(0,B.jsxs)("g",{transform:"rotate(-12 50 70)",children:[(0,B.jsx)("rect",{x:"12",y:"50",width:"78",height:"48",rx:"9",fill:t("violet")}),(0,B.jsx)("rect",{x:"12",y:"62",width:"78",height:"9",fill:"#4a3bb0",opacity:".7"}),(0,B.jsx)("rect",{x:"22",y:"78",width:"16",height:"11",rx:"2.5",fill:t("gold")}),(0,B.jsx)("path",{d:"M56 86 h24",stroke:"#fff",strokeOpacity:".7",strokeWidth:"3",strokeLinecap:"round"})]})]});case"bill":return(0,B.jsxs)("g",{children:[(0,B.jsx)("path",{d:"M30 14 h60 v84 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 z",fill:"#fff",stroke:"#dfe3f0"}),(0,B.jsx)("circle",{cx:"60",cy:"40",r:"15",fill:t("violet")}),(0,B.jsx)("path",{d:"M60 30 v20 M65 35.5 c0 -2.5 -2.2 -3.5 -5 -3.5 c-3 0 -5 1.5 -5 3.8 c0 5.7 10 2.7 10 8.4 c0 2.4 -2.2 3.8 -5 3.8 c-2.8 0 -5 -1.1 -5 -3.6",fill:"none",stroke:"#fff",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"}),[64,72,80].map((n,r)=>(0,B.jsx)("path",{d:`M40 ${n} h${r===2?22:40}`,stroke:"#cfd4e6",strokeWidth:"3",strokeLinecap:"round"},n))]});case"insurance":return(0,B.jsxs)("g",{children:[(0,B.jsx)("path",{d:"M60 14 L94 26 V54 C94 78 78 94 60 102 C42 94 26 78 26 54 V26 Z",fill:t("green")}),(0,B.jsx)("path",{d:"M60 22 L86 31 V54 C86 73 74 86 60 93 Z",fill:"#fff",opacity:".18"}),(0,B.jsx)("path",{d:"M44 58 L56 70 L78 46",fill:"none",stroke:"#fff",strokeWidth:"7",strokeLinecap:"round",strokeLinejoin:"round"})]});case"delivery":return(0,B.jsxs)("g",{children:[(0,B.jsx)("path",{d:"M60 18 L100 36 V82 L60 100 L20 82 V36 Z",fill:t("kraft")}),(0,B.jsx)("path",{d:"M20 36 L60 54 L100 36",fill:"none",stroke:"#a86f3a",strokeWidth:"2"}),(0,B.jsx)("path",{d:"M60 54 V100",stroke:"#a86f3a",strokeWidth:"2"}),(0,B.jsx)("path",{d:"M40 27 L80 45 V60 L72 56 V49 L33 31 Z",fill:"#f6e2bf"})]});case"school":return(0,B.jsxs)("g",{children:[(0,B.jsx)("path",{d:"M60 24 L108 44 L60 64 L12 44 Z",fill:t("navy")}),(0,B.jsx)("path",{d:"M32 54 V76 C32 84 88 84 88 76 V54 L60 66 Z",fill:"#3a4594"}),(0,B.jsx)("path",{d:"M100 47 V74",stroke:t("gold"),strokeWidth:"3"}),(0,B.jsx)("circle",{cx:"100",cy:"78",r:"5",fill:t("gold")})]});case"show":return(0,B.jsxs)("g",{transform:"rotate(-10 60 60)",children:[(0,B.jsx)("path",{d:"M14 36 h92 v14 a10 10 0 0 0 0 20 v14 h-92 v-14 a10 10 0 0 0 0 -20 z",fill:t("coral")}),(0,B.jsx)("path",{d:"M78 38 v44",stroke:"#fff",strokeOpacity:".7",strokeWidth:"2.5",strokeDasharray:"4 5"}),(0,B.jsx)("path",{d:"M30 52 h36 M30 64 h24",stroke:"#fff",strokeOpacity:".85",strokeWidth:"4",strokeLinecap:"round"}),(0,B.jsx)("path",{d:"M92 52 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1 z",fill:t("gold")})]});default:return(0,B.jsxs)("g",{children:[(0,B.jsx)("rect",{x:"22",y:"24",width:"76",height:"74",rx:"14",fill:"#fff",stroke:"#e1e4ef"}),(0,B.jsx)("path",{d:"M22 38 a14 14 0 0 1 14 -14 h48 a14 14 0 0 1 14 14 v8 h-76 z",fill:t("coral")}),(0,B.jsx)("rect",{x:"38",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),(0,B.jsx)("rect",{x:"76",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),[0,1,2].map(n=>[0,1,2,3].map(r=>(0,B.jsx)("rect",{x:34+r*14,y:56+n*12,width:"8",height:"6",rx:"2",fill:n===1&&r===2?"#f0636b":"#d8dceb"},`${n}${r}`)))]})}}var wt=S(C(),1),mO=e=>{let[t,n,r]=e.split("-").map(Number);return new Date(t,n-1,r)};function gO({item:e,compact:t,id:n}){let{fill:r}=(0,uy.useContext)(Se),{chatActions:a}=(0,uy.useContext)(se),o=ct({info:e.info,title:e.infoTitle??e.title,meta:e.time??e.amount,id:n}),i=mO(e.date),l=(0,wt.jsxs)("button",{type:"button",className:"hb-up-card",style:ZN(e.kind),disabled:!a,onClick:a?()=>r(e.ask??`Tell me about ${e.title}`):void 0,children:[(0,wt.jsxs)("span",{className:"hb-up-top",children:[(0,wt.jsxs)("span",{children:[(0,wt.jsxs)("span",{className:"hb-up-weekday",children:[i.toLocaleDateString("en-GB",{weekday:"short"}),e.source&&(0,wt.jsx)("span",{className:"hb-up-source",title:e.source==="mail"?"From mail":"From calendar",children:(0,wt.jsx)(Te,{name:e.source==="mail"?"mail":"cal",size:11,stroke:2.4})})]}),(0,wt.jsx)("span",{className:"hb-up-day",children:i.getDate()})]}),(0,wt.jsx)(QN,{kind:e.kind,size:t?36:56})]}),(0,wt.jsx)("span",{className:"hb-up-title",children:e.title}),e.state&&e.stateText&&(0,wt.jsx)("span",{className:`hb-up-state hb-up-state-${e.state}`,children:e.stateText}),(e.time||e.amount)&&(0,wt.jsx)("span",{className:"hb-up-meta",children:e.time??e.amount})]});return o.has?(0,wt.jsxs)(wt.Fragment,{children:[(0,wt.jsxs)("div",{className:"hb-up-cell",children:[l,o.mark]}),(0,wt.jsx)(Er,{peek:o.peek})]}):l}function JN({title:e,items:t,compact:n}){return(0,wt.jsxs)("div",{className:"hb-up",children:[e&&(0,wt.jsx)("div",{className:"hb-up-heading",children:e}),(0,wt.jsx)(Ga,{has:t.some(r=>r.info?.length),inline:n,children:(0,wt.jsx)("div",{className:n?"hb-up-row hb-up-compact":"hb-up-row",children:t.map((r,a)=>(0,wt.jsx)(gO,{item:r,compact:n,id:`items.${a}`},a))})})]})}var yO=["overdue","today","soon"],xO={flight:"travel",trip:"travel",train:"travel",appointment:"medical",dentist:"medical",doctor:"medical",order:"delivery",package:"delivery",parcel:"delivery",shopping:"delivery",payment:"bill",invoice:"bill",dinner:"meal",lunch:"meal",brunch:"meal",gym:"fitness",workout:"fitness",run:"fitness",wedding:"celebration",party:"celebration",concert:"show",event:"show",class:"school"};function vO(e){let t=z([e],30)?.toLowerCase()??"";return t in mp?t:xO[t]??"general"}function e4(e,t,n,r){let a=[];return(ne([e.items,e.events])??[]).forEach((o,i)=>{let l=z([o?.date],40)?.slice(0,10),s=z([o?.title,o?.name],80);if(!l||!/^\d{4}-\d{2}-\d{2}$/.test(l)||!s){t.at("items").at(i).drop("item needs a date and a title");return}let c=o?.source==="mail"||o?.source==="calendar"?o.source:void 0,u=yO.includes(o?.state)?o.state:void 0;a.push(O({date:l,title:s,kind:vO(o?.kind),time:z([o?.time],20),amount:ma([o?.amount],20),source:c,ask:z([o?.ask],160),state:u,stateText:u?z([o?.stateText],40):void 0,...bt(o,t.at("items").at(i),n,r)}))}),a.length?O({type:"upnext",title:z([e.title],60),items:F(a,12,t,"items"),compact:e.compact===!0?!0:void 0}):t.drop("upnext has no item with a date and a title")}var ml=S(C(),1),hy=e=>`${Math.round(e)}\xB0`;function t4({temp:e,place:t,condition:n,high:r,low:a}){let o=[r!==void 0?`High ${hy(r)}`:null,a!==void 0?`${hy(a)} tonight`:null].filter(Boolean).join(" \xB7 ");return(0,ml.jsxs)("div",{className:"hb-card hb-weather",children:[(0,ml.jsx)("span",{className:"hb-weather-temp",children:hy(e)}),(0,ml.jsxs)("span",{className:"hb-weather-text",children:[(0,ml.jsx)("span",{className:"hb-weather-where",children:n?`${n} in ${t}`:t}),o&&(0,ml.jsx)("span",{className:"hb-weather-range",children:o})]})]})}function n4(e,t){let n=Y(e.temp),r=z([e.place,e.city],80);return n===null||!r?(t.drop("weather needs a temp and a place"),null):O({type:"weather",temp:n,place:r,condition:z([e.condition,e.sky],40),high:Y(e.high)??void 0,low:Y(e.low)??void 0})}var na=S(G(),1);var p4=S(G(),1);var gp=S(G(),1);function r4(e,t,n){if(t<=0||n<=0)return 0;let r=Math.round(e/t);return Math.max(0,Math.min(n-1,r))}function dy(e,t,n){return t<=0?n:e/t}function a4(e,t){let n=Math.abs(e-t);return Math.max(0,1-2*n)}function wO(e){let t=String(e),n=t.indexOf(".");return n<0||t.includes("e")?0:Math.min(2,t.length-n-1)}function Mu(e,t,n){if(n<=0||t>=n)return e;if(t<=0)return 0;let r=1-t/n,a=e*(1-r*r*r),o=10**wO(e);return Math.round(a*o)/o}function o4(e,t){return t<=0||e<=0?0:Math.max(.02,e/t)}function i4(e){return e<=3}var py={width:320,height:190,left:30,right:290,top:44,bottom:146};function kO(e){let t=Math.min(...e),n=Math.max(...e);return t===0&&n===0?{low:0,high:1}:t===n?t>0?{low:0,high:t*2}:{low:t*2,high:0}:t>=0?{low:0,high:n}:n<=0?{low:t,high:0}:{low:t,high:n}}function l4(e){let{low:t,high:n}=kO(e),r=py,a=(r.right-r.left)/Math.max(1,e.length-1);return e.map((o,i)=>{let l=(o-t)/(n-t);return{x:r.left+i*a,y:r.bottom-l*(r.bottom-r.top)}})}function s4(e){let t=[0];for(let r=1;r<e.length;r++){let a=Math.hypot(e[r].x-e[r-1].x,e[r].y-e[r-1].y);t.push(t[r-1]+a)}let n=t[t.length-1];return n===0?t:t.map(r=>r/n)}function fy(e){let t=e.y-12;return t<16&&(t=e.y+20),e.x<70?{x:e.x-6,y:t,anchor:"start"}:e.x>250?{x:e.x+6,y:t,anchor:"end"}:{x:e.x,y:t,anchor:"middle"}}function c4(e,t){return t===void 0?!0:e[e.length-1].x-e[t].x>=80}function Ot(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function u4(e,t,n=800){let[r,a]=(0,gp.useState)(null);return(0,gp.useLayoutEffect)(()=>{if(!t||e===null||Ot())return;a(Mu(e,0,n));let o=performance.now(),i=0,l=s=>{let c=s-o;if(c>=n){a(null);return}a(Mu(e,c,n)),i=requestAnimationFrame(l)};return i=requestAnimationFrame(l),()=>{cancelAnimationFrame(i),a(null)}},[t,e,n]),r}var Yt=S(C(),1),SO=/\b(year|published|written|drafted|born|died|founded|built|opened|completed|since|first edition)\b/i;function f4(e){return typeof e.value!="number"||e.unit||!Number.isInteger(e.value)||e.value>2100?!1:e.value>=1800||e.value>=1e3&&SO.test(e.label??"")}var TO=/^[$₹€£¥]$/;function by(e,{full:t=!1}={}){if(e.value===null)return"no data";if(typeof e.value=="string")return e.value;if(f4(e))return String(e.value);let n=!t&&Math.abs(e.value)>=fu;if(n&&e.unit&&TO.test(e.unit))return R(e.value,e.unit);let r=Ua(e.value,e.unit);if(r!==null)return r;let a=n?R(e.value):Ut(e.value,{digits:Math.abs(e.value)>=1e3?0:1});return e.unit==="%"||e.unit?.startsWith("/")?`${a}${e.unit}`:e.unit?`${a} ${e.unit}`:a}function Ys({item:e,trendColour:t,mark:n,onTap:r}){let a=by(e),o=by(e,{full:!0}),i=_d(e.change,e.change_unit),l=typeof e.value=="string",s=e.value===null,c=(0,p4.useContext)(Is),u=null;typeof e.value=="number"&&!f4(e)&&(u=e.value);let d=u4(u,c===!0),h=null;d!==null&&(h=by({...e,value:d}));let p=["hb-kpi-value",l?"hb-kpi-value-text":"",s?"hb-kpi-value-empty":"",h!==null?"hb-kpi-value-counting":""].filter(Boolean).join(" ");return(0,Yt.jsxs)("div",{className:n?"hb-card hb-kpi hb-kpi-info":"hb-card hb-kpi",onClick:r,children:[(0,Yt.jsx)("div",{className:"hb-kpi-label",children:e.label}),(0,Yt.jsxs)("div",{className:p,title:o!==a?o:void 0,children:[h===null&&a,h!==null&&(0,Yt.jsx)("span",{className:"hb-kpi-settled",children:a}),h!==null&&(0,Yt.jsx)("span",{"aria-hidden":"true",children:h})]}),i&&(0,Yt.jsx)("div",{className:AO(e),children:i}),e.trend&&(0,Yt.jsx)(MO,{values:e.trend,colour:t}),n]})}function NO({item:e,trendColour:t,id:n}){let r=ct({info:e.info,title:e.infoTitle??e.label,id:n});return r.has?(0,Yt.jsxs)(Yt.Fragment,{children:[(0,Yt.jsx)(Ys,{item:e,trendColour:t,mark:r.mark,onTap:r.open}),(0,Yt.jsx)(Er,{peek:r.peek})]}):(0,Yt.jsx)(Ys,{item:e,trendColour:t})}function b4({items:e}){let t=e.filter(n=>n.trend).length>=2;return(0,Yt.jsx)(Ga,{has:e.some(n=>n.info?.length),children:(0,Yt.jsx)("div",{className:"hb-kpis",children:e.map((n,r)=>(0,Yt.jsx)(NO,{item:n,trendColour:t?Ae(r):void 0,id:`items.${r}`},r))})})}function AO(e){let t=e.change??0;return`hb-kpi-change ${t>0?"hb-kpi-up":t<0?"hb-kpi-down":"hb-kpi-flat"}${e.invert_tone?" hb-kpi-invert":""}`}var m4=120,my=28,h4=2;function MO({values:e,colour:t}){return(0,Yt.jsx)("svg",{className:"hb-kpi-spark",viewBox:`0 0 ${m4} ${my}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,Yt.jsx)("path",{d:CO(e),style:t?{stroke:t}:void 0})})}function CO(e){let t=e.filter(c=>c!==null);if(!t.length)return"";let n=Math.min(...t),r=Math.max(...t),a=my-2*h4,o=c=>r===n?my/2:h4+(1-(c-n)/(r-n))*a,i=c=>c/(e.length-1)*m4,l="",s=!1;return e.forEach((c,u)=>{if(c===null){s=!1;return}l+=`${s?"L":"M"}${d4(i(u))} ${d4(o(c))}`,s=!0}),l}function d4(e){return Math.round(e*10)/10}var gy=S(G(),1);var An=S(C(),1);function EO({item:e,index:t}){let{externalResources:n}=(0,gy.useContext)(se),r=e.url&&n?(0,An.jsx)("a",{href:e.url,target:"_blank",rel:"noreferrer",children:e.label}):(0,An.jsxs)("span",{children:[e.label,e.url&&!n?" (link unavailable)":""]});return(0,An.jsxs)("li",{className:"hb-source-row",children:[(0,An.jsx)("span",{className:"hb-source-n","aria-hidden":"true",children:t+1}),r,e.kind&&(0,An.jsx)("span",{className:`hb-source-kind hb-source-kind-${e.kind}`,children:e.kind}),e.accessed&&(0,An.jsxs)("span",{className:"hb-source-accessed",children:["accessed ",e.accessed]}),e.note&&(0,An.jsx)("span",{className:"hb-source-note",children:e.note})]})}function Fs({text:e,url:t,title:n,items:r}){let{externalResources:a}=(0,gy.useContext)(se);return r?.length?(0,An.jsxs)("div",{className:"hb-source hb-source-list",children:[n&&(0,An.jsx)("div",{className:"hb-source-head",children:n}),(0,An.jsx)("ol",{className:"hb-source-rows",children:r.map((o,i)=>(0,An.jsx)(EO,{item:o,index:i},`${o.label}-${i}`))})]}):e?t?a?(0,An.jsx)("div",{className:"hb-source",children:(0,An.jsx)("a",{href:t,target:"_blank",rel:"noreferrer",children:e})}):(0,An.jsxs)("div",{className:"hb-source",children:[e," (link unavailable)"]}):(0,An.jsx)("div",{className:"hb-source",children:e}):null}var R4=S(G(),1);var pn=S(G(),1);function gl(e){return!e||e==="\u2013"}function To(e){let t=e.replace(/,/g,"").replace(/^−/,"-"),n=/^([-+]?)[^\d\-+]{0,3}([-+]?\d+(?:\.\d+)?)/.exec(t);if(!n)return null;let r=Number(n[2]);return n[1]==="-"?-r:r}function g4(e,t){let n=e.map((a,o)=>o);if(!t)return n;let r=t.direction==="up"?1:-1;return n.sort((a,o)=>{let i=e[a][t.column]??"",l=e[o][t.column]??"";return gl(i)||gl(l)?zO(i,l):r*RO(i,l)})}function zO(e,t){let n=gl(e),r=gl(t);return n&&r?0:n?1:-1}function RO(e,t){let n=To(e),r=To(t);return n!==null&&r!==null?n-r:e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}function y4(e,t){return!e||e.column!==t?{column:t,direction:"up"}:e.direction==="up"?{column:t,direction:"down"}:null}function yp(e,t){let n=e.map(r=>r[t]??"").filter(r=>!gl(r));return n.length>0&&n.every(r=>To(r)!==null)}function xp(e,t="text"){return(t==="text"||t==="link")&&e.length>28}function zr(e,t){return e?e.value===void 0?e.text:t.kind==="currency"?Ua(e.value,t.unit)??Ut(e.value):t.kind==="percent"?Dd(e.value):t.kind==="number"||t.kind==="bar"?Ut(e.value):e.text:"\u2013"}function x4(e,t){if(!yp(e,t)||!e.some(o=>/^[-+−]/.test(o[t]??"")))return!1;let n=e.map(o=>(o[t]??"").trim()).filter(o=>!gl(o)),r=n.every(o=>o.endsWith("%")),a=n.every(o=>/^[-+−]/.test(o)||To(o)===0);return r||a}function v4(e){let t=To(e);return t===null||t===0?null:t>0?"up":"down"}function w4(e,t){let n=t>0?Math.abs(e)/t*50:0;return{left:e<0?50-n:50,width:n}}var BO=/^([-+−]?)([$₹€£¥]?)(\d{1,3}(?:,\d{2,3})+|\d+)(\.\d+)?$/;function k4(e){let t=BO.exec(e.trim());if(!t)return null;let[,n,r,a,o=""]=t;if(!r&&!a.includes(","))return null;let i=Number(a.replace(/,/g,"")+o);if(i<fu)return null;let l=n==="-"||n==="\u2212"?-i:i,s=r||void 0,c=n==="+"?"+":"";return{short:c+R(l,s),full:c+R(l,s,{full:!0})}}function OO(e,t){let n=[];for(let r of t){let a=e.cells[r.id];a&&(n.push(a.text,zr(a,r)),a.value!==void 0&&n.push(String(a.value)))}for(let r of e.sources)n.push(r.label);return n.filter(Boolean).join(" ")}function S4(e,t,n){let r=n.trim().toLowerCase();return r?OO(e,t).toLowerCase().includes(r):!0}function Va(e,t){return JSON.stringify([t.map(n=>{let r=e.cells[n.id];return r?[n.id,r.text,r.value??null,r.url??null]:null}),e.sources.map(n=>[n.label,n.url??null])])}function T4(e,t,n){if(!n.length)return n;let r=new Set(e.map(a=>Va(a,t)));return n.filter(a=>r.has(a))}function yy(e,t,n){let r=new Set(n);return e.filter(a=>r.has(Va(a,t)))}function LO(e,t){let n=e.sources.map(o=>o.label).join(", "),r=t.some(o=>o.kind==="sources"),a=t.map(o=>o.kind==="sources"?n||zr(void 0,o):zr(e.cells[o.id],o));return!r&&n&&a.push(`[${n}]`),a.join(" | ")}function N4(e,t,n,r){let a=yy(n,t,r);return[`${e?`${e}:`:"Table:"}`,t.map(o=>o.label).join(" | "),...a.map(o=>LO(o,t))].join(`
`)}var _O=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function Wa(e,t){return e>>>t|e<<32-t}function DO(e){let t=new TextEncoder().encode(e),n=new Uint8Array(Math.ceil((t.length+9)/64)*64);n.set(t),n[t.length]=128;let r=new DataView(n.buffer),a=t.length*8;r.setUint32(n.length-8,Math.floor(a/4294967296)),r.setUint32(n.length-4,a>>>0);let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),i=new Uint32Array(64);for(let l=0;l<n.length;l+=64){for(let x=0;x<16;x++)i[x]=r.getUint32(l+x*4);for(let x=16;x<64;x++){let b=i[x-15],g=i[x-2],m=Wa(b,7)^Wa(b,18)^b>>>3,v=Wa(g,17)^Wa(g,19)^g>>>10;i[x]=i[x-16]+m+i[x-7]+v>>>0}let s=o[0],c=o[1],u=o[2],d=o[3],h=o[4],p=o[5],f=o[6],y=o[7];for(let x=0;x<64;x++){let b=Wa(h,6)^Wa(h,11)^Wa(h,25),g=h&p^~h&f,m=y+b+g+_O[x]+i[x]>>>0,v=Wa(s,2)^Wa(s,13)^Wa(s,22),w=s&c^s&u^c&u,k=v+w>>>0;y=f,f=p,p=h,h=d+m>>>0,d=u,u=c,c=s,s=m+k>>>0}o[0]=o[0]+s>>>0,o[1]=o[1]+c>>>0,o[2]=o[2]+u>>>0,o[3]=o[3]+d>>>0,o[4]=o[4]+h>>>0,o[5]=o[5]+p>>>0,o[6]=o[6]+f>>>0,o[7]=o[7]+y>>>0}return Array.from(o,l=>l.toString(16).padStart(8,"0")).join("")}function A4(e){let t=["genui-sent-rows-v1",e.caption??null,e.columns.map(n=>[n.id,n.label,n.kind,n.align??null,n.tone??null,n.max??null,n.unit??null]),e.rows.map(n=>[e.columns.map(r=>{let a=n.cells[r.id];return a?[a.text,a.value??null,a.url??null,a.tone??null]:null}),n.sources.map(r=>[r.label,r.url??null])]),e.filterable,e.interactive,e.page,e.aggregates.map(n=>[n.column,n.op,n.label])];return`sha256:${DO(JSON.stringify(t))}`}function M4(e,t){if(!e.interactive||e.rows.length>30||t.length===0)return null;let n=new Set(t),r=[];return e.rows.forEach((a,o)=>{n.has(Va(a,e.columns))&&r.push(o)}),r.length===0?null:{kind:"sentRows",version:1,table:A4(e),rows:r}}function C4(e,t){if(!t.interactive||t.rows.length>30||e===null||typeof e!="object"||Array.isArray(e))return null;let n=e;if(Object.keys(n).length!==4||!Object.hasOwn(n,"kind")||!Object.hasOwn(n,"version")||!Object.hasOwn(n,"table")||!Object.hasOwn(n,"rows")||n.kind!=="sentRows"||n.version!==1||typeof n.table!="string"||!/^sha256:[0-9a-f]{64}$/.test(n.table)||n.table!==A4(t)||!Array.isArray(n.rows)||n.rows.length===0||n.rows.length>t.rows.length)return null;let r=[],a=-1;for(let l of n.rows){if(typeof l!="number"||!Number.isInteger(l)||l<0||l>=t.rows.length||l<=a)return null;r.push(l),a=l}let o=new Set(r.map(l=>Va(t.rows[l],t.columns))),i=new Set(r);for(let l=0;l<t.rows.length;l++)if(o.has(Va(t.rows[l],t.columns))!==i.has(l))return null;return{kind:"sentRows",version:1,table:n.table,rows:r}}var de=S(C(),1),vp=10;function HO(e,t){let n=e.map(r=>r.cells[t.column]?.value).filter(r=>r!==void 0);return t.op==="count"?n.length:n.length?t.op==="sum"?n.reduce((r,a)=>r+a,0):t.op==="avg"?n.reduce((r,a)=>r+a,0)/n.length:t.op==="min"?Math.min(...n):Math.max(...n):null}function $O(e){return{sum:"Total",avg:"Average",min:"Lowest",max:"Highest",count:"Count"}[e]}function IO(e){return e?"Send":"Select"}function E4(e){let{caption:t,columns:n,rows:r,filterable:a,page:o,aggregates:i,interactive:l,path:s}=e,c=(0,pn.useContext)(sl),u=(0,pn.useContext)(go),d=c!==null&&l&&typeof s=="string"&&s.length>0?s:null,h=(0,pn.useSyncExternalStore)(c?.subscribe??_T,()=>d!==null&&c!==null?c.getRecord(d):null,()=>null),p=d!==null?C4(h??u?.read(d),e):null,f=new Set(p?.rows??[]),[y,x]=(0,pn.useState)(""),[b,g]=(0,pn.useState)(o),[m,v]=(0,pn.useState)([]),[w,k]=(0,pn.useState)(null),T=(0,pn.useRef)(0),{send:A}=(0,pn.useContext)(Se),{chatActions:E}=(0,pn.useContext)(se),M=T4(r,n,m);M.length!==m.length&&v(M);let H=a||l,I=(0,pn.useMemo)(()=>H?r.filter(ee=>S4(ee,n,y)):r,[r,n,y,H]),N=Math.max(1,Math.ceil(I.length/vp)),U=Math.min(b,N),j=I.slice((U-1)*vp,U*vp),Z=(0,pn.useMemo)(()=>{let ee=new Map,$=new Map;for(let K of r){let pe=Va(K,n),_e=ee.get(pe)??0;ee.set(pe,_e+1),$.set(K,`${pe}#${_e}`)}return $},[r,n]),P=yy(r,n,m),Q=N4(t,n,r,m),ge=n.length+(l?1:0),J=r.some(ee=>ee.info?.length);return(0,de.jsxs)("div",{className:`hb-card hb-table-card hb-table hb-table-structured${l?" hb-table-interactive":""}`,children:[(0,de.jsx)("div",{className:"hb-table-x",children:(0,de.jsxs)("table",{className:"hb-table-grid",children:[t&&(0,de.jsx)("caption",{className:"hb-table-caption",children:t}),(0,de.jsx)("thead",{children:(0,de.jsxs)("tr",{children:[l&&(0,de.jsx)("th",{className:"hb-pick",scope:"col","aria-label":"Select"}),n.map((ee,$)=>(0,de.jsx)("th",{scope:"col",className:z4(ee.align,J&&$===0),children:ee.label},ee.id))]})}),(0,de.jsxs)("tbody",{children:[j.map((ee,$)=>{let K=Va(ee,n),pe=n[0]?zr(ee.cells[n[0].id],n[0]):"";return(0,de.jsx)(UO,{row:ee,rows:r,columns:n,id:`rows.${r.indexOf(ee)}`,first:pe,span:ge,sticky:J,previouslySent:f.has(r.indexOf(ee)),pick:l?{checked:m.includes(K),onChange:()=>v(_e=>_e.includes(K)?_e.filter(he=>he!==K):[..._e,K]),label:`Select row ${pe||`#${(U-1)*vp+$+1}`}`}:null},Z.get(ee)??Va(ee,n))}),!j.length&&(0,de.jsx)("tr",{children:(0,de.jsx)("td",{colSpan:ge,className:"hb-table-empty-cell",children:H&&y.trim()?`Nothing matches \u201C${y.trim()}\u201D.`:"No rows match."})})]}),i.length>0&&(0,de.jsx)("tfoot",{children:(0,de.jsxs)("tr",{children:[l&&(0,de.jsx)("td",{className:"hb-pick"}),n.map((ee,$)=>{let K=i.find(_e=>_e.column===ee.id);if(!K)return(0,de.jsx)("td",{},ee.id);let pe=HO(I,K);return(0,de.jsxs)("td",{children:[(0,de.jsx)("span",{className:"hb-table-aggregate-label",children:$===0?K.label:$O(K.op)}),pe!==null?` ${Ut(pe)}`:` ${zr(void 0,ee)}`]},ee.id)})]})})]})}),(H||N>1||l)&&(0,de.jsxs)("div",{className:"hb-table-tools",children:[H&&(0,de.jsx)("input",{type:"search",value:y,placeholder:"Filter rows","aria-label":"Filter rows",onChange:ee=>{x(ee.target.value),g(1)}}),l&&(0,de.jsxs)("button",{type:"button",className:"hb-pill hb-table-send",title:E?P.length?Q:"Tick a row, then send it":"No chat here.","aria-label":P.length?`Send ${P.length} selected ${P.length===1?"row":"rows"} to the chat`:"Select a row to send to the chat",disabled:!E||!P.length,onClick:async()=>{if(!E||!P.length)return;let ee=d!==null?M4(e,m):null,$=c!==null&&d!==null&&ee!==null?c.begin(d,ee):null,K=++T.current;k({text:Q,where:"pending"});let pe="unknown";try{let _e=await A(Q,{force:!0});typeof _e=="string"&&Object.prototype.hasOwnProperty.call(ga,_e)&&(pe=_e)}catch{}c!==null&&$!==null&&c.finish($,pe,u!==null?(_e,he)=>{u.edit(_e,he)}:void 0),K===T.current&&k({text:Q,where:pe})},children:[(0,de.jsx)(Te,{name:"spark",size:14,stroke:2.2}),(0,de.jsx)("span",{className:"hb-pill-label",children:IO(P.length)})]}),N>1&&(0,de.jsxs)("div",{className:"hb-table-pages",children:[(0,de.jsx)("button",{type:"button",disabled:U===1,onClick:()=>g(Math.max(1,U-1)),"aria-label":"Previous page",children:"\u2039"}),(0,de.jsxs)("span",{children:["Page ",U," of ",N]}),(0,de.jsx)("button",{type:"button",disabled:U===N,onClick:()=>g(Math.min(N,U+1)),"aria-label":"Next page",children:"\u203A"})]})]}),l&&(0,de.jsx)("div",{className:"hb-table-status",role:"status","aria-live":"polite",children:E?w&&w.text===Q?w.where==="pending"?"Pending\u2026":ga[w.where]:"":"Sending unavailable in this view."})]})}function z4(e,t,n=!1){let r=[e?`hb-align-${e}`:"",t?"hb-table-sticky-first":"",n?"hb-wrap":""].filter(Boolean);return r.length?r.join(" "):void 0}function UO({row:e,rows:t,columns:n,id:r,first:a,span:o,sticky:i,pick:l,previouslySent:s}){let{externalResources:c}=(0,pn.useContext)(se),u=ct({info:e.info,title:e.infoTitle??a,id:r}),d=h=>{h.target.closest("a, button, input, .hb-pick")||u.open()};return(0,de.jsxs)(de.Fragment,{children:[(0,de.jsxs)("tr",{className:u.has?"hb-table-row-open":void 0,onClick:u.has?d:void 0,children:[l&&(0,de.jsx)("td",{className:"hb-pick",children:(0,de.jsx)("input",{type:"checkbox",checked:l.checked,onChange:l.onChange,"aria-label":l.label})}),n.map((h,p)=>(0,de.jsxs)("td",{className:z4(h.align,i&&p===0,xp(e.cells[h.id]?.text??"",h.kind)),children:[h.kind==="sources"?(0,de.jsx)("span",{className:"hb-table-sources",children:e.sources.length?e.sources.map((f,y)=>c&&f.url?(0,de.jsx)("a",{href:f.url,target:"_blank",rel:"noreferrer",children:f.label},y):(0,de.jsx)("span",{children:f.label},y)):(0,de.jsx)("span",{className:"hb-table-empty",children:zr(void 0,h)})}):h.kind==="bar"?(0,de.jsxs)("span",{className:"hb-table-bar",children:[(0,de.jsx)("span",{className:"hb-table-bar-track",children:(0,de.jsx)("span",{className:"hb-table-bar-fill",style:{width:`${Math.min(100,Math.max(0,(e.cells[h.id]?.value??0)/(h.max??Math.max(1,...t.map(f=>f.cells[h.id]?.value??0)))*100))}%`}})}),(0,de.jsx)("span",{className:"hb-table-bar-value",style:{minWidth:`${Math.max(...t.map(f=>zr(f.cells[h.id],h).length))}ch`},children:zr(e.cells[h.id],h)})]}):h.kind==="badge"?(0,de.jsx)("span",{className:`hb-chip hb-chip-${e.cells[h.id]?.tone??h.tone??"plain"}`,children:zr(e.cells[h.id],h)}):h.kind==="link"&&c&&e.cells[h.id]?.url?(0,de.jsx)("a",{href:e.cells[h.id].url,target:"_blank",rel:"noreferrer",children:zr(e.cells[h.id],h)}):(0,de.jsx)("span",{children:zr(e.cells[h.id],h)}),p===0&&s&&(0,de.jsx)("span",{className:"hb-chip hb-chip-good hb-table-previously-sent",role:"img","aria-label":`Previously sent row ${a||`#${t.indexOf(e)+1}`}`,title:"Previously sent",children:" \u2713 Sent"}),p===0&&e.sources.length>0&&h.kind!=="sources"&&(0,de.jsx)("span",{className:"hb-table-source-hint","aria-label":`Sources: ${e.sources.map(f=>f.label).join(", ")}`,children:"\u2022"}),p===0&&u.mark]},h.id))]}),u.peek&&(0,de.jsx)("tr",{className:"hb-info-peek-row",children:(0,de.jsx)("td",{colSpan:o,children:u.peek})})]})}var st=S(C(),1),jO=3;function wp(e){if("structured"in e&&e.structured)return(0,st.jsx)(E4,{...e});let{columns:t,rows:n,highlight:r,caption:a}=e,[o,i]=(0,R4.useState)(null),l=g4(n,o),s=r&&"row"in r?r.row:-1,c=r&&"column"in r?r.column:-1,u=t.map((x,b)=>yp(n,b)),d=t.map((x,b)=>x4(n,b)),h=t.map((x,b)=>d[b]?YO(n,b):0),p=n.length>=jO,f=t.every(x=>!x.trim()),y=(x,b,g="")=>[u[x]?"hb-num":"",x===0?"hb-first":"",x===c?"hb-best-col":"",xp(b)?"hb-wrap":"",g].filter(Boolean).join(" ");return(0,st.jsxs)("div",{className:"hb-card hb-table-card",children:[a&&(0,st.jsx)("div",{className:"hb-chart-title hb-table-caption",children:(0,st.jsx)(ce,{text:a})}),(0,st.jsx)("div",{className:"hb-table-scroll",children:(0,st.jsxs)("table",{className:t.length>=3?"hb-table hb-table-wide":"hb-table",children:[!f&&(0,st.jsx)("thead",{children:(0,st.jsx)("tr",{children:t.map((x,b)=>(0,st.jsx)("th",{"aria-sort":PO(o,b),className:y(b,x,o?.column===b?"hb-sorted":""),children:(0,st.jsxs)("button",{type:"button",onClick:()=>i(y4(o,b)),children:[(0,st.jsx)("span",{children:x}),(0,st.jsx)("span",{className:"hb-sort","aria-hidden":"true",children:FO(o,b)}),b===c&&(0,st.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]})},b))})}),(0,st.jsxs)("tbody",{children:[!n.length&&(0,st.jsx)("tr",{children:(0,st.jsx)("td",{className:"hb-table-empty",colSpan:t.length,children:"No rows to show."})}),l.map(x=>(0,st.jsx)("tr",{className:x===s?"hb-best":void 0,children:n[x].map((b,g)=>{let m=k4(b),v=d[g]?v4(b):null,w=d[g]&&p?To(b):null;return(0,st.jsxs)("td",{className:y(g,b,v?`hb-${v}`:""),title:m?.full,children:[w!==null&&(0,st.jsx)(XO,{value:w,largest:h[g]}),m?m.short:(0,st.jsx)(ce,{text:b}),g===0&&x===s&&(0,st.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]},g)})},x))]})]})})]})}function XO({value:e,largest:t}){let{left:n,width:r}=w4(e,t);return(0,st.jsxs)("span",{className:"hb-mini","aria-hidden":"true",children:[(0,st.jsx)("span",{className:"hb-mini-zero"}),(0,st.jsx)("span",{className:"hb-mini-bar",style:{left:`${n}%`,width:`${r}%`}})]})}function YO(e,t){return Math.max(0,...e.map(n=>Math.abs(To(n[t])??0)))}function FO(e,t){return!e||e.column!==t?"\u2195":e.direction==="up"?"\u2191":"\u2193"}function PO(e,t){if(!(!e||e.column!==t))return e.direction==="up"?"ascending":"descending"}var qO="divided by zero",L4="non-finite result",kp="unknown reference",GO="unknown operator",Si="wrong operand type",Cu={add:2,sub:2,mul:2,div:2,eq:2,lt:2,lte:2,and:2,or:2,not:1,if:3},kK=Object.keys(Cu),KO=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,B4=new Set(["__proto__","prototype","constructor"]),VO=200,WO=6,Ct=e=>({value:e,error:null}),Dn=e=>({value:null,error:e});function Sp(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Ps(e){return typeof e=="number"&&isFinite(e)}function Tp(e){if(typeof e!="string")return!1;let t=e.split(".");if(t.length!==2)return!1;let[n,r]=t;return B4.has(n)||B4.has(r)?!1:(n==="data"||n==="state"||n==="computed"||n==="item")&&KO.test(r)}function xy(e,t=[]){if(!Sp(e))return t;if(typeof e.get=="string"){let r=e.get;return r.startsWith("computed.")&&t.push(r.slice(9)),t}let n=e.args;if(Array.isArray(n))for(let r of n)xy(r,t);return t}function Np(e,t=0){if(t>WO)return"expression nested too deep";if(e===null||typeof e=="boolean")return null;if(typeof e=="number")return isFinite(e)?null:"non-finite literal";if(typeof e=="string")return e.length<=VO?null:"string too long";if(!Sp(e))return"not an expression";if("get"in e)return Tp(e.get)?null:"bad reference";let n=e.op;if(typeof n!="string"||!Object.hasOwn(Cu,n))return"unknown operator";let r=e.args;if(!Array.isArray(r)||r.length!==Cu[n])return"wrong arity";for(let a of r){let o=Np(a,t+1);if(o)return o}return null}function yl(e,t,n){if(e===null)return Ct(null);if(typeof e=="boolean"||typeof e=="string")return Ct(e);if(typeof e=="number")return isFinite(e)?Ct(e):Dn(L4);if(!Sp(e))return Dn(Si);if("get"in e)return ZO(e.get,t,n);let r=e.op;if(typeof r!="string"||!Object.hasOwn(Cu,r))return Dn(GO);let a=e.args,o=Cu[r];if(!Array.isArray(a)||a.length!==o)return Dn(Si);let i=l=>yl(a[l],t,n);switch(r){case"add":case"sub":case"mul":case"div":return QO(r,i(0),i(1));case"eq":return JO(i(0),i(1));case"lt":case"lte":return eL(r,i(0),i(1));case"and":case"or":return tL(r,i(0),i(1));case"not":{let l=i(0);return l.error?l:l.value===null?Ct(null):typeof l.value!="boolean"?Dn(Si):Ct(!l.value)}case"if":{let l=i(0);return l.error?l:l.value===null?Ct(null):typeof l.value!="boolean"?Dn(Si):i(l.value?1:2)}}}function ZO(e,t,n){if(!Tp(e))return Dn(kp);let[r,a]=e.split(".");if(r==="computed"&&n){let l=n(a);if(l)return l}let o=r==="data"?t.data:r==="state"?t.state:r==="computed"?t.computed:t.item;if(!Sp(o)||!Object.hasOwn(o,a))return Dn(kp);let i=o[a];return i===void 0?Dn(kp):Ct(i)}function QO(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return Ct(null);if(!Ps(t.value)||!Ps(n.value))return Dn(Si);if(e==="div"&&n.value===0)return Dn(qO);let r=e==="add"?t.value+n.value:e==="sub"?t.value-n.value:e==="mul"?t.value*n.value:t.value/n.value;return isFinite(r)?Ct(r):Dn(L4)}function JO(e,t){return e.error?e:t.error?t:e.value===null||t.value===null?Ct(null):Ps(e.value)&&Ps(t.value)||typeof e.value=="string"&&typeof t.value=="string"||typeof e.value=="boolean"&&typeof t.value=="boolean"?Ct(e.value===t.value):O4(e.value)&&O4(t.value)?Ct(!1):Ct(null)}function eL(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return Ct(null);let r=Ps(t.value)&&Ps(n.value),a=typeof t.value=="string"&&typeof n.value=="string";if(!r&&!a)return Dn(Si);let o=t.value,i=n.value;return Ct(e==="lt"?o<i:o<=i)}function tL(e,t,n){return t.error?t:t.value===null?Ct(null):typeof t.value!="boolean"?Dn(Si):e==="and"&&!t.value?Ct(!1):e==="or"&&t.value?Ct(!0):n.error?n:n.value===null?Ct(null):typeof n.value!="boolean"?Dn(Si):Ct(e==="and"?t.value&&n.value:t.value||n.value)}function O4(e){return e===null||typeof e=="number"||typeof e=="string"||typeof e=="boolean"}function _4(e,t){let n={},r={},a=new Set,o=i=>{if(!Object.hasOwn(e,i))return;if(Object.hasOwn(n,i))return{value:n[i],error:r[i]};if(a.has(i))return Dn(kp);a.add(i);let l=yl(e[i],{...t,computed:n},o);return a.delete(i),n[i]=l.value,r[i]=l.error,l};for(let i of Object.keys(e))o(i);return{values:n,errors:r}}var nL=200;function Mp(e,t,n=0,r){let a=hu(e?.kind),o;if(a==="gauge")o=oL(e,t);else if(a==="box")o=iL(e,t);else if(a==="treemap")o=lL(e,t);else{let l=a==="scatter"||a==="waterfall";if(o=l?aL(e,a,t):rL(e),!o)return l?null:t.drop("chart needs x labels and at least one series");a==="bubble"&&sL(e,o),a==="bullet"&&D4(e,o)}if(!o)return null;let i=r?HN(e?.point_info,qd(o),t.at("point_info"),n,r):void 0;return i?{type:"chart",spec:o,pointInfo:i}:{type:"chart",spec:o}}function Ap(e,t){if(typeof e!="string")return;let n=e.trim();if(n)return n.length>t?`${hg(n,t-1).trimEnd()}\u2026`:n}function rL(e){let t=Array.isArray(e.series)?e.series:[],n=hu(e.kind),r=typeof e.unit=="string"?e.unit:void 0,a=n==="range",o=t;if(a&&Array.isArray(e.points)){let c=t[0]&&typeof t[0]=="object"?t[0]:{};!Array.isArray(c.points)&&!Array.isArray(c.low)&&!Array.isArray(c.high)&&(o=[{...c,points:e.points},...t.slice(1)])}if(!o.length)return null;let i=Array.isArray(e.x)?e.x.map(String):[],l=o.filter(c=>c&&(Array.isArray(c.data)||a&&(Array.isArray(c.low)||Array.isArray(c.high)||Array.isArray(c.points)))).slice(0,Pd(n)).map((c,u)=>a?mL(c,i):hL(c,u,n,r));if(a&&!i.length&&l[0]?.span?.length){let c=o[0]?.points;i=l[0].span.map((u,d)=>{let h=Array.isArray(c)?c[d]:void 0,p=h&&typeof h=="object"?h.label??h.x:void 0;return p==null?`Point ${d+1}`:String(p)})}if(!i.length||!l.length||l.every(c=>c.data.every(u=>u===null)))return null;if(n==="pie"||n==="donut"){let c=iT(i,l[0].data);if(!c.x.length)return null;i=c.x,l=[{...l[0],data:c.data}]}let s=qs(e,n,i,l,r);return(n==="pie"||n==="donut")&&uL(s,e,i),s}function aL(e,t,n){let r=Array.isArray(e.series)?e.series:[];if(Array.isArray(e.points)){let l=r[0]&&typeof r[0]=="object"?r[0]:{};Array.isArray(l.points)||(r=[{...l,points:e.points},...r.slice(1)])}if(!r.length)return n.drop(t==="scatter"?"scatter needs series with points":"waterfall needs series with points");let a=F(r,Pd(t),n,`${t} series`).map((l,s)=>t==="scatter"?dL(l,s,n):fL(l,n));if(t==="scatter")return du(a).length?qs(e,t,[],a,e.unit):n.drop("scatter needs a point with a number on both scales");let o=a[0].points??[];if(Gd(o).every(l=>l===null))return n.drop("waterfall needs a point with a value or a total");let i=o.map((l,s)=>l.label??(l.total?`Total ${s+1}`:`Step ${s+1}`));return qs(e,t,i,a,e.unit)}function oL(e,t){let n=Array.isArray(e.series)?e.series:[],r=n[0]&&typeof n[0]=="object"?n[0]:null,a=r&&Array.isArray(r.data)?r.data:null,o=a?a.map(l=>Y(l)).find(l=>l!==null)??null:null;if(o===null)return t.drop("a gauge needs one number");let i=qs(e,"gauge",[],[{data:[o]}],e.unit);return D4(e,i),i}function iL(e,t){let n=Array.isArray(e.series)?e.series:[],r=Array.isArray(e.x)?e.x.map(String):[],a=n.filter(o=>o&&Array.isArray(o.data)).map((o,i)=>({name:typeof o.name=="string"?o.name:void 0,data:o.data.map(l=>Y(l)).filter(l=>l!==null),label:r[i]})).filter(o=>o.data.length).slice(0,Pd("box"));return a.length?qs(e,"box",a.map((o,i)=>o.label??o.name??`Group ${i+1}`),a.map(o=>({name:o.name,data:o.data})),e.unit):t.drop("a box plot needs a group with numbers")}function lL(e,t){let n=Array.isArray(e.x)?e.x.map(String):[];if(!n.length)return t.drop("a treemap needs x labels");let a=(Array.isArray(e.series)?e.series:[]).find(u=>u&&Array.isArray(u.data)),o=n.map((u,d)=>Y(a?.data?.[d])),i=Array.isArray(e.change)?n.map((u,d)=>Y(e.change[d])):null;i&&!i.some(u=>u!==null)&&(i=null);let l=String(e.kind??"").toLowerCase().replace(/[\s_-]/g,"")==="heatmap";!i&&l&&o.some(u=>u!==null&&u<0)&&(i=o,o=null);let s;if(i&&!(o&&o.some(u=>u!==null&&u>0))&&(o=i.map(u=>u===null?null:Math.abs(u)),s="move"),!o||!o.some(u=>u!==null&&u>0))return t.drop("a treemap needs a positive size or a change");let c=qs(e,"treemap",n,[{name:typeof a?.name=="string"?a.name:void 0,data:o}],e.unit);return i&&(c.change=i,c.changeUnit=typeof e.changeUnit=="string"?e.changeUnit:s&&typeof e.unit=="string"?e.unit:"%",s&&(c.sizeBy=s)),c}function sL(e,t){if(!Array.isArray(e.labels))return;let n=t.x.map((r,a)=>Ap(e.labels[a],40)??"");n.some(Boolean)&&(t.labels=n)}function D4(e,t){for(let n of["min","max","target"]){let r=Y(e[n]);r!==null&&(t[n]=r)}if(Array.isArray(e.bands)){let n=e.bands.map(r=>Y(r)).filter(r=>r!==null);n.length&&(t.bands=n)}}function qs(e,t,n,r,a){let o={type:t,title:typeof e.title=="string"?e.title:void 0,x:n,series:r,unit:typeof a=="string"?a:void 0,source:typeof e.source=="string"?e.source:void 0};typeof e.figure=="boolean"&&(o.figure=e.figure),e.tone==="change"&&(o.tone="change");let i=Ap(e.caveat,120);if(i&&(o.caveat=i),t!=="pie"&&t!=="donut"){let l=Ap(e.xLabel,40),s=Ap(e.yLabel,40),c=al(o);if(l&&c!=="hbar"&&(o.xLabel=l),s&&c!=="hbar"&&(o.yLabel=s),c==="hbar"){let u=l??s;u&&(o.xLabel=u)}}return e.stepped===!0&&(o.stepped=!0),typeof e.height=="number"&&isFinite(e.height)&&(o.height=Math.round(Math.min(480,Math.max(120,e.height)))),e.sortDesc===!0&&(t==="bar"||t==="hbar")&&cL(o),o}function cL(e){let t=e.series[0]?.data??[],n=e.x.map((r,a)=>a).sort((r,a)=>{let o=t[r]??null,i=t[a]??null;return o===null&&i===null?r-a:o===null?1:i===null?-1:i-o||r-a});e.x=n.map(r=>e.x[r]),e.series=e.series.map(r=>({...r,data:n.map(a=>r.data[a]??null)}))}function uL(e,t,n){let r=t.center;if(r&&typeof r=="object"){let i=typeof r.label=="string"?r.label.trim().slice(0,24):"",l=typeof r.value=="string"?r.value.trim().slice(0,12):typeof r.value=="number"&&isFinite(r.value)?String(r.value).slice(0,12):"";(i||l)&&(e.center={label:i,value:l})}if(!Number.isInteger(t.highlight)||!Array.isArray(t.x))return;let a=t.x[t.highlight];if(typeof a>"u")return;let o=n.indexOf(String(a));o<0||(e.highlight=o)}function hL(e,t,n,r){let a=typeof e.name=="string"?e.name:void 0,o=e.data.map(s=>{let c=Y(s);return c!==null&&n==="histogram"&&c<0?null:c}),i=typeof e.unit=="string"?e.unit:void 0,l=oT(n,t,i,e.axis,r);return{name:a,data:o,unit:i,right:l}}function dL(e,t,n){let r=Array.isArray(e?.points)?e.points:[],a=F(r,nL,n.at(`series.${t}`),"points").flatMap((o,i)=>{let l=pL(o,n.at(`series.${t}.points.${i}`));return l?[l]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:a}}function pL(e,t){let n=Y(e?.x);return n===null?t.drop("a point needs a number on both scales"):O({x:n,y:Y(e?.y),label:L(e?.label,40)})}function fL(e,t){let r=(Array.isArray(e?.points)?e.points:[]).flatMap((a,o)=>{let i=bL(a,t.at(`points.${o}`));return i?[i]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:r}}function bL(e,t){return!e||typeof e!="object"||Array.isArray(e)?t.drop("a point is an object with a label and a value"):O({label:L(e.label,40),value:Y(e.value),total:e.total===!0?!0:void 0})}function mL(e,t){let n=Array.isArray(e.points)?e.points:null,r=n&&!Array.isArray(e.low)&&!Array.isArray(e.high),a=r?n.length:t.length,o=Array.isArray(e.low)?e.low:[],i=Array.isArray(e.high)?e.high:[],l=Array.isArray(e.now)?e.now:[],s=Array.from({length:a},(h,p)=>{let f=r&&n[p]&&typeof n[p]=="object"?n[p]:null,y=Y(r?f?.low:o[p]),x=Y(r?f?.high:i[p]),b=Y(r?f?.now:l[p]);return y===null||x===null?{low:null,high:null,now:b}:y<=x?{low:y,high:x,now:b}:{low:x,high:y,now:b}}),c=s.map(h=>h.low!==null&&h.high!==null?(h.low+h.high)/2:h.now),u=typeof e.name=="string"?e.name:void 0,d=typeof e.unit=="string"?e.unit:void 0;return{name:u,data:c,unit:d,right:!1,span:s}}var gL=2,yL=60,xL=1e15;function H4(e){let t=Y(e.value);t===null&&(t=L(e.value,40)??null);let n=typeof e.unit=="string"?e.unit:void 0,r="previous"in e,a=vL(e.change_unit,n,r),o=r?wL(e.previous,t,a):Y(e.change);o!==null&&Math.abs(o)>=xL&&(o=null);let i={label:e.label,value:t,unit:n,change:o,change_unit:a};i.unit===void 0&&delete i.unit,i.change===null&&delete i.change,e.invert_tone===!0&&(i.invert_tone=!0);let l=kL(e.trend);return l&&(i.trend=l),i}function vL(e,t,n){return e==="%"||e==="pt"?e:n&&t==="%"?"pt":"%"}function wL(e,t,n){let r=Y(e);if(r===null||typeof t!="number")return null;let a=t-r;return n==="pt"?a:r===0?null:a/Math.abs(r)*100}function kL(e){if(!Array.isArray(e))return;let t=e.slice(-yL).map(r=>Y(r));return t.filter(r=>r!==null).length>=gL?t:void 0}function $4(e,t,n,r){if(!Array.isArray(e.items))return t.drop("kpis needs items");let a=[];return e.items.forEach((o,i)=>{if(!o||typeof o.label!="string"){t.at("items").at(i).drop("item has no label");return}a.push({...H4(o),...bt(o,t.at("items").at(i),n,r)})}),a.length?{type:"kpis",items:F(a,4,t,"items")}:t.drop("kpis has no item with a label")}function Cp(e,t){let n=z([e.label,e.title],40);return n?{type:"stat",...H4({...e,label:n})}:t.drop("stat needs a label")}var SL=["web","file","tool","derived"],I4=32,TL=/^(\d{4}-\d{2}-\d{2})/;function Ti(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function NL(e){let t=Ti(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function AL(e,t){let n=Ti(e?.label,80);if(!n)return t.drop("source item needs a label"),null;let r=SL.find(s=>s===e?.kind),a=TL.exec(Ti(e?.accessed,32)??"")?.[1],o={label:n},i=NL(e?.url),l=Ti(e?.note,160);return i&&(o.url=i),r&&(o.kind=r),a&&(o.accessed=a),l&&(o.note=l),o}function Ep(e,t){let n=Ti(e.title,80);if(Array.isArray(e.items)){let s=e.items.map((c,u)=>AL(c,t.at("items").at(u))).filter(c=>c!==null).slice(0,I4);if(e.items.length>I4&&t.drop("source keeps 32 items"),s.length)return{type:"source",...n?{title:n}:{},items:s}}let r=[];if(Array.isArray(e.sources))for(let l of e.sources)l&&Ti(l.name??l.title??l.label,80)&&r.push(l);let a=Ti(e.text,500)??"";if(a||(a=r.map(l=>Ti(l.name??l.title??l.label,80)).join(" \xB7 ")),!a)return t.drop("source needs text");let i=[e.url,...r.map(l=>l.url)].find(l=>typeof l=="string"&&/^https?:\/\/[^\s<>]+$/i.test(l.trim()));return{type:"source",text:a,...i?{url:String(i).trim().slice(0,500)}:{},...n?{title:n}:{}}}var wy=8,ky=30,Sy=500,ML=["text","number","currency","percent","date","badge","link","bar","sources"],CL=["sum","avg","min","max","count"],X4=["accent","good","warn","neutral"];function Rr(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function No(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function Y4(e){let t=No(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function U4(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,4)){let r=Rr(n)?z([n.label,n.name,n.title],40):No(n,40);if(!r)continue;let a={label:r},o=Y4(Rr(n)?n.url:void 0);o&&(a.url=o),t.push(a)}return t}function EL(e,t){let n=Array.isArray(e)?e.slice(0,wy):[],r=new Set,a=n.map((o,i)=>{if(!Rr(o))return{id:`c${i}`,label:No(o,40)??`Column ${i+1}`,kind:"text"};let l=z([o.label,o.title,o.name],40)??`Column ${i+1}`,s=No(o.id??o.key,40)?.replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase()??`c${i}`;r.has(s)&&(s=`${s}-${i}`),r.add(s);let c={id:s,label:l,kind:ML.find(f=>f===o.kind)??"text"},u=["left","right","center"].find(f=>f===o.align),d=X4.find(f=>f===o.tone),h=Y(o.max),p=No(o.unit,12);return u&&(c.align=u),d&&(c.tone=d),h!==null&&h>0&&(c.max=h),p&&(c.unit=p),c});return Array.isArray(e)&&e.length>wy&&t.drop("table keeps 8 columns"),a}function zL(e,t){if(Rr(e)){let a=Y(e.value??e.number),i={text:Ye([e.text,e.label,e.value],Sy)??""};a!==null&&(i.value=a);let l=Y4(e.url??e.href);l&&(i.url=l);let s=X4.find(c=>c===e.tone);return s&&(i.tone=s),i.text||i.value!==void 0?i:null}if(t.kind==="sources")return null;if(typeof e=="number")return{text:String(e),value:e};let n=No(e,1/0),r=n&&Wt(n,Sy);if(!r)return null;if(t.kind==="number"||t.kind==="currency"||t.kind==="percent"||t.kind==="bar"){let a=Number(n.replace(/,/g,""));return isFinite(a)?{text:r,value:a}:null}return{text:r}}function RL(e){return e.replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase()}function BL(e,t){return e[t.id]!=null?t.id:e[t.label]!=null?t.label:Object.keys(e).find(n=>e[n]!=null&&RL(n)===t.id)}function OL(e,t,n){if(!Array.isArray(e))return[];let r=[];return e.slice(0,4).forEach((a,o)=>{let i=No(Rr(a)?a.column??a.id:void 0,40),l=t.find(u=>u.id===i)??t[o];if(!l){n.drop("aggregate points to an unknown column");return}let s=CL.find(u=>u===(Rr(a)?a.op:void 0))??"sum",c=z([Rr(a)?a.label:void 0,l.label],20)??s;r.push({column:l.id,op:s,label:c})}),r}function LL(e,t,n,r,a){let o=Array.isArray(e.columns)&&e.columns.every(d=>Rr(d)&&No(d.id,40));if(e.interactive===!0&&!o)return t.drop("interactive needs a column object with an id for every column");if(e.interactive===!0){let d=e.columns.map(h=>No(h.id,40));if(new Set(d).size!==d.length)return t.drop("interactive needs a different id for every column")}let i=EL(e.columns,t.at("columns"));if(!i.length)return t.drop("table needs columns");let l=Array.isArray(e.rows)?e.rows:[],s=i.some(d=>d.id==="info"),c=[];if(l.slice(0,ky).forEach((d,h)=>{let p={},f=!1,y=U4(Rr(d)?d.sources??d.sourceIds:void 0);if(i.forEach((x,b)=>{let g=Rr(d)&&Rr(d.cells)?d.cells:d,m=Rr(g)?g:null,v=m?BL(m,x):void 0,w=m&&v!==void 0?m[v]:Array.isArray(g)?g[b]:void 0;if(x.kind==="sources"){y.push(...U4(Array.isArray(w)?w:w?[w]:[]));return}let k=zL(w,x);k&&(p[x.id]=k,f=!0)}),f||y.length){let x=a&&!s&&bt(d,t.at("rows").at(h),r,a);c.push({cells:p,sources:y,...x})}}),l.length>ky&&t.drop("table keeps 30 rows"),!c.length)return t.drop("table needs at least one row");let u=Y(e.page);return O({type:"table",caption:n,structured:!0,columns:i,rows:c,filterable:e.filterable===!0,interactive:e.interactive===!0,path:e.interactive===!0?t.path:void 0,page:u!==null&&u>=1&&u<=10?Math.floor(u):1,aggregates:OL(e.aggregates,i,t.at("aggregates"))})}function zp(e,t,n=0,r){let a=z([e.caption,e.title],100);if(Array.isArray(e.columns)&&e.columns.some(Rr)||e.filterable===!0||e.page!==void 0||Array.isArray(e.aggregates))return LL(e,t,a,n,r);let i=ne([e.rows,e.data])??[],l=vy(ne([e.columns,e.headers,e.header])),s=i;if(!l.length){let h=i[0];Array.isArray(h)?(l=vy(h),s=i.slice(1)):h&&typeof h=="object"&&(l=vy(Object.keys(h)))}if(!l.length)return t.drop("table needs columns");l=F(l,wy,t.at("columns"),"columns");let c=[];s.forEach((h,p)=>{let f=_L(h,l,t.at("rows").at(p));f&&c.push(f)}),c.length||t.drop("table has no rows");let u=F(c,ky,t.at("rows"),"rows"),d=HL(e.highlight,l,u,t.at("highlight"));return O({type:"table",columns:l,rows:u,highlight:d,caption:a})}function vy(e){return e?e.map(t=>t&&typeof t=="object"?z([t.label,t.name,t.title],40)??"":Zt(t,40)??""):[]}function _L(e,t,n){let r;if(Array.isArray(e))r=e;else if(e&&typeof e=="object")r=DL(e,t);else return n.drop("row is not a list of cells");if(r.length>t.length)return n.drop(`row has ${r.length} cells, table has ${t.length} columns`);let a=r.map(F4);for(;a.length<t.length;)a.push("");return a}function DL(e,t){let n=new Map(Object.entries(e).map(([r,a])=>[r.toLowerCase(),a]));return t.map(r=>n.get(r.toLowerCase()))}function F4(e){if(e===null)return"\u2013";if(e===!0)return"Yes";if(e===!1)return"No";let t=Zt(e,1/0);return t===void 0?"":Wt(t,Sy)}function HL(e,t,n,r){if(e==null)return;let a;if(Y(e)!==null)a={row:e};else if(typeof e=="string")a=$L(e,t,n);else if(typeof e=="object"){Y(e.row)!==null&&(a={row:e.row});let i=Y(e.column)??Y(e.col);!a&&i!==null&&(a={column:i})}if(!a){r.drop("highlight should be {row: n} or {column: n}");return}if(!("row"in a?j4(a.row,n.length):j4(a.column,t.length))){r.drop("highlight is outside the table");return}return a}function $L(e,t,n){let r=F4(e).toLowerCase(),a=r?n.findIndex(l=>l[0].toLowerCase()===r):-1;if(a>=0)return{row:a};let o=L(e)?.toLowerCase(),i=t.findIndex(l=>l.toLowerCase()===o);if(i>=0)return{column:i}}function j4(e,t){return Number.isInteger(e)&&e>=0&&e<t}var P4=1,q4=16,G4=32,K4=200,V4=8,Rp=100,W4=8,Bp=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,Ay=new Set(["__proto__","prototype","constructor"]),IL=new Set(["fetch","tool","tools","include"]),Ni=Symbol("invalid expression"),UL=["xs","sm","md","lg"],jL=["muted","good","warn","bad","info"],XL=["number","slider","select","checkbox","text"],YL=["stat","bar","chart","table","source"];function Hn(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function My(e){return typeof e=="string"&&Bp.test(e)?e:void 0}function FL(e){return UL.includes(e)?e:void 0}function Cy(e){return jL.includes(e)?e:void 0}function Z4(e,t){if(!Hn(e))return t.drop("widget must be an object");if(e.version!==P4)return t.drop("widget version must be 1");let n=My(e.id);if(!n)return t.drop("widget needs an id");let r=z([e.title],120);if(!r)return t.drop("widget needs a title");let a=PL(e.data,t.at("data"));if(!a)return null;let o=qL(e.state,t.at("state"));if(!o)return null;let i=VL(e.computed,t.at("computed"));if(!i)return null;if(!Array.isArray(e.view))return t.drop("widget needs a view list");let l={data:a,state:o,seen:new Set,budget:{used:0},depth:1,inRepeat:!1},s=Gs(e.view,t.at("view"),l);return{type:"widget",version:P4,id:n,title:r,data:a,state:o,computed:i,view:s}}function PL(e,t){if(e==null)return{};if(!Hn(e))return t.drop("widget data must be an object");let n=Ty(e,0);return n?t.drop(n):e}function Ty(e,t){if(t>12)return"widget data is nested too deep";if(Array.isArray(e)){for(let n of e){let r=Ty(n,t+1);if(r)return r}return null}if(!Hn(e))return null;if(e.type==="include")return"widget data can't carry an include block";for(let[n,r]of Object.entries(e)){if(IL.has(n))return`widget data can't carry "${n}"`;let a=Ty(r,t+1);if(a)return a}return null}function qL(e,t){if(e==null)return{};if(!Hn(e))return t.drop("widget state must be an object");let n=Object.keys(e);if(n.length>q4)return t.drop(`widget state keeps ${q4} entries`);let r={};for(let a of n){if(!Bp.test(a)||Ay.has(a))return t.at(a).drop("state name must be a letter, then letters, digits, _ or -");let o=GL(e[a],t.at(a));if(!o)return null;r[a]=o}return r}function GL(e,t){if(!Hn(e))return t.drop("a state entry must be an object");let n=z([e.label],40);if(!n)return t.drop("a state entry needs a label");if(e.type==="number"){let r=Y(e.initial),a=Y(e.min),o=Y(e.max),i=Y(e.step);return r===null||a===null||o===null||i===null?t.drop("a number needs finite initial, min, max and step"):a>o?t.drop("a number's min is above its max"):r<a||r>o?t.drop("a number's initial is outside min and max"):i<=0?t.drop("a number's step must be above zero"):{type:"number",label:n,initial:r,min:a,max:o,step:i}}if(e.type==="string"){if(typeof e.initial!="string")return t.drop("a string's initial must be text");let r=Y(e.maxLength);if(r===null||r<1||!Number.isInteger(r))return t.drop("a string needs a whole maxLength above zero");if(e.initial.length>r)return t.drop("a string's initial is longer than maxLength");let a={type:"string",label:n,initial:e.initial,maxLength:r},o=KL(e.options,r,t);if(o){if(!o.includes(e.initial))return t.drop("a string's initial must be one of the options");a.options=o}return a}return e.type==="boolean"?typeof e.initial!="boolean"?t.drop("a boolean's initial must be true or false"):{type:"boolean",label:n,initial:e.initial}:t.drop('a state entry type must be "number", "string" or "boolean"')}function KL(e,t,n){if(e===void 0)return;if(!Array.isArray(e)){n.drop("options must be a list of text");return}let r=[];for(let a of e){let o=L(a,t);if(o===void 0){n.drop("an option must be text within maxLength");continue}r.includes(o)||r.push(o)}return r.length>24&&n.drop("options keeps 24 entries"),r.slice(0,24)}function VL(e,t){if(e==null)return{};if(!Hn(e))return t.drop("widget computed must be an object");let n=Object.keys(e);if(n.length>G4)return t.drop(`widget computed keeps ${G4} entries`);let r={};for(let o of n){if(!Bp.test(o)||Ay.has(o))return t.at(o).drop("computed name must be a letter, then letters, digits, _ or -");let i=Np(e[o]);if(i)return t.at(o).drop(`computed "${o}": ${i}`);r[o]=e[o]}let a=WL(r);return a?t.drop(`computed has a cycle through "${a}"`):r}function WL(e){let t=new Map,n=r=>{if(t.get(r)==="done")return null;if(t.get(r)==="open")return r;t.set(r,"open");for(let a of xy(e[r])){if(!Object.hasOwn(e,a))continue;let o=n(a);if(o)return o}return t.set(r,"done"),null};for(let r of Object.keys(e)){let a=n(r);if(a)return a}return null}function Gs(e,t,n){let r=[];return e.forEach((a,o)=>{let i=ZL(a,t.at(o),n);i&&r.push(i)}),r}function ZL(e,t,n){if(!Hn(e))return t.drop("an element must be an object");if(n.depth>V4)return t.drop(`widget elements nest ${V4} deep`);if(n.budget.used>=K4)return t.drop(`widget keeps ${K4} elements`);let r=My(e.id);if(!r)return t.drop("an element needs an id (a letter, then letters, digits, _ or -)");if(n.seen.has(r))return t.drop(`element id "${r}" is used twice`);switch(n.seen.add(r),n.budget.used+=1,e.kind){case"stack":case"row":case"grid":case"surface":return QL(e,t,n,r);case"text":return JL(e,t,r);case"number":return e_(e,t,r);case"badge":return t_(e,t,r);case"divider":return{kind:"divider",id:r};case"image":return n_(e,t,r);case"link":return r_(e,t,r);case"input":return a_(e,t,n,r);case"button":return o_(e,t,n,r);case"when":return s_(e,t,n,r);case"repeat":return c_(e,t,n,r);case"block":return u_(e,t,r);default:return t.drop(`unknown element kind "${String(e.kind)}"`)}}function QL(e,t,n,r){if(!Array.isArray(e.children))return t.drop(`${e.kind} needs a children list`);let a=Gs(e.children,t.at("children"),{...n,depth:n.depth+1}),o={id:r,gap:FL(e.gap),children:a};if(e.kind==="grid"){let i=Y(e.columns)??2;return!Number.isInteger(i)||i<1||i>4?t.drop("a grid has 1 to 4 columns"):{kind:"grid",...o,columns:i}}return{kind:e.kind,...o}}function JL(e,t,n){let r=L(e.text,600),a=xl(e.expr);return a===Ni?t.drop("text expression is malformed"):r===void 0&&a===void 0?t.drop("text needs text or an expression"):zy({kind:"text",id:n,text:r,expr:a,tone:Cy(e.tone)})}function e_(e,t,n){let r=xl(e.expr);return r===Ni?t.drop("number expression is malformed"):r===void 0?t.drop("number needs an expression"):zy({kind:"number",id:n,expr:r,label:L(e.label,40),unit:L(e.unit,12),tone:Cy(e.tone)})}function t_(e,t,n){let r=L(e.text,40),a=xl(e.expr);return a===Ni?t.drop("badge expression is malformed"):r===void 0&&a===void 0?t.drop("badge needs text or an expression"):zy({kind:"badge",id:n,text:r,expr:a,tone:Cy(e.tone)})}function n_(e,t,n){let r=De(e.url);if(!r)return t.drop("image needs a literal https url");let a=L(e.alt,200);return a?{kind:"image",id:n,url:r,alt:a}:t.drop("image needs alt text")}function r_(e,t,n){let r=De(e.url);if(!r)return t.drop("link needs a literal https url");let a=L(e.text,80);return a?{kind:"link",id:n,text:a,url:r}:t.drop("link needs text")}function a_(e,t,n,r){let a=XL.includes(e.control)?e.control:null;if(!a)return t.drop("input control must be number, slider, select, checkbox or text");let o=Ey(e.state);if(!o||!Object.hasOwn(n.state,o))return t.drop("input needs a declared state name");let i=n.state[o],l=a==="number"||a==="slider"?"number":a==="checkbox"?"boolean":"string";if(i.type!==l)return t.drop(`a ${a} input needs a ${l} state entry`);if(a==="select"&&(!("options"in i)||!i.options?.length))return t.drop("a select input needs options on its state entry");if(a==="text"&&"options"in i&&i.options?.length)return t.drop("a text input can't change a state with options");let s=L(e.label,40);return s?{kind:"input",id:r,control:a,state:o,label:s}:t.drop("input needs a visible label")}function o_(e,t,n,r){let a=L(e.label,60);if(!a)return t.drop("button needs a label");let o=i_(e.action,t.at("action"),n);return o?{kind:"button",id:r,label:a,action:o}:null}function i_(e,t,n){if(!Hn(e))return t.drop("button needs an action");if(e.op==="reset")return{op:"reset"};if(e.op==="set"){let r=Ey(e.state);if(!r||!Object.hasOwn(n.state,r))return t.drop("set needs a declared state name");let a=xl(e.value);return a===Ni?t.drop("set value expression is malformed"):a===void 0?t.drop("set needs a value expression"):{op:"set",state:r,value:a}}if(e.op==="fill"){let r=L(e.message,300);if(!r)return t.drop("fill needs a message");if(Ve(r))return t.drop("a fill message can't start with / @ or ! or carry @-references");let a=l_(e.fields,n,t);return a?{op:"fill",message:r,fields:a}:null}return t.drop("a button action must be set, reset or fill")}function l_(e,t,n){if(e===void 0)return[];if(!Array.isArray(e))return n.drop("fill fields must be a list of state names");let r=[];for(let a of e){let o=Ey(a);if(!o||!Object.hasOwn(t.state,o))return n.drop("fill fields must name declared state entries");r.includes(o)||r.push(o)}return r.length>W4?n.drop(`fill keeps ${W4} fields`):r}function s_(e,t,n,r){let a=xl(e.test);if(a===Ni)return t.drop("when test expression is malformed");if(a===void 0)return t.drop("when needs a test expression");if(!Array.isArray(e.then))return t.drop("when needs a then list");if(e.else!==void 0&&!Array.isArray(e.else))return t.drop("else must be a list");let o={...n,depth:n.depth+1};return{kind:"when",id:r,test:a,then:Gs(e.then,t.at("then"),o),else:Array.isArray(e.else)?Gs(e.else,t.at("else"),o):[]}}function c_(e,t,n,r){if(n.inRepeat)return t.drop("a repeat cannot nest inside another repeat");let a=xl(e.items);if(a===Ni)return t.drop("repeat items expression is malformed");let o=a===void 0?"":a.get;if(!Tp(o)||!o.startsWith("data."))return t.drop("repeat items must reference a data list");let i=n.data[o.slice(5)];if(!Array.isArray(i))return t.drop("repeat items must reference a data list");let l=My(e.key);if(!l)return t.drop("repeat needs a key field name");if(!Array.isArray(e.template)||!e.template.length)return t.drop("repeat needs a template list");if(e.empty!==void 0&&!Array.isArray(e.empty))return t.drop("repeat empty must be a list");i.length>Rp&&t.drop(`repeat keeps the first ${Rp} items`);let s=i.slice(0,Rp);if(s.length&&!f_({key:l},s))return t.drop(`repeat needs a unique "${l}" on every item`);let c={...n,depth:n.depth+1,inRepeat:!0};return{kind:"repeat",id:r,items:a,key:l,template:Gs(e.template,t.at("template"),c),empty:Array.isArray(e.empty)?Gs(e.empty,t.at("empty"),c):[]}}function Q4(e,t){let n=t.items.get,r=e.data[n.slice(5)];return Array.isArray(r)?r.slice(0,Rp):[]}function u_(e,t,n){if(!Hn(e.spec))return t.drop("block needs a spec object");let r=e.spec.type;if(r==="include"||r==="widget")return t.drop(`widget can't embed ${r}`);if(!YL.includes(r))return t.drop("widget can embed stat, bar, chart, table or source");let a=r,o=h_(e.bindings,a,e.spec,t.at("bindings"));if(o===null)return null;let i=eA(e.spec);for(let l of Object.keys(o))Ny(i,l.split("/").slice(1),d_(a));return Ry(a,i)?{kind:"block",id:n,spec:e.spec,bindings:o}:t.drop(`embedded ${a} doesn't read`)}function h_(e,t,n,r){if(e===void 0)return{};if(!Hn(e))return r.drop("bindings must be an object of pointer \u2192 expression");let a={};for(let[o,i]of Object.entries(e)){let l=p_(o,t);if(!l){r.drop(`binding "${o}" is not allowed on ${t}`);continue}let s=xl(i);if(s===Ni){r.drop(`binding "${o}" is not a valid expression`);continue}if(s===void 0){r.drop(`binding "${o}" needs an expression`);continue}if(!l.exists(n)){r.drop(`binding "${o}" points outside the ${t}`);continue}a[o]=s}return a}function d_(e){return e==="bar"||e==="stat"||e==="chart"?0:" "}function p_(e,t){if(t==="stat")return e==="/value"?{exists:()=>!0}:null;if(t==="bar")return e==="/value"||e==="/max"?{exists:()=>!0}:null;if(t==="chart"){let n=/^\/series\/(\d+)\/data\/(\d+)$/.exec(e);if(!n)return null;let r=Number(n[1]),a=Number(n[2]);return{exists:o=>{let i=o.series;if(!Array.isArray(i)||!Hn(i[r]))return!1;let l=i[r].data;return Array.isArray(l)&&a<l.length}}}if(t==="table"){let n=/^\/rows\/(\d+)\/(\d+|[A-Za-z0-9_-]+)$/.exec(e);if(!n)return null;let r=Number(n[1]),a=n[2];return{exists:o=>{let i=o.rows;if(!Array.isArray(i))return!1;let l=i[r];return Array.isArray(l)?Number(a)<l.length:Hn(l)}}}return null}function xl(e){if(e!==void 0)return Np(e)===null?e:Ni}function Ey(e){let t=typeof e=="string"?e.trim():"",n=t.startsWith("state.")?t.slice(6):t;return Bp.test(n)&&!Ay.has(n)?n:void 0}function zy(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}function J4(e,t,n,r){let a=eA(e),o=[];for(let[i,l]of Object.entries(t)){let s=yl(l,n,r),c=i.split("/").slice(1);if(s.error){o.push(`${i}: ${s.error}`),c[0]!=="max"&&Ny(a,c,null);continue}let u=Ny(a,c,s.value);u&&o.push(`${i}: ${u}`)}return{spec:a,errors:o}}function Ny(e,t,n){let r=t[0];if(r==="value"||r==="max")return n===null?r!=="value"?"max needs a number":(e[r]=null,null):typeof n!="number"||!isFinite(n)?"not a finite number":r==="max"&&n<=0?"max must be above zero":(e[r]=n,null);if(r==="series"&&t.length===4){if(n!==null&&(typeof n!="number"||!isFinite(n)))return"a chart point must be a number or null";let a=e.series;if(!Array.isArray(a))return"the chart has no series";let o=a[Number(t[1])];return!Hn(o)||!Array.isArray(o.data)?"the chart point is outside the series":(o.data[Number(t[3])]=n,null)}if(r==="rows"&&t.length===3){if(!(n===null||typeof n=="string"||typeof n=="number"||typeof n=="boolean"))return"not a table cell";let o=e.rows;if(!Array.isArray(o))return"the table has no rows";let i=o[Number(t[1])];if(Array.isArray(i))return i[Number(t[2])]=n,null;if(Hn(i)){let l=Hn(i.cells)?i.cells:i;return l[t[2]]=n,null}return"the table row is outside the table"}return"not an allowed binding target"}function eA(e){return JSON.parse(JSON.stringify(e))}function Ry(e,t){let n=new Bs;switch(e){case"stat":return Cp(t,n);case"bar":return Ud(t,n);case"chart":return Mp(t,n);case"table":return zp(t,n);case"source":return Ep(t,n)}}function By(e,t){if(!Hn(t))return null;let n=t[e.key];return typeof n=="string"&&n?n:typeof n=="number"&&isFinite(n)?String(n):null}function f_(e,t){let n=new Set;for(let r of t){let a=By(e,r);if(a===null||n.has(a))return!1;n.add(a)}return!0}function Eu(e,t){let n=e.min+Math.round((t-e.min)/e.step)*e.step;return Math.min(e.max,Math.max(e.min,n))}function Oy(e){return Object.fromEntries(Object.entries(e).map(([t,n])=>[t,n.type==="number"?Eu(n,n.initial):n.initial]))}var le=S(C(),1);function tA({block:e}){return(0,le.jsx)(b_,{block:e},e.id)}function b_({block:e}){let{fill:t}=(0,na.useContext)(Se),{chatActions:n}=(0,na.useContext)(se),r=It(),a=`hb-widget-${(0,na.useId)().replace(/[^A-Za-z0-9_-]/g,"")}`,[o,i]=(0,na.useState)(()=>Oy(e.state)),l=(0,na.useMemo)(()=>_4(e.computed,{data:e.data,state:o}),[e,o]),s=u=>Object.hasOwn(e.computed,u)?{value:l.values[u],error:l.errors[u]??null}:void 0,c={block:e,remoteImages:r,chatActions:n,values:o,computed:l.values,uid:a,resolve:s,set:(u,d)=>i(h=>({...h,[u]:d})),reset:()=>i(Oy(e.state)),fill:t};return(0,le.jsx)("div",{className:"hb-widget",role:"group","aria-label":e.title,children:Ks(e.view,c,null,[])})}function Ks(e,t,n,r){return e.map(a=>(0,le.jsx)(na.Fragment,{children:m_(a,t,n,r)},`${r.join("/")}/${a.id}`))}function m_(e,t,n,r){let a={data:t.block.data,state:t.values,computed:t.computed,item:n},o=l=>yl(l??null,a,t.resolve),i=[...r,e.id];switch(e.kind){case"stack":case"row":case"surface":return(0,le.jsx)("div",{className:`hb-widget-${e.kind} hb-widget-gap-${e.gap??"md"}`,children:Ks(e.children,t,n,i)});case"grid":return(0,le.jsx)("div",{className:`hb-widget-grid hb-widget-grid-${e.columns} hb-widget-gap-${e.gap??"md"}`,children:Ks(e.children,t,n,i)});case"text":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,le.jsxs)("div",{className:`hb-widget-text hb-widget-tone-${e.tone??"plain"}`,children:[(0,le.jsx)(ce,{text:Op(l.value)}),l.error&&(0,le.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"number":{let l=o(e.expr);return(0,le.jsxs)("div",{className:`hb-widget-figure hb-widget-tone-${e.tone??"plain"}`,children:[e.label&&(0,le.jsx)("div",{className:"hb-widget-figure-label",children:e.label}),(0,le.jsx)("div",{className:"hb-widget-figure-value",children:l.error?"unavailable":typeof l.value=="number"?He(l.value,e.unit):Op(l.value)}),l.error&&(0,le.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"badge":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,le.jsxs)("div",{className:"hb-widget-badge",children:[(0,le.jsx)("span",{className:`hb-chip ${w_(e.tone)}`,children:Op(l.value)}),l.error&&(0,le.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"divider":return(0,le.jsx)("div",{className:"hb-divider",role:"separator"});case"image":return t.remoteImages?(0,le.jsx)("figure",{className:"hb-image",children:(0,le.jsx)("img",{src:e.url,alt:e.alt,loading:"lazy",referrerPolicy:"no-referrer"})}):(0,le.jsxs)("div",{className:"hb-widget-note",role:"note",children:[e.alt," (image unavailable)"]});case"link":return(0,le.jsx)($d,{type:"link",text:e.text,url:e.url});case"input":return g_(e.state,e.control,e.label,t,i);case"button":return(0,le.jsx)("div",{className:"hb-widget-button",children:(0,le.jsx)("button",{type:"button",className:"hb-pill",disabled:e.action.op==="fill"&&!t.chatActions,onClick:()=>x_(e.action,t,n,a),children:e.label})});case"when":{let l=o(e.test),s=l.value===!0?e.then:l.value===!1?e.else:[];return(0,le.jsxs)(le.Fragment,{children:[Ks(s,t,n,i),l.error&&(0,le.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"repeat":{let l=Q4(t.block,e);return l.length?(0,le.jsx)("div",{className:"hb-widget-repeat",children:l.map((s,c)=>{let u=By(e,s)??String(c),d=s!==null&&typeof s=="object"&&!Array.isArray(s)?s:null;return(0,le.jsx)(na.Fragment,{children:Ks(e.template,t,d,[...i,u])},u)})}):(0,le.jsx)(le.Fragment,{children:Ks(e.empty,t,n,i)})}case"block":return(0,le.jsx)(k_,{spec:e.spec,bindings:e.bindings,scope:a,resolve:t.resolve})}}function g_(e,t,n,r,a){let o=r.block.state[e],i=`${r.uid}-${a.join("-")}`,l=r.values[e];if(!o)return null;if(t==="checkbox"&&o.type==="boolean")return(0,le.jsxs)("label",{className:"hb-widget-field hb-widget-check",htmlFor:i,children:[(0,le.jsx)("input",{id:i,type:"checkbox",checked:l===!0,onChange:s=>r.set(e,s.target.checked)}),(0,le.jsx)("span",{className:"hb-widget-label",children:n})]});if(o.type==="number"&&(t==="number"||t==="slider")){let s=Eu(o,typeof l=="number"?l:o.initial);return(0,le.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,le.jsxs)("span",{className:"hb-widget-field-head",children:[(0,le.jsx)("span",{className:"hb-widget-label",children:n}),(0,le.jsx)("span",{className:"hb-widget-value",children:Ut(s)})]}),(0,le.jsx)("input",{id:i,className:t==="slider"?"hb-range":"hb-input",type:t==="slider"?"range":"number",min:o.min,max:o.max,step:o.step,value:s,onChange:c=>{let u=Number(c.target.value);c.target.value!==""&&isFinite(u)&&r.set(e,Eu(o,u))}})]})}return o.type==="string"&&t==="select"?(0,le.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,le.jsx)("span",{className:"hb-widget-label",children:n}),(0,le.jsx)("select",{id:i,className:"hb-input",value:typeof l=="string"?l:o.initial,onChange:s=>r.set(e,s.target.value),children:(o.options??[]).map(s=>(0,le.jsx)("option",{value:s,children:s},s))})]}):o.type==="string"?(0,le.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,le.jsx)("span",{className:"hb-widget-label",children:n}),(0,le.jsx)("input",{id:i,className:"hb-input",type:"text",maxLength:o.maxLength,value:typeof l=="string"?l:o.initial,onChange:s=>r.set(e,s.target.value.slice(0,o.maxLength))})]}):null}function y_(e,t){if(e.type==="number")return typeof t=="number"&&isFinite(t)?Eu(e,t):null;if(e.type==="boolean")return typeof t=="boolean"?t:null;if(typeof t!="string")return null;let n=t.slice(0,e.maxLength);return e.options&&!e.options.includes(n)?null:n}function x_(e,t,n,r){if(e.op==="reset"){t.reset();return}if(e.op==="fill"){t.chatActions&&t.fill(v_(e,t));return}let a=t.block.state[e.state];if(!a)return;let o=yl(e.value,{...r,item:n},t.resolve);if(o.error||o.value===null)return;let i=y_(a,o.value);i!==null&&t.set(e.state,i)}function v_(e,t){let n=e.fields.map(r=>`${t.block.state[r]?.label??r}: ${Op(t.values[r])}`);return n.length?`${e.message}

${n.join(`
`)}`:e.message}function Op(e){return typeof e=="number"?Ut(e):typeof e=="string"?e:typeof e=="boolean"?e?"true":"false":"unknown"}function w_(e){return e==="good"?"hb-chip-good":e==="warn"?"hb-chip-warn":e==="bad"?"hb-widget-chip-bad":e==="info"?"hb-chip-soft":"hb-chip-plain"}function k_({spec:e,bindings:t,scope:n,resolve:r}){let{spec:a,errors:o}=J4(e,t,n,r),i=Ry(e.type,a);return(0,le.jsxs)(le.Fragment,{children:[i&&S_(i),o.map(l=>(0,le.jsx)("div",{className:"hb-widget-note",role:"note",children:l},l))]})}function S_(e){switch(e.type){case"stat":return(0,le.jsx)(Ys,{item:e});case"bar":return(0,le.jsx)(Id,{...e});case"chart":return(0,le.jsx)(Us,{spec:e.spec});case"table":return(0,le.jsx)(wp,{...e});case"source":return(0,le.jsx)(Fs,{...e})}}var T_={info:"info",note:"info",neutral:"info",tip:"tip",success:"tip",good:"tip",idea:"tip",warn:"warn",warning:"warn",caution:"warn",danger:"warn",alert:"warn",error:"warn"};function nA(e,t){let n=z([e.tone,e.variant],20)?.toLowerCase()??"info",r=T_[n]??"info",a=z([e.title],80),o=Ye([e.text,e.body,e.message,e.content],400);return!o&&a&&(o=a,a=void 0),o?O({type:"callout",tone:r,title:a,text:o}):t.drop("callout needs text")}var Ly=S(G(),1);var oe=S(C(),1),N_={active:"good",done:"good",parked:"warn",archived:"neutral"},A_={good:"var(--hb-good)",warn:"var(--hb-warn)",bad:"var(--hb-warn)",neutral:"var(--hb-accent)"};function oA(e){return e===2||e==="auto"}function iA({items:e,columns:t,shelves:n}){let r=t===1?1:t===2?2:t===3?3:"auto";return n&&n.length?(0,oe.jsx)("div",{className:"hb-cards-shelves",children:n.map((a,o)=>(0,oe.jsx)(M_,{shelf:a,layout:r,path:`shelves.${o}.items`},o))}):(0,oe.jsx)(lA,{cards:e??[],layout:r,path:"items"})}function lA({cards:e,layout:t,path:n}){let r=oA(t)&&e.some(o=>o.span===2),a=(0,oe.jsx)("div",{className:r?`hb-cards hb-cards-${t} hb-cards-hero`:`hb-cards hb-cards-${t}`,children:e.map((o,i)=>(0,oe.jsx)(C_,{card:o,layout:t,id:`${n}.${i}`},i))});return t===3||r?(0,oe.jsx)("div",{className:"hb-cards-frame",children:a}):a}function M_({shelf:e,layout:t,path:n}){return(0,oe.jsxs)("section",{className:"hb-card-shelf","aria-label":e.label,children:[(0,oe.jsx)("h4",{className:"hb-card-shelf-label",children:e.label}),(0,oe.jsx)(lA,{cards:e.items,layout:t,path:n})]})}function C_({card:e,layout:t,id:n}){let{send:r}=(0,Ly.useContext)(Se),{chatActions:a,externalResources:o}=(0,Ly.useContext)(se),i=ct({info:e.info,title:e.infoTitle??e.title,id:n}),l=i.has?f=>{f.target.closest("a, button")||i.open()}:void 0,s=e.ring||e.metrics&&e.metrics.length,c=e.action,u=e.secondary,h=["hb-card",e.span===2&&oA(t)?"hb-card-wide":"",i.has?"hb-card-open":""].filter(Boolean).join(" "),p=(0,oe.jsxs)("article",{className:h,"aria-label":H_(e),onClick:l,children:[(0,oe.jsxs)("header",{className:"hb-card-head",children:[(0,oe.jsx)("div",{className:"hb-card-titles",children:(0,oe.jsx)("h3",{className:"hb-card-title",children:e.title})}),e.status&&(0,oe.jsx)("span",{className:`hb-card-chip hb-tone-${N_[e.status]??"neutral"}`,children:e.status}),e.tags&&e.tags.length>0&&(0,oe.jsx)("ul",{className:"hb-card-tags","aria-label":"tags",children:e.tags.map((f,y)=>(0,oe.jsx)("li",{className:"hb-card-tag",children:f},y))}),i.mark]}),s&&(0,oe.jsxs)("div",{className:"hb-card-band",children:[e.ring&&(0,oe.jsx)(O_,{ring:e.ring}),e.metrics&&e.metrics.length>0&&(0,oe.jsx)("dl",{className:"hb-card-metrics",children:e.metrics.map((f,y)=>(0,oe.jsxs)("div",{className:"hb-card-metric",children:[(0,oe.jsx)("dt",{children:f.label}),(0,oe.jsxs)("dd",{className:Dy(f.value)?"hb-tone-neutral":`hb-tone-${f.tone??"neutral"}`,children:[(0,oe.jsx)("span",{className:"hb-card-value",children:f.value}),f.trend&&f.trend.length>1&&(0,oe.jsx)(__,{values:f.trend})]})]},y))})]}),(0,oe.jsx)(E_,{card:e}),(0,oe.jsx)(R_,{card:e}),(e.freshness||e.stale||c||u)&&(0,oe.jsxs)("footer",{className:"hb-card-foot",children:[(0,oe.jsx)("span",{className:e.stale?"hb-card-fresh hb-card-fresh-dim":"hb-card-fresh",children:e.freshness??""}),e.stale&&(0,oe.jsx)("span",{className:"hb-card-stale",children:"stale"}),(c||u)&&(0,oe.jsxs)("span",{className:"hb-card-acts",children:[c&&(c.run?(0,oe.jsx)("button",{type:"button",className:"hb-card-action",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>r(c.run):void 0,children:c.label}):c.url?o?(0,oe.jsx)("a",{className:"hb-card-action",href:c.url,target:"_blank",rel:"noreferrer",children:c.label}):(0,oe.jsx)("button",{type:"button",className:"hb-card-action",disabled:!0,title:"External links unavailable here.",children:c.label}):null),u&&(u.run?(0,oe.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>r(u.run):void 0,children:u.label}):u.url?o?(0,oe.jsx)("a",{className:"hb-card-secondary",href:u.url,target:"_blank",rel:"noreferrer",children:u.label}):(0,oe.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!0,title:"External links unavailable here.",children:u.label}):null)]})]})]});return i.has?(0,oe.jsxs)(oe.Fragment,{children:[p,(0,oe.jsx)(Er,{peek:i.peek})]}):p}function E_({card:e}){let n=[["owner",e.owner],["milestone",e.milestone],["trend",e.trend],["budget",e.budget],["ARR",e.arr]].filter(([,r])=>r);return n.length?(0,oe.jsx)("dl",{className:"hb-card-facts",children:n.map(([r,a])=>(0,oe.jsxs)("div",{children:[(0,oe.jsx)("dt",{children:r}),(0,oe.jsx)("dd",{className:r==="trend"?z_(a):void 0,children:a})]},r))}):null}function z_(e){let t=e.trim(),n=t.startsWith("-")||/down|▼|↓/i.test(t),r=t.startsWith("+")||/up|▲|↑/i.test(t);return`hb-tone-${n?"bad":r?"good":"neutral"}`}function R_({card:e}){return e.needs?.text?(0,oe.jsxs)("p",{className:`hb-card-needs hb-tone-${e.needs.tone??"warn"}`,children:[(0,oe.jsx)("span",{className:"hb-card-dot"}),e.needs.text]}):D_(e)?(0,oe.jsxs)("p",{className:"hb-card-needs hb-tone-neutral",children:[(0,oe.jsx)("span",{className:"hb-card-dot"}),"unknown"]}):null}var B_={sm:52,md:64};function O_({ring:e}){let n=2*Math.PI*16,r=n/4*.9,a=e.label??(e.at!==void 0?e.stages[e.at]:"unknown"),o=A_[e.tone??"neutral"]??"var(--hb-accent)",i=e.size==="sm",l=B_[i?"sm":"md"];return(0,oe.jsxs)("div",{className:i?"hb-card-ring-wrap hb-card-ring-wrap-sm":"hb-card-ring-wrap",children:[(0,oe.jsxs)("svg",{className:i?"hb-card-ring hb-card-ring-sm":"hb-card-ring",viewBox:"0 0 40 40",width:l,height:l,role:"img","aria-label":aA(e),children:[(0,oe.jsx)("title",{children:aA(e)}),e.stages.map((s,c)=>{let u=e.at===c;return(0,oe.jsx)("circle",{cx:"20",cy:"20",r:16,fill:"none",stroke:u?o:"var(--hb-line-strong, var(--hb-line))",strokeOpacity:u?1:.55,strokeWidth:u?4.6:3,strokeLinecap:"round",strokeDasharray:`${r} ${n-r}`,transform:`rotate(${c*90-90} 20 20)`},c)})]}),(0,oe.jsx)("span",{className:"hb-card-ring-caption",title:a,children:a})]})}var sA=64,_y=20;function L_(e){let t=Math.min(...e),n=Math.max(...e),r=1.5,a=_y-2*r,o=l=>n===t?_y/2:r+(1-(l-t)/(n-t))*a,i=l=>l/(e.length-1)*sA;return e.map((l,s)=>`${s?"L":"M"}${rA(i(s))} ${rA(o(l))}`).join("")}function rA(e){return Math.round(e*10)/10}function __({values:e}){return(0,oe.jsx)("svg",{className:"hb-card-spark",viewBox:`0 0 ${sA} ${_y}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,oe.jsx)("path",{d:L_(e)})})}function Dy(e){return e.trim().toLowerCase()==="unknown"}function D_(e){let t=(e.metrics??[]).some(r=>Dy(r.value)),n=e.ring?.label?Dy(e.ring.label):!1;return t||n}function aA(e){let t=`Lifecycle ${e.stages.join(" to ")}`,n=e.at!==void 0?`, now ${e.stages[e.at]}`:"",r=e.label?`, health ${e.label}`:"";return`${t}${n}${r}`}function H_(e){let t=e.status?`, ${e.status}`:"",n=e.needs?.text?`, needs you: ${e.needs.text}`:"",r=e.tags&&e.tags.length?`, ${e.tags.join(", ")}`:"",a=e.stale?", stale":"";return`${e.title}${t}${n}${r}${a}`}var $_=14,I_=3,U_=3,j_=24,X_=["active","parked","done","archived"],Y_=["good","warn","bad","neutral"],F_=2,P_=60;function Hy(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return Y_.includes(t)?t:void 0}function q_(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return X_.includes(t)?t:void 0}function G_(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="sm"?"sm":t==="md"?"md":void 0}function uA(e,t,n,r){let a=ne([e.items,e.cards]),o=a?hA(a,t.at("items"),n,r):[],i=o.length?o:void 0,l=!i&&Array.isArray(e.shelves)?K_(e.shelves,t.at("shelves"),n,r):void 0;if(!i&&!l)return t.drop("cards needs items or shelves");let s=e.columns===1?1:e.columns===2?2:e.columns===3?3:void 0;return O({type:"cards",columns:s,items:i,shelves:l})}function hA(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=V_(o);if(!l){t.at(i).drop("card has no title");return}if([l.action,l.secondary].find(c=>c?.run&&Ve(c.run))){t.at(i).drop(kn);return}a.push({...l,...bt(o,t.at(i),n,r)})}),a.length?F(a,$_,t,"cards"):[]}function K_(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=o&&typeof o=="object"?L(o.label,60):void 0;if(!l){t.at(i).drop("shelf has no label");return}let s=Array.isArray(o.items)?hA(o.items,t.at(i).at("items"),n,r):[];if(!s.length){t.at(i).drop("shelf has no card with a title");return}a.push({label:l,items:s})}),a.length?a:void 0}function V_(e){if(!e||typeof e!="object")return null;let t=L(e.title,80);return t?O({title:t,id:L(e.id,40),status:q_(e.status),span:e.span===1||e.span===2?e.span:void 0,ring:Z_(e.ring),metrics:Q_(e.metrics),needs:tD(e.needs),freshness:L(e.freshness,60),stale:typeof e.stale=="boolean"?e.stale:void 0,tags:eD(e.tags),action:cA(e.action),secondary:cA(e.secondary),owner:L(e.owner,40),milestone:L(e.milestone,60),trend:L(e.trend,20),budget:L(e.budget,40),arr:L(e.arr,40)}):null}function W_(e){return typeof e=="string"&&e.trim()!==""?e.trim():void 0}function Z_(e){if(!e||typeof e!="object"||!Array.isArray(e.stages))return;let t=e.stages.filter(a=>typeof a=="string"&&a.trim()!=="").map(a=>a.trim()).slice(0,4);if(t.length!==4)return;let n=Number.isInteger(e.at)&&e.at>=0&&e.at<=3?e.at:void 0,r=G_(e.size);return O({stages:t,at:n,label:W_(e.label),tone:Hy(e.tone),size:r})}function Q_(e){if(!Array.isArray(e))return;let t=[];for(let n of e){if(!n||typeof n!="object")continue;let r=L(n.label,60),a=L(n.value,60)??(Y(n.value)!==null?String(n.value):void 0);if(!(!r||a===void 0)&&(t.push(O({label:r,value:a,tone:Hy(n.tone),trend:J_(n.trend)})),t.length>=I_))break}return t.length?t:void 0}function J_(e){if(!Array.isArray(e))return;let t=e.map(Y).filter(n=>n!==null);return t.length>=F_?t.slice(-P_):void 0}function eD(e){if(!Array.isArray(e))return;let t=[];for(let n of e){let r=L(n,j_);if(r&&t.push(r),t.length>=U_)break}return t.length?t:void 0}function tD(e){if(!e||typeof e!="object")return;let t=L(e.text,160);return t?O({text:t,tone:Hy(e.tone)}):void 0}function cA(e){if(!e||typeof e!="object")return;let t=L(e.label,60);if(t)return O({label:t,run:L(e.run,300),url:ES(e.url)})}var $y=S(G(),1);var Lt=S(C(),1),nD={todo:"\u25CB",doing:"\u25D0",blocked:"\u2715",done:"\u25CF"},rD={todo:"neutral",doing:"good",blocked:"bad",done:"good"},aD={low:"neutral",med:"warn",high:"bad"};function dA({items:e,title:t}){let{send:n}=(0,$y.useContext)(Se),{chatActions:r}=(0,$y.useContext)(se);return(0,Lt.jsxs)("figure",{className:"hb-tasks",children:[t&&(0,Lt.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,Lt.jsx)("ul",{className:"hb-task-list",children:e.map((a,o)=>(0,Lt.jsx)(oD,{task:a,id:`items.${o}`,onRun:r&&a.run?()=>n(a.run):void 0},o))})]})}function oD({task:e,id:t,onRun:n}){let r=ct({info:e.info,title:e.infoTitle??e.title,meta:[e.owner,e.due].filter(Boolean).join(" \xB7 ")||void 0,id:t}),a=e.status??"todo",o=(0,Lt.jsxs)(Lt.Fragment,{children:[(0,Lt.jsx)("span",{className:`hb-task-box hb-tone-${rD[a]}`,"aria-hidden":"true",children:nD[a]}),(0,Lt.jsxs)("span",{className:"hb-task-text",children:[(0,Lt.jsx)("span",{className:`hb-task-title${a==="done"?" hb-task-done":""}`,children:e.title}),(e.owner||e.due||e.priority)&&(0,Lt.jsxs)("span",{className:"hb-task-meta",children:[e.owner&&(0,Lt.jsx)("span",{className:"hb-task-owner",children:e.owner}),e.due&&(0,Lt.jsx)("span",{className:"hb-task-due",children:e.due}),e.priority&&(0,Lt.jsx)("span",{className:`hb-task-prio hb-tone-${aD[e.priority]}`,children:e.priority})]}),e.note&&(0,Lt.jsx)("span",{className:"hb-task-note",children:e.note})]})]}),i=`${e.title}, ${a}${e.owner?`, ${e.owner}`:""}`,l=e.run?(0,Lt.jsx)("button",{type:"button",className:"hb-task-hit",disabled:!n,title:n?void 0:"No chat here.",onClick:n,children:o}):r.has?(0,Lt.jsx)("div",{className:"hb-task-hit hb-task-static hb-task-open",onClick:r.open,children:o}):(0,Lt.jsx)("div",{className:"hb-task-hit hb-task-static",children:o});return(0,Lt.jsxs)("li",{className:r.has?"hb-task hb-task-has":"hb-task","aria-label":i,children:[l,r.mark,r.peek]})}var iD=40,lD=["todo","doing","blocked","done"],sD=["low","med","high"];function cD(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return lD.includes(t)?t:void 0}function uD(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return sD.includes(t)?t:void 0}function pA(e,t,n,r){let a=Array.isArray(e.items)?e.items:void 0;if(!a)return t.drop("tasks needs items");let o=[];return a.forEach((i,l)=>{let s=i&&typeof i=="object"?L(i.title,140):void 0;if(!s){t.at("items").at(l).drop("task needs a title");return}if(Ve(i.run)){t.at("items").at(l).drop(kn);return}o.push(O({title:s,owner:L(i.owner,40),due:L(i.due,40),status:cD(i.status),priority:uD(i.priority),note:L(i.note,200),run:L(i.run,300),...bt(i,t.at("items").at(l),n,r)}))}),o.length?O({type:"tasks",title:L(e.title,80),items:F(o,iD,t,"tasks")}):t.drop("tasks has no titled task")}var fA=S(G(),1);var Ao=S(C(),1);function bA({title:e,body:t,sources:n,model:r}){let{externalResources:a}=(0,fA.useContext)(se);return(0,Ao.jsxs)("figure",{className:"hb-result",children:[e&&(0,Ao.jsx)("figcaption",{className:"hb-result-title",children:e}),(0,Ao.jsx)("p",{className:"hb-result-body",children:t}),n&&n.length>0&&(0,Ao.jsx)("ul",{className:"hb-result-sources",children:n.map((o,i)=>(0,Ao.jsx)("li",{children:a&&o.url?(0,Ao.jsx)("a",{href:o.url,target:"_blank",rel:"noreferrer",children:o.label}):o.label},i))}),r&&(0,Ao.jsxs)("div",{className:"hb-result-model",children:["by ",r]})]})}var hD=6;function mA(e,t){let n=L(e.body,2e3);if(!n)return t.drop("result needs body text");let r=Array.isArray(e.sources)?e.sources.map(a=>{let o=a&&typeof a=="object"?L(a.label,80):void 0;return o?O({label:o,url:De(a.url)}):null}).filter(Boolean).slice(0,hD):[];return O({type:"result",title:L(e.title,80),body:n,sources:r.length?r:void 0,model:L(e.model,60)})}var Iy=S(G(),1);var wa=S(C(),1);function gA({items:e,title:t}){let{send:n}=(0,Iy.useContext)(Se),{chatActions:r}=(0,Iy.useContext)(se);return(0,wa.jsxs)("figure",{className:"hb-suggestions",children:[t&&(0,wa.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,wa.jsx)("ul",{className:"hb-sug-list",children:e.map((a,o)=>(0,wa.jsxs)("li",{className:"hb-sug",children:[(0,wa.jsx)("span",{className:"hb-sug-text",children:a.text}),a.reason&&(0,wa.jsx)("span",{className:"hb-sug-reason",children:a.reason}),(a.accept||a.skip)&&(0,wa.jsxs)("span",{className:"hb-sug-actions",children:[a.accept&&(0,wa.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-accept",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>n(a.accept):void 0,children:"Accept"}),a.skip&&(0,wa.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-skip",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>n(a.skip):void 0,children:"Skip"})]})]},o))})]})}var dD=20;function yA(e,t){let n=Array.isArray(e.items)?e.items:void 0;if(!n)return t.drop("suggestions needs items");let r=[];return n.forEach((a,o)=>{if(!a||typeof a!="object"){t.at("items").at(o).drop("suggestion needs text");return}let i=L(a.text,200);if(!i){t.at("items").at(o).drop("suggestion needs text");return}if(Ve(a.accept)||Ve(a.skip)){t.at("items").at(o).drop(kn);return}r.push(O({text:i,reason:L(a.reason,200),accept:L(a.accept,300),skip:L(a.skip,300)}))}),r.length?O({type:"suggestions",title:L(e.title,80),items:F(r,dD,t,"suggestions")}):t.drop("suggestions has no suggestion with text")}var xA=S(G(),1);var Ue=S(C(),1),vA={pending:void 0,active:"In progress",blocked:"Blocked",skipped:"Skipped"};function Uy(e,t){let n=t?"done":e.state?vA[e.state]?.toLowerCase()??e.state:"not started",r=e.sourceIds?.length?`, sources ${e.sourceIds.join(", ")}`:"";return`${e.text}, ${n}${r}`}function wA({title:e,numbered:t,items:n,ticked:r,path:a,density:o}){let[i,l]=gD(a,r,n.length),s=(0,xA.useId)(),c=i.length,u=c===n.length,d=n.filter((b,g)=>!i.includes(g)),h=d.filter(b=>b.state==="blocked").length,p=d.filter(b=>b.state==="skipped").length,f=n.some(b=>b.state)?bD(n,i):-1,y=o==="compact"&&!n.some(b=>b.info?.length);function x(b,g){let m=i.includes(g),v=m?void 0:b.state,w=v?vA[v]:void 0,k=`${s}-label-${g}`,T=w?`${s}-state-${g}`:void 0,A=b.owner?`${s}-owner-${g}`:void 0,E=b.note?`${s}-note-${g}`:void 0,M=b.sourceIds?.length?`${s}-source-${g}`:void 0,H=[T,A,E,M].filter(Boolean).join(" ")||void 0,I=["hb-check",m?"hb-check-on":v?`hb-check-${v}`:"",f===g?"hb-check-pointer":""];return(0,Ue.jsx)(pD,{item:b,id:`items.${g}`,children:(0,Ue.jsxs)("button",{type:"button",role:"checkbox","aria-checked":m,"aria-current":f===g?"step":void 0,"aria-labelledby":k,"aria-describedby":H,onClick:()=>l(g),className:I.join(" ").trim(),children:[(0,Ue.jsx)("span",{className:"hb-check-mark",children:m?(0,Ue.jsx)(Te,{name:"check",size:13,stroke:3}):t?g+1:null}),(0,Ue.jsxs)("span",{className:"hb-check-text",children:[(0,Ue.jsxs)("span",{className:"hb-check-line",children:[(0,Ue.jsx)("span",{className:"hb-check-label",id:k,children:(0,Ue.jsx)(ce,{text:b.text})}),w&&(0,Ue.jsx)("span",{className:"hb-check-state",id:T,children:w}),b.owner&&(0,Ue.jsx)("span",{className:"hb-check-owner",id:A,children:b.owner})]}),b.note&&(0,Ue.jsx)("span",{className:"hb-check-note",id:E,children:b.note}),b.sourceIds?.length&&(0,Ue.jsxs)("span",{className:"hb-check-source",id:M,children:["sources ",b.sourceIds.join(", ")]})]})]})},g)}return(0,Ue.jsxs)("div",{className:"hb-card hb-checklist",children:[(0,Ue.jsxs)("div",{className:"hb-checklist-head",children:[e&&(0,Ue.jsx)("span",{className:"hb-card-title",children:(0,Ue.jsx)(ce,{text:e})}),(0,Ue.jsx)("span",{className:u?"hb-checklist-count hb-checklist-count-done":"hb-checklist-count","aria-live":"polite",children:fD(c,n.length,h,p)})]}),(0,Ue.jsx)("div",{className:"hb-checklist-track","aria-hidden":"true",children:(0,Ue.jsx)("span",{className:"hb-checklist-fill",style:{transform:`scaleX(${c/(n.length||1)})`}})}),y&&(0,Ue.jsx)("div",{className:"hb-checklist-compact",role:"group","aria-label":e??"Phases",children:n.map((b,g)=>{let m=i.includes(g),v=m?void 0:b.state,w=["hb-check-seg",m?"hb-check-on":v?`hb-check-${v}`:"",f===g?"hb-check-pointer":""];return(0,Ue.jsx)("button",{type:"button",role:"checkbox","aria-checked":m,"aria-current":f===g?"step":void 0,"aria-label":Uy(b,m),title:Uy(b,m),onClick:()=>l(g),className:w.join(" ").trim(),children:(0,Ue.jsx)("span",{className:"hb-sr",children:Uy(b,m)})},g)})}),!y&&mD(n).map((b,g)=>b.label?(0,Ue.jsxs)("div",{className:"hb-checklist-group",role:"group","aria-labelledby":`${s}-group-${g}`,children:[(0,Ue.jsx)("div",{className:"hb-checklist-group-label",id:`${s}-group-${g}`,children:(0,Ue.jsx)(ce,{text:b.label})}),b.rows.map(({item:m,index:v})=>x(m,v))]},g):(0,Ue.jsx)("div",{className:"hb-checklist-plain",children:b.rows.map(({item:m,index:v})=>x(m,v))},g))]})}function pD({item:e,id:t,children:n}){let r=ct({info:e.info,title:e.infoTitle??e.text,id:t});return(0,Ue.jsxs)(Ue.Fragment,{children:[(0,Ue.jsxs)("div",{className:r.has?"hb-checklist-row hb-checklist-row-info":"hb-checklist-row",children:[n,r.mark]}),r.peek]})}function fD(e,t,n,r){let a=e===t?"All done":`${e} of ${t} done`,o=[n?`${n} blocked`:"",r?`${r} skipped`:""].filter(Boolean);return o.length?`${a}, ${o.join(", ")}`:a}function bD(e,t){let n=a=>!t.includes(a),r=e.findIndex((a,o)=>a.state==="active"&&n(o));return r>=0?r:e.findIndex((a,o)=>a.state==="pending"&&n(o))}function mD(e){let t=[];return e.forEach((n,r)=>{let a=t[t.length-1],o={item:n,index:r};n.group?a?.label===n.group?a.rows.push(o):t.push({label:n.group,rows:[o]}):a&&!a.label?a.rows.push(o):t.push({rows:[o]})}),t}function gD(e,t,n){let[r,a]=On({path:e,door:"always",standaloneDurable:!0,initial:()=>t,revive:o=>tT(o,n),stored:o=>o});return[r,o=>a(eT(r,o))]}var yD="item state is pending, active, done, blocked or skipped",xD={pending:"pending",todo:"pending","to do":"pending",active:"active","in progress":"active",doing:"active",done:"done",complete:"done",completed:"done",blocked:"blocked",skipped:"skipped"},vD=40;function SA(e,t,n,r){let a=wD(e,t,n,r);if(!a.length)return t.drop("checklist has no item with text");let o=F(a,vD,t,"items"),i=[],l=[];o.forEach((d,h)=>{i.push(O({text:d.text,group:d.group,id:d.id,state:d.state,owner:d.owner,note:d.note,sourceIds:d.sourceIds,info:d.info,infoTitle:d.infoTitle})),d.done&&l.push(h)});let s=e.numbered===!0||e.ordered===!0,c=z([e.title,e.label],80),u=SD(e.density);return O({type:"checklist",title:c,numbered:s,items:i,ticked:l,path:t.path,density:u})}function wD(e,t,n,r){let a=[];return ne([e.items,e.tasks,e.steps])?.forEach((l,s)=>{let c=kA(l,void 0,t.at("items").at(s),n,r);c?a.push(c):t.at("items").at(s).drop("item has no text")}),(ne([e.groups,e.sections])??[]).forEach((l,s)=>{let c=z([l?.label,l?.title,l?.name],60);(ne([l?.items,l?.tasks])??[]).forEach((d,h)=>{let p=kA(d,c,t.at("groups").at(s).at("items").at(h),n,r);p?a.push(p):t.at("groups").at(s).at("items").at(h).drop("item has no text")})}),a}function kA(e,t,n,r,a){if(typeof e=="string"){let c=z([e],160);return c?{text:c,group:t,done:!1}:null}if(!e||typeof e!="object")return null;let o=z([e.text,e.title,e.label,e.name],160);if(!o)return null;let i=z([e.group,e.section,e.category],60)??t,l=typeof e.id=="string"&&e.id.trim()?e.id.trim().slice(0,40):void 0,s=TD(e.state,n);return{text:o,group:i,id:l,done:e.done===!0||e.checked===!0||s==="done",state:s==="done"?void 0:s,owner:z([e.owner],40),note:z([e.note],120),sourceIds:kD(e.sourceIds??e.sources,n),...bt(e,n,r,a)}}function kD(e,t){if(!Array.isArray(e))return;let n=e.map(r=>typeof r=="string"&&r.trim()?r.trim().slice(0,40):void 0).filter(r=>r!==void 0).slice(0,4);return e.length>4&&t.drop("item keeps 4 source ids"),n.length?n:void 0}function SD(e){return typeof e=="string"&&e.trim().toLowerCase()==="compact"?"compact":void 0}function TD(e,t){if(e!=null){if(typeof e=="string"){let n=xD[e.trim().toLowerCase()];if(n)return n}t.drop(yD)}}var jy=S(G(),1);function TA(e){if(e<=4)return Math.max(1,e);let t=n=>e%n||n;return t(3)/3>t(4)/4?3:4}var Ft=S(C(),1);function NA({title:e,cards:t}){let n=It(),[r,a]=(0,jy.useState)(()=>t.map(()=>!1)),o=l=>a(s=>s.map((c,u)=>u===l?!c:c)),i=n&&t.some(l=>l.image);return(0,Ft.jsxs)("div",{className:"hb-flip",children:[e&&(0,Ft.jsx)("div",{className:"hb-card-title",children:e}),(0,Ft.jsx)("div",{className:i?"hb-flip-grid hb-flip-tall":"hb-flip-grid",style:{"--hb-flip-cols":TA(t.length)},children:t.map((l,s)=>(0,Ft.jsx)(ND,{card:l,place:`${s+1} of ${t.length}`,turned:r[s]===!0,onTurn:()=>o(s)},s))})]})}function ND({card:e,place:t,turned:n,onTurn:r}){let a=It(),[o,i]=(0,jy.useState)(!1),l=a&&e.image&&!o?e.image:void 0,s=n?`${e.front}: ${e.back}`:`${e.front}, tap to see the answer`;return(0,Ft.jsx)("button",{type:"button",className:"hb-flip-card",onClick:r,"aria-pressed":n,"aria-label":s,children:(0,Ft.jsxs)("span",{className:n?"hb-flip-inner hb-flip-turned":"hb-flip-inner",children:[(0,Ft.jsxs)("span",{className:"hb-flip-face hb-flip-front",children:[(0,Ft.jsx)("span",{className:"hb-flip-label",children:t}),(0,Ft.jsx)("span",{className:"hb-flip-question",children:(0,Ft.jsx)(ce,{text:e.front})}),(0,Ft.jsxs)("span",{className:"hb-flip-foot",children:[(0,Ft.jsx)("span",{children:"Tap to turn"}),(0,Ft.jsx)("span",{"aria-hidden":"true",children:"\u21BB"})]})]}),(0,Ft.jsxs)("span",{className:"hb-flip-face hb-flip-back",children:[l&&(0,Ft.jsx)("img",{src:l,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,Ft.jsx)("span",{className:"hb-flip-label",children:"Answer"}),(0,Ft.jsx)("span",{className:"hb-flip-answer",children:(0,Ft.jsx)(ce,{text:e.back})})]})]})})}var AD=140,MD=260;function AA(e,t){let n=Array.isArray(e.cards)?e.cards:[],r=[];return n.forEach((a,o)=>{let i=Ye([a?.front,a?.question],AD),l=Ye([a?.back,a?.answer],MD);if(!i||!l){t.at("cards").at(o).drop("card needs a front and a back");return}r.push(O({front:i,back:l,image:De(a.image)}))}),r.length?O({type:"flip",title:L(e.title,60),cards:F(r,12,t,"cards")}):t.drop("flip has no cards")}var Me=S(G(),1);var CD=["title","section","statement","number","points","compare","visual"];function MA(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return CD.find(n=>n===t)}function Lp(e){return e.children||e.points?!1:e.picture===void 0||e.picture.kind==="icon"}function Ai(e){if(e.points)return e.points;if(e.children?.length!==1)return[];let[t]=e.children;if(t.type!=="list"||t.title||t.items.length>6)return[];let n=[];for(let r of t.items){let{title:a,subtitle:o,...i}=r;if(Object.keys(i).length>0)return[];o?n.push({head:a,detail:o}):n.push({head:a})}return n}function ED(e,t){return e==="number"?t.children===void 0&&t.picture?.kind==="figure":e==="points"?Ai(t).length>0:e==="compare"?t.children?.length===2:e==="visual"?t.children!==void 0||t.picture!==void 0&&t.picture.kind!=="icon"&&t.picture.kind!=="figure":Lp(t)}function CA(e,t,n){return e.layout&&ED(e.layout,e)?e.layout:e.cover?"title":Lp(e)?t===0||t===n-1?"title":!e.text&&!e.picture&&e.title.length<=32?"section":"statement":e.children===void 0&&e.picture?.kind==="figure"?"number":Ai(e).length>0&&(e.children===void 0||e.points===void 0)?"points":e.children?.length===2&&e.children[0].type===e.children[1].type?"compare":"visual"}var zD=new Set(["chart","motion","drawing","images","heatmap","layers","flip","calculator"]);function EA(e){if(e.points)return!0;if(e.children){let[n]=e.children;return n.type==="calculator"&&n.chart||n.type==="flip"&&n.cards.length>4?!1:e.children.length===1&&zD.has(n.type)}let t=e.picture?.kind;return t==="photo"||t==="bars"||t==="line"}function Mo(e,t,n){return Math.max(e,Math.min(n,t))}function Xy(e,t){return e<=0?.75:t==="tall"?Mo(.9,e/390,1.2):e/960}var RD=new Set(["chart","motion","heatmap","layers","simulate","calculator","drawing"]),BD=new Set(["kpis","stat","progress","list","callout","quote","streak","text"]);function zA(e,t,n,r){let a;return n==="tall"?a=Mo(1,1.05*t,1.15):e.type==="chart"&&(e.spec.type==="pie"||e.spec.type==="donut")?a=Mo(1,1.05*t,1.6):e.type==="flow"?a=Mo(1,1.6*t-.08*t*Math.max(0,e.nodes.length-4),2.4):RD.has(e.type)?a=Mo(1,1.3*t,1.6):e.type==="kpis"&&e.items.length>3?a=Mo(1.1,1.6*t,2.6):BD.has(e.type)?a=Mo(1.25,1.9*t,3):a=Mo(1,1.3*t,2.2),r&&(a=Math.max(1,a*.85)),Math.round(a*100)/100}function RA(e,t){return e==="tall"?t:t.map(n=>n.type==="flow"&&n.direction==="down"&&n.nodes.length<=6?{...n,direction:"right"}:n)}function BA(e){if(e.type!=="timeline")return;let t=e.groups.reduce((n,r)=>n+r.items.length,0);return t>12?"packed":t>6?"crowded":t>3?"two":"one"}function OA(e,t,n,r,a){if(t==="tall")return 240;let o=.42;return n?o=.56:r>1&&(o=.34),a&&(o*=.8),Math.round(Mo(150,e*o,560))}function LA(e,t){let n=72;return e.length<=6?n=156:e.length<=9?n=132:e.length<=12&&(n=100),t==="tall"?Math.round(n*.55):n}var OD=4500,LD=14e3,_A=45,_D=4e3,DD=9500,HD=300,$D=350,ID=450,UD=10,jD=2e3;function XD(e){let t=0;for(let r of e.children??[]){if(r.type!=="list")continue;let a=r.items.length;r.title&&(a+=1),t=Math.max(t,a)}if(t===0)return 0;let n=Math.min(t,UD);return HD+(n-1)*$D+ID}function Yy(e){let t=(e.title.length+(e.text?.length??0))*_A,n=t;return e.children?.some(r=>r.type==="motion")?n=t+DD:e.children&&(n=t+Math.max(_D,XD(e)+jD)),Math.max(OD,Math.min(LD,n))}function Fy(e){return 1400+(e.head.length+(e.detail?.length??0))*_A}function DA(e){let t=Yy(e);for(let n of Ai(e).slice(0,-1))t+=Fy(n);return t}function HA(e){let t=/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/.exec(e.trim());if(!t)return null;let n=1;return t[4]!==void 0&&(n=Number(t[4])),[Number(t[1]),Number(t[2]),Number(t[3]),n]}function YD(e){let t=HA(e);if(t)return t[3]===1;if(!e||e==="transparent")return!1;let n=/\/\s*([\d.]+%?)\s*\)$/.exec(e);return n?n[1]==="1"||n[1]==="100%":!0}function FD(e){let t=HA(e);if(!t)return!1;let[n,r,a]=t;return(n*299+r*587+a*114)/1e3>140}function $A(e,t){for(let n of e)if(YD(n))return n;return FD(t)?"#111214":"#ffffff"}function IA(e){let t=[];for(let n=e;n;n=n.parentElement)t.push(getComputedStyle(n).backgroundColor);return t}var Py=[{theme:"plain",name:"Plain"},{theme:"ink",name:"Ink"},{theme:"paper",name:"Paper"},{theme:"signal",name:"Signal"}],UA={light:"plain",white:"plain",default:"plain",minimal:"plain",report:"plain",dark:"ink",black:"ink",night:"ink",pitch:"ink",serif:"paper",warm:"paper",book:"paper",classic:"paper",history:"paper",bold:"signal",blue:"signal",keynote:"signal",talk:"signal"};function _p(e){if(typeof e!="string")return;let t=e.trim().toLowerCase(),n=Py.find(r=>r.theme===t);if(n)return n.theme;if(Object.hasOwn(UA,t))return UA[t]}var PD=new Set(["chart","kpis","stat","table","progress","motion","heatmap","calculator","simulate"]);function qD(e){if(e.children)return e.children.some(n=>PD.has(n.type));let t=e.picture?.kind;return t==="figure"||t==="bars"||t==="line"}function jA(e){if(e.theme)return e.theme;let t=e.slides.filter(r=>!r.cover);return t.filter(qD).length*2<t.length?"paper":"plain"}function XA(e,t){return e==="signal"&&(t==="title"||t==="section"||t==="number")}var Co=S(G(),1);var vl=S(C(),1);function YA({theme:e,pick:t}){let[n,r]=(0,Co.useState)(!1),a=(0,Co.useRef)(null),o=(0,Co.useRef)(null),i=(0,Co.useId)();(0,Co.useEffect)(()=>{if(!n)return;let s=c=>{a.current?.contains(c.target)||r(!1)};return document.addEventListener("pointerdown",s),()=>document.removeEventListener("pointerdown",s)},[n]);function l(s){s.key!=="Escape"||!n||(s.preventDefault(),s.stopPropagation(),r(!1),o.current?.focus())}return(0,vl.jsxs)("div",{className:"hb-story-themes",ref:a,onKeyDown:l,children:[(0,vl.jsx)("button",{type:"button",className:"hb-story-present",ref:o,"aria-expanded":n,"aria-controls":i,onClick:()=>r(!n),children:"Theme"}),n&&(0,vl.jsx)("div",{className:"hb-story-theme-row",id:i,role:"group","aria-label":"Theme of this story",children:Py.map(s=>(0,vl.jsxs)("button",{type:"button",className:"hb-story-theme","aria-pressed":s.theme===e,onClick:()=>t(s.theme),children:[(0,vl.jsx)("span",{className:"hb-story-swatch","data-swatch":s.theme,"aria-hidden":"true",children:"Aa"}),s.name]},s.theme))})]})}function Dp(e){let t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"?!0:e.isContentEditable===!0}var _=S(C(),1),GD=110,KD=1600,VD=200,Hp=99,WD=560;function Gy(e){return{"--hb-story-i":e}}function FA(e,t){Array.from(e.children).forEach((n,r)=>{n.style.setProperty("--hb-story-shown",String(a4(r,t)))})}function ZD(e){let t=document.documentElement;if(typeof t.requestFullscreen!="function"||document.fullscreenElement){e(!1);return}let n=!1,r=o=>{n||(n=!0,window.clearTimeout(a),e(o))},a=window.setTimeout(()=>r(!1),QD);t.requestFullscreen().then(()=>r(!0),()=>r(!1))}var QD=800,JD=2500,qy="button, a, summary, [role=button], [role=slider], [role=checkbox], [role=switch], [role=radio], [role=tab], [role=option]";function GA(e){let[t,n]=On({door:"identity",field:".theme",initial:()=>null,revive:r=>_p(r)??null,stored:r=>r});return(0,_.jsx)(KA,{...e,theme:t??jA(e),pickTheme:r=>n(r,!0)})}function KA({title:e,slides:t,transition:n,draw:r,theme:a,pickTheme:o,showing:i,onLeave:l}){let s=(0,Me.useRef)(null),c=(0,Me.useRef)(null),u=(0,Me.useRef)(null),d=(0,Me.useRef)(null),[h,p]=(0,Me.useState)(i?.startAt??0),[f,y]=(0,Me.useState)({how:"forward",left:null}),[x,b]=(0,Me.useState)(Hp),[g,m]=(0,Me.useState)({shape:"wide",width:0,height:0}),[v,w]=(0,Me.useState)(null),[k,T]=(0,Me.useState)(0),[A,E]=(0,Me.useState)(!1),[M,H]=(0,Me.useState)(!1),I=(0,Me.useRef)(0),N=(0,Me.useRef)(i?.filled??!1),U=t.length,j=Math.min(h,U-1),Z=i!==void 0,P=t.map((W,ae)=>CA(W,ae,U)),Q=Ai(t[j]).length,ge=Math.min(x,Q),J=(0,Me.useRef)(j);J.current=j;let ee=(0,Me.useRef)(la);ee.current=la;let $=i?.startAt;(0,Me.useLayoutEffect)(()=>{let W=c.current;if($===void 0||!W)return;typeof W.showModal=="function"?W.open||W.showModal():W.setAttribute("open","");let ae=u.current;ae&&(ae.scrollLeft=$*ae.clientWidth,ae.focus({preventScroll:!0}));let Le=Gr();I.current=Le;let tn=Or=>{Or.key==="Escape"&&!Ln(Le)&&Or.preventDefault()};return window.addEventListener("keydown",tn,!0),()=>{window.removeEventListener("keydown",tn,!0),Kr(Le),typeof W.close=="function"&&W.open&&W.close()}},[$]),(0,Me.useEffect)(()=>{if($===void 0)return;let W=()=>{let ae=c.current;if(document.fullscreenElement)!N.current&&ae?.open&&typeof ae.showModal=="function"&&(N.current=!0,ae.close(),ae.showModal(),u.current?.focus({preventScroll:!0}));else{let Le=N.current;N.current=!1,Le&&Ln(I.current)&&!ae?.querySelector("[aria-expanded=true][aria-controls]")&&ee.current()}};return document.addEventListener("fullscreenchange",W),()=>{document.removeEventListener("fullscreenchange",W),N.current&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}},[$]),(0,Me.useEffect)(()=>{let W=c.current;if($===void 0||!W)return;let ae=0,Le=()=>{H(!1),window.clearTimeout(ae),ae=window.setTimeout(()=>H(!0),JD)};return Le(),W.addEventListener("pointermove",Le),W.addEventListener("pointerdown",Le),()=>{window.clearTimeout(ae),W.removeEventListener("pointermove",Le),W.removeEventListener("pointerdown",Le)}},[$]),(0,Me.useLayoutEffect)(()=>{let W=u.current,ae=W?.parentElement;if(!W||!ae)return;let Le=()=>{let Or=ae.clientWidth;if(Or<=0)return;let Yu="wide";Or<WD&&(Yu="tall"),ae.dataset.shape=Yu;let of=W.clientWidth,Wx=W.clientHeight;m(Fu=>Fu.shape===Yu&&Fu.width===of&&Fu.height===Wx?Fu:{shape:Yu,width:of,height:Wx}),W.scrollLeft=J.current*of};if(Le(),typeof ResizeObserver!="function")return;let tn=new ResizeObserver(Le);return tn.observe(ae),()=>tn.disconnect()},[]),(0,Me.useEffect)(()=>{let W=u.current;if(!W)return;let ae=0,Le=()=>{let Or=r4(W.scrollLeft,W.clientWidth,U);Or!==J.current&&(y({how:"swipe",left:null}),b(Hp),p(Or))},tn=()=>{d.current&&FA(d.current,dy(W.scrollLeft,W.clientWidth,0)),window.clearTimeout(ae),ae=window.setTimeout(Le,GD)};return W.addEventListener("scroll",tn,{passive:!0}),()=>{W.removeEventListener("scroll",tn),window.clearTimeout(ae)}},[U]),(0,Me.useLayoutEffect)(()=>{let W=u.current;!W||!d.current||FA(d.current,dy(W.scrollLeft,W.clientWidth,j))},[U,j]);function K(W,ae="jump"){let Le=Math.max(0,Math.min(U-1,W));Le!==j&&y({how:ae,left:j}),b(ae==="forward"&&Z?1:Hp),p(Le);let tn=u.current;if(!tn)return;let Or=document.activeElement;Le!==j&&Or&&Or!==tn&&tn.contains(Or)&&tn.focus({preventScroll:!0}),tn.scrollLeft=Le*tn.clientWidth}function pe(){Z&&ge<Q?b(ge+1):j<U-1&&K(j+1,"forward")}function _e(){Z&&Q>1&&ge>1?b(ge-1):j>0&&K(j-1,"back")}let he=Yy(t[j]);ge<Q&&(he=Fy(Ai(t[j])[ge-1])),(0,Me.useEffect)(()=>{if(!A)return;let W=window.setTimeout(ae,he);function ae(){document.hidden||!Ln(I.current)?W=window.setTimeout(ae,1e3):j>=U-1&&ge>=Q?E(!1):pe()}return()=>window.clearTimeout(W)},[A,j,U,he,ge,Q]);function Ze(W){if(W.defaultPrevented)return;let ae=W.target;if(!Dp(ae)){if(W.key==="ArrowRight")pe();else if(W.key==="ArrowLeft")_e();else if(Z)if(W.key==="PageDown")pe();else if(W.key==="PageUp")_e();else if(W.key==="Home"&&!ae.closest(qy))K(0);else if(W.key==="End"&&!ae.closest(qy))K(U-1);else if((W.key===" "||W.key==="Enter")&&!ae.closest(qy))W.shiftKey?_e():pe();else return;else return;W.preventDefault()}}function Tt(W){if(!Z||W.defaultPrevented||W.target.closest("button, a, input, select, textarea, summary, .hb-story-block")||window.getSelection()?.toString())return;let Le=W.currentTarget.getBoundingClientRect();W.clientX-Le.left<Le.width/3?_e():pe()}function Ja(){let W=s.current;if(!W)return;let ae=$A(IA(W.parentElement??W),getComputedStyle(W.parentElement??W).color);ZD(Le=>w({startAt:j,ground:ae,filled:Le}))}function zi(W){w(null),T(k+1),K(W)}function la(){l?.(j)}function Ol(){!A&&j>=U-1&&K(0),E(!A)}let nc=e??"Story",rc=0,X=t.map((W,ae)=>{P[ae]==="section"&&(rc+=1);let Le=ae===j&&v===null,tn=Hp;return Le&&Z&&(tn=ge),(0,_.jsx)(r7,{slide:W,on:Le,index:ae,count:U,deckTitle:e,layout:P[ae],section:rc,stage:g,out:tn,steps:Z,arrival:Le?f.how:void 0,leaving:f.left===ae&&ae!==j,theme:a,draw:r},`${ae}-${k}`)}),V=XA(a,P[j]),ve="hb-story";Z&&(ve="hb-story hb-story-showing");let xe="hb-story-card";(a==="ink"||V)&&(xe="hb-story-card dark");let en=Ze,Xn;Z&&(en=void 0,Xn=Ze);let Lo=t[0].cover||P[0]==="title",Ri=`Slide ${j+1} of ${U}: ${t[j].title}`;Z&&Q>1&&(Ri+=`, point ${ge} of ${Q}`);let ac=(0,_.jsxs)("div",{className:ve,"data-at":j,"data-playing":A,"data-deck":a,"data-flood":V,"data-idle":Z&&M,ref:s,onKeyDown:Xn,children:[e&&!Z&&!Lo&&(0,_.jsx)("div",{className:"hb-card-title",children:e}),(0,_.jsxs)("div",{className:xe,role:"group","aria-roledescription":"story","aria-label":nc,children:[(0,_.jsxs)("div",{className:"hb-story-progress",children:[t.map((W,ae)=>{let Le="hb-story-seg";return(ae<j||ae===j&&!A)&&(Le="hb-story-seg hb-story-seg-done"),ae===j&&A&&(Le="hb-story-seg hb-story-seg-filling"),(0,_.jsx)("button",{type:"button",className:Le,style:{"--hb-story-stay":`${DA(t[j])}ms`},"aria-label":`Slide ${ae+1} of ${U}: ${W.title}`,"aria-current":ae===j,onClick:()=>K(ae)},ae)}),Z&&(0,_.jsx)("button",{type:"button",className:"hb-story-arrow hb-story-close","aria-label":"Close",onClick:la,children:(0,_.jsx)(e7,{})})]}),(0,_.jsxs)("div",{className:"hb-story-track",ref:u,role:"group",tabIndex:0,onKeyDown:en,onClick:Tt,"data-transition":n??"slide",style:{"--hb-story-count":U,"--hb-story-u":`${Xy(g.width,g.shape)}px`},"aria-label":`${nc}. The arrow keys move between slides.`,children:[(0,_.jsx)("div",{className:"hb-story-stack",ref:d,children:X}),t.map((W,ae)=>(0,_.jsx)("div",{className:"hb-story-pane",style:{gridColumn:ae+1},"aria-hidden":"true"},ae))]}),(0,_.jsx)("span",{className:"hb-story-live","aria-live":"polite",children:Ri}),(0,_.jsxs)("div",{className:"hb-story-nav",children:[(0,_.jsxs)("span",{className:"hb-story-count","aria-hidden":"true",children:[j+1," of ",U]}),(0,_.jsx)(YA,{theme:a,pick:o}),!Z&&(0,_.jsxs)("button",{type:"button",className:"hb-story-present",onClick:Ja,children:[(0,_.jsx)(t7,{}),"Present"]}),Z&&(0,_.jsx)("button",{type:"button",className:"hb-story-present","aria-pressed":A,onClick:Ol,children:A?"Pause":"Play"}),(0,_.jsx)("button",{type:"button",className:"hb-story-arrow","aria-label":"Previous slide",disabled:j===0&&(!Z||ge<=1),onClick:_e,children:(0,_.jsx)(PA,{back:!0})}),(0,_.jsx)("button",{type:"button",className:"hb-story-arrow","aria-label":"Next slide",disabled:j===U-1&&ge>=Q,onClick:pe,children:(0,_.jsx)(PA,{})})]})]}),v&&(0,_.jsx)(KA,{title:e,type:"story",slides:t,transition:n,draw:r,theme:a,pickTheme:o,showing:v,onLeave:zi})]});return i?(0,_.jsx)("dialog",{className:"hb-story-show",ref:c,"aria-label":nc,style:{"--hb-story-ground":i.ground},onCancel:W=>{W.preventDefault(),la()},onClose:W=>{W.currentTarget.open||la()},children:ac}):ac}function e7(){return(0,_.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:(0,_.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})})}function t7(){return(0,_.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_.jsx)("path",{d:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"})})}function PA({back:e=!1}){let t="m9 5 7 7-7 7";return e&&(t="m15 5-7 7 7 7"),(0,_.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_.jsx)("path",{d:t})})}function n7(e){let t=0;for(let n of e.querySelectorAll(":scope > *, :scope > .hb-story-blocks > *"))n.classList.contains("hb-story-blocks")||(t=Math.max(t,n.offsetTop+n.offsetHeight));return t}function r7({slide:e,on:t,index:n,count:r,deckTitle:a,layout:o,section:i,stage:l,out:s,steps:c,arrival:u,leaving:d,theme:h,draw:p}){let f=(0,Me.useRef)(null),[y,x]=(0,Me.useState)("fits"),b=y!=="fits",[g,m]=(0,Me.useState)(0);(0,Me.useEffect)(()=>{x("fits")},[l.width,l.height,h]),(0,Me.useEffect)(()=>{let E=f.current;if(!t||!E||typeof ResizeObserver!="function")return;let M=new ResizeObserver(()=>m(H=>H+1));for(let H of E.querySelectorAll(":scope > *, :scope > .hb-story-blocks > *"))M.observe(H);return()=>M.disconnect()},[t,e]),(0,Me.useEffect)(()=>{if(y==="scrolls"||l.width===0)return;let E=requestAnimationFrame(()=>{E=requestAnimationFrame(()=>{let M=f.current;if(!M)return;let H=n7(M)>M.clientHeight+2;y==="fits"&&(H||M.scrollWidth>M.clientWidth+2)?x("dense"):y==="dense"&&H&&x("scrolls")})});return()=>cancelAnimationFrame(E)},[y,t,l.width,l.height,h,g]);let v=Ai(e),w=EA(e),k=e.text&&(0,_.jsx)("p",{className:"hb-story-text",children:(0,_.jsx)(ce,{text:e.text})}),T=e.button&&(0,_.jsx)(a7,{button:e.button,on:t}),A;if(o==="number"&&e.picture?.kind==="figure"){let{value:E,unit:M,label:H}=e.picture,I={"--hb-story-size":LA(He(E,M),l.shape)};A=(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)("h3",{className:"hb-story-title",children:e.title}),(0,_.jsxs)("div",{className:"hb-story-figure",style:I,children:[(0,_.jsx)("span",{className:"hb-story-figure-number",children:(0,_.jsx)(VA,{to:E,unit:M,on:t})}),(0,_.jsx)("span",{className:"hb-story-figure-rule","aria-hidden":"true"}),H&&(0,_.jsx)("span",{className:"hb-story-figure-label",children:H})]}),k,T]})}else if(o==="title"||o==="section"||o==="statement")A=(0,_.jsxs)("div",{className:"hb-story-words",children:[e.picture?.kind==="icon"&&(0,_.jsx)(u7,{icon:e.picture.icon}),o==="section"&&(0,_.jsx)("span",{className:"hb-story-section","aria-hidden":"true",children:String(i).padStart(2,"0")}),o==="title"&&e.picture?.kind!=="icon"&&(0,_.jsx)("span",{className:"hb-story-words-rule","aria-hidden":"true"}),(0,_.jsx)("h3",{className:"hb-story-title",children:e.title}),k,e.by&&(0,_.jsx)("p",{className:"hb-story-by",children:e.by}),T]});else if(o==="points")A=(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)("h3",{className:"hb-story-title",children:e.title}),k,(0,_.jsx)(qA,{points:v,out:s,steps:c}),T]});else{let E=OA(l.height,l.shape,w||o==="compare",e.children?.length??1,b),M=RA(l.shape,e.children??[]),H=p(M);A=(0,_.jsxs)(_.Fragment,{children:[(0,_.jsxs)("div",{className:"hb-story-words",children:[(0,_.jsx)("h3",{className:"hb-story-title",children:e.title}),k,e.points&&(0,_.jsx)(qA,{points:e.points,out:s,steps:c}),w&&T]}),(0,_.jsx)("div",{className:"hb-story-blocks",children:(0,_.jsx)(Is.Provider,{value:t,children:(0,_.jsxs)(vo.Provider,{value:l.height>0?E:null,children:[H.map((I,N)=>(0,_.jsx)("div",{className:"hb-story-block","data-kind":M[N].type,"data-timeline":BA(M[N]),style:{"--hb-px":`${zA(M[N],Xy(l.width,l.shape),l.shape,b)}px`},children:I},N)),!e.children&&e.picture&&(0,_.jsx)("div",{className:"hb-story-stage","data-kind":e.picture.kind,children:(0,_.jsx)(o7,{picture:e.picture,on:t})})]})})}),!w&&T]})}return(0,_.jsxs)("section",{className:"hb-story-slide","data-on":t,"data-layout":o,"data-beside":o==="visual"&&w,"data-dense":b,"data-scrolls":y==="scrolls","data-arrival":u,"data-leaving":d,"aria-hidden":!t,inert:!t,"aria-label":`Slide ${n+1} of ${r}`,children:[(0,_.jsx)("div",{className:"hb-story-body",ref:f,children:A}),o!=="title"&&(0,_.jsxs)("div",{className:"hb-story-footer","aria-hidden":"true",children:[(0,_.jsx)("span",{children:a}),(0,_.jsx)("span",{children:n+1})]})]})}function qA({points:e,out:t,steps:n}){return(0,_.jsx)("ul",{className:"hb-story-points","data-many":e.length>4,"data-steps":n,children:e.map((r,a)=>(0,_.jsxs)("li",{className:"hb-story-point","data-out":a<t,style:Gy(a),children:[(0,_.jsx)("span",{className:"hb-story-point-head",children:(0,_.jsx)(ce,{text:r.head})}),r.detail&&(0,_.jsx)("span",{className:"hb-story-point-detail",children:(0,_.jsx)(ce,{text:r.detail})})]},a))})}function a7({button:e,on:t}){let{send:n}=(0,Me.useContext)(Se),{chatActions:r}=(0,Me.useContext)(se),a=-1;return t&&(a=0),(0,_.jsx)("div",{className:"hb-story-foot",children:(0,_.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",tabIndex:a,title:r?e.run:"No chat here.",disabled:!r,onClick:r?()=>n(e.run):void 0,children:e.label})})}function o7({picture:e,on:t}){return e.kind==="bars"?(0,_.jsx)(i7,{items:e.items,unit:e.unit,highlight:e.highlight,on:t}):e.kind==="line"?(0,_.jsx)(l7,{data:e.data,x:e.x,unit:e.unit,highlight:e.highlight}):e.kind==="flow"?(0,_.jsx)(s7,{stops:e.stops}):e.kind==="photo"?(0,_.jsx)(c7,{image:e.image,caption:e.caption}):null}function VA({to:e,unit:t,on:n,lasts:r=900}){let[a,o]=(0,Me.useState)(0),i=Ot();(0,Me.useEffect)(()=>{if(!n||i)return;let s=performance.now(),c=0,u=d=>{let h=d-s;o(Mu(e,h,r)),h<r&&(c=requestAnimationFrame(u))};return c=requestAnimationFrame(u),()=>{cancelAnimationFrame(c),o(0)}},[n,e,r,i]);let l=a;return i&&(l=e),(0,_.jsx)("span",{className:"hb-story-count-up",role:"img","aria-label":He(e,t),children:(0,_.jsx)("span",{"aria-hidden":"true",children:He(l,t)})})}function i7({items:e,unit:t,highlight:n,on:r}){let a=Math.max(...e.map(c=>c.value)),o=i4(e.length),i="hb-story-bars hb-story-bars-tight";o&&(i="hb-story-bars");let s={"--hb-story-value-ch":Math.max(...e.map(c=>He(c.value,t).length))};return(0,_.jsx)("div",{className:i,style:s,children:e.map((c,u)=>(0,_.jsxs)("div",{className:n!==void 0&&n!==u?"hb-story-bar-row hb-story-bar-quiet":"hb-story-bar-row",style:Gy(u),children:[(0,_.jsx)("span",{className:"hb-story-bar-label",children:c.label}),(0,_.jsx)("span",{className:"hb-story-bar-value",children:(0,_.jsx)(VA,{to:c.value,unit:t,on:r,lasts:900+u*150})}),(0,_.jsx)("span",{className:"hb-story-bar-room",children:(0,_.jsx)("span",{className:"hb-story-bar",style:{width:`${o4(c.value,a)*100}%`}})})]},u))})}function l7({data:e,x:t,unit:n,highlight:r}){let a=py,o=l4(e),i=o.map((b,g)=>`${g===0?"M":"L"}${b.x.toFixed(1)} ${b.y.toFixed(1)}`).join(""),l=o.length-1,s=`${i}L${o[l].x.toFixed(1)} ${a.bottom}L${o[0].x.toFixed(1)} ${a.bottom}Z`,c=s4(o),u=o[l],d=fy(u),h=r===void 0?void 0:o[r],p=h?fy(h):void 0,f=b=>({animationDelay:`${VD+c[b]*KD}ms`}),y=r!==void 0&&r!==0&&r!==l,x=`A line from ${He(e[0],n)} to ${He(e[l],n)}.`;return(0,_.jsxs)("svg",{className:"hb-story-line",viewBox:`0 0 ${a.width} ${a.height}`,role:"img","aria-label":x,children:[(0,_.jsx)("path",{className:"hb-story-line-area",d:s}),(0,_.jsx)("line",{className:"hb-story-line-axis",x1:a.left,y1:a.bottom,x2:a.right,y2:a.bottom}),(0,_.jsx)("path",{className:"hb-story-line-path",pathLength:1,d:i}),c4(o,r)&&(0,_.jsxs)("g",{className:"hb-story-line-landing",style:f(l),children:[(0,_.jsx)("circle",{className:"hb-story-line-end",cx:u.x,cy:u.y,r:"3.5"}),(0,_.jsx)("text",{className:"hb-story-line-value",x:d.x,y:d.y,textAnchor:d.anchor,children:He(e[l],n)})]}),h&&p&&r!==void 0&&(0,_.jsxs)("g",{className:"hb-story-line-landing",style:f(r),children:[(0,_.jsx)("line",{className:"hb-story-line-drop",x1:h.x,y1:h.y,x2:h.x,y2:a.bottom}),(0,_.jsx)("circle",{className:"hb-story-line-mark",cx:h.x,cy:h.y,r:"5"}),(0,_.jsx)("text",{className:"hb-story-line-value hb-story-line-value-marked",x:p.x,y:p.y,textAnchor:p.anchor,children:He(e[r],n)}),t&&y&&(0,_.jsx)("text",{className:"hb-story-line-tick hb-story-line-tick-marked",x:h.x,y:a.bottom+18,textAnchor:"middle",children:t[r]})]}),t&&(0,_.jsx)("text",{className:"hb-story-line-tick",x:a.left,y:a.bottom+18,textAnchor:"start",children:t[0]}),t&&(0,_.jsx)("text",{className:"hb-story-line-tick",x:a.right,y:a.bottom+18,textAnchor:"end",children:t[l]})]})}function s7({stops:e}){let t={"--hb-story-n":e.length};return(0,_.jsxs)("div",{className:"hb-story-flow",style:t,role:"img","aria-label":e.map(n=>n.label).join(", then "),children:[(0,_.jsx)("span",{className:"hb-story-flow-rail","aria-hidden":"true"}),(0,_.jsx)("span",{className:"hb-story-flow-dot","aria-hidden":"true"}),e.map((n,r)=>(0,_.jsxs)("div",{className:"hb-story-stop",style:Gy(r),"aria-hidden":"true",children:[(0,_.jsx)("span",{className:"hb-story-node",children:n.icon?(0,_.jsx)(Te,{name:n.icon,size:18,stroke:1.8}):r+1}),(0,_.jsx)("span",{className:"hb-story-stop-label",children:n.label})]},r))]})}function c7({image:e,caption:t}){let n=It(),[r,a]=(0,Me.useState)(!1);return!n||r?(0,_.jsxs)("div",{className:"hb-story-nophoto",role:"note",children:[(0,_.jsx)(Te,{name:"photo",size:22,stroke:1.6}),(0,_.jsx)("span",{children:t??(n?"Photo unavailable":"Photos hidden")})]}):(0,_.jsxs)("figure",{className:"hb-story-photo",children:[(0,_.jsx)("img",{src:e,alt:t??"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>a(!0)}),t&&(0,_.jsx)("figcaption",{children:t})]})}function u7({icon:e}){return(0,_.jsx)("div",{className:"hb-story-icon","aria-hidden":"true",children:(0,_.jsx)(Te,{name:e,size:64,stroke:1.1})})}var h7=70,d7=180,p7=2,f7=12,b7=6,WA=110,m7=2,g7=6,y7=3,x7=24,v7=2,w7=5,k7=2,S7=80,T7=["figure","bars","line","flow","photo","icon"],N7=1e15,A7=16;function ka(e){let t=Y(e);return t===null||Math.abs(t)>N7?null:t}function QA(e){let t=ne([e.points]),n=t!==void 0&&t.some(r=>typeof r=="number");return ne([e.data,n?t:void 0,e.values])}function M7(e){let t=z([e.kind,e.show,e.picture,e.visual],20);if(t)return t.toLowerCase();if(ka(e.value)!==null)return"figure";if(ne([e.items,e.bars]))return"bars";if(QA(e))return"line";if(ne([e.stops,e.nodes]))return"flow";if(e.image!==void 0&&e.image!==null)return"photo";if(L(e.icon))return"icon"}function JA(e,t){let n=Zt(e,40);if(n===void 0)return;let r=t.findIndex(a=>a.toLowerCase()===n.toLowerCase());if(!(r<0))return r}function C7(e,t){let n=[],r=ne([e.items,e.bars])??[];for(let i of r){let l=z([i?.label,i?.name],40),s=ka(i?.value);l&&s!==null&&s>=0&&n.push({label:l,value:s})}if(n.length<m7){t.drop("bars needs at least 2 items with a label and a value of 0 or more");return}let a=F(n,g7,t,"bars"),o=JA(e.highlight,a.map(i=>i.label));return O({kind:"bars",items:a,unit:L(e.unit,12),highlight:o})}function E7(e,t){let n=QA(e)??[];if(!n.every(l=>ka(l)!==null)||n.length<y7){t.drop("line needs data: at least 3 numbers");return}let a=F(n,x7,t,"points"),o,i;if(Array.isArray(e.x)&&e.x.length===n.length){let l=e.x.slice(0,a.length).map(s=>Zt(s,40)??"");i=JA(e.highlight,l),o=l.map(s=>Wt(s,A7))}return O({kind:"line",data:a,x:o,unit:L(e.unit,12),highlight:i})}function z7(e,t){let n=[],r=ne([e.stops,e.nodes])??[];for(let a of r){let o=z([a,a?.label,a?.name],22);o&&n.push(O({label:o,icon:ba(a?.icon)}))}if(n.length<v7){t.drop("flow needs at least 2 stops");return}return{kind:"flow",stops:F(n,w7,t,"stops")}}function R7(e,t){let n=M7(e);if(n!==void 0){if(n==="figure"){let r=ka(e.value);if(r===null){t.drop("figure needs value: a number");return}return O({kind:"figure",value:r,unit:L(e.unit,12),label:L(e.label,60)})}if(n==="bars")return C7(e,t);if(n==="line")return E7(e,t);if(n==="flow")return z7(e,t);if(n==="photo"){let r=De(e.image);if(!r){t.drop("photo needs an https image");return}return O({kind:"photo",image:r,caption:L(e.caption,80)})}if(n==="icon"){let r=ba(e.icon);if(!r){t.drop("icon needs one of the icon names");return}return{kind:"icon",icon:r}}t.drop(`no picture of kind "${n}": it is one of ${T7.join(", ")}`)}}function ZA(e,t){if(e==null)return;let n=z([e.label,e.text],40),r=z([e.run,e.ask,e.message],300);if(!n||!r){t.drop("button needs a label and a run message");return}if(Ve(r)){t.drop(kn);return}return{label:n,run:r}}function e5(e){if(e.type==="story")return!0;let t=e.children;return Array.isArray(t)?t.some(n=>e5(n)):!1}function B7(e,t,n,r){let a=ne([e.children,e.blocks])??[],o=[];return a.forEach((i,l)=>{let s=t.at("children").at(l);for(let c of r(i,s,n+1))e5(c)?s.drop("a story can't sit inside a story"):o.push(c)}),F(o,k7,t,"children")}function O7(e){let t=Ye([e,e?.title,e?.label,e?.head,e?.text],WA);if(!t)return null;if(typeof e!="string"){let r=Ye([e.detail,e.subtitle,e.text],WA);return r&&r!==t?{head:t,detail:r}:{head:t}}let n=/^(.{2,48}?):\s+(\S.*)$/.exec(t);return n?{head:n[1],detail:n[2]}:{head:t}}function L7(e,t){let n=[];for(let r of ne([e.points,e.bullets])??[]){let a=O7(r);a&&n.push(a)}if(n.length!==0)return F(n,b7,t,"points")}function _7(e,t){let n=/^(.{3,}?)(?:\s+[—–·|]\s+|:\s+)(.{3,})$/.exec(e);return n?O({title:n[1],text:n[2],by:t,cover:!0}):O({title:e,by:t,cover:!0})}function D7(e){let t=L(e,10)?.toLowerCase();if(t==="fade"||t==="zoom")return t}function t5(e,t,n,r){let a=ne([e.slides,e.items,e.cards])??[],o=[];if(a.forEach((c,u)=>{let d=t.at("slides").at(u),h=Ye([c?.title,c?.headline,c?.heading],h7);if(!h){d.drop("slide needs a title");return}let p=Ye([c.text,c.body],d7),f=L7(c,d),y=MA(c.layout),x=B7(c,d,n,r);if(x.length){o.push(O({title:h,text:p,layout:y,points:f,children:x,button:ZA(c.button,d.at("button"))}));return}let b=R7(c,d);o.push(O({title:h,text:p,layout:y,points:f,picture:b,button:ZA(c.button,d.at("button"))}))}),o.length<p7)return t.drop("story needs at least 2 slides");let i=F(o,f7,t,"slides"),l=L(e.title,S7),s=L(e.by,60);return Lp(i[0])?i[0]=O({...i[0],by:s}):l&&i.unshift(_7(l,s)),O({type:"story",title:l,theme:_p(e.theme),transition:D7(e.transition),slides:i})}var ut=S(G(),1);function r5(e){let t=8e3/Math.max(1,e-1);return Math.max(450,Math.min(1600,Math.round(t)))}function Mn(e,t,n){return e+(t-e)*n}function Ky(e){return e<.5?2*e*e:1-2*(1-e)*(1-e)}function wl(e,t){let n=Math.max(0,t-1),r=Math.max(0,Math.min(n,e)),a=Math.floor(r),o=Math.min(n,a+1);return{from:a,to:o,share:r-a}}function kl(e,t){return Math.max(0,Math.min(t-1,Math.round(e)))}function a5(e,t,n,r){if(r<2||n<=t)return 0;let a=(e-t)/(n-t);return kl(a*(r-1),r)}function Vy(e,t){return e===null||Math.abs(t-e.when)>.001?null:e.frame}function Wy(e,t,n){return e!==null&&t!==null?{value:Mn(e,t,n),shown:1}:e!==null?{value:e,shown:1-n}:t!==null?{value:t,shown:n}:null}function Zy(e){let t=e.map((r,a)=>a).sort((r,a)=>{let o=e[r],i=e[a];return o===null&&i===null?r-a:o===null?1:i===null?-1:i-o||r-a}),n=[];return t.forEach((r,a)=>{n[r]=a}),n}function Mi(e){let t=0;for(let n of e){let r=String(n),a=r.indexOf(".");a>=0&&!r.includes("e")&&(t=Math.max(t,r.length-a-1))}return Math.min(2,t)}function fr(e,t){let n=Number(e.toFixed(t));return n===0?0:n}function H7(e,t){let n=[];for(let r=Math.floor(Math.log10(e));r<=Math.ceil(Math.log10(t));r++)for(let a of[1,2,5])n.push(Number((a*10**r).toPrecision(1)));return n}function n5(e){return Number(e.toExponential(0)[0])}function Ip(e,t){if(!e.length)return{low:0,high:1,ticks:[0,1],log:!1};let n=Math.min(...e),r=Math.max(...e);if(t&&n>0){let o=H7(n,r),i=Math.max(...o.filter(c=>c<=n)),l=Math.min(...o.filter(c=>c>=r&&c>i)),s=o.filter(c=>c>=i&&c<=l);if(s.length>6&&(s=s.filter(c=>n5(c)!==2)),s.length>6&&(s=s.filter(c=>n5(c)===1)),s.length>6){let c=Math.ceil(s.length/6);s=s.filter((u,d)=>d%c===0)}return{low:i,high:l,ticks:s,log:!0}}let a=Tn(n,r,4);return{low:a[0],high:a[a.length-1],ticks:a,log:!1}}function Vs(e,t){return e.log?(Math.log10(t)-Math.log10(e.low))/(Math.log10(e.high)-Math.log10(e.low)):(t-e.low)/(e.high-e.low)}function o5(e,t,n){return e===void 0||t<=0?8:Math.max(4,n*Math.sqrt(e/t))}function i5(e,t,n,r){if(e===null&&t===null)return null;if(e===null||t===null){let l=e??t,s=n;return e!==null&&(s=1-n),{...r(l),x:l.x,y:l.y,size:l.size,shown:s}}let a=r(e),o=r(t),i;return e.size!==void 0&&t.size!==void 0&&(i=Mn(e.size,t.size,n)),{cx:Mn(a.cx,o.cx,n),cy:Mn(a.cy,o.cy,n),x:Mn(e.x,t.x,n),y:Mn(e.y,t.y,n),size:i,shown:1}}function l5(e,t,n){let{from:r,to:a,share:o}=wl(t,e.length),i=[],l=[];for(let u=0;u<=r;u++){let d=e[u];if(d===null){l.length&&i.push(l),l=[];continue}l.push(n(u,d))}let s=e[r],c=e[a];return o>0&&s!==null&&c!==null&&l.push(n(r+o,Mn(s,c,o))),l.length&&i.push(l),i}function s5(e,t){let{from:n,to:r,share:a}=wl(t,e.length),o=Wy(e[n],e[r],a);if(!o)return null;let i=n+a;return e[r]===null?i=n:e[n]===null&&(i=r),{at:i,value:o.value,shown:o.shown}}function Qy(e,t){let n=Math.max(1,Math.ceil(e/Math.max(1,t))),r=[];for(let a=0;a<e;a+=n)r.push(a);return r}function c5(e){let t=0;for(let n of e)t+=n;return t<=0?e.map(()=>0):e.map(n=>n/t)}function u5(e,t,n){return e.map((r,a)=>Mn(r??0,t[a]??0,n))}var $7=.99;function I7(e,t,n,r){let a=r*2*Math.PI;return{x:e+n*Math.sin(a),y:t-n*Math.cos(a)}}function $p(e,t,n,r,a,o){if(o-a<=0)return"";if(o-a>=$7){let s=a+(o-a)/2;return $p(e,t,n,r,a,s)+$p(e,t,n,r,s,o)}let i=(s,c)=>{let u=I7(e,t,s,c);return`${u.x.toFixed(1)} ${u.y.toFixed(1)}`},l=0;return o-a>.5&&(l=1),`M${i(n,a)}A${n} ${n} 0 ${l} 1 ${i(n,o)}L${i(r,o)}A${r} ${r} 0 ${l} 0 ${i(r,a)}Z`}function h5(e){let t=0;return e.map(n=>{let r=t;return t+=n??0,{from:r,to:t}})}function Ws(e){let t=0;for(let n of e)t+=n??0;return t}function d5(e,t){let{from:n,to:r,share:a}=wl(e,t),o=[];for(let i=0;i<t;i++)i<=n?o.push(1):i===r?o.push(Ky(a)):o.push(0);return o}function Up(e){return e?e.length>2&&/^[\p{L}\s]+$/u.test(e):!1}var q=S(C(),1),p5=500,U7=8,f5=30,j7=60,X7=20;function Za(e){return`var(--hb-chart-${e%8+1})`}function Y7(e){let t=e-1,[n,r]=(0,ut.useState)(0),[a,o]=(0,ut.useState)(!1),i=(0,ut.useRef)(0);(0,ut.useEffect)(()=>{if(!a)return;let d=r5(e),h=Ot(),p=performance.now(),f=0,y=x=>{i.current=Math.min(t,i.current+(x-p)/d),p=x;let b=i.current;if(h&&(b=Math.floor(i.current)),r(b),i.current>=t){o(!1);return}f=requestAnimationFrame(y)};return f=requestAnimationFrame(y),()=>cancelAnimationFrame(f)},[a,e,t]);function l(d){let h=Math.max(0,Math.min(t,d));i.current=h,r(h),o(!1)}function s(){i.current>=t&&(i.current=0,r(0)),o(!0)}function c(){i.current=0,r(0),o(!0)}return{moment:Math.min(n,t),playing:a,play:s,pause:()=>o(!1),seek:l,fromTheStart:c}}function b5(e){let t=(0,ut.useRef)(null),n=e.frames.length,r=Y7(n),a=(0,ut.useContext)(Is),{fromTheStart:o,pause:i}=r,l=(0,ut.useRef)(!1),s=()=>{l.current||o()},c=y=>{l.current=!0,r.seek(y)},u=()=>{l.current=!0,r.playing?r.pause():r.play()};(0,ut.useEffect)(()=>{if(a===null||Ot())return;if(!a){let x=window.setTimeout(i,0);return()=>window.clearTimeout(x)}l.current=!1;let y=window.setTimeout(s,p5);return()=>window.clearTimeout(y)},[a]),(0,ut.useEffect)(()=>{let y=t.current;if(a!==null||!y||Ot()||typeof IntersectionObserver>"u")return;let x=0,b=new IntersectionObserver(g=>{g.some(m=>m.isIntersecting)&&(b.disconnect(),x=window.setTimeout(s,p5))},{threshold:.6});return b.observe(y),()=>{b.disconnect(),window.clearTimeout(x)}},[a]);let d=e.frames[kl(r.moment,n)].label,h=n-1;function p(y){let x=kl(r.moment,n);if(y.key==="ArrowRight"||y.key==="ArrowUp")c(x+1);else if(y.key==="ArrowLeft"||y.key==="ArrowDown")c(x-1);else if(y.key==="Home")c(0);else if(y.key==="End")c(h);else return;y.preventDefault(),y.stopPropagation()}let f="Play";return r.playing?f="Pause":r.moment>=h&&(f="Play again"),(0,q.jsxs)("figure",{className:"hb-card hb-motion",ref:t,"data-kind":e.kind,children:[e.title&&(0,q.jsx)("div",{className:"hb-card-title",children:e.title}),e.kind==="lines"&&(0,q.jsx)(G7,{block:e,moment:r.moment,now:d,onSeek:c}),e.kind==="race"&&(0,q.jsx)(q7,{block:e,moment:r.moment,now:d}),e.kind==="bubbles"&&(0,q.jsx)(W7,{block:e,moment:r.moment,now:d,playing:r.playing}),e.kind==="donut"&&(0,q.jsx)(K7,{block:e,moment:r.moment,now:d}),e.kind==="stack"&&(0,q.jsx)(V7,{block:e,moment:r.moment,now:d,onSeek:c}),(0,q.jsxs)("div",{className:"hb-motion-player",children:[(0,q.jsx)("button",{type:"button",className:"hb-motion-play","aria-label":f,onClick:u,children:(0,q.jsx)(F7,{playing:r.playing})}),(0,q.jsx)("input",{type:"range",className:"hb-motion-time",min:0,max:h,step:.01,value:r.moment,"aria-label":"Time","aria-valuetext":d,onChange:y=>c(Number(y.target.value)),onKeyDown:p,style:{"--hb-motion-done":`${r.moment/Math.max(1,h)*100}%`}}),(0,q.jsx)("span",{className:"hb-motion-now","aria-hidden":"true",children:d})]})]})}function F7({playing:e}){let t="M8 5.5v13l11-6.5z";return e&&(t="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"),(0,q.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:(0,q.jsx)("path",{d:t})})}function m5(){return(0,ut.useContext)(vo)===null?11:14}function P7(e,t){return e===null?1:t}function Xp(e,t,n,r){let a=(0,ut.useContext)(vo);return a!==null?a:Math.round(Math.max(t,Math.min(n,e*r)))}function q7({block:e,moment:t,now:n}){let{items:r,frames:a,unit:o}=e,{from:i,to:l,share:s}=wl(t,a.length),c=Zy(a[i].values),u=Zy(a[l].values),d=Mi(a.flatMap(A=>A.values.filter(E=>E!==null))),h=r.map((A,E)=>{let M=Wy(a[i].values[E],a[l].values[E],s),H=Mn(c[E],u[E],Ky(s));return{name:A,i:E,reading:M,place:H}}),p=Math.max(1e-9,...h.map(A=>A.reading?.value??0)),f=Math.min(r.length,U7),y=(0,ut.useContext)(vo),x=f5;y!==null&&(x=Math.round(Math.max(f5,Math.min(j7,y/f))));let b=Math.max(...r.map(A=>A.length)),g=o;Up(o)&&(g=void 0);let m=A=>He(fr(A,d),g),v=Math.max(...a.flatMap(A=>A.values.map(E=>m(E??0).length))),w=0;g===void 0&&o&&(w=X7);let k={height:w+f*x,"--hb-motion-row":`${x}px`,"--hb-motion-name-ch":Math.min(14,b),"--hb-motion-value-ch":v},T=h.filter(A=>A.reading&&A.reading.shown>0).sort((A,E)=>A.place-E.place).map(A=>`${A.name} ${He(fr(A.reading.value,d),o)}`).join(", ");return(0,q.jsxs)("div",{className:"hb-motion-race",style:k,role:"img","aria-label":`${n}: ${T}`,children:[(0,q.jsx)("span",{className:"hb-motion-stamp","aria-hidden":"true",children:n}),g===void 0&&o&&(0,q.jsx)("span",{className:"hb-motion-unit","aria-hidden":"true",children:o}),h.map(A=>{let E=A.reading?.value??0,M={transform:`translateY(${w+A.place*x}px)`,opacity:A.reading?.shown??0};return(0,q.jsxs)("div",{className:"hb-motion-row",style:M,children:[(0,q.jsx)("span",{className:"hb-motion-name",children:A.name}),(0,q.jsxs)("span",{className:"hb-motion-track",style:{"--hb-motion-share":E/p},children:[(0,q.jsx)("span",{className:"hb-motion-bar",style:{background:Za(A.i)}}),(0,q.jsx)("span",{className:"hb-motion-value",children:m(E)})]})]},A.i)})]})}function Jy(e){let[t,n]=(0,ut.useState)(null),r=null;return t!==null&&t<e&&e>1&&(r=t),{picked:r,toggle:i=>n(r===i?null:i),seen:i=>r!==null&&r!==i?.25:1}}function ex({names:e,values:t,widest:n,picked:r,seen:a,onPick:o}){return(0,q.jsx)("div",{className:"hb-motion-legend",style:{"--hb-motion-value-ch":n},children:e.map((i,l)=>(0,q.jsxs)("button",{type:"button",className:"hb-motion-key","aria-pressed":r===l,disabled:e.length<2,style:{opacity:a(l)},onClick:()=>o(l),children:[(0,q.jsx)("span",{className:"hb-motion-key-mark",style:{background:Za(l)},"aria-hidden":"true"}),(0,q.jsx)("span",{className:"hb-motion-key-name",children:i}),(0,q.jsx)("span",{className:"hb-motion-key-value",children:t[l]})]},l))})}function G7({block:e,moment:t,now:n,onSeek:r}){let a=(0,ut.useRef)(null),o=Bt(a),{items:i,frames:l,unit:s}=e,{picked:c,toggle:u,seen:d}=Jy(i.length),h=l.length,p=Xp(o,200,300,.56),f=l.flatMap(J=>J.values.filter(ee=>ee!==null)),y=Ip(f,!1),x=Mi(f),b={left:46,right:o-16,top:18,bottom:p-26},g=b.left+8,m=b.right-8,v=(J,ee)=>({x:Mn(g,m,J/(h-1)),y:Mn(b.bottom,b.top,Vs(y,ee))}),w=s,k;Up(s)&&(w=void 0,k=s);let T=J=>He(fr(J,x),w),A=Math.max(1,...f.map(J=>T(J).length)),E=i.map((J,ee)=>{let $=l.map(K=>K.values[ee]);return{name:J,i:ee,runs:l5($,t,v),head:s5($,t)}}),M=m5(),H=Math.max(...l.map(J=>jt(J.label,M))),I=Math.floor((m-g)/(H+14))+1,N=Qy(h,I),U=v(Math.min(t,h-1),0).x,j=y.low<0&&y.high>0,Z=[...E].sort((J,ee)=>+(J.i===c)-+(ee.i===c)),P=E.map(J=>J.head&&J.head.shown>0?T(J.head.value):""),Q=E.filter(J=>J.head&&J.head.shown>0).map(J=>`${J.name} ${He(fr(J.head.value,x),s)}`).join(", ");function ge(J){let ee=J.currentTarget.ownerSVGElement;if(!ee)return;let $=J.clientX-ee.getBoundingClientRect().left;r(a5($,g,m,h))}return(0,q.jsxs)("div",{className:"hb-motion-lines",ref:a,children:[(0,q.jsx)(ex,{names:i,values:P,widest:A,picked:c,seen:d,onPick:u}),(0,q.jsxs)("svg",{width:o,height:p,viewBox:`0 0 ${o} ${p}`,role:"img","aria-label":`${n}: ${Q}`,children:[(0,q.jsx)("text",{className:"hb-motion-stamp",x:b.right-4,y:b.bottom-10,textAnchor:"end",fontSize:Math.min(72,p*.3),"aria-hidden":"true",children:n}),y.ticks.map(J=>{let ee=v(0,J).y,$="hb-motion-grid";return J===0&&j&&($="hb-motion-axis"),(0,q.jsxs)("g",{"aria-hidden":"true",children:[(0,q.jsx)("line",{className:$,x1:b.left,x2:b.right,y1:ee,y2:ee}),(0,q.jsx)("text",{className:"hb-motion-tick",x:b.left-6,y:ee+4,textAnchor:"end",children:pi(J)})]},J)}),k&&(0,q.jsx)("text",{className:"hb-motion-axis-name",x:b.left,y:b.top-7,"aria-hidden":"true",children:k}),N.map(J=>(0,q.jsx)("text",{className:"hb-motion-tick",x:v(J,0).x,y:b.bottom+16,textAnchor:"middle","aria-hidden":"true",children:l[J].label},J)),(0,q.jsx)("line",{className:"hb-motion-nowline",x1:U,x2:U,y1:b.top,y2:b.bottom,"aria-hidden":"true"}),Z.map(J=>(0,q.jsxs)("g",{style:{opacity:d(J.i)},"aria-hidden":"true",children:[J.runs.map((ee,$)=>{if(ee.length===1)return(0,q.jsx)("circle",{cx:ee[0].x,cy:ee[0].y,r:2,style:{fill:Za(J.i)}},$);let K=ee.map(pe=>`${pe.x.toFixed(1)},${pe.y.toFixed(1)}`).join(" ");return(0,q.jsx)("polyline",{className:"hb-motion-line",points:K,style:{stroke:Za(J.i)}},$)}),J.head&&(0,q.jsx)("circle",{className:"hb-motion-head",cx:v(J.head.at,0).x,cy:v(0,J.head.value).y,r:4.5,style:{fill:Za(J.i),opacity:J.head.shown}})]},J.i)),(0,q.jsx)("rect",{className:"hb-motion-hit",x:b.left,width:b.right-b.left,y:b.top,height:b.bottom-b.top,onClick:ge,"aria-hidden":"true"})]})]})}function K7({block:e,moment:t,now:n}){let r=(0,ut.useRef)(null),a=Bt(r),{items:o,frames:i,unit:l}=e,{picked:s,toggle:c,seen:u}=Jy(o.length),{from:d,to:h,share:p}=wl(t,i.length),f=u5(i[d].values,i[h].values,p),y=c5(f),x=Math.min(a,Math.round(Xp(a,170,240,.62)*P7((0,ut.useContext)(vo),.88))),b=x/2,g=x/2-2,m=g*.64,v=0,w=y.map((j,Z)=>{let P=v;return v+=j,{i:Z,path:$p(b,b,g,m,P,v)}}),k=j=>`${Math.round(j*100)}%`,T=kl(t,i.length),A=y.map((j,Z)=>i[T].values[Z]===null&&Math.round(j*100)===0?"":k(j)),E=i.flatMap(j=>j.values.filter(Z=>Z!==null)),M=Mi(E),H=He(fr(Ws(f),M),l),I="";s!==null&&(I=He(fr(f[s],M),l),A[s]===""&&(I="\u2013"));let N=Ws(f)<=0,U=o.map((j,Z)=>`${j} ${k(y[Z])}`).join(", ");return N&&(U="nothing to show"),(0,q.jsxs)("div",{className:"hb-motion-donut",ref:r,children:[(0,q.jsx)(ex,{names:o,values:A,widest:4,picked:s,seen:u,onPick:c}),(0,q.jsxs)("div",{className:"hb-motion-ring",style:{width:x,height:x},children:[(0,q.jsxs)("svg",{width:x,height:x,viewBox:`0 0 ${x} ${x}`,role:"img","aria-label":`${n}: ${U}. All together ${H}`,children:[N&&(0,q.jsx)("circle",{className:"hb-motion-track",cx:b,cy:b,r:(g+m)/2,strokeWidth:g-m,"aria-hidden":"true"}),w.map(j=>j.path&&(0,q.jsx)("path",{className:"hb-motion-slice",d:j.path,style:{fill:Za(j.i),opacity:u(j.i)},onClick:()=>c(j.i)},j.i))]}),(0,q.jsxs)("div",{className:"hb-motion-hub","aria-hidden":"true",children:[(0,q.jsx)("span",{className:"hb-motion-hub-now",children:n}),s===null&&(0,q.jsx)("span",{className:"hb-motion-hub-whole",children:H}),s!==null&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{className:"hb-motion-hub-picked",children:I}),(0,q.jsx)("span",{className:"hb-motion-hub-name",children:o[s]})]})]})]})]})}function V7({block:e,moment:t,now:n,onSeek:r}){let a=(0,ut.useRef)(null),o=Bt(a),{items:i,frames:l,unit:s}=e,{picked:c,toggle:u,seen:d}=Jy(i.length),h=l.length,p=Xp(o,200,300,.56),f=l.flatMap(he=>he.values.filter(Ze=>Ze!==null)),y=Mi(f),x=Math.max(1e-9,...l.map(he=>Ws(he.values))),b=Tn(0,x,4),g=b[b.length-1],m={left:46,right:o-12,top:24,bottom:p-26},v=(m.right-m.left)/h,w=Math.max(4,Math.min(46,v*.68)),k=he=>m.left+v*(he+.5),T=he=>Mn(m.bottom,m.top,he/g),A=s,E;Up(s)&&(A=void 0,E=s);let M=he=>He(fr(he,y),A),H=Math.max(1,...f.map(he=>M(he).length)),I=d5(t,h),N=kl(t,h),U=l[N].values.map(he=>he===null?"":M(he)),j=m5(),Z=Math.max(...l.map(he=>jt(he.label,j))),P=Math.floor((m.right-m.left)/(Z+10)),Q=Qy(h,P),ge=Ws(l[N].values),J=i.map((he,Ze)=>`${he} ${He(fr(l[N].values[Ze]??0,y),s)}`).join(", "),[ee,$]=(0,ut.useState)(null),K=Vy(ee,t);(0,ut.useEffect)(()=>{ee!==null&&Vy(ee,t)===null&&$(null)},[ee,t]);function pe(he){if(K===he){$(null);return}let Ze=kl(t,h);he>Ze&&(Ze=he),r(Ze),$({frame:he,when:Ze})}let _e=null;if(K!==null&&K<h){let he=[];for(let Tt=0;Tt<i.length;Tt++){let Ja=l[K].values[Tt];Ja!==null&&he.push({colour:Za(Tt),name:i[Tt],value:He(fr(Ja,y),s)})}let Ze=Ws(l[K].values);_e={x:k(K),y:T(Ze),title:l[K].label,rows:he},he.length>1&&(_e.note=`All together ${He(fr(Ze,y),s)}`)}return(0,q.jsxs)("div",{className:"hb-motion-stack",ref:a,children:[(0,q.jsx)(ex,{names:i,values:U,widest:H,picked:c,seen:d,onPick:u}),(0,q.jsxs)("div",{className:"hb-motion-plot",children:[(0,q.jsx)(cr,{tip:_e}),(0,q.jsxs)("svg",{width:o,height:p,viewBox:`0 0 ${o} ${p}`,role:"img","aria-label":`${n}: ${J}. All together ${He(fr(ge,y),s)}`,children:[(0,q.jsx)("text",{className:"hb-motion-stamp",x:m.right-4,y:m.top+Math.min(72,p*.3)*.74,textAnchor:"end",fontSize:Math.min(72,p*.3),"aria-hidden":"true",children:n}),b.map(he=>(0,q.jsxs)("g",{"aria-hidden":"true",children:[(0,q.jsx)("line",{className:he===0?"hb-motion-axis":"hb-motion-grid",x1:m.left,x2:m.right,y1:T(he),y2:T(he)}),(0,q.jsx)("text",{className:"hb-motion-tick",x:m.left-6,y:T(he)+4,textAnchor:"end",children:pi(he)})]},he)),E&&(0,q.jsx)("text",{className:"hb-motion-axis-name",x:m.left,y:m.top-10,"aria-hidden":"true",children:E}),Q.map(he=>(0,q.jsx)("text",{className:"hb-motion-tick",x:k(he),y:m.bottom+16,textAnchor:"middle","aria-hidden":"true",children:l[he].label},he)),l.map((he,Ze)=>{let Tt=I[Ze];return Tt<=0?null:(0,q.jsx)("g",{"aria-hidden":"true",children:h5(he.values).map((Ja,zi)=>{let la=T(Ja.to*Tt),Ol=T(Ja.from*Tt);return Ol-la<=0?null:(0,q.jsx)("rect",{className:"hb-motion-piece",x:k(Ze)-w/2,width:w,y:la,height:Ol-la,style:{fill:Za(zi),opacity:d(zi)}},zi)})},Ze)}),I[N]>0&&(0,q.jsx)("text",{className:"hb-motion-total",x:k(N),y:T(ge*I[N])-6,textAnchor:"middle","aria-hidden":"true",children:pi(fr(ge,y))}),l.map((he,Ze)=>(0,q.jsx)("rect",{className:"hb-motion-hit",x:m.left+v*Ze,width:v,y:m.top,height:m.bottom-m.top,onClick:()=>pe(Ze),"aria-hidden":"true"},Ze))]})]})]})}function jp(e){return e.label&&e.unit?`${e.label} (${e.unit})`:e.label??e.unit??""}function zu(e,t,n){let r=He(fr(t,n),e?.unit);return e?.label?`${e.label} ${r}`:r}function W7({block:e,moment:t,now:n,playing:r}){let a=(0,ut.useRef)(null),o=Bt(a),[i,l]=(0,ut.useState)(null),{items:s,frames:c,x:u,y:d,size:h}=e,p=Xp(o,220,340,.62),f=c.flatMap($=>$.values.filter(K=>K!==null)),y=Ip(f.map($=>$.x),u.log===!0),x=Ip(f.map($=>$.y),!1),b=Math.max(0,...f.map($=>$.size??0)),g=Math.max(12,Math.min(30,o/16)),m={left:46,right:o-12,top:14,bottom:p-34},v={left:m.left+g,right:m.right-g,top:m.top+g,bottom:m.bottom-g},w=$=>({cx:Mn(v.left,v.right,Vs(y,$.x)),cy:Mn(v.bottom,v.top,Vs(x,$.y))}),{from:k,to:T,share:A}=wl(t,c.length),E=s.map(($,K)=>{let pe=i5(c[k].values[K],c[T].values[K],A,w);return pe?{name:$,i:K,...pe,r:o5(pe.size,b,g)}:null}).filter($=>$!==null),M=s.map(($,K)=>Math.max(0,...c.map(pe=>pe.values[K]?.size??0))),H=[...E].sort(($,K)=>M[K.i]-M[$.i]||$.i-K.i),I=[],N=[...H].sort(($,K)=>+(K.i===i)-+($.i===i));for(let $ of N){let K=jt($.name,11),pe=$.cx+$.r+4,_e="start";if(pe+K>m.right&&(pe=$.cx-$.r-4-K,_e="end"),I.some(Tt=>Math.abs(Tt.y-$.cy)<15&&pe<Tt.right+4&&Tt.left<pe+K+4)&&$.i!==i)continue;let Ze=pe;_e==="end"&&(Ze=pe+K),I.push({i:$.i,x:Ze,y:$.cy,anchor:_e,left:pe,right:pe+K})}let U=E.find($=>$.i===i),j="";U&&(j=[...c.slice(0,k+1).map(K=>K.values[U.i]).filter(K=>K!==null).map(K=>w(K)),{cx:U.cx,cy:U.cy}].map(K=>`${K.cx.toFixed(1)},${K.cy.toFixed(1)}`).join(" "));let Z=Mi(f.map($=>$.x)),P=Mi(f.map($=>$.y)),Q=Mi(f.map($=>$.size??0)),ge="Tap a bubble to follow it.";if(U){let $=[U.name,zu(u,U.x,Z),zu(d,U.y,P)];U.size!==void 0&&$.push(zu(h,U.size,Q)),ge=$.join(" \xB7 ")}let J=$=>l(i===$?null:$),ee=`${e.title??"Bubbles"}: ${s.length} items, ${jp(d)} against ${jp(u)}, at ${n}`;return(0,q.jsxs)("div",{className:"hb-motion-bubbles",ref:a,children:[(0,q.jsxs)("svg",{width:o,height:p,viewBox:`0 0 ${o} ${p}`,role:"group","aria-label":ee,children:[(0,q.jsx)("text",{className:"hb-motion-stamp",x:m.right-8,y:m.bottom-12,textAnchor:"end",fontSize:Math.min(76,p*.3),"aria-hidden":"true",children:n}),x.ticks.map($=>{let K=Mn(v.bottom,v.top,Vs(x,$));return(0,q.jsxs)("g",{"aria-hidden":"true",children:[(0,q.jsx)("line",{className:"hb-motion-grid",x1:m.left,x2:m.right,y1:K,y2:K}),(0,q.jsx)("text",{className:"hb-motion-tick",x:m.left-6,y:K+4,textAnchor:"end",children:pi($)})]},$)}),y.ticks.map($=>{let K=Mn(v.left,v.right,Vs(y,$));return(0,q.jsx)("text",{className:"hb-motion-tick",x:K,y:m.bottom+16,textAnchor:"middle","aria-hidden":"true",children:pi($)},$)}),(0,q.jsx)("line",{className:"hb-motion-axis",x1:m.left,x2:m.right,y1:m.bottom,y2:m.bottom,"aria-hidden":"true"}),(0,q.jsx)("text",{className:"hb-motion-axis-name",x:m.left,y:m.top-2,"aria-hidden":"true",children:jp(d)}),(0,q.jsx)("text",{className:"hb-motion-axis-name",x:m.right,y:p-4,textAnchor:"end","aria-hidden":"true",children:jp(u)}),j&&(0,q.jsx)("polyline",{className:"hb-motion-path",points:j,style:{stroke:Za(U.i)},"aria-hidden":"true"}),H.map($=>{let K=$.shown;return i!==null&&i!==$.i&&(K=$.shown*.3),(0,q.jsx)("circle",{className:"hb-motion-bubble",cx:$.cx,cy:$.cy,r:$.r,style:{fill:Za($.i),opacity:K},role:"button",tabIndex:0,"aria-pressed":i===$.i,"aria-label":`${$.name}: ${zu(u,$.x,Z)}, ${zu(d,$.y,P)}`,onClick:()=>J($.i),onKeyDown:pe=>{pe.key!=="Enter"&&pe.key!==" "||(pe.preventDefault(),J($.i))}},$.i)}),I.map($=>{let K=E.find(_e=>_e.i===$.i),pe=K.shown;return i!==null&&i!==$.i&&(pe=K.shown*.4),(0,q.jsx)("text",{className:"hb-motion-label",x:$.x,y:$.y+4,textAnchor:$.anchor,style:{opacity:pe},"aria-hidden":"true",children:K.name},$.i)})]}),(0,q.jsx)("p",{className:"hb-motion-readout","aria-live":r?"off":"polite",children:ge})]})}function Z7(e){return e==="race"||e==="lines"||e==="donut"||e==="stack"}var g5=2,y5=40;function Q7(e){return e==="lines"?{fewest:1,most:8}:e==="donut"||e==="stack"?{fewest:2,most:8}:{fewest:2,most:12}}function J7(e){let t=L(e.kind,20);if(t)return t.toLowerCase();for(let n of ne([e.frames])??[])for(let r of ne([n?.values])??[]){if(Array.isArray(r))return"bubbles";if(ka(r)!==null)return"race"}}function tx(e){if(typeof e=="string")return O({label:L(e,30)});if(!e||typeof e!="object")return{};let t;return e.log===!0&&(t=!0),O({label:L(e.label,30),unit:L(e.unit,12),log:t})}function e9(e){let t=ka(e);return t===null||t<0?null:t}function t9(e){return ka(e)}function n9(e,t){if(!Array.isArray(e)||e.length<2)return null;let n=ka(e[0]),r=ka(e[1]);if(n===null||r===null||t&&n<=0)return null;if(e.length<3)return{x:n,y:r};let a=ka(e[2]);return a===null||a<0?{x:n,y:r}:{x:n,y:r,size:a}}function x5(e,t){let n=J7(e);if(n!=="bubbles"&&!Z7(n))return t.drop("motion needs kind: lines, race, bubbles, donut or stack");let a=(ne([e.items])??[]).map(f=>L(f,30)),{fewest:o,most:i}=Q7(n);if(a.length<o||a.some(f=>!f))return t.drop(`motion needs items: ${o}-${i} names`);let l=F(a,i,t,"items"),s=tx(e.x),c=n==="bubbles"&&s.log===!0,u=[],d=[];(ne([e.frames])??[]).forEach((f,y)=>{let x=t.at("frames").at(y),b=Zt(f?.label,16);if(!b){x.drop("a frame needs a label");return}let g=ne([f.values])??[];if(g.length<a.length){x.drop(`a frame needs ${a.length} values: one per item`);return}let m=g.slice(0,l.length);n==="lines"?u.push({label:b,values:m.map(t9)}):n!=="bubbles"?u.push({label:b,values:m.map(e9)}):d.push({label:b,values:m.map(v=>n9(v,c))})});let h=L(e.title,80);if(n!=="bubbles"){if(u.length<g5)return t.drop("motion needs at least 2 frames");let f=F(u,y5,t,"frames");return O({type:"motion",kind:n,title:h,unit:L(e.unit,12),items:l,frames:f})}if(d.length<g5)return t.drop("motion needs at least 2 frames");let p;return e.size!==void 0&&e.size!==null&&(p=tx(e.size)),O({type:"motion",kind:"bubbles",title:h,x:s,y:tx(e.y),size:p,items:l,frames:F(d,y5,t,"frames")})}var Eo=S(G(),1);var r9=new Set(["script","foreignobject","image","iframe","embed","object","audio","video","link","meta"]),a9=new Set(["animate","animatetransform","animatemotion","set"]),w5="hb-ink",nx="http://www.w3.org/2000/svg";function o9(e){return/javascript\s*:/i.test(e)?!0:/url\(\s*['"]?\s*(?!#)/i.test(e)}function i9(e){return e.replace(/@import[^;]*;?/gi,"").replace(/url\(\s*['"]?\s*(?!#)[^)]*\)/gi,"none")}function l9(e){let t=(e??"").trim().split(/[\s,]+/).map(Number);if(t.length!==4||t.some(a=>!Number.isFinite(a)))return null;let[,,n,r]=t;return n<=0||r<=0?null:{width:n,height:r}}function s9(e){let t=e.search(/<svg[\s>/]/i);if(t<0)return e;let n=t+4;return`${e.slice(0,n)} xmlns="${nx}"${e.slice(n)}`}function v5(e){for(let t of Array.from(e.attributes)){let n=t.name.toLowerCase(),a=(n==="href"||n.endsWith(":href"))&&!t.value.trim().startsWith("#");(n.startsWith("on")||a||o9(t.value))&&e.removeAttribute(t.name)}}function Yp(e,t=!1){if(typeof e!="string"||typeof DOMParser>"u"||Array.from(e).length>2e4)return null;let n=new DOMParser().parseFromString(e.trim(),"image/svg+xml");n.documentElement?.namespaceURI!==nx&&(n=new DOMParser().parseFromString(s9(e.trim()),"image/svg+xml"));let r=n.documentElement;if(!r||r.localName!=="svg"||n.getElementsByTagName("parsererror").length)return null;let a=l9(r.getAttribute("viewBox"));if(!a)return null;for(let o of Array.from(r.querySelectorAll("*"))){let i=o.localName.toLowerCase();if(r9.has(i)||t&&a9.has(i)){o.remove();continue}v5(o),i==="style"&&(o.textContent=i9(o.textContent??""))}if(v5(r),r.removeAttribute("width"),r.removeAttribute("height"),r.setAttribute("color",w5),r.getAttribute("font-family")||r.setAttribute("font-family","system-ui, -apple-system, sans-serif"),t){let o=n.createElementNS(nx,"style");o.textContent="* { animation: none !important; transition: none !important; }",r.appendChild(o)}return{svg:new XMLSerializer().serializeToString(r),...a}}function k5(e,t){return/^[a-z0-9#(),.%\s/-]+$/i.test(t)?e.replace(` color="${w5}"`,` color="${t}"`):e}function S5(e){return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`}var Sl=S(C(),1);function T5({title:e,caption:t,svg:n,ratio:r}){let a=(0,Eo.useRef)(null),[o,i]=(0,Eo.useState)(""),[l,s]=(0,Eo.useState)(!1);(0,Eo.useLayoutEffect)(()=>{let d=a.current;if(!d)return;let h=()=>i(getComputedStyle(d).color);if(h(),typeof window.matchMedia!="function")return;let p=window.matchMedia("(prefers-color-scheme: dark)");return p.addEventListener("change",h),()=>p.removeEventListener("change",h)},[]);let c=(0,Eo.useMemo)(()=>{let d=n;return Ot()&&(d=Yp(n,!0)?.svg??n),S5(k5(d,o))},[n,o]);return(0,Sl.jsxs)("figure",{className:"hb-drawing",ref:a,onTransitionEnd:d=>{d.propertyName==="color"&&d.target===d.currentTarget&&i(getComputedStyle(d.currentTarget).color)},children:[e&&(0,Sl.jsx)("div",{className:"hb-card-title",children:e}),!l&&(0,Sl.jsx)("img",{className:"hb-drawing-picture",src:c,alt:t??e??"Drawing",style:{aspectRatio:String(r)},draggable:!1,onError:()=>s(!0)}),l&&(0,Sl.jsx)("p",{className:"hb-drawing-missing",children:"This drawing can't be shown on this page."}),t&&(0,Sl.jsx)("figcaption",{className:"hb-drawing-caption",children:t})]})}var _t=S(G(),1);var Tl=null,Ru=null;function c9(e){let t=Math.floor(e.sampleRate*.34),n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0),a=Math.max(1,Math.floor(e.sampleRate*.004)),o=.5,i=.5;for(let l=0;l<t;l++){let s=l%a/a;s===0&&(o=i,i=.25+.75*Math.random()**2);let c=l/t,u=Math.min(1,c/.2)*(1-c)**1.5*(o+(i-o)*s),d=0;c>.7&&(d=.4*Math.min(1,(c-.7)/.02)*(1-(c-.7)/(1-.7))**4),r[l]=(Math.random()*2-1)*(u+d)}return n}function u9(){let e=navigator.userActivation;return e?e.isActive:!0}function h9(){if(Tl)return Tl;let e=window.AudioContext??window.webkitAudioContext;if(!e)return null;let t=new e;Tl={context:t,rustle:c9(t)};let n=()=>{document.visibilityState==="hidden"&&(document.removeEventListener("visibilitychange",n),Tl=null,t.close().catch(()=>{}))};return document.addEventListener("visibilitychange",n),Tl}function d9({context:e,rustle:t}){let n=e.createBufferSource();n.buffer=t;let r=e.createBiquadFilter();r.type="bandpass",r.Q.value=.6,r.frequency.setValueAtTime(1600,e.currentTime),r.frequency.linearRampToValueAtTime(3800,e.currentTime+.34*.7);let a=e.createGain();a.gain.value=.6,n.connect(r).connect(a).connect(e.destination),n.start()}function rx(){if(Ru===null)return;if(performance.now()-Ru>300){Ru=null;return}if(!(Tl!==null&&Tl.context.state==="running")&&!u9())return;let t=h9();if(t){if(t.context.state==="running"){Ru=null,d9(t);return}t.context.resume().then(()=>{t.context.state==="running"&&rx()}).catch(()=>{})}}function ax(){try{if(typeof window>"u")return;Ru=performance.now(),rx()}catch{}}function N5(){try{rx()}catch{}}function ix(e,t){return t<=0||e<=0?0:Math.floor(e/t)}function A5(e,t,n){return Math.max(0,Math.round((e+1)*n/t)-1)}function M5(e,t,n){if(t<=0)return 0;let r=Math.round(e/t);return Math.max(0,Math.min(n-1,r))}var p9=.3;function C5(e,t){let n=p9*(1-t)*(1-t);return{at:{x:e.spine+e.width*(1-t),y:e.height},along:{x:-Math.sin(n),y:Math.cos(n)}}}function E5(e){return Math.atan2(-e.along.x,e.along.y)}function ox(e,t){return(t.x-e.at.x)*e.along.y-(t.y-e.at.y)*e.along.x}function z5(e,t){let n=t.x-e.at.x,r=t.y-e.at.y,a=n*e.along.x+r*e.along.y;return{x:e.at.x+2*a*e.along.x-n,y:e.at.y+2*a*e.along.y-r}}function lx(e,t,n){let r=-1;n&&(r=1);let a=[];return e.forEach((o,i)=>{let l=e[(i+1)%e.length],s=r*ox(t,o),c=r*ox(t,l);if(s>=0&&a.push(o),s>0&&c<0||s<0&&c>0){let u=s/(s-c);a.push({x:o.x+(l.x-o.x)*u,y:o.y+(l.y-o.y)*u})}}),a}function sx(e){let{x:t,y:n}=e.along,r=2*t*t-1,a=2*t*n,o=2*n*n-1,i=e.at.x-(r*e.at.x+a*e.at.y),l=e.at.y-(a*e.at.x+o*e.at.y);return[r,a,a,o,i,l]}function R5(e,t){let[n,r,a,o,i,l]=sx(e);return[-n,-r,a,o,i+n*2*t,l+r*2*t]}function B5(e,t){let n=0;for(let r of e)n=Math.max(n,ox(t,r));return n}function O5(e,t){return Math.abs(e)<10&&Math.abs(t)<10?"undecided":Math.abs(e)>Math.abs(t)?"sideways":"updown"}function L5(e,t){let n=(1-t)*6;return Math.max(0,Math.min(1,e/70,n))}function _5(e,t,n){return e?n:t?2*n:n}function D5(e,t){return t<=0?0:Math.max(0,Math.min(1,e/t))}function H5(e){return e>=80}function $5(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function cx(e){return 1-Math.pow(1-e,3)}var zo=S(G(),1);var f9=["newspaper","cloth","cloth-green","cloth-blue","cloth-plum","magazine","plain"],U5=[{family:"newspaper",name:"Newspaper"},{family:"cloth",name:"Cloth book"},{family:"magazine",name:"Magazine"},{family:"plain",name:"Plain"}],j5=[{look:"cloth",name:"Red cloth"},{look:"cloth-green",name:"Green cloth"},{look:"cloth-blue",name:"Blue cloth"},{look:"cloth-plum",name:"Plum cloth"}],I5={news:"newspaper",newsprint:"newspaper",paper:"newspaper",book:"cloth","cloth-book":"cloth","cloth-red":"cloth",hardback:"cloth"};function Fp(e){if(typeof e!="string")return;let t=e.trim().toLowerCase().replace(/[\s_]+/g,"-");if(f9.includes(t))return t;if(Object.hasOwn(I5,t))return I5[t]}function Bu(e){return e.startsWith("cloth")?"cloth":e}function ux(e){let t=e.split(/\s+[—–]\s+/);return t.length===2&&t[0]&&t[1]?t:[e]}function X5(e){return e.split(/\s*·\s*/).filter(Boolean)}var b9={newspaper:[47,39,32,26],cloth:[40,34,29,25],magazine:[52,43,35,28],plain:[30]},m9={newspaper:.66,cloth:.54,magazine:.54,plain:.5},g9={newspaper:280,cloth:210,magazine:280,plain:280},y9=4;function Y5(e,t){let n=Bu(t),r=b9[n],a=Math.max(...e.split(/\s+/).map(o=>o.length));for(let o of r){let i=Math.floor(g9[n]/(o*m9[n]));if(a<=i&&x9(e,i)<=y9)return o}return r[r.length-1]}function x9(e,t){let n=1,r=0;for(let a of e.split(/\s+/))r>0&&r+1+a.length>t?(n+=1,r=a.length):r+=a.length+(r>0?1:0);return n}var F5=300;var Br=S(C(),1);function P5({look:e,pick:t}){let[n,r]=(0,zo.useState)(!1),a=(0,zo.useRef)(null),o=(0,zo.useRef)(null),i=(0,zo.useId)(),l=Bu(e);(0,zo.useEffect)(()=>{if(!n)return;let c=u=>{a.current?.contains(u.target)||r(!1)};return document.addEventListener("pointerdown",c),()=>document.removeEventListener("pointerdown",c)},[n]);function s(c){c.key!=="Escape"||!n||(c.preventDefault(),c.stopPropagation(),r(!1),o.current?.focus())}return(0,Br.jsxs)("div",{className:"hb-notes-looks",ref:a,onKeyDown:s,children:[(0,Br.jsxs)("button",{type:"button",className:"hb-notes-look-button",ref:o,"aria-expanded":n,"aria-controls":i,onClick:()=>r(!n),children:[(0,Br.jsxs)("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8","aria-hidden":"true",children:[(0,Br.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,Br.jsx)("path",{d:"M12 3a9 9 0 0 1 0 18z",fill:"currentColor"})]}),"Look"]}),n&&(0,Br.jsxs)("div",{className:"hb-notes-look-row",id:i,role:"group","aria-label":"Look of this note",children:[(0,Br.jsx)("div",{className:"hb-notes-look-choices",children:U5.map(c=>(0,Br.jsxs)("button",{type:"button",className:"hb-notes-look-choice","aria-pressed":c.family===l,onClick:()=>{c.family!==l&&t(c.family)},children:[(0,Br.jsx)("span",{className:"hb-notes-look-swatch","data-swatch":c.family,"aria-hidden":"true",children:"Aa"}),c.name]},c.family))}),l==="cloth"&&(0,Br.jsx)("div",{className:"hb-notes-look-cloths",children:j5.map(c=>(0,Br.jsx)("button",{type:"button",className:"hb-notes-look-cloth","data-swatch":c.look,"aria-label":c.name,"aria-pressed":c.look===e,onClick:()=>t(c.look)},c.look))})]})]})}var Zs=S(C(),1),v9=/\*\*(.+?)\*\*|(?<![*\w])\*(?!\s)([^*\n]+?)(?<!\s)\*(?![*\w])/g;function Ou({text:e}){let t=[],n=0;for(let r of e.matchAll(v9)){r.index>n&&t.push(e.slice(n,r.index));let a=r[1];a!==void 0?t.push((0,Zs.jsx)("strong",{children:a},r.index)):t.push((0,Zs.jsx)("em",{children:r[2]},r.index)),n=r.index+r[0].length}return n<e.length&&t.push(e.slice(n)),(0,Zs.jsx)(Zs.Fragment,{children:t})}function Ro(e){let t=getComputedStyle(e),n=parseFloat(t.width),r=parseFloat(t.height);return Number.isFinite(n)||(n=e.clientWidth),Number.isFinite(r)||(r=e.clientHeight),{width:n,height:r}}function w9(e){let t=[];return Array.from(e.querySelectorAll("*")).forEach((n,r)=>{let a=null;n instanceof HTMLCanvasElement&&(a=n),(n.scrollTop!==0||n.scrollLeft!==0||a)&&t.push({index:r,top:n.scrollTop,left:n.scrollLeft,canvas:a})}),t}function k9(e,t){if(!t.length)return;let n=e.querySelectorAll("*");for(let{index:r,top:a,left:o,canvas:i}of t){let l=n[r];l&&(l.scrollTop=a,l.scrollLeft=o,i&&l instanceof HTMLCanvasElement&&i.width>0&&i.height>0&&l.getContext("2d")?.drawImage(i,0,0))}}function hx(e,t,n,r,a){let o=document.createElement("div");o.className="hb-notes-leaf";let i=document.createElement("div");i.className="hb-notes-leaf-page",i.style.width=`${r.width}px`,i.style.height=`${r.height}px`;for(let l of Array.from(e.children))i.appendChild(l.cloneNode(!0));return o.appendChild(i),t.appendChild(o),i.scrollLeft=n*r.width,k9(i,a),o}function Nl(e){let t=document.createElement("div");return t.className=e,t}function dx(e,t){if(t.length<3){e.style.visibility="hidden";return}let n=t.map(r=>`${r.x.toFixed(2)}px ${r.y.toFixed(2)}px`).join(", ");e.style.visibility="visible",e.style.clipPath=`polygon(${n})`,e.style.setProperty("-webkit-clip-path",`polygon(${n})`)}function q5(e,t){e.style.transform=`matrix(${t.map(n=>n.toFixed(5)).join(", ")})`}function G5(e,t,n,r,a){e.style.width=`${r.toFixed(2)}px`,e.style.height=`${a}px`;let o=E5(t).toFixed(5);e.style.transform=`translate(${t.at.x.toFixed(2)}px, ${t.at.y.toFixed(2)}px) rotate(${o}rad) translate(${n.toFixed(2)}px, ${-a/2}px)`}function K5(e,t,n,r,a){let o=Ro(e),i=w9(e),l=r>n,s=Math.min(n,r),c=Math.max(n,r),u={spine:0,width:o.width,height:o.height};a&&(u={spine:o.width/2,width:o.width/2,height:o.height});let d=[{x:0,y:0},{x:o.width,y:0},{x:o.width,y:o.height},{x:0,y:o.height}],h=2*(o.width+o.height),p=Nl("hb-notes-turn");t.appendChild(p);let f=Nl("hb-notes-turn-part"),y=Nl("hb-notes-turn-band hb-notes-turn-cast");f.appendChild(y),p.appendChild(f);let x=hx(e,p,s,o,i);a&&p.appendChild(Nl("hb-notes-turn-spine"));let b=Nl("hb-notes-flap-lift"),g=Nl("hb-notes-flap");b.appendChild(g),p.appendChild(b);let m;a?m=hx(e,g,c,o,i):(m=hx(e,g,s,o,i),m.classList.add("hb-notes-leaf-through")),m.classList.add("hb-notes-leaf-back");let v=Nl("hb-notes-turn-band hb-notes-turn-curl");g.appendChild(v);function w(T){let A=T;l||(A=1-T);let E=C5(u,A),M=lx(d,E,!0),H=B5(M,E);dx(x,lx(d,E,!1)),dx(f,M),dx(g,M.map(I=>z5(E,I))),a?q5(m,R5(E,u.spine)):q5(m,sx(E)),G5(v,E,-H,H,h),G5(y,E,0,Math.min(70,8+H*.5),h),p.style.setProperty("--hb-notes-lift",L5(H,A).toFixed(3))}function k(){p.remove()}return w(0),{set:w,end:k}}var te=S(C(),1),V5=760,S9=260,T9=180;function mx(e,t,n){let r=t.getClientRects();if(!r.length)return null;let a=r[0];return n==="last"&&(a=r[r.length-1]),a.left-e.getBoundingClientRect().left+e.scrollLeft}function N9(e){let t=e.querySelectorAll(".hb-notes-section"),n=t[t.length-1];if(!n)return 1;let r=mx(e,n,"last");return r===null?1:ix(r,Ro(e).width)+1}function A9(e){let t=Ro(e).width/(bx(e)?2:1);if(!(t>0))return[];let n=[];return e.querySelectorAll(".hb-notes-heading").forEach(r=>{let a=mx(e,r,"first");a!==null&&n.push(Math.floor(a/t))}),n}function px(e,t){if(e?.closest("input, select, textarea"))return!0;let n=e;for(;n&&n!==t;){if(/(auto|scroll)/.test(getComputedStyle(n).overflowX)&&n.scrollWidth>n.clientWidth+1)return!0;n=n.parentElement}return!1}function bx(e){return getComputedStyle(e).getPropertyValue("--hb-notes-columns").trim()==="2"}function Q5({title:e,intro:t,by:n,cover:r,look:a,sections:o,draw:i,keptLook:l,onLook:s,startPage:c,onPage:u}){let[d,h]=On({door:"identity",field:".look",initial:()=>null,revive:X=>Fp(X)??null,stored:X=>X}),p=l??d??a??"plain",f=Bu(p),[y,x]=(0,_t.useState)(!1),b=f==="newspaper"&&!r&&!y&&t!==void 0&&t.length<=F5,g=f==="magazine"&&!r&&!y,m=(0,_t.useRef)(null),[v,w]=(0,_t.useState)([]),k=(0,_t.useRef)(null),T=(0,_t.useRef)(null),A=(0,_t.useRef)(null),[E,M]=(0,_t.useState)(1),[H,I]=(0,_t.useState)(0),N=(0,_t.useRef)(null),U=(0,_t.useRef)(null),j=Math.min(H,E-1),Z=(0,_t.useRef)({shown:j,pages:E}),P=(0,_t.useRef)(c??null);function Q(X){Z.current.shown=X,I(X),P.current===null&&u?.(X)}function ge(X){let V=T.current;V&&(V.scrollLeft=X*Ro(V).width)}(0,_t.useLayoutEffect)(()=>{let X=T.current;if(!X)return;let V=()=>{let xe=m.current;xe&&!y&&xe.scrollHeight>xe.clientHeight+1&&(k.current=_e(),x(!0));let en=A9(X);w(Ri=>Ri.join()===en.join()?Ri:en);let Xn=N9(X);if(Z.current.pages=Xn,M(Xn),N.current)return;let Lo=Math.min(P.current??Z.current.shown,Xn-1);Lo!==Z.current.shown&&Q(Lo),ge(Lo)};if(k.current!==null){let xe=pe(k.current);k.current=null,xe!==null&&xe!==Z.current.shown&&Q(xe)}if(V(),I(Z.current.shown),typeof ResizeObserver>"u")return;let ve=new ResizeObserver(V);return ve.observe(X),X.querySelectorAll(".hb-notes-front, .hb-notes-cover, .hb-notes-section").forEach(xe=>ve.observe(xe)),()=>ve.disconnect()},[o.length,p,y]);function J(){let X=N.current;if(X)if(cancelAnimationFrame(X.frame),X.turn.end(),N.current=null,X.heading===1){let V=Math.min(X.to,Z.current.pages-1);ge(V),Q(V)}else ge(X.from)}function ee(X,V){let ve=T.current,xe=A.current;if(!ve||!xe||N.current)return null;ge(Math.max(X,V));let Xn={turn:K5(ve,xe,X,V,bx(ve)),from:X,to:V,progress:0,heading:1,frame:0};return N.current=Xn,Xn}function $(X,V,ve,xe){X.heading=V;let en=performance.now(),Xn=X.progress,Lo=Ri=>{if(N.current!==X)return;let ac=Math.min(1,(Ri-en)/ve);X.progress=Xn+(V-Xn)*xe(ac),X.turn.set(X.progress),ac>=1?J():X.frame=requestAnimationFrame(Lo)};X.frame=requestAnimationFrame(Lo)}function K(X){J();let V=Math.max(0,Math.min(Z.current.pages-1,X)),ve=Z.current.shown;if(V===ve)return;P.current=null;let xe=T.current;if(ax(),Ot()||!xe||Ro(xe).width===0){ge(V),Q(V);return}let en=ee(ve,V);en&&$(en,1,V5,$5)}function pe(X){let V=T.current,ve=V?.querySelectorAll(".hb-notes-heading")[X];if(!V||!ve)return null;let xe=mx(V,ve,"first");return xe===null?null:ix(xe,Ro(V).width)}function _e(){let X=null;return o.forEach((V,ve)=>{let xe=pe(ve);xe!==null&&xe<=Z.current.shown&&(X=ve)}),X}function he(X){J(),P.current=null,k.current=_e(),x(!1),s?s(X):h(X)}function Ze(X){let V=T.current,ve=pe(X);!V||ve===null||(K(ve),V.focus({preventScroll:!0}))}function Tt(X){J(),K(Z.current.shown+X)}function Ja(){let X=T.current;if(!X||N.current)return;let V=Ro(X).width,ve=M5(X.scrollLeft,V,Z.current.pages);Math.abs(X.scrollLeft-ve*V)>1&&ge(ve),ve!==Z.current.shown&&(P.current=null,Q(ve))}function zi(X){if(X.defaultPrevented)return;let V=X.target;if(!Dp(V)&&!(T.current&&px(V,T.current))){if(X.key==="ArrowRight"||X.key==="PageDown")Tt(1);else if(X.key==="ArrowLeft"||X.key==="PageUp")Tt(-1);else return;X.preventDefault()}}function la(X){X.pointerType==="mouse"||!X.isPrimary||!T.current||px(X.target,T.current)||(U.current={id:X.pointerId,x:X.clientX,y:X.clientY,forward:!0,dragging:!1,reach:0,dragged:0})}function Ol(X){if(Ot())return!1;J();let V=Z.current.shown-1;if(X.forward&&(V=Z.current.shown+1),V<0||V>Z.current.pages-1)return!1;P.current=null;let ve=ee(Z.current.shown,V);if(!ve)return!1;ve.heading=0;let xe=T.current;return xe&&(X.reach=_5(bx(xe),X.forward,Ro(xe).width)),!0}function nc(X){let V=U.current,ve=T.current;if(!V||!ve||V.id!==X.pointerId)return;let xe=X.clientX-V.x;if(!V.dragging){let Xn=O5(xe,X.clientY-V.y);if(Xn==="undecided")return;if(V.forward=xe<0,Xn==="updown"||!Ol(V)){U.current=null;return}V.dragging=!0;try{ve.setPointerCapture(X.pointerId)}catch{}}let en=N.current;en&&(V.dragged=xe,V.forward&&(V.dragged=-xe),en.progress=D5(V.dragged,V.reach),en.turn.set(en.progress))}function rc(X){let V=U.current;if(!V||V.id!==X.pointerId)return;U.current=null;let ve=N.current;if(!V.dragging||!ve)return;X.type==="pointerup"&&H5(V.dragged)?(ax(),$(ve,1,V5*(1-ve.progress)*.8+120,cx)):$(ve,0,S9,cx)}return(0,_t.useEffect)(()=>{let X=T.current;if(!X)return;let V=0,ve=xe=>{if(Math.abs(xe.deltaX)<=Math.abs(xe.deltaY)||px(xe.target,X))return;xe.preventDefault();let en=xe.timeStamp-V>T9;V=xe.timeStamp,en&&(xe.deltaX>0?Tt(1):Tt(-1))};return X.addEventListener("wheel",ve,{passive:!1}),()=>X.removeEventListener("wheel",ve)},[]),(0,_t.useEffect)(()=>()=>{let X=N.current;X&&(cancelAnimationFrame(X.frame),X.turn.end(),N.current=null)},[]),(0,te.jsxs)("article",{className:"hb-card hb-notes","data-at":j,"data-look":p,"data-paper":f==="plain"?void 0:f,style:{"--hb-notes-head":Y5(e,p)},onKeyDown:zi,children:[(0,te.jsxs)("div",{className:"hb-notes-book",ref:T,tabIndex:0,role:"group","aria-label":e,onScroll:Ja,onPointerDown:la,onPointerMove:nc,onPointerUp:rc,onPointerCancel:rc,onTouchEnd:N5,children:[(0,te.jsx)(M9,{family:f,chapters:o.length,starts:v,tiles:g}),(0,te.jsxs)("div",{className:"hb-notes-flow",children:[(0,te.jsxs)("div",{className:"hb-notes-front",ref:m,children:[r&&(0,te.jsx)("div",{className:"hb-notes-front-picture",children:i([r])}),(0,te.jsx)("p",{className:"hb-notes-front-title","aria-hidden":"true",children:e}),(0,te.jsx)("span",{className:"hb-notes-front-line","data-chapters":`${o.length} chapters`,"aria-hidden":"true"}),n&&(0,te.jsx)("p",{className:"hb-notes-front-by",children:(0,te.jsx)(C9,{by:n})}),b&&(0,te.jsx)("p",{className:"hb-notes-lead",children:(0,te.jsx)(Ou,{text:t})}),g&&(0,te.jsx)("div",{className:"hb-notes-tiles",children:o.map((X,V)=>(0,te.jsx)("button",{type:"button",className:"hb-notes-tile","data-number":V+1,onClick:()=>Ze(V),children:(0,te.jsx)("span",{children:ux(X.title).at(-1)})},V))})]}),(0,te.jsxs)("header",{className:"hb-notes-cover",children:[(0,te.jsx)("h2",{className:"hb-notes-title",children:e}),t&&!b&&(0,te.jsx)("p",{className:"hb-notes-intro",children:(0,te.jsx)(Ou,{text:t})}),(0,te.jsx)("ol",{className:"hb-notes-contents",children:o.map((X,V)=>(0,te.jsx)("li",{children:(0,te.jsxs)("button",{type:"button",className:"hb-notes-entry",onClick:()=>Ze(V),children:[(0,te.jsx)("span",{className:"hb-notes-number","aria-hidden":"true",children:V+1}),(0,te.jsx)("span",{children:(0,te.jsx)(J5,{title:X.title})})]})},V))})]}),o.map((X,V)=>(0,te.jsx)(E9,{section:X,number:V+1,draw:i},V))]}),(0,te.jsx)("div",{className:"hb-notes-room",style:{width:`${E*100}%`},"aria-hidden":"true"})]}),(0,te.jsx)("div",{className:"hb-notes-leaves",ref:A,"aria-hidden":"true",inert:!0}),(0,te.jsxs)("span",{className:"hb-notes-live","aria-live":"polite",children:["Page ",j+1]}),(0,te.jsxs)("div",{className:"hb-notes-nav",children:[(0,te.jsxs)("span",{className:"hb-notes-count","aria-hidden":"true",children:[j+1," of ",E]}),(0,te.jsx)(P5,{look:p,pick:he}),(0,te.jsx)("button",{type:"button",className:"hb-notes-arrow","aria-label":"Previous page",disabled:j===0,onClick:()=>Tt(-1),children:(0,te.jsx)(W5,{back:!0})}),(0,te.jsx)("button",{type:"button",className:"hb-notes-arrow","aria-label":"Next page",disabled:j===E-1,onClick:()=>Tt(1),children:(0,te.jsx)(W5,{})})]})]})}function M9({family:e,chapters:t,starts:n,tiles:r}){if(e==="cloth")return(0,te.jsx)("div",{className:"hb-notes-edge hb-notes-edge-cover","aria-hidden":"true"});if(e!=="magazine")return null;let a=fx(t),o=t%2===0?fx(t-1):a;return(0,te.jsxs)(te.Fragment,{children:[r&&(0,te.jsx)("div",{className:"hb-notes-edge hb-notes-edge-foot","aria-hidden":"true",style:{background:`linear-gradient(to right, ${o} 50%, ${a} 50%)`}}),n.map((i,l)=>(0,te.jsx)("div",{className:"hb-notes-edge hb-notes-edge-head","aria-hidden":"true",style:{"--hb-notes-column":i,background:fx(l+1)}},l))]})}function fx(e){return`var(--hb-notes-band-${(e-1)%6+1})`}function J5({title:e}){let t=ux(e);return t.length<2?(0,te.jsx)(te.Fragment,{children:e}):(0,te.jsxs)(te.Fragment,{children:[t[0],(0,te.jsx)("span",{className:"hb-notes-between",children:" \u2014 "}),(0,te.jsx)("span",{className:"hb-notes-second",children:t[1]})]})}function C9({by:e}){return X5(e).map((t,n)=>(0,te.jsxs)("span",{className:"hb-notes-piece",children:[n>0&&(0,te.jsx)("span",{className:"hb-notes-between",children:" \xB7 "}),t]},n))}function W5({back:e=!1}){let t="m9 5 7 7-7 7";return e&&(t="m15 5-7 7 7 7"),(0,te.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,te.jsx)("path",{d:t})})}function Z5(e){return e.type==="image"||e.type==="motion"}function E9({section:e,number:t,draw:n}){let r=e.figures??[],a=r.filter(Z5),o=r.filter(l=>!Z5(l)),i=e.paragraphs.length;return(0,te.jsxs)("section",{className:"hb-notes-section",children:[(0,te.jsxs)("h3",{className:"hb-notes-heading","data-number":t,children:[(0,te.jsx)("span",{className:"hb-notes-number","aria-hidden":"true",children:t}),(0,te.jsx)("span",{className:"hb-notes-heading-title",children:(0,te.jsx)(J5,{title:e.title})})]}),e.paragraphs.map((l,s)=>(0,te.jsxs)(_t.Fragment,{children:[(0,te.jsx)("p",{className:"hb-notes-text",children:(0,te.jsx)(Ou,{text:l})}),o.map((c,u)=>A5(u,o.length,i)===s&&(0,te.jsx)("div",{className:"hb-notes-figure","data-kind":c.type,children:n([c])},u))]},s)),e.rule&&(0,te.jsxs)("p",{className:"hb-notes-rule",children:[(0,te.jsx)("span",{className:"hb-notes-rule-name",children:"Remember"}),(0,te.jsx)("span",{className:"hb-notes-rule-text",children:(0,te.jsx)(Ou,{text:e.rule})})]}),a.map((l,s)=>(0,te.jsx)("div",{className:"hb-notes-figure hb-notes-plate","data-kind":l.type,children:n([l])},s))]})}var z9=90,R9=700,B9=50,O9=80,L9=1400,_9=260,D9=2,H9=8,gx=6,$9=3,I9={ldquo:"\u201C",rdquo:"\u201D",lsquo:"\u2018",rsquo:"\u2019",quot:'"',apos:"'",mdash:"\u2014",ndash:"\u2013",hellip:"\u2026",nbsp:" ",amp:"&",deg:"\xB0",times:"\xD7"};function yx(e){return e.replace(/&([a-z]+);/g,(t,n)=>I9[n]??t)}function U9(e){let t=[];for(let[n,r]of e.entries()){let a=/^(\d+)[.):]\s+(\S.*)$/.exec(r);if(!a||Number(a[1])!==n+1)return e;t.push(a[2])}return t}function j9(e){let t=e.split(/\n\s*\n/),n=[];for(let a of t){let o=a.replace(/\s+/g," ").trim();o&&n.push(o)}if(n.length<=gx)return n;let r=n.slice(0,gx-1);return r.push(n.slice(gx-1).join(" ")),r}function e6(e,t){let n=yx(e),r=Wt(n,t),a=r.split("**").length-1;if(r===n||a%2===0)return r;let o=r.lastIndexOf("**");return r.slice(0,o)+r.slice(o+2)}function t6(e,t){let n=ma(e,1/0);if(n!==void 0)return Wt(yx(n),t)}function X9(e){let t=Ye([e],_9);return t===void 0?void 0:yx(t)}function n6(e){if(e.type==="story"||e.type==="notes")return!0;let t=e.children;return Array.isArray(t)?t.some(n=>n6(n)):!1}function Y9(e,t,n,r){let a=ne([e.children,e.blocks])??[];!a.length&&e.figure&&typeof e.figure=="object"&&(a=[e.figure]);let o=[];if(a.forEach((i,l)=>{let s=t.at("children").at(l);for(let c of r(i,s,n+1))n6(c)?s.drop("a figure can't be a story or notes"):o.push(c)}),!!o.length)return F(o,$9,t,"children")}var F9=["image","drawing"];function P9(e,t,n,r){if(!e.cover||typeof e.cover!="object"||Array.isArray(e.cover))return;let a=t.at("cover");for(let o of r(e.cover,a,n+1)){if(F9.includes(o.type))return o;a.drop("a cover is an image or a drawing")}}function r6(e,t,n,r){let a=t6([e.title,e.heading],z9);if(!a)return t.drop("notes needs a title");let o=[];if((ne([e.sections,e.items])??[]).forEach((h,p)=>{let f=t.at("sections").at(p),y=t6([h?.title,h?.heading],O9);if(!y){f.drop("a section needs a title");return}let x=z([h.text,h.body],1/0),b=[];if(x&&(b=j9(e6(x,L9))),!b.length){f.drop("a section needs text");return}o.push(O({title:y,paragraphs:b,rule:X9(h.rule),figures:Y9(h,f,n,r)}))}),o.length<D9)return t.drop("notes needs at least 2 sections");let i=U9(o.map(h=>h.title));o.forEach((h,p)=>{h.title=i[p]});let l=z([e.intro,e.lead],1/0),s;l&&(s=e6(l.replace(/\s+/g," "),R9));let c=Ye([e.by,e.author],B9),u=P9(e,t,n,r),d=Fp(e.look);return e.look&&!d&&t.at("look").drop("no such look; left plain"),O({type:"notes",title:a,intro:s,by:c,cover:u,look:d,sections:F(o,H9,t,"sections")})}function a6(e,t){let n=z([e.svg,e.code,e.source],1/0);if(!n)return t.drop("drawing needs svg");let r=Yp(n);if(!r)return t.drop("drawing needs one well-formed <svg> with a viewBox, of at most 20000 characters");let a=L(e.caption,2e3),o;return a&&(o=Wt(a,240)),O({type:"drawing",title:L(e.title,80),caption:o,svg:r.svg,ratio:r.width/r.height})}var Jn=S(G(),1);function i6(e,t,n){let r=t.left>=e.right-1||e.left>=t.right-1,a=l=>({x:(l.left+l.right)/2,y:(l.top+l.bottom)/2});if(!n)return r?[{x:e.right,y:a(e).y},{x:t.left,y:a(e).y}]:[{x:a(e).x,y:e.bottom},{x:a(t).x,y:t.top}];if(r){let l={x:a(e).x,y:e.top},s={x:a(t).x,y:t.top};return o6(l,{x:(l.x+s.x)/2,y:Math.min(e.top,t.top)-40},s)}let o={x:e.right,y:a(e).y},i={x:t.right,y:a(t).y};return o6(o,{x:Math.max(e.right,t.right)+34,y:(o.y+i.y)/2},i)}function o6(e,t,n,r=16){return Array.from({length:r+1},(a,o)=>{let i=o/r,l=1-i;return{x:l*l*e.x+2*l*i*t.x+i*i*n.x,y:l*l*e.y+2*l*i*t.y+i*i*n.y}})}function xx(e,t,n,r){let a=e.map(u=>u.holds??[]),o=u=>u===void 0?-1:e.findIndex(d=>d.id===u),i=vx(e,n),l=new Set,s=t.map(()=>0),c;for(let u of n.slice(0,r+1)){let d=o(u.node);d===0&&l.size&&(l=new Set,s=t.map(()=>0)),d>=0&&l.add(d);for(let[p,f]of Object.entries(u.holds??{})){let y=o(p);y>=0&&(a[y]=f)}let h=t.findIndex(p=>d>=p.from&&d<=p.to);if(h>=0){let p=t[h].count??1/0;s[h]=Math.min(p,Math.max(1,s[h])+(u.tick??0))}c=d>=0?d:void 0}return{holds:a,seen:i&&n.length?l:null,lit:c,layers:s}}function vx(e,t){return e.some(n=>n.holds)||t.some(n=>n.holds||n.send||n.tick)}var Ce=S(C(),1),q9=88,G9=24,K9=16,V9=104,W9=420,Z9=260,Q9=3e3,J9=[];function eH(e,t,n,r=!1){return e*(r?V9:q9)+(e-1)*G9+t*K9<=n}function tH(e,t){let n=[];for(let r=0;r<e;r++){let a=t.find(o=>o.from===r);a?(n.push({start:r,end:a.to,group:a}),r=a.to):n.push({start:r,end:r})}return n}function s6({id:e,title:t,direction:n,nodes:r,groups:a=[]}){let o=(0,Jn.useRef)(null),i=(0,Jn.useRef)(null),l=(0,Jn.useRef)([]),s=Bt(o),[c,u]=(0,Jn.useState)(null),d=SS(e),h=d?.steps??J9,p=(0,Jn.useMemo)(()=>xx(r,a,h,d?.at??0),[r,a,h,d?.at]),y=rH(d,r,a,p,i,l,o)??p,x=vx(r,h),b=y.holds.some(T=>T.length>0),g=(0,Jn.useId)(),m=n==="down"||!eH(r.length,a.length,s,b),v=c===null?void 0:r[c],w=(T,A,E)=>(0,Ce.jsxs)("li",{className:"hb-flow-step",children:[E&&(0,Ce.jsx)(l6,{}),(0,Ce.jsx)(aH,{node:T,chips:y.holds[A],lit:y.lit===A,idle:y.seen!==null&&!y.seen.has(A),open:c===A,panelId:g,boxRef:M=>{l.current[A]=M},onTap:()=>u(M=>M===A?null:A)})]},A);function k(T){T.key==="Escape"&&c!==null&&u(null)}return(0,Ce.jsxs)("div",{className:"hb-card hb-flow",onKeyDown:k,children:[t&&(0,Ce.jsx)("div",{className:"hb-card-title",children:t}),(0,Ce.jsxs)("div",{ref:o,className:"hb-flow-box",children:[(0,Ce.jsx)("ol",{className:`hb-flow-chain ${m?"hb-flow-down":"hb-flow-right"}`,children:tH(r.length,a).map(({start:T,end:A,group:E})=>E?(0,Ce.jsxs)("li",{className:"hb-flow-step",style:{flexGrow:A-T+1},children:[T>0&&(0,Ce.jsx)(l6,{}),(0,Ce.jsxs)("div",{className:"hb-flow-group",children:[(0,Ce.jsxs)("div",{className:"hb-flow-group-head",children:[(0,Ce.jsx)("span",{className:"hb-flow-group-label",children:E.label}),E.count!==void 0&&(0,Ce.jsx)(nH,{layer:y.layers[a.indexOf(E)],count:E.count})]}),(0,Ce.jsx)("ol",{className:"hb-flow-chain",children:r.slice(T,A+1).map((M,H)=>w(M,T+H,H>0))})]})]},T):(0,Ce.jsx)(Jn.Fragment,{children:w(r[T],T,T>0)},T))}),x&&d&&(0,Ce.jsx)("div",{ref:i,className:"hb-flow-packet","aria-hidden":"true"})]}),v?.note&&(0,Ce.jsxs)("div",{id:g,className:"hb-flow-panel",role:"region","aria-label":v.label,children:[(0,Ce.jsx)("div",{className:"hb-flow-panel-title",children:v.label}),(0,Ce.jsx)("p",{className:"hb-flow-note",children:(0,Ce.jsx)(ce,{text:v.note})})]})]})}function nH({layer:e,count:t}){return(0,Ce.jsx)("span",{className:"hb-chip hb-chip-soft hb-flow-count",children:e?`layer ${e} of ${t}`:`\xD7 ${t}`})}function rH(e,t,n,r,a,o,i){let[l,s]=(0,Jn.useState)(null);return(0,Jn.useLayoutEffect)(()=>{let c=e&&e.from!==null&&e.at===e.from+1?e.steps[e.at]:void 0,u=a.current;if(!e||!c||!(c.send||c.tick)||!u||typeof u.animate!="function"||Ot()){s(null);return}let d=xx(t,n,e.steps,e.from),h=!0,p=null,f=x=>{let b=o.current[x],g=i.current?.getBoundingClientRect();if(!b||!g)return null;let m=b.getBoundingClientRect();return{left:m.left-g.left,top:m.top-g.top,right:m.right-g.left,bottom:m.bottom-g.top}},y=async(x,b,g)=>{let m=f(x),v=f(b);if(!m||!v)return h;let w=i6(m,v,b<=x);u.style.opacity="1",p=u.animate(w.map(k=>({transform:`translate(${k.x}px, ${k.y}px)`})),{duration:g,easing:"ease-in-out",fill:"forwards"});try{return await p.finished,h}catch{return!1}finally{u.style.opacity="0"}};return s(d),(async()=>{let x=c.tick?n.findIndex(b=>r.lit!==void 0&&r.lit>=b.from&&r.lit<=b.to):-1;if(x>=0){let{from:b,to:g}=n[x],m=Math.min(Z9,Q9/(2*c.tick));for(let v=1;v<=c.tick;v++){let w=d.layers.map((k,T)=>T===x?Math.min(n[x].count??1/0,Math.max(1,k)+v):k);if(!await y(g,b,m)||(s({...d,lit:b,layers:w}),!await y(b,g,m)))return;s({...d,lit:g,layers:w})}}c.send&&d.lit!==void 0&&r.lit!==void 0&&!await y(d.lit,r.lit,W9)||h&&s(null)})(),()=>{h=!1,p?.cancel()}},[e]),l}function aH({node:e,chips:t,lit:n,idle:r,open:a,panelId:o,boxRef:i,onTap:l}){let s=`hb-flow-node${n?" hb-flow-lit":""}${a?" hb-flow-open":""}${r?" hb-flow-idle":""}`,c=t.length>0&&(0,Ce.jsx)(oH,{chips:t},JSON.stringify(t)),u=(0,Ce.jsxs)(Ce.Fragment,{children:[e.icon&&(0,Ce.jsx)("span",{className:"hb-flow-icon",children:(0,Ce.jsx)(Te,{name:e.icon,size:14})}),(0,Ce.jsx)("span",{className:"hb-flow-label",children:e.label})]});return e.note?(0,Ce.jsxs)("button",{ref:i,type:"button",className:s,"aria-expanded":a,"aria-controls":a?o:void 0,"aria-current":n?"step":void 0,onClick:l,children:[u,(0,Ce.jsx)("span",{className:"hb-flow-more","aria-hidden":"true",children:a?"\u2212":"+"}),c]}):(0,Ce.jsxs)("div",{ref:i,className:s,"aria-current":n?"step":void 0,children:[u,c]})}function oH({chips:e}){return(0,Ce.jsx)("span",{className:"hb-flow-holds",children:e.map((t,n)=>(0,Ce.jsx)("span",{className:t.accent?"hb-flow-chip hb-flow-chip-accent":"hb-flow-chip",children:t.text},n))})}function l6(){return(0,Ce.jsx)("span",{className:"hb-flow-arrow","aria-hidden":"true",children:(0,Ce.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,Ce.jsx)("path",{d:"M4 12h15M13 6l6 6-6 6"})})})}var iH=10,lH=3,sH=10,cH=16,uH="group needs a label and a run of node ids next to each other";function c6(e,t){let n=ne([e.nodes,e.stages])??[],r=[],a=new Set;if(n.forEach((l,s)=>{let c=z([l?.label,l?.title,l?.name],40);if(!c){t.at("nodes").at(s).drop("node needs a label");return}let u=di(l.id);u!==void 0&&a.has(u)&&(u=void 0),u!==void 0&&a.add(u);let d=wx(l.holds,t.at("nodes").at(s).at("holds"));r.push(O({id:u,label:c,icon:ba(l.icon),note:z([l.note,l.text,l.description],280),holds:d}))}),r.length<2)return t.drop("flow needs at least 2 nodes");let o=F(r,iH,t,"nodes"),i=hH(e.groups,o,t);return O({type:"flow",id:di(e.id),title:L(e.title,80),direction:e.direction==="down"?"down":"right",nodes:o,groups:i.length?i:void 0})}function hH(e,t,n){if(!Array.isArray(e))return[];let r=[],a=new Set;return e.forEach((o,i)=>{let l=n.at("groups").at(i),s=L(o?.label,40),u=(Array.isArray(o?.nodes)?o.nodes:[]).map(y=>t.findIndex(x=>x.id!==void 0&&x.id===y)),d=u[0],h=u.length>0&&u.every((y,x)=>y>=0&&y===d+x);if(!s||!h){l.drop(uH);return}if(u.some(y=>a.has(y))){l.drop("groups can't share nodes");return}u.forEach(y=>a.add(y));let p=Y(o.count),f=p!==null&&Number.isInteger(p)&&p>=2&&p<=100?p:void 0;o.count!==void 0&&f===void 0&&l.drop("count is a whole number from 2 to 100; left out"),r.push(O({label:s,from:d,to:u[u.length-1],count:f}))}),F(r,lH,n,"groups")}function wx(e,t){if(!Array.isArray(e))return;let n=[];for(let r of e){let a=Zt(r&&typeof r=="object"?r.text:r,cH);a!==void 0&&n.push(O({text:a,accent:r?.tone==="accent"?!0:void 0}))}return F(n,sH,t,"chips")}var fn=S(G(),1);var h6=S(G(),1),Lu=Object.freeze({status:null,record:null}),d6=()=>()=>{};function u6(e){return e==="pending"||e==="sent"||e==="unknown"}var Pp=class{active=!1;entries=new Map;listeners=new Set;activate(){this.active=!0}dispose(){this.active=!1,this.entries.clear()}getSnapshot(t){return this.entries.get(t)?.snapshot??Lu}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});publish(t,n){this.entries.set(t,n);for(let r of[...this.listeners])if(this.listeners.has(r))try{r()}catch{}}begin(t){let n=this.getSnapshot(t);if(!this.active||n.record!==null||u6(n.status)||n.status==="drafted"||n.status==="blocked")return null;let r={};return this.publish(t,{snapshot:Object.freeze({status:"pending",record:null}),token:r}),r}finish(t,n,r,a,o){if(!this.active||this.entries.get(t)?.token!==n)return;let i={snapshot:Object.freeze({status:r,record:r==="sent"?a:null}),token:null};this.publish(t,i),r==="sent"&&this.active&&this.entries.get(t)===i&&o?.(a)}edit(t){let n=this.getSnapshot(t);return!this.active||n.record!==null||u6(n.status)?!1:(n.status!==null&&this.publish(t,{snapshot:Lu,token:null}),!0)}},qp=(0,h6.createContext)(null);var dH=12,pH=60,fH=100,kx=80,bH=80,mH=40,p6=20,gH=60,_u=500,yH=["select","radio","checkbox","text","slider"],xH=/^[A-Za-z_][\w-]{0,39}$/,vH=["__proto__","constructor","prototype"],wH={select:"select",dropdown:"select",radio:"radio",choice:"radio",checkbox:"checkbox",checkboxes:"checkbox",multi:"checkbox",multiselect:"checkbox",text:"text",input:"text",textarea:"text",slider:"slider",range:"slider"};function b6(e,t){let n=ne([e.fields,e.inputs,e.questions]);if(!n)return t.drop("form needs fields");let r=[];if(n.forEach((l,s)=>{let c=t.at("fields").at(s),u=TH(l,c);if(u){if(r.some(d=>d.id===u.id)){c.drop(`field id "${u.id}" is used twice`);return}r.push(u)}}),!r.length)return t.drop("form has no usable field");let a=z([e.title,e.label],80),o=kH(z([e.id,e.name],60),a),i=z([e.submit,e.button],24)??"Send";return O({type:"form",id:o,title:a,submit:i,fields:F(r,dH,t,"fields"),path:t.path})}function kH(e,t){return e||(t??"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"form-1"}function SH(e,t=fH){if(e.length<=t)return e;let n=e.slice(0,t-1),r=n.lastIndexOf(" ");return`${(r>t/2?n.slice(0,r):n).trimEnd()}\u2026`}function TH(e,t){if(!e||typeof e!="object")return t.drop("field is not an object");let n=String(e.kind??e.type??"").trim().toLowerCase(),r=wH[n];if(!r)return t.drop(`field kind "${n}" isn't one of ${yH.join(", ")}`);let a=z([e.id,e.name,e.key],200);if(!a)return t.drop("field needs an id");if(!xH.test(a))return t.drop('field id must be a word like "where" (letters, digits, _ or -)');if(vH.includes(a))return t.drop(`field id "${a}" is reserved`);let o=z([e.label,e.title],400),i=z([e.group,e.section],mH),l=O({id:a,label:o?SH(o):a,group:i,required:e.required===!0});if(r==="text")return MH(e,n,l);if(r==="slider")return CH(e,l,t);let s=AH(ne([e.options,e.choices])??[],t);if(!s.length)return t.drop(`${r} needs options`);let c=s.map(h=>h.value);if(r==="checkbox"){let h=NH(e.value).map(p=>String(p)).filter(p=>c.includes(p));return{...l,kind:r,options:s,value:[...new Set(h)]}}let u=ma([e.value,e.default]),d=u!==void 0&&c.includes(u)?u:void 0;return O({...l,kind:r,options:s,value:d})}function NH(e){return Array.isArray(e)?e:e===void 0?[]:[e]}function AH(e,t){let n=[];for(let r of e){let a=!!r&&typeof r=="object",o=a?ma([r.value,r.id,r.label],kx):ma([r],kx);if(o===void 0||n.some(s=>s.value===o))continue;let i=(a?z([r.label,r.name],kx):void 0)??o,l=a?z([r.note,r.description],bH):void 0;n.push(O({value:o,label:i,note:l}))}return F(n,pH,t,"options")}function MH(e,t,n){let r=z([e.placeholder,e.hint],gH),a=e.multiline===!0||t==="textarea",o=z([e.value,e.default],_u);return O({...n,kind:"text",placeholder:r,multiline:a,value:o})}function CH(e,t,n){let r=Y(e.min)??0,a=Y(e.max)??100;if(r>=a)return n.drop("slider needs min below max");let o=Y(e.step),i=o!==null&&o>0?o:ey((a-r)/100),l=Sx(Y(e.value)??Y(e.default)??r,r,a,i);return O({...t,kind:"slider",min:r,max:a,step:i,value:l,unit:z([e.unit],12),ends:EH(e.ends)})}function EH(e){if(!Array.isArray(e)||e.length!==2)return;let t=z([e[0]],p6),n=z([e[1]],p6);return t&&n?[t,n]:void 0}function Sx(e,t,n,r){let a=Math.min(n,Math.max(t,e)),o=Math.min(n,t+Math.round((a-t)/r)*r);return Number(o.toFixed(Math.max(f6(r),f6(t))))}function f6(e){let t=String(e),n=t.indexOf(".");return n===-1?0:t.length-n-1}function Du(e){let t={};for(let n of e.fields)n.kind==="checkbox"?t[n.id]=[...n.value]:n.kind==="slider"?t[n.id]=n.value:n.kind==="text"?t[n.id]=n.value??"":t[n.id]=n.value??null;return t}function m6(e){return typeof e=="number"?!0:Array.isArray(e)?e.length>0:typeof e=="string"&&e.trim()!==""}function g6(e,t,n){return n?!1:e.fields.every(r=>!r.required||m6(t[r.id]))}function zH(e,t){if(!m6(t??null))return"";if(e.kind==="slider")return He(t,e.unit);if(e.kind==="text")return String(t).trim().split(/\s*\n\s*/).join(" / ");let n=r=>e.options.find(a=>a.value===r)?.label??r;return e.kind==="checkbox"?t.map(n).join(", "):n(String(t))}function Tx(e,t){let n=e[t].group;return n?e[t-1]?.group!==n:!1}function y6(e,t){let n=[e.title?`Form: ${e.title} (${e.id})`:`Form: ${e.id}`];return e.fields.forEach((r,a)=>{Tx(e.fields,a)&&n.push(`\u2014 ${r.group} \u2014`),n.push(`${r.label}: ${zH(r,t[r.id])||"(none)"}`)}),n.join(`
`)}function x6(e){return{sent:!0,values:{...e}}}function Nx(e,t){if(!e||typeof e!="object"||e.sent!==!0)return null;let n=e.values,r=Du(t);if(!n||typeof n!="object"||Array.isArray(n))return r;for(let a of t.fields){if(!Object.prototype.hasOwnProperty.call(n,a.id))continue;let o=w6(a,n[a.id]);o!==void 0&&(r[a.id]=o)}return r}function v6(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,r=Du(t);for(let a of t.fields){if(!Object.prototype.hasOwnProperty.call(n,a.id))continue;let o=w6(a,n[a.id]);o!==void 0&&(r[a.id]=o)}return r}function w6(e,t){if(e.kind==="slider")return typeof t=="number"&&isFinite(t)?Sx(t,e.min,e.max,e.step):void 0;if(e.kind==="text")return typeof t=="string"&&t.length<=_u?t:void 0;let n=e.options.map(r=>r.value);return e.kind==="checkbox"?Array.isArray(t)?n.filter(r=>t.includes(r)):void 0:t===null?null:typeof t=="string"&&n.includes(t)?t:void 0}var we=S(C(),1);function k6(e){let{send:t,blockId:n,sessionScope:r}=(0,fn.useContext)(Se),a=(0,fn.useContext)(Pr),{chatActions:o,completeDraftedForms:i}=(0,fn.useContext)(se),l=(0,fn.useContext)(qp),s=(0,fn.useContext)(go),c=(0,fn.useContext)(ja),u=JSON.stringify(e),d=l!==null&&a!==null?JSON.stringify([c,a,u]):null,h=(0,fn.useSyncExternalStore)(l?.subscribe??d6,()=>l!==null&&d!==null?l.getSnapshot(d):Lu,()=>Lu),[p,f]=On({door:"identity",field:"~v",initial:()=>Du(e),revive:P=>v6(P,e),stored:P=>P}),[y,x]=On({path:e.path,door:"always",standaloneDurable:!0,initial:()=>null,revive:P=>Nx(P,e)!==null?P:null,stored:P=>P}),b=y??h.record,[g,m]=(0,fn.useState)(null),v=d===null?g:h.status,w=(0,fn.useRef)(null),k=(0,fn.useRef)(null),T=(0,fn.useRef)({record:b,setRecord:x});(0,fn.useLayoutEffect)(()=>{T.current={record:b,setRecord:x}});function A(P){w.current=P,m(P)}(0,fn.useLayoutEffect)(()=>{let P={};return k.current=P,w.current==="pending"&&A("unknown"),()=>{k.current=null}},[n,r,a,u,o]);let E=b!==null,H=(b!==null?Nx(b,e):null)??p,I=E||v==="pending"||v==="unknown"||v==="sent",U=o&&!I&&!(v==="drafted"||v==="blocked")&&g6(e,H,E);function j(P,Q){if(l!==null&&d!==null){if(T.current.record!==null||!l.edit(d))return;f({...H,[P]:Q});return}T.current.record!==null||w.current==="pending"||w.current==="unknown"||w.current==="sent"||(w.current!==null&&A(null),f({...H,[P]:Q}))}async function Z(){let P=k.current;if(!U||T.current.record!==null)return;let Q=null;if(l!==null&&d!==null){if(Q=l.begin(d),Q===null)return}else{if(P===null||w.current==="pending"||w.current==="sent"||w.current==="unknown"||w.current==="drafted"||w.current==="blocked")return;A("pending")}let ge=x6(H),J="unknown";try{let ee=await t(y6(e,ge.values));typeof ee=="string"&&Object.prototype.hasOwnProperty.call(ga,ee)&&(J=ee)}catch{}if(l!==null&&d!==null&&Q!==null){l.finish(d,Q,J,ge,s!==null&&e.path.length>0?ee=>{s.edit(e.path,ee)}:void 0);return}if(k.current===P){if(T.current.record!==null){A("sent");return}(J==="sent"||J==="drafted"&&i===!0&&l===null)&&T.current.setRecord(ge),A(J)}}return(0,we.jsxs)("form",{className:E?"hb-card hb-form hb-form-sent":"hb-card hb-form","aria-disabled":I,onSubmit:P=>{P.preventDefault(),Z()},onKeyDown:P=>{let Q=P.target;P.defaultPrevented||P.key!=="Enter"||P.nativeEvent.isComposing||P.keyCode===229||P.altKey||P.ctrlKey||P.metaKey||P.shiftKey||!(Q instanceof HTMLInputElement)||Q.type!=="text"||Q.form!==P.currentTarget||(P.preventDefault(),P.repeat||Z())},children:[e.title&&(0,we.jsx)("div",{className:"hb-card-title",children:(0,we.jsx)(ce,{text:e.title})}),(0,we.jsx)("fieldset",{disabled:I,children:e.fields.map((P,Q)=>(0,we.jsxs)("div",{children:[Tx(e.fields,Q)&&(0,we.jsx)("div",{className:"hb-form-group",children:(0,we.jsx)(ce,{text:P.group})}),(0,we.jsx)(RH,{field:P,value:H[P.id],onChange:ge=>j(P.id,ge)})]},P.id))}),(0,we.jsxs)("div",{className:"hb-form-foot",children:[!o&&!E&&(0,we.jsx)("span",{role:"note",children:"Sending unavailable in this view."}),E&&(0,we.jsx)("span",{className:"hb-form-done",role:"status",children:"\u2713 Sent"}),!E&&v!==null&&v!=="sent"&&(0,we.jsx)("span",{className:"hb-form-note",role:"status",children:v==="pending"?"Sending\u2026":ga[v]}),(0,we.jsx)("button",{type:"submit",className:"hb-pill hb-pill-solid",disabled:!U,onClick:P=>{P.preventDefault(),Z()},children:e.submit})]})]})}function RH({field:e,value:t,onChange:n}){if(e.kind==="slider"){let r=typeof t=="number"?t:e.value;return(0,we.jsxs)("label",{className:"hb-form-field",children:[(0,we.jsxs)("span",{className:"hb-calc-head",children:[(0,we.jsx)("span",{className:"hb-calc-label",children:(0,we.jsx)(ce,{text:e.label})}),(0,we.jsx)("span",{className:"hb-calc-value",children:He(r,e.unit)})]}),(0,we.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:r,onChange:a=>n(Number(a.target.value))}),e.ends&&(0,we.jsxs)("span",{className:"hb-form-ends",children:[(0,we.jsx)("span",{children:e.ends[0]}),(0,we.jsx)("span",{children:e.ends[1]})]})]})}if(e.kind==="text"){let a={className:"hb-input",value:typeof t=="string"?t:"",maxLength:_u,placeholder:e.placeholder};return(0,we.jsxs)("label",{className:"hb-form-field",children:[(0,we.jsx)("span",{className:"hb-form-label",children:(0,we.jsx)(ce,{text:e.label})}),e.multiline?(0,we.jsx)("textarea",{...a,rows:3,onChange:o=>n(o.target.value)}):(0,we.jsx)("input",{type:"text",...a,onChange:o=>n(o.target.value)})]})}if(e.kind==="select"){let r=e.options.find(a=>a.value===t);return(0,we.jsxs)("label",{className:"hb-form-field",children:[(0,we.jsx)("span",{className:"hb-form-label",children:(0,we.jsx)(ce,{text:e.label})}),(0,we.jsxs)("select",{className:"hb-input",value:r?r.value:"",onChange:a=>n(a.target.value),children:[!r&&(0,we.jsx)("option",{value:"",disabled:!0,children:"Choose\u2026"}),e.options.map(a=>(0,we.jsx)("option",{value:a.value,children:a.label},a.value))]}),r?.note&&(0,we.jsx)("span",{className:"hb-form-note",children:r.note})]})}return(0,we.jsx)(BH,{field:e,value:t,onChange:n})}function BH({field:e,value:t,onChange:n}){let r=e.kind==="radio",a=r?[String(t??"")]:Array.isArray(t)?t:[];function o(i){if(r)return n(i.value);let l=a.includes(i.value)?a.filter(s=>s!==i.value):[...a,i.value];n(e.options.map(s=>s.value).filter(s=>l.includes(s)))}return(0,we.jsxs)("div",{className:"hb-form-field",role:r?"radiogroup":"group","aria-label":e.label,children:[(0,we.jsx)("span",{className:"hb-form-label",children:(0,we.jsx)(ce,{text:e.label})}),(0,we.jsx)("div",{className:"hb-options",children:e.options.map(i=>{let l=a.includes(i.value);return(0,we.jsxs)("button",{type:"button",role:r?"radio":"checkbox","aria-checked":l,onClick:()=>o(i),className:l?"hb-option hb-option-on":"hb-option",children:[i.label,i.note&&(0,we.jsx)("span",{className:"hb-option-note",children:i.note})]},i.value)})})]})}var Kp=S(G(),1);function S6(e){let t=1/0,n=-1/0;for(let r of e)for(let a of r)a!==null&&(t=Math.min(t,a),n=Math.max(n,a));return t===1/0?{low:0,high:0}:{low:t,high:n}}function T6(e,t,n){if(e===null)return"var(--hb-well)";let r,a;if(n==="diverging"){let i=Math.max(Math.abs(t.low),Math.abs(t.high));r=e<0?"--hb-warn":"--hb-good",a=i===0?0:Math.abs(e)/i}else{let i=t.high-t.low;r="--hb-accent",a=i===0?1:(e-t.low)/i}let o=Math.round(10+60*a);return`color-mix(in srgb, var(${r}) ${o}%, transparent)`}function Gp(e,t){if(e===null)return"\u2013";let n=Number.isInteger(e)?String(e):e.toFixed(1);return t?t==="%"?`${n}%`:`${n} ${t}`:n}var ra=S(C(),1),OH=6;function N6({title:e,rows:t,cols:n,values:r,unit:a,scale:o}){let[i,l]=(0,Kp.useState)(null),s=S6(r),c=n.length<=OH;return(0,ra.jsxs)("div",{className:"hb-card hb-heatmap",children:[e&&(0,ra.jsx)("div",{className:"hb-card-title",children:e}),(0,ra.jsxs)("div",{className:"hb-heat-grid",style:{gridTemplateColumns:`minmax(0, max-content) repeat(${n.length}, minmax(0, 1fr))`},role:"table","aria-label":e??"Heat map",children:[(0,ra.jsx)("span",{}),n.map((u,d)=>(0,ra.jsx)("span",{className:"hb-heat-col",role:"columnheader",children:u},d)),t.map((u,d)=>(0,ra.jsxs)(Kp.Fragment,{children:[(0,ra.jsx)("span",{className:"hb-heat-row",role:"rowheader",children:u}),n.map((h,p)=>{let f=r[d][p];return(0,ra.jsx)("button",{type:"button",className:"hb-heat-cell",style:{background:T6(f,s,o)},onClick:()=>l({row:d,col:p}),"aria-label":`${u}, ${h}: ${f===null?"no data":Gp(f,a)}`,children:c&&f!==null?Gp(f,a):""},p)})]},d))]}),i&&(0,ra.jsxs)("div",{className:"hb-heat-picked",children:[t[i.row]," \xB7 ",n[i.col],": ",(0,ra.jsx)("b",{children:Gp(r[i.row][i.col],a)})]})]})}var A6=12;function C6(e,t){let n=M6(e.cols),r=M6(e.rows),a=Array.isArray(e.values)?e.values:[];if(!n.length||!r.length||!a.length)return t.drop("heatmap needs rows, cols and values");let o=F(n,A6,t,"cols"),i=[],l=[];if(r.forEach((u,d)=>{let h=a[d];if(!Array.isArray(h)){t.at("values").at(d).drop(`no values for row "${u}"`);return}if(h.length<o.length){t.at("values").at(d).drop(`row "${u}" has ${h.length} values, the heatmap has ${o.length} columns`);return}i.push(u),l.push(o.map((p,f)=>Y(h[f])))}),!i.length)return t.drop("heatmap has no usable row");let s=F(i,A6,t,"rows"),c=l.slice(0,s.length);return O({type:"heatmap",title:L(e.title,80),rows:s,cols:o,values:c,unit:L(e.unit,12),scale:LH(e.scale,c)})}function M6(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let r=Zt(n,24);r!==void 0&&t.push(r)}return t}function LH(e,t){return e==="sequential"||e==="diverging"?e:t.some(r=>r.some(a=>a!==null&&a<0))?"diverging":"sequential"}function E6(e,t,n,r){let a=Array.isArray(e.images)?e.images:Array.isArray(e.photos)?e.photos:[],o=[];return a.forEach((i,l)=>{let s=De(i?.url)??De(i?.src);if(!s){t.at("images").at(l).drop("photo needs an https url");return}o.push(O({url:s,caption:z([i.caption,i.alt,i.title],120),source:z([i.source,i.credit],60),...bt(i,t.at("images").at(l),n,r)}))}),o.length?O({type:"images",title:L(e.title,60),images:F(o,12,t,"photos")}):t.drop("images has no https photo")}var Vp=S(G(),1);var Qs=S(G(),1);var _H=new WeakMap;function z6(e,t,n="test"){_H.set(e,{state:t,origin:n})}var Ax=S(C(),1);function DH(e,t){return`s:${((0,Qs.isValidElement)(e)?e.key:null)??t}`}function HH({child:e}){let t=(0,Qs.useRef)(null);return(0,Qs.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let r=()=>z6(n,n.firstElementChild?"ready":"skipped","renderer");r();let a=new MutationObserver(r);return a.observe(n,{childList:!0}),()=>a.disconnect()},[]),(0,Ax.jsx)("div",{ref:t,className:"hb-slot",style:{display:"contents"},children:e})}function Ci(e){return(Array.isArray(e)?e:[e]).map((n,r)=>(0,Ax.jsx)(HH,{child:n},DH(n,r)))}var Qt=S(C(),1);function Mx(e,t){return`c:${((0,Vp.isValidElement)(e)?e.key:null)??t}`}var $H=["badge","button","link"];function R6({kinds:e,children:t}){return(0,Qt.jsx)("div",{className:"hb-row",children:t.map((n,r)=>(0,Qt.jsx)("div",{className:$H.includes(e[r])?"hb-row-cell hb-row-cell-own":"hb-row-cell",children:n},Mx(n,r)))})}function B6({children:e}){return(0,Qt.jsx)("div",{className:"hb-grid",children:e.map((t,n)=>(0,Qt.jsx)("div",{className:"hb-grid-cell",children:t},Mx(t,n)))})}function O6({children:e}){return(0,Qt.jsx)("div",{className:"hb-columns",children:e.map((t,n)=>(0,Qt.jsx)("div",{className:"hb-column",children:t},Mx(t,n)))})}function L6({title:e,collapsed:t,children:n}){let[r,a]=(0,Vp.useState)(!t);return t?(0,Qt.jsxs)("div",{className:"hb-card hb-section",children:[(0,Qt.jsxs)("button",{type:"button",className:"hb-section-toggle",onClick:()=>a(!r),"aria-expanded":r,children:[(0,Qt.jsx)("span",{className:"hb-card-title",children:(0,Qt.jsx)(ce,{text:e??""})}),(0,Qt.jsx)("svg",{className:r?"hb-chevron hb-chevron-open":"hb-chevron",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Qt.jsx)("path",{d:"M9 6l6 6-6 6"})})]}),r&&(0,Qt.jsx)("div",{className:"hb-section-body hb-appear",children:Ci(n)})]}):(0,Qt.jsxs)("div",{className:"hb-card hb-section",children:[e&&(0,Qt.jsx)("div",{className:"hb-card-title",children:(0,Qt.jsx)(ce,{text:e})}),(0,Qt.jsx)("div",{className:"hb-section-body",children:Ci(n)})]})}var IH=["chart","timeline","images","table","section","grid","list","heatmap","flip","progress","streak","actions","tiles","checklist","calculator","form"],UH=3,jH=6,XH=3;function Hu(e,t,n,r){let a=e.type,o=ne([e.children,e.items,e.blocks,e.content])??[],l=n>(a==="section"||a==="columns"?0:1),s=l?n:n+1,c=[];if(o.forEach((h,p)=>{c.push(...r(h,t.at("children").at(p),s))}),!c.length)return t.drop(`${a} has no children it can draw`),[];let u=z([e.title,e.label],60);if(l)return t.drop(`${a} nested too deep; drawn in place`),a==="section"&&u?[{type:"heading",text:u},...c]:c;if(a==="section"){let h=e.collapsed===!0,p=u;return!p&&h&&(p="Details"),[O({type:"section",title:p,collapsed:h,children:c})]}if(a==="columns")return c.length===1?c:[{type:"columns",children:F(c,XH,t,"children")}];let d=c.find(h=>IH.includes(h.type));return a==="row"&&d?(t.drop(`a ${d.type} can't sit in a row; drawn as a stack`),c):c.length===1?c:a==="row"?(c=F(c,UH,t,"children"),[{type:"row",children:c}]):(c=F(c,jH,t,"children"),[{type:"grid",children:c}])}var YH=6,FH=30,PH=999;function Cx(e,t,n,r,a=!1){let o=ne([e.tabs,e.items])??[],i=n>0||a,l=[];for(let s=0;s<o.length;s++){let c=qH(o[s],t.at("tabs").at(s),n,r);if(c&&(l.push(c),i))break}return l.length?i?(t.drop("tabs go at the top level only; first tab drawn in place"),l[0].children):l.length===1?(t.drop("tabs has only one tab; drawn in place"),l[0].children):[{type:"tabs",tabs:F(l,YH,t,"tabs")}]:(t.drop("tabs has no tab it can draw"),[])}function qH(e,t,n,r){if(!e||typeof e!="object"||Array.isArray(e))return t.drop("tab is not an object");let a=z([e.label,e.title],FH);if(!a)return t.drop("tab needs a label");let o=GH(ne([e.children,e.items,e.blocks,e.content])??[],t,n,r);if(!o.length)return t.drop("tab has no children it can draw");let i=e.badge;return Number.isInteger(i)&&i>=1&&i<=PH?{label:a,children:o,badge:i}:{label:a,children:o}}function GH(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=t.at("children").at(i);n===0&&o?.type==="tabs"?a.push(...Cx(o,l,0,r,!0)):a.push(...r(o,l,n))}),a}var Al=S(G(),1);var Bo=S(C(),1);function KH(e,t,n){return n==="ArrowRight"?(e+1)%t:n==="ArrowLeft"?(e-1+t)%t:e}function _6({labels:e,badges:t=[],panel:n}){let r=(0,Al.useContext)(fi),a=(0,Al.useContext)(ja),[o,i]=On({door:"identity",initial:()=>0,revive:d=>Number.isInteger(d)&&d>=0?d:null,stored:d=>d}),l=o<e.length?o:0,s=(0,Al.useRef)([]),c=(0,Al.useId)().replace(/[^a-zA-Z0-9]/g,"");return(0,Bo.jsxs)("div",{className:"hb-tabs",children:[(0,Bo.jsx)("div",{className:"hb-tab-bar",role:"tablist",onKeyDown:d=>{let h=KH(l,e.length,d.key);h!==l&&(d.preventDefault(),i(h),s.current[h]?.focus())},children:e.map((d,h)=>(0,Bo.jsxs)("button",{type:"button",role:"tab",id:`${c}-tab-${h}`,"aria-controls":`${c}-panel`,"aria-selected":h===l,tabIndex:h===l?0:-1,className:h===l?"hb-tab hb-tab-on":"hb-tab",ref:p=>{s.current[h]=p},onClick:()=>i(h),"aria-label":t[h]?`${d}, ${t[h]} open`:void 0,children:[(0,Bo.jsx)(ce,{text:d}),t[h]?(0,Bo.jsx)("span",{className:"hb-tab-badge","aria-hidden":"true",children:t[h]}):null]},h))}),(0,Bo.jsx)("div",{className:"hb-tab-panel hb-appear",role:"tabpanel",id:`${c}-panel`,"aria-labelledby":`${c}-tab-${l}`,children:r===null?Ci(n(l)):(0,Bo.jsx)(ja.Provider,{value:`${a}/${l}`,children:Ci(n(l))})},l)]})}var $u=S(G(),1);var D6=[1,3,8,4,6];function H6(e,t,n){return e.image&&!n?"image":e.icon?"icon":t||Ex(e.title)===null?"none":"initial"}function Ex(e){let t=e.match(/[\p{L}\p{N}]/u);return t?t[0].toLocaleUpperCase():null}function $6(e){let t=e.replaceAll("**","").split(" \xB7 ")[0].trim().toLowerCase(),n=0;for(let r of t)n=(n*31+r.codePointAt(0))%1000003;return`var(--hb-chart-${D6[n%D6.length]})`}var Re=S(C(),1);function I6({title:e,ranked:t,items:n,max:r}){let a=n.some(i=>i.bar!==void 0),o=r??Math.max(0,...n.map(i=>i.bar??0));return(0,Re.jsxs)("div",{className:a?"hb-card hb-list hb-list-bars":"hb-card hb-list",children:[e&&(0,Re.jsx)("div",{className:"hb-list-heading",children:(0,Re.jsx)(ce,{text:e})}),n.map((i,l)=>(0,Re.jsx)(VH,{item:i,rank:t?l+1:null,ceiling:o,id:`items.${l}`},l))]})}function VH({item:e,rank:t,ceiling:n,id:r}){let{send:a}=(0,$u.useContext)(Se),{externalResources:o,chatActions:i}=(0,$u.useContext)(se),l=It(),s=ct({info:e.info,title:e.infoTitle??e.title,id:r}),[c,u]=(0,$u.useState)(!1),d=H6(e,t!==null,c||!l),h=n>0?Math.max(0,Math.min(1,(e.bar??0)/n))*100:0,p=(0,Re.jsxs)(Re.Fragment,{children:[t!==null&&(0,Re.jsx)("span",{className:"hb-list-rank",children:t}),d==="image"&&(0,Re.jsx)("img",{className:"hb-list-photo",src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>u(!0)}),d==="icon"&&e.icon&&(0,Re.jsx)("span",{className:"hb-list-icon",children:(0,Re.jsx)(Te,{name:e.icon,size:17,stroke:2.2})}),d==="initial"&&(0,Re.jsx)("span",{className:"hb-list-initial",style:{background:$6(e.title)},"aria-hidden":"true",children:Ex(e.title)}),(0,Re.jsxs)("span",{className:"hb-list-body",children:[(0,Re.jsx)("span",{className:"hb-list-title",children:(0,Re.jsx)(ce,{text:e.title})}),e.subtitle&&(0,Re.jsx)("span",{className:"hb-list-subtitle",children:(0,Re.jsx)(ce,{text:e.subtitle})})]}),(e.bar!==void 0||e.value)&&(0,Re.jsxs)("span",{className:"hb-list-tail",children:[e.bar!==void 0&&(0,Re.jsx)("span",{className:"hb-list-bar","aria-hidden":"true",children:(0,Re.jsx)("span",{className:"hb-list-bar-fill",style:{width:`${h}%`}})}),e.value&&(0,Re.jsx)("span",{className:"hb-list-value",children:(0,Re.jsx)(ce,{text:e.value})})]}),(e.run?i:o&&e.url)&&(0,Re.jsx)(WH,{})]});if(e.run||o&&e.url){let f=e.run,y=f?(0,Re.jsx)("button",{type:"button",className:"hb-list-row hb-list-link hb-list-button",title:i?f:"No chat here.",disabled:!i,onClick:i?()=>a(f):void 0,children:p}):(0,Re.jsx)("a",{className:"hb-list-row hb-list-link",href:e.url,target:"_blank",rel:"noreferrer",children:p});return s.has?(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsxs)("div",{className:"hb-list-split",children:[y,s.mark]}),s.peek]}):(0,Re.jsxs)(Re.Fragment,{children:[y,s.peek]})}return(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsxs)("div",{className:s.has?"hb-list-row hb-list-open":"hb-list-row",onClick:s.has?s.open:void 0,children:[p,s.mark]}),s.peek]})}function WH(){return(0,Re.jsx)("svg",{className:"hb-list-chevron",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Re.jsx)("path",{d:"M9 6l6 6-6 6"})})}var oa=S(G(),1);var Wp=S(G(),1);function Zp(e,t){let n=e.getContext?.("2d");if(!n)return null;let r=window.devicePixelRatio||1,a=e.clientWidth,o=t??e.clientHeight;return e.width=Math.round(a*r),e.height=Math.round(o*r),n.setTransform(r,0,0,r,0,0),{ctx:n,width:a,height:o}}function Ml(e,t){let n=e.style.color;e.style.color=`var(${t})`;let r=getComputedStyle(e).color;return e.style.color=n,r}function Qp(){let[e,t]=(0,Wp.useState)(0);return(0,Wp.useEffect)(()=>{let n=()=>t(o=>o+1),r=typeof MutationObserver>"u"?null:new MutationObserver(n);r?.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]});let a=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)"):null;return a?.addEventListener?.("change",n),()=>{r?.disconnect(),a?.removeEventListener?.("change",n)}},[]),e}var aa={width:2.4,depth:1.5,thick:.16,gap:.34,open:.5,pull:.6};function ZH([e,t,n],r,a){let o=e*Math.cos(r)+n*Math.sin(r),i=-e*Math.sin(r)+n*Math.cos(r);return{x:o,y:t*Math.cos(a)-i*Math.sin(a),depth:t*Math.sin(a)+i*Math.cos(a)}}function U6(e,t,n,r,a,o){let i=e*aa.thick+(e-1)*aa.gap+aa.open,l=Math.hypot(aa.width,aa.depth+aa.pull),s=Math.min(a*.6/l,o*.9/(i*Math.cos(r)+l*Math.sin(r))),c=a*.36,u=o/2,d=([y,x,b])=>{let g=ZH([y,x-i/2,b],n,r);return{x:c+g.x*s,y:u-g.y*s}},h=aa.width/2,p=aa.depth/2,f=0;return Array.from({length:e},(y,x)=>{let b=(t[x]??0)*aa.pull,g=aa.open*(t[x]??0)/2,m=f+g,v=m+aa.thick;f=v+aa.gap+g;let w=(M,H)=>({corners:M.map(d),strength:H}),k=[],T=Math.sin(n)>0?-h:h;Math.sin(n)!==0&&k.push(w([[T,m,b-p],[T,m,b+p],[T,v,b+p],[T,v,b-p]],.62)),k.push(w([[-h,m,b+p],[h,m,b+p],[h,v,b+p],[-h,v,b+p]],.5));let A=w([[-h,v,b-p],[h,v,b-p],[h,v,b+p],[-h,v,b+p]],.22);k.push(A);let E=A.corners.reduce((M,H)=>H.x>M.x?H:M);return{faces:k,label:{x:E.x+12,y:E.y+2}}})}function QH(e,t,n){let r=!1;for(let a=0,o=e.length-1;a<e.length;o=a++){let i=e[a],l=e[o];i.y>n!=l.y>n&&t<(l.x-i.x)*(n-i.y)/(l.y-i.y)+i.x&&(r=!r)}return r}function j6(e,t,n){for(let r=e.length-1;r>=0;r--)if(e[r].faces.some(a=>QH(a.corners,t,n)))return r;return null}var kt=S(C(),1),X6=40,JH=28,e$=30,t$=340,n$={blue:"--hb-chart-1",amber:"--hb-chart-2",green:"--hb-chart-3",violet:"--hb-chart-4",accent:"--hb-accent",grey:"--hb-muted"},Y6=e=>e*Math.PI/180;function F6({title:e,caption:t,layers:n}){let r=(0,oa.useRef)(null),a=(0,oa.useRef)([]),o=(0,oa.useRef)(null),[i,l]=(0,oa.useState)(0),[s,c]=(0,oa.useState)(JH),u=r$(i,n.length),d=Bt(r),h=Qp(),p=n[i],f=k=>l(Math.max(0,Math.min(n.length-1,k))),y=k=>c(T=>Math.max(-X6,Math.min(X6,T+k)));(0,oa.useEffect)(()=>{let k=r.current,T=k&&Zp(k);!k||!T||(a.current=U6(n.length,u,Y6(s),Y6(e$),T.width,T.height),a$(T.ctx,k,T.width,T.height,a.current,n.map(A=>A.tone),n.map(A=>A.label),u))},[u,s,d,h,n]);function x(k){o.current={x:k.clientX,moved:0},k.currentTarget.setPointerCapture?.(k.pointerId)}function b(k){if(!o.current)return;let T=k.clientX-o.current.x;o.current={x:k.clientX,moved:o.current.moved+Math.abs(T)},y(T*.5)}function g(k){if(o.current&&o.current.moved<5){let T=k.currentTarget.getBoundingClientRect(),A=j6(a.current,k.clientX-T.left,k.clientY-T.top);A!==null&&f(A)}o.current=null}function m(k){let T={ArrowLeft:()=>y(-5),ArrowRight:()=>y(5),ArrowUp:()=>f(i+1),ArrowDown:()=>f(i-1)};T[k.key]&&(k.preventDefault(),k.stopPropagation(),T[k.key]())}function v(k){k.key!=="ArrowLeft"&&k.key!=="ArrowRight"||(k.preventDefault(),f(i+(k.key==="ArrowRight"?1:-1)))}let w=p.note?` ${p.note.replace(/\*\*/g,"")}`:"";return(0,kt.jsxs)("div",{className:"hb-card hb-layers",children:[e&&(0,kt.jsx)("div",{className:"hb-card-title",children:e}),(0,kt.jsxs)("div",{className:"hb-layers-body",children:[(0,kt.jsxs)("div",{className:"hb-layers-stage",children:[(0,kt.jsx)("canvas",{ref:r,className:"hb-layers-canvas",tabIndex:0,role:"img","aria-label":`${e??"Layers"} in 3D, ${p.label} pulled out, ${i+1} of ${n.length}.${w}`,onPointerDown:x,onPointerMove:b,onPointerUp:g,onPointerCancel:()=>{o.current=null},onKeyDown:m}),(0,kt.jsx)("p",{className:"hb-layers-hint",children:"Drag the drawing, or use \u2190 \u2192 on it, to turn it; \u2191 \u2193 change the slab."}),t&&(0,kt.jsx)("p",{className:"hb-layers-caption",children:t})]}),(0,kt.jsxs)("div",{className:"hb-layers-side",onKeyDown:v,children:[(0,kt.jsxs)("div",{className:"hb-steps-head",children:[(0,kt.jsx)("div",{className:"hb-steps-title",children:p.label}),(0,kt.jsx)("span",{className:"hb-steps-place",children:`${i+1} of ${n.length}`})]}),(0,kt.jsx)("div",{className:"hb-steps-body","aria-live":"polite",children:p.note&&(0,kt.jsx)("p",{className:"hb-steps-text",children:(0,kt.jsx)(ce,{text:p.note})})}),(0,kt.jsx)("div",{className:"hb-steps-foot",children:(0,kt.jsxs)("div",{className:"hb-steps-moves",children:[(0,kt.jsx)("button",{type:"button",className:"hb-pill",disabled:i===0,onClick:()=>f(i-1),children:"Back"}),(0,kt.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:i===n.length-1,onClick:()=>f(i+1),children:"Next"})]})}),(0,kt.jsx)("ol",{className:"hb-layers-list","aria-label":"Slabs",children:n.map((k,T)=>(0,kt.jsx)("li",{children:(0,kt.jsx)("button",{type:"button",className:"hb-layers-slab","aria-pressed":T===i,onClick:()=>f(T),children:k.label})},T))})]})]})]})}function r$(e,t){let[n,r]=(0,oa.useState)(()=>Array.from({length:t},(o,i)=>i===e?1:0)),a=(0,oa.useRef)(n);return a.current=n,(0,oa.useEffect)(()=>{let o=Array.from({length:t},(c,u)=>u===e?1:0);if(Ot()||typeof requestAnimationFrame!="function")return r(o);let i=a.current,l=performance.now(),s=requestAnimationFrame(function c(u){let d=Math.min(1,(u-l)/t$),h=d<.5?2*d*d:1-(-2*d+2)**2/2;r(o.map((p,f)=>(i[f]??0)+(p-(i[f]??0))*h)),d<1&&(s=requestAnimationFrame(c))});return()=>cancelAnimationFrame(s)},[e,t]),n}function a$(e,t,n,r,a,o,i,l){let s=Ml(t,"--hb-surface"),c=Ml(t,"--hb-ink"),u=Ml(t,"--hb-accent"),d=getComputedStyle(t).fontFamily||"system-ui";e.clearRect(0,0,n,r),e.lineWidth=1,e.textBaseline="middle",a.forEach((h,p)=>{let f=(l[p]??0)>.5,y=f?u:Ml(t,n$[o[p]]);h.faces.forEach((x,b)=>{let g=b===h.faces.length-1;e.beginPath(),x.corners.forEach((m,v)=>v?e.lineTo(m.x,m.y):e.moveTo(m.x,m.y)),e.closePath(),e.shadowColor=u,e.shadowBlur=f&&g?18*(l[p]??0):0,e.globalAlpha=1,e.fillStyle=s,e.fill(),e.shadowBlur=0,e.globalAlpha=g&&f?.45:x.strength,e.fillStyle=y,e.fill(),e.globalAlpha=.28,e.strokeStyle=c,e.stroke()}),e.globalAlpha=f?1:.65,e.fillStyle=f?u:c,e.font=`${f?700:600} 12.5px ${d}`,e.fillText(i[p],h.label.x,h.label.y)}),e.globalAlpha=1}var o$=["blue","amber","green","violet","accent","grey"];function P6(e,t){let n=[];return(ne([e.layers,e.levels])??[]).forEach((r,a)=>{let o=z([r?.label,r?.title,r?.name],24);if(!o)return t.at("layers").at(a).drop("layer needs a label");let i=o$.includes(r.tone)?r.tone:"blue";n.push(O({label:o,tone:i,note:z([r.note,r.text,r.description],280)}))}),n.length<2?t.drop("layers needs at least 2 slabs"):O({type:"layers",title:L(e.title,80),caption:L(e.caption,200),layers:F(n,12,t,"layers")})}var i$=12;function q6(e,t,n,r){let a=ne([e.items,e.rows]);if(!a)return t.drop("list needs items");let o=[];if(a.forEach((s,c)=>{let u=l$(s);if(!u){t.at("items").at(c).drop("row has no title");return}if(Ve(u.run)){t.at("items").at(c).drop(kn);return}o.push({...u,...bt(s,t.at("items").at(c),n,r)})}),!o.length)return t.drop("list has no row with a title");let i=e.ranked===!0||e.numbered===!0,l=typeof e.max=="number"&&isFinite(e.max)&&e.max>0?e.max:void 0;return O({type:"list",title:z([e.title],60),ranked:i,max:l,items:F(o,i$,t,"rows")})}function l$(e){if(typeof e=="string"){let o=z([e],80);return o?{title:o}:null}if(!e||typeof e!="object")return null;let t=z([e.title,e.name,e.label],80),n=t??z([e.text],160);if(!n)return null;let r=t?e.text:void 0,a=typeof e.bar=="number"&&isFinite(e.bar)&&e.bar>=0?e.bar:void 0;return O({title:n,subtitle:Ye([e.subtitle,e.description,e.detail,e.note,r],160),value:s$(e,a),bar:a,icon:ba(e.icon),image:De(e.image),run:z([e.run],300),url:De(e.url)})}function s$(e,t){for(let n of["value","price","rating","score","meta","badge"]){if(!(n in e))continue;if(e[n]===null)return"\u2013";let r=ma([e[n]],30);if(r!==void 0)return r}return t===void 0?void 0:ma([t],30)}var be=S(C(),1);function c$(e,t,n){if(e===null||t===null)return 0;if(!n.length)return Math.max(0,Math.min(1,e/t));if(e<=n[0].at)return 0;for(let r=1;r<n.length;r++)if(e<n[r].at)return(r-1+(e-n[r-1].at)/(n[r].at-n[r-1].at))/(n.length-1);return 1}function u$(e,t,n){let r=e===null?"no data":R(e,n);if(t===null)return e===null?"no data / no data":`${r} / no data`;let a=R(t),o=R(t,n);return!n||o!==a&&o!==`${a} ${n}`?`${r} / ${o}`:`${e===null?r:R(e)} / ${a} ${n}`}function h$(e,t){return e===null||t===null?0:Math.round(Math.max(0,Math.min(1,e/t))*100)}function d$(e,t,n="good",r=1/0){if(e===null)return n;let a=t.filter(l=>l.tone!==void 0).sort((l,s)=>l.at-s.at);if(!a.length)return n;let o=0,i;for(let l of a){let s=Math.min(l.at,r);if(!(s<=o)){if(e<=s)return l.tone;o=s,i=l.tone}}return i??n}var ec=(e,t)=>e===null||t===null?0:Math.max(0,Math.min(1,e/t)),Cl=e=>`${Math.round(e*1e4)/100}%`;function p$(e,t){let n=[],r=0;for(let a of[...e].sort((o,i)=>o.at-i.at)){if(!a.tone)continue;let o=Math.max(r,ec(a.at,t));o>r&&n.push({from:r,to:o,tone:a.tone}),r=o}return n}function V6({title:e,value:t,goal:n,unit:r,steps:a,shape:o="line",show_percent:i,tone:l,thresholds:s=[],segments:c=[]}){let u=s.length?s:[],d=u.length?[]:a,h=o==="circle"||o==="dashboard",p=h?ec(t,n):c$(t,n,d),f=h$(t,n),y=d$(t,u,l??"good",n??1/0);return(0,be.jsxs)("div",{className:`hb-card hb-progress hb-progress-tone-${y}`,children:[(0,be.jsxs)("div",{className:"hb-progress-head",children:[(0,be.jsx)("span",{className:"hb-progress-icon",children:(0,be.jsx)(Te,{name:"trophy",size:19,stroke:2.2})}),(0,be.jsx)("span",{className:"hb-card-title",children:e}),(0,be.jsxs)("span",{className:"hb-progress-amount",children:[(0,be.jsx)(Te,{name:"flame",size:15,stroke:2.2}),u$(t,n,r)]}),i&&!h&&(0,be.jsxs)("span",{className:"hb-progress-pct",children:[f,"%"]})]}),h?(0,be.jsx)(x$,{shape:o,share:p,percent:i?f:null,marks:u,segments:c,goal:n}):c.length?(0,be.jsx)(m$,{segments:c,goal:n,unit:r}):d.length?(0,be.jsx)(g$,{steps:d,value:t,share:p,unit:r}):(0,be.jsx)(f$,{share:p,marks:u,goal:n,unit:r})]})}function f$({share:e,marks:t,goal:n,unit:r}){let a=p$(t,n),o=`hb-progress-track${t.length?" hb-progress-track-zoned":""}`,i=(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("div",{className:o,children:[a.map((l,s)=>(0,be.jsx)("span",{className:`hb-progress-band hb-progress-band-${l.tone}`,style:{left:Cl(l.from),width:Cl(l.to-l.from)}},s)),(0,be.jsx)("span",{className:"hb-progress-fill",style:{width:Cl(e)}})]}),t.map((l,s)=>(0,be.jsx)("span",{className:"hb-progress-mark",style:{left:Cl(ec(l.at,n))}},s)),(0,be.jsx)(b$,{marks:t,goal:n,unit:r})]});return t.length?(0,be.jsx)("div",{className:"hb-progress-line",children:i}):i}function b$({marks:e,goal:t,unit:n}){let r=e.filter(a=>a.label!==void 0);return r.length?(0,be.jsx)("div",{className:"hb-progress-mark-labels",children:r.map((a,o)=>(0,be.jsx)("span",{style:{left:Cl(Math.min(.96,Math.max(.04,ec(a.at,t))))},children:typeof a.label=="number"?R(a.label,n):a.label},o))}):null}function m$({segments:e,goal:t,unit:n}){let r=0,a=e.map((o,i)=>{let l=r;return r=Math.min(1,r+(t===null?0:Math.max(0,o.value/t))),{key:i,left:l,width:r-l,label:o.label,value:o.value,tone:o.tone??"good"}});return(0,be.jsxs)(be.Fragment,{children:[(0,be.jsx)("div",{className:"hb-progress-track hb-progress-track-zoned hb-progress-track-parts",children:a.filter(o=>o.width>0).map(o=>(0,be.jsx)("span",{className:`hb-progress-seg hb-progress-seg-${o.tone}`,style:{left:Cl(o.left),width:Cl(o.width)}},o.key))}),a.some(o=>o.label)&&(0,be.jsx)("div",{className:"hb-legend",children:a.filter(o=>o.label).map(o=>(0,be.jsxs)("span",{className:"hb-legend-item",children:[(0,be.jsx)("i",{className:`hb-legend-dot hb-progress-dot-${o.tone}`}),o.label,(0,be.jsx)("span",{className:"hb-legend-value",children:R(o.value,n)})]},o.key))})]})}function g$({steps:e,value:t,share:n,unit:r}){let a=e.length,o=`${50/a}%`,i=(a-1)/a*100;return(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("div",{className:"hb-progress-nodes",children:[(0,be.jsx)("span",{className:"hb-progress-track hb-progress-track-steps",style:{left:o,right:o}}),(0,be.jsx)("span",{className:"hb-progress-fill hb-progress-fill-steps",style:{left:o,width:`${i*n}%`}}),e.map((l,s)=>{let c=t!==null&&t>=l.at;return(0,be.jsx)("span",{className:c?"hb-progress-node hb-progress-node-done":"hb-progress-node",style:{left:`${(s+.5)/a*100}%`},children:(0,be.jsx)(Te,{name:c?"check":"lock",size:12,stroke:2.6})},s)})]}),(0,be.jsx)("div",{className:"hb-progress-labels",style:{gridTemplateColumns:`repeat(${a}, minmax(0, 1fr))`},children:e.map((l,s)=>(0,be.jsx)("span",{children:typeof l.label=="number"?R(l.label,r):l.label},s))})]})}var Js=50;function G6(e,t,n){let o=((n==="dashboard"?-135:0)+(n==="dashboard"?270:360)*e)*Math.PI/180;return[60+t*Math.sin(o),60-t*Math.cos(o)]}function y$(e){return 2*Math.PI*Js*(e==="dashboard"?270/360:1)}function K6(e){return`rotate(${e==="dashboard"?135:-90} 60 60)`}function x$({shape:e,share:t,percent:n,marks:r,segments:a,goal:o}){let i=y$(e),l=e==="dashboard"?(0,be.jsx)("path",{className:"hb-progress-ring-track",d:"M 25 95 A 50 50 0 1 1 95 95"}):(0,be.jsx)("circle",{className:"hb-progress-ring-track",cx:"60",cy:"60",r:Js}),s=0,c=a.map(u=>{let d=s;return s=Math.min(1,s+(o===null?0:Math.max(0,u.value/o))),{from:d,to:s,tone:u.tone??"good"}});return(0,be.jsxs)("div",{className:`hb-progress-ring${e==="dashboard"?" hb-progress-ring-dash":""}`,children:[(0,be.jsxs)("svg",{viewBox:"0 0 120 120","aria-hidden":"true",children:[l,c.length?c.filter(u=>u.to>u.from).map((u,d)=>(0,be.jsx)("circle",{className:`hb-progress-ring-fill hb-progress-ring-${u.tone}`,cx:"60",cy:"60",r:Js,transform:K6(e),strokeDasharray:`${i*(u.to-u.from)} ${i}`,strokeDashoffset:-i*u.from},d)):(0,be.jsx)("circle",{className:"hb-progress-ring-fill",cx:"60",cy:"60",r:Js,transform:K6(e),strokeDasharray:`${i*t} ${i}`}),r.map((u,d)=>{let[h,p]=G6(ec(u.at,o),Js-9,e),[f,y]=G6(ec(u.at,o),Js+9,e);return(0,be.jsx)("line",{className:"hb-progress-ring-mark",x1:h,y1:p,x2:f,y2:y},d)})]}),n!==null&&(0,be.jsxs)("span",{className:"hb-progress-ring-pct",children:[n,"%"]})]})}var v$={good:"good",success:"good",positive:"good",ok:"good",warn:"warn",warning:"warn",caution:"warn",bad:"bad",danger:"bad",negative:"bad",error:"bad"},w$={line:"line",bar:"line",circle:"circle",ring:"circle",dashboard:"dashboard",gauge:"dashboard"};function zx(e){return typeof e=="string"?v$[e.toLowerCase()]:void 0}function k$(e){return typeof e=="string"?w$[e.toLowerCase()]:void 0}function S$(e,t){let n=L(e?.label,28)??Y(e?.label),r=Y(e?.at);return n==null||r===null?t.drop("checkpoint needs a label and a number `at`"):{label:n,at:r}}function T$(e,t){let n=Y(e?.at);if(n===null)return t.drop("threshold needs a number `at`");let r=L(e?.label,28)??Y(e?.label);return O({at:n,label:r===null?void 0:r,tone:zx(e?.tone)})}function N$(e,t){let n=Y(e?.value);return n===null||n<0?t.drop("segment needs a number `value` of 0 or more"):O({value:n,label:L(e?.label,28),tone:zx(e?.tone)})}function W6(e,t){let n=L(e.title,40);if(!n)return t.drop("progress needs a title");let r=Y(e.value);if(r===null&&e.value!==null)return t.drop("progress needs a numeric value");let a=Y(e.goal);if(a===null&&e.goal!==null||a!==null&&a<=0)return t.drop("progress needs a goal above 0");let o=[];(Array.isArray(e.thresholds)?e.thresholds:[]).forEach((d,h)=>{let p=T$(d,t.at("thresholds").at(h));p&&o.push(p)}),o.sort((d,h)=>d.at-h.at);let l=[],s=Array.isArray(e.steps)?e.steps:[];o.length&&s.length?t.at("steps").drop("thresholds replace steps"):(s.forEach((d,h)=>{let p=S$(d,t.at("steps").at(h));p&&l.push(p)}),l.sort((d,h)=>d.at-h.at));let c=[];return(Array.isArray(e.segments)?e.segments:[]).forEach((d,h)=>{let p=N$(d,t.at("segments").at(h));p&&c.push(p)}),O({type:"progress",title:n,value:r,goal:a,unit:L(e.unit,12),shape:k$(e.shape),show_percent:e.show_percent===!0?!0:void 0,tone:zx(e.tone),steps:F(l,6,t,"checkpoints"),thresholds:o.length?F(o,6,t,"thresholds"):void 0,segments:c.length?F(c,5,t,"segments"):void 0})}var Z6=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/,A$=4,M$=8,C$=3,E$=1e3,z$=60,R$=10;function Q6(e,t){let n=B$(e.t);if(!n)return t.drop("t needs a name (not a helper's) and to above 0");let r=new Set([n.name]),a=[],o=e.values&&typeof e.values=="object"&&!Array.isArray(e.values)?e.values:{};for(let[u,d]of Object.entries(o)){let h=Y(d);if(!Z6.test(u)||bi(u)||r.has(u)||h===null){t.at("values").drop(`value "${u}" left out: a new name and a number, please`);continue}r.add(u),a.push([u,h])}let i=[];(ne([e.inputs,e.sliders])??[]).forEach((u,d)=>{let h=Jg(u,t.at("inputs").at(d));if(h){if(r.has(h.id))return t.at("inputs").at(d).drop(`name "${h.id}" is used twice`);r.add(h.id),i.push(h)}});let l=e.view&&typeof e.view=="object"?e.view:{},s=[];if((ne([l.piles,l.series,e.piles,e.series])??[]).forEach((u,d)=>{let h=O$(u,r,t.at("view").at("piles").at(d));h&&s.push(h)}),!s.length)return t.drop("simulate has no pile it can work out");let c=Y(l.per);return O({type:"simulate",title:z([e.title],80),t:n,inputs:F(i,A$,t,"inputs"),values:F(a,M$,t,"values"),view:l.kind==="chart"?"chart":"dots",per:c!==null&&c>0?c:void 0,start:L(l.start,40),piles:F(s,C$,t,"piles"),unit:L(e.unit,12),source:L(e.source,120)})}function B$(e){if(!e||typeof e!="object")return null;let t=L(e.name,24),n=Y(e.to);if(!t||!Z6.test(t)||bi(t)||n===null||n<=0)return null;let r=Y(e.step),a=Math.max(r!==null&&r>0?r:1,n/E$),o=Y(e.speed),i=o!==null&&o>0?Math.min(z$,n/o):R$;return O({name:t,to:n,step:a,unit:L(e.unit,12),seconds:i})}function O$(e,t,n){let r=z([e?.name,e?.label],40),a=z([e?.formula,e?.expr],300);if(!r||!a)return n.drop("pile needs a name and a formula");try{let o=Xa(Ya(a)).filter(i=>!t.has(i));if(o.length)return n.drop(`formula uses ${o.join(", ")}, which nothing gives`)}catch(o){return n.drop(`formula can't be read (${o.message})`)}return O({name:r,formula:a,adds:z([e.adds],40)})}var In=S(G(),1);var Iu=S(G(),1);function Rx(e,t){return Math.round(Math.floor(e/t+1e-9)*t*1e9)/1e9}function J6(e,t){let n=[];for(let r=0;r*t<=e+1e-9;r++)n.push(Rx(r*t,t));return n}function Jp(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1+1e-9?1:n<=2?2:n<=5?5:10)*t}function eM(e,t){return t>0?e!==void 0&&t/e<=600?e:Jp(t/(e===void 0?150:600)):e??1}function tM(e,t,n,r){let o=[t,...n.slice(0,r+1)].findIndex(i=>e<i);return o<0?r+1:o}var $n=S(C(),1),L$=280,_$=14;function nM({piles:e,amounts:t,start:n,per:r,most:a,playing:o,unit:i,label:l}){let s=t.map(d=>Math.max(0,Math.round((d??0)/r))),c=Math.max(0,Math.round(n/r)),u=Math.max(1,...a.map(d=>Math.round(d/r)));return(0,$n.jsxs)($n.Fragment,{children:[(0,$n.jsx)("div",{className:"hb-sim-piles",children:e.map((d,h)=>(0,$n.jsx)(D$,{k:h,name:d.name,amount:t[h],counts:s,startDots:c,tallest:u,playing:o,unit:i},h))}),(0,$n.jsxs)("div",{className:"hb-legend",children:[(0,$n.jsxs)("span",{className:"hb-legend-item",children:[(0,$n.jsx)("i",{className:"hb-legend-dot",style:{background:Ae(0)}}),`${l??"Start"} (a dot is ${R(r,i,{full:!0})})`]}),e.map((d,h)=>(0,$n.jsxs)("span",{className:"hb-legend-item",children:[(0,$n.jsx)("i",{className:"hb-legend-dot",style:{background:Ae(h+1)}}),d.adds??d.name]},h))]})]})}function D$({k:e,name:t,amount:n,counts:r,startDots:a,tallest:o,playing:i,unit:l}){let s=(0,Iu.useRef)(null),c=(0,Iu.useRef)([]),u=Bt(s),d=Qp(),h=r[e],p=Math.max(20,Math.floor(u/_$)),f=u/p,y=Math.ceil(o/p)*f,x=n===null?"\u2013":R(n,l,{full:!0});return(0,Iu.useEffect)(()=>{let b=s.current;if(!b)return;let g=i&&!Ot(),m=0,v=()=>{let w=Zp(b,y);if(!w)return;let k=performance.now(),T=[1,2,3,4].map(E=>Ml(b,`--hb-chart-${E}`));for(c.current.length=Math.min(c.current.length,h);c.current.length<h;)c.current.push(g?k:0);let A=!1;w.ctx.clearRect(0,0,w.width,w.height);for(let E=0;E<h;E++){let M=Math.min(1,(k-c.current[E])/L$);M<1&&(A=!0),w.ctx.fillStyle=T[tM(E,a,r,e)],w.ctx.beginPath(),w.ctx.arc(E%p*f+f/2,w.height-(Math.floor(E/p)*f+f/2),f*.38*M,0,Math.PI*2),w.ctx.fill()}A&&(m=requestAnimationFrame(v))};return v(),()=>cancelAnimationFrame(m)},[h,r.join(),a,u,y,d]),(0,$n.jsxs)("div",{className:"hb-sim-pile",children:[(0,$n.jsx)("div",{className:"hb-sim-pile-name",children:t}),(0,$n.jsx)("div",{className:"hb-sim-amount",children:x}),(0,$n.jsx)("canvas",{ref:s,className:"hb-sim-canvas",style:{height:y},role:"img","aria-label":`${t}: ${x}, ${h} dots`})]})}var aM=S(G(),1);var er=S(C(),1),Uu=220,Oo={left:52,right:12,top:10,bottom:22};function oM({piles:e,lines:t,times:n,index:r,unit:a}){let o=(0,aM.useRef)(null),i=Bt(o),l=n[n.length-1],s=Math.max(1e-9,...t.flat().map(g=>g??0)),c=Jp(s/4),u=Math.ceil(s/c)*c,d=Jp(l/5),h=g=>Oo.left+g/l*(i-Oo.left-Oo.right),p=g=>Uu-Oo.bottom-g/u*(Uu-Oo.top-Oo.bottom),f=Array.from({length:Math.round(u/c)+1},(g,m)=>m*c),y=Array.from({length:Math.floor(l/d+1e-9)+1},(g,m)=>m*d),x=n[r],b=e.map((g,m)=>`${g.name} ${rM(t[m][r],a)}`).join(", ");return(0,er.jsxs)("div",{ref:o,className:"hb-sim-chart",children:[(0,er.jsxs)("svg",{width:"100%",height:Uu,viewBox:`0 0 ${i} ${Uu}`,role:"img","aria-label":`Line chart at ${R(x)}: ${b}`,children:[f.map(g=>(0,er.jsxs)("g",{children:[(0,er.jsx)("line",{x1:Oo.left,x2:i-Oo.right,y1:p(g),y2:p(g),className:"hb-sim-grid"}),(0,er.jsx)("text",{x:Oo.left-6,y:p(g)+4,textAnchor:"end",children:R(g,a)})]},g)),y.map(g=>(0,er.jsx)("text",{x:h(g),y:Uu-6,textAnchor:"middle",children:R(g)},g)),e.map((g,m)=>{let v=gi(t[m].slice(0,r+1).map((k,T)=>k===null?null:[h(n[T]),p(k)])),w=t[m][r];return(0,er.jsxs)("g",{style:{color:Ae(m+1)},children:[v.map((k,T)=>(0,er.jsx)("polyline",{points:k.pts.map(([A,E])=>`${A.toFixed(1)},${E.toFixed(1)}`).join(" "),className:"hb-sim-line"},T)),w!==null&&(0,er.jsx)("circle",{cx:h(x),cy:p(w),r:4.5,className:"hb-sim-point"})]},m)})]}),(0,er.jsx)("div",{className:"hb-legend",children:e.map((g,m)=>(0,er.jsxs)("span",{className:"hb-legend-item",children:[(0,er.jsx)("i",{className:"hb-legend-dot",style:{background:Ae(m+1)}}),g.name,(0,er.jsx)("span",{className:"hb-legend-value",children:rM(t[m][r],a)})]},m))})]})}function rM(e,t){return e==null?"\u2013":R(e,t,{full:!0})}var Et=S(C(),1);function lM(e){let{title:t,t:n,inputs:r,values:a,piles:o,unit:i,source:l}=e,s=(0,In.useRef)(null),c=(0,In.useRef)(n.to),[u,d]=On({door:"identity",initial:()=>Object.fromEntries(r.map(N=>[N.id,N.value])),revive:N=>{if(!N||typeof N!="object"||Array.isArray(N))return null;let U=new Set(r.map(Z=>Z.id)),j={};for(let[Z,P]of Object.entries(N))U.has(Z)&&typeof P=="number"&&isFinite(P)&&(j[Z]=P);return j},stored:N=>N}),h=(0,In.useMemo)(()=>new Map(Object.entries(u)),[u]),[p,f]=On({door:"identity",field:"~view",initial:()=>e.view,revive:N=>N==="dots"||N==="chart"?N:null,stored:N=>N}),[y,x]=(0,In.useState)(n.to),[b,g]=(0,In.useState)(!1),m=(0,In.useMemo)(()=>o.map(N=>Ya(N.formula)),[o]),v=(0,In.useMemo)(()=>new Map([...a,...h]),[a,h]),w=(0,In.useMemo)(()=>J6(n.to,n.step),[n]),k=(0,In.useMemo)(()=>iM(m,v,n.name,w),[m,v,n.name,w]),T=(0,In.useMemo)(()=>{let N=new Map([...a,...r.map(j=>[j.id,j.max])]),U=iM(m,N,n.name,[n.to]);return m.map((j,Z)=>Math.max(0,U[Z][0]??0,...k[Z].map(P=>P??0)))},[m,a,r,k,n]),A=eM(e.per,T.reduce((N,U)=>N+U,0)),E=Math.round(y/n.step),M=k.map(N=>N[E]??null);$$(b,()=>g(!1),c,n,x),I$(s,b,()=>g(!1));function H(){if(b)return g(!1);c.current>=n.to&&(c.current=0,x(0)),g(!0)}function I(N){g(!1),c.current=N,x(N)}return(0,Et.jsxs)("div",{ref:s,className:"hb-card hb-sim",children:[(0,Et.jsxs)("div",{className:"hb-sim-head",children:[t&&(0,Et.jsx)("div",{className:"hb-card-title",children:(0,Et.jsx)(ce,{text:t})}),(0,Et.jsxs)("div",{className:"hb-sim-switch",role:"group","aria-label":"View",children:[(0,Et.jsx)("button",{type:"button","aria-pressed":p==="dots",onClick:()=>f("dots"),children:"Dots"}),(0,Et.jsx)("button",{type:"button","aria-pressed":p==="chart",onClick:()=>f("chart"),children:"Line chart"})]})]}),(0,Et.jsxs)("div",{className:"hb-sim-controls",children:[(0,Et.jsxs)("button",{type:"button",className:"hb-pill hb-pill-solid hb-sim-play",onClick:H,children:[(0,Et.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",children:(0,Et.jsx)("path",{d:b?"M7 5h3.5v14H7zM13.5 5H17v14h-3.5z":"M8 5.5v13l10.5-6.5z"})}),b?"Pause":"Play"]}),(0,Et.jsxs)("label",{className:"hb-calc-slider hb-sim-time",children:[(0,Et.jsxs)("span",{className:"hb-calc-head",children:[(0,Et.jsx)("span",{className:"hb-calc-label",children:n.unit?H$(n.unit):n.name}),(0,Et.jsx)("span",{className:"hb-calc-value",children:`${R(y)} of ${R(n.to)}`})]}),(0,Et.jsx)("input",{type:"range",className:"hb-range",min:0,max:n.to,step:n.step,value:y,"aria-label":n.unit??n.name,onChange:N=>I(Number(N.target.value))})]}),r.map(N=>(0,Et.jsx)(Qg,{input:N,value:h.get(N.id)??N.value,onMove:U=>d({...u,[N.id]:U})},N.id))]}),p==="dots"?(0,Et.jsx)(nM,{piles:o,amounts:M,start:k[0][0]??0,per:A,most:T,playing:b,unit:i,label:e.start}):(0,Et.jsx)(oM,{piles:o,lines:k,times:w,index:E,unit:i}),l&&(0,Et.jsx)(Fs,{text:l})]})}function H$(e){return e.charAt(0).toUpperCase()+e.slice(1)}function iM(e,t,n,r){let a=Zd(_g);return e.map(o=>r.map(i=>ol(o,new Map(t).set(n,i),a)))}function $$(e,t,n,r,a){(0,In.useEffect)(()=>{if(!e)return;let o=performance.now(),i=requestAnimationFrame(function l(s){if(n.current=Math.min(r.to,n.current+(s-o)/1e3*(r.to/r.seconds)),o=s,a(Rx(n.current,r.step)),n.current>=r.to)return t();i=requestAnimationFrame(l)});return()=>cancelAnimationFrame(i)},[e])}function I$(e,t,n){(0,In.useEffect)(()=>{if(!t||!e.current||typeof IntersectionObserver>"u")return;let r=new IntersectionObserver(([a])=>{a.isIntersecting||n()});return r.observe(e.current),()=>r.disconnect()},[t])}function sM(e,t){let n=ne([e.items,e.steps])??[],r=[];return n.forEach((a,o)=>{let i=z([a?.title,a?.label],80);if(!i){t.at("items").at(o).drop("step needs a title");return}let l=Y(a.tick);r.push(O({title:i,text:z([a.text,a.body,a.description],600),node:di(a.node),image:De(a.image),holds:U$(a.holds,t.at("items").at(o).at("holds")),send:a.send===!0?!0:void 0,tick:l!==null&&Number.isInteger(l)&&l>=1&&l<=20?l:void 0}))}),r.length?O({type:"steps",title:L(e.title,80),for:di(e.for)??di(e.flow),items:F(r,12,t,"steps")}):t.drop("steps has no titled step")}function U$(e,t){if(!e||typeof e!="object"||Array.isArray(e))return;let n={};for(let[r,a]of Object.entries(e).slice(0,10)){let o=di(r),i=o===void 0?void 0:wx(a,t.at(o));o!==void 0&&i!==void 0&&(n[o]=i)}return Object.keys(n).length?n:void 0}var Ei=S(G(),1);var Cn=S(C(),1);function cM({title:e,for:t,items:n}){let r=It(),[a,o]=(0,Ei.useState)(0),[i,l]=(0,Ei.useState)(()=>new Set),s=TS(),c=(0,Ei.useRef)(null),u=n[a],d=f=>o(Math.max(0,Math.min(n.length-1,f)));(0,Ei.useEffect)(()=>{t!==void 0&&s(t,{steps:n,at:a,from:c.current}),c.current=a},[t,n,a,s]),(0,Ei.useEffect)(()=>()=>{t!==void 0&&s(t,void 0)},[t,s]);function h(f){if(f.key==="ArrowRight")d(a+1);else if(f.key==="ArrowLeft")d(a-1);else return;f.preventDefault()}let p=r&&u.image&&!i.has(a)?u.image:void 0;return(0,Cn.jsxs)("div",{className:"hb-card hb-steps",role:"group","aria-label":e??"Steps",onKeyDown:h,children:[(0,Cn.jsxs)("div",{className:"hb-steps-head",children:[e&&(0,Cn.jsx)("div",{className:"hb-card-title",children:e}),(0,Cn.jsx)("span",{className:"hb-steps-place",children:`${a+1} of ${n.length}`})]}),(0,Cn.jsxs)("div",{className:"hb-steps-body","aria-live":"polite",children:[(0,Cn.jsx)("div",{className:"hb-steps-title",children:u.title}),u.text&&(0,Cn.jsx)("p",{className:"hb-steps-text",children:(0,Cn.jsx)(ce,{text:u.text})}),p&&(0,Cn.jsx)("img",{className:"hb-steps-photo",src:p,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(f=>new Set(f).add(a))},a)]}),(0,Cn.jsxs)("div",{className:"hb-steps-foot",children:[(0,Cn.jsx)("div",{className:"hb-steps-dots",children:n.map((f,y)=>(0,Cn.jsx)("button",{type:"button",className:y===a?"hb-steps-dot hb-steps-dot-on":"hb-steps-dot","aria-label":`Step ${y+1}: ${f.title}`,"aria-current":y===a?"step":void 0,onClick:()=>d(y)},y))}),(0,Cn.jsxs)("div",{className:"hb-steps-moves",children:[(0,Cn.jsx)("button",{type:"button",className:"hb-pill",disabled:a===0,onClick:()=>d(a-1),children:"Back"}),(0,Cn.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:a===n.length-1,onClick:()=>d(a+1),children:"Next"})]})]})]})}function uM(e,t){let n=Y(e.count);if(n===null)return t.drop("streak needs a numeric count");let r=[];(Array.isArray(e.days)?e.days:[]).forEach((l,s)=>{let c=L(l?.label,4);if(!c){t.at("days").at(s).drop("day has no label");return}r.push(O({label:c,date:L(l.date,3),done:l.done===!0,today:l.today===!0}))});let o=L(e.label,30)??"Current streak",i=L(e.unit,12)??"days";return{type:"streak",count:n,label:o,unit:i,days:F(r,7,t,"days")}}var En=S(C(),1);function j$(e,t){return e===1&&t.endsWith("s")?t.slice(0,-1):t}function hM({count:e,label:t,unit:n,days:r}){return(0,En.jsxs)("div",{className:"hb-card hb-streak",children:[(0,En.jsxs)("div",{className:"hb-streak-head",children:[(0,En.jsxs)("div",{children:[(0,En.jsx)("div",{className:"hb-streak-label",children:t}),(0,En.jsxs)("div",{className:"hb-streak-count",children:[Ut(e,{digits:3})," ",(0,En.jsx)("span",{children:j$(e,n)})]})]}),(0,En.jsx)("span",{className:"hb-streak-medal",children:(0,En.jsx)(Te,{name:"star",size:24,stroke:2.4})})]}),r.length>0&&(0,En.jsx)("div",{className:"hb-streak-week",style:{gridTemplateColumns:`repeat(${r.length}, minmax(0, 1fr))`},children:r.map((a,o)=>(0,En.jsxs)("div",{className:a.today?"hb-streak-day hb-streak-today":"hb-streak-day",children:[(0,En.jsx)("span",{className:"hb-streak-day-label",children:a.label}),a.done?(0,En.jsx)("span",{className:"hb-streak-done",children:(0,En.jsx)(Te,{name:"check",size:15,stroke:2.6})}):(0,En.jsx)("span",{className:"hb-streak-date",children:a.date??"\xB7"}),(0,En.jsx)("span",{className:"hb-streak-dot"})]},o))})]})}var X$=8,Y$=14,F$=32,P$=18,q$=3,Bx=24,Ox=40,Lx=120,G$=["title","label","name","caption","text"],K$=["subtitle","value","text","caption","note","description"];function V$(e){let t=Wt(e,Lx);if(t===e)return t;let n=e.slice(0,Lx-1),r=n.search(/\s\S*$/);if(r>Lx/2)return t;let a=n.slice(0,Math.max(r,0)).replace(/[\s,;:.–—-]+$/,"");return a?`${a}\u2026`:""}function dM(e,t,n,r){let a=ne([e.items,e.tiles]);if(!a)return t.drop("tiles needs items");let o=[];return a.forEach((i,l)=>{let s=J$(i);if(!s){t.at("items").at(l).drop("tile has no title");return}if(Ve(s.ask)||Ve(s.run)){t.at("items").at(l).drop(kn);return}let c=Q$(i,t.at("items").at(l).at("facts"));o.push({...s,...c&&{facts:c},...bt(i,t.at("items").at(l),n,r)})}),o.length?{type:"tiles",items:W$(F(o,X$,t,"tiles"))}:t.drop("tiles has no item with a title")}function pM(e){return e.some(t=>t.value!==void 0||t.badge!==void 0||t.pick===!0||!!t.facts?.length)}function W$(e){let t=!1;return e.map(n=>{if(!n.pick)return n;if(!t)return t=!0,n;let{pick:r,...a}=n;return a})}function Z$(e){let t=Zt(e,1/0);return t!==void 0&&t.length<=Y$?t:void 0}function Q$(e,t){if(!e||typeof e!="object"||!Array.isArray(e.facts))return;let n=[];if(e.facts.forEach((r,a)=>{let o=Array.isArray(r),i=o?L(r[0],Bx):L(r?.label,Bx)??L(r?.name,Bx),l=o?Zt(r[1],Ox):Zt(r?.value,Ox)??Zt(r?.text,Ox);if(i===void 0||l===void 0){t.at(a).drop("fact needs a label and a value");return}n.push({label:i,value:l})}),!!n.length)return F(n,q$,t,"facts")}function J$(e){if(!e||typeof e!="object")return null;let t=G$.find(o=>L(e[o])!==void 0);if(!t)return null;let n=Z$(e.value),r=[];for(let o of K$){if(o==="value"&&n!==void 0)continue;let i=Zt(e[o],1/0);o!==t&&i!==void 0&&r.push(i)}let a=r.length&&V$(r.join(" \xB7 "))||void 0;return O({title:L(e[t],40),subtitle:a,image:De(e.image),icon:ba(e.icon),ask:L(e.ask,300),run:L(e.run,300),value:n,valueLabel:n===void 0?void 0:L(e.value_label,F$),badge:eI(e.badge),pick:e.pick===!0?!0:void 0})}function eI(e){let t=L(e,80);return t===void 0?void 0:Wt(t,P$)}var Sa=S(G(),1);var re=S(C(),1),fM=[1,4,8,3,6];function mM({items:e}){return pM(e)?(0,re.jsx)(iI,{items:e}):(0,re.jsx)("div",{className:"hb-tiles",children:e.map((t,n)=>(0,re.jsx)(nI,{tile:t,wash:fM[n%fM.length],id:`items.${n}`},n))})}function tI(e,t,n){if(e.run)return()=>t(e.run);if(e.ask)return()=>n(e.ask)}function nI({tile:e,wash:t,id:n}){let{send:r,fill:a}=(0,Sa.useContext)(Se),{chatActions:o}=(0,Sa.useContext)(se),i=It(),l=ct({info:e.info,title:e.infoTitle??e.title,id:n}),[s,c]=(0,Sa.useState)(!1),u=tI(e,r,a),d=`var(--hb-chart-${t})`,h=(0,re.jsxs)(re.Fragment,{children:[i&&e.image&&!s&&(0,re.jsx)("img",{src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>c(!0)}),e.icon&&(0,re.jsx)("span",{className:"hb-tile-icon",children:(0,re.jsx)(Te,{name:e.icon,size:18,stroke:2.2})}),(0,re.jsxs)("span",{className:"hb-tile-text",children:[(0,re.jsx)("span",{className:"hb-tile-title",children:e.title}),e.subtitle&&(0,re.jsx)("span",{className:"hb-tile-subtitle",children:e.subtitle})]})]}),p={background:`linear-gradient(140deg, ${d}, color-mix(in srgb, ${d} 55%, #140c24))`},f=l.has&&!u?l.open:void 0,y=u?(0,re.jsx)("button",{type:"button",className:"hb-tile",disabled:!o,onClick:o?u:void 0,title:o?e.run:"No chat here.",style:p,children:h}):(0,re.jsx)("div",{className:f?"hb-tile hb-tile-static hb-tile-open":"hb-tile hb-tile-static",style:p,onClick:f,children:h});return l.has?(0,re.jsxs)(re.Fragment,{children:[(0,re.jsxs)("div",{className:"hb-tile-cell",children:[y,l.mark]}),(0,re.jsx)(Er,{peek:l.peek})]}):y}var bM=44;function rI(e){if(e.run)return{label:Wt(e.run,bM),run:e.run};if(e.ask)return{label:Wt(e.ask,bM),ask:e.ask}}function aI(e){if(e.value===void 0&&e.badge===void 0)return;let t={};return e.value!==void 0&&(t.value=e.value),e.valueLabel!==void 0&&(t.label=e.valueLabel),e.badge!==void 0&&(t.badge=e.badge),e.pick&&(t.pick=!0),t}function oI(e,t,n){if(!t.length)return 0;if(n>0&&e>=n-2)return t.length-1;let r=0;return t.forEach((a,o)=>{Math.abs(a-e)<Math.abs(t[r]-e)&&(r=o)}),r}function iI({items:e}){let n=up()&&e.length>1,r=(0,Sa.useRef)(null),[a,o]=(0,Sa.useState)(0),i=()=>{let u=r.current;if(!u)return;let d=Array.from(u.querySelectorAll(":scope > .hb-opt"));if(!d.length)return;let h=d[0].offsetLeft;o(oI(u.scrollLeft,d.map(p=>p.offsetLeft-h),u.scrollWidth-u.clientWidth))},l=Math.min(a,e.length-1),s=e.some(u=>!!u.info?.length),c=lI(e.map(u=>u.value??""));return(0,re.jsx)("div",{className:n?"hb-opts hb-opts-row":"hb-opts",...n?{"data-at":l}:{},children:(0,re.jsxs)(Ga,{has:s,inline:!n,children:[(0,re.jsx)("div",{className:"hb-opts-strip",ref:r,onScroll:n?i:void 0,children:e.map((u,d)=>(0,re.jsx)(sI,{tile:u,id:`items.${d}`,figure:c},d))}),n&&(0,re.jsx)("div",{className:"hb-opts-dots","aria-hidden":"true",children:e.map((u,d)=>(0,re.jsx)("span",{className:d===l?"hb-opts-dot hb-opts-dot-on":"hb-opts-dot"},d))})]})})}function lI(e){let t=Math.max(0,...e.map(n=>n.length));return t<=7?"":t<=10?" hb-opt-value-long":" hb-opt-value-longer"}var gM=()=>(0,re.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,re.jsx)("path",{d:"m9 5 7 7-7 7"})});function sI({tile:e,id:t,figure:n}){let{send:r,fill:a}=(0,Sa.useContext)(Se),{chatActions:o}=(0,Sa.useContext)(se),i=It(),[l,s]=(0,Sa.useState)(!1),c=rI(e),u=ct({info:e.info,title:e.infoTitle??e.title,id:t,act:c,sum:aI(e)}),d=e.badge!==void 0&&(0,re.jsx)("span",{className:e.pick?"hb-chip hb-opt-badge hb-opt-badge-pick":"hb-chip hb-chip-plain hb-opt-badge",children:e.badge}),h=e.pick&&e.badge===void 0&&(0,re.jsx)("span",{className:"hb-opt-tick",role:"img","aria-label":"Recommended",children:(0,re.jsx)(Te,{name:"check",size:13,stroke:3})}),p=d||h,f=e.value!==void 0,y=(0,re.jsxs)(re.Fragment,{children:[i&&e.image&&!l&&(0,re.jsx)("span",{className:"hb-opt-photo",children:(0,re.jsx)("img",{src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>s(!0)})}),f&&(0,re.jsxs)("span",{className:"hb-opt-top",children:[(0,re.jsxs)("span",{className:"hb-opt-figure",children:[(0,re.jsx)("span",{className:`hb-opt-value${n}`,children:e.value}),e.valueLabel&&(0,re.jsx)("span",{className:"hb-opt-value-label",children:e.valueLabel})]}),p]}),(0,re.jsxs)("span",{className:"hb-opt-name",children:[e.icon&&(0,re.jsx)(Te,{name:e.icon,size:18,stroke:2}),(0,re.jsx)("span",{className:"hb-opt-title",children:e.title}),!f&&p]}),e.subtitle&&(0,re.jsx)("span",{className:"hb-opt-sub",children:e.subtitle}),e.facts&&(0,re.jsx)("span",{className:"hb-opt-facts",children:e.facts.map((g,m)=>(0,re.jsxs)("span",{className:"hb-opt-fact",children:[(0,re.jsx)("span",{className:"hb-opt-fact-label",children:g.label}),(0,re.jsx)("span",{className:"hb-opt-fact-value",children:g.value})]},m))})]}),x=e.pick?"hb-opt hb-opt-pick":"hb-opt";if(u.has)return(0,re.jsx)(cI,{cls:x,title:e.title,details:u,children:y});if(!c)return(0,re.jsx)("div",{className:`${x} hb-opt-static`,children:y});let b=()=>{c.run?r(c.run):c.ask&&a(c.ask)};return(0,re.jsxs)("button",{type:"button",className:`${x} hb-opt-act`,disabled:!o,onClick:o?b:void 0,title:o?c.run??c.ask:"No chat here.",children:[y,(0,re.jsxs)("span",{className:"hb-opt-more",children:[(0,re.jsx)("span",{className:"hb-opt-more-label",children:c.label}),(0,re.jsx)(gM,{})]})]})}function cI({cls:e,title:t,details:n,children:r}){let a=o=>{o.stopPropagation(),n.open()};return(0,re.jsxs)(re.Fragment,{children:[(0,re.jsxs)("div",{className:`${e} hb-opt-open`,onClick:n.open,children:[r,(0,re.jsxs)("button",{ref:n.opener.ref,type:"button",className:"hb-opt-more","aria-expanded":n.opener.expanded,"aria-label":`Look inside: ${t}`,onClick:a,children:[(0,re.jsx)("span",{className:"hb-opt-more-label",children:"Look inside"}),(0,re.jsx)(gM,{})]})]}),(0,re.jsx)(Er,{peek:n.peek})]})}var yM=14;function xM(e,t,n,r){let a=uI(e,t);if(!a)return t.drop("timeline needs groups");let o=[];return a.forEach(({group:i,at:l})=>{let s=ne([i?.items,i?.events,i?.stops,i?.steps]);if(!s){l.drop("group has no items list");return}let c=[];if(s.forEach((u,d)=>{let h=hI(u);if(!h){l.at("items").at(d).drop("stop has no title");return}c.push({...h,...bt(u,l.at("items").at(d),n,r)})}),!c.length){l.drop("group has no stop with a title");return}o.push({label:L(i.label,50)??"",items:F(c,12,l,"stops")})}),o.length?O({type:"timeline",title:L(e.title,60),groups:F(o,14,t,"groups")}):t.drop("timeline has no group with a stop")}function uI(e,t){if(Array.isArray(e.groups))return e.groups.map((r,a)=>({group:r,at:t.at("groups").at(a)}));let n=ne([e.events,e.items,e.steps,e.stops]);return n?[{group:{label:"",items:n},at:t}]:null}function hI(e){if(!e||typeof e!="object")return null;let t=z([e.title,e.name,e.label,e.activity,e.event],80),n=L(e.time,60),r=Ye([e.note,e.text,e.description,e.detail],160);return!t&&n&&n.length>yM&&(t=n,n=void 0),t?O({time:n?.slice(0,yM),title:t,place:z([e.place,e.location],60),note:r,icon:ba(e.icon)}):null}var Jt=S(C(),1),_x=e=>`${Math.round(e)}\xB0`;function dI({counts:e}){let t=[];e.need?(e.overdue&&t.push((0,Jt.jsxs)("span",{className:"hb-brief-bad",children:[e.overdue," overdue"]},"o")),t.push((0,Jt.jsxs)("span",{children:[e.need," need you"]},"n"))):t.push((0,Jt.jsx)("span",{children:"Nothing needs you today"},"n"));let n=e.handled?(0,Jt.jsxs)("span",{className:"hb-brief-good",children:["\u2713 ",e.handled," handled"]}):null,r=t.flatMap((a,o)=>o?[", ",a]:[a]);return(0,Jt.jsxs)("p",{className:"hb-brief-line",children:[r,n&&(0,Jt.jsxs)(Jt.Fragment,{children:[", and ",n]}),"."]})}function vM({greeting:e,date:t,place:n,temp:r,condition:a,high:o,low:i,sky:l,counts:s}){let c=[o!==void 0?`H ${_x(o)}`:null,i!==void 0?`L ${_x(i)}`:null].filter(Boolean).join(" \xB7 ");return(0,Jt.jsxs)("section",{className:`hb-brief hb-brief-${l}`,children:[(0,Jt.jsxs)("div",{className:"hb-brief-top",children:[(0,Jt.jsxs)("div",{className:"hb-brief-hello",children:[(t||n)&&(0,Jt.jsx)("span",{className:"hb-brief-date",children:[t,n].filter(Boolean).join(" \xB7 ")}),(0,Jt.jsx)("h2",{children:e})]}),r!==void 0&&(0,Jt.jsxs)("div",{className:"hb-brief-wx",children:[(0,Jt.jsx)("span",{className:"hb-brief-temp",children:_x(r)}),(0,Jt.jsx)("span",{className:"hb-brief-sky",children:[a,c].filter(Boolean).join(" \xB7 ")})]})]}),(0,Jt.jsx)(dI,{counts:s})]})}var pI=["clear","cloud","rain","snow","storm","fog","night"],Dx=e=>{let t=Y(e);return t!==null&&t>=0?Math.floor(t):0};function wM(e,t){let n=z([e.greeting],80);if(!n)return t.drop("briefing needs a greeting");let r=e.counts??{};return O({type:"briefing",greeting:n,date:z([e.date],40),place:z([e.place],60),temp:Y(e.temp)??void 0,condition:z([e.condition],40),high:Y(e.high)??void 0,low:Y(e.low)??void 0,sky:pI.includes(e.sky)?e.sky:"clear",counts:{overdue:Dx(r.overdue),need:Dx(r.need),handled:Dx(r.handled)}})}var El=S(G(),1);var Un=S(C(),1);function fI({idea:e,group:t}){let{fill:n}=(0,El.useContext)(Se),{chatActions:r}=(0,El.useContext)(se),a=It(),[o,i]=(0,El.useState)(!1);return(0,Un.jsxs)("button",{type:"button",className:"hb-prep-idea",disabled:!r,onClick:r?()=>n(`Tell me more about ${e.title} for ${t}`):void 0,children:[a&&!o&&(0,Un.jsx)("img",{src:e.photo,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,Un.jsxs)("span",{className:"hb-prep-cap",children:[e.title,e.note&&(0,Un.jsx)("small",{children:e.note})]})]})}function bI({group:e}){let{fill:t}=(0,El.useContext)(Se),{chatActions:n}=(0,El.useContext)(se);return(0,Un.jsxs)("article",{className:"hb-prep-group",children:[(0,Un.jsxs)("div",{className:"hb-prep-head",children:[(0,Un.jsx)("span",{className:"hb-prep-title",children:e.title}),e.date&&(0,Un.jsx)("span",{className:"hb-prep-date",children:e.date})]}),(0,Un.jsx)("div",{className:"hb-prep-grid",children:e.ideas.map((r,a)=>(0,Un.jsx)(fI,{idea:r,group:e.title},a))}),e.ask&&(0,Un.jsx)("button",{type:"button",className:"hb-prep-ask",disabled:!n,onClick:n?()=>t(e.ask.text):void 0,children:e.ask.label})]})}function kM({groups:e}){return(0,Un.jsxs)("div",{className:"hb-prep",children:[(0,Un.jsx)("span",{className:"hb-prep-label",children:"Prepared for you"}),e.map((t,n)=>(0,Un.jsx)(bI,{group:t},n))]})}function SM(e,t){let n=[];return(Array.isArray(e.groups)?e.groups:[]).slice(0,2).forEach((r,a)=>{let o=z([r?.title],60),i=(Array.isArray(r?.ideas)?r.ideas:[]).map(c=>{let u=z([c?.title],40),d=De(c?.photo);return!u||!d||Ve(u)?null:O({title:u,note:z([c?.note],80),photo:d,link:De(c?.link)})}).filter(Boolean).slice(0,4);if(!o||i.length<2){t.at("groups").at(a).drop("a group needs a title and 2-4 ideas");return}let l=z([r?.ask?.label],40),s=z([r?.ask?.text],160);n.push(O({title:o,date:z([r?.date],30),ideas:i,ask:l&&s&&!Ve(s)?{label:l,text:s}:void 0}))}),n.length?{type:"prepared",groups:n}:t.drop("prepared has no group with ideas")}var mI=["overdue","today","soon","open"],gI=["closed","tracking","protected"],TM=(e,t,n)=>(Array.isArray(e)?e:[]).map(r=>z([r],n)).filter(r=>!!r).slice(0,t);function NM(e){if(!e||typeof e!="object")return;let t=O({from:z([e.from],120),received:z([e.received],40),about:TM(e.about,4,60),trail:TM(e.trail,8,80)});return t.from||t.about.length||t.trail.length?t:void 0}function AM(e,t){let n=[];(Array.isArray(e.need)?e.need:[]).slice(0,20).forEach((a,o)=>{let i=z([a?.id],40),l=z([a?.title],80);if(!i||!l){t.at("need").at(o).drop("card needs an id and a title");return}let s=z([a?.help],120),c=De(a?.link?.url),u=z([a?.link?.label],40);n.push(O({id:i,title:l,amount:z([a?.amount],20),state:mI.includes(a?.state)?a.state:"open",stateText:z([a?.stateText],60),help:s&&!Ve(s)?s:void 0,link:c&&u?{label:u,url:c}:void 0,details:NM(a?.details)}))});let r=[];return(Array.isArray(e.handled)?e.handled:[]).slice(0,6).forEach((a,o)=>{let i=z([a?.id],40),l=z([a?.title],80);if(!i||!l||!gI.includes(a?.kind)){t.at("handled").at(o).drop("row needs an id, a title, a kind");return}r.push(O({id:i,title:l,amount:z([a?.amount],20),kind:a.kind,verb:z([a?.verb],30)??"",why:z([a?.why],120),reopen:a?.reopen===!0?!0:void 0,details:NM(a?.details)}))}),{type:"tracker",need:n,handled:r}}var ia=S(G(),1);var fe=S(C(),1),MM="hermes-genui.tracker.view",Hx="hermes-genui.tracker.handled";function $x(e){try{return localStorage.getItem(e)}catch{return null}}function CM(e,t){try{localStorage.setItem(e,t)}catch{}}function EM({d:e}){return e?(0,fe.jsxs)("details",{className:"hb-tr-details",children:[(0,fe.jsx)("summary",{children:"Details"}),(0,fe.jsxs)("dl",{children:[e.from&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("dt",{children:"From"}),(0,fe.jsx)("dd",{children:e.from})]}),e.received&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("dt",{children:"Received"}),(0,fe.jsx)("dd",{children:e.received})]}),e.about.length>0&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("dt",{children:"About"}),(0,fe.jsx)("dd",{children:e.about.join(" \xB7 ")})]}),e.trail.length>0&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("dt",{children:"So far"}),(0,fe.jsx)("dd",{children:e.trail.join(" \u2192 ")})]})]})]}):null}function yI({card:e}){let{fill:t}=(0,ia.useContext)(Se),{externalResources:n,chatActions:r}=(0,ia.useContext)(se);return(0,fe.jsxs)("article",{className:`hb-tr-card hb-tr-${e.state}`,children:[(0,fe.jsxs)("div",{className:"hb-tr-top",children:[(0,fe.jsx)("span",{className:"hb-tr-title",children:e.title}),e.amount&&(0,fe.jsx)("span",{className:"hb-tr-amount",children:e.amount})]}),e.stateText&&(0,fe.jsx)("span",{className:`hb-tr-pill hb-tr-pill-${e.state}`,children:e.stateText}),(e.link||e.help)&&(0,fe.jsxs)("div",{className:"hb-tr-acts",children:[e.link&&(n?(0,fe.jsxs)("a",{className:"hb-tr-go",href:e.link.url,target:"_blank",rel:"noreferrer",children:[e.link.label," \u2197"]}):(0,fe.jsxs)("span",{children:[e.link.label," (link unavailable)"]})),e.help&&(0,fe.jsx)("button",{type:"button",className:"hb-tr-help",disabled:!r,onClick:r?()=>t(e.help):void 0,children:e.help})]}),(0,fe.jsx)(EM,{d:e.details})]})}function xI({row:e,onReopen:t}){let{trackerManagement:n}=(0,ia.useContext)(se);return(0,fe.jsxs)("article",{className:`hb-tr-row hb-tr-${e.kind}`,children:[(0,fe.jsxs)("div",{className:"hb-tr-top",children:[(0,fe.jsxs)("span",{className:"hb-tr-title",children:[e.title,e.amount?` \xB7 ${e.amount}`:""]}),(0,fe.jsx)("span",{className:"hb-tr-verb",children:e.kind==="closed"?`\u2713 ${e.verb}`:e.verb})]}),e.why&&(0,fe.jsx)("span",{className:"hb-tr-why",children:e.why}),n&&e.reopen&&(0,fe.jsx)("button",{type:"button",className:"hb-tr-link",onClick:()=>t(e.id),children:"Reopen"}),(0,fe.jsx)(EM,{d:e.details})]})}function zM({need:e,handled:t}){let{rest:n}=(0,ia.useContext)(Se),{trackerManagement:r}=(0,ia.useContext)(se),[a,o]=(0,ia.useState)(()=>r&&$x(MM)==="done"?"done":"need"),[i,l]=(0,ia.useState)([]),[s,c]=(0,ia.useState)(!1),u=r?t.filter(f=>!i.includes(f.id)):t;(0,ia.useEffect)(()=>{if(!r)return;let f=Number($x(Hx));CM(Hx,String(t.length)),$x(Hx)!==null&&Number.isFinite(f)&&t.length>f&&f>0&&c(!0)},[t.length,r]);let d=f=>{o(f),r&&CM(MM,f)},h=f=>{r&&(l(y=>[...y,f]),n?.(`/assistant/items/${f}`,{method:"POST",body:{status:"suggested"}}))},p=e.some(f=>f.state==="overdue");return(0,fe.jsxs)("div",{className:"hb-tr",children:[!r&&(0,fe.jsx)("div",{className:"hb-text",role:"note",children:"Tracker snapshot. Reopening items is unavailable in this view."}),(0,fe.jsxs)("div",{className:"hb-tr-switch",role:"tablist","aria-label":"Needs you or handled",children:[(0,fe.jsxs)("button",{type:"button",role:"tab","aria-selected":a==="need",onClick:()=>d("need"),children:["Needs you ",(0,fe.jsx)("span",{className:`hb-tr-badge${p?" hb-tr-badge-red":""}`,children:e.length})]}),(0,fe.jsxs)("button",{type:"button",role:"tab","aria-selected":a==="done",onClick:()=>d("done"),children:["Handled ",(0,fe.jsxs)("span",{className:`hb-tr-badge hb-tr-badge-green${r&&s?" hb-tr-pulse":""}`,children:["\u2713 ",u.length]})]})]}),(0,fe.jsx)("div",{className:"hb-tr-list",role:"tabpanel",children:a==="need"?e.length?e.map(f=>(0,fe.jsx)(yI,{card:f},f.id)):(0,fe.jsx)("p",{className:"hb-tr-empty",children:"Nothing needs you right now."}):u.length?u.map(f=>(0,fe.jsx)(xI,{row:f,onReopen:h},f.id)):(0,fe.jsx)("p",{className:"hb-tr-empty",children:"When a payment, renewal or delivery mail arrives, it lands here with the reason."})})]})}var zt=S(C(),1);function RM({title:e,groups:t}){return(0,zt.jsxs)("div",{className:"hb-card hb-timeline","data-times":t.some(n=>n.items.some(r=>/[^\s]{7}/.test(r.time??"")))?"words":void 0,children:[e&&(0,zt.jsx)("div",{className:"hb-card-title",children:e}),t.map((n,r)=>(0,zt.jsxs)("div",{className:"hb-timeline-group",children:[n.label&&(0,zt.jsx)("span",{className:"hb-chip hb-chip-soft",children:n.label}),n.items.map((a,o)=>(0,zt.jsx)(vI,{stop:a,last:o===n.items.length-1,id:`groups.${r}.items.${o}`},o))]},r))]})}function vI({stop:e,last:t,id:n}){let r=ct({info:e.info,title:e.infoTitle??e.title,meta:[e.time,e.place].filter(Boolean).join(" \xB7 ")||void 0,id:n}),a=(0,zt.jsxs)("div",{className:r.has?"hb-stop hb-stop-open":"hb-stop",onClick:r.has?r.open:void 0,children:[(0,zt.jsx)("span",{className:"hb-stop-time",children:e.time??""}),(0,zt.jsxs)("span",{className:"hb-stop-rail",children:[(0,zt.jsx)("span",{className:"hb-stop-dot",children:e.icon?(0,zt.jsx)(Te,{name:e.icon,size:12,stroke:2.4}):(0,zt.jsx)("span",{className:"hb-stop-pip"})}),!t&&(0,zt.jsx)("span",{className:"hb-stop-line"})]}),(0,zt.jsxs)("div",{className:t?"hb-stop-body":"hb-stop-body hb-stop-body-gap",children:[(0,zt.jsxs)("div",{className:"hb-stop-title",children:[e.title,r.mark]}),e.place&&(0,zt.jsxs)("div",{className:"hb-stop-place",children:[(0,zt.jsx)(Te,{name:"pin",size:12,stroke:2.2}),e.place]}),e.note&&(0,zt.jsx)("div",{className:"hb-stop-note",children:e.note})]})]});return(0,zt.jsxs)(zt.Fragment,{children:[a,r.peek]})}var ue=S(C(),1);var tc={chart:{read:Mp,Component:({block:e})=>(0,ue.jsx)(Us,{spec:e.spec,pointInfo:e.pointInfo})},kpis:{read:$4,Component:({block:e})=>(0,ue.jsx)(b4,{items:e.items})},source:{read:Ep,Component:({block:e})=>(0,ue.jsx)(Fs,{...e})},timeline:{read:xM,Component:({block:e})=>(0,ue.jsx)(RM,{...e})},images:{read:E6,Component:({block:e})=>(0,ue.jsx)(MN,{block:e})},callout:{read:nA,Component:({block:e})=>(0,ue.jsx)(VN,{...e})},calendar_add:{read:YN,Component:({block:e})=>(0,ue.jsx)(jN,{...e})},person:{read:PN,Component:({block:e})=>(0,ue.jsx)(FN,{...e})},quote:{read:KN,Component:({block:e})=>(0,ue.jsx)(GN,{...e})},calendar:{read:UN,Component:({block:e})=>(0,ue.jsx)(ON,{...e})},upnext:{read:e4,Component:({block:e})=>(0,ue.jsx)(JN,{...e})},weather:{read:n4,Component:({block:e})=>(0,ue.jsx)(t4,{...e})},widget:{read:Z4,Component:({block:e})=>(0,ue.jsx)(tA,{block:e})},briefing:{read:wM,Component:({block:e})=>(0,ue.jsx)(vM,{...e})},tracker:{read:AM,Component:({block:e})=>(0,ue.jsx)(zM,{...e})},prepared:{read:SM,Component:({block:e})=>(0,ue.jsx)(kM,{...e})},table:{read:zp,Component:({block:e})=>(0,ue.jsx)(wp,{...e})},list:{read:q6,Component:({block:e})=>(0,ue.jsx)(I6,{...e})},progress:{read:W6,Component:({block:e})=>(0,ue.jsx)(V6,{...e})},streak:{read:uM,Component:({block:e})=>(0,ue.jsx)(hM,{...e})},heatmap:{read:C6,Component:({block:e})=>(0,ue.jsx)(N6,{...e})},flip:{read:AA,Component:({block:e})=>(0,ue.jsx)(NA,{...e})},story:{read:t5,Component:({block:e,draw:t})=>(0,ue.jsx)(GA,{...e,draw:t})},motion:{read:x5,Component:({block:e})=>(0,ue.jsx)(b5,{...e})},drawing:{read:a6,Component:({block:e})=>(0,ue.jsx)(T5,{...e})},notes:{read:r6,Component:({block:e,draw:t})=>(0,ue.jsx)(Q5,{...e,draw:t})},flow:{read:c6,Component:({block:e})=>(0,ue.jsx)(s6,{...e})},steps:{read:sM,Component:({block:e})=>(0,ue.jsx)(cM,{...e})},layers:{read:P6,Component:({block:e})=>(0,ue.jsx)(F6,{...e})},heading:{read:YS,Component:({block:e})=>(0,ue.jsx)($S,{text:e.text})},text:{read:FS,Component:({block:e})=>(0,ue.jsx)(IS,{text:e.text})},stat:{read:Cp,Component:({block:e})=>(0,ue.jsx)(Ys,{item:e})},divider:{read:PS,Component:()=>(0,ue.jsx)(US,{})},badge:{read:qS,Component:({block:e})=>(0,ue.jsx)(jS,{...e})},link:{read:GS,Component:({block:e})=>(0,ue.jsx)($d,{...e})},image:{read:KS,Component:({block:e})=>(0,ue.jsx)(XS,{...e})},bar:{read:Ud,Component:({block:e})=>(0,ue.jsx)(Id,{...e})},actions:{read:_S,Component:({block:e})=>(0,ue.jsx)(OS,{items:e.items})},button:{read:DS,Component:({block:e})=>(0,ue.jsx)(LS,{...e})},tiles:{read:dM,Component:({block:e})=>(0,ue.jsx)(mM,{items:e.items})},cards:{read:uA,Component:({block:e})=>(0,ue.jsx)(iA,{...e})},tasks:{read:pA,Component:({block:e})=>(0,ue.jsx)(dA,{...e})},result:{read:mA,Component:({block:e})=>(0,ue.jsx)(bA,{...e})},suggestions:{read:yA,Component:({block:e})=>(0,ue.jsx)(gA,{...e})},checklist:{read:SA,Component:({block:e})=>(0,ue.jsx)(wA,{...e})},calculator:{read:wN,Component:({block:e})=>(0,ue.jsx)(vN,{...e})},simulate:{read:Q6,Component:({block:e})=>(0,ue.jsx)(lM,{...e})},form:{read:b6,Component:({block:e})=>(0,ue.jsx)(k6,{...e})},row:{read:Hu,Component:({block:e,draw:t})=>(0,ue.jsx)(R6,{kinds:e.children.map(n=>n.type),children:t(e.children)})},section:{read:Hu,Component:({block:e,draw:t})=>(0,ue.jsx)(L6,{title:e.title,collapsed:e.collapsed,children:t(e.children)})},grid:{read:Hu,Component:({block:e,draw:t})=>(0,ue.jsx)(B6,{children:t(e.children)})},columns:{read:Hu,Component:({block:e,draw:t})=>(0,ue.jsx)(O6,{children:t(e.children)})},tabs:{read:Cx,Component:({block:e,draw:t})=>(0,ue.jsx)(_6,{labels:e.tabs.map(n=>n.label),badges:e.tabs.map(n=>n.badge),panel:n=>t(e.tabs[n].children)})}};var Rl=S(G(),1);var zl=S(C(),1),wI="Pending\u2026";function BM({items:e}){let{send:t}=(0,Rl.useContext)(Se),{chatActions:n}=(0,Rl.useContext)(se),[r,a]=(0,Rl.useState)(null),o=(0,Rl.useRef)(0);return(0,zl.jsxs)("div",{className:"hb-followups",children:[e.map((i,l)=>(0,zl.jsxs)("button",{type:"button",className:"hb-pill",title:n?i.run:"No chat here.",disabled:!n,onClick:async()=>{if(!n)return;let s=++o.current;a("pending");let c="unknown";try{let u=await t(i.run,{force:!0});typeof u=="string"&&Object.prototype.hasOwnProperty.call(ga,u)&&(c=u)}catch{}s===o.current&&a(c)},children:[(0,zl.jsx)(Te,{name:"spark",size:14,stroke:2.2}),(0,zl.jsx)("span",{className:"hb-followup-label",children:i.label})]},l)),(0,zl.jsx)("span",{className:"hb-followups-said",role:"status","aria-live":"polite",children:n?r==="pending"?wI:r?ga[r]:"":""})]})}var zte=Object.keys(tc);function ef(e){let t=e,n,r,a,o,i,l,s=new Bs;Ix(t)&&Array.isArray(t.blocks)&&(typeof t.type!="string"&&(n=CS(t.version),r=L(t.updated_at,40),a=kI(t.links,s.at("links")),o=lu(t.align),i=lu(t.text_align),l=SI(t.follow_ups,s.at("follow_ups"))),t=t.blocks),Ix(t)&&typeof t.type=="string"&&(t=[t]);let c=[];Array.isArray(t)&&t.forEach((d,h)=>{c.push(...Ux(d,s.at(h),0))});let u={blocks:c,dropped:s.dropped};return n!==void 0&&(u.version=n),r!==void 0&&(u.updatedAt=r),a!==void 0&&(u.links=a),o!==void 0&&(u.align=o),i!==void 0&&(u.textAlign=i),l!==void 0&&(u.followUps=l),u}function jx(e){return e.align}function Xx(e){return e.text_align}function Ix(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function kI(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((a,o)=>{let i=MS(typeof a=="string"?a:a?.id);if(!i){t.at(o).drop("a link must name a board by its address");return}let l=typeof a=="object"&&a!==null?L(a.note,80):void 0;n.push(l?{id:i,note:l}:{id:i})});let r=F(n,3,t,"links");return r.length?r:void 0}function SI(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((a,o)=>{let i=z([a?.label,a?.text],1/0),l=z([a?.run,a?.ask,a?.message],1/0);if(!i||!l){t.at(o).drop("button needs a label and a run message");return}if(Ve(l)){t.at(o).drop(kn);return}n.push({label:i,run:l})});let r=F(n,4,t,"follow-ups");return r.length?r:void 0}function Ux(e,t,n){if(!Ix(e))return t.drop("not a block object"),[];let r=e.type;if(_N()&&cy(r,t))return[];let a=Object.hasOwn(tc,r)?tc[r]:void 0;if(!a)return t.drop(`unknown type "${r}"`),[];let o=a.read(e,t,n,Ux);if(!o)return[];let i=Array.isArray(o)?o:[o];e.info!=null&&pp.has(r)?t.at("info").drop(`${r} takes no details of its own`):i.length===1&&Object.assign(i[0],bt(e,t,n,Ux));let l=lu(e.align);if(l)for(let c of i)jx(c)===void 0&&Object.assign(c,{align:l});let s=lu(e.text_align);if(s)for(let c of i)Xx(c)===void 0&&Object.assign(c,{text_align:s});return i}var Pt=S(G(),1);var TI=24,NI=8,tf=(e,t,n)=>Math.max(t,Math.min(n,e));function OM(e,t,n,r,a=8,o=NI){let i=Math.max(t.left,r.left)+o,l=Math.max(t.top,r.top)+o,s=Math.min(t.left+t.width,r.left+r.width)-o,c=Math.min(t.top+t.height,r.top+r.height)-o,{width:u,height:d}=n,h=e.left+e.width/2,p=e.top+e.height/2,f=(g,m)=>g>=i&&m>=l&&g+u<=s&&m+d<=c,y=(g,m,v)=>f(m,v)?{side:g,left:m-t.left,top:v-t.top}:null,x=tf(p-TI,l,c-d),b=tf(h-u/2,i,s-u);return y("right",e.left+e.width+a,x)??y("left",e.left-a-u,x)??y("below",b,e.top+e.height+a)??y("above",b,e.top-a-d)}function LM(e){let t=e.find(Yg),n=r=>r.type==="chart"||r.type==="table"&&r!==t||(r.type==="row"||r.type==="section")&&r.children.some(n);return e.some(n)?480:340}var Bl=S(C(),1);function HM(){let e=(0,Pt.useContext)(wo);(0,Pt.useContext)(ny);let t=e?.open;return!e?.wide||!t||t.mode!=="panel"||!t.anchor.isConnected?null:(0,Bl.jsx)(MI,{open:t,onClose:e.close,onNoRoom:e.showPeek},t.opening)}var _M=18,DM=({left:e,top:t,width:n,height:r})=>({left:e,top:t,width:n,height:r});function Yx(e){let t=e.lastIndexOf("#");return t>0?e.slice(0,t):null}var AI=(e,t)=>e.side===t.side&&e.left===t.left&&e.top===t.top&&e.notch===t.notch;function MI({open:e,onClose:t,onNoRoom:n}){let r=(0,Pt.useRef)(null),a=(0,Pt.useRef)(null),o=(0,Pt.useId)(),[i,l]=(0,Pt.useState)(null),s=(0,Pt.useRef)(e.anchor);s.current=e.anchor,(0,Pt.useLayoutEffect)(()=>{let h=r.current,p=h?.parentElement;if(!h||!p||!e.anchor.isConnected)return;let f=e.anchor.getBoundingClientRect(),y=p.getBoundingClientRect(),x=h.getBoundingClientRect(),b={left:0,top:0,width:window.innerWidth,height:window.innerHeight},g=OM(DM(f),DM(y),{width:x.width,height:x.height},b);if(!g){n(e.id);return}let m=g.side==="right"||g.side==="left",v=m?f.top+f.height/2-y.top-g.top:f.left+f.width/2-y.left-g.left,w={...g,notch:tf(v,_M,(m?x.height:x.width)-_M)};l(k=>k&&AI(k,w)?k:w)});let[,c]=(0,Pt.useReducer)(h=>h+1,0);(0,Pt.useEffect)(()=>{let h=p=>{let f=r.current,y=f?.parentElement;y&&p.target instanceof Node&&y.contains(p.target)&&!f.contains(p.target)&&c()};return window.addEventListener("scroll",h,!0),window.addEventListener("resize",c),()=>{window.removeEventListener("scroll",h,!0),window.removeEventListener("resize",c)}},[]);let u=i!==null;(0,Pt.useLayoutEffect)(()=>{u&&a.current?.focus({preventScroll:!0})},[u]),(0,Pt.useLayoutEffect)(()=>{let h=r.current;return()=>{let p=s.current;h?.contains(document.activeElement)&&p.isConnected&&p.focus({preventScroll:!0})}},[]),(0,Pt.useEffect)(()=>{let h=Gr(),p=y=>{y.key!=="Escape"||!Ln(h)||(y.stopImmediatePropagation(),t())},f=y=>{if(!Ln(h))return;let x=y.target;x&&(r.current?.contains(x)||s.current.contains(x))||t()};return window.addEventListener("keydown",p),document.addEventListener("pointerdown",f,!0),()=>{window.removeEventListener("keydown",p),document.removeEventListener("pointerdown",f,!0),Kr(h)}},[t]);let d={width:LM(e.info),left:i?.left??0,top:i?.top??0,...i?{"--hb-info-notch":`${i.notch}px`}:{visibility:"hidden"}};return(0,Bl.jsxs)("div",{ref:r,className:"hb-info-panel",role:"dialog","aria-modal":"false","aria-labelledby":o,"data-side":i?.side,style:d,children:[(0,Bl.jsx)("span",{className:"hb-info-panel-notch","aria-hidden":"true"}),(0,Bl.jsx)(Pr.Provider,{value:Yx(e.id),children:(0,Bl.jsx)(Xs,{title:e.title,meta:e.meta,info:e.info,compact:!1,onClose:t,titleId:o,titleRef:a,act:e.act})})]})}var St=S(G(),1);var br=S(C(),1),CI=240;function XM(){let e=(0,St.useContext)(wo),t=e?.open,n=t&&t.mode==="sheet"&&t.anchor.isConnected?t:null,r=(0,St.useRef)(null);n&&(r.current=n);let[a,o]=(0,St.useState)(!1);(0,St.useLayoutEffect)(()=>{n&&o(!0)},[n]);let i=!n&&a;(0,St.useEffect)(()=>{if(!i)return;if(Ot()){o(!1);return}let s=setTimeout(()=>o(!1),CI);return()=>clearTimeout(s)},[i]);let l=n??(i?r.current:null);return!e||!l?null:(0,br.jsx)($I,{open:l,leaving:i,onClose:e.close},l.opening)}function EI(e,t,n){let r=Math.max(48,Math.min(120,n/3));return e>=r?!0:e>=24&&t>.5}function $M(e){return e==="auto"||e==="scroll"||e==="overlay"}function IM(e,t){return Math.abs(e)>Math.abs(t)?"x":"y"}function UM(e,t,n){for(let r=e instanceof Element?e:null;r&&r!==t;r=r.parentElement){let a=getComputedStyle(r);if(n==="y"&&$M(a.overflowY)&&r.scrollHeight>r.clientHeight+1||n==="x"&&$M(a.overflowX)&&r.scrollWidth>r.clientWidth+1)return!0}return!1}var zI=80;function RI(e,t){return t>zI?0:e}function BI(e){if(typeof e.getAnimations=="function")for(let t of e.getAnimations())t.finish()}var OI=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])","summary",'[tabindex]:not([tabindex="-1"])'].join(", ");function LI(e){return Array.from(e.querySelectorAll(OI)).filter(n=>typeof n.checkVisibility!="function"||n.checkVisibility())}function _I(e,t){let n=LI(t);if(!n.length){e.preventDefault();return}let r=n.indexOf(document.activeElement),a=t.contains(document.activeElement);e.shiftKey&&(r<=0||!a)?(e.preventDefault(),n[n.length-1].focus()):!e.shiftKey&&(r===n.length-1||!a)&&(e.preventDefault(),n[0].focus())}var jM=40;function DI(e,t,n){let r=Math.round(n*.9);return e===" "?t?-r:r:e==="PageDown"?r:e==="PageUp"?-r:e==="ArrowDown"?jM:e==="ArrowUp"?-jM:e==="End"?1/0:e==="Home"?-1/0:null}function HI(e,t){if(e.ctrlKey||e.altKey||e.metaKey)return;let n=t.querySelector(".hb-info-body"),r=document.activeElement;if(!n||!r||!t.contains(r)||n.contains(r)||e.key===" "&&r.closest("button"))return;let a=DI(e.key,e.shiftKey,n.clientHeight);if(a===null)return;e.preventDefault();let o=Math.max(0,n.scrollHeight-n.clientHeight);n.scrollTop=Math.min(o,Math.max(0,n.scrollTop+a))}function $I({open:e,leaving:t,onClose:n}){let r=(0,St.useRef)(null),a=(0,St.useRef)(null),o=(0,St.useRef)(null),i=(0,St.useId)(),l=(0,St.useRef)(e.anchor);l.current=e.anchor,(0,St.useLayoutEffect)(()=>{o.current?.focus({preventScroll:!0})},[]);let s=()=>{let y=l.current;a.current?.contains(document.activeElement)&&y.isConnected&&y.focus({preventScroll:!0})};(0,St.useLayoutEffect)(()=>{t&&s()},[t]),(0,St.useLayoutEffect)(()=>{let y=a.current;return()=>{let x=l.current;y?.contains(document.activeElement)&&x.isConnected&&x.focus({preventScroll:!0})}},[]),(0,St.useEffect)(()=>{if(t)return;let y=Gr(),x=b=>{Ln(y)&&(b.key==="Escape"?(b.stopImmediatePropagation(),n()):b.key==="Tab"&&a.current?_I(b,a.current):a.current&&HI(b,a.current))};return window.addEventListener("keydown",x),()=>{window.removeEventListener("keydown",x),Kr(y)}},[t,n]),(0,St.useEffect)(()=>{let y=r.current;if(!y)return;let x=null,b=v=>{let w=v.touches?.[0];x=w?{x:w.clientX,y:w.clientY}:null},g=v=>{let w=v.touches?.[0],k=x&&w?IM(w.clientX-x.x,w.clientY-x.y):"y";v.cancelable&&!UM(v.target,y,k)&&v.preventDefault()},m=v=>{let k=v.shiftKey&&!v.deltaX?"x":IM(v.deltaX,v.deltaY);v.cancelable&&!UM(v.target,y,k)&&v.preventDefault()};return y.addEventListener("touchstart",b,{passive:!0}),y.addEventListener("touchmove",g,{passive:!1}),y.addEventListener("wheel",m,{passive:!1}),()=>{y.removeEventListener("touchstart",b),y.removeEventListener("touchmove",g),y.removeEventListener("wheel",m)}},[]);let c=(0,St.useRef)(null),u=y=>{if(t||c.current)return;let x=y.target,b=x.closest(".hb-info-sheet-grab, .hb-info-head")!==null,g=x.closest("button, a")!==null;!b||g||(a.current&&BI(a.current),c.current={pointer:y.pointerId,startY:y.clientY,lastY:y.clientY,lastAt:y.timeStamp,speed:0},y.currentTarget.setPointerCapture?.(y.pointerId))},d=y=>{let x=c.current,b=a.current;if(!x||!b||x.pointer!==y.pointerId)return;let g=Math.max(1,y.timeStamp-x.lastAt);x.speed=(y.clientY-x.lastY)/g,x.lastY=y.clientY,x.lastAt=y.timeStamp,b.style.transition="none",b.style.transform=`translateY(${Math.max(0,y.clientY-x.startY)}px)`},h=y=>{let x=c.current,b=a.current;if(!x||!b||x.pointer!==y.pointerId)return;c.current=null,b.style.transition="";let g=Math.max(0,y.clientY-x.startY),m=RI(x.speed,y.timeStamp-x.lastAt);if(y.type!=="pointercancel"&&EI(g,m,b.offsetHeight)){n();return}b.style.transform=""};(0,St.useLayoutEffect)(()=>{t&&a.current&&(a.current.style.transform="")},[t]);let p=y=>{!t&&y.target===y.currentTarget&&n()},f=e.sum&&(e.sum.value||e.sum.badge)?(0,br.jsx)(II,{sum:e.sum}):void 0;return(0,br.jsx)("div",{ref:r,className:"hb-info-sheet-layer",onClick:p,...t?{"data-leaving":"","aria-hidden":!0}:{},children:(0,br.jsxs)("div",{ref:a,className:"hb-info-sheet",role:"dialog","aria-modal":"true","aria-labelledby":i,onPointerDown:u,onPointerMove:d,onPointerUp:h,onPointerCancel:h,children:[(0,br.jsx)("span",{className:"hb-info-sheet-grab","aria-hidden":"true"}),(0,br.jsx)(Pr.Provider,{value:Yx(e.id),children:(0,br.jsx)(Xs,{title:e.title,meta:e.meta,info:e.info,compact:!0,onClose:n,titleId:i,titleRef:o,act:e.act,lead:f})})]})})}function II({sum:e}){let t=e.pick?"hb-chip hb-opt-badge hb-opt-badge-pick":"hb-chip hb-chip-plain hb-opt-badge";return(0,br.jsxs)("div",{className:"hb-info-sum",children:[e.value&&(0,br.jsxs)("div",{className:"hb-info-sum-figure",children:[(0,br.jsx)("span",{className:"hb-info-sum-value",children:e.value}),e.label&&(0,br.jsx)("span",{className:"hb-info-sum-label",children:e.label})]}),e.badge&&(0,br.jsx)("span",{className:t,children:e.badge})]})}var rt=S(C(),1),UI=new Set(["heading","text","stat","callout"]);function jI({block:e}){let t=tc[e.type];if(!t)return null;let{Component:n}=t,r=(0,rt.jsx)(Fx,{block:e,children:(0,rt.jsx)(n,{block:e,draw:Px})});return XI(e)?(0,rt.jsx)(FI,{block:e,children:r}):r}function XI(e){return!!sy(e).info?.length&&!pp.has(e.type)}function YI(e){let t=e;for(let n of[t.title,t.spec?.title,t.label,t.place])if(typeof n=="string"&&n.trim())return n;return"Details"}function FI({block:e,children:t}){let{info:n,infoTitle:r}=sy(e),{has:a,mark:o,peek:i}=ct({info:n,title:r??YI(e),id:"block"});return a?(0,rt.jsxs)("div",{className:"hb-info-corner",children:[t,o,i]}):t}var Fx=class extends Qa.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(t,n){console.error(`hermes-genui: a "${this.props.block.type}" block failed to draw`,this.props.block,t)}render(){return this.state.failed?(0,rt.jsx)("p",{className:"hb-block-failed",role:"note",children:"This part couldn't be drawn."}):this.props.children}};function PI(e,t,n){let r=gg(e);if(r!==void 0)return jd(e,r),r;if(n){let a=VS(e);return jd(e,a),a}return jd(e,String(t)),t}function qI({block:e,flat:t}){let n=(0,Qa.useContext)(Pr),r=n===null?t:`${n}/${t}`;return(0,rt.jsx)(Pr.Provider,{value:r,children:(0,rt.jsx)(GI,{block:e})})}function Px(e){let t=new Map,n=e.some(r=>gg(r)!==void 0);return e.map((r,a)=>{let o=mg(r),i=t.get(o)??0;return t.set(o,i+1),(0,rt.jsx)(qI,{block:r,flat:`${o}:${i}`},PI(r,a,n))})}function GI({block:e}){let{board:t,text:n}=zT(),r=jx(e)??t??"left",a=UI.has(e.type)?Xx(e)??n??"left":"left",o=(0,rt.jsx)(jI,{block:e});if(r==="left"&&a==="left")return o;let i=["hb-place"];return r!=="left"&&i.push(`hb-place-${r}`),a!=="left"&&i.push(`hb-ta-${a}`),(0,rt.jsx)("div",{className:i.join(" "),...r!=="left"?{"data-align":r}:{},...a!=="left"?{"data-text-align":a}:{},children:o})}function YM({blocks:e,boardAlign:t,boardTextAlign:n,live:r,boardFollowUps:a}){let o=KI(e)?[]:QI(e),i=(0,Qa.useRef)(null);return(0,Qa.useEffect)(()=>i.current?yS(i.current):void 0,[]),(0,rt.jsx)(_s,{board:t,text:n,children:(0,rt.jsx)(mi.Provider,{value:Px,children:(0,rt.jsx)(NN,{boardRef:i,children:(0,rt.jsxs)("div",{className:"hb-blocks",ref:i,children:[(0,rt.jsx)(kS,{children:Ci(Px(e))}),!!a?.length&&(0,rt.jsx)(BM,{items:a}),(o.length>0||r===!0)&&(0,rt.jsx)(JI,{parts:o,live:r}),(0,rt.jsx)(HM,{}),(0,rt.jsx)(XM,{})]})})})})}function KI(e){return e.some(t=>t.type==="source")}var VI=8,WI=/^\d{4}-\d{2}-\d{2}$/;function ZI(e){return e.replace(/\s+/g," ").trim()}function QI(e){let t=new Set,n=[],r=a=>{let o=a?ZI(a):"";!o||t.has(o)||(t.add(o),n.push(o))};for(let a of e)if(a.type==="source")if(a.items?.length)for(let o of a.items)r(o.label),r(o.accessed);else r(a.text);return n}function JI({parts:e,live:t}){let n=[],r=(a,o)=>{n.length&&n.push((0,rt.jsx)("span",{className:"hb-provenance-dot","aria-hidden":"true",children:"\xB7"},`${a}-dot`)),n.push((0,rt.jsx)(Qa.Fragment,{children:o},a))};for(let[a,o]of e.entries()){if(a>=VI){r("more",(0,rt.jsx)("span",{className:"hb-provenance-more",children:"\u2026"}));break}r(`part-${a}`,(0,rt.jsx)("span",{className:WI.test(o)?"hb-provenance-time":"hb-provenance-source",children:o}))}return t===!0&&r("live",(0,rt.jsx)("span",{className:"hb-provenance-badge","data-live":"live",children:"Live"})),(0,rt.jsx)("div",{className:"hb-provenance",children:n})}var eU="hb-standalone-state";function nf(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function ju(e){return nf(e)&&typeof e.version=="number"&&Number.isSafeInteger(e.version)&&e.version>1}function FM(e,t){try{let n=e.querySelectorAll(`[id="${eU}"]`);if(n.length!==1)return;let r=n[0];if(r.tagName!=="SCRIPT"||r.getAttribute("type")!=="application/json")return;let a=JSON.parse(r.textContent??"");if(!nf(a)||a.current!==!0||a.boardVersion!==1||!Object.hasOwn(a,"state")||!nf(a.state)||nf(t)&&Object.hasOwn(t,"version")&&t.version!==1)return;let o=ef(t);return o.blocks.length===0||o.version!==void 0&&o.version!==1?void 0:a.state}catch{return}}var qt=S(C(),1),tU={send:async()=>"nowhere",fill:()=>{}},nU=Object.freeze({available:!1,status:"idle"}),PM=()=>nU,qM=()=>()=>{},GM=()=>"unavailable";function VM(e){let t=ju(e.data)?{...e,coordinator:void 0,persistence:void 0}:e,[n,r]=(0,jn.useState)(()=>({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:0}));return(!Object.is(n.data,t.data)||n.coordinator!==t.coordinator||n.persistence!==t.persistence)&&r({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:n.generation+1}),(0,qt.jsx)(rU,{...t},n.generation)}function rU(e){let{persistence:t}=e,[n]=(0,jn.useState)(()=>({})),[r,a]=(0,jn.useState)(void 0);return(0,jn.useLayoutEffect)(()=>{if(t===void 0)return;let o=t.claimOwner(n);if(a(o===null?null:{read:o}),o!==null)return()=>t.releaseOwner(n)},[t,n]),t===void 0?(0,qt.jsx)(KM,{...e}):r===void 0?null:(0,qt.jsx)(KM,{...e,persistence:r===null?void 0:t,snapshotRead:r?.read})}function KM({data:e,remoteImages:t,coordinator:n,persistence:r,snapshotRead:a}){let[o]=(0,jn.useState)(()=>new Map),[i]=(0,jn.useState)(()=>new Ds(()=>n?.getSnapshot().available===!0));(0,jn.useLayoutEffect)(()=>(i.activate(),()=>i.dispose()),[i]);let[l]=(0,jn.useState)(()=>new Pp);(0,jn.useLayoutEffect)(()=>(l.activate(),()=>l.dispose()),[l]);let[s,c]=(0,jn.useState)(()=>new Set),[u]=(0,jn.useState)(()=>r!==void 0&&r.getStatus()!=="unavailable"),d=(0,jn.useSyncExternalStore)(r?.subscribe??qM,r?.getStatus??GM,GM),h=r===void 0?null:{read:a??(w=>r.read(w)),edit:(w,k)=>{let T=r.edit(w,k);return c(A=>{if(A.has(w)===!T)return A;let E=new Set(A);return T?E.delete(w):E.add(w),E}),T}},p=s.size>0,f=d==="unknown"?"Save unconfirmed":d==="unavailable"?p||u?"Local only":"":d==="saving"?p?"Saving\u2026 (some changes not saved)":"Saving\u2026":d==="failed"||p?"Not saved":d==="saved"?"Saved":"",y=(0,jn.useSyncExternalStore)(n?.subscribe??qM,n?.getSnapshot??PM,PM),x=ef(e);if(x.blocks.length===0)return(0,qt.jsx)("p",{role:"note",children:"This board couldn't be drawn."});let b=y.available&&n!==void 0,g=b?{send:n.send,fill:w=>{n.fill(w)}}:tU,m=y.status,v=m==="idle"?"":m==="pending"?"Pending\u2026":ga[m];return(0,qt.jsx)(Fa.Provider,{value:{remoteImages:t===!0,openOutside:!1},children:(0,qt.jsx)(se.Provider,{value:{externalResources:!1,remoteImages:t===!0,trackerManagement:!1,chatActions:b,completeDraftedForms:!1,detailSheet:!1},children:(0,qt.jsxs)(Se.Provider,{value:g,children:[(0,qt.jsxs)("div",{className:"hb-standalone-action-status","data-status":m,children:[n&&(b||m!=="idle")&&(0,qt.jsxs)("p",{className:"hb-text hb-standalone-action-feedback",role:"status","aria-live":"polite","aria-atomic":"true",children:[v&&`Board action: ${v}`,m==="pending"&&" Wait for this action to finish."]}),ju(e)?(0,qt.jsx)("p",{className:"hb-text",role:"note",children:"Answers here are not saved. Chat actions are off."}):!b&&(0,qt.jsx)("p",{className:"hb-text",role:"note",children:"No chat here."})]}),f&&(0,qt.jsx)("p",{className:"hb-text hb-standalone-state-feedback",role:"status","aria-live":"polite","aria-atomic":"true","data-save-status":d,children:`Board state: ${f}`}),(0,qt.jsx)(go.Provider,{value:h,children:(0,qt.jsx)(fi.Provider,{value:o,children:(0,qt.jsx)(ja.Provider,{value:"",children:(0,qt.jsx)(qp.Provider,{value:l,children:(0,qt.jsx)(sl.Provider,{value:i,children:(0,qt.jsx)(YM,{blocks:x.blocks,boardAlign:x.align,boardTextAlign:x.textAlign,boardFollowUps:x.followUps})})})})})})]})})})}var WM=new TextEncoder,aU=/[\uD800-\uDFFF]/u;function ZM(e){if(aU.test(e))throw new Error("Invalid Unicode string");return e}function Xu(e,t=new Set,n=0){if(n>128)throw new Error("JSON nesting exceeds local bound");if(e===null||typeof e=="boolean")return e;if(typeof e=="string")return ZM(e);if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e!="object"||e===null)throw new Error("Not a JSON value");if(t.has(e))throw new Error("Circular JSON value");t.add(e);try{if(Array.isArray(e)){if(Object.getPrototypeOf(e)!==Array.prototype||e.length>20480||Reflect.ownKeys(e).length!==e.length+1)throw new Error("Invalid JSON array");let o=[];for(let i=0;i<e.length;i++){let l=Object.getOwnPropertyDescriptor(e,String(i));if(!l||!l.enumerable||!("value"in l))throw new Error("Invalid JSON array entry");o.push(Xu(l.value,t,n+1))}return o}let r=Object.getPrototypeOf(e);if(r!==Object.prototype&&r!==null)throw new Error("Not a plain JSON object");let a=Object.create(null);for(let o of Reflect.ownKeys(e)){if(typeof o!="string")throw new Error("Invalid JSON object key");ZM(o);let i=Object.getOwnPropertyDescriptor(e,o);if(!i||!i.enumerable||!("value"in i))throw new Error("Invalid JSON object entry");a[o]=Xu(i.value,t,n+1)}return a}finally{t.delete(e)}}function oU(e){let t=JSON.stringify(e),r=(t.match(/"(?:\\.|[^"\\])*"|[:,]/gs)??[]).reduce((i,l)=>i+(l===":"||l===","?1:0),0),a=WM.encode(t).length+r,o=WM.encode(JSON.stringify({state:e})).length;return a<=20480&&o<=32768}function rf(e){if(e===null||typeof e!="object"||Array.isArray(e))return null;try{let t=Xu(e);return oU(t)?t:null}catch{return null}}var af=class{constructor(t,n){this.transport=n;this.state=rf(t),this.status=this.state!==null&&typeof n=="function"?"idle":"unavailable"}transport;state;status;dirty=!1;disposed=!1;ownerToken=null;ownerActive=!1;inFlight=null;timer=null;listeners=new Set;getStatus=()=>this.status;ownerSuspended(){return this.ownerToken!==null&&!this.ownerActive}claimOwner(t){if(this.disposed||this.ownerToken!==null&&this.ownerToken!==t)return null;this.ownerToken=t,this.ownerActive=!0;let n=this.state===null?null:rf(this.state);return r=>{if(!(n===null||!Object.hasOwn(n,r)))return Xu(n[r])}}releaseOwner(t){this.disposed||this.ownerToken!==t||!this.ownerActive||(this.ownerActive=!1,queueMicrotask(()=>{!this.disposed&&this.ownerToken===t&&!this.ownerActive&&this.dispose()}))}read(t){if(!(this.disposed||this.state===null||!Object.hasOwn(this.state,t)))return Xu(this.state[t])}subscribe=t=>this.disposed?()=>{}:(this.listeners.add(t),()=>{this.listeners.delete(t)});setStatus(t){if(this.status!==t){this.status=t;for(let n of[...this.listeners])if(this.listeners.has(n))try{n()}catch{}}}clearTimer(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}edit(t,n){if(this.disposed||this.ownerSuspended()||this.state===null||this.status==="unavailable"||this.status==="failed"||this.status==="unknown"||typeof t!="string"||t.length===0)return!1;let r=Object.assign(Object.create(null),this.state);r[t]=n;let a=rf(r);return a===null?!1:(this.state=a,this.dirty=!0,this.status!=="saving"&&this.dispatch(),!0)}dispatch(){if(this.disposed||this.ownerSuspended()||!this.dirty||this.state===null||!this.transport||this.inFlight!==null||this.status==="failed"||this.status==="unknown"||this.status==="unavailable")return;let t=rf(this.state);if(t===null){this.setStatus("failed");return}let n={};this.dirty=!1,this.inFlight=n,this.setStatus("saving"),!(this.disposed||this.ownerSuspended()||this.inFlight!==n)&&(this.timer=setTimeout(()=>this.finish(n,"unknown"),3e4),this.complete(n,t,this.transport))}async complete(t,n,r){let a="unknown";try{a=await r(n)}catch{a="unknown"}this.finish(t,a)}finish(t,n){if(this.disposed||this.ownerSuspended()||this.inFlight!==t)return;this.inFlight=null,this.clearTimer();let r=n==="saved"||n==="failed"?n:"unknown";if(r==="saved"&&this.dirty){this.dispatch();return}this.setStatus(r)}dispose(){this.disposed||(this.disposed=!0,this.ownerActive=!1,this.inFlight=null,this.clearTimer(),this.state=null,this.dirty=!1,this.setStatus("unavailable"),this.listeners.clear())}};function QM(e,t){let n;try{if(t!==null&&typeof t=="object"){let r=t,a=r.saveState;if(typeof a=="function"){let o=a.bind(r);n=async i=>{try{let l=o(i);if(l===null||typeof l!="object"&&typeof l!="function"||typeof l.then!="function")return"unknown";let s=await l;return s==="saved"||s==="failed"?s:"unknown"}catch{return"unknown"}}}}}catch{}return new af(e,n)}var iU=500,JM=256*1024,lU=3e4;function eC(e){return typeof e=="string"&&e.length<=JM&&e.trim().length>0&&new TextEncoder().encode(e).byteLength<=JM}function qx(e){switch(e){case"drafted":case"failed":case"closed":case"unknown":return e;default:return"unknown"}}function sU(e){return e==="sent"||e==="blocked"?e:qx(e)}function tC(e){let t;try{if(e&&typeof e=="object"){let o=e,i=o.send,l=o.draft;typeof i=="function"&&typeof l=="function"&&(t={send:i.bind(o),draft:l.bind(o)})}}catch{}let n=!1,r=new Set;function a(o,i){if(n)return Promise.resolve("closed");if(!t)return Promise.resolve("nowhere");if(!eC(i))return Promise.resolve("failed");let l=t[o];return new Promise(s=>{let c=!1,u,d=p=>{c||(c=!0,clearTimeout(u),r.delete(h),s(p))},h=()=>d("unknown");r.add(h),u=setTimeout(h,lU);try{let p=l(i);if(p===null||typeof p!="object"&&typeof p!="function"||typeof p.then!="function"){d("unknown");return}Promise.resolve(p).then(f=>d(o==="send"?sU(f):qx(f)),h)}catch{h()}})}return{get available(){return!n&&t!==void 0},async send(o,i){if(n)return"closed";if(!t)return"nowhere";if(!eC(o))return"failed";let l=Ve(o),s=l||o.length>iU||i?.force!==!0&&o.length>RS,c=await a(s?"draft":"send",o);return l&&c==="drafted"?"blocked":c},async draft(o){let i=await a("draft",o);return i==="nowhere"?i:qx(i)},dispose(){if(!n){n=!0;for(let o of[...r])o();r.clear(),t=void 0}}}}function nC(e){let t=tC(e),n=new Set,r=!1,a=!1,o=Object.freeze({available:t.available,status:"idle"});function i(s){let c=!r&&t.available;if(!(o.status===s&&o.available===c)){o=Object.freeze({available:c,status:s});for(let u of[...n])if(n.has(u))try{u()}catch{}}}async function l(s){if(r)return"closed";if(!t.available)return"nowhere";if(a)return"failed";if(a=!0,i("pending"),r)return a=!1,"closed";let c="unknown";try{c=await s()}catch{}return a=!1,r?"unknown":(i(c),c)}return{getSnapshot:()=>o,subscribe(s){return r?()=>{}:(n.add(s),()=>{n.delete(s)})},send(s,c){return l(()=>t.send(s,c))},fill(s){return l(()=>t.draft(s))},dispose(){r||(r=!0,t.dispose(),i(a?"unknown":o.status),n.clear())}}}function cU(e,t){let n=e.trim().toLowerCase().split(/\s+/),r=n.includes("light"),a=n.includes("dark");return a&&!r?!0:r&&!a?!1:t}function rC(e){let t=e.documentElement,n=e.defaultView;if(!n)return()=>{};let r=t.classList.contains("hb-standalone-page"),a=t.classList.contains("dark");t.classList.add("hb-standalone-page");let o=n.matchMedia?.("(prefers-color-scheme: dark)"),i=()=>{let l=n.getComputedStyle(t).colorScheme??"";t.classList.toggle("dark",cU(l,o?.matches??!1))};return i(),o?.addEventListener("change",i),()=>{o?.removeEventListener("change",i),t.classList.toggle("hb-standalone-page",r),t.classList.toggle("dark",a)}}function aC(e,t){let n=e.ownerDocument.defaultView;if(!n)return()=>{};let r=0,a=!1,o=()=>{if(a)return;let l=Math.ceil(e.getBoundingClientRect().height);!Number.isFinite(l)||l<=0||l===r||(r=l,t(l))},i=typeof n.ResizeObserver=="function"?new n.ResizeObserver(o):null;return i?.observe(e),n.addEventListener("resize",o),o(),()=>{a||(a=!0,i?.disconnect(),n.removeEventListener("resize",o))}}var oC=`/* Host declarations win over these zero-specificity defaults.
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
`;var Vx=S(C(),1),Gx=new WeakSet;function hU(e){try{return e.defaultView?.hermes}catch{return}}function dU({doc:e,data:t,target:n,onHeight:r,coordinator:a,persistence:o,remoteImages:i}){return(0,Kx.useLayoutEffect)(()=>rC(e),[e]),(0,Kx.useLayoutEffect)(()=>{if(r)return aC(n,r)},[n,r]),(0,Vx.jsx)(VM,{data:t,remoteImages:i,coordinator:a,persistence:o})}function lC(e,t){let n=e.getElementById("hb-standalone-root");if(!n||Gx.has(e))return null;let r=n.getAttribute("data-remote-images")==="1",a=e.getElementById("hb-standalone-data"),o=null;if(a?.tagName==="SCRIPT"&&a.getAttribute("type")==="application/json")try{o=JSON.parse(a.textContent??"")}catch{}if(!e.getElementById("hb-standalone-styles")){let f=e.createElement("style");f.id="hb-standalone-styles",f.textContent=oC+`
`+fS,e.head.append(f)}let i=(0,iC.createRoot)(n),l=ju(o)?void 0:hU(e),s=nC(l),c=QM(FM(e,o),l),u=e.defaultView;Gx.add(e);let d=()=>{c.dispose(),s.dispose()};u?.addEventListener("pagehide",d);let h=!1,p={render(f){i.render(f)},unmount(){if(!h){h=!0,u?.removeEventListener("pagehide",d),d();try{i.unmount()}finally{Gx.delete(e)}}}};try{i.render((0,Vx.jsx)(dU,{doc:e,data:o,target:n,onHeight:t,coordinator:s,persistence:c,remoteImages:r}))}catch(f){throw p.unmount(),f}return p}lC(document);})();
