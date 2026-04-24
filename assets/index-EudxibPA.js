(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function I0(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Jf={exports:{}},wo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function Ay(){if(S_)return wo;S_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:d,ref:l!==void 0?l:null,props:c}}return wo.Fragment=e,wo.jsx=i,wo.jsxs=i,wo}var M_;function Ry(){return M_||(M_=1,Jf.exports=Ay()),Jf.exports}var F=Ry(),$f={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_;function Cy(){if(E_)return ne;E_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),y=Symbol.iterator;function M(O){return O===null||typeof O!="object"?null:(O=y&&O[y]||O["@@iterator"],typeof O=="function"?O:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A=Object.assign,S={};function _(O,it,yt){this.props=O,this.context=it,this.refs=S,this.updater=yt||E}_.prototype.isReactComponent={},_.prototype.setState=function(O,it){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,it,"setState")},_.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function L(){}L.prototype=_.prototype;function D(O,it,yt){this.props=O,this.context=it,this.refs=S,this.updater=yt||E}var w=D.prototype=new L;w.constructor=D,A(w,_.prototype),w.isPureReactComponent=!0;var K=Array.isArray;function I(){}var z={H:null,A:null,T:null,S:null},Y=Object.prototype.hasOwnProperty;function U(O,it,yt){var j=yt.ref;return{$$typeof:o,type:O,key:it,ref:j!==void 0?j:null,props:yt}}function C(O,it){return U(O.type,it,O.props)}function G(O){return typeof O=="object"&&O!==null&&O.$$typeof===o}function ct(O){var it={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(yt){return it[yt]})}var ot=/\/+/g;function gt(O,it){return typeof O=="object"&&O!==null&&O.key!=null?ct(""+O.key):it.toString(36)}function _t(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(I,I):(O.status="pending",O.then(function(it){O.status==="pending"&&(O.status="fulfilled",O.value=it)},function(it){O.status==="pending"&&(O.status="rejected",O.reason=it)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function P(O,it,yt,j,ut){var Et=typeof O;(Et==="undefined"||Et==="boolean")&&(O=null);var xt=!1;if(O===null)xt=!0;else switch(Et){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(O.$$typeof){case o:case e:xt=!0;break;case g:return xt=O._init,P(xt(O._payload),it,yt,j,ut)}}if(xt)return ut=ut(O),xt=j===""?"."+gt(O,0):j,K(ut)?(yt="",xt!=null&&(yt=xt.replace(ot,"$&/")+"/"),P(ut,it,yt,"",function(ie){return ie})):ut!=null&&(G(ut)&&(ut=C(ut,yt+(ut.key==null||O&&O.key===ut.key?"":(""+ut.key).replace(ot,"$&/")+"/")+xt)),it.push(ut)),1;xt=0;var Ht=j===""?".":j+":";if(K(O))for(var Ft=0;Ft<O.length;Ft++)j=O[Ft],Et=Ht+gt(j,Ft),xt+=P(j,it,yt,Et,ut);else if(Ft=M(O),typeof Ft=="function")for(O=Ft.call(O),Ft=0;!(j=O.next()).done;)j=j.value,Et=Ht+gt(j,Ft++),xt+=P(j,it,yt,Et,ut);else if(Et==="object"){if(typeof O.then=="function")return P(_t(O),it,yt,j,ut);throw it=String(O),Error("Objects are not valid as a React child (found: "+(it==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":it)+"). If you meant to render a collection of children, use an array instead.")}return xt}function Q(O,it,yt){if(O==null)return O;var j=[],ut=0;return P(O,j,"","",function(Et){return it.call(yt,Et,ut++)}),j}function Z(O){if(O._status===-1){var it=O._result;it=it(),it.then(function(yt){(O._status===0||O._status===-1)&&(O._status=1,O._result=yt)},function(yt){(O._status===0||O._status===-1)&&(O._status=2,O._result=yt)}),O._status===-1&&(O._status=0,O._result=it)}if(O._status===1)return O._result.default;throw O._result}var St=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var it=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(it))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)},Tt={map:Q,forEach:function(O,it,yt){Q(O,function(){it.apply(this,arguments)},yt)},count:function(O){var it=0;return Q(O,function(){it++}),it},toArray:function(O){return Q(O,function(it){return it})||[]},only:function(O){if(!G(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return ne.Activity=v,ne.Children=Tt,ne.Component=_,ne.Fragment=i,ne.Profiler=l,ne.PureComponent=D,ne.StrictMode=r,ne.Suspense=p,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ne.__COMPILER_RUNTIME={__proto__:null,c:function(O){return z.H.useMemoCache(O)}},ne.cache=function(O){return function(){return O.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(O,it,yt){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var j=A({},O.props),ut=O.key;if(it!=null)for(Et in it.key!==void 0&&(ut=""+it.key),it)!Y.call(it,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&it.ref===void 0||(j[Et]=it[Et]);var Et=arguments.length-2;if(Et===1)j.children=yt;else if(1<Et){for(var xt=Array(Et),Ht=0;Ht<Et;Ht++)xt[Ht]=arguments[Ht+2];j.children=xt}return U(O.type,ut,j)},ne.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:c,_context:O},O},ne.createElement=function(O,it,yt){var j,ut={},Et=null;if(it!=null)for(j in it.key!==void 0&&(Et=""+it.key),it)Y.call(it,j)&&j!=="key"&&j!=="__self"&&j!=="__source"&&(ut[j]=it[j]);var xt=arguments.length-2;if(xt===1)ut.children=yt;else if(1<xt){for(var Ht=Array(xt),Ft=0;Ft<xt;Ft++)Ht[Ft]=arguments[Ft+2];ut.children=Ht}if(O&&O.defaultProps)for(j in xt=O.defaultProps,xt)ut[j]===void 0&&(ut[j]=xt[j]);return U(O,Et,ut)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(O){return{$$typeof:h,render:O}},ne.isValidElement=G,ne.lazy=function(O){return{$$typeof:g,_payload:{_status:-1,_result:O},_init:Z}},ne.memo=function(O,it){return{$$typeof:m,type:O,compare:it===void 0?null:it}},ne.startTransition=function(O){var it=z.T,yt={};z.T=yt;try{var j=O(),ut=z.S;ut!==null&&ut(yt,j),typeof j=="object"&&j!==null&&typeof j.then=="function"&&j.then(I,St)}catch(Et){St(Et)}finally{it!==null&&yt.types!==null&&(it.types=yt.types),z.T=it}},ne.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ne.use=function(O){return z.H.use(O)},ne.useActionState=function(O,it,yt){return z.H.useActionState(O,it,yt)},ne.useCallback=function(O,it){return z.H.useCallback(O,it)},ne.useContext=function(O){return z.H.useContext(O)},ne.useDebugValue=function(){},ne.useDeferredValue=function(O,it){return z.H.useDeferredValue(O,it)},ne.useEffect=function(O,it){return z.H.useEffect(O,it)},ne.useEffectEvent=function(O){return z.H.useEffectEvent(O)},ne.useId=function(){return z.H.useId()},ne.useImperativeHandle=function(O,it,yt){return z.H.useImperativeHandle(O,it,yt)},ne.useInsertionEffect=function(O,it){return z.H.useInsertionEffect(O,it)},ne.useLayoutEffect=function(O,it){return z.H.useLayoutEffect(O,it)},ne.useMemo=function(O,it){return z.H.useMemo(O,it)},ne.useOptimistic=function(O,it){return z.H.useOptimistic(O,it)},ne.useReducer=function(O,it,yt){return z.H.useReducer(O,it,yt)},ne.useRef=function(O){return z.H.useRef(O)},ne.useState=function(O){return z.H.useState(O)},ne.useSyncExternalStore=function(O,it,yt){return z.H.useSyncExternalStore(O,it,yt)},ne.useTransition=function(){return z.H.useTransition()},ne.version="19.2.5",ne}var T_;function Rd(){return T_||(T_=1,$f.exports=Cy()),$f.exports}var Dn=Rd();const wy=I0(Dn);var th={exports:{}},Do={},eh={exports:{}},nh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b_;function Dy(){return b_||(b_=1,(function(o){function e(P,Q){var Z=P.length;P.push(Q);t:for(;0<Z;){var St=Z-1>>>1,Tt=P[St];if(0<l(Tt,Q))P[St]=Q,P[Z]=Tt,Z=St;else break t}}function i(P){return P.length===0?null:P[0]}function r(P){if(P.length===0)return null;var Q=P[0],Z=P.pop();if(Z!==Q){P[0]=Z;t:for(var St=0,Tt=P.length,O=Tt>>>1;St<O;){var it=2*(St+1)-1,yt=P[it],j=it+1,ut=P[j];if(0>l(yt,Z))j<Tt&&0>l(ut,yt)?(P[St]=ut,P[j]=Z,St=j):(P[St]=yt,P[it]=Z,St=it);else if(j<Tt&&0>l(ut,Z))P[St]=ut,P[j]=Z,St=j;else break t}}return Q}function l(P,Q){var Z=P.sortIndex-Q.sortIndex;return Z!==0?Z:P.id-Q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],m=[],g=1,v=null,y=3,M=!1,E=!1,A=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function w(P){for(var Q=i(m);Q!==null;){if(Q.callback===null)r(m);else if(Q.startTime<=P)r(m),Q.sortIndex=Q.expirationTime,e(p,Q);else break;Q=i(m)}}function K(P){if(A=!1,w(P),!E)if(i(p)!==null)E=!0,I||(I=!0,ct());else{var Q=i(m);Q!==null&&_t(K,Q.startTime-P)}}var I=!1,z=-1,Y=5,U=-1;function C(){return S?!0:!(o.unstable_now()-U<Y)}function G(){if(S=!1,I){var P=o.unstable_now();U=P;var Q=!0;try{t:{E=!1,A&&(A=!1,L(z),z=-1),M=!0;var Z=y;try{e:{for(w(P),v=i(p);v!==null&&!(v.expirationTime>P&&C());){var St=v.callback;if(typeof St=="function"){v.callback=null,y=v.priorityLevel;var Tt=St(v.expirationTime<=P);if(P=o.unstable_now(),typeof Tt=="function"){v.callback=Tt,w(P),Q=!0;break e}v===i(p)&&r(p),w(P)}else r(p);v=i(p)}if(v!==null)Q=!0;else{var O=i(m);O!==null&&_t(K,O.startTime-P),Q=!1}}break t}finally{v=null,y=Z,M=!1}Q=void 0}}finally{Q?ct():I=!1}}}var ct;if(typeof D=="function")ct=function(){D(G)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,gt=ot.port2;ot.port1.onmessage=G,ct=function(){gt.postMessage(null)}}else ct=function(){_(G,0)};function _t(P,Q){z=_(function(){P(o.unstable_now())},Q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(P){P.callback=null},o.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<P?Math.floor(1e3/P):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(P){switch(y){case 1:case 2:case 3:var Q=3;break;default:Q=y}var Z=y;y=Q;try{return P()}finally{y=Z}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(P,Q){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var Z=y;y=P;try{return Q()}finally{y=Z}},o.unstable_scheduleCallback=function(P,Q,Z){var St=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?St+Z:St):Z=St,P){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=Z+Tt,P={id:g++,callback:Q,priorityLevel:P,startTime:Z,expirationTime:Tt,sortIndex:-1},Z>St?(P.sortIndex=Z,e(m,P),i(p)===null&&P===i(m)&&(A?(L(z),z=-1):A=!0,_t(K,Z-St))):(P.sortIndex=Tt,e(p,P),E||M||(E=!0,I||(I=!0,ct()))),P},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(P){var Q=y;return function(){var Z=y;y=Q;try{return P.apply(this,arguments)}finally{y=Z}}}})(nh)),nh}var A_;function Uy(){return A_||(A_=1,eh.exports=Dy()),eh.exports}var ih={exports:{}},Rn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R_;function Ly(){if(R_)return Rn;R_=1;var o=Rd();function e(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:v==null?null:""+v,children:p,containerInfo:m,implementation:g}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Rn.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return c(p,m,null,g)},Rn.flushSync=function(p){var m=d.T,g=r.p;try{if(d.T=null,r.p=2,p)return p()}finally{d.T=m,r.p=g,r.d.f()}},Rn.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(p,m))},Rn.prefetchDNS=function(p){typeof p=="string"&&r.d.D(p)},Rn.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin),y=typeof m.integrity=="string"?m.integrity:void 0,M=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?r.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:v,integrity:y,fetchPriority:M}):g==="script"&&r.d.X(p,{crossOrigin:v,integrity:y,fetchPriority:M,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Rn.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=h(m.as,m.crossOrigin);r.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&r.d.M(p)},Rn.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin);r.d.L(p,g,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Rn.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=h(m.as,m.crossOrigin);r.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else r.d.m(p)},Rn.requestFormReset=function(p){r.d.r(p)},Rn.unstable_batchedUpdates=function(p,m){return p(m)},Rn.useFormState=function(p,m,g){return d.H.useFormState(p,m,g)},Rn.useFormStatus=function(){return d.H.useHostTransitionStatus()},Rn.version="19.2.5",Rn}var C_;function Ny(){if(C_)return ih.exports;C_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ih.exports=Ly(),ih.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w_;function Oy(){if(w_)return Do;w_=1;var o=Uy(),e=Rd(),i=Ny();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===s)return p(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var x=!1,T=u.child;T;){if(T===a){x=!0,a=u,s=f;break}if(T===s){x=!0,s=u,a=f;break}T=T.sibling}if(!x){for(T=f.child;T;){if(T===a){x=!0,a=f,s=u;break}if(T===s){x=!0,s=f,a=u;break}T=T.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}var v=Object.assign,y=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),L=Symbol.for("react.consumer"),D=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),z=Symbol.for("react.memo"),Y=Symbol.for("react.lazy"),U=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function ct(t){return t===null||typeof t!="object"?null:(t=G&&t[G]||t["@@iterator"],typeof t=="function"?t:null)}var ot=Symbol.for("react.client.reference");function gt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ot?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case A:return"Fragment";case _:return"Profiler";case S:return"StrictMode";case K:return"Suspense";case I:return"SuspenseList";case U:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case E:return"Portal";case D:return t.displayName||"Context";case L:return(t._context.displayName||"Context")+".Consumer";case w:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case z:return n=t.displayName||null,n!==null?n:gt(t.type)||"Memo";case Y:n=t._payload,t=t._init;try{return gt(t(n))}catch{}}return null}var _t=Array.isArray,P=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},St=[],Tt=-1;function O(t){return{current:t}}function it(t){0>Tt||(t.current=St[Tt],St[Tt]=null,Tt--)}function yt(t,n){Tt++,St[Tt]=t.current,t.current=n}var j=O(null),ut=O(null),Et=O(null),xt=O(null);function Ht(t,n){switch(yt(Et,n),yt(ut,t),yt(j,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Xg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Xg(n),t=Wg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}it(j),yt(j,t)}function Ft(){it(j),it(ut),it(Et)}function ie(t){t.memoizedState!==null&&yt(xt,t);var n=j.current,a=Wg(n,t.type);n!==a&&(yt(ut,t),yt(j,a))}function Pe(t){ut.current===t&&(it(j),it(ut)),xt.current===t&&(it(xt),bo._currentValue=Z)}var fe,Ye;function W(t){if(fe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);fe=n&&n[1]||"",Ye=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fe+t+Ye}var Tn=!1;function ue(t,n){if(!t||Tn)return"";Tn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(st){var et=st}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(st){et=st}t.call(mt.prototype)}}else{try{throw Error()}catch(st){et=st}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(st){if(st&&et&&typeof st.stack=="string")return[st.stack,et.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),x=f[0],T=f[1];if(x&&T){var B=x.split(`
`),tt=T.split(`
`);for(u=s=0;s<B.length&&!B[s].includes("DetermineComponentFrameRoot");)s++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(s===B.length||u===tt.length)for(s=B.length-1,u=tt.length-1;1<=s&&0<=u&&B[s]!==tt[u];)u--;for(;1<=s&&0<=u;s--,u--)if(B[s]!==tt[u]){if(s!==1||u!==1)do if(s--,u--,0>u||B[s]!==tt[u]){var ft=`
`+B[s].replace(" at new "," at ");return t.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",t.displayName)),ft}while(1<=s&&0<=u);break}}}finally{Tn=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?W(a):""}function pe(t,n){switch(t.tag){case 26:case 27:case 5:return W(t.type);case 16:return W("Lazy");case 13:return t.child!==n&&n!==null?W("Suspense Fallback"):W("Suspense");case 19:return W("SuspenseList");case 0:case 15:return ue(t.type,!1);case 11:return ue(t.type.render,!1);case 1:return ue(t.type,!0);case 31:return W("Activity");default:return""}}function Zt(t){try{var n="",a=null;do n+=pe(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Ue=Object.prototype.hasOwnProperty,jt=o.unstable_scheduleCallback,N=o.unstable_cancelCallback,b=o.unstable_shouldYield,nt=o.unstable_requestPaint,ht=o.unstable_now,Mt=o.unstable_getCurrentPriorityLevel,pt=o.unstable_ImmediatePriority,Xt=o.unstable_UserBlockingPriority,Ut=o.unstable_NormalPriority,zt=o.unstable_LowPriority,me=o.unstable_IdlePriority,At=o.log,Pt=o.unstable_setDisableYieldValue,Yt=null,Wt=null;function Ot(t){if(typeof At=="function"&&Pt(t),Wt&&typeof Wt.setStrictMode=="function")try{Wt.setStrictMode(Yt,t)}catch{}}var $t=Math.clz32?Math.clz32:V,re=Math.log,Be=Math.LN2;function V(t){return t>>>=0,t===0?32:31-(re(t)/Be|0)|0}var Rt=256,lt=262144,vt=4194304;function Ct(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Lt(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var T=s&134217727;return T!==0?(s=T&~f,s!==0?u=Ct(s):(x&=T,x!==0?u=Ct(x):a||(a=T&~t,a!==0&&(u=Ct(a))))):(T=s&~f,T!==0?u=Ct(T):x!==0?u=Ct(x):a||(a=s&~t,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function te(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ze(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cn(){var t=vt;return vt<<=1,(vt&62914560)===0&&(vt=4194304),t}function Ee(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function _n(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function mi(t,n,a,s,u,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,B=t.expirationTimes,tt=t.hiddenUpdates;for(a=x&~a;0<a;){var ft=31-$t(a),mt=1<<ft;T[ft]=0,B[ft]=-1;var et=tt[ft];if(et!==null)for(tt[ft]=null,ft=0;ft<et.length;ft++){var st=et[ft];st!==null&&(st.lane&=-536870913)}a&=~mt}s!==0&&Bs(t,s,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function Bs(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-$t(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Is(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-$t(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function Ci(t,n){var a=n&-n;return a=(a&42)!==0?1:Ja(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ja(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Dr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Fs(){var t=Q.p;return t!==0?t:(t=window.event,t===void 0?32:p_(t.type))}function $a(t,n){var a=Q.p;try{return Q.p=t,n()}finally{Q.p=a}}var gi=Math.random().toString(36).slice(2),Je="__reactFiber$"+gi,vn="__reactProps$"+gi,Fi="__reactContainer$"+gi,Hs="__reactEvents$"+gi,Wc="__reactListeners$"+gi,qc="__reactHandles$"+gi,R="__reactResources$"+gi,k="__reactMarker$"+gi;function rt(t){delete t[Je],delete t[vn],delete t[Hs],delete t[Wc],delete t[qc]}function at(t){var n=t[Je];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Fi]||a[Je]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Jg(t);t!==null;){if(a=t[Je])return a;t=Jg(t)}return n}t=a,a=t.parentNode}return null}function X(t){if(t=t[Je]||t[Fi]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function bt(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function wt(t){var n=t[R];return n||(n=t[R]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(t){t[k]=!0}var Gt=new Set,ee={};function Qt(t,n){Bt(t,n),Bt(t+"Capture",n)}function Bt(t,n){for(ee[t]=n,t=0;t<n.length;t++)Gt.add(n[t])}var Se=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Le={},Ie={};function bn(t){return Ue.call(Ie,t)?!0:Ue.call(Le,t)?!1:Se.test(t)?Ie[t]=!0:(Le[t]=!0,!1)}function ve(t,n,a){if(bn(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Vt(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function un(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+s)}}function ae(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function On(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ga(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function xn(t){if(!t._valueTracker){var n=On(t)?"checked":"value";t._valueTracker=ga(t,n,""+t[n])}}function _a(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=On(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}function we(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var ii=/[\n"\\]/g;function pn(t){return t.replace(ii,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function An(t,n,a,s,u,f,x,T){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ae(n)):t.value!==""+ae(n)&&(t.value=""+ae(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?ai(t,x,ae(n)):a!=null?ai(t,x,ae(a)):s!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ae(T):t.removeAttribute("name")}function _i(t,n,a,s,u,f,x,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){xn(t);return}a=a!=null?""+ae(a):"",n=n!=null?""+ae(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=T?t.checked:!!s,t.defaultChecked=!!s,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),xn(t)}function ai(t,n,a){n==="number"&&we(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Hi(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ae(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Fd(t,n,a){if(n!=null&&(n=""+ae(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ae(a):""}function Hd(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(_t(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ae(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),xn(t)}function Ur(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Sv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gd(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Sv.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Vd(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="");for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&Gd(t,u,s)}else for(var f in n)n.hasOwnProperty(f)&&Gd(t,f,n[f])}function jc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ev=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yo(t){return Ev.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Gi(){}var Yc=null;function Zc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Lr=null,Nr=null;function kd(t){var n=X(t);if(n&&(t=n.stateNode)){var a=t[vn]||null;t:switch(t=n.stateNode,n.type){case"input":if(An(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[vn]||null;if(!u)throw Error(r(90));An(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&_a(s)}break t;case"textarea":Fd(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Hi(t,!!a.multiple,n,!1)}}}var Kc=!1;function Xd(t,n,a){if(Kc)return t(n,a);Kc=!0;try{var s=t(n);return s}finally{if(Kc=!1,(Lr!==null||Nr!==null)&&(zl(),Lr&&(n=Lr,t=Nr,Nr=Lr=null,kd(n),t)))for(n=0;n<t.length;n++)kd(t[n])}}function Gs(t,n){var a=t.stateNode;if(a===null)return null;var s=a[vn]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Vi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qc=!1;if(Vi)try{var Vs={};Object.defineProperty(Vs,"passive",{get:function(){Qc=!0}}),window.addEventListener("test",Vs,Vs),window.removeEventListener("test",Vs,Vs)}catch{Qc=!1}var va=null,Jc=null,Zo=null;function Wd(){if(Zo)return Zo;var t,n=Jc,a=n.length,s,u="value"in va?va.value:va.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var x=a-t;for(s=1;s<=x&&n[a-s]===u[f-s];s++);return Zo=u.slice(t,1<s?1-s:void 0)}function Ko(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Qo(){return!0}function qd(){return!1}function zn(t){function n(a,s,u,f,x){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Qo:qd,this.isPropagationStopped=qd,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Qo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Qo)},persist:function(){},isPersistent:Qo}),n}var tr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jo=zn(tr),ks=v({},tr,{view:0,detail:0}),Tv=zn(ks),$c,tu,Xs,$o=v({},ks,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Xs&&(Xs&&t.type==="mousemove"?($c=t.screenX-Xs.screenX,tu=t.screenY-Xs.screenY):tu=$c=0,Xs=t),$c)},movementY:function(t){return"movementY"in t?t.movementY:tu}}),jd=zn($o),bv=v({},$o,{dataTransfer:0}),Av=zn(bv),Rv=v({},ks,{relatedTarget:0}),eu=zn(Rv),Cv=v({},tr,{animationName:0,elapsedTime:0,pseudoElement:0}),wv=zn(Cv),Dv=v({},tr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Uv=zn(Dv),Lv=v({},tr,{data:0}),Yd=zn(Lv),Nv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ov={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Pv(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=zv[t])?!!n[t]:!1}function nu(){return Pv}var Bv=v({},ks,{key:function(t){if(t.key){var n=Nv[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ko(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ov[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nu,charCode:function(t){return t.type==="keypress"?Ko(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ko(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Iv=zn(Bv),Fv=v({},$o,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zd=zn(Fv),Hv=v({},ks,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nu}),Gv=zn(Hv),Vv=v({},tr,{propertyName:0,elapsedTime:0,pseudoElement:0}),kv=zn(Vv),Xv=v({},$o,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Wv=zn(Xv),qv=v({},tr,{newState:0,oldState:0}),jv=zn(qv),Yv=[9,13,27,32],iu=Vi&&"CompositionEvent"in window,Ws=null;Vi&&"documentMode"in document&&(Ws=document.documentMode);var Zv=Vi&&"TextEvent"in window&&!Ws,Kd=Vi&&(!iu||Ws&&8<Ws&&11>=Ws),Qd=" ",Jd=!1;function $d(t,n){switch(t){case"keyup":return Yv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function tp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Or=!1;function Kv(t,n){switch(t){case"compositionend":return tp(n);case"keypress":return n.which!==32?null:(Jd=!0,Qd);case"textInput":return t=n.data,t===Qd&&Jd?null:t;default:return null}}function Qv(t,n){if(Or)return t==="compositionend"||!iu&&$d(t,n)?(t=Wd(),Zo=Jc=va=null,Or=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Kd&&n.locale!=="ko"?null:n.data;default:return null}}var Jv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ep(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Jv[t.type]:n==="textarea"}function np(t,n,a,s){Lr?Nr?Nr.push(s):Nr=[s]:Lr=s,n=Vl(n,"onChange"),0<n.length&&(a=new Jo("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var qs=null,js=null;function $v(t){Ig(t,0)}function tl(t){var n=bt(t);if(_a(n))return t}function ip(t,n){if(t==="change")return n}var ap=!1;if(Vi){var au;if(Vi){var ru="oninput"in document;if(!ru){var rp=document.createElement("div");rp.setAttribute("oninput","return;"),ru=typeof rp.oninput=="function"}au=ru}else au=!1;ap=au&&(!document.documentMode||9<document.documentMode)}function sp(){qs&&(qs.detachEvent("onpropertychange",op),js=qs=null)}function op(t){if(t.propertyName==="value"&&tl(js)){var n=[];np(n,js,t,Zc(t)),Xd($v,n)}}function tx(t,n,a){t==="focusin"?(sp(),qs=n,js=a,qs.attachEvent("onpropertychange",op)):t==="focusout"&&sp()}function ex(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return tl(js)}function nx(t,n){if(t==="click")return tl(n)}function ix(t,n){if(t==="input"||t==="change")return tl(n)}function ax(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var jn=typeof Object.is=="function"?Object.is:ax;function Ys(t,n){if(jn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!Ue.call(n,u)||!jn(t[u],n[u]))return!1}return!0}function lp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function cp(t,n){var a=lp(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=lp(a)}}function up(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?up(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function fp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=we(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=we(t.document)}return n}function su(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var rx=Vi&&"documentMode"in document&&11>=document.documentMode,zr=null,ou=null,Zs=null,lu=!1;function hp(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lu||zr==null||zr!==we(s)||(s=zr,"selectionStart"in s&&su(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Zs&&Ys(Zs,s)||(Zs=s,s=Vl(ou,"onSelect"),0<s.length&&(n=new Jo("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=zr)))}function er(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Pr={animationend:er("Animation","AnimationEnd"),animationiteration:er("Animation","AnimationIteration"),animationstart:er("Animation","AnimationStart"),transitionrun:er("Transition","TransitionRun"),transitionstart:er("Transition","TransitionStart"),transitioncancel:er("Transition","TransitionCancel"),transitionend:er("Transition","TransitionEnd")},cu={},dp={};Vi&&(dp=document.createElement("div").style,"AnimationEvent"in window||(delete Pr.animationend.animation,delete Pr.animationiteration.animation,delete Pr.animationstart.animation),"TransitionEvent"in window||delete Pr.transitionend.transition);function nr(t){if(cu[t])return cu[t];if(!Pr[t])return t;var n=Pr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in dp)return cu[t]=n[a];return t}var pp=nr("animationend"),mp=nr("animationiteration"),gp=nr("animationstart"),sx=nr("transitionrun"),ox=nr("transitionstart"),lx=nr("transitioncancel"),_p=nr("transitionend"),vp=new Map,uu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uu.push("scrollEnd");function vi(t,n){vp.set(t,n),Qt(n,[t])}var el=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ri=[],Br=0,fu=0;function nl(){for(var t=Br,n=fu=Br=0;n<t;){var a=ri[n];ri[n++]=null;var s=ri[n];ri[n++]=null;var u=ri[n];ri[n++]=null;var f=ri[n];if(ri[n++]=null,s!==null&&u!==null){var x=s.pending;x===null?u.next=u:(u.next=x.next,x.next=u),s.pending=u}f!==0&&xp(a,u,f)}}function il(t,n,a,s){ri[Br++]=t,ri[Br++]=n,ri[Br++]=a,ri[Br++]=s,fu|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function hu(t,n,a,s){return il(t,n,a,s),al(t)}function ir(t,n){return il(t,null,null,n),al(t)}function xp(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-$t(a),t=f.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function al(t){if(50<vo)throw vo=0,Mf=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ir={};function cx(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,s){return new cx(t,n,a,s)}function du(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ki(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function yp(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function rl(t,n,a,s,u,f){var x=0;if(s=t,typeof t=="function")du(t)&&(x=1);else if(typeof t=="string")x=py(t,a,j.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case U:return t=Yn(31,a,n,u),t.elementType=U,t.lanes=f,t;case A:return ar(a.children,u,f,n);case S:x=8,u|=24;break;case _:return t=Yn(12,a,n,u|2),t.elementType=_,t.lanes=f,t;case K:return t=Yn(13,a,n,u),t.elementType=K,t.lanes=f,t;case I:return t=Yn(19,a,n,u),t.elementType=I,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case D:x=10;break t;case L:x=9;break t;case w:x=11;break t;case z:x=14;break t;case Y:x=16,s=null;break t}x=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Yn(x,a,n,u),n.elementType=t,n.type=s,n.lanes=f,n}function ar(t,n,a,s){return t=Yn(7,t,s,n),t.lanes=a,t}function pu(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function Sp(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function mu(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Mp=new WeakMap;function si(t,n){if(typeof t=="object"&&t!==null){var a=Mp.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Zt(n)},Mp.set(t,n),n)}return{value:t,source:n,stack:Zt(n)}}var Fr=[],Hr=0,sl=null,Ks=0,oi=[],li=0,xa=null,wi=1,Di="";function Xi(t,n){Fr[Hr++]=Ks,Fr[Hr++]=sl,sl=t,Ks=n}function Ep(t,n,a){oi[li++]=wi,oi[li++]=Di,oi[li++]=xa,xa=t;var s=wi;t=Di;var u=32-$t(s)-1;s&=~(1<<u),a+=1;var f=32-$t(n)+u;if(30<f){var x=u-u%5;f=(s&(1<<x)-1).toString(32),s>>=x,u-=x,wi=1<<32-$t(n)+u|a<<u|s,Di=f+t}else wi=1<<f|a<<u|s,Di=t}function gu(t){t.return!==null&&(Xi(t,1),Ep(t,1,0))}function _u(t){for(;t===sl;)sl=Fr[--Hr],Fr[Hr]=null,Ks=Fr[--Hr],Fr[Hr]=null;for(;t===xa;)xa=oi[--li],oi[li]=null,Di=oi[--li],oi[li]=null,wi=oi[--li],oi[li]=null}function Tp(t,n){oi[li++]=wi,oi[li++]=Di,oi[li++]=xa,wi=n.id,Di=n.overflow,xa=t}var yn=null,qe=null,xe=!1,ya=null,ci=!1,vu=Error(r(519));function Sa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Qs(si(n,t)),vu}function bp(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Je]=t,n[vn]=s,a){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(a=0;a<yo.length;a++)de(yo[a],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":de("invalid",n),_i(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":de("invalid",n);break;case"textarea":de("invalid",n),Hd(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Vg(n.textContent,a)?(s.popover!=null&&(de("beforetoggle",n),de("toggle",n)),s.onScroll!=null&&de("scroll",n),s.onScrollEnd!=null&&de("scrollend",n),s.onClick!=null&&(n.onclick=Gi),n=!0):n=!1,n||Sa(t,!0)}function Ap(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:ci=!1;return;case 27:case 3:ci=!0;return;default:yn=yn.return}}function Gr(t){if(t!==yn)return!1;if(!xe)return Ap(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Bf(t.type,t.memoizedProps)),a=!a),a&&qe&&Sa(t),Ap(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=Qg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=Qg(t)}else n===27?(n=qe,za(t.type)?(t=Vf,Vf=null,qe=t):qe=n):qe=yn?fi(t.stateNode.nextSibling):null;return!0}function rr(){qe=yn=null,xe=!1}function xu(){var t=ya;return t!==null&&(Fn===null?Fn=t:Fn.push.apply(Fn,t),ya=null),t}function Qs(t){ya===null?ya=[t]:ya.push(t)}var yu=O(null),sr=null,Wi=null;function Ma(t,n,a){yt(yu,n._currentValue),n._currentValue=a}function qi(t){t._currentValue=yu.current,it(yu)}function Su(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Mu(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=u;for(var B=0;B<n.length;B++)if(T.context===n[B]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),Su(f.return,a,t),s||(x=null);break t}f=T.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(r(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),Su(x,a,t),x=null}else x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Vr(t,n,a,s){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var T=u.type;jn(u.pendingProps.value,x.value)||(t!==null?t.push(T):t=[T])}}else if(u===xt.current){if(x=u.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(bo):t=[bo])}u=u.return}t!==null&&Mu(n,t,a,s),n.flags|=262144}function ol(t){for(t=t.firstContext;t!==null;){if(!jn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function or(t){sr=t,Wi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Sn(t){return Rp(sr,t)}function ll(t,n){return sr===null&&or(t),Rp(t,n)}function Rp(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Wi===null){if(t===null)throw Error(r(308));Wi=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Wi=Wi.next=n;return a}var ux=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},fx=o.unstable_scheduleCallback,hx=o.unstable_NormalPriority,an={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Eu(){return{controller:new ux,data:new Map,refCount:0}}function Js(t){t.refCount--,t.refCount===0&&fx(hx,function(){t.controller.abort()})}var $s=null,Tu=0,kr=0,Xr=null;function dx(t,n){if($s===null){var a=$s=[];Tu=0,kr=Cf(),Xr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Tu++,n.then(Cp,Cp),n}function Cp(){if(--Tu===0&&$s!==null){Xr!==null&&(Xr.status="fulfilled");var t=$s;$s=null,kr=0,Xr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function px(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var wp=P.S;P.S=function(t,n){hg=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&dx(t,n),wp!==null&&wp(t,n)};var lr=O(null);function bu(){var t=lr.current;return t!==null?t:We.pooledCache}function cl(t,n){n===null?yt(lr,lr.current):yt(lr,n.pool)}function Dp(){var t=bu();return t===null?null:{parent:an._currentValue,pool:t}}var Wr=Error(r(460)),Au=Error(r(474)),ul=Error(r(542)),fl={then:function(){}};function Up(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Lp(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Gi,Gi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Op(t),t;default:if(typeof n.status=="string")n.then(Gi,Gi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Op(t),t}throw ur=n,Wr}}function cr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ur=a,Wr):a}}var ur=null;function Np(){if(ur===null)throw Error(r(459));var t=ur;return ur=null,t}function Op(t){if(t===Wr||t===ul)throw Error(r(483))}var qr=null,to=0;function hl(t){var n=to;return to+=1,qr===null&&(qr=[]),Lp(qr,t,n)}function eo(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function dl(t,n){throw n.$$typeof===y?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function zp(t){function n(q,H){if(t){var $=q.deletions;$===null?(q.deletions=[H],q.flags|=16):$.push(H)}}function a(q,H){if(!t)return null;for(;H!==null;)n(q,H),H=H.sibling;return null}function s(q){for(var H=new Map;q!==null;)q.key!==null?H.set(q.key,q):H.set(q.index,q),q=q.sibling;return H}function u(q,H){return q=ki(q,H),q.index=0,q.sibling=null,q}function f(q,H,$){return q.index=$,t?($=q.alternate,$!==null?($=$.index,$<H?(q.flags|=67108866,H):$):(q.flags|=67108866,H)):(q.flags|=1048576,H)}function x(q){return t&&q.alternate===null&&(q.flags|=67108866),q}function T(q,H,$,dt){return H===null||H.tag!==6?(H=pu($,q.mode,dt),H.return=q,H):(H=u(H,$),H.return=q,H)}function B(q,H,$,dt){var qt=$.type;return qt===A?ft(q,H,$.props.children,dt,$.key):H!==null&&(H.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===Y&&cr(qt)===H.type)?(H=u(H,$.props),eo(H,$),H.return=q,H):(H=rl($.type,$.key,$.props,null,q.mode,dt),eo(H,$),H.return=q,H)}function tt(q,H,$,dt){return H===null||H.tag!==4||H.stateNode.containerInfo!==$.containerInfo||H.stateNode.implementation!==$.implementation?(H=mu($,q.mode,dt),H.return=q,H):(H=u(H,$.children||[]),H.return=q,H)}function ft(q,H,$,dt,qt){return H===null||H.tag!==7?(H=ar($,q.mode,dt,qt),H.return=q,H):(H=u(H,$),H.return=q,H)}function mt(q,H,$){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=pu(""+H,q.mode,$),H.return=q,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case M:return $=rl(H.type,H.key,H.props,null,q.mode,$),eo($,H),$.return=q,$;case E:return H=mu(H,q.mode,$),H.return=q,H;case Y:return H=cr(H),mt(q,H,$)}if(_t(H)||ct(H))return H=ar(H,q.mode,$,null),H.return=q,H;if(typeof H.then=="function")return mt(q,hl(H),$);if(H.$$typeof===D)return mt(q,ll(q,H),$);dl(q,H)}return null}function et(q,H,$,dt){var qt=H!==null?H.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return qt!==null?null:T(q,H,""+$,dt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case M:return $.key===qt?B(q,H,$,dt):null;case E:return $.key===qt?tt(q,H,$,dt):null;case Y:return $=cr($),et(q,H,$,dt)}if(_t($)||ct($))return qt!==null?null:ft(q,H,$,dt,null);if(typeof $.then=="function")return et(q,H,hl($),dt);if($.$$typeof===D)return et(q,H,ll(q,$),dt);dl(q,$)}return null}function st(q,H,$,dt,qt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return q=q.get($)||null,T(H,q,""+dt,qt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case M:return q=q.get(dt.key===null?$:dt.key)||null,B(H,q,dt,qt);case E:return q=q.get(dt.key===null?$:dt.key)||null,tt(H,q,dt,qt);case Y:return dt=cr(dt),st(q,H,$,dt,qt)}if(_t(dt)||ct(dt))return q=q.get($)||null,ft(H,q,dt,qt,null);if(typeof dt.then=="function")return st(q,H,$,hl(dt),qt);if(dt.$$typeof===D)return st(q,H,$,ll(H,dt),qt);dl(H,dt)}return null}function It(q,H,$,dt){for(var qt=null,be=null,kt=H,oe=H=0,_e=null;kt!==null&&oe<$.length;oe++){kt.index>oe?(_e=kt,kt=null):_e=kt.sibling;var Ae=et(q,kt,$[oe],dt);if(Ae===null){kt===null&&(kt=_e);break}t&&kt&&Ae.alternate===null&&n(q,kt),H=f(Ae,H,oe),be===null?qt=Ae:be.sibling=Ae,be=Ae,kt=_e}if(oe===$.length)return a(q,kt),xe&&Xi(q,oe),qt;if(kt===null){for(;oe<$.length;oe++)kt=mt(q,$[oe],dt),kt!==null&&(H=f(kt,H,oe),be===null?qt=kt:be.sibling=kt,be=kt);return xe&&Xi(q,oe),qt}for(kt=s(kt);oe<$.length;oe++)_e=st(kt,q,oe,$[oe],dt),_e!==null&&(t&&_e.alternate!==null&&kt.delete(_e.key===null?oe:_e.key),H=f(_e,H,oe),be===null?qt=_e:be.sibling=_e,be=_e);return t&&kt.forEach(function(Ha){return n(q,Ha)}),xe&&Xi(q,oe),qt}function Kt(q,H,$,dt){if($==null)throw Error(r(151));for(var qt=null,be=null,kt=H,oe=H=0,_e=null,Ae=$.next();kt!==null&&!Ae.done;oe++,Ae=$.next()){kt.index>oe?(_e=kt,kt=null):_e=kt.sibling;var Ha=et(q,kt,Ae.value,dt);if(Ha===null){kt===null&&(kt=_e);break}t&&kt&&Ha.alternate===null&&n(q,kt),H=f(Ha,H,oe),be===null?qt=Ha:be.sibling=Ha,be=Ha,kt=_e}if(Ae.done)return a(q,kt),xe&&Xi(q,oe),qt;if(kt===null){for(;!Ae.done;oe++,Ae=$.next())Ae=mt(q,Ae.value,dt),Ae!==null&&(H=f(Ae,H,oe),be===null?qt=Ae:be.sibling=Ae,be=Ae);return xe&&Xi(q,oe),qt}for(kt=s(kt);!Ae.done;oe++,Ae=$.next())Ae=st(kt,q,oe,Ae.value,dt),Ae!==null&&(t&&Ae.alternate!==null&&kt.delete(Ae.key===null?oe:Ae.key),H=f(Ae,H,oe),be===null?qt=Ae:be.sibling=Ae,be=Ae);return t&&kt.forEach(function(by){return n(q,by)}),xe&&Xi(q,oe),qt}function Ge(q,H,$,dt){if(typeof $=="object"&&$!==null&&$.type===A&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case M:t:{for(var qt=$.key;H!==null;){if(H.key===qt){if(qt=$.type,qt===A){if(H.tag===7){a(q,H.sibling),dt=u(H,$.props.children),dt.return=q,q=dt;break t}}else if(H.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===Y&&cr(qt)===H.type){a(q,H.sibling),dt=u(H,$.props),eo(dt,$),dt.return=q,q=dt;break t}a(q,H);break}else n(q,H);H=H.sibling}$.type===A?(dt=ar($.props.children,q.mode,dt,$.key),dt.return=q,q=dt):(dt=rl($.type,$.key,$.props,null,q.mode,dt),eo(dt,$),dt.return=q,q=dt)}return x(q);case E:t:{for(qt=$.key;H!==null;){if(H.key===qt)if(H.tag===4&&H.stateNode.containerInfo===$.containerInfo&&H.stateNode.implementation===$.implementation){a(q,H.sibling),dt=u(H,$.children||[]),dt.return=q,q=dt;break t}else{a(q,H);break}else n(q,H);H=H.sibling}dt=mu($,q.mode,dt),dt.return=q,q=dt}return x(q);case Y:return $=cr($),Ge(q,H,$,dt)}if(_t($))return It(q,H,$,dt);if(ct($)){if(qt=ct($),typeof qt!="function")throw Error(r(150));return $=qt.call($),Kt(q,H,$,dt)}if(typeof $.then=="function")return Ge(q,H,hl($),dt);if($.$$typeof===D)return Ge(q,H,ll(q,$),dt);dl(q,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,H!==null&&H.tag===6?(a(q,H.sibling),dt=u(H,$),dt.return=q,q=dt):(a(q,H),dt=pu($,q.mode,dt),dt.return=q,q=dt),x(q)):a(q,H)}return function(q,H,$,dt){try{to=0;var qt=Ge(q,H,$,dt);return qr=null,qt}catch(kt){if(kt===Wr||kt===ul)throw kt;var be=Yn(29,kt,null,q.mode);return be.lanes=dt,be.return=q,be}finally{}}}var fr=zp(!0),Pp=zp(!1),Ea=!1;function Ru(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Cu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ta(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ba(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Re&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=al(t),xp(t,null,a),n}return il(t,s,n,a),al(t)}function no(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Is(t,a)}}function wu(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Du=!1;function io(){if(Du){var t=Xr;if(t!==null)throw t}}function ao(t,n,a,s){Du=!1;var u=t.updateQueue;Ea=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var B=T,tt=B.next;B.next=null,x===null?f=tt:x.next=tt,x=B;var ft=t.alternate;ft!==null&&(ft=ft.updateQueue,T=ft.lastBaseUpdate,T!==x&&(T===null?ft.firstBaseUpdate=tt:T.next=tt,ft.lastBaseUpdate=B))}if(f!==null){var mt=u.baseState;x=0,ft=tt=B=null,T=f;do{var et=T.lane&-536870913,st=et!==T.lane;if(st?(ge&et)===et:(s&et)===et){et!==0&&et===kr&&(Du=!0),ft!==null&&(ft=ft.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var It=t,Kt=T;et=n;var Ge=a;switch(Kt.tag){case 1:if(It=Kt.payload,typeof It=="function"){mt=It.call(Ge,mt,et);break t}mt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Kt.payload,et=typeof It=="function"?It.call(Ge,mt,et):It,et==null)break t;mt=v({},mt,et);break t;case 2:Ea=!0}}et=T.callback,et!==null&&(t.flags|=64,st&&(t.flags|=8192),st=u.callbacks,st===null?u.callbacks=[et]:st.push(et))}else st={lane:et,tag:T.tag,payload:T.payload,callback:T.callback,next:null},ft===null?(tt=ft=st,B=mt):ft=ft.next=st,x|=et;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;st=T,T=st.next,st.next=null,u.lastBaseUpdate=st,u.shared.pending=null}}while(!0);ft===null&&(B=mt),u.baseState=B,u.firstBaseUpdate=tt,u.lastBaseUpdate=ft,f===null&&(u.shared.lanes=0),Da|=x,t.lanes=x,t.memoizedState=mt}}function Bp(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Ip(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Bp(a[t],n)}var jr=O(null),pl=O(0);function Fp(t,n){t=ea,yt(pl,t),yt(jr,n),ea=t|n.baseLanes}function Uu(){yt(pl,ea),yt(jr,jr.current)}function Lu(){ea=pl.current,it(jr),it(pl)}var Zn=O(null),ui=null;function Aa(t){var n=t.alternate;yt(en,en.current&1),yt(Zn,t),ui===null&&(n===null||jr.current!==null||n.memoizedState!==null)&&(ui=t)}function Nu(t){yt(en,en.current),yt(Zn,t),ui===null&&(ui=t)}function Hp(t){t.tag===22?(yt(en,en.current),yt(Zn,t),ui===null&&(ui=t)):Ra()}function Ra(){yt(en,en.current),yt(Zn,Zn.current)}function Kn(t){it(Zn),ui===t&&(ui=null),it(en)}var en=O(0);function ml(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Hf(a)||Gf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ji=0,se=null,Fe=null,rn=null,gl=!1,Yr=!1,hr=!1,_l=0,ro=0,Zr=null,mx=0;function $e(){throw Error(r(321))}function Ou(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!jn(t[a],n[a]))return!1;return!0}function zu(t,n,a,s,u,f){return ji=f,se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,P.H=t===null||t.memoizedState===null?Em:Ku,hr=!1,f=a(s,u),hr=!1,Yr&&(f=Vp(n,a,s,u)),Gp(t),f}function Gp(t){P.H=lo;var n=Fe!==null&&Fe.next!==null;if(ji=0,rn=Fe=se=null,gl=!1,ro=0,Zr=null,n)throw Error(r(300));t===null||sn||(t=t.dependencies,t!==null&&ol(t)&&(sn=!0))}function Vp(t,n,a,s){se=t;var u=0;do{if(Yr&&(Zr=null),ro=0,Yr=!1,25<=u)throw Error(r(301));if(u+=1,rn=Fe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}P.H=Tm,f=n(a,s)}while(Yr);return f}function gx(){var t=P.H,n=t.useState()[0];return n=typeof n.then=="function"?so(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(se.flags|=1024),n}function Pu(){var t=_l!==0;return _l=0,t}function Bu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Iu(t){if(gl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}gl=!1}ji=0,rn=Fe=se=null,Yr=!1,ro=_l=0,Zr=null}function Un(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?se.memoizedState=rn=t:rn=rn.next=t,rn}function nn(){if(Fe===null){var t=se.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=rn===null?se.memoizedState:rn.next;if(n!==null)rn=n,Fe=t;else{if(t===null)throw se.alternate===null?Error(r(467)):Error(r(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},rn===null?se.memoizedState=rn=t:rn=rn.next=t}return rn}function vl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function so(t){var n=ro;return ro+=1,Zr===null&&(Zr=[]),t=Lp(Zr,t,n),n=se,(rn===null?n.memoizedState:rn.next)===null&&(n=n.alternate,P.H=n===null||n.memoizedState===null?Em:Ku),t}function xl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return so(t);if(t.$$typeof===D)return Sn(t)}throw Error(r(438,String(t)))}function Fu(t){var n=null,a=se.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=se.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=vl(),se.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=C;return n.index++,a}function Yi(t,n){return typeof n=="function"?n(t):n}function yl(t){var n=nn();return Hu(n,Fe,t)}function Hu(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,f=s.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,s.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var T=x=null,B=null,tt=n,ft=!1;do{var mt=tt.lane&-536870913;if(mt!==tt.lane?(ge&mt)===mt:(ji&mt)===mt){var et=tt.revertLane;if(et===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),mt===kr&&(ft=!0);else if((ji&et)===et){tt=tt.next,et===kr&&(ft=!0);continue}else mt={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},B===null?(T=B=mt,x=f):B=B.next=mt,se.lanes|=et,Da|=et;mt=tt.action,hr&&a(f,mt),f=tt.hasEagerState?tt.eagerState:a(f,mt)}else et={lane:mt,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},B===null?(T=B=et,x=f):B=B.next=et,se.lanes|=mt,Da|=mt;tt=tt.next}while(tt!==null&&tt!==n);if(B===null?x=f:B.next=T,!jn(f,t.memoizedState)&&(sn=!0,ft&&(a=Xr,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=B,s.lastRenderedState=f}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Gu(t){var n=nn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);jn(f,n.memoizedState)||(sn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function kp(t,n,a){var s=se,u=nn(),f=xe;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!jn((Fe||u).memoizedState,a);if(x&&(u.memoizedState=a,sn=!0),u=u.queue,Xu(qp.bind(null,s,u,t),[t]),u.getSnapshot!==n||x||rn!==null&&rn.memoizedState.tag&1){if(s.flags|=2048,Kr(9,{destroy:void 0},Wp.bind(null,s,u,a,n),null),We===null)throw Error(r(349));f||(ji&127)!==0||Xp(s,n,a)}return a}function Xp(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=se.updateQueue,n===null?(n=vl(),se.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Wp(t,n,a,s){n.value=a,n.getSnapshot=s,jp(n)&&Yp(t)}function qp(t,n,a){return a(function(){jp(n)&&Yp(t)})}function jp(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!jn(t,a)}catch{return!0}}function Yp(t){var n=ir(t,2);n!==null&&Hn(n,t,2)}function Vu(t){var n=Un();if(typeof t=="function"){var a=t;if(t=a(),hr){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:t},n}function Zp(t,n,a,s){return t.baseState=a,Hu(t,Fe,typeof s=="function"?s:Yi)}function _x(t,n,a,s,u){if(El(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};P.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,Kp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Kp(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var f=P.T,x={};P.T=x;try{var T=a(u,s),B=P.S;B!==null&&B(x,T),Qp(t,n,T)}catch(tt){ku(t,n,tt)}finally{f!==null&&x.types!==null&&(f.types=x.types),P.T=f}}else try{f=a(u,s),Qp(t,n,f)}catch(tt){ku(t,n,tt)}}function Qp(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Jp(t,n,s)},function(s){return ku(t,n,s)}):Jp(t,n,a)}function Jp(t,n,a){n.status="fulfilled",n.value=a,$p(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Kp(t,a)))}function ku(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,$p(n),n=n.next;while(n!==s)}t.action=null}function $p(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function tm(t,n){return n}function em(t,n){if(xe){var a=We.formState;if(a!==null){t:{var s=se;if(xe){if(qe){e:{for(var u=qe,f=ci;u.nodeType!==8;){if(!f){u=null;break e}if(u=fi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){qe=fi(u.nextSibling),s=u.data==="F!";break t}}Sa(s)}s=!1}s&&(n=a[0])}}return a=Un(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tm,lastRenderedState:n},a.queue=s,a=ym.bind(null,se,s),s.dispatch=a,s=Vu(!1),f=Zu.bind(null,se,!1,s.queue),s=Un(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=_x.bind(null,se,u,f,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function nm(t){var n=nn();return im(n,Fe,t)}function im(t,n,a){if(n=Hu(t,n,tm)[0],t=yl(Yi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=so(n)}catch(x){throw x===Wr?ul:x}else s=n;n=nn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(se.flags|=2048,Kr(9,{destroy:void 0},vx.bind(null,u,a),null)),[s,f,t]}function vx(t,n){t.action=n}function am(t){var n=nn(),a=Fe;if(a!==null)return im(n,a,t);nn(),n=n.memoizedState,a=nn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Kr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=se.updateQueue,n===null&&(n=vl(),se.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function rm(){return nn().memoizedState}function Sl(t,n,a,s){var u=Un();se.flags|=t,u.memoizedState=Kr(1|n,{destroy:void 0},a,s===void 0?null:s)}function Ml(t,n,a,s){var u=nn();s=s===void 0?null:s;var f=u.memoizedState.inst;Fe!==null&&s!==null&&Ou(s,Fe.memoizedState.deps)?u.memoizedState=Kr(n,f,a,s):(se.flags|=t,u.memoizedState=Kr(1|n,f,a,s))}function sm(t,n){Sl(8390656,8,t,n)}function Xu(t,n){Ml(2048,8,t,n)}function xx(t){se.flags|=4;var n=se.updateQueue;if(n===null)n=vl(),se.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function om(t){var n=nn().memoizedState;return xx({ref:n,nextImpl:t}),function(){if((Re&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function lm(t,n){return Ml(4,2,t,n)}function cm(t,n){return Ml(4,4,t,n)}function um(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function fm(t,n,a){a=a!=null?a.concat([t]):null,Ml(4,4,um.bind(null,n,t),a)}function Wu(){}function hm(t,n){var a=nn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Ou(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function dm(t,n){var a=nn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Ou(n,s[1]))return s[0];if(s=t(),hr){Ot(!0);try{t()}finally{Ot(!1)}}return a.memoizedState=[s,n],s}function qu(t,n,a){return a===void 0||(ji&1073741824)!==0&&(ge&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=pg(),se.lanes|=t,Da|=t,a)}function pm(t,n,a,s){return jn(a,n)?a:jr.current!==null?(t=qu(t,a,s),jn(t,n)||(sn=!0),t):(ji&42)===0||(ji&1073741824)!==0&&(ge&261930)===0?(sn=!0,t.memoizedState=a):(t=pg(),se.lanes|=t,Da|=t,n)}function mm(t,n,a,s,u){var f=Q.p;Q.p=f!==0&&8>f?f:8;var x=P.T,T={};P.T=T,Zu(t,!1,n,a);try{var B=u(),tt=P.S;if(tt!==null&&tt(T,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var ft=px(B,s);oo(t,n,ft,$n(t))}else oo(t,n,s,$n(t))}catch(mt){oo(t,n,{then:function(){},status:"rejected",reason:mt},$n())}finally{Q.p=f,x!==null&&T.types!==null&&(x.types=T.types),P.T=x}}function yx(){}function ju(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=gm(t).queue;mm(t,u,n,Z,a===null?yx:function(){return _m(t),a(s)})}function gm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:Z},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function _m(t){var n=gm(t);n.next===null&&(n=t.alternate.memoizedState),oo(t,n.next.queue,{},$n())}function Yu(){return Sn(bo)}function vm(){return nn().memoizedState}function xm(){return nn().memoizedState}function Sx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=$n();t=Ta(a);var s=ba(n,t,a);s!==null&&(Hn(s,n,a),no(s,n,a)),n={cache:Eu()},t.payload=n;return}n=n.return}}function Mx(t,n,a){var s=$n();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},El(t)?Sm(n,a):(a=hu(t,n,a,s),a!==null&&(Hn(a,t,s),Mm(a,n,s)))}function ym(t,n,a){var s=$n();oo(t,n,a,s)}function oo(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(El(t))Sm(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,T=f(x,a);if(u.hasEagerState=!0,u.eagerState=T,jn(T,x))return il(t,n,u,0),We===null&&nl(),!1}catch{}finally{}if(a=hu(t,n,u,s),a!==null)return Hn(a,t,s),Mm(a,n,s),!0}return!1}function Zu(t,n,a,s){if(s={lane:2,revertLane:Cf(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},El(t)){if(n)throw Error(r(479))}else n=hu(t,a,s,2),n!==null&&Hn(n,t,2)}function El(t){var n=t.alternate;return t===se||n!==null&&n===se}function Sm(t,n){Yr=gl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Mm(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Is(t,a)}}var lo={readContext:Sn,use:xl,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e};lo.useEffectEvent=$e;var Em={readContext:Sn,use:xl,useCallback:function(t,n){return Un().memoizedState=[t,n===void 0?null:n],t},useContext:Sn,useEffect:sm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Sl(4194308,4,um.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Sl(4194308,4,t,n)},useInsertionEffect:function(t,n){Sl(4,2,t,n)},useMemo:function(t,n){var a=Un();n=n===void 0?null:n;var s=t();if(hr){Ot(!0);try{t()}finally{Ot(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Un();if(a!==void 0){var u=a(n);if(hr){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=Mx.bind(null,se,t),[s.memoizedState,t]},useRef:function(t){var n=Un();return t={current:t},n.memoizedState=t},useState:function(t){t=Vu(t);var n=t.queue,a=ym.bind(null,se,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Wu,useDeferredValue:function(t,n){var a=Un();return qu(a,t,n)},useTransition:function(){var t=Vu(!1);return t=mm.bind(null,se,t.queue,!0,!1),Un().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=se,u=Un();if(xe){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),We===null)throw Error(r(349));(ge&127)!==0||Xp(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,sm(qp.bind(null,s,f,t),[t]),s.flags|=2048,Kr(9,{destroy:void 0},Wp.bind(null,s,f,a,n),null),a},useId:function(){var t=Un(),n=We.identifierPrefix;if(xe){var a=Di,s=wi;a=(s&~(1<<32-$t(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=_l++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=mx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Yu,useFormState:em,useActionState:em,useOptimistic:function(t){var n=Un();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Zu.bind(null,se,!0,a),a.dispatch=n,[t,n]},useMemoCache:Fu,useCacheRefresh:function(){return Un().memoizedState=Sx.bind(null,se)},useEffectEvent:function(t){var n=Un(),a={impl:t};return n.memoizedState=a,function(){if((Re&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Ku={readContext:Sn,use:xl,useCallback:hm,useContext:Sn,useEffect:Xu,useImperativeHandle:fm,useInsertionEffect:lm,useLayoutEffect:cm,useMemo:dm,useReducer:yl,useRef:rm,useState:function(){return yl(Yi)},useDebugValue:Wu,useDeferredValue:function(t,n){var a=nn();return pm(a,Fe.memoizedState,t,n)},useTransition:function(){var t=yl(Yi)[0],n=nn().memoizedState;return[typeof t=="boolean"?t:so(t),n]},useSyncExternalStore:kp,useId:vm,useHostTransitionStatus:Yu,useFormState:nm,useActionState:nm,useOptimistic:function(t,n){var a=nn();return Zp(a,Fe,t,n)},useMemoCache:Fu,useCacheRefresh:xm};Ku.useEffectEvent=om;var Tm={readContext:Sn,use:xl,useCallback:hm,useContext:Sn,useEffect:Xu,useImperativeHandle:fm,useInsertionEffect:lm,useLayoutEffect:cm,useMemo:dm,useReducer:Gu,useRef:rm,useState:function(){return Gu(Yi)},useDebugValue:Wu,useDeferredValue:function(t,n){var a=nn();return Fe===null?qu(a,t,n):pm(a,Fe.memoizedState,t,n)},useTransition:function(){var t=Gu(Yi)[0],n=nn().memoizedState;return[typeof t=="boolean"?t:so(t),n]},useSyncExternalStore:kp,useId:vm,useHostTransitionStatus:Yu,useFormState:am,useActionState:am,useOptimistic:function(t,n){var a=nn();return Fe!==null?Zp(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Fu,useCacheRefresh:xm};Tm.useEffectEvent=om;function Qu(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:v({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Ju={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=$n(),u=Ta(s);u.payload=n,a!=null&&(u.callback=a),n=ba(t,u,s),n!==null&&(Hn(n,t,s),no(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=$n(),u=Ta(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ba(t,u,s),n!==null&&(Hn(n,t,s),no(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=$n(),s=Ta(a);s.tag=2,n!=null&&(s.callback=n),n=ba(t,s,a),n!==null&&(Hn(n,t,a),no(n,t,a))}};function bm(t,n,a,s,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,x):n.prototype&&n.prototype.isPureReactComponent?!Ys(a,s)||!Ys(u,f):!0}function Am(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Ju.enqueueReplaceState(n,n.state,null)}function dr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=v({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Rm(t){el(t)}function Cm(t){console.error(t)}function wm(t){el(t)}function Tl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Dm(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function $u(t,n,a){return a=Ta(a),a.tag=3,a.payload={element:null},a.callback=function(){Tl(t,n)},a}function Um(t){return t=Ta(t),t.tag=3,t}function Lm(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;t.payload=function(){return u(f)},t.callback=function(){Dm(n,a,s)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){Dm(n,a,s),typeof u!="function"&&(Ua===null?Ua=new Set([this]):Ua.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})})}function Ex(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Vr(n,a,u,!0),a=Zn.current,a!==null){switch(a.tag){case 31:case 13:return ui===null?Pl():a.alternate===null&&tn===0&&(tn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===fl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),bf(t,s,u)),!1;case 22:return a.flags|=65536,s===fl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),bf(t,s,u)),!1}throw Error(r(435,a.tag))}return bf(t,s,u),Pl(),!1}if(xe)return n=Zn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==vu&&(t=Error(r(422),{cause:s}),Qs(si(t,a)))):(s!==vu&&(n=Error(r(423),{cause:s}),Qs(si(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=si(s,a),u=$u(t.stateNode,s,u),wu(t,u),tn!==4&&(tn=2)),!1;var f=Error(r(520),{cause:s});if(f=si(f,a),_o===null?_o=[f]:_o.push(f),tn!==4&&(tn=2),n===null)return!0;s=si(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=$u(a.stateNode,s,t),wu(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ua===null||!Ua.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Um(u),Lm(u,t,a,s),wu(a,u),!1}a=a.return}while(a!==null);return!1}var tf=Error(r(461)),sn=!1;function Mn(t,n,a,s){n.child=t===null?Pp(n,null,a,s):fr(n,t.child,a,s)}function Nm(t,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var x={};for(var T in s)T!=="ref"&&(x[T]=s[T])}else x=s;return or(n),s=zu(t,n,a,x,f,u),T=Pu(),t!==null&&!sn?(Bu(t,n,u),Zi(t,n,u)):(xe&&T&&gu(n),n.flags|=1,Mn(t,n,s,u),n.child)}function Om(t,n,a,s,u){if(t===null){var f=a.type;return typeof f=="function"&&!du(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,zm(t,n,f,s,u)):(t=rl(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!cf(t,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Ys,a(x,s)&&t.ref===n.ref)return Zi(t,n,u)}return n.flags|=1,t=ki(f,s),t.ref=n.ref,t.return=n,n.child=t}function zm(t,n,a,s,u){if(t!==null){var f=t.memoizedProps;if(Ys(f,s)&&t.ref===n.ref)if(sn=!1,n.pendingProps=s=f,cf(t,u))(t.flags&131072)!==0&&(sn=!0);else return n.lanes=t.lanes,Zi(t,n,u)}return ef(t,n,a,s,u)}function Pm(t,n,a,s){var u=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return Bm(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&cl(n,f!==null?f.cachePool:null),f!==null?Fp(n,f):Uu(),Hp(n);else return s=n.lanes=536870912,Bm(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(cl(n,f.cachePool),Fp(n,f),Ra(),n.memoizedState=null):(t!==null&&cl(n,null),Uu(),Ra());return Mn(t,n,u,a),n.child}function co(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Bm(t,n,a,s,u){var f=bu();return f=f===null?null:{parent:an._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&cl(n,null),Uu(),Hp(n),t!==null&&Vr(t,n,s,!0),n.childLanes=u,null}function bl(t,n){return n=Rl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Im(t,n,a){return fr(n,t.child,null,a),t=bl(n,n.pendingProps),t.flags|=2,Kn(n),n.memoizedState=null,t}function Tx(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(s.mode==="hidden")return t=bl(n,s),n.lanes=536870912,co(null,t);if(Nu(n),(t=qe)?(t=Kg(t,ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:xa!==null?{id:wi,overflow:Di}:null,retryLane:536870912,hydrationErrors:null},a=Sp(t),a.return=n,n.child=a,yn=n,qe=null)):t=null,t===null)throw Sa(n);return n.lanes=536870912,null}return bl(n,s)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(Nu(n),u)if(n.flags&256)n.flags&=-257,n=Im(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(sn||Vr(t,n,a,!1),u=(a&t.childLanes)!==0,sn||u){if(s=We,s!==null&&(x=Ci(s,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,ir(t,x),Hn(s,t,x),tf;Pl(),n=Im(t,n,a)}else t=f.treeContext,qe=fi(x.nextSibling),yn=n,xe=!0,ya=null,ci=!1,t!==null&&Tp(n,t),n=bl(n,s),n.flags|=4096;return n}return t=ki(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Al(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ef(t,n,a,s,u){return or(n),a=zu(t,n,a,s,void 0,u),s=Pu(),t!==null&&!sn?(Bu(t,n,u),Zi(t,n,u)):(xe&&s&&gu(n),n.flags|=1,Mn(t,n,a,u),n.child)}function Fm(t,n,a,s,u,f){return or(n),n.updateQueue=null,a=Vp(n,s,a,u),Gp(t),s=Pu(),t!==null&&!sn?(Bu(t,n,f),Zi(t,n,f)):(xe&&s&&gu(n),n.flags|=1,Mn(t,n,a,f),n.child)}function Hm(t,n,a,s,u){if(or(n),n.stateNode===null){var f=Ir,x=a.contextType;typeof x=="object"&&x!==null&&(f=Sn(x)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Ju,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Ru(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Sn(x):Ir,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Qu(n,a,x,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&Ju.enqueueReplaceState(f,f.state,null),ao(n,s,f,u),io(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,B=dr(a,T);f.props=B;var tt=f.context,ft=a.contextType;x=Ir,typeof ft=="object"&&ft!==null&&(x=Sn(ft));var mt=a.getDerivedStateFromProps;ft=typeof mt=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,ft||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||tt!==x)&&Am(n,f,s,x),Ea=!1;var et=n.memoizedState;f.state=et,ao(n,s,f,u),io(),tt=n.memoizedState,T||et!==tt||Ea?(typeof mt=="function"&&(Qu(n,a,mt,s),tt=n.memoizedState),(B=Ea||bm(n,a,B,s,et,tt,x))?(ft||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=tt),f.props=s,f.state=tt,f.context=x,s=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Cu(t,n),x=n.memoizedProps,ft=dr(a,x),f.props=ft,mt=n.pendingProps,et=f.context,tt=a.contextType,B=Ir,typeof tt=="object"&&tt!==null&&(B=Sn(tt)),T=a.getDerivedStateFromProps,(tt=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==mt||et!==B)&&Am(n,f,s,B),Ea=!1,et=n.memoizedState,f.state=et,ao(n,s,f,u),io();var st=n.memoizedState;x!==mt||et!==st||Ea||t!==null&&t.dependencies!==null&&ol(t.dependencies)?(typeof T=="function"&&(Qu(n,a,T,s),st=n.memoizedState),(ft=Ea||bm(n,a,ft,s,et,st,B)||t!==null&&t.dependencies!==null&&ol(t.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,st,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,st,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&et===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&et===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=st),f.props=s,f.state=st,f.context=B,s=ft):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&et===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&et===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,Al(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=fr(n,t.child,null,u),n.child=fr(n,null,a,u)):Mn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=Zi(t,n,u),t}function Gm(t,n,a,s){return rr(),n.flags|=256,Mn(t,n,a,s),n.child}var nf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function af(t){return{baseLanes:t,cachePool:Dp()}}function rf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Jn),t}function Vm(t,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(en.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(u?Aa(n):Ra(),(t=qe)?(t=Kg(t,ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:xa!==null?{id:wi,overflow:Di}:null,retryLane:536870912,hydrationErrors:null},a=Sp(t),a.return=n,n.child=a,yn=n,qe=null)):t=null,t===null)throw Sa(n);return Gf(t)?n.lanes=32:n.lanes=536870912,null}var T=s.children;return s=s.fallback,u?(Ra(),u=n.mode,T=Rl({mode:"hidden",children:T},u),s=ar(s,u,a,null),T.return=n,s.return=n,T.sibling=s,n.child=T,s=n.child,s.memoizedState=af(a),s.childLanes=rf(t,x,a),n.memoizedState=nf,co(null,s)):(Aa(n),sf(n,T))}var B=t.memoizedState;if(B!==null&&(T=B.dehydrated,T!==null)){if(f)n.flags&256?(Aa(n),n.flags&=-257,n=of(t,n,a)):n.memoizedState!==null?(Ra(),n.child=t.child,n.flags|=128,n=null):(Ra(),T=s.fallback,u=n.mode,s=Rl({mode:"visible",children:s.children},u),T=ar(T,u,a,null),T.flags|=2,s.return=n,T.return=n,s.sibling=T,n.child=s,fr(n,t.child,null,a),s=n.child,s.memoizedState=af(a),s.childLanes=rf(t,x,a),n.memoizedState=nf,n=co(null,s));else if(Aa(n),Gf(T)){if(x=T.nextSibling&&T.nextSibling.dataset,x)var tt=x.dgst;x=tt,s=Error(r(419)),s.stack="",s.digest=x,Qs({value:s,source:null,stack:null}),n=of(t,n,a)}else if(sn||Vr(t,n,a,!1),x=(a&t.childLanes)!==0,sn||x){if(x=We,x!==null&&(s=Ci(x,a),s!==0&&s!==B.retryLane))throw B.retryLane=s,ir(t,s),Hn(x,t,s),tf;Hf(T)||Pl(),n=of(t,n,a)}else Hf(T)?(n.flags|=192,n.child=t.child,n=null):(t=B.treeContext,qe=fi(T.nextSibling),yn=n,xe=!0,ya=null,ci=!1,t!==null&&Tp(n,t),n=sf(n,s.children),n.flags|=4096);return n}return u?(Ra(),T=s.fallback,u=n.mode,B=t.child,tt=B.sibling,s=ki(B,{mode:"hidden",children:s.children}),s.subtreeFlags=B.subtreeFlags&65011712,tt!==null?T=ki(tt,T):(T=ar(T,u,a,null),T.flags|=2),T.return=n,s.return=n,s.sibling=T,n.child=s,co(null,s),s=n.child,T=t.child.memoizedState,T===null?T=af(a):(u=T.cachePool,u!==null?(B=an._currentValue,u=u.parent!==B?{parent:B,pool:B}:u):u=Dp(),T={baseLanes:T.baseLanes|a,cachePool:u}),s.memoizedState=T,s.childLanes=rf(t,x,a),n.memoizedState=nf,co(t.child,s)):(Aa(n),a=t.child,t=a.sibling,a=ki(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function sf(t,n){return n=Rl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Rl(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function of(t,n,a){return fr(n,t.child,null,a),t=sf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function km(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Su(t.return,n,a)}function lf(t,n,a,s,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=s,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function Xm(t,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var x=en.current,T=(x&2)!==0;if(T?(x=x&1|2,n.flags|=128):x&=1,yt(en,x),Mn(t,n,s,a),s=xe?Ks:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&km(t,a,n);else if(t.tag===19)km(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&ml(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),lf(n,!1,u,a,f,s);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&ml(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}lf(n,!0,a,null,f,s);break;case"together":lf(n,!1,null,null,void 0,s);break;default:n.memoizedState=null}return n.child}function Zi(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Da|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Vr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ki(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ki(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function cf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ol(t)))}function bx(t,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),Ma(n,an,t.memoizedState.cache),rr();break;case 27:case 5:ie(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:Ma(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Nu(n),null;break;case 13:var s=n.memoizedState;if(s!==null)return s.dehydrated!==null?(Aa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Vm(t,n,a):(Aa(n),t=Zi(t,n,a),t!==null?t.sibling:null);Aa(n);break;case 19:var u=(t.flags&128)!==0;if(s=(a&n.childLanes)!==0,s||(Vr(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Xm(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),yt(en,en.current),s)break;return null;case 22:return n.lanes=0,Pm(t,n,a,n.pendingProps);case 24:Ma(n,an,t.memoizedState.cache)}return Zi(t,n,a)}function Wm(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)sn=!0;else{if(!cf(t,a)&&(n.flags&128)===0)return sn=!1,bx(t,n,a);sn=(t.flags&131072)!==0}else sn=!1,xe&&(n.flags&1048576)!==0&&Ep(n,Ks,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=cr(n.elementType),n.type=t,typeof t=="function")du(t)?(s=dr(t,s),n.tag=1,n=Hm(null,n,t,s,a)):(n.tag=0,n=ef(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===w){n.tag=11,n=Nm(null,n,t,s,a);break t}else if(u===z){n.tag=14,n=Om(null,n,t,s,a);break t}}throw n=gt(t)||t,Error(r(306,n,""))}}return n;case 0:return ef(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=dr(s,n.pendingProps),Hm(t,n,s,u,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,Cu(t,n),ao(n,s,null,a);var x=n.memoizedState;if(s=x.cache,Ma(n,an,s),s!==f.cache&&Mu(n,[an],a,!0),io(),s=x.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Gm(t,n,s,a);break t}else if(s!==u){u=si(Error(r(424)),n),Qs(u),n=Gm(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=fi(t.firstChild),yn=n,xe=!0,ya=null,ci=!0,a=Pp(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(rr(),s===u){n=Zi(t,n,a);break t}Mn(t,n,s,a)}n=n.child}return n;case 26:return Al(t,n),t===null?(a=n_(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(a=n.type,t=n.pendingProps,s=kl(Et.current).createElement(a),s[Je]=n,s[vn]=t,En(s,a,t),Dt(s),n.stateNode=s):n.memoizedState=n_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ie(n),t===null&&xe&&(s=n.stateNode=$g(n.type,n.pendingProps,Et.current),yn=n,ci=!0,u=qe,za(n.type)?(Vf=u,qe=fi(s.firstChild)):qe=u),Mn(t,n,n.pendingProps.children,a),Al(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((u=s=qe)&&(s=ey(s,n.type,n.pendingProps,ci),s!==null?(n.stateNode=s,yn=n,qe=fi(s.firstChild),ci=!1,u=!0):u=!1),u||Sa(n)),ie(n),u=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,s=f.children,Bf(u,f)?s=null:x!==null&&Bf(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=zu(t,n,gx,null,null,a),bo._currentValue=u),Al(t,n),Mn(t,n,s,a),n.child;case 6:return t===null&&xe&&((t=a=qe)&&(a=ny(a,n.pendingProps,ci),a!==null?(n.stateNode=a,yn=n,qe=null,t=!0):t=!1),t||Sa(n)),null;case 13:return Vm(t,n,a);case 4:return Ht(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=fr(n,null,s,a):Mn(t,n,s,a),n.child;case 11:return Nm(t,n,n.type,n.pendingProps,a);case 7:return Mn(t,n,n.pendingProps,a),n.child;case 8:return Mn(t,n,n.pendingProps.children,a),n.child;case 12:return Mn(t,n,n.pendingProps.children,a),n.child;case 10:return s=n.pendingProps,Ma(n,n.type,s.value),Mn(t,n,s.children,a),n.child;case 9:return u=n.type._context,s=n.pendingProps.children,or(n),u=Sn(u),s=s(u),n.flags|=1,Mn(t,n,s,a),n.child;case 14:return Om(t,n,n.type,n.pendingProps,a);case 15:return zm(t,n,n.type,n.pendingProps,a);case 19:return Xm(t,n,a);case 31:return Tx(t,n,a);case 22:return Pm(t,n,a,n.pendingProps);case 24:return or(n),s=Sn(an),t===null?(u=bu(),u===null&&(u=We,f=Eu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},Ru(n),Ma(n,an,u)):((t.lanes&a)!==0&&(Cu(t,n),ao(n,null,null,a),io()),u=t.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ma(n,an,s)):(s=f.cache,Ma(n,an,s),s!==u.cache&&Mu(n,[an],a,!0))),Mn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ki(t){t.flags|=4}function uf(t,n,a,s,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(vg())t.flags|=8192;else throw ur=fl,Au}else t.flags&=-16777217}function qm(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!o_(n))if(vg())t.flags|=8192;else throw ur=fl,Au}function Cl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?cn():536870912,t.lanes|=n,ts|=n)}function uo(t,n){if(!xe)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null}}function je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&65011712,s|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function Ax(t,n,a){var s=n.pendingProps;switch(_u(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(n),null;case 1:return je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),qi(an),Ft(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Gr(n)?Ki(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,xu())),je(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Ki(n),f!==null?(je(n),qm(n,f)):(je(n),uf(n,u,null,s,a))):f?f!==t.memoizedState?(Ki(n),je(n),qm(n,f)):(je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Ki(n),je(n),uf(n,u,t,s,a)),null;case 27:if(Pe(n),a=Et.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ki(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return je(n),null}t=j.current,Gr(n)?bp(n):(t=$g(u,s,a),n.stateNode=t,Ki(n))}return je(n),null;case 5:if(Pe(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ki(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return je(n),null}if(f=j.current,Gr(n))bp(n);else{var x=kl(Et.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?x.createElement("select",{is:s.is}):x.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?x.createElement(u,{is:s.is}):x.createElement(u)}}f[Je]=n,f[vn]=s;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(En(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Ki(n)}}return je(n),uf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Ki(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=Et.current,Gr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=yn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Je]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Vg(t.nodeValue,a)),t||Sa(n,!0)}else t=kl(t).createTextNode(s),t[Je]=n,n.stateNode=t}return je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=Gr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Je]=n}else rr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),t=!1}else a=xu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Kn(n),n):(Kn(n),null);if((n.flags&128)!==0)throw Error(r(558))}return je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Gr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Je]=n}else rr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),u=!1}else u=xu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Kn(n),n):(Kn(n),null)}return Kn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Cl(n,n.updateQueue),je(n),null);case 4:return Ft(),t===null&&Lf(n.stateNode.containerInfo),je(n),null;case 10:return qi(n.type),je(n),null;case 19:if(it(en),s=n.memoizedState,s===null)return je(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)uo(s,!1);else{if(tn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=ml(t),f!==null){for(n.flags|=128,uo(s,!1),t=f.updateQueue,n.updateQueue=t,Cl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)yp(a,t),a=a.sibling;return yt(en,en.current&1|2),xe&&Xi(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&ht()>Nl&&(n.flags|=128,u=!0,uo(s,!1),n.lanes=4194304)}else{if(!u)if(t=ml(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Cl(n,t),uo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!f.alternate&&!xe)return je(n),null}else 2*ht()-s.renderingStartTime>Nl&&a!==536870912&&(n.flags|=128,u=!0,uo(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=ht(),t.sibling=null,a=en.current,yt(en,u?a&1|2:a&1),xe&&Xi(n,s.treeForkCount),t):(je(n),null);case 22:case 23:return Kn(n),Lu(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(je(n),n.subtreeFlags&6&&(n.flags|=8192)):je(n),a=n.updateQueue,a!==null&&Cl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&it(lr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),qi(an),je(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function Rx(t,n){switch(_u(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return qi(an),Ft(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Pe(n),null;case 31:if(n.memoizedState!==null){if(Kn(n),n.alternate===null)throw Error(r(340));rr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Kn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));rr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return it(en),null;case 4:return Ft(),null;case 10:return qi(n.type),null;case 22:case 23:return Kn(n),Lu(),t!==null&&it(lr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return qi(an),null;case 25:return null;default:return null}}function jm(t,n){switch(_u(n),n.tag){case 3:qi(an),Ft();break;case 26:case 27:case 5:Pe(n);break;case 4:Ft();break;case 31:n.memoizedState!==null&&Kn(n);break;case 13:Kn(n);break;case 19:it(en);break;case 10:qi(n.type);break;case 22:case 23:Kn(n),Lu(),t!==null&&it(lr);break;case 24:qi(an)}}function fo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var f=a.create,x=a.inst;s=f(),x.destroy=s}a=a.next}while(a!==u)}}catch(T){Oe(n,n.return,T)}}function Ca(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&t)===t){var x=s.inst,T=x.destroy;if(T!==void 0){x.destroy=void 0,u=n;var B=a,tt=T;try{tt()}catch(ft){Oe(u,B,ft)}}}s=s.next}while(s!==f)}}catch(ft){Oe(n,n.return,ft)}}function Ym(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Ip(n,a)}catch(s){Oe(t,t.return,s)}}}function Zm(t,n,a){a.props=dr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Oe(t,n,s)}}function ho(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(u){Oe(t,n,u)}}function Ui(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Oe(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Oe(t,n,u)}else a.current=null}function Km(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Oe(t,t.return,u)}}function ff(t,n,a){try{var s=t.stateNode;Zx(s,t.type,a,n),s[vn]=n}catch(u){Oe(t,t.return,u)}}function Qm(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&za(t.type)||t.tag===4}function hf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Qm(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&za(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function df(t,n,a){var s=t.tag;if(s===5||s===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Gi));else if(s!==4&&(s===27&&za(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(df(t,n,a),t=t.sibling;t!==null;)df(t,n,a),t=t.sibling}function wl(t,n,a){var s=t.tag;if(s===5||s===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(s!==4&&(s===27&&za(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(wl(t,n,a),t=t.sibling;t!==null;)wl(t,n,a),t=t.sibling}function Jm(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);En(n,s,a),n[Je]=t,n[vn]=a}catch(f){Oe(t,t.return,f)}}var Qi=!1,on=!1,pf=!1,$m=typeof WeakSet=="function"?WeakSet:Set,mn=null;function Cx(t,n){if(t=t.containerInfo,zf=Kl,t=fp(t),su(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var s=a.getSelection&&a.getSelection();if(s&&s.rangeCount!==0){a=s.anchorNode;var u=s.anchorOffset,f=s.focusNode;s=s.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var x=0,T=-1,B=-1,tt=0,ft=0,mt=t,et=null;e:for(;;){for(var st;mt!==a||u!==0&&mt.nodeType!==3||(T=x+u),mt!==f||s!==0&&mt.nodeType!==3||(B=x+s),mt.nodeType===3&&(x+=mt.nodeValue.length),(st=mt.firstChild)!==null;)et=mt,mt=st;for(;;){if(mt===t)break e;if(et===a&&++tt===u&&(T=x),et===f&&++ft===s&&(B=x),(st=mt.nextSibling)!==null)break;mt=et,et=mt.parentNode}mt=st}a=T===-1||B===-1?null:{start:T,end:B}}else a=null}a=a||{start:0,end:0}}else a=null;for(Pf={focusedElem:t,selectionRange:a},Kl=!1,mn=n;mn!==null;)if(n=mn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,mn=t;else for(;mn!==null;){switch(n=mn,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,s=a.stateNode;try{var It=dr(a.type,u);t=s.getSnapshotBeforeUpdate(It,f),s.__reactInternalSnapshotBeforeUpdate=t}catch(Kt){Oe(a,a.return,Kt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Ff(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Ff(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=n.sibling,t!==null){t.return=n.return,mn=t;break}mn=n.return}}function tg(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:$i(t,a),s&4&&fo(5,a);break;case 1:if($i(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Oe(a,a.return,x)}else{var u=dr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Oe(a,a.return,x)}}s&64&&Ym(a),s&512&&ho(a,a.return);break;case 3:if($i(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Ip(t,n)}catch(x){Oe(a,a.return,x)}}break;case 27:n===null&&s&4&&Jm(a);case 26:case 5:$i(t,a),n===null&&s&4&&Km(a),s&512&&ho(a,a.return);break;case 12:$i(t,a);break;case 31:$i(t,a),s&4&&ig(t,a);break;case 13:$i(t,a),s&4&&ag(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Bx.bind(null,a),iy(t,a))));break;case 22:if(s=a.memoizedState!==null||Qi,!s){n=n!==null&&n.memoizedState!==null||on,u=Qi;var f=on;Qi=s,(on=n)&&!f?ta(t,a,(a.subtreeFlags&8772)!==0):$i(t,a),Qi=u,on=f}break;case 30:break;default:$i(t,a)}}function eg(t){var n=t.alternate;n!==null&&(t.alternate=null,eg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&rt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ke=null,Pn=!1;function Ji(t,n,a){for(a=a.child;a!==null;)ng(t,n,a),a=a.sibling}function ng(t,n,a){if(Wt&&typeof Wt.onCommitFiberUnmount=="function")try{Wt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:on||Ui(a,n),Ji(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:on||Ui(a,n);var s=Ke,u=Pn;za(a.type)&&(Ke=a.stateNode,Pn=!1),Ji(t,n,a),Mo(a.stateNode),Ke=s,Pn=u;break;case 5:on||Ui(a,n);case 6:if(s=Ke,u=Pn,Ke=null,Ji(t,n,a),Ke=s,Pn=u,Ke!==null)if(Pn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(a.stateNode)}catch(f){Oe(a,n,f)}else try{Ke.removeChild(a.stateNode)}catch(f){Oe(a,n,f)}break;case 18:Ke!==null&&(Pn?(t=Ke,Yg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),ls(t)):Yg(Ke,a.stateNode));break;case 4:s=Ke,u=Pn,Ke=a.stateNode.containerInfo,Pn=!0,Ji(t,n,a),Ke=s,Pn=u;break;case 0:case 11:case 14:case 15:Ca(2,a,n),on||Ca(4,a,n),Ji(t,n,a);break;case 1:on||(Ui(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&Zm(a,n,s)),Ji(t,n,a);break;case 21:Ji(t,n,a);break;case 22:on=(s=on)||a.memoizedState!==null,Ji(t,n,a),on=s;break;default:Ji(t,n,a)}}function ig(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ls(t)}catch(a){Oe(n,n.return,a)}}}function ag(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ls(t)}catch(a){Oe(n,n.return,a)}}function wx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new $m),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new $m),n;default:throw Error(r(435,t.tag))}}function Dl(t,n){var a=wx(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=Ix.bind(null,t,s);s.then(u,u)}})}function Bn(t,n){var a=n.deletions;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s],f=t,x=n,T=x;t:for(;T!==null;){switch(T.tag){case 27:if(za(T.type)){Ke=T.stateNode,Pn=!1;break t}break;case 5:Ke=T.stateNode,Pn=!1;break t;case 3:case 4:Ke=T.stateNode.containerInfo,Pn=!0;break t}T=T.return}if(Ke===null)throw Error(r(160));ng(f,x,u),Ke=null,Pn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)rg(n,t),n=n.sibling}var xi=null;function rg(t,n){var a=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Bn(n,t),In(t),s&4&&(Ca(3,t,t.return),fo(3,t),Ca(5,t,t.return));break;case 1:Bn(n,t),In(t),s&512&&(on||a===null||Ui(a,a.return)),s&64&&Qi&&(t=t.updateQueue,t!==null&&(s=t.callbacks,s!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?s:a.concat(s))));break;case 26:var u=xi;if(Bn(n,t),In(t),s&512&&(on||a===null||Ui(a,a.return)),s&4){var f=a!==null?a.memoizedState:null;if(s=t.memoizedState,a===null)if(s===null)if(t.stateNode===null){t:{s=t.type,a=t.memoizedProps,u=u.ownerDocument||u;e:switch(s){case"title":f=u.getElementsByTagName("title")[0],(!f||f[k]||f[Je]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(s),u.head.insertBefore(f,u.querySelector("head > title"))),En(f,s,a),f[Je]=t,Dt(f),s=f;break t;case"link":var x=r_("link","href",u).get(s+(a.href||""));if(x){for(var T=0;T<x.length;T++)if(f=x[T],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){x.splice(T,1);break e}}f=u.createElement(s),En(f,s,a),u.head.appendChild(f);break;case"meta":if(x=r_("meta","content",u).get(s+(a.content||""))){for(T=0;T<x.length;T++)if(f=x[T],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){x.splice(T,1);break e}}f=u.createElement(s),En(f,s,a),u.head.appendChild(f);break;default:throw Error(r(468,s))}f[Je]=t,Dt(f),s=f}t.stateNode=s}else s_(u,t.type,t.stateNode);else t.stateNode=a_(u,s,t.memoizedProps);else f!==s?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,s===null?s_(u,t.type,t.stateNode):a_(u,s,t.memoizedProps)):s===null&&t.stateNode!==null&&ff(t,t.memoizedProps,a.memoizedProps)}break;case 27:Bn(n,t),In(t),s&512&&(on||a===null||Ui(a,a.return)),a!==null&&s&4&&ff(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Bn(n,t),In(t),s&512&&(on||a===null||Ui(a,a.return)),t.flags&32){u=t.stateNode;try{Ur(u,"")}catch(It){Oe(t,t.return,It)}}s&4&&t.stateNode!=null&&(u=t.memoizedProps,ff(t,u,a!==null?a.memoizedProps:u)),s&1024&&(pf=!0);break;case 6:if(Bn(n,t),In(t),s&4){if(t.stateNode===null)throw Error(r(162));s=t.memoizedProps,a=t.stateNode;try{a.nodeValue=s}catch(It){Oe(t,t.return,It)}}break;case 3:if(ql=null,u=xi,xi=Xl(n.containerInfo),Bn(n,t),xi=u,In(t),s&4&&a!==null&&a.memoizedState.isDehydrated)try{ls(n.containerInfo)}catch(It){Oe(t,t.return,It)}pf&&(pf=!1,sg(t));break;case 4:s=xi,xi=Xl(t.stateNode.containerInfo),Bn(n,t),In(t),xi=s;break;case 12:Bn(n,t),In(t);break;case 31:Bn(n,t),In(t),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,Dl(t,s)));break;case 13:Bn(n,t),In(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ll=ht()),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,Dl(t,s)));break;case 22:u=t.memoizedState!==null;var B=a!==null&&a.memoizedState!==null,tt=Qi,ft=on;if(Qi=tt||u,on=ft||B,Bn(n,t),on=ft,Qi=tt,In(t),s&8192)t:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||B||Qi||on||pr(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){B=a=n;try{if(f=B.stateNode,u)x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{T=B.stateNode;var mt=B.memoizedProps.style,et=mt!=null&&mt.hasOwnProperty("display")?mt.display:null;T.style.display=et==null||typeof et=="boolean"?"":(""+et).trim()}}catch(It){Oe(B,B.return,It)}}}else if(n.tag===6){if(a===null){B=n;try{B.stateNode.nodeValue=u?"":B.memoizedProps}catch(It){Oe(B,B.return,It)}}}else if(n.tag===18){if(a===null){B=n;try{var st=B.stateNode;u?Zg(st,!0):Zg(B.stateNode,!1)}catch(It){Oe(B,B.return,It)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break t;for(;n.sibling===null;){if(n.return===null||n.return===t)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}s&4&&(s=t.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,Dl(t,a))));break;case 19:Bn(n,t),In(t),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,Dl(t,s)));break;case 30:break;case 21:break;default:Bn(n,t),In(t)}}function In(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(Qm(s)){a=s;break}s=s.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,f=hf(t);wl(t,f,u);break;case 5:var x=a.stateNode;a.flags&32&&(Ur(x,""),a.flags&=-33);var T=hf(t);wl(t,T,x);break;case 3:case 4:var B=a.stateNode.containerInfo,tt=hf(t);df(t,tt,B);break;default:throw Error(r(161))}}catch(ft){Oe(t,t.return,ft)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function sg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;sg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function $i(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)tg(t,n.alternate,n),n=n.sibling}function pr(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Ca(4,n,n.return),pr(n);break;case 1:Ui(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Zm(n,n.return,a),pr(n);break;case 27:Mo(n.stateNode);case 26:case 5:Ui(n,n.return),pr(n);break;case 22:n.memoizedState===null&&pr(n);break;case 30:pr(n);break;default:pr(n)}t=t.sibling}}function ta(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var s=n.alternate,u=t,f=n,x=f.flags;switch(f.tag){case 0:case 11:case 15:ta(u,f,a),fo(4,f);break;case 1:if(ta(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(tt){Oe(s,s.return,tt)}if(s=f,u=s.updateQueue,u!==null){var T=s.stateNode;try{var B=u.shared.hiddenCallbacks;if(B!==null)for(u.shared.hiddenCallbacks=null,u=0;u<B.length;u++)Bp(B[u],T)}catch(tt){Oe(s,s.return,tt)}}a&&x&64&&Ym(f),ho(f,f.return);break;case 27:Jm(f);case 26:case 5:ta(u,f,a),a&&s===null&&x&4&&Km(f),ho(f,f.return);break;case 12:ta(u,f,a);break;case 31:ta(u,f,a),a&&x&4&&ig(u,f);break;case 13:ta(u,f,a),a&&x&4&&ag(u,f);break;case 22:f.memoizedState===null&&ta(u,f,a),ho(f,f.return);break;case 30:break;default:ta(u,f,a)}n=n.sibling}}function mf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Js(a))}function gf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Js(t))}function yi(t,n,a,s){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)og(t,n,a,s),n=n.sibling}function og(t,n,a,s){var u=n.flags;switch(n.tag){case 0:case 11:case 15:yi(t,n,a,s),u&2048&&fo(9,n);break;case 1:yi(t,n,a,s);break;case 3:yi(t,n,a,s),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Js(t)));break;case 12:if(u&2048){yi(t,n,a,s),t=n.stateNode;try{var f=n.memoizedProps,x=f.id,T=f.onPostCommit;typeof T=="function"&&T(x,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(B){Oe(n,n.return,B)}}else yi(t,n,a,s);break;case 31:yi(t,n,a,s);break;case 13:yi(t,n,a,s);break;case 23:break;case 22:f=n.stateNode,x=n.alternate,n.memoizedState!==null?f._visibility&2?yi(t,n,a,s):po(t,n):f._visibility&2?yi(t,n,a,s):(f._visibility|=2,Qr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1)),u&2048&&mf(x,n);break;case 24:yi(t,n,a,s),u&2048&&gf(n.alternate,n);break;default:yi(t,n,a,s)}}function Qr(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,T=a,B=s,tt=x.flags;switch(x.tag){case 0:case 11:case 15:Qr(f,x,T,B,u),fo(8,x);break;case 23:break;case 22:var ft=x.stateNode;x.memoizedState!==null?ft._visibility&2?Qr(f,x,T,B,u):po(f,x):(ft._visibility|=2,Qr(f,x,T,B,u)),u&&tt&2048&&mf(x.alternate,x);break;case 24:Qr(f,x,T,B,u),u&&tt&2048&&gf(x.alternate,x);break;default:Qr(f,x,T,B,u)}n=n.sibling}}function po(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:po(a,s),u&2048&&mf(s.alternate,s);break;case 24:po(a,s),u&2048&&gf(s.alternate,s);break;default:po(a,s)}n=n.sibling}}var mo=8192;function Jr(t,n,a){if(t.subtreeFlags&mo)for(t=t.child;t!==null;)lg(t,n,a),t=t.sibling}function lg(t,n,a){switch(t.tag){case 26:Jr(t,n,a),t.flags&mo&&t.memoizedState!==null&&my(a,xi,t.memoizedState,t.memoizedProps);break;case 5:Jr(t,n,a);break;case 3:case 4:var s=xi;xi=Xl(t.stateNode.containerInfo),Jr(t,n,a),xi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=mo,mo=16777216,Jr(t,n,a),mo=s):Jr(t,n,a));break;default:Jr(t,n,a)}}function cg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function go(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];mn=s,fg(s,t)}cg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ug(t),t=t.sibling}function ug(t){switch(t.tag){case 0:case 11:case 15:go(t),t.flags&2048&&Ca(9,t,t.return);break;case 3:go(t);break;case 12:go(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Ul(t)):go(t);break;default:go(t)}}function Ul(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];mn=s,fg(s,t)}cg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ca(8,n,n.return),Ul(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ul(n));break;default:Ul(n)}t=t.sibling}}function fg(t,n){for(;mn!==null;){var a=mn;switch(a.tag){case 0:case 11:case 15:Ca(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Js(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,mn=s;else t:for(a=t;mn!==null;){s=mn;var u=s.sibling,f=s.return;if(eg(s),s===a){mn=null;break t}if(u!==null){u.return=f,mn=u;break t}mn=f}}}var Dx={getCacheForType:function(t){var n=Sn(an),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Sn(an).controller.signal}},Ux=typeof WeakMap=="function"?WeakMap:Map,Re=0,We=null,he=null,ge=0,Ne=0,Qn=null,wa=!1,$r=!1,_f=!1,ea=0,tn=0,Da=0,mr=0,vf=0,Jn=0,ts=0,_o=null,Fn=null,xf=!1,Ll=0,hg=0,Nl=1/0,Ol=null,Ua=null,fn=0,La=null,es=null,na=0,yf=0,Sf=null,dg=null,vo=0,Mf=null;function $n(){return(Re&2)!==0&&ge!==0?ge&-ge:P.T!==null?Cf():Fs()}function pg(){if(Jn===0)if((ge&536870912)===0||xe){var t=lt;lt<<=1,(lt&3932160)===0&&(lt=262144),Jn=t}else Jn=536870912;return t=Zn.current,t!==null&&(t.flags|=32),Jn}function Hn(t,n,a){(t===We&&(Ne===2||Ne===9)||t.cancelPendingCommit!==null)&&(ns(t,0),Na(t,ge,Jn,!1)),_n(t,a),((Re&2)===0||t!==We)&&(t===We&&((Re&2)===0&&(mr|=a),tn===4&&Na(t,ge,Jn,!1)),Li(t))}function mg(t,n,a){if((Re&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||te(t,n),u=s?Ox(t,n):Tf(t,n,!0),f=s;do{if(u===0){$r&&!s&&Na(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Lx(a)){u=Tf(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var T=t;u=_o;var B=T.current.memoizedState.isDehydrated;if(B&&(ns(T,x).flags|=256),x=Tf(T,x,!1),x!==2){if(_f&&!B){T.errorRecoveryDisabledLanes|=f,mr|=f,u=4;break t}f=Fn,Fn=u,f!==null&&(Fn===null?Fn=f:Fn.push.apply(Fn,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){ns(t,0),Na(t,n,0,!0);break}t:{switch(s=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Na(s,n,Jn,!wa);break t;case 2:Fn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Ll+300-ht(),10<u)){if(Na(s,n,Jn,!wa),Lt(s,0,!0)!==0)break t;na=n,s.timeoutHandle=qg(gg.bind(null,s,a,Fn,Ol,xf,n,Jn,mr,ts,wa,f,"Throttled",-0,0),u);break t}gg(s,a,Fn,Ol,xf,n,Jn,mr,ts,wa,f,null,-0,0)}}break}while(!0);Li(t)}function gg(t,n,a,s,u,f,x,T,B,tt,ft,mt,et,st){if(t.timeoutHandle=-1,mt=n.subtreeFlags,mt&8192||(mt&16785408)===16785408){mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Gi},lg(n,f,mt);var It=(f&62914560)===f?Ll-ht():(f&4194048)===f?hg-ht():0;if(It=gy(mt,It),It!==null){na=f,t.cancelPendingCommit=It(Tg.bind(null,t,n,f,a,s,u,x,T,B,ft,mt,null,et,st)),Na(t,f,x,!tt);return}}Tg(t,n,f,a,s,u,x,T,B)}function Lx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!jn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Na(t,n,a,s){n&=~vf,n&=~mr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var f=31-$t(u),x=1<<f;s[f]=-1,u&=~x}a!==0&&Bs(t,a,n)}function zl(){return(Re&6)===0?(xo(0),!1):!0}function Ef(){if(he!==null){if(Ne===0)var t=he.return;else t=he,Wi=sr=null,Iu(t),qr=null,to=0,t=he;for(;t!==null;)jm(t.alternate,t),t=t.return;he=null}}function ns(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,Jx(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),na=0,Ef(),We=t,he=a=ki(t.current,null),ge=n,Ne=0,Qn=null,wa=!1,$r=te(t,n),_f=!1,ts=Jn=vf=mr=Da=tn=0,Fn=_o=null,xf=!1,(n&8)!==0&&(n|=n&32);var s=t.entangledLanes;if(s!==0)for(t=t.entanglements,s&=n;0<s;){var u=31-$t(s),f=1<<u;n|=t[u],s&=~f}return ea=n,nl(),a}function _g(t,n){se=null,P.H=lo,n===Wr||n===ul?(n=Np(),Ne=3):n===Au?(n=Np(),Ne=4):Ne=n===tf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Qn=n,he===null&&(tn=1,Tl(t,si(n,t.current)))}function vg(){var t=Zn.current;return t===null?!0:(ge&4194048)===ge?ui===null:(ge&62914560)===ge||(ge&536870912)!==0?t===ui:!1}function xg(){var t=P.H;return P.H=lo,t===null?lo:t}function yg(){var t=P.A;return P.A=Dx,t}function Pl(){tn=4,wa||(ge&4194048)!==ge&&Zn.current!==null||($r=!0),(Da&134217727)===0&&(mr&134217727)===0||We===null||Na(We,ge,Jn,!1)}function Tf(t,n,a){var s=Re;Re|=2;var u=xg(),f=yg();(We!==t||ge!==n)&&(Ol=null,ns(t,n)),n=!1;var x=tn;t:do try{if(Ne!==0&&he!==null){var T=he,B=Qn;switch(Ne){case 8:Ef(),x=6;break t;case 3:case 2:case 9:case 6:Zn.current===null&&(n=!0);var tt=Ne;if(Ne=0,Qn=null,is(t,T,B,tt),a&&$r){x=0;break t}break;default:tt=Ne,Ne=0,Qn=null,is(t,T,B,tt)}}Nx(),x=tn;break}catch(ft){_g(t,ft)}while(!0);return n&&t.shellSuspendCounter++,Wi=sr=null,Re=s,P.H=u,P.A=f,he===null&&(We=null,ge=0,nl()),x}function Nx(){for(;he!==null;)Sg(he)}function Ox(t,n){var a=Re;Re|=2;var s=xg(),u=yg();We!==t||ge!==n?(Ol=null,Nl=ht()+500,ns(t,n)):$r=te(t,n);t:do try{if(Ne!==0&&he!==null){n=he;var f=Qn;e:switch(Ne){case 1:Ne=0,Qn=null,is(t,n,f,1);break;case 2:case 9:if(Up(f)){Ne=0,Qn=null,Mg(n);break}n=function(){Ne!==2&&Ne!==9||We!==t||(Ne=7),Li(t)},f.then(n,n);break t;case 3:Ne=7;break t;case 4:Ne=5;break t;case 7:Up(f)?(Ne=0,Qn=null,Mg(n)):(Ne=0,Qn=null,is(t,n,f,7));break;case 5:var x=null;switch(he.tag){case 26:x=he.memoizedState;case 5:case 27:var T=he;if(x?o_(x):T.stateNode.complete){Ne=0,Qn=null;var B=T.sibling;if(B!==null)he=B;else{var tt=T.return;tt!==null?(he=tt,Bl(tt)):he=null}break e}}Ne=0,Qn=null,is(t,n,f,5);break;case 6:Ne=0,Qn=null,is(t,n,f,6);break;case 8:Ef(),tn=6;break t;default:throw Error(r(462))}}zx();break}catch(ft){_g(t,ft)}while(!0);return Wi=sr=null,P.H=s,P.A=u,Re=a,he!==null?0:(We=null,ge=0,nl(),tn)}function zx(){for(;he!==null&&!b();)Sg(he)}function Sg(t){var n=Wm(t.alternate,t,ea);t.memoizedProps=t.pendingProps,n===null?Bl(t):he=n}function Mg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Fm(a,n,n.pendingProps,n.type,void 0,ge);break;case 11:n=Fm(a,n,n.pendingProps,n.type.render,n.ref,ge);break;case 5:Iu(n);default:jm(a,n),n=he=yp(n,ea),n=Wm(a,n,ea)}t.memoizedProps=t.pendingProps,n===null?Bl(t):he=n}function is(t,n,a,s){Wi=sr=null,Iu(n),qr=null,to=0;var u=n.return;try{if(Ex(t,u,n,a,ge)){tn=1,Tl(t,si(a,t.current)),he=null;return}}catch(f){if(u!==null)throw he=u,f;tn=1,Tl(t,si(a,t.current)),he=null;return}n.flags&32768?(xe||s===1?t=!0:$r||(ge&536870912)!==0?t=!1:(wa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Zn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Eg(n,t)):Bl(n)}function Bl(t){var n=t;do{if((n.flags&32768)!==0){Eg(n,wa);return}t=n.return;var a=Ax(n.alternate,n,ea);if(a!==null){he=a;return}if(n=n.sibling,n!==null){he=n;return}he=n=t}while(n!==null);tn===0&&(tn=5)}function Eg(t,n){do{var a=Rx(t.alternate,t);if(a!==null){a.flags&=32767,he=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){he=t;return}he=t=a}while(t!==null);tn=6,he=null}function Tg(t,n,a,s,u,f,x,T,B){t.cancelPendingCommit=null;do Il();while(fn!==0);if((Re&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=fu,mi(t,a,f,x,T,B),t===We&&(he=We=null,ge=0),es=n,La=t,na=a,yf=f,Sf=u,dg=s,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Fx(Ut,function(){return wg(),null})):(t.callbackNode=null,t.callbackPriority=0),s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=P.T,P.T=null,u=Q.p,Q.p=2,x=Re,Re|=4;try{Cx(t,n,a)}finally{Re=x,Q.p=u,P.T=s}}fn=1,bg(),Ag(),Rg()}}function bg(){if(fn===1){fn=0;var t=La,n=es,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=P.T,P.T=null;var s=Q.p;Q.p=2;var u=Re;Re|=4;try{rg(n,t);var f=Pf,x=fp(t.containerInfo),T=f.focusedElem,B=f.selectionRange;if(x!==T&&T&&T.ownerDocument&&up(T.ownerDocument.documentElement,T)){if(B!==null&&su(T)){var tt=B.start,ft=B.end;if(ft===void 0&&(ft=tt),"selectionStart"in T)T.selectionStart=tt,T.selectionEnd=Math.min(ft,T.value.length);else{var mt=T.ownerDocument||document,et=mt&&mt.defaultView||window;if(et.getSelection){var st=et.getSelection(),It=T.textContent.length,Kt=Math.min(B.start,It),Ge=B.end===void 0?Kt:Math.min(B.end,It);!st.extend&&Kt>Ge&&(x=Ge,Ge=Kt,Kt=x);var q=cp(T,Kt),H=cp(T,Ge);if(q&&H&&(st.rangeCount!==1||st.anchorNode!==q.node||st.anchorOffset!==q.offset||st.focusNode!==H.node||st.focusOffset!==H.offset)){var $=mt.createRange();$.setStart(q.node,q.offset),st.removeAllRanges(),Kt>Ge?(st.addRange($),st.extend(H.node,H.offset)):($.setEnd(H.node,H.offset),st.addRange($))}}}}for(mt=[],st=T;st=st.parentNode;)st.nodeType===1&&mt.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<mt.length;T++){var dt=mt[T];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Kl=!!zf,Pf=zf=null}finally{Re=u,Q.p=s,P.T=a}}t.current=n,fn=2}}function Ag(){if(fn===2){fn=0;var t=La,n=es,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=P.T,P.T=null;var s=Q.p;Q.p=2;var u=Re;Re|=4;try{tg(t,n.alternate,n)}finally{Re=u,Q.p=s,P.T=a}}fn=3}}function Rg(){if(fn===4||fn===3){fn=0,nt();var t=La,n=es,a=na,s=dg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?fn=5:(fn=0,es=La=null,Cg(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Ua=null),Dr(a),n=n.stateNode,Wt&&typeof Wt.onCommitFiberRoot=="function")try{Wt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=P.T,u=Q.p,Q.p=2,P.T=null;try{for(var f=t.onRecoverableError,x=0;x<s.length;x++){var T=s[x];f(T.value,{componentStack:T.stack})}}finally{P.T=n,Q.p=u}}(na&3)!==0&&Il(),Li(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===Mf?vo++:(vo=0,Mf=t):vo=0,xo(0)}}function Cg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Js(n)))}function Il(){return bg(),Ag(),Rg(),wg()}function wg(){if(fn!==5)return!1;var t=La,n=yf;yf=0;var a=Dr(na),s=P.T,u=Q.p;try{Q.p=32>a?32:a,P.T=null,a=Sf,Sf=null;var f=La,x=na;if(fn=0,es=La=null,na=0,(Re&6)!==0)throw Error(r(331));var T=Re;if(Re|=4,ug(f.current),og(f,f.current,x,a),Re=T,xo(0,!1),Wt&&typeof Wt.onPostCommitFiberRoot=="function")try{Wt.onPostCommitFiberRoot(Yt,f)}catch{}return!0}finally{Q.p=u,P.T=s,Cg(t,n)}}function Dg(t,n,a){n=si(a,n),n=$u(t.stateNode,n,2),t=ba(t,n,2),t!==null&&(_n(t,2),Li(t))}function Oe(t,n,a){if(t.tag===3)Dg(t,t,a);else for(;n!==null;){if(n.tag===3){Dg(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ua===null||!Ua.has(s))){t=si(a,t),a=Um(2),s=ba(n,a,2),s!==null&&(Lm(a,s,n,t),_n(s,2),Li(s));break}}n=n.return}}function bf(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new Ux;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(_f=!0,u.add(a),t=Px.bind(null,t,n,a),n.then(t,t))}function Px(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(ge&a)===a&&(tn===4||tn===3&&(ge&62914560)===ge&&300>ht()-Ll?(Re&2)===0&&ns(t,0):vf|=a,ts===ge&&(ts=0)),Li(t)}function Ug(t,n){n===0&&(n=cn()),t=ir(t,n),t!==null&&(_n(t,n),Li(t))}function Bx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Ug(t,a)}function Ix(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Ug(t,a)}function Fx(t,n){return jt(t,n)}var Fl=null,as=null,Af=!1,Hl=!1,Rf=!1,Oa=0;function Li(t){t!==as&&t.next===null&&(as===null?Fl=as=t:as=as.next=t),Hl=!0,Af||(Af=!0,Gx())}function xo(t,n){if(!Rf&&Hl){Rf=!0;do for(var a=!1,s=Fl;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var x=s.suspendedLanes,T=s.pingedLanes;f=(1<<31-$t(42|t)+1)-1,f&=u&~(x&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,zg(s,f))}else f=ge,f=Lt(s,s===We?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||te(s,f)||(a=!0,zg(s,f));s=s.next}while(a);Rf=!1}}function Hx(){Lg()}function Lg(){Hl=Af=!1;var t=0;Oa!==0&&Qx()&&(t=Oa);for(var n=ht(),a=null,s=Fl;s!==null;){var u=s.next,f=Ng(s,n);f===0?(s.next=null,a===null?Fl=u:a.next=u,u===null&&(as=a)):(a=s,(t!==0||(f&3)!==0)&&(Hl=!0)),s=u}fn!==0&&fn!==5||xo(t),Oa!==0&&(Oa=0)}function Ng(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-$t(f),T=1<<x,B=u[x];B===-1?((T&a)===0||(T&s)!==0)&&(u[x]=Ze(T,n)):B<=n&&(t.expiredLanes|=T),f&=~T}if(n=We,a=ge,a=Lt(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Ne===2||Ne===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&N(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||te(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&N(s),Dr(a)){case 2:case 8:a=Xt;break;case 32:a=Ut;break;case 268435456:a=me;break;default:a=Ut}return s=Og.bind(null,t),a=jt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&N(s),t.callbackPriority=2,t.callbackNode=null,2}function Og(t,n){if(fn!==0&&fn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Il()&&t.callbackNode!==a)return null;var s=ge;return s=Lt(t,t===We?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(mg(t,s,n),Ng(t,ht()),t.callbackNode!=null&&t.callbackNode===a?Og.bind(null,t):null)}function zg(t,n){if(Il())return null;mg(t,n,!0)}function Gx(){$x(function(){(Re&6)!==0?jt(pt,Hx):Lg()})}function Cf(){if(Oa===0){var t=kr;t===0&&(t=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Oa=t}return Oa}function Pg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Yo(""+t)}function Bg(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function Vx(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=Pg((u[vn]||null).action),x=s.submitter;x&&(n=(n=x[vn]||null)?Pg(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var T=new Jo("action","action",null,s,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Oa!==0){var B=x?Bg(u,x):new FormData(u);ju(a,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(T.preventDefault(),B=x?Bg(u,x):new FormData(u),ju(a,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var wf=0;wf<uu.length;wf++){var Df=uu[wf],kx=Df.toLowerCase(),Xx=Df[0].toUpperCase()+Df.slice(1);vi(kx,"on"+Xx)}vi(pp,"onAnimationEnd"),vi(mp,"onAnimationIteration"),vi(gp,"onAnimationStart"),vi("dblclick","onDoubleClick"),vi("focusin","onFocus"),vi("focusout","onBlur"),vi(sx,"onTransitionRun"),vi(ox,"onTransitionStart"),vi(lx,"onTransitionCancel"),vi(_p,"onTransitionEnd"),Bt("onMouseEnter",["mouseout","mouseover"]),Bt("onMouseLeave",["mouseout","mouseover"]),Bt("onPointerEnter",["pointerout","pointerover"]),Bt("onPointerLeave",["pointerout","pointerover"]),Qt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yo));function Ig(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var x=s.length-1;0<=x;x--){var T=s[x],B=T.instance,tt=T.currentTarget;if(T=T.listener,B!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=tt;try{f(u)}catch(ft){el(ft)}u.currentTarget=null,f=B}else for(x=0;x<s.length;x++){if(T=s[x],B=T.instance,tt=T.currentTarget,T=T.listener,B!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=tt;try{f(u)}catch(ft){el(ft)}u.currentTarget=null,f=B}}}}function de(t,n){var a=n[Hs];a===void 0&&(a=n[Hs]=new Set);var s=t+"__bubble";a.has(s)||(Fg(n,t,2,!1),a.add(s))}function Uf(t,n,a){var s=0;n&&(s|=4),Fg(a,t,s,n)}var Gl="_reactListening"+Math.random().toString(36).slice(2);function Lf(t){if(!t[Gl]){t[Gl]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(Wx.has(a)||Uf(a,!1,t),Uf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Gl]||(n[Gl]=!0,Uf("selectionchange",!1,n))}}function Fg(t,n,a,s){switch(p_(n)){case 2:var u=xy;break;case 8:u=yy;break;default:u=jf}a=u.bind(null,n,a,t),u=void 0,!Qc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Nf(t,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var T=s.stateNode.containerInfo;if(T===u)break;if(x===4)for(x=s.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;T!==null;){if(x=at(T),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){s=f=x;continue t}T=T.parentNode}}s=s.return}Xd(function(){var tt=f,ft=Zc(a),mt=[];t:{var et=vp.get(t);if(et!==void 0){var st=Jo,It=t;switch(t){case"keypress":if(Ko(a)===0)break t;case"keydown":case"keyup":st=Iv;break;case"focusin":It="focus",st=eu;break;case"focusout":It="blur",st=eu;break;case"beforeblur":case"afterblur":st=eu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=jd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=Av;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=Gv;break;case pp:case mp:case gp:st=wv;break;case _p:st=kv;break;case"scroll":case"scrollend":st=Tv;break;case"wheel":st=Wv;break;case"copy":case"cut":case"paste":st=Uv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=Zd;break;case"toggle":case"beforetoggle":st=jv}var Kt=(n&4)!==0,Ge=!Kt&&(t==="scroll"||t==="scrollend"),q=Kt?et!==null?et+"Capture":null:et;Kt=[];for(var H=tt,$;H!==null;){var dt=H;if($=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||$===null||q===null||(dt=Gs(H,q),dt!=null&&Kt.push(So(H,dt,$))),Ge)break;H=H.return}0<Kt.length&&(et=new st(et,It,null,a,ft),mt.push({event:et,listeners:Kt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",st=t==="mouseout"||t==="pointerout",et&&a!==Yc&&(It=a.relatedTarget||a.fromElement)&&(at(It)||It[Fi]))break t;if((st||et)&&(et=ft.window===ft?ft:(et=ft.ownerDocument)?et.defaultView||et.parentWindow:window,st?(It=a.relatedTarget||a.toElement,st=tt,It=It?at(It):null,It!==null&&(Ge=c(It),Kt=It.tag,It!==Ge||Kt!==5&&Kt!==27&&Kt!==6)&&(It=null)):(st=null,It=tt),st!==It)){if(Kt=jd,dt="onMouseLeave",q="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=Zd,dt="onPointerLeave",q="onPointerEnter",H="pointer"),Ge=st==null?et:bt(st),$=It==null?et:bt(It),et=new Kt(dt,H+"leave",st,a,ft),et.target=Ge,et.relatedTarget=$,dt=null,at(ft)===tt&&(Kt=new Kt(q,H+"enter",It,a,ft),Kt.target=$,Kt.relatedTarget=Ge,dt=Kt),Ge=dt,st&&It)e:{for(Kt=qx,q=st,H=It,$=0,dt=q;dt;dt=Kt(dt))$++;dt=0;for(var qt=H;qt;qt=Kt(qt))dt++;for(;0<$-dt;)q=Kt(q),$--;for(;0<dt-$;)H=Kt(H),dt--;for(;$--;){if(q===H||H!==null&&q===H.alternate){Kt=q;break e}q=Kt(q),H=Kt(H)}Kt=null}else Kt=null;st!==null&&Hg(mt,et,st,Kt,!1),It!==null&&Ge!==null&&Hg(mt,Ge,It,Kt,!0)}}t:{if(et=tt?bt(tt):window,st=et.nodeName&&et.nodeName.toLowerCase(),st==="select"||st==="input"&&et.type==="file")var be=ip;else if(ep(et))if(ap)be=ix;else{be=ex;var kt=tx}else st=et.nodeName,!st||st.toLowerCase()!=="input"||et.type!=="checkbox"&&et.type!=="radio"?tt&&jc(tt.elementType)&&(be=ip):be=nx;if(be&&(be=be(t,tt))){np(mt,be,a,ft);break t}kt&&kt(t,et,tt),t==="focusout"&&tt&&et.type==="number"&&tt.memoizedProps.value!=null&&ai(et,"number",et.value)}switch(kt=tt?bt(tt):window,t){case"focusin":(ep(kt)||kt.contentEditable==="true")&&(zr=kt,ou=tt,Zs=null);break;case"focusout":Zs=ou=zr=null;break;case"mousedown":lu=!0;break;case"contextmenu":case"mouseup":case"dragend":lu=!1,hp(mt,a,ft);break;case"selectionchange":if(rx)break;case"keydown":case"keyup":hp(mt,a,ft)}var oe;if(iu)t:{switch(t){case"compositionstart":var _e="onCompositionStart";break t;case"compositionend":_e="onCompositionEnd";break t;case"compositionupdate":_e="onCompositionUpdate";break t}_e=void 0}else Or?$d(t,a)&&(_e="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(_e="onCompositionStart");_e&&(Kd&&a.locale!=="ko"&&(Or||_e!=="onCompositionStart"?_e==="onCompositionEnd"&&Or&&(oe=Wd()):(va=ft,Jc="value"in va?va.value:va.textContent,Or=!0)),kt=Vl(tt,_e),0<kt.length&&(_e=new Yd(_e,t,null,a,ft),mt.push({event:_e,listeners:kt}),oe?_e.data=oe:(oe=tp(a),oe!==null&&(_e.data=oe)))),(oe=Zv?Kv(t,a):Qv(t,a))&&(_e=Vl(tt,"onBeforeInput"),0<_e.length&&(kt=new Yd("onBeforeInput","beforeinput",null,a,ft),mt.push({event:kt,listeners:_e}),kt.data=oe)),Vx(mt,t,tt,a,ft)}Ig(mt,n)})}function So(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Vl(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Gs(t,a),u!=null&&s.unshift(So(t,u,f)),u=Gs(t,n),u!=null&&s.push(So(t,u,f))),t.tag===3)return s;t=t.return}return[]}function qx(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Hg(t,n,a,s,u){for(var f=n._reactName,x=[];a!==null&&a!==s;){var T=a,B=T.alternate,tt=T.stateNode;if(T=T.tag,B!==null&&B===s)break;T!==5&&T!==26&&T!==27||tt===null||(B=tt,u?(tt=Gs(a,f),tt!=null&&x.unshift(So(a,tt,B))):u||(tt=Gs(a,f),tt!=null&&x.push(So(a,tt,B)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var jx=/\r\n?/g,Yx=/\u0000|\uFFFD/g;function Gg(t){return(typeof t=="string"?t:""+t).replace(jx,`
`).replace(Yx,"")}function Vg(t,n){return n=Gg(n),Gg(t)===n}function He(t,n,a,s,u,f){switch(a){case"children":typeof s=="string"?n==="body"||n==="textarea"&&s===""||Ur(t,s):(typeof s=="number"||typeof s=="bigint")&&n!=="body"&&Ur(t,""+s);break;case"className":Vt(t,"class",s);break;case"tabIndex":Vt(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(t,a,s);break;case"style":Vd(t,s,f);break;case"data":if(n!=="object"){Vt(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Yo(""+s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&He(t,n,"name",u.name,u,null),He(t,n,"formEncType",u.formEncType,u,null),He(t,n,"formMethod",u.formMethod,u,null),He(t,n,"formTarget",u.formTarget,u,null)):(He(t,n,"encType",u.encType,u,null),He(t,n,"method",u.method,u,null),He(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Yo(""+s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Gi);break;case"onScroll":s!=null&&de("scroll",t);break;case"onScrollEnd":s!=null&&de("scrollend",t);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Yo(""+s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""+s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":de("beforetoggle",t),de("toggle",t),ve(t,"popover",s);break;case"xlinkActuate":un(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":un(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":un(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":un(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":un(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":un(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":un(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":un(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":un(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ve(t,"is",s);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Mv.get(a)||a,ve(t,a,s))}}function Of(t,n,a,s,u,f){switch(a){case"style":Vd(t,s,f);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"children":typeof s=="string"?Ur(t,s):(typeof s=="number"||typeof s=="bigint")&&Ur(t,""+s);break;case"onScroll":s!=null&&de("scroll",t);break;case"onScrollEnd":s!=null&&de("scrollend",t);break;case"onClick":s!=null&&(t.onclick=Gi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ee.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=t[vn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,u),typeof s=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,s,u);break t}a in t?t[a]=s:s===!0?t.setAttribute(a,""):ve(t,a,s)}}}function En(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",t),de("load",t);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:He(t,n,f,x,a,null)}}u&&He(t,n,"srcSet",a.srcSet,a,null),s&&He(t,n,"src",a.src,a,null);return;case"input":de("invalid",t);var T=f=x=u=null,B=null,tt=null;for(s in a)if(a.hasOwnProperty(s)){var ft=a[s];if(ft!=null)switch(s){case"name":u=ft;break;case"type":x=ft;break;case"checked":B=ft;break;case"defaultChecked":tt=ft;break;case"value":f=ft;break;case"defaultValue":T=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(r(137,n));break;default:He(t,n,s,ft,a,null)}}_i(t,f,T,B,tt,x,u,!1);return;case"select":de("invalid",t),s=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":x=T;break;case"multiple":s=T;default:He(t,n,u,T,a,null)}n=f,a=x,t.multiple=!!s,n!=null?Hi(t,!!s,n,!1):a!=null&&Hi(t,!!s,a,!0);return;case"textarea":de("invalid",t),f=u=s=null;for(x in a)if(a.hasOwnProperty(x)&&(T=a[x],T!=null))switch(x){case"value":s=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(91));break;default:He(t,n,x,T,a,null)}Hd(t,s,u,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(s=a[B],s!=null))switch(B){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:He(t,n,B,s,a,null)}return;case"dialog":de("beforetoggle",t),de("toggle",t),de("cancel",t),de("close",t);break;case"iframe":case"object":de("load",t);break;case"video":case"audio":for(s=0;s<yo.length;s++)de(yo[s],t);break;case"image":de("error",t),de("load",t);break;case"details":de("toggle",t);break;case"embed":case"source":case"link":de("error",t),de("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(s=a[tt],s!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:He(t,n,tt,s,a,null)}return;default:if(jc(n)){for(ft in a)a.hasOwnProperty(ft)&&(s=a[ft],s!==void 0&&Of(t,n,ft,s,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(s=a[T],s!=null&&He(t,n,T,s,a,null))}function Zx(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,T=null,B=null,tt=null,ft=null;for(st in a){var mt=a[st];if(a.hasOwnProperty(st)&&mt!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":B=mt;default:s.hasOwnProperty(st)||He(t,n,st,null,s,mt)}}for(var et in s){var st=s[et];if(mt=a[et],s.hasOwnProperty(et)&&(st!=null||mt!=null))switch(et){case"type":f=st;break;case"name":u=st;break;case"checked":tt=st;break;case"defaultChecked":ft=st;break;case"value":x=st;break;case"defaultValue":T=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:st!==mt&&He(t,n,et,st,s,mt)}}An(t,x,T,B,tt,ft,f,u);return;case"select":st=x=T=et=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":st=B;default:s.hasOwnProperty(f)||He(t,n,f,null,s,B)}for(u in s)if(f=s[u],B=a[u],s.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":et=f;break;case"defaultValue":T=f;break;case"multiple":x=f;default:f!==B&&He(t,n,u,f,s,B)}n=T,a=x,s=st,et!=null?Hi(t,!!a,et,!1):!!s!=!!a&&(n!=null?Hi(t,!!a,n,!0):Hi(t,!!a,a?[]:"",!1));return;case"textarea":st=et=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!s.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:He(t,n,T,null,s,u)}for(x in s)if(u=s[x],f=a[x],s.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":et=u;break;case"defaultValue":st=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&He(t,n,x,u,s,f)}Fd(t,et,st);return;case"option":for(var It in a)if(et=a[It],a.hasOwnProperty(It)&&et!=null&&!s.hasOwnProperty(It))switch(It){case"selected":t.selected=!1;break;default:He(t,n,It,null,s,et)}for(B in s)if(et=s[B],st=a[B],s.hasOwnProperty(B)&&et!==st&&(et!=null||st!=null))switch(B){case"selected":t.selected=et&&typeof et!="function"&&typeof et!="symbol";break;default:He(t,n,B,et,s,st)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)et=a[Kt],a.hasOwnProperty(Kt)&&et!=null&&!s.hasOwnProperty(Kt)&&He(t,n,Kt,null,s,et);for(tt in s)if(et=s[tt],st=a[tt],s.hasOwnProperty(tt)&&et!==st&&(et!=null||st!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:He(t,n,tt,et,s,st)}return;default:if(jc(n)){for(var Ge in a)et=a[Ge],a.hasOwnProperty(Ge)&&et!==void 0&&!s.hasOwnProperty(Ge)&&Of(t,n,Ge,void 0,s,et);for(ft in s)et=s[ft],st=a[ft],!s.hasOwnProperty(ft)||et===st||et===void 0&&st===void 0||Of(t,n,ft,et,s,st);return}}for(var q in a)et=a[q],a.hasOwnProperty(q)&&et!=null&&!s.hasOwnProperty(q)&&He(t,n,q,null,s,et);for(mt in s)et=s[mt],st=a[mt],!s.hasOwnProperty(mt)||et===st||et==null&&st==null||He(t,n,mt,et,s,st)}function kg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Kx(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,x=u.initiatorType,T=u.duration;if(f&&T&&kg(x)){for(x=0,T=u.responseEnd,s+=1;s<a.length;s++){var B=a[s],tt=B.startTime;if(tt>T)break;var ft=B.transferSize,mt=B.initiatorType;ft&&kg(mt)&&(B=B.responseEnd,x+=ft*(B<T?1:(T-tt)/(B-tt)))}if(--s,n+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var zf=null,Pf=null;function kl(t){return t.nodeType===9?t:t.ownerDocument}function Xg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Wg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Bf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var If=null;function Qx(){var t=window.event;return t&&t.type==="popstate"?t===If?!1:(If=t,!0):(If=null,!1)}var qg=typeof setTimeout=="function"?setTimeout:void 0,Jx=typeof clearTimeout=="function"?clearTimeout:void 0,jg=typeof Promise=="function"?Promise:void 0,$x=typeof queueMicrotask=="function"?queueMicrotask:typeof jg<"u"?function(t){return jg.resolve(null).then(t).catch(ty)}:qg;function ty(t){setTimeout(function(){throw t})}function za(t){return t==="head"}function Yg(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),ls(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Mo(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Mo(a);for(var f=a.firstChild;f;){var x=f.nextSibling,T=f.nodeName;f[k]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&Mo(t.ownerDocument.body);a=u}while(a);ls(n)}function Zg(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Ff(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Ff(a),rt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function ey(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[k])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=fi(t.nextSibling),t===null)break}return null}function ny(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=fi(t.nextSibling),t===null))return null;return t}function Kg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=fi(t.nextSibling),t===null))return null;return t}function Hf(t){return t.data==="$?"||t.data==="$~"}function Gf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function iy(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function fi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Vf=null;function Qg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return fi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Jg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function $g(t,n,a){switch(n=kl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Mo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);rt(t)}var hi=new Map,t_=new Set;function Xl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ia=Q.d;Q.d={f:ay,r:ry,D:sy,C:oy,L:ly,m:cy,X:fy,S:uy,M:hy};function ay(){var t=ia.f(),n=zl();return t||n}function ry(t){var n=X(t);n!==null&&n.tag===5&&n.type==="form"?_m(n):ia.r(t)}var rs=typeof document>"u"?null:document;function e_(t,n,a){var s=rs;if(s&&typeof n=="string"&&n){var u=pn(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),t_.has(u)||(t_.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),En(n,"link",t),Dt(n),s.head.appendChild(n)))}}function sy(t){ia.D(t),e_("dns-prefetch",t,null)}function oy(t,n){ia.C(t,n),e_("preconnect",t,n)}function ly(t,n,a){ia.L(t,n,a);var s=rs;if(s&&t&&n){var u='link[rel="preload"][as="'+pn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+pn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+pn(a.imageSizes)+'"]')):u+='[href="'+pn(t)+'"]';var f=u;switch(n){case"style":f=ss(t);break;case"script":f=os(t)}hi.has(f)||(t=v({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),hi.set(f,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(Eo(f))||n==="script"&&s.querySelector(To(f))||(n=s.createElement("link"),En(n,"link",t),Dt(n),s.head.appendChild(n)))}}function cy(t,n){ia.m(t,n);var a=rs;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+pn(s)+'"][href="'+pn(t)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=os(t)}if(!hi.has(f)&&(t=v({rel:"modulepreload",href:t},n),hi.set(f,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(To(f)))return}s=a.createElement("link"),En(s,"link",t),Dt(s),a.head.appendChild(s)}}}function uy(t,n,a){ia.S(t,n,a);var s=rs;if(s&&t){var u=wt(s).hoistableStyles,f=ss(t);n=n||"default";var x=u.get(f);if(!x){var T={loading:0,preload:null};if(x=s.querySelector(Eo(f)))T.loading=5;else{t=v({rel:"stylesheet",href:t,"data-precedence":n},a),(a=hi.get(f))&&kf(t,a);var B=x=s.createElement("link");Dt(B),En(B,"link",t),B._p=new Promise(function(tt,ft){B.onload=tt,B.onerror=ft}),B.addEventListener("load",function(){T.loading|=1}),B.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Wl(x,n,s)}x={type:"stylesheet",instance:x,count:1,state:T},u.set(f,x)}}}function fy(t,n){ia.X(t,n);var a=rs;if(a&&t){var s=wt(a).hoistableScripts,u=os(t),f=s.get(u);f||(f=a.querySelector(To(u)),f||(t=v({src:t,async:!0},n),(n=hi.get(u))&&Xf(t,n),f=a.createElement("script"),Dt(f),En(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function hy(t,n){ia.M(t,n);var a=rs;if(a&&t){var s=wt(a).hoistableScripts,u=os(t),f=s.get(u);f||(f=a.querySelector(To(u)),f||(t=v({src:t,async:!0,type:"module"},n),(n=hi.get(u))&&Xf(t,n),f=a.createElement("script"),Dt(f),En(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function n_(t,n,a,s){var u=(u=Et.current)?Xl(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=ss(a.href),a=wt(u).hoistableStyles,s=a.get(n),s||(s={type:"style",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ss(a.href);var f=wt(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(Eo(t)))&&!f._p&&(x.instance=f,x.state.loading=5),hi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},hi.set(t,a),f||dy(u,t,a,x.state))),n&&s===null)throw Error(r(528,""));return x}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=os(a),a=wt(u).hoistableScripts,s=a.get(n),s||(s={type:"script",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function ss(t){return'href="'+pn(t)+'"'}function Eo(t){return'link[rel="stylesheet"]['+t+"]"}function i_(t){return v({},t,{"data-precedence":t.precedence,precedence:null})}function dy(t,n,a,s){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?s.loading=1:(n=t.createElement("link"),s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2}),En(n,"link",a),Dt(n),t.head.appendChild(n))}function os(t){return'[src="'+pn(t)+'"]'}function To(t){return"script[async]"+t}function a_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+pn(a.href)+'"]');if(s)return n.instance=s,Dt(s),s;var u=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Dt(s),En(s,"style",u),Wl(s,a.precedence,t),n.instance=s;case"stylesheet":u=ss(a.href);var f=t.querySelector(Eo(u));if(f)return n.state.loading|=4,n.instance=f,Dt(f),f;s=i_(a),(u=hi.get(u))&&kf(s,u),f=(t.ownerDocument||t).createElement("link"),Dt(f);var x=f;return x._p=new Promise(function(T,B){x.onload=T,x.onerror=B}),En(f,"link",s),n.state.loading|=4,Wl(f,a.precedence,t),n.instance=f;case"script":return f=os(a.src),(u=t.querySelector(To(f)))?(n.instance=u,Dt(u),u):(s=a,(u=hi.get(f))&&(s=v({},a),Xf(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),Dt(u),En(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Wl(s,a.precedence,t));return n.instance}function Wl(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,x=0;x<s.length;x++){var T=s[x];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function kf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Xf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ql=null;function r_(t,n,a){if(ql===null){var s=new Map,u=ql=new Map;u.set(a,s)}else u=ql,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[k]||f[Je]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var T=s.get(x);T?T.push(f):s.set(x,[f])}}return s}function s_(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function py(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function o_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function my(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=ss(s.href),f=n.querySelector(Eo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=jl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Dt(f);return}f=n.ownerDocument||n,s=i_(s),(u=hi.get(u))&&kf(s,u),f=f.createElement("link"),Dt(f);var x=f;x._p=new Promise(function(T,B){x.onload=T,x.onerror=B}),En(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=jl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Wf=0;function gy(t,n){return t.stylesheets&&t.count===0&&Zl(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Zl(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Wf===0&&(Wf=62500*Kx());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Zl(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Wf?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function jl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Zl(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Yl=null;function Zl(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yl=new Map,n.forEach(_y,t),Yl=null,jl.call(t))}function _y(t,n){if(!(n.state.loading&4)){var a=Yl.get(t);if(a)var s=a.get(null);else{a=new Map,Yl.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),s=x)}s&&a.set(null,s)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||s,f===s&&a.set(null,u),a.set(x,u),this.count++,s=jl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var bo={$$typeof:D,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function vy(t,n,a,s,u,f,x,T,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ee(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ee(0),this.hiddenUpdates=Ee(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.incompleteTransitions=new Map}function l_(t,n,a,s,u,f,x,T,B,tt,ft,mt){return t=new vy(t,n,a,x,B,tt,ft,mt,T),n=1,f===!0&&(n|=24),f=Yn(3,null,null,n),t.current=f,f.stateNode=t,n=Eu(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Ru(f),t}function c_(t){return t?(t=Ir,t):Ir}function u_(t,n,a,s,u,f){u=c_(u),s.context===null?s.context=u:s.pendingContext=u,s=Ta(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=ba(t,s,n),a!==null&&(Hn(a,t,n),no(a,t,n))}function f_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function qf(t,n){f_(t,n),(t=t.alternate)&&f_(t,n)}function h_(t){if(t.tag===13||t.tag===31){var n=ir(t,67108864);n!==null&&Hn(n,t,67108864),qf(t,67108864)}}function d_(t){if(t.tag===13||t.tag===31){var n=$n();n=Ja(n);var a=ir(t,n);a!==null&&Hn(a,t,n),qf(t,n)}}var Kl=!0;function xy(t,n,a,s){var u=P.T;P.T=null;var f=Q.p;try{Q.p=2,jf(t,n,a,s)}finally{Q.p=f,P.T=u}}function yy(t,n,a,s){var u=P.T;P.T=null;var f=Q.p;try{Q.p=8,jf(t,n,a,s)}finally{Q.p=f,P.T=u}}function jf(t,n,a,s){if(Kl){var u=Yf(s);if(u===null)Nf(t,n,s,Ql,a),m_(t,s);else if(My(u,t,n,a,s))s.stopPropagation();else if(m_(t,s),n&4&&-1<Sy.indexOf(t)){for(;u!==null;){var f=X(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Ct(f.pendingLanes);if(x!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;x;){var B=1<<31-$t(x);T.entanglements[1]|=B,x&=~B}Li(f),(Re&6)===0&&(Nl=ht()+500,xo(0))}}break;case 31:case 13:T=ir(f,2),T!==null&&Hn(T,f,2),zl(),qf(f,2)}if(f=Yf(s),f===null&&Nf(t,n,s,Ql,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else Nf(t,n,s,null,a)}}function Yf(t){return t=Zc(t),Zf(t)}var Ql=null;function Zf(t){if(Ql=null,t=at(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Ql=t,null}function p_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case pt:return 2;case Xt:return 8;case Ut:case zt:return 32;case me:return 268435456;default:return 32}default:return 32}}var Kf=!1,Pa=null,Ba=null,Ia=null,Ao=new Map,Ro=new Map,Fa=[],Sy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function m_(t,n){switch(t){case"focusin":case"focusout":Pa=null;break;case"dragenter":case"dragleave":Ba=null;break;case"mouseover":case"mouseout":Ia=null;break;case"pointerover":case"pointerout":Ao.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ro.delete(n.pointerId)}}function Co(t,n,a,s,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=X(n),n!==null&&h_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function My(t,n,a,s,u){switch(n){case"focusin":return Pa=Co(Pa,t,n,a,s,u),!0;case"dragenter":return Ba=Co(Ba,t,n,a,s,u),!0;case"mouseover":return Ia=Co(Ia,t,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return Ao.set(f,Co(Ao.get(f)||null,t,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,Ro.set(f,Co(Ro.get(f)||null,t,n,a,s,u)),!0}return!1}function g_(t){var n=at(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,$a(t.priority,function(){d_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,$a(t.priority,function(){d_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Jl(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Yf(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Yc=s,a.target.dispatchEvent(s),Yc=null}else return n=X(a),n!==null&&h_(n),t.blockedOn=a,!1;n.shift()}return!0}function __(t,n,a){Jl(t)&&a.delete(n)}function Ey(){Kf=!1,Pa!==null&&Jl(Pa)&&(Pa=null),Ba!==null&&Jl(Ba)&&(Ba=null),Ia!==null&&Jl(Ia)&&(Ia=null),Ao.forEach(__),Ro.forEach(__)}function $l(t,n){t.blockedOn===n&&(t.blockedOn=null,Kf||(Kf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ey)))}var tc=null;function v_(t){tc!==t&&(tc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){tc===t&&(tc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(Zf(s||a)===null)continue;break}var f=X(a);f!==null&&(t.splice(n,3),n-=3,ju(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function ls(t){function n(B){return $l(B,t)}Pa!==null&&$l(Pa,t),Ba!==null&&$l(Ba,t),Ia!==null&&$l(Ia,t),Ao.forEach(n),Ro.forEach(n);for(var a=0;a<Fa.length;a++){var s=Fa[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<Fa.length&&(a=Fa[0],a.blockedOn===null);)g_(a),a.blockedOn===null&&Fa.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],x=u[vn]||null;if(typeof f=="function")x||v_(a);else if(x){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[vn]||null)T=x.formAction;else if(Zf(u)!==null)continue}else T=x.action;typeof T=="function"?a[s+1]=T:(a.splice(s,3),s-=3),v_(a)}}}function x_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Qf(t){this._internalRoot=t}ec.prototype.render=Qf.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=$n();u_(a,s,t,n,null,null)},ec.prototype.unmount=Qf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;u_(t.current,2,null,t,null,null),zl(),n[Fi]=null}};function ec(t){this._internalRoot=t}ec.prototype.unstable_scheduleHydration=function(t){if(t){var n=Fs();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Fa.length&&n!==0&&n<Fa[a].priority;a++);Fa.splice(a,0,t),a===0&&g_(t)}};var y_=e.version;if(y_!=="19.2.5")throw Error(r(527,y_,"19.2.5"));Q.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var Ty={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nc.isDisabled&&nc.supportsFiber)try{Yt=nc.inject(Ty),Wt=nc}catch{}}return Do.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=Rm,f=Cm,x=wm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=l_(t,1,!1,null,null,a,s,null,u,f,x,x_),t[Fi]=n.current,Lf(t),new Qf(n)},Do.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",f=Rm,x=Cm,T=wm,B=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=l_(t,1,!0,n,a??null,s,u,B,f,x,T,x_),n.context=c_(null),a=n.current,s=$n(),s=Ja(s),u=Ta(s),u.callback=null,ba(a,u,s),a=s,n.current.lanes=a,_n(n,a),Li(n),t[Fi]=n.current,Lf(t),new ec(n)},Do.version="19.2.5",Do}var D_;function zy(){if(D_)return th.exports;D_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),th.exports=Oy(),th.exports}var Py=zy();const By=I0(Py),Iy=()=>F.jsx("header",{style:aa.header,children:F.jsxs("div",{style:aa.container,children:[F.jsxs("div",{style:aa.logoSection,children:[F.jsx("div",{style:aa.logo,children:F.jsx("span",{style:aa.logoText,children:"Delby AI"})}),F.jsx("div",{style:aa.tagline,children:"Sensor Data Platform for Autonomous Vehicles"})]}),F.jsxs("div",{style:aa.titleSection,children:[F.jsx("h1",{style:aa.title,children:"PhysicalGraphRAG"}),F.jsx("p",{style:aa.subtitle,children:"Multi-Hop Sensor Reasoning Engine for AV Edge Case Discovery"})]})]})}),aa={header:{background:"#1a202c",borderBottom:"1px solid #2d3748",padding:"30px 20px",marginBottom:"40px"},container:{maxWidth:"1200px",margin:"0 auto"},logoSection:{marginBottom:"20px"},logo:{display:"flex",alignItems:"center",gap:"10px",marginBottom:"8px"},logoText:{fontSize:"24px",fontWeight:"700",color:"white",letterSpacing:"-0.5px"},tagline:{fontSize:"14px",color:"rgba(255, 255, 255, 0.9)",fontWeight:"500"},titleSection:{borderTop:"1px solid rgba(255, 255, 255, 0.2)",paddingTop:"20px"},title:{fontSize:"36px",fontWeight:"800",color:"white",margin:"0 0 10px 0",letterSpacing:"-1px"},subtitle:{fontSize:"16px",color:"rgba(255, 255, 255, 0.95)",margin:0,lineHeight:"1.5"}},ze={VEHICLE:"vehicle",PEDESTRIAN:"pedestrian",CYCLIST:"cyclist",LANE_MARKER:"lane_marker",TRAFFIC_SIGN:"traffic_sign",DRIVER_ACTION:"driver_action",CAMERA_VIEW:"camera_view",LIDAR_POINT:"lidar_point"},ye={OCCLUDED_BY:"occluded_by",NEAR:"near",CROSSED_PATH:"crossed_path",FOLLOWED_BY:"followed_by",PRECEDED_BY:"preceded_by",BLOCKED_VIEW:"blocked_view",CAUSED:"caused",DETECTED_BY:"detected_by",MISSED_BY:"missed_by",IN_LANE:"in_lane",ADJACENT_TO:"adjacent_to"},Io={entities:[{id:"ped_001",type:ze.PEDESTRIAN,label:"Pedestrian A",timestamp:1e3,position:{x:10,y:0,z:5},velocity:1.2},{id:"truck_001",type:ze.VEHICLE,label:"Delivery Truck",timestamp:950,position:{x:8,y:0,z:0},velocity:8.5},{id:"brake_001",type:ze.DRIVER_ACTION,label:"Hard Brake",timestamp:1230,position:null,value:-7.2},{id:"cam_001",type:ze.CAMERA_VIEW,label:"Front Camera",timestamp:1e3,position:{x:0,y:0,z:0},fov:120},{id:"cyc_001",type:ze.CYCLIST,label:"Cyclist B",timestamp:2e3,position:{x:15,y:0,z:-2},velocity:5.3},{id:"sedan_001",type:ze.VEHICLE,label:"Blue Sedan",timestamp:2050,position:{x:12,y:0,z:0},velocity:12},{id:"lane_001",type:ze.LANE_MARKER,label:"Right Lane",timestamp:2e3,position:{x:20,y:0,z:-3}},{id:"brake_002",type:ze.DRIVER_ACTION,label:"Moderate Brake",timestamp:2180,position:null,value:-4.5},{id:"ped_002",type:ze.PEDESTRIAN,label:"Pedestrian C",timestamp:3500,position:{x:25,y:0,z:8},velocity:1.5},{id:"truck_002",type:ze.VEHICLE,label:"Box Truck",timestamp:3400,position:{x:22,y:0,z:0},velocity:6.8},{id:"cam_002",type:ze.CAMERA_VIEW,label:"Front Camera",timestamp:3400,position:{x:0,y:0,z:0},fov:120},{id:"brake_003",type:ze.DRIVER_ACTION,label:"Emergency Brake",timestamp:3750,position:null,value:-9.1},{id:"audio_001",type:ze.DRIVER_ACTION,label:"Driver Alert Sound",timestamp:3720,position:null,value:0},{id:"suv_001",type:ze.VEHICLE,label:"White SUV",timestamp:4e3,position:{x:30,y:0,z:-3},velocity:15.2},{id:"sedan_002",type:ze.VEHICLE,label:"Red Sedan",timestamp:4050,position:{x:28,y:0,z:3},velocity:14.5},{id:"lane_002",type:ze.LANE_MARKER,label:"Middle Lane",timestamp:4e3,position:{x:35,y:0,z:0}},{id:"lidar_001",type:ze.LIDAR_POINT,label:"LiDAR Cluster",timestamp:4100,position:{x:32,y:0,z:-3},intensity:.85},{id:"sign_001",type:ze.TRAFFIC_SIGN,label:"Stop Sign",timestamp:5e3,position:{x:40,y:0,z:0},signType:"stop"},{id:"ped_003",type:ze.PEDESTRIAN,label:"Pedestrian D",timestamp:5100,position:{x:42,y:0,z:5},velocity:1.3},{id:"brake_004",type:ze.DRIVER_ACTION,label:"Full Stop",timestamp:5050,position:null,value:-8.5},{id:"cam_003",type:ze.CAMERA_VIEW,label:"Front Camera",timestamp:5e3,position:{x:0,y:0,z:0},fov:120}],relationships:[{id:"rel_001",source:"truck_001",target:"ped_001",type:ye.OCCLUDED_BY,weight:.9,temporal_gap:50},{id:"rel_002",source:"ped_001",target:"cam_001",type:ye.MISSED_BY,weight:.8,temporal_gap:100},{id:"rel_003",source:"truck_001",target:"cam_001",type:ye.BLOCKED_VIEW,weight:.95,temporal_gap:50},{id:"rel_004",source:"ped_001",target:"brake_001",type:ye.CAUSED,weight:.85,temporal_gap:230},{id:"rel_005",source:"brake_001",target:"ped_001",type:ye.PRECEDED_BY,weight:1,temporal_gap:-230},{id:"rel_006",source:"sedan_001",target:"lane_001",type:ye.IN_LANE,weight:.7,temporal_gap:0},{id:"rel_007",source:"cyc_001",target:"lane_001",type:ye.ADJACENT_TO,weight:.9,temporal_gap:0},{id:"rel_008",source:"sedan_001",target:"cyc_001",type:ye.NEAR,weight:.85,temporal_gap:50},{id:"rel_009",source:"cyc_001",target:"brake_002",type:ye.CAUSED,weight:.75,temporal_gap:180},{id:"rel_010",source:"truck_002",target:"cam_002",type:ye.BLOCKED_VIEW,weight:.92,temporal_gap:0},{id:"rel_011",source:"ped_002",target:"truck_002",type:ye.OCCLUDED_BY,weight:.88,temporal_gap:100},{id:"rel_012",source:"ped_002",target:"cam_002",type:ye.MISSED_BY,weight:.82,temporal_gap:100},{id:"rel_013",source:"ped_002",target:"brake_003",type:ye.CAUSED,weight:.9,temporal_gap:250},{id:"rel_014",source:"audio_001",target:"brake_003",type:ye.PRECEDED_BY,weight:.95,temporal_gap:30},{id:"rel_015",source:"suv_001",target:"sedan_002",type:ye.NEAR,weight:.8,temporal_gap:50},{id:"rel_016",source:"suv_001",target:"lane_002",type:ye.CROSSED_PATH,weight:.85,temporal_gap:100},{id:"rel_017",source:"lidar_001",target:"suv_001",type:ye.DETECTED_BY,weight:.95,temporal_gap:100},{id:"rel_018",source:"sedan_002",target:"suv_001",type:ye.OCCLUDED_BY,weight:.7,temporal_gap:80},{id:"rel_019",source:"brake_004",target:"sign_001",type:ye.CAUSED,weight:.95,temporal_gap:50},{id:"rel_020",source:"ped_003",target:"sign_001",type:ye.NEAR,weight:.88,temporal_gap:100},{id:"rel_021",source:"ped_003",target:"cam_003",type:ye.DETECTED_BY,weight:.92,temporal_gap:100}]},Ih=[{id:"scenario_001",name:"Occluded Pedestrian Crossing",description:"Pedestrian crosses road after being blocked by delivery truck, causing hard brake",criticality:"high",entities:["ped_001","truck_001","brake_001","cam_001"],keyRelationships:["rel_001","rel_003","rel_004"],rootCause:"Camera occlusion leading to late pedestrian detection"},{id:"scenario_002",name:"Late Merge with Cyclist",description:"Sedan merges into lane adjacent to cyclist, causing moderate braking",criticality:"medium",entities:["cyc_001","sedan_001","lane_001","brake_002"],keyRelationships:["rel_006","rel_007","rel_008","rel_009"],rootCause:"Insufficient lateral clearance during lane change"},{id:"scenario_003",name:"Truck Occlusion with Late Brake",description:"Pedestrian crosses AFTER truck blocks camera view AND driver brakes late",criticality:"critical",entities:["ped_002","truck_002","cam_002","brake_003","audio_001"],keyRelationships:["rel_010","rel_011","rel_012","rel_013","rel_014"],rootCause:"Complete camera occlusion with delayed reaction time"},{id:"scenario_004",name:"Double Lane Change with Occlusion",description:"Two vehicles change lanes simultaneously with partial occlusion",criticality:"medium",entities:["suv_001","sedan_002","lane_002","lidar_001"],keyRelationships:["rel_015","rel_016","rel_017","rel_018"],rootCause:"LiDAR detected but camera missed due to vehicle occlusion"},{id:"scenario_005",name:"Stop Sign with Pedestrian",description:"Vehicle stops at sign while pedestrian crosses intersection",criticality:"low",entities:["sign_001","ped_003","brake_004","cam_003"],keyRelationships:["rel_019","rel_020","rel_021"],rootCause:"Normal stop behavior at intersection"}];function Fh(o){const e=o.toLowerCase(),i=/find all ([\w\s]+) where (.+)/i,r=e.match(i);if(r){const g=Go(r[1]),v=Hy(r[2]);return{type:"FIND_ALL",entityType:g,conditions:v,pattern:Gy(g,v)}}const l=/(show|find) scenarios where (.+) (after|before) (.+)/i,c=e.match(l);if(c){const g=zc(c[2]),v=c[3],y=zc(c[4]);return{type:"TEMPORAL_SEQUENCE",events:v==="after"?[y,g]:[g,y],pattern:Vy(g,y)}}const d=/find ([\w\s]+) that ([\w\s]+) ([\w\s]+)/i,h=e.match(d);if(h){const g=Go(h[1]),v=Fy(h[2]),y=Go(h[3]);return{type:"RELATIONSHIP",sourceType:g,relationshipType:v,targetType:y,pattern:[{sourceType:g,relType:v,targetType:y}]}}const p=/(.+)\s+and\s+(.+)/i,m=e.match(p);if(m){const g=Fh(m[1]),v=Fh(m[2]);return{type:"MULTI_HOP",subQueries:[g,v],pattern:ky(g==null?void 0:g.pattern,v==null?void 0:v.pattern)}}return{type:"KEYWORD",keywords:Xy(e),pattern:null}}function Go(o){const e=o.trim().toLowerCase();return e.includes("pedestrian")?ze.PEDESTRIAN:e.includes("cyclist")||e.includes("bike")?ze.CYCLIST:e.includes("vehicle")||e.includes("car")||e.includes("truck")?ze.VEHICLE:e.includes("lane")?ze.LANE_MARKER:e.includes("sign")?ze.TRAFFIC_SIGN:e.includes("brake")||e.includes("driver")||e.includes("action")?ze.DRIVER_ACTION:e.includes("camera")?ze.CAMERA_VIEW:e.includes("lidar")?ze.LIDAR_POINT:null}function Fy(o){const e=o.trim().toLowerCase();return e.includes("occluded")||e.includes("hidden")?ye.OCCLUDED_BY:e.includes("blocked")?ye.BLOCKED_VIEW:e.includes("near")||e.includes("close")?ye.NEAR:e.includes("crossed")?ye.CROSSED_PATH:e.includes("caused")||e.includes("triggered")?ye.CAUSED:e.includes("detected")?ye.DETECTED_BY:e.includes("missed")?ye.MISSED_BY:e.includes("followed")?ye.FOLLOWED_BY:e.includes("preceded")?ye.PRECEDED_BY:null}function Hy(o){const e=[];if(o.includes("after")){const r=o.match(/after (.+?)(?:\s+and|\s+$)/i);r&&e.push({type:"TEMPORAL",operator:"AFTER",target:zc(r[1])})}if(o.includes("before")){const r=o.match(/before (.+?)(?:\s+and|\s+$)/i);r&&e.push({type:"TEMPORAL",operator:"BEFORE",target:zc(r[1])})}const i=[{pattern:/occluded by (.+?)(?:\s+and|\s+$)/i,rel:ye.OCCLUDED_BY},{pattern:/blocked by (.+?)(?:\s+and|\s+$)/i,rel:ye.BLOCKED_VIEW},{pattern:/near (.+?)(?:\s+and|\s+$)/i,rel:ye.NEAR},{pattern:/caused (.+?)(?:\s+and|\s+$)/i,rel:ye.CAUSED}];for(const{pattern:r,rel:l}of i){const c=o.match(r);c&&e.push({type:"RELATIONSHIP",relationshipType:l,target:Go(c[1])})}return(o.includes("braked late")||o.includes("late brake"))&&e.push({type:"ACTION",action:"LATE_BRAKE",threshold:2}),(o.includes("hard brake")||o.includes("emergency"))&&e.push({type:"ACTION",action:"HARD_BRAKE",threshold:-7}),e}function zc(o){const e=o.trim().toLowerCase(),i=Go(e);let r=null;return e.includes("crossed")||e.includes("crossing")?r="CROSSING":e.includes("blocked")?r="BLOCKED_VIEW":e.includes("braked")||e.includes("brake")?r="BRAKING":e.includes("detected")?r="DETECTED":e.includes("missed")&&(r="MISSED"),{entityType:i,action:r,text:o}}function Gy(o,e){const i=[];for(const r of e)r.type==="RELATIONSHIP"?i.push({sourceType:o,relType:r.relationshipType,targetType:r.target}):r.type==="TEMPORAL"&&i.push({sourceType:o,relType:ye.PRECEDED_BY,targetType:r.target.entityType,temporalConstraint:r.operator});return i}function Vy(o,e,i){return[{type:o.entityType,action:o.action,minDelay:0},{type:e.entityType,action:e.action,minDelay:0,maxDelay:5e3}]}function ky(o,e){return!o||!e?o||e||[]:[...o,...e]}function Xy(o){const e=new Set(["find","show","all","where","that","the","a","an","and","or","but"]);return o.split(/\s+/).filter(i=>i.length>2&&!e.has(i)).map(i=>i.toLowerCase())}const Wy=[{query:"Find all scenarios where a pedestrian crossed AFTER a truck blocked the camera view AND the driver braked late",description:"Complex multi-hop query combining occlusion, temporal sequence, and late response"},{query:"Find all pedestrians that were occluded by vehicles",description:"Simple relationship query"},{query:"Show scenarios where a driver braked hard after a vehicle appeared",description:"Temporal sequence with action threshold"},{query:"Find all vehicles that crossed paths near cyclists",description:"Multi-entity proximity query"},{query:"Find all scenarios where camera missed pedestrians",description:"Sensor failure detection"}],qy=({onQuery:o,isLoading:e})=>{const[i,r]=Dn.useState(""),[l,c]=Dn.useState(!0),d=p=>{p.preventDefault(),i.trim()&&!e&&(o(i),c(!1))},h=p=>{r(p),o(p),c(!1)};return F.jsxs("div",{style:Gn.container,children:[F.jsx("form",{onSubmit:d,style:Gn.form,children:F.jsxs("div",{style:Gn.inputGroup,children:[F.jsx("textarea",{value:i,onChange:p=>r(p.target.value),placeholder:"Enter your natural language query...",style:Gn.textarea,rows:3,disabled:e}),F.jsx("button",{type:"submit",style:{...Gn.button,...e?Gn.buttonDisabled:{}},disabled:e||!i.trim(),children:e?"Analyzing...":"Search"})]})}),l&&F.jsxs("div",{style:Gn.examplesSection,children:[F.jsx("h3",{style:Gn.examplesTitle,children:"Example Queries"}),F.jsx("div",{style:Gn.examplesGrid,children:Wy.map((p,m)=>F.jsxs("div",{style:Gn.exampleCard,onClick:()=>h(p.query),children:[F.jsx("div",{style:Gn.exampleQuery,children:p.query}),F.jsx("div",{style:Gn.exampleDescription,children:p.description})]},m))})]}),F.jsxs("div",{style:Gn.helpText,children:[F.jsx("p",{children:F.jsx("strong",{children:"Supported Query Types:"})}),F.jsxs("ul",{style:Gn.helpList,children:[F.jsxs("li",{children:[F.jsx("code",{children:"Find all [entity] where [condition]"})," - Find entities matching criteria"]}),F.jsxs("li",{children:[F.jsx("code",{children:"Show scenarios where X after/before Y"})," - Temporal reasoning"]}),F.jsxs("li",{children:[F.jsx("code",{children:"Find X that [relationship] Y"})," - Relationship queries"]}),F.jsxs("li",{children:["Multi-hop queries with ",F.jsx("code",{children:"AND"})," conditions"]})]})]})]})},Gn={container:{width:"100%",maxWidth:"900px",margin:"0 auto"},form:{marginBottom:"30px"},inputGroup:{display:"flex",gap:"10px",flexDirection:"column"},textarea:{width:"100%",padding:"15px",fontSize:"16px",border:"2px solid #2d3748",borderRadius:"8px",background:"#1a202c",color:"#e2e8f0",resize:"vertical",fontFamily:"inherit",outline:"none",transition:"border-color 0.2s"},button:{padding:"15px 30px",fontSize:"16px",fontWeight:"600",background:"#667eea",color:"white",border:"none",borderRadius:"8px",cursor:"pointer",transition:"transform 0.2s, box-shadow 0.2s, background-color 0.2s",alignSelf:"flex-start"},buttonDisabled:{opacity:.6,cursor:"not-allowed"},examplesSection:{marginBottom:"30px"},examplesTitle:{fontSize:"20px",fontWeight:"600",color:"#e2e8f0",marginBottom:"15px"},examplesGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",gap:"15px"},exampleCard:{padding:"16px",background:"#1a202c",border:"1px solid #2d3748",borderRadius:"8px",cursor:"pointer",transition:"transform 0.2s, border-color 0.2s, box-shadow 0.2s"},exampleQuery:{fontSize:"14px",fontWeight:"500",color:"#e2e8f0",marginBottom:"8px",lineHeight:"1.4"},exampleDescription:{fontSize:"12px",color:"#8892b0",lineHeight:"1.4"},helpText:{padding:"20px",background:"rgba(102, 126, 234, 0.1)",border:"1px solid rgba(102, 126, 234, 0.3)",borderRadius:"8px",color:"#cbd5e0",fontSize:"14px"},helpList:{marginTop:"10px",marginLeft:"20px",lineHeight:"1.8"}};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cd="170",jy=0,U_=1,Yy=2,F0=1,Zy=2,ua=3,Ka=0,Wn=1,fa=2,Ya=0,Ts=1,L_=2,N_=3,O_=4,Ky=5,Tr=100,Qy=101,Jy=102,$y=103,tS=104,eS=200,nS=201,iS=202,aS=203,Hh=204,Gh=205,rS=206,sS=207,oS=208,lS=209,cS=210,uS=211,fS=212,hS=213,dS=214,Vh=0,kh=1,Xh=2,Rs=3,Wh=4,qh=5,jh=6,Yh=7,wd=0,pS=1,mS=2,Za=0,gS=1,_S=2,vS=3,xS=4,yS=5,SS=6,MS=7,H0=300,Cs=301,ws=302,Zh=303,Kh=304,Hc=306,Qh=1e3,Ar=1001,Jh=1002,Ai=1003,ES=1004,ic=1005,Oi=1006,ah=1007,Rr=1008,ma=1009,G0=1010,V0=1011,Vo=1012,Dd=1013,Cr=1014,ha=1015,ko=1016,Ud=1017,Ld=1018,Ds=1020,k0=35902,X0=1021,W0=1022,bi=1023,q0=1024,j0=1025,bs=1026,Us=1027,Y0=1028,Nd=1029,Z0=1030,Od=1031,zd=1033,wc=33776,Dc=33777,Uc=33778,Lc=33779,$h=35840,td=35841,ed=35842,nd=35843,id=36196,ad=37492,rd=37496,sd=37808,od=37809,ld=37810,cd=37811,ud=37812,fd=37813,hd=37814,dd=37815,pd=37816,md=37817,gd=37818,_d=37819,vd=37820,xd=37821,Nc=36492,yd=36494,Sd=36495,K0=36283,Md=36284,Ed=36285,Td=36286,TS=3200,bS=3201,Q0=0,AS=1,ja="",pi="srgb",Ns="srgb-linear",Gc="linear",ke="srgb",cs=7680,z_=519,RS=512,CS=513,wS=514,J0=515,DS=516,US=517,LS=518,NS=519,P_=35044,B_="300 es",da=2e3,Pc=2001;class Os{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=Math.PI/180,bd=180/Math.PI;function Xo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Cn[o&255]+Cn[o>>8&255]+Cn[o>>16&255]+Cn[o>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[i&63|128]+Cn[i>>8&255]+"-"+Cn[i>>16&255]+Cn[i>>24&255]+Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]).toLowerCase()}function Xn(o,e,i){return Math.max(e,Math.min(i,o))}function OS(o,e){return(o%e+e)%e}function sh(o,e,i){return(1-i)*o+i*e}function Uo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Vn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ce{constructor(e=0,i=0){Ce.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Xn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*r-d*l+e.x,this.y=c*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class le{constructor(e,i,r,l,c,d,h,p,m){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,d,h,p,m)}set(e,i,r,l,c,d,h,p,m){const g=this.elements;return g[0]=e,g[1]=l,g[2]=h,g[3]=i,g[4]=c,g[5]=p,g[6]=r,g[7]=d,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,d=r[0],h=r[3],p=r[6],m=r[1],g=r[4],v=r[7],y=r[2],M=r[5],E=r[8],A=l[0],S=l[3],_=l[6],L=l[1],D=l[4],w=l[7],K=l[2],I=l[5],z=l[8];return c[0]=d*A+h*L+p*K,c[3]=d*S+h*D+p*I,c[6]=d*_+h*w+p*z,c[1]=m*A+g*L+v*K,c[4]=m*S+g*D+v*I,c[7]=m*_+g*w+v*z,c[2]=y*A+M*L+E*K,c[5]=y*S+M*D+E*I,c[8]=y*_+M*w+E*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8];return i*d*g-i*h*m-r*c*g+r*h*p+l*c*m-l*d*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8],v=g*d-h*m,y=h*p-g*c,M=m*c-d*p,E=i*v+r*y+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=v*A,e[1]=(l*m-g*r)*A,e[2]=(h*r-l*d)*A,e[3]=y*A,e[4]=(g*i-l*p)*A,e[5]=(l*c-h*i)*A,e[6]=M*A,e[7]=(r*p-m*i)*A,e[8]=(d*i-r*c)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(r*p,r*m,-r*(p*d+m*h)+d+e,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(oh.makeScale(e,i)),this}rotate(e){return this.premultiply(oh.makeRotation(-e)),this}translate(e,i){return this.premultiply(oh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oh=new le;function $0(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Bc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function zS(){const o=Bc("canvas");return o.style.display="block",o}const I_={};function Fo(o){o in I_||(I_[o]=!0,console.warn(o))}function PS(o,e,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function BS(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function IS(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Te={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===ke&&(o.r=pa(o.r),o.g=pa(o.g),o.b=pa(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===ke&&(o.r=As(o.r),o.g=As(o.g),o.b=As(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ja?Gc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function pa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function As(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const F_=[.64,.33,.3,.6,.15,.06],H_=[.2126,.7152,.0722],G_=[.3127,.329],V_=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),k_=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[Ns]:{primaries:F_,whitePoint:G_,transfer:Gc,toXYZ:V_,fromXYZ:k_,luminanceCoefficients:H_,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:F_,whitePoint:G_,transfer:ke,toXYZ:V_,fromXYZ:k_,luminanceCoefficients:H_,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}});let us;class FS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{us===void 0&&(us=Bc("canvas")),us.width=e.width,us.height=e.height;const r=us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=us}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=pa(c[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(pa(i[r]/255)*255):i[r]=pa(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let HS=0;class tv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:HS++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(lh(l[d].image)):c.push(lh(l[d]))}else c=lh(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function lh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?FS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let GS=0;class qn extends Os{constructor(e=qn.DEFAULT_IMAGE,i=qn.DEFAULT_MAPPING,r=Ar,l=Ar,c=Oi,d=Rr,h=bi,p=ma,m=qn.DEFAULT_ANISOTROPY,g=ja){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:GS++}),this.uuid=Xo(),this.name="",this.source=new tv(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==H0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qh:e.x=e.x-Math.floor(e.x);break;case Ar:e.x=e.x<0?0:1;break;case Jh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qh:e.y=e.y-Math.floor(e.y);break;case Ar:e.y=e.y<0?0:1;break;case Jh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=H0;qn.DEFAULT_ANISOTROPY=1;class Xe{constructor(e=0,i=0,r=0,l=1){Xe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const p=e.elements,m=p[0],g=p[4],v=p[8],y=p[1],M=p[5],E=p[9],A=p[2],S=p[6],_=p[10];if(Math.abs(g-y)<.01&&Math.abs(v-A)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+y)<.1&&Math.abs(v+A)<.1&&Math.abs(E+S)<.1&&Math.abs(m+M+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const D=(m+1)/2,w=(M+1)/2,K=(_+1)/2,I=(g+y)/4,z=(v+A)/4,Y=(E+S)/4;return D>w&&D>K?D<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(D),l=I/r,c=z/r):w>K?w<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),r=I/l,c=Y/l):K<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(K),r=z/c,l=Y/c),this.set(r,l,c,i),this}let L=Math.sqrt((S-E)*(S-E)+(v-A)*(v-A)+(y-g)*(y-g));return Math.abs(L)<.001&&(L=1),this.x=(S-E)/L,this.y=(v-A)/L,this.z=(y-g)/L,this.w=Math.acos((m+M+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class VS extends Os{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Xe(0,0,e,i),this.scissorTest=!1,this.viewport=new Xe(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new qn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,l=e.textures.length;r<l;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new tv(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wr extends VS{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class ev extends qn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kS extends qn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wo{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,d,h){let p=r[l+0],m=r[l+1],g=r[l+2],v=r[l+3];const y=c[d+0],M=c[d+1],E=c[d+2],A=c[d+3];if(h===0){e[i+0]=p,e[i+1]=m,e[i+2]=g,e[i+3]=v;return}if(h===1){e[i+0]=y,e[i+1]=M,e[i+2]=E,e[i+3]=A;return}if(v!==A||p!==y||m!==M||g!==E){let S=1-h;const _=p*y+m*M+g*E+v*A,L=_>=0?1:-1,D=1-_*_;if(D>Number.EPSILON){const K=Math.sqrt(D),I=Math.atan2(K,_*L);S=Math.sin(S*I)/K,h=Math.sin(h*I)/K}const w=h*L;if(p=p*S+y*w,m=m*S+M*w,g=g*S+E*w,v=v*S+A*w,S===1-h){const K=1/Math.sqrt(p*p+m*m+g*g+v*v);p*=K,m*=K,g*=K,v*=K}}e[i]=p,e[i+1]=m,e[i+2]=g,e[i+3]=v}static multiplyQuaternionsFlat(e,i,r,l,c,d){const h=r[l],p=r[l+1],m=r[l+2],g=r[l+3],v=c[d],y=c[d+1],M=c[d+2],E=c[d+3];return e[i]=h*E+g*v+p*M-m*y,e[i+1]=p*E+g*y+m*v-h*M,e[i+2]=m*E+g*M+h*y-p*v,e[i+3]=g*E-h*v-p*y-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,p=Math.sin,m=h(r/2),g=h(l/2),v=h(c/2),y=p(r/2),M=p(l/2),E=p(c/2);switch(d){case"XYZ":this._x=y*g*v+m*M*E,this._y=m*M*v-y*g*E,this._z=m*g*E+y*M*v,this._w=m*g*v-y*M*E;break;case"YXZ":this._x=y*g*v+m*M*E,this._y=m*M*v-y*g*E,this._z=m*g*E-y*M*v,this._w=m*g*v+y*M*E;break;case"ZXY":this._x=y*g*v-m*M*E,this._y=m*M*v+y*g*E,this._z=m*g*E+y*M*v,this._w=m*g*v-y*M*E;break;case"ZYX":this._x=y*g*v-m*M*E,this._y=m*M*v+y*g*E,this._z=m*g*E-y*M*v,this._w=m*g*v+y*M*E;break;case"YZX":this._x=y*g*v+m*M*E,this._y=m*M*v+y*g*E,this._z=m*g*E-y*M*v,this._w=m*g*v-y*M*E;break;case"XZY":this._x=y*g*v-m*M*E,this._y=m*M*v-y*g*E,this._z=m*g*E+y*M*v,this._w=m*g*v+y*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],d=i[1],h=i[5],p=i[9],m=i[2],g=i[6],v=i[10],y=r+h+v;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(g-p)*M,this._y=(c-m)*M,this._z=(d-l)*M}else if(r>h&&r>v){const M=2*Math.sqrt(1+r-h-v);this._w=(g-p)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(c+m)/M}else if(h>v){const M=2*Math.sqrt(1+h-r-v);this._w=(c-m)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(p+g)/M}else{const M=2*Math.sqrt(1+v-r-h);this._w=(d-l)/M,this._x=(c+m)/M,this._y=(p+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xn(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,d=e._w,h=i._x,p=i._y,m=i._z,g=i._w;return this._x=r*g+d*h+l*m-c*p,this._y=l*g+d*p+c*h-r*m,this._z=c*g+d*m+r*p-l*h,this._w=d*g-r*h-l*p-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,d=this._w;let h=d*e._w+r*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=r,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-i;return this._w=M*d+i*this._w,this._x=M*r+i*this._x,this._y=M*l+i*this._y,this._z=M*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),v=Math.sin((1-i)*g)/m,y=Math.sin(i*g)/m;return this._w=d*v+this._w*y,this._x=r*v+this._x*y,this._y=l*v+this._y*y,this._z=c*v+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,i=0,r=0){J.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(X_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(X_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,d=e.y,h=e.z,p=e.w,m=2*(d*l-h*r),g=2*(h*i-c*l),v=2*(c*r-d*i);return this.x=i+p*m+d*v-h*g,this.y=r+p*g+h*m-c*v,this.z=l+p*v+c*g-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*d-r*p,this.z=r*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Xn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ch=new J,X_=new Wo;class qo{constructor(e=new J(1/0,1/0,1/0),i=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Si.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Si.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Si.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Si):Si.fromBufferAttribute(c,d),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ac.copy(r.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),rc.subVectors(this.max,Lo),fs.subVectors(e.a,Lo),hs.subVectors(e.b,Lo),ds.subVectors(e.c,Lo),Ga.subVectors(hs,fs),Va.subVectors(ds,hs),gr.subVectors(fs,ds);let i=[0,-Ga.z,Ga.y,0,-Va.z,Va.y,0,-gr.z,gr.y,Ga.z,0,-Ga.x,Va.z,0,-Va.x,gr.z,0,-gr.x,-Ga.y,Ga.x,0,-Va.y,Va.x,0,-gr.y,gr.x,0];return!uh(i,fs,hs,ds,rc)||(i=[1,0,0,0,1,0,0,0,1],!uh(i,fs,hs,ds,rc))?!1:(sc.crossVectors(Ga,Va),i=[sc.x,sc.y,sc.z],uh(i,fs,hs,ds,rc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ra[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ra[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ra[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ra[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ra[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ra[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ra[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ra[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ra),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ra=[new J,new J,new J,new J,new J,new J,new J,new J],Si=new J,ac=new qo,fs=new J,hs=new J,ds=new J,Ga=new J,Va=new J,gr=new J,Lo=new J,rc=new J,sc=new J,_r=new J;function uh(o,e,i,r,l){for(let c=0,d=o.length-3;c<=d;c+=3){_r.fromArray(o,c);const h=l.x*Math.abs(_r.x)+l.y*Math.abs(_r.y)+l.z*Math.abs(_r.z),p=e.dot(_r),m=i.dot(_r),g=r.dot(_r);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const XS=new qo,No=new J,fh=new J;class Vc{constructor(e=new J,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):XS.setFromPoints(e).getCenter(r);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);const i=No.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(No,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(fh)),this.expandByPoint(No.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const sa=new J,hh=new J,oc=new J,ka=new J,dh=new J,lc=new J,ph=new J;class nv{constructor(e=new J,i=new J(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=sa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(sa.copy(this.origin).addScaledVector(this.direction,i),sa.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){hh.copy(e).add(i).multiplyScalar(.5),oc.copy(i).sub(e).normalize(),ka.copy(this.origin).sub(hh);const c=e.distanceTo(i)*.5,d=-this.direction.dot(oc),h=ka.dot(this.direction),p=-ka.dot(oc),m=ka.lengthSq(),g=Math.abs(1-d*d);let v,y,M,E;if(g>0)if(v=d*p-h,y=d*h-p,E=c*g,v>=0)if(y>=-E)if(y<=E){const A=1/g;v*=A,y*=A,M=v*(v+d*y+2*h)+y*(d*v+y+2*p)+m}else y=c,v=Math.max(0,-(d*y+h)),M=-v*v+y*(y+2*p)+m;else y=-c,v=Math.max(0,-(d*y+h)),M=-v*v+y*(y+2*p)+m;else y<=-E?(v=Math.max(0,-(-d*c+h)),y=v>0?-c:Math.min(Math.max(-c,-p),c),M=-v*v+y*(y+2*p)+m):y<=E?(v=0,y=Math.min(Math.max(-c,-p),c),M=y*(y+2*p)+m):(v=Math.max(0,-(d*c+h)),y=v>0?c:Math.min(Math.max(-c,-p),c),M=-v*v+y*(y+2*p)+m);else y=d>0?-c:c,v=Math.max(0,-(d*y+h)),M=-v*v+y*(y+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(hh).addScaledVector(oc,y),M}intersectSphere(e,i){sa.subVectors(e.center,this.origin);const r=sa.dot(this.direction),l=sa.dot(sa)-r*r,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=r-d,p=r+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,d,h,p;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),g>=0?(c=(e.min.y-y.y)*g,d=(e.max.y-y.y)*g):(c=(e.max.y-y.y)*g,d=(e.min.y-y.y)*g),r>d||c>l||((c>r||isNaN(r))&&(r=c),(d<l||isNaN(l))&&(l=d),v>=0?(h=(e.min.z-y.z)*v,p=(e.max.z-y.z)*v):(h=(e.max.z-y.z)*v,p=(e.min.z-y.z)*v),r>p||h>l)||((h>r||r!==r)&&(r=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,sa)!==null}intersectTriangle(e,i,r,l,c){dh.subVectors(i,e),lc.subVectors(r,e),ph.crossVectors(dh,lc);let d=this.direction.dot(ph),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ka.subVectors(this.origin,e);const p=h*this.direction.dot(lc.crossVectors(ka,lc));if(p<0)return null;const m=h*this.direction.dot(dh.cross(ka));if(m<0||p+m>d)return null;const g=-h*ka.dot(ph);return g<0?null:this.at(g/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,i,r,l,c,d,h,p,m,g,v,y,M,E,A,S){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,d,h,p,m,g,v,y,M,E,A,S)}set(e,i,r,l,c,d,h,p,m,g,v,y,M,E,A,S){const _=this.elements;return _[0]=e,_[4]=i,_[8]=r,_[12]=l,_[1]=c,_[5]=d,_[9]=h,_[13]=p,_[2]=m,_[6]=g,_[10]=v,_[14]=y,_[3]=M,_[7]=E,_[11]=A,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/ps.setFromMatrixColumn(e,0).length(),c=1/ps.setFromMatrixColumn(e,1).length(),d=1/ps.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,d=Math.cos(r),h=Math.sin(r),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),v=Math.sin(c);if(e.order==="XYZ"){const y=d*g,M=d*v,E=h*g,A=h*v;i[0]=p*g,i[4]=-p*v,i[8]=m,i[1]=M+E*m,i[5]=y-A*m,i[9]=-h*p,i[2]=A-y*m,i[6]=E+M*m,i[10]=d*p}else if(e.order==="YXZ"){const y=p*g,M=p*v,E=m*g,A=m*v;i[0]=y+A*h,i[4]=E*h-M,i[8]=d*m,i[1]=d*v,i[5]=d*g,i[9]=-h,i[2]=M*h-E,i[6]=A+y*h,i[10]=d*p}else if(e.order==="ZXY"){const y=p*g,M=p*v,E=m*g,A=m*v;i[0]=y-A*h,i[4]=-d*v,i[8]=E+M*h,i[1]=M+E*h,i[5]=d*g,i[9]=A-y*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const y=d*g,M=d*v,E=h*g,A=h*v;i[0]=p*g,i[4]=E*m-M,i[8]=y*m+A,i[1]=p*v,i[5]=A*m+y,i[9]=M*m-E,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const y=d*p,M=d*m,E=h*p,A=h*m;i[0]=p*g,i[4]=A-y*v,i[8]=E*v+M,i[1]=v,i[5]=d*g,i[9]=-h*g,i[2]=-m*g,i[6]=M*v+E,i[10]=y-A*v}else if(e.order==="XZY"){const y=d*p,M=d*m,E=h*p,A=h*m;i[0]=p*g,i[4]=-v,i[8]=m*g,i[1]=y*v+A,i[5]=d*g,i[9]=M*v-E,i[2]=E*v-M,i[6]=h*g,i[10]=A*v+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(WS,e,qS)}lookAt(e,i,r){const l=this.elements;return ti.subVectors(e,i),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Xa.crossVectors(r,ti),Xa.lengthSq()===0&&(Math.abs(r.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Xa.crossVectors(r,ti)),Xa.normalize(),cc.crossVectors(ti,Xa),l[0]=Xa.x,l[4]=cc.x,l[8]=ti.x,l[1]=Xa.y,l[5]=cc.y,l[9]=ti.y,l[2]=Xa.z,l[6]=cc.z,l[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,d=r[0],h=r[4],p=r[8],m=r[12],g=r[1],v=r[5],y=r[9],M=r[13],E=r[2],A=r[6],S=r[10],_=r[14],L=r[3],D=r[7],w=r[11],K=r[15],I=l[0],z=l[4],Y=l[8],U=l[12],C=l[1],G=l[5],ct=l[9],ot=l[13],gt=l[2],_t=l[6],P=l[10],Q=l[14],Z=l[3],St=l[7],Tt=l[11],O=l[15];return c[0]=d*I+h*C+p*gt+m*Z,c[4]=d*z+h*G+p*_t+m*St,c[8]=d*Y+h*ct+p*P+m*Tt,c[12]=d*U+h*ot+p*Q+m*O,c[1]=g*I+v*C+y*gt+M*Z,c[5]=g*z+v*G+y*_t+M*St,c[9]=g*Y+v*ct+y*P+M*Tt,c[13]=g*U+v*ot+y*Q+M*O,c[2]=E*I+A*C+S*gt+_*Z,c[6]=E*z+A*G+S*_t+_*St,c[10]=E*Y+A*ct+S*P+_*Tt,c[14]=E*U+A*ot+S*Q+_*O,c[3]=L*I+D*C+w*gt+K*Z,c[7]=L*z+D*G+w*_t+K*St,c[11]=L*Y+D*ct+w*P+K*Tt,c[15]=L*U+D*ot+w*Q+K*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],d=e[1],h=e[5],p=e[9],m=e[13],g=e[2],v=e[6],y=e[10],M=e[14],E=e[3],A=e[7],S=e[11],_=e[15];return E*(+c*p*v-l*m*v-c*h*y+r*m*y+l*h*M-r*p*M)+A*(+i*p*M-i*m*y+c*d*y-l*d*M+l*m*g-c*p*g)+S*(+i*m*v-i*h*M-c*d*v+r*d*M+c*h*g-r*m*g)+_*(-l*h*g-i*p*v+i*h*y+l*d*v-r*d*y+r*p*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8],v=e[9],y=e[10],M=e[11],E=e[12],A=e[13],S=e[14],_=e[15],L=v*S*m-A*y*m+A*p*M-h*S*M-v*p*_+h*y*_,D=E*y*m-g*S*m-E*p*M+d*S*M+g*p*_-d*y*_,w=g*A*m-E*v*m+E*h*M-d*A*M-g*h*_+d*v*_,K=E*v*p-g*A*p-E*h*y+d*A*y+g*h*S-d*v*S,I=i*L+r*D+l*w+c*K;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/I;return e[0]=L*z,e[1]=(A*y*c-v*S*c-A*l*M+r*S*M+v*l*_-r*y*_)*z,e[2]=(h*S*c-A*p*c+A*l*m-r*S*m-h*l*_+r*p*_)*z,e[3]=(v*p*c-h*y*c-v*l*m+r*y*m+h*l*M-r*p*M)*z,e[4]=D*z,e[5]=(g*S*c-E*y*c+E*l*M-i*S*M-g*l*_+i*y*_)*z,e[6]=(E*p*c-d*S*c-E*l*m+i*S*m+d*l*_-i*p*_)*z,e[7]=(d*y*c-g*p*c+g*l*m-i*y*m-d*l*M+i*p*M)*z,e[8]=w*z,e[9]=(E*v*c-g*A*c-E*r*M+i*A*M+g*r*_-i*v*_)*z,e[10]=(d*A*c-E*h*c+E*r*m-i*A*m-d*r*_+i*h*_)*z,e[11]=(g*h*c-d*v*c-g*r*m+i*v*m+d*r*M-i*h*M)*z,e[12]=K*z,e[13]=(g*A*l-E*v*l+E*r*y-i*A*y-g*r*S+i*v*S)*z,e[14]=(E*h*l-d*A*l-E*r*p+i*A*p+d*r*S-i*h*S)*z,e[15]=(d*v*l-g*h*l+g*r*p-i*v*p-d*r*y+i*h*y)*z,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,d=e.x,h=e.y,p=e.z,m=c*d,g=c*h;return this.set(m*d+r,m*h-l*p,m*p+l*h,0,m*h+l*p,g*h+r,g*p-l*d,0,m*p-l*h,g*p+l*d,c*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,d){return this.set(1,r,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,d=i._y,h=i._z,p=i._w,m=c+c,g=d+d,v=h+h,y=c*m,M=c*g,E=c*v,A=d*g,S=d*v,_=h*v,L=p*m,D=p*g,w=p*v,K=r.x,I=r.y,z=r.z;return l[0]=(1-(A+_))*K,l[1]=(M+w)*K,l[2]=(E-D)*K,l[3]=0,l[4]=(M-w)*I,l[5]=(1-(y+_))*I,l[6]=(S+L)*I,l[7]=0,l[8]=(E+D)*z,l[9]=(S-L)*z,l[10]=(1-(y+A))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=ps.set(l[0],l[1],l[2]).length();const d=ps.set(l[4],l[5],l[6]).length(),h=ps.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Mi.copy(this);const m=1/c,g=1/d,v=1/h;return Mi.elements[0]*=m,Mi.elements[1]*=m,Mi.elements[2]*=m,Mi.elements[4]*=g,Mi.elements[5]*=g,Mi.elements[6]*=g,Mi.elements[8]*=v,Mi.elements[9]*=v,Mi.elements[10]*=v,i.setFromRotationMatrix(Mi),r.x=c,r.y=d,r.z=h,this}makePerspective(e,i,r,l,c,d,h=da){const p=this.elements,m=2*c/(i-e),g=2*c/(r-l),v=(i+e)/(i-e),y=(r+l)/(r-l);let M,E;if(h===da)M=-(d+c)/(d-c),E=-2*d*c/(d-c);else if(h===Pc)M=-d/(d-c),E=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,c,d,h=da){const p=this.elements,m=1/(i-e),g=1/(r-l),v=1/(d-c),y=(i+e)*m,M=(r+l)*g;let E,A;if(h===da)E=(d+c)*v,A=-2*v;else if(h===Pc)E=c*v,A=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=A,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const ps=new J,Mi=new Qe,WS=new J(0,0,0),qS=new J(1,1,1),Xa=new J,cc=new J,ti=new J,W_=new Qe,q_=new Wo;class Bi{constructor(e=0,i=0,r=0,l=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],g=l[9],v=l[2],y=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Xn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Xn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Xn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Xn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Xn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Xn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return W_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(W_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return q_.setFromEuler(this),this.setFromQuaternion(q_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class iv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jS=0;const j_=new J,ms=new Wo,oa=new Qe,uc=new J,Oo=new J,YS=new J,ZS=new Wo,Y_=new J(1,0,0),Z_=new J(0,1,0),K_=new J(0,0,1),Q_={type:"added"},KS={type:"removed"},gs={type:"childadded",child:null},mh={type:"childremoved",child:null};class Nn extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nn.DEFAULT_UP.clone();const e=new J,i=new Bi,r=new Wo,l=new J(1,1,1);function c(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Qe},normalMatrix:{value:new le}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new iv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return ms.setFromAxisAngle(e,i),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,i){return ms.setFromAxisAngle(e,i),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Y_,e)}rotateY(e){return this.rotateOnAxis(Z_,e)}rotateZ(e){return this.rotateOnAxis(K_,e)}translateOnAxis(e,i){return j_.copy(e).applyQuaternion(this.quaternion),this.position.add(j_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Y_,e)}translateY(e){return this.translateOnAxis(Z_,e)}translateZ(e){return this.translateOnAxis(K_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?uc.copy(e):uc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oa.lookAt(Oo,uc,this.up):oa.lookAt(uc,Oo,this.up),this.quaternion.setFromRotationMatrix(oa),l&&(oa.extractRotation(l.matrixWorld),ms.setFromRotationMatrix(oa),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Q_),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(KS),mh.child=e,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Q_),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,YS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,ZS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const v=p[m];c(e.shapes,v)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),m=d(e.textures),g=d(e.images),v=d(e.shapes),y=d(e.skeletons),M=d(e.animations),E=d(e.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=l,r;function d(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}Nn.DEFAULT_UP=new J(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new J,la=new J,gh=new J,ca=new J,_s=new J,vs=new J,J_=new J,_h=new J,vh=new J,xh=new J,yh=new Xe,Sh=new Xe,Mh=new Xe;class Ti{constructor(e=new J,i=new J,r=new J){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Ei.subVectors(e,i),l.cross(Ei);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Ei.subVectors(l,i),la.subVectors(r,i),gh.subVectors(e,i);const d=Ei.dot(Ei),h=Ei.dot(la),p=Ei.dot(gh),m=la.dot(la),g=la.dot(gh),v=d*m-h*h;if(v===0)return c.set(0,0,0),null;const y=1/v,M=(m*p-h*g)*y,E=(d*g-h*p)*y;return c.set(1-M-E,E,M)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,ca)===null?!1:ca.x>=0&&ca.y>=0&&ca.x+ca.y<=1}static getInterpolation(e,i,r,l,c,d,h,p){return this.getBarycoord(e,i,r,l,ca)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ca.x),p.addScaledVector(d,ca.y),p.addScaledVector(h,ca.z),p)}static getInterpolatedAttribute(e,i,r,l,c,d){return yh.setScalar(0),Sh.setScalar(0),Mh.setScalar(0),yh.fromBufferAttribute(e,i),Sh.fromBufferAttribute(e,r),Mh.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(yh,c.x),d.addScaledVector(Sh,c.y),d.addScaledVector(Mh,c.z),d}static isFrontFacing(e,i,r,l){return Ei.subVectors(r,i),la.subVectors(e,i),Ei.cross(la).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),la.subVectors(this.a,this.b),Ei.cross(la).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ti.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Ti.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let d,h;_s.subVectors(l,r),vs.subVectors(c,r),_h.subVectors(e,r);const p=_s.dot(_h),m=vs.dot(_h);if(p<=0&&m<=0)return i.copy(r);vh.subVectors(e,l);const g=_s.dot(vh),v=vs.dot(vh);if(g>=0&&v<=g)return i.copy(l);const y=p*v-g*m;if(y<=0&&p>=0&&g<=0)return d=p/(p-g),i.copy(r).addScaledVector(_s,d);xh.subVectors(e,c);const M=_s.dot(xh),E=vs.dot(xh);if(E>=0&&M<=E)return i.copy(c);const A=M*m-p*E;if(A<=0&&m>=0&&E<=0)return h=m/(m-E),i.copy(r).addScaledVector(vs,h);const S=g*E-M*v;if(S<=0&&v-g>=0&&M-E>=0)return J_.subVectors(c,l),h=(v-g)/(v-g+(M-E)),i.copy(l).addScaledVector(J_,h);const _=1/(S+A+y);return d=A*_,h=y*_,i.copy(r).addScaledVector(_s,d).addScaledVector(vs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const av={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wa={h:0,s:0,l:0},fc={h:0,s:0,l:0};function Eh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Me{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Te.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=Te.workingColorSpace){return this.r=e,this.g=i,this.b=r,Te.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=Te.workingColorSpace){if(e=OS(e,1),i=Xn(i,0,1),r=Xn(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,d=2*r-c;this.r=Eh(d,c,e+1/3),this.g=Eh(d,c,e),this.b=Eh(d,c,e-1/3)}return Te.toWorkingColorSpace(this,l),this}setStyle(e,i=pi){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=pi){const r=av[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pi){return Te.fromWorkingColorSpace(wn.copy(this),e),Math.round(Xn(wn.r*255,0,255))*65536+Math.round(Xn(wn.g*255,0,255))*256+Math.round(Xn(wn.b*255,0,255))}getHexString(e=pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Te.workingColorSpace){Te.fromWorkingColorSpace(wn.copy(this),i);const r=wn.r,l=wn.g,c=wn.b,d=Math.max(r,l,c),h=Math.min(r,l,c);let p,m;const g=(h+d)/2;if(h===d)p=0,m=0;else{const v=d-h;switch(m=g<=.5?v/(d+h):v/(2-d-h),d){case r:p=(l-c)/v+(l<c?6:0);break;case l:p=(c-r)/v+2;break;case c:p=(r-l)/v+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,i=Te.workingColorSpace){return Te.fromWorkingColorSpace(wn.copy(this),i),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=pi){Te.fromWorkingColorSpace(wn.copy(this),e);const i=wn.r,r=wn.g,l=wn.b;return e!==pi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(Wa),this.setHSL(Wa.h+e,Wa.s+i,Wa.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(Wa),e.getHSL(fc);const r=sh(Wa.h,fc.h,i),l=sh(Wa.s,fc.s,i),c=sh(Wa.l,fc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Me;Me.NAMES=av;let QS=0;class zs extends Os{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:QS++}),this.uuid=Xo(),this.name="",this.blending=Ts,this.side=Ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Gh,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(r.blending=this.blending),this.side!==Ka&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Hh&&(r.blendSrc=this.blendSrc),this.blendDst!==Gh&&(r.blendDst=this.blendDst),this.blendEquation!==Tr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==z_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(r.textures=c),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rv extends zs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ln=new J,hc=new Ce;class Pi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=P_,this.updateRanges=[],this.gpuType=ha,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)hc.fromBufferAttribute(this,i),hc.applyMatrix3(e),this.setXY(i,hc.x,hc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix3(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix4(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyNormalMatrix(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.transformDirection(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Uo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Vn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Uo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Uo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Uo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Uo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Vn(i,this.array),r=Vn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Vn(i,this.array),r=Vn(r,this.array),l=Vn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=Vn(i,this.array),r=Vn(r,this.array),l=Vn(l,this.array),c=Vn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==P_&&(e.usage=this.usage),e}}class sv extends Pi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class ov extends Pi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ri extends Pi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let JS=0;const di=new Qe,Th=new Nn,xs=new J,ei=new qo,zo=new qo,gn=new J;class Ii extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($0(e)?ov:sv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new le().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,i,r){return di.makeTranslation(e,i,r),this.applyMatrix4(di),this}scale(e,i,r){return di.makeScale(e,i,r),this.applyMatrix4(di),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Ri(r,3))}else{for(let r=0,l=i.count;r<l;r++){const c=e[r];i.setXYZ(r,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ei.setFromBufferAttribute(c),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const r=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];zo.setFromBufferAttribute(h),this.morphTargetsRelative?(gn.addVectors(ei.min,zo.min),ei.expandByPoint(gn),gn.addVectors(ei.max,zo.max),ei.expandByPoint(gn)):(ei.expandByPoint(zo.min),ei.expandByPoint(zo.max))}ei.getCenter(r);let l=0;for(let c=0,d=e.count;c<d;c++)gn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(gn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)gn.fromBufferAttribute(h,m),p&&(xs.fromBufferAttribute(e,m),gn.add(xs)),l=Math.max(l,r.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pi(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let Y=0;Y<r.count;Y++)h[Y]=new J,p[Y]=new J;const m=new J,g=new J,v=new J,y=new Ce,M=new Ce,E=new Ce,A=new J,S=new J;function _(Y,U,C){m.fromBufferAttribute(r,Y),g.fromBufferAttribute(r,U),v.fromBufferAttribute(r,C),y.fromBufferAttribute(c,Y),M.fromBufferAttribute(c,U),E.fromBufferAttribute(c,C),g.sub(m),v.sub(m),M.sub(y),E.sub(y);const G=1/(M.x*E.y-E.x*M.y);isFinite(G)&&(A.copy(g).multiplyScalar(E.y).addScaledVector(v,-M.y).multiplyScalar(G),S.copy(v).multiplyScalar(M.x).addScaledVector(g,-E.x).multiplyScalar(G),h[Y].add(A),h[U].add(A),h[C].add(A),p[Y].add(S),p[U].add(S),p[C].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let Y=0,U=L.length;Y<U;++Y){const C=L[Y],G=C.start,ct=C.count;for(let ot=G,gt=G+ct;ot<gt;ot+=3)_(e.getX(ot+0),e.getX(ot+1),e.getX(ot+2))}const D=new J,w=new J,K=new J,I=new J;function z(Y){K.fromBufferAttribute(l,Y),I.copy(K);const U=h[Y];D.copy(U),D.sub(K.multiplyScalar(K.dot(U))).normalize(),w.crossVectors(I,U);const G=w.dot(p[Y])<0?-1:1;d.setXYZW(Y,D.x,D.y,D.z,G)}for(let Y=0,U=L.length;Y<U;++Y){const C=L[Y],G=C.start,ct=C.count;for(let ot=G,gt=G+ct;ot<gt;ot+=3)z(e.getX(ot+0)),z(e.getX(ot+1)),z(e.getX(ot+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Pi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const l=new J,c=new J,d=new J,h=new J,p=new J,m=new J,g=new J,v=new J;if(e)for(let y=0,M=e.count;y<M;y+=3){const E=e.getX(y+0),A=e.getX(y+1),S=e.getX(y+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,S),g.subVectors(d,c),v.subVectors(l,c),g.cross(v),h.fromBufferAttribute(r,E),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,S),h.add(g),p.add(g),m.add(g),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(A,p.x,p.y,p.z),r.setXYZ(S,m.x,m.y,m.z)}else for(let y=0,M=i.count;y<M;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),g.subVectors(d,c),v.subVectors(l,c),g.cross(v),r.setXYZ(y+0,g.x,g.y,g.z),r.setXYZ(y+1,g.x,g.y,g.z),r.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)gn.fromBufferAttribute(e,i),gn.normalize(),e.setXYZ(i,gn.x,gn.y,gn.z)}toNonIndexed(){function e(h,p){const m=h.array,g=h.itemSize,v=h.normalized,y=new m.constructor(p.length*g);let M=0,E=0;for(let A=0,S=p.length;A<S;A++){h.isInterleavedBufferAttribute?M=p[A]*h.data.stride+h.offset:M=p[A]*g;for(let _=0;_<g;_++)y[E++]=m[M++]}return new Pi(y,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ii,r=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=e(p,r);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,v=m.length;g<v;g++){const y=m[g],M=e(y,r);p.push(M)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let v=0,y=m.length;v<y;v++){const M=m[v];g.push(M.toJSON(e.data))}g.length>0&&(l[p]=g,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const l=e.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=e.morphAttributes;for(const m in c){const g=[],v=c[m];for(let y=0,M=v.length;y<M;y++)g.push(v[y].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,g=d.length;m<g;m++){const v=d[m];this.addGroup(v.start,v.count,v.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $_=new Qe,vr=new nv,dc=new Vc,t0=new J,pc=new J,mc=new J,gc=new J,bh=new J,_c=new J,e0=new J,vc=new J;class zi extends Nn{constructor(e=new Ii,i=new rv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){_c.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],v=c[p];g!==0&&(bh.fromBufferAttribute(v,e),d?_c.addScaledVector(bh,g):_c.addScaledVector(bh.sub(i),g))}i.add(_c)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),dc.copy(r.boundingSphere),dc.applyMatrix4(c),vr.copy(e.ray).recast(e.near),!(dc.containsPoint(vr.origin)===!1&&(vr.intersectSphere(dc,t0)===null||vr.origin.distanceToSquared(t0)>(e.far-e.near)**2))&&($_.copy(c).invert(),vr.copy(e.ray).applyMatrix4($_),!(r.boundingBox!==null&&vr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,vr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,y=c.groups,M=c.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,A=y.length;E<A;E++){const S=y[E],_=d[S.materialIndex],L=Math.max(S.start,M.start),D=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let w=L,K=D;w<K;w+=3){const I=h.getX(w),z=h.getX(w+1),Y=h.getX(w+2);l=xc(this,_,e,r,m,g,v,I,z,Y),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(h.count,M.start+M.count);for(let S=E,_=A;S<_;S+=3){const L=h.getX(S),D=h.getX(S+1),w=h.getX(S+2);l=xc(this,d,e,r,m,g,v,L,D,w),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let E=0,A=y.length;E<A;E++){const S=y[E],_=d[S.materialIndex],L=Math.max(S.start,M.start),D=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let w=L,K=D;w<K;w+=3){const I=w,z=w+1,Y=w+2;l=xc(this,_,e,r,m,g,v,I,z,Y),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(p.count,M.start+M.count);for(let S=E,_=A;S<_;S+=3){const L=S,D=S+1,w=S+2;l=xc(this,d,e,r,m,g,v,L,D,w),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function $S(o,e,i,r,l,c,d,h){let p;if(e.side===Wn?p=r.intersectTriangle(d,c,l,!0,h):p=r.intersectTriangle(l,c,d,e.side===Ka,h),p===null)return null;vc.copy(h),vc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(vc);return m<i.near||m>i.far?null:{distance:m,point:vc.clone(),object:o}}function xc(o,e,i,r,l,c,d,h,p,m){o.getVertexPosition(h,pc),o.getVertexPosition(p,mc),o.getVertexPosition(m,gc);const g=$S(o,e,i,r,pc,mc,gc,e0);if(g){const v=new J;Ti.getBarycoord(e0,pc,mc,gc,v),l&&(g.uv=Ti.getInterpolatedAttribute(l,h,p,m,v,new Ce)),c&&(g.uv1=Ti.getInterpolatedAttribute(c,h,p,m,v,new Ce)),d&&(g.normal=Ti.getInterpolatedAttribute(d,h,p,m,v,new J),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const y={a:h,b:p,c:m,normal:new J,materialIndex:0};Ti.getNormal(pc,mc,gc,y.normal),g.face=y,g.barycoord=v}return g}class jo extends Ii{constructor(e=1,i=1,r=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],g=[],v=[];let y=0,M=0;E("z","y","x",-1,-1,r,i,e,d,c,0),E("z","y","x",1,-1,r,i,-e,d,c,1),E("x","z","y",1,1,e,r,i,l,d,2),E("x","z","y",1,-1,e,r,-i,l,d,3),E("x","y","z",1,-1,e,i,r,l,c,4),E("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new Ri(m,3)),this.setAttribute("normal",new Ri(g,3)),this.setAttribute("uv",new Ri(v,2));function E(A,S,_,L,D,w,K,I,z,Y,U){const C=w/z,G=K/Y,ct=w/2,ot=K/2,gt=I/2,_t=z+1,P=Y+1;let Q=0,Z=0;const St=new J;for(let Tt=0;Tt<P;Tt++){const O=Tt*G-ot;for(let it=0;it<_t;it++){const yt=it*C-ct;St[A]=yt*L,St[S]=O*D,St[_]=gt,m.push(St.x,St.y,St.z),St[A]=0,St[S]=0,St[_]=I>0?1:-1,g.push(St.x,St.y,St.z),v.push(it/z),v.push(1-Tt/Y),Q+=1}}for(let Tt=0;Tt<Y;Tt++)for(let O=0;O<z;O++){const it=y+O+_t*Tt,yt=y+O+_t*(Tt+1),j=y+(O+1)+_t*(Tt+1),ut=y+(O+1)+_t*Tt;p.push(it,yt,ut),p.push(yt,j,ut),Z+=6}h.addGroup(M,Z,U),M+=Z,y+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ls(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Ln(o){const e={};for(let i=0;i<o.length;i++){const r=Ls(o[i]);for(const l in r)e[l]=r[l]}return e}function tM(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function lv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Te.workingColorSpace}const eM={clone:Ls,merge:Ln};var nM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qa extends zs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nM,this.fragmentShader=iM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=tM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class cv extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=da}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qa=new J,n0=new Ce,i0=new Ce;class ni extends cv{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=bd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bd*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){qa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qa.x,qa.y).multiplyScalar(-e/qa.z),qa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(qa.x,qa.y).multiplyScalar(-e/qa.z)}getViewSize(e,i){return this.getViewBounds(e,n0,i0),i.subVectors(i0,n0)}setViewOffset(e,i,r,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(rh*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,i-=d.offsetY*r/m,l*=d.width/p,r*=d.height/m}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ys=-90,Ss=1;class aM extends Nn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ni(ys,Ss,e,i);l.layers=this.layers,this.add(l);const c=new ni(ys,Ss,e,i);c.layers=this.layers,this.add(c);const d=new ni(ys,Ss,e,i);d.layers=this.layers,this.add(d);const h=new ni(ys,Ss,e,i);h.layers=this.layers,this.add(h);const p=new ni(ys,Ss,e,i);p.layers=this.layers,this.add(p);const m=new ni(ys,Ss,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,d,h,p]=i;for(const m of i)this.remove(m);if(e===da)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Pc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,g]=this.children,v=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,d),e.setRenderTarget(r,2,l),e.render(i,h),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,m),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,l),e.render(i,g),e.setRenderTarget(v,y,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class uv extends qn{constructor(e,i,r,l,c,d,h,p,m,g){e=e!==void 0?e:[],i=i!==void 0?i:Cs,super(e,i,r,l,c,d,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rM extends wr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new uv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Oi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new jo(5,5,5),c=new Qa({name:"CubemapFromEquirect",uniforms:Ls(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wn,blending:Ya});c.uniforms.tEquirect.value=i;const d=new zi(l,c),h=i.minFilter;return i.minFilter===Rr&&(i.minFilter=Oi),new aM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i,r,l){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(c)}}const Ah=new J,sM=new J,oM=new le;class Mr{constructor(e=new J(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Ah.subVectors(r,i).cross(sM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Ah),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||oM.getNormalMatrix(e),l=this.coplanarPoint(Ah).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xr=new Vc,yc=new J;class Pd{constructor(e=new Mr,i=new Mr,r=new Mr,l=new Mr,c=new Mr,d=new Mr){this.planes=[e,i,r,l,c,d]}set(e,i,r,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=da){const r=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],p=l[3],m=l[4],g=l[5],v=l[6],y=l[7],M=l[8],E=l[9],A=l[10],S=l[11],_=l[12],L=l[13],D=l[14],w=l[15];if(r[0].setComponents(p-c,y-m,S-M,w-_).normalize(),r[1].setComponents(p+c,y+m,S+M,w+_).normalize(),r[2].setComponents(p+d,y+g,S+E,w+L).normalize(),r[3].setComponents(p-d,y-g,S-E,w-L).normalize(),r[4].setComponents(p-h,y-v,S-A,w-D).normalize(),i===da)r[5].setComponents(p+h,y+v,S+A,w+D).normalize();else if(i===Pc)r[5].setComponents(h,v,A,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(yc.x=l.normal.x>0?e.max.x:e.min.x,yc.y=l.normal.y>0?e.max.y:e.min.y,yc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fv(){let o=null,e=!1,i=null,r=null;function l(c,d){i(c,d),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function lM(o){const e=new WeakMap;function i(h,p){const m=h.array,g=h.usage,v=m.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,m,g),h.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:v}}function r(h,p,m){const g=p.array,v=p.updateRanges;if(o.bindBuffer(m,h),v.length===0)o.bufferSubData(m,0,g);else{v.sort((M,E)=>M.start-E.start);let y=0;for(let M=1;M<v.length;M++){const E=v[y],A=v[M];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++y,v[y]=A)}v.length=y+1;for(let M=0,E=v.length;M<E;M++){const A=v[M];o.bufferSubData(m,A.start*g.BYTES_PER_ELEMENT,g,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}class kc extends Ii{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,d=i/2,h=Math.floor(r),p=Math.floor(l),m=h+1,g=p+1,v=e/h,y=i/p,M=[],E=[],A=[],S=[];for(let _=0;_<g;_++){const L=_*y-d;for(let D=0;D<m;D++){const w=D*v-c;E.push(w,-L,0),A.push(0,0,1),S.push(D/h),S.push(1-_/p)}}for(let _=0;_<p;_++)for(let L=0;L<h;L++){const D=L+m*_,w=L+m*(_+1),K=L+1+m*(_+1),I=L+1+m*_;M.push(D,w,I),M.push(w,K,I)}this.setIndex(M),this.setAttribute("position",new Ri(E,3)),this.setAttribute("normal",new Ri(A,3)),this.setAttribute("uv",new Ri(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.width,e.height,e.widthSegments,e.heightSegments)}}var cM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uM=`#ifdef USE_ALPHAHASH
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
#endif`,fM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mM=`#ifdef USE_AOMAP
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
#endif`,gM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_M=`#ifdef USE_BATCHING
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
#endif`,vM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,SM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,MM=`#ifdef USE_IRIDESCENCE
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
#endif`,EM=`#ifdef USE_BUMPMAP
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
#endif`,TM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,AM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,RM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,DM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,UM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,LM=`#define PI 3.141592653589793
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
} // validated`,NM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,OM=`vec3 transformedNormal = objectNormal;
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
#endif`,zM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,PM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,IM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,FM="gl_FragColor = linearToOutputTexel( gl_FragColor );",HM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GM=`#ifdef USE_ENVMAP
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
#endif`,VM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kM=`#ifdef USE_ENVMAP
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
#endif`,XM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WM=`#ifdef USE_ENVMAP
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
#endif`,qM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ZM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KM=`#ifdef USE_GRADIENTMAP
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
}`,QM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tE=`uniform bool receiveShadow;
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
#endif`,eE=`#ifdef USE_ENVMAP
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
#endif`,nE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,aE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sE=`PhysicalMaterial material;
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
#endif`,oE=`struct PhysicalMaterial {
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
}`,lE=`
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
#endif`,cE=`#if defined( RE_IndirectDiffuse )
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
#endif`,uE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_E=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vE=`#if defined( USE_POINTS_UV )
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
#endif`,xE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ME=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,EE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TE=`#ifdef USE_MORPHTARGETS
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
#endif`,bE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,RE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,UE=`#ifdef USE_NORMALMAP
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
#endif`,LE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,FE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,GE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jE=`float getShadowMask() {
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
}`,YE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZE=`#ifdef USE_SKINNING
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
#endif`,KE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QE=`#ifdef USE_SKINNING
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
#endif`,JE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$E=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nT=`#ifdef USE_TRANSMISSION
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
#endif`,iT=`#ifdef USE_TRANSMISSION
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
#endif`,aT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cT=`uniform sampler2D t2D;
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
}`,uT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pT=`#include <common>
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
}`,mT=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gT=`#define DISTANCE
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
}`,_T=`#define DISTANCE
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
}`,vT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yT=`uniform float scale;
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
}`,ST=`uniform vec3 diffuse;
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
}`,MT=`#include <common>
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
}`,ET=`uniform vec3 diffuse;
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
}`,TT=`#define LAMBERT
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
}`,bT=`#define LAMBERT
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
}`,AT=`#define MATCAP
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
}`,RT=`#define MATCAP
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
}`,CT=`#define NORMAL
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
}`,wT=`#define NORMAL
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
}`,DT=`#define PHONG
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
}`,UT=`#define PHONG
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
}`,LT=`#define STANDARD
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
}`,NT=`#define STANDARD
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
}`,OT=`#define TOON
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
}`,zT=`#define TOON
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
}`,PT=`uniform float size;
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
}`,BT=`uniform vec3 diffuse;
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
}`,IT=`#include <common>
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
}`,FT=`uniform vec3 color;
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
}`,HT=`uniform float rotation;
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
}`,GT=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:cM,alphahash_pars_fragment:uM,alphamap_fragment:fM,alphamap_pars_fragment:hM,alphatest_fragment:dM,alphatest_pars_fragment:pM,aomap_fragment:mM,aomap_pars_fragment:gM,batching_pars_vertex:_M,batching_vertex:vM,begin_vertex:xM,beginnormal_vertex:yM,bsdfs:SM,iridescence_fragment:MM,bumpmap_pars_fragment:EM,clipping_planes_fragment:TM,clipping_planes_pars_fragment:bM,clipping_planes_pars_vertex:AM,clipping_planes_vertex:RM,color_fragment:CM,color_pars_fragment:wM,color_pars_vertex:DM,color_vertex:UM,common:LM,cube_uv_reflection_fragment:NM,defaultnormal_vertex:OM,displacementmap_pars_vertex:zM,displacementmap_vertex:PM,emissivemap_fragment:BM,emissivemap_pars_fragment:IM,colorspace_fragment:FM,colorspace_pars_fragment:HM,envmap_fragment:GM,envmap_common_pars_fragment:VM,envmap_pars_fragment:kM,envmap_pars_vertex:XM,envmap_physical_pars_fragment:eE,envmap_vertex:WM,fog_vertex:qM,fog_pars_vertex:jM,fog_fragment:YM,fog_pars_fragment:ZM,gradientmap_pars_fragment:KM,lightmap_pars_fragment:QM,lights_lambert_fragment:JM,lights_lambert_pars_fragment:$M,lights_pars_begin:tE,lights_toon_fragment:nE,lights_toon_pars_fragment:iE,lights_phong_fragment:aE,lights_phong_pars_fragment:rE,lights_physical_fragment:sE,lights_physical_pars_fragment:oE,lights_fragment_begin:lE,lights_fragment_maps:cE,lights_fragment_end:uE,logdepthbuf_fragment:fE,logdepthbuf_pars_fragment:hE,logdepthbuf_pars_vertex:dE,logdepthbuf_vertex:pE,map_fragment:mE,map_pars_fragment:gE,map_particle_fragment:_E,map_particle_pars_fragment:vE,metalnessmap_fragment:xE,metalnessmap_pars_fragment:yE,morphinstance_vertex:SE,morphcolor_vertex:ME,morphnormal_vertex:EE,morphtarget_pars_vertex:TE,morphtarget_vertex:bE,normal_fragment_begin:AE,normal_fragment_maps:RE,normal_pars_fragment:CE,normal_pars_vertex:wE,normal_vertex:DE,normalmap_pars_fragment:UE,clearcoat_normal_fragment_begin:LE,clearcoat_normal_fragment_maps:NE,clearcoat_pars_fragment:OE,iridescence_pars_fragment:zE,opaque_fragment:PE,packing:BE,premultiplied_alpha_fragment:IE,project_vertex:FE,dithering_fragment:HE,dithering_pars_fragment:GE,roughnessmap_fragment:VE,roughnessmap_pars_fragment:kE,shadowmap_pars_fragment:XE,shadowmap_pars_vertex:WE,shadowmap_vertex:qE,shadowmask_pars_fragment:jE,skinbase_vertex:YE,skinning_pars_vertex:ZE,skinning_vertex:KE,skinnormal_vertex:QE,specularmap_fragment:JE,specularmap_pars_fragment:$E,tonemapping_fragment:tT,tonemapping_pars_fragment:eT,transmission_fragment:nT,transmission_pars_fragment:iT,uv_pars_fragment:aT,uv_pars_vertex:rT,uv_vertex:sT,worldpos_vertex:oT,background_vert:lT,background_frag:cT,backgroundCube_vert:uT,backgroundCube_frag:fT,cube_vert:hT,cube_frag:dT,depth_vert:pT,depth_frag:mT,distanceRGBA_vert:gT,distanceRGBA_frag:_T,equirect_vert:vT,equirect_frag:xT,linedashed_vert:yT,linedashed_frag:ST,meshbasic_vert:MT,meshbasic_frag:ET,meshlambert_vert:TT,meshlambert_frag:bT,meshmatcap_vert:AT,meshmatcap_frag:RT,meshnormal_vert:CT,meshnormal_frag:wT,meshphong_vert:DT,meshphong_frag:UT,meshphysical_vert:LT,meshphysical_frag:NT,meshtoon_vert:OT,meshtoon_frag:zT,points_vert:PT,points_frag:BT,shadow_vert:IT,shadow_frag:FT,sprite_vert:HT,sprite_frag:GT},Nt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ni={basic:{uniforms:Ln([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Ln([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Me(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Ln([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Ln([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Ln([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Me(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Ln([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Ln([Nt.points,Nt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Ln([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Ln([Nt.common,Nt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Ln([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Ln([Nt.sprite,Nt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Ln([Nt.common,Nt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Ln([Nt.lights,Nt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ni.physical={uniforms:Ln([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Sc={r:0,b:0,g:0},yr=new Bi,VT=new Qe;function kT(o,e,i,r,l,c,d){const h=new Me(0);let p=c===!0?0:1,m,g,v=null,y=0,M=null;function E(L){let D=L.isScene===!0?L.background:null;return D&&D.isTexture&&(D=(L.backgroundBlurriness>0?i:e).get(D)),D}function A(L){let D=!1;const w=E(L);w===null?_(h,p):w&&w.isColor&&(_(w,1),D=!0);const K=o.xr.getEnvironmentBlendMode();K==="additive"?r.buffers.color.setClear(0,0,0,1,d):K==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,D){const w=E(D);w&&(w.isCubeTexture||w.mapping===Hc)?(g===void 0&&(g=new zi(new jo(1,1,1),new Qa({name:"BackgroundCubeMaterial",uniforms:Ls(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(K,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),yr.copy(D.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),g.material.uniforms.envMap.value=w,g.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(VT.makeRotationFromEuler(yr)),g.material.toneMapped=Te.getTransfer(w.colorSpace)!==ke,(v!==w||y!==w.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,v=w,y=w.version,M=o.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new zi(new kc(2,2),new Qa({name:"BackgroundMaterial",uniforms:Ls(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Te.getTransfer(w.colorSpace)!==ke,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(v!==w||y!==w.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,v=w,y=w.version,M=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function _(L,D){L.getRGB(Sc,lv(o)),r.buffers.color.setClear(Sc.r,Sc.g,Sc.b,D,d)}return{getClearColor:function(){return h},setClearColor:function(L,D=1){h.set(L),p=D,_(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,_(h,p)},render:A,addToRenderList:S}}function XT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=y(null);let c=l,d=!1;function h(C,G,ct,ot,gt){let _t=!1;const P=v(ot,ct,G);c!==P&&(c=P,m(c.object)),_t=M(C,ot,ct,gt),_t&&E(C,ot,ct,gt),gt!==null&&e.update(gt,o.ELEMENT_ARRAY_BUFFER),(_t||d)&&(d=!1,w(C,G,ct,ot),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(gt).buffer))}function p(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function g(C){return o.deleteVertexArray(C)}function v(C,G,ct){const ot=ct.wireframe===!0;let gt=r[C.id];gt===void 0&&(gt={},r[C.id]=gt);let _t=gt[G.id];_t===void 0&&(_t={},gt[G.id]=_t);let P=_t[ot];return P===void 0&&(P=y(p()),_t[ot]=P),P}function y(C){const G=[],ct=[],ot=[];for(let gt=0;gt<i;gt++)G[gt]=0,ct[gt]=0,ot[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:ct,attributeDivisors:ot,object:C,attributes:{},index:null}}function M(C,G,ct,ot){const gt=c.attributes,_t=G.attributes;let P=0;const Q=ct.getAttributes();for(const Z in Q)if(Q[Z].location>=0){const Tt=gt[Z];let O=_t[Z];if(O===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),Tt===void 0||Tt.attribute!==O||O&&Tt.data!==O.data)return!0;P++}return c.attributesNum!==P||c.index!==ot}function E(C,G,ct,ot){const gt={},_t=G.attributes;let P=0;const Q=ct.getAttributes();for(const Z in Q)if(Q[Z].location>=0){let Tt=_t[Z];Tt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(Tt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(Tt=C.instanceColor));const O={};O.attribute=Tt,Tt&&Tt.data&&(O.data=Tt.data),gt[Z]=O,P++}c.attributes=gt,c.attributesNum=P,c.index=ot}function A(){const C=c.newAttributes;for(let G=0,ct=C.length;G<ct;G++)C[G]=0}function S(C){_(C,0)}function _(C,G){const ct=c.newAttributes,ot=c.enabledAttributes,gt=c.attributeDivisors;ct[C]=1,ot[C]===0&&(o.enableVertexAttribArray(C),ot[C]=1),gt[C]!==G&&(o.vertexAttribDivisor(C,G),gt[C]=G)}function L(){const C=c.newAttributes,G=c.enabledAttributes;for(let ct=0,ot=G.length;ct<ot;ct++)G[ct]!==C[ct]&&(o.disableVertexAttribArray(ct),G[ct]=0)}function D(C,G,ct,ot,gt,_t,P){P===!0?o.vertexAttribIPointer(C,G,ct,gt,_t):o.vertexAttribPointer(C,G,ct,ot,gt,_t)}function w(C,G,ct,ot){A();const gt=ot.attributes,_t=ct.getAttributes(),P=G.defaultAttributeValues;for(const Q in _t){const Z=_t[Q];if(Z.location>=0){let St=gt[Q];if(St===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),St!==void 0){const Tt=St.normalized,O=St.itemSize,it=e.get(St);if(it===void 0)continue;const yt=it.buffer,j=it.type,ut=it.bytesPerElement,Et=j===o.INT||j===o.UNSIGNED_INT||St.gpuType===Dd;if(St.isInterleavedBufferAttribute){const xt=St.data,Ht=xt.stride,Ft=St.offset;if(xt.isInstancedInterleavedBuffer){for(let ie=0;ie<Z.locationSize;ie++)_(Z.location+ie,xt.meshPerAttribute);C.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ie=0;ie<Z.locationSize;ie++)S(Z.location+ie);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let ie=0;ie<Z.locationSize;ie++)D(Z.location+ie,O/Z.locationSize,j,Tt,Ht*ut,(Ft+O/Z.locationSize*ie)*ut,Et)}else{if(St.isInstancedBufferAttribute){for(let xt=0;xt<Z.locationSize;xt++)_(Z.location+xt,St.meshPerAttribute);C.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let xt=0;xt<Z.locationSize;xt++)S(Z.location+xt);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let xt=0;xt<Z.locationSize;xt++)D(Z.location+xt,O/Z.locationSize,j,Tt,O*ut,O/Z.locationSize*xt*ut,Et)}}else if(P!==void 0){const Tt=P[Q];if(Tt!==void 0)switch(Tt.length){case 2:o.vertexAttrib2fv(Z.location,Tt);break;case 3:o.vertexAttrib3fv(Z.location,Tt);break;case 4:o.vertexAttrib4fv(Z.location,Tt);break;default:o.vertexAttrib1fv(Z.location,Tt)}}}}L()}function K(){Y();for(const C in r){const G=r[C];for(const ct in G){const ot=G[ct];for(const gt in ot)g(ot[gt].object),delete ot[gt];delete G[ct]}delete r[C]}}function I(C){if(r[C.id]===void 0)return;const G=r[C.id];for(const ct in G){const ot=G[ct];for(const gt in ot)g(ot[gt].object),delete ot[gt];delete G[ct]}delete r[C.id]}function z(C){for(const G in r){const ct=r[G];if(ct[C.id]===void 0)continue;const ot=ct[C.id];for(const gt in ot)g(ot[gt].object),delete ot[gt];delete ct[C.id]}}function Y(){U(),d=!0,c!==l&&(c=l,m(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:U,dispose:K,releaseStatesOfGeometry:I,releaseStatesOfProgram:z,initAttributes:A,enableAttribute:S,disableUnusedAttributes:L}}function WT(o,e,i){let r;function l(m){r=m}function c(m,g){o.drawArrays(r,m,g),i.update(g,r,1)}function d(m,g,v){v!==0&&(o.drawArraysInstanced(r,m,g,v),i.update(g,r,v))}function h(m,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,g,0,v);let M=0;for(let E=0;E<v;E++)M+=g[E];i.update(M,r,1)}function p(m,g,v,y){if(v===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<m.length;E++)d(m[E],g[E],y[E]);else{M.multiDrawArraysInstancedWEBGL(r,m,0,g,0,y,0,v);let E=0;for(let A=0;A<v;A++)E+=g[A]*y[A];i.update(E,r,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function qT(o,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(z){return!(z!==bi&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const Y=z===ko&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==ma&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ha&&!Y)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),D=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),K=E>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:L,maxVaryings:D,maxFragmentUniforms:w,vertexTextures:K,maxSamples:I}}function jT(o){const e=this;let i=null,r=0,l=!1,c=!1;const d=new Mr,h=new le,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){const M=v.length!==0||y||r!==0||l;return l=y,r=v.length,M},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,y){i=g(v,y,0)},this.setState=function(v,y,M){const E=v.clippingPlanes,A=v.clipIntersection,S=v.clipShadows,_=o.get(v);if(!l||E===null||E.length===0||c&&!S)c?g(null):m();else{const L=c?0:r,D=L*4;let w=_.clippingState||null;p.value=w,w=g(E,y,D,M);for(let K=0;K!==D;++K)w[K]=i[K];_.clippingState=w,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=L}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(v,y,M,E){const A=v!==null?v.length:0;let S=null;if(A!==0){if(S=p.value,E!==!0||S===null){const _=M+A*4,L=y.matrixWorldInverse;h.getNormalMatrix(L),(S===null||S.length<_)&&(S=new Float32Array(_));for(let D=0,w=M;D!==A;++D,w+=4)d.copy(v[D]).applyMatrix4(L,h),d.normal.toArray(S,w),S[w+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}function YT(o){let e=new WeakMap;function i(d,h){return h===Zh?d.mapping=Cs:h===Kh&&(d.mapping=ws),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===Zh||h===Kh)if(e.has(d)){const p=e.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new rM(p.height);return m.fromEquirectangularTexture(o,d),e.set(d,m),d.addEventListener("dispose",l),i(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}class ZT extends cv{constructor(e=-1,i=1,r=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,d=r+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Es=4,a0=[.125,.215,.35,.446,.526,.582],br=20,Rh=new ZT,r0=new Me;let Ch=null,wh=0,Dh=0,Uh=!1;const Er=(1+Math.sqrt(5))/2,Ms=1/Er,s0=[new J(-Er,Ms,0),new J(Er,Ms,0),new J(-Ms,0,Er),new J(Ms,0,Er),new J(0,Er,-Ms),new J(0,Er,Ms),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class o0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100){Ch=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ch,wh,Dh),this._renderer.xr.enabled=Uh,e.scissorTest=!1,Mc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Cs||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ch=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:ko,format:bi,colorSpace:Ns,depthBuffer:!1},l=l0(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=l0(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KT(c)),this._blurMaterial=QT(c,e,i)}return l}_compileMaterial(e){const i=new zi(this._lodPlanes[0],e);this._renderer.compile(i,Rh)}_sceneToCubeUV(e,i,r,l){const h=new ni(90,1,i,r),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,y=g.toneMapping;g.getClearColor(r0),g.toneMapping=Za,g.autoClear=!1;const M=new rv({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),E=new zi(new jo,M);let A=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,A=!0):(M.color.copy(r0),A=!0);for(let _=0;_<6;_++){const L=_%3;L===0?(h.up.set(0,p[_],0),h.lookAt(m[_],0,0)):L===1?(h.up.set(0,0,p[_]),h.lookAt(0,m[_],0)):(h.up.set(0,p[_],0),h.lookAt(0,0,m[_]));const D=this._cubeSize;Mc(l,L*D,_>2?D:0,D,D),g.setRenderTarget(l),A&&g.render(E,h),g.render(e,h)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=y,g.autoClear=v,e.background=S}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===Cs||e.mapping===ws;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=c0());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new zi(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;Mc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(d,Rh)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=s0[(l-c-1)%s0.length];this._blur(e,c-1,c,d,h)}i.autoClear=r}_blur(e,i,r,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,r,l,"latitudinal",c),this._halfBlur(d,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,d,h){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new zi(this._lodPlanes[l],m),y=m.uniforms,M=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*br-1),A=c/E,S=isFinite(c)?1+Math.floor(g*A):br;S>br&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${br}`);const _=[];let L=0;for(let z=0;z<br;++z){const Y=z/A,U=Math.exp(-Y*Y/2);_.push(U),z===0?L+=U:z<S&&(L+=2*U)}for(let z=0;z<_.length;z++)_[z]=_[z]/L;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=_,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:D}=this;y.dTheta.value=E,y.mipInt.value=D-r;const w=this._sizeLods[l],K=3*w*(l>D-Es?l-D+Es:0),I=4*(this._cubeSize-w);Mc(i,K,I,3*w,2*w),p.setRenderTarget(i),p.render(v,Rh)}}function KT(o){const e=[],i=[],r=[];let l=o;const c=o-Es+1+a0.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let p=1/h;d>o-Es?p=a0[d-o+Es-1]:d===0&&(p=0),r.push(p);const m=1/(h-2),g=-m,v=1+m,y=[g,g,v,g,v,v,g,g,v,v,g,v],M=6,E=6,A=3,S=2,_=1,L=new Float32Array(A*E*M),D=new Float32Array(S*E*M),w=new Float32Array(_*E*M);for(let I=0;I<M;I++){const z=I%3*2/3-1,Y=I>2?0:-1,U=[z,Y,0,z+2/3,Y,0,z+2/3,Y+1,0,z,Y,0,z+2/3,Y+1,0,z,Y+1,0];L.set(U,A*E*I),D.set(y,S*E*I);const C=[I,I,I,I,I,I];w.set(C,_*E*I)}const K=new Ii;K.setAttribute("position",new Pi(L,A)),K.setAttribute("uv",new Pi(D,S)),K.setAttribute("faceIndex",new Pi(w,_)),e.push(K),l>Es&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function l0(o,e,i){const r=new wr(o,e,i);return r.texture.mapping=Hc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Mc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function QT(o,e,i){const r=new Float32Array(br),l=new J(0,1,0);return new Qa({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function c0(){return new Qa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function u0(){return new Qa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function Bd(){return`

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
	`}function JT(o){let e=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const p=h.mapping,m=p===Zh||p===Kh,g=p===Cs||p===ws;if(m||g){let v=e.get(h);const y=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new o0(o)),v=m?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),v.texture;if(v!==void 0)return v.texture;{const M=h.image;return m&&M&&M.height>0||g&&M&&l(M)?(i===null&&(i=new o0(o)),v=m?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function l(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function $T(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Fo("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function tb(o,e,i,r){const l={},c=new WeakMap;function d(v){const y=v.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);for(const E in y.morphAttributes){const A=y.morphAttributes[E];for(let S=0,_=A.length;S<_;S++)e.remove(A[S])}y.removeEventListener("dispose",d),delete l[y.id];const M=c.get(y);M&&(e.remove(M),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(v,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function p(v){const y=v.attributes;for(const E in y)e.update(y[E],o.ARRAY_BUFFER);const M=v.morphAttributes;for(const E in M){const A=M[E];for(let S=0,_=A.length;S<_;S++)e.update(A[S],o.ARRAY_BUFFER)}}function m(v){const y=[],M=v.index,E=v.attributes.position;let A=0;if(M!==null){const L=M.array;A=M.version;for(let D=0,w=L.length;D<w;D+=3){const K=L[D+0],I=L[D+1],z=L[D+2];y.push(K,I,I,z,z,K)}}else if(E!==void 0){const L=E.array;A=E.version;for(let D=0,w=L.length/3-1;D<w;D+=3){const K=D+0,I=D+1,z=D+2;y.push(K,I,I,z,z,K)}}else return;const S=new($0(y)?ov:sv)(y,1);S.version=A;const _=c.get(v);_&&e.remove(_),c.set(v,S)}function g(v){const y=c.get(v);if(y){const M=v.index;M!==null&&y.version<M.version&&m(v)}else m(v);return c.get(v)}return{get:h,update:p,getWireframeAttribute:g}}function eb(o,e,i){let r;function l(y){r=y}let c,d;function h(y){c=y.type,d=y.bytesPerElement}function p(y,M){o.drawElements(r,M,c,y*d),i.update(M,r,1)}function m(y,M,E){E!==0&&(o.drawElementsInstanced(r,M,c,y*d,E),i.update(M,r,E))}function g(y,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,c,y,0,E);let S=0;for(let _=0;_<E;_++)S+=M[_];i.update(S,r,1)}function v(y,M,E,A){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<y.length;_++)m(y[_]/d,M[_],A[_]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,c,y,0,A,0,E);let _=0;for(let L=0;L<E;L++)_+=M[L]*A[L];i.update(_,r,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function nb(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function ib(o,e,i){const r=new WeakMap,l=new Xe;function c(d,h,p){const m=d.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let y=r.get(h);if(y===void 0||y.count!==v){let C=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",C)};var M=C;y!==void 0&&y.texture.dispose();const E=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let w=0;E===!0&&(w=1),A===!0&&(w=2),S===!0&&(w=3);let K=h.attributes.position.count*w,I=1;K>e.maxTextureSize&&(I=Math.ceil(K/e.maxTextureSize),K=e.maxTextureSize);const z=new Float32Array(K*I*4*v),Y=new ev(z,K,I,v);Y.type=ha,Y.needsUpdate=!0;const U=w*4;for(let G=0;G<v;G++){const ct=_[G],ot=L[G],gt=D[G],_t=K*I*4*G;for(let P=0;P<ct.count;P++){const Q=P*U;E===!0&&(l.fromBufferAttribute(ct,P),z[_t+Q+0]=l.x,z[_t+Q+1]=l.y,z[_t+Q+2]=l.z,z[_t+Q+3]=0),A===!0&&(l.fromBufferAttribute(ot,P),z[_t+Q+4]=l.x,z[_t+Q+5]=l.y,z[_t+Q+6]=l.z,z[_t+Q+7]=0),S===!0&&(l.fromBufferAttribute(gt,P),z[_t+Q+8]=l.x,z[_t+Q+9]=l.y,z[_t+Q+10]=l.z,z[_t+Q+11]=gt.itemSize===4?l.w:1)}}y={count:v,texture:Y,size:new Ce(K,I)},r.set(h,y),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let E=0;for(let S=0;S<m.length;S++)E+=m[S];const A=h.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",A),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:c}}function ab(o,e,i,r){let l=new WeakMap;function c(p){const m=r.render.frame,g=p.geometry,v=e.get(p,g);if(l.get(v)!==m&&(e.update(v),l.set(v,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return v}function d(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:d}}class hv extends qn{constructor(e,i,r,l,c,d,h,p,m,g=bs){if(g!==bs&&g!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===bs&&(r=Cr),r===void 0&&g===Us&&(r=Ds),super(null,l,c,d,h,p,g,r,m),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=h!==void 0?h:Ai,this.minFilter=p!==void 0?p:Ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const dv=new qn,f0=new hv(1,1),pv=new ev,mv=new kS,gv=new uv,h0=[],d0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function Ps(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let c=h0[l];if(c===void 0&&(c=new Float32Array(l),h0[l]=c),e!==0){r.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(c,h)}return c}function hn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function dn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Xc(o,e){let i=d0[e];i===void 0&&(i=new Int32Array(e),d0[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function rb(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function sb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2fv(this.addr,e),dn(i,e)}}function ob(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(hn(i,e))return;o.uniform3fv(this.addr,e),dn(i,e)}}function lb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4fv(this.addr,e),dn(i,e)}}function cb(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(hn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),dn(i,e)}else{if(hn(i,r))return;g0.set(r),o.uniformMatrix2fv(this.addr,!1,g0),dn(i,r)}}function ub(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(hn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),dn(i,e)}else{if(hn(i,r))return;m0.set(r),o.uniformMatrix3fv(this.addr,!1,m0),dn(i,r)}}function fb(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(hn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),dn(i,e)}else{if(hn(i,r))return;p0.set(r),o.uniformMatrix4fv(this.addr,!1,p0),dn(i,r)}}function hb(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function db(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2iv(this.addr,e),dn(i,e)}}function pb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(hn(i,e))return;o.uniform3iv(this.addr,e),dn(i,e)}}function mb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4iv(this.addr,e),dn(i,e)}}function gb(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function _b(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2uiv(this.addr,e),dn(i,e)}}function vb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(hn(i,e))return;o.uniform3uiv(this.addr,e),dn(i,e)}}function xb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4uiv(this.addr,e),dn(i,e)}}function yb(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(f0.compareFunction=J0,c=f0):c=dv,i.setTexture2D(e||c,l)}function Sb(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||mv,l)}function Mb(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||gv,l)}function Eb(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||pv,l)}function Tb(o){switch(o){case 5126:return rb;case 35664:return sb;case 35665:return ob;case 35666:return lb;case 35674:return cb;case 35675:return ub;case 35676:return fb;case 5124:case 35670:return hb;case 35667:case 35671:return db;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return _b;case 36295:return vb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return Sb;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Eb}}function bb(o,e){o.uniform1fv(this.addr,e)}function Ab(o,e){const i=Ps(e,this.size,2);o.uniform2fv(this.addr,i)}function Rb(o,e){const i=Ps(e,this.size,3);o.uniform3fv(this.addr,i)}function Cb(o,e){const i=Ps(e,this.size,4);o.uniform4fv(this.addr,i)}function wb(o,e){const i=Ps(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Db(o,e){const i=Ps(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Ub(o,e){const i=Ps(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Lb(o,e){o.uniform1iv(this.addr,e)}function Nb(o,e){o.uniform2iv(this.addr,e)}function Ob(o,e){o.uniform3iv(this.addr,e)}function zb(o,e){o.uniform4iv(this.addr,e)}function Pb(o,e){o.uniform1uiv(this.addr,e)}function Bb(o,e){o.uniform2uiv(this.addr,e)}function Ib(o,e){o.uniform3uiv(this.addr,e)}function Fb(o,e){o.uniform4uiv(this.addr,e)}function Hb(o,e,i){const r=this.cache,l=e.length,c=Xc(i,l);hn(r,c)||(o.uniform1iv(this.addr,c),dn(r,c));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||dv,c[d])}function Gb(o,e,i){const r=this.cache,l=e.length,c=Xc(i,l);hn(r,c)||(o.uniform1iv(this.addr,c),dn(r,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||mv,c[d])}function Vb(o,e,i){const r=this.cache,l=e.length,c=Xc(i,l);hn(r,c)||(o.uniform1iv(this.addr,c),dn(r,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||gv,c[d])}function kb(o,e,i){const r=this.cache,l=e.length,c=Xc(i,l);hn(r,c)||(o.uniform1iv(this.addr,c),dn(r,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||pv,c[d])}function Xb(o){switch(o){case 5126:return bb;case 35664:return Ab;case 35665:return Rb;case 35666:return Cb;case 35674:return wb;case 35675:return Db;case 35676:return Ub;case 5124:case 35670:return Lb;case 35667:case 35671:return Nb;case 35668:case 35672:return Ob;case 35669:case 35673:return zb;case 5125:return Pb;case 36294:return Bb;case 36295:return Ib;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Vb;case 36289:case 36303:case 36311:case 36292:return kb}}class Wb{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=Tb(i.type)}}class qb{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Xb(i.type)}}class jb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,i[h.id],r)}}}const Lh=/(\w+)(\])?(\[|\.)?/g;function _0(o,e){o.seq.push(e),o.map[e.id]=e}function Yb(o,e,i){const r=o.name,l=r.length;for(Lh.lastIndex=0;;){const c=Lh.exec(r),d=Lh.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){_0(i,m===void 0?new Wb(h,o,e):new qb(h,o,e));break}else{let v=i.map[h];v===void 0&&(v=new jb(h),_0(i,v)),i=v}}}class Oc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),d=e.getUniformLocation(i,c.name);Yb(c,d,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],p=r[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function v0(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const Zb=37297;let Kb=0;function Qb(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const x0=new le;function Jb(o){Te._getMatrix(x0,Te.workingColorSpace,o);const e=`mat3( ${x0.elements.map(i=>i.toFixed(4))} )`;switch(Te.getTransfer(o)){case Gc:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function y0(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+Qb(o.getShaderSource(e),d)}else return l}function $b(o,e){const i=Jb(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function t1(o,e){let i;switch(e){case gS:i="Linear";break;case _S:i="Reinhard";break;case vS:i="Cineon";break;case xS:i="ACESFilmic";break;case SS:i="AgX";break;case MS:i="Neutral";break;case yS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ec=new J;function e1(){Te.getLuminanceCoefficients(Ec);const o=Ec.x.toFixed(4),e=Ec.y.toFixed(4),i=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function i1(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function a1(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(e,l),d=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function Ho(o){return o!==""}function S0(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function M0(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const r1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(o){return o.replace(r1,o1)}const s1=new Map;function o1(o,e){let i=ce[e];if(i===void 0){const r=s1.get(e);if(r!==void 0)i=ce[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Ad(i)}const l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(o){return o.replace(l1,c1)}function c1(o,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function T0(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function u1(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===F0?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Zy?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ua&&(e="SHADOWMAP_TYPE_VSM"),e}function f1(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Cs:case ws:e="ENVMAP_TYPE_CUBE";break;case Hc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h1(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ws:e="ENVMAP_MODE_REFRACTION";break}return e}function d1(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case wd:e="ENVMAP_BLENDING_MULTIPLY";break;case pS:e="ENVMAP_BLENDING_MIX";break;case mS:e="ENVMAP_BLENDING_ADD";break}return e}function p1(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function m1(o,e,i,r){const l=o.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=u1(i),m=f1(i),g=h1(i),v=d1(i),y=p1(i),M=n1(i),E=i1(c),A=l.createProgram();let S,_,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ho).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ho).join(`
`),_.length>0&&(_+=`
`)):(S=[T0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),_=[T0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Za?"#define TONE_MAPPING":"",i.toneMapping!==Za?ce.tonemapping_pars_fragment:"",i.toneMapping!==Za?t1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,$b("linearToOutputTexel",i.outputColorSpace),e1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ho).join(`
`)),d=Ad(d),d=S0(d,i),d=M0(d,i),h=Ad(h),h=S0(h,i),h=M0(h,i),d=E0(d),h=E0(h),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",i.glslVersion===B_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===B_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const D=L+S+d,w=L+_+h,K=v0(l,l.VERTEX_SHADER,D),I=v0(l,l.FRAGMENT_SHADER,w);l.attachShader(A,K),l.attachShader(A,I),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function z(G){if(o.debug.checkShaderErrors){const ct=l.getProgramInfoLog(A).trim(),ot=l.getShaderInfoLog(K).trim(),gt=l.getShaderInfoLog(I).trim();let _t=!0,P=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(_t=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,K,I);else{const Q=y0(l,K,"vertex"),Z=y0(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ct+`
`+Q+`
`+Z)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(ot===""||gt==="")&&(P=!1);P&&(G.diagnostics={runnable:_t,programLog:ct,vertexShader:{log:ot,prefix:S},fragmentShader:{log:gt,prefix:_}})}l.deleteShader(K),l.deleteShader(I),Y=new Oc(l,A),U=a1(l,A)}let Y;this.getUniforms=function(){return Y===void 0&&z(this),Y};let U;this.getAttributes=function(){return U===void 0&&z(this),U};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(A,Zb)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Kb++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=K,this.fragmentShader=I,this}let g1=0;class _1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new v1(e),i.set(e,r)),r}}class v1{constructor(e){this.id=g1++,this.code=e,this.usedTimes=0}}function x1(o,e,i,r,l,c,d){const h=new iv,p=new _1,m=new Set,g=[],v=l.logarithmicDepthBuffer,y=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(U){return m.add(U),U===0?"uv":`uv${U}`}function S(U,C,G,ct,ot){const gt=ct.fog,_t=ot.geometry,P=U.isMeshStandardMaterial?ct.environment:null,Q=(U.isMeshStandardMaterial?i:e).get(U.envMap||P),Z=Q&&Q.mapping===Hc?Q.image.height:null,St=E[U.type];U.precision!==null&&(M=l.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const Tt=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,O=Tt!==void 0?Tt.length:0;let it=0;_t.morphAttributes.position!==void 0&&(it=1),_t.morphAttributes.normal!==void 0&&(it=2),_t.morphAttributes.color!==void 0&&(it=3);let yt,j,ut,Et;if(St){const Ee=Ni[St];yt=Ee.vertexShader,j=Ee.fragmentShader}else yt=U.vertexShader,j=U.fragmentShader,p.update(U),ut=p.getVertexShaderID(U),Et=p.getFragmentShaderID(U);const xt=o.getRenderTarget(),Ht=o.state.buffers.depth.getReversed(),Ft=ot.isInstancedMesh===!0,ie=ot.isBatchedMesh===!0,Pe=!!U.map,fe=!!U.matcap,Ye=!!Q,W=!!U.aoMap,Tn=!!U.lightMap,ue=!!U.bumpMap,pe=!!U.normalMap,Zt=!!U.displacementMap,Ue=!!U.emissiveMap,jt=!!U.metalnessMap,N=!!U.roughnessMap,b=U.anisotropy>0,nt=U.clearcoat>0,ht=U.dispersion>0,Mt=U.iridescence>0,pt=U.sheen>0,Xt=U.transmission>0,Ut=b&&!!U.anisotropyMap,zt=nt&&!!U.clearcoatMap,me=nt&&!!U.clearcoatNormalMap,At=nt&&!!U.clearcoatRoughnessMap,Pt=Mt&&!!U.iridescenceMap,Yt=Mt&&!!U.iridescenceThicknessMap,Wt=pt&&!!U.sheenColorMap,Ot=pt&&!!U.sheenRoughnessMap,$t=!!U.specularMap,re=!!U.specularColorMap,Be=!!U.specularIntensityMap,V=Xt&&!!U.transmissionMap,Rt=Xt&&!!U.thicknessMap,lt=!!U.gradientMap,vt=!!U.alphaMap,Ct=U.alphaTest>0,Lt=!!U.alphaHash,te=!!U.extensions;let Ze=Za;U.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Ze=o.toneMapping);const cn={shaderID:St,shaderType:U.type,shaderName:U.name,vertexShader:yt,fragmentShader:j,defines:U.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:ie,batchingColor:ie&&ot._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&ot.instanceColor!==null,instancingMorph:Ft&&ot.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:xt===null?o.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ns,alphaToCoverage:!!U.alphaToCoverage,map:Pe,matcap:fe,envMap:Ye,envMapMode:Ye&&Q.mapping,envMapCubeUVHeight:Z,aoMap:W,lightMap:Tn,bumpMap:ue,normalMap:pe,displacementMap:y&&Zt,emissiveMap:Ue,normalMapObjectSpace:pe&&U.normalMapType===AS,normalMapTangentSpace:pe&&U.normalMapType===Q0,metalnessMap:jt,roughnessMap:N,anisotropy:b,anisotropyMap:Ut,clearcoat:nt,clearcoatMap:zt,clearcoatNormalMap:me,clearcoatRoughnessMap:At,dispersion:ht,iridescence:Mt,iridescenceMap:Pt,iridescenceThicknessMap:Yt,sheen:pt,sheenColorMap:Wt,sheenRoughnessMap:Ot,specularMap:$t,specularColorMap:re,specularIntensityMap:Be,transmission:Xt,transmissionMap:V,thicknessMap:Rt,gradientMap:lt,opaque:U.transparent===!1&&U.blending===Ts&&U.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:Lt,combine:U.combine,mapUv:Pe&&A(U.map.channel),aoMapUv:W&&A(U.aoMap.channel),lightMapUv:Tn&&A(U.lightMap.channel),bumpMapUv:ue&&A(U.bumpMap.channel),normalMapUv:pe&&A(U.normalMap.channel),displacementMapUv:Zt&&A(U.displacementMap.channel),emissiveMapUv:Ue&&A(U.emissiveMap.channel),metalnessMapUv:jt&&A(U.metalnessMap.channel),roughnessMapUv:N&&A(U.roughnessMap.channel),anisotropyMapUv:Ut&&A(U.anisotropyMap.channel),clearcoatMapUv:zt&&A(U.clearcoatMap.channel),clearcoatNormalMapUv:me&&A(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&A(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&A(U.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&A(U.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&A(U.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&A(U.sheenRoughnessMap.channel),specularMapUv:$t&&A(U.specularMap.channel),specularColorMapUv:re&&A(U.specularColorMap.channel),specularIntensityMapUv:Be&&A(U.specularIntensityMap.channel),transmissionMapUv:V&&A(U.transmissionMap.channel),thicknessMapUv:Rt&&A(U.thicknessMap.channel),alphaMapUv:vt&&A(U.alphaMap.channel),vertexTangents:!!_t.attributes.tangent&&(pe||b),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!_t.attributes.uv&&(Pe||vt),fog:!!gt,useFog:U.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ht,skinning:ot.isSkinnedMesh===!0,morphTargets:_t.morphAttributes.position!==void 0,morphNormals:_t.morphAttributes.normal!==void 0,morphColors:_t.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:it,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Pe&&U.map.isVideoTexture===!0&&Te.getTransfer(U.map.colorSpace)===ke,decodeVideoTextureEmissive:Ue&&U.emissiveMap.isVideoTexture===!0&&Te.getTransfer(U.emissiveMap.colorSpace)===ke,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===fa,flipSided:U.side===Wn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:te&&U.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&U.extensions.multiDraw===!0||ie)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return cn.vertexUv1s=m.has(1),cn.vertexUv2s=m.has(2),cn.vertexUv3s=m.has(3),m.clear(),cn}function _(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const G in U.defines)C.push(G),C.push(U.defines[G]);return U.isRawShaderMaterial===!1&&(L(C,U),D(C,U),C.push(o.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function L(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function D(U,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),U.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),U.push(h.mask)}function w(U){const C=E[U.type];let G;if(C){const ct=Ni[C];G=eM.clone(ct.uniforms)}else G=U.uniforms;return G}function K(U,C){let G;for(let ct=0,ot=g.length;ct<ot;ct++){const gt=g[ct];if(gt.cacheKey===C){G=gt,++G.usedTimes;break}}return G===void 0&&(G=new m1(o,C,U,c),g.push(G)),G}function I(U){if(--U.usedTimes===0){const C=g.indexOf(U);g[C]=g[g.length-1],g.pop(),U.destroy()}}function z(U){p.remove(U)}function Y(){p.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:w,acquireProgram:K,releaseProgram:I,releaseShaderCache:z,programs:g,dispose:Y}}function y1(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function S1(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function b0(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function A0(){const o=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function d(v,y,M,E,A,S){let _=o[e];return _===void 0?(_={id:v.id,object:v,geometry:y,material:M,groupOrder:E,renderOrder:v.renderOrder,z:A,group:S},o[e]=_):(_.id=v.id,_.object=v,_.geometry=y,_.material=M,_.groupOrder=E,_.renderOrder=v.renderOrder,_.z=A,_.group=S),e++,_}function h(v,y,M,E,A,S){const _=d(v,y,M,E,A,S);M.transmission>0?r.push(_):M.transparent===!0?l.push(_):i.push(_)}function p(v,y,M,E,A,S){const _=d(v,y,M,E,A,S);M.transmission>0?r.unshift(_):M.transparent===!0?l.unshift(_):i.unshift(_)}function m(v,y){i.length>1&&i.sort(v||S1),r.length>1&&r.sort(y||b0),l.length>1&&l.sort(y||b0)}function g(){for(let v=e,y=o.length;v<y;v++){const M=o[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:h,unshift:p,finish:g,sort:m}}function M1(){let o=new WeakMap;function e(r,l){const c=o.get(r);let d;return c===void 0?(d=new A0,o.set(r,[d])):l>=c.length?(d=new A0,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function E1(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new J,color:new Me};break;case"SpotLight":i={position:new J,direction:new J,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new J,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new J,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new J,halfWidth:new J,halfHeight:new J};break}return o[e.id]=i,i}}}function T1(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let b1=0;function A1(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function R1(o){const e=new E1,i=T1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new J);const l=new J,c=new Qe,d=new Qe;function h(m){let g=0,v=0,y=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let M=0,E=0,A=0,S=0,_=0,L=0,D=0,w=0,K=0,I=0,z=0;m.sort(A1);for(let U=0,C=m.length;U<C;U++){const G=m[U],ct=G.color,ot=G.intensity,gt=G.distance,_t=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)g+=ct.r*ot,v+=ct.g*ot,y+=ct.b*ot;else if(G.isLightProbe){for(let P=0;P<9;P++)r.probe[P].addScaledVector(G.sh.coefficients[P],ot);z++}else if(G.isDirectionalLight){const P=e.get(G);if(P.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const Q=G.shadow,Z=i.get(G);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,r.directionalShadow[M]=Z,r.directionalShadowMap[M]=_t,r.directionalShadowMatrix[M]=G.shadow.matrix,L++}r.directional[M]=P,M++}else if(G.isSpotLight){const P=e.get(G);P.position.setFromMatrixPosition(G.matrixWorld),P.color.copy(ct).multiplyScalar(ot),P.distance=gt,P.coneCos=Math.cos(G.angle),P.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),P.decay=G.decay,r.spot[A]=P;const Q=G.shadow;if(G.map&&(r.spotLightMap[K]=G.map,K++,Q.updateMatrices(G),G.castShadow&&I++),r.spotLightMatrix[A]=Q.matrix,G.castShadow){const Z=i.get(G);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,r.spotShadow[A]=Z,r.spotShadowMap[A]=_t,w++}A++}else if(G.isRectAreaLight){const P=e.get(G);P.color.copy(ct).multiplyScalar(ot),P.halfWidth.set(G.width*.5,0,0),P.halfHeight.set(0,G.height*.5,0),r.rectArea[S]=P,S++}else if(G.isPointLight){const P=e.get(G);if(P.color.copy(G.color).multiplyScalar(G.intensity),P.distance=G.distance,P.decay=G.decay,G.castShadow){const Q=G.shadow,Z=i.get(G);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,r.pointShadow[E]=Z,r.pointShadowMap[E]=_t,r.pointShadowMatrix[E]=G.shadow.matrix,D++}r.point[E]=P,E++}else if(G.isHemisphereLight){const P=e.get(G);P.skyColor.copy(G.color).multiplyScalar(ot),P.groundColor.copy(G.groundColor).multiplyScalar(ot),r.hemi[_]=P,_++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Nt.LTC_FLOAT_1,r.rectAreaLTC2=Nt.LTC_FLOAT_2):(r.rectAreaLTC1=Nt.LTC_HALF_1,r.rectAreaLTC2=Nt.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=y;const Y=r.hash;(Y.directionalLength!==M||Y.pointLength!==E||Y.spotLength!==A||Y.rectAreaLength!==S||Y.hemiLength!==_||Y.numDirectionalShadows!==L||Y.numPointShadows!==D||Y.numSpotShadows!==w||Y.numSpotMaps!==K||Y.numLightProbes!==z)&&(r.directional.length=M,r.spot.length=A,r.rectArea.length=S,r.point.length=E,r.hemi.length=_,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=w+K-I,r.spotLightMap.length=K,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=z,Y.directionalLength=M,Y.pointLength=E,Y.spotLength=A,Y.rectAreaLength=S,Y.hemiLength=_,Y.numDirectionalShadows=L,Y.numPointShadows=D,Y.numSpotShadows=w,Y.numSpotMaps=K,Y.numLightProbes=z,r.version=b1++)}function p(m,g){let v=0,y=0,M=0,E=0,A=0;const S=g.matrixWorldInverse;for(let _=0,L=m.length;_<L;_++){const D=m[_];if(D.isDirectionalLight){const w=r.directional[v];w.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(S),v++}else if(D.isSpotLight){const w=r.spot[M];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(S),M++}else if(D.isRectAreaLight){const w=r.rectArea[E];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(S),d.identity(),c.copy(D.matrixWorld),c.premultiply(S),d.extractRotation(c),w.halfWidth.set(D.width*.5,0,0),w.halfHeight.set(0,D.height*.5,0),w.halfWidth.applyMatrix4(d),w.halfHeight.applyMatrix4(d),E++}else if(D.isPointLight){const w=r.point[y];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(S),y++}else if(D.isHemisphereLight){const w=r.hemi[A];w.direction.setFromMatrixPosition(D.matrixWorld),w.direction.transformDirection(S),A++}}}return{setup:h,setupView:p,state:r}}function R0(o){const e=new R1(o),i=[],r=[];function l(g){m.camera=g,i.length=0,r.length=0}function c(g){i.push(g)}function d(g){r.push(g)}function h(){e.setup(i)}function p(g){e.setupView(i,g)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function C1(o){let e=new WeakMap;function i(l,c=0){const d=e.get(l);let h;return d===void 0?(h=new R0(o),e.set(l,[h])):c>=d.length?(h=new R0(o),d.push(h)):h=d[c],h}function r(){e=new WeakMap}return{get:i,dispose:r}}class w1 extends zs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=TS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class D1 extends zs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L1=`uniform sampler2D shadow_pass;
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
}`;function N1(o,e,i){let r=new Pd;const l=new Ce,c=new Ce,d=new Xe,h=new w1({depthPacking:bS}),p=new D1,m={},g=i.maxTextureSize,v={[Ka]:Wn,[Wn]:Ka,[fa]:fa},y=new Qa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:U1,fragmentShader:L1}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const E=new Ii;E.setAttribute("position",new Pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new zi(E,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=F0;let _=this.type;this.render=function(I,z,Y){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;const U=o.getRenderTarget(),C=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),ct=o.state;ct.setBlending(Ya),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const ot=_!==ua&&this.type===ua,gt=_===ua&&this.type!==ua;for(let _t=0,P=I.length;_t<P;_t++){const Q=I[_t],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const St=Z.getFrameExtents();if(l.multiply(St),c.copy(Z.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/St.x),l.x=c.x*St.x,Z.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/St.y),l.y=c.y*St.y,Z.mapSize.y=c.y)),Z.map===null||ot===!0||gt===!0){const O=this.type!==ua?{minFilter:Ai,magFilter:Ai}:{};Z.map!==null&&Z.map.dispose(),Z.map=new wr(l.x,l.y,O),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const Tt=Z.getViewportCount();for(let O=0;O<Tt;O++){const it=Z.getViewport(O);d.set(c.x*it.x,c.y*it.y,c.x*it.z,c.y*it.w),ct.viewport(d),Z.updateMatrices(Q,O),r=Z.getFrustum(),w(z,Y,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===ua&&L(Z,Y),Z.needsUpdate=!1}_=this.type,S.needsUpdate=!1,o.setRenderTarget(U,C,G)};function L(I,z){const Y=e.update(A);y.defines.VSM_SAMPLES!==I.blurSamples&&(y.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new wr(l.x,l.y)),y.uniforms.shadow_pass.value=I.map.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(z,null,Y,y,A,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(z,null,Y,M,A,null)}function D(I,z,Y,U){let C=null;const G=Y.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(G!==void 0)C=G;else if(C=Y.isPointLight===!0?p:h,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const ct=C.uuid,ot=z.uuid;let gt=m[ct];gt===void 0&&(gt={},m[ct]=gt);let _t=gt[ot];_t===void 0&&(_t=C.clone(),gt[ot]=_t,z.addEventListener("dispose",K)),C=_t}if(C.visible=z.visible,C.wireframe=z.wireframe,U===ua?C.side=z.shadowSide!==null?z.shadowSide:z.side:C.side=z.shadowSide!==null?z.shadowSide:v[z.side],C.alphaMap=z.alphaMap,C.alphaTest=z.alphaTest,C.map=z.map,C.clipShadows=z.clipShadows,C.clippingPlanes=z.clippingPlanes,C.clipIntersection=z.clipIntersection,C.displacementMap=z.displacementMap,C.displacementScale=z.displacementScale,C.displacementBias=z.displacementBias,C.wireframeLinewidth=z.wireframeLinewidth,C.linewidth=z.linewidth,Y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ct=o.properties.get(C);ct.light=Y}return C}function w(I,z,Y,U,C){if(I.visible===!1)return;if(I.layers.test(z.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===ua)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,I.matrixWorld);const ot=e.update(I),gt=I.material;if(Array.isArray(gt)){const _t=ot.groups;for(let P=0,Q=_t.length;P<Q;P++){const Z=_t[P],St=gt[Z.materialIndex];if(St&&St.visible){const Tt=D(I,St,U,C);I.onBeforeShadow(o,I,z,Y,ot,Tt,Z),o.renderBufferDirect(Y,null,ot,Tt,I,Z),I.onAfterShadow(o,I,z,Y,ot,Tt,Z)}}}else if(gt.visible){const _t=D(I,gt,U,C);I.onBeforeShadow(o,I,z,Y,ot,_t,null),o.renderBufferDirect(Y,null,ot,_t,I,null),I.onAfterShadow(o,I,z,Y,ot,_t,null)}}const ct=I.children;for(let ot=0,gt=ct.length;ot<gt;ot++)w(ct[ot],z,Y,U,C)}function K(I){I.target.removeEventListener("dispose",K);for(const Y in m){const U=m[Y],C=I.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const O1={[Vh]:kh,[Xh]:jh,[Wh]:Yh,[Rs]:qh,[kh]:Vh,[jh]:Xh,[Yh]:Wh,[qh]:Rs};function z1(o,e){function i(){let V=!1;const Rt=new Xe;let lt=null;const vt=new Xe(0,0,0,0);return{setMask:function(Ct){lt!==Ct&&!V&&(o.colorMask(Ct,Ct,Ct,Ct),lt=Ct)},setLocked:function(Ct){V=Ct},setClear:function(Ct,Lt,te,Ze,cn){cn===!0&&(Ct*=Ze,Lt*=Ze,te*=Ze),Rt.set(Ct,Lt,te,Ze),vt.equals(Rt)===!1&&(o.clearColor(Ct,Lt,te,Ze),vt.copy(Rt))},reset:function(){V=!1,lt=null,vt.set(-1,0,0,0)}}}function r(){let V=!1,Rt=!1,lt=null,vt=null,Ct=null;return{setReversed:function(Lt){if(Rt!==Lt){const te=e.get("EXT_clip_control");Rt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const Ze=Ct;Ct=null,this.setClear(Ze)}Rt=Lt},getReversed:function(){return Rt},setTest:function(Lt){Lt?xt(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(Lt){lt!==Lt&&!V&&(o.depthMask(Lt),lt=Lt)},setFunc:function(Lt){if(Rt&&(Lt=O1[Lt]),vt!==Lt){switch(Lt){case Vh:o.depthFunc(o.NEVER);break;case kh:o.depthFunc(o.ALWAYS);break;case Xh:o.depthFunc(o.LESS);break;case Rs:o.depthFunc(o.LEQUAL);break;case Wh:o.depthFunc(o.EQUAL);break;case qh:o.depthFunc(o.GEQUAL);break;case jh:o.depthFunc(o.GREATER);break;case Yh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=Lt}},setLocked:function(Lt){V=Lt},setClear:function(Lt){Ct!==Lt&&(Rt&&(Lt=1-Lt),o.clearDepth(Lt),Ct=Lt)},reset:function(){V=!1,lt=null,vt=null,Ct=null,Rt=!1}}}function l(){let V=!1,Rt=null,lt=null,vt=null,Ct=null,Lt=null,te=null,Ze=null,cn=null;return{setTest:function(Ee){V||(Ee?xt(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(Ee){Rt!==Ee&&!V&&(o.stencilMask(Ee),Rt=Ee)},setFunc:function(Ee,_n,mi){(lt!==Ee||vt!==_n||Ct!==mi)&&(o.stencilFunc(Ee,_n,mi),lt=Ee,vt=_n,Ct=mi)},setOp:function(Ee,_n,mi){(Lt!==Ee||te!==_n||Ze!==mi)&&(o.stencilOp(Ee,_n,mi),Lt=Ee,te=_n,Ze=mi)},setLocked:function(Ee){V=Ee},setClear:function(Ee){cn!==Ee&&(o.clearStencil(Ee),cn=Ee)},reset:function(){V=!1,Rt=null,lt=null,vt=null,Ct=null,Lt=null,te=null,Ze=null,cn=null}}}const c=new i,d=new r,h=new l,p=new WeakMap,m=new WeakMap;let g={},v={},y=new WeakMap,M=[],E=null,A=!1,S=null,_=null,L=null,D=null,w=null,K=null,I=null,z=new Me(0,0,0),Y=0,U=!1,C=null,G=null,ct=null,ot=null,gt=null;const _t=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,Q=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),P=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),P=Q>=2);let St=null,Tt={};const O=o.getParameter(o.SCISSOR_BOX),it=o.getParameter(o.VIEWPORT),yt=new Xe().fromArray(O),j=new Xe().fromArray(it);function ut(V,Rt,lt,vt){const Ct=new Uint8Array(4),Lt=o.createTexture();o.bindTexture(V,Lt),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let te=0;te<lt;te++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Rt+te,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Lt}const Et={};Et[o.TEXTURE_2D]=ut(o.TEXTURE_2D,o.TEXTURE_2D,1),Et[o.TEXTURE_CUBE_MAP]=ut(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[o.TEXTURE_2D_ARRAY]=ut(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Et[o.TEXTURE_3D]=ut(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),xt(o.DEPTH_TEST),d.setFunc(Rs),ue(!1),pe(U_),xt(o.CULL_FACE),W(Ya);function xt(V){g[V]!==!0&&(o.enable(V),g[V]=!0)}function Ht(V){g[V]!==!1&&(o.disable(V),g[V]=!1)}function Ft(V,Rt){return v[V]!==Rt?(o.bindFramebuffer(V,Rt),v[V]=Rt,V===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=Rt),V===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ie(V,Rt){let lt=M,vt=!1;if(V){lt=y.get(Rt),lt===void 0&&(lt=[],y.set(Rt,lt));const Ct=V.textures;if(lt.length!==Ct.length||lt[0]!==o.COLOR_ATTACHMENT0){for(let Lt=0,te=Ct.length;Lt<te;Lt++)lt[Lt]=o.COLOR_ATTACHMENT0+Lt;lt.length=Ct.length,vt=!0}}else lt[0]!==o.BACK&&(lt[0]=o.BACK,vt=!0);vt&&o.drawBuffers(lt)}function Pe(V){return E!==V?(o.useProgram(V),E=V,!0):!1}const fe={[Tr]:o.FUNC_ADD,[Qy]:o.FUNC_SUBTRACT,[Jy]:o.FUNC_REVERSE_SUBTRACT};fe[$y]=o.MIN,fe[tS]=o.MAX;const Ye={[eS]:o.ZERO,[nS]:o.ONE,[iS]:o.SRC_COLOR,[Hh]:o.SRC_ALPHA,[cS]:o.SRC_ALPHA_SATURATE,[oS]:o.DST_COLOR,[rS]:o.DST_ALPHA,[aS]:o.ONE_MINUS_SRC_COLOR,[Gh]:o.ONE_MINUS_SRC_ALPHA,[lS]:o.ONE_MINUS_DST_COLOR,[sS]:o.ONE_MINUS_DST_ALPHA,[uS]:o.CONSTANT_COLOR,[fS]:o.ONE_MINUS_CONSTANT_COLOR,[hS]:o.CONSTANT_ALPHA,[dS]:o.ONE_MINUS_CONSTANT_ALPHA};function W(V,Rt,lt,vt,Ct,Lt,te,Ze,cn,Ee){if(V===Ya){A===!0&&(Ht(o.BLEND),A=!1);return}if(A===!1&&(xt(o.BLEND),A=!0),V!==Ky){if(V!==S||Ee!==U){if((_!==Tr||w!==Tr)&&(o.blendEquation(o.FUNC_ADD),_=Tr,w=Tr),Ee)switch(V){case Ts:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case L_:o.blendFunc(o.ONE,o.ONE);break;case N_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case O_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ts:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case L_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case N_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case O_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}L=null,D=null,K=null,I=null,z.set(0,0,0),Y=0,S=V,U=Ee}return}Ct=Ct||Rt,Lt=Lt||lt,te=te||vt,(Rt!==_||Ct!==w)&&(o.blendEquationSeparate(fe[Rt],fe[Ct]),_=Rt,w=Ct),(lt!==L||vt!==D||Lt!==K||te!==I)&&(o.blendFuncSeparate(Ye[lt],Ye[vt],Ye[Lt],Ye[te]),L=lt,D=vt,K=Lt,I=te),(Ze.equals(z)===!1||cn!==Y)&&(o.blendColor(Ze.r,Ze.g,Ze.b,cn),z.copy(Ze),Y=cn),S=V,U=!1}function Tn(V,Rt){V.side===fa?Ht(o.CULL_FACE):xt(o.CULL_FACE);let lt=V.side===Wn;Rt&&(lt=!lt),ue(lt),V.blending===Ts&&V.transparent===!1?W(Ya):W(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),d.setFunc(V.depthFunc),d.setTest(V.depthTest),d.setMask(V.depthWrite),c.setMask(V.colorWrite);const vt=V.stencilWrite;h.setTest(vt),vt&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ue(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?xt(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function ue(V){C!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),C=V)}function pe(V){V!==jy?(xt(o.CULL_FACE),V!==G&&(V===U_?o.cullFace(o.BACK):V===Yy?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),G=V}function Zt(V){V!==ct&&(P&&o.lineWidth(V),ct=V)}function Ue(V,Rt,lt){V?(xt(o.POLYGON_OFFSET_FILL),(ot!==Rt||gt!==lt)&&(o.polygonOffset(Rt,lt),ot=Rt,gt=lt)):Ht(o.POLYGON_OFFSET_FILL)}function jt(V){V?xt(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function N(V){V===void 0&&(V=o.TEXTURE0+_t-1),St!==V&&(o.activeTexture(V),St=V)}function b(V,Rt,lt){lt===void 0&&(St===null?lt=o.TEXTURE0+_t-1:lt=St);let vt=Tt[lt];vt===void 0&&(vt={type:void 0,texture:void 0},Tt[lt]=vt),(vt.type!==V||vt.texture!==Rt)&&(St!==lt&&(o.activeTexture(lt),St=lt),o.bindTexture(V,Rt||Et[V]),vt.type=V,vt.texture=Rt)}function nt(){const V=Tt[St];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ht(){try{o.compressedTexImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{o.texSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{o.texSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{o.texStorage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{o.texStorage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{o.texImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(){try{o.texImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(V){yt.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),yt.copy(V))}function Ot(V){j.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),j.copy(V))}function $t(V,Rt){let lt=m.get(Rt);lt===void 0&&(lt=new WeakMap,m.set(Rt,lt));let vt=lt.get(V);vt===void 0&&(vt=o.getUniformBlockIndex(Rt,V.name),lt.set(V,vt))}function re(V,Rt){const vt=m.get(Rt).get(V);p.get(Rt)!==vt&&(o.uniformBlockBinding(Rt,vt,V.__bindingPointIndex),p.set(Rt,vt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},St=null,Tt={},v={},y=new WeakMap,M=[],E=null,A=!1,S=null,_=null,L=null,D=null,w=null,K=null,I=null,z=new Me(0,0,0),Y=0,U=!1,C=null,G=null,ct=null,ot=null,gt=null,yt.set(0,0,o.canvas.width,o.canvas.height),j.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:xt,disable:Ht,bindFramebuffer:Ft,drawBuffers:ie,useProgram:Pe,setBlending:W,setMaterial:Tn,setFlipSided:ue,setCullFace:pe,setLineWidth:Zt,setPolygonOffset:Ue,setScissorTest:jt,activeTexture:N,bindTexture:b,unbindTexture:nt,compressedTexImage2D:ht,compressedTexImage3D:Mt,texImage2D:Pt,texImage3D:Yt,updateUBOMapping:$t,uniformBlockBinding:re,texStorage2D:me,texStorage3D:At,texSubImage2D:pt,texSubImage3D:Xt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:Wt,viewport:Ot,reset:Be}}function C0(o,e,i,r){const l=P1(r);switch(i){case X0:return o*e;case q0:return o*e;case j0:return o*e*2;case Y0:return o*e/l.components*l.byteLength;case Nd:return o*e/l.components*l.byteLength;case Z0:return o*e*2/l.components*l.byteLength;case Od:return o*e*2/l.components*l.byteLength;case W0:return o*e*3/l.components*l.byteLength;case bi:return o*e*4/l.components*l.byteLength;case zd:return o*e*4/l.components*l.byteLength;case wc:case Dc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Uc:case Lc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case td:case nd:return Math.max(o,16)*Math.max(e,8)/4;case $h:case ed:return Math.max(o,8)*Math.max(e,8)/2;case id:case ad:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case rd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case od:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case ld:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case cd:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case ud:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case fd:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case hd:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case dd:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case pd:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case md:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case gd:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case _d:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case vd:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case xd:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Nc:case yd:case Sd:return Math.ceil(o/4)*Math.ceil(e/4)*16;case K0:case Md:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ed:case Td:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function P1(o){switch(o){case ma:case G0:return{byteLength:1,components:1};case Vo:case V0:case ko:return{byteLength:2,components:1};case Ud:case Ld:return{byteLength:2,components:4};case Cr:case Dd:case ha:return{byteLength:4,components:1};case k0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function B1(o,e,i,r,l,c,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ce,g=new WeakMap;let v;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,b){return M?new OffscreenCanvas(N,b):Bc("canvas")}function A(N,b,nt){let ht=1;const Mt=jt(N);if((Mt.width>nt||Mt.height>nt)&&(ht=nt/Math.max(Mt.width,Mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const pt=Math.floor(ht*Mt.width),Xt=Math.floor(ht*Mt.height);v===void 0&&(v=E(pt,Xt));const Ut=b?E(pt,Xt):v;return Ut.width=pt,Ut.height=Xt,Ut.getContext("2d").drawImage(N,0,0,pt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+Xt+")."),Ut}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),N;return N}function S(N){return N.generateMipmaps}function _(N){o.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function D(N,b,nt,ht,Mt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let pt=b;if(b===o.RED&&(nt===o.FLOAT&&(pt=o.R32F),nt===o.HALF_FLOAT&&(pt=o.R16F),nt===o.UNSIGNED_BYTE&&(pt=o.R8)),b===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.R8UI),nt===o.UNSIGNED_SHORT&&(pt=o.R16UI),nt===o.UNSIGNED_INT&&(pt=o.R32UI),nt===o.BYTE&&(pt=o.R8I),nt===o.SHORT&&(pt=o.R16I),nt===o.INT&&(pt=o.R32I)),b===o.RG&&(nt===o.FLOAT&&(pt=o.RG32F),nt===o.HALF_FLOAT&&(pt=o.RG16F),nt===o.UNSIGNED_BYTE&&(pt=o.RG8)),b===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(pt=o.RG16UI),nt===o.UNSIGNED_INT&&(pt=o.RG32UI),nt===o.BYTE&&(pt=o.RG8I),nt===o.SHORT&&(pt=o.RG16I),nt===o.INT&&(pt=o.RG32I)),b===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),nt===o.UNSIGNED_INT&&(pt=o.RGB32UI),nt===o.BYTE&&(pt=o.RGB8I),nt===o.SHORT&&(pt=o.RGB16I),nt===o.INT&&(pt=o.RGB32I)),b===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(pt=o.RGBA32UI),nt===o.BYTE&&(pt=o.RGBA8I),nt===o.SHORT&&(pt=o.RGBA16I),nt===o.INT&&(pt=o.RGBA32I)),b===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),b===o.RGBA){const Xt=Mt?Gc:Te.getTransfer(ht);nt===o.FLOAT&&(pt=o.RGBA32F),nt===o.HALF_FLOAT&&(pt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(pt=Xt===ke?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function w(N,b){let nt;return N?b===null||b===Cr||b===Ds?nt=o.DEPTH24_STENCIL8:b===ha?nt=o.DEPTH32F_STENCIL8:b===Vo&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cr||b===Ds?nt=o.DEPTH_COMPONENT24:b===ha?nt=o.DEPTH_COMPONENT32F:b===Vo&&(nt=o.DEPTH_COMPONENT16),nt}function K(N,b){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ai&&N.minFilter!==Oi?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function I(N){const b=N.target;b.removeEventListener("dispose",I),Y(b),b.isVideoTexture&&g.delete(b)}function z(N){const b=N.target;b.removeEventListener("dispose",z),C(b)}function Y(N){const b=r.get(N);if(b.__webglInit===void 0)return;const nt=N.source,ht=y.get(nt);if(ht){const Mt=ht[b.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&U(N),Object.keys(ht).length===0&&y.delete(nt)}r.remove(N)}function U(N){const b=r.get(N);o.deleteTexture(b.__webglTexture);const nt=N.source,ht=y.get(nt);delete ht[b.__cacheKey],d.memory.textures--}function C(N){const b=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(b.__webglFramebuffer[ht]))for(let Mt=0;Mt<b.__webglFramebuffer[ht].length;Mt++)o.deleteFramebuffer(b.__webglFramebuffer[ht][Mt]);else o.deleteFramebuffer(b.__webglFramebuffer[ht]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[ht])}else{if(Array.isArray(b.__webglFramebuffer))for(let ht=0;ht<b.__webglFramebuffer.length;ht++)o.deleteFramebuffer(b.__webglFramebuffer[ht]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ht=0;ht<b.__webglColorRenderbuffer.length;ht++)b.__webglColorRenderbuffer[ht]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[ht]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const nt=N.textures;for(let ht=0,Mt=nt.length;ht<Mt;ht++){const pt=r.get(nt[ht]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),d.memory.textures--),r.remove(nt[ht])}r.remove(N)}let G=0;function ct(){G=0}function ot(){const N=G;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),G+=1,N}function gt(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function _t(N,b){const nt=r.get(N);if(N.isVideoTexture&&Zt(N),N.isRenderTargetTexture===!1&&N.version>0&&nt.__version!==N.version){const ht=N.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(nt,N,b);return}}i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+b)}function P(N,b){const nt=r.get(N);if(N.version>0&&nt.__version!==N.version){j(nt,N,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+b)}function Q(N,b){const nt=r.get(N);if(N.version>0&&nt.__version!==N.version){j(nt,N,b);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+b)}function Z(N,b){const nt=r.get(N);if(N.version>0&&nt.__version!==N.version){ut(nt,N,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+b)}const St={[Qh]:o.REPEAT,[Ar]:o.CLAMP_TO_EDGE,[Jh]:o.MIRRORED_REPEAT},Tt={[Ai]:o.NEAREST,[ES]:o.NEAREST_MIPMAP_NEAREST,[ic]:o.NEAREST_MIPMAP_LINEAR,[Oi]:o.LINEAR,[ah]:o.LINEAR_MIPMAP_NEAREST,[Rr]:o.LINEAR_MIPMAP_LINEAR},O={[RS]:o.NEVER,[NS]:o.ALWAYS,[CS]:o.LESS,[J0]:o.LEQUAL,[wS]:o.EQUAL,[LS]:o.GEQUAL,[DS]:o.GREATER,[US]:o.NOTEQUAL};function it(N,b){if(b.type===ha&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Oi||b.magFilter===ah||b.magFilter===ic||b.magFilter===Rr||b.minFilter===Oi||b.minFilter===ah||b.minFilter===ic||b.minFilter===Rr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,St[b.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,St[b.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,St[b.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,Tt[b.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,Tt[b.minFilter]),b.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,O[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ai||b.minFilter!==ic&&b.minFilter!==Rr||b.type===ha&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function yt(N,b){let nt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",I));const ht=b.source;let Mt=y.get(ht);Mt===void 0&&(Mt={},y.set(ht,Mt));const pt=gt(b);if(pt!==N.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,nt=!0),Mt[pt].usedTimes++;const Xt=Mt[N.__cacheKey];Xt!==void 0&&(Mt[N.__cacheKey].usedTimes--,Xt.usedTimes===0&&U(b)),N.__cacheKey=pt,N.__webglTexture=Mt[pt].texture}return nt}function j(N,b,nt){let ht=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=o.TEXTURE_3D);const Mt=yt(N,b),pt=b.source;i.bindTexture(ht,N.__webglTexture,o.TEXTURE0+nt);const Xt=r.get(pt);if(pt.version!==Xt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+nt);const Ut=Te.getPrimaries(Te.workingColorSpace),zt=b.colorSpace===ja?null:Te.getPrimaries(b.colorSpace),me=b.colorSpace===ja||Ut===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let At=A(b.image,!1,l.maxTextureSize);At=Ue(b,At);const Pt=c.convert(b.format,b.colorSpace),Yt=c.convert(b.type);let Wt=D(b.internalFormat,Pt,Yt,b.colorSpace,b.isVideoTexture);it(ht,b);let Ot;const $t=b.mipmaps,re=b.isVideoTexture!==!0,Be=Xt.__version===void 0||Mt===!0,V=pt.dataReady,Rt=K(b,At);if(b.isDepthTexture)Wt=w(b.format===Us,b.type),Be&&(re?i.texStorage2D(o.TEXTURE_2D,1,Wt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,Wt,At.width,At.height,0,Pt,Yt,null));else if(b.isDataTexture)if($t.length>0){re&&Be&&i.texStorage2D(o.TEXTURE_2D,Rt,Wt,$t[0].width,$t[0].height);for(let lt=0,vt=$t.length;lt<vt;lt++)Ot=$t[lt],re?V&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,lt,Wt,Ot.width,Ot.height,0,Pt,Yt,Ot.data);b.generateMipmaps=!1}else re?(Be&&i.texStorage2D(o.TEXTURE_2D,Rt,Wt,At.width,At.height),V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,Pt,Yt,At.data)):i.texImage2D(o.TEXTURE_2D,0,Wt,At.width,At.height,0,Pt,Yt,At.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Wt,$t[0].width,$t[0].height,At.depth);for(let lt=0,vt=$t.length;lt<vt;lt++)if(Ot=$t[lt],b.format!==bi)if(Pt!==null)if(re){if(V)if(b.layerUpdates.size>0){const Ct=C0(Ot.width,Ot.height,b.format,b.type);for(const Lt of b.layerUpdates){const te=Ot.data.subarray(Lt*Ct/Ot.data.BYTES_PER_ELEMENT,(Lt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,Lt,Ot.width,Ot.height,1,Pt,te)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Ot.width,Ot.height,At.depth,Pt,Ot.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,lt,Wt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?V&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Ot.width,Ot.height,At.depth,Pt,Yt,Ot.data):i.texImage3D(o.TEXTURE_2D_ARRAY,lt,Wt,Ot.width,Ot.height,At.depth,0,Pt,Yt,Ot.data)}else{re&&Be&&i.texStorage2D(o.TEXTURE_2D,Rt,Wt,$t[0].width,$t[0].height);for(let lt=0,vt=$t.length;lt<vt;lt++)Ot=$t[lt],b.format!==bi?Pt!==null?re?V&&i.compressedTexSubImage2D(o.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,Pt,Ot.data):i.compressedTexImage2D(o.TEXTURE_2D,lt,Wt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?V&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,lt,Wt,Ot.width,Ot.height,0,Pt,Yt,Ot.data)}else if(b.isDataArrayTexture)if(re){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Wt,At.width,At.height,At.depth),V)if(b.layerUpdates.size>0){const lt=C0(At.width,At.height,b.format,b.type);for(const vt of b.layerUpdates){const Ct=At.data.subarray(vt*lt/At.data.BYTES_PER_ELEMENT,(vt+1)*lt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,Pt,Yt,Ct)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Wt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(b.isData3DTexture)re?(Be&&i.texStorage3D(o.TEXTURE_3D,Rt,Wt,At.width,At.height,At.depth),V&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)):i.texImage3D(o.TEXTURE_3D,0,Wt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(b.isFramebufferTexture){if(Be)if(re)i.texStorage2D(o.TEXTURE_2D,Rt,Wt,At.width,At.height);else{let lt=At.width,vt=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(o.TEXTURE_2D,Ct,Wt,lt,vt,0,Pt,Yt,null),lt>>=1,vt>>=1}}else if($t.length>0){if(re&&Be){const lt=jt($t[0]);i.texStorage2D(o.TEXTURE_2D,Rt,Wt,lt.width,lt.height)}for(let lt=0,vt=$t.length;lt<vt;lt++)Ot=$t[lt],re?V&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,Pt,Yt,Ot):i.texImage2D(o.TEXTURE_2D,lt,Wt,Pt,Yt,Ot);b.generateMipmaps=!1}else if(re){if(Be){const lt=jt(At);i.texStorage2D(o.TEXTURE_2D,Rt,Wt,lt.width,lt.height)}V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,Yt,At)}else i.texImage2D(o.TEXTURE_2D,0,Wt,Pt,Yt,At);S(b)&&_(ht),Xt.__version=pt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function ut(N,b,nt){if(b.image.length!==6)return;const ht=yt(N,b),Mt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+nt);const pt=r.get(Mt);if(Mt.version!==pt.__version||ht===!0){i.activeTexture(o.TEXTURE0+nt);const Xt=Te.getPrimaries(Te.workingColorSpace),Ut=b.colorSpace===ja?null:Te.getPrimaries(b.colorSpace),zt=b.colorSpace===ja||Xt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const me=b.isCompressedTexture||b.image[0].isCompressedTexture,At=b.image[0]&&b.image[0].isDataTexture,Pt=[];for(let vt=0;vt<6;vt++)!me&&!At?Pt[vt]=A(b.image[vt],!0,l.maxCubemapSize):Pt[vt]=At?b.image[vt].image:b.image[vt],Pt[vt]=Ue(b,Pt[vt]);const Yt=Pt[0],Wt=c.convert(b.format,b.colorSpace),Ot=c.convert(b.type),$t=D(b.internalFormat,Wt,Ot,b.colorSpace),re=b.isVideoTexture!==!0,Be=pt.__version===void 0||ht===!0,V=Mt.dataReady;let Rt=K(b,Yt);it(o.TEXTURE_CUBE_MAP,b);let lt;if(me){re&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,$t,Yt.width,Yt.height);for(let vt=0;vt<6;vt++){lt=Pt[vt].mipmaps;for(let Ct=0;Ct<lt.length;Ct++){const Lt=lt[Ct];b.format!==bi?Wt!==null?re?V&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Lt.width,Lt.height,Wt,Lt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,$t,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Lt.width,Lt.height,Wt,Ot,Lt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,$t,Lt.width,Lt.height,0,Wt,Ot,Lt.data)}}}else{if(lt=b.mipmaps,re&&Be){lt.length>0&&Rt++;const vt=jt(Pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,$t,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){re?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Pt[vt].width,Pt[vt].height,Wt,Ot,Pt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,$t,Pt[vt].width,Pt[vt].height,0,Wt,Ot,Pt[vt].data);for(let Ct=0;Ct<lt.length;Ct++){const te=lt[Ct].image[vt].image;re?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,te.width,te.height,Wt,Ot,te.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,$t,te.width,te.height,0,Wt,Ot,te.data)}}else{re?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Wt,Ot,Pt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,$t,Wt,Ot,Pt[vt]);for(let Ct=0;Ct<lt.length;Ct++){const Lt=lt[Ct];re?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,Wt,Ot,Lt.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,$t,Wt,Ot,Lt.image[vt])}}}S(b)&&_(o.TEXTURE_CUBE_MAP),pt.__version=Mt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function Et(N,b,nt,ht,Mt,pt){const Xt=c.convert(nt.format,nt.colorSpace),Ut=c.convert(nt.type),zt=D(nt.internalFormat,Xt,Ut,nt.colorSpace),me=r.get(b),At=r.get(nt);if(At.__renderTarget=b,!me.__hasExternalTextures){const Pt=Math.max(1,b.width>>pt),Yt=Math.max(1,b.height>>pt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,pt,zt,Pt,Yt,b.depth,0,Xt,Ut,null):i.texImage2D(Mt,pt,zt,Pt,Yt,0,Xt,Ut,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),pe(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,Mt,At.__webglTexture,0,ue(b)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ht,Mt,At.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function xt(N,b,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,N),b.depthBuffer){const ht=b.depthTexture,Mt=ht&&ht.isDepthTexture?ht.type:null,pt=w(b.stencilBuffer,Mt),Xt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=ue(b);pe(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,pt,b.width,b.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,pt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,pt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,N)}else{const ht=b.textures;for(let Mt=0;Mt<ht.length;Mt++){const pt=ht[Mt],Xt=c.convert(pt.format,pt.colorSpace),Ut=c.convert(pt.type),zt=D(pt.internalFormat,Xt,Ut,pt.colorSpace),me=ue(b);nt&&pe(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,me,zt,b.width,b.height):pe(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,me,zt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,zt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ht(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=r.get(b.depthTexture);ht.__renderTarget=b,(!ht.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),_t(b.depthTexture,0);const Mt=ht.__webglTexture,pt=ue(b);if(b.depthTexture.format===bs)pe(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(b.depthTexture.format===Us)pe(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ft(N){const b=r.get(N),nt=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const ht=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){const Mt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",Mt)};ht.addEventListener("dispose",Mt),b.__depthDisposeCallback=Mt}b.__boundDepthTexture=ht}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Ht(b.__webglFramebuffer,N)}else if(nt){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=o.createRenderbuffer(),xt(b.__webglDepthbuffer[ht],N,!1);else{const Mt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer[ht];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),xt(b.__webglDepthbuffer,N,!1);else{const ht=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,ht,o.RENDERBUFFER,Mt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function ie(N,b,nt){const ht=r.get(N);b!==void 0&&Et(ht.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Ft(N)}function Pe(N){const b=N.texture,nt=r.get(N),ht=r.get(b);N.addEventListener("dispose",z);const Mt=N.textures,pt=N.isWebGLCubeRenderTarget===!0,Xt=Mt.length>1;if(Xt||(ht.__webglTexture===void 0&&(ht.__webglTexture=o.createTexture()),ht.__version=b.version,d.memory.textures++),pt){nt.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(b.mipmaps&&b.mipmaps.length>0){nt.__webglFramebuffer[Ut]=[];for(let zt=0;zt<b.mipmaps.length;zt++)nt.__webglFramebuffer[Ut][zt]=o.createFramebuffer()}else nt.__webglFramebuffer[Ut]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Ut=0;Ut<b.mipmaps.length;Ut++)nt.__webglFramebuffer[Ut]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const me=r.get(Mt[Ut]);me.__webglTexture===void 0&&(me.__webglTexture=o.createTexture(),d.memory.textures++)}if(N.samples>0&&pe(N)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Mt.length;Ut++){const zt=Mt[Ut];nt.__webglColorRenderbuffer[Ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Ut]);const me=c.convert(zt.format,zt.colorSpace),At=c.convert(zt.type),Pt=D(zt.internalFormat,me,At,zt.colorSpace,N.isXRRenderTarget===!0),Yt=ue(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,Pt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),xt(nt.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,ht.__webglTexture),it(o.TEXTURE_CUBE_MAP,b);for(let Ut=0;Ut<6;Ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let zt=0;zt<b.mipmaps.length;zt++)Et(nt.__webglFramebuffer[Ut][zt],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,zt);else Et(nt.__webglFramebuffer[Ut],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);S(b)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const me=Mt[Ut],At=r.get(me);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),it(o.TEXTURE_2D,me),Et(nt.__webglFramebuffer,N,me,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,0),S(me)&&_(o.TEXTURE_2D)}i.unbindTexture()}else{let Ut=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ut=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,ht.__webglTexture),it(Ut,b),b.mipmaps&&b.mipmaps.length>0)for(let zt=0;zt<b.mipmaps.length;zt++)Et(nt.__webglFramebuffer[zt],N,b,o.COLOR_ATTACHMENT0,Ut,zt);else Et(nt.__webglFramebuffer,N,b,o.COLOR_ATTACHMENT0,Ut,0);S(b)&&_(Ut),i.unbindTexture()}N.depthBuffer&&Ft(N)}function fe(N){const b=N.textures;for(let nt=0,ht=b.length;nt<ht;nt++){const Mt=b[nt];if(S(Mt)){const pt=L(N),Xt=r.get(Mt).__webglTexture;i.bindTexture(pt,Xt),_(pt),i.unbindTexture()}}}const Ye=[],W=[];function Tn(N){if(N.samples>0){if(pe(N)===!1){const b=N.textures,nt=N.width,ht=N.height;let Mt=o.COLOR_BUFFER_BIT;const pt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=r.get(N),Ut=b.length>1;if(Ut)for(let zt=0;zt<b.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let zt=0;zt<b.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[zt]);const me=r.get(b[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,me,0)}o.blitFramebuffer(0,0,nt,ht,0,0,nt,ht,Mt,o.NEAREST),p===!0&&(Ye.length=0,W.length=0,Ye.push(o.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ye.push(pt),W.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,W)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ye))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ut)for(let zt=0;zt<b.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[zt]);const me=r.get(b[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,me,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const b=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function ue(N){return Math.min(l.maxSamples,N.samples)}function pe(N){const b=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Zt(N){const b=d.render.frame;g.get(N)!==b&&(g.set(N,b),N.update())}function Ue(N,b){const nt=N.colorSpace,ht=N.format,Mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||nt!==Ns&&nt!==ja&&(Te.getTransfer(nt)===ke?(ht!==bi||Mt!==ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),b}function jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=ot,this.resetTextureUnits=ct,this.setTexture2D=_t,this.setTexture2DArray=P,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=ie,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Tn,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pe}function I1(o,e){function i(r,l=ja){let c;const d=Te.getTransfer(l);if(r===ma)return o.UNSIGNED_BYTE;if(r===Ud)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Ld)return o.UNSIGNED_SHORT_5_5_5_1;if(r===k0)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===G0)return o.BYTE;if(r===V0)return o.SHORT;if(r===Vo)return o.UNSIGNED_SHORT;if(r===Dd)return o.INT;if(r===Cr)return o.UNSIGNED_INT;if(r===ha)return o.FLOAT;if(r===ko)return o.HALF_FLOAT;if(r===X0)return o.ALPHA;if(r===W0)return o.RGB;if(r===bi)return o.RGBA;if(r===q0)return o.LUMINANCE;if(r===j0)return o.LUMINANCE_ALPHA;if(r===bs)return o.DEPTH_COMPONENT;if(r===Us)return o.DEPTH_STENCIL;if(r===Y0)return o.RED;if(r===Nd)return o.RED_INTEGER;if(r===Z0)return o.RG;if(r===Od)return o.RG_INTEGER;if(r===zd)return o.RGBA_INTEGER;if(r===wc||r===Dc||r===Uc||r===Lc)if(d===ke)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===wc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Uc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Lc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===wc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Uc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Lc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===$h||r===td||r===ed||r===nd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===$h)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===td)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ed)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===nd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===id||r===ad||r===rd)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===id||r===ad)return d===ke?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===rd)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===sd||r===od||r===ld||r===cd||r===ud||r===fd||r===hd||r===dd||r===pd||r===md||r===gd||r===_d||r===vd||r===xd)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===sd)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===od)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ld)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===cd)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ud)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===fd)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===hd)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===dd)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pd)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===md)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===gd)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_d)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vd)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===xd)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Nc||r===yd||r===Sd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Nc)return d===ke?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===yd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===K0||r===Md||r===Ed||r===Td)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Nc)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Md)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ed)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Td)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ds?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}class F1 extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Tc extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const H1={type:"move"};class Nh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const A of e.hand.values()){const S=i.getJointPose(A,r),_=this._getHandJoint(m,A);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],y=g.position.distanceTo(v.position),M=.02,E=.005;m.inputState.pinching&&y>M+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=M-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(H1)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Tc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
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

}`;class k1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new qn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=r.depthNear||i.depthFar!=r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Qa({vertexShader:G1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new zi(new kc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X1 extends Os{constructor(e,i){super();const r=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,g=null,v=null,y=null,M=null,E=null;const A=new k1,S=i.getContextAttributes();let _=null,L=null;const D=[],w=[],K=new Ce;let I=null;const z=new ni;z.viewport=new Xe;const Y=new ni;Y.viewport=new Xe;const U=[z,Y],C=new F1;let G=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ut=D[j];return ut===void 0&&(ut=new Nh,D[j]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(j){let ut=D[j];return ut===void 0&&(ut=new Nh,D[j]=ut),ut.getGripSpace()},this.getHand=function(j){let ut=D[j];return ut===void 0&&(ut=new Nh,D[j]=ut),ut.getHandSpace()};function ot(j){const ut=w.indexOf(j.inputSource);if(ut===-1)return;const Et=D[ut];Et!==void 0&&(Et.update(j.inputSource,j.frame,m||d),Et.dispatchEvent({type:j.type,data:j.inputSource}))}function gt(){l.removeEventListener("select",ot),l.removeEventListener("selectstart",ot),l.removeEventListener("selectend",ot),l.removeEventListener("squeeze",ot),l.removeEventListener("squeezestart",ot),l.removeEventListener("squeezeend",ot),l.removeEventListener("end",gt),l.removeEventListener("inputsourceschange",_t);for(let j=0;j<D.length;j++){const ut=w[j];ut!==null&&(w[j]=null,D[j].disconnect(ut))}G=null,ct=null,A.reset(),e.setRenderTarget(_),M=null,y=null,v=null,l=null,L=null,yt.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(K.width,K.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){c=j,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){h=j,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(j){m=j},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(j){if(l=j,l!==null){if(_=e.getRenderTarget(),l.addEventListener("select",ot),l.addEventListener("selectstart",ot),l.addEventListener("selectend",ot),l.addEventListener("squeeze",ot),l.addEventListener("squeezestart",ot),l.addEventListener("squeezeend",ot),l.addEventListener("end",gt),l.addEventListener("inputsourceschange",_t),S.xrCompatible!==!0&&await i.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(K),l.renderState.layers===void 0){const ut={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,ut),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new wr(M.framebufferWidth,M.framebufferHeight,{format:bi,type:ma,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let ut=null,Et=null,xt=null;S.depth&&(xt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ut=S.stencil?Us:bs,Et=S.stencil?Ds:Cr);const Ht={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:c};v=new XRWebGLBinding(l,i),y=v.createProjectionLayer(Ht),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new wr(y.textureWidth,y.textureHeight,{format:bi,type:ma,depthTexture:new hv(y.textureWidth,y.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),yt.setContext(l),yt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function _t(j){for(let ut=0;ut<j.removed.length;ut++){const Et=j.removed[ut],xt=w.indexOf(Et);xt>=0&&(w[xt]=null,D[xt].disconnect(Et))}for(let ut=0;ut<j.added.length;ut++){const Et=j.added[ut];let xt=w.indexOf(Et);if(xt===-1){for(let Ft=0;Ft<D.length;Ft++)if(Ft>=w.length){w.push(Et),xt=Ft;break}else if(w[Ft]===null){w[Ft]=Et,xt=Ft;break}if(xt===-1)break}const Ht=D[xt];Ht&&Ht.connect(Et)}}const P=new J,Q=new J;function Z(j,ut,Et){P.setFromMatrixPosition(ut.matrixWorld),Q.setFromMatrixPosition(Et.matrixWorld);const xt=P.distanceTo(Q),Ht=ut.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,ie=Ht[14]/(Ht[10]-1),Pe=Ht[14]/(Ht[10]+1),fe=(Ht[9]+1)/Ht[5],Ye=(Ht[9]-1)/Ht[5],W=(Ht[8]-1)/Ht[0],Tn=(Ft[8]+1)/Ft[0],ue=ie*W,pe=ie*Tn,Zt=xt/(-W+Tn),Ue=Zt*-W;if(ut.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ue),j.translateZ(Zt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ht[10]===-1)j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const jt=ie+Zt,N=Pe+Zt,b=ue-Ue,nt=pe+(xt-Ue),ht=fe*Pe/N*jt,Mt=Ye*Pe/N*jt;j.projectionMatrix.makePerspective(b,nt,ht,Mt,jt,N),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function St(j,ut){ut===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ut.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(l===null)return;let ut=j.near,Et=j.far;A.texture!==null&&(A.depthNear>0&&(ut=A.depthNear),A.depthFar>0&&(Et=A.depthFar)),C.near=Y.near=z.near=ut,C.far=Y.far=z.far=Et,(G!==C.near||ct!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),G=C.near,ct=C.far),z.layers.mask=j.layers.mask|2,Y.layers.mask=j.layers.mask|4,C.layers.mask=z.layers.mask|Y.layers.mask;const xt=j.parent,Ht=C.cameras;St(C,xt);for(let Ft=0;Ft<Ht.length;Ft++)St(Ht[Ft],xt);Ht.length===2?Z(C,z,Y):C.projectionMatrix.copy(z.projectionMatrix),Tt(j,C,xt)};function Tt(j,ut,Et){Et===null?j.matrix.copy(ut.matrixWorld):(j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(ut.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=bd*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(y===null&&M===null))return p},this.setFoveation=function(j){p=j,y!==null&&(y.fixedFoveation=j),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=j)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(C)};let O=null;function it(j,ut){if(g=ut.getViewerPose(m||d),E=ut,g!==null){const Et=g.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let xt=!1;Et.length!==C.cameras.length&&(C.cameras.length=0,xt=!0);for(let Ft=0;Ft<Et.length;Ft++){const ie=Et[Ft];let Pe=null;if(M!==null)Pe=M.getViewport(ie);else{const Ye=v.getViewSubImage(y,ie);Pe=Ye.viewport,Ft===0&&(e.setRenderTargetTextures(L,Ye.colorTexture,y.ignoreDepthValues?void 0:Ye.depthStencilTexture),e.setRenderTarget(L))}let fe=U[Ft];fe===void 0&&(fe=new ni,fe.layers.enable(Ft),fe.viewport=new Xe,U[Ft]=fe),fe.matrix.fromArray(ie.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ie.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Ft===0&&(C.matrix.copy(fe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xt===!0&&C.cameras.push(fe)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Ft=v.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&A.init(e,Ft,l.renderState)}}for(let Et=0;Et<D.length;Et++){const xt=w[Et],Ht=D[Et];xt!==null&&Ht!==void 0&&Ht.update(xt,ut,m||d)}O&&O(j,ut),ut.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ut}),E=null}const yt=new fv;yt.setAnimationLoop(it),this.setAnimationLoop=function(j){O=j},this.dispose=function(){}}}const Sr=new Bi,W1=new Qe;function q1(o,e){function i(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,lv(o)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function l(S,_,L,D,w){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(S,_):_.isMeshToonMaterial?(c(S,_),v(S,_)):_.isMeshPhongMaterial?(c(S,_),g(S,_)):_.isMeshStandardMaterial?(c(S,_),y(S,_),_.isMeshPhysicalMaterial&&M(S,_,w)):_.isMeshMatcapMaterial?(c(S,_),E(S,_)):_.isMeshDepthMaterial?c(S,_):_.isMeshDistanceMaterial?(c(S,_),A(S,_)):_.isMeshNormalMaterial?c(S,_):_.isLineBasicMaterial?(d(S,_),_.isLineDashedMaterial&&h(S,_)):_.isPointsMaterial?p(S,_,L,D):_.isSpriteMaterial?m(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,i(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===Wn&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,i(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===Wn&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,i(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,i(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const L=e.get(_),D=L.envMap,w=L.envMapRotation;D&&(S.envMap.value=D,Sr.copy(w),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),S.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(Sr)),S.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,S.aoMapTransform))}function d(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform))}function h(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function p(S,_,L,D){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*L,S.scale.value=D*.5,_.map&&(S.map.value=_.map,i(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function m(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function g(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function v(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function y(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function M(S,_,L){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Wn&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,_){_.matcap&&(S.matcap.value=_.matcap)}function A(S,_){const L=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function j1(o,e,i,r){let l={},c={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,D){const w=D.program;r.uniformBlockBinding(L,w)}function m(L,D){let w=l[L.id];w===void 0&&(E(L),w=g(L),l[L.id]=w,L.addEventListener("dispose",S));const K=D.program;r.updateUBOMapping(L,K);const I=e.render.frame;c[L.id]!==I&&(y(L),c[L.id]=I)}function g(L){const D=v();L.__bindingPointIndex=D;const w=o.createBuffer(),K=L.__size,I=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,K,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,D,w),w}function v(){for(let L=0;L<h;L++)if(d.indexOf(L)===-1)return d.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const D=l[L.id],w=L.uniforms,K=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,D);for(let I=0,z=w.length;I<z;I++){const Y=Array.isArray(w[I])?w[I]:[w[I]];for(let U=0,C=Y.length;U<C;U++){const G=Y[U];if(M(G,I,U,K)===!0){const ct=G.__offset,ot=Array.isArray(G.value)?G.value:[G.value];let gt=0;for(let _t=0;_t<ot.length;_t++){const P=ot[_t],Q=A(P);typeof P=="number"||typeof P=="boolean"?(G.__data[0]=P,o.bufferSubData(o.UNIFORM_BUFFER,ct+gt,G.__data)):P.isMatrix3?(G.__data[0]=P.elements[0],G.__data[1]=P.elements[1],G.__data[2]=P.elements[2],G.__data[3]=0,G.__data[4]=P.elements[3],G.__data[5]=P.elements[4],G.__data[6]=P.elements[5],G.__data[7]=0,G.__data[8]=P.elements[6],G.__data[9]=P.elements[7],G.__data[10]=P.elements[8],G.__data[11]=0):(P.toArray(G.__data,gt),gt+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ct,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,D,w,K){const I=L.value,z=D+"_"+w;if(K[z]===void 0)return typeof I=="number"||typeof I=="boolean"?K[z]=I:K[z]=I.clone(),!0;{const Y=K[z];if(typeof I=="number"||typeof I=="boolean"){if(Y!==I)return K[z]=I,!0}else if(Y.equals(I)===!1)return Y.copy(I),!0}return!1}function E(L){const D=L.uniforms;let w=0;const K=16;for(let z=0,Y=D.length;z<Y;z++){const U=Array.isArray(D[z])?D[z]:[D[z]];for(let C=0,G=U.length;C<G;C++){const ct=U[C],ot=Array.isArray(ct.value)?ct.value:[ct.value];for(let gt=0,_t=ot.length;gt<_t;gt++){const P=ot[gt],Q=A(P),Z=w%K,St=Z%Q.boundary,Tt=Z+St;w+=St,Tt!==0&&K-Tt<Q.storage&&(w+=K-Tt),ct.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=w,w+=Q.storage}}}const I=w%K;return I>0&&(w+=K-I),L.__size=w,L.__cache={},this}function A(L){const D={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(D.boundary=4,D.storage=4):L.isVector2?(D.boundary=8,D.storage=8):L.isVector3||L.isColor?(D.boundary=16,D.storage=12):L.isVector4?(D.boundary=16,D.storage=16):L.isMatrix3?(D.boundary=48,D.storage=48):L.isMatrix4?(D.boundary=64,D.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),D}function S(L){const D=L.target;D.removeEventListener("dispose",S);const w=d.indexOf(D.__bindingPointIndex);d.splice(w,1),o.deleteBuffer(l[D.id]),delete l[D.id],delete c[D.id]}function _(){for(const L in l)o.deleteBuffer(l[L]);d=[],l={},c={}}return{bind:p,update:m,dispose:_}}class Y1{constructor(e={}){const{canvas:i=zS(),context:r=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=d;const E=new Uint32Array(4),A=new Int32Array(4);let S=null,_=null;const L=[],D=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pi,this.toneMapping=Za,this.toneMappingExposure=1;const w=this;let K=!1,I=0,z=0,Y=null,U=-1,C=null;const G=new Xe,ct=new Xe;let ot=null;const gt=new Me(0);let _t=0,P=i.width,Q=i.height,Z=1,St=null,Tt=null;const O=new Xe(0,0,P,Q),it=new Xe(0,0,P,Q);let yt=!1;const j=new Pd;let ut=!1,Et=!1;const xt=new Qe,Ht=new Qe,Ft=new J,ie=new Xe,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function Ye(){return Y===null?Z:1}let W=r;function Tn(R,k){return i.getContext(R,k)}try{const R={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Cd}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Lt,!1),W===null){const k="webgl2";if(W=Tn(k,R),W===null)throw Tn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ue,pe,Zt,Ue,jt,N,b,nt,ht,Mt,pt,Xt,Ut,zt,me,At,Pt,Yt,Wt,Ot,$t,re,Be,V;function Rt(){ue=new $T(W),ue.init(),re=new I1(W,ue),pe=new qT(W,ue,e,re),Zt=new z1(W,ue),pe.reverseDepthBuffer&&y&&Zt.buffers.depth.setReversed(!0),Ue=new nb(W),jt=new y1,N=new B1(W,ue,Zt,jt,pe,re,Ue),b=new YT(w),nt=new JT(w),ht=new lM(W),Be=new XT(W,ht),Mt=new tb(W,ht,Ue,Be),pt=new ab(W,Mt,ht,Ue),Wt=new ib(W,pe,N),At=new jT(jt),Xt=new x1(w,b,nt,ue,pe,Be,At),Ut=new q1(w,jt),zt=new M1,me=new C1(ue),Yt=new kT(w,b,nt,Zt,pt,M,p),Pt=new N1(w,pt,pe),V=new j1(W,Ue,pe,Zt),Ot=new WT(W,ue,Ue),$t=new eb(W,ue,Ue),Ue.programs=Xt.programs,w.capabilities=pe,w.extensions=ue,w.properties=jt,w.renderLists=zt,w.shadowMap=Pt,w.state=Zt,w.info=Ue}Rt();const lt=new X1(w,W);this.xr=lt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(P,Q,!1))},this.getSize=function(R){return R.set(P,Q)},this.setSize=function(R,k,rt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=R,Q=k,i.width=Math.floor(R*Z),i.height=Math.floor(k*Z),rt===!0&&(i.style.width=R+"px",i.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(P*Z,Q*Z).floor()},this.setDrawingBufferSize=function(R,k,rt){P=R,Q=k,Z=rt,i.width=Math.floor(R*rt),i.height=Math.floor(k*rt),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(G)},this.getViewport=function(R){return R.copy(O)},this.setViewport=function(R,k,rt,at){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,k,rt,at),Zt.viewport(G.copy(O).multiplyScalar(Z).round())},this.getScissor=function(R){return R.copy(it)},this.setScissor=function(R,k,rt,at){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,k,rt,at),Zt.scissor(ct.copy(it).multiplyScalar(Z).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){Zt.setScissorTest(yt=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){Tt=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,k=!0,rt=!0){let at=0;if(R){let X=!1;if(Y!==null){const bt=Y.texture.format;X=bt===zd||bt===Od||bt===Nd}if(X){const bt=Y.texture.type,wt=bt===ma||bt===Cr||bt===Vo||bt===Ds||bt===Ud||bt===Ld,Dt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),ee=Dt.r,Qt=Dt.g,Bt=Dt.b;wt?(E[0]=ee,E[1]=Qt,E[2]=Bt,E[3]=Gt,W.clearBufferuiv(W.COLOR,0,E)):(A[0]=ee,A[1]=Qt,A[2]=Bt,A[3]=Gt,W.clearBufferiv(W.COLOR,0,A))}else at|=W.COLOR_BUFFER_BIT}k&&(at|=W.DEPTH_BUFFER_BIT),rt&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Lt,!1),zt.dispose(),me.dispose(),jt.dispose(),b.dispose(),nt.dispose(),pt.dispose(),Be.dispose(),V.dispose(),Xt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Bs),lt.removeEventListener("sessionend",Is),Ci.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),K=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),K=!1;const R=Ue.autoReset,k=Pt.enabled,rt=Pt.autoUpdate,at=Pt.needsUpdate,X=Pt.type;Rt(),Ue.autoReset=R,Pt.enabled=k,Pt.autoUpdate=rt,Pt.needsUpdate=at,Pt.type=X}function Lt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function te(R){const k=R.target;k.removeEventListener("dispose",te),Ze(k)}function Ze(R){cn(R),jt.remove(R)}function cn(R){const k=jt.get(R).programs;k!==void 0&&(k.forEach(function(rt){Xt.releaseProgram(rt)}),R.isShaderMaterial&&Xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,rt,at,X,bt){k===null&&(k=Pe);const wt=X.isMesh&&X.matrixWorld.determinant()<0,Dt=Hs(R,k,rt,at,X);Zt.setMaterial(at,wt);let Gt=rt.index,ee=1;if(at.wireframe===!0){if(Gt=Mt.getWireframeAttribute(rt),Gt===void 0)return;ee=2}const Qt=rt.drawRange,Bt=rt.attributes.position;let Se=Qt.start*ee,Le=(Qt.start+Qt.count)*ee;bt!==null&&(Se=Math.max(Se,bt.start*ee),Le=Math.min(Le,(bt.start+bt.count)*ee)),Gt!==null?(Se=Math.max(Se,0),Le=Math.min(Le,Gt.count)):Bt!=null&&(Se=Math.max(Se,0),Le=Math.min(Le,Bt.count));const Ie=Le-Se;if(Ie<0||Ie===1/0)return;Be.setup(X,at,Dt,rt,Gt);let bn,ve=Ot;if(Gt!==null&&(bn=ht.get(Gt),ve=$t,ve.setIndex(bn)),X.isMesh)at.wireframe===!0?(Zt.setLineWidth(at.wireframeLinewidth*Ye()),ve.setMode(W.LINES)):ve.setMode(W.TRIANGLES);else if(X.isLine){let Vt=at.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*Ye()),X.isLineSegments?ve.setMode(W.LINES):X.isLineLoop?ve.setMode(W.LINE_LOOP):ve.setMode(W.LINE_STRIP)}else X.isPoints?ve.setMode(W.POINTS):X.isSprite&&ve.setMode(W.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ve.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Vt=X._multiDrawStarts,un=X._multiDrawCounts,ae=X._multiDrawCount,On=Gt?ht.get(Gt).bytesPerElement:1,ga=jt.get(at).currentProgram.getUniforms();for(let xn=0;xn<ae;xn++)ga.setValue(W,"_gl_DrawID",xn),ve.render(Vt[xn]/On,un[xn])}else if(X.isInstancedMesh)ve.renderInstances(Se,Ie,X.count);else if(rt.isInstancedBufferGeometry){const Vt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,un=Math.min(rt.instanceCount,Vt);ve.renderInstances(Se,Ie,un)}else ve.render(Se,Ie)};function Ee(R,k,rt){R.transparent===!0&&R.side===fa&&R.forceSinglePass===!1?(R.side=Wn,R.needsUpdate=!0,Je(R,k,rt),R.side=Ka,R.needsUpdate=!0,Je(R,k,rt),R.side=fa):Je(R,k,rt)}this.compile=function(R,k,rt=null){rt===null&&(rt=R),_=me.get(rt),_.init(k),D.push(_),rt.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),R!==rt&&R.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights();const at=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const bt=X.material;if(bt)if(Array.isArray(bt))for(let wt=0;wt<bt.length;wt++){const Dt=bt[wt];Ee(Dt,rt,X),at.add(Dt)}else Ee(bt,rt,X),at.add(bt)}),D.pop(),_=null,at},this.compileAsync=function(R,k,rt=null){const at=this.compile(R,k,rt);return new Promise(X=>{function bt(){if(at.forEach(function(wt){jt.get(wt).currentProgram.isReady()&&at.delete(wt)}),at.size===0){X(R);return}setTimeout(bt,10)}ue.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let _n=null;function mi(R){_n&&_n(R)}function Bs(){Ci.stop()}function Is(){Ci.start()}const Ci=new fv;Ci.setAnimationLoop(mi),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(R){_n=R,lt.setAnimationLoop(R),R===null?Ci.stop():Ci.start()},lt.addEventListener("sessionstart",Bs),lt.addEventListener("sessionend",Is),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,k,Y),_=me.get(R,D.length),_.init(k),D.push(_),Ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),j.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ut=At.init(this.clippingPlanes,Et),S=zt.get(R,L.length),S.init(),L.push(S),lt.enabled===!0&&lt.isPresenting===!0){const bt=w.xr.getDepthSensingMesh();bt!==null&&Ja(bt,k,-1/0,w.sortObjects)}Ja(R,k,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(St,Tt),fe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,fe&&Yt.addToRenderList(S,R),this.info.render.frame++,ut===!0&&At.beginShadows();const rt=_.state.shadowsArray;Pt.render(rt,R,k),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=S.opaque,X=S.transmissive;if(_.setupLights(),k.isArrayCamera){const bt=k.cameras;if(X.length>0)for(let wt=0,Dt=bt.length;wt<Dt;wt++){const Gt=bt[wt];Fs(at,X,R,Gt)}fe&&Yt.render(R);for(let wt=0,Dt=bt.length;wt<Dt;wt++){const Gt=bt[wt];Dr(S,R,Gt,Gt.viewport)}}else X.length>0&&Fs(at,X,R,k),fe&&Yt.render(R),Dr(S,R,k);Y!==null&&(N.updateMultisampleRenderTarget(Y),N.updateRenderTargetMipmap(Y)),R.isScene===!0&&R.onAfterRender(w,R,k),Be.resetDefaultState(),U=-1,C=null,D.pop(),D.length>0?(_=D[D.length-1],ut===!0&&At.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Ja(R,k,rt,at){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){at&&ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ht);const wt=pt.update(R),Dt=R.material;Dt.visible&&S.push(R,wt,Dt,rt,ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){const wt=pt.update(R),Dt=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ie.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ie.copy(wt.boundingSphere.center)),ie.applyMatrix4(R.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let ee=0,Qt=Gt.length;ee<Qt;ee++){const Bt=Gt[ee],Se=Dt[Bt.materialIndex];Se&&Se.visible&&S.push(R,wt,Se,rt,ie.z,Bt)}}else Dt.visible&&S.push(R,wt,Dt,rt,ie.z,null)}}const bt=R.children;for(let wt=0,Dt=bt.length;wt<Dt;wt++)Ja(bt[wt],k,rt,at)}function Dr(R,k,rt,at){const X=R.opaque,bt=R.transmissive,wt=R.transparent;_.setupLightsView(rt),ut===!0&&At.setGlobalState(w.clippingPlanes,rt),at&&Zt.viewport(G.copy(at)),X.length>0&&$a(X,k,rt),bt.length>0&&$a(bt,k,rt),wt.length>0&&$a(wt,k,rt),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Fs(R,k,rt,at){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[at.id]===void 0&&(_.state.transmissionRenderTarget[at.id]=new wr(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?ko:ma,minFilter:Rr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const bt=_.state.transmissionRenderTarget[at.id],wt=at.viewport||G;bt.setSize(wt.z,wt.w);const Dt=w.getRenderTarget();w.setRenderTarget(bt),w.getClearColor(gt),_t=w.getClearAlpha(),_t<1&&w.setClearColor(16777215,.5),w.clear(),fe&&Yt.render(rt);const Gt=w.toneMapping;w.toneMapping=Za;const ee=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),_.setupLightsView(at),ut===!0&&At.setGlobalState(w.clippingPlanes,at),$a(R,rt,at),N.updateMultisampleRenderTarget(bt),N.updateRenderTargetMipmap(bt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,Se=k.length;Bt<Se;Bt++){const Le=k[Bt],Ie=Le.object,bn=Le.geometry,ve=Le.material,Vt=Le.group;if(ve.side===fa&&Ie.layers.test(at.layers)){const un=ve.side;ve.side=Wn,ve.needsUpdate=!0,gi(Ie,rt,at,bn,ve,Vt),ve.side=un,ve.needsUpdate=!0,Qt=!0}}Qt===!0&&(N.updateMultisampleRenderTarget(bt),N.updateRenderTargetMipmap(bt))}w.setRenderTarget(Dt),w.setClearColor(gt,_t),ee!==void 0&&(at.viewport=ee),w.toneMapping=Gt}function $a(R,k,rt){const at=k.isScene===!0?k.overrideMaterial:null;for(let X=0,bt=R.length;X<bt;X++){const wt=R[X],Dt=wt.object,Gt=wt.geometry,ee=at===null?wt.material:at,Qt=wt.group;Dt.layers.test(rt.layers)&&gi(Dt,k,rt,Gt,ee,Qt)}}function gi(R,k,rt,at,X,bt){R.onBeforeRender(w,k,rt,at,X,bt),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(w,k,rt,at,R,bt),X.transparent===!0&&X.side===fa&&X.forceSinglePass===!1?(X.side=Wn,X.needsUpdate=!0,w.renderBufferDirect(rt,k,at,X,R,bt),X.side=Ka,X.needsUpdate=!0,w.renderBufferDirect(rt,k,at,X,R,bt),X.side=fa):w.renderBufferDirect(rt,k,at,X,R,bt),R.onAfterRender(w,k,rt,at,X,bt)}function Je(R,k,rt){k.isScene!==!0&&(k=Pe);const at=jt.get(R),X=_.state.lights,bt=_.state.shadowsArray,wt=X.state.version,Dt=Xt.getParameters(R,X.state,bt,k,rt),Gt=Xt.getProgramCacheKey(Dt);let ee=at.programs;at.environment=R.isMeshStandardMaterial?k.environment:null,at.fog=k.fog,at.envMap=(R.isMeshStandardMaterial?nt:b).get(R.envMap||at.environment),at.envMapRotation=at.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,ee===void 0&&(R.addEventListener("dispose",te),ee=new Map,at.programs=ee);let Qt=ee.get(Gt);if(Qt!==void 0){if(at.currentProgram===Qt&&at.lightsStateVersion===wt)return Fi(R,Dt),Qt}else Dt.uniforms=Xt.getUniforms(R),R.onBeforeCompile(Dt,w),Qt=Xt.acquireProgram(Dt,Gt),ee.set(Gt,Qt),at.uniforms=Dt.uniforms;const Bt=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=At.uniform),Fi(R,Dt),at.needsLights=qc(R),at.lightsStateVersion=wt,at.needsLights&&(Bt.ambientLightColor.value=X.state.ambient,Bt.lightProbe.value=X.state.probe,Bt.directionalLights.value=X.state.directional,Bt.directionalLightShadows.value=X.state.directionalShadow,Bt.spotLights.value=X.state.spot,Bt.spotLightShadows.value=X.state.spotShadow,Bt.rectAreaLights.value=X.state.rectArea,Bt.ltc_1.value=X.state.rectAreaLTC1,Bt.ltc_2.value=X.state.rectAreaLTC2,Bt.pointLights.value=X.state.point,Bt.pointLightShadows.value=X.state.pointShadow,Bt.hemisphereLights.value=X.state.hemi,Bt.directionalShadowMap.value=X.state.directionalShadowMap,Bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Bt.spotShadowMap.value=X.state.spotShadowMap,Bt.spotLightMatrix.value=X.state.spotLightMatrix,Bt.spotLightMap.value=X.state.spotLightMap,Bt.pointShadowMap.value=X.state.pointShadowMap,Bt.pointShadowMatrix.value=X.state.pointShadowMatrix),at.currentProgram=Qt,at.uniformsList=null,Qt}function vn(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=Oc.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Fi(R,k){const rt=jt.get(R);rt.outputColorSpace=k.outputColorSpace,rt.batching=k.batching,rt.batchingColor=k.batchingColor,rt.instancing=k.instancing,rt.instancingColor=k.instancingColor,rt.instancingMorph=k.instancingMorph,rt.skinning=k.skinning,rt.morphTargets=k.morphTargets,rt.morphNormals=k.morphNormals,rt.morphColors=k.morphColors,rt.morphTargetsCount=k.morphTargetsCount,rt.numClippingPlanes=k.numClippingPlanes,rt.numIntersection=k.numClipIntersection,rt.vertexAlphas=k.vertexAlphas,rt.vertexTangents=k.vertexTangents,rt.toneMapping=k.toneMapping}function Hs(R,k,rt,at,X){k.isScene!==!0&&(k=Pe),N.resetTextureUnits();const bt=k.fog,wt=at.isMeshStandardMaterial?k.environment:null,Dt=Y===null?w.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ns,Gt=(at.isMeshStandardMaterial?nt:b).get(at.envMap||wt),ee=at.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Qt=!!rt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Bt=!!rt.morphAttributes.position,Se=!!rt.morphAttributes.normal,Le=!!rt.morphAttributes.color;let Ie=Za;at.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ie=w.toneMapping);const bn=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ve=bn!==void 0?bn.length:0,Vt=jt.get(at),un=_.state.lights;if(ut===!0&&(Et===!0||R!==C)){const An=R===C&&at.id===U;At.setState(at,R,An)}let ae=!1;at.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==un.state.version||Vt.outputColorSpace!==Dt||X.isBatchedMesh&&Vt.batching===!1||!X.isBatchedMesh&&Vt.batching===!0||X.isBatchedMesh&&Vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Vt.instancing===!1||!X.isInstancedMesh&&Vt.instancing===!0||X.isSkinnedMesh&&Vt.skinning===!1||!X.isSkinnedMesh&&Vt.skinning===!0||X.isInstancedMesh&&Vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Vt.instancingMorph===!1&&X.morphTexture!==null||Vt.envMap!==Gt||at.fog===!0&&Vt.fog!==bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==ee||Vt.vertexTangents!==Qt||Vt.morphTargets!==Bt||Vt.morphNormals!==Se||Vt.morphColors!==Le||Vt.toneMapping!==Ie||Vt.morphTargetsCount!==ve)&&(ae=!0):(ae=!0,Vt.__version=at.version);let On=Vt.currentProgram;ae===!0&&(On=Je(at,k,X));let ga=!1,xn=!1,_a=!1;const we=On.getUniforms(),ii=Vt.uniforms;if(Zt.useProgram(On.program)&&(ga=!0,xn=!0,_a=!0),at.id!==U&&(U=at.id,xn=!0),ga||C!==R){Zt.buffers.depth.getReversed()?(xt.copy(R.projectionMatrix),BS(xt),IS(xt),we.setValue(W,"projectionMatrix",xt)):we.setValue(W,"projectionMatrix",R.projectionMatrix),we.setValue(W,"viewMatrix",R.matrixWorldInverse);const _i=we.map.cameraPosition;_i!==void 0&&_i.setValue(W,Ft.setFromMatrixPosition(R.matrixWorld)),pe.logarithmicDepthBuffer&&we.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&we.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,xn=!0,_a=!0)}if(X.isSkinnedMesh){we.setOptional(W,X,"bindMatrix"),we.setOptional(W,X,"bindMatrixInverse");const An=X.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),we.setValue(W,"boneTexture",An.boneTexture,N))}X.isBatchedMesh&&(we.setOptional(W,X,"batchingTexture"),we.setValue(W,"batchingTexture",X._matricesTexture,N),we.setOptional(W,X,"batchingIdTexture"),we.setValue(W,"batchingIdTexture",X._indirectTexture,N),we.setOptional(W,X,"batchingColorTexture"),X._colorsTexture!==null&&we.setValue(W,"batchingColorTexture",X._colorsTexture,N));const pn=rt.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Wt.update(X,rt,On),(xn||Vt.receiveShadow!==X.receiveShadow)&&(Vt.receiveShadow=X.receiveShadow,we.setValue(W,"receiveShadow",X.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(ii.envMap.value=Gt,ii.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&k.environment!==null&&(ii.envMapIntensity.value=k.environmentIntensity),xn&&(we.setValue(W,"toneMappingExposure",w.toneMappingExposure),Vt.needsLights&&Wc(ii,_a),bt&&at.fog===!0&&Ut.refreshFogUniforms(ii,bt),Ut.refreshMaterialUniforms(ii,at,Z,Q,_.state.transmissionRenderTarget[R.id]),Oc.upload(W,vn(Vt),ii,N)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Oc.upload(W,vn(Vt),ii,N),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&we.setValue(W,"center",X.center),we.setValue(W,"modelViewMatrix",X.modelViewMatrix),we.setValue(W,"normalMatrix",X.normalMatrix),we.setValue(W,"modelMatrix",X.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const An=at.uniformsGroups;for(let _i=0,ai=An.length;_i<ai;_i++){const Hi=An[_i];V.update(Hi,On),V.bind(Hi,On)}}return On}function Wc(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function qc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,k,rt){jt.get(R.texture).__webglTexture=k,jt.get(R.depthTexture).__webglTexture=rt;const at=jt.get(R);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=rt===void 0,at.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,k){const rt=jt.get(R);rt.__webglFramebuffer=k,rt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,rt=0){Y=R,I=k,z=rt;let at=!0,X=null,bt=!1,wt=!1;if(R){const Gt=jt.get(R);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(W.FRAMEBUFFER,null),at=!1;else if(Gt.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(Gt.__hasExternalTextures)N.rebindTextures(R,jt.get(R.texture).__webglTexture,jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Bt=R.depthTexture;if(Gt.__boundDepthTexture!==Bt){if(Bt!==null&&jt.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}const ee=R.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(wt=!0);const Qt=jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[k])?X=Qt[k][rt]:X=Qt[k],bt=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?X=jt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?X=Qt[rt]:X=Qt,G.copy(R.viewport),ct.copy(R.scissor),ot=R.scissorTest}else G.copy(O).multiplyScalar(Z).floor(),ct.copy(it).multiplyScalar(Z).floor(),ot=yt;if(Zt.bindFramebuffer(W.FRAMEBUFFER,X)&&at&&Zt.drawBuffers(R,X),Zt.viewport(G),Zt.scissor(ct),Zt.setScissorTest(ot),bt){const Gt=jt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,Gt.__webglTexture,rt)}else if(wt){const Gt=jt.get(R.texture),ee=k||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Gt.__webglTexture,rt||0,ee)}U=-1},this.readRenderTargetPixels=function(R,k,rt,at,X,bt,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Zt.bindFramebuffer(W.FRAMEBUFFER,Dt);try{const Gt=R.texture,ee=Gt.format,Qt=Gt.type;if(!pe.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-at&&rt>=0&&rt<=R.height-X&&W.readPixels(k,rt,at,X,re.convert(ee),re.convert(Qt),bt)}finally{const Gt=Y!==null?jt.get(Y).__webglFramebuffer:null;Zt.bindFramebuffer(W.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,k,rt,at,X,bt,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=R.texture,ee=Gt.format,Qt=Gt.type;if(!pe.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=R.width-at&&rt>=0&&rt<=R.height-X){Zt.bindFramebuffer(W.FRAMEBUFFER,Dt);const Bt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Bt),W.bufferData(W.PIXEL_PACK_BUFFER,bt.byteLength,W.STREAM_READ),W.readPixels(k,rt,at,X,re.convert(ee),re.convert(Qt),0);const Se=Y!==null?jt.get(Y).__webglFramebuffer:null;Zt.bindFramebuffer(W.FRAMEBUFFER,Se);const Le=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await PS(W,Le,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Bt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,bt),W.deleteBuffer(Bt),W.deleteSync(Le),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,k=null,rt=0){R.isTexture!==!0&&(Fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,R=arguments[1]);const at=Math.pow(2,-rt),X=Math.floor(R.image.width*at),bt=Math.floor(R.image.height*at),wt=k!==null?k.x:0,Dt=k!==null?k.y:0;N.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,rt,0,0,wt,Dt,X,bt),Zt.unbindTexture()},this.copyTextureToTexture=function(R,k,rt=null,at=null,X=0){R.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,R=arguments[1],k=arguments[2],X=arguments[3]||0,rt=null);let bt,wt,Dt,Gt,ee,Qt,Bt,Se,Le;const Ie=R.isCompressedTexture?R.mipmaps[X]:R.image;rt!==null?(bt=rt.max.x-rt.min.x,wt=rt.max.y-rt.min.y,Dt=rt.isBox3?rt.max.z-rt.min.z:1,Gt=rt.min.x,ee=rt.min.y,Qt=rt.isBox3?rt.min.z:0):(bt=Ie.width,wt=Ie.height,Dt=Ie.depth||1,Gt=0,ee=0,Qt=0),at!==null?(Bt=at.x,Se=at.y,Le=at.z):(Bt=0,Se=0,Le=0);const bn=re.convert(k.format),ve=re.convert(k.type);let Vt;k.isData3DTexture?(N.setTexture3D(k,0),Vt=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(N.setTexture2DArray(k,0),Vt=W.TEXTURE_2D_ARRAY):(N.setTexture2D(k,0),Vt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);const un=W.getParameter(W.UNPACK_ROW_LENGTH),ae=W.getParameter(W.UNPACK_IMAGE_HEIGHT),On=W.getParameter(W.UNPACK_SKIP_PIXELS),ga=W.getParameter(W.UNPACK_SKIP_ROWS),xn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ie.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ie.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Gt),W.pixelStorei(W.UNPACK_SKIP_ROWS,ee),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Qt);const _a=R.isDataArrayTexture||R.isData3DTexture,we=k.isDataArrayTexture||k.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const ii=jt.get(R),pn=jt.get(k),An=jt.get(ii.__renderTarget),_i=jt.get(pn.__renderTarget);Zt.bindFramebuffer(W.READ_FRAMEBUFFER,An.__webglFramebuffer),Zt.bindFramebuffer(W.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let ai=0;ai<Dt;ai++)_a&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,jt.get(R).__webglTexture,X,Qt+ai),R.isDepthTexture?(we&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,jt.get(k).__webglTexture,X,Le+ai),W.blitFramebuffer(Gt,ee,bt,wt,Bt,Se,bt,wt,W.DEPTH_BUFFER_BIT,W.NEAREST)):we?W.copyTexSubImage3D(Vt,X,Bt,Se,Le+ai,Gt,ee,bt,wt):W.copyTexSubImage2D(Vt,X,Bt,Se,Le+ai,Gt,ee,bt,wt);Zt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else we?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Vt,X,Bt,Se,Le,bt,wt,Dt,bn,ve,Ie.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,X,Bt,Se,Le,bt,wt,Dt,bn,Ie.data):W.texSubImage3D(Vt,X,Bt,Se,Le,bt,wt,Dt,bn,ve,Ie):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,X,Bt,Se,bt,wt,bn,ve,Ie.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,X,Bt,Se,Ie.width,Ie.height,bn,Ie.data):W.texSubImage2D(W.TEXTURE_2D,X,Bt,Se,bt,wt,bn,ve,Ie);W.pixelStorei(W.UNPACK_ROW_LENGTH,un),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ae),W.pixelStorei(W.UNPACK_SKIP_PIXELS,On),W.pixelStorei(W.UNPACK_SKIP_ROWS,ga),W.pixelStorei(W.UNPACK_SKIP_IMAGES,xn),X===0&&k.generateMipmaps&&W.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(R,k,rt=null,at=null,X=0){return R.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,at=arguments[1]||null,R=arguments[2],k=arguments[3],X=arguments[4]||0),Fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,k,rt,at,X)},this.initRenderTarget=function(R){jt.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),Zt.unbindTexture()},this.resetState=function(){I=0,z=0,Y=null,Zt.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Te._getDrawingBufferColorSpace(e),i.unpackColorSpace=Te._getUnpackColorSpace()}}class Z1 extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class _v extends zs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ic=new J,Fc=new J,w0=new Qe,Po=new nv,bc=new Vc,Oh=new J,D0=new J;class K1 extends Nn{constructor(e=new Ii,i=new _v){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,c=i.count;l<c;l++)Ic.fromBufferAttribute(i,l-1),Fc.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Ic.distanceTo(Fc);e.setAttribute("lineDistance",new Ri(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),bc.copy(r.boundingSphere),bc.applyMatrix4(l),bc.radius+=c,e.ray.intersectsSphere(bc)===!1)return;w0.copy(l).invert(),Po.copy(e.ray).applyMatrix4(w0);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=r.index,y=r.attributes.position;if(g!==null){const M=Math.max(0,d.start),E=Math.min(g.count,d.start+d.count);for(let A=M,S=E-1;A<S;A+=m){const _=g.getX(A),L=g.getX(A+1),D=Ac(this,e,Po,p,_,L);D&&i.push(D)}if(this.isLineLoop){const A=g.getX(E-1),S=g.getX(M),_=Ac(this,e,Po,p,A,S);_&&i.push(_)}}else{const M=Math.max(0,d.start),E=Math.min(y.count,d.start+d.count);for(let A=M,S=E-1;A<S;A+=m){const _=Ac(this,e,Po,p,A,A+1);_&&i.push(_)}if(this.isLineLoop){const A=Ac(this,e,Po,p,E-1,M);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Ac(o,e,i,r,l,c){const d=o.geometry.attributes.position;if(Ic.fromBufferAttribute(d,l),Fc.fromBufferAttribute(d,c),i.distanceSqToSegment(Ic,Fc,Oh,D0)>r)return;Oh.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Oh);if(!(p<e.near||p>e.far))return{distance:p,point:D0.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}class Id extends Ii{constructor(e=1,i=32,r=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(d+h,Math.PI);let m=0;const g=[],v=new J,y=new J,M=[],E=[],A=[],S=[];for(let _=0;_<=r;_++){const L=[],D=_/r;let w=0;_===0&&d===0?w=.5/i:_===r&&p===Math.PI&&(w=-.5/i);for(let K=0;K<=i;K++){const I=K/i;v.x=-e*Math.cos(l+I*c)*Math.sin(d+D*h),v.y=e*Math.cos(d+D*h),v.z=e*Math.sin(l+I*c)*Math.sin(d+D*h),E.push(v.x,v.y,v.z),y.copy(v).normalize(),A.push(y.x,y.y,y.z),S.push(I+w,1-D),L.push(m++)}g.push(L)}for(let _=0;_<r;_++)for(let L=0;L<i;L++){const D=g[_][L+1],w=g[_][L],K=g[_+1][L],I=g[_+1][L+1];(_!==0||d>0)&&M.push(D,w,I),(_!==r-1||p<Math.PI)&&M.push(w,K,I)}this.setIndex(M),this.setAttribute("position",new Ri(E,3)),this.setAttribute("normal",new Ri(A,3)),this.setAttribute("uv",new Ri(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Id(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Q1 extends zs{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Me(16777215),this.specular=new Me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Q0,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vv extends Nn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const zh=new Qe,U0=new J,L0=new J;class J1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pd,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;U0.setFromMatrixPosition(e.matrixWorld),i.position.copy(U0),L0.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(L0),i.updateMatrixWorld(),zh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const N0=new Qe,Bo=new J,Ph=new J;class $1 extends J1{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(e,i=0){const r=this.camera,l=this.matrix,c=e.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),Bo.setFromMatrixPosition(e.matrixWorld),r.position.copy(Bo),Ph.copy(r.position),Ph.add(this._cubeDirections[i]),r.up.copy(this._cubeUps[i]),r.lookAt(Ph),r.updateMatrixWorld(),l.makeTranslation(-Bo.x,-Bo.y,-Bo.z),N0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(N0)}}class tA extends vv{constructor(e,i,r=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=l,this.shadow=new $1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class eA extends vv{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cd);const nA=({graphPath:o,onNodeClick:e})=>{var y;const i=Dn.useRef(null),r=Dn.useRef(null),l=Dn.useRef(null),c=Dn.useRef(null),d=Dn.useRef([]),h=Dn.useRef([]),[p,m]=Dn.useState(null);Dn.useEffect(()=>{if(!i.current||!o)return;const M=new Z1;M.background=new Me(658970),r.current=M;const E=i.current.clientWidth,A=i.current.clientHeight,S=new ni(75,E/A,.1,1e3);S.position.z=50,l.current=S;const _=new Y1({antialias:!0});_.setSize(E,A),_.setPixelRatio(window.devicePixelRatio),i.current.appendChild(_.domElement),c.current=_;const L=new eA(16777215,.6);M.add(L);const D=new tA(16777215,.8);D.position.set(10,10,10),M.add(D),g(o);let w;const K=()=>{w=requestAnimationFrame(K),v(),S.position.x=Math.sin(Date.now()*1e-4)*50,S.position.z=Math.cos(Date.now()*1e-4)*50,S.lookAt(0,0,0),_.render(M,S)};K();const I=()=>{if(!i.current)return;const z=i.current.clientWidth,Y=i.current.clientHeight;S.aspect=z/Y,S.updateProjectionMatrix(),_.setSize(z,Y)};return window.addEventListener("resize",I),()=>{cancelAnimationFrame(w),window.removeEventListener("resize",I),i.current&&_.domElement&&i.current.removeChild(_.domElement),_.dispose()}},[o]);const g=M=>{const E=r.current;if(!E||!(M!=null&&M.nodes))return;d.current.forEach(S=>E.remove(S.mesh)),h.current.forEach(S=>E.remove(S.line)),d.current=[],h.current=[];const A={pedestrian:16739179,vehicle:5164484,cyclist:16770669,driver_action:13104228,camera_view:9822675,lane_marker:15958401,traffic_sign:11179738,lidar_point:16562899};M.nodes.forEach((S,_)=>{const L=A[S.type]||16777215,D=new Id(1.5,32,32),w=new Q1({color:L,emissive:L,emissiveIntensity:.2,shininess:100}),K=new zi(D,w),I=_/M.nodes.length*Math.PI*2,z=20;K.position.x=Math.cos(I)*z,K.position.y=Math.sin(I)*z,K.position.z=(Math.random()-.5)*10,K.userData={node:S,velocity:new J},E.add(K),d.current.push({mesh:K,data:S})}),M.edges&&M.edges.forEach(S=>{const _=d.current.find(D=>D.data.id===S.source),L=d.current.find(D=>D.data.id===S.target);if(_&&L){const D=new Ii().setFromPoints([_.mesh.position,L.mesh.position]),w=new _v({color:4886754,transparent:!0,opacity:.6}),K=new K1(D,w);E.add(K),h.current.push({line:K,source:_.mesh,target:L.mesh})}})},v=()=>{const M=d.current,E=h.current;if(M.length===0)return;const A=100,S=.01,_=.9;M.forEach(({mesh:L})=>{L.userData.force=new J});for(let L=0;L<M.length;L++)for(let D=L+1;D<M.length;D++){const w=M[L].mesh,K=M[D].mesh,I=new J().subVectors(w.position,K.position),z=I.length();if(z>0&&z<30){const Y=A/(z*z);I.normalize().multiplyScalar(Y),w.userData.force.add(I),K.userData.force.sub(I)}}E.forEach(({source:L,target:D})=>{const w=new J().subVectors(D.position,L.position),I=w.length()*S;w.normalize().multiplyScalar(I),L.userData.force.add(w),D.userData.force.sub(w)}),M.forEach(({mesh:L})=>{const D=new J().copy(L.position).multiplyScalar(-.001);L.userData.force.add(D)}),M.forEach(({mesh:L})=>{L.userData.velocity.add(L.userData.force),L.userData.velocity.multiplyScalar(_),L.position.add(L.userData.velocity);const D=30;L.position.x=Math.max(-D,Math.min(D,L.position.x)),L.position.y=Math.max(-D,Math.min(D,L.position.y)),L.position.z=Math.max(-D,Math.min(D,L.position.z))}),E.forEach(({line:L,source:D,target:w})=>{const K=L.geometry.attributes.position.array;K[0]=D.position.x,K[1]=D.position.y,K[2]=D.position.z,K[3]=w.position.x,K[4]=w.position.y,K[5]=w.position.z,L.geometry.attributes.position.needsUpdate=!0})};return!o||!o.nodes||o.nodes.length===0?F.jsxs("div",{style:kn.emptyState,children:[F.jsx("p",{children:"No graph path to visualize"}),F.jsx("p",{style:kn.hint,children:"Run a query to see the knowledge graph traversal"})]}):F.jsxs("div",{style:kn.container,children:[F.jsx("div",{ref:i,style:kn.canvas}),F.jsxs("div",{style:kn.legend,children:[F.jsx("h4",{children:"Entity Types"}),F.jsxs("div",{style:kn.legendItem,children:[F.jsx("div",{style:{...kn.legendColor,background:"#ff6b6b"}}),F.jsx("span",{children:"Pedestrian"})]}),F.jsxs("div",{style:kn.legendItem,children:[F.jsx("div",{style:{...kn.legendColor,background:"#4ecdc4"}}),F.jsx("span",{children:"Vehicle"})]}),F.jsxs("div",{style:kn.legendItem,children:[F.jsx("div",{style:{...kn.legendColor,background:"#ffe66d"}}),F.jsx("span",{children:"Cyclist"})]}),F.jsxs("div",{style:kn.legendItem,children:[F.jsx("div",{style:{...kn.legendColor,background:"#c7f464"}}),F.jsx("span",{children:"Driver Action"})]})]}),F.jsxs("div",{style:kn.info,children:[F.jsxs("p",{children:[F.jsx("strong",{children:"Nodes:"})," ",o.nodes.length]}),F.jsxs("p",{children:[F.jsx("strong",{children:"Edges:"})," ",((y=o.edges)==null?void 0:y.length)||0]})]})]})},kn={container:{position:"relative",width:"100%",height:"100%",minHeight:"500px",background:"#0a0e1a",borderRadius:"12px",overflow:"hidden"},canvas:{width:"100%",height:"100%"},legend:{position:"absolute",top:"20px",right:"20px",background:"rgba(10, 14, 26, 0.9)",padding:"15px",borderRadius:"8px",border:"1px solid rgba(255, 255, 255, 0.1)",color:"white",fontSize:"14px"},legendItem:{display:"flex",alignItems:"center",gap:"10px",marginTop:"8px"},legendColor:{width:"16px",height:"16px",borderRadius:"50%"},info:{position:"absolute",bottom:"20px",left:"20px",background:"rgba(10, 14, 26, 0.9)",padding:"15px",borderRadius:"8px",border:"1px solid rgba(255, 255, 255, 0.1)",color:"white",fontSize:"14px"},emptyState:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",minHeight:"500px",color:"#8892b0",fontSize:"18px"},hint:{fontSize:"14px",marginTop:"10px",opacity:.7}},iA=({queryResult:o,onScenarioSelect:e})=>{const[i,r]=Dn.useState(null);if(!o)return null;const{query:l,results:c,executionTime:d,parsedQuery:h}=o,p=g=>{r(g),e&&e(g)},m=g=>{switch(g){case"critical":return"#ff4757";case"high":return"#ffa502";case"medium":return"#ffd32a";case"low":return"#05c46b";default:return"#8892b0"}};return F.jsxs("div",{style:Ve.container,children:[F.jsxs("div",{style:Ve.header,children:[F.jsx("h2",{style:Ve.title,children:"Query Results"}),F.jsxs("div",{style:Ve.meta,children:[F.jsxs("span",{style:Ve.badge,children:[c.matchCount," ",c.matchCount===1?"match":"matches"]}),F.jsxs("span",{style:Ve.executionTime,children:["Executed in ",d,"ms"]})]})]}),F.jsxs("div",{style:Ve.queryInfo,children:[F.jsxs("div",{style:Ve.queryText,children:[F.jsx("strong",{children:"Query:"})," ",l]}),F.jsxs("div",{style:Ve.queryType,children:[F.jsx("strong",{children:"Type:"})," ",h.type]})]}),c.scenarios.length===0?F.jsxs("div",{style:Ve.emptyState,children:[F.jsx("p",{children:"No scenarios found matching your query."}),F.jsx("p",{style:Ve.hint,children:"Try a different query or use one of the examples."})]}):F.jsx("div",{style:Ve.scenariosList,children:c.scenarios.map((g,v)=>{var y;return F.jsxs("div",{style:{...Ve.scenarioCard,...(i==null?void 0:i.id)===g.id?Ve.scenarioCardSelected:{}},onClick:()=>p(g),children:[F.jsxs("div",{style:Ve.scenarioHeader,children:[F.jsx("h3",{style:Ve.scenarioTitle,children:g.name}),g.criticality&&F.jsx("span",{style:{...Ve.criticalityBadge,background:m(g.criticality)},children:g.criticality})]}),g.description&&F.jsx("p",{style:Ve.scenarioDescription,children:g.description}),F.jsxs("div",{style:Ve.entitiesSection,children:[F.jsx("strong",{children:"Entities:"}),F.jsx("div",{style:Ve.entityList,children:(y=g.entities)==null?void 0:y.map((M,E)=>F.jsxs("div",{style:Ve.entityChip,children:[F.jsx("span",{style:Ve.entityType,children:M.type}),F.jsx("span",{style:Ve.entityLabel,children:M.label})]},M.id||E))})]}),g.timeline&&F.jsxs("div",{style:Ve.timeline,children:[F.jsx("strong",{children:"Timeline:"}),g.timeline.map((M,E)=>F.jsxs("div",{style:Ve.timelineItem,children:[F.jsxs("span",{style:Ve.timestamp,children:[M.timestamp,"ms"]}),F.jsx("span",{style:Ve.timelineLabel,children:M.entity.label})]},E))]}),g.rootCause&&F.jsxs("div",{style:Ve.rootCause,children:[F.jsx("strong",{children:"Root Cause:"})," ",g.rootCause]})]},g.id)})})]})},Ve={container:{width:"100%",marginTop:"30px"},header:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px",flexWrap:"wrap",gap:"10px"},title:{fontSize:"24px",fontWeight:"700",color:"#e2e8f0",margin:0},meta:{display:"flex",gap:"15px",alignItems:"center"},badge:{padding:"6px 12px",background:"rgba(102, 126, 234, 0.2)",borderRadius:"6px",fontSize:"14px",fontWeight:"600",color:"#a5b4fc"},executionTime:{fontSize:"14px",color:"#8892b0"},queryInfo:{padding:"15px",background:"#1a202c",borderRadius:"8px",marginBottom:"20px",fontSize:"14px",color:"#cbd5e0"},queryText:{marginBottom:"8px",lineHeight:"1.5"},queryType:{lineHeight:"1.5"},emptyState:{textAlign:"center",padding:"60px 20px",color:"#8892b0",fontSize:"16px"},hint:{fontSize:"14px",marginTop:"10px",opacity:.7},scenariosList:{display:"flex",flexDirection:"column",gap:"15px"},scenarioCard:{padding:"24px",background:"#1a202c",border:"2px solid #2d3748",borderRadius:"12px",cursor:"pointer",transition:"transform 0.2s, border-color 0.2s, box-shadow 0.2s"},scenarioCardSelected:{borderColor:"#667eea",background:"rgba(102, 126, 234, 0.05)"},scenarioHeader:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"12px",gap:"10px"},scenarioTitle:{fontSize:"18px",fontWeight:"600",color:"#e2e8f0",margin:0},criticalityBadge:{padding:"4px 10px",borderRadius:"4px",fontSize:"12px",fontWeight:"700",color:"white",textTransform:"uppercase",letterSpacing:"0.5px"},scenarioDescription:{fontSize:"14px",color:"#cbd5e0",lineHeight:"1.6",marginBottom:"15px"},entitiesSection:{marginTop:"15px",fontSize:"14px",color:"#cbd5e0"},entityList:{display:"flex",flexWrap:"wrap",gap:"8px",marginTop:"8px"},entityChip:{display:"flex",alignItems:"center",gap:"6px",padding:"6px 12px",background:"#2d3748",borderRadius:"6px",fontSize:"12px"},entityType:{color:"#a5b4fc",fontWeight:"600"},entityLabel:{color:"#cbd5e0"},timeline:{marginTop:"15px",fontSize:"14px",color:"#cbd5e0"},timelineItem:{display:"flex",gap:"10px",marginTop:"6px",paddingLeft:"15px"},timestamp:{color:"#8892b0",minWidth:"80px"},timelineLabel:{color:"#cbd5e0"},rootCause:{marginTop:"15px",padding:"12px",background:"rgba(255, 107, 107, 0.1)",borderLeft:"3px solid #ff6b6b",borderRadius:"4px",fontSize:"14px",color:"#fca5a5"}};function xv(o,e){const i=new Map;return o.forEach(r=>{i.set(r.id,{entity:r,outgoing:[],incoming:[]})}),e.forEach(r=>{const l=i.get(r.source),c=i.get(r.target);l&&l.outgoing.push({...r,targetEntity:c==null?void 0:c.entity}),c&&c.incoming.push({...r,sourceEntity:l==null?void 0:l.entity})}),i}function O0(o,e,i={}){return o.filter(r=>{if(r.type!==e)return!1;for(const[l,c]of Object.entries(i))if(l==="minTimestamp"&&r.timestamp<c||l==="maxTimestamp"&&r.timestamp>c||l==="minVelocity"&&(!r.velocity||r.velocity<c)||l==="maxVelocity"&&(!r.velocity||r.velocity>c))return!1;return!0})}function z0(o,e,i,r){const l=[];for(const c of e){const d=yv(o,c,r,0,{});l.push(...d)}return l}function yv(o,e,i,r,l){if(r===i.length)return[l];const c=i[r],d=[];if(e.type!==c.sourceType&&c.sourceType!=="*")return d;const h=o.get(e.id);if(!h)return d;for(const p of h.outgoing)if(p.type===c.relType||c.relType==="*"){const m=o.get(p.target);if(!m)continue;if(m.entity.type===c.targetType||c.targetType==="*"){const g={...l,[r]:{source:e,relationship:p,target:m.entity}},v=yv(o,m.entity,i,r+1,g);d.push(...v)}}return d}function aA(o,e,i){const r=new Map,l=new Map,c=new Set;for(const[m]of o)r.set(m,1/0),l.set(m,null),c.add(m);for(r.set(e,0);c.size>0;){let m=null,g=1/0;for(const y of c){const M=r.get(y);M<g&&(g=M,m=y)}if(m===null||g===1/0||m===i)break;c.delete(m);const v=o.get(m);if(v)for(const y of v.outgoing){const M=y.target;if(!c.has(M))continue;const E=r.get(m)+1/(y.weight||.5);E<r.get(M)&&(r.set(M,E),l.set(M,{nodeId:m,relationship:y}))}}const d=[],h=[];let p=i;for(;p!==null;){d.unshift(p);const m=l.get(p);m?(h.unshift(m.relationship),p=m.nodeId):p=null}return d[0]!==e?null:{path:d,relationships:h,distance:r.get(i)}}function rA(o,e,i){const r=[],l=[...o].sort((d,h)=>d.timestamp-h.timestamp);function c(d,h,p){if(h===i.length){r.push([...p]);return}const m=i[h],g=p.length>0?p[p.length-1].timestamp:0;for(let v=d;v<l.length;v++){const y=l[v];y.timestamp<g||y.type!==m.type&&m.type!=="*"||m.minDelay&&y.timestamp-g<m.minDelay||m.maxDelay&&y.timestamp-g>m.maxDelay||c(v+1,h+1,[...p,y])}}return c(0,0,[]),r}function sA(o,e){const i=xv(o,e),r=o.length,l=e.length,c=[];for(const[E,A]of i)c.push(A.outgoing.length+A.incoming.length);const d=c.reduce((E,A)=>E+A,0)/r,h=Math.max(...c),p=oA(i),m=Math.min(20,r),g=Array.from(i.keys());let v=0,y=0;for(let E=0;E<m;E++)for(let A=E+1;A<m;A++){const S=aA(i,g[E],g[A]);S&&S.distance!==1/0&&(v+=S.distance,y++)}const M=y>0?v/y:0;return{nodeCount:r,edgeCount:l,avgDegree:d.toFixed(2),maxDegree:h,componentCount:p.length,avgPathLength:M.toFixed(2)}}function oA(o){const e=new Set,i=[];for(const[r]of o){if(e.has(r))continue;const l=[],c=[r];for(;c.length>0;){const d=c.shift();if(e.has(d))continue;e.add(d),l.push(d);const h=o.get(d);if(h)for(const p of[...h.outgoing,...h.incoming]){const m=p.target||p.source;e.has(m)||c.push(m)}}i.push(l)}return i}const lA=()=>{const o=sA(Io.entities,Io.relationships),e=Ih.reduce((l,c)=>(l[c.criticality]=(l[c.criticality]||0)+1,l),{}),i=Io.entities.reduce((l,c)=>(l[c.type]=(l[c.type]||0)+1,l),{}),r=Io.relationships.reduce((l,c)=>(l[c.type]=(l[c.type]||0)+1,l),{});return F.jsxs("div",{style:De.container,children:[F.jsxs("div",{style:De.section,children:[F.jsx("h3",{style:De.sectionTitle,children:"Graph Statistics"}),F.jsxs("div",{style:De.statsGrid,children:[F.jsx(Rc,{label:"Total Entities",value:o.nodeCount,icon:"🔵",color:"#667eea"}),F.jsx(Rc,{label:"Total Relationships",value:o.edgeCount,icon:"🔗",color:"#764ba2"}),F.jsx(Rc,{label:"Avg Degree",value:o.avgDegree,icon:"📊",color:"#4ecdc4"}),F.jsx(Rc,{label:"Connected Components",value:o.componentCount,icon:"🌐",color:"#ffe66d"})]})]}),F.jsxs("div",{style:De.section,children:[F.jsx("h3",{style:De.sectionTitle,children:"Scenario Criticality"}),F.jsx("div",{style:De.barChartContainer,children:Object.entries(e).sort(([,l],[,c])=>c-l).map(([l,c])=>F.jsx(Bh,{label:l,value:c,max:Math.max(...Object.values(e)),color:cA(l)},l))})]}),F.jsxs("div",{style:De.section,children:[F.jsx("h3",{style:De.sectionTitle,children:"Entity Type Distribution"}),F.jsx("div",{style:De.barChartContainer,children:Object.entries(i).sort(([,l],[,c])=>c-l).map(([l,c])=>F.jsx(Bh,{label:P0(l),value:c,max:Math.max(...Object.values(i)),color:"#667eea"},l))})]}),F.jsxs("div",{style:De.section,children:[F.jsx("h3",{style:De.sectionTitle,children:"Relationship Type Distribution"}),F.jsx("div",{style:De.barChartContainer,children:Object.entries(r).sort(([,l],[,c])=>c-l).slice(0,8).map(([l,c])=>F.jsx(Bh,{label:P0(l),value:c,max:Math.max(...Object.values(r)),color:"#764ba2"},l))})]}),F.jsxs("div",{style:De.section,children:[F.jsx("h3",{style:De.sectionTitle,children:"Graph Properties"}),F.jsxs("div",{style:De.propertyList,children:[F.jsx(Cc,{label:"Average Path Length",value:o.avgPathLength,description:"Average shortest path between entities"}),F.jsx(Cc,{label:"Maximum Degree",value:o.maxDegree,description:"Most connected entity"}),F.jsx(Cc,{label:"Density",value:(o.edgeCount/(o.nodeCount*(o.nodeCount-1))*2).toFixed(3),description:"Ratio of actual to possible edges"}),F.jsx(Cc,{label:"Scenarios",value:Ih.length,description:"Pre-analyzed edge cases"})]})]})]})},Rc=({label:o,value:e,icon:i,color:r})=>F.jsxs("div",{style:De.statCard,children:[F.jsx("div",{style:De.statIcon,children:i}),F.jsx("div",{style:{...De.statValue,color:r},children:e}),F.jsx("div",{style:De.statLabel,children:o})]}),Bh=({label:o,value:e,max:i,color:r})=>{const l=e/i*100;return F.jsxs("div",{style:De.barChartRow,children:[F.jsx("div",{style:De.barLabel,children:o}),F.jsx("div",{style:De.barContainer,children:F.jsx("div",{style:{...De.bar,width:`${l}%`,background:r}})}),F.jsx("div",{style:De.barValue,children:e})]})},Cc=({label:o,value:e,description:i})=>F.jsxs("div",{style:De.propertyItem,children:[F.jsxs("div",{style:De.propertyHeader,children:[F.jsx("span",{style:De.propertyLabel,children:o}),F.jsx("span",{style:De.propertyValue,children:e})]}),F.jsx("div",{style:De.propertyDescription,children:i})]}),cA=o=>{switch(o){case"critical":return"#ff4757";case"high":return"#ffa502";case"medium":return"#ffd32a";case"low":return"#05c46b";default:return"#8892b0"}},P0=o=>o.split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" "),De={container:{display:"flex",flexDirection:"column",gap:"30px"},section:{background:"#1a202c",padding:"25px",borderRadius:"12px",border:"1px solid #2d3748"},sectionTitle:{fontSize:"20px",fontWeight:"700",color:"#e2e8f0",marginBottom:"20px"},statsGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))",gap:"15px"},statCard:{background:"#2d3748",padding:"20px",borderRadius:"10px",textAlign:"center",transition:"transform 0.2s"},statIcon:{fontSize:"32px",marginBottom:"10px"},statValue:{fontSize:"28px",fontWeight:"700",marginBottom:"8px"},statLabel:{fontSize:"13px",color:"#8892b0",textTransform:"uppercase",letterSpacing:"0.5px"},barChartContainer:{display:"flex",flexDirection:"column",gap:"12px"},barChartRow:{display:"grid",gridTemplateColumns:"120px 1fr 40px",gap:"12px",alignItems:"center"},barLabel:{fontSize:"14px",color:"#cbd5e0",fontWeight:"500"},barContainer:{height:"24px",background:"#2d3748",borderRadius:"4px",overflow:"hidden"},bar:{height:"100%",transition:"width 0.5s ease",borderRadius:"4px"},barValue:{fontSize:"14px",color:"#8892b0",fontWeight:"600",textAlign:"right"},propertyList:{display:"flex",flexDirection:"column",gap:"15px"},propertyItem:{padding:"15px",background:"#2d3748",borderRadius:"8px"},propertyHeader:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px"},propertyLabel:{fontSize:"15px",fontWeight:"600",color:"#e2e8f0"},propertyValue:{fontSize:"18px",fontWeight:"700",color:"#667eea"},propertyDescription:{fontSize:"13px",color:"#8892b0",lineHeight:"1.5"}};class uA{constructor(e=Io){this.entities=e.entities,this.relationships=e.relationships,this.adjList=xv(this.entities,this.relationships),this.scenarioMetadata=Ih}async query(e){const i=performance.now(),r=Fh(e);let l;switch(r.type){case"FIND_ALL":l=this.executeFindAll(r);break;case"TEMPORAL_SEQUENCE":l=this.executeTemporalSequence(r);break;case"RELATIONSHIP":l=this.executeRelationship(r);break;case"MULTI_HOP":l=this.executeMultiHop(r);break;case"KEYWORD":l=this.executeKeywordSearch(r);break;default:l={scenarios:[],graphPaths:[]}}const c=performance.now();return{query:e,parsedQuery:r,results:l,executionTime:(c-i).toFixed(2),timestamp:Date.now()}}executeFindAll(e){const{entityType:i,conditions:r,pattern:l}=e;let c=O0(this.entities,i);if(l&&l.length>0){const h=z0(this.adjList,c,this.relationships,l),p=this.extractScenariosFromChains(h),m=this.buildGraphPathsFromChains(h);return{scenarios:p.slice(0,10),graphPaths:m,matchCount:p.length}}return{scenarios:this.entitiesToScenarios(c).slice(0,10),graphPaths:[],matchCount:c.length}}executeTemporalSequence(e){const{events:i,pattern:r}=e,l=rA(this.entities,this.relationships,r),c=l.map(h=>({id:`seq_${h.map(p=>p.id).join("_")}`,name:`Temporal Sequence: ${h.map(p=>p.label).join(" → ")}`,entities:h,timeline:h.map(p=>({timestamp:p.timestamp,entity:p})),criticality:this.assessCriticality(h)})),d=l.map(h=>{const p=h.map(g=>({id:g.id,label:g.label,type:g.type})),m=[];for(let g=0;g<h.length-1;g++)m.push({source:h[g].id,target:h[g+1].id,type:"TEMPORAL",label:`${h[g+1].timestamp-h[g].timestamp}ms`});return{nodes:p,edges:m}});return{scenarios:c.slice(0,10),graphPaths:d,matchCount:c.length}}executeRelationship(e){const{sourceType:i,relationshipType:r,targetType:l,pattern:c}=e,d=O0(this.entities,i),h=z0(this.adjList,d,this.relationships,c),p=this.extractScenariosFromChains(h),m=this.buildGraphPathsFromChains(h);return{scenarios:p.slice(0,10),graphPaths:m,matchCount:p.length}}executeMultiHop(e){const{subQueries:i}=e,r=i.map(p=>p.type==="FIND_ALL"?this.executeFindAll(p):p.type==="TEMPORAL_SEQUENCE"?this.executeTemporalSequence(p):p.type==="RELATIONSHIP"?this.executeRelationship(p):{scenarios:[],graphPaths:[]}),l=r.map(p=>new Set(p.scenarios.flatMap(m=>{var g;return((g=m.entities)==null?void 0:g.map(v=>v.id))||[]}))),d=Array.from(l[0]).filter(p=>l.every(m=>m.has(p))).map(p=>{const m=this.entities.find(v=>v.id===p),g=this.findRelatedEntities(p,2);return{id:`multi_${p}`,name:`Multi-Hop Match: ${m==null?void 0:m.label}`,entities:[m,...g],criticality:"high"}}),h=r.flatMap(p=>p.graphPaths);return{scenarios:d.slice(0,10),graphPaths:h,matchCount:d.length}}executeKeywordSearch(e){const{keywords:i}=e,l=this.scenarioMetadata.filter(c=>i.some(d=>c.name.toLowerCase().includes(d)||c.description.toLowerCase().includes(d))).map(c=>{const d=this.entities.filter(h=>c.entities.includes(h.id));return{...c,entities:d}});return{scenarios:l,graphPaths:[],matchCount:l.length}}extractScenariosFromChains(e){return e.map((i,r)=>{const l=[],c=[];for(const[h,p]of Object.entries(i))typeof p=="object"&&p.source&&(l.push(p.source,p.target),c.push(p.relationship));const d=Array.from(new Map(l.map(h=>[h.id,h])).values());return{id:`chain_${r}`,name:`Match ${r+1}: ${d.map(h=>h.label).join(" → ")}`,entities:d,relationships:c,criticality:this.assessCriticality(d)}})}buildGraphPathsFromChains(e){return e.map(i=>{const r=[],l=[],c=new Set;for(const[d,h]of Object.entries(i))typeof h=="object"&&h.source&&(c.has(h.source.id)||(r.push({id:h.source.id,label:h.source.label,type:h.source.type}),c.add(h.source.id)),c.has(h.target.id)||(r.push({id:h.target.id,label:h.target.label,type:h.target.type}),c.add(h.target.id)),l.push({source:h.source.id,target:h.target.id,type:h.relationship.type,label:h.relationship.type.replace(/_/g," ")}));return{nodes:r,edges:l}})}entitiesToScenarios(e){return e.map(i=>({id:i.id,name:i.label,entities:[i],relationships:[],criticality:"low"}))}findRelatedEntities(e,i){const r=new Set,l=[{id:e,depth:0}],c=new Set([e]);for(;l.length>0;){const{id:d,depth:h}=l.shift();if(h>=i)continue;const p=this.adjList.get(d);if(p)for(const m of[...p.outgoing,...p.incoming]){const g=m.target||m.source;if(!c.has(g)){c.add(g);const v=this.entities.find(y=>y.id===g);v&&r.add(v),l.push({id:g,depth:h+1})}}}return Array.from(r)}assessCriticality(e){const i=e.some(c=>c.type==="driver_action"&&c.value&&c.value<-7),r=e.some(c=>c.type==="pedestrian"),l=e.some(c=>c.type==="vehicle");return i&&r&&l?"critical":i&&(r||l)?"high":r||l?"medium":"low"}getGraphStats(){return{totalEntities:this.entities.length,totalRelationships:this.relationships.length,entityTypes:this.countEntityTypes(),relationshipTypes:this.countRelationshipTypes()}}countEntityTypes(){const e={};for(const i of this.entities)e[i.type]=(e[i.type]||0)+1;return e}countRelationshipTypes(){const e={};for(const i of this.relationships)e[i.type]=(e[i.type]||0)+1;return e}}const B0=new uA;function fA(){const[o,e]=Dn.useState(null),[i,r]=Dn.useState(!1),[l,c]=Dn.useState(null),[d,h]=Dn.useState("query"),p=async v=>{r(!0);try{const y=await B0.query(v);e(y),y.results.graphPaths&&y.results.graphPaths.length>0&&c(y.results.graphPaths[0]),y.results.scenarios.length>0&&setTimeout(()=>h("graph"),500)}catch(y){console.error("Query error:",y)}finally{r(!1)}},m=v=>{if(o!=null&&o.results.graphPaths){const y=o.results.scenarios.indexOf(v);y>=0&&o.results.graphPaths[y]&&(c(o.results.graphPaths[y]),h("graph"))}},g=B0.getGraphStats();return F.jsxs("div",{style:Jt.app,children:[F.jsx(Iy,{}),F.jsxs("main",{style:Jt.main,children:[F.jsxs("div",{style:Jt.tabs,children:[F.jsx("button",{style:{...Jt.tab,...d==="query"?Jt.tabActive:{}},onClick:()=>h("query"),children:"Query"}),F.jsx("button",{style:{...Jt.tab,...d==="graph"?Jt.tabActive:{}},onClick:()=>h("graph"),disabled:!l,children:"Graph Visualization"}),F.jsx("button",{style:{...Jt.tab,...d==="stats"?Jt.tabActive:{}},onClick:()=>h("stats"),children:"Statistics"}),F.jsx("button",{style:{...Jt.tab,...d==="about"?Jt.tabActive:{}},onClick:()=>h("about"),children:"About"})]}),F.jsxs("div",{style:Jt.content,children:[d==="query"&&F.jsxs("div",{style:Jt.querySection,children:[F.jsx(qy,{onQuery:p,isLoading:i}),o&&F.jsx(iA,{queryResult:o,onScenarioSelect:m})]}),d==="graph"&&F.jsxs("div",{style:Jt.graphSection,children:[F.jsxs("div",{style:Jt.graphHeader,children:[F.jsx("h2",{style:Jt.sectionTitle,children:"Knowledge Graph Traversal"}),F.jsx("p",{style:Jt.graphDescription,children:"Interactive visualization showing how the system traverses entity relationships to answer your query. Nodes represent entities (pedestrians, vehicles, actions), edges represent relationships (occlusion, causation)."})]}),F.jsx(nA,{graphPath:l,onNodeClick:v=>console.log("Node clicked:",v)})]}),d==="stats"&&F.jsxs("div",{style:Jt.statsSection,children:[F.jsx("h2",{style:Jt.sectionTitle,children:"Knowledge Graph Analytics"}),F.jsx(lA,{})]}),d==="about"&&F.jsxs("div",{style:Jt.aboutSection,children:[F.jsx("h2",{style:Jt.sectionTitle,children:"About PhysicalGraphRAG"}),F.jsxs("div",{style:Jt.aboutCard,children:[F.jsx("h3",{style:Jt.aboutCardTitle,children:"What is GraphRAG?"}),F.jsx("p",{style:Jt.aboutText,children:"GraphRAG combines knowledge graphs with retrieval-augmented generation to answer complex multi-hop queries that traditional vector search cannot handle. Instead of just finding similar documents, GraphRAG traverses relationships between entities to discover causal chains and temporal patterns."})]}),F.jsxs("div",{style:Jt.aboutCard,children:[F.jsx("h3",{style:Jt.aboutCardTitle,children:"How It Works"}),F.jsxs("ol",{style:Jt.aboutList,children:[F.jsxs("li",{children:[F.jsx("strong",{children:"Entity Extraction:"})," Extracts entities (vehicles, pedestrians, driver actions) from multimodal sensor data using vision and audio models"]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Relationship Building:"}),' Creates temporal and spatial relationships (e.g., "Pedestrian A occluded_by Truck B", "Driver braked 2.3s after")']}),F.jsxs("li",{children:[F.jsx("strong",{children:"Query Parsing:"})," Converts natural language queries into graph traversal patterns"]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Multi-Hop Reasoning:"})," Uses graph algorithms (BFS, DFS, Dijkstra) to find paths connecting entities through multiple relationship types"]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Result Synthesis:"})," Returns ranked scenarios with synchronized sensor playback and visualization of the reasoning path"]})]})]}),F.jsxs("div",{style:Jt.aboutCard,children:[F.jsx("h3",{style:Jt.aboutCardTitle,children:"Knowledge Graph Statistics"}),F.jsxs("div",{style:Jt.statsGrid,children:[F.jsxs("div",{style:Jt.statCard,children:[F.jsx("div",{style:Jt.statValue,children:g.totalEntities}),F.jsx("div",{style:Jt.statLabel,children:"Entities"})]}),F.jsxs("div",{style:Jt.statCard,children:[F.jsx("div",{style:Jt.statValue,children:g.totalRelationships}),F.jsx("div",{style:Jt.statLabel,children:"Relationships"})]}),F.jsxs("div",{style:Jt.statCard,children:[F.jsx("div",{style:Jt.statValue,children:Object.keys(g.entityTypes).length}),F.jsx("div",{style:Jt.statLabel,children:"Entity Types"})]}),F.jsxs("div",{style:Jt.statCard,children:[F.jsx("div",{style:Jt.statValue,children:Object.keys(g.relationshipTypes).length}),F.jsx("div",{style:Jt.statLabel,children:"Relation Types"})]})]})]}),F.jsxs("div",{style:Jt.aboutCard,children:[F.jsx("h3",{style:Jt.aboutCardTitle,children:"Use Cases"}),F.jsxs("ul",{style:Jt.aboutList,children:[F.jsxs("li",{children:[F.jsx("strong",{children:"Edge Case Discovery:"})," Find rare scenarios where multiple factors combine (occlusion + late brake + pedestrian crossing)"]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Root Cause Analysis:"})," Trace back from dangerous situations to understand what caused them"]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Sensor Failure Detection:"})," Identify when cameras missed entities that LiDAR detected"]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Temporal Pattern Mining:"})," Discover sequences of events that frequently co-occur"]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Safety Validation:"})," Query for all scenarios matching specific safety-critical patterns"]})]})]}),F.jsxs("div",{style:Jt.aboutCard,children:[F.jsx("h3",{style:Jt.aboutCardTitle,children:"Technical Implementation"}),F.jsx("p",{style:Jt.aboutText,children:"Built with React + Three.js for visualization. Implements real graph algorithms including BFS for multi-hop traversal, Dijkstra's algorithm for shortest paths, force-directed layout for visualization, and pattern matching for complex queries. The knowledge graph stores temporal/spatial relationships with configurable weights and constraints."})]}),F.jsx("div",{style:Jt.footer,children:F.jsxs("p",{children:["Built by ",F.jsx("strong",{children:"Delby AI"})," - Sensor Data Platform for Autonomous Vehicles"]})})]})]})]})]})}const Jt={app:{minHeight:"100vh",background:"#0f172a",color:"#e2e8f0"},main:{maxWidth:"1400px",margin:"0 auto",padding:"0 20px 60px"},tabs:{display:"flex",gap:"10px",marginBottom:"30px",borderBottom:"2px solid #2d3748",flexWrap:"wrap"},tab:{padding:"12px 24px",background:"transparent",border:"none",borderBottom:"3px solid transparent",color:"#8892b0",fontSize:"16px",fontWeight:"600",cursor:"pointer",transition:"color 0.2s, border-color 0.2s"},tabActive:{color:"#e2e8f0",borderBottomColor:"#667eea"},content:{minHeight:"600px"},querySection:{width:"100%"},graphSection:{width:"100%"},graphHeader:{marginBottom:"20px"},statsSection:{maxWidth:"1000px",margin:"0 auto"},sectionTitle:{fontSize:"28px",fontWeight:"700",color:"#e2e8f0",marginBottom:"10px"},graphDescription:{fontSize:"16px",color:"#8892b0",lineHeight:"1.6"},aboutSection:{maxWidth:"900px",margin:"0 auto"},aboutCard:{background:"#1a202c",padding:"24px",borderRadius:"12px",marginBottom:"20px"},aboutCardTitle:{fontSize:"22px",fontWeight:"700",color:"#e2e8f0",marginBottom:"15px"},aboutText:{fontSize:"16px",color:"#cbd5e0",lineHeight:"1.8"},aboutList:{fontSize:"16px",color:"#cbd5e0",lineHeight:"1.8",marginLeft:"20px"},statsGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:"15px",marginTop:"15px"},statCard:{background:"#2d3748",padding:"16px",borderRadius:"8px",textAlign:"center"},statValue:{fontSize:"32px",fontWeight:"700",color:"#667eea",marginBottom:"8px"},statLabel:{fontSize:"14px",color:"#8892b0",textTransform:"uppercase",letterSpacing:"0.5px"},footer:{textAlign:"center",marginTop:"40px",padding:"20px",borderTop:"1px solid #2d3748",color:"#8892b0",fontSize:"14px"}};By.createRoot(document.getElementById("root")).render(F.jsx(wy.StrictMode,{children:F.jsx(fA,{})}));
