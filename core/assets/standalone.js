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
"use strict";(()=>{var X4=Object.create;var Dg=Object.defineProperty;var q4=Object.getOwnPropertyDescriptor;var V4=Object.getOwnPropertyNames;var K4=Object.getPrototypeOf,F4=Object.prototype.hasOwnProperty;var jr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var Z4=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of V4(t))!F4.call(e,a)&&a!==n&&Dg(e,a,{get:()=>t[a],enumerable:!(r=q4(t,a))||r.enumerable});return e};var S=(e,t,n)=>(n=e!=null?X4(K4(e)):{},Z4(t||!e||!e.__esModule?Dg(n,"default",{value:e,enumerable:!0}):n,e));var Zg=jr(ee=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dp=Symbol.for("react.transitional.element"),Q4=Symbol.for("react.portal"),P4=Symbol.for("react.fragment"),W4=Symbol.for("react.strict_mode"),J4=Symbol.for("react.profiler"),eA=Symbol.for("react.consumer"),tA=Symbol.for("react.context"),nA=Symbol.for("react.forward_ref"),rA=Symbol.for("react.suspense"),aA=Symbol.for("react.memo"),Ig=Symbol.for("react.lazy"),oA=Symbol.for("react.activity"),iA=Symbol.for("react.view_transition"),Hg=Symbol.iterator;function lA(e){return e===null||typeof e!="object"?null:(e=Hg&&e[Hg]||e["@@iterator"],typeof e=="function"?e:null)}var Yg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Gg=Object.assign,Xg={};function Di(e,t,n){this.props=e,this.context=t,this.refs=Xg,this.updater=n||Yg}Di.prototype.isReactComponent={};Di.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Di.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function qg(){}qg.prototype=Di.prototype;function Hp(e,t,n){this.props=e,this.context=t,this.refs=Xg,this.updater=n||Yg}var $p=Hp.prototype=new qg;$p.constructor=Hp;Gg($p,Di.prototype);$p.isPureReactComponent=!0;var $g=Array.isArray;function Lp(){}var _e={H:null,A:null,T:null,S:null},Vg=Object.prototype.hasOwnProperty;function Up(e,t,n){var r=n.ref;return{$$typeof:Dp,type:e,key:t,ref:r!==void 0?r:null,props:n}}function sA(e,t){return Up(e.type,t,e.props)}function jp(e){return typeof e=="object"&&e!==null&&e.$$typeof===Dp}function uA(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Ug=/\/+/g;function _p(e,t){return typeof e=="object"&&e!==null&&e.key!=null?uA(""+e.key):t.toString(36)}function cA(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Lp,Lp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Li(e,t,n,r,a){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Dp:case Q4:i=!0;break;case Ig:return i=e._init,Li(i(e._payload),t,n,r,a)}}if(i)return a=a(e),i=r===""?"."+_p(e,0):r,$g(a)?(n="",i!=null&&(n=i.replace(Ug,"$&/")+"/"),Li(a,t,n,"",function(u){return u})):a!=null&&(jp(a)&&(a=sA(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(Ug,"$&/")+"/")+i)),t.push(a)),1;i=0;var l=r===""?".":r+":";if($g(e))for(var s=0;s<e.length;s++)r=e[s],o=l+_p(r,s),i+=Li(r,t,n,o,a);else if(s=lA(e),typeof s=="function")for(e=s.call(e),s=0;!(r=e.next()).done;)r=r.value,o=l+_p(r,s++),i+=Li(r,t,n,o,a);else if(o==="object"){if(typeof e.then=="function")return Li(cA(e),t,n,r,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Du(e,t,n){if(e==null)return e;var r=[],a=0;return Li(e,r,"","",function(o){return t.call(n,o,a++)}),r}function dA(e){if(e._status===-1){var t=e._result,n=t();n.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r,n.status===void 0&&(n.status="fulfilled",n.value=r))},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r,n.status===void 0&&(n.status="rejected",n.reason=r))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var jg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Kg(e){var t=_e.T,n={};n.types=t!==null?t.types:null,_e.T=n;try{var r=e(),a=_e.S;a!==null&&a(n,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(Lp,jg)}catch(o){jg(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),_e.T=t}}function Fg(e){var t=_e.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Kg(Fg.bind(null,e))}var pA={map:Du,forEach:function(e,t,n){Du(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Du(e,function(){t++}),t},toArray:function(e){return Du(e,function(t){return t})||[]},only:function(e){if(!jp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ee.Activity=oA;ee.Children=pA;ee.Component=Di;ee.Fragment=P4;ee.Profiler=J4;ee.PureComponent=Hp;ee.StrictMode=W4;ee.Suspense=rA;ee.ViewTransition=iA;ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=_e;ee.__COMPILER_RUNTIME={__proto__:null,c:function(e){return _e.H.useMemoCache(e)}};ee.addTransitionType=Fg;ee.cache=function(e){return function(){return e.apply(null,arguments)}};ee.cacheSignal=function(){return null};ee.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var r=Gg({},e.props),a=e.key;if(t!=null)for(o in t.key!==void 0&&(a=""+t.key),t)!Vg.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(r[o]=t[o]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var i=Array(o),l=0;l<o;l++)i[l]=arguments[l+2];r.children=i}return Up(e.type,a,r)};ee.createContext=function(e){return e={$$typeof:tA,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:eA,_context:e},e};ee.createElement=function(e,t,n){var r,a={},o=null;if(t!=null)for(r in t.key!==void 0&&(o=""+t.key),t)Vg.call(t,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(a[r]=t[r]);var i=arguments.length-2;if(i===1)a.children=n;else if(1<i){for(var l=Array(i),s=0;s<i;s++)l[s]=arguments[s+2];a.children=l}if(e&&e.defaultProps)for(r in i=e.defaultProps,i)a[r]===void 0&&(a[r]=i[r]);return Up(e,o,a)};ee.createRef=function(){return{current:null}};ee.forwardRef=function(e){return{$$typeof:nA,render:e}};ee.isValidElement=jp;ee.lazy=function(e){return{$$typeof:Ig,_payload:{_status:-1,_result:e},_init:dA}};ee.memo=function(e,t){return{$$typeof:aA,type:e,compare:t===void 0?null:t}};ee.startTransition=Kg;ee.unstable_useCacheRefresh=function(){return _e.H.useCacheRefresh()};ee.use=function(e){return _e.H.use(e)};ee.useActionState=function(e,t,n){return _e.H.useActionState(e,t,n)};ee.useCallback=function(e,t){return _e.H.useCallback(e,t)};ee.useContext=function(e){return _e.H.useContext(e)};ee.useDebugValue=function(){};ee.useDeferredValue=function(e,t){return _e.H.useDeferredValue(e,t)};ee.useEffect=function(e,t){return _e.H.useEffect(e,t)};ee.useEffectEvent=function(e){return _e.H.useEffectEvent(e)};ee.useId=function(){return _e.H.useId()};ee.useImperativeHandle=function(e,t,n){return _e.H.useImperativeHandle(e,t,n)};ee.useInsertionEffect=function(e,t){return _e.H.useInsertionEffect(e,t)};ee.useLayoutEffect=function(e,t){return _e.H.useLayoutEffect(e,t)};ee.useMemo=function(e,t){return _e.H.useMemo(e,t)};ee.useOptimistic=function(e,t){return _e.H.useOptimistic(e,t)};ee.useReducer=function(e,t,n){return _e.H.useReducer(e,t,n)};ee.useRef=function(e){return _e.H.useRef(e)};ee.useState=function(e){return _e.H.useState(e)};ee.useSyncExternalStore=function(e,t,n){return _e.H.useSyncExternalStore(e,t,n)};ee.useTransition=function(){return _e.H.useTransition()};ee.version="19.3.1"});var j=jr((F_,Qg)=>{"use strict";Qg.exports=Zg()});var ix=jr(Ie=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Xp(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<Hu(a,t))e[r]=t,e[n]=a,n=r;else break e}}function Ir(e){return e.length===0?null:e[0]}function Uu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,a=e.length,o=a>>>1;r<o;){var i=2*(r+1)-1,l=e[i],s=i+1,u=e[s];if(0>Hu(l,n))s<a&&0>Hu(u,l)?(e[r]=u,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<a&&0>Hu(u,n))e[r]=u,e[s]=n,r=s;else break e}}return t}function Hu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ie.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Pg=performance,Ie.unstable_now=function(){return Pg.now()}):(Ip=Date,Wg=Ip.now(),Ie.unstable_now=function(){return Ip.now()-Wg});var Pg,Ip,Wg,ga=[],Xa=[],fA=1,Pn=null,Ft=3,qp=!1,es=!1,ts=!1,Vp=!1,tx=typeof setTimeout=="function"?setTimeout:null,nx=typeof clearTimeout=="function"?clearTimeout:null,Jg=typeof setImmediate<"u"?setImmediate:null;function $u(e){for(var t=Ir(Xa);t!==null;){if(t.callback===null)Uu(Xa);else if(t.startTime<=e)Uu(Xa),t.sortIndex=t.expirationTime,Xp(ga,t);else break;t=Ir(Xa)}}function Kp(e){if(ts=!1,$u(e),!es)if(Ir(ga)!==null)es=!0,$i||($i=!0,Hi());else{var t=Ir(Xa);t!==null&&Fp(Kp,t.startTime-e)}}var $i=!1,ns=-1,rx=5,ax=-1;function ox(){return Vp?!0:!(Ie.unstable_now()-ax<rx)}function Yp(){if(Vp=!1,$i){var e=Ie.unstable_now();ax=e;var t=!0;try{e:{es=!1,ts&&(ts=!1,nx(ns),ns=-1),qp=!0;var n=Ft;try{t:{for($u(e),Pn=Ir(ga);Pn!==null&&!(Pn.expirationTime>e&&ox());){var r=Pn.callback;if(typeof r=="function"){Pn.callback=null,Ft=Pn.priorityLevel;var a=r(Pn.expirationTime<=e);if(e=Ie.unstable_now(),typeof a=="function"){Pn.callback=a,$u(e),t=!0;break t}Pn===Ir(ga)&&Uu(ga),$u(e)}else Uu(ga);Pn=Ir(ga)}if(Pn!==null)t=!0;else{var o=Ir(Xa);o!==null&&Fp(Kp,o.startTime-e),t=!1}}break e}finally{Pn=null,Ft=n,qp=!1}t=void 0}}finally{t?Hi():$i=!1}}}var Hi;typeof Jg=="function"?Hi=function(){Jg(Yp)}:typeof MessageChannel<"u"?(Gp=new MessageChannel,ex=Gp.port2,Gp.port1.onmessage=Yp,Hi=function(){ex.postMessage(null)}):Hi=function(){tx(Yp,0)};var Gp,ex;function Fp(e,t){ns=tx(function(){e(Ie.unstable_now())},t)}Ie.unstable_IdlePriority=5;Ie.unstable_ImmediatePriority=1;Ie.unstable_LowPriority=4;Ie.unstable_NormalPriority=3;Ie.unstable_Profiling=null;Ie.unstable_UserBlockingPriority=2;Ie.unstable_cancelCallback=function(e){e.callback=null};Ie.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):rx=0<e?Math.floor(1e3/e):5};Ie.unstable_getCurrentPriorityLevel=function(){return Ft};Ie.unstable_next=function(e){switch(Ft){case 1:case 2:case 3:var t=3;break;default:t=Ft}var n=Ft;Ft=t;try{return e()}finally{Ft=n}};Ie.unstable_requestPaint=function(){Vp=!0};Ie.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Ft;Ft=e;try{return t()}finally{Ft=n}};Ie.unstable_scheduleCallback=function(e,t,n){var r=Ie.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:fA++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>r?(e.sortIndex=n,Xp(Xa,e),Ir(ga)===null&&e===Ir(Xa)&&(ts?(nx(ns),ns=-1):ts=!0,Fp(Kp,n-r))):(e.sortIndex=a,Xp(ga,e),es||qp||(es=!0,$i||($i=!0,Hi()))),e};Ie.unstable_shouldYield=ox;Ie.unstable_wrapCallback=function(e){var t=Ft;return function(){var n=Ft;Ft=t;try{return e.apply(this,arguments)}finally{Ft=n}}}});var sx=jr((Q_,lx)=>{"use strict";lx.exports=ix()});var dx=jr(Zt=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hA=j();function cx(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function qa(){}var sn={d:{f:qa,r:function(){throw Error(cx(522))},D:qa,C:qa,L:qa,m:qa,X:qa,S:qa,M:qa},p:0,findDOMNode:null},bA=Symbol.for("react.portal"),mA=Symbol.for("react.recoverable"),ux=Symbol.for("react.optimistic_key");function gA(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:bA,key:r==null?null:r===ux?ux:""+r,children:e,containerInfo:t,implementation:n}}var rs=hA.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ju(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=sn;Zt.browser=function(e){return{$$typeof:mA,_reason:e}};Zt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(cx(299));return gA(e,t,null,n)};Zt.flushSync=function(e){var t=rs.T,n=sn.p;try{if(rs.T=null,sn.p=2,e)return e()}finally{rs.T=t,sn.p=n,sn.d.f()}};Zt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,sn.d.C(e,t))};Zt.prefetchDNS=function(e){typeof e=="string"&&sn.d.D(e)};Zt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,r=ju(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?sn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n==="script"&&sn.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Zt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=ju(t.as,t.crossOrigin);sn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&sn.d.M(e)};Zt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,r=ju(n,t.crossOrigin);sn.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Zt.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=ju(t.as,t.crossOrigin);sn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else sn.d.m(e)};Zt.requestFormReset=function(e){sn.d.r(e)};Zt.unstable_batchedUpdates=function(e,t){return e(t)};Zt.useFormState=function(e,t,n){return rs.H.useFormState(e,t,n)};Zt.useFormStatus=function(){return rs.H.useHostTransitionStatus()};Zt.version="19.3.1"});var hx=jr((W_,fx)=>{"use strict";function px(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(px)}catch(e){console.error(e)}}px(),fx.exports=dx()});var ew=jr(wd=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gt=sx(),Jy=j(),xA=hx();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function e0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Xs(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function t0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function n0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function bx(e){if(Xs(e)!==e)throw Error(z(188))}function yA(e){var t=e.alternate;if(!t){if(t=Xs(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return bx(a),e;if(o===r)return bx(a),t;o=o.sibling}throw Error(z(188))}if(n.return!==r.return)n=a,r=o;else{for(var i=!1,l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i)throw Error(z(189))}}if(n.alternate!==r)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function r0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=r0(e),t!==null)return t;e=e.sibling}return null}function En(e,t,n,r,a,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,a,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&En(e.child,t,n,r,a,o))return!0;e=e.sibling}return!1}function ii(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function mx(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function a0(e){var t=[null,null],n=ii(e);return n===null||o0(t,e,n.child,{foundSelf:!1}),t}function o0(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&o0(e,t,n.child,r))return!0;n=n.sibling}return!1}function mt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var qi=null,Cf=null;function vA(e,t,n){return e===n?!0:e===t?(qi=e,!0):!1}function wA(e,t,n){return e===n?(Cf=e,!1):e===t?(Cf!==null&&(qi=e),!0):!1}function gx(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Ef(e,t,n){for(var r=0,a=e;a;a=n(a))r++;a=0;for(var o=t;o;o=n(o))a++;for(;0<r-a;)e=n(e),r--;for(;0<a-r;)t=n(t),a--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Oe=Object.assign,kA=Symbol.for("react.element"),Iu=Symbol.for("react.transitional.element"),cs=Symbol.for("react.portal"),Vi=Symbol.for("react.fragment"),i0=Symbol.for("react.strict_mode"),Mf=Symbol.for("react.profiler"),l0=Symbol.for("react.consumer"),Kr=Symbol.for("react.context"),$h=Symbol.for("react.forward_ref"),Rf=Symbol.for("react.suspense"),Bf=Symbol.for("react.suspense_list"),Uh=Symbol.for("react.memo"),Za=Symbol.for("react.lazy"),Of=Symbol.for("react.activity"),SA=Symbol.for("react.legacy_hidden"),TA=Symbol.for("react.memo_cache_sentinel"),zf=Symbol.for("react.view_transition"),NA=Symbol.for("react.recoverable"),xx=Symbol.iterator;function as(e){return e===null||typeof e!="object"?null:(e=xx&&e[xx]||e["@@iterator"],typeof e=="function"?e:null)}var AA=Symbol.for("react.client.reference");function _f(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===AA?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Vi:return"Fragment";case Mf:return"Profiler";case i0:return"StrictMode";case Rf:return"Suspense";case Bf:return"SuspenseList";case Of:return"Activity";case zf:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case cs:return"Portal";case Kr:return e.displayName||"Context";case l0:return(e._context.displayName||"Context")+".Consumer";case $h:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Uh:return t=e.displayName||null,t!==null?t:_f(e.type)||"Memo";case Za:t=e._payload,e=e._init;try{return _f(e(t))}catch{}}return null}var ds=Array.isArray,J=Jy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we=xA.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ko={pending:!1,data:null,method:null,action:null},Lf=[],Ki=-1;function ea(e){return{current:e}}function $t(e){0>Ki||(e.current=Lf[Ki],Lf[Ki]=null,Ki--)}function He(e,t){Ki++,Lf[Ki]=e.current,e.current=t}var Pr=ea(null),Es=ea(null),ao=ea(null),Cc=ea(null);function Ec(e,t){switch(He(ao,t),He(Es,e),He(Pr,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Oy(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Oy(t),e=M1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}$t(Pr),He(Pr,e)}function fl(){$t(Pr),$t(Es),$t(ao)}function Df(e){var t=e.memoizedState;t!==null&&(Sl._currentValue=t.memoizedState,He(Cc,e)),t=Pr.current;var n=M1(t,e.type);t!==n&&(He(Es,e),He(Pr,n))}function Mc(e){Es.current===e&&($t(Pr),$t(Es)),Cc.current===e&&($t(Cc),Sl._currentValue=Ko)}var Zp,yx;function Ka(e){if(Zp===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Zp=t&&t[1]||"",yx=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zp+e+yx}var Qp=!1;function Pp(e,t){if(!e||Qp)return"";Qp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(h){var d=h}Reflect.construct(e,[],p)}else{try{p.call()}catch(h){d=h}p=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(h){d=h}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(h){if(h&&d&&typeof h.stack=="string")return[h.stack,d.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=r.DetermineComponentFrameRoot(),i=o[0],l=o[1];if(i&&l){var s=i.split(`
`),u=l.split(`
`);for(a=r=0;r<s.length&&!s[r].includes("DetermineComponentFrameRoot");)r++;for(;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;if(r===s.length||a===u.length)for(r=s.length-1,a=u.length-1;1<=r&&0<=a&&s[r]!==u[a];)a--;for(;1<=r&&0<=a;r--,a--)if(s[r]!==u[a]){if(r!==1||a!==1)do if(r--,a--,0>a||s[r]!==u[a]){var c=`
`+s[r].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=r&&0<=a);break}}}finally{Qp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ka(n):""}function CA(e,t){switch(e.tag){case 26:case 27:case 5:return Ka(e.type);case 16:return Ka("Lazy");case 13:return e.child!==t&&t!==null?Ka("Suspense Fallback"):Ka("Suspense");case 19:return Ka("SuspenseList");case 0:case 15:return Pp(e.type,!1);case 11:return Pp(e.type.render,!1);case 1:return Pp(e.type,!0);case 31:return Ka("Activity");case 30:return Ka("ViewTransition");default:return""}}function vx(e){try{var t="",n=null;do t+=CA(e,n),n=e,e=e.return;while(e);return t}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Hf=Object.prototype.hasOwnProperty,jh=gt.unstable_scheduleCallback,Wp=gt.unstable_cancelCallback,EA=gt.unstable_shouldYield,MA=gt.unstable_requestPaint,In=gt.unstable_now,RA=gt.unstable_getCurrentPriorityLevel,s0=gt.unstable_ImmediatePriority,u0=gt.unstable_UserBlockingPriority,Rc=gt.unstable_NormalPriority,BA=gt.unstable_LowPriority,c0=gt.unstable_IdlePriority,OA=gt.log,zA=gt.unstable_setDisableYieldValue,qs=null,Yn=null;function Wa(e){if(typeof OA=="function"&&zA(e),Yn&&typeof Yn.setStrictMode=="function")try{Yn.setStrictMode(qs,e)}catch{}}var Gn=Math.clz32?Math.clz32:DA,_A=Math.log,LA=Math.LN2;function DA(e){return e>>>=0,e===0?32:31-(_A(e)/LA|0)|0}var Yu=256,Gu=262144,Xu=4194304;function Yo(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function nd(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var a=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var l=r&134217727;return l!==0?(r=l&~o,r!==0?a=Yo(r):(i&=l,i!==0?a=Yo(i):n||(n=l&~e,n!==0&&(a=Yo(n))))):(l=r&~o,l!==0?a=Yo(l):i!==0?a=Yo(i):n||(n=r&~e,n!==0&&(a=Yo(n)))),a===0?0:t!==0&&t!==a&&(t&o)===0&&(o=a&-a,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:a}function Vs(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function d0(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Gn(n),a=1<<r;t|=e[r],n&=~a}return t}function HA(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function p0(){var e=Xu;return Xu<<=1,(Xu&62914560)===0&&(Xu=4194304),e}function Jp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ks(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function $A(e,t,n,r,a,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=i&~n;0<n;){var c=31-Gn(n),p=1<<c;l[c]=0,s[c]=-1;var d=u[c];if(d!==null)for(u[c]=null,c=0;c<d.length;c++){var f=d[c];f!==null&&(f.lane&=-536870913)}n&=~p}r!==0&&f0(e,r,0),o!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function f0(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Gn(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function h0(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Gn(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}function b0(e,t){var n=t&-t;return n=(n&42)!==0?1:Ih(n),(n&(e.suspendedLanes|t))!==0?0:n}function Ih(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Yh(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function m0(){var e=we.p;return e!==0?e:(e=window.event,e===void 0?32:P1(e.type))}function wx(e,t){var n=we.p;try{return we.p=e,t()}finally{we.p=n}}var Ra=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Ra,Mn="__reactProps$"+Ra,Al="__reactContainer$"+Ra,kx="__reactEvents$"+Ra,UA="__reactListeners$"+Ra,jA="__reactHandles$"+Ra,Sx="__reactResources$"+Ra,Fs="__reactMarker$"+Ra,Bc="__reactLoad$"+Ra;function rd(e){delete e[Dt],delete e[Mn],delete e[UA],delete e[jA]}function qo(e){var t;if(t=e[Dt])return t;for(var n=e.parentNode;n;){if(t=n[Al]||n[Dt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=jy(e);e!==null;){if(n=e[Dt])return n;e=jy(e)}return t}e=n,n=e.parentNode}return null}function Cl(e){if(e=e[Dt]||e[Al]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ps(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function rl(e){var t=e[Sx];return t||(t=e[Sx]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Nt(e){e[Fs]=!0}function g0(e){e[Bc]=void 0}var x0=new Set,y0={};function li(e,t){hl(e,t),hl(e+"Capture",t)}function hl(e,t){for(y0[e]=t,e=0;e<t.length;e++)x0.add(t[e])}var IA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Tx={},Nx={};function YA(e){return Hf.call(Nx,e)?!0:Hf.call(Tx,e)?!1:IA.test(e)?Nx[e]=!0:(Tx[e]=!0,!1)}var me=!1;function Ax(){var e=me;return me=!1,e}function sc(e,t,n){if(YA(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var r=t.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function qu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function xa(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Hn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function v0(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function GA(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var a=r.get,o=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function $f(e){if(!e._valueTracker){var t=v0(e)?"checked":"value";e._valueTracker=GA(e,t,""+e[t])}}function w0(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=v0(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}var XA=/[\n"\\]/g;function nr(e){return e.replace(XA,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Uf(e,t,n,r,a,o,i,l){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Hn(t)):e.value!==""+Hn(t)&&(e.value=""+Hn(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?ef(e,Hn(e.value)):ef(e,Hn(t)):n!=null?ef(e,Hn(n)):r!=null&&e.removeAttribute("value"),a==null&&o!=null&&(e.defaultChecked=!!o),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+Hn(l):e.removeAttribute("name")}function k0(e,t,n,r,a,o,i,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){$f(e);return}n=n!=null?""+Hn(n):"",t=t!=null?""+Hn(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}r=r??a,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=l?e.checked:!!r,e.defaultChecked=!!r,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),$f(e)}function ef(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function al(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Hn(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function S0(e,t,n){if(t!=null&&(t=""+Hn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Hn(n):""}function T0(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(z(92));if(ds(r)){if(1<r.length)throw Error(z(93));r=r[0]}n=r}n==null&&(n=""),t=n}n=Hn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==""&&r!==null&&(e.value=r),$f(e)}function bl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var qA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Cx(e,t,n){var r=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?r?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":r?e.setProperty(t,n):typeof n!="number"||n===0||qA.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function N0(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",me=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(Cx(e,a,r),me=!0)}else for(var o in t)t.hasOwnProperty(o)&&Cx(e,o,t[o])}function Gh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var VA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),KA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function uc(e){return KA.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Fr(){}var jf=null;function Xh(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Fi=null,ol=null;function Ex(e){var t=Cl(e);if(t&&(e=t.stateNode)){var n=e[Mn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Uf(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+nr(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Mn]||null;if(!a)throw Error(z(90));Uf(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&w0(r)}break e;case"textarea":S0(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&al(e,!!n.multiple,t,!1)}}}var tf=!1;function A0(e,t,n){if(tf)return e(t,n);tf=!0;try{var r=e(t);return r}finally{if(tf=!1,(Fi!==null||ol!==null)&&(gd(),Fi&&(t=Fi,e=ol,ol=Fi=null,Ex(t),e)))for(t=0;t<e.length;t++)Ex(e[t])}}function Ms(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Mn]||null;if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var Ta=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),If=!1;if(Ta)try{Ui={},Object.defineProperty(Ui,"passive",{get:function(){If=!0}}),window.addEventListener("test",Ui,Ui),window.removeEventListener("test",Ui,Ui)}catch{If=!1}var Ui,Ja=null,qh=null,cc=null;function C0(){if(cc)return cc;var e,t=qh,n=t.length,r,a="value"in Ja?Ja.value:Ja.textContent,o=a.length;for(e=0;e<n&&t[e]===a[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===a[o-r];r++);return cc=a.slice(e,1<r?1-r:void 0)}function dc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Vu(){return!0}function Mx(){return!1}function pn(e){function t(n,r,a,o,i){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Vu:Mx,this.isPropagationStopped=Mx,this}return Oe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Vu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Vu)},persist:function(){},isPersistent:Vu}),t}var vo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ad=pn(vo),Zs=Oe({},vo,{view:0,detail:0}),FA=pn(Zs),nf,rf,os,od=Oe({},Zs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==os&&(os&&e.type==="mousemove"?(nf=e.screenX-os.screenX,rf=e.screenY-os.screenY):rf=nf=0,os=e),nf)},movementY:function(e){return"movementY"in e?e.movementY:rf}}),Rx=pn(od),ZA=Oe({},od,{dataTransfer:0}),QA=pn(ZA),PA=Oe({},Zs,{relatedTarget:0}),af=pn(PA),WA=Oe({},vo,{animationName:0,elapsedTime:0,pseudoElement:0}),JA=pn(WA),eC=Oe({},vo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),tC=pn(eC),nC=Oe({},vo,{data:0}),Bx=pn(nC),rC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},aC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function iC(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=oC[e])?!!t[e]:!1}function Vh(){return iC}var lC=Oe({},Zs,{key:function(e){if(e.key){var t=rC[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=dc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?aC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vh,charCode:function(e){return e.type==="keypress"?dc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?dc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),sC=pn(lC),uC=Oe({},od,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ox=pn(uC),cC=Oe({},vo,{submitter:0}),dC=pn(cC),pC=Oe({},Zs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vh}),fC=pn(pC),hC=Oe({},vo,{propertyName:0,elapsedTime:0,pseudoElement:0}),bC=pn(hC),mC=Oe({},od,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gC=pn(mC),xC=Oe({},vo,{newState:0,oldState:0,source:0}),yC=pn(xC),vC=[9,13,27,32],Kh=Ta&&"CompositionEvent"in window,bs=null;Ta&&"documentMode"in document&&(bs=document.documentMode);var wC=Ta&&"TextEvent"in window&&!bs,E0=Ta&&(!Kh||bs&&8<bs&&11>=bs),zx=" ",_x=!1;function M0(e,t){switch(e){case"keyup":return vC.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function R0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Zi=!1;function kC(e,t){switch(e){case"compositionend":return R0(t);case"keypress":return t.which!==32?null:(_x=!0,zx);case"textInput":return e=t.data,e===zx&&_x?null:e;default:return null}}function SC(e,t){if(Zi)return e==="compositionend"||!Kh&&M0(e,t)?(e=C0(),cc=qh=Ja=null,Zi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return E0&&t.locale!=="ko"?null:t.data;default:return null}}var TC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lx(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!TC[e.type]:t==="textarea"}function B0(e,t,n,r){Fi?ol?ol.push(r):ol=[r]:Fi=r,t=Jc(t,"onChange"),0<t.length&&(n=new ad("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var ms=null,Rs=null;function NC(e){A1(e,0)}function id(e){var t=ps(e);if(w0(t))return e}function Dx(e,t){if(e==="change")return t}var O0=!1;Ta&&(Ta?(Fu="oninput"in document,Fu||(of=document.createElement("div"),of.setAttribute("oninput","return;"),Fu=typeof of.oninput=="function"),Ku=Fu):Ku=!1,O0=Ku&&(!document.documentMode||9<document.documentMode));var Ku,Fu,of;function Hx(){ms&&(ms.detachEvent("onpropertychange",z0),Rs=ms=null)}function z0(e){if(e.propertyName==="value"&&id(Rs)){var t=[];B0(t,Rs,e,Xh(e)),A0(NC,t)}}function AC(e,t,n){e==="focusin"?(Hx(),ms=t,Rs=n,ms.attachEvent("onpropertychange",z0)):e==="focusout"&&Hx()}function CC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return id(Rs)}function EC(e,t){if(e==="click")return id(t)}function MC(e,t){if(e==="input"||e==="change")return id(t)}function RC(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var qn=typeof Object.is=="function"?Object.is:RC;function Bs(e,t){if(qn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!Hf.call(t,a)||!qn(e[a],t[a]))return!1}return!0}function Yf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $x(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ux(e,t){var n=$x(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$x(n)}}function _0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?_0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function L0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Yf(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Yf(e.document)}return t}function Fh(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var BC=Ta&&"documentMode"in document&&11>=document.documentMode,Qi=null,Gf=null,gs=null,Xf=!1;function jx(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Xf||Qi==null||Qi!==Yf(r)||(r=Qi,"selectionStart"in r&&Fh(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),gs&&Bs(gs,r)||(gs=r,r=Jc(Gf,"onSelect"),0<r.length&&(t=new ad("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Qi)))}function jo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Pi={animationend:jo("Animation","AnimationEnd"),animationiteration:jo("Animation","AnimationIteration"),animationstart:jo("Animation","AnimationStart"),transitionrun:jo("Transition","TransitionRun"),transitionstart:jo("Transition","TransitionStart"),transitioncancel:jo("Transition","TransitionCancel"),transitionend:jo("Transition","TransitionEnd")},lf={},D0={};Ta&&(D0=document.createElement("div").style,"AnimationEvent"in window||(delete Pi.animationend.animation,delete Pi.animationiteration.animation,delete Pi.animationstart.animation),"TransitionEvent"in window||delete Pi.transitionend.transition);function si(e){if(lf[e])return lf[e];if(!Pi[e])return e;var t=Pi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in D0)return lf[e]=t[n];return e}var H0=si("animationend"),$0=si("animationiteration"),U0=si("animationstart"),OC=si("transitionrun"),zC=si("transitionstart"),_C=si("transitioncancel"),j0=si("transitionend"),I0=new Map,qf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qf.push("scrollEnd");function Br(e,t){I0.set(e,t),li(t,[e])}var LC=0;function Na(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Rr.identifierPrefix;var n=LC++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Ix(e){if(e==null||typeof e=="string")return e;var t=null,n=pl;if(n!==null)for(var r=0;r<n.length;r++){var a=e[n[r]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Ba(e,t){return e=Ix(e),t=Ix(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Oc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Jn=[],Wi=0,Zh=0;function ld(){for(var e=Wi,t=Zh=Wi=0;t<e;){var n=Jn[t];Jn[t++]=null;var r=Jn[t];Jn[t++]=null;var a=Jn[t];Jn[t++]=null;var o=Jn[t];if(Jn[t++]=null,r!==null&&a!==null){var i=r.pending;i===null?a.next=a:(a.next=i.next,i.next=a),r.pending=a}o!==0&&Y0(n,a,o)}}function sd(e,t,n,r){Jn[Wi++]=e,Jn[Wi++]=t,Jn[Wi++]=n,Jn[Wi++]=r,Zh|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Qh(e,t,n,r){return sd(e,t,n,r),zc(e)}function ui(e,t){return sd(e,null,null,t),zc(e)}function Y0(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var a=!1,o=e.return;o!==null;)o.childLanes|=n,r=o.alternate,r!==null&&(r.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(a=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,a&&t!==null&&(a=31-Gn(n),e=o.hiddenUpdates,r=e[a],r===null?e[a]=[t]:r.push(t),t.lane=n|536870912),o):null}function zc(e){if(50<Cs)throw Cs=0,wc=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ji={};function DC(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function An(e,t,n,r){return new DC(e,t,n,r)}function Ph(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ka(e,t){var n=e.alternate;return n===null?(n=An(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function G0(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function pc(e,t,n,r,a,o){var i=0;if(r=e,typeof r=="function")Ph(r)&&(i=1);else if(typeof r=="string")i=s3(e,n,Pr.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case Of:return e=An(31,n,t,a),e.elementType=Of,e.lanes=o,e;case Vi:return Fo(n.children,a,o,t);case i0:i=8,a|=24;break;case Mf:return e=An(12,n,t,a|2),e.elementType=Mf,e.lanes=o,e;case Rf:return e=An(13,n,t,a),e.elementType=Rf,e.lanes=o,e;case Bf:return e=An(19,n,t,a),e.elementType=Bf,e.lanes=o,e;case SA:case zf:return e=a|32,e=An(30,n,t,e),e.elementType=zf,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case Kr:i=10;break e;case l0:i=9;break e;case $h:i=11;break e;case Uh:i=14;break e;case Za:i=16,r=null;break e}i=29,n=Error(z(130,e===null?"null":typeof e,"")),r=null}return t=An(i,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Fo(e,t,n,r){return e=An(7,e,r,t),e.lanes=n,e}function sf(e,t,n){return e=An(6,e,null,t),e.lanes=n,e}function X0(e){var t=An(18,null,null,0);return t.stateNode=e,t}function uf(e,t,n){return t=An(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yx=new WeakMap;function rr(e,t){if(typeof e=="object"&&e!==null){var n=Yx.get(e);return n!==void 0?n:(t={value:e,source:t,stack:vx(t)},Yx.set(e,t),t)}return{value:e,source:t,stack:vx(t)}}var el=[],tl=0,_c=null,Os=0,er=[],tr=0,bo=null,Zr=1,Qr="";function va(e,t){el[tl++]=Os,el[tl++]=_c,_c=e,Os=t}function q0(e,t,n){er[tr++]=Zr,er[tr++]=Qr,er[tr++]=bo,bo=e;var r=Zr;e=Qr;var a=32-Gn(r)-1;r&=~(1<<a),n+=1;var o=32-Gn(t)+a;if(30<o){var i=a-a%5;o=(r&(1<<i)-1).toString(32),r>>=i,a-=i,Zr=1<<32-Gn(t)+a|n<<a|r,Qr=o+e}else Zr=1<<o|n<<a|r,Qr=e}function ud(e){e.return!==null&&(va(e,1),q0(e,1,0))}function Wh(e){for(;e===_c;)_c=el[--tl],el[tl]=null,Os=el[--tl],el[tl]=null;for(;e===bo;)bo=er[--tr],er[tr]=null,Qr=er[--tr],er[tr]=null,Zr=er[--tr],er[tr]=null}function V0(e,t){er[tr++]=Zr,er[tr++]=Qr,er[tr++]=bo,Zr=t.id,Qr=t.overflow,bo=e}var At=null,De=null,ae=!1,oo=null,ar=!1,Vf=Error(z(519));function mo(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zs(rr(t,e)),Vf}function Gx(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Dt]=e,t[Mn]=r,n){case"dialog":le("cancel",t),le("close",t);break;case"iframe":case"object":case"embed":le("load",t);break;case"video":case"audio":for(n=0;n<Hs.length;n++)le(Hs[n],t);break;case"source":le("error",t);break;case"img":case"image":case"link":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"input":le("invalid",t),k0(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":le("invalid",t);break;case"textarea":le("invalid",t),T0(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||r.suppressHydrationWarning===!0||E1(t.textContent,n)?(r.popover!=null&&(le("beforetoggle",t),le("toggle",t)),r.onScroll!=null&&le("scroll",t),r.onScrollEnd!=null&&le("scrollend",t),r.onClick!=null&&(t.onclick=Fr),t=!0):t=!1,t||mo(e,!0)}function Lc(e){for(At=e.return;At;)switch(At.tag){case 5:case 31:case 13:ar=!1;return;case 27:case 3:ar=!0;return;default:At=At.return}}function ji(e){if(e!==At)return!1;if(!ae)return Lc(e),ae=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Rh(e.type,e.memoizedProps)),n=!n),n&&De&&mo(e),Lc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));De=Uy(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));De=Uy(e)}else t===27?(t=De,wo(e.type)?(e=_h,_h=null,De=e):De=t):De=At?or(e.stateNode.nextSibling):null;return!0}function Wo(){De=At=null,ae=!1}function cf(){var e=oo;return e!==null&&(Tn===null?Tn=e:Tn.push.apply(Tn,e),oo=null),e}function zs(e){oo===null?oo=[e]:oo.push(e)}var Kf=ea(null),ci=null,wa=null;function eo(e,t,n){He(Kf,t._currentValue),t._currentValue=n}function Sa(e){e._currentValue=Kf.current,$t(Kf)}function fc(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Ff(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var i=a.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=a;for(var s=0;s<t.length;s++)if(l.context===t[s]){o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),fc(o.return,n,e),r||(i=null);break e}o=l.next}}else if(a.tag===18){if(i=a.return,i===null)throw Error(z(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),fc(i,n,e),i=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,i=a.alternate,i!==null&&(i.lanes|=n),fc(a.return,n,e),i=a.child,i=i!==null?i.sibling:null):i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===e){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}}function Jo(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if((a.flags&524288)!==0)o=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var i=a.alternate;if(i===null)throw Error(z(387));if(i=i.memoizedProps,i!==null){var l=a.type;qn(a.pendingProps.value,i.value)||(e!==null?e.push(l):e=[l])}}else if(a===Cc.current){if(i=a.alternate,i===null)throw Error(z(387));i.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Sl):e=[Sl])}a=a.return}return e!==null&&Ff(t,e,n,r),t.flags|=262144,e!==null}function Dc(e){for(e=e.firstContext;e!==null;){if(!qn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ei(e){ci=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ht(e){return K0(ci,e)}function Zu(e,t){return ci===null&&ei(e),K0(e,t)}function K0(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wa===null){if(e===null)throw Error(z(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return n}var HC=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,r){e.push(r)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},$C=gt.unstable_scheduleCallback,UC=gt.unstable_NormalPriority,ut={$$typeof:Kr,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Jh(){return{controller:new HC,data:new Map,refCount:0}}function Qs(e){e.refCount--,e.refCount===0&&$C(UC,function(){e.controller.abort()})}function Xx(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var fs=null;function jC(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var xs=null,Zf=0,ti=0,il=null;function IC(e,t){if(xs===null){var n=xs=[];Zf=0,ti=Cb(),il={status:"pending",value:void 0,then:function(r){n.push(r)}}}return Zf++,t.then(qx,qx),t}function qx(){if(--Zf===0&&(fs=null,xs!==null)){il!==null&&(il.status="fulfilled");var e=xs;xs=null,ti=0,il=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function YC(e,t){var n=[],r={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){r.status="fulfilled",r.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(r.status="rejected",r.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),r}var Vx=J.S;J.S=function(e,t){if(d1=In(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&IC(e,t),fs!==null)for(var n=vl;n!==null;)Xx(n,fs),n=n.next;if(n=e.types,n!==null){for(var r=vl;r!==null;)Xx(r,n),r=r.next;if(ti!==0){r=fs,r===null&&(r=fs=[]);for(var a=0;a<n.length;a++){var o=n[a];r.indexOf(o)===-1&&r.push(o)}}}Vx!==null&&Vx(e,t)};var Zo=ea(null);function eb(){var e=Zo.current;return e!==null?e:Be.pooledCache}function hc(e,t){t===null?He(Zo,Zo.current):He(Zo,t.pool)}function F0(){var e=eb();return e===null?null:{parent:ut._currentValue,pool:e}}var El=Error(z(460)),tb=Error(z(474)),cd=Error(z(542)),Hc={then:function(){}};function Kx(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Z0(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Fr,Fr),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Zx(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(Fr,Fr);else{if(e=Be,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(r){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=r}},function(r){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=r}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Zx(e),e}throw Qo=t,El}}function Go(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Qo=n,El):n}}var Qo=null;function Fx(){if(Qo===null)throw Error(z(459));var e=Qo;return Qo=null,e}function Zx(e){if(e===El||e===cd)throw Error(z(483))}var ll=null,_s=0;function Qu(e){var t=_s;return _s+=1,ll===null&&(ll=[]),Z0(ll,e,t)}function Va(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Pu(e,t){throw t.$$typeof===kA?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Q0(e){function t(g,b){if(e){var m=g.deletions;m===null?(g.deletions=[b],g.flags|=16):m.push(b)}}function n(g,b){if(!e)return null;for(;b!==null;)t(g,b),b=b.sibling;return null}function r(g){for(var b=new Map;g!==null;)g.key===null?b.set(g.index,g):b.set(g.key,g),g=g.sibling;return b}function a(g,b){return g=ka(g,b),g.index=0,g.sibling=null,g}function o(g,b,m){return g.index=m,e?(m=g.alternate,m!==null?(m=m.index,m<b?(g.flags|=2,b):m):(g.flags|=134217730,b)):(g.flags|=1048576,b)}function i(g){return e&&g.alternate===null&&(g.flags|=134217730),g}function l(g,b,m,y){return b===null||b.tag!==6?(b=sf(m,g.mode,y),b.return=g,b):(b=a(b,m),b.return=g,b)}function s(g,b,m,y){var w=m.type;return w===Vi?(g=c(g,b,m.props.children,y,m.key),Va(g,m),g):b!==null&&(b.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Za&&Go(w)===b.type)?(b=a(b,m.props),Va(b,m),b.return=g,b):(b=pc(m.type,m.key,m.props,null,g.mode,y),Va(b,m),b.return=g,b)}function u(g,b,m,y){return b===null||b.tag!==4||b.stateNode.containerInfo!==m.containerInfo||b.stateNode.implementation!==m.implementation?(b=uf(m,g.mode,y),b.return=g,b):(b=a(b,m.children||[]),b.return=g,b)}function c(g,b,m,y,w){return b===null||b.tag!==7?(b=Fo(m,g.mode,y,w),b.return=g,b):(b=a(b,m),b.return=g,b)}function p(g,b,m){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=sf(""+b,g.mode,m),b.return=g,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Iu:return m=pc(b.type,b.key,b.props,null,g.mode,m),Va(m,b),m.return=g,m;case cs:return b=uf(b,g.mode,m),b.return=g,b;case Za:return b=Go(b),p(g,b,m)}if(ds(b)||as(b))return b=Fo(b,g.mode,m,null),b.return=g,b;if(typeof b.then=="function")return p(g,Qu(b),m);if(b.$$typeof===Kr)return p(g,Zu(g,b),m);Pu(g,b)}return null}function d(g,b,m,y){var w=b!==null?b.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return w!==null?null:l(g,b,""+m,y);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Iu:return m.key===w?s(g,b,m,y):null;case cs:return m.key===w?u(g,b,m,y):null;case Za:return m=Go(m),d(g,b,m,y)}if(ds(m)||as(m))return w!==null?null:c(g,b,m,y,null);if(typeof m.then=="function")return d(g,b,Qu(m),y);if(m.$$typeof===Kr)return d(g,b,Zu(g,m),y);Pu(g,m)}return null}function f(g,b,m,y,w){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return g=g.get(m)||null,l(b,g,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Iu:return g=g.get(y.key===null?m:y.key)||null,s(b,g,y,w);case cs:return g=g.get(y.key===null?m:y.key)||null,u(b,g,y,w);case Za:return y=Go(y),f(g,b,m,y,w)}if(ds(y)||as(y))return g=g.get(m)||null,c(b,g,y,w,null);if(typeof y.then=="function")return f(g,b,m,Qu(y),w);if(y.$$typeof===Kr)return f(g,b,m,Zu(b,y),w);Pu(b,y)}return null}function h(g,b,m,y){for(var w=null,k=null,T=b,O=b=0,M=null;T!==null&&O<m.length;O++){T.index>O?(M=T,T=null):M=T.sibling;var B=d(g,T,m[O],y);if(B===null){T===null&&(T=M);break}e&&T&&B.alternate===null&&t(g,T),b=o(B,b,O),k===null?w=B:k.sibling=B,k=B,T=M}if(O===m.length)return n(g,T),ae&&va(g,O),w;if(T===null){for(;O<m.length;O++)T=p(g,m[O],y),T!==null&&(b=o(T,b,O),k===null?w=T:k.sibling=T,k=T);return ae&&va(g,O),w}for(T=r(T);O<m.length;O++)M=f(T,g,O,m[O],y),M!==null&&(e&&(B=M.alternate,B!==null&&T.delete(B.key===null?O:B.key)),b=o(M,b,O),k===null?w=M:k.sibling=M,k=M);return e&&T.forEach(function(U){return t(g,U)}),ae&&va(g,O),w}function x(g,b,m,y){if(m==null)throw Error(z(151));for(var w=null,k=null,T=b,O=b=0,M=null,B=m.next();T!==null&&!B.done;O++,B=m.next()){T.index>O?(M=T,T=null):M=T.sibling;var U=d(g,T,B.value,y);if(U===null){T===null&&(T=M);break}e&&T&&U.alternate===null&&t(g,T),b=o(U,b,O),k===null?w=U:k.sibling=U,k=U,T=M}if(B.done)return n(g,T),ae&&va(g,O),w;if(T===null){for(;!B.done;O++,B=m.next())B=p(g,B.value,y),B!==null&&(b=o(B,b,O),k===null?w=B:k.sibling=B,k=B);return ae&&va(g,O),w}for(T=r(T);!B.done;O++,B=m.next())B=f(T,g,O,B.value,y),B!==null&&(e&&(M=B.alternate,M!==null&&T.delete(M.key===null?O:M.key)),b=o(B,b,O),k===null?w=B:k.sibling=B,k=B);return e&&T.forEach(function(H){return t(g,H)}),ae&&va(g,O),w}function v(g,b,m,y){if(typeof m=="object"&&m!==null&&m.type===Vi&&m.key===null&&m.props.ref===void 0&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Iu:e:{for(var w=m.key;b!==null;){if(b.key===w){if(w=m.type,w===Vi){if(b.tag===7){n(g,b.sibling),y=a(b,m.props.children),Va(y,m),y.return=g,g=y;break e}}else if(b.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Za&&Go(w)===b.type){n(g,b.sibling),y=a(b,m.props),Va(y,m),y.return=g,g=y;break e}n(g,b);break}else t(g,b);b=b.sibling}m.type===Vi?(y=Fo(m.props.children,g.mode,y,m.key),Va(y,m),y.return=g,g=y):(y=pc(m.type,m.key,m.props,null,g.mode,y),Va(y,m),y.return=g,g=y)}return i(g);case cs:e:{for(w=m.key;b!==null;){if(b.key===w)if(b.tag===4&&b.stateNode.containerInfo===m.containerInfo&&b.stateNode.implementation===m.implementation){n(g,b.sibling),y=a(b,m.children||[]),y.return=g,g=y;break e}else{n(g,b);break}else t(g,b);b=b.sibling}y=uf(m,g.mode,y),y.return=g,g=y}return i(g);case Za:return m=Go(m),v(g,b,m,y)}if(ds(m))return h(g,b,m,y);if(as(m)){if(w=as(m),typeof w!="function")throw Error(z(150));return m=w.call(m),x(g,b,m,y)}if(typeof m.then=="function")return v(g,b,Qu(m),y);if(m.$$typeof===Kr)return v(g,b,Zu(g,m),y);Pu(g,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,b!==null&&b.tag===6?(n(g,b.sibling),y=a(b,m),y.return=g,g=y):(n(g,b),y=sf(m,g.mode,y),y.return=g,g=y),i(g)):n(g,b)}return function(g,b,m,y){try{_s=0;var w=v(g,b,m,y);return ll=null,w}catch(T){if(T===El||T===cd)throw T;var k=An(29,T,null,g.mode);return k.lanes=y,k.return=g,k}}}var ni=Q0(!0),P0=Q0(!1),Qa=!1;function nb(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Qf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function io(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function lo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(ve&2)!==0){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,t=zc(e),Y0(e,null,n),t}return sd(e,r,t,n),zc(e)}function ys(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,h0(e,n)}}function df(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?a=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?a=o=t:o=o.next=t}else a=o=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Pf=!1;function vs(){if(Pf){var e=il;if(e!==null)throw e}}function ws(e,t,n,r){Pf=!1;var a=e.updateQueue;Qa=!1;var o=a.firstBaseUpdate,i=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var s=l,u=s.next;s.next=null,i===null?o=u:i.next=u,i=s;var c=e.alternate;c!==null&&(c=c.updateQueue,l=c.lastBaseUpdate,l!==i&&(l===null?c.firstBaseUpdate=u:l.next=u,c.lastBaseUpdate=s))}if(o!==null){var p=a.baseState;i=0,c=u=s=null,l=o;do{var d=l.lane&-536870913,f=d!==l.lane;if(f?(de&d)===d:(r&d)===d){d!==0&&d===ti&&(Pf=!0),c!==null&&(c=c.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var h=e,x=l;d=t;var v=n;switch(x.tag){case 1:if(h=x.payload,typeof h=="function"){p=h.call(v,p,d);break e}p=h;break e;case 3:h.flags=h.flags&-65537|128;case 0:if(h=x.payload,d=typeof h=="function"?h.call(v,p,d):h,d==null)break e;p=Oe({},p,d);break e;case 2:Qa=!0}}d=l.callback,d!==null&&(e.flags|=64,f&&(e.flags|=8192),f=a.callbacks,f===null?a.callbacks=[d]:f.push(d))}else f={lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},c===null?(u=c=f,s=p):c=c.next=f,i|=d;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;f=l,l=f.next,f.next=null,a.lastBaseUpdate=f,a.shared.pending=null}}while(!0);c===null&&(s=p),a.baseState=s,a.firstBaseUpdate=u,a.lastBaseUpdate=c,o===null&&(a.shared.lanes=0),yo|=i,e.lanes=i,e.memoizedState=p}}function W0(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function J0(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)W0(n[e],t)}var go=ea(null),$c=ea(0);function Qx(e,t){e=Ma,He($c,e),He(go,t),Ma=e|t.baseLanes}function Wf(){He($c,Ma),He(go,go.current)}function rb(){Ma=$c.current,$t(go),$t($c)}var It=ea(null),Qt=null;function so(e){var t=e.alternate;He(Ut,Ut.current&1),He(It,e),Qt===null&&(t===null||go.current!==null||t.memoizedState!==null)&&(Qt=e)}function Jf(e){He(Ut,Ut.current),He(It,e),Qt===null&&(Qt=e)}function ev(e){e.tag===22?(He(Ut,Ut.current),He(It,e),Qt===null&&(Qt=e)):uo()}function uo(){He(Ut,Ut.current),He(It,It.current)}function $n(e){$t(It),Qt===e&&(Qt=null),$t(Ut)}var Ut=ea(0);function Ls(e,t){He(It,It.current),He(Ut,t)}function ab(e){$t(Ut),$t(It),Qt===e&&(Qt=null)}function Uc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||zh(n)||Bb(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Aa=0,re=null,Ee=null,st=null,jc=!1,sl=!1,ri=!1,Ic=0,Ds=0,ul=null,GC=0;function We(){throw Error(z(321))}function ob(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!qn(e[n],t[n]))return!1;return!0}function ib(e,t,n,r,a,o){return Aa=o,re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,J.H=e===null||e.memoizedState===null?Bv:Ov,ri=!1,o=n(r,a),ri=!1,sl&&(o=nv(t,n,r,a)),tv(e),o}function tv(e){J.H=Yc;var t=Ee!==null&&Ee.next!==null;if(Aa=0,st=Ee=re=null,jc=!1,Ds=0,ul=null,t)throw Error(z(300));e===null||ct||(e=e.dependencies,e!==null&&Dc(e)&&(ct=!0))}function nv(e,t,n,r){re=e;var a=0;do{if(sl&&(ul=null),Ds=0,sl=!1,25<=a)throw Error(z(301));if(a+=1,st=Ee=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}J.H=PC,o=t(n,r)}while(sl);return o}function XC(){var e=J.H,t=e.useState()[0];return t=typeof t.then=="function"?Ps(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(re.flags|=1024),t}function lb(){var e=Ic!==0;return Ic=0,e}function sb(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ub(e){if(jc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}jc=!1}Aa=0,st=Ee=re=null,sl=!1,Ds=Ic=0,ul=null}function dn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return st===null?re.memoizedState=st=e:st=st.next=e,st}function ot(){if(Ee===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=st===null?re.memoizedState:st.next;if(t!==null)st=t,Ee=e;else{if(e===null)throw re.alternate===null?Error(z(467)):Error(z(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},st===null?re.memoizedState=st=e:st=st.next=e}return st}function dd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ps(e){var t=Ds;return Ds+=1,ul===null&&(ul=[]),e=Z0(ul,e,t),t=re,(st===null?t.memoizedState:st.next)===null&&(t=t.alternate,J.H=t===null||t.memoizedState===null?Bv:Ov),e}function pd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ps(e);if(e.$$typeof===NA)return;if(e.$$typeof===Kr)return Ht(e)}throw Error(z(438,String(e)))}function cb(e){var t=null,n=re.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=re.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=dd(),re.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=TA;return t.index++,n}function Ca(e,t){return typeof t=="function"?t(e):t}function bc(e){var t=ot();return db(t,Ee,e)}function db(e,t,n){var r=e.queue;if(r===null)throw Error(z(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var i=a.next;a.next=o.next,o.next=i}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var l=i=null,s=null,u=t,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(de&p)===p:(Aa&p)===p){var d=u.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===ti&&(c=!0);else if((Aa&d)===d){u=u.next,d===ti&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=p,i=o):s=s.next=p,re.lanes|=d,yo|=d;p=u.action,ri&&n(o,p),o=u.hasEagerState?u.eagerState:n(o,p)}else d={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=d,i=o):s=s.next=d,re.lanes|=p,yo|=p;u=u.next}while(u!==null&&u!==t);if(s===null?i=o:s.next=l,!qn(o,e.memoizedState)&&(ct=!0,c&&(n=il,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function pf(e){var t=ot(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var i=a=a.next;do o=e(o,i.action),i=i.next;while(i!==a);qn(o,t.memoizedState)||(ct=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function rv(e,t,n){var r=re,a=ot(),o=ae;if(o){if(n===void 0)throw Error(z(407));n=n()}else n=t();var i=!qn((Ee||a).memoizedState,n);if(i&&(a.memoizedState=n,ct=!0),a=a.queue,pb(iv.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||i||st!==null&&(st.memoizedState.tag&1)!==0,ml(e?9:8,{destroy:void 0},ov.bind(null,r,a,n,t),null),e){if(r.flags|=2048,Be===null)throw Error(z(349));o||(Aa&127)!==0||av(r,t,n)}return n}function av(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=re.updateQueue,t===null?(t=dd(),re.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ov(e,t,n,r){t.value=n,t.getSnapshot=r,lv(t)&&sv(e)}function iv(e,t,n){return n(function(){lv(t)&&sv(e)})}function lv(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!qn(e,n)}catch{return!0}}function sv(e){var t=ui(e,2);t!==null&&Cn(t,e,2)}function eh(e){var t=dn();if(typeof e=="function"){var n=e;if(e=n(),ri){Wa(!0);try{n()}finally{Wa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:e},t}function uv(e,t,n,r){return e.baseState=n,db(e,Ee,typeof r=="function"?r:Ca)}function qC(e,t,n,r,a){if(hd(e))throw Error(z(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};J.T!==null?n(!0):o.isTransition=!1,r(o),n=t.pending,n===null?(o.next=t.pending=o,cv(t,o)):(o.next=n.next,t.pending=n.next=o)}}function cv(e,t){var n=t.action,r=t.payload,a=e.state;if(t.isTransition){var o=J.T,i={};i.types=o!==null?o.types:null,J.T=i;try{var l=n(a,r),s=J.S;s!==null&&s(i,l),Px(e,t,l)}catch(u){th(e,t,u)}finally{o!==null&&i.types!==null&&(o.types=i.types),J.T=o}}else try{o=n(a,r),Px(e,t,o)}catch(u){th(e,t,u)}}function Px(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(r){Wx(e,t,r)},function(r){return th(e,t,r)}):Wx(e,t,n)}function Wx(e,t,n){t.status="fulfilled",t.value=n,dv(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,cv(e,n)))}function th(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status="rejected",t.reason=n,dv(t),t=t.next;while(t!==r)}e.action=null}function dv(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function pv(e,t){return t}function Jx(e,t){if(ae){var n=Be.formState;if(n!==null){e:{var r=re;if(ae){if(De){t:{for(var a=De,o=ar;a.nodeType!==8;){if(!o){a=null;break t}if(a=or(a.nextSibling),a===null){a=null;break t}}o=a.data,a=o==="F!"||o==="F"?a:null}if(a){De=or(a.nextSibling),r=a.data==="F!";break e}}mo(r)}r=!1}r&&(t=n[0])}}return n=dn(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pv,lastRenderedState:t},n.queue=r,n=Ev.bind(null,re,r),r.dispatch=n,r=eh(!1),o=mb.bind(null,re,!1,r.queue),r=dn(),a={state:t,dispatch:null,action:e,pending:null},r.queue=a,n=qC.bind(null,re,a,o,n),a.dispatch=n,r.memoizedState=e,[t,n,!1]}function ey(e){var t=ot();return fv(t,Ee,e)}function fv(e,t,n){if(t=db(e,t,pv)[0],e=bc(Ca)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var r=Ps(t)}catch(i){throw i===El?cd:i}else r=t;t=ot();var a=t.queue,o=a.dispatch;return n!==t.memoizedState&&(re.flags|=2048,ml(9,{destroy:void 0},VC.bind(null,a,n),null)),[r,o,e]}function VC(e,t){e.action=t}function ty(e){var t=ot(),n=Ee;if(n!==null)return fv(t,n,e);ot(),t=t.memoizedState,n=ot();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function ml(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=re.updateQueue,t===null&&(t=dd(),re.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function hv(){return ot().memoizedState}function mc(e,t,n,r){var a=dn();re.flags|=e,a.memoizedState=ml(1|t,{destroy:void 0},n,r===void 0?null:r)}function fd(e,t,n,r){var a=ot();r=r===void 0?null:r;var o=a.memoizedState.inst;Ee!==null&&r!==null&&ob(r,Ee.memoizedState.deps)?a.memoizedState=ml(t,o,n,r):(re.flags|=e,a.memoizedState=ml(1|t,o,n,r))}function ny(e,t){mc(8390656,8,e,t)}function pb(e,t){fd(2048,8,e,t)}function KC(e){re.flags|=4;var t=re.updateQueue;if(t===null)t=dd(),re.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function bv(e){var t=ot().memoizedState;return KC({ref:t,nextImpl:e}),function(){if((ve&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function mv(e,t){return fd(4,2,e,t)}function gv(e,t){return fd(4,4,e,t)}function xv(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function yv(e,t,n){n=n!=null?n.concat([e]):null,fd(4,4,xv.bind(null,t,e),n)}function fb(){}function vv(e,t){var n=ot();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ob(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function wv(e,t){var n=ot();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ob(t,r[1]))return r[0];if(r=e(),ri){Wa(!0);try{e()}finally{Wa(!1)}}return n.memoizedState=[r,t],r}function hb(e,t,n){return n===void 0||(Aa&1073741824)!==0&&(de&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=f1(),re.lanes|=e,yo|=e,n)}function kv(e,t,n,r){return qn(n,t)?n:go.current!==null?(e=hb(e,n,r),qn(e,t)||(ct=!0),e):(Aa&106)===0||(Aa&1073741824)!==0&&(de&261930)===0?(ct=!0,e.memoizedState=n):(e=f1(),re.lanes|=e,yo|=e,t)}function Sv(e,t,n,r,a){var o=we.p;we.p=o!==0&&8>o?o:8;var i=J.T,l={};l.types=i!==null?i.types:null,J.T=l,mb(e,!1,t,n);try{var s=a(),u=J.S;if(u!==null&&u(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=YC(s,r);ks(e,t,c,Xn(e))}else ks(e,t,r,Xn(e))}catch(p){ks(e,t,{then:function(){},status:"rejected",reason:p},Xn())}finally{we.p=o,i!==null&&l.types!==null&&(i.types=l.types),J.T=i}}function FC(){}function nh(e,t,n,r){if(e.tag!==5)throw Error(z(476));var a=Tv(e).queue;Sv(e,a,t,Ko,n===null?FC:function(){return Nv(e),n(r)})}function Tv(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ko,baseState:Ko,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:Ko},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Nv(e){var t=Tv(e);t.next===null&&(t=e.alternate.memoizedState),ks(e,t.next.queue,{},Xn())}function bb(){return Ht(Sl)}function Av(){return ot().memoizedState}function Cv(){return ot().memoizedState}function ZC(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Xn();e=io(n);var r=lo(t,e,n);r!==null&&(Cn(r,t,n),ys(r,t,n)),t={cache:Jh()},e.payload=t;return}t=t.return}}function QC(e,t,n){var r=Xn();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hd(e)?Mv(t,n):(n=Qh(e,t,n,r),n!==null&&(Cn(n,e,r),Rv(n,t,r)))}function Ev(e,t,n){var r=Xn();ks(e,t,n,r)}function ks(e,t,n,r){var a={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(hd(e))Mv(t,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(a.hasEagerState=!0,a.eagerState=l,qn(l,i))return sd(e,t,a,0),Be===null&&ld(),!1}catch{}if(n=Qh(e,t,a,r),n!==null)return Cn(n,e,r),Rv(n,t,r),!0}return!1}function mb(e,t,n,r){if(r={lane:2,revertLane:Cb(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hd(e)){if(t)throw Error(z(479))}else t=Qh(e,n,r,2),t!==null&&Cn(t,e,2)}function hd(e){var t=e.alternate;return e===re||t!==null&&t===re}function Mv(e,t){sl=jc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Rv(e,t,n){if((n&4194048)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,h0(e,n)}}var Yc={readContext:Ht,use:pd,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useLayoutEffect:We,useInsertionEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useSyncExternalStore:We,useId:We,useHostTransitionStatus:We,useFormState:We,useActionState:We,useOptimistic:We,useMemoCache:We,useCacheRefresh:We,useEffectEvent:We},Bv={readContext:Ht,use:pd,useCallback:function(e,t){return dn().memoizedState=[e,t===void 0?null:t],e},useContext:Ht,useEffect:ny,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,mc(4194308,4,xv.bind(null,t,e),n)},useLayoutEffect:function(e,t){return mc(4194308,4,e,t)},useInsertionEffect:function(e,t){mc(4,2,e,t)},useMemo:function(e,t){var n=dn();t=t===void 0?null:t;var r=e();if(ri){Wa(!0);try{e()}finally{Wa(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=dn();if(n!==void 0){var a=n(t);if(ri){Wa(!0);try{n(t)}finally{Wa(!1)}}}else a=t;return r.memoizedState=r.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},r.queue=e,e=e.dispatch=QC.bind(null,re,e),[r.memoizedState,e]},useRef:function(e){var t=dn();return e={current:e},t.memoizedState=e},useState:function(e){e=eh(e);var t=e.queue,n=Ev.bind(null,re,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:fb,useDeferredValue:function(e,t){var n=dn();return hb(n,e,t)},useTransition:function(){var e=eh(!1);return e=Sv.bind(null,re,e.queue,!0,!1),dn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=re,a=dn();if(ae){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),Be===null)throw Error(z(349));(de&127)!==0||av(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ny(iv.bind(null,r,o,e),[e]),r.flags|=2048,ml(9,{destroy:void 0},ov.bind(null,r,o,n,t),null),n},useId:function(){var e=dn(),t=Be.identifierPrefix;if(ae){var n=Qr,r=Zr;n=(r&~(1<<32-Gn(r)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Ic++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=GC++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:bb,useFormState:Jx,useActionState:Jx,useOptimistic:function(e){var t=dn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=mb.bind(null,re,!0,n),n.dispatch=t,[e,t]},useMemoCache:cb,useCacheRefresh:function(){return dn().memoizedState=ZC.bind(null,re)},useEffectEvent:function(e){var t=dn(),n={impl:e};return t.memoizedState=n,function(){if((ve&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},Ov={readContext:Ht,use:pd,useCallback:vv,useContext:Ht,useEffect:pb,useImperativeHandle:yv,useInsertionEffect:mv,useLayoutEffect:gv,useMemo:wv,useReducer:bc,useRef:hv,useState:function(){return bc(Ca)},useDebugValue:fb,useDeferredValue:function(e,t){var n=ot();return kv(n,Ee.memoizedState,e,t)},useTransition:function(){var e=bc(Ca)[0],t=ot().memoizedState;return[typeof e=="boolean"?e:Ps(e),t]},useSyncExternalStore:rv,useId:Av,useHostTransitionStatus:bb,useFormState:ey,useActionState:ey,useOptimistic:function(e,t){var n=ot();return uv(n,Ee,e,t)},useMemoCache:cb,useCacheRefresh:Cv,useEffectEvent:bv},PC={readContext:Ht,use:pd,useCallback:vv,useContext:Ht,useEffect:pb,useImperativeHandle:yv,useInsertionEffect:mv,useLayoutEffect:gv,useMemo:wv,useReducer:pf,useRef:hv,useState:function(){return pf(Ca)},useDebugValue:fb,useDeferredValue:function(e,t){var n=ot();return Ee===null?hb(n,e,t):kv(n,Ee.memoizedState,e,t)},useTransition:function(){var e=pf(Ca)[0],t=ot().memoizedState;return[typeof e=="boolean"?e:Ps(e),t]},useSyncExternalStore:rv,useId:Av,useHostTransitionStatus:bb,useFormState:ty,useActionState:ty,useOptimistic:function(e,t){var n=ot();return Ee!==null?uv(n,Ee,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:cb,useCacheRefresh:Cv,useEffectEvent:bv};function ff(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Oe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var rh={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Xn(),a=io(r);a.payload=t,n!=null&&(a.callback=n),t=lo(e,a,r),t!==null&&(Cn(t,e,r),ys(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Xn(),a=io(r);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=lo(e,a,r),t!==null&&(Cn(t,e,r),ys(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Xn(),r=io(n);r.tag=2,t!=null&&(r.callback=t),t=lo(e,r,n),t!==null&&(Cn(t,e,n),ys(t,e,n))}};function ry(e,t,n,r,a,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!Bs(n,r)||!Bs(a,o):!0}function ay(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&rh.enqueueReplaceState(t,t.state,null)}function ai(e,t){var n=t;if("ref"in t){n={};for(var r in t)r!=="ref"&&(n[r]=t[r])}if(e=e.defaultProps){n===t&&(n=Oe({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function zv(e){Oc(e)}function _v(e){console.error(e)}function Lv(e){Oc(e)}function Gc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(r){setTimeout(function(){throw r})}}function oy(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function ah(e,t,n){return n=io(n),n.tag=3,n.payload={element:null},n.callback=function(){Gc(e,t)},n}function Dv(e){return e=io(e),e.tag=3,e}function Hv(e,t,n,r){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var o=r.value;e.payload=function(){return a(o)},e.callback=function(){oy(t,n,r)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){oy(t,n,r),typeof a!="function"&&(co===null?co=new Set([this]):co.add(this));var l=r.stack;this.componentDidCatch(r.value,{componentStack:l!==null?l:""})})}function WC(e,t,n,r,a){if(n.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(t=n.alternate,t!==null&&Jo(t,n,a,!0),n=It.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Qt===null?Pc():n.alternate===null&&Je===0&&(Je=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Hc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),vf(e,r,a)),!1;case 22:return n.flags|=65536,r===Hc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),vf(e,r,a)),!1}throw Error(z(435,n.tag))}return vf(e,r,a),Pc(),!1}if(ae)return t=It.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Vf&&(e=Error(z(422),{cause:r}),zs(rr(e,n)))):(r!==Vf&&(t=Error(z(423),{cause:r}),zs(rr(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=rr(r,n),a=ah(e.stateNode,r,a),df(e,a),Je!==4&&(Je=2)),!1;var o=Error(z(520),{cause:r});if(o=rr(o,n),As===null?As=[o]:As.push(o),Je!==4&&(Je=2),t===null)return!0;r=rr(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=ah(n.stateNode,r,e),df(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(co===null||!co.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Dv(a),Hv(a,e,n,r),df(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var gb=Error(z(461)),ct=!1;function bt(e,t,n,r){t.child=e===null?P0(t,null,n,r):ni(t,e.child,n,r)}function iy(e,t,n,r,a){n=n.render;var o=t.ref;if("ref"in r){var i={};for(var l in r)l!=="ref"&&(i[l]=r[l])}else i=r;return ei(t),r=ib(e,t,n,i,o,a),l=lb(),e!==null&&!ct?(sb(e,t,a),Ea(e,t,a)):(ae&&l&&ud(t),t.flags|=1,bt(e,t,r,a),t.child)}function ly(e,t,n,r,a){if(e===null){var o=n.type;return typeof o=="function"&&!Ph(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,$v(e,t,o,r,a)):(e=pc(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!yb(e,a)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Bs,n(i,r)&&e.ref===t.ref)return Ea(e,t,a)}return t.flags|=1,e=ka(o,r),e.ref=t.ref,e.return=t,t.child=e}function $v(e,t,n,r,a){if(e!==null){var o=e.memoizedProps;if(Bs(o,r)&&e.ref===t.ref)if(ct=!1,t.pendingProps=r=o,yb(e,a))(e.flags&131072)!==0&&(ct=!0);else return t.lanes=e.lanes,Ea(e,t,a)}return oh(e,t,n,r,a)}function Uv(e,t,n,r){var a=r.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(r=t.child=e.child,a=0;r!==null;)a=a|r.lanes|r.childLanes,r=r.sibling;r=a&~o}else r=0,t.child=null;return sy(e,t,o,n,r)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&hc(t,o!==null?o.cachePool:null),o!==null?Qx(t,o):Wf(),ev(t);else return r=t.lanes=536870912,sy(e,t,o!==null?o.baseLanes|n:n,n,r)}else o!==null?(hc(t,o.cachePool),Qx(t,o),uo(),t.memoizedState=null):(e!==null&&hc(t,null),Wf(),uo());return bt(e,t,a,n),t.child}function Ss(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function sy(e,t,n,r,a){var o=eb();return o=o===null?null:{parent:ut._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&hc(t,null),Wf(),ev(t),e!==null&&Jo(e,t,r,!0),t.childLanes=a,null}function gc(e,t){return t=bd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function uy(e,t,n){return ni(t,e.child,null,n),e=gc(t,t.pendingProps),e.flags|=2,$n(t),t.memoizedState=null,e}function JC(e,t,n){var r=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ae){if(r.mode==="hidden")return e=gc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ss(null,e);if(Jf(t),(e=De)?(e=U1(e,ar),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:bo!==null?{id:Zr,overflow:Qr}:null,retryLane:536870912,hydrationErrors:null},n=X0(e),n.return=t,t.child=n,At=t,De=null)):e=null,e===null)throw mo(t);return t.lanes=536870912,null}return gc(t,r)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(Jf(t),a)if(t.flags&256)t.flags&=-257,t=uy(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(ct||Jo(e,t,n,!1),a=(n&e.childLanes)!==0,ct||a){if(go.current===null){if(r=Be,r!==null&&(i=b0(r,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,ui(e,i),Cn(r,e,i),gb;Pc()}t=uy(e,t,n)}else e=o.treeContext,De=or(i.nextSibling),At=t,ae=!0,oo=null,ar=!1,e!==null&&V0(t,e),t=gc(t,r),t.flags|=134221824;return t}return e=ka(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Yi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function oh(e,t,n,r,a){return ei(t),n=ib(e,t,n,r,void 0,a),r=lb(),e!==null&&!ct?(sb(e,t,a),Ea(e,t,a)):(ae&&r&&ud(t),t.flags|=1,bt(e,t,n,a),t.child)}function cy(e,t,n,r,a,o){return ei(t),t.updateQueue=null,n=nv(t,r,n,a),tv(e),r=lb(),e!==null&&!ct?(sb(e,t,o),Ea(e,t,o)):(ae&&r&&ud(t),t.flags|=1,bt(e,t,n,o),t.child)}function dy(e,t,n,r,a){if(ei(t),t.stateNode===null){var o=Ji,i=n.contextType;typeof i=="object"&&i!==null&&(o=Ht(i)),o=new n(r,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=rh,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=r,o.state=t.memoizedState,o.refs={},nb(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?Ht(i):Ji,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(ff(t,n,i,r),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&rh.enqueueReplaceState(o,o.state,null),ws(t,r,o,a),vs(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!0}else if(e===null){o=t.stateNode;var l=t.memoizedProps,s=ai(n,l);o.props=s;var u=o.context,c=n.contextType;i=Ji,typeof c=="object"&&c!==null&&(i=Ht(c));var p=n.getDerivedStateFromProps;c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,c||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||u!==i)&&ay(t,o,r,i),Qa=!1;var d=t.memoizedState;o.state=d,ws(t,r,o,a),vs(),u=t.memoizedState,l||d!==u||Qa?(typeof p=="function"&&(ff(t,n,p,r),u=t.memoizedState),(s=Qa||ry(t,n,s,r,d,u,i))?(c||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),o.props=r,o.state=u,o.context=i,r=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Qf(e,t),i=t.memoizedProps,c=ai(n,i),o.props=c,p=t.pendingProps,d=o.context,u=n.contextType,s=Ji,typeof u=="object"&&u!==null&&(s=Ht(u)),l=n.getDerivedStateFromProps,(u=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==p||d!==s)&&ay(t,o,r,s),Qa=!1,d=t.memoizedState,o.state=d,ws(t,r,o,a),vs();var f=t.memoizedState;i!==p||d!==f||Qa||e!==null&&e.dependencies!==null&&Dc(e.dependencies)?(typeof l=="function"&&(ff(t,n,l,r),f=t.memoizedState),(c=Qa||ry(t,n,c,r,d,f,s)||e!==null&&e.dependencies!==null&&Dc(e.dependencies))?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,f,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,f,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=f),o.props=r,o.state=f,o.context=s,r=c):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),r=!1)}return o=r,Yi(e,t),r=(t.flags&128)!==0,o||r?(o=t.stateNode,n=r&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&r?(t.child=ni(t,e.child,null,a),t.child=ni(t,null,n,a)):bt(e,t,n,a),t.memoizedState=o.state,e=t.child):e=Ea(e,t,a),e}function py(e,t,n,r){return Wo(),t.flags|=256,bt(e,t,n,r),t.child}var ih={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function lh(e){return{baseLanes:e,cachePool:F0()}}function sh(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=jn),e}function jv(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(Ut.current&2)!==0),i&&(a=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(ae){if(a?so(t):uo(),(e=De)?(e=U1(e,ar),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:bo!==null?{id:Zr,overflow:Qr}:null,retryLane:536870912,hydrationErrors:null},n=X0(e),n.return=t,t.child=n,At=t,De=null)):e=null,e===null)throw mo(t);return Bb(e)?t.lanes=32:t.lanes=536870912,null}return o=r.children,r=r.fallback,a?(uo(),a=t.mode,o=bd({mode:"hidden",children:o},a),r=Fo(r,a,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=lh(n),r.childLanes=sh(e,i,n),t.memoizedState=ih,Ss(null,r)):(so(t),xb(t,o))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return e6(e,t,o,i,r,s,l,n)}return a?(uo(),a=r.fallback,o=t.mode,l=e.child,s=l.sibling,r=ka(l,{mode:"hidden",children:r.children}),r.subtreeFlags=l.subtreeFlags&1206910976,s!==null?a=ka(s,a):(a=Fo(a,o,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,Ss(null,r),r=t.child,a=e.child.memoizedState,a===null?a=lh(n):(o=a.cachePool,o!==null?(l=ut._currentValue,o=o.parent!==l?{parent:l,pool:l}:o):o=F0(),a={baseLanes:a.baseLanes|n,cachePool:o}),r.memoizedState=a,r.childLanes=sh(e,i,n),t.memoizedState=ih,Ss(e.child,r)):(so(t),n=e.child,e=n.sibling,n=ka(n,{mode:"visible",children:r.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function xb(e,t){return t=bd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function bd(e,t){return e=An(22,e,null,t),e.lanes=0,e}function Wu(e,t,n){return ni(t,e.child,null,n),e=xb(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function e6(e,t,n,r,a,o,i,l){if(n)return t.flags&256?(so(t),t.flags&=-257,Wu(e,t,l)):t.memoizedState!==null?(uo(),t.child=e.child,t.flags|=128,null):(uo(),o=a.fallback,i=t.mode,a=bd({mode:"visible",children:a.children},i),o=Fo(o,i,l,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,ni(t,e.child,null,l),a=t.child,a.memoizedState=lh(l),a.childLanes=sh(e,r,l),t.memoizedState=ih,Ss(null,a));if(so(t),Bb(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var s=r.dgst;return r=s,r!==""&&(a=Error(z(419)),a.stack="",a.digest=r,zs({value:a,source:null,stack:null})),Wu(e,t,l)}if(ct||Jo(e,t,l,!1),r=(l&e.childLanes)!==0,ct||r){if(go.current!==null)return Wu(e,t,l);if(r=Be,r!==null&&(a=b0(r,l),a!==0&&a!==i.retryLane))throw i.retryLane=a,ui(e,a),Cn(r,e,a),gb;return zh(o)||Pc(),Wu(e,t,l)}return zh(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,De=or(o.nextSibling),At=t,ae=!0,oo=null,ar=!1,e!==null&&V0(t,e),t=xb(t,a.children),t.flags|=134221824,t)}function fy(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),fc(e.return,t,n)}function hy(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Uc(n)===null&&(t=e),e=e.sibling}return t}function Ju(e,t,n,r,a,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=a,i.treeForkCount=o)}function hf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function uh(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;r=r.children;var i=Ut.current;if(t.flags&128)return Ls(t,i),null;var l=(i&2)!==0;if(l?(i=i&1|2,t.flags|=128):i&=1,Ls(t,i),a==="backwards"&&e!==null?(hf(e),bt(e,t,r,n),hf(e)):bt(e,t,r,n),r=ae?Os:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&fy(e,n,t);else if(e.tag===19)fy(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=hy(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,hf(t)),Ju(t,!0,a,null,o,r);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Uc(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Ju(t,!0,n,null,o,r);break;case"together":Ju(t,!1,null,null,void 0,r);break;case"independent":t.memoizedState=null;break;default:n=hy(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Ju(t,!1,a,n,o,r)}return t.child}function by(e,t,n){var r=t.pendingProps;return eo(t,t.type,r.value),bt(e,t,r.children,n),t.child}function Ea(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),yo|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Jo(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=ka(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ka(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function yb(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Dc(e)))}function t6(e,t,n){switch(t.tag){case 3:Ec(t,t.stateNode.containerInfo),eo(t,ut,e.memoizedState.cache),Wo();break;case 27:case 5:Df(t);break;case 4:Ec(t,t.stateNode.containerInfo);break;case 10:eo(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Jf(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return so(t),t.flags|=128,null;r=Jo(e,t,n,!1);var a=t.child.childLanes;return r||(n&a)!==0?jv(e,t,n):(so(t),e=Ea(e,t,n),e!==null?e.sibling:null)}so(t);break;case 19:if(t.flags&128)return uh(e,t,n);if(a=(e.flags&128)!==0,r=(n&t.childLanes)!==0,r||(Jo(e,t,n,!1),r=(n&t.childLanes)!==0),a){if(r)return uh(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ls(t,Ut.current),r)break;return null;case 22:return t.lanes=0,Uv(e,t,n,t.pendingProps);case 24:eo(t,ut,e.memoizedState.cache)}return Ea(e,t,n)}function Iv(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ct=!0;else{if(!yb(e,n)&&(t.flags&128)===0)return ct=!1,t6(e,t,n);ct=(e.flags&131072)!==0}else ct=!1,ae&&(t.flags&1048576)!==0&&q0(t,Os,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Go(t.elementType),t.type=e,typeof e=="function")Ph(e)?(r=ai(e,r),t.tag=1,t=dy(null,t,e,r,n)):(t.tag=0,t=oh(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===$h){t.tag=11,t=iy(null,t,e,r,n);break e}else if(a===Uh){t.tag=14,t=ly(null,t,e,r,n);break e}else if(a===Kr){t.tag=10,t.type=e,t=by(null,t,n);break e}}throw t=_f(e)||e,Error(z(306,t,""))}}return t;case 0:return oh(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=ai(r,t.pendingProps),dy(e,t,r,a,n);case 3:e:{if(Ec(t,t.stateNode.containerInfo),e===null)throw Error(z(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Qf(e,t),ws(t,r,null,n);var i=t.memoizedState;if(r=i.cache,eo(t,ut,r),r!==o.cache&&Ff(t,[ut],n,!0),vs(),r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=py(e,t,r,n);break e}else if(r!==a){a=rr(Error(z(424)),t),zs(a),t=py(e,t,r,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,De=or(e.firstChild),At=t,ae=!0,oo=null,ar=!0,n=P0(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Wo(),r===a){t=Ea(e,t,n);break e}bt(e,t,r,n)}t=t.child}return t;case 26:return Yi(e,t),e===null?(n=Yy(t.type,null,t.pendingProps,null))?t.memoizedState=n:ae||(t.stateNode=R1(t.type,t.pendingProps,ao.current,t)):t.memoizedState=Yy(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Df(t),e===null&&ae&&(r=t.stateNode=j1(t.type,t.pendingProps,ao.current),At=t,ar=!0,a=De,wo(t.type)?(_h=a,De=or(r.firstChild)):De=a),bt(e,t,t.pendingProps.children,n),Yi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ae&&((a=r=De)&&(r=K6(r,t.type,t.pendingProps,ar),r!==null?(t.stateNode=r,At=t,De=or(r.firstChild),ar=!1,a=!0):a=!1),a||mo(t)),Df(t),a=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,r=o.children,Rh(a,o)?r=null:i!==null&&Rh(a,i)&&(t.flags|=32),t.memoizedState!==null&&(a=ib(e,t,XC,null,null,n),Sl._currentValue=a),Yi(e,t),bt(e,t,r,n),t.child;case 6:return e===null&&ae&&((e=n=De)&&(n=F6(n,t.pendingProps,ar),n!==null?(t.stateNode=n,At=t,De=null,e=!0):e=!1),e||mo(t)),null;case 13:return jv(e,t,n);case 4:return Ec(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ni(t,null,r,n):bt(e,t,r,n),t.child;case 11:return iy(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Yi(e,t),bt(e,t,r,n),t.child;case 8:return bt(e,t,t.pendingProps.children,n),t.child;case 12:return bt(e,t,t.pendingProps.children,n),t.child;case 10:return by(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ei(t),a=Ht(a),r=r(a),t.flags|=1,bt(e,t,r,n),t.child;case 14:return ly(e,t,t.type,t.pendingProps,n);case 15:return $v(e,t,t.type,t.pendingProps,n);case 19:return uh(e,t,n);case 31:return JC(e,t,n);case 22:return Uv(e,t,n,t.pendingProps);case 24:return ei(t),r=Ht(ut),e===null?(a=eb(),a===null&&(a=Be,o=Jh(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},nb(t),eo(t,ut,a)):((e.lanes&n)!==0&&(Qf(e,t),ws(t,null,null,n),vs()),a=e.memoizedState,o=t.memoizedState,a.parent!==r?(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),eo(t,ut,r)):(r=o.cache,eo(t,ut,r),r!==a.cache&&Ff(t,[ut],n,!0))),bt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!=="auto"?t.flags|=e===null?18882560:18874368:ae&&ud(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Yi(e,t),bt(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function ya(e){e.flags|=4}function bf(e,t,n,r,a){var o;if((o=(e.mode&32)!==0)&&(o=n===null?qy(t,r):qy(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(m1())e.flags|=8192;else throw Qo=Hc,tb}else e.flags&=-16777217}function my(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!X1(t))if(m1())e.flags|=8192;else throw Qo=Hc,tb}function ec(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?p0():536870912,e.lanes|=t,gl|=t)}function is(e,t){if(!ae)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Le(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&1206910976,r|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function n6(e,t,n){var r=t.pendingProps;switch(Wh(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Le(t),null;case 1:return Le(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Sa(ut),fl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ji(t)?ya(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,cf())),Le(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(ya(t),o!==null?(Le(t),my(t,o)):(Le(t),bf(t,a,null,r,n))):o?o!==e.memoizedState?(ya(t),Le(t),my(t,o)):(Le(t),t.flags&=-16777217):(e=e.memoizedProps,e!==r&&ya(t),Le(t),bf(t,a,e,r,n)),null;case 27:if(Mc(t),n=ao.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ya(t);else{if(!r){if(t.stateNode===null)throw Error(z(166));return Le(t),t.subtreeFlags&=-33554433,null}e=Pr.current,ji(t)?Gx(t,e):(e=j1(a,r,n),t.stateNode=e,ya(t))}return Le(t),t.subtreeFlags&=-33554433,null;case 5:if(Mc(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ya(t);else{if(!r){if(t.stateNode===null)throw Error(z(166));return Le(t),t.subtreeFlags&=-33554433,null}if(o=Pr.current,ji(t))Gx(t,o);else{var i=Us(ao.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof r.is=="string"?i.createElement("select",{is:r.is}):i.createElement("select"),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is=="string"?i.createElement(a,{is:r.is}):i.createElement(a)}}o[Dt]=t,o[Mn]=r;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(jt(o,a,r),a){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&ya(t)}}return Le(t),t.subtreeFlags&=-33554433,bf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&ya(t);else{if(typeof r!="string"&&t.stateNode===null)throw Error(z(166));if(e=ao.current,ji(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=At,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Dt]=t,e=!!(e.nodeValue===n||r!==null&&r.suppressHydrationWarning===!0||E1(e.nodeValue,n)),e||mo(t,!0)}else e=Us(e).createTextNode(r),e[Dt]=t,t.stateNode=e}return Le(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ji(t),n!==null){if(e===null){if(!r)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[Dt]=t}else Wo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),e=!1}else n=cf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?($n(t),t):($n(t),null);if((t.flags&128)!==0)throw Error(z(558))}return Le(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ji(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(z(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(z(317));a[Dt]=t}else Wo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),a=!1}else a=cf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?($n(t),t):($n(t),null)}return $n(t),(t.flags&128)!==0?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ec(t,t.updateQueue),Le(t),null);case 4:return fl(),e===null&&Eb(t.stateNode.containerInfo),t.flags|=67108864,Le(t),null;case 10:return Sa(t.type),Le(t),null;case 19:if(ab(t),r=t.memoizedState,r===null)return Le(t),null;if(a=(t.flags&128)!==0,o=r.rendering,o===null)if(a)is(r,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Uc(e),o!==null){for(t.flags|=128,is(r,!1),e=o.updateQueue,t.updateQueue=e,ec(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)G0(n,e),n=n.sibling;return Ls(t,Ut.current&1|2),ae&&va(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&In()>Zc&&(t.flags|=128,a=!0,is(r,!1),t.lanes=4194304)}else{if(!a)if(e=Uc(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,ec(t,e),is(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!o.alternate&&!ae)return Le(t),null}else 2*In()-r.renderingStartTime>Zc&&n!==536870912&&(t.flags|=128,a=!0,is(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e!==null?e.sibling=o:t.child=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=In(),e.sibling=null,o=Ut.current,o=a?o&1|2:o&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!n||ae?Ls(t,o):(n=o,He(It,t),He(Ut,n),Qt===null&&(Qt=t)),ae&&va(t,r.treeForkCount),e}return Le(t),null;case 22:case 23:return $n(t),rb(),r=t.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(t.flags|=8192):r&&(t.flags|=8192),r?(n&536870912)!==0&&(t.flags&128)===0&&(Le(t),t.subtreeFlags&6&&(t.flags|=8192)):Le(t),n=t.updateQueue,n!==null&&ec(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&$t(Zo),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Sa(ut),Le(t),null;case 25:return null;case 30:return t.flags|=33554432,Le(t),null}throw Error(z(156,t.tag))}function r6(e,t){switch(Wh(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Sa(ut),fl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Mc(t),null;case 31:if(t.memoizedState!==null){if($n(t),t.alternate===null)throw Error(z(340));Wo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if($n(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));Wo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ab(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return fl(),null;case 10:return Sa(t.type),null;case 22:case 23:return $n(t),rb(),e!==null&&$t(Zo),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Sa(ut),null;case 25:return null;default:return null}}function Yv(e,t){switch(Wh(t),t.tag){case 3:Sa(ut),fl();break;case 26:case 27:case 5:Mc(t);break;case 4:fl();break;case 31:t.memoizedState!==null&&$n(t);break;case 13:$n(t);break;case 19:ab(t);break;case 10:Sa(t.type);break;case 22:case 23:$n(t),rb(),e!==null&&$t(Zo);break;case 24:Sa(ut)}}function Ws(e,t){try{var n=t.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var a=r.next;n=a;do{if((n.tag&e)===e){r=void 0;var o=n.create,i=n.inst;r=o(),i.destroy=r}n=n.next}while(n!==a)}}catch(l){Ae(t,t.return,l)}}function xo(e,t,n){try{var r=t.updateQueue,a=r!==null?r.lastEffect:null;if(a!==null){var o=a.next;r=o;do{if((r.tag&e)===e){var i=r.inst,l=i.destroy;if(l!==void 0){i.destroy=void 0,a=t;var s=n,u=l;try{u()}catch(c){Ae(a,s,c)}}}r=r.next}while(r!==o)}}catch(c){Ae(t,t.return,c)}}function Gv(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{J0(t,n)}catch(r){Ae(e,e.return,r)}}}function Xv(e,t,n){n.props=ai(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(r){Ae(e,t,r)}}function qr(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var a=e.stateNode,o=Na(e.memoizedProps,a);(a.ref===null||a.ref.name!==o)&&(a.ref=_1(o)),r=a.ref;break;case 7:if(e.stateNode===null){var i=new Vn(e);En(e.child,!1,q6,i,void 0,void 0),e.stateNode=i}r=e.stateNode;break;default:r=e.stateNode}typeof n=="function"?e.refCleanup=n(r):n.current=r}}catch(l){Ae(e,t,l)}}function Lt(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r=="function")try{r()}catch(a){Ae(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Ae(e,t,a)}else n.current=null}function Xc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)$1(e.stateNode,t[n])}function gy(e){for(var t=e.return;t!==null&&(wb(t)&&$1(e.stateNode,t.stateNode),!vb(t));)t=t.return}function Ts(e){for(var t=e.return;t!==null&&(wb(t)&&V6(e.stateNode,t.stateNode),!vb(t));)t=t.return}function vb(e){return e.tag===5||e.tag===3||e.tag===27}function wb(e){return e&&e.tag===7&&e.stateNode!==null}function ch(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&r.focus();break e;case"img":n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(a){Ae(e,e.return,a)}}function mf(e,t,n){try{var r=e.stateNode;C6(r,e.type,n,t),r[Mn]=t}catch(a){Ae(e,e.return,a)}}function qv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&wo(e.type)||e.tag===4}function gf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||qv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&wo(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function dh(e,t,n,r){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Fr)),Xc(e,r),me=!0;else if(a!==4&&(a===27&&(Xc(e,r),r=null,wo(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(dh(e,t,n,r),e=e.sibling;e!==null;)dh(e,t,n,r),e=e.sibling}function qc(e,t,n,r){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Xc(e,r),me=!0;else if(a!==4&&(a===27&&(Xc(e,r),r=null,wo(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(qc(e,t,n,r),e=e.sibling;e!==null;)qc(e,t,n,r),e=e.sibling}function Vv(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);jt(t,r,n),t[Dt]=e,t[Mn]=n}catch(o){Ae(e,e.return,o)}}var Vc=!1,Un=null;function xy(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Vc=!0)}var Vr=null;function yy(){var e=Vr;return Vr=null,e}var Nn=0;function Ml(e,t,n,r,a){return Nn=0,Kv(e.child,t,n,r,a)}function Kv(e,t,n,r,a){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(r!==null){var l=Bh(i);r.push(l),l.view&&(o=!0)}else o||Bh(i).view&&(o=!0);Vc=!0,B1(i,Nn===0?t:t+"_"+Nn,n),Nn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Kv(e.child,t,n,r,a)&&(o=!0));e=e.sibling}return o}function Jr(e,t){for(;e!==null;)e.tag===5?O1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Jr(e.child,t)),e=e.sibling}function xc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(xc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=Ba(t.default,t.share),t!=="none"&&(Ml(e,n,t,null,!1)||Jr(e.child,!1))}e=e.sibling}}function ph(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,a=Na(r,n),o=Ba(r.default,n.paired?r.share:r.enter);o!=="none"?Ml(e,a,o,null,!1)?(xc(e),n.paired||t||xl(e,r.onEnter)):Jr(e.child,!1):xc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ph(e,t),e=e.sibling;else xc(e)}function fh(e){if(Un!==null&&Un.size!==0){var t=Un;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,r=n.name;if(r!=null&&r!=="auto"){var a=t.get(r);if(a!==void 0){var o=Ba(n.default,n.share);if(o!=="none"&&(Ml(e,r,o,null,!1)?(o=e.stateNode,a.paired=o,o.paired=a,xl(e,n.onShare)):Jr(e.child,!1)),t.delete(r),t.size===0)break}}}fh(e)}e=e.sibling}}}function hh(e){if(e.tag===30){var t=e.memoizedProps,n=Na(t,e.stateNode),r=Un!==null?Un.get(n):void 0,a=Ba(t.default,r!==void 0?t.share:t.exit);a!=="none"&&(Ml(e,n,a,null,!1)?r!==void 0?(a=e.stateNode,r.paired=a,a.paired=r,Un.delete(n),xl(e,t.onShare)):xl(e,t.onExit):Jr(e.child,!1)),Un!==null&&fh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)hh(e),e=e.sibling;else Un!==null&&fh(e)}function Fv(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Na(t,e.stateNode);t=Ba(t.default,t.update),e.flags&=-5,t!=="none"&&Ml(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Fv(e);e=e.sibling}}function bh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Jr(e.child,!1))}bh(e)}e=e.sibling}}function yc(e){if(e.tag===30)e.stateNode.paired=null,Jr(e.child,!1),bh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)yc(e),e=e.sibling;else bh(e)}function Zv(e){for(e=e.child;e!==null;)e.tag===30?Jr(e.child,!1):(e.subtreeFlags&33554432)!==0&&Zv(e),e=e.sibling}function kb(e,t,n,r,a,o,i){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&Nn<o.length){var u=o[Nn],c=Bh(s);(u.view||c.view)&&(l=!0);var p;if(p=(e.flags&4)===0)if(c.clip)p=!0;else{p=u.rect;var d=c.rect;p=p.y!==d.y||p.x!==d.x||p.height!==d.height||p.width!==d.width}p&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&B1(s,Nn===0?n:n+"_"+Nn,a),l&&(e.flags&4)!==0||(Vr===null&&(Vr=[]),Vr.push(s,Nn===0?r:r+"_"+Nn,t.memoizedProps)),Nn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:kb(e,t.child,n,r,a,o,i)&&(l=!0));t=t.sibling}return l}function Qv(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,a=Na(n,r),o=Ba(n.default,n.update);if(t){r=r.clones;var i=r===null?null:r.map(z6)}else i=e.memoizedState,e.memoizedState=null;r=e;var l=e.child;Nn=0,a=kb(r,l,a,a,o,i,!1),(e.flags&4)!==0&&a&&(t||xl(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Qv(e,t);e=e.sibling}}var St=!1,Se=!1,Yr=!1,xf=!1,vy=typeof WeakSet=="function"?WeakSet:Set,Tt=null,Gr=!1,hs=!1,Kc=!1,mh=!1;function a6(e,t,n){if(e=e.containerInfo,Eh=Tl,e=L0(e),Fh(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var a=r.getSelection&&r.getSelection();if(a&&a.rangeCount!==0){r=a.anchorNode;var o=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{r.nodeType,i.nodeType}catch{r=null;break e}var l=0,s=-1,u=-1,c=0,p=0,d=e,f=null;t:for(;;){for(var h;d!==r||o!==0&&d.nodeType!==3||(s=l+o),d!==i||a!==0&&d.nodeType!==3||(u=l+a),d.nodeType===3&&(l+=d.nodeValue.length),(h=d.firstChild)!==null;)f=d,d=h;for(;;){if(d===e)break t;if(f===r&&++c===o&&(s=l),f===i&&++p===a&&(u=l),(h=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=h}r=s===-1||u===-1?null:{start:s,end:u}}else r=null}r=r||{start:0,end:0}}else r=null;for(Mh={focusedElem:e,selectionRange:r},Tl=!1,n=(n&335544064)===n,Tt=t,t=n?9270:1024;Tt!==null;){if(e=Tt,n&&(r=e.deletions,r!==null))for(o=0;o<r.length;o++)n&&hh(r[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&xy(e),tc(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&hh(r),tc(n);continue}else if(r!==null&&r.memoizedState!==null){n&&xy(e),tc(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,Tt=r):(n&&Fv(e),tc(n))}}Un=null}function tc(e){for(;Tt!==null;){var t=Tt,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var i=ai(t.type,a);n=o.getSnapshotBeforeUpdate(i,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(l){Ae(t,t.return,l)}}break;case 3:if((a&1024)!==0){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)Oh(r);else if(n===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Oh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Na(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Ba(a.default,a.update),a!=="none"&&Ml(r,n,a,r.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(z(163))}if(r=t.sibling,r!==null){r.return=t.return,Tt=r;break}Tt=t.return}}function Pv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Xr(e,n),r&4&&Ws(5,n);break;case 1:if(Xr(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){Ae(n,n.return,i)}else{var a=ai(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Ae(n,n.return,i)}}r&64&&Gv(n),r&512&&qr(n,n.return);break;case 3:if(Xr(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{J0(e,t)}catch(i){Ae(n,n.return,i)}}break;case 27:t===null&&r&4&&Vv(n);case 26:case 5:Xr(e,n),t===null&&r&4&&ch(n),r&512&&qr(n,n.return);break;case 12:Xr(e,n);break;case 31:Xr(e,n),r&4&&t1(e,n);break;case 13:Xr(e,n),r&4&&n1(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=m6.bind(null,n),Z6(e,n))));break;case 22:if(r=n.memoizedState!==null||St,!r){var o=t!==null&&t.memoizedState!==null||Se;t=St,a=Se,St=r,(Se=o)&&!a?(r=2,(n.subtreeFlags&8772)!==0&&(r|=1),Cr(e,n,r)):Xr(e,n),St=t,Se=a}break;case 30:Xr(e,n),r&512&&qr(n,n.return);break;case 7:r&512&&qr(n,n.return);default:Xr(e,n)}}function gh(e,t){for(e=e.child;e!==null;)Wv(e,t),e=e.sibling}function Wv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var a=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;a.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Ae(e,e.return,s)}xh(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,me=!0}catch(s){Ae(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?Dy(l,!0):Dy(e.stateNode,!1)}catch(s){Ae(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&gh(e,t);break;default:gh(e,t)}}function xh(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:Wv(n,r);break e;case 22:n.memoizedState===null&&xh(n,r);break e;default:xh(n,r)}}e=e.sibling}}function Jv(e){var t=e.alternate;t!==null&&(e.alternate=null,Jv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&rd(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ye=null,Sn=!1;function Ar(e,t,n){for(n=n.child;n!==null;)e1(e,t,n),n=n.sibling}function e1(e,t,n){if(Yn&&typeof Yn.onCommitFiberUnmount=="function")try{Yn.onCommitFiberUnmount(qs,n)}catch{}switch(n.tag){case 26:Se||Lt(n,t),Ar(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Se&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Se||Lt(n,t),Ts(n);var r=Ye,a=Sn;wo(n.type)&&(Ye=n.stateNode,Sn=!1),Ar(e,t,n),I1(n.stateNode,n.type,n.memoizedProps),Ye=r,Sn=a;break;case 5:Se||Lt(n,t),Ts(n);case 6:if(n.tag===6&&Ts(n),r=Ye,a=Sn,Ye=null,Ar(e,t,n),Ye=r,Sn=a,Ye!==null)if(Sn)try{(Ye.nodeType===9?Ye.body:Ye.nodeName==="HTML"?Ye.ownerDocument.body:Ye).removeChild(n.stateNode),me=!0}catch(o){Ae(n,t,o)}else try{Ye.removeChild(n.stateNode),me=!0}catch(o){Ae(n,t,o)}break;case 18:Ye!==null&&(Sn?(e=Ye,Ly(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Nl(e)):Ly(Ye,n.stateNode));break;case 4:r=Ye,a=Sn,Ye=n.stateNode.containerInfo,Sn=!0,Ar(e,t,n),Ye=r,Sn=a;break;case 0:case 11:case 14:case 15:xo(2,n,t),Se||xo(4,n,t),Ar(e,t,n);break;case 1:Se||(Lt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"&&Xv(n,t,r)),Ar(e,t,n);break;case 21:Ar(e,t,n);break;case 22:Se=(r=Se)||n.memoizedState!==null,Ar(e,t,n),Se=r;break;case 30:Lt(n,t),Ar(e,t,n);break;case 7:Se||Lt(n,t),Ar(e,t,n);break;default:Ar(e,t,n)}}function t1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Nl(e)}catch(n){Ae(t,t.return,n)}}}function n1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Nl(e)}catch(n){Ae(t,t.return,n)}}function o6(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new vy),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new vy),t;default:throw Error(z(435,e.tag))}}function nc(e,t){var n=o6(e);t.forEach(function(r){if(!n.has(r)){n.add(r);var a=g6.bind(null,e,r);r.then(a,a)}})}function un(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],i=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(wo(s.type)){Ye=s.stateNode,Sn=!1;break e}break;case 5:Ye=s.stateNode,Sn=!1;break e;case 3:case 4:Ye=s.stateNode.containerInfo,Sn=!0;break e}s=s.return}if(Ye===null)throw Error(z(160));e1(i,l,o),Ye=null,Sn=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)r1(t,e,n),t=t.sibling}var Er=null;function r1(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var o=0;o<r.length;o++){var i=r[o];i.ref.impl=i.nextImpl}un(t,e,n),cn(e),a&4&&(xo(3,e,e.return),Ws(3,e),xo(5,e,e.return));break;case 1:un(t,e,n),cn(e),a&512&&(Se||r===null||Lt(r,r.return)),a&64&&St&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Er,un(t,e,n),cn(e),a&512&&(Se||r===null||Lt(r,r.return)),a&4)if(a=r!==null?r.memoizedState:null,n=e.memoizedState,r===null)if(n===null)if(e.stateNode===null)if(St)e.stateNode=R1(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case"title":r=a.getElementsByTagName("title")[0],(!r||r[Fs]||r[Dt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector("head > title"))),jt(r,t,n),r[Dt]=e,Nt(r),t=r;break e;case"link":if(o=Xy("link","href",a).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(r=o[i],r.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&r.getAttribute("rel")===(n.rel==null?null:n.rel)&&r.getAttribute("title")===(n.title==null?null:n.title)&&r.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}r=a.createElement(t),jt(r,t,n),a.head.appendChild(r);break;case"meta":if(o=Xy("meta","content",a).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(r=o[i],r.getAttribute("content")===(n.content==null?null:""+n.content)&&r.getAttribute("name")===(n.name==null?null:n.name)&&r.getAttribute("property")===(n.property==null?null:n.property)&&r.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}r=a.createElement(t),jt(r,t,n),a.head.appendChild(r);break;default:throw Error(z(468,t))}r[Dt]=e,Nt(r),t=r}e.stateNode=t}else St||Lh(o,e.type,e.stateNode);else e.stateNode=Gy(o,n,e.memoizedProps);else a!==n?(a===null?(t=r.stateNode,t===null||Se||t.parentNode.removeChild(t)):a.count--,n===null?St||Lh(o,e.type,e.stateNode):Gy(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&mf(e,e.memoizedProps,r.memoizedProps);break;case 27:un(t,e,n),cn(e),a&512&&(Se||r===null||Lt(r,r.return)),r!==null&&a&4&&mf(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=Yr,Yr=!1,un(t,e,n),Yr=o,cn(e),a&512&&(Se||r===null||Lt(r,r.return)),e.flags&32){t=e.stateNode;try{bl(t,""),me=!0}catch(c){Ae(e,e.return,c)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,mf(e,t,r!==null?r.memoizedProps:t)),a&1024&&(xf=!0);break;case 6:if(un(t,e,n),cn(e),a&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,me=!0}catch(c){Ae(e,e.return,c)}}break;case 3:if(me=!1,Sc=null,o=Er,Er=js(t.containerInfo),un(t,e,n),Er=o,cn(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Nl(t.containerInfo)}catch(c){Ae(e,e.return,c)}xf&&(xf=!1,a1(e)),me=!1;break;case 4:a=Yr,Yr=St,r=Ax(),o=Er,Er=js(e.stateNode.containerInfo),un(t,e,n),cn(e),Er=o,me&&hs&&(Kc=!0),me=r,Yr=a;break;case 12:un(t,e,n),cn(e);break;case 31:un(t,e,n),cn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,nc(e,t)));break;case 13:un(t,e,n),cn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=In()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,nc(e,t)));break;case 22:o=e.memoizedState!==null,i=r!==null&&r.memoizedState!==null;var l=St,s=Se,u=Yr;St=l||o,Yr=u||o,Se=s||i,un(t,e,n),Se=s,Yr=u,St=l,cn(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||i||St||Se||(t=i||Se,n=St,r=Se,St=o||St,Se=t,Fa(e,2),St=n,Se=r),!o&&Yr||gh(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,nc(e,n))));break;case 19:un(t,e,n),cn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,nc(e,t)));break;case 30:a&512&&(Se||r===null||Lt(r,r.return)),a=Ax(),o=hs,i=(n&335544064)===n,l=e.memoizedProps,hs=i&&Ba(l.default,l.update)!=="none",un(t,e,n),cn(e),i&&r!==null&&me&&(e.flags|=4),hs=o,me=a;break;case 21:break;case 7:a&512&&(Se||r===null||Lt(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:un(t,e,n),cn(e)}}function cn(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(qv(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(wb(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(vb(a))break;a=a.return}var i=r;if(n==null)throw Error(z(160));switch(n.tag){case 27:var l=n.stateNode,s=gf(e);qc(e,s,l,i);break;case 5:var u=n.stateNode;n.flags&32&&(bl(u,""),n.flags&=-33);var c=gf(e);qc(e,c,u,i);break;case 3:case 4:var p=n.stateNode.containerInfo,d=gf(e);dh(e,d,p,i);break;default:throw Error(z(161))}}catch(f){Ae(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function a1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;a1(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Tl=!0,t.reset(),Tl=!1),e=e.sibling}}function Ii(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)o1(t,e),t=t.sibling;else Qv(t,!1)}function o1(e,t){var n=e.alternate;if(n===null)ph(e,!1);else switch(e.tag){case 3:if(mh=Gr=!1,yy(),Ii(t,e),!Gr&&!Kc){if(e=Vr,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var a=e[r+1];O1(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),mh=!0}Vr=null;break;case 5:Ii(t,e);break;case 4:r=Gr,Gr=!1,Ii(t,e),Gr&&(Kc=!0),Gr=r;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?ph(e,!1):Ii(t,e));break;case 30:r=Gr,a=yy(),Gr=!1,Ii(t,e),Gr&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=Na(o,i),i=Na(n.memoizedProps,i);var l=Ba(o.default,o.update);l==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,Nn=0,t=kb(e,n,t,i,l,o,!0),Nn!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(xl(e,e.memoizedProps.onUpdate),Vr=a):a!==null&&(a.push.apply(a,Vr),Vr=a),Gr=(e.flags&32)!==0?!0:r;break;default:Ii(t,e)}}function Xr(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Pv(e,t.alternate,t),t=t.sibling}function Fa(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:xo(4,n,n.return),Fa(n,r);break;case 1:Lt(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Xv(n,n.return,a),Fa(n,r);break;case 27:(r&2)!==0&&I1(n.stateNode,n.type,n.memoizedProps);case 5:Lt(n,n.return),n.tag!==5&&n.tag!==27||Ts(n),Fa(n,r);break;case 6:Ts(n);break;case 26:Lt(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||Se||a.parentNode.removeChild(a),Fa(n,r);break;case 22:n.memoizedState===null&&Fa(n,r);break;case 30:Lt(n,n.return),Fa(n,r);break;case 7:Lt(n,n.return);default:Fa(n,r)}e=e.sibling}}function Cr(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var r=t.alternate,a=e,o=t,i=o.flags,l=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:Cr(a,o,n),Ws(4,o);break;case 1:if(Cr(a,o,n),r=o,a=r.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(c){Ae(r,r.return,c)}if(r=o,a=r.updateQueue,a!==null){var s=r.stateNode;try{var u=a.shared.hiddenCallbacks;if(u!==null)for(a.shared.hiddenCallbacks=null,a=0;a<u.length;a++)W0(u[a],s)}catch(c){Ae(r,r.return,c)}}l&&i&64&&Gv(o),qr(o,o.return);break;case 27:(n&2)!==0&&Vv(o);case 5:o.tag!==5&&o.tag!==27||gy(o),Cr(a,o,n),l&&r===null&&i&4&&ch(o),qr(o,o.return);break;case 6:gy(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||St||Lh(js(s.ownerDocument),o.type,s),Cr(a,o,n),l&&r===null&&i&4&&ch(o),qr(o,o.return);break;case 12:Cr(a,o,n);break;case 31:Cr(a,o,n),l&&i&4&&t1(a,o);break;case 13:Cr(a,o,n),l&&i&4&&n1(a,o);break;case 22:o.memoizedState===null&&Cr(a,o,n),qr(o,o.return);break;case 30:Cr(a,o,n),qr(o,o.return);break;case 7:qr(o,o.return);default:Cr(a,o,n)}t=t.sibling}}function Sb(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Qs(n))}function Tb(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Qs(e))}function Wn(e,t,n,r){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)i1(e,t,n,r),t=t.sibling;else a&&Zv(t)}function i1(e,t,n,r){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&yc(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:Wn(e,t,n,r),o&2048&&Ws(9,t);break;case 1:Wn(e,t,n,r);break;case 3:Wn(e,t,n,r),a&&mh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&Qs(o)));break;case 12:if(o&2048){Wn(e,t,n,r),o=t.stateNode;try{var i=t.memoizedProps,l=i.id,s=i.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(u){Ae(t,t.return,u)}}else Wn(e,t,n,r);break;case 31:Wn(e,t,n,r);break;case 13:Wn(e,t,n,r);break;case 23:break;case 22:i=t.stateNode,l=t.alternate,t.memoizedState!==null?(a&&l!==null&&l.memoizedState===null&&yc(l),i._visibility&2?Wn(e,t,n,r):Ns(e,t)):(a&&l!==null&&l.memoizedState!==null&&yc(t),i._visibility&2?Wn(e,t,n,r):(i._visibility|=2,Gi(e,t,n,r,(t.subtreeFlags&10256)!==0||!1))),o&2048&&Sb(l,t);break;case 24:Wn(e,t,n,r),o&2048&&Tb(t.alternate,t);break;case 30:a&&(o=t.alternate,o!==null&&(Jr(o.child,!0),Jr(t.child,!0))),Wn(e,t,n,r);break;default:Wn(e,t,n,r)}}function Gi(e,t,n,r,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,l=n,s=r,u=i.flags;switch(i.tag){case 0:case 11:case 15:Gi(o,i,l,s,a),Ws(8,i);break;case 23:break;case 22:var c=i.stateNode;i.memoizedState!==null?c._visibility&2?Gi(o,i,l,s,a):Ns(o,i):(c._visibility|=2,Gi(o,i,l,s,a)),a&&u&2048&&Sb(i.alternate,i);break;case 24:Gi(o,i,l,s,a),a&&u&2048&&Tb(i.alternate,i);break;default:Gi(o,i,l,s,a)}t=t.sibling}}function Ns(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,a=r.flags;switch(r.tag){case 22:Ns(n,r),a&2048&&Sb(r.alternate,r);break;case 24:Ns(n,r),a&2048&&Tb(r.alternate,r);break;default:Ns(n,r)}t=t.sibling}}var Xo=8192;function Io(e,t,n){if(e.subtreeFlags&Xo)for(e=e.child;e!==null;)l1(e,t,n),e=e.sibling}function l1(e,t,n){switch(e.tag){case 26:Io(e,t,n),e.flags&Xo&&(e.memoizedState!==null?u3(n,Er,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Vy(n,e)));break;case 5:Io(e,t,n),e.flags&Xo&&(e=e.stateNode,(t&335544128)===t&&Vy(n,e));break;case 3:case 4:var r=Er;Er=js(e.stateNode.containerInfo),Io(e,t,n),Er=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Xo,Xo=16777216,Io(e,t,n),Xo=r):Io(e,t,n));break;case 30:if((e.flags&Xo)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var a=e.stateNode;a.paired=null,Un===null&&(Un=new Map),Un.set(r,a)}Io(e,t,n);break;default:Io(e,t,n)}}function s1(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ls(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];Tt=r,c1(r,e)}s1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)u1(e),e=e.sibling}function u1(e){switch(e.tag){case 0:case 11:case 15:ls(e),e.flags&2048&&xo(9,e,e.return);break;case 3:ls(e);break;case 12:ls(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,vc(e)):ls(e);break;default:ls(e)}}function vc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];Tt=r,c1(r,e)}s1(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:xo(8,t,t.return),vc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,vc(t));break;default:vc(t)}e=e.sibling}}function c1(e,t){for(;Tt!==null;){var n=Tt;switch(n.tag){case 0:case 11:case 15:xo(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Qs(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,Tt=r;else e:for(n=e;Tt!==null;){r=Tt;var a=r.sibling,o=r.return;if(Jv(r),r===n){Tt=null;break e}if(a!==null){a.return=o,Tt=a;break e}Tt=o}}}var i6={getCacheForType:function(e){var t=Ht(ut),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ht(ut).controller.signal}},l6=typeof WeakMap=="function"?WeakMap:Map,ve=0,Be=null,se=null,de=0,Te=0,Dn=null,to=!1,Rl=!1,Nb=!1,Ma=0,Je=0,yo=0,Po=0,Fc=0,jn=0,gl=0,As=null,Tn=null,yh=!1,md=0,d1=0,Zc=1/0,Qc=null,co=null,Ve=0,Rr=null,oi=null,Wr=0,vh=0,wh=null,p1=null,cl=null,dl=null,pl=null,Cs=0,wc=null;function Xn(){return(ve&2)!==0&&de!==0?de&-de:J.T!==null?Cb():m0()}function f1(){if(jn===0)if((de&536870912)===0||ae){var e=Gu;Gu<<=1,(Gu&3932160)===0&&(Gu=262144),jn=e}else jn=536870912;return e=It.current,e!==null&&(e.flags|=32),jn}function xl(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=_1(Na(e.memoizedProps,n))),dl===null&&(dl=[]),dl.push(t.bind(null,r))}}function Cn(e,t,n){(e===Be&&(Te===2||Te===9)||e.cancelPendingCommit!==null)&&(yl(e,0),no(e,de,jn,!1)),Ks(e,n),((ve&2)===0||e!==Be)&&(e===Be&&((ve&2)===0&&(Po|=n),Je===4&&no(e,de,jn,!1)),ta(e))}function h1(e,t,n){if((ve&6)!==0)throw Error(z(327));var r=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Vs(e,t),a=r?c6(e,t):yf(e,t,!0),o=r;do{if(a===0){Rl&&!r&&no(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!s6(n)){a=yf(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var l=e;a=As;var s=l.current.memoizedState.isDehydrated;if(s&&(yl(l,i).flags|=256),i=yf(l,i,!1),i!==2&&i!==6){if(Nb&&!s){l.errorRecoveryDisabledLanes|=o,Po|=o,a=4;break e}o=Tn,Tn=a,o!==null&&(Tn===null?Tn=o:Tn.push.apply(Tn,o))}a=i}if(o=!1,a!==2)continue}}if(a===1){yl(e,0),no(e,t,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:no(r,t,jn,!to);break e;case 2:Tn=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(a=md+300-In(),10<a)){if(no(r,t,jn,!to),nd(r,0,!0)!==0)break e;Wr=t,r.timeoutHandle=Mb(wy.bind(null,r,n,Tn,Qc,yh,t,jn,Po,gl,to,o,"Throttled",-0,0),a);break e}wy(r,n,Tn,Qc,yh,t,jn,Po,gl,to,o,null,-0,0)}}break}while(!0);ta(e)}function wy(e,t,n,r,a,o,i,l,s,u,c,p,d,f){e.timeoutHandle=-1;var h=t.subtreeFlags,x=(o&335544064)===o;if(p=null,(x||h&8192||(h&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fr},Un=null,l1(t,o,p),x&&(h=p,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(h.count++,h.waitingForViewTransition=!0,h=Is.bind(h),x.finished.then(h,h))),h=(o&62914560)===o?md-In():(o&4194048)===o?d1-In():0,h=c3(p,h),h!==null)){Wr=o,e.cancelPendingCommit=h(Sy.bind(null,e,t,o,n,r,a,i,l,s,u,c,p,null,d,f)),no(e,o,i,!u);return}Sy(e,t,o,n,r,a,i,l,s,u,c,p)}function s6(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!qn(o(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function no(e,t,n,r){t=d0(e,t),t&=~Fc,t&=~Po,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var a=t;0<a;){var o=31-Gn(a),i=1<<o;r[o]=-1,a&=~i}n!==0&&f0(e,n,t)}function gd(){return(ve&6)===0?(Js(0,!1),!1):!0}function Ab(){if(se!==null){if(Te===0)var e=se.return;else e=se,wa=ci=null,ub(e),ll=null,_s=0,e=se;for(;e!==null;)Yv(e.alternate,e),e=e.return;se=null}}function yl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,R6(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Wr=0,Ab(),Be=e,se=n=ka(e.current,null),de=t,Te=0,Dn=null,to=!1,Rl=Vs(e,t),Nb=!1,gl=jn=Fc=Po=yo=Je=0,Tn=As=null,yh=!1,Ma=d0(e,t),ld(),n}function b1(e,t){re=null,J.H=Yc,t===El||t===cd?(t=Fx(),Te=3):t===tb?(t=Fx(),Te=4):Te=t===gb?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Dn=t,se===null&&(Je=1,Gc(e,rr(t,e.current)))}function m1(){var e=It.current;return e===null?!0:(de&4194048)===de?Qt===null:(de&62914560)===de||(de&536870912)!==0?e===Qt:!1}function g1(){var e=J.H;return J.H=Yc,e===null?Yc:e}function x1(){var e=J.A;return J.A=i6,e}function Pc(){Je=4,to||(de&4194048)!==de&&It.current!==null||(Rl=!0),(yo&134217727)===0&&(Po&134217727)===0||Be===null||no(Be,de,jn,!1)}function yf(e,t,n){var r=ve;ve|=2;var a=g1(),o=x1();(Be!==e||de!==t)&&(Qc=null,yl(e,t)),t=!1;var i=Je;e:do try{if(Te!==0&&se!==null){var l=se,s=Dn;switch(Te){case 8:Ab(),i=6;break e;case 3:case 2:case 9:case 6:It.current===null&&(t=!0);var u=Te;if(Te=0,Dn=null,nl(e,l,s,u),n&&Rl){i=0;break e}break;default:u=Te,Te=0,Dn=null,nl(e,l,s,u)}}u6(),i=Je;break}catch(c){b1(e,c)}while(!0);return t&&e.shellSuspendCounter++,wa=ci=null,ve=r,J.H=a,J.A=o,se===null&&(Be=null,de=0,ld()),i}function u6(){for(;se!==null;)y1(se)}function c6(e,t){var n=ve;ve|=2;var r=g1(),a=x1();Be!==e||de!==t?(Qc=null,Zc=In()+500,yl(e,t)):Rl=Vs(e,t);e:do try{if(Te!==0&&se!==null){t=se;var o=Dn;t:switch(Te){case 1:Te=0,Dn=null,nl(e,t,o,1);break;case 2:case 9:if(Kx(o)){Te=0,Dn=null,ky(t);break}t=function(){Te!==2&&Te!==9||Be!==e||(Te=7),ta(e)},o.then(t,t);break e;case 3:Te=7;break e;case 4:Te=5;break e;case 7:Kx(o)?(Te=0,Dn=null,ky(t)):(Te=0,Dn=null,nl(e,t,o,7));break;case 5:var i=null;switch(se.tag){case 26:i=se.memoizedState;case 5:case 27:var l=se;if(i?X1(i):l.stateNode.complete){Te=0,Dn=null;var s=l.sibling;if(s!==null)se=s;else{var u=l.return;u!==null?(se=u,xd(u)):se=null}break t}}Te=0,Dn=null,nl(e,t,o,5);break;case 6:Te=0,Dn=null,nl(e,t,o,6);break;case 8:Ab(),Je=6;break e;default:throw Error(z(462))}}d6();break}catch(c){b1(e,c)}while(!0);return wa=ci=null,J.H=r,J.A=a,ve=n,se!==null?0:(Be=null,de=0,ld(),Je)}function d6(){for(;se!==null&&!EA();)y1(se)}function y1(e){var t=Iv(e.alternate,e,Ma);e.memoizedProps=e.pendingProps,t===null?xd(e):se=t}function ky(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=cy(n,t,t.pendingProps,t.type,void 0,de);break;case 11:t=cy(n,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:ub(t);var r=t;r===At&&(ae?(Lc(r),r.tag===5&&r.stateNode!=null&&(De=r.stateNode)):(Lc(r),ae=!0));default:Yv(n,t),t=se=G0(t,Ma),t=Iv(n,t,Ma)}e.memoizedProps=e.pendingProps,t===null?xd(e):se=t}function nl(e,t,n,r){wa=ci=null,ub(t),ll=null,_s=0;var a=t.return;try{if(WC(e,a,t,n,de)){Je=1,Gc(e,rr(n,e.current)),se=null;return}}catch(o){if(a!==null)throw se=a,o;Je=1,Gc(e,rr(n,e.current)),se=null;return}t.flags&32768?(ae||r===1?e=!0:Rl||(de&536870912)!==0?e=!1:(to=e=!0,(r===2||r===9||r===3||r===6)&&(r=It.current,r!==null&&r.tag===13&&(r.flags|=16384))),v1(t,e)):xd(t)}function xd(e){var t=e;do{if((t.flags&32768)!==0){v1(t,to);return}e=t.return;var n=n6(t.alternate,t,Ma);if(n!==null){se=n;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);Je===0&&(Je=5)}function v1(e,t){do{var n=r6(e.alternate,e);if(n!==null){n.flags&=32767,se=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=n}while(e!==null);Je=6,se=null}function Sy(e,t,n,r,a,o,i,l,s,u,c,p){e.cancelPendingCommit=null;do yd();while(Ve!==0);if((ve&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===Be&&(se=Be=null,de=0),oi=t,Rr=e,Wr=n,wh=a,p1=r,p6(e,t,n,i,l,s,p)}}function p6(e,t,n,r,a,o,i){var l=t.lanes|t.childLanes;if(vh=l,l|=Zh,$A(e,n,l,r,a,o),dl=null,(n&335544064)===n?(pl=jC(e),r=10262):(pl=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,x6(Rc,function(){return Nh(),null})):(e.callbackNode=null,e.callbackPriority=0),Vc=!1,r=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||r){r=J.T,J.T=null,a=we.p,we.p=2,o=ve,ve|=4;try{a6(e,t,n)}finally{ve=o,we.p=a,J.T=r}}Ve=1,Vc?cl=D6(i,e.containerInfo,pl,kh,Sh,h6,Th,Nh,f6,null,null):(kh(),Sh(),Th())}function f6(e){if(Ve!==0){var t=Rr.onRecoverableError;t(e,{componentStack:null})}}function h6(){Ve===3&&(Ve=0,o1(oi,Rr),Ve=4)}function kh(){if(Ve===1){Ve=0;var e=Rr,t=oi,n=Wr,r=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||r){r=J.T,J.T=null;var a=we.p;we.p=2;var o=ve;ve|=4;try{hs=Kc=!1,r1(t,e,n),n=Mh;var i=L0(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(i!==l&&l&&l.ownerDocument&&_0(l.ownerDocument.documentElement,l)){if(s!==null&&Fh(l)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(c,l.value.length);else{var p=l.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var f=d.getSelection(),h=l.textContent.length,x=Math.min(s.start,h),v=s.end===void 0?x:Math.min(s.end,h);!f.extend&&x>v&&(i=v,v=x,x=i);var g=Ux(l,x),b=Ux(l,v);if(g&&b&&(f.rangeCount!==1||f.anchorNode!==g.node||f.anchorOffset!==g.offset||f.focusNode!==b.node||f.focusOffset!==b.offset)){var m=p.createRange();m.setStart(g.node,g.offset),f.removeAllRanges(),x>v?(f.addRange(m),f.extend(b.node,b.offset)):(m.setEnd(b.node,b.offset),f.addRange(m))}}}}for(p=[],f=l;f=f.parentNode;)f.nodeType===1&&p.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var y=p[l];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Tl=!!Eh,Mh=Eh=null}finally{ve=o,we.p=a,J.T=r}}e.current=t,Ve=2}}function Sh(){if(Ve===2){Ve=0;var e=Rr,t=oi,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=J.T,J.T=null;var r=we.p;we.p=2;var a=ve;ve|=4;try{Pv(e,t.alternate,t)}finally{ve=a,we.p=r,J.T=n}}Ve=3}}function Th(){if(Ve===4||Ve===3){Ve=0;var e=cl;cl=null,MA();var t=Rr,n=oi,r=Wr,a=p1,o=(r&335544064)===r?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?Ve=5:(Ve=0,oi=Rr=null,w1(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(co=null),Yh(r),n=n.stateNode,Yn&&typeof Yn.onCommitFiberRoot=="function")try{Yn.onCommitFiberRoot(qs,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=J.T,o=we.p,we.p=2,J.T=null;try{for(var i=t.onRecoverableError,l=0;l<a.length;l++){var s=a[l];i(s.value,{componentStack:s.stack})}}finally{J.T=n,we.p=o}}if(a=dl,i=pl,pl=null,a!==null&&(dl=null,i===null&&(i=[]),e!==null))for(s=0;s<a.length;s++)n=(0,a[s])(i),n!==void 0&&e.finished.finally(n);(Wr&3)!==0&&yd(),ta(t),o=t.pendingLanes,(r&261930)!==0&&(o&42)!==0?t===wc?Cs++:(Cs=0,wc=t):(Cs=0,wc=null),Js(0,!1)}}function w1(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Qs(t)))}function yd(){return cl!==null&&(cl.skipTransition(),cl=null),kh(),Sh(),Th(),Nh()}function Nh(){if(Ve!==5)return!1;var e=Rr,t=vh;vh=0;var n=Yh(Wr),r=J.T,a=we.p;try{we.p=32>n?32:n,J.T=null,n=wh,wh=null;var o=Rr,i=Wr;if(Ve=0,oi=Rr=null,Wr=0,(ve&6)!==0)throw Error(z(331));var l=ve;if(ve|=4,u1(o.current),i1(o,o.current,i,n),ve=l,Js(0,!1),Yn&&typeof Yn.onPostCommitFiberRoot=="function")try{Yn.onPostCommitFiberRoot(qs,o)}catch{}return!0}finally{we.p=a,J.T=r,w1(e,t)}}function Ty(e,t,n){t=rr(n,t),t=ah(e.stateNode,t,2),e=lo(e,t,2),e!==null&&(Ks(e,2),ta(e))}function Ae(e,t,n){if(e.tag===3)Ty(e,e,n);else for(;t!==null;){if(t.tag===3){Ty(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(co===null||!co.has(r))){e=rr(n,e),n=Dv(2),r=lo(t,n,2),r!==null&&(Hv(n,r,t,e),Ks(r,2),ta(r));break}}t=t.return}}function vf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new l6;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(Nb=!0,a.add(n),e=b6.bind(null,e,t,n),t.then(e,e))}function b6(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Be===e&&(de&n)===n&&((Je===4||Je===3&&(de&62914560)===de&&300>In()-md)&&(ve&2)===0?yl(e,0):Fc|=n,gl===de&&(gl=0)),ta(e)}function k1(e,t){t===0&&(t=p0()),e=ui(e,t),e!==null&&(Ks(e,t),ta(e))}function m6(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),k1(e,n)}function g6(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(z(314))}r!==null&&r.delete(t),k1(e,n)}function x6(e,t){return jh(e,t)}var vl=null,Xi=null,Ah=!1,Wc=!1,wf=!1,ro=0;function ta(e){e!==Xi&&e.next===null&&(Xi===null?vl=Xi=e:Xi=Xi.next=e),Wc=!0,Ah||(Ah=!0,v6())}function Js(e,t){if(!wf&&Wc){wf=!0;do for(var n=!1,r=vl;r!==null;){if(!t)if(e!==0){var a=r.pendingLanes;if(a===0)var o=0;else{var i=r.suspendedLanes,l=r.pingedLanes;o=(1<<31-Gn(42|e)+1)-1,o&=a&~(i&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,Ny(r,o))}else o=de,o=nd(r,r===Be?o:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(o&3)===0||Vs(r,o)||(n=!0,Ny(r,o));r=r.next}while(n);wf=!1}}function y6(){S1()}function S1(){Wc=Ah=!1;var e=0;ro!==0&&M6()&&(e=ro);for(var t=In(),n=null,r=vl;r!==null;){var a=r.next,o=T1(r,t);o===0?(r.next=null,n===null?vl=a:n.next=a,a===null&&(Xi=n)):(n=r,(e!==0||(o&3)!==0)&&(Wc=!0)),r=a}Ve!==0&&Ve!==5||Js(e,!1),ro!==0&&(ro=0)}function T1(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Gn(o),l=1<<i,s=a[i];s===-1?((l&n)===0||(l&r)!==0)&&(a[i]=HA(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}if(t=Be,n=de,n=nd(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Te===2||Te===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Wp(r),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Vs(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Wp(r),Yh(n)){case 2:case 8:n=u0;break;case 32:n=Rc;break;case 268435456:n=c0;break;default:n=Rc}return r=N1.bind(null,e),n=jh(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Wp(r),e.callbackPriority=2,e.callbackNode=null,2}function N1(e,t){if(Ve!==0&&Ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(yd()&&e.callbackNode!==n)return null;var r=de;return r=nd(e,e===Be?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(h1(e,r,t),T1(e,In()),e.callbackNode!=null&&e.callbackNode===n?N1.bind(null,e):null)}function Ny(e,t){if(yd())return null;h1(e,t,!0)}function v6(){B6(function(){(ve&6)!==0?jh(s0,y6):S1()})}function Cb(){if(ro===0){var e=ti;e===0&&(e=Yu,Yu<<=1,(Yu&261888)===0&&(Yu=256)),ro=e}return ro}function Ay(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:uc(e)}function w6(e,t,n,r,a){if(t==="submit"&&n&&n.stateNode===a){var o=Ay((a[Mn]||null).action),i=r.submitter;i&&(t=(t=i[Mn]||null)?Ay(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var l=new ad("action","action",null,r,a);e.push({event:l,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ro!==0){var s=new FormData(a,i);nh(n,{pending:!0,data:s,method:a.method,action:o},null,s)}}else typeof o=="function"&&(l.preventDefault(),s=new FormData(a,i),nh(n,{pending:!0,data:s,method:a.method,action:o},o,s))},currentTarget:a}]})}}for(rc=0;rc<qf.length;rc++)ac=qf[rc],Cy=ac.toLowerCase(),Ey=ac[0].toUpperCase()+ac.slice(1),Br(Cy,"on"+Ey);var ac,Cy,Ey,rc;Br(H0,"onAnimationEnd");Br($0,"onAnimationIteration");Br(U0,"onAnimationStart");Br("dblclick","onDoubleClick");Br("focusin","onFocus");Br("focusout","onBlur");Br(OC,"onTransitionRun");Br(zC,"onTransitionStart");Br(_C,"onTransitionCancel");Br(j0,"onTransitionEnd");hl("onMouseEnter",["mouseout","mouseover"]);hl("onMouseLeave",["mouseout","mouseover"]);hl("onPointerEnter",["pointerout","pointerover"]);hl("onPointerLeave",["pointerout","pointerover"]);li("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));li("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));li("onBeforeInput",["compositionend","keypress","textInput","paste"]);li("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));li("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));li("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),k6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Hs));function A1(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=u;try{o(a)}catch(c){Oc(c)}a.currentTarget=null,o=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,u=l.currentTarget,l=l.listener,s!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=u;try{o(a)}catch(c){Oc(c)}a.currentTarget=null,o=s}}}}function le(e,t){var n=t[kx];n===void 0&&(n=t[kx]=new Set);var r=e+"__bubble";n.has(r)||(C1(t,e,2,!1),n.add(r))}function kf(e,t,n){var r=0;t&&(r|=4),C1(n,e,r,t)}var oc="_reactListening"+Math.random().toString(36).slice(2);function Eb(e){if(!e[oc]){e[oc]=!0,x0.forEach(function(n){n!=="selectionchange"&&(k6.has(n)||kf(n,!1,e),kf(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[oc]||(t[oc]=!0,kf("selectionchange",!1,t))}}function C1(e,t,n,r){switch(P1(t)){case 2:var a=h3;break;case 8:a=b3;break;default:a=Lb}n=a.bind(null,t,n,e),a=void 0,!If||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Sf(e,t,n,r,a){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===a)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===a)return;i=i.return}for(;l!==null;){if(i=qo(l),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){r=o=i;continue e}l=l.parentNode}}r=r.return}A0(function(){var u=o,c=Xh(n),p=[];e:{var d=I0.get(e);if(d!==void 0){var f=ad,h=e;switch(e){case"keypress":if(dc(n)===0)break e;case"keydown":case"keyup":f=sC;break;case"focusin":h="focus",f=af;break;case"focusout":h="blur",f=af;break;case"beforeblur":case"afterblur":f=af;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Rx;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=QA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=fC;break;case H0:case $0:case U0:f=JA;break;case j0:f=bC;break;case"scroll":case"scrollend":f=FA;break;case"wheel":f=gC;break;case"copy":case"cut":case"paste":f=tC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Ox;break;case"submit":f=dC;break;case"toggle":case"beforetoggle":f=yC}var x=(t&4)!==0,v=!x&&(e==="scroll"||e==="scrollend"),g=x?d!==null?d+"Capture":null:d;x=[];for(var b=u,m;b!==null;){var y=b;if(m=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||m===null||g===null||(y=Ms(b,g),y!=null&&x.push($s(b,y,m))),v)break;b=b.return}0<x.length&&(d=new f(d,h,null,n,c),p.push({event:d,listeners:x}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",f&&n!==jf&&(h=n.relatedTarget||n.fromElement)&&(qo(h)||h[Al]))break e;(d||f)&&(h=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,d?(f=n.relatedTarget||n.toElement,d=u,f=f?qo(f):null,f!==null&&(v=Xs(f),x=f.tag,f!==v||x!==5&&x!==27&&x!==6)&&(f=null)):(d=null,f=u),d!==f&&(x=Rx,y="onMouseLeave",g="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(x=Ox,y="onPointerLeave",g="onPointerEnter",b="pointer"),v=d==null?h:ps(d),m=f==null?h:ps(f),h=new x(y,b+"leave",d,n,c),h.target=v,h.relatedTarget=m,y=null,qo(c)===u&&(x=new x(g,b+"enter",f,n,c),x.target=m,x.relatedTarget=v,y=x),v=y,x=d&&f?Ef(d,f,S6):null,d!==null&&My(p,h,d,x,!1),f!==null&&v!==null&&My(p,v,f,x,!0)))}e:{if(d=u?ps(u):window,f=d.nodeName&&d.nodeName.toLowerCase(),f==="select"||f==="input"&&d.type==="file")var w=Dx;else if(Lx(d))if(O0)w=MC;else{w=CC;var k=AC}else f=d.nodeName,!f||f.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&Gh(u.elementType)&&(w=Dx):w=EC;if(w&&(w=w(e,u))){B0(p,w,n,c);break e}k&&k(e,d,u)}switch(k=u?ps(u):window,e){case"focusin":(Lx(k)||k.contentEditable==="true")&&(Qi=k,Gf=u,gs=null);break;case"focusout":gs=Gf=Qi=null;break;case"mousedown":Xf=!0;break;case"contextmenu":case"mouseup":case"dragend":Xf=!1,jx(p,n,c);break;case"selectionchange":if(BC)break;case"keydown":case"keyup":jx(p,n,c)}var T;if(Kh)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Zi?M0(e,n)&&(O="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(O="onCompositionStart");O&&(E0&&n.locale!=="ko"&&(Zi||O!=="onCompositionStart"?O==="onCompositionEnd"&&Zi&&(T=C0()):(Ja=c,qh="value"in Ja?Ja.value:Ja.textContent,Zi=!0)),k=Jc(u,O),0<k.length&&(O=new Bx(O,e,null,n,c),p.push({event:O,listeners:k}),T?O.data=T:(T=R0(n),T!==null&&(O.data=T)))),(T=wC?kC(e,n):SC(e,n))&&(O=Jc(u,"onBeforeInput"),0<O.length&&(k=new Bx("onBeforeInput","beforeinput",null,n,c),p.push({event:k,listeners:O}),k.data=T)),w6(p,e,u,n,c)}A1(p,t)})}function $s(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jc(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||o===null||(a=Ms(e,n),a!=null&&r.unshift($s(e,a,o)),a=Ms(e,t),a!=null&&r.push($s(e,a,o))),e.tag===3)return r;e=e.return}return[]}function S6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function My(e,t,n,r,a){for(var o=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,u=l.stateNode;if(l=l.tag,s!==null&&s===r)break;l!==5&&l!==26&&l!==27||u===null||(s=u,a?(u=Ms(n,o),u!=null&&i.unshift($s(n,u,s))):a||(u=Ms(n,o),u!=null&&i.push($s(n,u,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var T6=/\r\n?/g,N6=/\u0000|\uFFFD/g;function Ry(e){return(typeof e=="string"?e:""+e).replace(T6,`
`).replace(N6,"")}function E1(e,t){return t=Ry(t),Ry(e)===t}function Ne(e,t,n,r,a,o){switch(n){case"children":if(typeof r=="string")t==="body"||t==="textarea"&&r===""||bl(e,r);else if(typeof r=="number"||typeof r=="bigint")t!=="body"&&bl(e,""+r);else return;break;case"className":qu(e,"class",r);break;case"tabIndex":qu(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":qu(e,n,r);break;case"style":N0(e,r,o);return;case"data":if(t!=="object"){qu(e,"data",r);break}case"src":case"href":if(r===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(n);break}r=uc(r),e.setAttribute(n,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Ne(e,t,"name",a.name,a,null),Ne(e,t,"formEncType",a.formEncType,a,null),Ne(e,t,"formMethod",a.formMethod,a,null),Ne(e,t,"formTarget",a.formTarget,a,null)):(Ne(e,t,"encType",a.encType,a,null),Ne(e,t,"method",a.method,a,null),Ne(e,t,"target",a.target,a,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(n);break}r=uc(r),e.setAttribute(n,r);break;case"onClick":r!=null&&(e.onclick=Fr);return;case"onScroll":r!=null&&le("scroll",e);return;case"onScrollEnd":r!=null&&le("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(z(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}n=uc(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,r):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":r===!0?e.setAttribute(n,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,r):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case"popover":le("beforetoggle",e),le("toggle",e),sc(e,"popover",r);break;case"xlinkActuate":xa(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":xa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":xa(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":xa(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":xa(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":xa(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":xa(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":xa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":xa(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":sc(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=VA.get(n)||n,sc(e,n,r);else return}me=!0}function Ch(e,t,n,r,a,o){switch(n){case"style":N0(e,r,o);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(z(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof r=="string")bl(e,r);else if(typeof r=="number"||typeof r=="bigint")bl(e,""+r);else return;break;case"onScroll":r!=null&&le("scroll",e);return;case"onScrollEnd":r!=null&&le("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Fr);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!y0.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),o=n.slice(2,a?n.length-7:void 0),t=e[Mn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,a),typeof r=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}me=!0,n in e?e[n]=r:r===!0?e.setAttribute(n,""):sc(e,n,r)}return}me=!0}function jt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",e),le("load",e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":r=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Ne(e,t,o,i,n,null)}}a&&Ne(e,t,"srcSet",n.srcSet,n,null),r&&Ne(e,t,"src",n.src,n,null);return;case"input":le("invalid",e);var l=o=i=a=null,s=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var c=n[r];if(c!=null)switch(r){case"name":a=c;break;case"type":i=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":o=c;break;case"defaultValue":l=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(z(137,t));break;default:Ne(e,t,r,c,n,null)}}k0(e,o,l,s,u,i,a,!1);return;case"select":le("invalid",e),r=i=o=null;for(a in n)if(n.hasOwnProperty(a)&&(l=n[a],l!=null))switch(a){case"value":o=l;break;case"defaultValue":i=l;break;case"multiple":r=l;default:Ne(e,t,a,l,n,null)}t=o,n=i,e.multiple=!!r,t!=null?al(e,!!r,t,!1):n!=null&&al(e,!!r,n,!0);return;case"textarea":le("invalid",e),o=a=r=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":r=l;break;case"defaultValue":a=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:Ne(e,t,i,l,n,null)}T0(e,r,a,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(r=n[s],r!=null)&&(s==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":Ne(e,t,s,r,n,null));return;case"dialog":le("beforetoggle",e),le("toggle",e),le("cancel",e),le("close",e);break;case"iframe":case"object":le("load",e);break;case"video":case"audio":for(r=0;r<Hs.length;r++)le(Hs[r],e);break;case"image":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"embed":case"source":case"link":le("error",e),le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Ne(e,t,u,r,n,null)}return;default:if(Gh(t)){for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!==void 0&&Ch(e,t,c,r,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null&&Ne(e,t,l,r,n,null))}var A6={};function C6(e,t,n,r){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,o=null,i=null,l=null,s=null,u=null,c=null;for(f in n){var p=n[f];if(n.hasOwnProperty(f)&&p!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=p;default:r.hasOwnProperty(f)||Ne(e,t,f,null,r,p)}}for(var d in r){var f=r[d];if(p=n[d],r.hasOwnProperty(d)&&(f!=null||p!=null))switch(d){case"type":f!==p&&(me=!0),o=f;break;case"name":f!==p&&(me=!0),a=f;break;case"checked":f!==p&&(me=!0),u=f;break;case"defaultChecked":f!==p&&(me=!0),c=f;break;case"value":f!==p&&(me=!0),i=f;break;case"defaultValue":f!==p&&(me=!0),l=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(z(137,t));break;default:f!==p&&Ne(e,t,d,f,r,p)}}Uf(e,i,l,s,u,c,o,a);return;case"select":f=i=l=d=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":f=s;default:r.hasOwnProperty(o)||Ne(e,t,o,null,r,s)}for(a in r)if(o=r[a],s=n[a],r.hasOwnProperty(a)&&(o!=null||s!=null))switch(a){case"value":o!==s&&(me=!0),d=o;break;case"defaultValue":o!==s&&(me=!0),l=o;break;case"multiple":o!==s&&(me=!0),i=o;default:o!==s&&Ne(e,t,a,o,r,s)}t=l,n=i,r=f,d!=null?al(e,!!n,d,!1):!!r!=!!n&&(t!=null?al(e,!!n,t,!0):al(e,!!n,n?[]:"",!1));return;case"textarea":f=d=null;for(l in n)if(a=n[l],n.hasOwnProperty(l)&&a!=null&&!r.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Ne(e,t,l,null,r,a)}for(i in r)if(a=r[i],o=n[i],r.hasOwnProperty(i)&&(a!=null||o!=null))switch(i){case"value":a!==o&&(me=!0),d=a;break;case"defaultValue":a!==o&&(me=!0),f=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(z(91));break;default:a!==o&&Ne(e,t,i,a,r,o)}S0(e,d,f);return;case"option":for(var h in n)d=n[h],n.hasOwnProperty(h)&&d!=null&&!r.hasOwnProperty(h)&&(h==="selected"?e.selected=!1:Ne(e,t,h,null,r,d));for(s in r)d=r[s],f=n[s],r.hasOwnProperty(s)&&d!==f&&(d!=null||f!=null)&&(s==="selected"?(d!==f&&(me=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol"):Ne(e,t,s,d,r,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)d=n[x],n.hasOwnProperty(x)&&d!=null&&!r.hasOwnProperty(x)&&Ne(e,t,x,null,r,d);for(u in r)if(d=r[u],f=n[u],r.hasOwnProperty(u)&&d!==f&&(d!=null||f!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(z(137,t));break;default:Ne(e,t,u,d,r,f)}return;default:if(Gh(t)){for(var v in n)d=n[v],n.hasOwnProperty(v)&&d!==void 0&&!r.hasOwnProperty(v)&&Ch(e,t,v,void 0,r,d);for(c in r)d=r[c],f=n[c],!r.hasOwnProperty(c)||d===f||d===void 0&&f===void 0||Ch(e,t,c,d,r,f);return}}for(var g in n)d=n[g],n.hasOwnProperty(g)&&d!=null&&!r.hasOwnProperty(g)&&Ne(e,t,g,null,r,d);for(p in r)d=r[p],f=n[p],!r.hasOwnProperty(p)||d===f||d==null&&f==null||Ne(e,t,p,d,r,f)}function By(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function E6(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),r=0;r<n.length;r++){var a=n[r],o=a.transferSize,i=a.initiatorType,l=a.duration;if(o&&l&&By(i)){for(i=0,l=a.responseEnd,r+=1;r<n.length;r++){var s=n[r],u=s.startTime;if(u>l)break;var c=s.transferSize,p=s.initiatorType;c&&By(p)&&(s=s.responseEnd,i+=c*(s<l?1:(l-u)/(s-u)))}if(--r,t+=8*(o+i)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Eh=null,Mh=null;function Us(e){return e.nodeType===9?e:e.ownerDocument}function Oy(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function M1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function R1(e,t,n,r){return n=Us(n).createElement(e),n[Dt]=r,n[Mn]=t,jt(n,e,t),Nt(n),n}function Rh(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Tf=null;function M6(){var e=window.event;return e&&e.type==="popstate"?e===Tf?!1:(Tf=e,!0):(Tf=null,!1)}var Mb=typeof setTimeout=="function"?setTimeout:void 0,R6=typeof clearTimeout=="function"?clearTimeout:void 0,zy=typeof Promise=="function"?Promise:void 0,_y=typeof requestAnimationFrame=="function"?requestAnimationFrame:Mb,B6=typeof queueMicrotask=="function"?queueMicrotask:typeof zy<"u"?function(e){return zy.resolve(null).then(e).catch(O6)}:Mb;function O6(e){setTimeout(function(){throw e})}function wo(e){return e==="head"}function Ly(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(r===0){e.removeChild(a),Nl(t);return}r--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")r++;else if(n==="html")Af(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Af(n);for(var o=n.firstChild;o;){var i=o.nextSibling,l=o.nodeName;o[Fs]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&Af(e.ownerDocument.body);n=a}while(n);Nl(t)}function Dy(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=r}while(n)}function B1(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var r=1;else for(var a=r=0;a<t.length;a++){var o=t[a];0<o.width&&0<o.height&&r++}r===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function O1(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function z1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Bh(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return z1(t,n,e)}function z6(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return z1(t,n,e)}function _6(e){return e.documentElement.clientHeight}function L6(e){this.addEventListener("load",e),this.addEventListener("error",e)}function D6(e,t,n,r,a,o,i,l,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var d=u.defaultView,f=d.navigation&&d.navigation.transition,h=u.fonts.status;r();var x=[];if(h==="loaded"&&(_6(u),u.fonts.status==="loading"&&x.push(u.fonts.ready)),h=x.length,e!==null)for(var v=e.suspenseyImages,g=0,b=0;b<v.length;b++){var m=v[b];if(!m.complete){var y=m.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<d.innerHeight&&y.left<d.innerWidth){if(g+=q1(m),g>Tc){x.length=h;break}m=new Promise(L6.bind(m)),x.push(m)}}}if(0<x.length)return d=Promise.race([Promise.all(x),new Promise(function(w){return setTimeout(w,500)})]).then(a,a),(f?Promise.allSettled([f.finished,d]):d).then(o,o);if(a(),f)return f.finished.then(o,o);o()},types:n});u.__reactViewTransition=c;var p=[];return c.ready.then(function(){for(var d=u.documentElement.getAnimations({subtree:!0}),f=0;f<d.length;f++){var h=d[f],x=h.effect,v=x.pseudoElement;if(v!=null&&v.startsWith("::view-transition")){p.push(h),h=x.getKeyframes();for(var g=v=void 0,b=!0,m=0;m<h.length;m++){var y=h[m],w=y.width;if(v===void 0)v=w;else if(v!==w){b=!1;break}if(w=y.height,g===void 0)g=w;else if(g!==w){b=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}b&&v!==void 0&&g!==void 0&&(x.setKeyframes(h),b=getComputedStyle(x.target,x.pseudoElement),b.width!==v||b.height!==g)&&(b=h[0],b.width=v,b.height=g,b=h[h.length-1],b.width=v,b.height=g,x.setKeyframes(h))}}i()},function(d){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&s(d)}finally{r(),a(),i()}}),c.finished.finally(function(){for(var d=0;d<p.length;d++)p[d].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),l()}),c}catch{return r(),a(),i(),null}}function Vo(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Vo.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Oe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Vo.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],a=0;a<n.length;a++){var o=n[a].effect;o!==null&&o.target===e&&o.pseudoElement===t&&r.push(n[a])}return r};Vo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function _1(e){return{name:e,group:new Vo("group",e),imagePair:new Vo("image-pair",e),old:new Vo("old",e),new:new Vo("new",e)}}function Vn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Vn.prototype.addEventListener=function(e,t,n){var r=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(L1(o,e,t,n)===-1){var i=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),r!==null&&(a=i.removeEventListener.bind(i,e,t,n),r.addEventListener("abort",a,{once:!0}),a=r.removeEventListener.bind(r,"abort",a)),r=wl(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:a}),En(this._fragmentFiber.child,!1,H6,e,l,r)}this._eventListeners=o}};function H6(e,t,n,r){return mt(e).addEventListener(t,n,r),!1}Vn.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=L1(r,e,t,n),t!==-1)){var a=r[t];n=a.attachedListener;var o=a.cleanup;a=wl(a.optionsOrUseCapture),En(this._fragmentFiber.child,!1,$6,e,n,a),r.splice(t,1),o!==null&&o()}};function $6(e,t,n,r){return mt(e).removeEventListener(t,n,r),!1}function wl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Hy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function L1(e,t,n,r){if(e.length===0)return-1;r=Hy(r);for(var a=0;a<e.length;a++){var o=e[a];if(o.type===t&&o.listener===n&&Hy(o.optionsOrUseCapture)===r)return a}return-1}Vn.prototype.dispatchEvent=function(e){var t=ii(this._fragmentFiber);if(t===null)return!0;t=mt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var o=n[a];r.addEventListener(o.type,o.attachedListener,wl(o.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(a=0;a<n.length;a++)o=n[a],r.removeEventListener(o.type,o.attachedListener,wl(o.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)};Vn.prototype.focus=function(e){En(this._fragmentFiber.child,!0,D1,e,void 0,void 0)};function D1(e,t){return e.tag===6?!1:(e=mt(e),Q6(e,t))}Vn.prototype.focusLast=function(e){var t=[];En(this._fragmentFiber.child,!0,Rb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!D1(t[n],e);n--);};function Rb(e,t){return t.push(e),!1}Vn.prototype.blur=function(){var e=ii(this._fragmentFiber);e!==null&&(e=mt(e),e=Us(e).activeElement,e!==null&&En(this._fragmentFiber.child,!1,U6,e,void 0,void 0))};function U6(e,t){return e.tag===6?!1:(e=mt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Vn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),En(this._fragmentFiber.child,!1,j6,e,void 0,void 0)};function j6(e,t){return e.tag===6||(e=mt(e),t.observe(e)),!1}Vn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),En(this._fragmentFiber.child,!1,I6,e,void 0,void 0);for(var n=t=0;n<Mr.length;n++){var r=Mr[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Mr[t++]=r}Mr.length=t}};function I6(e,t){return e.tag===6||(e=mt(e),t.unobserve(e)),!1}var Mr=[],Nf=!1;function Y6(e,t,n){Mr.push({fragmentInstance:e,observer:t,instance:n}),Nf||(Nf=!0,P6(function(){Nf=!1;var r=Mr;Mr=[];for(var a=0;a<r.length;a++){var o=r[a];o.observer.unobserve(o.instance)}}))}Vn.prototype.getClientRects=function(){var e=[];return En(this._fragmentFiber.child,!1,G6,e,void 0,void 0),e};function G6(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=mt(e),t.push.apply(t,e.getClientRects());return!1}Vn.prototype.getRootNode=function(e){var t=ii(this._fragmentFiber);return t===null?this:mt(t).getRootNode(e)};Vn.prototype.compareDocumentPosition=function(e){var t=ii(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];En(this._fragmentFiber.child,!1,Rb,n,void 0,void 0);var r=mt(t);if(n.length===0){if(n=r,mx(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=r=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=a0(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=mt(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=mt(n[0]),a=mt(n[n.length-1]);var o=mx(this._fragmentFiber)?t.parentElement:r;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),l=a.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=r&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||o&&a===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!o&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||X6(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function X6(e,t,n,r,a){var o=qo(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=a.ownerDocument,a===o||a===o.documentElement||a===o.body;e:{for(o=t,t=ii(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=Ef(n,o,gx),t===null?t=!1:(En(t,!0,vA,o,n),o=qi,qi=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===r)&&(t=Ef(r,o,gx),t===null?t=!1:(En(t,!0,wA,o,r),o=qi,Cf=qi=null,t=o!==null)),t):!1}function $y(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Vn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];En(this._fragmentFiber.child,!1,Rb,t,void 0,void 0);var n=e!==!1;if(t.length===0){var r=a0(this._fragmentFiber);if(r=n?r[1]||r[0]||ii(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=mt(r),$y(e,n);return}if(r=mt(r),r.nodeType!==9){if(r.nodeType===11){n="host"in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=mt(a),$y(a,n)):mt(a).scrollIntoView(e),r+=n?-1:1}};function q6(e,t){return e=mt(e),H1(e,t),!1}function H1(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function $1(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];e.addEventListener(a.type,a.attachedListener,wl(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,l=0;l<Mr.length;l++){var s=Mr[l];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(Mr[i++]=s)}Mr.length=i,o.observe(e)}),H1(e,t))}function V6(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];e.removeEventListener(a.type,a.attachedListener,wl(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?Y6(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Oh(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Oh(n),rd(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function K6(e,t,n,r){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Fs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=or(e.nextSibling),e===null)break}return null}function F6(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=or(e.nextSibling),e===null))return null;return e}function U1(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=or(e.nextSibling),e===null))return null;return e}function zh(e){return e.data==="$?"||e.data==="$~"}function Bb(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Z6(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var r=function(){t(),n.removeEventListener("DOMContentLoaded",r)};n.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function or(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var _h=null;function Uy(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return or(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function jy(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Q6(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return r}function P6(e){_y(function(){_y(function(t){return e(t)})})}function j1(e,t,n){switch(t=Us(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function I1(e,t,n){for(var r in n){var a=n[r];n.hasOwnProperty(r)&&a!=null&&Ne(e,t,r,null,A6,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Fr&&(e.onclick=null),rd(e)}function Af(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);rd(e)}var ir=new Map,Iy=new Set;function js(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Oa=we.d;we.d={f:W6,r:J6,D:e3,C:t3,L:n3,m:r3,X:o3,S:a3,M:i3};function W6(){var e=Oa.f(),t=gd();return e||t}function J6(e){var t=Cl(e);t!==null&&t.tag===5&&t.type==="form"?Nv(t):Oa.r(e)}var Bl=typeof document>"u"?null:document;function Y1(e,t,n){var r=Bl;if(r&&typeof t=="string"&&t){var a=nr(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Iy.has(a)||(Iy.add(a),e={rel:e,crossOrigin:n,href:t},r.querySelector(a)===null&&(t=r.createElement("link"),jt(t,"link",e),Nt(t),r.head.appendChild(t)))}}function e3(e){Oa.D(e),Y1("dns-prefetch",e,null)}function t3(e,t){Oa.C(e,t),Y1("preconnect",e,t)}function n3(e,t,n){Oa.L(e,t,n);var r=Bl;if(r&&e&&t){var a='link[rel="preload"][as="'+nr(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+nr(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+nr(n.imageSizes)+'"]')):a+='[href="'+nr(e)+'"]';var o=a;switch(t){case"style":o=kl(e);break;case"script":o=Ol(e)}if(!(ir.has(o)||(e=Oe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ir.set(o,e),r.querySelector(a)!==null||t==="style"&&r.querySelector(eu(o))||t==="script"&&r.querySelector(tu(o))))){var i=r.createElement("link");jt(i,"link",e),t==="style"&&(i[Bc]=!0,i.onload=i.onerror=function(){g0(i)}),Nt(i),r.head.appendChild(i)}}}function r3(e,t){Oa.m(e,t);var n=Bl;if(n&&e){var r=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+nr(r)+'"][href="'+nr(e)+'"]',o=a;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Ol(e)}if(!ir.has(o)&&(e=Oe({rel:"modulepreload",href:e},t),ir.set(o,e),n.querySelector(a)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(tu(o)))return}r=n.createElement("link"),jt(r,"link",e),Nt(r),n.head.appendChild(r)}}}function a3(e,t,n){Oa.S(e,t,n);var r=Bl;if(r&&e){var a=rl(r).hoistableStyles,o=kl(e);t=t||"default";var i=a.get(o);if(!i){var l={loading:0,preload:null};if(i=r.querySelector(eu(o)))l.loading=5;else{e=Oe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ir.get(o))&&Ob(e,n);var s=i=r.createElement("link");Nt(s),jt(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,kc(i,t,r)}i={type:"stylesheet",instance:i,count:1,state:l},a.set(o,i)}}}function o3(e,t){Oa.X(e,t);var n=Bl;if(n&&e){var r=rl(n).hoistableScripts,a=Ol(e),o=r.get(a);o||(o=n.querySelector(tu(a)),o||(e=Oe({src:e,async:!0},t),(t=ir.get(a))&&zb(e,t),o=n.createElement("script"),Nt(o),jt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}function i3(e,t){Oa.M(e,t);var n=Bl;if(n&&e){var r=rl(n).hoistableScripts,a=Ol(e),o=r.get(a);o||(o=n.querySelector(tu(a)),o||(e=Oe({src:e,async:!0,type:"module"},t),(t=ir.get(a))&&zb(e,t),o=n.createElement("script"),Nt(o),jt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}function Yy(e,t,n,r){var a=(a=ao.current)?js(a):null;if(!a)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=kl(n.href),t=rl(a).hoistableStyles,r=t.get(n),r||(r={type:"style",instance:null,count:0,state:null},t.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=kl(n.href);var o=rl(a).hoistableStyles,i=o.get(e);if(i||(a=a.ownerDocument||a,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=a.querySelector(eu(e)))?o._p||(i.instance=o,i.state.loading=5):(o=ir.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ir.set(e,o)),l3(a,e,o,i.state))),t&&r===null)throw Error(z(528,""));return i}if(t&&r!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ol(n),t=rl(a).hoistableScripts,r=t.get(n),r||(r={type:"script",instance:null,count:0,state:null},t.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function kl(e){return'href="'+nr(e)+'"'}function eu(e){return'link[rel="stylesheet"]['+e+"]"}function G1(e){return Oe({},e,{"data-precedence":e.precedence,precedence:null})}function l3(e,t,n,r){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Bc]!==!0){r.loading=1;return}}else t=e.createElement("link"),t[Bc]=!0,t.onload=t.onerror=g0.bind(null,t),jt(t,"link",n),Nt(t),e.head.appendChild(t);r.preload=t,t.addEventListener("load",function(){return r.loading|=1}),t.addEventListener("error",function(){return r.loading|=2})}function Ol(e){return'[src="'+nr(e)+'"]'}function tu(e){return"script[async]"+e}function Gy(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var r=e.querySelector('style[data-href~="'+nr(n.href)+'"]');if(r)return t.instance=r,Nt(r),r;var a=Oe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Nt(r),jt(r,"style",a),kc(r,n.precedence,e),t.instance=r;case"stylesheet":a=kl(n.href);var o=e.querySelector(eu(a));if(o)return t.state.loading|=4,t.instance=o,Nt(o),o;r=G1(n),(a=ir.get(a))&&Ob(r,a),o=(e.ownerDocument||e).createElement("link"),Nt(o);var i=o;return i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),jt(o,"link",r),t.state.loading|=4,kc(o,n.precedence,e),t.instance=o;case"script":return o=Ol(n.src),(a=e.querySelector(tu(o)))?(t.instance=a,Nt(a),a):(r=n,(a=ir.get(o))&&(r=Oe({},n),zb(r,a)),e=e.ownerDocument||e,a=e.createElement("script"),Nt(a),jt(a,"link",r),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(r=t.instance,t.state.loading|=4,kc(r,n.precedence,e));return t.instance}function kc(e,t,n){for(var r=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=r.length?r[r.length-1]:null,o=a,i=0;i<r.length;i++){var l=r[i];if(l.dataset.precedence===t)o=l;else if(o!==a)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Ob(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function zb(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Sc=null;function Xy(e,t,n){if(Sc===null){var r=new Map,a=Sc=new Map;a.set(n,r)}else a=Sc,r=a.get(n),r||(r=new Map,a.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var o=n[a];if(!(o[Fs]||o[Dt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var l=r.get(i);l?l.push(o):r.set(i,[o])}}return r}function Lh(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function s3(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function qy(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function X1(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function q1(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Vy(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=q1(t),e.suspenseyImages.push(t)),e=d3.bind(e),t.decode().then(e,e))}function u3(e,t,n,r){if(n.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=kl(r.href),o=t.querySelector(eu(a));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Is.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,Nt(o);return}o=t.ownerDocument||t,r=G1(r),(a=ir.get(a))&&Ob(r,a),o=o.createElement("link"),Nt(o);var i=o;i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),jt(o,"link",r),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Is.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Tc=0;function c3(e,t){return e.stylesheets&&e.count===0&&Nc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Nc(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Tc===0&&(Tc=62500*E6());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Nc(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Tc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(a)}}:null}function V1(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Nc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Is(){this.count--,V1(this)}function d3(){this.imgCount--,V1(this)}var ed=null;function Nc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ed=new Map,t.forEach(p3,e),ed=null,Is.call(e))}function p3(e,t){if(!(t.state.loading&4)){var n=ed.get(e);if(n)var r=n.get(null);else{n=new Map,ed.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<a.length;o++){var i=a[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),r=i)}r&&n.set(null,r)}a=t.instance,i=a.getAttribute("data-precedence"),o=n.get(i)||r,o===r&&n.set(null,a),n.set(i,a),this.count++,r=Is.bind(this),a.addEventListener("load",r),a.addEventListener("error",r),o?o.parentNode.insertBefore(a,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Sl={$$typeof:Kr,Provider:null,Consumer:null,_currentValue:Ko,_currentValue2:Ko,_threadCount:0};function f3(e,t,n,r,a,o,i,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Jp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jp(0),this.hiddenUpdates=Jp(null),this.identifierPrefix=r,this.onUncaughtError=a,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function K1(e,t,n,r,a,o,i,l,s,u,c,p){return e=new f3(e,t,n,i,s,u,c,p,l),t=1,o===!0&&(t|=24),o=An(3,null,null,t),e.current=o,o.stateNode=e,t=Jh(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:r,isDehydrated:n,cache:t},nb(o),e}function F1(e){return e?(e=Ji,e):Ji}function Z1(e,t,n,r,a,o){a=F1(a),r.context===null?r.context=a:r.pendingContext=a,r=io(t),r.payload={element:n},o=o===void 0?null:o,o!==null&&(r.callback=o),n=lo(e,r,t),n!==null&&(Cn(n,e,t),ys(n,e,t))}function Ky(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function _b(e,t){Ky(e,t),(e=e.alternate)&&Ky(e,t)}function Q1(e){if(e.tag===13||e.tag===31){var t=ui(e,67108864);t!==null&&Cn(t,e,67108864),_b(e,67108864)}}function Fy(e){if(e.tag===13||e.tag===31){var t=Xn();t=Ih(t);var n=ui(e,t);n!==null&&Cn(n,e,t),_b(e,t)}}var Tl=!0;function h3(e,t,n,r){var a=J.T;J.T=null;var o=we.p;try{we.p=2,Lb(e,t,n,r)}finally{we.p=o,J.T=a}}function b3(e,t,n,r){var a=J.T;J.T=null;var o=we.p;try{we.p=8,Lb(e,t,n,r)}finally{we.p=o,J.T=a}}function Lb(e,t,n,r){if(Tl){var a=Dh(r);if(a===null)Sf(e,t,r,td,n),Zy(e,r);else if(g3(a,e,t,n,r))r.stopPropagation();else if(Zy(e,r),t&4&&-1<m3.indexOf(e)){for(;a!==null;){var o=Cl(a);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=Yo(o.pendingLanes);if(i!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;i;){var s=1<<31-Gn(i);l.entanglements[1]|=s,i&=~s}ta(o),(ve&6)===0&&(Zc=In()+500,Js(0,!1))}}break;case 31:case 13:l=ui(o,2),l!==null&&Cn(l,o,2),gd(),_b(o,2)}if(o=Dh(r),o===null&&Sf(e,t,r,td,n),o===a)break;a=o}a!==null&&r.stopPropagation()}else Sf(e,t,r,null,n)}}function Dh(e){return e=Xh(e),Db(e)}var td=null;function Db(e){if(td=null,e=qo(e),e!==null){var t=Xs(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=t0(t),e!==null)return e;e=null}else if(n===31){if(e=n0(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return td=e,null}function P1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(RA()){case s0:return 2;case u0:return 8;case Rc:case BA:return 32;case c0:return 268435456;default:return 32}default:return 32}}var Hh=!1,po=null,fo=null,ho=null,Ys=new Map,Gs=new Map,Pa=[],m3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Zy(e,t){switch(e){case"focusin":case"focusout":po=null;break;case"dragenter":case"dragleave":fo=null;break;case"mouseover":case"mouseout":ho=null;break;case"pointerover":case"pointerout":Ys.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Gs.delete(t.pointerId)}}function ss(e,t,n,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},t!==null&&(t=Cl(t),t!==null&&Q1(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function g3(e,t,n,r,a){switch(t){case"focusin":return po=ss(po,e,t,n,r,a),!0;case"dragenter":return fo=ss(fo,e,t,n,r,a),!0;case"mouseover":return ho=ss(ho,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return Ys.set(o,ss(Ys.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,Gs.set(o,ss(Gs.get(o)||null,e,t,n,r,a)),!0}return!1}function W1(e){var t=qo(e.target);if(t!==null){var n=Xs(t);if(n!==null){if(t=n.tag,t===13){if(t=t0(n),t!==null){e.blockedOn=t,wx(e.priority,function(){Fy(n)});return}}else if(t===31){if(t=n0(n),t!==null){e.blockedOn=t,wx(e.priority,function(){Fy(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ac(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Dh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);jf=r,n.target.dispatchEvent(r),jf=null}else return t=Cl(n),t!==null&&Q1(t),e.blockedOn=n,!1;t.shift()}return!0}function Qy(e,t,n){Ac(e)&&n.delete(t)}function x3(){Hh=!1,po!==null&&Ac(po)&&(po=null),fo!==null&&Ac(fo)&&(fo=null),ho!==null&&Ac(ho)&&(ho=null),Ys.forEach(Qy),Gs.forEach(Qy)}function ic(e,t){e.blockedOn===t&&(e.blockedOn=null,Hh||(Hh=!0,gt.unstable_scheduleCallback(gt.unstable_NormalPriority,x3)))}var lc=null;function Py(e){lc!==e&&(lc=e,gt.unstable_scheduleCallback(gt.unstable_NormalPriority,function(){lc===e&&(lc=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],a=e[t+2];if(typeof r!="function"){if(Db(r||n)===null)continue;break}var o=Cl(n);o!==null&&(e.splice(t,3),t-=3,nh(o,{pending:!0,data:a,method:n.method,action:r},r,a))}}))}function Nl(e){function t(s){return ic(s,e)}po!==null&&ic(po,e),fo!==null&&ic(fo,e),ho!==null&&ic(ho,e),Ys.forEach(t),Gs.forEach(t);for(var n=0;n<Pa.length;n++){var r=Pa[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Pa.length&&(n=Pa[0],n.blockedOn===null);)W1(n),n.blockedOn===null&&Pa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var a=n[r],o=n[r+1],i=a[Mn]||null;if(typeof o=="function")i||Py(n);else if(i){var l=null;if(o&&o.hasAttribute("formAction")){if(a=o,i=o[Mn]||null)l=i.formAction;else if(Db(a)!==null)continue}else l=i.action;typeof l=="function"?n[r+1]=l:(n.splice(r,3),r-=3),Py(n)}}}function J1(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return a=i})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Hb(e){this._internalRoot=e}vd.prototype.render=Hb.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,r=Xn();Z1(n,r,e,t,null,null)};vd.prototype.unmount=Hb.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Z1(e.current,2,null,e,null,null),gd(),t[Al]=null}};function vd(e){this._internalRoot=e}vd.prototype.unstable_scheduleHydration=function(e){if(e){var t=m0();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Pa.length&&t!==0&&t<Pa[n].priority;n++);Pa.splice(n,0,e),n===0&&W1(e)}};var Wy=Jy.version;if(Wy!=="19.3.1")throw Error(z(527,Wy,"19.3.1"));we.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=yA(t),e=e!==null?r0(e):null,e=e===null?null:e.stateNode,e};var y3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:J,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(us=__REACT_DEVTOOLS_GLOBAL_HOOK__,!us.isDisabled&&us.supportsFiber))try{qs=us.inject(y3),Yn=us}catch{}var us;wd.createRoot=function(e,t){if(!e0(e))throw Error(z(299));var n=!1,r="",a=zv,o=_v,i=Lv;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=K1(e,1,!1,null,null,n,r,null,a,o,i,J1),e[Al]=t.current,Eb(e),new Hb(t)};wd.hydrateRoot=function(e,t,n){if(!e0(e))throw Error(z(299));var r=!1,a="",o=zv,i=_v,l=Lv,s=null;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=K1(e,1,!0,t,n??null,r,a,s,o,i,l,J1),t.context=F1(null),n=t.current,r=Xn(),r=Ih(r),a=io(r),a.callback=null,lo(n,a,r),n=r,t.current.lanes=n,Ks(t,n),ta(t),e[Al]=t.current,Eb(e),new vd(t)};wd.version="19.3.1"});var rw=jr((eL,nw)=>{"use strict";function tw(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(tw)}catch(e){console.error(e)}}tw(),nw.exports=ew()});var Jw=jr(kd=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p5=Symbol.for("react.transitional.element"),f5=Symbol.for("react.fragment");function Ww(e,t,n){var r=null;if(n!==void 0&&(r=""+n),t.key!==void 0&&(r=""+t.key),"key"in t){n={};for(var a in t)a!=="key"&&(n[a]=t[a])}else n=t;return t=n.ref,{$$typeof:p5,type:e,key:r,ref:t!==void 0?t:null,props:n}}kd.Fragment=f5;kd.jsx=Ww;kd.jsxs=Ww});var N=jr((DD,ek)=>{"use strict";ek.exports=Jw()});var _g=S(j(),1),Y4=S(rw(),1);var aw=`/* Hermes GenUI: every class starts with hb- so nothing leaks into the app.
   Colours come from Hermes's own theme variables, so blocks follow the active theme (built in or installed) and light
   and dark mode. A theme only gives Hermes a few seed colours; Hermes mixes them into its --ui-* variables, and its own
   buttons, lines and cards use those. Blocks read the same variables, so they match any theme without knowing its
   name. Each one keeps a fallback, for older hosts and pages drawn outside Hermes. */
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
  /* A board stops at a comfortable reading width on a wide screen. */
  max-width: 1100px;
  color: var(--hb-ink);
  font-family: var(--dt-font-sans, inherit);
  font-size: 14px;
  line-height: 1.45;
}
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
  font-size: 12px;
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
  font-size: 12px;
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
  font-size: 11.5px;
  color: var(--hb-muted);
}
.hb-provenance-dot { opacity: 0.7; }
.hb-provenance-badge {
  padding: 0 7px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 999px;
  font-size: 10.5px;
  color: var(--hb-ink-2);
}
.hb-provenance-badge[data-live="live"] {
  color: var(--hb-good);
  border-color: color-mix(in srgb, var(--hb-good) 45%, transparent);
}
`;var ow=`/* Pieces several blocks share: cards, chips, pill buttons and the motion they use. */
/* A block that threw while drawing: a quiet one-line note in its place (core/Blocks.tsx). */
.hb-block-failed {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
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
  font-size: 16px;
  line-height: 22px;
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
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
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
  font-size: 13.5px;
  font-weight: 600;
  line-height: 18px;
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
`;var iw=`/* The block tag's own states */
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
  font-size: 13px;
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
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.hb-live-line { display: inline-flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.hb-live-mark { color: var(--ui-success, #1a7f37); }
.hb-live-version { font-weight: 600; color: var(--foreground, #1f2328); }
.hb-live-addr {
  font-family: ui-monospace, monospace;
  font-size: 11px;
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
  font-size: 12px;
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
  font-size: 13px;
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
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}
.hb-export-menu > button:hover, .hb-export-menu > button:focus-visible {
  background: color-mix(in srgb, var(--foreground, #1f2328) 7%, transparent);
}
.hb-export-failed {
  padding: 4px 10px 6px;
  color: var(--ui-text-tertiary, #6b7280);
  font-size: 12px;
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
  font-size: 12px;
  white-space: normal;
  overflow-wrap: anywhere;
}
/* Where a tap went when it did not reach the chat (host/spoken.tsx): one quiet line under the board. */
.hb-send-note { margin: 6px 2px 0; font-size: 12.5px; color: var(--hb-ink-2); }
`;var lw=`/* Small pieces: heading, text, divider, badge, link, image, bar */
.hb-heading { font-size: 16px; line-height: 22px; font-weight: 700; letter-spacing: -0.01em; margin-top: 4px; }
.hb-text { color: var(--hb-ink-2); }
.hb-text strong { color: var(--hb-ink); font-weight: 650; }
.hb-divider { height: 1px; background: var(--hb-line); margin: 2px 0; }

.hb-badge { display: flex; align-items: center; }
.hb-link a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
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
.hb-image figcaption { padding: 0 4px; font-size: 12px; line-height: 16px; color: var(--hb-muted); }
.hb-bar { display: flex; flex-direction: column; justify-content: center; gap: 6px; padding: 11px 14px; }
.hb-bar-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; font-size: 13px; }
.hb-bar-label { flex: 1 0 auto; font-weight: 600; color: var(--hb-ink-2); }
.hb-bar-amount { color: var(--hb-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-bar-track { height: 8px; border-radius: 999px; background: var(--hb-accent-soft); overflow: hidden; }
.hb-bar-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-accent); }
.hb-bar-fill { transform-origin: left; animation: hb-grow 0.9s var(--hb-ease-out); }
@media (prefers-reduced-motion: reduce) {
  .hb-bar-fill { animation: none; }
}
`;var sw=`.hb-source { font-size: 11.5px; color: var(--hb-muted); }
.hb-source a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
.hb-source-list { display: flex; flex-direction: column; gap: 5px; }
.hb-source-head { color: var(--hb-ink-2); font-weight: 600; }
.hb-source-rows { display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 0; list-style: none; }
.hb-source-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: 5px; min-width: 0; }
.hb-source-n { color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-source-kind {
  padding: 1px 6px; border-radius: 999px; font-size: 10px; line-height: 15px;
  background: var(--hb-well); color: var(--hb-ink-2);
}
.hb-source-kind-web { background: var(--hb-accent-soft); color: var(--hb-accent-ink); }
.hb-source-kind-tool { color: var(--hb-good); }
.hb-source-kind-derived { color: var(--hb-warn); }
.hb-source-accessed { color: var(--hb-muted); }
.hb-source-note { flex-basis: 100%; padding-left: 16px; color: var(--hb-ink-2); }
`;var uw=`.hb-callout strong { color: var(--hb-ink); font-weight: 650; }
.hb-callout {
  display: flex;
  gap: 10px;
  padding: 11px 14px;
  border-radius: 14px;
  font-size: 13.5px;
  line-height: 19px;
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
`;var cw=`/* Headline numbers */
/* Cards keep a readable width (130-200px) instead of stretching across a wide chat. */
.hb-kpis {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 200px));
  gap: 8px;
}
.hb-kpi { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 10px 12px; }
.hb-kpi-label { font-size: 12px; font-weight: 500; color: var(--hb-muted); }
.hb-kpi-value {
  font-size: 22px;
  line-height: 1.2;
  font-weight: 650;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.hb-kpi-value-text { font-size: 15px; font-weight: 700; }
/* A value nobody measured: the words in the quiet text colour, so the card doesn't read as a figure. */
.hb-kpi-value-empty { font-size: 15px; font-weight: 600; color: var(--hb-muted); }
.hb-kpi-change { font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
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
`;var dw=`/* Cards: a compact wall of project cards. One border, one radius, one padding per card \u2014 no nested panels. A 2-up grid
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
  font-size: 11px;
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
.hb-card-wide .hb-card-title { font-size: 17px; line-height: 22px; }

.hb-card-head { display: flex; align-items: flex-start; gap: 10px; }
.hb-card-titles { min-width: 0; flex: 1; }
:where(.hb-cards > .hb-card) .hb-card-title { margin: 0; font-size: 15.5px; line-height: 20px; font-weight: 650; letter-spacing: -0.01em; }

.hb-card-chip {
  flex: none;
  align-self: flex-start;
  padding: 2px 10px;
  border: 1px solid currentColor;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
  letter-spacing: 0.02em;
  text-transform: capitalize;
}

/* The status chip is the card's headline word (12px, bold, tone-coloured); the tags beside it are the small print. Up to three tiny tags: muted and unchanging, never the colour of \`needs\`. They truncate
   instead of wrapping, and the row does not exist at all when a card has none. */
.hb-card-tags { display: flex; flex: none; gap: 4px; margin: 0; padding: 0; list-style: none; max-width: 45%; }
.hb-card-tag {
  min-width: 0;
  padding: 1px 6px;
  border: 1px solid var(--hb-line);
  border-radius: 999px;
  background: var(--hb-well);
  color: var(--hb-muted);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hb-card-band { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
.hb-card-ring-wrap { flex: 0 0 auto; min-width: 64px; max-width: 100%; display: flex; flex-direction: column; align-items: center; }
.hb-card-ring { flex: none; }
.hb-card-ring-caption { margin: 0; text-align: center; white-space: normal; overflow-wrap: break-word; word-break: keep-all; max-width: 100%; hyphens: none; font-size: 11px; line-height: 14px; font-weight: 600; color: var(--hb-ink-2); }
/* The stage word is ONE caption line under the ring (11px, whole). It may be as wide as the card's content; only a label
   with spaces may wrap, and only at the spaces. Never truncated, abbreviated, ellipsised or broken inside a word. */
.hb-card-ring-wrap-sm { min-width: 52px; margin-right: 12px; /* the 12px the small ring gives up stay as margin */ }

.hb-card-metrics { flex: 1 1 120px; min-width: 0; margin: 0; display: flex; flex-direction: column; gap: 3px; }
.hb-card-metric { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; font-size: 12px; line-height: 16px; }
.hb-card-metric dt { color: var(--hb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-card-metric dd { margin: 0; display: flex; align-items: center; gap: 6px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-card-spark { flex: none; width: 64px; height: 20px; overflow: visible; }
.hb-card-spark path { fill: none; stroke: var(--hb-accent); stroke-width: 1.5; opacity: 0.75; vector-effect: non-scaling-stroke; }

.hb-card-needs { display: flex; align-items: center; gap: 7px; margin: 0; font-size: 12px; line-height: 16px; }
.hb-card-dot { flex: none; width: 7px; height: 7px; border-radius: 999px; background: currentColor; }

.hb-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px; }
.hb-card-fresh { font-size: 10.5px; color: var(--hb-muted); }
/* A stale card's figures are old: the freshness line dims and a plain word says so (never colour alone). */
.hb-card-fresh-dim { opacity: 0.65; }
.hb-card-stale {
  flex: none;
  padding: 0 6px;
  border: 1px solid var(--hb-line);
  border-radius: 999px;
  color: var(--hb-muted);
  font-size: 10px;
  font-weight: 600;
  line-height: 15px;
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
  font-size: 11.5px;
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
  font-size: 11px;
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
.hb-card-facts dt { font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--hb-muted); }
.hb-card-facts dd { margin: 0; font-size: 12px; font-weight: 600; color: var(--hb-ink); }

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
`;var pw=`/* Tasks: work-order / action-item cards. */
.hb-tasks { margin: 0; padding: 14px 16px 10px; }
.hb-task-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.hb-task-hit { display: flex; gap: 10px; align-items: flex-start; width: 100%; text-align: left; background: none; border: 0; padding: 6px 8px; border-radius: 10px; font: inherit; color: inherit; }
button.hb-task-hit { cursor: pointer; }
button.hb-task-hit:hover { background: var(--hb-well); }
.hb-task-box { flex: none; width: 18px; text-align: center; font-size: 13px; font-weight: 700; line-height: 20px; }
.hb-task-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.hb-task-title { font-size: 13.5px; font-weight: 600; line-height: 19px; }
.hb-task-done { text-decoration: line-through; color: var(--hb-muted); }
.hb-task-meta { display: flex; flex-wrap: wrap; gap: 8px; font-size: 11px; color: var(--hb-muted); }
.hb-task-owner { color: var(--hb-ink-2); }
.hb-task-prio { text-transform: uppercase; letter-spacing: 0.03em; font-weight: 700; font-size: 10px; }
.hb-task-note { font-size: 11.5px; color: var(--hb-ink-2); }
/* A task with details: the \u24D8 ends its row, level with the title; the open details take a line of their own under it,
   the notch under the \u24D8. A task without \`run\` opens them on a tap anywhere. */
.hb-task-has { display: flex; flex-wrap: wrap; align-items: flex-start; }
.hb-task-has > .hb-task-hit { flex: 1 1 0; width: auto; min-width: 0; }
.hb-task-has > .hb-info-mark { margin: 4px 8px 0 0; }
.hb-task-has > .hb-info-peek { flex: 1 0 100%; margin: 4px 0 8px; }
.hb-task-open { cursor: pointer; }
.hb-task-open:hover { background: var(--hb-well); }
`;var fw=`/* Result: a delivered result card. */
.hb-result { margin: 0; padding: 14px 16px 12px; border: 1px solid var(--hb-line); border-radius: 14px; background: var(--hb-card); }
.hb-result-title { font-size: 14px; font-weight: 650; margin-bottom: 6px; }
.hb-result-body { margin: 0; font-size: 13.5px; line-height: 1.5; color: var(--hb-ink); white-space: pre-wrap; }
.hb-result-sources { margin: 10px 0 0; padding: 0 0 0 16px; font-size: 11.5px; color: var(--hb-muted); }
.hb-result-sources a { color: var(--hb-accent-ink); }
.hb-result-model { margin-top: 8px; font-size: 10.5px; color: var(--hb-muted); }
`;var hw=`/* Suggestions: proposed changes to accept or skip. */
.hb-suggestions { margin: 0; padding: 14px 16px 10px; }
.hb-sug-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.hb-sug { display: flex; flex-direction: column; gap: 3px; padding: 9px 11px; border: 1px solid var(--hb-line); border-radius: 10px; background: var(--hb-card); }
.hb-sug-text { font-size: 13.5px; font-weight: 600; }
.hb-sug-reason { font-size: 12px; color: var(--hb-muted); }
.hb-sug-actions { display: flex; gap: 8px; margin-top: 4px; }
.hb-sug-btn { padding: 3px 11px; border-radius: 8px; font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; border: 1px solid var(--hb-line); background: transparent; }
.hb-sug-accept { color: var(--hb-good); border-color: color-mix(in srgb, var(--hb-good) 45%, transparent); }
.hb-sug-accept:hover { background: color-mix(in srgb, var(--hb-good) 12%, transparent); }
.hb-sug-skip { color: var(--hb-muted); }
.hb-sug-skip:hover { background: var(--hb-well); }
.hb-sug-btn:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var bw=`/* Timeline */
.hb-timeline { display: flex; flex-direction: column; gap: 14px; }
.hb-timeline-group { display: flex; flex-direction: column; }
.hb-timeline-group > .hb-chip { margin-bottom: 10px; }
.hb-stop { display: grid; grid-template-columns: 46px 22px 1fr; column-gap: 8px; }
.hb-stop-time {
  padding-top: 2px;
  text-align: right;
  font-size: 12.5px;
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
.hb-stop-title { font-size: 14.5px; line-height: 21px; font-weight: 600; }
.hb-stop-place {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 1px;
  font-size: 12.5px;
  color: var(--hb-muted);
}
.hb-stop-note { margin-top: 3px; font-size: 13px; line-height: 18px; color: var(--hb-ink-2); }
/* A stop with details: the \u24D8 sits after the title, a tap anywhere on the stop opens them, and the open details sit
   under the stop, in line with the rail. */
.hb-stop-open { cursor: pointer; }
.hb-stop-title .hb-info-mark { margin-inline-start: 6px; margin-block: -2px; }
.hb-timeline-group > .hb-info-peek { margin: 0 0 14px 54px; }
`;var mw=`/* Containers. A row's small cards (stats, badges) end at the same height; a tall block never sits in a row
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
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s, background 0.15s;
}
.hb-tab:hover { color: var(--hb-ink-2); background: var(--hb-well); }
.hb-tab-on, .hb-tab-on:hover { color: var(--hb-accent-ink); border-bottom-color: var(--hb-accent); background: none; }
.hb-tab:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
.hb-tab-badge { display: inline-block; min-width: 18px; margin-left: 6px; padding: 0 5px; border-radius: 99px;
  background: var(--hb-well); color: var(--hb-ink-2); font-size: 11px; line-height: 18px; text-align: center;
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
`;var gw=`/* Charts are drawn at their real width and fill their place inside a layout block (a column, a cell, a tab). At the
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
  font-size: 13px;
  font-weight: 600;
  color: var(--hb-muted);
}
.hb-chart-figure { display: flex; align-items: baseline; gap: 8px; margin-top: 2px; min-width: 0; }
.hb-chart-big {
  font-size: 28px;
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
  font-size: 12px;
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
.hb-chart-source { margin-top: 2px; text-align: right; font-size: 11px; color: var(--hb-muted); }
.hb-chart-caveat { margin-top: 6px; font-size: 11px; line-height: 1.35; color: var(--hb-muted); overflow-wrap: anywhere; }
.hb-chart-axis-note { margin-top: 4px; font-size: 11px; color: var(--hb-muted); }

/* Marks and text inside the drawings */
.hb-chart-axis, .hb-chart-tick { font-size: 11px; fill: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-chart-value { font-size: 11.5px; font-weight: 500; fill: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-chart-end { font-size: 11.5px; font-weight: 600; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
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
  font-size: 12.5px;
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 120ms var(--hb-ease-out);
}
.hb-tip-on { opacity: 1; }
.hb-tip-title, .hb-tip-note { font-size: 11.5px; color: var(--hb-muted); }
.hb-tip-row { display: flex; align-items: center; gap: 8px; }
.hb-tip-row i { flex: none; width: 8px; height: 8px; border-radius: 2px; }
.hb-tip-name { flex: 1; color: var(--hb-ink-2); }
.hb-tip-value { margin-left: 12px; font-weight: 600; }
/* A point with details says so, and the chart shows a hand over it: "Tap" on a touch screen, "Click" with a mouse. */
.hb-tip-more { margin-top: 2px; padding-top: 5px; border-top: 1px solid var(--hb-line); font-size: 11.5px; font-weight: 600;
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
  font-size: 12px;
  line-height: 16px;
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
.hb-pie-total { font-size: 17px; font-weight: 650; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
.hb-slice { cursor: pointer; stroke: var(--hb-surface); stroke-width: 2; stroke-linejoin: round; transition: opacity 0.15s var(--hb-ease-out); }
.hb-pie-legend { flex: 1; min-width: 0; max-width: 420px; border-collapse: collapse; font-size: 13px; line-height: 18px; font-variant-numeric: tabular-nums; }
.hb-pie-legend tr { cursor: pointer; transition: opacity 0.15s var(--hb-ease-out); }
.hb-pie-legend td { padding: 3px 12px 3px 0; vertical-align: top; }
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
  font-size: 13px;
}
.hb-hbar-label { min-width: 64px; line-height: 17px; color: var(--hb-ink-2); }
.hb-hbar-tracks, .hb-hbar-values { display: flex; flex-direction: column; gap: 4px; }
.hb-hbar-track { position: relative; height: 14px; }
.hb-hbar-zero { position: absolute; top: -4px; bottom: -4px; width: 1px; background: var(--hb-line-strong); }
.hb-hbar-bar { position: absolute; top: 0; bottom: 0; border-radius: 3px; }
.hb-hbar-value { line-height: 14px; text-align: right; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-hbar-many .hb-hbar-track { height: 12px; }
.hb-hbar-many .hb-hbar-value { font-size: 12px; line-height: 12px; }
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
.hb-chart-detail-where { font-size: 11.5px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--hb-muted); }
.hb-chart-detail-title { margin-top: 2px; font-size: 24px; line-height: 1.15; font-weight: 800; letter-spacing: -0.02em; overflow-wrap: anywhere; }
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
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
.hb-detail-row i { flex: none; width: 10px; height: 10px; border-radius: 3px; }
.hb-detail-name { flex: 1; min-width: 0; color: var(--hb-ink-2); overflow-wrap: anywhere; }
.hb-detail-value { font-weight: 700; text-align: right; overflow-wrap: anywhere; }
.hb-detail-note { margin-top: 10px; font-size: 12.5px; color: var(--hb-muted); }
.hb-detail-source { margin-top: 12px; padding-top: 8px; border-top: 1px solid var(--hb-line); font-size: 11.5px; text-align: right; color: var(--hb-muted); }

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
.hb-gauge-sub { font-size: 12px; fill: var(--hb-muted); }
.hb-funnel-label, .hb-bullet-label { fill: var(--hb-ink-2); font-size: 12px; }
.hb-funnel-value { font-size: 12px; font-weight: 650; font-variant-numeric: tabular-nums; }
.hb-funnel-conv { font-variant-numeric: tabular-nums; }
.hb-bullet-num { font-size: 12px; }
.hb-radar-name { fill: var(--hb-ink-2); font-size: 12px; }
.hb-bubble-name { fill: var(--hb-ink-2); font-size: 11.5px; }
.hb-treemap-label { font-size: 12.5px; font-weight: 650; fill: var(--hb-ink); pointer-events: none; }
.hb-treemap-value { font-size: 12px; fill: var(--hb-ink-2); font-variant-numeric: tabular-nums; pointer-events: none; }
.hb-treemap-tile { cursor: pointer; }
.hb-pareto-bar, .hb-box-box { transition: opacity 0.15s var(--hb-ease-out); }
`;var xw=`/* Photos */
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
  font-size: 16px;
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
  font-size: 13px;
  line-height: 17px;
  font-weight: 600;
}
.hb-photo-source { font-size: 11.5px; color: var(--hb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
.hb-photo-overlay-text { max-width: 720px; text-align: center; font-size: 14px; color: rgba(255, 255, 255, 0.92); }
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
`;var yw=`/* Tables */
/* A table keeps its natural width (columns close together); the card hugs it. It scrolls inside the card: sideways
   when wider than the chat, down past 520px with the header kept in view. */
.hb-table-card { width: fit-content; max-width: 100%; padding: 4px 0 0; overflow: hidden; }
.hb-table-caption { padding: 10px 16px 2px; }
.hb-table-scroll { max-height: 520px; overflow: auto; }
.hb-table {
  border-collapse: separate;
  border-spacing: 0;
  font-size: 13.5px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
}
/* With 3 or more columns, a narrow chat scrolls the table rather than squeezing every column. */
.hb-table-wide { min-width: 420px; }
.hb-table th, .hb-table td {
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
  font-size: 11.5px;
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
.hb-table .hb-chip { margin-left: 8px; vertical-align: 1px; padding: 0 7px; font-size: 11px; line-height: 16px; letter-spacing: 0; text-transform: none; }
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
.hb-table-structured .hb-table-grid { width: 100%; border-collapse: collapse; font-size: 13px; }
.hb-table-structured th, .hb-table-structured td { padding: 7px 10px; border-bottom: 1px solid var(--hb-line); text-align: left; vertical-align: top; }
.hb-table-structured th { color: var(--hb-ink-2); font-size: 11.5px; font-weight: 700; }
.hb-table-structured .hb-align-right { text-align: right; font-variant-numeric: tabular-nums; }
.hb-table-structured .hb-align-center { text-align: center; }
.hb-table-structured tfoot td { color: var(--hb-ink-2); font-weight: 600; border-top: 1px solid var(--hb-line-strong); }
.hb-table-aggregate-label { color: var(--hb-muted); font-size: 11px; font-weight: 400; }
.hb-table-sources { display: flex; flex-wrap: wrap; gap: 3px 8px; }
.hb-table-sources a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-table-source-hint { margin-left: 4px; color: var(--hb-muted); }
.hb-table-bar { display: flex; align-items: center; gap: 6px; min-width: 90px; }
.hb-table-bar-fill { display: block; flex: 1 1 auto; height: 6px; border-radius: 999px; background: var(--hb-accent); }
.hb-table-bar-value { flex: none; font-variant-numeric: tabular-nums; }
.hb-table-tools { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-top: 8px; }
.hb-table-tools input { min-width: 140px; max-width: 240px; padding: 5px 9px; border: 1px solid var(--hb-line-strong); border-radius: 8px; background: var(--hb-well); color: var(--hb-ink); font: inherit; font-size: 12px; }
.hb-table-tools input:focus-visible, .hb-table-pages button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-table-pages { display: flex; align-items: center; gap: 8px; color: var(--hb-muted); font-size: 11.5px; }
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
.hb-table-status { width: 0; min-width: 100%; color: var(--hb-ink-2); font-size: 12px; line-height: 17px;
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
`;var vw=`/* List */
/* The list measures itself, so a narrow one (a phone, a side column) can drop what the words cannot spare. */
.hb-list { padding: 4px 0; overflow: hidden; container-type: inline-size; }
.hb-list-heading { padding: 8px 16px 2px; font-size: 13px; font-weight: 700; color: var(--hb-muted); }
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
  font-size: 13px;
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
  font-size: 15px;
  font-weight: 700;
}
.hb-list-body { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.hb-list-title { font-size: 14.5px; line-height: 20px; font-weight: 600; overflow-wrap: anywhere; }
.hb-list-subtitle {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 1px;
  font-size: 13px;
  line-height: 18px;
  color: var(--hb-muted);
}
.hb-list-value { flex: none; font-size: 14px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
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
`;var ww=`/* Heatmap */
.hb-heatmap { display: flex; flex-direction: column; gap: 8px; }
.hb-heat-grid { display: grid; gap: 4px; align-items: center; }
.hb-heat-col {
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  font-weight: 600;
  color: var(--hb-muted);
}
.hb-heat-row {
  max-width: 96px;
  padding-right: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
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
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.hb-heat-cell:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; }
.hb-heat-picked { font-size: 12.5px; color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-heat-picked b { font-weight: 600; color: var(--hb-ink); }
`;var kw=`/* Flash cards: a grid of cards, each turning over in 3D on a tap to a softly tinted answer. A card grows with its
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
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-flip-back .hb-flip-label { color: var(--hb-accent-ink); }
.hb-flip-question, .hb-flip-answer { flex: 1; display: flex; align-items: center; min-height: 0; }
.hb-flip-question { font-size: 14.5px; line-height: 1.35; font-weight: 600; }
.hb-flip-answer { font-size: 13.5px; line-height: 1.45; }
.hb-flip-foot { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--hb-muted); }
.hb-flip-back img { display: block; flex: none; width: calc(100% + 28px); height: 96px; margin: -12px -14px 4px; object-fit: cover; }
@media (prefers-reduced-motion: reduce) {
  .hb-flip-inner, .hb-flip-turned { transition: none; transform: none; }
  .hb-flip-face, .hb-flip-back { transform: none; backface-visibility: visible; -webkit-backface-visibility: visible; transition: opacity 0.2s var(--hb-ease-out); }
  .hb-flip-inner:not(.hb-flip-turned) .hb-flip-back, .hb-flip-turned .hb-flip-front { opacity: 0; }
}
`;var Sw=`/* Flow: boxes joined by arrows, left to right (.hb-flow-right) or top to bottom (.hb-flow-down). A group is a dashed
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
  font-size: 13px;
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
.hb-flow-right .hb-flow-more { position: absolute; top: 2px; right: 6px; font-size: 12px; }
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
.hb-flow-group-label { font-size: 11.5px; font-weight: 600; color: var(--hb-muted); text-align: center; }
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
  font: 11.5px/16px ui-monospace, SFMono-Regular, Menlo, monospace;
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
.hb-flow-panel-title { font-size: 13px; font-weight: 700; color: var(--hb-accent-ink); }
.hb-flow-note { margin: 2px 0 0; font-size: 13.5px; line-height: 1.5; }
@media (prefers-reduced-motion: reduce) {
  .hb-flow-node { transition: none; }
  .hb-flow-holds { animation: none; }
}
`;var Tw=`/* Steps: one step at a time; its place top right, the step's title and text, an optional photo, then a row of dots
   and Back / Next. */
.hb-steps { display: flex; flex-direction: column; gap: 10px; }
.hb-steps-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.hb-steps-place {
  margin-left: auto;
  font-size: 12px;
  font-weight: 600;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-steps-body { display: flex; flex-direction: column; gap: 4px; min-height: 64px; }
.hb-steps-title { font-size: 15px; line-height: 21px; font-weight: 650; }
.hb-steps-text { margin: 0; font-size: 14px; line-height: 1.5; color: var(--hb-ink-2); }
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
`;var Nw=`/* Layers: the stack on a canvas beside the slab's note, Back / Next and the slab list (side by side when there is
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
.hb-layers-hint, .hb-layers-caption { margin: 0; font-size: 12px; color: var(--hb-muted); }
.hb-layers-caption { font-size: 12.5px; color: var(--hb-ink-2); }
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
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}
.hb-layers-slab[aria-pressed="true"] { border-color: var(--hb-accent); background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 650; }
.hb-layers-slab:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var Aw=`/* Progress: a track toward a goal, with checkpoints, threshold bands and segments */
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
  font-size: 14px;
  font-weight: 600;
  color: var(--hb-ink-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-progress-amount svg { color: var(--hb-tone); }
.hb-progress-pct {
  margin-left: 10px;
  font-size: 13px;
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
  font-size: 11px;
  line-height: 15px;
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
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--hb-ink);
  font-variant-numeric: tabular-nums;
}
.hb-progress-ring-dash .hb-progress-ring-pct { padding-bottom: 12px; }

@media (prefers-reduced-motion: reduce) {
  .hb-progress-fill { animation: none; }
}
`;var Cw=`/* Streak */
.hb-streak { padding: 0; overflow: hidden; }
.hb-streak-head { display: flex; align-items: center; gap: 12px; padding: 14px 16px 12px; }
.hb-streak-label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--hb-accent-ink);
}
.hb-streak-count {
  font-size: 32px;
  line-height: 38px;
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
.hb-streak-day-label { font-size: 12.5px; color: var(--hb-muted); }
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
  font-size: 16px;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-streak-dot { width: 4px; height: 4px; border-radius: 999px; }
.hb-streak-today .hb-streak-day-label, .hb-streak-today .hb-streak-date { font-weight: 700; color: var(--hb-ink); }
.hb-streak-today .hb-streak-dot { background: var(--hb-ink-2); }
`;var Ew=`/* A row of pill buttons (the pills themselves are in styles/shared.css). */
.hb-actions { display: flex; flex-wrap: wrap; gap: 8px; }
`;var Mw=`/* Tiles: cover cards. Every card keeps the cover shape \u2014 its height comes from its aspect-ratio, never from the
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
.hb-tile-title { font-size: 15.5px; line-height: 20px; font-weight: 700; letter-spacing: -0.01em; text-shadow: 0 1px 8px rgba(0, 0, 0, 0.3); }
.hb-tile-subtitle {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 12.5px;
  line-height: 16px;
  color: #fff;
  text-shadow: 0 1px 2px rgba(12, 8, 24, 0.55);
}
@media (prefers-reduced-motion: reduce) {
  .hb-tile { transition: none; }
}
`;var Rw=`/* Checklist */
.hb-checklist { display: flex; flex-direction: column; }
.hb-checklist-head { display: flex; align-items: baseline; gap: 8px; }
.hb-checklist-head .hb-card-title { flex: 1; min-width: 0; }
.hb-checklist-count {
  margin-left: auto;
  font-size: 12.5px;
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
.hb-checklist-group-label { padding: 10px 0 2px; font-size: 12px; font-weight: 700; color: var(--hb-muted); }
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
  font-size: 11px;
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
.hb-check-text { flex: 1; min-width: 0; font-size: 14.5px; line-height: 21px; transition: color 0.15s; }
.hb-check-line { display: flex; align-items: baseline; gap: 8px; }
.hb-check-label { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.hb-check-state { flex: none; font-size: 11.5px; font-weight: 600; color: var(--hb-muted); white-space: nowrap; }
.hb-check-blocked .hb-check-state { color: var(--hb-warn); }
.hb-check-owner { flex: none; font-size: 11.5px; color: var(--hb-muted); white-space: nowrap; }
.hb-check-note { display: block; margin-top: 2px; font-size: 12px; line-height: 18px; color: var(--hb-muted); overflow-wrap: anywhere; }
.hb-check-source { display: block; margin-top: 1px; font-size: 11px; color: var(--hb-muted); }
.hb-check-on .hb-check-text { color: var(--hb-muted); }
.hb-check-on .hb-check-label { text-decoration: line-through; text-decoration-thickness: 1px; }
@media (prefers-reduced-motion: reduce) {
  .hb-checklist-fill, .hb-check-mark, .hb-check-text, .hb-check-seg { transition: none; }
}
`;var Bw=`/* Calculator; a form's slider uses the same .hb-calc-head, .hb-calc-label, .hb-calc-value and .hb-range. */
.hb-calc { display: flex; flex-direction: column; }
/* At the top of a reply sliders stop at 720px rather than stretching across a wide board, placed or not; in a
   layout block they fill their place. */
.hb-blocks > .hb-calc, .hb-blocks > .hb-place > .hb-calc,
.hb-blocks > .hb-slot > .hb-calc, .hb-blocks > .hb-slot > .hb-place > .hb-calc { max-width: 720px; }
.hb-calc-slider { display: block; padding: 8px 0; }
.hb-calc-head { display: flex; align-items: baseline; gap: 8px; }
.hb-calc-label { flex: 1; min-width: 0; font-size: 13.5px; font-weight: 600; color: var(--hb-ink-2); }
.hb-calc-value { font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-range { display: block; width: 100%; margin: 8px 0 0; accent-color: var(--hb-accent); cursor: pointer; }
.hb-calc-ends { display: flex; justify-content: space-between; font-size: 11px; color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-calc-results { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; margin-top: 8px; }
/* A calculator's live chart sits in the calculator's card, so it drops its own card look. */
.hb-calc > .hb-chart { margin-top: 10px; padding: 10px 0 0; border: 0; border-top: 1px solid var(--hb-line); border-radius: 0; background: none; }
.hb-calc-result { min-width: 0; padding: 10px 14px; border-radius: 14px; background: var(--hb-accent-soft); }
.hb-calc-result-label { font-size: 12px; font-weight: 600; color: var(--hb-accent-ink); }
.hb-calc-result-value {
  margin-top: 2px;
  font-size: 20px;
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
`;var Ow=`/* Simulation: a title with the view switch, then Play, the time scrubber and the sliders, then the piles of dots or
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
  font-size: 12.5px;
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
.hb-sim-pile-name { font-size: 12.5px; font-weight: 600; color: var(--hb-ink-2); }
.hb-sim-amount { font-size: 20px; font-weight: 700; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; }
.hb-sim-canvas { display: block; width: 100%; border-bottom: 1px solid var(--hb-line-strong); }
.hb-sim-chart { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.hb-sim-chart svg { display: block; overflow: visible; }
.hb-sim-chart text { font-size: 11px; fill: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-sim-grid { stroke: var(--hb-line); }
.hb-sim-line { fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
.hb-sim-point { fill: currentColor; stroke: var(--hb-surface); stroke-width: 2; }
`;var zw=`/* Form: at most 720px wide at the top of a reply (like a calculator), placed or not, filling its place in a
   layout block. */
.hb-blocks > .hb-form, .hb-blocks > .hb-place > .hb-form,
.hb-blocks > .hb-slot > .hb-form, .hb-blocks > .hb-slot > .hb-place > .hb-form { max-width: 720px; }
.hb-form-field { display: block; padding: 8px 0; }
.hb-form fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
.hb-form-sent fieldset { opacity: 0.6; }
.hb-form-label { display: block; margin-bottom: 6px; font-size: 13.5px; font-weight: 600; color: var(--hb-ink-2); }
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
  font-size: 14px;
  color-scheme: light dark;
}
textarea.hb-input { height: auto; padding: 8px 12px; line-height: 20px; resize: vertical; }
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
  font-size: 13.5px;
  line-height: 18px;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.hb-option:hover { background: var(--hb-well); }
.hb-option-on, .hb-option-on:hover { border-color: var(--hb-accent); background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 600; }
.hb-option:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-option:disabled { cursor: default; }
.hb-form-foot { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: 8px; }
.hb-form-done { flex: 1; font-size: 12.5px; font-weight: 600; color: var(--hb-good); }
/* Form extras: group headings, option notes, a select's note and a slider's end words */
.hb-form-group { padding: 12px 0 0; font-size: 12px; font-weight: 700; color: var(--hb-muted); }
.hb-option-note { display: block; font-size: 11.5px; line-height: 15px; font-weight: 400; color: var(--hb-muted); }
.hb-option-on .hb-option-note { color: var(--hb-accent-ink); }
.hb-form-note { display: block; margin-top: 4px; font-size: 12px; line-height: 16px; color: var(--hb-muted); }
.hb-form-ends { display: flex; justify-content: space-between; gap: 8px; margin-top: 2px; font-size: 11px; color: var(--hb-muted); }
@media (prefers-reduced-motion: reduce) {
  .hb-option { transition: none; }
}
`;var _w=`/* briefing: Today's sky band. Fixed sky gradients with white text (every stop at least 4.5:1, a test checks); the counts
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
.hb-brief-date { font-size: 12px; opacity: .85; }
.hb-brief h2 { margin: 2px 0 0; font-size: 19px; line-height: 1.2; font-weight: 700; letter-spacing: -0.01em; color: #fff; }
.hb-brief-wx { display: flex; flex-direction: column; align-items: flex-end; text-align: right; }
.hb-brief-temp { font-size: 26px; line-height: 1; font-weight: 700; font-variant-numeric: tabular-nums; }
.hb-brief-sky { margin-top: 2px; font-size: 12px; opacity: .9; }
.hb-brief-line { margin: 0; font-size: 15px; line-height: 1.4; font-weight: 600; }
.hb-brief-bad, .hb-brief-good { padding: 1px 6px; border-radius: 6px; }
.hb-brief-bad { background: rgba(255, 110, 110, .3); }
.hb-brief-good { background: rgba(110, 230, 160, .26); }
`;var Lw=`/* tracker: Needs you | Handled. Small and quiet: an 11px state pill, 18px count badges, a 3px coloured edge by
   state, outline help buttons, one solid pay link. */
.hb-tr { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-tr-switch { align-self: flex-start; display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; background: var(--hb-well); }
.hb-tr-switch button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px;
  border-radius: 999px; font-size: 13px; font-weight: 600; color: var(--hb-muted); }
.hb-tr-switch button[aria-selected="true"] { background: var(--hb-surface); color: var(--hb-ink); box-shadow: 0 1px 3px rgba(15, 20, 30, .14); }
.hb-tr-switch button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tr-badge { min-width: 18px; height: 18px; padding: 0 6px; border-radius: 999px; display: inline-grid; place-items: center;
  font-size: 11px; font-weight: 700; font-variant-numeric: tabular-nums; background: var(--hb-line-strong); color: var(--hb-ink); }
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
.hb-tr-title { font-size: 14px; font-weight: 600; line-height: 1.3; min-width: 0; overflow-wrap: anywhere; }
.hb-tr-amount { font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-tr-pill { align-self: flex-start; display: inline-flex; align-items: center; gap: 5px; padding: 3px 7px; border-radius: 999px;
  font-size: 11px; line-height: 1.2; font-weight: 600; background: var(--hb-well); color: var(--hb-muted); }
.hb-tr-pill::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.hb-tr-pill-overdue { color: #c4321f; background: color-mix(in srgb, #d63b2f 12%, transparent); }
.hb-tr-pill-today, .hb-tr-pill-soon { color: #9a5a00; background: color-mix(in srgb, #e08a1e 14%, transparent); }
.dark .hb-tr-pill-overdue { color: #ff9a8a; }
.dark .hb-tr-pill-today, .dark .hb-tr-pill-soon { color: #ffc46b; }
.hb-tr-acts { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.hb-tr-go, .hb-tr-help { font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px; line-height: 1.3; }
.hb-tr-go { background: var(--hb-accent); color: var(--hb-on-accent); text-decoration: none; }
.hb-tr-help { all: unset; cursor: pointer; font-size: 12px; font-weight: 600; padding: 3px 10px; border-radius: 999px;
  border: 1px solid var(--hb-accent); color: var(--hb-accent-ink); }
.hb-tr-go:focus-visible, .hb-tr-help:focus-visible, .hb-tr-link:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tr-verb { font-size: 11px; font-weight: 700; color: var(--hb-muted); white-space: nowrap; }
.hb-tr-closed .hb-tr-verb { color: var(--hb-good); }
.hb-tr-protected .hb-tr-verb { color: #c4321f; }
.dark .hb-tr-protected .hb-tr-verb { color: #ff9a8a; }
.hb-tr-why { font-size: 12.5px; color: var(--hb-muted); }
.hb-tr-link { all: unset; cursor: pointer; align-self: flex-start; font-size: 12px; color: var(--hb-muted); text-decoration: underline;
  text-underline-offset: 3px; }
.hb-tr-details summary { cursor: pointer; width: max-content; font-size: 12px; color: var(--hb-muted); }
.hb-tr-details dl { display: grid; grid-template-columns: max-content 1fr; gap: 3px 10px; margin: 6px 0 0; padding: 8px 10px;
  border-radius: 8px; background: var(--hb-well); font-size: 12px; }
.hb-tr-details dt { color: var(--hb-muted); }
.hb-tr-details dd { margin: 0; min-width: 0; overflow-wrap: anywhere; }
.hb-tr-empty { margin: 0; font-size: 13px; color: var(--hb-muted); }
@media (prefers-reduced-motion: reduce) { .hb-tr-pulse { animation: none; } }
`;var Dw=`/* prepared: photo ideas, two by two, captions on a dark scrim; small, quiet buttons. */
.hb-prep { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-prep-label { font-size: 12px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--hb-muted); }
.hb-prep-group { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border: 1px solid var(--hb-line);
  border-radius: 12px; background: var(--hb-card); }
.hb-prep-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.hb-prep-title { font-size: 14px; font-weight: 600; }
.hb-prep-date { font-size: 12px; color: var(--hb-muted); white-space: nowrap; }
.hb-prep-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.hb-prep-idea { all: unset; cursor: pointer; position: relative; overflow: hidden; border-radius: 10px; aspect-ratio: 4 / 3;
  max-width: 100%; background: linear-gradient(140deg, #6b7a99, #a3b0c7); }
.hb-prep-idea img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hb-prep-idea:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-prep-cap { position: absolute; inset: auto 0 0 0; padding: 16px 8px 6px; color: #fff; font-size: 12px; font-weight: 600;
  line-height: 1.25; background: linear-gradient(180deg, transparent, rgba(10, 8, 20, .72)); display: flex; flex-direction: column; }
.hb-prep-cap small { font-size: 10.5px; font-weight: 500; opacity: .85; }
.hb-prep-ask { all: unset; cursor: pointer; align-self: flex-start; font-size: 12px; font-weight: 600; padding: 3px 10px;
  border-radius: 999px; border: 1px solid var(--hb-accent); color: var(--hb-accent-ink); }
.hb-prep-ask:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var Hw=`/* calendar: one flat, wide strip after Odie's Today. Date | next event and the day's events | the week. It stacks on
   a phone. */
.hb-blocks .hb-cal { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 18px;
  padding: 12px 16px; border-radius: 22px;
  background: linear-gradient(110deg, color-mix(in srgb, #8a63d2 12%, var(--hb-card)),
    color-mix(in srgb, #e86aa6 9%, var(--hb-card)) 80%); }
@media (max-width: 760px) { .hb-blocks .hb-cal { grid-template-columns: auto minmax(0, 1fr); }
  .hb-cal-week { grid-column: 1 / -1; } }

.hb-cal-date { display: flex; flex-direction: column; align-items: center; min-width: 76px; padding-right: 16px;
  border-right: 1px solid var(--hb-line); }
.hb-cal-weekday { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--hb-ink-2); }
.hb-cal-day { font-size: 44px; line-height: 1; font-weight: 800; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
.hb-cal-month { font-size: 11.5px; color: var(--hb-muted); white-space: nowrap; }

.hb-cal-mid { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.hb-cal-next-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; min-width: 0; }
.hb-cal-title { font-size: 13px; font-weight: 700; color: var(--hb-ink-2); }
.hb-cal-next { display: inline-flex; align-items: baseline; gap: 8px; min-width: 0; }
.hb-cal-next-when { font-size: 12px; font-weight: 700; color: var(--hb-accent); }
.hb-cal-next-time { font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
.hb-cal-next-title { font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-cal-ask { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 12px;
  border-radius: 99px; background: var(--hb-ink); color: var(--hb-surface, #fff); font-size: 12.5px; font-weight: 600;
  margin-left: auto; }
.hb-cal-ask:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-cal-events { list-style: none; margin: 0; padding: 0 28px 2px 0; display: flex; gap: 5px; overflow-x: auto; overflow-y: hidden;
  scrollbar-width: none; mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
  -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent); }
.hb-cal-events li { flex: 0 0 auto; display: inline-flex; align-items: baseline; gap: 4px; padding: 2px 8px;
  border-radius: 99px; background: color-mix(in srgb, var(--hb-surface, #fff) 70%, transparent);
  border: 1px solid var(--hb-line); font-size: 11px; line-height: 1.5; white-space: nowrap; }
.hb-cal-event-time { font-weight: 700; color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-cal-event-title { font-weight: 500; }
.hb-cal-empty { font-size: 13px; color: var(--hb-muted); }

.hb-cal-week { list-style: none; margin: 0; padding: 3px; display: grid; grid-template-columns: repeat(7, 30px); gap: 2px;
  border-radius: 16px; background: color-mix(in srgb, var(--hb-surface, #fff) 70%, transparent); border: 1px solid var(--hb-line); }
@media (max-width: 760px) { .hb-cal-week { grid-template-columns: repeat(7, minmax(0, 1fr)); } }
.hb-cal-week li { display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 3px 0; border-radius: 10px;
  font-size: 10px; color: var(--hb-muted); }
.hb-cal-week li b { font-size: 13px; font-weight: 600; color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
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
`;var $w=`/* upnext: Odie's Up Next cards. Each card takes its kind's two pastel colours (--ka, --kb from EventArt's kindVars),
   and the deep night pair in dark mode (--kda, --kdb). */
.hb-up { display: flex; flex-direction: column; gap: 10px; container-type: inline-size; }
.hb-up-row { --up-n: 2; }
/* Only whole cards: as many as fit the width (about 160px or more each), never one sliced at the edge. The rest
   scroll in, a card at a time. */
@container (min-width: 520px) { .hb-up-row { --up-n: 3; } }
@container (min-width: 700px) { .hb-up-row { --up-n: 4; } }
@container (min-width: 880px) { .hb-up-row { --up-n: 5; } }
@container (min-width: 1060px) { .hb-up-row { --up-n: 6; } }
.hb-up-heading { font-size: 13px; font-weight: 700; color: var(--hb-ink-2); }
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
.hb-up-weekday { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; opacity: .75; }
.hb-up-source { display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%;
  background: rgba(255, 255, 255, .85); color: #4a4560; }
.dark .hb-up-source { background: rgba(255, 255, 255, .14); color: #f4f2fb; }
.hb-up-day { font-size: 32px; line-height: 1; font-weight: 800; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
.hb-up-title { margin-top: 10px; font-size: 14.5px; line-height: 1.25; font-weight: 600; display: -webkit-box;
  -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 36px; }
.hb-up-meta { margin-top: auto; padding-top: 6px; font-size: 12.5px; opacity: .7; font-variant-numeric: tabular-nums; }
/* A tracked item's state: a small pill (dot + words) on a translucent ground, so the card's own colours stay. Red only
   for overdue; amber for today and soon. */
.hb-up-state { align-self: flex-start; display: inline-flex; align-items: center; gap: 5px; margin-top: 6px;
  padding: 3px 7px; border-radius: 999px; font-size: 11px; line-height: 1.2; font-weight: 600;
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
.hb-up-compact .hb-up-day { font-size: 22px; }
.hb-up-compact .hb-up-title { margin-top: 6px; font-size: 13px; min-height: 0; }
.hb-up-compact .hb-up-meta { font-size: 11.5px; }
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
`;var Uw=`/* weather: one wide strip after Odie's Today. Big temperature | sky in place, high and tonight's low. */
.hb-blocks .hb-weather { display: flex; align-items: center; gap: 22px; padding: 16px 26px; border-radius: 22px;
  background: linear-gradient(105deg, color-mix(in srgb, #7aa7ff 22%, var(--hb-card)),
    color-mix(in srgb, #ffd66b 24%, var(--hb-card)) 100%); }
.hb-weather-temp { font-size: 44px; line-height: 1; font-weight: 800; letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums; }
.hb-weather-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hb-weather-where { font-size: 16px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-weather-range { font-size: 13.5px; color: var(--hb-ink-2); }
`;var jw=`/* Widget: one authored tree of layout, content, controls, structure and embedded blocks. Everything is drawn with the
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
.hb-widget-figure-label { font-size: 12px; line-height: 16px; color: var(--hb-muted); }
.hb-widget-figure-value {
  font-size: 24px;
  line-height: 30px;
  font-weight: 700;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}
.hb-widget-badge { display: flex; align-items: center; gap: 6px; }
.hb-widget-chip-bad { background: color-mix(in srgb, var(--hb-bad) 14%, transparent); color: var(--hb-bad); }
/* Controls: the shared input and range pieces, with the label and the value now on one line above. */
.hb-widget-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 6px 0; }
.hb-widget-field-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.hb-widget-label { font-size: 13.5px; line-height: 18px; font-weight: 600; color: var(--hb-ink-2); }
.hb-widget-value { font-size: 13px; line-height: 18px; color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-widget-check { flex-direction: row; align-items: center; gap: 8px; }
.hb-widget-check input { width: 18px; height: 18px; margin: 0; accent-color: var(--hb-accent); }
.hb-widget-button { display: flex; align-items: center; }
/* A figure the expression could not produce, or a binding that could not be evaluated: one quiet line. */
.hb-widget-note { display: block; margin: 0; font-size: 12px; line-height: 16px; color: var(--hb-warn); }
.hb-widget-repeat { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
`;var Iw=`/* calendar_add: one event and the button that saves it to a calendar (the pill itself is in styles/shared.css). */
.hb-cal-add {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 11px 14px;
  border-radius: 14px;
  background: var(--hb-well);
  font-size: 13.5px;
  line-height: 19px;
}
.hb-cal-add-title { font-weight: 700; color: var(--hb-ink); }
.hb-cal-add-when { color: var(--hb-accent-ink); font-weight: 600; }
.hb-cal-add-place, .hb-cal-add-note { color: var(--hb-ink-2); }
.hb-cal-add-button { margin-top: 8px; }
`;var Yw=`/* person: a round photo or initials, then the name and the role. */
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
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.hb-person-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hb-person-words { min-width: 0; font-size: 13.5px; line-height: 19px; }
.hb-person-name { font-weight: 700; color: var(--hb-ink); overflow-wrap: anywhere; }
.hb-person-name a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-person-role { color: var(--hb-ink-2); }
`;var Gw=`/* quote: the words in quotes, then the stars and "\u2014 author \xB7 source". */
.hb-quote {
  margin: 0;
  padding: 2px 0 2px 12px;
  border-left: 3px solid var(--hb-accent-soft);
  font-size: 13.5px;
  line-height: 19px;
}
.hb-quote-text { margin: 0; color: var(--hb-ink); font-style: italic; overflow-wrap: anywhere; }
.hb-quote-by {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  margin-top: 4px;
  color: var(--hb-muted);
  font-size: 12.5px;
}
.hb-quote-by a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-quote-stars {
  position: relative;
  display: inline-block;
  color: var(--hb-line-strong);
  font-size: 13px;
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
`;var Xw=`/* Details (core/info): the \u24D8 mark an item or a block with details carries, the panel it opens beside the \u24D8 on a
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
  font-size: 14px;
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
.hb-info-peek .hb-info-title { font-size: 15px; line-height: 21px; }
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
  font-size: 14px;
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
.hb-info-panel .hb-info-title { font-size: 16px; line-height: 22px; }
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
.hb-info-meta { margin-top: 1px; font-size: 12.5px; color: var(--hb-muted); font-variant-numeric: tabular-nums; }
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
  font-size: 11px;
  line-height: 14px;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
}
.hb-collage-caption, .hb-collage-source { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-collage-caption { font-weight: 600; }
.hb-collage-source { font-size: 10px; opacity: 0.8; }
.hb-collage-more {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.45);
  font-size: 18px;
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
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.hb-collage-fewer:hover { text-decoration: underline; text-underline-offset: 3px; }
.hb-collage-fewer:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }

/* Photos the host doesn't load leave their captions behind, as one quiet line. */
.hb-info-captions { margin: 0; font-size: 12.5px; line-height: 17px; color: var(--hb-muted); }

/* The facts list: a quiet label and its value per line, hairlines between, labels in one column. */
.hb-info-facts {
  display: grid;
  grid-template-columns: fit-content(45%) minmax(0, 1fr);
  margin: 0;
  font-size: 13px;
  line-height: 18px;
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
.hb-info-compact .hb-info-facts { font-size: 12.5px; line-height: 17px; }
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
`;var qw=`/* The Today page: an assembled dashboard. Only its header is the page's own; everything under it is catalog blocks. */
.hb-dash { box-sizing: border-box; height: 100%; overflow-y: auto; padding: 28px clamp(16px, 4vw, 40px) 48px;
  background: var(--hb-surface); color: var(--hb-ink); }
/* The page takes the whole window: no chat-column cap on it or the board inside it. */
.hb-blocks.hb-dash, .hb-dash > .hb-blocks { max-width: none; }
.hb-dash-head { margin-bottom: 18px; }
.hb-dash-date { font-size: 13px; font-weight: 600; color: var(--hb-muted); }
.hb-dash-head h1 { margin: 6px 0 0; font-size: clamp(28px, 4vw, 36px); line-height: 1.12; font-weight: 700;
  letter-spacing: -0.025em; }
.hb-dash-sub { color: var(--hb-muted); }
/* On the Today page, a row of numbers spans the page's width; in chat it keeps its compact 200px cards. */
.hb-dash .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
/* A lone number (one stock's price) stays a card, not a banner. */
.hb-dash .hb-kpis:has(> :only-child) { grid-template-columns: minmax(150px, 320px); }
/* A designed page's snapshot line under the header: label \xB7 updated 09:12 \xB7 (why it failed) \xB7 \u21BB Refresh. */
.hb-refresh { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin: -6px 0 16px; font-size: 13px;
  color: var(--hb-muted); }
.hb-refresh-label { font-weight: 700; color: var(--hb-ink-2); }
.hb-refresh-error { color: var(--hb-warn, #b7791f); }
.hb-refresh-button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; height: 28px;
  padding: 0 12px; border-radius: 99px; border: 1px solid var(--hb-line); color: var(--hb-ink); font-weight: 600; }
.hb-refresh-button:disabled { cursor: default; opacity: .6; }
.hb-refresh-button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var Vw=`/* The \u2726 button in the message box and its list (prompts/). It sits in Hermes's own composer, so it wears Hermes's own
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
`;var u5=[aw,ow,iw,lw,sw,uw,cw,dw,pw,fw,hw,bw,mw,gw,xw,yw,vw,ww,kw,Sw,Tw,Nw,Aw,Cw,Ew,Mw,Rw,Bw,Ow,zw,_w,Lw,Dw,Hw,$w,Uw,jw,Iw,Yw,Gw,Xw,qw,Vw],Kw=u5.join(`
`);var ln=S(j(),1);var ma=S(j(),1);var Fw=new WeakSet;function Qw(e){return e==="auto"||e==="scroll"||e==="overlay"}function Zw(e,t){return!Qw(getComputedStyle(e).overflowY)||e.scrollHeight<=e.clientHeight+1?!1:t>0?e.scrollTop+e.clientHeight<e.scrollHeight-1:e.scrollTop>0}function c5(e){return Qw(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+1}function d5(e,t){if(e.defaultPrevented||e.ctrlKey||Fw.has(e))return;let n=e.deltaMode===1?16:e.deltaMode===2?600:1,r=e.deltaY*n;if(!r||Math.abs(r)<=Math.abs(e.deltaX*n))return;let a=null;for(let o=e.target;o&&o!==t;o=o.parentElement){if(Zw(o,r))return;!a&&c5(o)&&(a=o)}if(a){for(let o=a.parentElement;o;o=o.parentElement)if(Zw(o,r)){Fw.add(e),e.preventDefault(),o.scrollTop+=r;return}}}function Pw(e){let t=n=>d5(n,e);return e.addEventListener("wheel",t,{passive:!1}),()=>e.removeEventListener("wheel",t)}var Or=S(j(),1),ak=S(N(),1),$b=(0,Or.createContext)({walks:new Map,setWalk:()=>{}});function tk({children:e}){let[t,n]=(0,Or.useState)(()=>new Map),r=(0,Or.useCallback)((o,i)=>{n(l=>{let s=l.get(o);if(s===i||s&&i&&s.steps===i.steps&&s.at===i.at&&s.from===i.from)return l;let u=new Map(l);return i===void 0?u.delete(o):u.set(o,i),u})},[]),a=(0,Or.useMemo)(()=>({walks:t,setWalk:r}),[t,r]);return(0,ak.jsx)($b.Provider,{value:a,children:e})}function nk(e){let{walks:t}=(0,Or.useContext)($b);return e===void 0?void 0:t.get(e)}function rk(){return(0,Or.useContext)($b).setWalk}var ou=S(j(),1);var uk=S(j(),1);var ok=["mail","rupee","bell","cal","check","clock","chart","photo","spark","chat","brain","sun","moon","sunset","note","globe","search","heart","plane","bed","food","walk","pin","trophy","lock","star","leaf","flame","ticket","info","alert"];function D(e){return typeof e=="number"&&isFinite(e)?e:null}function Ub(e,t){let n=e.slice(0,t);return/[\ud800-\udbff]$/.test(n)?n.slice(0,-1):n}function L(e,t=120){if(typeof e!="string")return;let n=e.trim();if(n)return Ub(n,t)}var h5=/^[\s\u001c-\u001f\u0085]*$/;function Sd(e){return[...e.filter(t=>typeof t=="string"&&!h5.test(t)),...e]}function E(e,t=120){for(let n of e){let r=L(n,t);if(r!==void 0)return r}}function nu(e,t){if(e.length<=t)return e;let n=e.slice(0,t-1),r=n.search(/\s\S*$/);return`${(r>t/2?n.slice(0,r):n).replace(/[\s,;:.–—-]+$/,"")}\u2026`}function it(e,t=120){let n=E(e,1/0);return n===void 0?void 0:nu(n,t)}function te(e){return e.find(t=>Array.isArray(t))}function ko(e){if(ok.includes(e))return e}function ik(e){return typeof e=="string"&&/^[0-9a-f]{8}$/.test(e)?e:void 0}function lk(e){if(!(typeof e!="number"||!Number.isInteger(e)||e<1||e>9999))return e}function ru(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="left"||t==="center"||t==="right"?t:void 0}function So(e){if(typeof e=="string"&&/^[a-z][a-z0-9_-]{0,23}$/.test(e))return e}function ke(e){if(typeof e=="string"&&/^https:\/\//.test(e))return e}function au(e,t,n){if(e==null)return;let r=ke(e);return r||t.at(n).drop(`${n} must be an https link; left out`),r}var b5=/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?(?:[/?#]|$)/i;function sk(e){if(typeof e!="string")return;let t=e.trim();if(/^https:\/\//i.test(t)||b5.test(t))return t}function _(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}var zl=class e{path;dropped;constructor(t="",n=[]){this.path=t,this.dropped=n}at(t){let n=this.path?`${this.path}.${t}`:String(t);return new e(n,this.dropped)}drop(t){return this.dropped.push({path:this.path,why:t}),null}};function $(e,t,n,r){return e.length>t&&n.drop(`kept the first ${t} ${r} of ${e.length}`),e.slice(0,t)}function na(e,t=120){return D(e)!==null?String(e):L(e,t)}function za(e,t=120){for(let n of e){let r=na(n,t);if(r!==void 0)return r}}var m5=/@\w[\w-]*:|@(?:diff|staged)\b/,fn="a button's message can't start with / @ or ! or carry @-references";function ze(e){if(typeof e!="string")return!1;let t=e.replace(/[\p{Cf}\p{Cc}]/gu,n=>n===`
`||n==="	"?n:"").trim();return/^[/@!]/.test(t)||m5.test(t)}var jb=()=>{},ue=(0,uk.createContext)({send:async()=>"nowhere",fill:jb}),ck=120,zr={sent:"Sent to chat.",drafted:"In the composer \u2014 press Send.",blocked:"Blocked from sending \u2014 in the composer \u2014 press Send.",failed:"Send failed \u2014 nothing was sent or kept.",closed:"Not sent \u2014 open this board's chat to answer.",nowhere:"No chat here.",unknown:"Delivery unconfirmed \u2014 check this board's chat and composer before retrying."};var dk=S(j(),1),V=(0,dk.createContext)({externalResources:!0,trackerManagement:!0,chatActions:!0,completeDraftedForms:!0});var pk=S(N(),1),g5={mail:'<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',rupee:'<path d="M7 5h10M7 9h10M13 19 8 13h2a4 4 0 0 0 0-8"/>',bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',note:'<path d="M6 4h9l4 4v12H6z"/><path d="M14 4v5h5M9 13h7M9 17h5"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',chart:'<path d="M4 19h16"/><path d="m5 15 4-5 4 3 6-7"/>',photo:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 4 3 3-2 4 3"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',chat:'<path d="M20 12a8 8 0 0 1-11.5 7.2L4 20l1-4.2A8 8 0 1 1 20 12z"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',moon:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',sunset:'<path d="M4 18h16M7 14a5 5 0 0 1 10 0M12 4v3M4.9 8.9l1.4 1.4M19.1 8.9l-1.4 1.4"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',plane:'<path d="M10.5 13.5 3 11l1.5-1.5 7.5 1L16 6.5a2 2 0 0 1 3 3L15 13.5l1 7.5L14.5 22.5 12 15z"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7h3"/>',walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 2.5 2V21M9 12l2-4 3 1 2 3M11 8l-2 5"/>',pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9.5 17h5"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',star:'<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7"/>',flame:'<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-1.5-2-1.5-3C7 10 6 12.5 6 15a6 6 0 0 0 6 6z"/>',ticket:'<path d="M4 8a2 2 0 0 0 0 4v4h16v-4a2 2 0 0 1 0-4V4H4zM14 4v16" transform="translate(0 2) scale(1 .9)"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',alert:'<path d="M12 4.5 21 19.5H3z"/><path d="M12 10.5v4M12 17v.01"/>'};function he({name:e,size:t=16,stroke:n=2}){return(0,pk.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",dangerouslySetInnerHTML:{__html:g5[e]}})}var lr=S(N(),1);function fk({items:e}){let{send:t}=(0,ou.useContext)(ue),{chatActions:n}=(0,ou.useContext)(V);return(0,lr.jsx)("div",{className:"hb-actions",children:e.map((r,a)=>(0,lr.jsxs)("button",{type:"button",className:"hb-pill",title:n?r.run:"No chat here.",disabled:!n,onClick:n?()=>t(r.run):void 0,children:[(0,lr.jsx)(he,{name:"spark",size:14,stroke:2.2}),r.label]},a))})}function hk({label:e,run:t,url:n}){let{send:r}=(0,ou.useContext)(ue),{externalResources:a,chatActions:o}=(0,ou.useContext)(V);return t?(0,lr.jsx)("div",{className:"hb-actions",children:(0,lr.jsxs)("button",{type:"button",className:"hb-pill",title:o?t:"No chat here.",disabled:!o,onClick:o?()=>r(t):void 0,children:[(0,lr.jsx)(he,{name:"spark",size:14,stroke:2.2}),e]})}):(0,lr.jsx)("div",{className:"hb-actions",children:a?(0,lr.jsxs)("a",{className:"hb-pill",href:n,target:"_blank",rel:"noreferrer",children:[(0,lr.jsx)(he,{name:"globe",size:14,stroke:2.2}),e]}):(0,lr.jsxs)("span",{role:"note",children:[e," (link unavailable)"]})})}var x5=3;function bk(e,t){let n=te([e.items,e.buttons]);if(!n)return t.drop("actions needs items");let r=[];return n.forEach((a,o)=>{let i=E([a?.label,a?.text],40),l=E([a?.run,a?.ask,a?.message],300);if(!i||!l){t.at("items").at(o).drop("button needs a label and a run message");return}if(ze(l)){t.at("items").at(o).drop(fn);return}r.push({label:i,run:l})}),r.length?{type:"actions",items:$(r,x5,t,"buttons")}:t.drop("actions has no usable button")}function mk(e,t){let n=E([e.label,e.text],40);if(!n)return t.drop("button needs a label");let r=E([e.run,e.ask,e.message],300),a=ke(e.url);return!r&&!a?t.drop("button needs run or an https url"):ze(r)?t.drop(fn):_({type:"button",label:n,run:r,url:a})}var lu=S(j(),1);function Td(){return typeof navigator<"u"&&navigator.language?navigator.language:"en-US"}function gk(){return/-IN$/.test(Td())}function Ib(e,t){return e.toLocaleString("en-IN",{maximumFractionDigits:t})}function Nd(e,t="%"){if(e==null||!isFinite(e))return"";let n=Math.abs(e).toFixed(1),r=t==="pt"?" pt":"%";return e>0?`\u25B2 ${n}${r}`:e<0?`\u25BC ${n}${r}`:`${n}${r}`}var y5=/^([$₹€£¥])(Cr|K|M|B)?$/,v5=/^([$₹€£¥])(\s?\p{L}[\p{L} .]{0,11})$/u;function ra(e,t){let n=y5.exec(t??""),r=n??v5.exec(t??"");if(!r)return null;let[,a,o=""]=r,i=Math.abs(e),l=i>=1e3?0:n?o?1:2:i>=100?1:2,s=a==="\u20B9"?Ib(i,l):dt(i,{digits:l});return`${e<0?"-":""}${a}${s}${o==="Cr"?" Cr":o}`}function dt(e,{digits:t}={}){let n=Math.abs(e);return t===void 0&&(t=n>=1e3?0:n>=100?1:2),e.toLocaleString(Td(),{maximumFractionDigits:t})}function xk(e,t=Td()){return new Intl.NumberFormat(t,{notation:"compact",maximumSignificantDigits:3}).format(e)}function Ad(e,t=1){return`${dt(e,{digits:t})}%`}function _r(e,t){let n=ra(e,t);if(n!==null)return n;let r=dt(e);if(t==="%")return`${r}%`;if(!t)return r;let a=/^[a-z]{3,}s$/i.test(t);return e===1&&a?`${r} ${t.slice(0,-1)}`:`${r} ${t}`}var iu=S(N(),1);function Q({text:e}){let t=[],n=/\*\*(.+?)\*\*/g,r=0;for(let a of e.matchAll(n))a.index>r&&t.push(e.slice(r,a.index)),t.push((0,iu.jsx)("strong",{children:a[1]},a.index)),r=a.index+a[0].length;return r<e.length&&t.push(e.slice(r)),(0,iu.jsx)(iu.Fragment,{children:t})}var Ge=S(N(),1);function yk({text:e}){return(0,Ge.jsx)("div",{className:"hb-heading",children:(0,Ge.jsx)(Q,{text:e})})}function vk({text:e}){return(0,Ge.jsx)("div",{className:"hb-text",children:(0,Ge.jsx)(Q,{text:e})})}function wk(){return(0,Ge.jsx)("div",{className:"hb-divider",role:"separator"})}function kk({text:e,tone:t}){return(0,Ge.jsx)("div",{className:"hb-badge",children:(0,Ge.jsx)("span",{className:`hb-chip hb-chip-${t??"plain"}`,children:e})})}function Cd({text:e,url:t}){let{externalResources:n}=(0,lu.useContext)(V);return n?(0,Ge.jsx)("div",{className:"hb-link",children:(0,Ge.jsxs)("a",{href:t,target:"_blank",rel:"noreferrer",children:[(0,Ge.jsx)(he,{name:"globe",size:14,stroke:2.2}),e]})}):(0,Ge.jsxs)("div",{className:"hb-text",role:"note",children:[e," (link unavailable)"]})}function Sk({url:e,caption:t}){let{externalResources:n}=(0,lu.useContext)(V),[r,a]=(0,lu.useState)(!1);return n?r?null:(0,Ge.jsxs)("figure",{className:"hb-image",children:[(0,Ge.jsx)("img",{src:e,alt:t??"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>a(!0)}),t&&(0,Ge.jsx)("figcaption",{children:t})]}):(0,Ge.jsxs)("div",{className:"hb-text",role:"note",children:[t&&(0,Ge.jsx)("div",{children:t}),"Image unavailable in this view."]})}function w5(e,t,n){if(e===null)return"no data";if(t===100&&!n)return`${e}%`;let r=ra(e,n);if(r!==null)return`${r} / ${ra(t,n)}`;let a=`${dt(e,{digits:3})} / ${dt(t,{digits:3})}`;return n?`${a} ${n}`:a}function Ed({label:e,value:t,max:n,unit:r}){let a=t===null?0:Math.max(0,Math.min(1,t/n));return(0,Ge.jsxs)("div",{className:"hb-card hb-bar",children:[(0,Ge.jsxs)("div",{className:"hb-bar-head",children:[(0,Ge.jsx)("span",{className:"hb-bar-label",children:e}),(0,Ge.jsx)("span",{className:"hb-bar-amount",children:w5(t,n,r)})]}),(0,Ge.jsx)("div",{className:"hb-bar-track",children:(0,Ge.jsx)("span",{className:"hb-bar-fill",style:{width:`${a*100}%`}})})]})}function Tk(e,t){let n=E([e.text,e.title],80);return n?{type:"heading",text:n}:t.drop("heading needs text")}function Nk(e,t){let n=it([e.text,e.content,e.body],600);return n?{type:"text",text:n}:t.drop("text needs text")}function Ak(){return{type:"divider"}}function k5(e){let t=typeof e=="string"?e.toLowerCase():"";if(["good","success","positive","ok"].includes(t))return"good";if(["warn","warning","bad","negative","danger"].includes(t))return"warn"}function Ck(e,t){let n=it([e.text,e.label],40);return n?_({type:"badge",text:n,tone:k5(e.tone)}):t.drop("badge needs text")}function Ek(e,t){let n=ke(e.url)??ke(e.href);return n?{type:"link",text:E([e.text,e.label,e.title],80)??S5(n),url:n}:t.drop("link needs an https url")}function S5(e){try{return new URL(e).hostname.replace(/^www\./,"")}catch{return e}}function Mk(e,t){let n=ke(e.url)??ke(e.src)??ke(e.image);return n?_({type:"image",url:n,caption:E([e.caption,e.alt,e.title],80)}):t.drop("image needs an https url")}function Md(e,t){let n=E([e.label,e.title],40);if(!n)return t.drop("bar needs a label");let r=D(e.value);if(r===null&&e.value!==null)return t.drop("bar needs a numeric value");let a=D(e.max)??D(e.goal)??D(e.total)??100;return a<=0&&(a=100),_({type:"bar",label:n,value:r,max:a,unit:L(e.unit,12)})}var km=S(j(),1);var Yt=S(j(),1);var T5=/^\d+(?:\.[A-Za-z_]+(?:\.\d+)*)*$/;function Yb(e){return Array.isArray(e)?e.some(Yb):e===null||typeof e!="object"?!1:typeof e.type=="string"?!0:Object.values(e).some(Yb)}function Gb(e,t){if(!t&&Yb(e))return"\u25C7";if(e===null||typeof e!="object")return JSON.stringify(e)??"null";if(Array.isArray(e))return`[${e.map(o=>Gb(o,!1)).join(",")}]`;let n=e,r=typeof n.type=="string"&&typeof n.path=="string"&&T5.test(n.path);return`{${Object.keys(n).filter(o=>!(r&&o==="path")).sort().map(o=>`${JSON.stringify(o)}:${Gb(n[o],!1)}`).join(",")}}`}function Xb(e){let t=Gb(e,!0),n=2166136261;for(let r=0;r<t.length;r++)n^=t.charCodeAt(r),n=Math.imul(n,16777619)>>>0;return n.toString(16)}var N5=0,A5=e=>`${Xb(e)}:~${N5+=1}`,C5=new WeakMap,E5=new WeakMap;function Rd(e,t){C5.set(e,t)}function qb(e){return E5.get(e)}function Rk(e){return A5(e)}function Vb(e){return`k:${e}`}var di=new Map,M5=new Set;var Zb=new Map,Kb=new Map,Fb=new Map,R5=150;function B5(e){let t=e?.state;return t&&typeof t=="object"&&!Array.isArray(t)?{...t}:{}}function Qb(e,t){if(e===t)return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object"||Array.isArray(e)!==Array.isArray(t))return!1;let n=e,r=t,a=Object.keys(n);return a.length===Object.keys(r).length&&a.every(o=>Object.prototype.hasOwnProperty.call(r,o)&&Qb(n[o],r[o]))}async function O5(e,t,n,r){await e(`/blocks/${t}/state`,{method:"PUT",body:{state:r}}),n.confirmed={...r};for(let a of n.failedEdits.keys())Object.prototype.hasOwnProperty.call(r,a)&&n.failedEdits.delete(a)}function Pb(e,t){let n=di.get(t);if(n&&!n.released)return n.loaded;let r={state:{},confirmed:{},failedEdits:n?.failedEdits??new Map,loaded:Promise.resolve({}),saving:n?.saving??Promise.resolve(),ready:!1,released:!1},a=()=>e(`/blocks/${t}/state`),o=n?n.saving.then(a):a();return r.loaded=o.then(i=>{let l=B5(i);r.confirmed=l,Object.assign(r.state,l);for(let[s,u]of r.failedEdits){let c=l[s];Qb(c,u.value)||!Qb(c,u.previous)?di.get(t)===r&&!r.released&&r.failedEdits.delete(s):r.state[s]=u.value}return r.ready=!0,r.state},()=>(di.get(t)===r&&(r.failedEdits.size>0?r.released=!0:di.delete(t)),{})),di.set(t,r),r.loaded}function z5(e){let t=di.get(e);return t!==void 0&&t.ready?t.state:null}async function Bk(e,t,n,r){let a=Pb(e,t),o=di.get(t);if(!o)return;let i=()=>{if(o.ready)return o.state[n]=r,{...o.state}},l=o.ready?Promise.resolve(i()):a.then(i);o.saving=o.saving.then(async()=>{let s=await l;if(s!==void 0)try{await O5(e,t,o,s)}catch{o.failedEdits.set(n,{value:r,previous:o.confirmed[n]})}}).then(()=>{},()=>{}),await o.saving}function Ok(e){return M5.has(e)}function zk(e,t){return e[t]}function _k(e,t){let n=`${e}\0${t}`;return Zb.has(n)?{value:Zb.get(n)}:void 0}function Wb(e,t,n,r,a,o){n!==null&&Zb.set(`${t}\0${n}`,a);let i=z5(t);if(i!==null&&o!=="never"&&(i[r]=a),!e||o==="never")return;if(o==="now"){Bk(e,t,r,a);return}let l=`${t}\0${r}`;Kb.set(l,{rest:e,value:a}),Fb.has(l)||Fb.set(l,setTimeout(()=>{Fb.delete(l);let s=Kb.get(l);if(s!==void 0){Kb.delete(l);let u=l.indexOf("\0");Bk(s.rest,l.slice(0,u),l.slice(u+1),s.value)}},R5))}function Lk(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t].sort((n,r)=>n-r)}function Dk(e,t){if(!Array.isArray(e))return null;let n=new Set;for(let r of e)Number.isInteger(r)&&r>=0&&r<t&&n.add(r);return[...n].sort((r,a)=>r-a)}var aa=(0,Yt.createContext)(null),To=(0,Yt.createContext)(null),oa=(0,Yt.createContext)(""),_a=(0,Yt.createContext)(null);function sr(e){let{rest:t,blockId:n}=(0,Yt.useContext)(ue),r=(0,Yt.useContext)(aa),a=(0,Yt.useContext)(To),o=(0,Yt.useContext)(_a),i=(0,Yt.useContext)(oa),l=r===null?null:JSON.stringify([i,r,e.field??""]),s=n!==void 0&&r!==null&&Ok(n),u=r===null?null:`${r}${e.field??""}`,c=`${e.path??""}${e.field??""}`,p=e.door==="identity",d=e.standaloneDurable===!0&&!p&&e.path!==void 0&&e.path.length>0?c:null,f=(p||s)&&u!==null,h=f&&u!==null?Vb(u):c,x=(0,Yt.useRef)(!1),[v,g]=(0,Yt.useState)(()=>{if(a!==null)return l===null?e.initial():a.has(l)?e.revive(a.get(l))??e.initial():d!==null&&o!==null?e.revive(o.read(d))??e.initial():e.initial();if(n===void 0||u===null||!f)return e.initial();let m=_k(n,u);return m===void 0?e.initial():e.revive(m.value)??e.initial()});return(0,Yt.useEffect)(()=>{if(a!==null||!t||n===void 0||p&&u===null)return;let m=!0;return Pb(t,n).then(y=>{if(!m||x.current||(e.skip?.()??!1))return;let w=zk(y,h);if(w===void 0)return;let k=e.revive(w);k!==null&&(g(k),u!==null&&Wb(void 0,n,u,h,e.stored(k),"never"))}),()=>{m=!1}},[t,n,h,s,a]),[v,(m,y=!0)=>{if(y&&(x.current=!0),g(m),a!==null){if(y&&l!==null){let k=e.stored(m);a.set(l,k),d!==null&&o!==null&&o.edit(d,k)}return}if(n===void 0||!y||p&&u===null)return;let w=t?e.door==="always"?"now":"coalesce":"never";Wb(t,n,u,h,e.stored(m),w)}]}var _5=["line","bar","area","stacked","hbar","combo","pie","donut","scatter","waterfall","histogram","range","gauge","bullet","funnel","pareto","radar","control","bubble","box","treemap"],L5={doughnut:"donut",stackedbar:"stacked",horizontalbar:"hbar",barh:"hbar",hist:"histogram",rangebar:"range",floatingbar:"range",dial:"gauge",speedometer:"gauge",bulletgraph:"bullet",heatmap:"treemap"};function su(e){if(typeof e!="string")return"line";let t=e.toLowerCase().replace(/[\s_-]/g,""),n=_5.find(r=>r===t);return n||(L5[t]??"line")}function _d(e){return e==="stacked"||e==="area"?6:e==="scatter"||e==="bullet"||e==="bubble"?2:e==="box"?8:e==="waterfall"||e==="histogram"||e==="range"||e==="funnel"||e==="pareto"||e==="control"||e==="treemap"||e==="gauge"?1:3}function jk(e,t,n,r,a){return e!=="combo"||t===0?!1:r==="right"?!0:n!==void 0&&n!==a}var Jb="(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sep(t(ember)?)?|oct(ober)?|nov(ember)?|dec(ember)?)\\.?",Od="('?\\d{2}|\\d{4})",Hk=`(fy\\s*)?${Od}([-/]\\d{2,4})?`,D5=["-?\\d+(\\.\\d+)?",`${Jb}(\\s*[-'\u2019/]?\\s*${Od})?`,`\\d{1,2}\\s+${Jb}(,?\\s+${Od})?`,`${Jb}\\s+\\d{1,2}(,?\\s+\\d{4})?`,`q[1-4](\\s*[-'\u2019]?\\s*${Hk})?`,`${Hk}\\s*-?\\s*q[1-4]`,`fy\\s*${Od}([-/]\\d{2,4})?`,"\\d{4}-\\d{2}(-\\d{2}([t ].*)?)?","\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}","(year|yr|month|week|wk|day|hour|hr)s?\\s*\\d+"].map(e=>new RegExp(`^${e}$`,"i"));function H5(e){let t=String(e).trim();return D5.some(n=>n.test(t))}function pi(e){if(e.type!=="bar")return e.type;let{x:t}=e;return t.every(H5)?"bar":t.some(r=>String(r).length>12)||t.length>=2&&t.length<=3||e.series.length===1&&t.length>=9?"hbar":"bar"}function Ll(e){let t=pi(e),n=[e.title?.trim()||e.series[0].name||"Chart",`${t} chart`],r=t!=="pie"&&t!=="donut"&&t!=="hbar";e.xLabel&&(r||t==="hbar")&&n.push(`${e.xLabel}${r?" along the bottom":" along the bars"}`),e.yLabel&&r&&n.push(`${e.yLabel} up the side`);let a=e.series[0].unit??e.unit,o=e.series[0].data.filter(l=>l!==null);if(o.length&&t!=="pie"&&t!=="donut"){let l=em(e.series[0].data),s=l===null?"":`, ${l>=0?"up":"down"} ${Math.abs(l).toFixed(1)}%`;n.push(`${C(o[0],a)} to ${C(o[o.length-1],a)}${s}`)}let i=U5(e);return i.length&&n.push(i.length<=4?`${i.join(", ")} no data`:`${i.length} of ${e.x.length} labels with no data`),e.caveat&&n.push(e.caveat),n.join(". ")}function em(e){let t=e.filter(n=>n!==null);return t.length<2||t[0]===0?null:(t[t.length-1]-t[0])/Math.abs(t[0])*100}var $k=8;function Ik(e,t){let n=[];if(t.forEach((l,s)=>{l!==null&&l>0&&s<e.length&&n.push({label:e[s],value:l})}),n.length<=$k)return{x:n.map(l=>l.label),data:n.map(l=>l.value)};let r=[...n].sort((l,s)=>s.value-l.value),a=new Set(r.slice(0,$k-1)),o=n.filter(l=>a.has(l)),i=0;for(let l of n)a.has(l)||(i+=l.value);return{x:[...o.map(l=>l.label),"Other"],data:[...o.map(l=>l.value),i]}}function Yk(e,t){let n=new Array(t).fill(0),r=new Array(t).fill(0);return e.map(a=>{let o=[];for(let i=0;i<t;i++){let l=a.data[i]??null;l===null?o.push(null):l>=0?(o.push({from:n[i],to:n[i]+l}),n[i]+=l):(o.push({from:r[i],to:r[i]+l}),r[i]+=l)}return o})}function Gk(e,t){let n=null;for(let r of e){let a=r.data[t]??null;a!==null&&(n=(n??0)+a)}return n}function uu(e){let t=[];return e.forEach((n,r)=>{for(let a of n.points??[])zd(a.x)===null||zd(a.y)===null||t.push({series:r,point:a,x:a.x,y:a.y})}),t.sort((n,r)=>n.x-r.x||n.y-r.y||n.series-r.series)}var zd=e=>typeof e=="number"&&isFinite(e)?e:null,tm=e=>typeof e=="number"||typeof e=="string"&&e.trim()!==""&&isFinite(Number(e));function nm(e){let t=e.x.length>0&&e.x.every(tm);return e.x.map((n,r)=>e.labels?.[r]||(t?void 0:String(n))||void 0)}function Ld(e){return e.type==="scatter"?(e.series[0]?.points??[]).flatMap(t=>t.label?[t.label]:[]):e.type==="bubble"?nm(e).map((t,n)=>t??`Point ${n+1}`):e.x.map(String)}function Dd(e){let t=0,n=!1,r=!1;return e.map(a=>{if(n)return null;if(a.total===!0){let l=zd(a.value);return!r&&l!==null&&(t=l),{label:a.label,from:0,to:t,total:!0}}let o=zd(a.value);if(o===null)return n=!0,null;let i={label:a.label,from:t,to:t+o,total:!1};return t+=o,r=!0,i})}var $5=/^(.+?)\s+(?:against|by|vs\.?)\s+(.+)$/i;function cu(e){let t=typeof e=="string"?$5.exec(e.trim()):null;if(!t)return{};let n=Uk(t[1]),r=Uk(t[2]);return r&&n?{x:r,y:n}:{}}function Uk(e){return e.trim().toLowerCase().replace(/[\s:,.?!]+$/,"")||void 0}function _l(e,t){if(!e.length)return{min:0,max:1};let n=Math.min(...e),r=Math.max(...e);t&&(n=Math.min(0,n));let a=(r-n||Math.abs(r)||1)*.08;return{min:t&&n>=0?0:n-a,max:r+a}}function oe(e){return`var(--hb-chart-${e%8+1})`}function Hd(e){let t=e*100;return t<10?`${+t.toFixed(1)}%`:`${Math.round(t)}%`}function rm(e,t){let n=e.filter(a=>a!==null),r=n.reduce((a,o)=>a+o,0);if(!(n.some(a=>a<0)||r<=0))return`${Hd(t/r)} of total`}function Ct(e,t){return e[t].name??(e.length===1?"Value":`Series ${t+1}`)}function U5(e){return e.x.filter((t,n)=>e.series.every(r=>r.data[n]===null||r.data[n]===void 0)).map(String)}function $d(e,t){if(e.type==="scatter"){let i=uu(e.series);return{left:_l(i.map(l=>l.y),!1),right:null,x:_l(i.map(l=>l.x),!1)}}if(t){let i=t.flat().flatMap(l=>l===null?[]:[l.from,l.to]);return{left:_l(i,!0),right:null}}if(e.type==="range"){let i=e.series.flatMap(l=>(l.span??[]).flatMap(s=>s?Bd([s.low,s.high,s.now]):[]));return{left:_l(i.length?i:Bd(e.series[0].data),!1),right:null}}let n=e.series.filter(i=>!i.right).flatMap(i=>Bd(i.data)),r=e.series.filter(i=>i.right).flatMap(i=>Bd(i.data)),a=e.type==="bar"||e.type==="combo"||e.type==="histogram",o=r.length?_l(r,!1):null;return{left:_l(n,a),right:o}}function am(e){let t=0,n=-1,r=-1;return e.forEach((a,o)=>{a!==null&&(t+=a,a>r&&(r=a,n=o))}),{total:t,tallest:n}}function Bd(e){return e.filter(t=>t!==null)}var du=1e5,j5=12;function C(e,t,{full:n=!1}={}){let r=(t?.length??0)>1?ra(e,t):null;if(r!==null)return r;if(t==="%")return Ad(e);let a=Math.abs(e),o=t==="\u20B9"||t==="INR",i=o?"\u20B9":t&&/^[$€£¥]$/.test(t)?t:"",l=!n&&a>=du,s=a>=1e3?0:2,u=l?xk(a,o||gk()?"en-IN":void 0):o?Ib(a,s):dt(a,{digits:s}),c=`${e<0?"-":""}${i}${u}`;return i||!t||t==="pts"||t.length>j5?c:`${c} ${t}`}function pu(e,t,n,{full:r=!1}={}){if(e===null||t===null){let a=e??t;return a===null?"\u2013":C(a,n,{full:r})}return`${C(e,n,{full:r})}\u2013${C(t,n,{full:r})}`}var Kk={min:[1,10],max:[1,10],round:[1,2],abs:[1,1],if:[3,3],emi:[3,3],sip:[3,3],pct:[2,2],prepay_years:[4,4],prepay_interest:[4,4],balance:[4,4],principal_paid:[4,4],interest_paid:[4,4],sip_value:[3,3]};function No(e){return Object.hasOwn(Kk,e)}var Ud=/\s*(?:((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(<=|>=|==|!=|[-+*/^(),<>]))/iy;function I5(e){if(e.length>300)throw new Error("formula too long");let t=[];for(Ud.lastIndex=0;Ud.lastIndex<e.length;){let n=Ud.lastIndex;if(/^\s*$/.test(e.slice(n)))break;let r=Ud.exec(e);if(!r)throw new Error(`can't read "${e.slice(n).trim().slice(0,12)}"`);t.push(r[1]??r[2]??r[3])}return t}function la(e){let t=I5(e),n=0,r=0,a=()=>t[n],o=h=>{let x=t[n];if(h!==void 0&&x!==h)throw new Error(`expected ${h}`);return n+=1,x},i=()=>{if(r+=1,r>30)throw new Error("formula nests too deep")};function l(){let h=s();return["<","<=",">",">=","==","!="].includes(a())?{kind:"binary",op:o(),left:h,right:s()}:h}function s(){let h=u();for(;a()==="+"||a()==="-";)h={kind:"binary",op:o(),left:h,right:u()};return h}function u(){let h=c();for(;a()==="*"||a()==="/";)h={kind:"binary",op:o(),left:h,right:c()};return h}function c(){i();let h;return a()==="-"?(o(),h={kind:"negate",arg:c()}):a()==="+"?(o(),h=c()):h=p(),r-=1,h}function p(){let h=d();return a()==="^"?(o(),{kind:"binary",op:"^",left:h,right:c()}):h}function d(){let h=o();if(h===void 0)throw new Error("formula ends too soon");if(/^[\d.]/.test(h))return{kind:"number",value:Number(h)};if(h==="("){let b=l();return o(")"),b}if(!/^[A-Za-z_]/.test(h))throw new Error(`unexpected "${h}"`);if(a()!=="(")return{kind:"name",name:h};if(!No(h))throw new Error(`unknown helper ${h}()`);o("(");let x=[l()];for(;a()===",";)o(),x.push(l());o(")");let[v,g]=Kk[h];if(x.length<v||x.length>g)throw new Error(`${h}() takes ${v===g?v:`${v}-${g}`} values`);return{kind:"call",fn:h,args:x}}let f=l();if(n<t.length)throw new Error(`unexpected "${t[n]}"`);return f}function ia(e,t=new Set){return e.kind==="name"&&t.add(e.name),e.kind==="negate"&&ia(e.arg,t),e.kind==="binary"&&(ia(e.left,t),ia(e.right,t)),e.kind==="call"&&e.args.forEach(n=>ia(n,t)),[...t]}function jd(e){return{left:e}}function Fk(e,t=1){if(e&&(e.left-=t,e.left<0))throw new Error("too much work")}function fi(e,t,n){try{let r=typeof e=="string"?la(e):e,a=Zk(r,t,n);return Number.isFinite(a)?a:null}catch{return null}}function Zk(e,t,n){Fk(n);let r=a=>Zk(a,t,n);switch(e.kind){case"number":return e.value;case"name":{let a=t.get(e.name);if(a===void 0)throw new Error(`unknown name ${e.name}`);return a}case"negate":return-r(e.arg);case"binary":return Y5(e.op,r(e.left),r(e.right));case"call":return e.fn==="if"?r(e.args[0])!==0?r(e.args[1]):r(e.args[2]):G5(e.fn,e.args.map(r),n)}}function Y5(e,t,n){return e==="+"?t+n:e==="-"?t-n:e==="*"?t*n:e==="/"?Qk(t,n):e==="^"?t**n:{"<":t<n,"<=":t<=n,">":t>n,">=":t>=n,"==":t===n,"!=":t!==n}[e]?1:0}function Qk(e,t){if(t===0)throw new Error("division by zero");return e/t}function G5(e,t,n){switch(e){case"min":return Math.min(...t);case"max":return Math.max(...t);case"abs":return Math.abs(t[0]);case"round":return X5(t[0],t[1]??0);case"pct":return Qk(t[0],t[1])*100;case"emi":return Id(t[0],t[1],t[2]);case"sip":return qk(t[0],t[1],t[2]);case"prepay_years":return Vk(t[0],t[1],t[2],t[3],n).months/12;case"prepay_interest":return Vk(t[0],t[1],t[2],t[3],n).interest;case"balance":return Pk(t[0],t[1],t[2],t[3]);case"principal_paid":return Wk(t[0],t[1],t[2],t[3]);case"interest_paid":return q5(t[0],t[1],t[2],t[3]);case"sip_value":return qk(t[0],t[1],t[2])}throw new Error(`unknown helper ${e}()`)}function X5(e,t){let n=10**Math.round(t);return Math.round(e*n)/n}var Xk=100;function om(e){if(!(e<=Xk))throw new Error(`a loan term is at most ${Xk} years`);return e*12}function Id(e,t,n){let r=om(n);if(r<=0)throw new Error("emi needs a term");let a=t/12/100;if(a===0)return e/r;let o=(1+a)**r;return e*a*o/(o-1)}function qk(e,t,n){let r=n*12,a=t/12/100;return a===0?e*r:e*((1+a)**r-1)/a*(1+a)}function Pk(e,t,n,r){let a=om(n);if(a<=0)throw new Error("balance needs a term");let o=r*12;if(o<=0)return e;if(o>=a)return 0;let i=t/12/100;if(i===0)return e*(1-o/a);let l=(1+i)**o;return Math.max(0,e*l-Id(e,t,n)*(l-1)/i)}function Wk(e,t,n,r){return e-Pk(e,t,n,r)}function q5(e,t,n,r){let a=Math.min(Math.max(r*12,0),n*12);return Id(e,t,n)*a-Wk(e,t,n,r)}function Vk(e,t,n,r,a){if(r<0)throw new Error("the yearly extra can't be negative");let o=Id(e,t,n),i=t/12/100,l=Math.ceil(om(n)),s=e,u=0,c=0;for(;s>.005&&c<l;){Fk(a),c+=1;let p=s*i;u+=p,s=Math.max(0,s+p-o),c%12===0&&(s=Math.max(0,s-r))}return{months:c,interest:u}}var im=200,V5=3,sm=1e6,K5=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function Jk(e,t,n){if(!e||typeof e!="object"||Array.isArray(e))return n.drop("chart must be an object")??void 0;let r=e.x&&typeof e.x=="object"?e.x:{},a=L(r.name,24),o=!a||!K5.test(a)?'x needs a name like "y"':t.includes(a)?`x name "${a}" is an input's id`:No(a)?`x name "${a}" is a helper's name`:null;if(o)return n.drop(o)??void 0;let i=lm(r.from)??0,l=lm(r.to),s=lm(r.step)??1;if(l===null)return n.drop("x needs from, to and step (numbers or formulas)")??void 0;let u=[];if((te([e.series])??[]).forEach((p,d)=>{let f=n.at("series").at(d),h=E([p?.name,p?.label],40),x=E([p?.formula,p?.expr],300);if(!h||!x)return f.drop("series needs a name and a formula");Z5(x,[...t,a],f),u.push({name:h,formula:x})}),!u.length)return n.drop("chart has no usable series")??void 0;let c=su(e.kind);return _({kind:c==="area"||c==="bar"?c:"line",title:E([e.title],80),unit:E([e.unit],12),x:_({name:a,from:i,to:l,step:s,label:F5(E([r.label],40),a)}),series:$(u,V5,n,"series")})}function F5(e,t){if(!e)return;let n=`{${t}}`,r=e.match(/\{[^{}]*\}/g)??[];return(r.length===1?e.replace(r[0],n):e).split(n).map(o=>o.replace(/[{}]/g,"")).join(n).trim()||void 0}function lm(e){return D(e)??L(e,300)??null}function Z5(e,t,n){try{let r=ia(la(e)).filter(a=>!t.includes(a));r.length&&n.drop(`formula uses ${r.join(", ")}, which no input has; leaves gaps`)}catch(r){n.drop(`formula can't be read (${r.message}); leaves gaps`)}}function e2(e,t){let n=jd(sm),r=d=>typeof d=="number"?d:fi(d,t,n),a=r(e.x.from),o=r(e.x.to),i=r(e.x.step);if(a===null||o===null||i===null)return null;let l=Q5(a,o,i);if(!l.length)return null;let s=e.series.map(d=>P5(d.formula)),u=e.series.map((d,f)=>{let h=l.map(x=>{let v=s[f];return v?fi(v,new Map(t).set(e.x.name,x),n):null});return{name:d.name,data:h,right:!1}});if(u.every(d=>d.data.every(f=>f===null)))return null;let c=d=>e.x.label?e.x.label.split(`{${e.x.name}}`).join(String(d)):String(d),p=e.kind==="area"&&u.length>1?"line":e.kind;return _({type:p,title:e.title,x:l.map(c),series:u,unit:e.unit,figure:!1})}function Q5(e,t,n){if(!(n>0)||t<e)return[];let r=i=>Math.floor((t-e)/i+1e-9)+1,a=n;if(r(a)>im&&(a=n*Math.ceil(r(a)/im)),!Number.isFinite(r(a)))return[];let o=Math.min(r(a),im);return Array.from({length:o},(i,l)=>Math.round((e+l*a)*1e9)/1e9)}function P5(e){try{return la(e)}catch{return null}}var en=S(j(),1);var Yd=S(j(),1),Et=(0,Yd.createContext)(!1),Ao=(0,Yd.createContext)(null),sa=(0,Yd.createContext)({remoteImages:!0,openOutside:!0});function Pt(e,t=11){return e.length*t*.6}function Gd(e,t,n){if(e<=1||t<=0)return[0];let r=Math.max(1,Math.ceil(n/t)),a=[];for(let o=0;o<e;o+=r)a.push(o);return a}var W5=96,J5=14,eE=56;function um(e,t,n){let r=Math.min(e/Math.max(t,1),W5),a=Math.min(Math.max(r*.6/n,J5),eE),o=Math.min(a,r*.9/n);return{slot:r,bar:o,start:(e-r*t)/2}}function fu(e,t,n,r,a=4){let o=u=>+u.toFixed(1),i=Math.min(a,t/2,Math.abs(n-r)),l=r<n?1:-1,s=e+t;return`M${o(e)},${o(n)}V${o(r+l*i)}Q${o(e)},${o(r)} ${o(e+i)},${o(r)}H${o(s-i)}Q${o(s)},${o(r)} ${o(s)},${o(r+l*i)}V${o(n)}Z`}var tE=12;function Co(e){let t=[],n=null;return e.forEach((r,a)=>{if(r===null){n=null;return}n||(n={from:a,pts:[]},t.push(n)),n.pts.push(r)}),t}function hi(e,t=!1){if(t)return nE(e);if(e.length>tE)return rE(e);let n=r=>+r.toFixed(1);return e.map(([r,a],o)=>`${o?"L":"M"}${n(r)},${n(a)}`).join("")}function nE(e){if(!e.length)return"";let t=r=>+r.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let r=1;r<e.length;r++)n+=`L${t(e[r][0])},${t(e[r-1][1])}L${t(e[r][0])},${t(e[r][1])}`;return n}function rE(e){if(!e.length)return"";let t=r=>+r.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let r=0;r<e.length-1;r++){let a=e[r-1]??e[r],o=e[r],i=e[r+1],l=e[r+2]??i;n+=` C${t(o[0]+(i[0]-a[0])/6)},${t(o[1]+(i[1]-a[1])/6)} ${t(i[0]-(l[0]-o[0])/6)},${t(i[1]-(l[1]-o[1])/6)} ${t(i[0])},${t(i[1])}`}return n}function Xd(e,t=14,n=1/0){let r=e.map((i,l)=>l).sort((i,l)=>e[i]-e[l]),a=r.map(i=>e[i]);for(let i=1;i<a.length;i++)a[i]=Math.max(a[i],a[i-1]+t);if(a.length&&a[a.length-1]>n){a[a.length-1]=n;for(let i=a.length-2;i>=0;i--)a[i]=Math.min(a[i],a[i+1]-t)}let o=new Array(e.length);return r.forEach((i,l)=>o[i]=a[l]),o}function Kn(e,t,n=3){e===t&&([e,t]=[e-1,t+1]);let r=(t-e)/n,a=10**Math.floor(Math.log10(r)),o=a*([1,2,2.5,5].find(l=>r/a<=l)??10),i=[];for(let l=Math.floor(e/o);l<=Math.ceil(t/o);l++)i.push(+(l*o).toFixed(10));return i}var r2=210,aE=220,cm=10,a2=26,o2=16,qd=8,oE=16,iE=14,lE=12,sE=80,t2=16,Ke=8;function dm(e){return e.type==="line"&&e.tone==="change"&&e.series.length===1}function bi(e){let t=e.find(r=>r!==null)??null,n=e.length-1;for(;n>=0&&e[n]===null;)n--;return{first:t,last:n}}function Vd(e,t,n){if(!dm(e))return oe(t);let r=bi(e.series[0].data).first??n;return n>=r?"var(--hb-good)":"var(--hb-warn)"}var hu=(e,t)=>t.unit??e.unit;function i2(e,t,n){let r=e.x.length,a=e.type==="bar"||e.type==="stacked"||e.type==="combo"||e.type==="histogram"||e.type==="range",o=pi(e),i=o!=="hbar"&&o!=="pie"&&o!=="donut",l=i&&e.xLabel?oE:0,s=i&&e.yLabel?iE:0,u=(e.height??(a?r2:aE))+l+s,c=u-a2-l,p=e.type==="line"?bE(e):[],d=uE(e),f=d.length?Ke+Math.max(...d.map(Z=>Pt(C(Z,e.unit)))):0,h=(a?4:qd)+f,x=p.length?Math.min(110,14+Math.max(...p.map(Z=>Pt(Z.text,11.5)))):0,v=t-(x||(a?4:qd)),g=v-h,b=e.type==="bar"?e.series.length:1,m=um(g,r,b),y=Z=>a?h+m.start+m.slot*(Z+.5):h+(r===1?g/2:g*Z/(r-1)),w=a?m.slot:r>1?g/(r-1):0,k=(e.type==="bar"||e.type==="histogram")&&r*b<=lE&&e.series.every(Z=>Z.data.every(Kt=>Kt===null||Pt(C(Kt,hu(e,Z)),11.5)<=m.slot/b)),T=cm+(k?o2:0)+s,O=({min:Z,max:Kt})=>Ur=>T+(c-T)*(1-(Ur-Z)/(Kt-Z||1)),M=O(d.length?{min:d[0],max:d[d.length-1]}:n.left),B=n.right?O(n.right):M,U=Z=>Z.right?B:M,H=Math.max(...e.x.map(Z=>Pt(String(Z)))),A=a?H+8:Math.max(sE,H+12),Y=Gd(r,w,A),ye=p.map(Z=>M(Z.value)),je=Xd(ye,14,c),I=p.map((Z,Kt)=>({series:Z.series,at:Z.at,text:Z.text,dotY:ye[Kt],y:je[Kt],dot:Vd(e,Z.series,Z.value),ink:e.series.length===1?"var(--hb-ink)":oe(Z.series)}));return{W:t,H:u,left:h,right:v,top:T,base:c,slotted:a,slot:m.slot,bar:m.bar,xAt:y,yAt:M,yOf:U,xLabels:Y,valueLabels:k,ends:I,ticks:d}}function uE(e){if(e.type==="line"&&e.series.length<2)return[];if(e.type!=="line"&&e.type!=="range")return[];let t=e.type==="range"?e.series.flatMap(n=>(n.span??[]).flatMap(r=>r?[r.low,r.high,r.now]:[])).filter(n=>n!==null):e.series.flatMap(n=>n.data.filter(r=>r!==null));return t.length?Kn(Math.min(...t),Math.max(...t)):[]}var cE=6,dE=14,pE=9,fE=6;function l2(e,t,n,r,a){let o=hE(e,t,n),i=r-Math.min(r,...o),l=Math.max(r,...o)-r,s=r-cE,u=r+dE;return i>l?u<=a+fE?u:s:s-pE>=0?s:u}function hE(e,t,n){let r=[];return e.forEach(([a,o],i)=>{a>=t&&a<=n&&r.push(o);let l=e[i+1];if(l)for(let s of[t,n])a<s&&l[0]>s&&r.push(o+(l[1]-o)*(s-a)/(l[0]-a))}),r}function bE(e){let t=e.series.length===1;return e.series.flatMap((n,r)=>{let a=bi(n.data).last;if(a<0)return[];let o=n.data[a],i=Ct(e.series,r),l=t?C(o,hu(e,n)):i.length>t2?`${i.slice(0,t2-1)}\u2026`:i;return[{series:r,at:a,value:o,text:l}]})}function pm(e,t,n){if(e.type==="histogram")return vE(e,t,n);if(e.type==="range")return wE(e,t,n);let r=[],a=n.base,o=0;return e.series.forEach((i,l)=>{let s=i.data[t]??null;s!==null&&(r.push({colour:Vd(e,l,s),name:Ct(e.series,l),value:C(s,hu(e,i),{full:!0})}),o+=Math.max(s,0),a=Math.min(a,n.yOf(i)(e.type==="stacked"||e.type==="area"?o:s)))}),{x:n.xAt(t),y:a,title:String(e.x[t]),rows:r,note:r.length?mE(e,t):"no data"}}function mE(e,t){if(e.series.length!==1||e.type!=="line")return;let n=e.series[0].data,r=n[t]??null,a=n.findIndex(i=>i!==null),o=n[a];if(!(r===null||t<=a||o===0))return`${Nd((r-o)/Math.abs(o)*100)} since start`}var gE=230,xE=30;function n2(e){return Kn(e.min,e.max)}function s2(e,t,n){let r=n2(n.x??{min:0,max:1}),a=n2(n.left),o=gE,i=o-xE,l=cm+6,s=a.length?Ke+Math.max(...a.map(b=>Pt(C(b,e.unit)))):0,u=qd+s,c=t-qd,p=r[0]??0,d=r[r.length-1]??1,f=a[0]??0,h=a[a.length-1]??1,x=b=>u+(c-u)*(b-p)/(d-p||1),v=b=>i-(i-l)*(b-f)/(h-f||1),g=uu(e.series).map(b=>({...b,cx:x(b.x),cy:v(b.y)}));return{W:t,H:o,left:u,right:c,top:l,base:i,xAt:x,yAt:v,xTicks:r,yTicks:a,dots:g}}function fm(e,t,n){let r=n.dots[t],a=cu(e.title),o=e.series[r.series].unit??e.unit;return{x:r.cx,y:r.cy,title:r.point.label??Ct(e.series,r.series),rows:[{colour:oe(r.series),name:`${a.x??"x"} ${C(r.x)}`,value:`${a.y??"y"} ${C(r.y,o,{full:!0})}`}]}}var yE=8;function u2(e,t){let n=Dd(e.series[0]?.points??[]),r=n.length,a=n.flatMap(m=>m===null?[]:[m.from,m.to]),o=a.length?Kn(Math.min(0,...a),Math.max(0,...a)):[0],i=r2,l=i-a2,u=4+(Ke+Math.max(...o.map(m=>Pt(C(m,e.unit))))),c=t-4,p=um(c-u,r,1),d=m=>u+p.start+p.slot*(m+.5),f=n.filter(m=>m!==null),h=f.map(m=>Kd(m,e.unit)),x=f.length<=yE&&h.every(m=>Pt(m,11.5)<=p.slot-4),v=cm+(x?o2:0),g=m=>l-(l-v)*(m-o[0])/(o[o.length-1]-o[0]||1),b=e.x.map(m=>nu(String(m),Math.max(6,Math.floor((p.slot-6)/(11*.6)))));return{W:t,H:i,left:u,right:c,top:v,base:l,slot:p.slot,bar:p.bar,xAt:d,yAt:g,ticks:o,valueLabels:x,labels:b,bars:n}}function Kd(e,t){if(e.total)return C(e.to,t);let n=e.to-e.from;return`${n>0?"+":""}${C(n,t)}`}function hm(e,t,n){let r=n.bars[t],a=e.series[0]?.unit??e.unit,i=r.to-r.from>=0;return{x:n.xAt(t),y:n.yAt(Math.max(r.from,r.to)),title:String(e.x[t]),rows:[{colour:r.total?oe(0):i?"var(--hb-good)":"var(--hb-warn)",name:r.total?"Total":i?"\u25B2 increase":"\u25BC decrease",value:Kd(r,a)}],note:`balance ${C(r.to,a,{full:!0})}`}}function vE(e,t,n){let r=e.series[0],a=r.data[t]??null,o=a===null?[]:[{colour:oe(0),name:r.name??"Count",value:C(a,hu(e,r),{full:!0})}];return{x:n.xAt(t),y:a===null?n.base:n.yAt(a),title:String(e.x[t]),rows:o,note:a===null?"not counted":void 0}}function wE(e,t,n){let r=e.series[0],a=r.span?.[t]??{low:null,high:null,now:null},o=hu(e,r),l=a.low!==null&&a.high!==null?[{colour:oe(0),name:r.name??"Range",value:pu(a.low,a.high,o,{full:!0})}]:[],s=[a.high,a.now].flatMap(u=>u===null?[]:[n.yAt(u)]);return{x:n.xAt(t),y:s.length?Math.min(...s):n.base,title:String(e.x[t]),rows:l,note:kE(a,o)}}function kE(e,t){if(e.now===null)return e.low===null?"no window":void 0;let n=`now ${C(e.now,t,{full:!0})}`;return e.low===null||e.high===null?n:e.now<e.low?`${n}, below the band`:e.now>e.high?`${n}, above the band`:n}var Fd=S(j(),1),SE=560;function Wt(e){let[t,n]=(0,Fd.useState)(0);return(0,Fd.useLayoutEffect)(()=>{let r=e.current;if(!r)return;let a=()=>n(Math.round(r.getBoundingClientRect().width));if(a(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(a);return o.observe(r),()=>o.disconnect()},[e]),t||SE}function TE(e,t,n,r=!1){let a=t==="ArrowRight"||r&&t==="ArrowDown",o=t==="ArrowLeft"||r&&t==="ArrowUp";if(t==="Escape")return null;if(a)return e===null?0:Math.min(n-1,e+1);if(o)return e===null?n-1:Math.max(0,e-1)}function ur(e,t,n,r=!1,a){return{tabIndex:0,onKeyDown:o=>{if(a&&(o.key==="Enter"||o.key===" ")){o.preventDefault(),a();return}let i=TE(t,o.key,e,r);i!==void 0&&(o.preventDefault(),n(i))},onBlur:o=>{o.relatedTarget&&n(null)}}}var La=S(j(),1);var Ul=S(j(),1);var Rn=S(j(),1);var Zd=S(j(),1),p2=S(N(),1),c2=(0,Zd.createContext)({board:void 0,text:void 0});function Dl({board:e,text:t,children:n}){return(0,p2.jsx)(c2.Provider,{value:{board:e,text:t},children:n})}function d2(){return(0,Zd.useContext)(c2)}var NE=new Set(["link","button","calendar_add"]),AE=new Set(["link","calendar_add"]);function f2(e,t){let n=[],r=bm(e,t,n),a,o=r[0];t.remoteImages&&o?.type==="images"&&(a=o.images,r.shift());let i=r.length;for(;i>0&&NE.has(r[i-1].type);)i-=1;let l=r.slice(0,i),s=r.slice(i),u,c=l.findIndex(mm);if(c>=0){let[p]=l.splice(c,1);u=p.rows.map(([d,f])=>[d??"",f??""])}return{...a&&{collage:a},...n.length&&{captions:n},...u&&{facts:u,factsAt:c},body:l,actions:s}}function h2(e,t){let n=[];return{blocks:bm(e,t,n),captions:n}}function bm(e,t,n){let r=[],a=!t.remoteImages,o=!t.openOutside;for(let i of e)if(!(!t.openOutside&&AE.has(i.type))){if(o&&i.type==="button"&&i.url){if(i.run){let{url:l,...s}=i;r.push(s)}continue}if(!t.remoteImages&&i.type==="images"){for(let l of i.images)l.caption&&n.push(l.caption);continue}if(!t.remoteImages&&i.type==="image"){i.caption&&n.push(i.caption);continue}if(!t.remoteImages&&i.type==="person"&&i.image){let{image:l,...s}=i;r.push(s);continue}if(i.type==="list"&&i.items.some(l=>a&&l.image||o&&l.url)){r.push({...i,items:i.items.map(({image:l,url:s,...u})=>({...u,...l&&!a?{image:l}:{},...s&&!o?{url:s}:{}}))});continue}if(i.type==="row"||i.type==="section"){let l=bm(i.children,t,n);if(!l.length)continue;r.push(l.length===i.children.length&&l.every((s,u)=>s===i.children[u])?i:{...i,children:l});continue}r.push(i)}return r}function mm(e){return e.type==="table"&&!("structured"in e)&&!e.caption&&!e.highlight&&e.columns.length===2&&e.columns.every(t=>!t.trim())&&e.rows.length<=8}var Eo=S(j(),1);var b2=S(j(),1),Hl=class{constructor(t){this.ownerAvailable=t}ownerAvailable;active=!1;pending=new Map;records=new Map;listeners=new Set;available(){return this.active&&this.ownerAvailable()}activate(){this.active=!0}dispose(){this.active=!1,this.pending.clear(),this.records.clear()}getRecord(t){return this.records.get(t)??null}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});begin(t,n){if(!this.active||!this.ownerAvailable()||t.length===0)return null;let r={},a={...n,rows:[...n.rows]};return this.pending.set(r,{path:t,record:a}),r}finish(t,n,r){let a=this.pending.get(t);if(this.pending.delete(t),!a||!this.active||!this.ownerAvailable()||n!=="sent")return;let{path:o,record:i}=a;this.records.set(o,i);for(let l of[...this.listeners])if(this.listeners.has(l))try{l()}catch{}this.active&&this.ownerAvailable()&&this.records.get(o)===i&&r?.(o,i)}},mi=(0,b2.createContext)(null),m2=()=>()=>{};var gi=S(N(),1);function Qd({children:e}){let t=(0,Eo.useContext)(To)!==null;return(0,gi.jsx)(Et.Provider,{value:!0,children:t?(0,gi.jsx)(CE,{children:e}):e})}function CE({children:e}){let t=(0,Eo.useContext)(mi),[n]=(0,Eo.useState)(()=>new Map),[r]=(0,Eo.useState)(()=>new Hl(()=>t?.available()??!1));return(0,Eo.useLayoutEffect)(()=>(r.activate(),()=>{r.dispose(),n.clear()}),[r,n]),(0,gi.jsx)(_a.Provider,{value:null,children:(0,gi.jsx)(To.Provider,{value:n,children:(0,gi.jsx)(oa.Provider,{value:"",children:(0,gi.jsx)(mi.Provider,{value:r,children:e})})})})}var g2=0,$l=[];function Mo(){return $l.push(++g2),g2}function Ro(e){let t=$l.indexOf(e);t>=0&&$l.splice(t,1)}function ua(e){return $l.length>0&&$l[$l.length-1]===e}var pt=S(N(),1),cr={line:"Point",bar:"Column",area:"Point",stacked:"Part",hbar:"Row",combo:"Point",pie:"Slice",donut:"Slice",scatter:"Point",waterfall:"Step",histogram:"Bin",range:"Span",gauge:"Reading",bullet:"Row",funnel:"Stage",pareto:"Category",radar:"Axis",control:"Reading",bubble:"Bubble",box:"Group",treemap:"Tile"},EE='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function x2({detail:e,onClose:t,info:n,ask:r}){let a=(0,Rn.useRef)(null),o=(0,Rn.useRef)(null),i=(0,Rn.useContext)(Ao),l=(0,Rn.useContext)(sa),s=(0,Rn.useMemo)(()=>n?h2(n,l):void 0,[n,l]),{fill:u,canFill:c}=(0,Rn.useContext)(ue),{chatActions:p}=(0,Rn.useContext)(V),d=(0,Rn.useRef)(0);return(0,Rn.useEffect)(()=>{let f=Mo();return d.current=f,()=>Ro(f)},[]),(0,Rn.useEffect)(()=>{a.current?.focus();let f=h=>{if(h.key==="Escape"){if(!ua(d.current))return;h.stopImmediatePropagation(),t()}else if(h.key==="Tab"){if(!ua(d.current))return;h.preventDefault(),h.stopImmediatePropagation();let x=[...o.current?.querySelectorAll(EE)??[]],v=x.indexOf(document.activeElement),g=v<0?0:(v+(h.shiftKey?-1:1)+x.length)%x.length;x[g]?.focus()}};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[t]),(0,pt.jsxs)("div",{ref:o,className:"hb-chart-detail",role:"dialog","aria-modal":"true","aria-label":`Chart details: ${e.datum}`,onClick:f=>f.target===f.currentTarget&&t(),children:[(0,pt.jsx)("button",{ref:a,type:"button",className:"hb-overlay-close","aria-label":"Close chart details",onClick:t,children:(0,pt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:(0,pt.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})}),(0,pt.jsxs)("div",{className:"hb-chart-detail-card",children:[(0,pt.jsxs)("div",{className:"hb-chart-detail-where",children:[e.kind,e.chartTitle?` \xB7 ${e.chartTitle}`:""]}),(0,pt.jsx)("div",{className:"hb-chart-detail-title",children:e.datum}),e.rows.map((f,h)=>(0,pt.jsxs)("div",{className:"hb-detail-row",children:[(0,pt.jsx)("i",{style:{background:f.colour}}),(0,pt.jsx)("span",{className:"hb-detail-name",children:f.name}),(0,pt.jsx)("b",{className:"hb-detail-value",children:f.value})]},h)),e.note&&(0,pt.jsx)("div",{className:"hb-detail-note",children:e.note}),s&&i&&(s.blocks.length>0||s.captions.length>0)&&(0,pt.jsx)("div",{className:"hb-chart-detail-info",children:(0,pt.jsx)(Dl,{children:(0,pt.jsxs)(Qd,{children:[s.captions.length>0&&(0,pt.jsx)("p",{className:"hb-info-captions",children:s.captions.join(" \xB7 ")}),i(s.blocks)]})})}),r&&(!p||u!==jb&&c!==!1)&&(0,pt.jsx)("button",{type:"button",className:"hb-pill hb-chart-detail-ask",disabled:!p,title:p?void 0:"No chat here.",onClick:p?()=>{u(r),t()}:void 0,children:"Ask about this point"}),e.source&&(0,pt.jsx)("div",{className:"hb-detail-source",children:e.source})]})]})}var y2=S(N(),1),bu=(0,Ul.createContext)(void 0),ME=(e,t,n=[],r=n.length)=>{let a=n.slice(0,10),o=Math.max(0,r-a.length),i=a.length?`${a.join(", ")}${o?` and ${o} more`:""}`:o?`and ${o} more`:"";return`Tell me more about ${e}${t?` in "${t}"`:""}${r?` (${r}): ${i}`:""}`};function RE(e){let t=n=>{for(let r of n){if(r.type==="table"){let a=r,o=a.rows??[],i=a.columns?.[0]?.id;return{names:o.map(s=>Array.isArray(s)?s[0]:(i===void 0?void 0:s.cells?.[i])?.text??"").filter(Boolean),total:o.length}}if(r.type==="list"){let o=(r.items??[]).map(i=>i.title??i.text).filter(Boolean);return{names:o,total:o.length}}if(["row","section","grid","columns"].includes(r.type)){let a=t(r.children??[]);if(a)return a}}};return t(e)??{names:[],total:0}}function dr({detail:e,onClose:t}){let n=(0,Ul.useContext)(bu),[r]=(0,Ul.useState)(n),a=e.x,o=r&&a!==void 0&&Object.hasOwn(r,a)?r[a]:void 0,i=o?RE(o):{names:[],total:0},{names:l,total:s}=i,u=a!==void 0?ME(e.datum,e.chartTitle,l,s):void 0;return(0,y2.jsx)(x2,{detail:e,onClose:t,info:o,ask:u})}var hn=S(N(),1),gm=12;function BE(e,t,n,r,a){let o=e+gm;o+n>a-2&&(o=Math.max(2,e-gm-n));let i=t-r-gm;return i<-8&&(i=t+14),{left:o,top:i}}function pr({tip:e}){let t=(0,La.useRef)(null),[n,r]=(0,La.useState)(e);e&&e!==n&&r(e);let a=e??n,o=(0,La.useContext)(bu),l=!(0,La.useContext)(Et)&&!!o&&a?.key!==void 0&&Object.hasOwn(o,a.key);return(0,La.useLayoutEffect)(()=>{let s=t.current;if(!s||!e)return;let u=s.offsetParent,{left:c,top:p}=BE(e.x,e.y,s.offsetWidth,s.offsetHeight,u?.clientWidth??0);s.style.left=`${c}px`,s.style.top=`${p}px`},[e]),(0,hn.jsx)("div",{ref:t,className:`hb-tip${e?" hb-tip-on":""}`,role:"status","aria-live":"polite",children:a&&(0,hn.jsxs)(hn.Fragment,{children:[(0,hn.jsx)("div",{className:"hb-tip-title",children:a.title}),a.rows.map((s,u)=>(0,hn.jsxs)("div",{className:"hb-tip-row",children:[(0,hn.jsx)("i",{style:{background:s.colour}}),(0,hn.jsx)("span",{className:"hb-tip-name",children:s.name}),(0,hn.jsx)("b",{className:"hb-tip-value",children:s.value})]},u)),a.note&&(0,hn.jsx)("div",{className:"hb-tip-note",children:a.note}),l&&(0,hn.jsxs)("div",{className:"hb-tip-more",children:[(0,hn.jsx)("span",{className:"hb-tip-tap",children:"Tap for details"}),(0,hn.jsx)("span",{className:"hb-tip-click",children:"Click for details"})]})]})})}var xi=S(N(),1);function yi({series:e,at:t,unit:n}){return(0,xi.jsx)("div",{className:"hb-legend",children:e.map((r,a)=>{let o=t===void 0?null:r.data[t]??null;return(0,xi.jsxs)("span",{className:"hb-legend-item",children:[(0,xi.jsx)("i",{className:"hb-legend-dot",style:{background:oe(a)}}),Ct(e,a),o!==null&&(0,xi.jsx)("span",{className:"hb-legend-value",children:C(o,r.unit??n)}),r.right&&(0,xi.jsx)("span",{className:"hb-legend-note",children:"(right scale)"})]},a)})})}var Me=S(N(),1);function v2({spec:e,layout:t,gid:n,hover:r}){let{xAt:a,yAt:o,left:i,right:l,top:s,base:u}=t,c=e.series.length===1,p=dm(e)?bi(e.series[0].data).first:null,d=o(0),f=!c&&d>s&&d<u;return(0,Me.jsxs)("g",{children:[t.ticks.length?(0,Me.jsx)(xm,{spec:e,layout:t}):(0,Me.jsx)("line",{x1:i,x2:l,y1:u,y2:u,className:"hb-chart-rule"}),f&&(0,Me.jsx)("line",{x1:i,x2:l,y1:d,y2:d,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),p!==null&&(0,Me.jsx)(_E,{spec:e,layout:t,gid:n,start:p}),e.series.map((h,x)=>{let v=Co(zE(h.data,t));if(!v.length)return null;let g=p!==null?`url(#change-${n})`:oe(x),b=bi(h.data).last;return(0,Me.jsxs)("g",{children:[v.filter(m=>m.pts.length>1).map((m,y)=>(0,Me.jsx)("path",{d:hi(m.pts,e.stepped),fill:"none",stroke:g,strokeWidth:c?2.25:1.75,strokeLinejoin:"round",strokeLinecap:"round",pathLength:1,strokeDasharray:"1",strokeDashoffset:"1",className:"hb-chart-line hb-chart-draw"},y)),v.filter(m=>m.pts.length===1&&m.from!==b).map((m,y)=>(0,Me.jsx)("circle",{cx:m.pts[0][0],cy:m.pts[0][1],r:"2.5",fill:g,className:"hb-chart-dot"},y))]},x)}),t.ends.map(h=>(0,Me.jsxs)("g",{children:[(0,Me.jsx)("circle",{cx:a(h.at),cy:h.dotY,r:"3.5",fill:h.dot,className:"hb-chart-dot"}),(0,Me.jsx)("text",{x:a(h.at)+8,y:h.y+4,className:"hb-chart-end",style:{fill:h.ink},children:h.text})]},h.series)),r!==null&&(0,Me.jsxs)("g",{children:[(0,Me.jsx)(ym,{layout:t,at:r}),e.series.map((h,x)=>{let v=h.data[r]??null;return v===null?null:(0,Me.jsx)("circle",{cx:a(r),cy:o(v),r:"4",fill:Vd(e,x,v),className:"hb-chart-dot"},x)})]})]})}function xm({spec:e,layout:t}){let{left:n,right:r,yAt:a}=t;return(0,Me.jsx)("g",{children:t.ticks.map(o=>(0,Me.jsxs)("g",{children:[(0,Me.jsx)("line",{x1:n,x2:r,y1:a(o),y2:a(o),className:"hb-chart-rule"}),(0,Me.jsx)("text",{x:n-Ke,y:a(o)+4,textAnchor:"end",className:"hb-chart-tick",children:C(o,e.unit)})]},o))})}function OE(e,{xAt:t,yAt:n}){return e.flatMap((r,a)=>r===null?[]:[[t(a),n(r)]])}function zE(e,{xAt:t,yAt:n}){return e.map((r,a)=>r===null?null:[t(a),n(r)])}function _E({spec:e,layout:t,gid:n,start:r}){let{left:a,right:o,top:i,base:l,yAt:s}=t,u=s(r),c=Math.min(1,Math.max(0,(u-i)/(l-i||1))),p=`Start ${C(r,e.series[0].unit??e.unit)}`,d=l2(OE(e.series[0].data,t),a,a+2+Pt(p),u,l);return(0,Me.jsxs)("g",{children:[(0,Me.jsx)("defs",{children:(0,Me.jsxs)("linearGradient",{id:`change-${n}`,gradientUnits:"userSpaceOnUse",x1:"0",x2:"0",y1:i,y2:l,children:[(0,Me.jsx)("stop",{offset:c,style:{stopColor:"var(--hb-good)"}}),(0,Me.jsx)("stop",{offset:c,style:{stopColor:"var(--hb-warn)"}})]})}),(0,Me.jsx)("line",{x1:a,x2:o,y1:u,y2:u,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),(0,Me.jsx)("text",{x:a+2,y:d,className:"hb-chart-axis hb-chart-halo",children:p})]})}function ym({layout:e,at:t}){let n=e.xAt(t);return(0,Me.jsx)("line",{x1:n,x2:n,y1:e.top,y2:e.base,className:"hb-chart-rule-strong"})}var ge=S(N(),1),LE=2,vi=(e,t)=>e===null||e===t?1:.55;function w2({x:e,width:t,zero:n}){let r=Math.min(4,t);return(0,ge.jsx)("rect",{x:e+(t-r)/2,y:n-4,width:r,height:8,rx:"1",className:"hb-chart-gap"})}function Pd({layout:e}){let t=e.yAt(0);return(0,ge.jsx)("line",{x1:e.left,x2:e.right,y1:t,y2:t,className:"hb-chart-rule-strong"})}function k2({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t,i=e.series.length,l=a(0);return(0,ge.jsxs)("g",{children:[e.series.map((s,u)=>s.data.map((c,p)=>{let d=r(p)-o*i/2+u*o,f=i>1?o-LE:o;if(c===null)return(0,ge.jsx)("g",{opacity:vi(n,p),children:(0,ge.jsx)(w2,{x:d,width:f,zero:l})},`${u}-${p}`);let h=a(c);return(0,ge.jsxs)("g",{opacity:vi(n,p),children:[(0,ge.jsx)("path",{d:fu(d,f,l,h),fill:oe(u),className:"hb-chart-bar"}),t.valueLabels&&(0,ge.jsx)("text",{x:d+f/2,y:c<0?h+14:h-6,textAnchor:"middle",className:"hb-chart-value",children:C(c,s.unit??e.unit)})]},`${u}-${p}`)})),(0,ge.jsx)(Pd,{layout:t})]})}function S2({bands:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t;return(0,ge.jsxs)("g",{children:[e.map((i,l)=>i.map((s,u)=>s===null||s.from===s.to?null:(0,ge.jsx)("rect",{x:r(u)-o/2,y:Math.min(a(s.from),a(s.to)),width:o,height:Math.max(Math.abs(a(s.from)-a(s.to))-2,1),rx:"3",fill:oe(l),opacity:vi(n,u)},`${l}-${u}`))),(0,ge.jsx)(Pd,{layout:t})]})}function T2({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t,i=a(0);return(0,ge.jsxs)("g",{children:[e.series[0].data.map((l,s)=>l===null?(0,ge.jsx)("g",{opacity:vi(n,s),children:(0,ge.jsx)(w2,{x:r(s)-o/2,width:o,zero:i})},s):(0,ge.jsx)("path",{d:fu(r(s)-o/2,o,i,a(l)),fill:oe(0),opacity:vi(n,s),className:"hb-chart-bar"},s)),(0,ge.jsx)(Pd,{layout:t}),e.series.slice(1).map((l,s)=>{let u=t.yOf(l),c=l.data.map((f,h)=>f===null?null:[r(h),u(f)]),p=Co(c);if(!p.length)return null;let d=oe(s+1);return(0,ge.jsxs)("g",{children:[p.filter(f=>f.pts.length>1).map((f,h)=>(0,ge.jsx)("path",{d:hi(f.pts,e.stepped),fill:"none",stroke:d,strokeWidth:"2.25",strokeLinejoin:"round",strokeLinecap:"round"},h)),p.flatMap(f=>f.pts).map(([f,h],x)=>(0,ge.jsx)("circle",{cx:f,cy:h,r:"3.5",fill:d,className:"hb-chart-dot"},x))]},s)})]})}function N2({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,slot:o}=t,i=a(0),l=Math.max(o-1,1),s=e.series[0].unit??e.unit;return(0,ge.jsxs)("g",{children:[e.series[0].data.map((u,c)=>u===null?null:(0,ge.jsxs)("g",{opacity:vi(n,c),children:[u!==0&&(0,ge.jsx)("rect",{x:r(c)-l/2,y:Math.min(a(u),i),width:l,height:Math.max(Math.abs(i-a(u)),1),rx:"2",fill:oe(0),className:"hb-chart-bar"}),t.valueLabels&&(0,ge.jsx)("text",{x:r(c),y:a(u)-6,textAnchor:"middle",className:"hb-chart-value",children:C(u,s)})]},c)),(0,ge.jsx)(Pd,{layout:t})]})}function A2({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o,left:i,right:l,base:s}=t;return(0,ge.jsxs)("g",{children:[(0,ge.jsx)("line",{x1:i,x2:l,y1:s,y2:s,className:"hb-chart-rule"}),(e.series[0].span??[]).map((u,c)=>{if(!u||u.low===null&&u.high===null&&u.now===null)return null;let p=r(c),d=u.low,f=u.high;return(0,ge.jsxs)("g",{opacity:vi(n,c),children:[d!==null&&f!==null&&(0,ge.jsx)("rect",{x:p-o/2,y:a(f),width:o,height:Math.max(a(d)-a(f),1),rx:"3",fill:oe(0),className:"hb-chart-band"}),u.now!==null&&(0,ge.jsx)("circle",{cx:p,cy:a(u.now),r:"4",fill:oe(0),className:"hb-chart-dot"})]},c)})]})}var Da=S(N(),1);function C2({bands:e,layout:t}){return(0,Da.jsxs)("g",{children:[(0,Da.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),e.map((n,r)=>(0,Da.jsx)(DE,{bands:n,layout:t,colour:oe(r)},r))]})}function DE({bands:e,layout:t,colour:n}){let r=e.map((a,o)=>a===null?null:[t.xAt(o),t.yAt(a.to)]);return(0,Da.jsx)("g",{children:Co(r).filter(a=>a.pts.length>1).map((a,o)=>{let i=a.pts.map((u,c)=>t.yAt(e[a.from+c].from)),l=hi(a.pts.map(([u],c)=>[u,i[c]]).reverse()).replace(/^M/,"L"),s=hi(a.pts);return(0,Da.jsxs)("g",{children:[(0,Da.jsx)("path",{d:`${s} ${l} Z`,fill:n,fillOpacity:".3"}),(0,Da.jsx)("path",{d:s,fill:"none",stroke:n,strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round"})]},o)})})}var fr=S(j(),1);function E2(e){let t=e.series.flatMap(o=>o.data.filter(i=>i!==null)),n=Math.min(0,...t),r=Math.max(0,...t),a=r-n||1;return{lo:n,hi:r,span:a,zeroAt:-n/a*100}}function M2(e,t,n){let r=Math.max(Math.abs(e)/t*100,1.5);return{left:e<0?n-r:n,width:r}}var Fe=S(N(),1);function R2({spec:e}){let[t,n]=(0,fr.useState)(null),[r,a]=(0,fr.useState)(null),[o,i]=(0,fr.useState)(null),l=(0,fr.useContext)(Et),s=(0,fr.useRef)(null),u=(0,fr.useRef)(null),c=(0,fr.useRef)([]),{lo:p,span:d,zeroAt:f}=E2(e),h=e.series.length===1,x=p<0,v=(B,U)=>!h||!x?oe(B):U>=0?"var(--hb-good)":"var(--hb-warn)",g=B=>e.series[B].unit??e.unit,b=B=>M2(B,d,f);function m(B){let U=[];return e.series.forEach((H,A)=>{let Y=H.data[B]??null;Y!==null&&U.push({colour:v(A,Y),name:Ct(e.series,A),value:C(Y,g(A),{full:!0})})}),U}function y(B){a(B);let U=B===null?null:c.current[B];if(B===null||!U||!s.current)return n(null);let H=f;e.series.forEach(ye=>{let je=ye.data[B]??null;if(je===null)return;let{left:I,width:Z}=b(je);H=Math.max(H,I+Z)});let A=U.getBoundingClientRect(),Y=s.current.getBoundingClientRect();n({x:A.left-Y.left+A.width*H/100,y:A.top-Y.top,title:String(e.x[B]),rows:m(B),key:String(e.x[B])})}function w(B){y(B),!l&&i({at:B,detail:{datum:String(e.x[B]),x:String(e.x[B]),chartTitle:e.title,kind:cr.hbar,rows:m(B),source:e.source}})}let k=()=>{i(null),u.current?.focus()},T=B=>{(B!==null||!o)&&y(B)},O=B=>r===null||r===B?1:.55,M=B=>({onPointerEnter:()=>T(B),onPointerDown:()=>T(B),onClick:()=>w(B)});return(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Fe.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!h&&(0,Fe.jsx)(yi,{series:e.series}),(0,Fe.jsxs)("div",{ref:s,className:"hb-hbar-box",children:[(0,Fe.jsx)("div",{ref:u,className:`hb-hbar-grid${h?"":" hb-hbar-many"}`,role:"img","aria-label":Ll(e),style:e.height?{minHeight:e.height}:void 0,...ur(e.x.length,r,T,!0,()=>r!==null&&w(r)),onPointerLeave:()=>T(null),children:e.x.map((B,U)=>(0,Fe.jsxs)(fr.Fragment,{children:[(0,Fe.jsx)("div",{className:"hb-hbar-label",...M(U),children:B}),(0,Fe.jsx)("div",{className:"hb-hbar-tracks",ref:H=>{c.current[U]=H},...M(U),children:e.series.map((H,A)=>{let Y=H.data[U]??null,ye=Y===null?null:b(Y);return(0,Fe.jsxs)("div",{className:"hb-hbar-track",children:[x&&(0,Fe.jsx)("div",{className:"hb-hbar-zero",style:{left:`${f}%`}}),Y!==null&&ye&&(0,Fe.jsx)("div",{className:"hb-hbar-bar",style:{left:`${ye.left}%`,width:`${ye.width}%`,background:v(A,Y),opacity:O(U)}})]},A)})}),(0,Fe.jsx)("div",{className:"hb-hbar-values",...M(U),children:e.series.map((H,A)=>{let Y=H.data[U]??null,ye=h&&x&&Y!==null?Y>=0?" hb-hbar-up":" hb-hbar-down":"";return(0,Fe.jsx)("span",{className:`hb-hbar-value${ye}`,children:Y===null?"\u2013":C(Y,g(A))},A)})})]},U))}),(0,Fe.jsx)(pr,{tip:t})]}),e.xLabel&&(0,Fe.jsx)("div",{className:"hb-chart-axis-note",children:e.xLabel}),e.caveat&&(0,Fe.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Fe.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,Fe.jsx)(dr,{detail:o.detail,onClose:k})]})}var Jt=(e,t,n)=>Math.min(n,Math.max(t,e)),gu=e=>e.filter(t=>typeof t=="number"&&isFinite(t)),Bo=e=>e.series[0]?.unit??e.unit;function xu(e,t,n=11){if(Pt(e,n)<=t)return e;let r=Math.max(1,Math.floor(t/(n*.6))-1);return r>=e.length?e:`${e.slice(0,r).trimEnd()}\u2026`}function HE(e,t){let n=C(Math.abs(e),t);return e>0?`+${n}`:e<0?`\u2212${n}`:n}var ca=(e,t=11)=>e.reduce((n,r)=>Math.max(n,Pt(r,t)),0);function $E(e,t){return t<=1?"var(--hb-accent)":e===0?"var(--hb-bad)":e===t-1?"var(--hb-good)":"var(--hb-warn)"}function B2(e,t){let n=e.series[0]?.data[0]??null,r=typeof n=="number"&&isFinite(n)?n:null,a=typeof e.min=="number"?e.min:0,o=typeof e.target=="number"?e.target:void 0,i=typeof e.max=="number"&&e.max>a?e.max:Math.max(a+1,r??0,o??0),l=g=>Jt((g-a)/(i-a||1),0,1),s=Jt(Math.round(Math.min(t/2,150)*.2),12,26),u=Math.max(40,Math.min(t/2-s/2-4,150)),c=t/2,p=Math.round(u+s/2+6),d=(g,b=u)=>{let m=Math.PI*(1-g);return[c+b*Math.cos(m),p-b*Math.sin(m)]},f=(g,b)=>{let[m,y]=d(g),[w,k]=d(b);return`M ${m.toFixed(2)} ${y.toFixed(2)} A ${u} ${u} 0 0 1 ${w.toFixed(2)} ${k.toFixed(2)}`},h=(e.bands??[]).map(l),x=h.map((g,b)=>({from:b===0?0:h[b-1],to:g,tone:$E(b,h.length)})).filter(g=>g.to>g.from),v=p+s/2+16;return{W:t,H:v+6,cx:c,cy:p,R:u,sw:s,min:a,max:i,value:r,target:o,t:l,pt:d,arc:f,bands:x,bigSize:Math.round(Jt(u*.34,20,36)),minLabel:{x:d(0)[0]-s/2,y:v,text:C(a,e.unit),anchor:"start"},maxLabel:{x:d(1)[0]+s/2,y:v,text:C(i,e.unit),anchor:"end"}}}function O2(e,t){let n=e.x.map(String),r=Math.max(n.length,1),a=e.series.slice(0,3),o=Jt(Math.round(e.height??t*.72),280,440),i=Math.min(120,ca(n)+12),l=Math.max(60,Math.min(o/2-28,t/2-i)),s=t/2,u=o/2,c=(x,v)=>{let g=Math.PI*2*x/r-Math.PI/2;return[s+Math.cos(g)*v,u+Math.sin(g)*v]},p=Math.max(1,...a.flatMap(x=>gu(x.data))),d=Kn(0,p,4).at(-1),f=n.map((x,v)=>{let[g,b]=c(v,l),m=Math.PI*2*v/r-Math.PI/2,y=Math.cos(m),w=Math.sin(m),k=Math.abs(y)<.25?"middle":y>0?"start":"end",[T,O]=c(v,l+10);return{i:v,label:x,x:g,y:b,lx:T,ly:w<-.5?O-4:w>.5?O+12:O+4,anchor:k}}),h=a.map(x=>({points:n.map((v,g)=>{let b=x.data[g];return c(g,l*Jt(typeof b=="number"?b/d:0,0,1))})}));return{W:t,H:o,cx:s,cy:u,R:l,n:r,top:u-l,niceMax:d,axes:f,polys:h,at:c,rings:[.25,.5,.75,1].map(x=>({f:x,label:C(d*x,Bo(e))}))}}function z2(e,t){let n=e.series[0]?.data??[],r=e.x.map((w,k)=>({src:k,label:String(w),v:n[k]})).filter(w=>typeof w.v=="number"&&w.v>0).sort((w,k)=>k.v-w.v),a=r.reduce((w,k)=>w+k.v,0),o=Kn(0,r[0]?.v??1,4),i=o[o.length-1],l=Bo(e),s=Math.round(ca(o.map(w=>C(w,l))))+Ke+6,u=t-44,c=22,p=Jt(Math.round(e.height??280),200,480),d=p-36,f=Math.max(r.length,1),h=(u-s)/f,x=w=>d-w/i*(d-c),v=w=>d-w*(d-c),g=ca(r.map(w=>w.label)),b=h>=Math.min(g,96)?1:Math.ceil(56/h),m=0,y=r.map((w,k)=>{m+=w.v;let T=a>0?m/a:0;return{src:w.src,label:w.label,text:xu(w.label,Math.max(h-2,36)),shown:k%b===0,v:w.v,cum:T,share:a>0?w.v/a:0,x:s+h*(k+.5),w:Jt(h*.62,8,64),barTop:x(w.v),cumY:v(T),valueLabel:C(w.v,l)}});return{W:t,H:p,left:s,right:u,top:c,base:d,slot:h,ticks:o,cumTicks:[0,.25,.5,.75,1],yAt:x,cumAt:v,items:y}}function _2(e,t){let n=e.series[0]?.data??[],r=gu(n),a=r.length?r.reduce((M,B)=>M+B,0)/r.length:0,o=r.length?Math.sqrt(r.reduce((M,B)=>M+(B-a)**2,0)/r.length):0,i=a+3*o,l=a-3*o,s=Bo(e),u=Kn(Math.min(l,...r),Math.max(i,...r),4),c=u[0],p=u[u.length-1],d=[`UCL ${C(i,s)}`,`mean ${C(a,s)}`,`LCL ${C(l,s)}`],f=Math.round(ca(u.map(M=>C(M,s))))+Ke+6,h=t-Math.round(ca(d))-14,x=14,v=Jt(Math.round(e.height??260),180,480),g=v-32,b=e.x.length,m=M=>g-(M-c)/(p-c||1)*(g-x),y=M=>b<=1?(f+h)/2:f+M/(b-1)*(h-f),w=n.flatMap((M,B)=>typeof M=="number"&&isFinite(M)?[{i:B,v:M,x:y(B),y:m(M),out:o>0&&M>i?"above":o>0&&M<l?"below":null}]:[]),[k,T,O]=Xd([m(i),m(a),m(l)],13);return{W:t,H:v,left:f,right:h,top:x,base:g,mean:a,sd:o,ucl:i,lcl:l,meanY:m(a),uclY:m(i),lclY:m(l),limitLabels:[{text:d[0],y:k},{text:d[1],y:T},{text:d[2],y:O}],ticks:u,yAt:m,xAt:y,points:w,outside:w.filter(M=>M.out).length,xLabels:Gd(b,b>1?(h-f)/(b-1):0,56)}}function L2(e,t){let n=e.series[0]?.data??[],r=e.series[1]?.data??[],a=e.x.length>0&&e.x.every(tm),o=e.x.map((A,Y)=>({i:Y,x:a?Number(A):Y,y:n[Y],s:r[Y]})).filter(A=>typeof A.y=="number"&&isFinite(A.y)),i=Bo(e),l=Kn(Math.min(...o.map(A=>A.y),0),Math.max(...o.map(A=>A.y),1),4),s=Math.round(ca(l.map(A=>C(A,i))))+Ke+8,u=t-10,c=20,p=Jt(Math.round(e.height??t*.55),260,440),d=p-34,f=Jt(t*.05,14,28),h=5,x=Math.max(1,...o.map(A=>typeof A.s=="number"?A.s:0)),v=Math.min(...o.map(A=>A.x)),g=Math.max(...o.map(A=>A.x)),b=Math.min(...o.map(A=>A.y)),m=Math.max(...o.map(A=>A.y)),y=A=>g===v?(s+u)/2:s+f+(A-v)/(g-v)*(u-s-2*f),w=A=>m===b?(c+d)/2:d-f-(A-b)/(m-b)*(d-c-2*f),k=A=>typeof A=="number"&&A>0?h+Math.sqrt(A/x)*(f-h):6,T=new Set(o.slice().sort((A,Y)=>(Y.s??0)-(A.s??0)).slice(0,8).map(A=>A.i)),O=nm(e),M=o.map(A=>{let Y=O[A.i];return{i:A.i,x:A.x,y:A.y,size:typeof A.s=="number"?A.s:null,cx:y(A.x),cy:w(A.y),r:k(A.s??null),name:Y,showName:!!Y&&(o.length<=12||T.has(A.i))}}),B=(A,Y,ye)=>{let je=A.filter(I=>I>=Y&&I<=ye);return je.length>=2?je:[Y,ye]},U=a?B(Kn(v,g,4),v,g).map(A=>({text:C(A),x:y(A)})):M.filter((A,Y,ye)=>Y%Math.max(1,Math.ceil(64/((u-s)/Math.max(ye.length,1))))===0).map(A=>({text:xu(String(e.x[A.i]),72),x:A.cx})),H=B(Kn(b,m,4),b,m).map(A=>({v:A,y:w(A),text:C(A,i)}));return{W:t,H:p,left:s,right:u,top:c,base:d,rMax:f,numericX:a,dots:M,xTicks:U,yTicks:H}}function vm(e,t){if(!e.length)return 0;let n=(e.length-1)*t,r=Math.floor(n),a=e[Math.min(r+1,e.length-1)];return e[r]+(a-e[r])*(n-r)}function D2(e,t){let n=e.series.map((v,g)=>({label:String(e.x[g]??v.name??`Group ${g+1}`),v:gu(v.data).sort((b,m)=>b-m)})).filter(v=>v.v.length),r=n.flatMap(v=>v.v),a=Bo(e),o=Kn(Math.min(...r),Math.max(...r),4),i=o[0],l=o[o.length-1],s=Math.round(ca(o.map(v=>C(v,a))))+Ke+6,u=t-10,c=14,p=Jt(Math.round(e.height??280),200,480),d=p-32,f=(u-s)/Math.max(n.length,1),h=v=>d-(v-i)/(l-i||1)*(d-c),x=n.map((v,g)=>({label:v.label,n:v.v.length,min:v.v[0],q1:vm(v.v,.25),med:vm(v.v,.5),q3:vm(v.v,.75),max:v.v[v.v.length-1],x:s+f*(g+.5),w:Jt(f*.5,14,72)}));return{W:t,H:p,left:s,right:u,top:c,base:d,ticks:o,yAt:h,groups:x}}function H2(e,t){let n=e.series[0]?.data??[],r=e.x.map((f,h)=>({src:h,label:String(f),v:n[h]})).filter(f=>typeof f.v=="number"&&f.v>=0),a=Math.max(1,...r.map(f=>f.v)),o=Math.round(Jt(ca(r.map(f=>f.label))+4,56,t*.3)),i=o+12,l=t-56,s=Math.max(l-i,40),u=i+s/2,c=38,p=26,d=Bo(e);return{W:t,H:r.length*c+8,labelW:o,convX:t-4,rowH:c,barH:p,rows:r.map((f,h)=>{let x=h>0?r[h-1].v:f.v,v=Math.max(4,f.v/a*s),g=C(f.v,d);return{src:f.src,label:f.label,text:xu(f.label,o),v:f.v,conv:h>0&&x>0?Math.round(f.v/x*100):null,ofFirst:r[0].v>0?f.v/r[0].v:null,y:4+h*c,x:u-v/2,w:v,valueText:g,inside:v>=Pt(g,12)+14}})}}function $2(e,t){let n=e.series[0]?.data??[],r=e.series[1]?.data??[],a=e.bands??[],o=Math.max(1,...gu([...n,...r]),...a),i=Kn(0,o,4),l=i[i.length-1],s=Bo(e),u=e.x.map((m,y)=>{let w=n[y],k=r[y];return`${typeof w=="number"?C(w,s):"\u2013"}${typeof k=="number"?` / ${C(k,s)}`:""}`}),c=Math.round(Jt(ca(e.x.map(String))+4,56,t*.3)),p=Math.round(ca(u,12))+8,d=c+12,f=Math.max(t-p-12,d+40),h=m=>d+Jt(m,0,l)/l*(f-d),x=36,v=e.x.map((m,y)=>{let w=typeof n[y]=="number"&&isFinite(n[y])?n[y]:null,k=typeof r[y]=="number"&&isFinite(r[y])?r[y]:null;return{i:y,label:String(m),text:xu(String(m),c),y:4+y*x,x:d,barW:w===null?0:h(w)-d,value:w,target:k,targetX:k===null?null:h(k),valueText:u[y],hit:w!==null&&k!==null&&w>=k}}),g=a.map((m,y)=>({from:y===0?0:a[y-1],to:m})).filter(m=>m.to>m.from),b=4+v.length*x+10;return{W:t,H:b+10,x0:d,x1:f,labelW:c,valueW:p,rowH:x,rows:v,bands:g.map(m=>({from:h(m.from),to:h(m.to)})),ticks:i.map(m=>({text:C(m,s),x:h(m)})),axisY:b}}function mu(e,t,n){if(e.length===1){n.push(t);return}let r=e.reduce((u,c)=>u+c,0)||1,a=0,o=1;for(let u=0;u<e.length-1;u++)if(a+=e[u],a>=r/2){o=u+1;break}let i=e.slice(0,o).reduce((u,c)=>u+c,0)/r,l=e.slice(0,o),s=e.slice(o);t.w>=t.h?(mu(l,{...t,w:t.w*i},n),mu(s,{...t,x:t.x+t.w*i,w:t.w*(1-i)},n)):(mu(l,{...t,h:t.h*i},n),mu(s,{...t,y:t.y+t.h*i,h:t.h*(1-i)},n))}function U2(e,t){let n=e.series[0]?.data??[],r=e.change??null,a=r!==null,o=e.x.map((h,x)=>({i:x,label:String(h),w:n[x]??null})).filter(h=>typeof h.w=="number"&&h.w>0).sort((h,x)=>x.w-h.w),i=Jt(Math.round(e.height??t*.56),240,420),l=[];o.length&&mu(o.map(h=>h.w),{x:0,y:0,w:t,h:i},l);let s=o.reduce((h,x)=>h+x.w,0)||1,u=o[0]?.w??1,c=Math.max(0,...gu(r??[]).map(Math.abs)),p=e.changeUnit??"%",d=Bo(e),f=o.map((h,x)=>{let v=r?r[h.i]??null:null,g=l[x],b=g.x+1,m=g.y+1,y=Math.max(g.w-2,1),w=Math.max(g.h-2,1),k=a?v===null||c===0?0:Math.min(1,Math.abs(v)/c):h.w/u,T=(ye,je)=>`color-mix(in srgb, var(${ye}) ${Math.round(je)}%, var(--hb-surface))`,O=a?v===null||v===0?"var(--hb-well)":T(v>0?"--hb-good":"--hb-bad",16+54*k):T("--hb-accent",14+34*k),M=v===null?"":HE(v,p),B=e.sizeBy==="move"?"":C(h.w,d),U=a?M:B,H=h.w/s,A=y>=46&&w>=24,Y=[h.label,M,B?`size ${B}`:"",`${Math.round(H*1e3)/10}% of the whole`].filter(Boolean).join(" \xB7 ");return{i:h.i,label:h.label,x:b,y:m,w:y,h:w,weight:h.w,change:v,changeText:M,weightText:B,share:H,fill:O,depth:k,showLabel:A,showSecond:A&&!!U&&w>=42&&y>=54,text:xu(h.label,y-14,12),second:U,tip:Y}});return{W:t,H:i,heat:a,tiles:f,maxAbs:c}}var hr=S(j(),1);var Bn=S(N(),1);function Mt(e,t){let n=(0,hr.useRef)(null),r=(0,hr.useRef)(null),a=Wt(n),[o,i]=(0,hr.useState)(null),[l,s]=(0,hr.useState)(null),u=(0,hr.useContext)(Et),c=(0,hr.useRef)(null),p=(0,hr.useMemo)(()=>t(a),[e,a]),d=w=>{let k=r.current?.getBoundingClientRect();return!k||!k.width||!k.height?null:p.locate((w.clientX-k.left)/k.width*a,(w.clientY-k.top)/k.height*p.H)},f=(0,hr.useMemo)(()=>new Set(Ld(e)),[e]),h=w=>{let k=p.tip(w);return k&&{...k,key:f.has(k.title)?k.title:void 0}},x=o===null?null:h(o),v=w=>{let k=h(w);return k&&{datum:k.title,x:k.key,chartTitle:e.title,kind:cr[e.type],rows:k.rows,note:p.note?.(w)??k.note,source:e.source}},g=w=>{let k=w===null?null:v(w);k&&!u&&s(k)},b=()=>{s(null),r.current?.focus()},m=w=>{(w!==null||!l)&&i(w)},y={ref:r,...ur(p.n,o,m,p.vertical??!1,()=>g(o)),onPointerDown:w=>{c.current={x:w.clientX,y:w.clientY},i(d(w))},onPointerMove:w=>{(w.buttons||w.pointerType==="mouse")&&i(d(w))},onPointerLeave:()=>m(null),onClick:w=>{let k=c.current;k&&Math.abs(w.clientX-k.x)+Math.abs(w.clientY-k.y)<8&&g(d(w))}};return{plot:n,width:a,hover:o,tip:x,drill:l,close:b,svgProps:y,m:p}}function Rt({spec:e,fallback:t,frame:n,height:r,label:a,children:o,legend:i,note:l}){return(0,Bn.jsxs)(Bn.Fragment,{children:[(0,Bn.jsxs)("figure",{className:`hb-card hb-chart hb-stat hb-stat-${e.type}`,children:[(0,Bn.jsx)("figcaption",{className:"hb-chart-head",children:(0,Bn.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??t})}),(0,Bn.jsxs)("div",{ref:n.plot,className:"hb-chart-plot",children:[(0,Bn.jsx)("svg",{...n.svgProps,width:"100%",height:r,viewBox:`0 0 ${n.width} ${r}`,className:"hb-chart-svg",role:"img","aria-label":a,children:o}),(0,Bn.jsx)(pr,{tip:n.tip})]}),i,l,e.caveat&&(0,Bn.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Bn.jsx)("div",{className:"hb-chart-source",children:e.source})]}),n.drill&&(0,Bn.jsx)(dr,{detail:n.drill,onClose:n.close})]})}var On=(e,t)=>e===null||e===t?1:.55;var br=S(N(),1);function j2({spec:e}){let t=Mt(e,o=>{let i=B2(e,o),l=i.value!==null&&i.target!==void 0&&i.value>=i.target,s=l?"var(--hb-good)":"var(--hb-accent)",u=h=>i.pt(i.t(h)),c=`${C(i.min,e.unit)} to ${C(i.max,e.unit)}`,p=i.value!==null&&i.target!==void 0?l?`${C(i.value-i.target,e.unit)} past the target`:`${C(i.target-i.value,e.unit)} short of the target`:void 0,d=[];if(i.value!==null){let[h,x]=u(i.value);d.push({x:h,y:x,title:e.title??"Gauge",rows:[{colour:s,name:"Value",value:C(i.value,e.unit)},...i.target!==void 0?[{colour:"var(--hb-ink)",name:"Target",value:C(i.target,e.unit)}]:[],{colour:"var(--hb-line-strong)",name:"Scale",value:c}],note:p})}if(i.target!==void 0){let[h,x]=u(i.target);d.push({x:h,y:x,title:"Target",rows:[{colour:"var(--hb-ink)",name:"Target",value:C(i.target,e.unit)},...i.value!==null?[{colour:s,name:"Value",value:C(i.value,e.unit)}]:[]],note:p})}let f=(h,x)=>{if(i.target!==void 0){let[v,g]=u(i.target);if(Math.hypot(v-h,g-x)<=14&&i.value!==null)return 1}return i.value!==null&&x<=i.cy+16&&Math.hypot(h-i.cx,x-i.cy)<=i.R+i.sw/2+6?0:null};return{...i,n:d.length,locate:f,tip:h=>d[h]??null,tone:s}}),n=t.m,[r,a]=n.target===void 0?[null,null]:[n.pt(n.t(n.target),n.R-n.sw/2-3),n.pt(n.t(n.target),n.R+n.sw/2+3)];return(0,br.jsx)(Rt,{spec:e,fallback:"Gauge",frame:t,height:n.H,label:UE(e,n.value,n.min,n.max,n.target),children:(0,br.jsxs)("g",{"aria-hidden":"true",children:[(0,br.jsx)("path",{className:"hb-gauge-track",d:n.arc(0,1),stroke:"var(--hb-line)",fill:"none",strokeWidth:n.sw,strokeLinecap:"round"}),n.bands.map((o,i)=>(0,br.jsx)("path",{className:"hb-gauge-band",d:n.arc(o.from,o.to),stroke:o.tone,strokeOpacity:.3,fill:"none",strokeWidth:n.sw},i)),n.value!==null&&n.t(n.value)>0&&(0,br.jsx)("path",{className:"hb-gauge-value",d:n.arc(0,n.t(n.value)),stroke:n.tone,fill:"none",strokeWidth:n.sw,strokeLinecap:"round",opacity:t.hover===0||t.hover===null?1:.7}),r&&a&&(0,br.jsx)("line",{className:"hb-gauge-target",x1:r[0],y1:r[1],x2:a[0],y2:a[1],stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,br.jsx)("text",{className:"hb-gauge-big",x:n.cx,y:n.cy-4,textAnchor:"middle",style:{fontSize:n.bigSize},children:n.value===null?"\u2013":C(n.value,e.unit)}),n.target!==void 0&&(0,br.jsxs)("text",{className:"hb-gauge-sub",x:n.cx,y:n.cy+14,textAnchor:"middle",children:["target ",C(n.target,e.unit)]}),(0,br.jsx)("text",{className:"hb-gauge-min hb-chart-axis",x:n.minLabel.x,y:n.minLabel.y,textAnchor:n.minLabel.anchor,children:n.minLabel.text}),(0,br.jsx)("text",{className:"hb-gauge-max hb-chart-axis",x:n.maxLabel.x,y:n.maxLabel.y,textAnchor:n.maxLabel.anchor,children:n.maxLabel.text})]})})}function UE(e,t,n,r,a){let o=t===null?"no value":C(t,e.unit);return`${e.title||"Gauge"}: ${o} on a scale ${C(n,e.unit)} to ${C(r,e.unit)}${a!==void 0?`, target ${C(a,e.unit)}`:""}`}var zn=S(N(),1);function I2({spec:e}){let t=Mt(e,r=>{let a=$2(e,r),o=e.series[0]?.unit??e.unit;return{...a,n:a.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/a.rowH);return s>=0&&s<a.rows.length?s:null},tip:i=>{let l=a.rows[i];if(!l)return null;let s=l.value!==null&&l.target!==null?l.hit?`${C(l.value-l.target,o)} past the target`:`${C(l.target-l.value,o)} short of the target`:void 0;return{x:l.x+Math.max(l.barW,4),y:l.y+4,title:l.label,note:s,rows:[{colour:l.hit?"var(--hb-good)":"var(--hb-accent)",name:e.series[0]?.name??"Actual",value:l.value===null?"\u2013":C(l.value,o)},...l.target!==null?[{colour:"var(--hb-ink)",name:e.series[1]?.name??"Target",value:C(l.target,o)}]:[]]}}}}),n=t.m;return(0,zn.jsx)(Rt,{spec:e,fallback:"Bullet",frame:t,height:n.H,label:`${e.title??"Bullet"}: ${n.rows.map(r=>`${r.label} ${r.valueText}`).join(", ")}`,children:(0,zn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map((r,a)=>(0,zn.jsxs)("g",{children:[(0,zn.jsx)("line",{x1:r.x,x2:r.x,y1:4,y2:n.axisY-8,className:"hb-chart-rule"}),(0,zn.jsx)("text",{x:r.x,y:n.axisY+6,textAnchor:"middle",className:"hb-chart-tick",children:r.text})]},a)),n.rows.map((r,a)=>(0,zn.jsxs)("g",{opacity:On(t.hover,a),children:[(0,zn.jsx)("text",{className:"hb-chart-axis hb-bullet-label",x:0,y:r.y+18,children:r.text}),(0,zn.jsx)("rect",{className:"hb-bullet-track",x:n.x0,y:r.y+6,width:n.x1-n.x0,height:18,rx:3,fill:"var(--hb-well)"}),n.bands.map((o,i)=>(0,zn.jsx)("rect",{className:"hb-bullet-band",x:o.from,y:r.y+6,width:o.to-o.from,height:18,fill:"var(--hb-ink)",fillOpacity:.05+.05*(i+1)},i)),r.value!==null&&(0,zn.jsx)("rect",{className:"hb-bullet-value",x:n.x0,y:r.y+11,width:Math.max(r.barW,0),height:8,rx:2,fill:r.hit?"var(--hb-good)":"var(--hb-accent)"}),r.targetX!==null&&(0,zn.jsx)("line",{className:"hb-bullet-target",x1:r.targetX,x2:r.targetX,y1:r.y+3,y2:r.y+27,stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,zn.jsx)("text",{className:"hb-chart-value hb-bullet-num",x:n.W,y:r.y+19,textAnchor:"end",children:r.valueText})]},a))]})})}var da=S(N(),1);function Y2({spec:e}){let t=Mt(e,r=>{let a=H2(e,r),o=e.series[0]?.unit??e.unit;return{...a,n:a.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/a.rowH);return s>=0&&s<a.rows.length?s:null},tip:i=>{let l=a.rows[i];if(!l)return null;let s=[l.conv===null?"":`${l.conv}% of the stage before`,l.ofFirst===null||i===0?"":`${Math.round(l.ofFirst*1e3)/10}% of the first`].filter(Boolean).join(" \xB7 ");return{x:l.x+l.w/2,y:l.y,title:l.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:C(l.v,o)}],note:s||void 0}}}}),n=t.m;return(0,da.jsx)(Rt,{spec:e,fallback:"Funnel",frame:t,height:n.H,label:`${e.title??"Funnel"}: ${n.rows.map(r=>`${r.label} ${r.valueText}`).join(", ")}`,children:(0,da.jsx)("g",{"aria-hidden":"true",children:n.rows.map((r,a)=>(0,da.jsxs)("g",{opacity:On(t.hover,a),children:[(0,da.jsx)("text",{className:"hb-chart-axis hb-funnel-label",x:0,y:r.y+n.barH/2+4,children:r.text}),(0,da.jsx)("rect",{className:"hb-funnel-bar",x:r.x,y:r.y,width:r.w,height:n.barH,rx:4,fill:"var(--hb-accent)",children:(0,da.jsxs)("title",{children:[r.label,": ",r.valueText]})}),(0,da.jsx)("text",{className:r.inside?"hb-funnel-value hb-funnel-in":"hb-funnel-value hb-funnel-out",y:r.y+n.barH/2+4.5,x:r.inside?r.x+r.w/2:r.x+r.w+6,textAnchor:r.inside?"middle":"start",fill:r.inside?"var(--hb-on-accent)":"var(--hb-ink)",children:r.valueText}),(0,da.jsx)("text",{className:"hb-chart-axis hb-funnel-conv",x:n.convX,y:r.y+n.barH/2+4,textAnchor:"end",children:r.conv===null?"":`${r.conv}%`})]},a))})})}var bn=S(N(),1);function G2({spec:e}){let t=Mt(e,a=>{let o=z2(e,a),i=e.series[0]?.unit??e.unit;return{...o,n:o.items.length,locate:(l,s)=>s<o.top-14||s>o.H||l<o.left||l>o.right?null:Math.min(o.items.length-1,Math.max(0,Math.floor((l-o.left)/o.slot))),tip:l=>{let s=o.items[l];return s?{x:s.x,y:s.barTop,title:s.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:C(s.v,i)}],note:`${Math.round(s.share*100)}% of the total \xB7 ${Math.round(s.cum*100)}% cumulative`}:null}}}),n=t.m,r=n.items.map(a=>`${a.x},${a.cumY}`).join(" ");return(0,bn.jsx)(Rt,{spec:e,fallback:"Pareto",frame:t,height:n.H,label:`${e.title??"Pareto"}: ${n.items.map(a=>`${a.label} ${a.valueLabel}`).join(", ")}; the first ${n.items.length?n.items.findIndex(a=>a.cum>=.8)+1:0} make 80%`,children:(0,bn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(a=>(0,bn.jsxs)("g",{children:[(0,bn.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(a),y2:n.yAt(a),className:"hb-chart-rule"}),(0,bn.jsx)("text",{x:n.left-Ke,y:n.yAt(a)+4,textAnchor:"end",className:"hb-chart-tick",children:C(a,e.unit)})]},a)),n.cumTicks.map(a=>(0,bn.jsx)("text",{x:n.right+Ke,y:n.cumAt(a)+4,className:"hb-chart-tick",children:`${Math.round(a*100)}%`},a)),n.items.map((a,o)=>(0,bn.jsxs)("g",{opacity:On(t.hover,o),children:[(0,bn.jsx)("rect",{className:"hb-pareto-bar",x:a.x-a.w/2,y:a.barTop,width:a.w,height:Math.max(n.base-a.barTop,0),rx:3,fill:"var(--hb-accent)",children:(0,bn.jsx)("title",{children:`${a.label}: ${a.valueLabel} \xB7 ${Math.round(a.cum*100)}% cumulative`})}),(0,bn.jsx)("text",{className:"hb-chart-value",x:a.x,y:a.barTop-5,textAnchor:"middle",children:a.valueLabel}),a.shown&&(0,bn.jsx)("text",{className:"hb-chart-axis",x:a.x,y:n.base+17,textAnchor:"middle",children:a.text})]},o)),(0,bn.jsx)("polyline",{className:"hb-pareto-cum",points:r,fill:"none",stroke:"var(--hb-ink-2)",strokeWidth:2,strokeLinejoin:"round"}),n.items.map((a,o)=>(0,bn.jsx)("circle",{className:"hb-pareto-dot",cx:a.x,cy:a.cumY,r:3.5,fill:"var(--hb-surface)",stroke:"var(--hb-ink-2)",strokeWidth:2},o))]})})}var _n=S(N(),1),yu=e=>e===0?"var(--hb-accent)":oe(e);function X2({spec:e}){let t=e.series.slice(0,3),n=Mt(e,a=>{let o=O2(e,a);return{...o,n:o.axes.length,locate:(i,l)=>{if(Math.hypot(i-o.cx,l-o.cy)>o.R+90)return null;let s=0,u=1/0;return o.axes.forEach((c,p)=>{let d=Math.abs(Math.atan2(l-o.cy,i-o.cx)-Math.atan2(c.y-o.cy,c.x-o.cx));d>Math.PI&&(d=2*Math.PI-d),d<u&&([s,u]=[p,d])}),s},tip:i=>{let l=o.axes[i];if(!l)return null;let s=Math.max(...t.map(p=>typeof p.data[i]=="number"?p.data[i]:0),0),[u,c]=o.at(i,o.R*Math.min(1,s/o.niceMax));return{x:u,y:c,title:l.label,rows:t.map((p,d)=>({colour:yu(d),name:Ct(t,d),value:typeof p.data[i]=="number"?C(p.data[i],p.unit??e.unit):"\u2013"}))}}}}),r=n.m;return(0,_n.jsx)(Rt,{spec:e,fallback:"Radar",frame:n,height:r.H,label:`${e.title??"Radar"} across ${e.x.join(", ")}`,legend:t.length>1?(0,_n.jsx)("div",{className:"hb-legend",children:t.map((a,o)=>(0,_n.jsxs)("span",{className:"hb-legend-item",children:[(0,_n.jsx)("i",{className:"hb-legend-dot",style:{background:yu(o)}}),Ct(t,o)]},o))}):void 0,children:(0,_n.jsxs)("g",{"aria-hidden":"true",children:[r.rings.map(a=>(0,_n.jsx)("polygon",{fill:"none",className:"hb-chart-rule",strokeWidth:1,points:r.axes.map((o,i)=>r.at(i,r.R*a.f).join(",")).join(" ")},a.f)),r.axes.map(a=>(0,_n.jsx)("line",{x1:r.cx,y1:r.cy,x2:a.x,y2:a.y,className:"hb-chart-rule",strokeWidth:1},a.i)),r.rings.map(a=>(0,_n.jsx)("text",{x:r.cx+4,y:r.cy-r.R*a.f-3,className:"hb-chart-tick hb-chart-halo",children:a.label},a.f)),r.polys.map((a,o)=>(0,_n.jsxs)("g",{children:[(0,_n.jsx)("polygon",{className:"hb-radar-area",points:a.points.map(i=>i.join(",")).join(" "),fill:yu(o),fillOpacity:.18,stroke:yu(o),strokeWidth:2,strokeLinejoin:"round"}),a.points.map((i,l)=>(0,_n.jsx)("circle",{cx:i[0],cy:i[1],r:3.5,fill:yu(o),stroke:"var(--hb-surface)",strokeWidth:1.5,opacity:n.hover===null||n.hover===l?1:.55},l))]},o)),r.axes.map(a=>(0,_n.jsx)("text",{className:"hb-radar-name hb-chart-axis",x:a.lx,y:a.ly,textAnchor:a.anchor,style:n.hover===a.i?{fill:"var(--hb-ink)",fontWeight:600}:void 0,children:a.label},a.i))]})})}var Bt=S(N(),1);function q2({spec:e}){let t=Mt(e,o=>{let i=_2(e,o),l=e.series[0]?.unit??e.unit;return{...i,n:i.points.length,locate:(s,u)=>{if(u<i.top-10||u>i.H)return null;let c=-1,p=1/0;return i.points.forEach((d,f)=>{let h=Math.abs(d.x-s);h<p&&([c,p]=[f,h])}),c<0?null:c},tip:s=>{let u=i.points[s];return u?{x:u.x,y:u.y,title:String(e.x[u.i]),rows:[{colour:u.out?"var(--hb-bad)":"var(--hb-accent)",name:e.series[0]?.name??"Reading",value:C(u.v,l)}],note:u.out?`${u.out==="above"?"above the upper":"below the lower"} limit (${C(u.out==="above"?i.ucl:i.lcl,l)})`:`within the limits (mean ${C(i.mean,l)})`}:null}}}),n=t.m,r=e.x.length-1,a=o=>o===0&&r>0?"start":o===r&&r>0?"end":"middle";return(0,Bt.jsx)(Rt,{spec:e,fallback:"Control chart",frame:t,height:n.H,label:`${e.title??"Control chart"}: mean ${C(n.mean,e.unit)}, ${n.outside} point${n.outside===1?"":"s"} outside the limits`,note:(0,Bt.jsxs)("div",{className:"hb-chart-axis-note",children:["mean ",C(n.mean,e.unit)," \xB7 UCL ",C(n.ucl,e.unit)," \xB7 LCL ",C(n.lcl,e.unit),n.outside>0?` \xB7 ${n.outside} outside`:""]}),children:(0,Bt.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(o=>(0,Bt.jsxs)("g",{children:[(0,Bt.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(o),y2:n.yAt(o),className:"hb-chart-rule"}),(0,Bt.jsx)("text",{x:n.left-Ke,y:n.yAt(o)+4,textAnchor:"end",className:"hb-chart-tick",children:C(o,e.unit)})]},o)),(0,Bt.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.uclY,y2:n.uclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,Bt.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.lclY,y2:n.lclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,Bt.jsx)("line",{className:"hb-control-mean",x1:n.left,x2:n.right,y1:n.meanY,y2:n.meanY,stroke:"var(--hb-ink-2)",strokeWidth:1.5}),n.limitLabels.map(o=>(0,Bt.jsx)("text",{x:n.right+8,y:o.y+4,className:"hb-chart-tick",children:o.text},o.text)),(0,Bt.jsx)("polyline",{className:"hb-control-line",points:n.points.map(o=>`${o.x},${o.y}`).join(" "),fill:"none",stroke:"var(--hb-accent)",strokeWidth:2,strokeLinejoin:"round"}),n.points.map((o,i)=>o.out?(0,Bt.jsxs)("g",{opacity:On(t.hover,i),children:[(0,Bt.jsx)("circle",{className:"hb-control-ring",cx:o.x,cy:o.y,r:10,fill:"none",stroke:"var(--hb-bad)",strokeWidth:2}),(0,Bt.jsx)("circle",{className:"hb-control-out",cx:o.x,cy:o.y,r:5.5,fill:"var(--hb-bad)",stroke:"var(--hb-surface)",strokeWidth:1.5})]},o.i):(0,Bt.jsx)("circle",{className:"hb-control-dot",cx:o.x,cy:o.y,r:t.hover===i?5.5:3.5,fill:"var(--hb-accent)",stroke:"var(--hb-surface)",strokeWidth:1.5},o.i)),n.xLabels.map(o=>(0,Bt.jsx)("text",{x:n.xAt(o),y:n.base+19,textAnchor:a(o),className:"hb-chart-axis",children:String(e.x[o])},o))]})})}var mn=S(N(),1);function V2({spec:e}){let t=Mt(e,i=>{let l=L2(e,i),s=e.series[0]?.unit??e.unit;return{...l,n:l.dots.length,locate:(u,c)=>{let p=-1,d=1/0,f=1/0;return l.dots.forEach((h,x)=>{let v=Math.hypot(h.cx-u,h.cy-c)-h.r;v<=0?h.r<=d&&([p,d,f]=[x,h.r,-1/0]):v<=10&&f!==-1/0&&v<f&&([p,f]=[x,v])}),p<0?null:p},tip:u=>{let c=l.dots[u];return c?{x:c.cx,y:c.cy-c.r,title:c.name??`Point ${c.i+1}`,rows:[...l.numericX?[{colour:"var(--hb-line-strong)",name:e.xLabel??"x",value:C(c.x)}]:[],{colour:"var(--hb-accent)",name:Ct(e.series,0),value:C(c.y,s)},...c.size!==null?[{colour:"var(--hb-accent)",name:e.series[1]?Ct(e.series,1):"Size",value:C(c.size,e.series[1]?.unit)}]:[]]}:null}}}),n=t.m,r=e.series[0]?.unit??e.unit,a=n.dots.map((i,l)=>l).sort((i,l)=>n.dots[l].r-n.dots[i].r||i-l),o=e.yLabel??e.series[0]?.name;return(0,mn.jsx)(Rt,{spec:e,fallback:"Bubble",frame:t,height:n.H,label:`${e.title??"Bubble"}: ${n.dots.length} points${e.series[1]?`, bubble size is ${Ct(e.series,1)}`:""}`,note:e.series[1]?(0,mn.jsxs)("div",{className:"hb-chart-axis-note",children:["Bubble size = ",Ct(e.series,1)]}):void 0,children:(0,mn.jsxs)("g",{"aria-hidden":"true",children:[n.yTicks.map(i=>(0,mn.jsxs)("g",{children:[(0,mn.jsx)("line",{x1:n.left,x2:n.right,y1:i.y,y2:i.y,className:"hb-chart-rule"}),(0,mn.jsx)("text",{x:n.left-Ke,y:i.y+4,textAnchor:"end",className:"hb-chart-tick",children:i.text})]},i.v)),(0,mn.jsx)("line",{x1:n.left,x2:n.right,y1:n.base,y2:n.base,className:"hb-chart-rule-strong"}),n.xTicks.map((i,l)=>(0,mn.jsx)("text",{x:i.x,y:n.base+17,textAnchor:"middle",className:"hb-chart-axis",children:i.text},l)),o&&(0,mn.jsx)("text",{x:n.left,y:n.top-8,className:"hb-chart-axis",children:o}),e.xLabel&&(0,mn.jsx)("text",{x:n.right,y:n.H-2,textAnchor:"end",className:"hb-chart-axis",children:e.xLabel}),a.map(i=>{let l=n.dots[i];return(0,mn.jsx)("circle",{className:"hb-bubble-dot",cx:l.cx,cy:l.cy,r:l.r,fill:"var(--hb-accent)",fillOpacity:.35,stroke:"var(--hb-accent)",strokeWidth:2,opacity:On(t.hover,i),children:(0,mn.jsx)("title",{children:`${l.name??`Point ${l.i+1}`}: ${C(l.y,r)}${l.size!==null?` \xB7 size ${C(l.size)}`:""}`})},l.i)}),n.dots.map(i=>{if(!i.showName||!i.name)return null;let l=i.cx+i.r+4+Pt(i.name)<=n.W;return(0,mn.jsx)("text",{className:"hb-bubble-name hb-chart-axis hb-chart-halo",x:l?i.cx+i.r+4:i.cx-i.r-4,y:i.cy+4,textAnchor:l?"start":"end",children:i.name},i.i)})]})})}var Gt=S(N(),1);function K2({spec:e}){let t=Mt(e,a=>{let o=D2(e,a),i=e.series[0]?.unit??e.unit,l=(o.right-o.left)/Math.max(o.groups.length,1);return{...o,n:o.groups.length,locate:(s,u)=>u<o.top-8||u>o.H||s<o.left||s>o.right?null:Math.min(o.groups.length-1,Math.max(0,Math.floor((s-o.left)/l))),tip:s=>{let u=o.groups[s];return u?{x:u.x,y:o.yAt(u.max),title:u.label,note:`${u.n} value${u.n===1?"":"s"}`,rows:[{colour:"var(--hb-line-strong)",name:"Max",value:C(u.max,i)},{colour:"var(--hb-accent)",name:"Upper quartile",value:C(u.q3,i)},{colour:"var(--hb-accent)",name:"Median",value:C(u.med,i)},{colour:"var(--hb-accent)",name:"Lower quartile",value:C(u.q1,i)},{colour:"var(--hb-line-strong)",name:"Min",value:C(u.min,i)}]}:null}}}),n=t.m;if(!n.groups.length)return null;let r=n.groups.map(a=>a.med).sort((a,o)=>a-o);return(0,Gt.jsx)(Rt,{spec:e,fallback:"Box plot",frame:t,height:n.H,label:`${e.title??"Box plot"} across ${n.groups.length} group${n.groups.length===1?"":"s"}: ${n.groups.map(a=>`${a.label} median ${C(a.med,e.unit)}`).join(", ")}`,note:n.groups.length>1?(0,Gt.jsxs)("div",{className:"hb-chart-axis-note",children:["middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest (median of medians ",C((r[Math.floor((r.length-1)/2)]+r[Math.ceil((r.length-1)/2)])/2,e.unit),")"]}):(0,Gt.jsx)("div",{className:"hb-chart-axis-note",children:"middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest"}),children:(0,Gt.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(a=>(0,Gt.jsxs)("g",{children:[(0,Gt.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(a),y2:n.yAt(a),className:"hb-chart-rule"}),(0,Gt.jsx)("text",{x:n.left-Ke,y:n.yAt(a)+4,textAnchor:"end",className:"hb-chart-tick",children:C(a,e.unit)})]},a)),n.groups.map((a,o)=>(0,Gt.jsxs)("g",{opacity:On(t.hover,o),children:[(0,Gt.jsx)("line",{className:"hb-box-whisker",x1:a.x,x2:a.x,y1:n.yAt(a.min),y2:n.yAt(a.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Gt.jsx)("line",{x1:a.x-a.w*.25,x2:a.x+a.w*.25,y1:n.yAt(a.max),y2:n.yAt(a.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Gt.jsx)("line",{x1:a.x-a.w*.25,x2:a.x+a.w*.25,y1:n.yAt(a.min),y2:n.yAt(a.min),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Gt.jsx)("rect",{className:"hb-box-box",x:a.x-a.w/2,y:n.yAt(a.q3),width:a.w,height:Math.max(2,n.yAt(a.q1)-n.yAt(a.q3)),rx:3,fill:"var(--hb-accent-soft)",stroke:"var(--hb-accent)",strokeWidth:2}),(0,Gt.jsx)("line",{className:"hb-box-median",x1:a.x-a.w/2,x2:a.x+a.w/2,y1:n.yAt(a.med),y2:n.yAt(a.med),stroke:"var(--hb-accent)",strokeWidth:3,strokeLinecap:"round"}),(0,Gt.jsx)("text",{className:"hb-chart-value hb-chart-halo",x:a.x+a.w/2+5,y:n.yAt(a.med)+4,children:C(a.med,e.unit)}),(0,Gt.jsx)("text",{className:"hb-chart-axis",x:a.x,y:n.base+19,textAnchor:"middle",children:a.label})]},o))]})})}var gn=S(N(),1);function F2({spec:e}){let t=Mt(e,r=>{let a=U2(e,r);return{...a,n:a.tiles.length,locate:(o,i)=>{let l=a.tiles.findIndex(s=>o>=s.x-1&&o<=s.x+s.w+1&&i>=s.y-1&&i<=s.y+s.h+1);return l<0?null:l},tip:o=>{let i=a.tiles[o];return i?{x:i.x+i.w/2,y:i.y+6,title:i.label,rows:[...a.heat&&i.changeText?[{colour:i.change!==null&&i.change<0?"var(--hb-bad)":"var(--hb-good)",name:"Change",value:i.changeText}]:[],...i.weightText?[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Size",value:i.weightText}]:[],{colour:"var(--hb-line-strong)",name:"Share",value:`${Math.round(i.share*1e3)/10}%`}],note:i.showLabel?void 0:"Too small to label on the map"}:null}}}),n=t.m;return n.tiles.length?(0,gn.jsx)(Rt,{spec:e,fallback:n.heat?"Heatmap":"Treemap",frame:t,height:n.H,label:`${e.title??(n.heat?"Heatmap":"Treemap")}: ${n.tiles.length} parts${n.heat?", coloured by change":""}`,legend:n.heat?(0,gn.jsxs)("div",{className:"hb-legend",children:[(0,gn.jsxs)("span",{className:"hb-legend-item",children:[(0,gn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-good)"}}),"Up"]}),(0,gn.jsxs)("span",{className:"hb-legend-item",children:[(0,gn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-bad)"}}),"Down"]})]}):void 0,note:n.heat?(0,gn.jsxs)("div",{className:"hb-chart-axis-note",children:[e.sizeBy==="move"?"Tile size = size of the move":"Tile size = weight"," \xB7 deeper colour = bigger move"]}):void 0,children:(0,gn.jsx)("g",{children:n.tiles.map((r,a)=>(0,gn.jsxs)("g",{opacity:On(t.hover,a),children:[(0,gn.jsx)("rect",{className:"hb-treemap-tile",x:r.x,y:r.y,width:r.w,height:r.h,rx:3,fill:r.fill,stroke:t.hover===a?"var(--hb-ink)":"none",strokeWidth:2,children:(0,gn.jsx)("title",{children:r.tip})}),r.showLabel&&(0,gn.jsx)("text",{className:"hb-treemap-label",x:r.x+7,y:r.y+17,children:r.text}),r.showSecond&&(0,gn.jsx)("text",{className:"hb-treemap-value",x:r.x+7,y:r.y+33,children:r.second})]},r.i))})}):null}var _o=S(j(),1);var Re=S(N(),1),vu=168,zo=vu/2,Oo=80,Z2=52;function wu(e,t){let n=e*2*Math.PI;return[+(zo+t*Math.sin(n)).toFixed(2),+(zo-t*Math.cos(n)).toFixed(2)]}function jE(e,t,n){let r=Math.min(t,e+.9999),a=r-e>.5?1:0,[o,i]=wu(e,Oo),[l,s]=wu(r,Oo);if(n===0)return`M${zo},${zo} L${o},${i} A${Oo},${Oo} 0 ${a} 1 ${l},${s} Z`;let[u,c]=wu(r,n),[p,d]=wu(e,n);return`M${o},${i} A${Oo},${Oo} 0 ${a} 1 ${l},${s} L${u},${c} A${n},${n} 0 ${a} 0 ${p},${d} Z`}function IE(e){return e.length<=15?e:`${e.slice(0,14)}\u2026`}function wm(e,t){return e==="Other"?"var(--hb-muted)":oe(t)}function Q2({spec:e}){let[t,n]=(0,_o.useState)(null),[r,a]=(0,_o.useState)(null),[o,i]=(0,_o.useState)(null),l=(0,_o.useContext)(Et),s=(0,_o.useRef)(null),u=e.height??vu,c=u/vu,p=e.series[0].data,d=p.reduce((H,A)=>H+A,0),f=e.series[0].unit??e.unit,h=e.type==="donut",x=h?Z2:0,v=[],g=0;for(let H of p)v.push({start:g,end:g+H/d}),g+=H/d;let b=f==="%",m=p.indexOf(Math.max(...p)),y=e.center&&(e.center.value||e.center.label)?{value:e.center.value,label:e.center.label}:b?{value:Hd(p[m]/d),label:String(e.x[m])}:{value:C(d,f),label:"Total"};function w(H){let A=String(e.x[H]);return[{colour:wm(A,H),name:Ct(e.series,0),value:C(p[H],f,{full:!0})}]}function k(H){n(H);let A=s.current,Y=A?.parentElement;if(H===null||!A||!Y)return a(null);let[ye,je]=wu((v[H].start+v[H].end)/2,h?(Oo+Z2)/2:Oo*.6),I=A.getBoundingClientRect(),Z=Y.getBoundingClientRect();a({x:I.left-Z.left+ye*c,y:I.top-Z.top+je*c,title:String(e.x[H]),rows:w(H),note:b?void 0:rm(p,p[H]),key:String(e.x[H])})}function T(H){k(H),!l&&i({at:H,detail:{datum:String(e.x[H]),x:String(e.x[H]),chartTitle:e.title,kind:cr[e.type],rows:w(H),note:b?void 0:rm(p,p[H]),source:e.source}})}let O=()=>{i(null),s.current?.focus()},M=H=>{(H!==null||!o)&&k(H)},B=H=>t!==null?t===H?1:.5:e.highlight!==void 0?e.highlight===H?1:.55:1,U=H=>A=>A.pointerType==="mouse"&&M(H);return(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsxs)("figure",{className:"hb-card hb-chart hb-pie",children:[(0,Re.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!h&&(0,Re.jsxs)("div",{className:"hb-chart-figure",children:[(0,Re.jsx)("span",{className:"hb-chart-big",children:y.value}),(0,Re.jsx)("span",{className:"hb-chart-at",children:y.label})]}),(0,Re.jsxs)("div",{className:"hb-pie-body",children:[(0,Re.jsxs)("svg",{ref:s,width:u,height:u,viewBox:`0 0 ${vu} ${vu}`,className:"hb-pie-svg",role:"img","aria-label":Ll(e),...ur(p.length,t,M,!1,()=>t!==null&&T(t)),children:[v.map((H,A)=>(0,Re.jsx)("path",{d:jE(H.start,H.end,x),fill:wm(String(e.x[A]),A),opacity:B(A),className:"hb-slice",onClick:()=>T(A),onPointerEnter:U(A),onPointerLeave:U(null)},A)),h&&(0,Re.jsxs)("g",{textAnchor:"middle",pointerEvents:"none",children:[(0,Re.jsx)("text",{x:zo,y:zo-2,className:"hb-pie-total",children:y.value}),(0,Re.jsx)("text",{x:zo,y:zo+15,className:"hb-chart-axis",children:IE(y.label)})]})]}),(0,Re.jsx)("table",{className:"hb-pie-legend",children:(0,Re.jsx)("tbody",{children:p.map((H,A)=>(0,Re.jsxs)("tr",{onClick:()=>T(A),onPointerEnter:U(A),onPointerLeave:U(null),style:{opacity:B(A)},children:[(0,Re.jsx)("td",{className:"hb-pie-swatch",children:(0,Re.jsx)("i",{style:{background:wm(String(e.x[A]),A)}})}),(0,Re.jsx)("td",{className:"hb-pie-name",children:e.x[A]}),!b&&(0,Re.jsx)("td",{className:"hb-pie-value",children:C(H,f)}),(0,Re.jsx)("td",{className:"hb-pie-share",children:Hd(H/d)})]},A))})}),(0,Re.jsx)(pr,{tip:r})]}),e.caveat&&(0,Re.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Re.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,Re.jsx)(dr,{detail:o.detail,onClose:O})]})}var Fn=S(j(),1);var Ze=S(N(),1),YE=28;function W2({spec:e}){let t=(0,Fn.useRef)(null),n=(0,Fn.useRef)(null),r=Wt(t),[a,o]=(0,Fn.useState)(null),[i,l]=(0,Fn.useState)(null),s=(0,Fn.useContext)(Et),u=(0,Fn.useRef)(null),c=(0,Fn.useMemo)(()=>$d(e,null),[e]),p=(0,Fn.useMemo)(()=>s2(e,r,c),[e,r,c]),d=(0,Fn.useMemo)(()=>a===null||!p.dots[a]?null:{...fm(e,a,p),key:P2(p.dots[a])},[e,a,p]);function f(m){let y=h(m);y!==void 0&&o(y)}function h(m){let y=n.current?.getBoundingClientRect();if(!y||!y.width)return;let w=(m.clientX-y.left)/y.width*p.W,k=(m.clientY-y.top)/y.height*p.H,T=-1,O=YE;return p.dots.forEach((M,B)=>{let U=Math.hypot(M.cx-w,M.cy-k);U<=O&&([T,O]=[B,U])}),T<0?null:T}function x(m){let y=fm(e,m,p);return{datum:y.title,x:P2(p.dots[m]),chartTitle:e.title,kind:cr.scatter,rows:y.rows,note:`Point ${m+1} of ${p.dots.length}`,source:e.source}}let v=m=>m!==null&&!s&&l({at:m,detail:x(m)}),g=()=>{l(null),n.current?.focus()},b=m=>{(m!==null||!i)&&o(m)};return(0,Ze.jsxs)(Ze.Fragment,{children:[(0,Ze.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Ze.jsx)("figcaption",{className:"hb-chart-head",children:(0,Ze.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Scatter"})}),(0,Ze.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Ze.jsxs)("svg",{ref:n,width:"100%",height:p.H,viewBox:`0 0 ${p.W} ${p.H}`,className:"hb-chart-svg",role:"img","aria-label":qE(e,p),...ur(p.dots.length,a,b,!1,()=>v(a)),onPointerDown:m=>{u.current={x:m.clientX,y:m.clientY},f(m)},onPointerMove:m=>(m.buttons||m.pointerType==="mouse")&&f(m),onPointerLeave:()=>b(null),onClick:m=>{let y=u.current;if(y&&Math.abs(m.clientX-y.x)+Math.abs(m.clientY-y.y)<8){let w=h(m)??null;w!==null&&(o(w),v(w))}},children:[(0,Ze.jsx)(GE,{spec:e,layout:p}),p.dots.map((m,y)=>(0,Ze.jsx)("circle",{cx:m.cx,cy:m.cy,r:"4",fill:oe(m.series),opacity:a===null||a===y?1:.55,className:"hb-chart-dot",children:(0,Ze.jsx)("title",{children:XE(e,m)})},`${m.series}-${y}`))]}),(0,Ze.jsx)(pr,{tip:d})]}),e.series.length>1&&(0,Ze.jsx)(yi,{series:e.series}),e.source&&(0,Ze.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Ze.jsx)(dr,{detail:i.detail,onClose:g})]})}function GE({spec:e,layout:t}){return(0,Ze.jsxs)("g",{"aria-hidden":"true",children:[t.yTicks.map(n=>(0,Ze.jsxs)("g",{children:[(0,Ze.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Ze.jsx)("text",{x:t.left-Ke,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:C(n,e.unit)})]},n)),(0,Ze.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),t.xTicks.map(n=>(0,Ze.jsx)("text",{x:t.xAt(n),y:t.H-8,textAnchor:"middle",className:"hb-chart-axis",children:C(n)},n))]})}function P2(e){return e.series===0?e.point.label:void 0}function XE(e,t){let n=cu(e.title),r=`${n.x??"x"} ${C(t.x)}, ${n.y??"y"} ${C(t.y)}`;return t.point.label?`${r}, ${t.point.label}`:r}function qE(e,t){let n=e.title??"Scatter",r=t.dots;if(!r.length)return`${n}: no points with two numbers`;let a=cu(e.title),o=l=>{let s=Math.min(...l),u=Math.max(...l);return s===u?C(s):`${C(s)} to ${C(u)}`},i=`${r.length} point${r.length===1?"":"s"}`;return`${n}: ${a.x??"x"} ${o(r.map(l=>l.x))}, ${a.y??"y"} ${o(r.map(l=>l.y))}, ${i}`}var Lr=S(j(),1);var Ce=S(N(),1);function J2({spec:e}){let t=(0,Lr.useRef)(null),n=(0,Lr.useRef)(null),r=Wt(t),[a,o]=(0,Lr.useState)(null),[i,l]=(0,Lr.useState)(null),s=(0,Lr.useContext)(Et),u=(0,Lr.useRef)(null),c=(0,Lr.useMemo)(()=>u2(e,r),[e,r]),p=a===null||!c.bars[a]?null:{...hm(e,a,c),key:String(e.x[a])},d=e.series[0]?.unit??e.unit,f=c.bars.length-1,h=a??(c.bars[f]?f:null),x=h===null?null:c.bars[h];function v(k){let T=g(k);T!==void 0&&o(T)}function g(k){let T=n.current?.getBoundingClientRect();if(!T||!T.width)return;let O=(k.clientX-T.left)/T.width*c.W,M=-1,B=c.slot/2;return c.bars.forEach((U,H)=>{if(U===null)return;let A=Math.abs(c.xAt(H)-O);A<=B&&([M,B]=[H,A])}),M<0?null:M}function b(k){let T=hm(e,k,c),O=c.bars[k]?.total?"Total":cr.waterfall;return{datum:T.title,x:String(e.x[k]),chartTitle:e.title,kind:O,rows:T.rows,note:T.note,source:e.source}}let m=k=>{k===null||s||!c.bars[k]||l({at:k,detail:b(k)})},y=()=>{l(null),n.current?.focus()},w=k=>{(k!==null||!i)&&o(k)};return(0,Ce.jsxs)(Ce.Fragment,{children:[(0,Ce.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Ce.jsx)("figcaption",{className:"hb-chart-head",children:(0,Ce.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Waterfall"})}),e.figure!==!1&&x!==null&&(0,Ce.jsxs)("div",{className:"hb-chart-figure",children:[(0,Ce.jsx)("span",{className:"hb-chart-big",children:C(x.to,d)}),(0,Ce.jsx)("span",{className:"hb-chart-at",children:e.x[h]})]}),(0,Ce.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Ce.jsxs)("svg",{ref:n,width:"100%",height:c.H,viewBox:`0 0 ${c.W} ${c.H}`,className:"hb-chart-svg",role:"img","aria-label":ZE(e,c),...ur(c.bars.length,a,w,!1,()=>m(a)),onPointerDown:k=>{u.current={x:k.clientX,y:k.clientY},v(k)},onPointerMove:k=>(k.buttons||k.pointerType==="mouse")&&v(k),onPointerLeave:()=>w(null),onClick:k=>{let T=u.current;if(T&&Math.abs(k.clientX-T.x)+Math.abs(k.clientY-T.y)<8){let O=g(k)??null;O!==null&&(o(O),m(O))}},children:[(0,Ce.jsx)(KE,{spec:e,layout:c}),(0,Ce.jsx)("g",{"aria-hidden":"true",children:c.bars.map((k,T)=>{let O=T?c.bars[T-1]:null;if(!k||!O)return null;let M=c.yAt(O.to);return(0,Ce.jsx)("line",{x1:c.xAt(T-1)+c.bar/2,x2:c.xAt(T)-c.bar/2,y1:M,y2:M,className:"hb-waterfall-link"},T)})}),c.bars.map((k,T)=>k===null?null:(0,Ce.jsx)("path",{d:fu(c.xAt(T)-c.bar/2,c.bar,c.yAt(k.from),c.yAt(k.to)),fill:VE(k),opacity:a===null||a===T?1:.55,className:"hb-chart-bar",children:(0,Ce.jsx)("title",{children:FE(k,String(e.x[T]),d)})},T)),c.valueLabels&&c.bars.map((k,T)=>k===null?null:(0,Ce.jsx)("text",{x:c.xAt(T),y:k.to>=k.from?c.yAt(k.to)-6:c.yAt(k.to)+14,textAnchor:"middle",className:"hb-chart-value",children:Kd(k,d)},T)),(0,Ce.jsx)("g",{"aria-hidden":"true",children:c.labels.map((k,T)=>(0,Ce.jsx)("text",{x:c.xAt(T),y:c.H-7,textAnchor:"middle",className:"hb-chart-axis",children:k},T))})]}),(0,Ce.jsx)(pr,{tip:p})]}),e.source&&(0,Ce.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Ce.jsx)(dr,{detail:i.detail,onClose:y})]})}function VE(e){return e.total?oe(0):e.to>=e.from?"var(--hb-good)":"var(--hb-warn)"}function KE({spec:e,layout:t}){return(0,Ce.jsxs)("g",{"aria-hidden":"true",children:[t.ticks.map(n=>(0,Ce.jsxs)("g",{children:[(0,Ce.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Ce.jsx)("text",{x:t.left-Ke,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:C(n,e.unit)})]},n)),(0,Ce.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(0),y2:t.yAt(0),className:"hb-chart-rule-strong"})]})}function FE(e,t,n){if(e.total)return`${t}, total ${C(e.to,n)}`;let r=e.to-e.from;return`${t}, ${r<0?"minus":"plus"} ${C(Math.abs(r),n)}, balance ${C(e.to,n)}`}function ZE(e,t){let n=t.bars.filter(o=>o!==null),r=e.title??"Waterfall";if(!n.length)return`${r}: no point with a value`;let a=e.series[0]?.unit??e.unit;return`${r}: ${n.length} of ${e.x.length} bars, balance ${C(n[n.length-1].to,a)}`}var X=S(N(),1),QE=60;function jl({spec:e,pointInfo:t}){return(0,X.jsx)(bu.Provider,{value:t,children:(0,X.jsx)(PE,{spec:e})})}function PE({spec:e}){return e.type==="gauge"?(0,X.jsx)(j2,{spec:e}):e.type==="bullet"?(0,X.jsx)(I2,{spec:e}):e.type==="funnel"?(0,X.jsx)(Y2,{spec:e}):e.type==="pareto"?(0,X.jsx)(G2,{spec:e}):e.type==="radar"?(0,X.jsx)(X2,{spec:e}):e.type==="control"?(0,X.jsx)(q2,{spec:e}):e.type==="bubble"?(0,X.jsx)(V2,{spec:e}):e.type==="box"?(0,X.jsx)(K2,{spec:e}):e.type==="treemap"?(0,X.jsx)(F2,{spec:e}):e.type==="pie"||e.type==="donut"?(0,X.jsx)(Q2,{spec:e}):e.type==="scatter"?(0,X.jsx)(W2,{spec:e}):e.type==="waterfall"?(0,X.jsx)(J2,{spec:e}):pi(e)==="hbar"?(0,X.jsx)(R2,{spec:e}):(0,X.jsx)(WE,{spec:e})}function WE({spec:e}){let t=(0,en.useRef)(null),n=(0,en.useRef)(null),r=Wt(t),[a,o]=(0,en.useState)(null),[i,l]=(0,en.useState)(null),s=(0,en.useRef)(null),u=(0,en.useContext)(Et),c=(0,en.useId)().replace(/[^a-zA-Z0-9]/g,""),p=e.x.length,d=e.type==="stacked"||e.type==="area",f=(0,en.useMemo)(()=>d?Yk(e.series,p):null,[e,p,d]),h=(0,en.useMemo)(()=>$d(e,f),[e,f]),x=(0,en.useMemo)(()=>i2(e,r,h),[e,r,h]),v=(0,en.useMemo)(()=>a===null?null:{...pm(e,a,x),key:String(e.x[a])},[e,a,x]);function g(M){let B=b(M);B!==null&&o(B)}function b(M){let B=n.current?.getBoundingClientRect();if(!B||!B.width)return null;let U=(M.clientX-B.left)/B.width*x.W,H=0;for(let A=1;A<p;A++)Math.abs(x.xAt(A)-U)<Math.abs(x.xAt(H)-U)&&(H=A);return H}function m(M){let B=pm(e,M,x);return{datum:B.title,x:String(e.x[M]),chartTitle:e.title,kind:cr[e.type],rows:B.rows,note:B.note,source:e.source}}let y=M=>M!==null&&!u&&l({at:M,detail:m(M)}),w=()=>{l(null),n.current?.focus()},k=M=>{(M!==null||!i)&&o(M)},T=e.type==="combo"||e.type==="bar"&&e.series.length>1||e.type==="line"&&e.series.length>1,O=e.type==="line"&&p>=QE;return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("figure",{className:`hb-card hb-chart${O?" hb-chart-wide":""}`,children:[(0,X.jsx)(eM,{spec:e,hover:a}),(0,X.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,X.jsxs)("svg",{ref:n,width:"100%",height:x.H,viewBox:`0 0 ${x.W} ${x.H}`,className:"hb-chart-svg",role:"img","aria-label":Ll(e),...ur(p,a,k,!1,()=>y(a)),onPointerDown:M=>{s.current={x:M.clientX,y:M.clientY},g(M)},onPointerMove:M=>(M.buttons||M.pointerType==="mouse")&&g(M),onPointerLeave:()=>k(null),onClick:M=>{let B=s.current;if(B&&Math.abs(M.clientX-B.x)+Math.abs(M.clientY-B.y)<8){let U=b(M);U!==null&&(o(U),y(U))}},children:[(0,X.jsx)(tM,{spec:e,layout:x}),(0,X.jsx)(nM,{spec:e,layout:x}),e.type==="range"&&x.ticks.length>0&&(0,X.jsx)(xm,{spec:e,layout:x}),e.type==="line"&&(0,X.jsx)(v2,{spec:e,layout:x,gid:c,hover:a}),e.type==="bar"&&(0,X.jsx)(k2,{spec:e,layout:x,hover:a}),e.type==="stacked"&&f&&(0,X.jsx)(S2,{bands:f,layout:x,hover:a}),e.type==="area"&&f&&(0,X.jsx)(C2,{bands:f,layout:x}),e.type==="combo"&&(0,X.jsx)(T2,{spec:e,layout:x,hover:a}),e.type==="histogram"&&(0,X.jsx)(N2,{spec:e,layout:x,hover:a}),e.type==="range"&&(0,X.jsx)(A2,{spec:e,layout:x,hover:a}),(e.type==="area"||e.type==="combo")&&a!==null&&(0,X.jsx)(ym,{layout:x,at:a})]}),(0,X.jsx)(pr,{tip:v})]}),T&&(0,X.jsx)(yi,{series:e.series}),d&&e.series.length>1&&(0,X.jsx)(yi,{series:e.series,at:a??eS(e),unit:e.unit}),e.caveat&&(0,X.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,X.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,X.jsx)(dr,{detail:i.detail,onClose:w})]})}function eS(e){let{last:t}=bi(e.series[0].data);return t<0?e.x.length-1:t}function JE(e){return e.type!=="histogram"?eS(e):Math.max(am(e.series[0].data).tallest,0)}function eM({spec:e,hover:t}){let n=e.type==="stacked"||e.type==="area",r=e.type==="line"?em(e.series[0].data):null,a=t??JE(e),o=e.series[0],i=n?e.unit:o.unit??e.unit,l=e.type==="histogram",s=e.type==="range"?o.span?.[a]??null:null,u=l?am(o.data):null,c=l?o.data[a]??null:s?s.now??pu(s.low,s.high,i):n?Gk(e.series,a):o.data[a]??null,p=n?[]:e.series.slice(1),d=e.figure!==!1,f=[t!==null||l||s?String(e.x[a]):"",u?`${u.total} counted`:"",s&&s.now!==null&&s.low!==null&&s.high!==null?pu(s.low,s.high,i):""].filter(Boolean).join(" \xB7 ");return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("figcaption",{className:"hb-chart-head",children:[(0,X.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),r!==null&&d&&(0,X.jsxs)("span",{className:`hb-chip ${r>=0?"hb-chip-good":"hb-chip-warn"}`,children:[r>=0?"\u25B2":"\u25BC"," ",Math.abs(r).toFixed(1),"%"]})]}),d&&(0,X.jsxs)("div",{className:"hb-chart-figure",children:[(0,X.jsx)("span",{className:"hb-chart-big",children:c===null?"\u2013":typeof c=="string"?c:C(c,i)}),(0,X.jsxs)("span",{className:"hb-chart-at",children:[f,p.map((h,x)=>{let v=h.data[a]??null;return v===null?null:(0,X.jsxs)("span",{className:"hb-chart-other",children:[h.name?`${h.name} `:"",C(v,h.unit??e.unit)]},x)})]})]})]})}function tM({spec:e,layout:t}){let n=e.x.length-1,r=a=>t.slotted?"middle":a===0&&n>0?"start":a===n&&n>0?"end":"middle";return(0,X.jsx)("g",{children:t.xLabels.map(a=>(0,X.jsx)("text",{x:t.xAt(a),y:t.base+19,textAnchor:r(a),className:"hb-chart-axis",children:String(e.x[a])},a))})}function nM({spec:e,layout:t}){return(0,X.jsxs)("g",{children:[e.yLabel&&(0,X.jsx)("text",{x:t.left,y:t.top-6,className:"hb-chart-axis",children:e.yLabel}),e.xLabel&&(0,X.jsx)("text",{x:t.left,y:t.H-2,className:"hb-chart-axis",children:e.xLabel})]})}var et=S(N(),1);function tS({title:e,inputs:t,outputs:n,chart:r}){let[a,o]=sr({door:"identity",initial:()=>Object.fromEntries(t.map(u=>[u.id,u.value])),revive:u=>{if(!u||typeof u!="object"||Array.isArray(u))return null;let c=new Set(t.map(d=>d.id)),p={};for(let[d,f]of Object.entries(u))c.has(d)&&typeof f=="number"&&isFinite(f)&&(p[d]=f);return p},stored:u=>u}),i=(0,km.useMemo)(()=>new Map(t.map(u=>[u.id,a[u.id]??u.value])),[t,a]),l=(u,c)=>o({...a,[u]:c}),s=(0,km.useMemo)(()=>r?e2(r,i):null,[r,i]);return(0,et.jsxs)("div",{className:"hb-card hb-calc",children:[e&&(0,et.jsx)("div",{className:"hb-card-title",children:(0,et.jsx)(Q,{text:e})}),t.map(u=>(0,et.jsx)(Sm,{input:u,value:i.get(u.id)??u.value,onMove:c=>l(u.id,c)},u.id)),n.length>0&&(0,et.jsx)("div",{className:"hb-calc-results",children:n.map((u,c)=>(0,et.jsx)(rM,{output:u,values:i},c))}),s&&(0,et.jsx)(jl,{spec:s})]})}function Sm({input:e,value:t,onMove:n}){return(0,et.jsxs)("label",{className:"hb-calc-slider",children:[(0,et.jsxs)("span",{className:"hb-calc-head",children:[(0,et.jsx)("span",{className:"hb-calc-label",children:(0,et.jsx)(Q,{text:e.label})}),(0,et.jsx)("span",{className:"hb-calc-value",children:_r(t,e.unit)})]}),(0,et.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:t,onChange:r=>n(Number(r.target.value))}),(0,et.jsxs)("span",{className:"hb-calc-ends",children:[(0,et.jsx)("span",{children:_r(e.min,e.unit)}),(0,et.jsx)("span",{children:_r(e.max,e.unit)})]})]})}function rM({output:e,values:t}){let n=fi(e.formula,t);return(0,et.jsxs)("div",{className:"hb-calc-result",children:[(0,et.jsx)("div",{className:"hb-calc-result-label",children:(0,et.jsx)(Q,{text:e.label})}),(0,et.jsx)("div",{className:"hb-calc-result-value","aria-live":"polite",children:n===null?"\u2013":_r(n,e.unit)})]})}var aM=6,oM=6,iM=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function nS(e,t){let n=[];if((te([e.inputs,e.sliders])??[]).forEach((c,p)=>{let d=t.at("inputs").at(p),f=Tm(c,d);if(f){if(n.some(h=>h.id===f.id)){d.drop(`input id "${f.id}" is used twice`);return}n.push(f)}}),!n.length)return t.drop("calculator has no usable input");let a=$(n,aM,t,"inputs"),o=a.map(c=>c.id),i=[];(te([e.outputs,e.results])??[]).forEach((c,p)=>{let d=lM(c,o,t.at("outputs").at(p));d&&i.push(d)});let s=E([e.title],80),u=e.chart===void 0?void 0:Jk(e.chart,o,t.at("chart"));return _({type:"calculator",title:s,inputs:a,outputs:$(i,oM,t,"outputs"),chart:u})}function Tm(e,t){if(!e||typeof e!="object")return t.drop("input is not an object");let n=E([e.id,e.name,e.key],24);if(!n||!iM.test(n)||No(n))return t.drop(`input needs an id like "p" or "rate" (got ${JSON.stringify(n??null)})`);let r=E([e.label,e.title],40)??n,a=D(e.value)??D(e.default),o=D(e.min)??0,i=D(e.max)??sM(a);if(i<=o)return t.drop("input's max must be above its min");let l=uM(D(e.step))??Nm((i-o)/100),s=Math.min(i,Math.max(o,a??o));return _({id:n,label:r,min:o,max:i,step:l,value:s,unit:E([e.unit],12)})}function lM(e,t,n){if(!e||typeof e!="object")return n.drop("output is not an object");let r=E([e.label,e.title,e.name],40),a=E([e.formula,e.expr,e.value],300);if(!r||!a)return n.drop("output needs a label and a formula");try{let o=ia(la(a)).filter(i=>!t.includes(i));o.length&&n.drop(`formula uses ${o.join(", ")}, which no input has; shows \u2013`)}catch(o){n.drop(`formula can't be read (${o.message}); shows \u2013`)}return _({label:r,formula:a,unit:E([e.unit],12)})}function sM(e){return e!==null&&e>0?e*2:100}function uM(e){return e!==null&&e>0?e:null}function Nm(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return n<1.5?t:n<3.5?2*t:n<7.5?5*t:10*t}var Bm=S(j(),1);var Zn=S(j(),1),Il=S(N(),1),rS=(0,Zn.createContext)(null);function Lo({has:e,inline:t=!1,children:n}){let[r,a]=(0,Zn.useState)(null),o=(0,Zn.useCallback)((i,l)=>{a(s=>l!=null?{owner:i,peek:l}:s?.owner===i?null:s)},[]);return(0,Il.jsxs)(rS.Provider,{value:t?null:o,children:[n,e&&!t&&(0,Il.jsx)("div",{className:"hb-info-peeks",children:r&&(0,Il.jsx)("div",{className:"hb-info-peek-at",children:r.peek},r.owner)})]})}function mr({peek:e}){let t=(0,Zn.useContext)(rS),n=(0,Zn.useId)();return(0,Zn.useLayoutEffect)(()=>{t?.(n,e)}),(0,Zn.useLayoutEffect)(()=>()=>t?.(n,null),[t,n]),e==null||t?null:(0,Il.jsx)("div",{className:"hb-info-peek-at",children:e})}var xr=S(j(),1);var tt=S(j(),1),Am=S(N(),1),cM=560,wi=(0,tt.createContext)(null),Cm=(0,tt.createContext)(0);function aS({boardRef:e,children:t}){let n=pM(e),r=n>=cM,[a,o]=(0,tt.useState)(null),i=(0,tt.useRef)(0),l=(0,tt.useCallback)(f=>{let h=++i.current;o(x=>x?.id===f.id?null:{...f,mode:r?"panel":"peek",opening:h})},[r]),s=(0,tt.useCallback)(()=>o(null),[]),u=(0,tt.useCallback)((f,h)=>{o(x=>x&&Wd(x,f.id,f.anchor,h)&&!dM(x,f)?{...f,mode:x.mode,opening:x.opening}:x)},[]),c=(0,tt.useCallback)(f=>{o(h=>h&&h.id===f&&h.mode!=="peek"?{...h,mode:"peek"}:h)},[]);(0,tt.useLayoutEffect)(()=>{let f=r?"panel":"peek";o(h=>h&&h.mode!==f?{...h,mode:f}:h)},[r]);let[,p]=(0,tt.useReducer)(f=>f+1,0);(0,tt.useLayoutEffect)(()=>{o(f=>f&&!f.anchor.isConnected?null:f)});let d=(0,tt.useMemo)(()=>({wide:r,open:a,toggle:l,close:s,update:u,showPeek:c,recheck:p}),[r,a,l,s,u,c]);return(0,Am.jsx)(wi.Provider,{value:d,children:(0,Am.jsx)(Cm.Provider,{value:n,children:t})})}function Wd(e,t,n,r){return e.anchor===n?!0:e.id===t&&!e.anchor.isConnected&&(r===void 0||r===e.anchor)}function dM(e,t){return e.id===t.id&&e.anchor===t.anchor&&e.title===t.title&&e.meta===t.meta&&(e.info===t.info||JSON.stringify(e.info)===JSON.stringify(t.info))}function pM(e){let[t,n]=(0,tt.useState)(0);return(0,tt.useLayoutEffect)(()=>{let r=e.current;if(!r)return;let a=()=>n(Math.round(r.getBoundingClientRect().width));if(a(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(a);return o.observe(r),()=>o.disconnect()},[e]),t}var ki=S(N(),1);function Em(e){return e==="Details"?e:`Details: ${e}`}function oS({title:e,expanded:t,onToggle:n,ref:r}){let a=i=>{i.stopPropagation(),n()},o=i=>{(i.key==="Enter"||i.key===" ")&&i.stopPropagation()};return(0,ki.jsx)("button",{ref:r,type:"button",className:"hb-info-mark","aria-expanded":t,"aria-label":Em(e),onClick:a,onKeyDown:o,children:(0,ki.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ki.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,ki.jsx)("path",{d:"M12 11v5.5"}),(0,ki.jsx)("circle",{cx:"12",cy:"7.6",r:"0.7",fill:"currentColor"})]})})}var gr=S(j(),1);var ku=S(j(),1);var Hr=S(j(),1);var Si=S(j(),1);var be=S(N(),1),fM=4;function iS({block:e}){let{externalResources:t}=(0,Si.useContext)(V),[n,r]=(0,Si.useState)(new Set),[a,o]=(0,Si.useState)(null);if(!t)return(0,be.jsxs)("div",{className:"hb-text",role:"note",children:[e.title&&(0,be.jsx)("div",{children:e.title}),"Images unavailable in this view.",e.images.map((u,c)=>(0,be.jsxs)("div",{children:[u.caption,u.caption&&u.source?" \u2014 ":"",u.source]},c))]});let i=e.images.map((u,c)=>({photo:u,i:c})).filter(({photo:u})=>!n.has(u.url));if(!i.length)return null;let l=u=>r(c=>new Set(c).add(u)),s=i.length>=fM;return(0,be.jsxs)("figure",{className:s?"hb-photos hb-photos-grid":"hb-photos",children:[e.title&&(0,be.jsx)("figcaption",{className:"hb-chart-title",children:e.title}),(0,be.jsx)(Lo,{has:i.some(({photo:u})=>u.info?.length),inline:s,children:(0,be.jsx)("div",{className:"hb-photo-strip",children:i.map(({photo:u,i:c})=>(0,be.jsx)(hM,{photo:u,grid:s,id:`images.${c}`,onOpen:()=>o(u),onFail:()=>l(u.url)},u.url))})}),a&&(0,be.jsx)(Mm,{photo:a,onClose:()=>o(null)})]})}function hM({photo:e,grid:t,id:n,onOpen:r,onFail:a}){let o=Xe({info:e.info,title:e.infoTitle??e.caption??"Photo",id:n}),i=(0,be.jsx)("a",{className:"hb-photo-download",href:e.url,download:e.caption||"photo","aria-label":`Download ${e.caption??"photo"}`,onClick:c=>c.stopPropagation(),children:(0,be.jsx)("span",{"aria-hidden":"true",children:"\u2193"})}),l=(0,be.jsx)("img",{src:e.url,alt:e.caption??"",loading:"lazy",referrerPolicy:"no-referrer",onError:a}),s=(0,be.jsxs)(be.Fragment,{children:[e.caption&&(0,be.jsx)("span",{className:"hb-photo-caption",children:e.caption}),e.source&&(0,be.jsx)("span",{className:"hb-photo-source",children:e.source})]}),u=t?(0,be.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,be.jsx)("button",{type:"button",className:"hb-photo-open",onClick:r,"aria-label":e.caption??"Open photo",children:l}),(0,be.jsxs)("div",{className:"hb-photo-text",children:[(0,be.jsx)("button",{type:"button",className:"hb-photo-label",onClick:r,children:s}),i]}),o.mark]}):(0,be.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,be.jsxs)("button",{type:"button",className:"hb-photo-open",onClick:r,"aria-label":e.caption??"Open photo",children:[l,(e.caption||e.source)&&(0,be.jsx)("span",{className:"hb-photo-text",children:s})]}),i,o.mark]});return o.has?(0,be.jsxs)(be.Fragment,{children:[u,(0,be.jsx)(mr,{peek:o.peek})]}):u}function Mm({photo:e,onClose:t}){return(0,Si.useEffect)(()=>{let n=Mo(),r=a=>{a.key!=="Escape"||!ua(n)||(a.stopImmediatePropagation(),t())};return window.addEventListener("keydown",r),()=>{window.removeEventListener("keydown",r),Ro(n)}},[t]),(0,be.jsxs)("div",{className:"hb-photo-overlay",role:"dialog","aria-label":e.caption??"Photo",onClick:t,children:[(0,be.jsx)("img",{src:e.url,alt:e.caption??"",referrerPolicy:"no-referrer"}),(e.caption||e.source)&&(0,be.jsxs)("div",{className:"hb-photo-overlay-text",children:[e.caption,e.source&&(0,be.jsxs)("span",{children:[" \xB7 ",e.source]})]})]})}var Dr=S(N(),1);function lS({photos:e,compact:t}){let[n,r]=(0,Hr.useState)(new Set),[a,o]=(0,Hr.useState)(null),[i,l]=(0,Hr.useState)(!1),s=(0,Hr.useRef)(null),u=(0,Hr.useRef)(null),c=(0,Hr.useCallback)(()=>o(null),[]);(0,Hr.useLayoutEffect)(()=>{let y=u.current;u.current=null,y!==null&&s.current?.querySelectorAll(".hb-collage-tile")[y]?.focus()},[i]);let p=e.filter(y=>!n.has(y.url));if(!p.length)return null;let d=t?2:3,f=p.slice(0,d),h=p.length-f.length,x=y=>r(w=>new Set(w).add(y)),v=()=>{u.current=d-1,l(!0)},g=(y,w=0)=>(0,Dr.jsxs)("button",{type:"button",className:"hb-collage-tile",...w?{onClick:v,"aria-label":`Show all ${p.length} photos`,"aria-expanded":!1}:{onClick:()=>o(y),"aria-label":y.caption??"Open photo"},children:[(0,Dr.jsx)("img",{src:y.url,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>x(y.url)}),w>0?(0,Dr.jsxs)("span",{className:"hb-collage-more","aria-hidden":"true",children:["+",w]}):(y.caption||y.source)&&(0,Dr.jsxs)("span",{className:"hb-collage-text","aria-hidden":"true",children:[y.caption&&(0,Dr.jsx)("span",{className:"hb-collage-caption",children:y.caption}),y.source&&(0,Dr.jsx)("span",{className:"hb-collage-source",children:y.source})]})]},y.url),b=i&&h>0,m=b?["hb-collage","hb-collage-all"]:["hb-collage",`hb-collage-${f.length}`];return t&&m.push("hb-collage-compact"),(0,Dr.jsxs)("div",{ref:s,className:m.join(" "),children:[b?p.map(y=>g(y)):f.map((y,w)=>g(y,w===f.length-1?h:0)),b&&(0,Dr.jsx)("button",{type:"button",className:"hb-collage-fewer","aria-expanded":!0,onClick:()=>{u.current=d-1,l(!1)},children:"Fewer photos"}),a&&(0,Dr.jsx)(Mm,{photo:a,onClose:c})]})}var Ha=S(N(),1);function sS({title:e,meta:t,onClose:n,titleId:r,titleRef:a}){return(0,Ha.jsxs)("div",{className:"hb-info-head",children:[(0,Ha.jsxs)("div",{className:"hb-info-heading",children:[(0,Ha.jsx)("div",{className:"hb-info-title",id:r,ref:a,...a?{tabIndex:-1}:{},children:e}),t&&(0,Ha.jsx)("div",{className:"hb-info-meta",children:t})]}),(0,Ha.jsx)("button",{type:"button",className:"hb-info-close","aria-label":"Close details",onClick:n,children:(0,Ha.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ha.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})})]})}var xt=S(N(),1);function Jd({title:e,meta:t,info:n,compact:r,onClose:a,titleId:o,titleRef:i}){let l=(0,ku.useContext)(Ao),s=(0,ku.useContext)(sa),{collage:u,captions:c,facts:p,factsAt:d,body:f,actions:h}=(0,ku.useMemo)(()=>f2(n,s),[n,s]),x=l?l([...f,...h]):[],v=d??f.length;return(0,xt.jsxs)(xt.Fragment,{children:[(0,xt.jsx)(sS,{title:e,meta:t,onClose:a,titleId:o,titleRef:i}),(0,xt.jsx)("div",{className:r?"hb-info-body hb-info-compact":"hb-info-body",children:(0,xt.jsx)(Dl,{children:(0,xt.jsxs)(Qd,{children:[u&&(0,xt.jsx)(lS,{photos:u,compact:r}),c&&(0,xt.jsx)("p",{className:"hb-info-captions",children:c.join(" \xB7 ")}),x.slice(0,v),p&&(0,xt.jsx)(bM,{facts:p}),x.slice(v,f.length),h.length>0&&(0,xt.jsx)("div",{className:"hb-info-actions",children:x.slice(f.length)})]})})})]})}function bM({facts:e}){return(0,xt.jsx)("dl",{className:"hb-info-facts",children:e.map(([t,n],r)=>(0,xt.jsxs)("div",{className:"hb-info-fact",children:[(0,xt.jsx)("dt",{children:(0,xt.jsx)(Q,{text:t})}),(0,xt.jsx)("dd",{children:(0,xt.jsx)(Q,{text:n})})]},r))})}var Su=S(N(),1),uS=14;function cS({title:e,meta:t,info:n,onClose:r}){let a=(0,gr.useRef)(null),o=(0,gr.useContext)(wi)?.open?.anchor,i=(0,gr.useRef)(o);i.current=o;let l=()=>{let u=a.current,c=i.current;if(!u||!c?.isConnected)return;let p=c.getBoundingClientRect(),d=u.getBoundingClientRect(),f=p.left+p.width/2-(d.left+u.clientLeft),h=uS,x=Math.max(d.width-uS,h);u.style.setProperty("--hb-info-notch-x",`${Math.round(Math.min(Math.max(f,h),x))}px`)};(0,gr.useLayoutEffect)(l),(0,gr.useEffect)(()=>{window.addEventListener("scroll",l,!0),window.addEventListener("resize",l);let u=typeof ResizeObserver>"u"||!a.current?null:new ResizeObserver(l);return u?.observe(a.current),()=>{window.removeEventListener("scroll",l,!0),window.removeEventListener("resize",l),u?.disconnect()}},[]);let s=(0,gr.useRef)(r);return s.current=r,(0,gr.useEffect)(()=>{let u=Mo(),c=p=>{if(p.key!=="Escape"||!ua(u))return;let d=document.activeElement;d&&d!==document.body&&!d.closest(".hb-blocks")||(p.stopImmediatePropagation(),s.current())};return window.addEventListener("keydown",c),()=>{window.removeEventListener("keydown",c),Ro(u)}},[]),(0,gr.useEffect)(()=>{let u=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;a.current?.scrollIntoView?.({block:"nearest",behavior:u?"auto":"smooth"})},[]),(0,Su.jsxs)("section",{ref:a,className:"hb-info-peek",role:"region","aria-label":Em(e),children:[(0,Su.jsx)("span",{className:"hb-info-peek-notch","aria-hidden":"true"}),(0,Su.jsx)(Jd,{title:e,meta:t,info:n,compact:!0,onClose:r})]})}var Rm=S(N(),1),mM={has:!1,mark:null,peek:null,open:()=>{}};function Xe({info:e,title:t,meta:n,id:r}){let a=(0,xr.useContext)(Et),o=(0,xr.useContext)(Ao),i=(0,xr.useContext)(aa),l=(0,xr.useContext)(wi),s=(0,xr.useRef)(null),u=`${i??""}#${r}`,c=(0,xr.useRef)(void 0);(0,xr.useLayoutEffect)(()=>{let x=s.current,v=c.current;c.current=x,!(a||!l||!o||!l.open||!Wd(l.open,u,x,v))&&(!e?.length||!x?l.close():l.update({id:u,info:e,title:t,...n?{meta:n}:{},anchor:x},v))});let p=(0,xr.useRef)(l?.recheck);if(p.current=l?.recheck,(0,xr.useLayoutEffect)(()=>()=>p.current?.(),[]),!e?.length||a||!l||!o)return mM;let d=!!l.open&&Wd(l.open,u,s.current,c.current),f=()=>{let x=s.current;x&&l.toggle({id:u,info:e,title:t,...n?{meta:n}:{},anchor:x})},h=()=>{l.close(),s.current?.focus({preventScroll:!0})};return{has:!0,mark:(0,Rm.jsx)(oS,{ref:s,title:t,expanded:d,onToggle:f}),peek:d&&l.open?.mode==="peek"?(0,Rm.jsx)(cS,{title:t,meta:n,info:e,onClose:h}):null,open:f}}var pe=S(N(),1),ep=e=>{let[t,n,r]=e.split("-").map(Number);return new Date(t,n-1,r)},Om=(e,t)=>e.toDateString()===t.toDateString();function gM(e,t){let n=ep(e);if(Om(n,t))return"Today";let r=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);if(Om(n,r))return"Tomorrow";let a=(n.getTime()-new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime())/864e5;return a>0&&a<7?n.toLocaleDateString("en-GB",{weekday:"long"}):`${n.toLocaleDateString("en-GB",{weekday:"short"})} ${n.getDate()} `+n.toLocaleDateString("en-GB",{month:"short"})}function xM(e,t,n){if(!Om(ep(t),n))return e[0];let r=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`;return e.find(a=>(a.end??a.start)>r)??e.at(-1)}function yM({event:e,id:t}){let n=e.end?`${e.start}\u2013${e.end}`:e.start,r=Xe({info:e.info,title:e.infoTitle??e.title,meta:e.place?`${n} \xB7 ${e.place}`:n,id:t});return r.has?(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)("li",{title:e.place,className:"hb-cal-event-open",onClick:r.open,children:[(0,pe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,pe.jsx)("span",{className:"hb-cal-event-title",children:e.title}),r.mark]}),(0,pe.jsx)(mr,{peek:r.peek})]}):(0,pe.jsxs)("li",{title:e.place,children:[(0,pe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,pe.jsx)("span",{className:"hb-cal-event-title",children:e.title})]})}function dS({date:e,title:t,events:n,week:r,ask:a}){let{fill:o}=(0,Bm.useContext)(ue),{chatActions:i}=(0,Bm.useContext)(V),l=new Date,s=ep(e),u=xM(n,e,l);return(0,pe.jsx)("div",{className:"hb-card hb-cal",children:(0,pe.jsxs)(Lo,{has:n.some(c=>c.info?.length),children:[(0,pe.jsxs)("div",{className:"hb-cal-date",children:[(0,pe.jsx)("span",{className:"hb-cal-weekday",children:s.toLocaleDateString("en-GB",{weekday:"long"})}),(0,pe.jsx)("span",{className:"hb-cal-day",children:s.getDate()}),(0,pe.jsx)("span",{className:"hb-cal-month",children:s.toLocaleDateString("en-GB",{month:"long",year:"numeric"})})]}),(0,pe.jsxs)("div",{className:"hb-cal-mid",children:[(0,pe.jsxs)("div",{className:"hb-cal-next-row",children:[t&&(0,pe.jsx)("span",{className:"hb-cal-title",children:t}),u&&(0,pe.jsxs)("span",{className:"hb-cal-next",children:[(0,pe.jsx)("span",{className:"hb-cal-next-when",children:gM(e,l)}),(0,pe.jsx)("span",{className:"hb-cal-next-time",children:u.end?`${u.start}\u2013${u.end}`:u.start}),(0,pe.jsx)("span",{className:"hb-cal-next-title",children:u.title})]}),a&&(0,pe.jsxs)("button",{type:"button",className:"hb-cal-ask",disabled:!i,onClick:i?()=>o(a):void 0,children:[(0,pe.jsx)(he,{name:"spark",size:14})," Ask about it"]})]}),n.length?(0,pe.jsx)("ul",{className:"hb-cal-events",children:n.map((c,p)=>(0,pe.jsx)(yM,{event:c,id:`events.${p}`},p))}):(0,pe.jsx)("div",{className:"hb-cal-empty",children:"Nothing planned"})]}),r.length>0&&(0,pe.jsx)("ul",{className:"hb-cal-week","aria-label":"This week",children:r.map(c=>{let p=ep(c.date),d=[c.date===e?"is-selected":"",c.count>0?"has-events":""].filter(Boolean).join(" ");return(0,pe.jsxs)("li",{className:d,"aria-label":`${p.toLocaleDateString("en-GB",{weekday:"long",day:"numeric"})}: ${c.count} events`,children:[(0,pe.jsx)("span",{children:p.toLocaleDateString("en-GB",{weekday:"narrow"})}),(0,pe.jsx)("b",{children:p.getDate()}),(0,pe.jsx)("i",{"aria-hidden":"true"})]},c.date)})})]})})}var pS=new Set(["images","image","text","heading","table","chart","kpis","stat","list","link","button","actions","badge","callout","source","divider","row","section","calendar_add","person","quote","weather"]),tp=new Set(["row","section","grid","columns","tabs","heading","text","divider","badge","include"]);function zm(e){let{info:t,infoTitle:n}=e;return{...t&&{info:t},...n&&{infoTitle:n}}}var vM=6,wM=12,kM=60,Tu=0;function fS(){return Tu>0}function _m(e,t){return typeof e=="string"&&pS.has(e)?!1:(t.drop(`left out of details: ${e}`),!0)}function hS(e,t,n){if(!Array.isArray(e)){t.drop("details must be a list of blocks");return}let r=[];Tu++;try{e.forEach((a,o)=>{let i=t.at(o);a&&typeof a=="object"&&_m(a.type,i)||r.push(...n(a,i,0))})}finally{Tu--}for(let a of r)a.type==="section"&&(a.collapsed=!1);if(!r.length){t.drop("details have no block it can draw");return}return $(r,vM,t,"blocks")}function SM(e,t,n,r){if(e!=null){if(Tu>0){t.drop("details inside details are left out");return}return hS(e,t,r)}}function qe(e,t,n,r){if(!e||typeof e!="object"||e.info===void 0||e.info===null)return{};let a=SM(e.info,t.at("info"),n,r);if(!a)return{};let o=L(e.info_title,kM);return o?{info:a,infoTitle:o}:{info:a}}function bS(e,t,n,r,a){if(e==null)return;if(Tu>0){n.drop("details inside details are left out");return}if(typeof e!="object"||Array.isArray(e)){n.drop("point_info must map x labels to lists of blocks");return}let o=new Set(t.map(String)),i=[];for(let[s,u]of Object.entries(e)){let c=n.at(s);if(!o.has(s)){c.drop(`no such x label: ${s}`);continue}let p=hS(u,c,a);p&&i.push([s,p])}let l=$(i,wM,n,"labels");return l.length?Object.fromEntries(l):void 0}var TM=/^\d{4}-\d{2}-\d{2}$/;function mS(e){let t=E([e],40);if(!t)return;let n=/(?:T|^)(\d{1,2}):(\d{2})/.exec(t);return n?`${n[1].padStart(2,"0")}:${n[2]}`:void 0}var gS=e=>{let t=E([e],40)?.slice(0,10);return t&&TM.test(t)?t:void 0};function xS(e,t,n,r){let a=gS(e.date??e.day);if(!a)return t.drop("calendar needs date as YYYY-MM-DD");let o=[];(te([e.events,e.items])??[]).forEach((l,s)=>{let u=E([l?.title,l?.name],80),c=mS(l?.start??l?.time);if(!u||!c){t.at("events").at(s).drop("event needs a title and a start");return}o.push(_({title:u,start:c,end:mS(l?.end),place:E([l?.place,l?.location],60),...qe(l,t.at("events").at(s),n,r)}))});let i=[];return(te([e.week])??[]).forEach(l=>{let s=gS(l?.date);s&&i.push({date:s,count:Math.max(0,D(l?.count)??0)})}),_({type:"calendar",date:a,title:E([e.title],60),events:$(o.sort((l,s)=>l.start.localeCompare(s.start)),12,t,"events"),week:$(i,7,t,"week"),ask:E([e.ask],120)})}function yS(e){return null}var NM=/^(\d{4})-(\d{2})-(\d{2})$/,AM=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/,CM=160,EM=160,MM=600;function vS(e){if(typeof e!="string")return!1;let t=NM.exec(e)??AM.exec(e);if(!t)return!1;let[n,r,a,o=0,i=0]=t.slice(1).map(Number),l=new Date(Date.UTC(n,r-1,a,o,i));return l.getUTCFullYear()===n&&l.getUTCMonth()===r-1&&l.getUTCDate()===a&&o<24&&i<60}function wS(e,t){let n=it([e.title,e.name,e.summary],CM);if(!n)return t.drop("calendar_add needs a title");let r=E([e.start,e.starts,e.date],40);if(!vS(r))return t.drop("calendar_add start must be YYYY-MM-DD or YYYY-MM-DDTHH:MM, a real date");let a=E([e.end,e.ends],40);return a!==void 0&&!vS(a)?(t.at("end").drop("end must be YYYY-MM-DD or YYYY-MM-DDTHH:MM; left out"),a=void 0):a!==void 0&&RM(r,a)&&(t.at("end").drop("end is before start; left out"),a=void 0),_({type:"calendar_add",title:n,start:r,end:a,place:it([e.place,e.location],EM),note:it([e.note,e.description],MM)})}function RM(e,t){return e.length!==t.length?t.slice(0,10)<e.slice(0,10):t<e}var np=S(j(),1);var $a=S(N(),1);function BM(e){let t=e.trim().split(/\s+/).filter(Boolean),n=Array.from(t[0]??"")[0]??"",r=t.length>1?Array.from(t[t.length-1])[0]:"";return(n+r).toLocaleUpperCase()}function kS({name:e,role:t,image:n,url:r}){let{remoteImages:a,openOutside:o}=(0,np.useContext)(sa),[i,l]=(0,np.useState)(!1);return(0,$a.jsxs)("div",{className:"hb-person",children:[(0,$a.jsx)("div",{className:"hb-person-photo","aria-hidden":"true",children:n&&a&&!i?(0,$a.jsx)("img",{src:n,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(!0)}):BM(e)}),(0,$a.jsxs)("div",{className:"hb-person-words",children:[(0,$a.jsx)("div",{className:"hb-person-name",children:r&&o?(0,$a.jsx)("a",{href:r,target:"_blank",rel:"noreferrer",children:e}):e}),t&&(0,$a.jsx)("div",{className:"hb-person-role",children:t})]})]})}var OM=120,zM=160;function SS(e,t){let n=it([e.name],OM);return n?_({type:"person",name:n,role:E(Sd([e.role,e.subtitle]),zM),image:au(e.image??e.photo,t,"image"),url:au(e.url,t,"url")}):t.drop("person needs a name")}var TS=S(j(),1);var xn=S(N(),1),rp=5;function _M(e){return`Rated ${Math.round(e*10)/10} of ${rp}`}function NS({text:e,source:t,author:n,rating:r,url:a}){let{openOutside:o}=(0,TS.useContext)(sa),i=a&&o?(0,xn.jsx)("a",{href:a,target:"_blank",rel:"noreferrer",children:t}):t;return(0,xn.jsxs)("figure",{className:"hb-quote",children:[(0,xn.jsx)("blockquote",{className:"hb-quote-text",children:`\u201C${e}\u201D`}),(0,xn.jsxs)("figcaption",{className:"hb-quote-by",children:[r!==void 0&&(0,xn.jsxs)("span",{className:"hb-quote-stars",role:"img","aria-label":_M(r),children:[(0,xn.jsx)("span",{className:"hb-quote-stars-fill",style:{width:`${r/rp*100}%`},"aria-hidden":"true",children:"\u2605".repeat(rp)}),(0,xn.jsx)("span",{"aria-hidden":"true",children:"\u2605".repeat(rp)})]}),(0,xn.jsx)("span",{children:n?(0,xn.jsxs)(xn.Fragment,{children:["\u2014 ",n," \xB7 ",i]}):(0,xn.jsxs)(xn.Fragment,{children:["\u2014 ",i]})})]})]})}var LM=600,DM=120,HM=120;function AS(e,t){let n=it(Sd([e.text,e.quote]),LM);if(!n)return t.drop("quote needs text");let r=it([e.source],DM);if(!r)return t.drop("quote needs a source: the site or person it came from");let a=D(e.rating)??void 0;return e.rating!=null&&(a===void 0||a<0||a>5)&&(t.at("rating").drop("rating is 0 to 5; left out"),a=void 0),_({type:"quote",text:n,source:r,author:E([e.author],HM),rating:a,url:au(e.url,t,"url")})}var pa=S(N(),1),$M={info:"info",tip:"spark",warn:"alert"};function CS({tone:e,title:t,text:n}){return(0,pa.jsxs)("div",{className:`hb-callout hb-callout-${e}`,children:[(0,pa.jsx)("span",{className:"hb-callout-icon",children:(0,pa.jsx)(he,{name:$M[e],size:17,stroke:2.2})}),(0,pa.jsxs)("div",{className:"hb-callout-body",children:[t&&(0,pa.jsx)("div",{className:"hb-callout-title",children:(0,pa.jsx)(Q,{text:t})}),(0,pa.jsx)("div",{children:(0,pa.jsx)(Q,{text:n})})]})]})}var Lm=S(j(),1);var ES=S(j(),1),R=S(N(),1),ap={medical:{day:["#d9f4ee","#c4e2f4"],night:["#12403f","#183a5c"]},meeting:{day:["#e4e7ff","#ccd6ff"],night:["#23285e","#2e2f72"]},call:{day:["#dcebff","#cbe3ff"],night:["#173a63","#1c4f7a"]},birthday:{day:["#ffe2ea","#ffd6bd"],night:["#5a2236","#6b3426"]},celebration:{day:["#ffe6f1","#e8daff"],night:["#4f2347","#3a2a6b"]},travel:{day:["#d8edff","#ffe6cc"],night:["#173a63","#5b3a24"]},meal:{day:["#ffecd8","#ffd9c4"],night:["#5a3320","#5a2a2a"]},fitness:{day:["#e0f6e3","#cdeef0"],night:["#164a35","#154548"]},card:{day:["#ece6ff","#fbe1ea"],night:["#34296b","#5a2440"]},bill:{day:["#efe9ff","#e2ecff"],night:["#2f2a66","#23366b"]},insurance:{day:["#dff2eb","#e6ecff"],night:["#144636","#263a66"]},delivery:{day:["#fff0d6","#f4e1c8"],night:["#4f3a18","#4a3423"]},school:{day:["#fff4cc","#e0eeff"],night:["#4d4314","#1f3b63"]},show:{day:["#f3dcff","#ffd8e8"],night:["#4a2268","#5c2242"]},general:{day:["#eef0f6","#e5e0f5"],night:["#2a2d3e","#332c4a"]}};function MS(e){let t=ap[e]??ap.general;return{"--ka":t.day[0],"--kb":t.day[1],"--kda":t.night[0],"--kdb":t.night[1]}}function RS({kind:e,size:t=120}){let n=(0,ES.useId)().replace(/[^a-zA-Z0-9]/g,""),r=a=>`url(#${n}${a})`;return(0,R.jsxs)("svg",{width:t,height:t,viewBox:"0 0 120 120","aria-hidden":"true",children:[(0,R.jsxs)("defs",{children:[(0,R.jsxs)("linearGradient",{id:`${n}a`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffffff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#dfe3ee"})]}),(0,R.jsxs)("linearGradient",{id:`${n}teal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#5fd3c4"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2a8fb0"})]}),(0,R.jsxs)("linearGradient",{id:`${n}metal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#f4f6fa"}),(0,R.jsx)("stop",{offset:".5",stopColor:"#b9c1cf"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#7f8898"})]}),(0,R.jsxs)("linearGradient",{id:`${n}navy`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#5a6ad8"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2f3a8f"})]}),(0,R.jsxs)("linearGradient",{id:`${n}pink`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffb6c8"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f07a9b"})]}),(0,R.jsxs)("linearGradient",{id:`${n}cream`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#fff6e6"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f6dcb8"})]}),(0,R.jsxs)("linearGradient",{id:`${n}gold`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffe08a"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f2a33a"})]}),(0,R.jsxs)("linearGradient",{id:`${n}sky`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#7cc4ff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#3f7de0"})]}),(0,R.jsxs)("linearGradient",{id:`${n}violet`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#b7a3ff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#6f5ae6"})]}),(0,R.jsxs)("linearGradient",{id:`${n}green`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#8be0a4"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2fae86"})]}),(0,R.jsxs)("linearGradient",{id:`${n}kraft`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#e9c592"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#c08a52"})]}),(0,R.jsxs)("linearGradient",{id:`${n}coral`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffb08a"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f0636b"})]})]}),(0,R.jsx)("ellipse",{cx:"60",cy:"108",rx:"34",ry:"5",fill:"rgba(40,30,60,.12)"}),UM(e,r)]})}function UM(e,t){switch(e){case"medical":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M36 18 C30 40 34 56 52 60 C70 56 74 40 68 18",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:"36",cy:"16",r:"5",fill:t("metal")}),(0,R.jsx)("circle",{cx:"68",cy:"16",r:"5",fill:t("metal")}),(0,R.jsx)("path",{d:"M52 60 C52 76 58 88 76 88",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:"84",cy:"86",r:"14",fill:t("metal")}),(0,R.jsx)("circle",{cx:"84",cy:"86",r:"8",fill:"#dfe6ef",stroke:"#9aa4b4",strokeWidth:"1.5"}),(0,R.jsx)("circle",{cx:"80",cy:"82",r:"2.5",fill:"#fff",opacity:".9"})]});case"meeting":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"46",y:"22",width:"28",height:"16",rx:"6",fill:"none",stroke:"#3a4594",strokeWidth:"5"}),(0,R.jsx)("rect",{x:"20",y:"34",width:"80",height:"58",rx:"12",fill:t("navy")}),(0,R.jsx)("rect",{x:"20",y:"34",width:"80",height:"22",rx:"12",fill:"#6c7ce6",opacity:".55"}),(0,R.jsx)("rect",{x:"53",y:"52",width:"14",height:"12",rx:"3",fill:t("gold")}),(0,R.jsx)("path",{d:"M26 40 h68",stroke:"#fff",strokeOpacity:".35",strokeWidth:"2",strokeLinecap:"round"})]});case"call":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"16",y:"36",width:"64",height:"48",rx:"12",fill:t("sky")}),(0,R.jsx)("path",{d:"M80 52 L104 38 V82 L80 68 Z",fill:"#2f63c4"}),(0,R.jsx)("circle",{cx:"34",cy:"50",r:"5",fill:"#fff",opacity:".85"}),(0,R.jsx)("path",{d:"M24 44 h22",stroke:"#fff",strokeOpacity:".4",strokeWidth:"2",strokeLinecap:"round"})]});case"birthday":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"26",y:"66",width:"68",height:"30",rx:"8",fill:t("pink")}),(0,R.jsx)("path",{d:"M26 72 q8 8 17 0 t17 0 t17 0 t17 0",fill:"#fff4f7"}),(0,R.jsx)("rect",{x:"36",y:"44",width:"48",height:"24",rx:"7",fill:t("cream")}),(0,R.jsx)("path",{d:"M36 50 q6 6 12 0 t12 0 t12 0 t12 0",fill:"#fff"}),[48,60,72].map(n=>(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:n-2.5,y:"28",width:"5",height:"16",rx:"2",fill:n===60?"#7cc4ff":"#b7a3ff"}),(0,R.jsx)("path",{d:`M${n} 18 q4 5 0 9 q-4 -4 0 -9`,fill:t("gold")})]},n)),(0,R.jsxs)("g",{transform:"translate(96 32)",children:[[0,72,144,216,288].map(n=>(0,R.jsx)("ellipse",{cx:"0",cy:"-7",rx:"4.5",ry:"7",fill:"#ff8fb0",transform:`rotate(${n})`},n)),(0,R.jsx)("circle",{r:"4",fill:t("gold")})]})]});case"celebration":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"24",y:"50",width:"72",height:"46",rx:"8",fill:t("violet")}),(0,R.jsx)("rect",{x:"20",y:"38",width:"80",height:"18",rx:"6",fill:"#9b86f5"}),(0,R.jsx)("rect",{x:"55",y:"38",width:"10",height:"58",fill:t("gold")}),(0,R.jsx)("path",{d:"M60 38 C44 18 30 30 46 38 Z M60 38 C76 18 90 30 74 38 Z",fill:t("gold")})]});case"travel":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M20 86 a14 14 0 0 1 22 -12 a18 18 0 0 1 34 4 a12 12 0 0 1 4 24 H26 a12 12 0 0 1 -6 -16 z",fill:"#ffffff",opacity:".95"}),(0,R.jsxs)("g",{transform:"rotate(-18 60 46)",children:[(0,R.jsx)("path",{d:"M14 50 C40 44 80 44 104 48 C110 50 110 54 104 56 C80 60 40 60 14 54 Z",fill:t("sky")}),(0,R.jsx)("path",{d:"M54 50 L40 24 L50 24 L74 50 Z M54 56 L44 76 L54 76 L72 56 Z",fill:"#2f63c4"}),(0,R.jsx)("path",{d:"M18 50 L10 38 L18 38 L28 50 Z",fill:"#2f63c4"}),[66,74,82,90].map(n=>(0,R.jsx)("circle",{cx:n,cy:"50",r:"2",fill:"#fff"},n))]})]});case"meal":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M28 50 h56 v26 a22 22 0 0 1 -22 22 h-12 a22 22 0 0 1 -22 -22 z",fill:t("coral")}),(0,R.jsx)("path",{d:"M84 56 a12 12 0 0 1 0 24",fill:"none",stroke:"#e5556a",strokeWidth:"6"}),(0,R.jsx)("ellipse",{cx:"56",cy:"50",rx:"28",ry:"5",fill:"#7a3b2a",opacity:".8"}),[44,56,68].map(n=>(0,R.jsx)("path",{d:`M${n} 40 q-6 -8 0 -14 q6 -6 0 -14`,fill:"none",stroke:"#c9b6d8",strokeWidth:"3",strokeLinecap:"round"},n))]});case"fitness":return(0,R.jsxs)("g",{transform:"rotate(-20 60 60)",children:[(0,R.jsx)("rect",{x:"34",y:"56",width:"52",height:"8",rx:"4",fill:t("metal")}),(0,R.jsx)("rect",{x:"18",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,R.jsx)("rect",{x:"86",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,R.jsx)("rect",{x:"10",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"}),(0,R.jsx)("rect",{x:"100",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"})]});case"card":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M58 16 h36 v70 l-6 -4 l-6 4 l-6 -4 l-6 4 l-6 -4 l-6 4 z",fill:"#fff",stroke:"#e3dcf2"}),[30,40,50].map(n=>(0,R.jsx)("path",{d:`M64 ${n} h24`,stroke:"#c9c1e0",strokeWidth:"3",strokeLinecap:"round"},n)),(0,R.jsxs)("g",{transform:"rotate(-12 50 70)",children:[(0,R.jsx)("rect",{x:"12",y:"50",width:"78",height:"48",rx:"9",fill:t("violet")}),(0,R.jsx)("rect",{x:"12",y:"62",width:"78",height:"9",fill:"#4a3bb0",opacity:".7"}),(0,R.jsx)("rect",{x:"22",y:"78",width:"16",height:"11",rx:"2.5",fill:t("gold")}),(0,R.jsx)("path",{d:"M56 86 h24",stroke:"#fff",strokeOpacity:".7",strokeWidth:"3",strokeLinecap:"round"})]})]});case"bill":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M30 14 h60 v84 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 z",fill:"#fff",stroke:"#dfe3f0"}),(0,R.jsx)("circle",{cx:"60",cy:"40",r:"15",fill:t("violet")}),(0,R.jsx)("path",{d:"M60 30 v20 M65 35.5 c0 -2.5 -2.2 -3.5 -5 -3.5 c-3 0 -5 1.5 -5 3.8 c0 5.7 10 2.7 10 8.4 c0 2.4 -2.2 3.8 -5 3.8 c-2.8 0 -5 -1.1 -5 -3.6",fill:"none",stroke:"#fff",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"}),[64,72,80].map((n,r)=>(0,R.jsx)("path",{d:`M40 ${n} h${r===2?22:40}`,stroke:"#cfd4e6",strokeWidth:"3",strokeLinecap:"round"},n))]});case"insurance":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 14 L94 26 V54 C94 78 78 94 60 102 C42 94 26 78 26 54 V26 Z",fill:t("green")}),(0,R.jsx)("path",{d:"M60 22 L86 31 V54 C86 73 74 86 60 93 Z",fill:"#fff",opacity:".18"}),(0,R.jsx)("path",{d:"M44 58 L56 70 L78 46",fill:"none",stroke:"#fff",strokeWidth:"7",strokeLinecap:"round",strokeLinejoin:"round"})]});case"delivery":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 18 L100 36 V82 L60 100 L20 82 V36 Z",fill:t("kraft")}),(0,R.jsx)("path",{d:"M20 36 L60 54 L100 36",fill:"none",stroke:"#a86f3a",strokeWidth:"2"}),(0,R.jsx)("path",{d:"M60 54 V100",stroke:"#a86f3a",strokeWidth:"2"}),(0,R.jsx)("path",{d:"M40 27 L80 45 V60 L72 56 V49 L33 31 Z",fill:"#f6e2bf"})]});case"school":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 24 L108 44 L60 64 L12 44 Z",fill:t("navy")}),(0,R.jsx)("path",{d:"M32 54 V76 C32 84 88 84 88 76 V54 L60 66 Z",fill:"#3a4594"}),(0,R.jsx)("path",{d:"M100 47 V74",stroke:t("gold"),strokeWidth:"3"}),(0,R.jsx)("circle",{cx:"100",cy:"78",r:"5",fill:t("gold")})]});case"show":return(0,R.jsxs)("g",{transform:"rotate(-10 60 60)",children:[(0,R.jsx)("path",{d:"M14 36 h92 v14 a10 10 0 0 0 0 20 v14 h-92 v-14 a10 10 0 0 0 0 -20 z",fill:t("coral")}),(0,R.jsx)("path",{d:"M78 38 v44",stroke:"#fff",strokeOpacity:".7",strokeWidth:"2.5",strokeDasharray:"4 5"}),(0,R.jsx)("path",{d:"M30 52 h36 M30 64 h24",stroke:"#fff",strokeOpacity:".85",strokeWidth:"4",strokeLinecap:"round"}),(0,R.jsx)("path",{d:"M92 52 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1 z",fill:t("gold")})]});default:return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"22",y:"24",width:"76",height:"74",rx:"14",fill:"#fff",stroke:"#e1e4ef"}),(0,R.jsx)("path",{d:"M22 38 a14 14 0 0 1 14 -14 h48 a14 14 0 0 1 14 14 v8 h-76 z",fill:t("coral")}),(0,R.jsx)("rect",{x:"38",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),(0,R.jsx)("rect",{x:"76",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),[0,1,2].map(n=>[0,1,2,3].map(r=>(0,R.jsx)("rect",{x:34+r*14,y:56+n*12,width:"8",height:"6",rx:"2",fill:n===1&&r===2?"#f0636b":"#d8dceb"},`${n}${r}`)))]})}}var Qe=S(N(),1),jM=e=>{let[t,n,r]=e.split("-").map(Number);return new Date(t,n-1,r)};function IM({item:e,compact:t,id:n}){let{fill:r}=(0,Lm.useContext)(ue),{chatActions:a}=(0,Lm.useContext)(V),o=Xe({info:e.info,title:e.infoTitle??e.title,meta:e.time??e.amount,id:n}),i=jM(e.date),l=(0,Qe.jsxs)("button",{type:"button",className:"hb-up-card",style:MS(e.kind),disabled:!a,onClick:a?()=>r(e.ask??`Tell me about ${e.title}`):void 0,children:[(0,Qe.jsxs)("span",{className:"hb-up-top",children:[(0,Qe.jsxs)("span",{children:[(0,Qe.jsxs)("span",{className:"hb-up-weekday",children:[i.toLocaleDateString("en-GB",{weekday:"short"}),e.source&&(0,Qe.jsx)("span",{className:"hb-up-source",title:e.source==="mail"?"From mail":"From calendar",children:(0,Qe.jsx)(he,{name:e.source==="mail"?"mail":"cal",size:11,stroke:2.4})})]}),(0,Qe.jsx)("span",{className:"hb-up-day",children:i.getDate()})]}),(0,Qe.jsx)(RS,{kind:e.kind,size:t?36:56})]}),(0,Qe.jsx)("span",{className:"hb-up-title",children:e.title}),e.state&&e.stateText&&(0,Qe.jsx)("span",{className:`hb-up-state hb-up-state-${e.state}`,children:e.stateText}),(e.time||e.amount)&&(0,Qe.jsx)("span",{className:"hb-up-meta",children:e.time??e.amount})]});return o.has?(0,Qe.jsxs)(Qe.Fragment,{children:[(0,Qe.jsxs)("div",{className:"hb-up-cell",children:[l,o.mark]}),(0,Qe.jsx)(mr,{peek:o.peek})]}):l}function BS({title:e,items:t,compact:n}){return(0,Qe.jsxs)("div",{className:"hb-up",children:[e&&(0,Qe.jsx)("div",{className:"hb-up-heading",children:e}),(0,Qe.jsx)(Lo,{has:t.some(r=>r.info?.length),inline:n,children:(0,Qe.jsx)("div",{className:n?"hb-up-row hb-up-compact":"hb-up-row",children:t.map((r,a)=>(0,Qe.jsx)(IM,{item:r,compact:n,id:`items.${a}`},a))})})]})}var YM=["overdue","today","soon"],GM={flight:"travel",trip:"travel",train:"travel",appointment:"medical",dentist:"medical",doctor:"medical",order:"delivery",package:"delivery",parcel:"delivery",shopping:"delivery",payment:"bill",invoice:"bill",dinner:"meal",lunch:"meal",brunch:"meal",gym:"fitness",workout:"fitness",run:"fitness",wedding:"celebration",party:"celebration",concert:"show",event:"show",class:"school"};function XM(e){let t=E([e],30)?.toLowerCase()??"";return t in ap?t:GM[t]??"general"}function OS(e,t,n,r){let a=[];return(te([e.items,e.events])??[]).forEach((o,i)=>{let l=E([o?.date],40)?.slice(0,10),s=E([o?.title,o?.name],80);if(!l||!/^\d{4}-\d{2}-\d{2}$/.test(l)||!s){t.at("items").at(i).drop("item needs a date and a title");return}let u=o?.source==="mail"||o?.source==="calendar"?o.source:void 0,c=YM.includes(o?.state)?o.state:void 0;a.push(_({date:l,title:s,kind:XM(o?.kind),time:E([o?.time],20),amount:za([o?.amount],20),source:u,ask:E([o?.ask],160),state:c,stateText:c?E([o?.stateText],40):void 0,...qe(o,t.at("items").at(i),n,r)}))}),a.length?_({type:"upnext",title:E([e.title],60),items:$(a,12,t,"items"),compact:e.compact===!0?!0:void 0}):t.drop("upnext has no item with a date and a title")}var Ti=S(N(),1),Dm=e=>`${Math.round(e)}\xB0`;function zS({temp:e,place:t,condition:n,high:r,low:a}){let o=[r!==void 0?`High ${Dm(r)}`:null,a!==void 0?`${Dm(a)} tonight`:null].filter(Boolean).join(" \xB7 ");return(0,Ti.jsxs)("div",{className:"hb-card hb-weather",children:[(0,Ti.jsx)("span",{className:"hb-weather-temp",children:Dm(e)}),(0,Ti.jsxs)("span",{className:"hb-weather-text",children:[(0,Ti.jsx)("span",{className:"hb-weather-where",children:n?`${n} in ${t}`:t}),o&&(0,Ti.jsx)("span",{className:"hb-weather-range",children:o})]})]})}function _S(e,t){let n=D(e.temp),r=E([e.place,e.city],80);return n===null||!r?(t.drop("weather needs a temp and a place"),null):_({type:"weather",temp:n,place:r,condition:E([e.condition,e.sky],40),high:D(e.high)??void 0,low:D(e.low)??void 0})}var vr=S(j(),1);var Ot=S(N(),1);function qM(e){return typeof e.value=="number"&&!e.unit&&Number.isInteger(e.value)&&e.value>=1800&&e.value<=2100}var VM=/^[$₹€£¥]$/;function LS(e,{full:t=!1}={}){if(e.value===null)return"no data";if(typeof e.value=="string")return e.value;if(qM(e))return String(e.value);let n=!t&&Math.abs(e.value)>=du;if(n&&e.unit&&VM.test(e.unit))return C(e.value,e.unit);let r=ra(e.value,e.unit);if(r!==null)return r;let a=n?C(e.value):dt(e.value,{digits:Math.abs(e.value)>=1e3?0:1});return e.unit==="%"||e.unit?.startsWith("/")?`${a}${e.unit}`:e.unit?`${a} ${e.unit}`:a}function Yl({item:e,trendColour:t,mark:n,onTap:r}){let a=LS(e),o=LS(e,{full:!0}),i=Nd(e.change,e.change_unit),l=typeof e.value=="string",s=e.value===null,u=["hb-kpi-value",l?"hb-kpi-value-text":"",s?"hb-kpi-value-empty":""].filter(Boolean).join(" ");return(0,Ot.jsxs)("div",{className:n?"hb-card hb-kpi hb-kpi-info":"hb-card hb-kpi",onClick:r,children:[(0,Ot.jsx)("div",{className:"hb-kpi-label",children:e.label}),(0,Ot.jsx)("div",{className:u,title:o!==a?o:void 0,children:a}),i&&(0,Ot.jsx)("div",{className:FM(e),children:i}),e.trend&&(0,Ot.jsx)(ZM,{values:e.trend,colour:t}),n]})}function KM({item:e,trendColour:t,id:n}){let r=Xe({info:e.info,title:e.infoTitle??e.label,id:n});return r.has?(0,Ot.jsxs)(Ot.Fragment,{children:[(0,Ot.jsx)(Yl,{item:e,trendColour:t,mark:r.mark,onTap:r.open}),(0,Ot.jsx)(mr,{peek:r.peek})]}):(0,Ot.jsx)(Yl,{item:e,trendColour:t})}function $S({items:e}){let t=e.filter(n=>n.trend).length>=2;return(0,Ot.jsx)(Lo,{has:e.some(n=>n.info?.length),children:(0,Ot.jsx)("div",{className:"hb-kpis",children:e.map((n,r)=>(0,Ot.jsx)(KM,{item:n,trendColour:t?oe(r):void 0,id:`items.${r}`},r))})})}function FM(e){let t=e.change??0;return`hb-kpi-change ${t>0?"hb-kpi-up":t<0?"hb-kpi-down":"hb-kpi-flat"}${e.invert_tone?" hb-kpi-invert":""}`}var US=120,Hm=28,DS=2;function ZM({values:e,colour:t}){return(0,Ot.jsx)("svg",{className:"hb-kpi-spark",viewBox:`0 0 ${US} ${Hm}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,Ot.jsx)("path",{d:QM(e),style:t?{stroke:t}:void 0})})}function QM(e){let t=e.filter(u=>u!==null);if(!t.length)return"";let n=Math.min(...t),r=Math.max(...t),a=Hm-2*DS,o=u=>r===n?Hm/2:DS+(1-(u-n)/(r-n))*a,i=u=>u/(e.length-1)*US,l="",s=!1;return e.forEach((u,c)=>{if(u===null){s=!1;return}l+=`${s?"L":"M"}${HS(i(c))} ${HS(o(u))}`,s=!0}),l}function HS(e){return Math.round(e*10)/10}var $m=S(j(),1);var Xt=S(N(),1);function PM({item:e,index:t}){let{externalResources:n}=(0,$m.useContext)(V),r=e.url&&n?(0,Xt.jsx)("a",{href:e.url,target:"_blank",rel:"noreferrer",children:e.label}):(0,Xt.jsxs)("span",{children:[e.label,e.url&&!n?" (link unavailable)":""]});return(0,Xt.jsxs)("li",{className:"hb-source-row",children:[(0,Xt.jsx)("span",{className:"hb-source-n","aria-hidden":"true",children:t+1}),r,e.kind&&(0,Xt.jsx)("span",{className:`hb-source-kind hb-source-kind-${e.kind}`,children:e.kind}),e.accessed&&(0,Xt.jsxs)("span",{className:"hb-source-accessed",children:["accessed ",e.accessed]}),e.note&&(0,Xt.jsx)("span",{className:"hb-source-note",children:e.note})]})}function Gl({text:e,url:t,title:n,items:r}){let{externalResources:a}=(0,$m.useContext)(V);return r?.length?(0,Xt.jsxs)("div",{className:"hb-source hb-source-list",children:[n&&(0,Xt.jsx)("div",{className:"hb-source-head",children:n}),(0,Xt.jsx)("ol",{className:"hb-source-rows",children:r.map((o,i)=>(0,Xt.jsx)(PM,{item:o,index:i},`${o.label}-${i}`))})]}):e?t?a?(0,Xt.jsx)("div",{className:"hb-source",children:(0,Xt.jsx)("a",{href:t,target:"_blank",rel:"noreferrer",children:e})}):(0,Xt.jsxs)("div",{className:"hb-source",children:[e," (link unavailable)"]}):(0,Xt.jsx)("div",{className:"hb-source",children:e}):null}var eT=S(j(),1);var zt=S(j(),1);function Ni(e){return!e||e==="\u2013"}function Ua(e){let t=e.replace(/,/g,"").replace(/^−/,"-"),n=/^([-+]?)[^\d\-+]{0,3}([-+]?\d+(?:\.\d+)?)/.exec(t);if(!n)return null;let r=Number(n[2]);return n[1]==="-"?-r:r}function jS(e,t){let n=e.map((a,o)=>o);if(!t)return n;let r=t.direction==="up"?1:-1;return n.sort((a,o)=>{let i=e[a][t.column]??"",l=e[o][t.column]??"";return Ni(i)||Ni(l)?WM(i,l):r*JM(i,l)})}function WM(e,t){let n=Ni(e),r=Ni(t);return n&&r?0:n?1:-1}function JM(e,t){let n=Ua(e),r=Ua(t);return n!==null&&r!==null?n-r:e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}function IS(e,t){return!e||e.column!==t?{column:t,direction:"up"}:e.direction==="up"?{column:t,direction:"down"}:null}function op(e,t){let n=e.map(r=>r[t]??"").filter(r=>!Ni(r));return n.length>0&&n.every(r=>Ua(r)!==null)}function yr(e,t){return e?e.value===void 0?e.text:t.kind==="currency"?ra(e.value,t.unit)??dt(e.value):t.kind==="percent"?Ad(e.value):t.kind==="number"||t.kind==="bar"?dt(e.value):e.text:"\u2013"}function YS(e,t){if(!op(e,t)||!e.some(o=>/^[-+−]/.test(o[t]??"")))return!1;let n=e.map(o=>(o[t]??"").trim()).filter(o=>!Ni(o)),r=n.every(o=>o.endsWith("%")),a=n.every(o=>/^[-+−]/.test(o)||Ua(o)===0);return r||a}function GS(e){let t=Ua(e);return t===null||t===0?null:t>0?"up":"down"}function XS(e,t){let n=t>0?Math.abs(e)/t*50:0;return{left:e<0?50-n:50,width:n}}var e8=/^([-+−]?)([$₹€£¥]?)(\d{1,3}(?:,\d{2,3})+|\d+)(\.\d+)?$/;function qS(e){let t=e8.exec(e.trim());if(!t)return null;let[,n,r,a,o=""]=t;if(!r&&!a.includes(","))return null;let i=Number(a.replace(/,/g,"")+o);if(i<du)return null;let l=n==="-"||n==="\u2212"?-i:i,s=r||void 0,u=n==="+"?"+":"";return{short:u+C(l,s),full:u+C(l,s,{full:!0})}}function t8(e,t){let n=[];for(let r of t){let a=e.cells[r.id];a&&(n.push(a.text,yr(a,r)),a.value!==void 0&&n.push(String(a.value)))}for(let r of e.sources)n.push(r.label);return n.filter(Boolean).join(" ")}function VS(e,t,n){let r=n.trim().toLowerCase();return r?t8(e,t).toLowerCase().includes(r):!0}function fa(e,t){return JSON.stringify([t.map(n=>{let r=e.cells[n.id];return r?[n.id,r.text,r.value??null,r.url??null]:null}),e.sources.map(n=>[n.label,n.url??null])])}function KS(e,t,n){if(!n.length)return n;let r=new Set(e.map(a=>fa(a,t)));return n.filter(a=>r.has(a))}function Um(e,t,n){let r=new Set(n);return e.filter(a=>r.has(fa(a,t)))}function n8(e,t){let n=e.sources.map(o=>o.label).join(", "),r=t.some(o=>o.kind==="sources"),a=t.map(o=>o.kind==="sources"?n||yr(void 0,o):yr(e.cells[o.id],o));return!r&&n&&a.push(`[${n}]`),a.join(" | ")}function FS(e,t,n,r){let a=Um(n,t,r);return[`${e?`${e}:`:"Table:"}`,t.map(o=>o.label).join(" | "),...a.map(o=>n8(o,t))].join(`
`)}var r8=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function ha(e,t){return e>>>t|e<<32-t}function a8(e){let t=new TextEncoder().encode(e),n=new Uint8Array(Math.ceil((t.length+9)/64)*64);n.set(t),n[t.length]=128;let r=new DataView(n.buffer),a=t.length*8;r.setUint32(n.length-8,Math.floor(a/4294967296)),r.setUint32(n.length-4,a>>>0);let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),i=new Uint32Array(64);for(let l=0;l<n.length;l+=64){for(let v=0;v<16;v++)i[v]=r.getUint32(l+v*4);for(let v=16;v<64;v++){let g=i[v-15],b=i[v-2],m=ha(g,7)^ha(g,18)^g>>>3,y=ha(b,17)^ha(b,19)^b>>>10;i[v]=i[v-16]+m+i[v-7]+y>>>0}let s=o[0],u=o[1],c=o[2],p=o[3],d=o[4],f=o[5],h=o[6],x=o[7];for(let v=0;v<64;v++){let g=ha(d,6)^ha(d,11)^ha(d,25),b=d&f^~d&h,m=x+g+b+r8[v]+i[v]>>>0,y=ha(s,2)^ha(s,13)^ha(s,22),w=s&u^s&c^u&c,k=y+w>>>0;x=h,h=f,f=d,d=p+m>>>0,p=c,c=u,u=s,s=m+k>>>0}o[0]=o[0]+s>>>0,o[1]=o[1]+u>>>0,o[2]=o[2]+c>>>0,o[3]=o[3]+p>>>0,o[4]=o[4]+d>>>0,o[5]=o[5]+f>>>0,o[6]=o[6]+h>>>0,o[7]=o[7]+x>>>0}return Array.from(o,l=>l.toString(16).padStart(8,"0")).join("")}function ZS(e){let t=["genui-sent-rows-v1",e.caption??null,e.columns.map(n=>[n.id,n.label,n.kind,n.align??null,n.tone??null,n.max??null,n.unit??null]),e.rows.map(n=>[e.columns.map(r=>{let a=n.cells[r.id];return a?[a.text,a.value??null,a.url??null,a.tone??null]:null}),n.sources.map(r=>[r.label,r.url??null])]),e.filterable,e.interactive,e.page,e.aggregates.map(n=>[n.column,n.op,n.label])];return`sha256:${a8(JSON.stringify(t))}`}function QS(e,t){if(!e.interactive||e.rows.length>30||t.length===0)return null;let n=new Set(t),r=[];return e.rows.forEach((a,o)=>{n.has(fa(a,e.columns))&&r.push(o)}),r.length===0?null:{kind:"sentRows",version:1,table:ZS(e),rows:r}}function PS(e,t){if(!t.interactive||t.rows.length>30||e===null||typeof e!="object"||Array.isArray(e))return null;let n=e;if(Object.keys(n).length!==4||!Object.hasOwn(n,"kind")||!Object.hasOwn(n,"version")||!Object.hasOwn(n,"table")||!Object.hasOwn(n,"rows")||n.kind!=="sentRows"||n.version!==1||typeof n.table!="string"||!/^sha256:[0-9a-f]{64}$/.test(n.table)||n.table!==ZS(t)||!Array.isArray(n.rows)||n.rows.length===0||n.rows.length>t.rows.length)return null;let r=[],a=-1;for(let l of n.rows){if(typeof l!="number"||!Number.isInteger(l)||l<0||l>=t.rows.length||l<=a)return null;r.push(l),a=l}let o=new Set(r.map(l=>fa(t.rows[l],t.columns))),i=new Set(r);for(let l=0;l<t.rows.length;l++)if(o.has(fa(t.rows[l],t.columns))!==i.has(l))return null;return{kind:"sentRows",version:1,table:n.table,rows:r}}var K=S(N(),1),ip=10;function o8(e,t){let n=e.map(r=>r.cells[t.column]?.value).filter(r=>r!==void 0);return t.op==="count"?n.length:n.length?t.op==="sum"?n.reduce((r,a)=>r+a,0):t.op==="avg"?n.reduce((r,a)=>r+a,0)/n.length:t.op==="min"?Math.min(...n):Math.max(...n):null}function i8(e){return{sum:"Total",avg:"Average",min:"Lowest",max:"Highest",count:"Count"}[e]}function l8(e){return e?"Send":"Select"}function WS(e){let{caption:t,columns:n,rows:r,filterable:a,page:o,aggregates:i,interactive:l,path:s}=e,u=(0,zt.useContext)(mi),c=(0,zt.useContext)(_a),p=u!==null&&l&&typeof s=="string"&&s.length>0?s:null,d=(0,zt.useSyncExternalStore)(u?.subscribe??m2,()=>p!==null&&u!==null?u.getRecord(p):null,()=>null),f=p!==null?PS(d??c?.read(p),e):null,h=new Set(f?.rows??[]),[x,v]=(0,zt.useState)(""),[g,b]=(0,zt.useState)(o),[m,y]=(0,zt.useState)([]),[w,k]=(0,zt.useState)(null),T=(0,zt.useRef)(0),{send:O}=(0,zt.useContext)(ue),{chatActions:M}=(0,zt.useContext)(V),B=KS(r,n,m);B.length!==m.length&&y(B);let U=a||l,H=(0,zt.useMemo)(()=>U?r.filter(fe=>VS(fe,n,x)):r,[r,n,x,U]),A=Math.max(1,Math.ceil(H.length/ip)),Y=Math.min(g,A),ye=H.slice((Y-1)*ip,Y*ip),je=(0,zt.useMemo)(()=>{let fe=new Map,Nr=new Map;for(let wn of r){let Ln=fa(wn,n),kn=fe.get(Ln)??0;fe.set(Ln,kn+1),Nr.set(wn,`${Ln}#${kn}`)}return Nr},[r,n]),I=Um(r,n,m),Z=FS(t,n,r,m),Kt=n.length+(l?1:0),Ur=r.some(fe=>fe.info?.length);return(0,K.jsxs)("div",{className:`hb-card hb-table-card hb-table hb-table-structured${l?" hb-table-interactive":""}`,children:[(0,K.jsx)("div",{className:"hb-table-x",children:(0,K.jsxs)("table",{className:"hb-table-grid",children:[t&&(0,K.jsx)("caption",{className:"hb-table-caption",children:t}),(0,K.jsx)("thead",{children:(0,K.jsxs)("tr",{children:[l&&(0,K.jsx)("th",{className:"hb-pick",scope:"col","aria-label":"Select"}),n.map((fe,Nr)=>(0,K.jsx)("th",{scope:"col",className:JS(fe.align,Ur&&Nr===0),children:fe.label},fe.id))]})}),(0,K.jsxs)("tbody",{children:[ye.map((fe,Nr)=>{let wn=fa(fe,n),Ln=n[0]?yr(fe.cells[n[0].id],n[0]):"";return(0,K.jsx)(s8,{row:fe,rows:r,columns:n,id:`rows.${r.indexOf(fe)}`,first:Ln,span:Kt,sticky:Ur,previouslySent:h.has(r.indexOf(fe)),pick:l?{checked:m.includes(wn),onChange:()=>y(kn=>kn.includes(wn)?kn.filter(zp=>zp!==wn):[...kn,wn]),label:`Select row ${Ln||`#${(Y-1)*ip+Nr+1}`}`}:null},je.get(fe)??fa(fe,n))}),!ye.length&&(0,K.jsx)("tr",{children:(0,K.jsx)("td",{colSpan:Kt,className:"hb-table-empty-cell",children:U&&x.trim()?`Nothing matches \u201C${x.trim()}\u201D.`:"No rows match."})})]}),i.length>0&&(0,K.jsx)("tfoot",{children:(0,K.jsxs)("tr",{children:[l&&(0,K.jsx)("td",{className:"hb-pick"}),n.map((fe,Nr)=>{let wn=i.find(kn=>kn.column===fe.id);if(!wn)return(0,K.jsx)("td",{},fe.id);let Ln=o8(H,wn);return(0,K.jsxs)("td",{children:[(0,K.jsx)("span",{className:"hb-table-aggregate-label",children:Nr===0?wn.label:i8(wn.op)}),Ln!==null?` ${dt(Ln)}`:` ${yr(void 0,fe)}`]},fe.id)})]})})]})}),(U||A>1||l)&&(0,K.jsxs)("div",{className:"hb-table-tools",children:[U&&(0,K.jsx)("input",{type:"search",value:x,placeholder:"Filter rows","aria-label":"Filter rows",onChange:fe=>{v(fe.target.value),b(1)}}),l&&(0,K.jsxs)("button",{type:"button",className:"hb-pill hb-table-send",title:M?I.length?Z:"Tick a row, then send it":"No chat here.","aria-label":I.length?`Send ${I.length} selected ${I.length===1?"row":"rows"} to the chat`:"Select a row to send to the chat",disabled:!M||!I.length,onClick:async()=>{if(!M||!I.length)return;let fe=p!==null?QS(e,m):null,Nr=u!==null&&p!==null&&fe!==null?u.begin(p,fe):null,wn=++T.current;k({text:Z,where:"pending"});let Ln="unknown";try{let kn=await O(Z,{force:!0});typeof kn=="string"&&Object.prototype.hasOwnProperty.call(zr,kn)&&(Ln=kn)}catch{}u!==null&&Nr!==null&&u.finish(Nr,Ln,c!==null?(kn,zp)=>{c.edit(kn,zp)}:void 0),wn===T.current&&k({text:Z,where:Ln})},children:[(0,K.jsx)(he,{name:"spark",size:14,stroke:2.2}),(0,K.jsx)("span",{className:"hb-pill-label",children:l8(I.length)})]}),A>1&&(0,K.jsxs)("div",{className:"hb-table-pages",children:[(0,K.jsx)("button",{type:"button",disabled:Y===1,onClick:()=>b(Math.max(1,Y-1)),"aria-label":"Previous page",children:"\u2039"}),(0,K.jsxs)("span",{children:["Page ",Y," of ",A]}),(0,K.jsx)("button",{type:"button",disabled:Y===A,onClick:()=>b(Math.min(A,Y+1)),"aria-label":"Next page",children:"\u203A"})]})]}),l&&(0,K.jsx)("div",{className:"hb-table-status",role:"status","aria-live":"polite",children:M?w&&w.text===Z?w.where==="pending"?"Pending\u2026":zr[w.where]:"":"Sending unavailable in this view."})]})}function JS(e,t){let n=[e?`hb-align-${e}`:"",t?"hb-table-sticky-first":""].filter(Boolean);return n.length?n.join(" "):void 0}function s8({row:e,rows:t,columns:n,id:r,first:a,span:o,sticky:i,pick:l,previouslySent:s}){let{externalResources:u}=(0,zt.useContext)(V),c=Xe({info:e.info,title:e.infoTitle??a,id:r}),p=d=>{d.target.closest("a, button, input, .hb-pick")||c.open()};return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("tr",{className:c.has?"hb-table-row-open":void 0,onClick:c.has?p:void 0,children:[l&&(0,K.jsx)("td",{className:"hb-pick",children:(0,K.jsx)("input",{type:"checkbox",checked:l.checked,onChange:l.onChange,"aria-label":l.label})}),n.map((d,f)=>(0,K.jsxs)("td",{className:JS(d.align,i&&f===0),children:[d.kind==="sources"?(0,K.jsx)("span",{className:"hb-table-sources",children:e.sources.length?e.sources.map((h,x)=>u&&h.url?(0,K.jsx)("a",{href:h.url,target:"_blank",rel:"noreferrer",children:h.label},x):(0,K.jsx)("span",{children:h.label},x)):(0,K.jsx)("span",{className:"hb-table-empty",children:yr(void 0,d)})}):d.kind==="bar"?(0,K.jsxs)("span",{className:"hb-table-bar",children:[(0,K.jsx)("span",{className:"hb-table-bar-fill",style:{width:`${Math.min(100,Math.max(0,(e.cells[d.id]?.value??0)/(d.max??Math.max(1,...t.map(h=>h.cells[d.id]?.value??0)))*100))}%`}}),(0,K.jsx)("span",{className:"hb-table-bar-value",children:yr(e.cells[d.id],d)})]}):d.kind==="badge"?(0,K.jsx)("span",{className:`hb-chip hb-chip-${e.cells[d.id]?.tone??d.tone??"plain"}`,children:yr(e.cells[d.id],d)}):d.kind==="link"&&u&&e.cells[d.id]?.url?(0,K.jsx)("a",{href:e.cells[d.id].url,target:"_blank",rel:"noreferrer",children:yr(e.cells[d.id],d)}):(0,K.jsx)("span",{children:yr(e.cells[d.id],d)}),f===0&&s&&(0,K.jsx)("span",{className:"hb-chip hb-chip-good hb-table-previously-sent",role:"img","aria-label":`Previously sent row ${a||`#${t.indexOf(e)+1}`}`,title:"Previously sent",children:" \u2713 Sent"}),f===0&&e.sources.length>0&&d.kind!=="sources"&&(0,K.jsx)("span",{className:"hb-table-source-hint","aria-label":`Sources: ${e.sources.map(h=>h.label).join(", ")}`,children:"\u2022"}),f===0&&c.mark]},d.id))]}),c.peek&&(0,K.jsx)("tr",{className:"hb-info-peek-row",children:(0,K.jsx)("td",{colSpan:o,children:c.peek})})]})}var $e=S(N(),1),u8=3;function lp(e){if("structured"in e&&e.structured)return(0,$e.jsx)(WS,{...e});let{columns:t,rows:n,highlight:r,caption:a}=e,[o,i]=(0,eT.useState)(null),l=jS(n,o),s=r&&"row"in r?r.row:-1,u=r&&"column"in r?r.column:-1,c=t.map((v,g)=>op(n,g)),p=t.map((v,g)=>YS(n,g)),d=t.map((v,g)=>p[g]?d8(n,g):0),f=n.length>=u8,h=t.every(v=>!v.trim()),x=(v,g,b="")=>[c[v]?"hb-num":"",v===0?"hb-first":"",v===u?"hb-best-col":"",g.length>28?"hb-wrap":"",b].filter(Boolean).join(" ");return(0,$e.jsxs)("div",{className:"hb-card hb-table-card",children:[a&&(0,$e.jsx)("div",{className:"hb-chart-title hb-table-caption",children:(0,$e.jsx)(Q,{text:a})}),(0,$e.jsx)("div",{className:"hb-table-scroll",children:(0,$e.jsxs)("table",{className:t.length>=3?"hb-table hb-table-wide":"hb-table",children:[!h&&(0,$e.jsx)("thead",{children:(0,$e.jsx)("tr",{children:t.map((v,g)=>(0,$e.jsx)("th",{"aria-sort":f8(o,g),className:x(g,v,o?.column===g?"hb-sorted":""),children:(0,$e.jsxs)("button",{type:"button",onClick:()=>i(IS(o,g)),children:[(0,$e.jsx)("span",{children:v}),(0,$e.jsx)("span",{className:"hb-sort","aria-hidden":"true",children:p8(o,g)}),g===u&&(0,$e.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]})},g))})}),(0,$e.jsxs)("tbody",{children:[!n.length&&(0,$e.jsx)("tr",{children:(0,$e.jsx)("td",{className:"hb-table-empty",colSpan:t.length,children:"No rows to show."})}),l.map(v=>(0,$e.jsx)("tr",{className:v===s?"hb-best":void 0,children:n[v].map((g,b)=>{let m=qS(g),y=p[b]?GS(g):null,w=p[b]&&f?Ua(g):null;return(0,$e.jsxs)("td",{className:x(b,g,y?`hb-${y}`:""),title:m?.full,children:[w!==null&&(0,$e.jsx)(c8,{value:w,largest:d[b]}),m?m.short:(0,$e.jsx)(Q,{text:g}),b===0&&v===s&&(0,$e.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]},b)})},v))]})]})})]})}function c8({value:e,largest:t}){let{left:n,width:r}=XS(e,t);return(0,$e.jsxs)("span",{className:"hb-mini","aria-hidden":"true",children:[(0,$e.jsx)("span",{className:"hb-mini-zero"}),(0,$e.jsx)("span",{className:"hb-mini-bar",style:{left:`${n}%`,width:`${r}%`}})]})}function d8(e,t){return Math.max(0,...e.map(n=>Math.abs(Ua(n[t])??0)))}function p8(e,t){return!e||e.column!==t?"\u2195":e.direction==="up"?"\u2191":"\u2193"}function f8(e,t){if(!(!e||e.column!==t))return e.direction==="up"?"ascending":"descending"}var h8="divided by zero",rT="non-finite result",sp="unknown reference",b8="unknown operator",Do="wrong operand type",Nu={add:2,sub:2,mul:2,div:2,eq:2,lt:2,lte:2,and:2,or:2,not:1,if:3},Ej=Object.keys(Nu),m8=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,tT=new Set(["__proto__","prototype","constructor"]),g8=200,x8=6,nt=e=>({value:e,error:null}),tn=e=>({value:null,error:e});function up(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Xl(e){return typeof e=="number"&&isFinite(e)}function cp(e){if(typeof e!="string")return!1;let t=e.split(".");if(t.length!==2)return!1;let[n,r]=t;return tT.has(n)||tT.has(r)?!1:(n==="data"||n==="state"||n==="computed"||n==="item")&&m8.test(r)}function jm(e,t=[]){if(!up(e))return t;if(typeof e.get=="string"){let r=e.get;return r.startsWith("computed.")&&t.push(r.slice(9)),t}let n=e.args;if(Array.isArray(n))for(let r of n)jm(r,t);return t}function dp(e,t=0){if(t>x8)return"expression nested too deep";if(e===null||typeof e=="boolean")return null;if(typeof e=="number")return isFinite(e)?null:"non-finite literal";if(typeof e=="string")return e.length<=g8?null:"string too long";if(!up(e))return"not an expression";if("get"in e)return cp(e.get)?null:"bad reference";let n=e.op;if(typeof n!="string"||!Object.hasOwn(Nu,n))return"unknown operator";let r=e.args;if(!Array.isArray(r)||r.length!==Nu[n])return"wrong arity";for(let a of r){let o=dp(a,t+1);if(o)return o}return null}function Ai(e,t,n){if(e===null)return nt(null);if(typeof e=="boolean"||typeof e=="string")return nt(e);if(typeof e=="number")return isFinite(e)?nt(e):tn(rT);if(!up(e))return tn(Do);if("get"in e)return y8(e.get,t,n);let r=e.op;if(typeof r!="string"||!Object.hasOwn(Nu,r))return tn(b8);let a=e.args,o=Nu[r];if(!Array.isArray(a)||a.length!==o)return tn(Do);let i=l=>Ai(a[l],t,n);switch(r){case"add":case"sub":case"mul":case"div":return v8(r,i(0),i(1));case"eq":return w8(i(0),i(1));case"lt":case"lte":return k8(r,i(0),i(1));case"and":case"or":return S8(r,i(0),i(1));case"not":{let l=i(0);return l.error?l:l.value===null?nt(null):typeof l.value!="boolean"?tn(Do):nt(!l.value)}case"if":{let l=i(0);return l.error?l:l.value===null?nt(null):typeof l.value!="boolean"?tn(Do):i(l.value?1:2)}}}function y8(e,t,n){if(!cp(e))return tn(sp);let[r,a]=e.split(".");if(r==="computed"&&n){let l=n(a);if(l)return l}let o=r==="data"?t.data:r==="state"?t.state:r==="computed"?t.computed:t.item;if(!up(o)||!Object.hasOwn(o,a))return tn(sp);let i=o[a];return i===void 0?tn(sp):nt(i)}function v8(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return nt(null);if(!Xl(t.value)||!Xl(n.value))return tn(Do);if(e==="div"&&n.value===0)return tn(h8);let r=e==="add"?t.value+n.value:e==="sub"?t.value-n.value:e==="mul"?t.value*n.value:t.value/n.value;return isFinite(r)?nt(r):tn(rT)}function w8(e,t){return e.error?e:t.error?t:e.value===null||t.value===null?nt(null):Xl(e.value)&&Xl(t.value)||typeof e.value=="string"&&typeof t.value=="string"||typeof e.value=="boolean"&&typeof t.value=="boolean"?nt(e.value===t.value):nT(e.value)&&nT(t.value)?nt(!1):nt(null)}function k8(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return nt(null);let r=Xl(t.value)&&Xl(n.value),a=typeof t.value=="string"&&typeof n.value=="string";if(!r&&!a)return tn(Do);let o=t.value,i=n.value;return nt(e==="lt"?o<i:o<=i)}function S8(e,t,n){return t.error?t:t.value===null?nt(null):typeof t.value!="boolean"?tn(Do):e==="and"&&!t.value?nt(!1):e==="or"&&t.value?nt(!0):n.error?n:n.value===null?nt(null):typeof n.value!="boolean"?tn(Do):nt(e==="and"?t.value&&n.value:t.value||n.value)}function nT(e){return e===null||typeof e=="number"||typeof e=="string"||typeof e=="boolean"}function aT(e,t){let n={},r={},a=new Set,o=i=>{if(!Object.hasOwn(e,i))return;if(Object.hasOwn(n,i))return{value:n[i],error:r[i]};if(a.has(i))return tn(sp);a.add(i);let l=Ai(e[i],{...t,computed:n},o);return a.delete(i),n[i]=l.value,r[i]=l.error,l};for(let i of Object.keys(e))o(i);return{values:n,errors:r}}var T8=200;function fp(e,t,n=0,r){let a=su(e?.kind),o;if(a==="gauge")o=C8(e,t);else if(a==="box")o=E8(e,t);else if(a==="treemap")o=M8(e,t);else{let l=a==="scatter"||a==="waterfall";if(o=l?A8(e,a,t):N8(e),!o)return l?null:t.drop("chart needs x labels and at least one series");a==="bubble"&&R8(e,o),a==="bullet"&&oT(e,o)}if(!o)return null;let i=r?bS(e?.point_info,Ld(o),t.at("point_info"),n,r):void 0;return i?{type:"chart",spec:o,pointInfo:i}:{type:"chart",spec:o}}function pp(e,t){if(typeof e!="string")return;let n=e.trim();if(n)return n.length>t?`${Ub(n,t-1).trimEnd()}\u2026`:n}function N8(e){let t=Array.isArray(e.series)?e.series:[],n=su(e.kind),r=typeof e.unit=="string"?e.unit:void 0,a=n==="range",o=t;if(a&&Array.isArray(e.points)){let u=t[0]&&typeof t[0]=="object"?t[0]:{};!Array.isArray(u.points)&&!Array.isArray(u.low)&&!Array.isArray(u.high)&&(o=[{...u,points:e.points},...t.slice(1)])}if(!o.length)return null;let i=Array.isArray(e.x)?e.x.map(String):[],l=o.filter(u=>u&&(Array.isArray(u.data)||a&&(Array.isArray(u.low)||Array.isArray(u.high)||Array.isArray(u.points)))).slice(0,_d(n)).map((u,c)=>a?$8(u,i):z8(u,c,n,r));if(a&&!i.length&&l[0]?.span?.length){let u=o[0]?.points;i=l[0].span.map((c,p)=>{let d=Array.isArray(u)?u[p]:void 0,f=d&&typeof d=="object"?d.label??d.x:void 0;return f==null?`Point ${p+1}`:String(f)})}if(!i.length||!l.length||l.every(u=>u.data.every(c=>c===null)))return null;if(n==="pie"||n==="donut"){let u=Ik(i,l[0].data);if(!u.x.length)return null;i=u.x,l=[{...l[0],data:u.data}]}let s=ql(e,n,i,l,r);return(n==="pie"||n==="donut")&&O8(s,e,i),s}function A8(e,t,n){let r=Array.isArray(e.series)?e.series:[];if(Array.isArray(e.points)){let l=r[0]&&typeof r[0]=="object"?r[0]:{};Array.isArray(l.points)||(r=[{...l,points:e.points},...r.slice(1)])}if(!r.length)return n.drop(t==="scatter"?"scatter needs series with points":"waterfall needs series with points");let a=$(r,_d(t),n,`${t} series`).map((l,s)=>t==="scatter"?_8(l,s,n):D8(l,n));if(t==="scatter")return uu(a).length?ql(e,t,[],a,e.unit):n.drop("scatter needs a point with a number on both scales");let o=a[0].points??[];if(Dd(o).every(l=>l===null))return n.drop("waterfall needs a point with a value or a total");let i=o.map((l,s)=>l.label??(l.total?`Total ${s+1}`:`Step ${s+1}`));return ql(e,t,i,a,e.unit)}function C8(e,t){let n=Array.isArray(e.series)?e.series:[],r=n[0]&&typeof n[0]=="object"?n[0]:null,a=r&&Array.isArray(r.data)?r.data:null,o=a?a.map(l=>D(l)).find(l=>l!==null)??null:null;if(o===null)return t.drop("a gauge needs one number");let i=ql(e,"gauge",[],[{data:[o]}],e.unit);return oT(e,i),i}function E8(e,t){let n=Array.isArray(e.series)?e.series:[],r=Array.isArray(e.x)?e.x.map(String):[],a=n.filter(o=>o&&Array.isArray(o.data)).map((o,i)=>({name:typeof o.name=="string"?o.name:void 0,data:o.data.map(l=>D(l)).filter(l=>l!==null),label:r[i]})).filter(o=>o.data.length).slice(0,_d("box"));return a.length?ql(e,"box",a.map((o,i)=>o.label??o.name??`Group ${i+1}`),a.map(o=>({name:o.name,data:o.data})),e.unit):t.drop("a box plot needs a group with numbers")}function M8(e,t){let n=Array.isArray(e.x)?e.x.map(String):[];if(!n.length)return t.drop("a treemap needs x labels");let a=(Array.isArray(e.series)?e.series:[]).find(c=>c&&Array.isArray(c.data)),o=n.map((c,p)=>D(a?.data?.[p])),i=Array.isArray(e.change)?n.map((c,p)=>D(e.change[p])):null;i&&!i.some(c=>c!==null)&&(i=null);let l=String(e.kind??"").toLowerCase().replace(/[\s_-]/g,"")==="heatmap";!i&&l&&o.some(c=>c!==null&&c<0)&&(i=o,o=null);let s;if(i&&!(o&&o.some(c=>c!==null&&c>0))&&(o=i.map(c=>c===null?null:Math.abs(c)),s="move"),!o||!o.some(c=>c!==null&&c>0))return t.drop("a treemap needs a positive size or a change");let u=ql(e,"treemap",n,[{name:typeof a?.name=="string"?a.name:void 0,data:o}],e.unit);return i&&(u.change=i,u.changeUnit=typeof e.changeUnit=="string"?e.changeUnit:s&&typeof e.unit=="string"?e.unit:"%",s&&(u.sizeBy=s)),u}function R8(e,t){if(!Array.isArray(e.labels))return;let n=t.x.map((r,a)=>pp(e.labels[a],40)??"");n.some(Boolean)&&(t.labels=n)}function oT(e,t){for(let n of["min","max","target"]){let r=D(e[n]);r!==null&&(t[n]=r)}if(Array.isArray(e.bands)){let n=e.bands.map(r=>D(r)).filter(r=>r!==null);n.length&&(t.bands=n)}}function ql(e,t,n,r,a){let o={type:t,title:typeof e.title=="string"?e.title:void 0,x:n,series:r,unit:typeof a=="string"?a:void 0,source:typeof e.source=="string"?e.source:void 0};typeof e.figure=="boolean"&&(o.figure=e.figure),e.tone==="change"&&(o.tone="change");let i=pp(e.caveat,120);if(i&&(o.caveat=i),t!=="pie"&&t!=="donut"){let l=pp(e.xLabel,40),s=pp(e.yLabel,40),u=pi(o);if(l&&u!=="hbar"&&(o.xLabel=l),s&&u!=="hbar"&&(o.yLabel=s),u==="hbar"){let c=l??s;c&&(o.xLabel=c)}}return e.stepped===!0&&(o.stepped=!0),typeof e.height=="number"&&isFinite(e.height)&&(o.height=Math.round(Math.min(480,Math.max(120,e.height)))),e.sortDesc===!0&&(t==="bar"||t==="hbar")&&B8(o),o}function B8(e){let t=e.series[0]?.data??[],n=e.x.map((r,a)=>a).sort((r,a)=>{let o=t[r]??null,i=t[a]??null;return o===null&&i===null?r-a:o===null?1:i===null?-1:i-o||r-a});e.x=n.map(r=>e.x[r]),e.series=e.series.map(r=>({...r,data:n.map(a=>r.data[a]??null)}))}function O8(e,t,n){let r=t.center;if(r&&typeof r=="object"){let i=typeof r.label=="string"?r.label.trim().slice(0,24):"",l=typeof r.value=="string"?r.value.trim().slice(0,12):typeof r.value=="number"&&isFinite(r.value)?String(r.value).slice(0,12):"";(i||l)&&(e.center={label:i,value:l})}if(!Number.isInteger(t.highlight)||!Array.isArray(t.x))return;let a=t.x[t.highlight];if(typeof a>"u")return;let o=n.indexOf(String(a));o<0||(e.highlight=o)}function z8(e,t,n,r){let a=typeof e.name=="string"?e.name:void 0,o=e.data.map(s=>{let u=D(s);return u!==null&&n==="histogram"&&u<0?null:u}),i=typeof e.unit=="string"?e.unit:void 0,l=jk(n,t,i,e.axis,r);return{name:a,data:o,unit:i,right:l}}function _8(e,t,n){let r=Array.isArray(e?.points)?e.points:[],a=$(r,T8,n.at(`series.${t}`),"points").flatMap((o,i)=>{let l=L8(o,n.at(`series.${t}.points.${i}`));return l?[l]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:a}}function L8(e,t){let n=D(e?.x);return n===null?t.drop("a point needs a number on both scales"):_({x:n,y:D(e?.y),label:L(e?.label,40)})}function D8(e,t){let r=(Array.isArray(e?.points)?e.points:[]).flatMap((a,o)=>{let i=H8(a,t.at(`points.${o}`));return i?[i]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:r}}function H8(e,t){return!e||typeof e!="object"||Array.isArray(e)?t.drop("a point is an object with a label and a value"):_({label:L(e.label,40),value:D(e.value),total:e.total===!0?!0:void 0})}function $8(e,t){let n=Array.isArray(e.points)?e.points:null,r=n&&!Array.isArray(e.low)&&!Array.isArray(e.high),a=r?n.length:t.length,o=Array.isArray(e.low)?e.low:[],i=Array.isArray(e.high)?e.high:[],l=Array.isArray(e.now)?e.now:[],s=Array.from({length:a},(d,f)=>{let h=r&&n[f]&&typeof n[f]=="object"?n[f]:null,x=D(r?h?.low:o[f]),v=D(r?h?.high:i[f]),g=D(r?h?.now:l[f]);return x===null||v===null?{low:null,high:null,now:g}:x<=v?{low:x,high:v,now:g}:{low:v,high:x,now:g}}),u=s.map(d=>d.low!==null&&d.high!==null?(d.low+d.high)/2:d.now),c=typeof e.name=="string"?e.name:void 0,p=typeof e.unit=="string"?e.unit:void 0;return{name:c,data:u,unit:p,right:!1,span:s}}var U8=2,j8=60,I8=1e15;function iT(e){let t=D(e.value);t===null&&(t=L(e.value,40)??null);let n=typeof e.unit=="string"?e.unit:void 0,r="previous"in e,a=Y8(e.change_unit,n,r),o=r?G8(e.previous,t,a):D(e.change);o!==null&&Math.abs(o)>=I8&&(o=null);let i={label:e.label,value:t,unit:n,change:o,change_unit:a};i.unit===void 0&&delete i.unit,i.change===null&&delete i.change,e.invert_tone===!0&&(i.invert_tone=!0);let l=X8(e.trend);return l&&(i.trend=l),i}function Y8(e,t,n){return e==="%"||e==="pt"?e:n&&t==="%"?"pt":"%"}function G8(e,t,n){let r=D(e);if(r===null||typeof t!="number")return null;let a=t-r;return n==="pt"?a:r===0?null:a/Math.abs(r)*100}function X8(e){if(!Array.isArray(e))return;let t=e.slice(-j8).map(r=>D(r));return t.filter(r=>r!==null).length>=U8?t:void 0}function lT(e,t,n,r){if(!Array.isArray(e.items))return t.drop("kpis needs items");let a=[];return e.items.forEach((o,i)=>{if(!o||typeof o.label!="string"){t.at("items").at(i).drop("item has no label");return}a.push({...iT(o),...qe(o,t.at("items").at(i),n,r)})}),a.length?{type:"kpis",items:$(a,4,t,"items")}:t.drop("kpis has no item with a label")}function hp(e,t){let n=E([e.label,e.title],40);return n?{type:"stat",...iT({...e,label:n})}:t.drop("stat needs a label")}var q8=["web","file","tool","derived"],sT=32,V8=/^(\d{4}-\d{2}-\d{2})/;function Ho(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function K8(e){let t=Ho(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function F8(e,t){let n=Ho(e?.label,80);if(!n)return t.drop("source item needs a label"),null;let r=q8.find(s=>s===e?.kind),a=V8.exec(Ho(e?.accessed,32)??"")?.[1],o={label:n},i=K8(e?.url),l=Ho(e?.note,160);return i&&(o.url=i),r&&(o.kind=r),a&&(o.accessed=a),l&&(o.note=l),o}function bp(e,t){let n=Ho(e.title,80);if(Array.isArray(e.items)){let s=e.items.map((u,c)=>F8(u,t.at("items").at(c))).filter(u=>u!==null).slice(0,sT);if(e.items.length>sT&&t.drop("source keeps 32 items"),s.length)return{type:"source",...n?{title:n}:{},items:s}}let r=[];if(Array.isArray(e.sources))for(let l of e.sources)l&&Ho(l.name??l.title??l.label,80)&&r.push(l);let a=Ho(e.text,500)??"";if(a||(a=r.map(l=>Ho(l.name??l.title??l.label,80)).join(" \xB7 ")),!a)return t.drop("source needs text");let i=[e.url,...r.map(l=>l.url)].find(l=>typeof l=="string"&&/^https?:\/\/[^\s<>]+$/i.test(l.trim()));return{type:"source",text:a,...i?{url:String(i).trim().slice(0,500)}:{},...n?{title:n}:{}}}var Ym=8,Gm=30,Z8=["text","number","currency","percent","date","badge","link","bar","sources"],Q8=["sum","avg","min","max","count"],dT=["accent","good","warn","neutral"];function Qn(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function ja(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function pT(e){let t=ja(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function uT(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,4)){let r=Qn(n)?E([n.label,n.name,n.title],40):ja(n,40);if(!r)continue;let a={label:r},o=pT(Qn(n)?n.url:void 0);o&&(a.url=o),t.push(a)}return t}function P8(e,t){let n=Array.isArray(e)?e.slice(0,Ym):[],r=new Set,a=n.map((o,i)=>{if(!Qn(o))return{id:`c${i}`,label:ja(o,40)??`Column ${i+1}`,kind:"text"};let l=E([o.label,o.title,o.name],40)??`Column ${i+1}`,s=ja(o.id??o.key,40)?.replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase()??`c${i}`;r.has(s)&&(s=`${s}-${i}`),r.add(s);let u={id:s,label:l,kind:Z8.find(h=>h===o.kind)??"text"},c=["left","right","center"].find(h=>h===o.align),p=dT.find(h=>h===o.tone),d=D(o.max),f=ja(o.unit,12);return c&&(u.align=c),p&&(u.tone=p),d!==null&&d>0&&(u.max=d),f&&(u.unit=f),u});return Array.isArray(e)&&e.length>Ym&&t.drop("table keeps 8 columns"),a}function W8(e,t){if(Qn(e)){let r=D(e.value??e.number),o={text:E([e.text,e.label,e.value],120)??""};r!==null&&(o.value=r);let i=pT(e.url??e.href);i&&(o.url=i);let l=dT.find(s=>s===e.tone);return l&&(o.tone=l),o.text||o.value!==void 0?o:null}if(t.kind==="sources")return null;if(typeof e=="number")return{text:String(e),value:e};let n=ja(e,120);if(!n)return null;if(t.kind==="number"||t.kind==="currency"||t.kind==="percent"||t.kind==="bar"){let r=Number(n.replace(/,/g,""));return isFinite(r)?{text:n,value:r}:null}return{text:n}}function J8(e){return e.replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase()}function eR(e,t){return e[t.id]!=null?t.id:e[t.label]!=null?t.label:Object.keys(e).find(n=>e[n]!=null&&J8(n)===t.id)}function tR(e,t,n){if(!Array.isArray(e))return[];let r=[];return e.slice(0,4).forEach((a,o)=>{let i=ja(Qn(a)?a.column??a.id:void 0,40),l=t.find(c=>c.id===i)??t[o];if(!l){n.drop("aggregate points to an unknown column");return}let s=Q8.find(c=>c===(Qn(a)?a.op:void 0))??"sum",u=E([Qn(a)?a.label:void 0,l.label],20)??s;r.push({column:l.id,op:s,label:u})}),r}function nR(e,t,n,r,a){let o=Array.isArray(e.columns)&&e.columns.every(p=>Qn(p)&&ja(p.id,40));if(e.interactive===!0&&!o)return t.drop("interactive needs a column object with an id for every column");if(e.interactive===!0){let p=e.columns.map(d=>ja(d.id,40));if(new Set(p).size!==p.length)return t.drop("interactive needs a different id for every column")}let i=P8(e.columns,t.at("columns"));if(!i.length)return t.drop("table needs columns");let l=Array.isArray(e.rows)?e.rows:[],s=i.some(p=>p.id==="info"),u=[];if(l.slice(0,Gm).forEach((p,d)=>{let f={},h=!1,x=uT(Qn(p)?p.sources??p.sourceIds:void 0);if(i.forEach((v,g)=>{let b=Qn(p)&&Qn(p.cells)?p.cells:p,m=Qn(b)?b:null,y=m?eR(m,v):void 0,w=m&&y!==void 0?m[y]:Array.isArray(b)?b[g]:void 0;if(v.kind==="sources"){x.push(...uT(Array.isArray(w)?w:w?[w]:[]));return}let k=W8(w,v);k&&(f[v.id]=k,h=!0)}),h||x.length){let v=a&&!s&&qe(p,t.at("rows").at(d),r,a);u.push({cells:f,sources:x,...v})}}),l.length>Gm&&t.drop("table keeps 30 rows"),!u.length)return t.drop("table needs at least one row");let c=D(e.page);return _({type:"table",caption:n,structured:!0,columns:i,rows:u,filterable:e.filterable===!0,interactive:e.interactive===!0,path:e.interactive===!0?t.path:void 0,page:c!==null&&c>=1&&c<=10?Math.floor(c):1,aggregates:tR(e.aggregates,i,t.at("aggregates"))})}function mp(e,t,n=0,r){let a=E([e.caption,e.title],100);if(Array.isArray(e.columns)&&e.columns.some(Qn)||e.filterable===!0||e.page!==void 0||Array.isArray(e.aggregates))return nR(e,t,a,n,r);let i=te([e.rows,e.data])??[],l=Im(te([e.columns,e.headers,e.header])),s=i;if(!l.length){let d=i[0];Array.isArray(d)?(l=Im(d),s=i.slice(1)):d&&typeof d=="object"&&(l=Im(Object.keys(d)))}if(!l.length)return t.drop("table needs columns");l=$(l,Ym,t.at("columns"),"columns");let u=[];s.forEach((d,f)=>{let h=rR(d,l,t.at("rows").at(f));h&&u.push(h)}),u.length||t.drop("table has no rows");let c=$(u,Gm,t.at("rows"),"rows"),p=iR(e.highlight,l,c,t.at("highlight"));return _({type:"table",columns:l,rows:c,highlight:p,caption:a})}function Im(e){return e?e.map(t=>t&&typeof t=="object"?E([t.label,t.name,t.title],40)??"":na(t,40)??""):[]}function rR(e,t,n){let r;if(Array.isArray(e))r=e;else if(e&&typeof e=="object")r=aR(e,t);else return n.drop("row is not a list of cells");if(r.length>t.length)return n.drop(`row has ${r.length} cells, table has ${t.length} columns`);let a=r.map(oR);for(;a.length<t.length;)a.push("");return a}function aR(e,t){let n=new Map(Object.entries(e).map(([r,a])=>[r.toLowerCase(),a]));return t.map(r=>n.get(r.toLowerCase()))}function oR(e){return e===null?"\u2013":e===!0?"Yes":e===!1?"No":na(e,120)??""}function iR(e,t,n,r){if(e==null)return;let a;if(D(e)!==null)a={row:e};else if(typeof e=="string")a=lR(e,t,n);else if(typeof e=="object"){D(e.row)!==null&&(a={row:e.row});let i=D(e.column)??D(e.col);!a&&i!==null&&(a={column:i})}if(!a){r.drop("highlight should be {row: n} or {column: n}");return}if(!("row"in a?cT(a.row,n.length):cT(a.column,t.length))){r.drop("highlight is outside the table");return}return a}function lR(e,t,n){let r=L(e)?.toLowerCase(),a=n.findIndex(i=>i[0].toLowerCase()===r);if(a>=0)return{row:a};let o=t.findIndex(i=>i.toLowerCase()===r);if(o>=0)return{column:o}}function cT(e,t){return Number.isInteger(e)&&e>=0&&e<t}var fT=1,hT=16,bT=32,mT=200,gT=8,gp=100,xT=8,xp=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,Vm=new Set(["__proto__","prototype","constructor"]),sR=new Set(["fetch","tool","tools","include"]),$o=Symbol("invalid expression"),uR=["xs","sm","md","lg"],cR=["muted","good","warn","bad","info"],dR=["number","slider","select","checkbox","text"],pR=["stat","bar","chart","table","source"];function nn(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Km(e){return typeof e=="string"&&xp.test(e)?e:void 0}function fR(e){return uR.includes(e)?e:void 0}function Fm(e){return cR.includes(e)?e:void 0}function yT(e,t){if(!nn(e))return t.drop("widget must be an object");if(e.version!==fT)return t.drop("widget version must be 1");let n=Km(e.id);if(!n)return t.drop("widget needs an id");let r=E([e.title],120);if(!r)return t.drop("widget needs a title");let a=hR(e.data,t.at("data"));if(!a)return null;let o=bR(e.state,t.at("state"));if(!o)return null;let i=xR(e.computed,t.at("computed"));if(!i)return null;if(!Array.isArray(e.view))return t.drop("widget needs a view list");let l={data:a,state:o,seen:new Set,budget:{used:0},depth:1,inRepeat:!1},s=Vl(e.view,t.at("view"),l);return{type:"widget",version:fT,id:n,title:r,data:a,state:o,computed:i,view:s}}function hR(e,t){if(e==null)return{};if(!nn(e))return t.drop("widget data must be an object");let n=Xm(e,0);return n?t.drop(n):e}function Xm(e,t){if(t>12)return"widget data is nested too deep";if(Array.isArray(e)){for(let n of e){let r=Xm(n,t+1);if(r)return r}return null}if(!nn(e))return null;if(e.type==="include")return"widget data can't carry an include block";for(let[n,r]of Object.entries(e)){if(sR.has(n))return`widget data can't carry "${n}"`;let a=Xm(r,t+1);if(a)return a}return null}function bR(e,t){if(e==null)return{};if(!nn(e))return t.drop("widget state must be an object");let n=Object.keys(e);if(n.length>hT)return t.drop(`widget state keeps ${hT} entries`);let r={};for(let a of n){if(!xp.test(a)||Vm.has(a))return t.at(a).drop("state name must be a letter, then letters, digits, _ or -");let o=mR(e[a],t.at(a));if(!o)return null;r[a]=o}return r}function mR(e,t){if(!nn(e))return t.drop("a state entry must be an object");let n=E([e.label],40);if(!n)return t.drop("a state entry needs a label");if(e.type==="number"){let r=D(e.initial),a=D(e.min),o=D(e.max),i=D(e.step);return r===null||a===null||o===null||i===null?t.drop("a number needs finite initial, min, max and step"):a>o?t.drop("a number's min is above its max"):r<a||r>o?t.drop("a number's initial is outside min and max"):i<=0?t.drop("a number's step must be above zero"):{type:"number",label:n,initial:r,min:a,max:o,step:i}}if(e.type==="string"){if(typeof e.initial!="string")return t.drop("a string's initial must be text");let r=D(e.maxLength);if(r===null||r<1||!Number.isInteger(r))return t.drop("a string needs a whole maxLength above zero");if(e.initial.length>r)return t.drop("a string's initial is longer than maxLength");let a={type:"string",label:n,initial:e.initial,maxLength:r},o=gR(e.options,r,t);if(o){if(!o.includes(e.initial))return t.drop("a string's initial must be one of the options");a.options=o}return a}return e.type==="boolean"?typeof e.initial!="boolean"?t.drop("a boolean's initial must be true or false"):{type:"boolean",label:n,initial:e.initial}:t.drop('a state entry type must be "number", "string" or "boolean"')}function gR(e,t,n){if(e===void 0)return;if(!Array.isArray(e)){n.drop("options must be a list of text");return}let r=[];for(let a of e){let o=L(a,t);if(o===void 0){n.drop("an option must be text within maxLength");continue}r.includes(o)||r.push(o)}return r.length>24&&n.drop("options keeps 24 entries"),r.slice(0,24)}function xR(e,t){if(e==null)return{};if(!nn(e))return t.drop("widget computed must be an object");let n=Object.keys(e);if(n.length>bT)return t.drop(`widget computed keeps ${bT} entries`);let r={};for(let o of n){if(!xp.test(o)||Vm.has(o))return t.at(o).drop("computed name must be a letter, then letters, digits, _ or -");let i=dp(e[o]);if(i)return t.at(o).drop(`computed "${o}": ${i}`);r[o]=e[o]}let a=yR(r);return a?t.drop(`computed has a cycle through "${a}"`):r}function yR(e){let t=new Map,n=r=>{if(t.get(r)==="done")return null;if(t.get(r)==="open")return r;t.set(r,"open");for(let a of jm(e[r])){if(!Object.hasOwn(e,a))continue;let o=n(a);if(o)return o}return t.set(r,"done"),null};for(let r of Object.keys(e)){let a=n(r);if(a)return a}return null}function Vl(e,t,n){let r=[];return e.forEach((a,o)=>{let i=vR(a,t.at(o),n);i&&r.push(i)}),r}function vR(e,t,n){if(!nn(e))return t.drop("an element must be an object");if(n.depth>gT)return t.drop(`widget elements nest ${gT} deep`);if(n.budget.used>=mT)return t.drop(`widget keeps ${mT} elements`);let r=Km(e.id);if(!r)return t.drop("an element needs an id (a letter, then letters, digits, _ or -)");if(n.seen.has(r))return t.drop(`element id "${r}" is used twice`);switch(n.seen.add(r),n.budget.used+=1,e.kind){case"stack":case"row":case"grid":case"surface":return wR(e,t,n,r);case"text":return kR(e,t,r);case"number":return SR(e,t,r);case"badge":return TR(e,t,r);case"divider":return{kind:"divider",id:r};case"image":return NR(e,t,r);case"link":return AR(e,t,r);case"input":return CR(e,t,n,r);case"button":return ER(e,t,n,r);case"when":return BR(e,t,n,r);case"repeat":return OR(e,t,n,r);case"block":return zR(e,t,r);default:return t.drop(`unknown element kind "${String(e.kind)}"`)}}function wR(e,t,n,r){if(!Array.isArray(e.children))return t.drop(`${e.kind} needs a children list`);let a=Vl(e.children,t.at("children"),{...n,depth:n.depth+1}),o={id:r,gap:fR(e.gap),children:a};if(e.kind==="grid"){let i=D(e.columns)??2;return!Number.isInteger(i)||i<1||i>4?t.drop("a grid has 1 to 4 columns"):{kind:"grid",...o,columns:i}}return{kind:e.kind,...o}}function kR(e,t,n){let r=L(e.text,600),a=Ci(e.expr);return a===$o?t.drop("text expression is malformed"):r===void 0&&a===void 0?t.drop("text needs text or an expression"):Qm({kind:"text",id:n,text:r,expr:a,tone:Fm(e.tone)})}function SR(e,t,n){let r=Ci(e.expr);return r===$o?t.drop("number expression is malformed"):r===void 0?t.drop("number needs an expression"):Qm({kind:"number",id:n,expr:r,label:L(e.label,40),unit:L(e.unit,12),tone:Fm(e.tone)})}function TR(e,t,n){let r=L(e.text,40),a=Ci(e.expr);return a===$o?t.drop("badge expression is malformed"):r===void 0&&a===void 0?t.drop("badge needs text or an expression"):Qm({kind:"badge",id:n,text:r,expr:a,tone:Fm(e.tone)})}function NR(e,t,n){let r=ke(e.url);if(!r)return t.drop("image needs a literal https url");let a=L(e.alt,200);return a?{kind:"image",id:n,url:r,alt:a}:t.drop("image needs alt text")}function AR(e,t,n){let r=ke(e.url);if(!r)return t.drop("link needs a literal https url");let a=L(e.text,80);return a?{kind:"link",id:n,text:a,url:r}:t.drop("link needs text")}function CR(e,t,n,r){let a=dR.includes(e.control)?e.control:null;if(!a)return t.drop("input control must be number, slider, select, checkbox or text");let o=Zm(e.state);if(!o||!Object.hasOwn(n.state,o))return t.drop("input needs a declared state name");let i=n.state[o],l=a==="number"||a==="slider"?"number":a==="checkbox"?"boolean":"string";if(i.type!==l)return t.drop(`a ${a} input needs a ${l} state entry`);if(a==="select"&&(!("options"in i)||!i.options?.length))return t.drop("a select input needs options on its state entry");if(a==="text"&&"options"in i&&i.options?.length)return t.drop("a text input can't change a state with options");let s=L(e.label,40);return s?{kind:"input",id:r,control:a,state:o,label:s}:t.drop("input needs a visible label")}function ER(e,t,n,r){let a=L(e.label,60);if(!a)return t.drop("button needs a label");let o=MR(e.action,t.at("action"),n);return o?{kind:"button",id:r,label:a,action:o}:null}function MR(e,t,n){if(!nn(e))return t.drop("button needs an action");if(e.op==="reset")return{op:"reset"};if(e.op==="set"){let r=Zm(e.state);if(!r||!Object.hasOwn(n.state,r))return t.drop("set needs a declared state name");let a=Ci(e.value);return a===$o?t.drop("set value expression is malformed"):a===void 0?t.drop("set needs a value expression"):{op:"set",state:r,value:a}}if(e.op==="fill"){let r=L(e.message,300);if(!r)return t.drop("fill needs a message");if(ze(r))return t.drop("a fill message can't start with / @ or ! or carry @-references");let a=RR(e.fields,n,t);return a?{op:"fill",message:r,fields:a}:null}return t.drop("a button action must be set, reset or fill")}function RR(e,t,n){if(e===void 0)return[];if(!Array.isArray(e))return n.drop("fill fields must be a list of state names");let r=[];for(let a of e){let o=Zm(a);if(!o||!Object.hasOwn(t.state,o))return n.drop("fill fields must name declared state entries");r.includes(o)||r.push(o)}return r.length>xT?n.drop(`fill keeps ${xT} fields`):r}function BR(e,t,n,r){let a=Ci(e.test);if(a===$o)return t.drop("when test expression is malformed");if(a===void 0)return t.drop("when needs a test expression");if(!Array.isArray(e.then))return t.drop("when needs a then list");if(e.else!==void 0&&!Array.isArray(e.else))return t.drop("else must be a list");let o={...n,depth:n.depth+1};return{kind:"when",id:r,test:a,then:Vl(e.then,t.at("then"),o),else:Array.isArray(e.else)?Vl(e.else,t.at("else"),o):[]}}function OR(e,t,n,r){if(n.inRepeat)return t.drop("a repeat cannot nest inside another repeat");let a=Ci(e.items);if(a===$o)return t.drop("repeat items expression is malformed");let o=a===void 0?"":a.get;if(!cp(o)||!o.startsWith("data."))return t.drop("repeat items must reference a data list");let i=n.data[o.slice(5)];if(!Array.isArray(i))return t.drop("repeat items must reference a data list");let l=Km(e.key);if(!l)return t.drop("repeat needs a key field name");if(!Array.isArray(e.template)||!e.template.length)return t.drop("repeat needs a template list");if(e.empty!==void 0&&!Array.isArray(e.empty))return t.drop("repeat empty must be a list");i.length>gp&&t.drop(`repeat keeps the first ${gp} items`);let s=i.slice(0,gp);if(s.length&&!HR({key:l},s))return t.drop(`repeat needs a unique "${l}" on every item`);let u={...n,depth:n.depth+1,inRepeat:!0};return{kind:"repeat",id:r,items:a,key:l,template:Vl(e.template,t.at("template"),u),empty:Array.isArray(e.empty)?Vl(e.empty,t.at("empty"),u):[]}}function vT(e,t){let n=t.items.get,r=e.data[n.slice(5)];return Array.isArray(r)?r.slice(0,gp):[]}function zR(e,t,n){if(!nn(e.spec))return t.drop("block needs a spec object");let r=e.spec.type;if(r==="include"||r==="widget")return t.drop(`widget can't embed ${r}`);if(!pR.includes(r))return t.drop("widget can embed stat, bar, chart, table or source");let a=r,o=_R(e.bindings,a,e.spec,t.at("bindings"));if(o===null)return null;let i=kT(e.spec);for(let l of Object.keys(o))qm(i,l.split("/").slice(1),LR(a));return Pm(a,i)?{kind:"block",id:n,spec:e.spec,bindings:o}:t.drop(`embedded ${a} doesn't read`)}function _R(e,t,n,r){if(e===void 0)return{};if(!nn(e))return r.drop("bindings must be an object of pointer \u2192 expression");let a={};for(let[o,i]of Object.entries(e)){let l=DR(o,t);if(!l){r.drop(`binding "${o}" is not allowed on ${t}`);continue}let s=Ci(i);if(s===$o){r.drop(`binding "${o}" is not a valid expression`);continue}if(s===void 0){r.drop(`binding "${o}" needs an expression`);continue}if(!l.exists(n)){r.drop(`binding "${o}" points outside the ${t}`);continue}a[o]=s}return a}function LR(e){return e==="bar"||e==="stat"||e==="chart"?0:" "}function DR(e,t){if(t==="stat")return e==="/value"?{exists:()=>!0}:null;if(t==="bar")return e==="/value"||e==="/max"?{exists:()=>!0}:null;if(t==="chart"){let n=/^\/series\/(\d+)\/data\/(\d+)$/.exec(e);if(!n)return null;let r=Number(n[1]),a=Number(n[2]);return{exists:o=>{let i=o.series;if(!Array.isArray(i)||!nn(i[r]))return!1;let l=i[r].data;return Array.isArray(l)&&a<l.length}}}if(t==="table"){let n=/^\/rows\/(\d+)\/(\d+|[A-Za-z0-9_-]+)$/.exec(e);if(!n)return null;let r=Number(n[1]),a=n[2];return{exists:o=>{let i=o.rows;if(!Array.isArray(i))return!1;let l=i[r];return Array.isArray(l)?Number(a)<l.length:nn(l)}}}return null}function Ci(e){if(e!==void 0)return dp(e)===null?e:$o}function Zm(e){let t=typeof e=="string"?e.trim():"",n=t.startsWith("state.")?t.slice(6):t;return xp.test(n)&&!Vm.has(n)?n:void 0}function Qm(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}function wT(e,t,n,r){let a=kT(e),o=[];for(let[i,l]of Object.entries(t)){let s=Ai(l,n,r),u=i.split("/").slice(1);if(s.error){o.push(`${i}: ${s.error}`),u[0]!=="max"&&qm(a,u,null);continue}let c=qm(a,u,s.value);c&&o.push(`${i}: ${c}`)}return{spec:a,errors:o}}function qm(e,t,n){let r=t[0];if(r==="value"||r==="max")return n===null?r!=="value"?"max needs a number":(e[r]=null,null):typeof n!="number"||!isFinite(n)?"not a finite number":r==="max"&&n<=0?"max must be above zero":(e[r]=n,null);if(r==="series"&&t.length===4){if(n!==null&&(typeof n!="number"||!isFinite(n)))return"a chart point must be a number or null";let a=e.series;if(!Array.isArray(a))return"the chart has no series";let o=a[Number(t[1])];return!nn(o)||!Array.isArray(o.data)?"the chart point is outside the series":(o.data[Number(t[3])]=n,null)}if(r==="rows"&&t.length===3){if(!(n===null||typeof n=="string"||typeof n=="number"||typeof n=="boolean"))return"not a table cell";let o=e.rows;if(!Array.isArray(o))return"the table has no rows";let i=o[Number(t[1])];if(Array.isArray(i))return i[Number(t[2])]=n,null;if(nn(i)){let l=nn(i.cells)?i.cells:i;return l[t[2]]=n,null}return"the table row is outside the table"}return"not an allowed binding target"}function kT(e){return JSON.parse(JSON.stringify(e))}function Pm(e,t){let n=new zl;switch(e){case"stat":return hp(t,n);case"bar":return Md(t,n);case"chart":return fp(t,n);case"table":return mp(t,n);case"source":return bp(t,n)}}function Wm(e,t){if(!nn(t))return null;let n=t[e.key];return typeof n=="string"&&n?n:typeof n=="number"&&isFinite(n)?String(n):null}function HR(e,t){let n=new Set;for(let r of t){let a=Wm(e,r);if(a===null||n.has(a))return!1;n.add(a)}return!0}function Au(e,t){let n=e.min+Math.round((t-e.min)/e.step)*e.step;return Math.min(e.max,Math.max(e.min,n))}function Jm(e){return Object.fromEntries(Object.entries(e).map(([t,n])=>[t,n.type==="number"?Au(n,n.initial):n.initial]))}var q=S(N(),1);function ST({block:e}){return(0,q.jsx)($R,{block:e},e.id)}function $R({block:e}){let{fill:t}=(0,vr.useContext)(ue),{externalResources:n,chatActions:r}=(0,vr.useContext)(V),a=`hb-widget-${(0,vr.useId)().replace(/[^A-Za-z0-9_-]/g,"")}`,[o,i]=(0,vr.useState)(()=>Jm(e.state)),l=(0,vr.useMemo)(()=>aT(e.computed,{data:e.data,state:o}),[e,o]),s=c=>Object.hasOwn(e.computed,c)?{value:l.values[c],error:l.errors[c]??null}:void 0,u={block:e,externalResources:n,chatActions:r,values:o,computed:l.values,uid:a,resolve:s,set:(c,p)=>i(d=>({...d,[c]:p})),reset:()=>i(Jm(e.state)),fill:t};return(0,q.jsx)("div",{className:"hb-widget",role:"group","aria-label":e.title,children:Kl(e.view,u,null,[])})}function Kl(e,t,n,r){return e.map(a=>(0,q.jsx)(vr.Fragment,{children:UR(a,t,n,r)},`${r.join("/")}/${a.id}`))}function UR(e,t,n,r){let a={data:t.block.data,state:t.values,computed:t.computed,item:n},o=l=>Ai(l??null,a,t.resolve),i=[...r,e.id];switch(e.kind){case"stack":case"row":case"surface":return(0,q.jsx)("div",{className:`hb-widget-${e.kind} hb-widget-gap-${e.gap??"md"}`,children:Kl(e.children,t,n,i)});case"grid":return(0,q.jsx)("div",{className:`hb-widget-grid hb-widget-grid-${e.columns} hb-widget-gap-${e.gap??"md"}`,children:Kl(e.children,t,n,i)});case"text":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,q.jsxs)("div",{className:`hb-widget-text hb-widget-tone-${e.tone??"plain"}`,children:[(0,q.jsx)(Q,{text:yp(l.value)}),l.error&&(0,q.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"number":{let l=o(e.expr);return(0,q.jsxs)("div",{className:`hb-widget-figure hb-widget-tone-${e.tone??"plain"}`,children:[e.label&&(0,q.jsx)("div",{className:"hb-widget-figure-label",children:e.label}),(0,q.jsx)("div",{className:"hb-widget-figure-value",children:l.error?"unavailable":typeof l.value=="number"?_r(l.value,e.unit):yp(l.value)}),l.error&&(0,q.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"badge":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,q.jsxs)("div",{className:"hb-widget-badge",children:[(0,q.jsx)("span",{className:`hb-chip ${XR(e.tone)}`,children:yp(l.value)}),l.error&&(0,q.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"divider":return(0,q.jsx)("div",{className:"hb-divider",role:"separator"});case"image":return t.externalResources?(0,q.jsx)("figure",{className:"hb-image",children:(0,q.jsx)("img",{src:e.url,alt:e.alt,loading:"lazy",referrerPolicy:"no-referrer"})}):(0,q.jsxs)("div",{className:"hb-widget-note",role:"note",children:[e.alt," (image unavailable)"]});case"link":return(0,q.jsx)(Cd,{type:"link",text:e.text,url:e.url});case"input":return jR(e.state,e.control,e.label,t,i);case"button":return(0,q.jsx)("div",{className:"hb-widget-button",children:(0,q.jsx)("button",{type:"button",className:"hb-pill",disabled:e.action.op==="fill"&&!t.chatActions,onClick:()=>YR(e.action,t,n,a),children:e.label})});case"when":{let l=o(e.test),s=l.value===!0?e.then:l.value===!1?e.else:[];return(0,q.jsxs)(q.Fragment,{children:[Kl(s,t,n,i),l.error&&(0,q.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"repeat":{let l=vT(t.block,e);return l.length?(0,q.jsx)("div",{className:"hb-widget-repeat",children:l.map((s,u)=>{let c=Wm(e,s)??String(u),p=s!==null&&typeof s=="object"&&!Array.isArray(s)?s:null;return(0,q.jsx)(vr.Fragment,{children:Kl(e.template,t,p,[...i,c])},c)})}):(0,q.jsx)(q.Fragment,{children:Kl(e.empty,t,n,i)})}case"block":return(0,q.jsx)(qR,{spec:e.spec,bindings:e.bindings,scope:a,resolve:t.resolve})}}function jR(e,t,n,r,a){let o=r.block.state[e],i=`${r.uid}-${a.join("-")}`,l=r.values[e];if(!o)return null;if(t==="checkbox"&&o.type==="boolean")return(0,q.jsxs)("label",{className:"hb-widget-field hb-widget-check",htmlFor:i,children:[(0,q.jsx)("input",{id:i,type:"checkbox",checked:l===!0,onChange:s=>r.set(e,s.target.checked)}),(0,q.jsx)("span",{className:"hb-widget-label",children:n})]});if(o.type==="number"&&(t==="number"||t==="slider")){let s=Au(o,typeof l=="number"?l:o.initial);return(0,q.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,q.jsxs)("span",{className:"hb-widget-field-head",children:[(0,q.jsx)("span",{className:"hb-widget-label",children:n}),(0,q.jsx)("span",{className:"hb-widget-value",children:dt(s)})]}),(0,q.jsx)("input",{id:i,className:t==="slider"?"hb-range":"hb-input",type:t==="slider"?"range":"number",min:o.min,max:o.max,step:o.step,value:s,onChange:u=>{let c=Number(u.target.value);u.target.value!==""&&isFinite(c)&&r.set(e,Au(o,c))}})]})}return o.type==="string"&&t==="select"?(0,q.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,q.jsx)("span",{className:"hb-widget-label",children:n}),(0,q.jsx)("select",{id:i,className:"hb-input",value:typeof l=="string"?l:o.initial,onChange:s=>r.set(e,s.target.value),children:(o.options??[]).map(s=>(0,q.jsx)("option",{value:s,children:s},s))})]}):o.type==="string"?(0,q.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,q.jsx)("span",{className:"hb-widget-label",children:n}),(0,q.jsx)("input",{id:i,className:"hb-input",type:"text",maxLength:o.maxLength,value:typeof l=="string"?l:o.initial,onChange:s=>r.set(e,s.target.value.slice(0,o.maxLength))})]}):null}function IR(e,t){if(e.type==="number")return typeof t=="number"&&isFinite(t)?Au(e,t):null;if(e.type==="boolean")return typeof t=="boolean"?t:null;if(typeof t!="string")return null;let n=t.slice(0,e.maxLength);return e.options&&!e.options.includes(n)?null:n}function YR(e,t,n,r){if(e.op==="reset"){t.reset();return}if(e.op==="fill"){t.chatActions&&t.fill(GR(e,t));return}let a=t.block.state[e.state];if(!a)return;let o=Ai(e.value,{...r,item:n},t.resolve);if(o.error||o.value===null)return;let i=IR(a,o.value);i!==null&&t.set(e.state,i)}function GR(e,t){let n=e.fields.map(r=>`${t.block.state[r]?.label??r}: ${yp(t.values[r])}`);return n.length?`${e.message}

${n.join(`
`)}`:e.message}function yp(e){return typeof e=="number"?dt(e):typeof e=="string"?e:typeof e=="boolean"?e?"true":"false":"unknown"}function XR(e){return e==="good"?"hb-chip-good":e==="warn"?"hb-chip-warn":e==="bad"?"hb-widget-chip-bad":e==="info"?"hb-chip-soft":"hb-chip-plain"}function qR({spec:e,bindings:t,scope:n,resolve:r}){let{spec:a,errors:o}=wT(e,t,n,r),i=Pm(e.type,a);return(0,q.jsxs)(q.Fragment,{children:[i&&VR(i),o.map(l=>(0,q.jsx)("div",{className:"hb-widget-note",role:"note",children:l},l))]})}function VR(e){switch(e.type){case"stat":return(0,q.jsx)(Yl,{item:e});case"bar":return(0,q.jsx)(Ed,{...e});case"chart":return(0,q.jsx)(jl,{spec:e.spec});case"table":return(0,q.jsx)(lp,{...e});case"source":return(0,q.jsx)(Gl,{...e})}}var KR={info:"info",note:"info",neutral:"info",tip:"tip",success:"tip",good:"tip",idea:"tip",warn:"warn",warning:"warn",caution:"warn",danger:"warn",alert:"warn",error:"warn"};function TT(e,t){let n=E([e.tone,e.variant],20)?.toLowerCase()??"info",r=KR[n]??"info",a=E([e.title],80),o=it([e.text,e.body,e.message,e.content],400);return!o&&a&&(o=a,a=void 0),o?_({type:"callout",tone:r,title:a,text:o}):t.drop("callout needs text")}var eg=S(j(),1);var G=S(N(),1),FR={active:"good",done:"good",parked:"warn",archived:"neutral"},ZR={good:"var(--hb-good)",warn:"var(--hb-warn)",bad:"var(--hb-warn)",neutral:"var(--hb-accent)"};function CT(e){return e===2||e==="auto"}function ET({items:e,columns:t,shelves:n}){let r=t===1?1:t===2?2:t===3?3:"auto";return n&&n.length?(0,G.jsx)("div",{className:"hb-cards-shelves",children:n.map((a,o)=>(0,G.jsx)(QR,{shelf:a,layout:r,path:`shelves.${o}.items`},o))}):(0,G.jsx)(MT,{cards:e??[],layout:r,path:"items"})}function MT({cards:e,layout:t,path:n}){let r=CT(t)&&e.some(o=>o.span===2),a=(0,G.jsx)("div",{className:r?`hb-cards hb-cards-${t} hb-cards-hero`:`hb-cards hb-cards-${t}`,children:e.map((o,i)=>(0,G.jsx)(PR,{card:o,layout:t,id:`${n}.${i}`},i))});return t===3||r?(0,G.jsx)("div",{className:"hb-cards-frame",children:a}):a}function QR({shelf:e,layout:t,path:n}){return(0,G.jsxs)("section",{className:"hb-card-shelf","aria-label":e.label,children:[(0,G.jsx)("h4",{className:"hb-card-shelf-label",children:e.label}),(0,G.jsx)(MT,{cards:e.items,layout:t,path:n})]})}function PR({card:e,layout:t,id:n}){let{send:r}=(0,eg.useContext)(ue),{chatActions:a,externalResources:o}=(0,eg.useContext)(V),i=Xe({info:e.info,title:e.infoTitle??e.title,id:n}),l=i.has?h=>{h.target.closest("a, button")||i.open()}:void 0,s=e.ring||e.metrics&&e.metrics.length,u=e.action,c=e.secondary,d=["hb-card",e.span===2&&CT(t)?"hb-card-wide":"",i.has?"hb-card-open":""].filter(Boolean).join(" "),f=(0,G.jsxs)("article",{className:d,"aria-label":iB(e),onClick:l,children:[(0,G.jsxs)("header",{className:"hb-card-head",children:[(0,G.jsx)("div",{className:"hb-card-titles",children:(0,G.jsx)("h3",{className:"hb-card-title",children:e.title})}),e.status&&(0,G.jsx)("span",{className:`hb-card-chip hb-tone-${FR[e.status]??"neutral"}`,children:e.status}),e.tags&&e.tags.length>0&&(0,G.jsx)("ul",{className:"hb-card-tags","aria-label":"tags",children:e.tags.map((h,x)=>(0,G.jsx)("li",{className:"hb-card-tag",children:h},x))}),i.mark]}),s&&(0,G.jsxs)("div",{className:"hb-card-band",children:[e.ring&&(0,G.jsx)(nB,{ring:e.ring}),e.metrics&&e.metrics.length>0&&(0,G.jsx)("dl",{className:"hb-card-metrics",children:e.metrics.map((h,x)=>(0,G.jsxs)("div",{className:"hb-card-metric",children:[(0,G.jsx)("dt",{children:h.label}),(0,G.jsxs)("dd",{className:ng(h.value)?"hb-tone-neutral":`hb-tone-${h.tone??"neutral"}`,children:[(0,G.jsx)("span",{className:"hb-card-value",children:h.value}),h.trend&&h.trend.length>1&&(0,G.jsx)(aB,{values:h.trend})]})]},x))})]}),(0,G.jsx)(WR,{card:e}),(0,G.jsx)(eB,{card:e}),(e.freshness||e.stale||u||c)&&(0,G.jsxs)("footer",{className:"hb-card-foot",children:[(0,G.jsx)("span",{className:e.stale?"hb-card-fresh hb-card-fresh-dim":"hb-card-fresh",children:e.freshness??""}),e.stale&&(0,G.jsx)("span",{className:"hb-card-stale",children:"stale"}),(u||c)&&(0,G.jsxs)("span",{className:"hb-card-acts",children:[u&&(u.run?(0,G.jsx)("button",{type:"button",className:"hb-card-action",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>r(u.run):void 0,children:u.label}):u.url?o?(0,G.jsx)("a",{className:"hb-card-action",href:u.url,target:"_blank",rel:"noreferrer",children:u.label}):(0,G.jsx)("button",{type:"button",className:"hb-card-action",disabled:!0,title:"External links unavailable here.",children:u.label}):null),c&&(c.run?(0,G.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>r(c.run):void 0,children:c.label}):c.url?o?(0,G.jsx)("a",{className:"hb-card-secondary",href:c.url,target:"_blank",rel:"noreferrer",children:c.label}):(0,G.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!0,title:"External links unavailable here.",children:c.label}):null)]})]})]});return i.has?(0,G.jsxs)(G.Fragment,{children:[f,(0,G.jsx)(mr,{peek:i.peek})]}):f}function WR({card:e}){let n=[["owner",e.owner],["milestone",e.milestone],["trend",e.trend],["budget",e.budget],["ARR",e.arr]].filter(([,r])=>r);return n.length?(0,G.jsx)("dl",{className:"hb-card-facts",children:n.map(([r,a])=>(0,G.jsxs)("div",{children:[(0,G.jsx)("dt",{children:r}),(0,G.jsx)("dd",{className:r==="trend"?JR(a):void 0,children:a})]},r))}):null}function JR(e){let t=e.trim(),n=t.startsWith("-")||/down|▼|↓/i.test(t),r=t.startsWith("+")||/up|▲|↑/i.test(t);return`hb-tone-${n?"bad":r?"good":"neutral"}`}function eB({card:e}){return e.needs?.text?(0,G.jsxs)("p",{className:`hb-card-needs hb-tone-${e.needs.tone??"warn"}`,children:[(0,G.jsx)("span",{className:"hb-card-dot"}),e.needs.text]}):oB(e)?(0,G.jsxs)("p",{className:"hb-card-needs hb-tone-neutral",children:[(0,G.jsx)("span",{className:"hb-card-dot"}),"unknown"]}):null}var tB={sm:52,md:64};function nB({ring:e}){let n=2*Math.PI*16,r=n/4*.9,a=e.label??(e.at!==void 0?e.stages[e.at]:"unknown"),o=ZR[e.tone??"neutral"]??"var(--hb-accent)",i=e.size==="sm",l=tB[i?"sm":"md"];return(0,G.jsxs)("div",{className:i?"hb-card-ring-wrap hb-card-ring-wrap-sm":"hb-card-ring-wrap",children:[(0,G.jsxs)("svg",{className:i?"hb-card-ring hb-card-ring-sm":"hb-card-ring",viewBox:"0 0 40 40",width:l,height:l,role:"img","aria-label":AT(e),children:[(0,G.jsx)("title",{children:AT(e)}),e.stages.map((s,u)=>{let c=e.at===u;return(0,G.jsx)("circle",{cx:"20",cy:"20",r:16,fill:"none",stroke:c?o:"var(--hb-line-strong, var(--hb-line))",strokeOpacity:c?1:.55,strokeWidth:c?4.6:3,strokeLinecap:"round",strokeDasharray:`${r} ${n-r}`,transform:`rotate(${u*90-90} 20 20)`},u)})]}),(0,G.jsx)("span",{className:"hb-card-ring-caption",title:a,children:a})]})}var RT=64,tg=20;function rB(e){let t=Math.min(...e),n=Math.max(...e),r=1.5,a=tg-2*r,o=l=>n===t?tg/2:r+(1-(l-t)/(n-t))*a,i=l=>l/(e.length-1)*RT;return e.map((l,s)=>`${s?"L":"M"}${NT(i(s))} ${NT(o(l))}`).join("")}function NT(e){return Math.round(e*10)/10}function aB({values:e}){return(0,G.jsx)("svg",{className:"hb-card-spark",viewBox:`0 0 ${RT} ${tg}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,G.jsx)("path",{d:rB(e)})})}function ng(e){return e.trim().toLowerCase()==="unknown"}function oB(e){let t=(e.metrics??[]).some(r=>ng(r.value)),n=e.ring?.label?ng(e.ring.label):!1;return t||n}function AT(e){let t=`Lifecycle ${e.stages.join(" to ")}`,n=e.at!==void 0?`, now ${e.stages[e.at]}`:"",r=e.label?`, health ${e.label}`:"";return`${t}${n}${r}`}function iB(e){let t=e.status?`, ${e.status}`:"",n=e.needs?.text?`, needs you: ${e.needs.text}`:"",r=e.tags&&e.tags.length?`, ${e.tags.join(", ")}`:"",a=e.stale?", stale":"";return`${e.title}${t}${n}${r}${a}`}var lB=14,sB=3,uB=3,cB=24,dB=["active","parked","done","archived"],pB=["good","warn","bad","neutral"],fB=2,hB=60;function rg(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return pB.includes(t)?t:void 0}function bB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return dB.includes(t)?t:void 0}function mB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="sm"?"sm":t==="md"?"md":void 0}function OT(e,t,n,r){let a=te([e.items,e.cards]),o=a?zT(a,t.at("items"),n,r):[],i=o.length?o:void 0,l=!i&&Array.isArray(e.shelves)?gB(e.shelves,t.at("shelves"),n,r):void 0;if(!i&&!l)return t.drop("cards needs items or shelves");let s=e.columns===1?1:e.columns===2?2:e.columns===3?3:void 0;return _({type:"cards",columns:s,items:i,shelves:l})}function zT(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=xB(o);if(!l){t.at(i).drop("card has no title");return}if([l.action,l.secondary].find(u=>u?.run&&ze(u.run))){t.at(i).drop(fn);return}a.push({...l,...qe(o,t.at(i),n,r)})}),a.length?$(a,lB,t,"cards"):[]}function gB(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=o&&typeof o=="object"?L(o.label,60):void 0;if(!l){t.at(i).drop("shelf has no label");return}let s=Array.isArray(o.items)?zT(o.items,t.at(i).at("items"),n,r):[];if(!s.length){t.at(i).drop("shelf has no card with a title");return}a.push({label:l,items:s})}),a.length?a:void 0}function xB(e){if(!e||typeof e!="object")return null;let t=L(e.title,80);return t?_({title:t,id:L(e.id,40),status:bB(e.status),span:e.span===1||e.span===2?e.span:void 0,ring:vB(e.ring),metrics:wB(e.metrics),needs:TB(e.needs),freshness:L(e.freshness,60),stale:typeof e.stale=="boolean"?e.stale:void 0,tags:SB(e.tags),action:BT(e.action),secondary:BT(e.secondary),owner:L(e.owner,40),milestone:L(e.milestone,60),trend:L(e.trend,20),budget:L(e.budget,40),arr:L(e.arr,40)}):null}function yB(e){return typeof e=="string"&&e.trim()!==""?e.trim():void 0}function vB(e){if(!e||typeof e!="object"||!Array.isArray(e.stages))return;let t=e.stages.filter(a=>typeof a=="string"&&a.trim()!=="").map(a=>a.trim()).slice(0,4);if(t.length!==4)return;let n=Number.isInteger(e.at)&&e.at>=0&&e.at<=3?e.at:void 0,r=mB(e.size);return _({stages:t,at:n,label:yB(e.label),tone:rg(e.tone),size:r})}function wB(e){if(!Array.isArray(e))return;let t=[];for(let n of e){if(!n||typeof n!="object")continue;let r=L(n.label,60),a=L(n.value,60)??(D(n.value)!==null?String(n.value):void 0);if(!(!r||a===void 0)&&(t.push(_({label:r,value:a,tone:rg(n.tone),trend:kB(n.trend)})),t.length>=sB))break}return t.length?t:void 0}function kB(e){if(!Array.isArray(e))return;let t=e.map(D).filter(n=>n!==null);return t.length>=fB?t.slice(-hB):void 0}function SB(e){if(!Array.isArray(e))return;let t=[];for(let n of e){let r=L(n,cB);if(r&&t.push(r),t.length>=uB)break}return t.length?t:void 0}function TB(e){if(!e||typeof e!="object")return;let t=L(e.text,160);return t?_({text:t,tone:rg(e.tone)}):void 0}function BT(e){if(!e||typeof e!="object")return;let t=L(e.label,60);if(t)return _({label:t,run:L(e.run,300),url:sk(e.url)})}var ag=S(j(),1);var lt=S(N(),1),NB={todo:"\u25CB",doing:"\u25D0",blocked:"\u2715",done:"\u25CF"},AB={todo:"neutral",doing:"good",blocked:"bad",done:"good"},CB={low:"neutral",med:"warn",high:"bad"};function _T({items:e,title:t}){let{send:n}=(0,ag.useContext)(ue),{chatActions:r}=(0,ag.useContext)(V);return(0,lt.jsxs)("figure",{className:"hb-tasks",children:[t&&(0,lt.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,lt.jsx)("ul",{className:"hb-task-list",children:e.map((a,o)=>(0,lt.jsx)(EB,{task:a,id:`items.${o}`,onRun:r&&a.run?()=>n(a.run):void 0},o))})]})}function EB({task:e,id:t,onRun:n}){let r=Xe({info:e.info,title:e.infoTitle??e.title,meta:[e.owner,e.due].filter(Boolean).join(" \xB7 ")||void 0,id:t}),a=e.status??"todo",o=(0,lt.jsxs)(lt.Fragment,{children:[(0,lt.jsx)("span",{className:`hb-task-box hb-tone-${AB[a]}`,"aria-hidden":"true",children:NB[a]}),(0,lt.jsxs)("span",{className:"hb-task-text",children:[(0,lt.jsx)("span",{className:`hb-task-title${a==="done"?" hb-task-done":""}`,children:e.title}),(e.owner||e.due||e.priority)&&(0,lt.jsxs)("span",{className:"hb-task-meta",children:[e.owner&&(0,lt.jsx)("span",{className:"hb-task-owner",children:e.owner}),e.due&&(0,lt.jsx)("span",{className:"hb-task-due",children:e.due}),e.priority&&(0,lt.jsx)("span",{className:`hb-task-prio hb-tone-${CB[e.priority]}`,children:e.priority})]}),e.note&&(0,lt.jsx)("span",{className:"hb-task-note",children:e.note})]})]}),i=`${e.title}, ${a}${e.owner?`, ${e.owner}`:""}`,l=e.run?(0,lt.jsx)("button",{type:"button",className:"hb-task-hit",disabled:!n,title:n?void 0:"No chat here.",onClick:n,children:o}):r.has?(0,lt.jsx)("div",{className:"hb-task-hit hb-task-static hb-task-open",onClick:r.open,children:o}):(0,lt.jsx)("div",{className:"hb-task-hit hb-task-static",children:o});return(0,lt.jsxs)("li",{className:r.has?"hb-task hb-task-has":"hb-task","aria-label":i,children:[l,r.mark,r.peek]})}var MB=40,RB=["todo","doing","blocked","done"],BB=["low","med","high"];function OB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return RB.includes(t)?t:void 0}function zB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return BB.includes(t)?t:void 0}function LT(e,t,n,r){let a=Array.isArray(e.items)?e.items:void 0;if(!a)return t.drop("tasks needs items");let o=[];return a.forEach((i,l)=>{let s=i&&typeof i=="object"?L(i.title,140):void 0;if(!s){t.at("items").at(l).drop("task needs a title");return}if(ze(i.run)){t.at("items").at(l).drop(fn);return}o.push(_({title:s,owner:L(i.owner,40),due:L(i.due,40),status:OB(i.status),priority:zB(i.priority),note:L(i.note,200),run:L(i.run,300),...qe(i,t.at("items").at(l),n,r)}))}),o.length?_({type:"tasks",title:L(e.title,80),items:$(o,MB,t,"tasks")}):t.drop("tasks has no titled task")}var DT=S(j(),1);var Ia=S(N(),1);function HT({title:e,body:t,sources:n,model:r}){let{externalResources:a}=(0,DT.useContext)(V);return(0,Ia.jsxs)("figure",{className:"hb-result",children:[e&&(0,Ia.jsx)("figcaption",{className:"hb-result-title",children:e}),(0,Ia.jsx)("p",{className:"hb-result-body",children:t}),n&&n.length>0&&(0,Ia.jsx)("ul",{className:"hb-result-sources",children:n.map((o,i)=>(0,Ia.jsx)("li",{children:a&&o.url?(0,Ia.jsx)("a",{href:o.url,target:"_blank",rel:"noreferrer",children:o.label}):o.label},i))}),r&&(0,Ia.jsxs)("div",{className:"hb-result-model",children:["by ",r]})]})}var _B=6;function $T(e,t){let n=L(e.body,2e3);if(!n)return t.drop("result needs body text");let r=Array.isArray(e.sources)?e.sources.map(a=>{let o=a&&typeof a=="object"?L(a.label,80):void 0;return o?_({label:o,url:ke(a.url)}):null}).filter(Boolean).slice(0,_B):[];return _({type:"result",title:L(e.title,80),body:n,sources:r.length?r:void 0,model:L(e.model,60)})}var og=S(j(),1);var $r=S(N(),1);function UT({items:e,title:t}){let{send:n}=(0,og.useContext)(ue),{chatActions:r}=(0,og.useContext)(V);return(0,$r.jsxs)("figure",{className:"hb-suggestions",children:[t&&(0,$r.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,$r.jsx)("ul",{className:"hb-sug-list",children:e.map((a,o)=>(0,$r.jsxs)("li",{className:"hb-sug",children:[(0,$r.jsx)("span",{className:"hb-sug-text",children:a.text}),a.reason&&(0,$r.jsx)("span",{className:"hb-sug-reason",children:a.reason}),(a.accept||a.skip)&&(0,$r.jsxs)("span",{className:"hb-sug-actions",children:[a.accept&&(0,$r.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-accept",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>n(a.accept):void 0,children:"Accept"}),a.skip&&(0,$r.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-skip",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>n(a.skip):void 0,children:"Skip"})]})]},o))})]})}var LB=20;function jT(e,t){let n=Array.isArray(e.items)?e.items:void 0;if(!n)return t.drop("suggestions needs items");let r=[];return n.forEach((a,o)=>{if(!a||typeof a!="object"){t.at("items").at(o).drop("suggestion needs text");return}let i=L(a.text,200);if(!i){t.at("items").at(o).drop("suggestion needs text");return}if(ze(a.accept)||ze(a.skip)){t.at("items").at(o).drop(fn);return}r.push(_({text:i,reason:L(a.reason,200),accept:L(a.accept,300),skip:L(a.skip,300)}))}),r.length?_({type:"suggestions",title:L(e.title,80),items:$(r,LB,t,"suggestions")}):t.drop("suggestions has no suggestion with text")}var IT=S(j(),1);var xe=S(N(),1),YT={pending:void 0,active:"In progress",blocked:"Blocked",skipped:"Skipped"};function ig(e,t){let n=t?"done":e.state?YT[e.state]?.toLowerCase()??e.state:"not started",r=e.sourceIds?.length?`, sources ${e.sourceIds.join(", ")}`:"";return`${e.text}, ${n}${r}`}function GT({title:e,numbered:t,items:n,ticked:r,path:a,density:o}){let[i,l]=jB(a,r,n.length),s=(0,IT.useId)(),u=i.length,c=u===n.length,p=n.filter((g,b)=>!i.includes(b)),d=p.filter(g=>g.state==="blocked").length,f=p.filter(g=>g.state==="skipped").length,h=n.some(g=>g.state)?$B(n,i):-1,x=o==="compact"&&!n.some(g=>g.info?.length);function v(g,b){let m=i.includes(b),y=m?void 0:g.state,w=y?YT[y]:void 0,k=`${s}-label-${b}`,T=w?`${s}-state-${b}`:void 0,O=g.owner?`${s}-owner-${b}`:void 0,M=g.note?`${s}-note-${b}`:void 0,B=g.sourceIds?.length?`${s}-source-${b}`:void 0,U=[T,O,M,B].filter(Boolean).join(" ")||void 0,H=["hb-check",m?"hb-check-on":y?`hb-check-${y}`:"",h===b?"hb-check-pointer":""];return(0,xe.jsx)(DB,{item:g,id:`items.${b}`,children:(0,xe.jsxs)("button",{type:"button",role:"checkbox","aria-checked":m,"aria-current":h===b?"step":void 0,"aria-labelledby":k,"aria-describedby":U,onClick:()=>l(b),className:H.join(" ").trim(),children:[(0,xe.jsx)("span",{className:"hb-check-mark",children:m?(0,xe.jsx)(he,{name:"check",size:13,stroke:3}):t?b+1:null}),(0,xe.jsxs)("span",{className:"hb-check-text",children:[(0,xe.jsxs)("span",{className:"hb-check-line",children:[(0,xe.jsx)("span",{className:"hb-check-label",id:k,children:(0,xe.jsx)(Q,{text:g.text})}),w&&(0,xe.jsx)("span",{className:"hb-check-state",id:T,children:w}),g.owner&&(0,xe.jsx)("span",{className:"hb-check-owner",id:O,children:g.owner})]}),g.note&&(0,xe.jsx)("span",{className:"hb-check-note",id:M,children:g.note}),g.sourceIds?.length&&(0,xe.jsxs)("span",{className:"hb-check-source",id:B,children:["sources ",g.sourceIds.join(", ")]})]})]})},b)}return(0,xe.jsxs)("div",{className:"hb-card hb-checklist",children:[(0,xe.jsxs)("div",{className:"hb-checklist-head",children:[e&&(0,xe.jsx)("span",{className:"hb-card-title",children:(0,xe.jsx)(Q,{text:e})}),(0,xe.jsx)("span",{className:c?"hb-checklist-count hb-checklist-count-done":"hb-checklist-count","aria-live":"polite",children:HB(u,n.length,d,f)})]}),(0,xe.jsx)("div",{className:"hb-checklist-track","aria-hidden":"true",children:(0,xe.jsx)("span",{className:"hb-checklist-fill",style:{transform:`scaleX(${u/(n.length||1)})`}})}),x&&(0,xe.jsx)("div",{className:"hb-checklist-compact",role:"group","aria-label":e??"Phases",children:n.map((g,b)=>{let m=i.includes(b),y=m?void 0:g.state,w=["hb-check-seg",m?"hb-check-on":y?`hb-check-${y}`:"",h===b?"hb-check-pointer":""];return(0,xe.jsx)("button",{type:"button",role:"checkbox","aria-checked":m,"aria-current":h===b?"step":void 0,"aria-label":ig(g,m),title:ig(g,m),onClick:()=>l(b),className:w.join(" ").trim(),children:(0,xe.jsx)("span",{className:"hb-sr",children:ig(g,m)})},b)})}),!x&&UB(n).map((g,b)=>g.label?(0,xe.jsxs)("div",{className:"hb-checklist-group",role:"group","aria-labelledby":`${s}-group-${b}`,children:[(0,xe.jsx)("div",{className:"hb-checklist-group-label",id:`${s}-group-${b}`,children:(0,xe.jsx)(Q,{text:g.label})}),g.rows.map(({item:m,index:y})=>v(m,y))]},b):(0,xe.jsx)("div",{className:"hb-checklist-plain",children:g.rows.map(({item:m,index:y})=>v(m,y))},b))]})}function DB({item:e,id:t,children:n}){let r=Xe({info:e.info,title:e.infoTitle??e.text,id:t});return(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)("div",{className:r.has?"hb-checklist-row hb-checklist-row-info":"hb-checklist-row",children:[n,r.mark]}),r.peek]})}function HB(e,t,n,r){let a=e===t?"All done":`${e} of ${t} done`,o=[n?`${n} blocked`:"",r?`${r} skipped`:""].filter(Boolean);return o.length?`${a}, ${o.join(", ")}`:a}function $B(e,t){let n=a=>!t.includes(a),r=e.findIndex((a,o)=>a.state==="active"&&n(o));return r>=0?r:e.findIndex((a,o)=>a.state==="pending"&&n(o))}function UB(e){let t=[];return e.forEach((n,r)=>{let a=t[t.length-1],o={item:n,index:r};n.group?a?.label===n.group?a.rows.push(o):t.push({label:n.group,rows:[o]}):a&&!a.label?a.rows.push(o):t.push({rows:[o]})}),t}function jB(e,t,n){let[r,a]=sr({path:e,door:"always",standaloneDurable:!0,initial:()=>t,revive:o=>Dk(o,n),stored:o=>o});return[r,o=>a(Lk(r,o))]}var IB="item state is pending, active, done, blocked or skipped",YB={pending:"pending",todo:"pending","to do":"pending",active:"active","in progress":"active",doing:"active",done:"done",complete:"done",completed:"done",blocked:"blocked",skipped:"skipped"},GB=40;function qT(e,t,n,r){let a=XB(e,t,n,r);if(!a.length)return t.drop("checklist has no item with text");let o=$(a,GB,t,"items"),i=[],l=[];o.forEach((p,d)=>{i.push(_({text:p.text,group:p.group,id:p.id,state:p.state,owner:p.owner,note:p.note,sourceIds:p.sourceIds,info:p.info,infoTitle:p.infoTitle})),p.done&&l.push(d)});let s=e.numbered===!0||e.ordered===!0,u=E([e.title,e.label],80),c=VB(e.density);return _({type:"checklist",title:u,numbered:s,items:i,ticked:l,path:t.path,density:c})}function XB(e,t,n,r){let a=[];return te([e.items,e.tasks,e.steps])?.forEach((l,s)=>{let u=XT(l,void 0,t.at("items").at(s),n,r);u?a.push(u):t.at("items").at(s).drop("item has no text")}),(te([e.groups,e.sections])??[]).forEach((l,s)=>{let u=E([l?.label,l?.title,l?.name],60);(te([l?.items,l?.tasks])??[]).forEach((p,d)=>{let f=XT(p,u,t.at("groups").at(s).at("items").at(d),n,r);f?a.push(f):t.at("groups").at(s).at("items").at(d).drop("item has no text")})}),a}function XT(e,t,n,r,a){if(typeof e=="string"){let u=E([e],160);return u?{text:u,group:t,done:!1}:null}if(!e||typeof e!="object")return null;let o=E([e.text,e.title,e.label,e.name],160);if(!o)return null;let i=E([e.group,e.section,e.category],60)??t,l=typeof e.id=="string"&&e.id.trim()?e.id.trim().slice(0,40):void 0,s=KB(e.state,n);return{text:o,group:i,id:l,done:e.done===!0||e.checked===!0||s==="done",state:s==="done"?void 0:s,owner:E([e.owner],40),note:E([e.note],120),sourceIds:qB(e.sourceIds??e.sources,n),...qe(e,n,r,a)}}function qB(e,t){if(!Array.isArray(e))return;let n=e.map(r=>typeof r=="string"&&r.trim()?r.trim().slice(0,40):void 0).filter(r=>r!==void 0).slice(0,4);return e.length>4&&t.drop("item keeps 4 source ids"),n.length?n:void 0}function VB(e){return typeof e=="string"&&e.trim().toLowerCase()==="compact"?"compact":void 0}function KB(e,t){if(e!=null){if(typeof e=="string"){let n=YB[e.trim().toLowerCase()];if(n)return n}t.drop(IB)}}var Fl=S(j(),1);function VT(e){if(e<=4)return Math.max(1,e);let t=n=>e%n||n;return t(3)/3>t(4)/4?3:4}var ft=S(N(),1);function KT({title:e,cards:t}){let{externalResources:n}=(0,Fl.useContext)(V),[r,a]=(0,Fl.useState)(()=>t.map(()=>!1)),o=l=>a(s=>s.map((u,c)=>c===l?!u:u)),i=n&&t.some(l=>l.image);return(0,ft.jsxs)("div",{className:"hb-flip",children:[e&&(0,ft.jsx)("div",{className:"hb-card-title",children:e}),(0,ft.jsx)("div",{className:i?"hb-flip-grid hb-flip-tall":"hb-flip-grid",style:{"--hb-flip-cols":VT(t.length)},children:t.map((l,s)=>(0,ft.jsx)(FB,{card:l,place:`${s+1} of ${t.length}`,turned:r[s]===!0,onTurn:()=>o(s)},s))})]})}function FB({card:e,place:t,turned:n,onTurn:r}){let{externalResources:a}=(0,Fl.useContext)(V),[o,i]=(0,Fl.useState)(!1),l=a&&e.image&&!o?e.image:void 0,s=n?`${e.front}: ${e.back}`:`${e.front}, tap to see the answer`;return(0,ft.jsx)("button",{type:"button",className:"hb-flip-card",onClick:r,"aria-pressed":n,"aria-label":s,children:(0,ft.jsxs)("span",{className:n?"hb-flip-inner hb-flip-turned":"hb-flip-inner",children:[(0,ft.jsxs)("span",{className:"hb-flip-face hb-flip-front",children:[(0,ft.jsx)("span",{className:"hb-flip-label",children:t}),(0,ft.jsx)("span",{className:"hb-flip-question",children:(0,ft.jsx)(Q,{text:e.front})}),(0,ft.jsxs)("span",{className:"hb-flip-foot",children:[(0,ft.jsx)("span",{children:"Tap to turn"}),(0,ft.jsx)("span",{"aria-hidden":"true",children:"\u21BB"})]})]}),(0,ft.jsxs)("span",{className:"hb-flip-face hb-flip-back",children:[l&&(0,ft.jsx)("img",{src:l,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,ft.jsx)("span",{className:"hb-flip-label",children:"Answer"}),(0,ft.jsx)("span",{className:"hb-flip-answer",children:(0,ft.jsx)(Q,{text:e.back})})]})]})})}var ZB=140,QB=260;function FT(e,t){let n=Array.isArray(e.cards)?e.cards:[],r=[];return n.forEach((a,o)=>{let i=it([a?.front,a?.question],ZB),l=it([a?.back,a?.answer],QB);if(!i||!l){t.at("cards").at(o).drop("card needs a front and a back");return}r.push(_({front:i,back:l,image:ke(a.image)}))}),r.length?_({type:"flip",title:L(e.title,60),cards:$(r,12,t,"cards")}):t.drop("flip has no cards")}var yn=S(j(),1);function Zl(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function QT(e,t,n){let r=t.left>=e.right-1||e.left>=t.right-1,a=l=>({x:(l.left+l.right)/2,y:(l.top+l.bottom)/2});if(!n)return r?[{x:e.right,y:a(e).y},{x:t.left,y:a(e).y}]:[{x:a(e).x,y:e.bottom},{x:a(t).x,y:t.top}];if(r){let l={x:a(e).x,y:e.top},s={x:a(t).x,y:t.top};return ZT(l,{x:(l.x+s.x)/2,y:Math.min(e.top,t.top)-40},s)}let o={x:e.right,y:a(e).y},i={x:t.right,y:a(t).y};return ZT(o,{x:Math.max(e.right,t.right)+34,y:(o.y+i.y)/2},i)}function ZT(e,t,n,r=16){return Array.from({length:r+1},(a,o)=>{let i=o/r,l=1-i;return{x:l*l*e.x+2*l*i*t.x+i*i*n.x,y:l*l*e.y+2*l*i*t.y+i*i*n.y}})}function lg(e,t,n,r){let a=e.map(c=>c.holds??[]),o=c=>c===void 0?-1:e.findIndex(p=>p.id===c),i=sg(e,n),l=new Set,s=t.map(()=>0),u;for(let c of n.slice(0,r+1)){let p=o(c.node);p===0&&l.size&&(l=new Set,s=t.map(()=>0)),p>=0&&l.add(p);for(let[f,h]of Object.entries(c.holds??{})){let x=o(f);x>=0&&(a[x]=h)}let d=t.findIndex(f=>p>=f.from&&p<=f.to);if(d>=0){let f=t[d].count??1/0;s[d]=Math.min(f,Math.max(1,s[d])+(c.tick??0))}u=p>=0?p:void 0}return{holds:a,seen:i&&n.length?l:null,lit:u,layers:s}}function sg(e,t){return e.some(n=>n.holds)||t.some(n=>n.holds||n.send||n.tick)}var ie=S(N(),1),PB=88,WB=24,JB=16,eO=104,tO=420,nO=260,rO=3e3,aO=[];function oO(e,t,n,r=!1){return e*(r?eO:PB)+(e-1)*WB+t*JB<=n}function iO(e,t){let n=[];for(let r=0;r<e;r++){let a=t.find(o=>o.from===r);a?(n.push({start:r,end:a.to,group:a}),r=a.to):n.push({start:r,end:r})}return n}function WT({id:e,title:t,direction:n,nodes:r,groups:a=[]}){let o=(0,yn.useRef)(null),i=(0,yn.useRef)(null),l=(0,yn.useRef)([]),s=Wt(o),[u,c]=(0,yn.useState)(null),p=nk(e),d=p?.steps??aO,f=(0,yn.useMemo)(()=>lg(r,a,d,p?.at??0),[r,a,d,p?.at]),x=sO(p,r,a,f,i,l,o)??f,v=sg(r,d),g=x.holds.some(T=>T.length>0),b=(0,yn.useId)(),m=n==="down"||!oO(r.length,a.length,s,g),y=u===null?void 0:r[u],w=(T,O,M)=>(0,ie.jsxs)("li",{className:"hb-flow-step",children:[M&&(0,ie.jsx)(PT,{}),(0,ie.jsx)(uO,{node:T,chips:x.holds[O],lit:x.lit===O,idle:x.seen!==null&&!x.seen.has(O),open:u===O,panelId:b,boxRef:B=>{l.current[O]=B},onTap:()=>c(B=>B===O?null:O)})]},O);function k(T){T.key==="Escape"&&u!==null&&c(null)}return(0,ie.jsxs)("div",{className:"hb-card hb-flow",onKeyDown:k,children:[t&&(0,ie.jsx)("div",{className:"hb-card-title",children:t}),(0,ie.jsxs)("div",{ref:o,className:"hb-flow-box",children:[(0,ie.jsx)("ol",{className:`hb-flow-chain ${m?"hb-flow-down":"hb-flow-right"}`,children:iO(r.length,a).map(({start:T,end:O,group:M})=>M?(0,ie.jsxs)("li",{className:"hb-flow-step",style:{flexGrow:O-T+1},children:[T>0&&(0,ie.jsx)(PT,{}),(0,ie.jsxs)("div",{className:"hb-flow-group",children:[(0,ie.jsxs)("div",{className:"hb-flow-group-head",children:[(0,ie.jsx)("span",{className:"hb-flow-group-label",children:M.label}),M.count!==void 0&&(0,ie.jsx)(lO,{layer:x.layers[a.indexOf(M)],count:M.count})]}),(0,ie.jsx)("ol",{className:"hb-flow-chain",children:r.slice(T,O+1).map((B,U)=>w(B,T+U,U>0))})]})]},T):(0,ie.jsx)(yn.Fragment,{children:w(r[T],T,T>0)},T))}),v&&p&&(0,ie.jsx)("div",{ref:i,className:"hb-flow-packet","aria-hidden":"true"})]}),y?.note&&(0,ie.jsxs)("div",{id:b,className:"hb-flow-panel",role:"region","aria-label":y.label,children:[(0,ie.jsx)("div",{className:"hb-flow-panel-title",children:y.label}),(0,ie.jsx)("p",{className:"hb-flow-note",children:(0,ie.jsx)(Q,{text:y.note})})]})]})}function lO({layer:e,count:t}){return(0,ie.jsx)("span",{className:"hb-chip hb-chip-soft hb-flow-count",children:e?`layer ${e} of ${t}`:`\xD7 ${t}`})}function sO(e,t,n,r,a,o,i){let[l,s]=(0,yn.useState)(null);return(0,yn.useLayoutEffect)(()=>{let u=e&&e.from!==null&&e.at===e.from+1?e.steps[e.at]:void 0,c=a.current;if(!e||!u||!(u.send||u.tick)||!c||typeof c.animate!="function"||Zl()){s(null);return}let p=lg(t,n,e.steps,e.from),d=!0,f=null,h=v=>{let g=o.current[v],b=i.current?.getBoundingClientRect();if(!g||!b)return null;let m=g.getBoundingClientRect();return{left:m.left-b.left,top:m.top-b.top,right:m.right-b.left,bottom:m.bottom-b.top}},x=async(v,g,b)=>{let m=h(v),y=h(g);if(!m||!y)return d;let w=QT(m,y,g<=v);c.style.opacity="1",f=c.animate(w.map(k=>({transform:`translate(${k.x}px, ${k.y}px)`})),{duration:b,easing:"ease-in-out",fill:"forwards"});try{return await f.finished,d}catch{return!1}finally{c.style.opacity="0"}};return s(p),(async()=>{let v=u.tick?n.findIndex(g=>r.lit!==void 0&&r.lit>=g.from&&r.lit<=g.to):-1;if(v>=0){let{from:g,to:b}=n[v],m=Math.min(nO,rO/(2*u.tick));for(let y=1;y<=u.tick;y++){let w=p.layers.map((k,T)=>T===v?Math.min(n[v].count??1/0,Math.max(1,k)+y):k);if(!await x(b,g,m)||(s({...p,lit:g,layers:w}),!await x(g,b,m)))return;s({...p,lit:b,layers:w})}}u.send&&p.lit!==void 0&&r.lit!==void 0&&!await x(p.lit,r.lit,tO)||d&&s(null)})(),()=>{d=!1,f?.cancel()}},[e]),l}function uO({node:e,chips:t,lit:n,idle:r,open:a,panelId:o,boxRef:i,onTap:l}){let s=`hb-flow-node${n?" hb-flow-lit":""}${a?" hb-flow-open":""}${r?" hb-flow-idle":""}`,u=t.length>0&&(0,ie.jsx)(cO,{chips:t},JSON.stringify(t)),c=(0,ie.jsxs)(ie.Fragment,{children:[e.icon&&(0,ie.jsx)("span",{className:"hb-flow-icon",children:(0,ie.jsx)(he,{name:e.icon,size:14})}),(0,ie.jsx)("span",{className:"hb-flow-label",children:e.label})]});return e.note?(0,ie.jsxs)("button",{ref:i,type:"button",className:s,"aria-expanded":a,"aria-controls":a?o:void 0,"aria-current":n?"step":void 0,onClick:l,children:[c,(0,ie.jsx)("span",{className:"hb-flow-more","aria-hidden":"true",children:a?"\u2212":"+"}),u]}):(0,ie.jsxs)("div",{ref:i,className:s,"aria-current":n?"step":void 0,children:[c,u]})}function cO({chips:e}){return(0,ie.jsx)("span",{className:"hb-flow-holds",children:e.map((t,n)=>(0,ie.jsx)("span",{className:t.accent?"hb-flow-chip hb-flow-chip-accent":"hb-flow-chip",children:t.text},n))})}function PT(){return(0,ie.jsx)("span",{className:"hb-flow-arrow","aria-hidden":"true",children:(0,ie.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,ie.jsx)("path",{d:"M4 12h15M13 6l6 6-6 6"})})})}var dO=10,pO=3,fO=10,hO=16,bO="group needs a label and a run of node ids next to each other";function JT(e,t){let n=te([e.nodes,e.stages])??[],r=[],a=new Set;if(n.forEach((l,s)=>{let u=E([l?.label,l?.title,l?.name],40);if(!u){t.at("nodes").at(s).drop("node needs a label");return}let c=So(l.id);c!==void 0&&a.has(c)&&(c=void 0),c!==void 0&&a.add(c);let p=ug(l.holds,t.at("nodes").at(s).at("holds"));r.push(_({id:c,label:u,icon:ko(l.icon),note:E([l.note,l.text,l.description],280),holds:p}))}),r.length<2)return t.drop("flow needs at least 2 nodes");let o=$(r,dO,t,"nodes"),i=mO(e.groups,o,t);return _({type:"flow",id:So(e.id),title:L(e.title,80),direction:e.direction==="down"?"down":"right",nodes:o,groups:i.length?i:void 0})}function mO(e,t,n){if(!Array.isArray(e))return[];let r=[],a=new Set;return e.forEach((o,i)=>{let l=n.at("groups").at(i),s=L(o?.label,40),c=(Array.isArray(o?.nodes)?o.nodes:[]).map(x=>t.findIndex(v=>v.id!==void 0&&v.id===x)),p=c[0],d=c.length>0&&c.every((x,v)=>x>=0&&x===p+v);if(!s||!d){l.drop(bO);return}if(c.some(x=>a.has(x))){l.drop("groups can't share nodes");return}c.forEach(x=>a.add(x));let f=D(o.count),h=f!==null&&Number.isInteger(f)&&f>=2&&f<=100?f:void 0;o.count!==void 0&&h===void 0&&l.drop("count is a whole number from 2 to 100; left out"),r.push(_({label:s,from:p,to:c[c.length-1],count:h}))}),$(r,pO,n,"groups")}function ug(e,t){if(!Array.isArray(e))return;let n=[];for(let r of e){let a=na(r&&typeof r=="object"?r.text:r,hO);a!==void 0&&n.push(_({text:a,accent:r?.tone==="accent"?!0:void 0}))}return $(n,fO,t,"chips")}var _t=S(j(),1);var tN=S(j(),1),Cu=Object.freeze({status:null,record:null}),nN=()=>()=>{};function eN(e){return e==="pending"||e==="sent"||e==="unknown"}var vp=class{active=!1;entries=new Map;listeners=new Set;activate(){this.active=!0}dispose(){this.active=!1,this.entries.clear()}getSnapshot(t){return this.entries.get(t)?.snapshot??Cu}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});publish(t,n){this.entries.set(t,n);for(let r of[...this.listeners])if(this.listeners.has(r))try{r()}catch{}}begin(t){let n=this.getSnapshot(t);if(!this.active||n.record!==null||eN(n.status)||n.status==="drafted"||n.status==="blocked")return null;let r={};return this.publish(t,{snapshot:Object.freeze({status:"pending",record:null}),token:r}),r}finish(t,n,r,a,o){if(!this.active||this.entries.get(t)?.token!==n)return;let i={snapshot:Object.freeze({status:r,record:r==="sent"?a:null}),token:null};this.publish(t,i),r==="sent"&&this.active&&this.entries.get(t)===i&&o?.(a)}edit(t){let n=this.getSnapshot(t);return!this.active||n.record!==null||eN(n.status)?!1:(n.status!==null&&this.publish(t,{snapshot:Cu,token:null}),!0)}},wp=(0,tN.createContext)(null);var gO=12,xO=60,yO=100,cg=80,vO=80,wO=40,rN=20,kO=60,Eu=500,SO=["select","radio","checkbox","text","slider"],TO=/^[A-Za-z_][\w-]{0,39}$/,NO=["__proto__","constructor","prototype"],AO={select:"select",dropdown:"select",radio:"radio",choice:"radio",checkbox:"checkbox",checkboxes:"checkbox",multi:"checkbox",multiselect:"checkbox",text:"text",input:"text",textarea:"text",slider:"slider",range:"slider"};function oN(e,t){let n=te([e.fields,e.inputs,e.questions]);if(!n)return t.drop("form needs fields");let r=[];if(n.forEach((l,s)=>{let u=t.at("fields").at(s),c=MO(l,u);if(c){if(r.some(p=>p.id===c.id)){u.drop(`field id "${c.id}" is used twice`);return}r.push(c)}}),!r.length)return t.drop("form has no usable field");let a=E([e.title,e.label],80),o=CO(E([e.id,e.name],60),a),i=E([e.submit,e.button],24)??"Send";return _({type:"form",id:o,title:a,submit:i,fields:$(r,gO,t,"fields"),path:t.path})}function CO(e,t){return e||(t??"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"form-1"}function EO(e,t=yO){if(e.length<=t)return e;let n=e.slice(0,t-1),r=n.lastIndexOf(" ");return`${(r>t/2?n.slice(0,r):n).trimEnd()}\u2026`}function MO(e,t){if(!e||typeof e!="object")return t.drop("field is not an object");let n=String(e.kind??e.type??"").trim().toLowerCase(),r=AO[n];if(!r)return t.drop(`field kind "${n}" isn't one of ${SO.join(", ")}`);let a=E([e.id,e.name,e.key],200);if(!a)return t.drop("field needs an id");if(!TO.test(a))return t.drop('field id must be a word like "where" (letters, digits, _ or -)');if(NO.includes(a))return t.drop(`field id "${a}" is reserved`);let o=E([e.label,e.title],400),i=E([e.group,e.section],wO),l=_({id:a,label:o?EO(o):a,group:i,required:e.required===!0});if(r==="text")return OO(e,n,l);if(r==="slider")return zO(e,l,t);let s=BO(te([e.options,e.choices])??[],t);if(!s.length)return t.drop(`${r} needs options`);let u=s.map(d=>d.value);if(r==="checkbox"){let d=RO(e.value).map(f=>String(f)).filter(f=>u.includes(f));return{...l,kind:r,options:s,value:[...new Set(d)]}}let c=za([e.value,e.default]),p=c!==void 0&&u.includes(c)?c:void 0;return _({...l,kind:r,options:s,value:p})}function RO(e){return Array.isArray(e)?e:e===void 0?[]:[e]}function BO(e,t){let n=[];for(let r of e){let a=!!r&&typeof r=="object",o=a?za([r.value,r.id,r.label],cg):za([r],cg);if(o===void 0||n.some(s=>s.value===o))continue;let i=(a?E([r.label,r.name],cg):void 0)??o,l=a?E([r.note,r.description],vO):void 0;n.push(_({value:o,label:i,note:l}))}return $(n,xO,t,"options")}function OO(e,t,n){let r=E([e.placeholder,e.hint],kO),a=e.multiline===!0||t==="textarea",o=E([e.value,e.default],Eu);return _({...n,kind:"text",placeholder:r,multiline:a,value:o})}function zO(e,t,n){let r=D(e.min)??0,a=D(e.max)??100;if(r>=a)return n.drop("slider needs min below max");let o=D(e.step),i=o!==null&&o>0?o:Nm((a-r)/100),l=dg(D(e.value)??D(e.default)??r,r,a,i);return _({...t,kind:"slider",min:r,max:a,step:i,value:l,unit:E([e.unit],12),ends:_O(e.ends)})}function _O(e){if(!Array.isArray(e)||e.length!==2)return;let t=E([e[0]],rN),n=E([e[1]],rN);return t&&n?[t,n]:void 0}function dg(e,t,n,r){let a=Math.min(n,Math.max(t,e)),o=Math.min(n,t+Math.round((a-t)/r)*r);return Number(o.toFixed(Math.max(aN(r),aN(t))))}function aN(e){let t=String(e),n=t.indexOf(".");return n===-1?0:t.length-n-1}function Mu(e){let t={};for(let n of e.fields)n.kind==="checkbox"?t[n.id]=[...n.value]:n.kind==="slider"?t[n.id]=n.value:n.kind==="text"?t[n.id]=n.value??"":t[n.id]=n.value??null;return t}function iN(e){return typeof e=="number"?!0:Array.isArray(e)?e.length>0:typeof e=="string"&&e.trim()!==""}function lN(e,t,n){return n?!1:e.fields.every(r=>!r.required||iN(t[r.id]))}function LO(e,t){if(!iN(t??null))return"";if(e.kind==="slider")return _r(t,e.unit);if(e.kind==="text")return String(t).trim().split(/\s*\n\s*/).join(" / ");let n=r=>e.options.find(a=>a.value===r)?.label??r;return e.kind==="checkbox"?t.map(n).join(", "):n(String(t))}function pg(e,t){let n=e[t].group;return n?e[t-1]?.group!==n:!1}function sN(e,t){let n=[e.title?`Form: ${e.title} (${e.id})`:`Form: ${e.id}`];return e.fields.forEach((r,a)=>{pg(e.fields,a)&&n.push(`\u2014 ${r.group} \u2014`),n.push(`${r.label}: ${LO(r,t[r.id])||"(none)"}`)}),n.join(`
`)}function uN(e){return{sent:!0,values:{...e}}}function fg(e,t){if(!e||typeof e!="object"||e.sent!==!0)return null;let n=e.values,r=Mu(t);if(!n||typeof n!="object"||Array.isArray(n))return r;for(let a of t.fields){if(!Object.prototype.hasOwnProperty.call(n,a.id))continue;let o=dN(a,n[a.id]);o!==void 0&&(r[a.id]=o)}return r}function cN(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,r=Mu(t);for(let a of t.fields){if(!Object.prototype.hasOwnProperty.call(n,a.id))continue;let o=dN(a,n[a.id]);o!==void 0&&(r[a.id]=o)}return r}function dN(e,t){if(e.kind==="slider")return typeof t=="number"&&isFinite(t)?dg(t,e.min,e.max,e.step):void 0;if(e.kind==="text")return typeof t=="string"&&t.length<=Eu?t:void 0;let n=e.options.map(r=>r.value);return e.kind==="checkbox"?Array.isArray(t)?n.filter(r=>t.includes(r)):void 0:t===null?null:typeof t=="string"&&n.includes(t)?t:void 0}var ne=S(N(),1);function pN(e){let{send:t,blockId:n,sessionScope:r}=(0,_t.useContext)(ue),a=(0,_t.useContext)(aa),{chatActions:o,completeDraftedForms:i}=(0,_t.useContext)(V),l=(0,_t.useContext)(wp),s=(0,_t.useContext)(_a),u=(0,_t.useContext)(oa),c=JSON.stringify(e),p=l!==null&&a!==null?JSON.stringify([u,a,c]):null,d=(0,_t.useSyncExternalStore)(l?.subscribe??nN,()=>l!==null&&p!==null?l.getSnapshot(p):Cu,()=>Cu),[f,h]=sr({door:"identity",field:"~v",initial:()=>Mu(e),revive:I=>cN(I,e),stored:I=>I}),[x,v]=sr({path:e.path,door:"always",standaloneDurable:!0,initial:()=>null,revive:I=>fg(I,e)!==null?I:null,stored:I=>I}),g=x??d.record,[b,m]=(0,_t.useState)(null),y=p===null?b:d.status,w=(0,_t.useRef)(null),k=(0,_t.useRef)(null),T=(0,_t.useRef)({record:g,setRecord:v});(0,_t.useLayoutEffect)(()=>{T.current={record:g,setRecord:v}});function O(I){w.current=I,m(I)}(0,_t.useLayoutEffect)(()=>{let I={};return k.current=I,w.current==="pending"&&O("unknown"),()=>{k.current=null}},[n,r,a,c,o]);let M=g!==null,U=(g!==null?fg(g,e):null)??f,H=M||y==="pending"||y==="unknown"||y==="sent",Y=o&&!H&&!(y==="drafted"||y==="blocked")&&lN(e,U,M);function ye(I,Z){if(l!==null&&p!==null){if(T.current.record!==null||!l.edit(p))return;h({...U,[I]:Z});return}T.current.record!==null||w.current==="pending"||w.current==="unknown"||w.current==="sent"||(w.current!==null&&O(null),h({...U,[I]:Z}))}async function je(){let I=k.current;if(!Y||T.current.record!==null)return;let Z=null;if(l!==null&&p!==null){if(Z=l.begin(p),Z===null)return}else{if(I===null||w.current==="pending"||w.current==="sent"||w.current==="unknown"||w.current==="drafted"||w.current==="blocked")return;O("pending")}let Kt=uN(U),Ur="unknown";try{let fe=await t(sN(e,Kt.values));typeof fe=="string"&&Object.prototype.hasOwnProperty.call(zr,fe)&&(Ur=fe)}catch{}if(l!==null&&p!==null&&Z!==null){l.finish(p,Z,Ur,Kt,s!==null&&e.path.length>0?fe=>{s.edit(e.path,fe)}:void 0);return}if(k.current===I){if(T.current.record!==null){O("sent");return}(Ur==="sent"||Ur==="drafted"&&i===!0&&l===null)&&T.current.setRecord(Kt),O(Ur)}}return(0,ne.jsxs)("form",{className:M?"hb-card hb-form hb-form-sent":"hb-card hb-form","aria-disabled":H,onSubmit:I=>{I.preventDefault(),je()},onKeyDown:I=>{let Z=I.target;I.defaultPrevented||I.key!=="Enter"||I.nativeEvent.isComposing||I.keyCode===229||I.altKey||I.ctrlKey||I.metaKey||I.shiftKey||!(Z instanceof HTMLInputElement)||Z.type!=="text"||Z.form!==I.currentTarget||(I.preventDefault(),I.repeat||je())},children:[e.title&&(0,ne.jsx)("div",{className:"hb-card-title",children:(0,ne.jsx)(Q,{text:e.title})}),(0,ne.jsx)("fieldset",{disabled:H,children:e.fields.map((I,Z)=>(0,ne.jsxs)("div",{children:[pg(e.fields,Z)&&(0,ne.jsx)("div",{className:"hb-form-group",children:(0,ne.jsx)(Q,{text:I.group})}),(0,ne.jsx)(DO,{field:I,value:U[I.id],onChange:Kt=>ye(I.id,Kt)})]},I.id))}),(0,ne.jsxs)("div",{className:"hb-form-foot",children:[!o&&!M&&(0,ne.jsx)("span",{role:"note",children:"Sending unavailable in this view."}),M&&(0,ne.jsx)("span",{className:"hb-form-done",role:"status",children:"\u2713 Sent"}),!M&&y!==null&&y!=="sent"&&(0,ne.jsx)("span",{className:"hb-form-note",role:"status",children:y==="pending"?"Sending\u2026":zr[y]}),(0,ne.jsx)("button",{type:"submit",className:"hb-pill hb-pill-solid",disabled:!Y,onClick:I=>{I.preventDefault(),je()},children:e.submit})]})]})}function DO({field:e,value:t,onChange:n}){if(e.kind==="slider"){let r=typeof t=="number"?t:e.value;return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsxs)("span",{className:"hb-calc-head",children:[(0,ne.jsx)("span",{className:"hb-calc-label",children:(0,ne.jsx)(Q,{text:e.label})}),(0,ne.jsx)("span",{className:"hb-calc-value",children:_r(r,e.unit)})]}),(0,ne.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:r,onChange:a=>n(Number(a.target.value))}),e.ends&&(0,ne.jsxs)("span",{className:"hb-form-ends",children:[(0,ne.jsx)("span",{children:e.ends[0]}),(0,ne.jsx)("span",{children:e.ends[1]})]})]})}if(e.kind==="text"){let a={className:"hb-input",value:typeof t=="string"?t:"",maxLength:Eu,placeholder:e.placeholder};return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(Q,{text:e.label})}),e.multiline?(0,ne.jsx)("textarea",{...a,rows:3,onChange:o=>n(o.target.value)}):(0,ne.jsx)("input",{type:"text",...a,onChange:o=>n(o.target.value)})]})}if(e.kind==="select"){let r=e.options.find(a=>a.value===t);return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(Q,{text:e.label})}),(0,ne.jsxs)("select",{className:"hb-input",value:r?r.value:"",onChange:a=>n(a.target.value),children:[!r&&(0,ne.jsx)("option",{value:"",disabled:!0,children:"Choose\u2026"}),e.options.map(a=>(0,ne.jsx)("option",{value:a.value,children:a.label},a.value))]}),r?.note&&(0,ne.jsx)("span",{className:"hb-form-note",children:r.note})]})}return(0,ne.jsx)(HO,{field:e,value:t,onChange:n})}function HO({field:e,value:t,onChange:n}){let r=e.kind==="radio",a=r?[String(t??"")]:Array.isArray(t)?t:[];function o(i){if(r)return n(i.value);let l=a.includes(i.value)?a.filter(s=>s!==i.value):[...a,i.value];n(e.options.map(s=>s.value).filter(s=>l.includes(s)))}return(0,ne.jsxs)("div",{className:"hb-form-field",role:r?"radiogroup":"group","aria-label":e.label,children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(Q,{text:e.label})}),(0,ne.jsx)("div",{className:"hb-options",children:e.options.map(i=>{let l=a.includes(i.value);return(0,ne.jsxs)("button",{type:"button",role:r?"radio":"checkbox","aria-checked":l,onClick:()=>o(i),className:l?"hb-option hb-option-on":"hb-option",children:[i.label,i.note&&(0,ne.jsx)("span",{className:"hb-option-note",children:i.note})]},i.value)})})]})}var Sp=S(j(),1);function fN(e){let t=1/0,n=-1/0;for(let r of e)for(let a of r)a!==null&&(t=Math.min(t,a),n=Math.max(n,a));return t===1/0?{low:0,high:0}:{low:t,high:n}}function hN(e,t,n){if(e===null)return"var(--hb-well)";let r,a;if(n==="diverging"){let i=Math.max(Math.abs(t.low),Math.abs(t.high));r=e<0?"--hb-warn":"--hb-good",a=i===0?0:Math.abs(e)/i}else{let i=t.high-t.low;r="--hb-accent",a=i===0?1:(e-t.low)/i}let o=Math.round(10+60*a);return`color-mix(in srgb, var(${r}) ${o}%, transparent)`}function kp(e,t){if(e===null)return"\u2013";let n=Number.isInteger(e)?String(e):e.toFixed(1);return t?t==="%"?`${n}%`:`${n} ${t}`:n}var wr=S(N(),1),$O=6;function bN({title:e,rows:t,cols:n,values:r,unit:a,scale:o}){let[i,l]=(0,Sp.useState)(null),s=fN(r),u=n.length<=$O;return(0,wr.jsxs)("div",{className:"hb-card hb-heatmap",children:[e&&(0,wr.jsx)("div",{className:"hb-card-title",children:e}),(0,wr.jsxs)("div",{className:"hb-heat-grid",style:{gridTemplateColumns:`minmax(0, max-content) repeat(${n.length}, minmax(0, 1fr))`},role:"table","aria-label":e??"Heat map",children:[(0,wr.jsx)("span",{}),n.map((c,p)=>(0,wr.jsx)("span",{className:"hb-heat-col",role:"columnheader",children:c},p)),t.map((c,p)=>(0,wr.jsxs)(Sp.Fragment,{children:[(0,wr.jsx)("span",{className:"hb-heat-row",role:"rowheader",children:c}),n.map((d,f)=>{let h=r[p][f];return(0,wr.jsx)("button",{type:"button",className:"hb-heat-cell",style:{background:hN(h,s,o)},onClick:()=>l({row:p,col:f}),"aria-label":`${c}, ${d}: ${h===null?"no data":kp(h,a)}`,children:u&&h!==null?kp(h,a):""},f)})]},p))]}),i&&(0,wr.jsxs)("div",{className:"hb-heat-picked",children:[t[i.row]," \xB7 ",n[i.col],": ",(0,wr.jsx)("b",{children:kp(r[i.row][i.col],a)})]})]})}var mN=12;function xN(e,t){let n=gN(e.cols),r=gN(e.rows),a=Array.isArray(e.values)?e.values:[];if(!n.length||!r.length||!a.length)return t.drop("heatmap needs rows, cols and values");let o=$(n,mN,t,"cols"),i=[],l=[];if(r.forEach((c,p)=>{let d=a[p];if(!Array.isArray(d)){t.at("values").at(p).drop(`no values for row "${c}"`);return}if(d.length<o.length){t.at("values").at(p).drop(`row "${c}" has ${d.length} values, the heatmap has ${o.length} columns`);return}i.push(c),l.push(o.map((f,h)=>D(d[h])))}),!i.length)return t.drop("heatmap has no usable row");let s=$(i,mN,t,"rows"),u=l.slice(0,s.length);return _({type:"heatmap",title:L(e.title,80),rows:s,cols:o,values:u,unit:L(e.unit,12),scale:UO(e.scale,u)})}function gN(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let r=na(n,24);r!==void 0&&t.push(r)}return t}function UO(e,t){return e==="sequential"||e==="diverging"?e:t.some(r=>r.some(a=>a!==null&&a<0))?"diverging":"sequential"}function yN(e,t,n,r){let a=Array.isArray(e.images)?e.images:Array.isArray(e.photos)?e.photos:[],o=[];return a.forEach((i,l)=>{let s=ke(i?.url)??ke(i?.src);if(!s){t.at("images").at(l).drop("photo needs an https url");return}o.push(_({url:s,caption:E([i.caption,i.alt,i.title],120),source:E([i.source,i.credit],60),...qe(i,t.at("images").at(l),n,r)}))}),o.length?_({type:"images",title:L(e.title,60),images:$(o,12,t,"photos")}):t.drop("images has no https photo")}var Tp=S(j(),1);var Ql=S(j(),1);var jO=new WeakMap;function vN(e,t,n="test"){jO.set(e,{state:t,origin:n})}var hg=S(N(),1);function IO(e,t){return`s:${((0,Ql.isValidElement)(e)?e.key:null)??t}`}function YO({child:e}){let t=(0,Ql.useRef)(null);return(0,Ql.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let r=()=>vN(n,n.firstElementChild?"ready":"skipped","renderer");r();let a=new MutationObserver(r);return a.observe(n,{childList:!0}),()=>a.disconnect()},[]),(0,hg.jsx)("div",{ref:t,className:"hb-slot",style:{display:"contents"},children:e})}function Uo(e){return(Array.isArray(e)?e:[e]).map((n,r)=>(0,hg.jsx)(YO,{child:n},IO(n,r)))}var yt=S(N(),1);function bg(e,t){return`c:${((0,Tp.isValidElement)(e)?e.key:null)??t}`}var GO=["badge","button","link"];function wN({kinds:e,children:t}){return(0,yt.jsx)("div",{className:"hb-row",children:t.map((n,r)=>(0,yt.jsx)("div",{className:GO.includes(e[r])?"hb-row-cell hb-row-cell-own":"hb-row-cell",children:n},bg(n,r)))})}function kN({children:e}){return(0,yt.jsx)("div",{className:"hb-grid",children:e.map((t,n)=>(0,yt.jsx)("div",{className:"hb-grid-cell",children:t},bg(t,n)))})}function SN({children:e}){return(0,yt.jsx)("div",{className:"hb-columns",children:e.map((t,n)=>(0,yt.jsx)("div",{className:"hb-column",children:t},bg(t,n)))})}function TN({title:e,collapsed:t,children:n}){let[r,a]=(0,Tp.useState)(!t);return t?(0,yt.jsxs)("div",{className:"hb-card hb-section",children:[(0,yt.jsxs)("button",{type:"button",className:"hb-section-toggle",onClick:()=>a(!r),"aria-expanded":r,children:[(0,yt.jsx)("span",{className:"hb-card-title",children:(0,yt.jsx)(Q,{text:e??""})}),(0,yt.jsx)("svg",{className:r?"hb-chevron hb-chevron-open":"hb-chevron",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,yt.jsx)("path",{d:"M9 6l6 6-6 6"})})]}),r&&(0,yt.jsx)("div",{className:"hb-section-body hb-appear",children:Uo(n)})]}):(0,yt.jsxs)("div",{className:"hb-card hb-section",children:[e&&(0,yt.jsx)("div",{className:"hb-card-title",children:(0,yt.jsx)(Q,{text:e})}),(0,yt.jsx)("div",{className:"hb-section-body",children:Uo(n)})]})}var XO=["chart","timeline","images","table","section","grid","list","heatmap","flip","progress","streak","actions","tiles","checklist","calculator","form"],qO=3,VO=6,KO=3;function Ru(e,t,n,r){let a=e.type,o=te([e.children,e.items,e.blocks,e.content])??[],l=n>(a==="section"||a==="columns"?0:1),s=l?n:n+1,u=[];if(o.forEach((d,f)=>{u.push(...r(d,t.at("children").at(f),s))}),!u.length)return t.drop(`${a} has no children it can draw`),[];let c=E([e.title,e.label],60);if(l)return t.drop(`${a} nested too deep; drawn in place`),a==="section"&&c?[{type:"heading",text:c},...u]:u;if(a==="section"){let d=e.collapsed===!0,f=c;return!f&&d&&(f="Details"),[_({type:"section",title:f,collapsed:d,children:u})]}if(a==="columns")return u.length===1?u:[{type:"columns",children:$(u,KO,t,"children")}];let p=u.find(d=>XO.includes(d.type));return a==="row"&&p?(t.drop(`a ${p.type} can't sit in a row; drawn as a stack`),u):u.length===1?u:a==="row"?(u=$(u,qO,t,"children"),[{type:"row",children:u}]):(u=$(u,VO,t,"children"),[{type:"grid",children:u}])}var FO=6,ZO=30,QO=999;function mg(e,t,n,r,a=!1){let o=te([e.tabs,e.items])??[],i=n>0||a,l=[];for(let s=0;s<o.length;s++){let u=PO(o[s],t.at("tabs").at(s),n,r);if(u&&(l.push(u),i))break}return l.length?i?(t.drop("tabs go at the top level only; first tab drawn in place"),l[0].children):l.length===1?(t.drop("tabs has only one tab; drawn in place"),l[0].children):[{type:"tabs",tabs:$(l,FO,t,"tabs")}]:(t.drop("tabs has no tab it can draw"),[])}function PO(e,t,n,r){if(!e||typeof e!="object"||Array.isArray(e))return t.drop("tab is not an object");let a=E([e.label,e.title],ZO);if(!a)return t.drop("tab needs a label");let o=WO(te([e.children,e.items,e.blocks,e.content])??[],t,n,r);if(!o.length)return t.drop("tab has no children it can draw");let i=e.badge;return Number.isInteger(i)&&i>=1&&i<=QO?{label:a,children:o,badge:i}:{label:a,children:o}}function WO(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=t.at("children").at(i);n===0&&o?.type==="tabs"?a.push(...mg(o,l,0,r,!0)):a.push(...r(o,l,n))}),a}var Ei=S(j(),1);var Ya=S(N(),1);function JO(e,t,n){return n==="ArrowRight"?(e+1)%t:n==="ArrowLeft"?(e-1+t)%t:e}function NN({labels:e,badges:t=[],panel:n}){let r=(0,Ei.useContext)(To),a=(0,Ei.useContext)(oa),[o,i]=sr({door:"identity",initial:()=>0,revive:p=>Number.isInteger(p)&&p>=0?p:null,stored:p=>p}),l=o<e.length?o:0,s=(0,Ei.useRef)([]),u=(0,Ei.useId)().replace(/[^a-zA-Z0-9]/g,"");return(0,Ya.jsxs)("div",{className:"hb-tabs",children:[(0,Ya.jsx)("div",{className:"hb-tab-bar",role:"tablist",onKeyDown:p=>{let d=JO(l,e.length,p.key);d!==l&&(p.preventDefault(),i(d),s.current[d]?.focus())},children:e.map((p,d)=>(0,Ya.jsxs)("button",{type:"button",role:"tab",id:`${u}-tab-${d}`,"aria-controls":`${u}-panel`,"aria-selected":d===l,tabIndex:d===l?0:-1,className:d===l?"hb-tab hb-tab-on":"hb-tab",ref:f=>{s.current[d]=f},onClick:()=>i(d),"aria-label":t[d]?`${p}, ${t[d]} open`:void 0,children:[(0,Ya.jsx)(Q,{text:p}),t[d]?(0,Ya.jsx)("span",{className:"hb-tab-badge","aria-hidden":"true",children:t[d]}):null]},d))}),(0,Ya.jsx)("div",{className:"hb-tab-panel hb-appear",role:"tabpanel",id:`${u}-panel`,"aria-labelledby":`${u}-tab-${l}`,children:r===null?Uo(n(l)):(0,Ya.jsx)(oa.Provider,{value:`${a}/${l}`,children:Uo(n(l))})},l)]})}var Bu=S(j(),1);var AN=[1,3,8,4,6];function CN(e,t,n){return e.image&&!n?"image":e.icon?"icon":t||gg(e.title)===null?"none":"initial"}function gg(e){let t=e.match(/[\p{L}\p{N}]/u);return t?t[0].toLocaleUpperCase():null}function EN(e){let t=e.replaceAll("**","").split(" \xB7 ")[0].trim().toLowerCase(),n=0;for(let r of t)n=(n*31+r.codePointAt(0))%1000003;return`var(--hb-chart-${AN[n%AN.length]})`}var ce=S(N(),1);function MN({title:e,ranked:t,items:n,max:r}){let a=n.some(i=>i.bar!==void 0),o=r??Math.max(0,...n.map(i=>i.bar??0));return(0,ce.jsxs)("div",{className:a?"hb-card hb-list hb-list-bars":"hb-card hb-list",children:[e&&(0,ce.jsx)("div",{className:"hb-list-heading",children:(0,ce.jsx)(Q,{text:e})}),n.map((i,l)=>(0,ce.jsx)(ez,{item:i,rank:t?l+1:null,ceiling:o,id:`items.${l}`},l))]})}function ez({item:e,rank:t,ceiling:n,id:r}){let{send:a}=(0,Bu.useContext)(ue),{externalResources:o,chatActions:i}=(0,Bu.useContext)(V),l=Xe({info:e.info,title:e.infoTitle??e.title,id:r}),[s,u]=(0,Bu.useState)(!1),c=CN(e,t!==null,s||!o),p=n>0?Math.max(0,Math.min(1,(e.bar??0)/n))*100:0,d=(0,ce.jsxs)(ce.Fragment,{children:[t!==null&&(0,ce.jsx)("span",{className:"hb-list-rank",children:t}),c==="image"&&(0,ce.jsx)("img",{className:"hb-list-photo",src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>u(!0)}),c==="icon"&&e.icon&&(0,ce.jsx)("span",{className:"hb-list-icon",children:(0,ce.jsx)(he,{name:e.icon,size:17,stroke:2.2})}),c==="initial"&&(0,ce.jsx)("span",{className:"hb-list-initial",style:{background:EN(e.title)},"aria-hidden":"true",children:gg(e.title)}),(0,ce.jsxs)("span",{className:"hb-list-body",children:[(0,ce.jsx)("span",{className:"hb-list-title",children:(0,ce.jsx)(Q,{text:e.title})}),e.subtitle&&(0,ce.jsx)("span",{className:"hb-list-subtitle",children:(0,ce.jsx)(Q,{text:e.subtitle})})]}),(e.bar!==void 0||e.value)&&(0,ce.jsxs)("span",{className:"hb-list-tail",children:[e.bar!==void 0&&(0,ce.jsx)("span",{className:"hb-list-bar","aria-hidden":"true",children:(0,ce.jsx)("span",{className:"hb-list-bar-fill",style:{width:`${p}%`}})}),e.value&&(0,ce.jsx)("span",{className:"hb-list-value",children:(0,ce.jsx)(Q,{text:e.value})})]}),(e.run?i:o&&e.url)&&(0,ce.jsx)(tz,{})]});if(e.run||o&&e.url){let f=e.run,h=f?(0,ce.jsx)("button",{type:"button",className:"hb-list-row hb-list-link hb-list-button",title:i?f:"No chat here.",disabled:!i,onClick:i?()=>a(f):void 0,children:d}):(0,ce.jsx)("a",{className:"hb-list-row hb-list-link",href:e.url,target:"_blank",rel:"noreferrer",children:d});return l.has?(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("div",{className:"hb-list-split",children:[h,l.mark]}),l.peek]}):(0,ce.jsxs)(ce.Fragment,{children:[h,l.peek]})}return(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("div",{className:l.has?"hb-list-row hb-list-open":"hb-list-row",onClick:l.has?l.open:void 0,children:[d,l.mark]}),l.peek]})}function tz(){return(0,ce.jsx)("svg",{className:"hb-list-chevron",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ce.jsx)("path",{d:"M9 6l6 6-6 6"})})}var Sr=S(j(),1);var Np=S(j(),1);function Ap(e,t){let n=e.getContext?.("2d");if(!n)return null;let r=window.devicePixelRatio||1,a=e.clientWidth,o=t??e.clientHeight;return e.width=Math.round(a*r),e.height=Math.round(o*r),n.setTransform(r,0,0,r,0,0),{ctx:n,width:a,height:o}}function Mi(e,t){let n=e.style.color;e.style.color=`var(${t})`;let r=getComputedStyle(e).color;return e.style.color=n,r}function Cp(){let[e,t]=(0,Np.useState)(0);return(0,Np.useEffect)(()=>{let n=()=>t(o=>o+1),r=typeof MutationObserver>"u"?null:new MutationObserver(n);r?.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]});let a=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)"):null;return a?.addEventListener?.("change",n),()=>{r?.disconnect(),a?.removeEventListener?.("change",n)}},[]),e}var kr={width:2.4,depth:1.5,thick:.16,gap:.34,open:.5,pull:.6};function nz([e,t,n],r,a){let o=e*Math.cos(r)+n*Math.sin(r),i=-e*Math.sin(r)+n*Math.cos(r);return{x:o,y:t*Math.cos(a)-i*Math.sin(a),depth:t*Math.sin(a)+i*Math.cos(a)}}function RN(e,t,n,r,a,o){let i=e*kr.thick+(e-1)*kr.gap+kr.open,l=Math.hypot(kr.width,kr.depth+kr.pull),s=Math.min(a*.6/l,o*.9/(i*Math.cos(r)+l*Math.sin(r))),u=a*.36,c=o/2,p=([x,v,g])=>{let b=nz([x,v-i/2,g],n,r);return{x:u+b.x*s,y:c-b.y*s}},d=kr.width/2,f=kr.depth/2,h=0;return Array.from({length:e},(x,v)=>{let g=(t[v]??0)*kr.pull,b=kr.open*(t[v]??0)/2,m=h+b,y=m+kr.thick;h=y+kr.gap+b;let w=(B,U)=>({corners:B.map(p),strength:U}),k=[],T=Math.sin(n)>0?-d:d;Math.sin(n)!==0&&k.push(w([[T,m,g-f],[T,m,g+f],[T,y,g+f],[T,y,g-f]],.62)),k.push(w([[-d,m,g+f],[d,m,g+f],[d,y,g+f],[-d,y,g+f]],.5));let O=w([[-d,y,g-f],[d,y,g-f],[d,y,g+f],[-d,y,g+f]],.22);k.push(O);let M=O.corners.reduce((B,U)=>U.x>B.x?U:B);return{faces:k,label:{x:M.x+12,y:M.y+2}}})}function rz(e,t,n){let r=!1;for(let a=0,o=e.length-1;a<e.length;o=a++){let i=e[a],l=e[o];i.y>n!=l.y>n&&t<(l.x-i.x)*(n-i.y)/(l.y-i.y)+i.x&&(r=!r)}return r}function BN(e,t,n){for(let r=e.length-1;r>=0;r--)if(e[r].faces.some(a=>rz(a.corners,t,n)))return r;return null}var Pe=S(N(),1),ON=40,az=28,oz=30,iz=340,lz={blue:"--hb-chart-1",amber:"--hb-chart-2",green:"--hb-chart-3",violet:"--hb-chart-4",accent:"--hb-accent",grey:"--hb-muted"},zN=e=>e*Math.PI/180;function _N({title:e,caption:t,layers:n}){let r=(0,Sr.useRef)(null),a=(0,Sr.useRef)([]),o=(0,Sr.useRef)(null),[i,l]=(0,Sr.useState)(0),[s,u]=(0,Sr.useState)(az),c=sz(i,n.length),p=Wt(r),d=Cp(),f=n[i],h=k=>l(Math.max(0,Math.min(n.length-1,k))),x=k=>u(T=>Math.max(-ON,Math.min(ON,T+k)));(0,Sr.useEffect)(()=>{let k=r.current,T=k&&Ap(k);!k||!T||(a.current=RN(n.length,c,zN(s),zN(oz),T.width,T.height),uz(T.ctx,k,T.width,T.height,a.current,n.map(O=>O.tone),n.map(O=>O.label),c))},[c,s,p,d,n]);function v(k){o.current={x:k.clientX,moved:0},k.currentTarget.setPointerCapture?.(k.pointerId)}function g(k){if(!o.current)return;let T=k.clientX-o.current.x;o.current={x:k.clientX,moved:o.current.moved+Math.abs(T)},x(T*.5)}function b(k){if(o.current&&o.current.moved<5){let T=k.currentTarget.getBoundingClientRect(),O=BN(a.current,k.clientX-T.left,k.clientY-T.top);O!==null&&h(O)}o.current=null}function m(k){let T={ArrowLeft:()=>x(-5),ArrowRight:()=>x(5),ArrowUp:()=>h(i+1),ArrowDown:()=>h(i-1)};T[k.key]&&(k.preventDefault(),k.stopPropagation(),T[k.key]())}function y(k){k.key!=="ArrowLeft"&&k.key!=="ArrowRight"||(k.preventDefault(),h(i+(k.key==="ArrowRight"?1:-1)))}let w=f.note?` ${f.note.replace(/\*\*/g,"")}`:"";return(0,Pe.jsxs)("div",{className:"hb-card hb-layers",children:[e&&(0,Pe.jsx)("div",{className:"hb-card-title",children:e}),(0,Pe.jsxs)("div",{className:"hb-layers-body",children:[(0,Pe.jsxs)("div",{className:"hb-layers-stage",children:[(0,Pe.jsx)("canvas",{ref:r,className:"hb-layers-canvas",tabIndex:0,role:"img","aria-label":`${e??"Layers"} in 3D, ${f.label} pulled out, ${i+1} of ${n.length}.${w}`,onPointerDown:v,onPointerMove:g,onPointerUp:b,onPointerCancel:()=>{o.current=null},onKeyDown:m}),(0,Pe.jsx)("p",{className:"hb-layers-hint",children:"Drag the drawing, or use \u2190 \u2192 on it, to turn it; \u2191 \u2193 change the slab."}),t&&(0,Pe.jsx)("p",{className:"hb-layers-caption",children:t})]}),(0,Pe.jsxs)("div",{className:"hb-layers-side",onKeyDown:y,children:[(0,Pe.jsxs)("div",{className:"hb-steps-head",children:[(0,Pe.jsx)("div",{className:"hb-steps-title",children:f.label}),(0,Pe.jsx)("span",{className:"hb-steps-place",children:`${i+1} of ${n.length}`})]}),(0,Pe.jsx)("div",{className:"hb-steps-body","aria-live":"polite",children:f.note&&(0,Pe.jsx)("p",{className:"hb-steps-text",children:(0,Pe.jsx)(Q,{text:f.note})})}),(0,Pe.jsx)("div",{className:"hb-steps-foot",children:(0,Pe.jsxs)("div",{className:"hb-steps-moves",children:[(0,Pe.jsx)("button",{type:"button",className:"hb-pill",disabled:i===0,onClick:()=>h(i-1),children:"Back"}),(0,Pe.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:i===n.length-1,onClick:()=>h(i+1),children:"Next"})]})}),(0,Pe.jsx)("ol",{className:"hb-layers-list","aria-label":"Slabs",children:n.map((k,T)=>(0,Pe.jsx)("li",{children:(0,Pe.jsx)("button",{type:"button",className:"hb-layers-slab","aria-pressed":T===i,onClick:()=>h(T),children:k.label})},T))})]})]})]})}function sz(e,t){let[n,r]=(0,Sr.useState)(()=>Array.from({length:t},(o,i)=>i===e?1:0)),a=(0,Sr.useRef)(n);return a.current=n,(0,Sr.useEffect)(()=>{let o=Array.from({length:t},(u,c)=>c===e?1:0);if(Zl()||typeof requestAnimationFrame!="function")return r(o);let i=a.current,l=performance.now(),s=requestAnimationFrame(function u(c){let p=Math.min(1,(c-l)/iz),d=p<.5?2*p*p:1-(-2*p+2)**2/2;r(o.map((f,h)=>(i[h]??0)+(f-(i[h]??0))*d)),p<1&&(s=requestAnimationFrame(u))});return()=>cancelAnimationFrame(s)},[e,t]),n}function uz(e,t,n,r,a,o,i,l){let s=Mi(t,"--hb-surface"),u=Mi(t,"--hb-ink"),c=Mi(t,"--hb-accent"),p=getComputedStyle(t).fontFamily||"system-ui";e.clearRect(0,0,n,r),e.lineWidth=1,e.textBaseline="middle",a.forEach((d,f)=>{let h=(l[f]??0)>.5,x=h?c:Mi(t,lz[o[f]]);d.faces.forEach((v,g)=>{let b=g===d.faces.length-1;e.beginPath(),v.corners.forEach((m,y)=>y?e.lineTo(m.x,m.y):e.moveTo(m.x,m.y)),e.closePath(),e.shadowColor=c,e.shadowBlur=h&&b?18*(l[f]??0):0,e.globalAlpha=1,e.fillStyle=s,e.fill(),e.shadowBlur=0,e.globalAlpha=b&&h?.45:v.strength,e.fillStyle=x,e.fill(),e.globalAlpha=.28,e.strokeStyle=u,e.stroke()}),e.globalAlpha=h?1:.65,e.fillStyle=h?c:u,e.font=`${h?700:600} 12.5px ${p}`,e.fillText(i[f],d.label.x,d.label.y)}),e.globalAlpha=1}var cz=["blue","amber","green","violet","accent","grey"];function LN(e,t){let n=[];return(te([e.layers,e.levels])??[]).forEach((r,a)=>{let o=E([r?.label,r?.title,r?.name],24);if(!o)return t.at("layers").at(a).drop("layer needs a label");let i=cz.includes(r.tone)?r.tone:"blue";n.push(_({label:o,tone:i,note:E([r.note,r.text,r.description],280)}))}),n.length<2?t.drop("layers needs at least 2 slabs"):_({type:"layers",title:L(e.title,80),caption:L(e.caption,200),layers:$(n,12,t,"layers")})}var dz=12;function DN(e,t,n,r){let a=te([e.items,e.rows]);if(!a)return t.drop("list needs items");let o=[];if(a.forEach((s,u)=>{let c=pz(s);if(!c){t.at("items").at(u).drop("row has no title");return}if(ze(c.run)){t.at("items").at(u).drop(fn);return}o.push({...c,...qe(s,t.at("items").at(u),n,r)})}),!o.length)return t.drop("list has no row with a title");let i=e.ranked===!0||e.numbered===!0,l=typeof e.max=="number"&&isFinite(e.max)&&e.max>0?e.max:void 0;return _({type:"list",title:E([e.title],60),ranked:i,max:l,items:$(o,dz,t,"rows")})}function pz(e){if(typeof e=="string"){let o=E([e],80);return o?{title:o}:null}if(!e||typeof e!="object")return null;let t=E([e.title,e.name,e.label],80),n=t??E([e.text],160);if(!n)return null;let r=t?e.text:void 0,a=typeof e.bar=="number"&&isFinite(e.bar)&&e.bar>=0?e.bar:void 0;return _({title:n,subtitle:it([e.subtitle,e.description,e.detail,e.note,r],160),value:fz(e,a),bar:a,icon:ko(e.icon),image:ke(e.image),run:E([e.run],300),url:ke(e.url)})}function fz(e,t){for(let n of["value","price","rating","score","meta","badge"]){if(!(n in e))continue;if(e[n]===null)return"\u2013";let r=za([e[n]],30);if(r!==void 0)return r}return t===void 0?void 0:za([t],30)}var P=S(N(),1);function hz(e,t,n){if(e===null||t===null)return 0;if(!n.length)return Math.max(0,Math.min(1,e/t));if(e<=n[0].at)return 0;for(let r=1;r<n.length;r++)if(e<n[r].at)return(r-1+(e-n[r-1].at)/(n[r].at-n[r-1].at))/(n.length-1);return 1}function bz(e,t,n){let r=e===null?"no data":C(e,n);if(t===null)return e===null?"no data / no data":`${r} / no data`;let a=C(t),o=C(t,n);return!n||o!==a&&o!==`${a} ${n}`?`${r} / ${o}`:`${e===null?r:C(e)} / ${a} ${n}`}function mz(e,t){return e===null||t===null?0:Math.round(Math.max(0,Math.min(1,e/t))*100)}function gz(e,t,n="good",r=1/0){if(e===null)return n;let a=t.filter(l=>l.tone!==void 0).sort((l,s)=>l.at-s.at);if(!a.length)return n;let o=0,i;for(let l of a){let s=Math.min(l.at,r);if(!(s<=o)){if(e<=s)return l.tone;o=s,i=l.tone}}return i??n}var Wl=(e,t)=>e===null||t===null?0:Math.max(0,Math.min(1,e/t)),Ri=e=>`${Math.round(e*1e4)/100}%`;function xz(e,t){let n=[],r=0;for(let a of[...e].sort((o,i)=>o.at-i.at)){if(!a.tone)continue;let o=Math.max(r,Wl(a.at,t));o>r&&n.push({from:r,to:o,tone:a.tone}),r=o}return n}function UN({title:e,value:t,goal:n,unit:r,steps:a,shape:o="line",show_percent:i,tone:l,thresholds:s=[],segments:u=[]}){let c=s.length?s:[],p=c.length?[]:a,d=o==="circle"||o==="dashboard",f=d?Wl(t,n):hz(t,n,p),h=mz(t,n),x=gz(t,c,l??"good",n??1/0);return(0,P.jsxs)("div",{className:`hb-card hb-progress hb-progress-tone-${x}`,children:[(0,P.jsxs)("div",{className:"hb-progress-head",children:[(0,P.jsx)("span",{className:"hb-progress-icon",children:(0,P.jsx)(he,{name:"trophy",size:19,stroke:2.2})}),(0,P.jsx)("span",{className:"hb-card-title",children:e}),(0,P.jsxs)("span",{className:"hb-progress-amount",children:[(0,P.jsx)(he,{name:"flame",size:15,stroke:2.2}),bz(t,n,r)]}),i&&!d&&(0,P.jsxs)("span",{className:"hb-progress-pct",children:[h,"%"]})]}),d?(0,P.jsx)(Tz,{shape:o,share:f,percent:i?h:null,marks:c,segments:u,goal:n}):u.length?(0,P.jsx)(wz,{segments:u,goal:n,unit:r}):p.length?(0,P.jsx)(kz,{steps:p,value:t,share:f,unit:r}):(0,P.jsx)(yz,{share:f,marks:c,goal:n,unit:r})]})}function yz({share:e,marks:t,goal:n,unit:r}){let a=xz(t,n),o=`hb-progress-track${t.length?" hb-progress-track-zoned":""}`,i=(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)("div",{className:o,children:[a.map((l,s)=>(0,P.jsx)("span",{className:`hb-progress-band hb-progress-band-${l.tone}`,style:{left:Ri(l.from),width:Ri(l.to-l.from)}},s)),(0,P.jsx)("span",{className:"hb-progress-fill",style:{width:Ri(e)}})]}),t.map((l,s)=>(0,P.jsx)("span",{className:"hb-progress-mark",style:{left:Ri(Wl(l.at,n))}},s)),(0,P.jsx)(vz,{marks:t,goal:n,unit:r})]});return t.length?(0,P.jsx)("div",{className:"hb-progress-line",children:i}):i}function vz({marks:e,goal:t,unit:n}){let r=e.filter(a=>a.label!==void 0);return r.length?(0,P.jsx)("div",{className:"hb-progress-mark-labels",children:r.map((a,o)=>(0,P.jsx)("span",{style:{left:Ri(Math.min(.96,Math.max(.04,Wl(a.at,t))))},children:typeof a.label=="number"?C(a.label,n):a.label},o))}):null}function wz({segments:e,goal:t,unit:n}){let r=0,a=e.map((o,i)=>{let l=r;return r=Math.min(1,r+(t===null?0:Math.max(0,o.value/t))),{key:i,left:l,width:r-l,label:o.label,value:o.value,tone:o.tone??"good"}});return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("div",{className:"hb-progress-track hb-progress-track-zoned hb-progress-track-parts",children:a.filter(o=>o.width>0).map(o=>(0,P.jsx)("span",{className:`hb-progress-seg hb-progress-seg-${o.tone}`,style:{left:Ri(o.left),width:Ri(o.width)}},o.key))}),a.some(o=>o.label)&&(0,P.jsx)("div",{className:"hb-legend",children:a.filter(o=>o.label).map(o=>(0,P.jsxs)("span",{className:"hb-legend-item",children:[(0,P.jsx)("i",{className:`hb-legend-dot hb-progress-dot-${o.tone}`}),o.label,(0,P.jsx)("span",{className:"hb-legend-value",children:C(o.value,n)})]},o.key))})]})}function kz({steps:e,value:t,share:n,unit:r}){let a=e.length,o=`${50/a}%`,i=(a-1)/a*100;return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)("div",{className:"hb-progress-nodes",children:[(0,P.jsx)("span",{className:"hb-progress-track hb-progress-track-steps",style:{left:o,right:o}}),(0,P.jsx)("span",{className:"hb-progress-fill hb-progress-fill-steps",style:{left:o,width:`${i*n}%`}}),e.map((l,s)=>{let u=t!==null&&t>=l.at;return(0,P.jsx)("span",{className:u?"hb-progress-node hb-progress-node-done":"hb-progress-node",style:{left:`${(s+.5)/a*100}%`},children:(0,P.jsx)(he,{name:u?"check":"lock",size:12,stroke:2.6})},s)})]}),(0,P.jsx)("div",{className:"hb-progress-labels",style:{gridTemplateColumns:`repeat(${a}, minmax(0, 1fr))`},children:e.map((l,s)=>(0,P.jsx)("span",{children:typeof l.label=="number"?C(l.label,r):l.label},s))})]})}var Pl=50;function HN(e,t,n){let o=((n==="dashboard"?-135:0)+(n==="dashboard"?270:360)*e)*Math.PI/180;return[60+t*Math.sin(o),60-t*Math.cos(o)]}function Sz(e){return 2*Math.PI*Pl*(e==="dashboard"?270/360:1)}function $N(e){return`rotate(${e==="dashboard"?135:-90} 60 60)`}function Tz({shape:e,share:t,percent:n,marks:r,segments:a,goal:o}){let i=Sz(e),l=e==="dashboard"?(0,P.jsx)("path",{className:"hb-progress-ring-track",d:"M 25 95 A 50 50 0 1 1 95 95"}):(0,P.jsx)("circle",{className:"hb-progress-ring-track",cx:"60",cy:"60",r:Pl}),s=0,u=a.map(c=>{let p=s;return s=Math.min(1,s+(o===null?0:Math.max(0,c.value/o))),{from:p,to:s,tone:c.tone??"good"}});return(0,P.jsxs)("div",{className:`hb-progress-ring${e==="dashboard"?" hb-progress-ring-dash":""}`,children:[(0,P.jsxs)("svg",{viewBox:"0 0 120 120","aria-hidden":"true",children:[l,u.length?u.filter(c=>c.to>c.from).map((c,p)=>(0,P.jsx)("circle",{className:`hb-progress-ring-fill hb-progress-ring-${c.tone}`,cx:"60",cy:"60",r:Pl,transform:$N(e),strokeDasharray:`${i*(c.to-c.from)} ${i}`,strokeDashoffset:-i*c.from},p)):(0,P.jsx)("circle",{className:"hb-progress-ring-fill",cx:"60",cy:"60",r:Pl,transform:$N(e),strokeDasharray:`${i*t} ${i}`}),r.map((c,p)=>{let[d,f]=HN(Wl(c.at,o),Pl-9,e),[h,x]=HN(Wl(c.at,o),Pl+9,e);return(0,P.jsx)("line",{className:"hb-progress-ring-mark",x1:d,y1:f,x2:h,y2:x},p)})]}),n!==null&&(0,P.jsxs)("span",{className:"hb-progress-ring-pct",children:[n,"%"]})]})}var Nz={good:"good",success:"good",positive:"good",ok:"good",warn:"warn",warning:"warn",caution:"warn",bad:"bad",danger:"bad",negative:"bad",error:"bad"},Az={line:"line",bar:"line",circle:"circle",ring:"circle",dashboard:"dashboard",gauge:"dashboard"};function xg(e){return typeof e=="string"?Nz[e.toLowerCase()]:void 0}function Cz(e){return typeof e=="string"?Az[e.toLowerCase()]:void 0}function Ez(e,t){let n=L(e?.label,28)??D(e?.label),r=D(e?.at);return n==null||r===null?t.drop("checkpoint needs a label and a number `at`"):{label:n,at:r}}function Mz(e,t){let n=D(e?.at);if(n===null)return t.drop("threshold needs a number `at`");let r=L(e?.label,28)??D(e?.label);return _({at:n,label:r===null?void 0:r,tone:xg(e?.tone)})}function Rz(e,t){let n=D(e?.value);return n===null||n<0?t.drop("segment needs a number `value` of 0 or more"):_({value:n,label:L(e?.label,28),tone:xg(e?.tone)})}function jN(e,t){let n=L(e.title,40);if(!n)return t.drop("progress needs a title");let r=D(e.value);if(r===null&&e.value!==null)return t.drop("progress needs a numeric value");let a=D(e.goal);if(a===null&&e.goal!==null||a!==null&&a<=0)return t.drop("progress needs a goal above 0");let o=[];(Array.isArray(e.thresholds)?e.thresholds:[]).forEach((p,d)=>{let f=Mz(p,t.at("thresholds").at(d));f&&o.push(f)}),o.sort((p,d)=>p.at-d.at);let l=[],s=Array.isArray(e.steps)?e.steps:[];o.length&&s.length?t.at("steps").drop("thresholds replace steps"):(s.forEach((p,d)=>{let f=Ez(p,t.at("steps").at(d));f&&l.push(f)}),l.sort((p,d)=>p.at-d.at));let u=[];return(Array.isArray(e.segments)?e.segments:[]).forEach((p,d)=>{let f=Rz(p,t.at("segments").at(d));f&&u.push(f)}),_({type:"progress",title:n,value:r,goal:a,unit:L(e.unit,12),shape:Cz(e.shape),show_percent:e.show_percent===!0?!0:void 0,tone:xg(e.tone),steps:$(l,6,t,"checkpoints"),thresholds:o.length?$(o,6,t,"thresholds"):void 0,segments:u.length?$(u,5,t,"segments"):void 0})}var IN=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/,Bz=4,Oz=8,zz=3,_z=1e3,Lz=60,Dz=10;function YN(e,t){let n=Hz(e.t);if(!n)return t.drop("t needs a name (not a helper's) and to above 0");let r=new Set([n.name]),a=[],o=e.values&&typeof e.values=="object"&&!Array.isArray(e.values)?e.values:{};for(let[c,p]of Object.entries(o)){let d=D(p);if(!IN.test(c)||No(c)||r.has(c)||d===null){t.at("values").drop(`value "${c}" left out: a new name and a number, please`);continue}r.add(c),a.push([c,d])}let i=[];(te([e.inputs,e.sliders])??[]).forEach((c,p)=>{let d=Tm(c,t.at("inputs").at(p));if(d){if(r.has(d.id))return t.at("inputs").at(p).drop(`name "${d.id}" is used twice`);r.add(d.id),i.push(d)}});let l=e.view&&typeof e.view=="object"?e.view:{},s=[];if((te([l.piles,l.series,e.piles,e.series])??[]).forEach((c,p)=>{let d=$z(c,r,t.at("view").at("piles").at(p));d&&s.push(d)}),!s.length)return t.drop("simulate has no pile it can work out");let u=D(l.per);return _({type:"simulate",title:E([e.title],80),t:n,inputs:$(i,Bz,t,"inputs"),values:$(a,Oz,t,"values"),view:l.kind==="chart"?"chart":"dots",per:u!==null&&u>0?u:void 0,start:L(l.start,40),piles:$(s,zz,t,"piles"),unit:L(e.unit,12),source:L(e.source,120)})}function Hz(e){if(!e||typeof e!="object")return null;let t=L(e.name,24),n=D(e.to);if(!t||!IN.test(t)||No(t)||n===null||n<=0)return null;let r=D(e.step),a=Math.max(r!==null&&r>0?r:1,n/_z),o=D(e.speed),i=o!==null&&o>0?Math.min(Lz,n/o):Dz;return _({name:t,to:n,step:a,unit:L(e.unit,12),seconds:i})}function $z(e,t,n){let r=E([e?.name,e?.label],40),a=E([e?.formula,e?.expr],300);if(!r||!a)return n.drop("pile needs a name and a formula");try{let o=ia(la(a)).filter(i=>!t.has(i));if(o.length)return n.drop(`formula uses ${o.join(", ")}, which nothing gives`)}catch(o){return n.drop(`formula can't be read (${o.message})`)}return _({name:r,formula:a,adds:E([e.adds],40)})}var an=S(j(),1);var Ou=S(j(),1);function yg(e,t){return Math.round(Math.floor(e/t+1e-9)*t*1e9)/1e9}function GN(e,t){let n=[];for(let r=0;r*t<=e+1e-9;r++)n.push(yg(r*t,t));return n}function Ep(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1+1e-9?1:n<=2?2:n<=5?5:10)*t}function XN(e,t){return t>0?e!==void 0&&t/e<=600?e:Ep(t/(e===void 0?150:600)):e??1}function qN(e,t,n,r){let o=[t,...n.slice(0,r+1)].findIndex(i=>e<i);return o<0?r+1:o}var rn=S(N(),1),Uz=280,jz=14;function VN({piles:e,amounts:t,start:n,per:r,most:a,playing:o,unit:i,label:l}){let s=t.map(p=>Math.max(0,Math.round((p??0)/r))),u=Math.max(0,Math.round(n/r)),c=Math.max(1,...a.map(p=>Math.round(p/r)));return(0,rn.jsxs)(rn.Fragment,{children:[(0,rn.jsx)("div",{className:"hb-sim-piles",children:e.map((p,d)=>(0,rn.jsx)(Iz,{k:d,name:p.name,amount:t[d],counts:s,startDots:u,tallest:c,playing:o,unit:i},d))}),(0,rn.jsxs)("div",{className:"hb-legend",children:[(0,rn.jsxs)("span",{className:"hb-legend-item",children:[(0,rn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(0)}}),`${l??"Start"} (a dot is ${C(r,i,{full:!0})})`]}),e.map((p,d)=>(0,rn.jsxs)("span",{className:"hb-legend-item",children:[(0,rn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(d+1)}}),p.adds??p.name]},d))]})]})}function Iz({k:e,name:t,amount:n,counts:r,startDots:a,tallest:o,playing:i,unit:l}){let s=(0,Ou.useRef)(null),u=(0,Ou.useRef)([]),c=Wt(s),p=Cp(),d=r[e],f=Math.max(20,Math.floor(c/jz)),h=c/f,x=Math.ceil(o/f)*h,v=n===null?"\u2013":C(n,l,{full:!0});return(0,Ou.useEffect)(()=>{let g=s.current;if(!g)return;let b=i&&!Zl(),m=0,y=()=>{let w=Ap(g,x);if(!w)return;let k=performance.now(),T=[1,2,3,4].map(M=>Mi(g,`--hb-chart-${M}`));for(u.current.length=Math.min(u.current.length,d);u.current.length<d;)u.current.push(b?k:0);let O=!1;w.ctx.clearRect(0,0,w.width,w.height);for(let M=0;M<d;M++){let B=Math.min(1,(k-u.current[M])/Uz);B<1&&(O=!0),w.ctx.fillStyle=T[qN(M,a,r,e)],w.ctx.beginPath(),w.ctx.arc(M%f*h+h/2,w.height-(Math.floor(M/f)*h+h/2),h*.38*B,0,Math.PI*2),w.ctx.fill()}O&&(m=requestAnimationFrame(y))};return y(),()=>cancelAnimationFrame(m)},[d,r.join(),a,c,x,p]),(0,rn.jsxs)("div",{className:"hb-sim-pile",children:[(0,rn.jsx)("div",{className:"hb-sim-pile-name",children:t}),(0,rn.jsx)("div",{className:"hb-sim-amount",children:v}),(0,rn.jsx)("canvas",{ref:s,className:"hb-sim-canvas",style:{height:x},role:"img","aria-label":`${t}: ${v}, ${d} dots`})]})}var FN=S(j(),1);var vn=S(N(),1),zu=220,Ga={left:52,right:12,top:10,bottom:22};function ZN({piles:e,lines:t,times:n,index:r,unit:a}){let o=(0,FN.useRef)(null),i=Wt(o),l=n[n.length-1],s=Math.max(1e-9,...t.flat().map(b=>b??0)),u=Ep(s/4),c=Math.ceil(s/u)*u,p=Ep(l/5),d=b=>Ga.left+b/l*(i-Ga.left-Ga.right),f=b=>zu-Ga.bottom-b/c*(zu-Ga.top-Ga.bottom),h=Array.from({length:Math.round(c/u)+1},(b,m)=>m*u),x=Array.from({length:Math.floor(l/p+1e-9)+1},(b,m)=>m*p),v=n[r],g=e.map((b,m)=>`${b.name} ${KN(t[m][r],a)}`).join(", ");return(0,vn.jsxs)("div",{ref:o,className:"hb-sim-chart",children:[(0,vn.jsxs)("svg",{width:"100%",height:zu,viewBox:`0 0 ${i} ${zu}`,role:"img","aria-label":`Line chart at ${C(v)}: ${g}`,children:[h.map(b=>(0,vn.jsxs)("g",{children:[(0,vn.jsx)("line",{x1:Ga.left,x2:i-Ga.right,y1:f(b),y2:f(b),className:"hb-sim-grid"}),(0,vn.jsx)("text",{x:Ga.left-6,y:f(b)+4,textAnchor:"end",children:C(b,a)})]},b)),x.map(b=>(0,vn.jsx)("text",{x:d(b),y:zu-6,textAnchor:"middle",children:C(b)},b)),e.map((b,m)=>{let y=Co(t[m].slice(0,r+1).map((k,T)=>k===null?null:[d(n[T]),f(k)])),w=t[m][r];return(0,vn.jsxs)("g",{style:{color:oe(m+1)},children:[y.map((k,T)=>(0,vn.jsx)("polyline",{points:k.pts.map(([O,M])=>`${O.toFixed(1)},${M.toFixed(1)}`).join(" "),className:"hb-sim-line"},T)),w!==null&&(0,vn.jsx)("circle",{cx:d(v),cy:f(w),r:4.5,className:"hb-sim-point"})]},m)})]}),(0,vn.jsx)("div",{className:"hb-legend",children:e.map((b,m)=>(0,vn.jsxs)("span",{className:"hb-legend-item",children:[(0,vn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(m+1)}}),b.name,(0,vn.jsx)("span",{className:"hb-legend-value",children:KN(t[m][r],a)})]},m))})]})}function KN(e,t){return e==null?"\u2013":C(e,t,{full:!0})}var rt=S(N(),1);function PN(e){let{title:t,t:n,inputs:r,values:a,piles:o,unit:i,source:l}=e,s=(0,an.useRef)(null),u=(0,an.useRef)(n.to),[c,p]=sr({door:"identity",initial:()=>Object.fromEntries(r.map(A=>[A.id,A.value])),revive:A=>{if(!A||typeof A!="object"||Array.isArray(A))return null;let Y=new Set(r.map(je=>je.id)),ye={};for(let[je,I]of Object.entries(A))Y.has(je)&&typeof I=="number"&&isFinite(I)&&(ye[je]=I);return ye},stored:A=>A}),d=(0,an.useMemo)(()=>new Map(Object.entries(c)),[c]),[f,h]=sr({door:"identity",field:"~view",initial:()=>e.view,revive:A=>A==="dots"||A==="chart"?A:null,stored:A=>A}),[x,v]=(0,an.useState)(n.to),[g,b]=(0,an.useState)(!1),m=(0,an.useMemo)(()=>o.map(A=>la(A.formula)),[o]),y=(0,an.useMemo)(()=>new Map([...a,...d]),[a,d]),w=(0,an.useMemo)(()=>GN(n.to,n.step),[n]),k=(0,an.useMemo)(()=>QN(m,y,n.name,w),[m,y,n.name,w]),T=(0,an.useMemo)(()=>{let A=new Map([...a,...r.map(ye=>[ye.id,ye.max])]),Y=QN(m,A,n.name,[n.to]);return m.map((ye,je)=>Math.max(0,Y[je][0]??0,...k[je].map(I=>I??0)))},[m,a,r,k,n]),O=XN(e.per,T.reduce((A,Y)=>A+Y,0)),M=Math.round(x/n.step),B=k.map(A=>A[M]??null);Gz(g,()=>b(!1),u,n,v),Xz(s,g,()=>b(!1));function U(){if(g)return b(!1);u.current>=n.to&&(u.current=0,v(0)),b(!0)}function H(A){b(!1),u.current=A,v(A)}return(0,rt.jsxs)("div",{ref:s,className:"hb-card hb-sim",children:[(0,rt.jsxs)("div",{className:"hb-sim-head",children:[t&&(0,rt.jsx)("div",{className:"hb-card-title",children:(0,rt.jsx)(Q,{text:t})}),(0,rt.jsxs)("div",{className:"hb-sim-switch",role:"group","aria-label":"View",children:[(0,rt.jsx)("button",{type:"button","aria-pressed":f==="dots",onClick:()=>h("dots"),children:"Dots"}),(0,rt.jsx)("button",{type:"button","aria-pressed":f==="chart",onClick:()=>h("chart"),children:"Line chart"})]})]}),(0,rt.jsxs)("div",{className:"hb-sim-controls",children:[(0,rt.jsxs)("button",{type:"button",className:"hb-pill hb-pill-solid hb-sim-play",onClick:U,children:[(0,rt.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",children:(0,rt.jsx)("path",{d:g?"M7 5h3.5v14H7zM13.5 5H17v14h-3.5z":"M8 5.5v13l10.5-6.5z"})}),g?"Pause":"Play"]}),(0,rt.jsxs)("label",{className:"hb-calc-slider hb-sim-time",children:[(0,rt.jsxs)("span",{className:"hb-calc-head",children:[(0,rt.jsx)("span",{className:"hb-calc-label",children:n.unit?Yz(n.unit):n.name}),(0,rt.jsx)("span",{className:"hb-calc-value",children:`${C(x)} of ${C(n.to)}`})]}),(0,rt.jsx)("input",{type:"range",className:"hb-range",min:0,max:n.to,step:n.step,value:x,"aria-label":n.unit??n.name,onChange:A=>H(Number(A.target.value))})]}),r.map(A=>(0,rt.jsx)(Sm,{input:A,value:d.get(A.id)??A.value,onMove:Y=>p({...c,[A.id]:Y})},A.id))]}),f==="dots"?(0,rt.jsx)(VN,{piles:o,amounts:B,start:k[0][0]??0,per:O,most:T,playing:g,unit:i,label:e.start}):(0,rt.jsx)(ZN,{piles:o,lines:k,times:w,index:M,unit:i}),l&&(0,rt.jsx)(Gl,{text:l})]})}function Yz(e){return e.charAt(0).toUpperCase()+e.slice(1)}function QN(e,t,n,r){let a=jd(sm);return e.map(o=>r.map(i=>fi(o,new Map(t).set(n,i),a)))}function Gz(e,t,n,r,a){(0,an.useEffect)(()=>{if(!e)return;let o=performance.now(),i=requestAnimationFrame(function l(s){if(n.current=Math.min(r.to,n.current+(s-o)/1e3*(r.to/r.seconds)),o=s,a(yg(n.current,r.step)),n.current>=r.to)return t();i=requestAnimationFrame(l)});return()=>cancelAnimationFrame(i)},[e])}function Xz(e,t,n){(0,an.useEffect)(()=>{if(!t||!e.current||typeof IntersectionObserver>"u")return;let r=new IntersectionObserver(([a])=>{a.isIntersecting||n()});return r.observe(e.current),()=>r.disconnect()},[t])}function WN(e,t){let n=te([e.items,e.steps])??[],r=[];return n.forEach((a,o)=>{let i=E([a?.title,a?.label],80);if(!i){t.at("items").at(o).drop("step needs a title");return}let l=D(a.tick);r.push(_({title:i,text:E([a.text,a.body,a.description],600),node:So(a.node),image:ke(a.image),holds:qz(a.holds,t.at("items").at(o).at("holds")),send:a.send===!0?!0:void 0,tick:l!==null&&Number.isInteger(l)&&l>=1&&l<=20?l:void 0}))}),r.length?_({type:"steps",title:L(e.title,80),for:So(e.for)??So(e.flow),items:$(r,12,t,"steps")}):t.drop("steps has no titled step")}function qz(e,t){if(!e||typeof e!="object"||Array.isArray(e))return;let n={};for(let[r,a]of Object.entries(e).slice(0,10)){let o=So(r),i=o===void 0?void 0:ug(a,t.at(o));o!==void 0&&i!==void 0&&(n[o]=i)}return Object.keys(n).length?n:void 0}var ba=S(j(),1);var qt=S(N(),1);function JN({title:e,for:t,items:n}){let{externalResources:r}=(0,ba.useContext)(V),[a,o]=(0,ba.useState)(0),[i,l]=(0,ba.useState)(()=>new Set),s=rk(),u=(0,ba.useRef)(null),c=n[a],p=h=>o(Math.max(0,Math.min(n.length-1,h)));(0,ba.useEffect)(()=>{t!==void 0&&s(t,{steps:n,at:a,from:u.current}),u.current=a},[t,n,a,s]),(0,ba.useEffect)(()=>()=>{t!==void 0&&s(t,void 0)},[t,s]);function d(h){if(h.key==="ArrowRight")p(a+1);else if(h.key==="ArrowLeft")p(a-1);else return;h.preventDefault()}let f=r&&c.image&&!i.has(a)?c.image:void 0;return(0,qt.jsxs)("div",{className:"hb-card hb-steps",role:"group","aria-label":e??"Steps",onKeyDown:d,children:[(0,qt.jsxs)("div",{className:"hb-steps-head",children:[e&&(0,qt.jsx)("div",{className:"hb-card-title",children:e}),(0,qt.jsx)("span",{className:"hb-steps-place",children:`${a+1} of ${n.length}`})]}),(0,qt.jsxs)("div",{className:"hb-steps-body","aria-live":"polite",children:[(0,qt.jsx)("div",{className:"hb-steps-title",children:c.title}),c.text&&(0,qt.jsx)("p",{className:"hb-steps-text",children:(0,qt.jsx)(Q,{text:c.text})}),f&&(0,qt.jsx)("img",{className:"hb-steps-photo",src:f,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(h=>new Set(h).add(a))},a)]}),(0,qt.jsxs)("div",{className:"hb-steps-foot",children:[(0,qt.jsx)("div",{className:"hb-steps-dots",children:n.map((h,x)=>(0,qt.jsx)("button",{type:"button",className:x===a?"hb-steps-dot hb-steps-dot-on":"hb-steps-dot","aria-label":`Step ${x+1}: ${h.title}`,"aria-current":x===a?"step":void 0,onClick:()=>p(x)},x))}),(0,qt.jsxs)("div",{className:"hb-steps-moves",children:[(0,qt.jsx)("button",{type:"button",className:"hb-pill",disabled:a===0,onClick:()=>p(a-1),children:"Back"}),(0,qt.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:a===n.length-1,onClick:()=>p(a+1),children:"Next"})]})]})]})}function e4(e,t){let n=D(e.count);if(n===null)return t.drop("streak needs a numeric count");let r=[];(Array.isArray(e.days)?e.days:[]).forEach((l,s)=>{let u=L(l?.label,4);if(!u){t.at("days").at(s).drop("day has no label");return}r.push(_({label:u,date:L(l.date,3),done:l.done===!0,today:l.today===!0}))});let o=L(e.label,30)??"Current streak",i=L(e.unit,12)??"days";return{type:"streak",count:n,label:o,unit:i,days:$(r,7,t,"days")}}var Vt=S(N(),1);function Vz(e,t){return e===1&&t.endsWith("s")?t.slice(0,-1):t}function t4({count:e,label:t,unit:n,days:r}){return(0,Vt.jsxs)("div",{className:"hb-card hb-streak",children:[(0,Vt.jsxs)("div",{className:"hb-streak-head",children:[(0,Vt.jsxs)("div",{children:[(0,Vt.jsx)("div",{className:"hb-streak-label",children:t}),(0,Vt.jsxs)("div",{className:"hb-streak-count",children:[dt(e,{digits:3})," ",(0,Vt.jsx)("span",{children:Vz(e,n)})]})]}),(0,Vt.jsx)("span",{className:"hb-streak-medal",children:(0,Vt.jsx)(he,{name:"star",size:24,stroke:2.4})})]}),r.length>0&&(0,Vt.jsx)("div",{className:"hb-streak-week",style:{gridTemplateColumns:`repeat(${r.length}, minmax(0, 1fr))`},children:r.map((a,o)=>(0,Vt.jsxs)("div",{className:a.today?"hb-streak-day hb-streak-today":"hb-streak-day",children:[(0,Vt.jsx)("span",{className:"hb-streak-day-label",children:a.label}),a.done?(0,Vt.jsx)("span",{className:"hb-streak-done",children:(0,Vt.jsx)(he,{name:"check",size:15,stroke:2.6})}):(0,Vt.jsx)("span",{className:"hb-streak-date",children:a.date??"\xB7"}),(0,Vt.jsx)("span",{className:"hb-streak-dot"})]},o))})]})}var Kz=8,vg=120,Fz=["title","label","name","caption","text"],Zz=["subtitle","value","text","caption","note","description"];function Qz(e){let t=nu(e,vg);if(t===e)return t;let n=e.slice(0,vg-1),r=n.search(/\s\S*$/);if(r>vg/2)return t;let a=n.slice(0,Math.max(r,0)).replace(/[\s,;:.–—-]+$/,"");return a?`${a}\u2026`:""}function n4(e,t,n,r){let a=te([e.items,e.tiles]);if(!a)return t.drop("tiles needs items");let o=[];return a.forEach((i,l)=>{let s=Pz(i);if(!s){t.at("items").at(l).drop("tile has no title");return}if(ze(s.ask)||ze(s.run)){t.at("items").at(l).drop(fn);return}o.push({...s,...qe(i,t.at("items").at(l),n,r)})}),o.length?{type:"tiles",items:$(o,Kz,t,"tiles")}:t.drop("tiles has no item with a title")}function Pz(e){if(!e||typeof e!="object")return null;let t=Fz.find(a=>L(e[a])!==void 0);if(!t)return null;let n=[];for(let a of Zz){let o=na(e[a],1/0);a!==t&&o!==void 0&&n.push(o)}let r=n.length&&Qz(n.join(" \xB7 "))||void 0;return _({title:L(e[t],40),subtitle:r,image:ke(e.image),icon:ko(e.icon),ask:L(e.ask,300),run:L(e.run,300)})}var _u=S(j(),1);var vt=S(N(),1),r4=[1,4,8,3,6];function a4({items:e}){return(0,vt.jsx)("div",{className:"hb-tiles",children:e.map((t,n)=>(0,vt.jsx)(Jz,{tile:t,wash:r4[n%r4.length],id:`items.${n}`},n))})}function Wz(e,t,n){if(e.run)return()=>t(e.run);if(e.ask)return()=>n(e.ask)}function Jz({tile:e,wash:t,id:n}){let{send:r,fill:a}=(0,_u.useContext)(ue),{externalResources:o,chatActions:i}=(0,_u.useContext)(V),l=Xe({info:e.info,title:e.infoTitle??e.title,id:n}),[s,u]=(0,_u.useState)(!1),c=Wz(e,r,a),p=`var(--hb-chart-${t})`,d=(0,vt.jsxs)(vt.Fragment,{children:[o&&e.image&&!s&&(0,vt.jsx)("img",{src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>u(!0)}),e.icon&&(0,vt.jsx)("span",{className:"hb-tile-icon",children:(0,vt.jsx)(he,{name:e.icon,size:18,stroke:2.2})}),(0,vt.jsxs)("span",{className:"hb-tile-text",children:[(0,vt.jsx)("span",{className:"hb-tile-title",children:e.title}),e.subtitle&&(0,vt.jsx)("span",{className:"hb-tile-subtitle",children:e.subtitle})]})]}),f={background:`linear-gradient(140deg, ${p}, color-mix(in srgb, ${p} 55%, #140c24))`},h=l.has&&!c?l.open:void 0,x=c?(0,vt.jsx)("button",{type:"button",className:"hb-tile",disabled:!i,onClick:i?c:void 0,title:i?e.run:"No chat here.",style:f,children:d}):(0,vt.jsx)("div",{className:h?"hb-tile hb-tile-static hb-tile-open":"hb-tile hb-tile-static",style:f,onClick:h,children:d});return l.has?(0,vt.jsxs)(vt.Fragment,{children:[(0,vt.jsxs)("div",{className:"hb-tile-cell",children:[x,l.mark]}),(0,vt.jsx)(mr,{peek:l.peek})]}):x}var o4=12;function i4(e,t,n,r){let a=e_(e,t);if(!a)return t.drop("timeline needs groups");let o=[];return a.forEach(({group:i,at:l})=>{let s=te([i?.items,i?.events,i?.stops,i?.steps]);if(!s){l.drop("group has no items list");return}let u=[];if(s.forEach((c,p)=>{let d=t_(c);if(!d){l.at("items").at(p).drop("stop has no title");return}u.push({...d,...qe(c,l.at("items").at(p),n,r)})}),!u.length){l.drop("group has no stop with a title");return}o.push({label:L(i.label,50)??"",items:$(u,12,l,"stops")})}),o.length?_({type:"timeline",title:L(e.title,60),groups:$(o,14,t,"groups")}):t.drop("timeline has no group with a stop")}function e_(e,t){if(Array.isArray(e.groups))return e.groups.map((r,a)=>({group:r,at:t.at("groups").at(a)}));let n=te([e.events,e.items,e.steps,e.stops]);return n?[{group:{label:"",items:n},at:t}]:null}function t_(e){if(!e||typeof e!="object")return null;let t=E([e.title,e.name,e.label,e.activity,e.event],80),n=L(e.time,60),r=it([e.note,e.text,e.description,e.detail],160);return!t&&n&&n.length>o4&&(t=n,n=void 0),t?_({time:n?.slice(0,o4),title:t,place:E([e.place,e.location],60),note:r,icon:ko(e.icon)}):null}var wt=S(N(),1),wg=e=>`${Math.round(e)}\xB0`;function n_({counts:e}){let t=[];e.need?(e.overdue&&t.push((0,wt.jsxs)("span",{className:"hb-brief-bad",children:[e.overdue," overdue"]},"o")),t.push((0,wt.jsxs)("span",{children:[e.need," need you"]},"n"))):t.push((0,wt.jsx)("span",{children:"Nothing needs you today"},"n"));let n=e.handled?(0,wt.jsxs)("span",{className:"hb-brief-good",children:["\u2713 ",e.handled," handled"]}):null,r=t.flatMap((a,o)=>o?[", ",a]:[a]);return(0,wt.jsxs)("p",{className:"hb-brief-line",children:[r,n&&(0,wt.jsxs)(wt.Fragment,{children:[", and ",n]}),"."]})}function l4({greeting:e,date:t,place:n,temp:r,condition:a,high:o,low:i,sky:l,counts:s}){let u=[o!==void 0?`H ${wg(o)}`:null,i!==void 0?`L ${wg(i)}`:null].filter(Boolean).join(" \xB7 ");return(0,wt.jsxs)("section",{className:`hb-brief hb-brief-${l}`,children:[(0,wt.jsxs)("div",{className:"hb-brief-top",children:[(0,wt.jsxs)("div",{className:"hb-brief-hello",children:[(t||n)&&(0,wt.jsx)("span",{className:"hb-brief-date",children:[t,n].filter(Boolean).join(" \xB7 ")}),(0,wt.jsx)("h2",{children:e})]}),r!==void 0&&(0,wt.jsxs)("div",{className:"hb-brief-wx",children:[(0,wt.jsx)("span",{className:"hb-brief-temp",children:wg(r)}),(0,wt.jsx)("span",{className:"hb-brief-sky",children:[a,u].filter(Boolean).join(" \xB7 ")})]})]}),(0,wt.jsx)(n_,{counts:s})]})}var r_=["clear","cloud","rain","snow","storm","fog","night"],kg=e=>{let t=D(e);return t!==null&&t>=0?Math.floor(t):0};function s4(e,t){let n=E([e.greeting],80);if(!n)return t.drop("briefing needs a greeting");let r=e.counts??{};return _({type:"briefing",greeting:n,date:E([e.date],40),place:E([e.place],60),temp:D(e.temp)??void 0,condition:E([e.condition],40),high:D(e.high)??void 0,low:D(e.low)??void 0,sky:r_.includes(e.sky)?e.sky:"clear",counts:{overdue:kg(r.overdue),need:kg(r.need),handled:kg(r.handled)}})}var Bi=S(j(),1);var on=S(N(),1);function a_({idea:e,group:t}){let{fill:n}=(0,Bi.useContext)(ue),{externalResources:r,chatActions:a}=(0,Bi.useContext)(V),[o,i]=(0,Bi.useState)(!1);return(0,on.jsxs)("button",{type:"button",className:"hb-prep-idea",disabled:!a,onClick:a?()=>n(`Tell me more about ${e.title} for ${t}`):void 0,children:[r&&!o&&(0,on.jsx)("img",{src:e.photo,alt:"",loading:"lazy",onError:()=>i(!0)}),(0,on.jsxs)("span",{className:"hb-prep-cap",children:[e.title,e.note&&(0,on.jsx)("small",{children:e.note})]})]})}function o_({group:e}){let{fill:t}=(0,Bi.useContext)(ue),{chatActions:n}=(0,Bi.useContext)(V);return(0,on.jsxs)("article",{className:"hb-prep-group",children:[(0,on.jsxs)("div",{className:"hb-prep-head",children:[(0,on.jsx)("span",{className:"hb-prep-title",children:e.title}),e.date&&(0,on.jsx)("span",{className:"hb-prep-date",children:e.date})]}),(0,on.jsx)("div",{className:"hb-prep-grid",children:e.ideas.map((r,a)=>(0,on.jsx)(a_,{idea:r,group:e.title},a))}),e.ask&&(0,on.jsx)("button",{type:"button",className:"hb-prep-ask",disabled:!n,onClick:n?()=>t(e.ask.text):void 0,children:e.ask.label})]})}function u4({groups:e}){return(0,on.jsxs)("div",{className:"hb-prep",children:[(0,on.jsx)("span",{className:"hb-prep-label",children:"Prepared for you"}),e.map((t,n)=>(0,on.jsx)(o_,{group:t},n))]})}function c4(e,t){let n=[];return(Array.isArray(e.groups)?e.groups:[]).slice(0,2).forEach((r,a)=>{let o=E([r?.title],60),i=(Array.isArray(r?.ideas)?r.ideas:[]).map(u=>{let c=E([u?.title],40),p=ke(u?.photo);return!c||!p||ze(c)?null:_({title:c,note:E([u?.note],80),photo:p,link:ke(u?.link)})}).filter(Boolean).slice(0,4);if(!o||i.length<2){t.at("groups").at(a).drop("a group needs a title and 2-4 ideas");return}let l=E([r?.ask?.label],40),s=E([r?.ask?.text],160);n.push(_({title:o,date:E([r?.date],30),ideas:i,ask:l&&s&&!ze(s)?{label:l,text:s}:void 0}))}),n.length?{type:"prepared",groups:n}:t.drop("prepared has no group with ideas")}var i_=["overdue","today","soon","open"],l_=["closed","tracking","protected"],d4=(e,t,n)=>(Array.isArray(e)?e:[]).map(r=>E([r],n)).filter(r=>!!r).slice(0,t);function p4(e){if(!e||typeof e!="object")return;let t=_({from:E([e.from],120),received:E([e.received],40),about:d4(e.about,4,60),trail:d4(e.trail,8,80)});return t.from||t.about.length||t.trail.length?t:void 0}function f4(e,t){let n=[];(Array.isArray(e.need)?e.need:[]).slice(0,20).forEach((a,o)=>{let i=E([a?.id],40),l=E([a?.title],80);if(!i||!l){t.at("need").at(o).drop("card needs an id and a title");return}let s=E([a?.help],120),u=ke(a?.link?.url),c=E([a?.link?.label],40);n.push(_({id:i,title:l,amount:E([a?.amount],20),state:i_.includes(a?.state)?a.state:"open",stateText:E([a?.stateText],60),help:s&&!ze(s)?s:void 0,link:u&&c?{label:c,url:u}:void 0,details:p4(a?.details)}))});let r=[];return(Array.isArray(e.handled)?e.handled:[]).slice(0,6).forEach((a,o)=>{let i=E([a?.id],40),l=E([a?.title],80);if(!i||!l||!l_.includes(a?.kind)){t.at("handled").at(o).drop("row needs an id, a title, a kind");return}r.push(_({id:i,title:l,amount:E([a?.amount],20),kind:a.kind,verb:E([a?.verb],30)??"",why:E([a?.why],120),reopen:a?.reopen===!0?!0:void 0,details:p4(a?.details)}))}),{type:"tracker",need:n,handled:r}}var Tr=S(j(),1);var F=S(N(),1),h4="hermes-genui.tracker.view",Sg="hermes-genui.tracker.handled";function Tg(e){try{return localStorage.getItem(e)}catch{return null}}function b4(e,t){try{localStorage.setItem(e,t)}catch{}}function m4({d:e}){return e?(0,F.jsxs)("details",{className:"hb-tr-details",children:[(0,F.jsx)("summary",{children:"Details"}),(0,F.jsxs)("dl",{children:[e.from&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("dt",{children:"From"}),(0,F.jsx)("dd",{children:e.from})]}),e.received&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("dt",{children:"Received"}),(0,F.jsx)("dd",{children:e.received})]}),e.about.length>0&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("dt",{children:"About"}),(0,F.jsx)("dd",{children:e.about.join(" \xB7 ")})]}),e.trail.length>0&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("dt",{children:"So far"}),(0,F.jsx)("dd",{children:e.trail.join(" \u2192 ")})]})]})]}):null}function s_({card:e}){let{fill:t}=(0,Tr.useContext)(ue),{externalResources:n,chatActions:r}=(0,Tr.useContext)(V);return(0,F.jsxs)("article",{className:`hb-tr-card hb-tr-${e.state}`,children:[(0,F.jsxs)("div",{className:"hb-tr-top",children:[(0,F.jsx)("span",{className:"hb-tr-title",children:e.title}),e.amount&&(0,F.jsx)("span",{className:"hb-tr-amount",children:e.amount})]}),e.stateText&&(0,F.jsx)("span",{className:`hb-tr-pill hb-tr-pill-${e.state}`,children:e.stateText}),(e.link||e.help)&&(0,F.jsxs)("div",{className:"hb-tr-acts",children:[e.link&&(n?(0,F.jsxs)("a",{className:"hb-tr-go",href:e.link.url,target:"_blank",rel:"noreferrer",children:[e.link.label," \u2197"]}):(0,F.jsxs)("span",{children:[e.link.label," (link unavailable)"]})),e.help&&(0,F.jsx)("button",{type:"button",className:"hb-tr-help",disabled:!r,onClick:r?()=>t(e.help):void 0,children:e.help})]}),(0,F.jsx)(m4,{d:e.details})]})}function u_({row:e,onReopen:t}){let{trackerManagement:n}=(0,Tr.useContext)(V);return(0,F.jsxs)("article",{className:`hb-tr-row hb-tr-${e.kind}`,children:[(0,F.jsxs)("div",{className:"hb-tr-top",children:[(0,F.jsxs)("span",{className:"hb-tr-title",children:[e.title,e.amount?` \xB7 ${e.amount}`:""]}),(0,F.jsx)("span",{className:"hb-tr-verb",children:e.kind==="closed"?`\u2713 ${e.verb}`:e.verb})]}),e.why&&(0,F.jsx)("span",{className:"hb-tr-why",children:e.why}),n&&e.reopen&&(0,F.jsx)("button",{type:"button",className:"hb-tr-link",onClick:()=>t(e.id),children:"Reopen"}),(0,F.jsx)(m4,{d:e.details})]})}function g4({need:e,handled:t}){let{rest:n}=(0,Tr.useContext)(ue),{trackerManagement:r}=(0,Tr.useContext)(V),[a,o]=(0,Tr.useState)(()=>r&&Tg(h4)==="done"?"done":"need"),[i,l]=(0,Tr.useState)([]),[s,u]=(0,Tr.useState)(!1),c=r?t.filter(h=>!i.includes(h.id)):t;(0,Tr.useEffect)(()=>{if(!r)return;let h=Number(Tg(Sg));b4(Sg,String(t.length)),Tg(Sg)!==null&&Number.isFinite(h)&&t.length>h&&h>0&&u(!0)},[t.length,r]);let p=h=>{o(h),r&&b4(h4,h)},d=h=>{r&&(l(x=>[...x,h]),n?.(`/assistant/items/${h}`,{method:"POST",body:{status:"suggested"}}))},f=e.some(h=>h.state==="overdue");return(0,F.jsxs)("div",{className:"hb-tr",children:[!r&&(0,F.jsx)("div",{className:"hb-text",role:"note",children:"Tracker snapshot. Reopening items is unavailable in this view."}),(0,F.jsxs)("div",{className:"hb-tr-switch",role:"tablist","aria-label":"Needs you or handled",children:[(0,F.jsxs)("button",{type:"button",role:"tab","aria-selected":a==="need",onClick:()=>p("need"),children:["Needs you ",(0,F.jsx)("span",{className:`hb-tr-badge${f?" hb-tr-badge-red":""}`,children:e.length})]}),(0,F.jsxs)("button",{type:"button",role:"tab","aria-selected":a==="done",onClick:()=>p("done"),children:["Handled ",(0,F.jsxs)("span",{className:`hb-tr-badge hb-tr-badge-green${r&&s?" hb-tr-pulse":""}`,children:["\u2713 ",c.length]})]})]}),(0,F.jsx)("div",{className:"hb-tr-list",role:"tabpanel",children:a==="need"?e.length?e.map(h=>(0,F.jsx)(s_,{card:h},h.id)):(0,F.jsx)("p",{className:"hb-tr-empty",children:"Nothing needs you right now."}):c.length?c.map(h=>(0,F.jsx)(u_,{row:h,onReopen:d},h.id)):(0,F.jsx)("p",{className:"hb-tr-empty",children:"When a payment, renewal or delivery mail arrives, it lands here with the reason."})})]})}var at=S(N(),1);function x4({title:e,groups:t}){return(0,at.jsxs)("div",{className:"hb-card hb-timeline",children:[e&&(0,at.jsx)("div",{className:"hb-card-title",children:e}),t.map((n,r)=>(0,at.jsxs)("div",{className:"hb-timeline-group",children:[n.label&&(0,at.jsx)("span",{className:"hb-chip hb-chip-soft",children:n.label}),n.items.map((a,o)=>(0,at.jsx)(c_,{stop:a,last:o===n.items.length-1,id:`groups.${r}.items.${o}`},o))]},r))]})}function c_({stop:e,last:t,id:n}){let r=Xe({info:e.info,title:e.infoTitle??e.title,meta:[e.time,e.place].filter(Boolean).join(" \xB7 ")||void 0,id:n}),a=(0,at.jsxs)("div",{className:r.has?"hb-stop hb-stop-open":"hb-stop",onClick:r.has?r.open:void 0,children:[(0,at.jsx)("span",{className:"hb-stop-time",children:e.time??""}),(0,at.jsxs)("span",{className:"hb-stop-rail",children:[(0,at.jsx)("span",{className:"hb-stop-dot",children:e.icon?(0,at.jsx)(he,{name:e.icon,size:12,stroke:2.4}):(0,at.jsx)("span",{className:"hb-stop-pip"})}),!t&&(0,at.jsx)("span",{className:"hb-stop-line"})]}),(0,at.jsxs)("div",{className:t?"hb-stop-body":"hb-stop-body hb-stop-body-gap",children:[(0,at.jsxs)("div",{className:"hb-stop-title",children:[e.title,r.mark]}),e.place&&(0,at.jsxs)("div",{className:"hb-stop-place",children:[(0,at.jsx)(he,{name:"pin",size:12,stroke:2.2}),e.place]}),e.note&&(0,at.jsx)("div",{className:"hb-stop-note",children:e.note})]})]});return(0,at.jsxs)(at.Fragment,{children:[a,r.peek]})}var W=S(N(),1);var Jl={chart:{read:fp,Component:({block:e})=>(0,W.jsx)(jl,{spec:e.spec,pointInfo:e.pointInfo})},kpis:{read:lT,Component:({block:e})=>(0,W.jsx)($S,{items:e.items})},source:{read:bp,Component:({block:e})=>(0,W.jsx)(Gl,{...e})},timeline:{read:i4,Component:({block:e})=>(0,W.jsx)(x4,{...e})},images:{read:yN,Component:({block:e})=>(0,W.jsx)(iS,{block:e})},callout:{read:TT,Component:({block:e})=>(0,W.jsx)(CS,{...e})},calendar_add:{read:wS,Component:({block:e})=>(0,W.jsx)(yS,{...e})},person:{read:SS,Component:({block:e})=>(0,W.jsx)(kS,{...e})},quote:{read:AS,Component:({block:e})=>(0,W.jsx)(NS,{...e})},calendar:{read:xS,Component:({block:e})=>(0,W.jsx)(dS,{...e})},upnext:{read:OS,Component:({block:e})=>(0,W.jsx)(BS,{...e})},weather:{read:_S,Component:({block:e})=>(0,W.jsx)(zS,{...e})},widget:{read:yT,Component:({block:e})=>(0,W.jsx)(ST,{block:e})},briefing:{read:s4,Component:({block:e})=>(0,W.jsx)(l4,{...e})},tracker:{read:f4,Component:({block:e})=>(0,W.jsx)(g4,{...e})},prepared:{read:c4,Component:({block:e})=>(0,W.jsx)(u4,{...e})},table:{read:mp,Component:({block:e})=>(0,W.jsx)(lp,{...e})},list:{read:DN,Component:({block:e})=>(0,W.jsx)(MN,{...e})},progress:{read:jN,Component:({block:e})=>(0,W.jsx)(UN,{...e})},streak:{read:e4,Component:({block:e})=>(0,W.jsx)(t4,{...e})},heatmap:{read:xN,Component:({block:e})=>(0,W.jsx)(bN,{...e})},flip:{read:FT,Component:({block:e})=>(0,W.jsx)(KT,{...e})},flow:{read:JT,Component:({block:e})=>(0,W.jsx)(WT,{...e})},steps:{read:WN,Component:({block:e})=>(0,W.jsx)(JN,{...e})},layers:{read:LN,Component:({block:e})=>(0,W.jsx)(_N,{...e})},heading:{read:Tk,Component:({block:e})=>(0,W.jsx)(yk,{text:e.text})},text:{read:Nk,Component:({block:e})=>(0,W.jsx)(vk,{text:e.text})},stat:{read:hp,Component:({block:e})=>(0,W.jsx)(Yl,{item:e})},divider:{read:Ak,Component:()=>(0,W.jsx)(wk,{})},badge:{read:Ck,Component:({block:e})=>(0,W.jsx)(kk,{...e})},link:{read:Ek,Component:({block:e})=>(0,W.jsx)(Cd,{...e})},image:{read:Mk,Component:({block:e})=>(0,W.jsx)(Sk,{...e})},bar:{read:Md,Component:({block:e})=>(0,W.jsx)(Ed,{...e})},actions:{read:bk,Component:({block:e})=>(0,W.jsx)(fk,{items:e.items})},button:{read:mk,Component:({block:e})=>(0,W.jsx)(hk,{...e})},tiles:{read:n4,Component:({block:e})=>(0,W.jsx)(a4,{items:e.items})},cards:{read:OT,Component:({block:e})=>(0,W.jsx)(ET,{...e})},tasks:{read:LT,Component:({block:e})=>(0,W.jsx)(_T,{...e})},result:{read:$T,Component:({block:e})=>(0,W.jsx)(HT,{...e})},suggestions:{read:jT,Component:({block:e})=>(0,W.jsx)(UT,{...e})},checklist:{read:qT,Component:({block:e})=>(0,W.jsx)(GT,{...e})},calculator:{read:nS,Component:({block:e})=>(0,W.jsx)(tS,{...e})},simulate:{read:YN,Component:({block:e})=>(0,W.jsx)(PN,{...e})},form:{read:oN,Component:({block:e})=>(0,W.jsx)(pN,{...e})},row:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(wN,{kinds:e.children.map(n=>n.type),children:t(e.children)})},section:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(TN,{title:e.title,collapsed:e.collapsed,children:t(e.children)})},grid:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(kN,{children:t(e.children)})},columns:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(SN,{children:t(e.children)})},tabs:{read:mg,Component:({block:e,draw:t})=>(0,W.jsx)(NN,{labels:e.tabs.map(n=>n.label),badges:e.tabs.map(n=>n.badge),panel:n=>t(e.tabs[n].children)})}};var zi=S(j(),1);var Oi=S(N(),1),d_="Pending\u2026";function y4({items:e}){let{send:t}=(0,zi.useContext)(ue),{chatActions:n}=(0,zi.useContext)(V),[r,a]=(0,zi.useState)(null),o=(0,zi.useRef)(0);return(0,Oi.jsxs)("div",{className:"hb-followups",children:[e.map((i,l)=>(0,Oi.jsxs)("button",{type:"button",className:"hb-pill",title:n?i.run:"No chat here.",disabled:!n,onClick:async()=>{if(!n)return;let s=++o.current;a("pending");let u="unknown";try{let c=await t(i.run,{force:!0});typeof c=="string"&&Object.prototype.hasOwnProperty.call(zr,c)&&(u=c)}catch{}s===o.current&&a(u)},children:[(0,Oi.jsx)(he,{name:"spark",size:14,stroke:2.2}),(0,Oi.jsx)("span",{className:"hb-followup-label",children:i.label})]},l)),(0,Oi.jsx)("span",{className:"hb-followups-said",role:"status","aria-live":"polite",children:n?r==="pending"?d_:r?zr[r]:"":""})]})}var pV=Object.keys(Jl);function Mp(e){let t=e,n,r,a,o,i,l,s=new zl;Ng(t)&&Array.isArray(t.blocks)&&(typeof t.type!="string"&&(n=lk(t.version),r=L(t.updated_at,40),a=p_(t.links,s.at("links")),o=ru(t.align),i=ru(t.text_align),l=f_(t.follow_ups,s.at("follow_ups"))),t=t.blocks),Ng(t)&&typeof t.type=="string"&&(t=[t]);let u=[];Array.isArray(t)&&t.forEach((p,d)=>{u.push(...Ag(p,s.at(d),0))});let c={blocks:u,dropped:s.dropped};return n!==void 0&&(c.version=n),r!==void 0&&(c.updatedAt=r),a!==void 0&&(c.links=a),o!==void 0&&(c.align=o),i!==void 0&&(c.textAlign=i),l!==void 0&&(c.followUps=l),c}function Cg(e){return e.align}function Eg(e){return e.text_align}function Ng(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function p_(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((a,o)=>{let i=ik(typeof a=="string"?a:a?.id);if(!i){t.at(o).drop("a link must name a board by its address");return}let l=typeof a=="object"&&a!==null?L(a.note,80):void 0;n.push(l?{id:i,note:l}:{id:i})});let r=$(n,3,t,"links");return r.length?r:void 0}function f_(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((a,o)=>{let i=E([a?.label,a?.text],1/0),l=E([a?.run,a?.ask,a?.message],1/0);if(!i||!l){t.at(o).drop("button needs a label and a run message");return}if(ze(l)){t.at(o).drop(fn);return}n.push({label:i,run:l})});let r=$(n,4,t,"follow-ups");return r.length?r:void 0}function Ag(e,t,n){if(!Ng(e))return t.drop("not a block object"),[];let r=e.type;if(fS()&&_m(r,t))return[];let a=Object.hasOwn(Jl,r)?Jl[r]:void 0;if(!a)return t.drop(`unknown type "${r}"`),[];let o=a.read(e,t,n,Ag);if(!o)return[];let i=Array.isArray(o)?o:[o];e.info!=null&&tp.has(r)?t.at("info").drop(`${r} takes no details of its own`):i.length===1&&Object.assign(i[0],qe(e,t,n,Ag));let l=ru(e.align);if(l)for(let u of i)Cg(u)===void 0&&Object.assign(u,{align:l});let s=ru(e.text_align);if(s)for(let u of i)Eg(u)===void 0&&Object.assign(u,{text_align:s});return i}var ht=S(j(),1);var h_=24,b_=8,Rp=(e,t,n)=>Math.max(t,Math.min(n,e));function v4(e,t,n,r,a=8,o=b_){let i=Math.max(t.left,r.left)+o,l=Math.max(t.top,r.top)+o,s=Math.min(t.left+t.width,r.left+r.width)-o,u=Math.min(t.top+t.height,r.top+r.height)-o,{width:c,height:p}=n,d=e.left+e.width/2,f=e.top+e.height/2,h=(b,m)=>b>=i&&m>=l&&b+c<=s&&m+p<=u,x=(b,m,y)=>h(m,y)?{side:b,left:m-t.left,top:y-t.top}:null,v=Rp(f-h_,l,u-p),g=Rp(d-c/2,i,s-c);return x("right",e.left+e.width+a,v)??x("left",e.left-a-c,v)??x("below",g,e.top+e.height+a)??x("above",g,e.top-a-p)}function w4(e){let t=e.find(mm),n=r=>r.type==="chart"||r.type==="table"&&r!==t||(r.type==="row"||r.type==="section")&&r.children.some(n);return e.some(n)?480:340}var _i=S(N(),1);function T4(){let e=(0,ht.useContext)(wi);(0,ht.useContext)(Cm);let t=e?.open;return!e?.wide||!t||t.mode!=="panel"||!t.anchor.isConnected?null:(0,_i.jsx)(x_,{open:t,onClose:e.close,onNoRoom:e.showPeek},t.opening)}var k4=18,S4=({left:e,top:t,width:n,height:r})=>({left:e,top:t,width:n,height:r});function m_(e){let t=e.lastIndexOf("#");return t>0?e.slice(0,t):null}var g_=(e,t)=>e.side===t.side&&e.left===t.left&&e.top===t.top&&e.notch===t.notch;function x_({open:e,onClose:t,onNoRoom:n}){let r=(0,ht.useRef)(null),a=(0,ht.useRef)(null),o=(0,ht.useId)(),[i,l]=(0,ht.useState)(null),s=(0,ht.useRef)(e.anchor);s.current=e.anchor,(0,ht.useLayoutEffect)(()=>{let d=r.current,f=d?.parentElement;if(!d||!f||!e.anchor.isConnected)return;let h=e.anchor.getBoundingClientRect(),x=f.getBoundingClientRect(),v=d.getBoundingClientRect(),g={left:0,top:0,width:window.innerWidth,height:window.innerHeight},b=v4(S4(h),S4(x),{width:v.width,height:v.height},g);if(!b){n(e.id);return}let m=b.side==="right"||b.side==="left",y=m?h.top+h.height/2-x.top-b.top:h.left+h.width/2-x.left-b.left,w={...b,notch:Rp(y,k4,(m?v.height:v.width)-k4)};l(k=>k&&g_(k,w)?k:w)});let[,u]=(0,ht.useReducer)(d=>d+1,0);(0,ht.useEffect)(()=>{let d=f=>{let h=r.current,x=h?.parentElement;x&&f.target instanceof Node&&x.contains(f.target)&&!h.contains(f.target)&&u()};return window.addEventListener("scroll",d,!0),window.addEventListener("resize",u),()=>{window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",u)}},[]);let c=i!==null;(0,ht.useLayoutEffect)(()=>{c&&a.current?.focus({preventScroll:!0})},[c]),(0,ht.useLayoutEffect)(()=>{let d=r.current;return()=>{let f=s.current;d?.contains(document.activeElement)&&f.isConnected&&f.focus({preventScroll:!0})}},[]),(0,ht.useEffect)(()=>{let d=Mo(),f=x=>{x.key!=="Escape"||!ua(d)||(x.stopImmediatePropagation(),t())},h=x=>{if(!ua(d))return;let v=x.target;v&&(r.current?.contains(v)||s.current.contains(v))||t()};return window.addEventListener("keydown",f),document.addEventListener("pointerdown",h,!0),()=>{window.removeEventListener("keydown",f),document.removeEventListener("pointerdown",h,!0),Ro(d)}},[t]);let p={width:w4(e.info),left:i?.left??0,top:i?.top??0,...i?{"--hb-info-notch":`${i.notch}px`}:{visibility:"hidden"}};return(0,_i.jsxs)("div",{ref:r,className:"hb-info-panel",role:"dialog","aria-modal":"false","aria-labelledby":o,"data-side":i?.side,style:p,children:[(0,_i.jsx)("span",{className:"hb-info-panel-notch","aria-hidden":"true"}),(0,_i.jsx)(aa.Provider,{value:m_(e.id),children:(0,_i.jsx)(Jd,{title:e.title,meta:e.meta,info:e.info,compact:!1,onClose:t,titleId:o,titleRef:a})})]})}var Ue=S(N(),1),y_=new Set(["heading","text","stat","callout"]);function v_({block:e}){let t=Jl[e.type];if(!t)return null;let{Component:n}=t,r=(0,Ue.jsx)(Mg,{block:e,children:(0,Ue.jsx)(n,{block:e,draw:Rg})});return w_(e)?(0,Ue.jsx)(S_,{block:e,children:r}):r}function w_(e){return!!zm(e).info?.length&&!tp.has(e.type)}function k_(e){let t=e;for(let n of[t.title,t.spec?.title,t.label,t.place])if(typeof n=="string"&&n.trim())return n;return"Details"}function S_({block:e,children:t}){let{info:n,infoTitle:r}=zm(e),{has:a,mark:o,peek:i}=Xe({info:n,title:r??k_(e),id:"block"});return a?(0,Ue.jsxs)("div",{className:"hb-info-corner",children:[t,o,i]}):t}var Mg=class extends ma.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(t,n){console.error(`hermes-genui: a "${this.props.block.type}" block failed to draw`,this.props.block,t)}render(){return this.state.failed?(0,Ue.jsx)("p",{className:"hb-block-failed",role:"note",children:"This part couldn't be drawn."}):this.props.children}};function T_(e,t,n){let r=qb(e);if(r!==void 0)return Rd(e,r),r;if(n){let a=Rk(e);return Rd(e,a),a}return Rd(e,String(t)),t}function N_({block:e,flat:t}){let n=(0,ma.useContext)(aa),r=n===null?t:`${n}/${t}`;return(0,Ue.jsx)(aa.Provider,{value:r,children:(0,Ue.jsx)(A_,{block:e})})}function Rg(e){let t=new Map,n=e.some(r=>qb(r)!==void 0);return e.map((r,a)=>{let o=Xb(r),i=t.get(o)??0;return t.set(o,i+1),(0,Ue.jsx)(N_,{block:r,flat:`${o}:${i}`},T_(r,a,n))})}function A_({block:e}){let{board:t,text:n}=d2(),r=Cg(e)??t??"left",a=y_.has(e.type)?Eg(e)??n??"left":"left",o=(0,Ue.jsx)(v_,{block:e});if(r==="left"&&a==="left")return o;let i=["hb-place"];return r!=="left"&&i.push(`hb-place-${r}`),a!=="left"&&i.push(`hb-ta-${a}`),(0,Ue.jsx)("div",{className:i.join(" "),...r!=="left"?{"data-align":r}:{},...a!=="left"?{"data-text-align":a}:{},children:o})}function N4({blocks:e,boardAlign:t,boardTextAlign:n,live:r,boardFollowUps:a}){let o=C_(e)?[]:B_(e),i=(0,ma.useRef)(null);return(0,ma.useEffect)(()=>i.current?Pw(i.current):void 0,[]),(0,Ue.jsx)(Dl,{board:t,text:n,children:(0,Ue.jsx)(Ao.Provider,{value:Rg,children:(0,Ue.jsx)(aS,{boardRef:i,children:(0,Ue.jsxs)("div",{className:"hb-blocks",ref:i,children:[(0,Ue.jsx)(tk,{children:Uo(Rg(e))}),!!a?.length&&(0,Ue.jsx)(y4,{items:a}),(o.length>0||r===!0)&&(0,Ue.jsx)(O_,{parts:o,live:r}),(0,Ue.jsx)(T4,{})]})})})})}function C_(e){return e.some(t=>t.type==="source")}var E_=8,M_=/^\d{4}-\d{2}-\d{2}$/;function R_(e){return e.replace(/\s+/g," ").trim()}function B_(e){let t=new Set,n=[],r=a=>{let o=a?R_(a):"";!o||t.has(o)||(t.add(o),n.push(o))};for(let a of e)if(a.type==="source")if(a.items?.length)for(let o of a.items)r(o.label),r(o.accessed);else r(a.text);return n}function O_({parts:e,live:t}){let n=[],r=(a,o)=>{n.length&&n.push((0,Ue.jsx)("span",{className:"hb-provenance-dot","aria-hidden":"true",children:"\xB7"},`${a}-dot`)),n.push((0,Ue.jsx)(ma.Fragment,{children:o},a))};for(let[a,o]of e.entries()){if(a>=E_){r("more",(0,Ue.jsx)("span",{className:"hb-provenance-more",children:"\u2026"}));break}r(`part-${a}`,(0,Ue.jsx)("span",{className:M_.test(o)?"hb-provenance-time":"hb-provenance-source",children:o}))}return t===!0&&r("live",(0,Ue.jsx)("span",{className:"hb-provenance-badge","data-live":"live",children:"Live"})),(0,Ue.jsx)("div",{className:"hb-provenance",children:n})}var kt=S(N(),1),z_={send:async()=>"nowhere",fill:()=>{}},__=Object.freeze({available:!1,status:"idle"}),A4=()=>__,C4=()=>()=>{},E4=()=>"unavailable";function R4(e){let[t,n]=(0,ln.useState)(()=>({data:e.data,coordinator:e.coordinator,persistence:e.persistence,generation:0}));return(!Object.is(t.data,e.data)||t.coordinator!==e.coordinator||t.persistence!==e.persistence)&&n({data:e.data,coordinator:e.coordinator,persistence:e.persistence,generation:t.generation+1}),(0,kt.jsx)(L_,{...e},t.generation)}function L_(e){let{persistence:t}=e,[n]=(0,ln.useState)(()=>({})),[r,a]=(0,ln.useState)(void 0);return(0,ln.useLayoutEffect)(()=>{if(t===void 0)return;let o=t.claimOwner(n);if(a(o===null?null:{read:o}),o!==null)return()=>t.releaseOwner(n)},[t,n]),t===void 0?(0,kt.jsx)(M4,{...e}):r===void 0?null:(0,kt.jsx)(M4,{...e,persistence:r===null?void 0:t,snapshotRead:r?.read})}function M4({data:e,coordinator:t,persistence:n,snapshotRead:r}){let[a]=(0,ln.useState)(()=>new Map),[o]=(0,ln.useState)(()=>new Hl(()=>t?.getSnapshot().available===!0));(0,ln.useLayoutEffect)(()=>(o.activate(),()=>o.dispose()),[o]);let[i]=(0,ln.useState)(()=>new vp);(0,ln.useLayoutEffect)(()=>(i.activate(),()=>i.dispose()),[i]);let[l,s]=(0,ln.useState)(()=>new Set),[u]=(0,ln.useState)(()=>n!==void 0&&n.getStatus()!=="unavailable"),c=(0,ln.useSyncExternalStore)(n?.subscribe??C4,n?.getStatus??E4,E4),p=n===void 0?null:{read:r??(y=>n.read(y)),edit:(y,w)=>{let k=n.edit(y,w);return s(T=>{if(T.has(y)===!k)return T;let O=new Set(T);return k?O.delete(y):O.add(y),O}),k}},d=l.size>0,f=c==="unknown"?"Save unconfirmed":c==="unavailable"?d||u?"Local only":"":c==="saving"?d?"Saving\u2026 (some changes not saved)":"Saving\u2026":c==="failed"||d?"Not saved":c==="saved"?"Saved":"",h=(0,ln.useSyncExternalStore)(t?.subscribe??C4,t?.getSnapshot??A4,A4),x=Mp(e);if(x.blocks.length===0)return(0,kt.jsx)("p",{role:"note",children:"This board couldn't be drawn."});let v=h.available&&t!==void 0,g=v?{send:t.send,fill:y=>{t.fill(y)}}:z_,b=h.status,m=b==="idle"?"":b==="pending"?"Pending\u2026":zr[b];return(0,kt.jsx)(sa.Provider,{value:{remoteImages:!1,openOutside:!1},children:(0,kt.jsx)(V.Provider,{value:{externalResources:!1,trackerManagement:!1,chatActions:v,completeDraftedForms:!1},children:(0,kt.jsxs)(ue.Provider,{value:g,children:[(0,kt.jsxs)("div",{className:"hb-standalone-action-status","data-status":b,children:[t&&(v||b!=="idle")&&(0,kt.jsxs)("p",{className:"hb-text hb-standalone-action-feedback",role:"status","aria-live":"polite","aria-atomic":"true",children:[m&&`Board action: ${m}`,b==="pending"&&" Wait for this action to finish."]}),!v&&(0,kt.jsx)("p",{className:"hb-text",role:"note",children:"No chat here."})]}),f&&(0,kt.jsx)("p",{className:"hb-text hb-standalone-state-feedback",role:"status","aria-live":"polite","aria-atomic":"true","data-save-status":c,children:`Board state: ${f}`}),(0,kt.jsx)(_a.Provider,{value:p,children:(0,kt.jsx)(To.Provider,{value:a,children:(0,kt.jsx)(oa.Provider,{value:"",children:(0,kt.jsx)(wp.Provider,{value:i,children:(0,kt.jsx)(mi.Provider,{value:o,children:(0,kt.jsx)(N4,{blocks:x.blocks,boardAlign:x.align,boardTextAlign:x.textAlign,boardFollowUps:x.followUps})})})})})})]})})})}var B4=new TextEncoder,D_=/[\uD800-\uDFFF]/u;function O4(e){if(D_.test(e))throw new Error("Invalid Unicode string");return e}function Lu(e,t=new Set,n=0){if(n>128)throw new Error("JSON nesting exceeds local bound");if(e===null||typeof e=="boolean")return e;if(typeof e=="string")return O4(e);if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e!="object"||e===null)throw new Error("Not a JSON value");if(t.has(e))throw new Error("Circular JSON value");t.add(e);try{if(Array.isArray(e)){if(Object.getPrototypeOf(e)!==Array.prototype||e.length>20480||Reflect.ownKeys(e).length!==e.length+1)throw new Error("Invalid JSON array");let o=[];for(let i=0;i<e.length;i++){let l=Object.getOwnPropertyDescriptor(e,String(i));if(!l||!l.enumerable||!("value"in l))throw new Error("Invalid JSON array entry");o.push(Lu(l.value,t,n+1))}return o}let r=Object.getPrototypeOf(e);if(r!==Object.prototype&&r!==null)throw new Error("Not a plain JSON object");let a=Object.create(null);for(let o of Reflect.ownKeys(e)){if(typeof o!="string")throw new Error("Invalid JSON object key");O4(o);let i=Object.getOwnPropertyDescriptor(e,o);if(!i||!i.enumerable||!("value"in i))throw new Error("Invalid JSON object entry");a[o]=Lu(i.value,t,n+1)}return a}finally{t.delete(e)}}function H_(e){let t=JSON.stringify(e),r=(t.match(/"(?:\\.|[^"\\])*"|[:,]/gs)??[]).reduce((i,l)=>i+(l===":"||l===","?1:0),0),a=B4.encode(t).length+r,o=B4.encode(JSON.stringify({state:e})).length;return a<=20480&&o<=32768}function Bp(e){if(e===null||typeof e!="object"||Array.isArray(e))return null;try{let t=Lu(e);return H_(t)?t:null}catch{return null}}var Op=class{constructor(t,n){this.transport=n;this.state=Bp(t),this.status=this.state!==null&&typeof n=="function"?"idle":"unavailable"}transport;state;status;dirty=!1;disposed=!1;ownerToken=null;ownerActive=!1;inFlight=null;timer=null;listeners=new Set;getStatus=()=>this.status;ownerSuspended(){return this.ownerToken!==null&&!this.ownerActive}claimOwner(t){if(this.disposed||this.ownerToken!==null&&this.ownerToken!==t)return null;this.ownerToken=t,this.ownerActive=!0;let n=this.state===null?null:Bp(this.state);return r=>{if(!(n===null||!Object.hasOwn(n,r)))return Lu(n[r])}}releaseOwner(t){this.disposed||this.ownerToken!==t||!this.ownerActive||(this.ownerActive=!1,queueMicrotask(()=>{!this.disposed&&this.ownerToken===t&&!this.ownerActive&&this.dispose()}))}read(t){if(!(this.disposed||this.state===null||!Object.hasOwn(this.state,t)))return Lu(this.state[t])}subscribe=t=>this.disposed?()=>{}:(this.listeners.add(t),()=>{this.listeners.delete(t)});setStatus(t){if(this.status!==t){this.status=t;for(let n of[...this.listeners])if(this.listeners.has(n))try{n()}catch{}}}clearTimer(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}edit(t,n){if(this.disposed||this.ownerSuspended()||this.state===null||this.status==="unavailable"||this.status==="failed"||this.status==="unknown"||typeof t!="string"||t.length===0)return!1;let r=Object.assign(Object.create(null),this.state);r[t]=n;let a=Bp(r);return a===null?!1:(this.state=a,this.dirty=!0,this.status!=="saving"&&this.dispatch(),!0)}dispatch(){if(this.disposed||this.ownerSuspended()||!this.dirty||this.state===null||!this.transport||this.inFlight!==null||this.status==="failed"||this.status==="unknown"||this.status==="unavailable")return;let t=Bp(this.state);if(t===null){this.setStatus("failed");return}let n={};this.dirty=!1,this.inFlight=n,this.setStatus("saving"),!(this.disposed||this.ownerSuspended()||this.inFlight!==n)&&(this.timer=setTimeout(()=>this.finish(n,"unknown"),3e4),this.complete(n,t,this.transport))}async complete(t,n,r){let a="unknown";try{a=await r(n)}catch{a="unknown"}this.finish(t,a)}finish(t,n){if(this.disposed||this.ownerSuspended()||this.inFlight!==t)return;this.inFlight=null,this.clearTimer();let r=n==="saved"||n==="failed"?n:"unknown";if(r==="saved"&&this.dirty){this.dispatch();return}this.setStatus(r)}dispose(){this.disposed||(this.disposed=!0,this.ownerActive=!1,this.inFlight=null,this.clearTimer(),this.state=null,this.dirty=!1,this.setStatus("unavailable"),this.listeners.clear())}};function z4(e,t){let n;try{if(t!==null&&typeof t=="object"){let r=t,a=r.saveState;if(typeof a=="function"){let o=a.bind(r);n=async i=>{try{let l=o(i);if(l===null||typeof l!="object"&&typeof l!="function"||typeof l.then!="function")return"unknown";let s=await l;return s==="saved"||s==="failed"?s:"unknown"}catch{return"unknown"}}}}}catch{}return new Op(e,n)}var $_="hb-standalone-state";function Bg(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function _4(e,t){try{let n=e.querySelectorAll(`[id="${$_}"]`);if(n.length!==1)return;let r=n[0];if(r.tagName!=="SCRIPT"||r.getAttribute("type")!=="application/json")return;let a=JSON.parse(r.textContent??"");if(!Bg(a)||a.current!==!0||a.boardVersion!==1||!Object.hasOwn(a,"state")||!Bg(a.state)||Bg(t)&&Object.hasOwn(t,"version")&&t.version!==1)return;let o=Mp(t);return o.blocks.length===0||o.version!==void 0&&o.version!==1?void 0:a.state}catch{return}}var U_=500,L4=256*1024,j_=3e4;function D4(e){return typeof e=="string"&&e.length<=L4&&e.trim().length>0&&new TextEncoder().encode(e).byteLength<=L4}function Og(e){switch(e){case"drafted":case"failed":case"closed":case"unknown":return e;default:return"unknown"}}function I_(e){return e==="sent"||e==="blocked"?e:Og(e)}function H4(e){let t;try{if(e&&typeof e=="object"){let o=e,i=o.send,l=o.draft;typeof i=="function"&&typeof l=="function"&&(t={send:i.bind(o),draft:l.bind(o)})}}catch{}let n=!1,r=new Set;function a(o,i){if(n)return Promise.resolve("closed");if(!t)return Promise.resolve("nowhere");if(!D4(i))return Promise.resolve("failed");let l=t[o];return new Promise(s=>{let u=!1,c,p=f=>{u||(u=!0,clearTimeout(c),r.delete(d),s(f))},d=()=>p("unknown");r.add(d),c=setTimeout(d,j_);try{let f=l(i);if(f===null||typeof f!="object"&&typeof f!="function"||typeof f.then!="function"){p("unknown");return}Promise.resolve(f).then(h=>p(o==="send"?I_(h):Og(h)),d)}catch{d()}})}return{get available(){return!n&&t!==void 0},async send(o,i){if(n)return"closed";if(!t)return"nowhere";if(!D4(o))return"failed";let l=ze(o),s=l||o.length>U_||i?.force!==!0&&o.length>ck,u=await a(s?"draft":"send",o);return l&&u==="drafted"?"blocked":u},async draft(o){let i=await a("draft",o);return i==="nowhere"?i:Og(i)},dispose(){if(!n){n=!0;for(let o of[...r])o();r.clear(),t=void 0}}}}function $4(e){let t=H4(e),n=new Set,r=!1,a=!1,o=Object.freeze({available:t.available,status:"idle"});function i(s){let u=!r&&t.available;if(!(o.status===s&&o.available===u)){o=Object.freeze({available:u,status:s});for(let c of[...n])if(n.has(c))try{c()}catch{}}}async function l(s){if(r)return"closed";if(!t.available)return"nowhere";if(a)return"failed";if(a=!0,i("pending"),r)return a=!1,"closed";let u="unknown";try{u=await s()}catch{}return a=!1,r?"unknown":(i(u),u)}return{getSnapshot:()=>o,subscribe(s){return r?()=>{}:(n.add(s),()=>{n.delete(s)})},send(s,u){return l(()=>t.send(s,u))},fill(s){return l(()=>t.draft(s))},dispose(){r||(r=!0,t.dispose(),i(a?"unknown":o.status),n.clear())}}}function Y_(e,t){let n=e.trim().toLowerCase().split(/\s+/),r=n.includes("light"),a=n.includes("dark");return a&&!r?!0:r&&!a?!1:t}function U4(e){let t=e.documentElement,n=e.defaultView;if(!n)return()=>{};let r=t.classList.contains("hb-standalone-page"),a=t.classList.contains("dark");t.classList.add("hb-standalone-page");let o=n.matchMedia?.("(prefers-color-scheme: dark)"),i=()=>{let l=n.getComputedStyle(t).colorScheme??"";t.classList.toggle("dark",Y_(l,o?.matches??!1))};return i(),o?.addEventListener("change",i),()=>{o?.removeEventListener("change",i),t.classList.toggle("hb-standalone-page",r),t.classList.toggle("dark",a)}}function j4(e,t){let n=e.ownerDocument.defaultView;if(!n)return()=>{};let r=0,a=!1,o=()=>{if(a)return;let l=Math.ceil(e.getBoundingClientRect().height);!Number.isFinite(l)||l<=0||l===r||(r=l,t(l))},i=typeof n.ResizeObserver=="function"?new n.ResizeObserver(o):null;return i?.observe(e),n.addEventListener("resize",o),o(),()=>{a||(a=!0,i?.disconnect(),n.removeEventListener("resize",o))}}var I4=`/* Host declarations win over these zero-specificity defaults.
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
`;var Lg=S(N(),1),zg=new WeakSet;function X_(e){try{return e.defaultView?.hermes}catch{return}}function q_({doc:e,data:t,target:n,onHeight:r,coordinator:a,persistence:o}){return(0,_g.useLayoutEffect)(()=>U4(e),[e]),(0,_g.useLayoutEffect)(()=>{if(r)return j4(n,r)},[n,r]),(0,Lg.jsx)(R4,{data:t,coordinator:a,persistence:o})}function G4(e,t){let n=e.getElementById("hb-standalone-root");if(!n||zg.has(e))return null;let r=e.getElementById("hb-standalone-data"),a=null;if(r?.tagName==="SCRIPT"&&r.getAttribute("type")==="application/json")try{a=JSON.parse(r.textContent??"")}catch{}if(!e.getElementById("hb-standalone-styles")){let f=e.createElement("style");f.id="hb-standalone-styles",f.textContent=I4+`
`+Kw,e.head.append(f)}let o=(0,Y4.createRoot)(n),i=X_(e),l=$4(i),s=z4(_4(e,a),i),u=e.defaultView;zg.add(e);let c=()=>{s.dispose(),l.dispose()};u?.addEventListener("pagehide",c);let p=!1,d={render(f){o.render(f)},unmount(){if(!p){p=!0,u?.removeEventListener("pagehide",c),c();try{o.unmount()}finally{zg.delete(e)}}}};try{o.render((0,Lg.jsx)(q_,{doc:e,data:a,target:n,onHeight:t,coordinator:l,persistence:s}))}catch(f){throw d.unmount(),f}return d}G4(document);})();
