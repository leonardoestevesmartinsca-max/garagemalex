(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))t(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&t(i)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function t(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const ep=()=>{};var au={};/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Vl=function(r){const e=[];let t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},tp=function(r){const e=[];let t=0,n=0;for(;t<r.length;){const s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){const i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=r[t++],o=r[t++],c=r[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[n++]=String.fromCharCode(55296+(l>>10)),e[n++]=String.fromCharCode(56320+(l&1023))}else{const i=r[t++],o=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Ul={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){const i=r[s],o=s+1<r.length,c=o?r[s+1]:0,l=s+2<r.length,d=l?r[s+2]:0,p=i>>2,g=(i&3)<<4|c>>4;let E=(c&15)<<2|d>>6,S=d&63;l||(S=64,o||(E=64)),n.push(t[p],t[g],t[E],t[S])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(Vl(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):tp(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){const i=t[r.charAt(s++)],o=s<r.length?t[r.charAt(s)]:0;++s;const c=s<r.length?t[r.charAt(s)]:64;++s;const l=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||o==null||c==null||l==null)throw new rp;const d=i<<2|o>>4;if(n.push(d),c!==64){const p=o<<4&240|c>>2;if(n.push(p),l!==64){const g=c<<6&192|l;n.push(g)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}};class rp extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const np=function(r){const e=Vl(r);return Ul.encodeByteArray(e,!0)},Zs=function(r){return np(r).replace(/\./g,"")},Fl=function(r){try{return Ul.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function sp(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const ip=()=>sp().__FIREBASE_DEFAULTS__,ap=()=>{if(typeof process>"u"||typeof au>"u")return;const r=au.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},op=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=r&&Fl(r[1]);return e&&JSON.parse(e)},Si=()=>{try{return ep()||ip()||ap()||op()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},jl=r=>{var e,t;return(t=(e=Si())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[r]},cp=r=>{const e=jl(r);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const n=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),n]:[e.substring(0,t),n]},ql=()=>{var r;return(r=Si())===null||r===void 0?void 0:r.config},Bl=r=>{var e;return(e=Si())===null||e===void 0?void 0:e[`_${r}`]};/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class up{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}}/**
* @license
* Copyright 2025 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function nn(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function $l(r){return(await fetch(r,{credentials:"include"})).ok}/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function lp(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},n=e||"demo-project",s=r.iat||0,i=r.sub||r.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},r);return[Zs(JSON.stringify(t)),Zs(JSON.stringify(o)),""].join(".")}const Vn={};function hp(){const r={prod:[],emulator:[]};for(const e of Object.keys(Vn))Vn[e]?r.emulator.push(e):r.prod.push(e);return r}function dp(r){let e=document.getElementById(r),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",r),t=!0),{created:t,element:e}}let ou=!1;function zl(r,e){if(typeof window>"u"||typeof document>"u"||!nn(window.location.host)||Vn[r]===e||Vn[r]||ou)return;Vn[r]=e;function t(g){return`__firebase__banner__${g}`}const n="__firebase__banner",s=hp().prod.length>0;function i(){const g=document.getElementById(n);g&&g.remove()}function o(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function c(g,E){g.setAttribute("width","24"),g.setAttribute("id",E),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function l(){const g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{ou=!0,i()},g}function d(g,E){g.setAttribute("id",E),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function p(){const g=dp(n),E=t("text"),S=document.getElementById(E)||document.createElement("span"),A=t("learnmore"),R=document.getElementById(A)||document.createElement("a"),N=t("preprendIcon"),B=document.getElementById(N)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){const z=g.element;o(z),d(R,A);const Y=l();c(B,N),z.append(B,S,R,Y),document.body.appendChild(z)}s?(S.innerText="Preview backend disconnected.",B.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(B.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,S.innerText="Preview backend running in this workspace."),S.setAttribute("id",E)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",p):p()}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Fe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function fp(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Fe())}function pp(){var r;const e=(r=Si())===null||r===void 0?void 0:r.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function mp(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function gp(){const r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function yp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function vp(){const r=Fe();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function wp(){return!pp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function bp(){try{return typeof indexedDB=="object"}catch{return!1}}function Ep(){return new Promise((r,e)=>{try{let t=!0;const n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const _p="FirebaseError";class Lt extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=_p,Object.setPrototypeOf(this,Lt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ts.prototype.create)}}class ts{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Ip(i,n):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new Lt(s,c,n)}}function Ip(r,e){return r.replace(Tp,(t,n)=>{const s=e[n];return s!=null?String(s):`<${n}?>`})}const Tp=/\{\$([^}]+)}/g;function Sp(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function _r(r,e){if(r===e)return!0;const t=Object.keys(r),n=Object.keys(e);for(const s of t){if(!n.includes(s))return!1;const i=r[s],o=e[s];if(cu(i)&&cu(o)){if(!_r(i,o))return!1}else if(i!==o)return!1}for(const s of n)if(!t.includes(s))return!1;return!0}function cu(r){return r!==null&&typeof r=="object"}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function rs(r){const e=[];for(const[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Nn(r){const e={};return r.replace(/^\?/,"").split("&").forEach(t=>{if(t){const[n,s]=t.split("=");e[decodeURIComponent(n)]=decodeURIComponent(s)}}),e}function Rn(r){const e=r.indexOf("?");if(!e)return"";const t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}function Cp(r,e){const t=new kp(r,e);return t.subscribe.bind(t)}class kp{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");Ap(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=ya),s.error===void 0&&(s.error=ya),s.complete===void 0&&(s.complete=ya);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Ap(r,e){if(typeof r!="object"||r===null)return!1;for(const t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function ya(){}/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function he(r){return r&&r._delegate?r._delegate:r}class Ir{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const br="[DEFAULT]";/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Dp{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const n=new up;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Rp(e))try{this.getOrInitializeService({instanceIdentifier:br})}catch{}for(const[t,n]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=br){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=br){return this.instances.has(e)}getOptions(e=br){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[i,o]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);n===c&&o.resolve(s)}return s}onInit(e,t){var n;const s=this.normalizeInstanceIdentifier(t),i=(n=this.onInitCallbacks.get(s))!==null&&n!==void 0?n:new Set;i.add(e),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&e(o,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:Np(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=br){return this.component?this.component.multipleInstances?e:br:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Np(r){return r===br?void 0:r}function Rp(r){return r.instantiationMode==="EAGER"}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Op{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Dp(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var K;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(K||(K={}));const Pp={debug:K.DEBUG,verbose:K.VERBOSE,info:K.INFO,warn:K.WARN,error:K.ERROR,silent:K.SILENT},Lp=K.INFO,xp={[K.DEBUG]:"log",[K.VERBOSE]:"log",[K.INFO]:"info",[K.WARN]:"warn",[K.ERROR]:"error"},Mp=(r,e,...t)=>{if(e<r.logLevel)return;const n=new Date().toISOString(),s=xp[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ro{constructor(e){this.name=e,this._logLevel=Lp,this._logHandler=Mp,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in K))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Pp[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,K.DEBUG,...e),this._logHandler(this,K.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,K.VERBOSE,...e),this._logHandler(this,K.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,K.INFO,...e),this._logHandler(this,K.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,K.WARN,...e),this._logHandler(this,K.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,K.ERROR,...e),this._logHandler(this,K.ERROR,...e)}}const Vp=(r,e)=>e.some(t=>r instanceof t);let uu,lu;function Up(){return uu||(uu=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Fp(){return lu||(lu=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Hl=new WeakMap,ka=new WeakMap,Gl=new WeakMap,va=new WeakMap,no=new WeakMap;function jp(r){const e=new Promise((t,n)=>{const s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",o)},i=()=>{t(Xt(r.result)),s()},o=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Hl.set(t,r)}).catch(()=>{}),no.set(e,r),e}function qp(r){if(ka.has(r))return;const e=new Promise((t,n)=>{const s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",o),r.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",o),r.addEventListener("abort",o)});ka.set(r,e)}let Aa={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return ka.get(r);if(e==="objectStoreNames")return r.objectStoreNames||Gl.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Xt(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function Bp(r){Aa=r(Aa)}function $p(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const n=r.call(wa(this),e,...t);return Gl.set(n,e.sort?e.sort():[e]),Xt(n)}:Fp().includes(r)?function(...e){return r.apply(wa(this),e),Xt(Hl.get(this))}:function(...e){return Xt(r.apply(wa(this),e))}}function zp(r){return typeof r=="function"?$p(r):(r instanceof IDBTransaction&&qp(r),Vp(r,Up())?new Proxy(r,Aa):r)}function Xt(r){if(r instanceof IDBRequest)return jp(r);if(va.has(r))return va.get(r);const e=zp(r);return e!==r&&(va.set(r,e),no.set(e,r)),e}const wa=r=>no.get(r);function Hp(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){const o=indexedDB.open(r,e),c=Xt(o);return n&&o.addEventListener("upgradeneeded",l=>{n(Xt(o.result),l.oldVersion,l.newVersion,Xt(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const Gp=["get","getKey","getAll","getAllKeys","count"],Kp=["put","add","delete","clear"],ba=new Map;function hu(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(ba.get(e))return ba.get(e);const t=e.replace(/FromIndex$/,""),n=e!==t,s=Kp.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||Gp.includes(t)))return;const i=async function(o,...c){const l=this.transaction(o,s?"readwrite":"readonly");let d=l.store;return n&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),s&&l.done]))[0]};return ba.set(e,i),i}Bp(r=>({...r,get:(e,t,n)=>hu(e,t)||r.get(e,t,n),has:(e,t)=>!!hu(e,t)||r.has(e,t)}));/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Wp{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(Qp(e)){const t=e.getImmediate();return`${t.library}/${t.version}`}else return null}).filter(e=>e).join(" ")}}function Qp(r){const e=r.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Da="@firebase/app",du="0.13.2";/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Dt=new ro("@firebase/app"),Jp="@firebase/app-compat",Yp="@firebase/analytics-compat",Xp="@firebase/analytics",Zp="@firebase/app-check-compat",em="@firebase/app-check",tm="@firebase/auth",rm="@firebase/auth-compat",nm="@firebase/database",sm="@firebase/data-connect",im="@firebase/database-compat",am="@firebase/functions",om="@firebase/functions-compat",cm="@firebase/installations",um="@firebase/installations-compat",lm="@firebase/messaging",hm="@firebase/messaging-compat",dm="@firebase/performance",fm="@firebase/performance-compat",pm="@firebase/remote-config",mm="@firebase/remote-config-compat",gm="@firebase/storage",ym="@firebase/storage-compat",vm="@firebase/firestore",wm="@firebase/ai",bm="@firebase/firestore-compat",Em="firebase",_m="11.10.0";/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Na="[DEFAULT]",Im={[Da]:"fire-core",[Jp]:"fire-core-compat",[Xp]:"fire-analytics",[Yp]:"fire-analytics-compat",[em]:"fire-app-check",[Zp]:"fire-app-check-compat",[tm]:"fire-auth",[rm]:"fire-auth-compat",[nm]:"fire-rtdb",[sm]:"fire-data-connect",[im]:"fire-rtdb-compat",[am]:"fire-fn",[om]:"fire-fn-compat",[cm]:"fire-iid",[um]:"fire-iid-compat",[lm]:"fire-fcm",[hm]:"fire-fcm-compat",[dm]:"fire-perf",[fm]:"fire-perf-compat",[pm]:"fire-rc",[mm]:"fire-rc-compat",[gm]:"fire-gcs",[ym]:"fire-gcs-compat",[vm]:"fire-fst",[bm]:"fire-fst-compat",[wm]:"fire-vertex","fire-js":"fire-js",[Em]:"fire-js-all"};/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const ei=new Map,Tm=new Map,Ra=new Map;function fu(r,e){try{r.container.addComponent(e)}catch(t){Dt.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Qr(r){const e=r.name;if(Ra.has(e))return Dt.debug(`There were multiple attempts to register component ${e}.`),!1;Ra.set(e,r);for(const t of ei.values())fu(t,r);for(const t of Tm.values())fu(t,r);return!0}function so(r,e){const t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function Xe(r){return r==null?!1:r.settings!==void 0}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Sm={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Zt=new ts("app","Firebase",Sm);/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Cm{constructor(e,t,n){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Ir("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Zt.create("app-deleted",{appName:this._name})}}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const sn=_m;function Kl(r,e={}){let t=r;typeof e!="object"&&(e={name:e});const n=Object.assign({name:Na,automaticDataCollectionEnabled:!0},e),s=n.name;if(typeof s!="string"||!s)throw Zt.create("bad-app-name",{appName:String(s)});if(t||(t=ql()),!t)throw Zt.create("no-options");const i=ei.get(s);if(i){if(_r(t,i.options)&&_r(n,i.config))return i;throw Zt.create("duplicate-app",{appName:s})}const o=new Op(s);for(const l of Ra.values())o.addComponent(l);const c=new Cm(t,n,o);return ei.set(s,c),c}function Wl(r=Na){const e=ei.get(r);if(!e&&r===Na&&ql())return Kl();if(!e)throw Zt.create("no-app",{appName:r});return e}function er(r,e,t){var n;let s=(n=Im[r])!==null&&n!==void 0?n:r;t&&(s+=`-${t}`);const i=s.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Dt.warn(c.join(" "));return}Qr(new Ir(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const km="firebase-heartbeat-database",Am=1,$n="firebase-heartbeat-store";let Ea=null;function Ql(){return Ea||(Ea=Hp(km,Am,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore($n)}catch(t){console.warn(t)}}}}).catch(r=>{throw Zt.create("idb-open",{originalErrorMessage:r.message})})),Ea}async function Dm(r){try{const e=(await Ql()).transaction($n),t=await e.objectStore($n).get(Jl(r));return await e.done,t}catch(e){if(e instanceof Lt)Dt.warn(e.message);else{const t=Zt.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Dt.warn(t.message)}}}async function pu(r,e){try{const t=(await Ql()).transaction($n,"readwrite");await t.objectStore($n).put(e,Jl(r)),await t.done}catch(t){if(t instanceof Lt)Dt.warn(t.message);else{const n=Zt.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Dt.warn(n.message)}}}function Jl(r){return`${r.name}!${r.options.appId}`}/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Nm=1024,Rm=30;class Om{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Lm(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){var e,t;try{const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=mu();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(i=>i.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:n}),this._heartbeatsCache.heartbeats.length>Rm){const i=xm(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(n){Dt.warn(n)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=mu(),{heartbeatsToSend:n,unsentEntries:s}=Pm(this._heartbeatsCache.heartbeats),i=Zs(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return Dt.warn(t),""}}}function mu(){return new Date().toISOString().substring(0,10)}function Pm(r,e=Nm){const t=[];let n=r.slice();for(const s of r){const i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),gu(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),gu(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}class Lm{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return bp()?Ep().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const e=await Dm(this.app);return e!=null&&e.heartbeats?e:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const n=await this.read();return pu(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const n=await this.read();return pu(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}}function gu(r){return Zs(JSON.stringify({version:2,heartbeats:r})).length}function xm(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Mm(r){Qr(new Ir("platform-logger",e=>new Wp(e),"PRIVATE")),Qr(new Ir("heartbeat",e=>new Om(e),"PRIVATE")),er(Da,du,r),er(Da,du,"esm2017"),er("fire-js","")}Mm("");var yu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var tr,Yl;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(_,y){function b(){}b.prototype=y.prototype,_.D=y.prototype,_.prototype=new b,_.prototype.constructor=_,_.C=function(m,v,I){for(var w=Array(arguments.length-2),Se=2;Se<arguments.length;Se++)w[Se-2]=arguments[Se];return y.prototype[v].apply(m,w)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(n,t),n.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(_,y,b){b||(b=0);var m=Array(16);if(typeof y=="string")for(var v=0;16>v;++v)m[v]=y.charCodeAt(b++)|y.charCodeAt(b++)<<8|y.charCodeAt(b++)<<16|y.charCodeAt(b++)<<24;else for(v=0;16>v;++v)m[v]=y[b++]|y[b++]<<8|y[b++]<<16|y[b++]<<24;y=_.g[0],b=_.g[1],v=_.g[2];var I=_.g[3],w=y+(I^b&(v^I))+m[0]+3614090360&4294967295;y=b+(w<<7&4294967295|w>>>25),w=I+(v^y&(b^v))+m[1]+3905402710&4294967295,I=y+(w<<12&4294967295|w>>>20),w=v+(b^I&(y^b))+m[2]+606105819&4294967295,v=I+(w<<17&4294967295|w>>>15),w=b+(y^v&(I^y))+m[3]+3250441966&4294967295,b=v+(w<<22&4294967295|w>>>10),w=y+(I^b&(v^I))+m[4]+4118548399&4294967295,y=b+(w<<7&4294967295|w>>>25),w=I+(v^y&(b^v))+m[5]+1200080426&4294967295,I=y+(w<<12&4294967295|w>>>20),w=v+(b^I&(y^b))+m[6]+2821735955&4294967295,v=I+(w<<17&4294967295|w>>>15),w=b+(y^v&(I^y))+m[7]+4249261313&4294967295,b=v+(w<<22&4294967295|w>>>10),w=y+(I^b&(v^I))+m[8]+1770035416&4294967295,y=b+(w<<7&4294967295|w>>>25),w=I+(v^y&(b^v))+m[9]+2336552879&4294967295,I=y+(w<<12&4294967295|w>>>20),w=v+(b^I&(y^b))+m[10]+4294925233&4294967295,v=I+(w<<17&4294967295|w>>>15),w=b+(y^v&(I^y))+m[11]+2304563134&4294967295,b=v+(w<<22&4294967295|w>>>10),w=y+(I^b&(v^I))+m[12]+1804603682&4294967295,y=b+(w<<7&4294967295|w>>>25),w=I+(v^y&(b^v))+m[13]+4254626195&4294967295,I=y+(w<<12&4294967295|w>>>20),w=v+(b^I&(y^b))+m[14]+2792965006&4294967295,v=I+(w<<17&4294967295|w>>>15),w=b+(y^v&(I^y))+m[15]+1236535329&4294967295,b=v+(w<<22&4294967295|w>>>10),w=y+(v^I&(b^v))+m[1]+4129170786&4294967295,y=b+(w<<5&4294967295|w>>>27),w=I+(b^v&(y^b))+m[6]+3225465664&4294967295,I=y+(w<<9&4294967295|w>>>23),w=v+(y^b&(I^y))+m[11]+643717713&4294967295,v=I+(w<<14&4294967295|w>>>18),w=b+(I^y&(v^I))+m[0]+3921069994&4294967295,b=v+(w<<20&4294967295|w>>>12),w=y+(v^I&(b^v))+m[5]+3593408605&4294967295,y=b+(w<<5&4294967295|w>>>27),w=I+(b^v&(y^b))+m[10]+38016083&4294967295,I=y+(w<<9&4294967295|w>>>23),w=v+(y^b&(I^y))+m[15]+3634488961&4294967295,v=I+(w<<14&4294967295|w>>>18),w=b+(I^y&(v^I))+m[4]+3889429448&4294967295,b=v+(w<<20&4294967295|w>>>12),w=y+(v^I&(b^v))+m[9]+568446438&4294967295,y=b+(w<<5&4294967295|w>>>27),w=I+(b^v&(y^b))+m[14]+3275163606&4294967295,I=y+(w<<9&4294967295|w>>>23),w=v+(y^b&(I^y))+m[3]+4107603335&4294967295,v=I+(w<<14&4294967295|w>>>18),w=b+(I^y&(v^I))+m[8]+1163531501&4294967295,b=v+(w<<20&4294967295|w>>>12),w=y+(v^I&(b^v))+m[13]+2850285829&4294967295,y=b+(w<<5&4294967295|w>>>27),w=I+(b^v&(y^b))+m[2]+4243563512&4294967295,I=y+(w<<9&4294967295|w>>>23),w=v+(y^b&(I^y))+m[7]+1735328473&4294967295,v=I+(w<<14&4294967295|w>>>18),w=b+(I^y&(v^I))+m[12]+2368359562&4294967295,b=v+(w<<20&4294967295|w>>>12),w=y+(b^v^I)+m[5]+4294588738&4294967295,y=b+(w<<4&4294967295|w>>>28),w=I+(y^b^v)+m[8]+2272392833&4294967295,I=y+(w<<11&4294967295|w>>>21),w=v+(I^y^b)+m[11]+1839030562&4294967295,v=I+(w<<16&4294967295|w>>>16),w=b+(v^I^y)+m[14]+4259657740&4294967295,b=v+(w<<23&4294967295|w>>>9),w=y+(b^v^I)+m[1]+2763975236&4294967295,y=b+(w<<4&4294967295|w>>>28),w=I+(y^b^v)+m[4]+1272893353&4294967295,I=y+(w<<11&4294967295|w>>>21),w=v+(I^y^b)+m[7]+4139469664&4294967295,v=I+(w<<16&4294967295|w>>>16),w=b+(v^I^y)+m[10]+3200236656&4294967295,b=v+(w<<23&4294967295|w>>>9),w=y+(b^v^I)+m[13]+681279174&4294967295,y=b+(w<<4&4294967295|w>>>28),w=I+(y^b^v)+m[0]+3936430074&4294967295,I=y+(w<<11&4294967295|w>>>21),w=v+(I^y^b)+m[3]+3572445317&4294967295,v=I+(w<<16&4294967295|w>>>16),w=b+(v^I^y)+m[6]+76029189&4294967295,b=v+(w<<23&4294967295|w>>>9),w=y+(b^v^I)+m[9]+3654602809&4294967295,y=b+(w<<4&4294967295|w>>>28),w=I+(y^b^v)+m[12]+3873151461&4294967295,I=y+(w<<11&4294967295|w>>>21),w=v+(I^y^b)+m[15]+530742520&4294967295,v=I+(w<<16&4294967295|w>>>16),w=b+(v^I^y)+m[2]+3299628645&4294967295,b=v+(w<<23&4294967295|w>>>9),w=y+(v^(b|~I))+m[0]+4096336452&4294967295,y=b+(w<<6&4294967295|w>>>26),w=I+(b^(y|~v))+m[7]+1126891415&4294967295,I=y+(w<<10&4294967295|w>>>22),w=v+(y^(I|~b))+m[14]+2878612391&4294967295,v=I+(w<<15&4294967295|w>>>17),w=b+(I^(v|~y))+m[5]+4237533241&4294967295,b=v+(w<<21&4294967295|w>>>11),w=y+(v^(b|~I))+m[12]+1700485571&4294967295,y=b+(w<<6&4294967295|w>>>26),w=I+(b^(y|~v))+m[3]+2399980690&4294967295,I=y+(w<<10&4294967295|w>>>22),w=v+(y^(I|~b))+m[10]+4293915773&4294967295,v=I+(w<<15&4294967295|w>>>17),w=b+(I^(v|~y))+m[1]+2240044497&4294967295,b=v+(w<<21&4294967295|w>>>11),w=y+(v^(b|~I))+m[8]+1873313359&4294967295,y=b+(w<<6&4294967295|w>>>26),w=I+(b^(y|~v))+m[15]+4264355552&4294967295,I=y+(w<<10&4294967295|w>>>22),w=v+(y^(I|~b))+m[6]+2734768916&4294967295,v=I+(w<<15&4294967295|w>>>17),w=b+(I^(v|~y))+m[13]+1309151649&4294967295,b=v+(w<<21&4294967295|w>>>11),w=y+(v^(b|~I))+m[4]+4149444226&4294967295,y=b+(w<<6&4294967295|w>>>26),w=I+(b^(y|~v))+m[11]+3174756917&4294967295,I=y+(w<<10&4294967295|w>>>22),w=v+(y^(I|~b))+m[2]+718787259&4294967295,v=I+(w<<15&4294967295|w>>>17),w=b+(I^(v|~y))+m[9]+3951481745&4294967295,_.g[0]=_.g[0]+y&4294967295,_.g[1]=_.g[1]+(v+(w<<21&4294967295|w>>>11))&4294967295,_.g[2]=_.g[2]+v&4294967295,_.g[3]=_.g[3]+I&4294967295}n.prototype.u=function(_,y){y===void 0&&(y=_.length);for(var b=y-this.blockSize,m=this.B,v=this.h,I=0;I<y;){if(v==0)for(;I<=b;)s(this,_,I),I+=this.blockSize;if(typeof _=="string"){for(;I<y;)if(m[v++]=_.charCodeAt(I++),v==this.blockSize){s(this,m),v=0;break}}else for(;I<y;)if(m[v++]=_[I++],v==this.blockSize){s(this,m),v=0;break}}this.h=v,this.o+=y},n.prototype.v=function(){var _=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);_[0]=128;for(var y=1;y<_.length-8;++y)_[y]=0;var b=8*this.o;for(y=_.length-8;y<_.length;++y)_[y]=b&255,b/=256;for(this.u(_),_=Array(16),y=b=0;4>y;++y)for(var m=0;32>m;m+=8)_[b++]=this.g[y]>>>m&255;return _};function i(_,y){var b=c;return Object.prototype.hasOwnProperty.call(b,_)?b[_]:b[_]=y(_)}function o(_,y){this.h=y;for(var b=[],m=!0,v=_.length-1;0<=v;v--){var I=_[v]|0;m&&I==y||(b[v]=I,m=!1)}this.g=b}var c={};function l(_){return-128<=_&&128>_?i(_,function(y){return new o([y|0],0>y?-1:0)}):new o([_|0],0>_?-1:0)}function d(_){if(isNaN(_)||!isFinite(_))return g;if(0>_)return N(d(-_));for(var y=[],b=1,m=0;_>=b;m++)y[m]=_/b|0,b*=4294967296;return new o(y,0)}function p(_,y){if(_.length==0)throw Error("number format error: empty string");if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(_.charAt(0)=="-")return N(p(_.substring(1),y));if(0<=_.indexOf("-"))throw Error('number format error: interior "-" character');for(var b=d(Math.pow(y,8)),m=g,v=0;v<_.length;v+=8){var I=Math.min(8,_.length-v),w=parseInt(_.substring(v,v+I),y);8>I?(I=d(Math.pow(y,I)),m=m.j(I).add(d(w))):(m=m.j(b),m=m.add(d(w)))}return m}var g=l(0),E=l(1),S=l(16777216);r=o.prototype,r.m=function(){if(R(this))return-N(this).m();for(var _=0,y=1,b=0;b<this.g.length;b++){var m=this.i(b);_+=(0<=m?m:4294967296+m)*y,y*=4294967296}return _},r.toString=function(_){if(_=_||10,2>_||36<_)throw Error("radix out of range: "+_);if(A(this))return"0";if(R(this))return"-"+N(this).toString(_);for(var y=d(Math.pow(_,6)),b=this,m="";;){var v=ae(b,y).g;b=B(b,v.j(y));var I=((0<b.g.length?b.g[0]:b.h)>>>0).toString(_);if(b=v,A(b))return I+m;for(;6>I.length;)I="0"+I;m=I+m}},r.i=function(_){return 0>_?0:_<this.g.length?this.g[_]:this.h};function A(_){if(_.h!=0)return!1;for(var y=0;y<_.g.length;y++)if(_.g[y]!=0)return!1;return!0}function R(_){return _.h==-1}r.l=function(_){return _=B(this,_),R(_)?-1:A(_)?0:1};function N(_){for(var y=_.g.length,b=[],m=0;m<y;m++)b[m]=~_.g[m];return new o(b,~_.h).add(E)}r.abs=function(){return R(this)?N(this):this},r.add=function(_){for(var y=Math.max(this.g.length,_.g.length),b=[],m=0,v=0;v<=y;v++){var I=m+(this.i(v)&65535)+(_.i(v)&65535),w=(I>>>16)+(this.i(v)>>>16)+(_.i(v)>>>16);m=w>>>16,I&=65535,w&=65535,b[v]=w<<16|I}return new o(b,b[b.length-1]&-2147483648?-1:0)};function B(_,y){return _.add(N(y))}r.j=function(_){if(A(this)||A(_))return g;if(R(this))return R(_)?N(this).j(N(_)):N(N(this).j(_));if(R(_))return N(this.j(N(_)));if(0>this.l(S)&&0>_.l(S))return d(this.m()*_.m());for(var y=this.g.length+_.g.length,b=[],m=0;m<2*y;m++)b[m]=0;for(m=0;m<this.g.length;m++)for(var v=0;v<_.g.length;v++){var I=this.i(m)>>>16,w=this.i(m)&65535,Se=_.i(v)>>>16,Oe=_.i(v)&65535;b[2*m+2*v]+=w*Oe,z(b,2*m+2*v),b[2*m+2*v+1]+=I*Oe,z(b,2*m+2*v+1),b[2*m+2*v+1]+=w*Se,z(b,2*m+2*v+1),b[2*m+2*v+2]+=I*Se,z(b,2*m+2*v+2)}for(m=0;m<y;m++)b[m]=b[2*m+1]<<16|b[2*m];for(m=y;m<2*y;m++)b[m]=0;return new o(b,0)};function z(_,y){for(;(_[y]&65535)!=_[y];)_[y+1]+=_[y]>>>16,_[y]&=65535,y++}function Y(_,y){this.g=_,this.h=y}function ae(_,y){if(A(y))throw Error("division by zero");if(A(_))return new Y(g,g);if(R(_))return y=ae(N(_),y),new Y(N(y.g),N(y.h));if(R(y))return y=ae(_,N(y)),new Y(N(y.g),y.h);if(30<_.g.length){if(R(_)||R(y))throw Error("slowDivide_ only works with positive integers.");for(var b=E,m=y;0>=m.l(_);)b=Re(b),m=Re(m);var v=ce(b,1),I=ce(m,1);for(m=ce(m,2),b=ce(b,2);!A(m);){var w=I.add(m);0>=w.l(_)&&(v=v.add(b),I=w),m=ce(m,1),b=ce(b,1)}return y=B(_,v.j(y)),new Y(v,y)}for(v=g;0<=_.l(y);){for(b=Math.max(1,Math.floor(_.m()/y.m())),m=Math.ceil(Math.log(b)/Math.LN2),m=48>=m?1:Math.pow(2,m-48),I=d(b),w=I.j(y);R(w)||0<w.l(_);)b-=m,I=d(b),w=I.j(y);A(I)&&(I=E),v=v.add(I),_=B(_,w)}return new Y(v,_)}r.A=function(_){return ae(this,_).h},r.and=function(_){for(var y=Math.max(this.g.length,_.g.length),b=[],m=0;m<y;m++)b[m]=this.i(m)&_.i(m);return new o(b,this.h&_.h)},r.or=function(_){for(var y=Math.max(this.g.length,_.g.length),b=[],m=0;m<y;m++)b[m]=this.i(m)|_.i(m);return new o(b,this.h|_.h)},r.xor=function(_){for(var y=Math.max(this.g.length,_.g.length),b=[],m=0;m<y;m++)b[m]=this.i(m)^_.i(m);return new o(b,this.h^_.h)};function Re(_){for(var y=_.g.length+1,b=[],m=0;m<y;m++)b[m]=_.i(m)<<1|_.i(m-1)>>>31;return new o(b,_.h)}function ce(_,y){var b=y>>5;y%=32;for(var m=_.g.length-b,v=[],I=0;I<m;I++)v[I]=0<y?_.i(I+b)>>>y|_.i(I+b+1)<<32-y:_.i(I+b);return new o(v,_.h)}n.prototype.digest=n.prototype.v,n.prototype.reset=n.prototype.s,n.prototype.update=n.prototype.u,Yl=n,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=p,tr=o}).apply(typeof yu<"u"?yu:typeof self<"u"?self:typeof window<"u"?window:{});var xs=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Xl,On,Zl,qs,Oa,eh,th,rh;(function(){var r,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,u,h){return a==Array.prototype||a==Object.prototype||(a[u]=h.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof xs=="object"&&xs];for(var u=0;u<a.length;++u){var h=a[u];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var n=t(this);function s(a,u){if(u)e:{var h=n;a=a.split(".");for(var f=0;f<a.length-1;f++){var T=a[f];if(!(T in h))break e;h=h[T]}a=a[a.length-1],f=h[a],u=u(f),u!=f&&u!=null&&e(h,a,{configurable:!0,writable:!0,value:u})}}function i(a,u){a instanceof String&&(a+="");var h=0,f=!1,T={next:function(){if(!f&&h<a.length){var C=h++;return{value:u(C,a[C]),done:!1}}return f=!0,{done:!0,value:void 0}}};return T[Symbol.iterator]=function(){return T},T}s("Array.prototype.values",function(a){return a||function(){return i(this,function(u,h){return h})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},c=this||self;function l(a){var u=typeof a;return u=u!="object"?u:a?Array.isArray(a)?"array":u:"null",u=="array"||u=="object"&&typeof a.length=="number"}function d(a){var u=typeof a;return u=="object"&&a!=null||u=="function"}function p(a,u,h){return a.call.apply(a.bind,arguments)}function g(a,u,h){if(!a)throw Error();if(2<arguments.length){var f=Array.prototype.slice.call(arguments,2);return function(){var T=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(T,f),a.apply(u,T)}}return function(){return a.apply(u,arguments)}}function E(a,u,h){return E=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:g,E.apply(null,arguments)}function S(a,u){var h=Array.prototype.slice.call(arguments,1);return function(){var f=h.slice();return f.push.apply(f,arguments),a.apply(this,f)}}function A(a,u){function h(){}h.prototype=u.prototype,a.aa=u.prototype,a.prototype=new h,a.prototype.constructor=a,a.Qb=function(f,T,C){for(var L=Array(arguments.length-2),re=2;re<arguments.length;re++)L[re-2]=arguments[re];return u.prototype[T].apply(f,L)}}function R(a){const u=a.length;if(0<u){const h=Array(u);for(let f=0;f<u;f++)h[f]=a[f];return h}return[]}function N(a,u){for(let h=1;h<arguments.length;h++){const f=arguments[h];if(l(f)){const T=a.length||0,C=f.length||0;a.length=T+C;for(let L=0;L<C;L++)a[T+L]=f[L]}else a.push(f)}}class B{constructor(u,h){this.i=u,this.j=h,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function z(a){return/^[\s\xa0]*$/.test(a)}function Y(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function ae(a){return ae[" "](a),a}ae[" "]=function(){};var Re=Y().indexOf("Gecko")!=-1&&!(Y().toLowerCase().indexOf("webkit")!=-1&&Y().indexOf("Edge")==-1)&&!(Y().indexOf("Trident")!=-1||Y().indexOf("MSIE")!=-1)&&Y().indexOf("Edge")==-1;function ce(a,u,h){for(const f in a)u.call(h,a[f],f,a)}function _(a,u){for(const h in a)u.call(void 0,a[h],h,a)}function y(a){const u={};for(const h in a)u[h]=a[h];return u}const b="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function m(a,u){let h,f;for(let T=1;T<arguments.length;T++){f=arguments[T];for(h in f)a[h]=f[h];for(let C=0;C<b.length;C++)h=b[C],Object.prototype.hasOwnProperty.call(f,h)&&(a[h]=f[h])}}function v(a){var u=1;a=a.split(":");const h=[];for(;0<u&&a.length;)h.push(a.shift()),u--;return a.length&&h.push(a.join(":")),h}function I(a){c.setTimeout(()=>{throw a},0)}function w(){var a=Ki;let u=null;return a.g&&(u=a.g,a.g=a.g.next,a.g||(a.h=null),u.next=null),u}class Se{constructor(){this.h=this.g=null}add(u,h){const f=Oe.get();f.set(u,h),this.h?this.h.next=f:this.g=f,this.h=f}}var Oe=new B(()=>new wf,a=>a.reset());class wf{constructor(){this.next=this.g=this.h=null}set(u,h){this.h=u,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let pn,mn=!1,Ki=new Se,ac=()=>{const a=c.Promise.resolve(void 0);pn=()=>{a.then(bf)}};var bf=()=>{for(var a;a=w();){try{a.h.call(a.g)}catch(h){I(h)}var u=Oe;u.j(a),100>u.h&&(u.h++,a.next=u.g,u.g=a)}mn=!1};function Ut(){this.s=this.s,this.C=this.C}Ut.prototype.s=!1,Ut.prototype.ma=function(){this.s||(this.s=!0,this.N())},Ut.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Pe(a,u){this.type=a,this.g=this.target=u,this.defaultPrevented=!1}Pe.prototype.h=function(){this.defaultPrevented=!0};var Ef=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,u=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const h=()=>{};c.addEventListener("test",h,u),c.removeEventListener("test",h,u)}catch{}return a})();function gn(a,u){if(Pe.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var h=this.type=a.type,f=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=u,u=a.relatedTarget){if(Re){e:{try{ae(u.nodeName);var T=!0;break e}catch{}T=!1}T||(u=null)}}else h=="mouseover"?u=a.fromElement:h=="mouseout"&&(u=a.toElement);this.relatedTarget=u,f?(this.clientX=f.clientX!==void 0?f.clientX:f.pageX,this.clientY=f.clientY!==void 0?f.clientY:f.pageY,this.screenX=f.screenX||0,this.screenY=f.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:_f[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&gn.aa.h.call(this)}}A(gn,Pe);var _f={2:"touch",3:"pen",4:"mouse"};gn.prototype.h=function(){gn.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var gs="closure_listenable_"+(1e6*Math.random()|0),If=0;function Tf(a,u,h,f,T){this.listener=a,this.proxy=null,this.src=u,this.type=h,this.capture=!!f,this.ha=T,this.key=++If,this.da=this.fa=!1}function ys(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function vs(a){this.src=a,this.g={},this.h=0}vs.prototype.add=function(a,u,h,f,T){var C=a.toString();a=this.g[C],a||(a=this.g[C]=[],this.h++);var L=Qi(a,u,f,T);return-1<L?(u=a[L],h||(u.fa=!1)):(u=new Tf(u,this.src,C,!!f,T),u.fa=h,a.push(u)),u};function Wi(a,u){var h=u.type;if(h in a.g){var f=a.g[h],T=Array.prototype.indexOf.call(f,u,void 0),C;(C=0<=T)&&Array.prototype.splice.call(f,T,1),C&&(ys(u),a.g[h].length==0&&(delete a.g[h],a.h--))}}function Qi(a,u,h,f){for(var T=0;T<a.length;++T){var C=a[T];if(!C.da&&C.listener==u&&C.capture==!!h&&C.ha==f)return T}return-1}var Ji="closure_lm_"+(1e6*Math.random()|0),Yi={};function oc(a,u,h,f,T){if(Array.isArray(u)){for(var C=0;C<u.length;C++)oc(a,u[C],h,f,T);return null}return h=lc(h),a&&a[gs]?a.K(u,h,d(f)?!!f.capture:!1,T):Sf(a,u,h,!1,f,T)}function Sf(a,u,h,f,T,C){if(!u)throw Error("Invalid event type");var L=d(T)?!!T.capture:!!T,re=Zi(a);if(re||(a[Ji]=re=new vs(a)),h=re.add(u,h,f,L,C),h.proxy)return h;if(f=Cf(),h.proxy=f,f.src=a,f.listener=h,a.addEventListener)Ef||(T=L),T===void 0&&(T=!1),a.addEventListener(u.toString(),f,T);else if(a.attachEvent)a.attachEvent(uc(u.toString()),f);else if(a.addListener&&a.removeListener)a.addListener(f);else throw Error("addEventListener and attachEvent are unavailable.");return h}function Cf(){function a(h){return u.call(a.src,a.listener,h)}const u=kf;return a}function cc(a,u,h,f,T){if(Array.isArray(u))for(var C=0;C<u.length;C++)cc(a,u[C],h,f,T);else f=d(f)?!!f.capture:!!f,h=lc(h),a&&a[gs]?(a=a.i,u=String(u).toString(),u in a.g&&(C=a.g[u],h=Qi(C,h,f,T),-1<h&&(ys(C[h]),Array.prototype.splice.call(C,h,1),C.length==0&&(delete a.g[u],a.h--)))):a&&(a=Zi(a))&&(u=a.g[u.toString()],a=-1,u&&(a=Qi(u,h,f,T)),(h=-1<a?u[a]:null)&&Xi(h))}function Xi(a){if(typeof a!="number"&&a&&!a.da){var u=a.src;if(u&&u[gs])Wi(u.i,a);else{var h=a.type,f=a.proxy;u.removeEventListener?u.removeEventListener(h,f,a.capture):u.detachEvent?u.detachEvent(uc(h),f):u.addListener&&u.removeListener&&u.removeListener(f),(h=Zi(u))?(Wi(h,a),h.h==0&&(h.src=null,u[Ji]=null)):ys(a)}}}function uc(a){return a in Yi?Yi[a]:Yi[a]="on"+a}function kf(a,u){if(a.da)a=!0;else{u=new gn(u,this);var h=a.listener,f=a.ha||a.src;a.fa&&Xi(a),a=h.call(f,u)}return a}function Zi(a){return a=a[Ji],a instanceof vs?a:null}var ea="__closure_events_fn_"+(1e9*Math.random()>>>0);function lc(a){return typeof a=="function"?a:(a[ea]||(a[ea]=function(u){return a.handleEvent(u)}),a[ea])}function Le(){Ut.call(this),this.i=new vs(this),this.M=this,this.F=null}A(Le,Ut),Le.prototype[gs]=!0,Le.prototype.removeEventListener=function(a,u,h,f){cc(this,a,u,h,f)};function je(a,u){var h,f=a.F;if(f)for(h=[];f;f=f.F)h.push(f);if(a=a.M,f=u.type||u,typeof u=="string")u=new Pe(u,a);else if(u instanceof Pe)u.target=u.target||a;else{var T=u;u=new Pe(f,a),m(u,T)}if(T=!0,h)for(var C=h.length-1;0<=C;C--){var L=u.g=h[C];T=ws(L,f,!0,u)&&T}if(L=u.g=a,T=ws(L,f,!0,u)&&T,T=ws(L,f,!1,u)&&T,h)for(C=0;C<h.length;C++)L=u.g=h[C],T=ws(L,f,!1,u)&&T}Le.prototype.N=function(){if(Le.aa.N.call(this),this.i){var a=this.i,u;for(u in a.g){for(var h=a.g[u],f=0;f<h.length;f++)ys(h[f]);delete a.g[u],a.h--}}this.F=null},Le.prototype.K=function(a,u,h,f){return this.i.add(String(a),u,!1,h,f)},Le.prototype.L=function(a,u,h,f){return this.i.add(String(a),u,!0,h,f)};function ws(a,u,h,f){if(u=a.i.g[String(u)],!u)return!0;u=u.concat();for(var T=!0,C=0;C<u.length;++C){var L=u[C];if(L&&!L.da&&L.capture==h){var re=L.listener,Ce=L.ha||L.src;L.fa&&Wi(a.i,L),T=re.call(Ce,f)!==!1&&T}}return T&&!f.defaultPrevented}function hc(a,u,h){if(typeof a=="function")h&&(a=E(a,h));else if(a&&typeof a.handleEvent=="function")a=E(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:c.setTimeout(a,u||0)}function dc(a){a.g=hc(()=>{a.g=null,a.i&&(a.i=!1,dc(a))},a.l);const u=a.h;a.h=null,a.m.apply(null,u)}class Af extends Ut{constructor(u,h){super(),this.m=u,this.l=h,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:dc(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function yn(a){Ut.call(this),this.h=a,this.g={}}A(yn,Ut);var fc=[];function pc(a){ce(a.g,function(u,h){this.g.hasOwnProperty(h)&&Xi(u)},a),a.g={}}yn.prototype.N=function(){yn.aa.N.call(this),pc(this)},yn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ta=c.JSON.stringify,Df=c.JSON.parse,Nf=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function ra(){}ra.prototype.h=null;function mc(a){return a.h||(a.h=a.i())}function gc(){}var vn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function na(){Pe.call(this,"d")}A(na,Pe);function sa(){Pe.call(this,"c")}A(sa,Pe);var gr={},yc=null;function bs(){return yc=yc||new Le}gr.La="serverreachability";function vc(a){Pe.call(this,gr.La,a)}A(vc,Pe);function wn(a){const u=bs();je(u,new vc(u))}gr.STAT_EVENT="statevent";function wc(a,u){Pe.call(this,gr.STAT_EVENT,a),this.stat=u}A(wc,Pe);function qe(a){const u=bs();je(u,new wc(u,a))}gr.Ma="timingevent";function bc(a,u){Pe.call(this,gr.Ma,a),this.size=u}A(bc,Pe);function bn(a,u){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},u)}function En(){this.g=!0}En.prototype.xa=function(){this.g=!1};function Rf(a,u,h,f,T,C){a.info(function(){if(a.g)if(C)for(var L="",re=C.split("&"),Ce=0;Ce<re.length;Ce++){var X=re[Ce].split("=");if(1<X.length){var xe=X[0];X=X[1];var $e=xe.split("_");L=2<=$e.length&&$e[1]=="type"?L+(xe+"="+X+"&"):L+(xe+"=redacted&")}}else L=null;else L=C;return"XMLHTTP REQ ("+f+") [attempt "+T+"]: "+u+`
`+h+`
`+L})}function Of(a,u,h,f,T,C,L){a.info(function(){return"XMLHTTP RESP ("+f+") [ attempt "+T+"]: "+u+`
`+h+`
`+C+" "+L})}function Rr(a,u,h,f){a.info(function(){return"XMLHTTP TEXT ("+u+"): "+Lf(a,h)+(f?" "+f:"")})}function Pf(a,u){a.info(function(){return"TIMEOUT: "+u})}En.prototype.info=function(){};function Lf(a,u){if(!a.g)return u;if(!u)return null;try{var h=JSON.parse(u);if(h){for(a=0;a<h.length;a++)if(Array.isArray(h[a])){var f=h[a];if(!(2>f.length)){var T=f[1];if(Array.isArray(T)&&!(1>T.length)){var C=T[0];if(C!="noop"&&C!="stop"&&C!="close")for(var L=1;L<T.length;L++)T[L]=""}}}}return ta(h)}catch{return u}}var Es={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Ec={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ia;function _s(){}A(_s,ra),_s.prototype.g=function(){return new XMLHttpRequest},_s.prototype.i=function(){return{}},ia=new _s;function Ft(a,u,h,f){this.j=a,this.i=u,this.l=h,this.R=f||1,this.U=new yn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new _c}function _c(){this.i=null,this.g="",this.h=!1}var Ic={},aa={};function oa(a,u,h){a.L=1,a.v=Cs(_t(u)),a.m=h,a.P=!0,Tc(a,null)}function Tc(a,u){a.F=Date.now(),Is(a),a.A=_t(a.v);var h=a.A,f=a.R;Array.isArray(f)||(f=[String(f)]),Uc(h.i,"t",f),a.C=0,h=a.j.J,a.h=new _c,a.g=ru(a.j,h?u:null,!a.m),0<a.O&&(a.M=new Af(E(a.Y,a,a.g),a.O)),u=a.U,h=a.g,f=a.ca;var T="readystatechange";Array.isArray(T)||(T&&(fc[0]=T.toString()),T=fc);for(var C=0;C<T.length;C++){var L=oc(h,T[C],f||u.handleEvent,!1,u.h||u);if(!L)break;u.g[L.key]=L}u=a.H?y(a.H):{},a.m?(a.u||(a.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,u)):(a.u="GET",a.g.ea(a.A,a.u,null,u)),wn(),Rf(a.i,a.u,a.A,a.l,a.R,a.m)}Ft.prototype.ca=function(a){a=a.target;const u=this.M;u&&It(a)==3?u.j():this.Y(a)},Ft.prototype.Y=function(a){try{if(a==this.g)e:{const $e=It(this.g);var u=this.g.Ba();const Lr=this.g.Z();if(!(3>$e)&&($e!=3||this.g&&(this.h.h||this.g.oa()||Hc(this.g)))){this.J||$e!=4||u==7||(u==8||0>=Lr?wn(3):wn(2)),ca(this);var h=this.g.Z();this.X=h;t:if(Sc(this)){var f=Hc(this.g);a="";var T=f.length,C=It(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){yr(this),_n(this);var L="";break t}this.h.i=new c.TextDecoder}for(u=0;u<T;u++)this.h.h=!0,a+=this.h.i.decode(f[u],{stream:!(C&&u==T-1)});f.length=0,this.h.g+=a,this.C=0,L=this.h.g}else L=this.g.oa();if(this.o=h==200,Of(this.i,this.u,this.A,this.l,this.R,$e,h),this.o){if(this.T&&!this.K){t:{if(this.g){var re,Ce=this.g;if((re=Ce.g?Ce.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!z(re)){var X=re;break t}}X=null}if(h=X)Rr(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,ua(this,h);else{this.o=!1,this.s=3,qe(12),yr(this),_n(this);break e}}if(this.P){h=!0;let et;for(;!this.J&&this.C<L.length;)if(et=xf(this,L),et==aa){$e==4&&(this.s=4,qe(14),h=!1),Rr(this.i,this.l,null,"[Incomplete Response]");break}else if(et==Ic){this.s=4,qe(15),Rr(this.i,this.l,L,"[Invalid Chunk]"),h=!1;break}else Rr(this.i,this.l,et,null),ua(this,et);if(Sc(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),$e!=4||L.length!=0||this.h.h||(this.s=1,qe(16),h=!1),this.o=this.o&&h,!h)Rr(this.i,this.l,L,"[Invalid Chunked Response]"),yr(this),_n(this);else if(0<L.length&&!this.W){this.W=!0;var xe=this.j;xe.g==this&&xe.ba&&!xe.M&&(xe.j.info("Great, no buffering proxy detected. Bytes received: "+L.length),ma(xe),xe.M=!0,qe(11))}}else Rr(this.i,this.l,L,null),ua(this,L);$e==4&&yr(this),this.o&&!this.J&&($e==4?Xc(this.j,this):(this.o=!1,Is(this)))}else Xf(this.g),h==400&&0<L.indexOf("Unknown SID")?(this.s=3,qe(12)):(this.s=0,qe(13)),yr(this),_n(this)}}}catch{}finally{}};function Sc(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function xf(a,u){var h=a.C,f=u.indexOf(`
`,h);return f==-1?aa:(h=Number(u.substring(h,f)),isNaN(h)?Ic:(f+=1,f+h>u.length?aa:(u=u.slice(f,f+h),a.C=f+h,u)))}Ft.prototype.cancel=function(){this.J=!0,yr(this)};function Is(a){a.S=Date.now()+a.I,Cc(a,a.I)}function Cc(a,u){if(a.B!=null)throw Error("WatchDog timer not null");a.B=bn(E(a.ba,a),u)}function ca(a){a.B&&(c.clearTimeout(a.B),a.B=null)}Ft.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(Pf(this.i,this.A),this.L!=2&&(wn(),qe(17)),yr(this),this.s=2,_n(this)):Cc(this,this.S-a)};function _n(a){a.j.G==0||a.J||Xc(a.j,a)}function yr(a){ca(a);var u=a.M;u&&typeof u.ma=="function"&&u.ma(),a.M=null,pc(a.U),a.g&&(u=a.g,a.g=null,u.abort(),u.ma())}function ua(a,u){try{var h=a.j;if(h.G!=0&&(h.g==a||la(h.h,a))){if(!a.K&&la(h.h,a)&&h.G==3){try{var f=h.Da.g.parse(u)}catch{f=null}if(Array.isArray(f)&&f.length==3){var T=f;if(T[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<a.F)Os(h),Ns(h);else break e;pa(h),qe(18)}}else h.za=T[1],0<h.za-h.T&&37500>T[2]&&h.F&&h.v==0&&!h.C&&(h.C=bn(E(h.Za,h),6e3));if(1>=Dc(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else wr(h,11)}else if((a.K||h.g==a)&&Os(h),!z(u))for(T=h.Da.g.parse(u),u=0;u<T.length;u++){let X=T[u];if(h.T=X[0],X=X[1],h.G==2)if(X[0]=="c"){h.K=X[1],h.ia=X[2];const xe=X[3];xe!=null&&(h.la=xe,h.j.info("VER="+h.la));const $e=X[4];$e!=null&&(h.Aa=$e,h.j.info("SVER="+h.Aa));const Lr=X[5];Lr!=null&&typeof Lr=="number"&&0<Lr&&(f=1.5*Lr,h.L=f,h.j.info("backChannelRequestTimeoutMs_="+f)),f=h;const et=a.g;if(et){const Ls=et.g?et.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ls){var C=f.h;C.g||Ls.indexOf("spdy")==-1&&Ls.indexOf("quic")==-1&&Ls.indexOf("h2")==-1||(C.j=C.l,C.g=new Set,C.h&&(ha(C,C.h),C.h=null))}if(f.D){const ga=et.g?et.g.getResponseHeader("X-HTTP-Session-Id"):null;ga&&(f.ya=ga,te(f.I,f.D,ga))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-a.F,h.j.info("Handshake RTT: "+h.R+"ms")),f=h;var L=a;if(f.qa=tu(f,f.J?f.ia:null,f.W),L.K){Nc(f.h,L);var re=L,Ce=f.L;Ce&&(re.I=Ce),re.B&&(ca(re),Is(re)),f.g=L}else Jc(f);0<h.i.length&&Rs(h)}else X[0]!="stop"&&X[0]!="close"||wr(h,7);else h.G==3&&(X[0]=="stop"||X[0]=="close"?X[0]=="stop"?wr(h,7):fa(h):X[0]!="noop"&&h.l&&h.l.ta(X),h.v=0)}}wn(4)}catch{}}var Mf=class{constructor(a,u){this.g=a,this.map=u}};function kc(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Ac(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Dc(a){return a.h?1:a.g?a.g.size:0}function la(a,u){return a.h?a.h==u:a.g?a.g.has(u):!1}function ha(a,u){a.g?a.g.add(u):a.h=u}function Nc(a,u){a.h&&a.h==u?a.h=null:a.g&&a.g.has(u)&&a.g.delete(u)}kc.prototype.cancel=function(){if(this.i=Rc(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function Rc(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let u=a.i;for(const h of a.g.values())u=u.concat(h.D);return u}return R(a.i)}function Vf(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(l(a)){for(var u=[],h=a.length,f=0;f<h;f++)u.push(a[f]);return u}u=[],h=0;for(f in a)u[h++]=a[f];return u}function Uf(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(l(a)||typeof a=="string"){var u=[];a=a.length;for(var h=0;h<a;h++)u.push(h);return u}u=[],h=0;for(const f in a)u[h++]=f;return u}}}function Oc(a,u){if(a.forEach&&typeof a.forEach=="function")a.forEach(u,void 0);else if(l(a)||typeof a=="string")Array.prototype.forEach.call(a,u,void 0);else for(var h=Uf(a),f=Vf(a),T=f.length,C=0;C<T;C++)u.call(void 0,f[C],h&&h[C],a)}var Pc=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Ff(a,u){if(a){a=a.split("&");for(var h=0;h<a.length;h++){var f=a[h].indexOf("="),T=null;if(0<=f){var C=a[h].substring(0,f);T=a[h].substring(f+1)}else C=a[h];u(C,T?decodeURIComponent(T.replace(/\+/g," ")):"")}}}function vr(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof vr){this.h=a.h,Ts(this,a.j),this.o=a.o,this.g=a.g,Ss(this,a.s),this.l=a.l;var u=a.i,h=new Sn;h.i=u.i,u.g&&(h.g=new Map(u.g),h.h=u.h),Lc(this,h),this.m=a.m}else a&&(u=String(a).match(Pc))?(this.h=!1,Ts(this,u[1]||"",!0),this.o=In(u[2]||""),this.g=In(u[3]||"",!0),Ss(this,u[4]),this.l=In(u[5]||"",!0),Lc(this,u[6]||"",!0),this.m=In(u[7]||"")):(this.h=!1,this.i=new Sn(null,this.h))}vr.prototype.toString=function(){var a=[],u=this.j;u&&a.push(Tn(u,xc,!0),":");var h=this.g;return(h||u=="file")&&(a.push("//"),(u=this.o)&&a.push(Tn(u,xc,!0),"@"),a.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&a.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&a.push("/"),a.push(Tn(h,h.charAt(0)=="/"?Bf:qf,!0))),(h=this.i.toString())&&a.push("?",h),(h=this.m)&&a.push("#",Tn(h,zf)),a.join("")};function _t(a){return new vr(a)}function Ts(a,u,h){a.j=h?In(u,!0):u,a.j&&(a.j=a.j.replace(/:$/,""))}function Ss(a,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);a.s=u}else a.s=null}function Lc(a,u,h){u instanceof Sn?(a.i=u,Hf(a.i,a.h)):(h||(u=Tn(u,$f)),a.i=new Sn(u,a.h))}function te(a,u,h){a.i.set(u,h)}function Cs(a){return te(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function In(a,u){return a?u?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Tn(a,u,h){return typeof a=="string"?(a=encodeURI(a).replace(u,jf),h&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function jf(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var xc=/[#\/\?@]/g,qf=/[#\?:]/g,Bf=/[#\?]/g,$f=/[#\?@]/g,zf=/#/g;function Sn(a,u){this.h=this.g=null,this.i=a||null,this.j=!!u}function jt(a){a.g||(a.g=new Map,a.h=0,a.i&&Ff(a.i,function(u,h){a.add(decodeURIComponent(u.replace(/\+/g," ")),h)}))}r=Sn.prototype,r.add=function(a,u){jt(this),this.i=null,a=Or(this,a);var h=this.g.get(a);return h||this.g.set(a,h=[]),h.push(u),this.h+=1,this};function Mc(a,u){jt(a),u=Or(a,u),a.g.has(u)&&(a.i=null,a.h-=a.g.get(u).length,a.g.delete(u))}function Vc(a,u){return jt(a),u=Or(a,u),a.g.has(u)}r.forEach=function(a,u){jt(this),this.g.forEach(function(h,f){h.forEach(function(T){a.call(u,T,f,this)},this)},this)},r.na=function(){jt(this);const a=Array.from(this.g.values()),u=Array.from(this.g.keys()),h=[];for(let f=0;f<u.length;f++){const T=a[f];for(let C=0;C<T.length;C++)h.push(u[f])}return h},r.V=function(a){jt(this);let u=[];if(typeof a=="string")Vc(this,a)&&(u=u.concat(this.g.get(Or(this,a))));else{a=Array.from(this.g.values());for(let h=0;h<a.length;h++)u=u.concat(a[h])}return u},r.set=function(a,u){return jt(this),this.i=null,a=Or(this,a),Vc(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[u]),this.h+=1,this},r.get=function(a,u){return a?(a=this.V(a),0<a.length?String(a[0]):u):u};function Uc(a,u,h){Mc(a,u),0<h.length&&(a.i=null,a.g.set(Or(a,u),R(h)),a.h+=h.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],u=Array.from(this.g.keys());for(var h=0;h<u.length;h++){var f=u[h];const C=encodeURIComponent(String(f)),L=this.V(f);for(f=0;f<L.length;f++){var T=C;L[f]!==""&&(T+="="+encodeURIComponent(String(L[f]))),a.push(T)}}return this.i=a.join("&")};function Or(a,u){return u=String(u),a.j&&(u=u.toLowerCase()),u}function Hf(a,u){u&&!a.j&&(jt(a),a.i=null,a.g.forEach(function(h,f){var T=f.toLowerCase();f!=T&&(Mc(this,f),Uc(this,T,h))},a)),a.j=u}function Gf(a,u){const h=new En;if(c.Image){const f=new Image;f.onload=S(qt,h,"TestLoadImage: loaded",!0,u,f),f.onerror=S(qt,h,"TestLoadImage: error",!1,u,f),f.onabort=S(qt,h,"TestLoadImage: abort",!1,u,f),f.ontimeout=S(qt,h,"TestLoadImage: timeout",!1,u,f),c.setTimeout(function(){f.ontimeout&&f.ontimeout()},1e4),f.src=a}else u(!1)}function Kf(a,u){const h=new En,f=new AbortController,T=setTimeout(()=>{f.abort(),qt(h,"TestPingServer: timeout",!1,u)},1e4);fetch(a,{signal:f.signal}).then(C=>{clearTimeout(T),C.ok?qt(h,"TestPingServer: ok",!0,u):qt(h,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(T),qt(h,"TestPingServer: error",!1,u)})}function qt(a,u,h,f,T){try{T&&(T.onload=null,T.onerror=null,T.onabort=null,T.ontimeout=null),f(h)}catch{}}function Wf(){this.g=new Nf}function Qf(a,u,h){const f=h||"";try{Oc(a,function(T,C){let L=T;d(T)&&(L=ta(T)),u.push(f+C+"="+encodeURIComponent(L))})}catch(T){throw u.push(f+"type="+encodeURIComponent("_badmap")),T}}function ks(a){this.l=a.Ub||null,this.j=a.eb||!1}A(ks,ra),ks.prototype.g=function(){return new As(this.l,this.j)},ks.prototype.i=(function(a){return function(){return a}})({});function As(a,u){Le.call(this),this.D=a,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}A(As,Le),r=As.prototype,r.open=function(a,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=u,this.readyState=1,kn(this)},r.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(u.body=a),(this.D||c).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Cn(this)),this.readyState=0},r.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,kn(this)),this.g&&(this.readyState=3,kn(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Fc(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function Fc(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}r.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var u=a.value?a.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!a.done}))&&(this.response=this.responseText+=u)}a.done?Cn(this):kn(this),this.readyState==3&&Fc(this)}},r.Ra=function(a){this.g&&(this.response=this.responseText=a,Cn(this))},r.Qa=function(a){this.g&&(this.response=a,Cn(this))},r.ga=function(){this.g&&Cn(this)};function Cn(a){a.readyState=4,a.l=null,a.j=null,a.v=null,kn(a)}r.setRequestHeader=function(a,u){this.u.append(a,u)},r.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],u=this.h.entries();for(var h=u.next();!h.done;)h=h.value,a.push(h[0]+": "+h[1]),h=u.next();return a.join(`\r
`)};function kn(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(As.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function jc(a){let u="";return ce(a,function(h,f){u+=f,u+=":",u+=h,u+=`\r
`}),u}function da(a,u,h){e:{for(f in h){var f=!1;break e}f=!0}f||(h=jc(h),typeof a=="string"?h!=null&&encodeURIComponent(String(h)):te(a,u,h))}function ue(a){Le.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}A(ue,Le);var Jf=/^https?$/i,Yf=["POST","PUT"];r=ue.prototype,r.Ha=function(a){this.J=a},r.ea=function(a,u,h,f){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);u=u?u.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ia.g(),this.v=this.o?mc(this.o):mc(ia),this.g.onreadystatechange=E(this.Ea,this);try{this.B=!0,this.g.open(u,String(a),!0),this.B=!1}catch(C){qc(this,C);return}if(a=h||"",h=new Map(this.headers),f)if(Object.getPrototypeOf(f)===Object.prototype)for(var T in f)h.set(T,f[T]);else if(typeof f.keys=="function"&&typeof f.get=="function")for(const C of f.keys())h.set(C,f.get(C));else throw Error("Unknown input type for opt_headers: "+String(f));f=Array.from(h.keys()).find(C=>C.toLowerCase()=="content-type"),T=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(Yf,u,void 0))||f||T||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[C,L]of h)this.g.setRequestHeader(C,L);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{zc(this),this.u=!0,this.g.send(a),this.u=!1}catch(C){qc(this,C)}};function qc(a,u){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=u,a.m=5,Bc(a),Ds(a)}function Bc(a){a.A||(a.A=!0,je(a,"complete"),je(a,"error"))}r.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,je(this,"complete"),je(this,"abort"),Ds(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ds(this,!0)),ue.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?$c(this):this.bb())},r.bb=function(){$c(this)};function $c(a){if(a.h&&typeof o<"u"&&(!a.v[1]||It(a)!=4||a.Z()!=2)){if(a.u&&It(a)==4)hc(a.Ea,0,a);else if(je(a,"readystatechange"),It(a)==4){a.h=!1;try{const L=a.Z();e:switch(L){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var h;if(!(h=u)){var f;if(f=L===0){var T=String(a.D).match(Pc)[1]||null;!T&&c.self&&c.self.location&&(T=c.self.location.protocol.slice(0,-1)),f=!Jf.test(T?T.toLowerCase():"")}h=f}if(h)je(a,"complete"),je(a,"success");else{a.m=6;try{var C=2<It(a)?a.g.statusText:""}catch{C=""}a.l=C+" ["+a.Z()+"]",Bc(a)}}finally{Ds(a)}}}}function Ds(a,u){if(a.g){zc(a);const h=a.g,f=a.v[0]?()=>{}:null;a.g=null,a.v=null,u||je(a,"ready");try{h.onreadystatechange=f}catch{}}}function zc(a){a.I&&(c.clearTimeout(a.I),a.I=null)}r.isActive=function(){return!!this.g};function It(a){return a.g?a.g.readyState:0}r.Z=function(){try{return 2<It(this)?this.g.status:-1}catch{return-1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.Oa=function(a){if(this.g){var u=this.g.responseText;return a&&u.indexOf(a)==0&&(u=u.substring(a.length)),Df(u)}};function Hc(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Xf(a){const u={};a=(a.g&&2<=It(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let f=0;f<a.length;f++){if(z(a[f]))continue;var h=v(a[f]);const T=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();const C=u[T]||[];u[T]=C,C.push(h)}_(u,function(f){return f.join(", ")})}r.Ba=function(){return this.m},r.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function An(a,u,h){return h&&h.internalChannelParams&&h.internalChannelParams[a]||u}function Gc(a){this.Aa=0,this.i=[],this.j=new En,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=An("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=An("baseRetryDelayMs",5e3,a),this.cb=An("retryDelaySeedMs",1e4,a),this.Wa=An("forwardChannelMaxRetries",2,a),this.wa=An("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new kc(a&&a.concurrentRequestLimit),this.Da=new Wf,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}r=Gc.prototype,r.la=8,r.G=1,r.connect=function(a,u,h,f){qe(0),this.W=a,this.H=u||{},h&&f!==void 0&&(this.H.OSID=h,this.H.OAID=f),this.F=this.X,this.I=tu(this,null,this.W),Rs(this)};function fa(a){if(Kc(a),a.G==3){var u=a.U++,h=_t(a.I);if(te(h,"SID",a.K),te(h,"RID",u),te(h,"TYPE","terminate"),Dn(a,h),u=new Ft(a,a.j,u),u.L=2,u.v=Cs(_t(h)),h=!1,c.navigator&&c.navigator.sendBeacon)try{h=c.navigator.sendBeacon(u.v.toString(),"")}catch{}!h&&c.Image&&(new Image().src=u.v,h=!0),h||(u.g=ru(u.j,null),u.g.ea(u.v)),u.F=Date.now(),Is(u)}eu(a)}function Ns(a){a.g&&(ma(a),a.g.cancel(),a.g=null)}function Kc(a){Ns(a),a.u&&(c.clearTimeout(a.u),a.u=null),Os(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function Rs(a){if(!Ac(a.h)&&!a.s){a.s=!0;var u=a.Ga;pn||ac(),mn||(pn(),mn=!0),Ki.add(u,a),a.B=0}}function Zf(a,u){return Dc(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=u.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=bn(E(a.Ga,a,u),Zc(a,a.B)),a.B++,!0)}r.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const T=new Ft(this,this.j,a);let C=this.o;if(this.S&&(C?(C=y(C),m(C,this.S)):C=this.S),this.m!==null||this.O||(T.H=C,C=null),this.P)e:{for(var u=0,h=0;h<this.i.length;h++){t:{var f=this.i[h];if("__data__"in f.map&&(f=f.map.__data__,typeof f=="string")){f=f.length;break t}f=void 0}if(f===void 0)break;if(u+=f,4096<u){u=h;break e}if(u===4096||h===this.i.length-1){u=h+1;break e}}u=1e3}else u=1e3;u=Qc(this,T,u),h=_t(this.I),te(h,"RID",a),te(h,"CVER",22),this.D&&te(h,"X-HTTP-Session-Id",this.D),Dn(this,h),C&&(this.O?u="headers="+encodeURIComponent(String(jc(C)))+"&"+u:this.m&&da(h,this.m,C)),ha(this.h,T),this.Ua&&te(h,"TYPE","init"),this.P?(te(h,"$req",u),te(h,"SID","null"),T.T=!0,oa(T,h,null)):oa(T,h,u),this.G=2}}else this.G==3&&(a?Wc(this,a):this.i.length==0||Ac(this.h)||Wc(this))};function Wc(a,u){var h;u?h=u.l:h=a.U++;const f=_t(a.I);te(f,"SID",a.K),te(f,"RID",h),te(f,"AID",a.T),Dn(a,f),a.m&&a.o&&da(f,a.m,a.o),h=new Ft(a,a.j,h,a.B+1),a.m===null&&(h.H=a.o),u&&(a.i=u.D.concat(a.i)),u=Qc(a,h,1e3),h.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),ha(a.h,h),oa(h,f,u)}function Dn(a,u){a.H&&ce(a.H,function(h,f){te(u,f,h)}),a.l&&Oc({},function(h,f){te(u,f,h)})}function Qc(a,u,h){h=Math.min(a.i.length,h);var f=a.l?E(a.l.Na,a.l,a):null;e:{var T=a.i;let C=-1;for(;;){const L=["count="+h];C==-1?0<h?(C=T[0].g,L.push("ofs="+C)):C=0:L.push("ofs="+C);let re=!0;for(let Ce=0;Ce<h;Ce++){let X=T[Ce].g;const xe=T[Ce].map;if(X-=C,0>X)C=Math.max(0,T[Ce].g-100),re=!1;else try{Qf(xe,L,"req"+X+"_")}catch{f&&f(xe)}}if(re){f=L.join("&");break e}}}return a=a.i.splice(0,h),u.D=a,f}function Jc(a){if(!a.g&&!a.u){a.Y=1;var u=a.Fa;pn||ac(),mn||(pn(),mn=!0),Ki.add(u,a),a.v=0}}function pa(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=bn(E(a.Fa,a),Zc(a,a.v)),a.v++,!0)}r.Fa=function(){if(this.u=null,Yc(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=bn(E(this.ab,this),a)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,qe(10),Ns(this),Yc(this))};function ma(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function Yc(a){a.g=new Ft(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var u=_t(a.qa);te(u,"RID","rpc"),te(u,"SID",a.K),te(u,"AID",a.T),te(u,"CI",a.F?"0":"1"),!a.F&&a.ja&&te(u,"TO",a.ja),te(u,"TYPE","xmlhttp"),Dn(a,u),a.m&&a.o&&da(u,a.m,a.o),a.L&&(a.g.I=a.L);var h=a.g;a=a.ia,h.L=1,h.v=Cs(_t(u)),h.m=null,h.P=!0,Tc(h,a)}r.Za=function(){this.C!=null&&(this.C=null,Ns(this),pa(this),qe(19))};function Os(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Xc(a,u){var h=null;if(a.g==u){Os(a),ma(a),a.g=null;var f=2}else if(la(a.h,u))h=u.D,Nc(a.h,u),f=1;else return;if(a.G!=0){if(u.o)if(f==1){h=u.m?u.m.length:0,u=Date.now()-u.F;var T=a.B;f=bs(),je(f,new bc(f,h)),Rs(a)}else Jc(a);else if(T=u.s,T==3||T==0&&0<u.X||!(f==1&&Zf(a,u)||f==2&&pa(a)))switch(h&&0<h.length&&(u=a.h,u.i=u.i.concat(h)),T){case 1:wr(a,5);break;case 4:wr(a,10);break;case 3:wr(a,6);break;default:wr(a,2)}}}function Zc(a,u){let h=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(h*=2),h*u}function wr(a,u){if(a.j.info("Error code "+u),u==2){var h=E(a.fb,a),f=a.Xa;const T=!f;f=new vr(f||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Ts(f,"https"),Cs(f),T?Gf(f.toString(),h):Kf(f.toString(),h)}else qe(2);a.G=0,a.l&&a.l.sa(u),eu(a),Kc(a)}r.fb=function(a){a?(this.j.info("Successfully pinged google.com"),qe(2)):(this.j.info("Failed to ping google.com"),qe(1))};function eu(a){if(a.G=0,a.ka=[],a.l){const u=Rc(a.h);(u.length!=0||a.i.length!=0)&&(N(a.ka,u),N(a.ka,a.i),a.h.i.length=0,R(a.i),a.i.length=0),a.l.ra()}}function tu(a,u,h){var f=h instanceof vr?_t(h):new vr(h);if(f.g!="")u&&(f.g=u+"."+f.g),Ss(f,f.s);else{var T=c.location;f=T.protocol,u=u?u+"."+T.hostname:T.hostname,T=+T.port;var C=new vr(null);f&&Ts(C,f),u&&(C.g=u),T&&Ss(C,T),h&&(C.l=h),f=C}return h=a.D,u=a.ya,h&&u&&te(f,h,u),te(f,"VER",a.la),Dn(a,f),f}function ru(a,u,h){if(u&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=a.Ca&&!a.pa?new ue(new ks({eb:h})):new ue(a.pa),u.Ha(a.J),u}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function nu(){}r=nu.prototype,r.ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){};function Ps(){}Ps.prototype.g=function(a,u){return new He(a,u)};function He(a,u){Le.call(this),this.g=new Gc(u),this.l=a,this.h=u&&u.messageUrlParams||null,a=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(a?a["X-WebChannel-Content-Type"]=u.messageContentType:a={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(a?a["X-WebChannel-Client-Profile"]=u.va:a={"X-WebChannel-Client-Profile":u.va}),this.g.S=a,(a=u&&u.Sb)&&!z(a)&&(this.g.m=a),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!z(u)&&(this.g.D=u,a=this.h,a!==null&&u in a&&(a=this.h,u in a&&delete a[u])),this.j=new Pr(this)}A(He,Le),He.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},He.prototype.close=function(){fa(this.g)},He.prototype.o=function(a){var u=this.g;if(typeof a=="string"){var h={};h.__data__=a,a=h}else this.u&&(h={},h.__data__=ta(a),a=h);u.i.push(new Mf(u.Ya++,a)),u.G==3&&Rs(u)},He.prototype.N=function(){this.g.l=null,delete this.j,fa(this.g),delete this.g,He.aa.N.call(this)};function su(a){na.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var u=a.__sm__;if(u){e:{for(const h in u){a=h;break e}a=void 0}(this.i=a)&&(a=this.i,u=u!==null&&a in u?u[a]:void 0),this.data=u}else this.data=a}A(su,na);function iu(){sa.call(this),this.status=1}A(iu,sa);function Pr(a){this.g=a}A(Pr,nu),Pr.prototype.ua=function(){je(this.g,"a")},Pr.prototype.ta=function(a){je(this.g,new su(a))},Pr.prototype.sa=function(a){je(this.g,new iu)},Pr.prototype.ra=function(){je(this.g,"b")},Ps.prototype.createWebChannel=Ps.prototype.g,He.prototype.send=He.prototype.o,He.prototype.open=He.prototype.m,He.prototype.close=He.prototype.close,rh=function(){return new Ps},th=function(){return bs()},eh=gr,Oa={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Es.NO_ERROR=0,Es.TIMEOUT=8,Es.HTTP_ERROR=6,qs=Es,Ec.COMPLETE="complete",Zl=Ec,gc.EventType=vn,vn.OPEN="a",vn.CLOSE="b",vn.ERROR="c",vn.MESSAGE="d",Le.prototype.listen=Le.prototype.K,On=gc,ue.prototype.listenOnce=ue.prototype.L,ue.prototype.getLastError=ue.prototype.Ka,ue.prototype.getLastErrorCode=ue.prototype.Ba,ue.prototype.getStatus=ue.prototype.Z,ue.prototype.getResponseJson=ue.prototype.Oa,ue.prototype.getResponseText=ue.prototype.oa,ue.prototype.send=ue.prototype.ea,ue.prototype.setWithCredentials=ue.prototype.Ha,Xl=ue}).apply(typeof xs<"u"?xs:typeof self<"u"?self:typeof window<"u"?window:{});const vu="@firebase/firestore",wu="4.8.0";/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Ve{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Ve.UNAUTHENTICATED=new Ve(null),Ve.GOOGLE_CREDENTIALS=new Ve("google-credentials-uid"),Ve.FIRST_PARTY=new Ve("first-party-uid"),Ve.MOCK_USER=new Ve("mock-user");/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/let an="11.10.0";/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Tr=new ro("@firebase/firestore");function xr(){return Tr.logLevel}function x(r,...e){if(Tr.logLevel<=K.DEBUG){const t=e.map(io);Tr.debug(`Firestore (${an}): ${r}`,...t)}}function Nt(r,...e){if(Tr.logLevel<=K.ERROR){const t=e.map(io);Tr.error(`Firestore (${an}): ${r}`,...t)}}function sr(r,...e){if(Tr.logLevel<=K.WARN){const t=e.map(io);Tr.warn(`Firestore (${an}): ${r}`,...t)}}function io(r){if(typeof r=="string")return r;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(e){return JSON.stringify(e)})(r)}catch{return r}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function U(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,nh(r,n,t)}function nh(r,e,t){let n=`FIRESTORE (${an}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw Nt(n),new Error(n)}function J(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||nh(e,s,n)}function $(r,e){return r}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const k={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class P extends Lt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class lt{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class sh{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class Vm{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ve.UNAUTHENTICATED)))}shutdown(){}}class Um{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class Fm{constructor(e){this.t=e,this.currentUser=Ve.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){J(this.o===void 0,42304);let n=this.i;const s=l=>this.i!==n?(n=this.i,t(l)):Promise.resolve();let i=new lt;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new lt,e.enqueueRetryable((()=>s(this.currentUser)))};const o=()=>{const l=i;e.enqueueRetryable((async()=>{await l.promise,await s(this.currentUser)}))},c=l=>{x("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(x("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new lt)}}),0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((n=>this.i!==e?(x("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(J(typeof n.accessToken=="string",31837,{l:n}),new sh(n.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return J(e===null||typeof e=="string",2055,{h:e}),new Ve(e)}}class jm{constructor(e,t,n){this.P=e,this.T=t,this.I=n,this.type="FirstParty",this.user=Ve.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class qm{constructor(e,t,n){this.P=e,this.T=t,this.I=n}getToken(){return Promise.resolve(new jm(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ve.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class bu{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Bm{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Xe(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){J(this.o===void 0,3512);const n=i=>{i.error!=null&&x("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,x("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>n(i)))};const s=i=>{x("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):x("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new bu(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(J(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new bu(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function $m(r){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function ih(){return new TextEncoder}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ao{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let n="";for(;n.length<20;){const s=$m(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}}function G(r,e){return r<e?-1:r>e?1:0}function Pa(r,e){let t=0;for(;t<r.length&&t<e.length;){const n=r.codePointAt(t),s=e.codePointAt(t);if(n!==s){if(n<128&&s<128)return G(n,s);{const i=ih(),o=zm(i.encode(Eu(r,t)),i.encode(Eu(e,t)));return o!==0?o:G(n,s)}}t+=n>65535?2:1}return G(r.length,e.length)}function Eu(r,e){return r.codePointAt(e)>65535?r.substring(e,e+2):r.substring(e,e+1)}function zm(r,e){for(let t=0;t<r.length&&t<e.length;++t)if(r[t]!==e[t])return G(r[t],e[t]);return G(r.length,e.length)}function Jr(r,e,t){return r.length===e.length&&r.every(((n,s)=>t(n,e[s])))}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const _u="__name__";class ct{constructor(e,t,n){t===void 0?t=0:t>e.length&&U(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&U(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return ct.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof ct?e.forEach((n=>{t.push(n)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const n=Math.min(e.length,t.length);for(let s=0;s<n;s++){const i=ct.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return G(e.length,t.length)}static compareSegments(e,t){const n=ct.isNumericId(e),s=ct.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?ct.extractNumericId(e).compare(ct.extractNumericId(t)):Pa(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return tr.fromString(e.substring(4,e.length-2))}}class Z extends ct{construct(e,t,n){return new Z(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const n of e){if(n.indexOf("//")>=0)throw new P(k.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter((s=>s.length>0)))}return new Z(t)}static emptyPath(){return new Z([])}}const Hm=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Ae extends ct{construct(e,t,n){return new Ae(e,t,n)}static isValidIdentifier(e){return Hm.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Ae.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===_u}static keyField(){return new Ae([_u])}static fromServerFormat(e){const t=[];let n="",s=0;const i=()=>{if(n.length===0)throw new P(k.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""};let o=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new P(k.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new P(k.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=l,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(n+=c,s++):(i(),s++)}if(i(),o)throw new P(k.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Ae(t)}static emptyPath(){return new Ae([])}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class V{constructor(e){this.path=e}static fromPath(e){return new V(Z.fromString(e))}static fromName(e){return new V(Z.fromString(e).popFirst(5))}static empty(){return new V(Z.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Z.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Z.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new V(new Z(e.slice()))}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function ah(r,e,t){if(!t)throw new P(k.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function Gm(r,e,t,n){if(e===!0&&n===!0)throw new P(k.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function Iu(r){if(!V.isDocumentKey(r))throw new P(k.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function Tu(r){if(V.isDocumentKey(r))throw new P(k.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function oh(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function Ci(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{const e=(function(t){return t.constructor?t.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":U(12329,{type:typeof r})}function nt(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new P(k.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Ci(r);throw new P(k.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
* @license
* Copyright 2025 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function ve(r,e){const t={typeString:r};return e&&(t.value=e),t}function ns(r,e){if(!oh(r))throw new P(k.INVALID_ARGUMENT,"JSON must be an object");let t;for(const n in e)if(e[n]){const s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0;if(!(n in r)){t=`JSON missing required field: '${n}'`;break}const o=r[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new P(k.INVALID_ARGUMENT,t);return!0}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Su=-62135596800,Cu=1e6;class ie{static now(){return ie.fromMillis(Date.now())}static fromDate(e){return ie.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*Cu);return new ie(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new P(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new P(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Su)throw new P(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new P(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Cu}_compareTo(e){return this.seconds===e.seconds?G(this.nanoseconds,e.nanoseconds):G(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:ie._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ns(e,ie._jsonSchema))return new ie(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Su;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}ie._jsonSchemaVersion="firestore/timestamp/1.0",ie._jsonSchema={type:ve("string",ie._jsonSchemaVersion),seconds:ve("number"),nanoseconds:ve("number")};/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class j{static fromTimestamp(e){return new j(e)}static min(){return new j(new ie(0,0))}static max(){return new j(new ie(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const zn=-1;function Km(r,e){const t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=j.fromTimestamp(n===1e9?new ie(t+1,0):new ie(t,n));return new ir(s,V.empty(),e)}function Wm(r){return new ir(r.readTime,r.key,zn)}class ir{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new ir(j.min(),V.empty(),zn)}static max(){return new ir(j.max(),V.empty(),zn)}}function Qm(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=V.comparator(r.documentKey,e.documentKey),t!==0?t:G(r.largestBatchId,e.largestBatchId))}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Jm="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Ym{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function on(r){if(r.code!==k.FAILED_PRECONDITION||r.message!==Jm)throw r;x("LocalStore","Unexpectedly lost primary lease")}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class D{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&U(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new D(((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof D?t:D.resolve(t)}catch(t){return D.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):D.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):D.reject(t)}static resolve(e){return new D(((t,n)=>{t(e)}))}static reject(e){return new D(((t,n)=>{n(e)}))}static waitFor(e){return new D(((t,n)=>{let s=0,i=0,o=!1;e.forEach((c=>{++s,c.next((()=>{++i,o&&i===s&&t()}),(l=>n(l)))})),o=!0,i===s&&t()}))}static or(e){let t=D.resolve(!1);for(const n of e)t=t.next((s=>s?D.resolve(s):n()));return t}static forEach(e,t){const n=[];return e.forEach(((s,i)=>{n.push(t.call(this,s,i))})),this.waitFor(n)}static mapArray(e,t){return new D(((n,s)=>{const i=e.length,o=new Array(i);let c=0;for(let l=0;l<i;l++){const d=l;t(e[d]).next((p=>{o[d]=p,++c,c===i&&n(o)}),(p=>s(p)))}}))}static doWhile(e,t){return new D(((n,s)=>{const i=()=>{e()===!0?t().next((()=>{i()}),s):n()};i()}))}}function Xm(r){const e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function cn(r){return r.name==="IndexedDbTransactionError"}/**
* @license
* Copyright 2018 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ki{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this._e(n),this.ae=n=>t.writeSequenceNumber(n))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}ki.ue=-1;/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const oo=-1;function ss(r){return r==null}function ti(r){return r===0&&1/r==-1/0}function Zm(r){return typeof r=="number"&&Number.isInteger(r)&&!ti(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const ch="";function eg(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=ku(e)),e=tg(r.get(t),e);return ku(e)}function tg(r,e){let t=e;const n=r.length;for(let s=0;s<n;s++){const i=r.charAt(s);switch(i){case"\0":t+="";break;case ch:t+="";break;default:t+=i}}return t}function ku(r){return r+ch+""}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Au(r){let e=0;for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function dr(r,e){for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function uh(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class oe{constructor(e,t){this.comparator=e,this.root=t||ke.EMPTY}insert(e,t){return new oe(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,ke.BLACK,null,null))}remove(e){return new oe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,ke.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){const s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,n)=>(e(t,n),!1)))}toString(){const e=[];return this.inorderTraversal(((t,n)=>(e.push(`${t}:${n}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ms(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ms(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ms(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ms(this.root,e,this.comparator,!0)}}class Ms{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class ke{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??ke.RED,this.left=s??ke.EMPTY,this.right=i??ke.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new ke(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this;const i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return ke.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return ke.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,ke.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,ke.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw U(43730,{key:this.key,value:this.value});if(this.right.isRed())throw U(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw U(27949);return e+(this.isRed()?0:1)}}ke.EMPTY=null,ke.RED=!0,ke.BLACK=!1;ke.EMPTY=new class{constructor(){this.size=0}get key(){throw U(57766)}get value(){throw U(16141)}get color(){throw U(16727)}get left(){throw U(29726)}get right(){throw U(36894)}copy(r,e,t,n,s){return this}insert(r,e,t){return new ke(r,e)}remove(r,e){return this}isEmpty(){return!0}inorderTraversal(r){return!1}reverseTraversal(r){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class be{constructor(e){this.comparator=e,this.data=new oe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,n)=>(e(t),!1)))}forEachInRange(e,t){const n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){const s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Du(this.data.getIterator())}getIteratorFrom(e){return new Du(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((n=>{t=t.add(n)})),t}isEqual(e){if(!(e instanceof be)||this.size!==e.size)return!1;const t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new be(this.comparator);return t.data=e,t}}class Du{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Ke{constructor(e){this.fields=e,e.sort(Ae.comparator)}static empty(){return new Ke([])}unionWith(e){let t=new be(Ae.comparator);for(const n of this.fields)t=t.add(n);for(const n of e)t=t.add(n);return new Ke(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Jr(this.fields,e.fields,((t,n)=>t.isEqual(n)))}}/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class lh extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Ne{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(n){try{return atob(n)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new lh("Invalid base64 string: "+s):s}})(e);return new Ne(t)}static fromUint8Array(e){const t=(function(n){let s="";for(let i=0;i<n.length;++i)s+=String.fromCharCode(n[i]);return s})(e);return new Ne(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(e){return btoa(e)})(this.binaryString)}toUint8Array(){return(function(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return G(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ne.EMPTY_BYTE_STRING=new Ne("");const rg=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ar(r){if(J(!!r,39018),typeof r=="string"){let e=0;const t=rg.exec(r);if(J(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:de(r.seconds),nanos:de(r.nanos)}}function de(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function or(r){return typeof r=="string"?Ne.fromBase64String(r):Ne.fromUint8Array(r)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const hh="server_timestamp",dh="__type__",fh="__previous_value__",ph="__local_write_time__";function Ai(r){var e,t;return((t=(((e=r==null?void 0:r.mapValue)===null||e===void 0?void 0:e.fields)||{})[dh])===null||t===void 0?void 0:t.stringValue)===hh}function Di(r){const e=r.mapValue.fields[fh];return Ai(e)?Di(e):e}function Hn(r){const e=ar(r.mapValue.fields[ph].timestampValue);return new ie(e.seconds,e.nanos)}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ng{constructor(e,t,n,s,i,o,c,l,d,p){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=d,this.isUsingEmulator=p}}const ri="(default)";class Gn{constructor(e,t){this.projectId=e,this.database=t||ri}static empty(){return new Gn("","")}get isDefaultDatabase(){return this.database===ri}isEqual(e){return e instanceof Gn&&e.projectId===this.projectId&&e.database===this.database}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const mh="__type__",sg="__max__",Vs={mapValue:{}},gh="__vector__",ni="value";function cr(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?Ai(r)?4:ag(r)?9007199254740991:ig(r)?10:11:U(28295,{value:r})}function wt(r,e){if(r===e)return!0;const t=cr(r);if(t!==cr(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===e.booleanValue;case 4:return Hn(r).isEqual(Hn(e));case 3:return(function(n,s){if(typeof n.timestampValue=="string"&&typeof s.timestampValue=="string"&&n.timestampValue.length===s.timestampValue.length)return n.timestampValue===s.timestampValue;const i=ar(n.timestampValue),o=ar(s.timestampValue);return i.seconds===o.seconds&&i.nanos===o.nanos})(r,e);case 5:return r.stringValue===e.stringValue;case 6:return(function(n,s){return or(n.bytesValue).isEqual(or(s.bytesValue))})(r,e);case 7:return r.referenceValue===e.referenceValue;case 8:return(function(n,s){return de(n.geoPointValue.latitude)===de(s.geoPointValue.latitude)&&de(n.geoPointValue.longitude)===de(s.geoPointValue.longitude)})(r,e);case 2:return(function(n,s){if("integerValue"in n&&"integerValue"in s)return de(n.integerValue)===de(s.integerValue);if("doubleValue"in n&&"doubleValue"in s){const i=de(n.doubleValue),o=de(s.doubleValue);return i===o?ti(i)===ti(o):isNaN(i)&&isNaN(o)}return!1})(r,e);case 9:return Jr(r.arrayValue.values||[],e.arrayValue.values||[],wt);case 10:case 11:return(function(n,s){const i=n.mapValue.fields||{},o=s.mapValue.fields||{};if(Au(i)!==Au(o))return!1;for(const c in i)if(i.hasOwnProperty(c)&&(o[c]===void 0||!wt(i[c],o[c])))return!1;return!0})(r,e);default:return U(52216,{left:r})}}function Kn(r,e){return(r.values||[]).find((t=>wt(t,e)))!==void 0}function Yr(r,e){if(r===e)return 0;const t=cr(r),n=cr(e);if(t!==n)return G(t,n);switch(t){case 0:case 9007199254740991:return 0;case 1:return G(r.booleanValue,e.booleanValue);case 2:return(function(s,i){const o=de(s.integerValue||s.doubleValue),c=de(i.integerValue||i.doubleValue);return o<c?-1:o>c?1:o===c?0:isNaN(o)?isNaN(c)?0:-1:1})(r,e);case 3:return Nu(r.timestampValue,e.timestampValue);case 4:return Nu(Hn(r),Hn(e));case 5:return Pa(r.stringValue,e.stringValue);case 6:return(function(s,i){const o=or(s),c=or(i);return o.compareTo(c)})(r.bytesValue,e.bytesValue);case 7:return(function(s,i){const o=s.split("/"),c=i.split("/");for(let l=0;l<o.length&&l<c.length;l++){const d=G(o[l],c[l]);if(d!==0)return d}return G(o.length,c.length)})(r.referenceValue,e.referenceValue);case 8:return(function(s,i){const o=G(de(s.latitude),de(i.latitude));return o!==0?o:G(de(s.longitude),de(i.longitude))})(r.geoPointValue,e.geoPointValue);case 9:return Ru(r.arrayValue,e.arrayValue);case 10:return(function(s,i){var o,c,l,d;const p=s.fields||{},g=i.fields||{},E=(o=p[ni])===null||o===void 0?void 0:o.arrayValue,S=(c=g[ni])===null||c===void 0?void 0:c.arrayValue,A=G(((l=E==null?void 0:E.values)===null||l===void 0?void 0:l.length)||0,((d=S==null?void 0:S.values)===null||d===void 0?void 0:d.length)||0);return A!==0?A:Ru(E,S)})(r.mapValue,e.mapValue);case 11:return(function(s,i){if(s===Vs.mapValue&&i===Vs.mapValue)return 0;if(s===Vs.mapValue)return 1;if(i===Vs.mapValue)return-1;const o=s.fields||{},c=Object.keys(o),l=i.fields||{},d=Object.keys(l);c.sort(),d.sort();for(let p=0;p<c.length&&p<d.length;++p){const g=Pa(c[p],d[p]);if(g!==0)return g;const E=Yr(o[c[p]],l[d[p]]);if(E!==0)return E}return G(c.length,d.length)})(r.mapValue,e.mapValue);default:throw U(23264,{le:t})}}function Nu(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return G(r,e);const t=ar(r),n=ar(e),s=G(t.seconds,n.seconds);return s!==0?s:G(t.nanos,n.nanos)}function Ru(r,e){const t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){const i=Yr(t[s],n[s]);if(i)return i}return G(t.length,n.length)}function Xr(r){return La(r)}function La(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(e){const t=ar(e);return`time(${t.seconds},${t.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(e){return or(e).toBase64()})(r.bytesValue):"referenceValue"in r?(function(e){return V.fromName(e).toString()})(r.referenceValue):"geoPointValue"in r?(function(e){return`geo(${e.latitude},${e.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(e){let t="[",n=!0;for(const s of e.values||[])n?n=!1:t+=",",t+=La(s);return t+"]"})(r.arrayValue):"mapValue"in r?(function(e){const t=Object.keys(e.fields||{}).sort();let n="{",s=!0;for(const i of t)s?s=!1:n+=",",n+=`${i}:${La(e.fields[i])}`;return n+"}"})(r.mapValue):U(61005,{value:r})}function Bs(r){switch(cr(r)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Di(r);return e?16+Bs(e):16;case 5:return 2*r.stringValue.length;case 6:return or(r.bytesValue).approximateByteSize();case 7:return r.referenceValue.length;case 9:return(function(t){return(t.values||[]).reduce(((n,s)=>n+Bs(s)),0)})(r.arrayValue);case 10:case 11:return(function(t){let n=0;return dr(t.fields,((s,i)=>{n+=s.length+Bs(i)})),n})(r.mapValue);default:throw U(13486,{value:r})}}function si(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function xa(r){return!!r&&"integerValue"in r}function co(r){return!!r&&"arrayValue"in r}function Ou(r){return!!r&&"nullValue"in r}function Pu(r){return!!r&&"doubleValue"in r&&isNaN(Number(r.doubleValue))}function $s(r){return!!r&&"mapValue"in r}function ig(r){var e,t;return((t=(((e=r==null?void 0:r.mapValue)===null||e===void 0?void 0:e.fields)||{})[mh])===null||t===void 0?void 0:t.stringValue)===gh}function Un(r){if(r.geoPointValue)return{geoPointValue:Object.assign({},r.geoPointValue)};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:Object.assign({},r.timestampValue)};if(r.mapValue){const e={mapValue:{fields:{}}};return dr(r.mapValue.fields,((t,n)=>e.mapValue.fields[t]=Un(n))),e}if(r.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Un(r.arrayValue.values[t]);return e}return Object.assign({},r)}function ag(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue===sg}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Be{constructor(e){this.value=e}static empty(){return new Be({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!$s(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Un(t)}setAll(e){let t=Ae.emptyPath(),n={},s=[];e.forEach(((o,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,n,s),n={},s=[],t=c.popLast()}o?n[c.lastSegment()]=Un(o):s.push(c.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){const t=this.field(e.popLast());$s(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return wt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];$s(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){dr(t,((s,i)=>e[s]=i));for(const s of n)delete e[s]}clone(){return new Be(Un(this.value))}}function yh(r){const e=[];return dr(r.fields,((t,n)=>{const s=new Ae([t]);if($s(n)){const i=yh(n.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)})),new Ke(e)}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class _e{constructor(e,t,n,s,i,o,c){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new _e(e,0,j.min(),j.min(),j.min(),Be.empty(),0)}static newFoundDocument(e,t,n,s){return new _e(e,1,t,j.min(),n,s,0)}static newNoDocument(e,t){return new _e(e,2,t,j.min(),j.min(),Be.empty(),0)}static newUnknownDocument(e,t){return new _e(e,3,t,j.min(),j.min(),Be.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(j.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Be.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Be.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=j.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof _e&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new _e(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Zr{constructor(e,t){this.position=e,this.inclusive=t}}function Lu(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){const i=e[s],o=r.position[s];if(i.field.isKeyField()?n=V.comparator(V.fromName(o.referenceValue),t.key):n=Yr(o,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function xu(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!wt(r.position[t],e.position[t]))return!1;return!0}/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ii{constructor(e,t="asc"){this.field=e,this.dir=t}}function og(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class vh{}class ye extends vh{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new ug(e,t,n):t==="array-contains"?new dg(e,n):t==="in"?new fg(e,n):t==="not-in"?new pg(e,n):t==="array-contains-any"?new mg(e,n):new ye(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new lg(e,n):new hg(e,n)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Yr(t,this.value)):t!==null&&cr(this.value)===cr(t)&&this.matchesComparison(Yr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return U(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class st extends vh{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new st(e,t)}matches(e){return wh(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function wh(r){return r.op==="and"}function bh(r){return cg(r)&&wh(r)}function cg(r){for(const e of r.filters)if(e instanceof st)return!1;return!0}function Ma(r){if(r instanceof ye)return r.field.canonicalString()+r.op.toString()+Xr(r.value);if(bh(r))return r.filters.map((e=>Ma(e))).join(",");{const e=r.filters.map((t=>Ma(t))).join(",");return`${r.op}(${e})`}}function Eh(r,e){return r instanceof ye?(function(t,n){return n instanceof ye&&t.op===n.op&&t.field.isEqual(n.field)&&wt(t.value,n.value)})(r,e):r instanceof st?(function(t,n){return n instanceof st&&t.op===n.op&&t.filters.length===n.filters.length?t.filters.reduce(((s,i,o)=>s&&Eh(i,n.filters[o])),!0):!1})(r,e):void U(19439)}function _h(r){return r instanceof ye?(function(e){return`${e.field.canonicalString()} ${e.op} ${Xr(e.value)}`})(r):r instanceof st?(function(e){return e.op.toString()+" {"+e.getFilters().map(_h).join(" ,")+"}"})(r):"Filter"}class ug extends ye{constructor(e,t,n){super(e,t,n),this.key=V.fromName(n.referenceValue)}matches(e){const t=V.comparator(e.key,this.key);return this.matchesComparison(t)}}class lg extends ye{constructor(e,t){super(e,"in",t),this.keys=Ih("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class hg extends ye{constructor(e,t){super(e,"not-in",t),this.keys=Ih("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Ih(r,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((n=>V.fromName(n.referenceValue)))}class dg extends ye{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return co(t)&&Kn(t.arrayValue,this.value)}}class fg extends ye{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Kn(this.value.arrayValue,t)}}class pg extends ye{constructor(e,t){super(e,"not-in",t)}matches(e){if(Kn(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Kn(this.value.arrayValue,t)}}class mg extends ye{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!co(t)||!t.arrayValue.values)&&t.arrayValue.values.some((n=>Kn(this.value.arrayValue,n)))}}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class gg{constructor(e,t=null,n=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.Pe=null}}function Mu(r,e=null,t=[],n=[],s=null,i=null,o=null){return new gg(r,e,t,n,s,i,o)}function uo(r){const e=$(r);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((n=>Ma(n))).join(","),t+="|ob:",t+=e.orderBy.map((n=>(function(s){return s.field.canonicalString()+s.dir})(n))).join(","),ss(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((n=>Xr(n))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((n=>Xr(n))).join(",")),e.Pe=t}return e.Pe}function lo(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!og(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!Eh(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!xu(r.startAt,e.startAt)&&xu(r.endAt,e.endAt)}function Va(r){return V.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class un{constructor(e,t=null,n=[],s=[],i=null,o="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function yg(r,e,t,n,s,i,o,c){return new un(r,e,t,n,s,i,o,c)}function ho(r){return new un(r)}function Vu(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function fo(r){return r.collectionGroup!==null}function Br(r){const e=$(r);if(e.Te===null){e.Te=[];const t=new Set;for(const s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());const n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(s){let i=new be(Ae.comparator);return s.filters.forEach((o=>{o.getFlattenedFilters().forEach((c=>{c.isInequality()&&(i=i.add(c.field))}))})),i})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new ii(s,n))})),t.has(Ae.keyField().canonicalString())||e.Te.push(new ii(Ae.keyField(),n))}return e.Te}function ht(r){const e=$(r);return e.Ie||(e.Ie=vg(e,Br(r))),e.Ie}function vg(r,e){if(r.limitType==="F")return Mu(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map((s=>{const i=s.dir==="desc"?"asc":"desc";return new ii(s.field,i)}));const t=r.endAt?new Zr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Zr(r.startAt.position,r.startAt.inclusive):null;return Mu(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function Ua(r,e){const t=r.filters.concat([e]);return new un(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function ai(r,e,t){return new un(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function Ni(r,e){return lo(ht(r),ht(e))&&r.limitType===e.limitType}function Th(r){return`${uo(ht(r))}|lt:${r.limitType}`}function Mr(r){return`Query(target=${(function(e){let t=e.path.canonicalString();return e.collectionGroup!==null&&(t+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(t+=`, filters: [${e.filters.map((n=>_h(n))).join(", ")}]`),ss(e.limit)||(t+=", limit: "+e.limit),e.orderBy.length>0&&(t+=`, orderBy: [${e.orderBy.map((n=>(function(s){return`${s.field.canonicalString()} (${s.dir})`})(n))).join(", ")}]`),e.startAt&&(t+=", startAt: ",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((n=>Xr(n))).join(",")),e.endAt&&(t+=", endAt: ",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((n=>Xr(n))).join(",")),`Target(${t})`})(ht(r))}; limitType=${r.limitType})`}function Ri(r,e){return e.isFoundDocument()&&(function(t,n){const s=n.key.path;return t.collectionGroup!==null?n.key.hasCollectionId(t.collectionGroup)&&t.path.isPrefixOf(s):V.isDocumentKey(t.path)?t.path.isEqual(s):t.path.isImmediateParentOf(s)})(r,e)&&(function(t,n){for(const s of Br(t))if(!s.field.isKeyField()&&n.data.field(s.field)===null)return!1;return!0})(r,e)&&(function(t,n){for(const s of t.filters)if(!s.matches(n))return!1;return!0})(r,e)&&(function(t,n){return!(t.startAt&&!(function(s,i,o){const c=Lu(s,i,o);return s.inclusive?c<=0:c<0})(t.startAt,Br(t),n)||t.endAt&&!(function(s,i,o){const c=Lu(s,i,o);return s.inclusive?c>=0:c>0})(t.endAt,Br(t),n))})(r,e)}function wg(r){return r.collectionGroup||(r.path.length%2==1?r.path.lastSegment():r.path.get(r.path.length-2))}function Sh(r){return(e,t)=>{let n=!1;for(const s of Br(r)){const i=bg(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function bg(r,e,t){const n=r.field.isKeyField()?V.comparator(e.key,t.key):(function(s,i,o){const c=i.data.field(s),l=o.data.field(s);return c!==null&&l!==null?Yr(c,l):U(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return U(19790,{direction:r.dir})}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Ar{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(const[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){dr(this.inner,((t,n)=>{for(const[s,i]of n)e(s,i)}))}isEmpty(){return uh(this.inner)}size(){return this.innerSize}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Eg=new oe(V.comparator);function Rt(){return Eg}const Ch=new oe(V.comparator);function Pn(...r){let e=Ch;for(const t of r)e=e.insert(t.key,t);return e}function kh(r){let e=Ch;return r.forEach(((t,n)=>e=e.insert(t,n.overlayedDocument))),e}function Er(){return Fn()}function Ah(){return Fn()}function Fn(){return new Ar((r=>r.toString()),((r,e)=>r.isEqual(e)))}const _g=new oe(V.comparator),Ig=new be(V.comparator);function W(...r){let e=Ig;for(const t of r)e=e.add(t);return e}const Tg=new be(G);function Sg(){return Tg}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function po(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ti(e)?"-0":e}}function Dh(r){return{integerValue:""+r}}function Cg(r,e){return Zm(e)?Dh(e):po(r,e)}/**
* @license
* Copyright 2018 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Oi{constructor(){this._=void 0}}function kg(r,e,t){return r instanceof Wn?(function(n,s){const i={fields:{[dh]:{stringValue:hh},[ph]:{timestampValue:{seconds:n.seconds,nanos:n.nanoseconds}}}};return s&&Ai(s)&&(s=Di(s)),s&&(i.fields[fh]=s),{mapValue:i}})(t,e):r instanceof Qn?Rh(r,e):r instanceof Jn?Oh(r,e):(function(n,s){const i=Nh(n,s),o=Uu(i)+Uu(n.Ee);return xa(i)&&xa(n.Ee)?Dh(o):po(n.serializer,o)})(r,e)}function Ag(r,e,t){return r instanceof Qn?Rh(r,e):r instanceof Jn?Oh(r,e):t}function Nh(r,e){return r instanceof oi?(function(t){return xa(t)||(function(n){return!!n&&"doubleValue"in n})(t)})(e)?e:{integerValue:0}:null}class Wn extends Oi{}class Qn extends Oi{constructor(e){super(),this.elements=e}}function Rh(r,e){const t=Ph(e);for(const n of r.elements)t.some((s=>wt(s,n)))||t.push(n);return{arrayValue:{values:t}}}class Jn extends Oi{constructor(e){super(),this.elements=e}}function Oh(r,e){let t=Ph(e);for(const n of r.elements)t=t.filter((s=>!wt(s,n)));return{arrayValue:{values:t}}}class oi extends Oi{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Uu(r){return de(r.integerValue||r.doubleValue)}function Ph(r){return co(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Dg{constructor(e,t){this.field=e,this.transform=t}}function Ng(r,e){return r.field.isEqual(e.field)&&(function(t,n){return t instanceof Qn&&n instanceof Qn||t instanceof Jn&&n instanceof Jn?Jr(t.elements,n.elements,wt):t instanceof oi&&n instanceof oi?wt(t.Ee,n.Ee):t instanceof Wn&&n instanceof Wn})(r.transform,e.transform)}class Rg{constructor(e,t){this.version=e,this.transformResults=t}}class Ie{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Ie}static exists(e){return new Ie(void 0,e)}static updateTime(e){return new Ie(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function zs(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}class Pi{}function Lh(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new Li(r.key,Ie.none()):new is(r.key,r.data,Ie.none());{const t=r.data,n=Be.empty();let s=new be(Ae.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?n.delete(i):n.set(i,o),s=s.add(i)}return new fr(r.key,n,new Ke(s.toArray()),Ie.none())}}function Og(r,e,t){r instanceof is?(function(n,s,i){const o=n.value.clone(),c=ju(n.fieldTransforms,s,i.transformResults);o.setAll(c),s.convertToFoundDocument(i.version,o).setHasCommittedMutations()})(r,e,t):r instanceof fr?(function(n,s,i){if(!zs(n.precondition,s))return void s.convertToUnknownDocument(i.version);const o=ju(n.fieldTransforms,s,i.transformResults),c=s.data;c.setAll(xh(n)),c.setAll(o),s.convertToFoundDocument(i.version,c).setHasCommittedMutations()})(r,e,t):(function(n,s,i){s.convertToNoDocument(i.version).setHasCommittedMutations()})(0,e,t)}function jn(r,e,t,n){return r instanceof is?(function(s,i,o,c){if(!zs(s.precondition,i))return o;const l=s.value.clone(),d=qu(s.fieldTransforms,c,i);return l.setAll(d),i.convertToFoundDocument(i.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof fr?(function(s,i,o,c){if(!zs(s.precondition,i))return o;const l=qu(s.fieldTransforms,c,i),d=i.data;return d.setAll(xh(s)),d.setAll(l),i.convertToFoundDocument(i.version,d).setHasLocalMutations(),o===null?null:o.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((p=>p.field)))})(r,e,t,n):(function(s,i,o){return zs(s.precondition,i)?(i.convertToNoDocument(i.version).setHasLocalMutations(),null):o})(r,e,t)}function Pg(r,e){let t=null;for(const n of r.fieldTransforms){const s=e.data.field(n.field),i=Nh(n.transform,s||null);i!=null&&(t===null&&(t=Be.empty()),t.set(n.field,i))}return t||null}function Fu(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(t,n){return t===void 0&&n===void 0||!(!t||!n)&&Jr(t,n,((s,i)=>Ng(s,i)))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}class is extends Pi{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class fr extends Pi{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function xh(r){const e=new Map;return r.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const n=r.data.field(t);e.set(t,n)}})),e}function ju(r,e,t){const n=new Map;J(r.length===t.length,32656,{Ae:t.length,Re:r.length});for(let s=0;s<t.length;s++){const i=r[s],o=i.transform,c=e.data.field(i.field);n.set(i.field,Ag(o,c,t[s]))}return n}function qu(r,e,t){const n=new Map;for(const s of r){const i=s.transform,o=t.data.field(s.field);n.set(s.field,kg(i,o,e))}return n}class Li extends Pi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Mh extends Pi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Lg{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){const n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&Og(i,e,n[s])}}applyToLocalView(e,t){for(const n of this.baseMutations)n.key.isEqual(e.key)&&(t=jn(n,e,t,this.localWriteTime));for(const n of this.mutations)n.key.isEqual(e.key)&&(t=jn(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const n=Ah();return this.mutations.forEach((s=>{const i=e.get(s.key),o=i.overlayedDocument;let c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;const l=Lh(o,c);l!==null&&n.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(j.min())})),n}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),W())}isEqual(e){return this.batchId===e.batchId&&Jr(this.mutations,e.mutations,((t,n)=>Fu(t,n)))&&Jr(this.baseMutations,e.baseMutations,((t,n)=>Fu(t,n)))}}class mo{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){J(e.mutations.length===n.length,58842,{Ve:e.mutations.length,me:n.length});let s=(function(){return _g})();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,n[o].version);return new mo(e,t,n,s)}}/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class xg{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Mg{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var me,Q;function Vh(r){switch(r){case k.OK:return U(64938);case k.CANCELLED:case k.UNKNOWN:case k.DEADLINE_EXCEEDED:case k.RESOURCE_EXHAUSTED:case k.INTERNAL:case k.UNAVAILABLE:case k.UNAUTHENTICATED:return!1;case k.INVALID_ARGUMENT:case k.NOT_FOUND:case k.ALREADY_EXISTS:case k.PERMISSION_DENIED:case k.FAILED_PRECONDITION:case k.ABORTED:case k.OUT_OF_RANGE:case k.UNIMPLEMENTED:case k.DATA_LOSS:return!0;default:return U(15467,{code:r})}}function Uh(r){if(r===void 0)return Nt("GRPC error has no .code"),k.UNKNOWN;switch(r){case me.OK:return k.OK;case me.CANCELLED:return k.CANCELLED;case me.UNKNOWN:return k.UNKNOWN;case me.DEADLINE_EXCEEDED:return k.DEADLINE_EXCEEDED;case me.RESOURCE_EXHAUSTED:return k.RESOURCE_EXHAUSTED;case me.INTERNAL:return k.INTERNAL;case me.UNAVAILABLE:return k.UNAVAILABLE;case me.UNAUTHENTICATED:return k.UNAUTHENTICATED;case me.INVALID_ARGUMENT:return k.INVALID_ARGUMENT;case me.NOT_FOUND:return k.NOT_FOUND;case me.ALREADY_EXISTS:return k.ALREADY_EXISTS;case me.PERMISSION_DENIED:return k.PERMISSION_DENIED;case me.FAILED_PRECONDITION:return k.FAILED_PRECONDITION;case me.ABORTED:return k.ABORTED;case me.OUT_OF_RANGE:return k.OUT_OF_RANGE;case me.UNIMPLEMENTED:return k.UNIMPLEMENTED;case me.DATA_LOSS:return k.DATA_LOSS;default:return U(39323,{code:r})}}(Q=me||(me={}))[Q.OK=0]="OK",Q[Q.CANCELLED=1]="CANCELLED",Q[Q.UNKNOWN=2]="UNKNOWN",Q[Q.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Q[Q.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Q[Q.NOT_FOUND=5]="NOT_FOUND",Q[Q.ALREADY_EXISTS=6]="ALREADY_EXISTS",Q[Q.PERMISSION_DENIED=7]="PERMISSION_DENIED",Q[Q.UNAUTHENTICATED=16]="UNAUTHENTICATED",Q[Q.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Q[Q.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Q[Q.ABORTED=10]="ABORTED",Q[Q.OUT_OF_RANGE=11]="OUT_OF_RANGE",Q[Q.UNIMPLEMENTED=12]="UNIMPLEMENTED",Q[Q.INTERNAL=13]="INTERNAL",Q[Q.UNAVAILABLE=14]="UNAVAILABLE",Q[Q.DATA_LOSS=15]="DATA_LOSS";/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Vg=new tr([4294967295,4294967295],0);function Bu(r){const e=ih().encode(r),t=new Yl;return t.update(e),new Uint8Array(t.digest())}function $u(r){const e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new tr([t,n],0),new tr([s,i],0)]}class go{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Ln(`Invalid padding: ${t}`);if(n<0)throw new Ln(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Ln(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Ln(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=tr.fromNumber(this.fe)}pe(e,t,n){let s=e.add(t.multiply(tr.fromNumber(n)));return s.compare(Vg)===1&&(s=new tr([s.getBits(0),s.getBits(1)],0)),s.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=Bu(e),[n,s]=$u(t);for(let i=0;i<this.hashCount;i++){const o=this.pe(n,s,i);if(!this.ye(o))return!1}return!0}static create(e,t,n){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new go(i,s,t);return n.forEach((c=>o.insert(c))),o}insert(e){if(this.fe===0)return;const t=Bu(e),[n,s]=$u(t);for(let i=0;i<this.hashCount;i++){const o=this.pe(n,s,i);this.we(o)}}we(e){const t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}}class Ln extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class xi{constructor(e,t,n,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,n){const s=new Map;return s.set(e,as.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new xi(j.min(),s,new oe(G),Rt(),W())}}class as{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new as(n,t,W(),W(),W())}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Hs{constructor(e,t,n,s){this.Se=e,this.removedTargetIds=t,this.key=n,this.be=s}}class Fh{constructor(e,t){this.targetId=e,this.De=t}}class jh{constructor(e,t,n=Ne.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}}class zu{constructor(){this.ve=0,this.Ce=Hu(),this.Fe=Ne.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=W(),t=W(),n=W();return this.Ce.forEach(((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:U(38017,{changeType:i})}})),new as(this.Fe,this.Me,e,t,n)}ke(){this.xe=!1,this.Ce=Hu()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,J(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class Ug{constructor(e){this.We=e,this.Ge=new Map,this.ze=Rt(),this.je=Us(),this.Je=Us(),this.He=new oe(G)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const n=this.tt(t);switch(e.state){case 0:this.nt(t)&&n.Be(e.resumeToken);break;case 1:n.Ue(),n.Oe||n.ke(),n.Be(e.resumeToken);break;case 2:n.Ue(),n.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(n.Ke(),n.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),n.Be(e.resumeToken));break;default:U(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((n,s)=>{this.nt(s)&&t(s)}))}it(e){const t=e.targetId,n=e.De.count,s=this.st(t);if(s){const i=s.target;if(Va(i))if(n===0){const o=new V(i.path);this.Xe(t,o,_e.newNoDocument(o,j.min()))}else J(n===1,20013,{expectedCount:n});else{const o=this.ot(t);if(o!==n){const c=this._t(e),l=c?this.ut(c,e,o):1;if(l!==0){this.rt(t);const d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t;let o,c;try{o=or(n).toUint8Array()}catch(l){if(l instanceof lh)return sr("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new go(o,s,i)}catch(l){return sr(l instanceof Ln?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.fe===0?null:c}ut(e,t,n){return t.De.count===n-this.ht(e,t.targetId)?0:2}ht(e,t){const n=this.We.getRemoteKeysForTarget(t);let s=0;return n.forEach((i=>{const o=this.We.lt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,i,null),s++)})),s}Pt(e){const t=new Map;this.Ge.forEach(((i,o)=>{const c=this.st(o);if(c){if(i.current&&Va(c.target)){const l=new V(c.target.path);this.Tt(l).has(o)||this.It(o,l)||this.Xe(o,l,_e.newNoDocument(l,e))}i.Ne&&(t.set(o,i.Le()),i.ke())}}));let n=W();this.Je.forEach(((i,o)=>{let c=!0;o.forEachWhile((l=>{const d=this.st(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(n=n.add(i))})),this.ze.forEach(((i,o)=>o.setReadTime(e)));const s=new xi(e,t,this.He,this.ze,n);return this.ze=Rt(),this.je=Us(),this.Je=Us(),this.He=new oe(G),s}Ze(e,t){if(!this.nt(e))return;const n=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,n),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,n){if(!this.nt(e))return;const s=this.tt(e);this.It(e,t)?s.qe(t,1):s.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),n&&(this.ze=this.ze.insert(t,n))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new zu,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new be(G),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new be(G),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||x("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new zu),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function Us(){return new oe(V.comparator)}function Hu(){return new oe(V.comparator)}const Fg={asc:"ASCENDING",desc:"DESCENDING"},jg={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},qg={and:"AND",or:"OR"};class Bg{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Fa(r,e){return r.useProto3Json||ss(e)?e:{value:e}}function ci(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function qh(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function $g(r,e){return ci(r,e.toTimestamp())}function We(r){return J(!!r,49232),j.fromTimestamp((function(e){const t=ar(e);return new ie(t.seconds,t.nanos)})(r))}function yo(r,e){return ja(r,e).canonicalString()}function ja(r,e){const t=(function(n){return new Z(["projects",n.projectId,"databases",n.database])})(r).child("documents");return e===void 0?t:t.child(e)}function Bh(r){const e=Z.fromString(r);return J(Wh(e),10190,{key:e.toString()}),e}function ui(r,e){return yo(r.databaseId,e.path)}function qn(r,e){const t=Bh(e);if(t.get(1)!==r.databaseId.projectId)throw new P(k.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new P(k.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new V(zh(t))}function $h(r,e){return yo(r.databaseId,e)}function zg(r){const e=Bh(r);return e.length===4?Z.emptyPath():zh(e)}function qa(r){return new Z(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function zh(r){return J(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function Gu(r,e,t){return{name:ui(r,e),fields:t.value.mapValue.fields}}function Hg(r,e){return"found"in e?(function(t,n){J(!!n.found,43571),n.found.name,n.found.updateTime;const s=qn(t,n.found.name),i=We(n.found.updateTime),o=n.found.createTime?We(n.found.createTime):j.min(),c=new Be({mapValue:{fields:n.found.fields}});return _e.newFoundDocument(s,i,o,c)})(r,e):"missing"in e?(function(t,n){J(!!n.missing,3894),J(!!n.readTime,22933);const s=qn(t,n.missing),i=We(n.readTime);return _e.newNoDocument(s,i)})(r,e):U(7234,{result:e})}function Gg(r,e){let t;if("targetChange"in e){e.targetChange;const n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:U(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,d){return l.useProto3Json?(J(d===void 0||typeof d=="string",58123),Ne.fromBase64String(d||"")):(J(d===void 0||d instanceof Buffer||d instanceof Uint8Array,16193),Ne.fromUint8Array(d||new Uint8Array))})(r,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(l){const d=l.code===void 0?k.UNKNOWN:Uh(l.code);return new P(d,l.message||"")})(o);t=new jh(n,s,i,c||null)}else if("documentChange"in e){e.documentChange;const n=e.documentChange;n.document,n.document.name,n.document.updateTime;const s=qn(r,n.document.name),i=We(n.document.updateTime),o=n.document.createTime?We(n.document.createTime):j.min(),c=new Be({mapValue:{fields:n.document.fields}}),l=_e.newFoundDocument(s,i,o,c),d=n.targetIds||[],p=n.removedTargetIds||[];t=new Hs(d,p,l.key,l)}else if("documentDelete"in e){e.documentDelete;const n=e.documentDelete;n.document;const s=qn(r,n.document),i=n.readTime?We(n.readTime):j.min(),o=_e.newNoDocument(s,i),c=n.removedTargetIds||[];t=new Hs([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;const n=e.documentRemove;n.document;const s=qn(r,n.document),i=n.removedTargetIds||[];t=new Hs([],i,s,null)}else{if(!("filter"in e))return U(11601,{At:e});{e.filter;const n=e.filter;n.targetId;const{count:s=0,unchangedNames:i}=n,o=new Mg(s,i),c=n.targetId;t=new Fh(c,o)}}return t}function Hh(r,e){let t;if(e instanceof is)t={update:Gu(r,e.key,e.value)};else if(e instanceof Li)t={delete:ui(r,e.key)};else if(e instanceof fr)t={update:Gu(r,e.key,e.data),updateMask:ty(e.fieldMask)};else{if(!(e instanceof Mh))return U(16599,{Rt:e.type});t={verify:ui(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((n=>(function(s,i){const o=i.transform;if(o instanceof Wn)return{fieldPath:i.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof Qn)return{fieldPath:i.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Jn)return{fieldPath:i.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof oi)return{fieldPath:i.field.canonicalString(),increment:o.Ee};throw U(20930,{transform:i.transform})})(0,n)))),e.precondition.isNone||(t.currentDocument=(function(n,s){return s.updateTime!==void 0?{updateTime:$g(n,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:U(27497)})(r,e.precondition)),t}function Kg(r,e){return r&&r.length>0?(J(e!==void 0,14353),r.map((t=>(function(n,s){let i=n.updateTime?We(n.updateTime):We(s);return i.isEqual(j.min())&&(i=We(s)),new Rg(i,n.transformResults||[])})(t,e)))):[]}function Wg(r,e){return{documents:[$h(r,e.path)]}}function Qg(r,e){const t={structuredQuery:{}},n=e.path;let s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=$h(r,s);const i=(function(l){if(l.length!==0)return Kh(st.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(l){if(l.length!==0)return l.map((d=>(function(p){return{field:Vr(p.field),direction:Xg(p.dir)}})(d)))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const c=Fa(r,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{Vt:t,parent:s}}function Jg(r){let e=zg(r.parent);const t=r.structuredQuery,n=t.from?t.from.length:0;let s=null;if(n>0){J(n===1,65062);const p=t.from[0];p.allDescendants?s=p.collectionId:e=e.child(p.collectionId)}let i=[];t.where&&(i=(function(p){const g=Gh(p);return g instanceof st&&bh(g)?g.getFilters():[g]})(t.where));let o=[];t.orderBy&&(o=(function(p){return p.map((g=>(function(E){return new ii(Ur(E.field),(function(S){switch(S){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(E.direction))})(g)))})(t.orderBy));let c=null;t.limit&&(c=(function(p){let g;return g=typeof p=="object"?p.value:p,ss(g)?null:g})(t.limit));let l=null;t.startAt&&(l=(function(p){const g=!!p.before,E=p.values||[];return new Zr(E,g)})(t.startAt));let d=null;return t.endAt&&(d=(function(p){const g=!p.before,E=p.values||[];return new Zr(E,g)})(t.endAt)),yg(e,s,o,i,c,"F",l,d)}function Yg(r,e){const t=(function(n){switch(n){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return U(28987,{purpose:n})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Gh(r){return r.unaryFilter!==void 0?(function(e){switch(e.unaryFilter.op){case"IS_NAN":const t=Ur(e.unaryFilter.field);return ye.create(t,"==",{doubleValue:NaN});case"IS_NULL":const n=Ur(e.unaryFilter.field);return ye.create(n,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Ur(e.unaryFilter.field);return ye.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const i=Ur(e.unaryFilter.field);return ye.create(i,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return U(61313);default:return U(60726)}})(r):r.fieldFilter!==void 0?(function(e){return ye.create(Ur(e.fieldFilter.field),(function(t){switch(t){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return U(58110);default:return U(50506)}})(e.fieldFilter.op),e.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(e){return st.create(e.compositeFilter.filters.map((t=>Gh(t))),(function(t){switch(t){case"AND":return"and";case"OR":return"or";default:return U(1026)}})(e.compositeFilter.op))})(r):U(30097,{filter:r})}function Xg(r){return Fg[r]}function Zg(r){return jg[r]}function ey(r){return qg[r]}function Vr(r){return{fieldPath:r.canonicalString()}}function Ur(r){return Ae.fromServerFormat(r.fieldPath)}function Kh(r){return r instanceof ye?(function(e){if(e.op==="=="){if(Pu(e.value))return{unaryFilter:{field:Vr(e.field),op:"IS_NAN"}};if(Ou(e.value))return{unaryFilter:{field:Vr(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(Pu(e.value))return{unaryFilter:{field:Vr(e.field),op:"IS_NOT_NAN"}};if(Ou(e.value))return{unaryFilter:{field:Vr(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Vr(e.field),op:Zg(e.op),value:e.value}}})(r):r instanceof st?(function(e){const t=e.getFilters().map((n=>Kh(n)));return t.length===1?t[0]:{compositeFilter:{op:ey(e.op),filters:t}}})(r):U(54877,{filter:r})}function ty(r){const e=[];return r.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Wh(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Jt{constructor(e,t,n,s,i=j.min(),o=j.min(),c=Ne.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new Jt(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Jt(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Jt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Jt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ry{constructor(e){this.gt=e}}function ny(r){const e=Jg({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?ai(e,e.limit,"L"):e}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class sy{constructor(){this.Dn=new iy}addToCollectionParentIndex(e,t){return this.Dn.add(t),D.resolve()}getCollectionParents(e,t){return D.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return D.resolve()}deleteFieldIndex(e,t){return D.resolve()}deleteAllFieldIndexes(e){return D.resolve()}createTargetIndexes(e,t){return D.resolve()}getDocumentsMatchingTarget(e,t){return D.resolve(null)}getIndexType(e,t){return D.resolve(0)}getFieldIndexes(e,t){return D.resolve([])}getNextCollectionGroupToUpdate(e){return D.resolve(null)}getMinOffset(e,t){return D.resolve(ir.min())}getMinOffsetFromCollectionGroup(e,t){return D.resolve(ir.min())}updateCollectionGroup(e,t,n){return D.resolve()}updateIndexEntries(e,t){return D.resolve()}}class iy{constructor(){this.index={}}add(e){const t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new be(Z.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){const t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new be(Z.comparator)).toArray()}}/**
* @license
* Copyright 2018 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Ku={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Qh=41943040;class ze{static withCacheSize(e){return new ze(e,ze.DEFAULT_COLLECTION_PERCENTILE,ze.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/ze.DEFAULT_COLLECTION_PERCENTILE=10,ze.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,ze.DEFAULT=new ze(Qh,ze.DEFAULT_COLLECTION_PERCENTILE,ze.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),ze.DISABLED=new ze(-1,0,0);/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class en{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new en(0)}static ur(){return new en(-1)}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Wu="LruGarbageCollector",ay=1048576;function Qu([r,e],[t,n]){const s=G(r,t);return s===0?G(e,n):s}class oy{constructor(e){this.Tr=e,this.buffer=new be(Qu),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const n=this.buffer.last();Qu(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}}class cy{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){x(Wu,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){cn(t)?x(Wu,"Ignoring IndexedDB error during garbage collection: ",t):await on(t)}await this.Rr(3e5)}))}}class uy{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((n=>Math.floor(t/100*n)))}nthSequenceNumber(e,t){if(t===0)return D.resolve(ki.ue);const n=new oy(t);return this.Vr.forEachTarget(e,(s=>n.Er(s.sequenceNumber))).next((()=>this.Vr.gr(e,(s=>n.Er(s))))).next((()=>n.maxValue))}removeTargets(e,t,n){return this.Vr.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(x("LruGarbageCollector","Garbage collection skipped; disabled"),D.resolve(Ku)):this.getCacheSize(e).next((n=>n<this.params.cacheSizeCollectionThreshold?(x("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Ku):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let n,s,i,o,c,l,d;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(x("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),s=this.params.maximumSequenceNumbersToCollect):s=g,o=Date.now(),this.nthSequenceNumber(e,s)))).next((g=>(n=g,c=Date.now(),this.removeTargets(e,n,t)))).next((g=>(i=g,l=Date.now(),this.removeOrphanedDocuments(e,n)))).next((g=>(d=Date.now(),xr()<=K.DEBUG&&x("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-p}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(l-c)+`ms
	Removed ${g} documents in `+(d-l)+`ms
Total Duration: ${d-p}ms`),D.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:g}))))}}function ly(r,e){return new uy(r,e)}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class hy{constructor(){this.changes=new Ar((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,_e.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const n=this.changes.get(t);return n!==void 0?D.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*//**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class dy{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class fy{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next((s=>(n=s,this.remoteDocumentCache.getEntry(e,t)))).next((s=>(n!==null&&jn(n.mutation,s,Ke.empty(),ie.now()),s)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((n=>this.getLocalViewOfDocuments(e,n,W()).next((()=>n))))}getLocalViewOfDocuments(e,t,n=W()){const s=Er();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,n).next((i=>{let o=Pn();return i.forEach(((c,l)=>{o=o.insert(c,l.overlayedDocument)})),o}))))}getOverlayedDocuments(e,t){const n=Er();return this.populateOverlays(e,n,t).next((()=>this.computeViews(e,t,n,W())))}populateOverlays(e,t,n){const s=[];return n.forEach((i=>{t.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(e,s).next((i=>{i.forEach(((o,c)=>{t.set(o,c)}))}))}computeViews(e,t,n,s){let i=Rt();const o=Fn(),c=(function(){return Fn()})();return t.forEach(((l,d)=>{const p=n.get(d.key);s.has(d.key)&&(p===void 0||p.mutation instanceof fr)?i=i.insert(d.key,d):p!==void 0?(o.set(d.key,p.mutation.getFieldMask()),jn(p.mutation,d,p.mutation.getFieldMask(),ie.now())):o.set(d.key,Ke.empty())})),this.recalculateAndSaveOverlays(e,i).next((l=>(l.forEach(((d,p)=>o.set(d,p))),t.forEach(((d,p)=>{var g;return c.set(d,new dy(p,(g=o.get(d))!==null&&g!==void 0?g:null))})),c)))}recalculateAndSaveOverlays(e,t){const n=Fn();let s=new oe(((o,c)=>o-c)),i=W();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((o=>{for(const c of o)c.keys().forEach((l=>{const d=t.get(l);if(d===null)return;let p=n.get(l)||Ke.empty();p=c.applyToLocalView(d,p),n.set(l,p);const g=(s.get(c.batchId)||W()).add(l);s=s.insert(c.batchId,g)}))})).next((()=>{const o=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),d=l.key,p=l.value,g=Ah();p.forEach((E=>{if(!i.has(E)){const S=Lh(t.get(E),n.get(E));S!==null&&g.set(E,S),i=i.add(E)}})),o.push(this.documentOverlayCache.saveOverlays(e,d,g))}return D.waitFor(o)})).next((()=>n))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((n=>this.recalculateAndSaveOverlays(e,n)))}getDocumentsMatchingQuery(e,t,n,s){return(function(i){return V.isDocumentKey(i.path)&&i.collectionGroup===null&&i.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):fo(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next((i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):D.resolve(Er());let c=zn,l=i;return o.next((d=>D.forEach(d,((p,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),i.get(p)?D.resolve():this.remoteDocumentCache.getEntry(e,p).next((E=>{l=l.insert(p,E)}))))).next((()=>this.populateOverlays(e,d,i))).next((()=>this.computeViews(e,l,d,W()))).next((p=>({batchId:c,changes:kh(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new V(t)).next((n=>{let s=Pn();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s}))}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){const i=t.collectionGroup;let o=Pn();return this.indexManager.getCollectionParents(e,i).next((c=>D.forEach(c,(l=>{const d=(function(p,g){return new un(g,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)})(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,n,s).next((p=>{p.forEach(((g,E)=>{o=o.insert(g,E)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s)))).next((o=>{i.forEach(((l,d)=>{const p=d.getKey();o.get(p)===null&&(o=o.insert(p,_e.newInvalidDocument(p)))}));let c=Pn();return o.forEach(((l,d)=>{const p=i.get(l);p!==void 0&&jn(p.mutation,d,Ke.empty(),ie.now()),Ri(t,d)&&(c=c.insert(l,d))})),c}))}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class py{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return D.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(n){return{id:n.id,version:n.version,createTime:We(n.createTime)}})(t)),D.resolve()}getNamedQuery(e,t){return D.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(n){return{name:n.name,query:ny(n.bundledQuery),readTime:We(n.readTime)}})(t)),D.resolve()}}/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class my{constructor(){this.overlays=new oe(V.comparator),this.kr=new Map}getOverlay(e,t){return D.resolve(this.overlays.get(t))}getOverlays(e,t){const n=Er();return D.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&n.set(s,i)})))).next((()=>n))}saveOverlays(e,t,n){return n.forEach(((s,i)=>{this.wt(e,t,i)})),D.resolve()}removeOverlaysForBatchId(e,t,n){const s=this.kr.get(n);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(n)),D.resolve()}getOverlaysForCollection(e,t,n){const s=Er(),i=t.length+1,o=new V(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){const l=c.getNext().value,d=l.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&l.largestBatchId>n&&s.set(l.getKey(),l)}return D.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new oe(((d,p)=>d-p));const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>n){let p=i.get(d.largestBatchId);p===null&&(p=Er(),i=i.insert(d.largestBatchId,p)),p.set(d.getKey(),d)}}const c=Er(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((d,p)=>c.set(d,p))),!(c.size()>=s)););return D.resolve(c)}wt(e,t,n){const s=this.overlays.get(n.key);if(s!==null){const o=this.kr.get(s.largestBatchId).delete(n.key);this.kr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(n.key,new xg(t,n));let i=this.kr.get(t);i===void 0&&(i=W(),this.kr.set(t,i)),this.kr.set(t,i.add(n.key))}}/**
* @license
* Copyright 2024 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class gy{constructor(){this.sessionToken=Ne.EMPTY_BYTE_STRING}getSessionToken(e){return D.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,D.resolve()}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class vo{constructor(){this.qr=new be(Ee.Qr),this.$r=new be(Ee.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const n=new Ee(e,t);this.qr=this.qr.add(n),this.$r=this.$r.add(n)}Kr(e,t){e.forEach((n=>this.addReference(n,t)))}removeReference(e,t){this.Wr(new Ee(e,t))}Gr(e,t){e.forEach((n=>this.removeReference(n,t)))}zr(e){const t=new V(new Z([])),n=new Ee(t,e),s=new Ee(t,e+1),i=[];return this.$r.forEachInRange([n,s],(o=>{this.Wr(o),i.push(o.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new V(new Z([])),n=new Ee(t,e),s=new Ee(t,e+1);let i=W();return this.$r.forEachInRange([n,s],(o=>{i=i.add(o.key)})),i}containsKey(e){const t=new Ee(e,0),n=this.qr.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}}class Ee{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return V.comparator(e.key,t.key)||G(e.Hr,t.Hr)}static Ur(e,t){return G(e.Hr,t.Hr)||V.comparator(e.key,t.key)}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class yy{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new be(Ee.Qr)}checkEmpty(e){return D.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){const i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Lg(i,t,n,s);this.mutationQueue.push(o);for(const c of s)this.Yr=this.Yr.add(new Ee(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return D.resolve(o)}lookupMutationBatch(e,t){return D.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const n=t+1,s=this.Xr(n),i=s<0?0:s;return D.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return D.resolve(this.mutationQueue.length===0?oo:this.er-1)}getAllMutationBatches(e){return D.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const n=new Ee(t,0),s=new Ee(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([n,s],(o=>{const c=this.Zr(o.Hr);i.push(c)})),D.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new be(G);return t.forEach((s=>{const i=new Ee(s,0),o=new Ee(s,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,o],(c=>{n=n.add(c.Hr)}))})),D.resolve(this.ei(n))}getAllMutationBatchesAffectingQuery(e,t){const n=t.path,s=n.length+1;let i=n;V.isDocumentKey(i)||(i=i.child(""));const o=new Ee(new V(i),0);let c=new be(G);return this.Yr.forEachWhile((l=>{const d=l.key.path;return!!n.isPrefixOf(d)&&(d.length===s&&(c=c.add(l.Hr)),!0)}),o),D.resolve(this.ei(c))}ei(e){const t=[];return e.forEach((n=>{const s=this.Zr(n);s!==null&&t.push(s)})),t}removeMutationBatch(e,t){J(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.Yr;return D.forEach(t.mutations,(s=>{const i=new Ee(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)})).next((()=>{this.Yr=n}))}rr(e){}containsKey(e,t){const n=new Ee(t,0),s=this.Yr.firstAfterOrEqual(n);return D.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,D.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class vy{constructor(e){this.ni=e,this.docs=(function(){return new oe(V.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const n=t.key,s=this.docs.get(n),i=s?s.size:0,o=this.ni(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const n=this.docs.get(t);return D.resolve(n?n.document.mutableCopy():_e.newInvalidDocument(t))}getEntries(e,t){let n=Rt();return t.forEach((s=>{const i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():_e.newInvalidDocument(s))})),D.resolve(n)}getDocumentsMatchingQuery(e,t,n,s){let i=Rt();const o=t.path,c=new V(o.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:d,value:{document:p}}=l.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||Qm(Wm(p),n)<=0||(s.has(p.key)||Ri(t,p))&&(i=i.insert(p.key,p.mutableCopy()))}return D.resolve(i)}getAllFromCollectionGroup(e,t,n,s){U(9500)}ri(e,t){return D.forEach(this.docs,(n=>t(n)))}newChangeBuffer(e){return new wy(this)}getSize(e){return D.resolve(this.size)}}class wy extends hy{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((n,s)=>{s.isValidDocument()?t.push(this.Or.addEntry(e,s)):this.Or.removeEntry(n)})),D.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class by{constructor(e){this.persistence=e,this.ii=new Ar((t=>uo(t)),lo),this.lastRemoteSnapshotVersion=j.min(),this.highestTargetId=0,this.si=0,this.oi=new vo,this.targetCount=0,this._i=en.ar()}forEachTarget(e,t){return this.ii.forEach(((n,s)=>t(s))),D.resolve()}getLastRemoteSnapshotVersion(e){return D.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return D.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),D.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.si&&(this.si=t),D.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new en(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,D.resolve()}updateTargetData(e,t){return this.hr(t),D.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,D.resolve()}removeTargets(e,t,n){let s=0;const i=[];return this.ii.forEach(((o,c)=>{c.sequenceNumber<=t&&n.get(c.targetId)===null&&(this.ii.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)})),D.waitFor(i).next((()=>s))}getTargetCount(e){return D.resolve(this.targetCount)}getTargetData(e,t){const n=this.ii.get(t)||null;return D.resolve(n)}addMatchingKeys(e,t,n){return this.oi.Kr(t,n),D.resolve()}removeMatchingKeys(e,t,n){this.oi.Gr(t,n);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach((o=>{i.push(s.markPotentiallyOrphaned(e,o))})),D.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),D.resolve()}getMatchingKeysForTargetId(e,t){const n=this.oi.Jr(t);return D.resolve(n)}containsKey(e,t){return D.resolve(this.oi.containsKey(t))}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Jh{constructor(e,t){this.ai={},this.overlays={},this.ui=new ki(0),this.ci=!1,this.ci=!0,this.li=new gy,this.referenceDelegate=e(this),this.hi=new by(this),this.indexManager=new sy,this.remoteDocumentCache=(function(n){return new vy(n)})((n=>this.referenceDelegate.Pi(n))),this.serializer=new ry(t),this.Ti=new py(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new my,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.ai[e.toKey()];return n||(n=new yy(t,this.referenceDelegate),this.ai[e.toKey()]=n),n}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,n){x("MemoryPersistence","Starting transaction:",e);const s=new Ey(this.ui.next());return this.referenceDelegate.Ii(),n(s).next((i=>this.referenceDelegate.di(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}Ei(e,t){return D.or(Object.values(this.ai).map((n=>()=>n.containsKey(e,t))))}}class Ey extends Ym{constructor(e){super(),this.currentSequenceNumber=e}}class wo{constructor(e){this.persistence=e,this.Ai=new vo,this.Ri=null}static Vi(e){return new wo(e)}get mi(){if(this.Ri)return this.Ri;throw U(60996)}addReference(e,t,n){return this.Ai.addReference(n,t),this.mi.delete(n.toString()),D.resolve()}removeReference(e,t,n){return this.Ai.removeReference(n,t),this.mi.add(n.toString()),D.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),D.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((s=>this.mi.add(s.toString())));const n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next((s=>{s.forEach((i=>this.mi.add(i.toString())))})).next((()=>n.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return D.forEach(this.mi,(n=>{const s=V.fromPath(n);return this.fi(e,s).next((i=>{i||t.removeEntry(s,j.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((n=>{n?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return D.or([()=>D.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class li{constructor(e,t){this.persistence=e,this.gi=new Ar((n=>eg(n.path)),((n,s)=>n.isEqual(s))),this.garbageCollector=ly(this,t)}static Vi(e,t){return new li(e,t)}Ii(){}di(e){return D.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((n=>t.next((s=>n+s))))}yr(e){let t=0;return this.gr(e,(n=>{t++})).next((()=>t))}gr(e,t){return D.forEach(this.gi,((n,s)=>this.Sr(e,n,s).next((i=>i?D.resolve():t(s)))))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ri(e,(o=>this.Sr(e,o,t).next((c=>{c||(n++,i.removeEntry(o,j.min()))})))).next((()=>i.apply(e))).next((()=>n))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),D.resolve()}removeTarget(e,t){const n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.gi.set(n,e.currentSequenceNumber),D.resolve()}removeReference(e,t,n){return this.gi.set(n,e.currentSequenceNumber),D.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),D.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Bs(e.data.value)),t}Sr(e,t,n){return D.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const s=this.gi.get(t);return D.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class bo{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Is=n,this.ds=s}static Es(e,t){let n=W(),s=W();for(const i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new bo(e,t.fromCache,n,s)}}/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class _y{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Iy{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return wp()?8:Xm(Fe())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,n,s){const i={result:null};return this.ps(e,t).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.ys(e,t,s,n).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;const o=new _y;return this.ws(e,t,o).next((c=>{if(i.result=c,this.Rs)return this.Ss(e,t,o,c.size)}))})).next((()=>i.result))}Ss(e,t,n,s){return n.documentReadCount<this.Vs?(xr()<=K.DEBUG&&x("QueryEngine","SDK will not create cache indexes for query:",Mr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),D.resolve()):(xr()<=K.DEBUG&&x("QueryEngine","Query:",Mr(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.fs*s?(xr()<=K.DEBUG&&x("QueryEngine","The SDK decides to create cache indexes for query:",Mr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,ht(t))):D.resolve())}ps(e,t){if(Vu(t))return D.resolve(null);let n=ht(t);return this.indexManager.getIndexType(e,n).next((s=>s===0?null:(t.limit!==null&&s===1&&(t=ai(t,null,"F"),n=ht(t)),this.indexManager.getDocumentsMatchingTarget(e,n).next((i=>{const o=W(...i);return this.gs.getDocuments(e,o).next((c=>this.indexManager.getMinOffset(e,n).next((l=>{const d=this.bs(t,c);return this.Ds(t,d,o,l.readTime)?this.ps(e,ai(t,null,"F")):this.vs(e,d,t,l)}))))})))))}ys(e,t,n,s){return Vu(t)||s.isEqual(j.min())?D.resolve(null):this.gs.getDocuments(e,n).next((i=>{const o=this.bs(t,i);return this.Ds(t,o,n,s)?D.resolve(null):(xr()<=K.DEBUG&&x("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Mr(t)),this.vs(e,o,t,Km(s,zn)).next((c=>c)))}))}bs(e,t){let n=new be(Sh(e));return t.forEach(((s,i)=>{Ri(e,i)&&(n=n.add(i))})),n}Ds(e,t,n,s){if(e.limit===null)return!1;if(n.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}ws(e,t,n){return xr()<=K.DEBUG&&x("QueryEngine","Using full collection scan to execute query:",Mr(t)),this.gs.getDocumentsMatchingQuery(e,t,ir.min(),n)}vs(e,t,n,s){return this.gs.getDocumentsMatchingQuery(e,n,s).next((i=>(t.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Eo="LocalStore",Ty=3e8;class Sy{constructor(e,t,n,s){this.persistence=e,this.Cs=t,this.serializer=s,this.Fs=new oe(G),this.Ms=new Ar((i=>uo(i)),lo),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(n)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new fy(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function Cy(r,e,t,n){return new Sy(r,e,t,n)}async function Yh(r,e){const t=$(r);return await t.persistence.runTransaction("Handle user change","readonly",(n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next((i=>(s=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(n)))).next((i=>{const o=[],c=[];let l=W();for(const d of s){o.push(d.batchId);for(const p of d.mutations)l=l.add(p.key)}for(const d of i){c.push(d.batchId);for(const p of d.mutations)l=l.add(p.key)}return t.localDocuments.getDocuments(n,l).next((d=>({Bs:d,removedBatchIds:o,addedBatchIds:c})))}))}))}function ky(r,e){const t=$(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(n=>{const s=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(o,c,l,d){const p=l.batch,g=p.keys();let E=D.resolve();return g.forEach((S=>{E=E.next((()=>d.getEntry(c,S))).next((A=>{const R=l.docVersions.get(S);J(R!==null,48541),A.version.compareTo(R)<0&&(p.applyToRemoteDocument(A,l),A.isValidDocument()&&(A.setReadTime(l.commitVersion),d.addEntry(A)))}))})),E.next((()=>o.mutationQueue.removeMutationBatch(c,p)))})(t,n,e,i).next((()=>i.apply(n))).next((()=>t.mutationQueue.performConsistencyCheck(n))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(o){let c=W();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(c=c.add(o.batch.mutations[l].key));return c})(e)))).next((()=>t.localDocuments.getDocuments(n,s)))}))}function Xh(r){const e=$(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function Ay(r,e){const t=$(r),n=e.snapshotVersion;let s=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=t.Os.newChangeBuffer({trackRemovals:!0});s=t.Fs;const c=[];e.targetChanges.forEach(((p,g)=>{const E=s.get(g);if(!E)return;c.push(t.hi.removeMatchingKeys(i,p.removedDocuments,g).next((()=>t.hi.addMatchingKeys(i,p.addedDocuments,g))));let S=E.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(g)!==null?S=S.withResumeToken(Ne.EMPTY_BYTE_STRING,j.min()).withLastLimboFreeSnapshotVersion(j.min()):p.resumeToken.approximateByteSize()>0&&(S=S.withResumeToken(p.resumeToken,n)),s=s.insert(g,S),(function(A,R,N){return A.resumeToken.approximateByteSize()===0||R.snapshotVersion.toMicroseconds()-A.snapshotVersion.toMicroseconds()>=Ty?!0:N.addedDocuments.size+N.modifiedDocuments.size+N.removedDocuments.size>0})(E,S,p)&&c.push(t.hi.updateTargetData(i,S))}));let l=Rt(),d=W();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,p))})),c.push(Dy(i,o,e.documentUpdates).next((p=>{l=p.Ls,d=p.ks}))),!n.isEqual(j.min())){const p=t.hi.getLastRemoteSnapshotVersion(i).next((g=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,n)));c.push(p)}return D.waitFor(c).next((()=>o.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,l,d))).next((()=>l))})).then((i=>(t.Fs=s,i)))}function Dy(r,e,t){let n=W(),s=W();return t.forEach((i=>n=n.add(i))),e.getEntries(r,n).next((i=>{let o=Rt();return t.forEach(((c,l)=>{const d=i.get(c);l.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(j.min())?(e.removeEntry(c,l.readTime),o=o.insert(c,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(l),o=o.insert(c,l)):x(Eo,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",l.version)})),{Ls:o,ks:s}}))}function Ny(r,e){const t=$(r);return t.persistence.runTransaction("Get next mutation batch","readonly",(n=>(e===void 0&&(e=oo),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e))))}function Ry(r,e){const t=$(r);return t.persistence.runTransaction("Allocate target","readwrite",(n=>{let s;return t.hi.getTargetData(n,e).next((i=>i?(s=i,D.resolve(s)):t.hi.allocateTargetId(n).next((o=>(s=new Jt(e,o,"TargetPurposeListen",n.currentSequenceNumber),t.hi.addTargetData(n,s).next((()=>s)))))))})).then((n=>{const s=t.Fs.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(n.targetId,n),t.Ms.set(e,n.targetId)),n}))}async function Ba(r,e,t){const n=$(r),s=n.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,(o=>n.persistence.referenceDelegate.removeTarget(o,s)))}catch(o){if(!cn(o))throw o;x(Eo,`Failed to update sequence numbers for target ${e}: ${o}`)}n.Fs=n.Fs.remove(e),n.Ms.delete(s.target)}function Ju(r,e,t){const n=$(r);let s=j.min(),i=W();return n.persistence.runTransaction("Execute query","readwrite",(o=>(function(c,l,d){const p=$(c),g=p.Ms.get(d);return g!==void 0?D.resolve(p.Fs.get(g)):p.hi.getTargetData(l,d)})(n,o,ht(e)).next((c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,n.hi.getMatchingKeysForTargetId(o,c.targetId).next((l=>{i=l}))})).next((()=>n.Cs.getDocumentsMatchingQuery(o,e,t?s:j.min(),t?i:W()))).next((c=>(Oy(n,wg(e),c),{documents:c,qs:i})))))}function Oy(r,e,t){let n=r.xs.get(e)||j.min();t.forEach(((s,i)=>{i.readTime.compareTo(n)>0&&(n=i.readTime)})),r.xs.set(e,n)}class Yu{constructor(){this.activeTargetIds=Sg()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Py{constructor(){this.Fo=new Yu,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,n){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Yu,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Ly{xo(e){}shutdown(){}}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Xu="ConnectivityMonitor";class Zu{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){x(Xu,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){x(Xu,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/let Fs=null;function $a(){return Fs===null?Fs=(function(){return 268435456+Math.round(2147483648*Math.random())})():Fs++,"0x"+Fs.toString(16)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const _a="RestConnection",xy={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class My{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${n}/databases/${s}`,this.Ko=this.databaseId.database===ri?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Wo(e,t,n,s,i){const o=$a(),c=this.Go(e,t.toUriEncodedString());x(_a,`Sending RPC '${e}' ${o}:`,c,n);const l={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(l,s,i);const{host:d}=new URL(c),p=nn(d);return this.jo(e,c,l,n,p).then((g=>(x(_a,`Received RPC '${e}' ${o}: `,g),g)),(g=>{throw sr(_a,`RPC '${e}' ${o} failed with error: `,g,"url: ",c,"request:",n),g}))}Jo(e,t,n,s,i,o){return this.Wo(e,t,n,s,i)}zo(e,t,n){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+an})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((s,i)=>e[i]=s)),n&&n.headers.forEach(((s,i)=>e[i]=s))}Go(e,t){const n=xy[e];return`${this.$o}/v1/${t}:${n}`}terminate(){}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Vy{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Me="WebChannelConnection";class Uy extends My{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,n,s,i){const o=$a();return new Promise(((c,l)=>{const d=new Xl;d.setWithCredentials(!0),d.listenOnce(Zl.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case qs.NO_ERROR:const g=d.getResponseJson();x(Me,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(g)),c(g);break;case qs.TIMEOUT:x(Me,`RPC '${e}' ${o} timed out`),l(new P(k.DEADLINE_EXCEEDED,"Request time out"));break;case qs.HTTP_ERROR:const E=d.getStatus();if(x(Me,`RPC '${e}' ${o} failed with status:`,E,"response text:",d.getResponseText()),E>0){let S=d.getResponseJson();Array.isArray(S)&&(S=S[0]);const A=S==null?void 0:S.error;if(A&&A.status&&A.message){const R=(function(N){const B=N.toLowerCase().replace(/_/g,"-");return Object.values(k).indexOf(B)>=0?B:k.UNKNOWN})(A.status);l(new P(R,A.message))}else l(new P(k.UNKNOWN,"Server responded with status "+d.getStatus()))}else l(new P(k.UNAVAILABLE,"Connection failed."));break;default:U(9055,{c_:e,streamId:o,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{x(Me,`RPC '${e}' ${o} completed.`)}}));const p=JSON.stringify(s);x(Me,`RPC '${e}' ${o} sending request:`,s),d.send(t,"POST",p,n,15)}))}P_(e,t,n){const s=$a(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=rh(),c=th(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.zo(l.initMessageHeaders,t,n),l.encodeInitMessageHeaders=!0;const p=i.join("");x(Me,`Creating RPC '${e}' stream ${s}: ${p}`,l);const g=o.createWebChannel(p,l);this.T_(g);let E=!1,S=!1;const A=new Vy({Ho:N=>{S?x(Me,`Not sending because RPC '${e}' stream ${s} is closed:`,N):(E||(x(Me,`Opening RPC '${e}' stream ${s} transport.`),g.open(),E=!0),x(Me,`RPC '${e}' stream ${s} sending:`,N),g.send(N))},Yo:()=>g.close()}),R=(N,B,z)=>{N.listen(B,(Y=>{try{z(Y)}catch(ae){setTimeout((()=>{throw ae}),0)}}))};return R(g,On.EventType.OPEN,(()=>{S||(x(Me,`RPC '${e}' stream ${s} transport opened.`),A.s_())})),R(g,On.EventType.CLOSE,(()=>{S||(S=!0,x(Me,`RPC '${e}' stream ${s} transport closed`),A.__(),this.I_(g))})),R(g,On.EventType.ERROR,(N=>{S||(S=!0,sr(Me,`RPC '${e}' stream ${s} transport errored. Name:`,N.name,"Message:",N.message),A.__(new P(k.UNAVAILABLE,"The operation could not be completed")))})),R(g,On.EventType.MESSAGE,(N=>{var B;if(!S){const z=N.data[0];J(!!z,16349);const Y=z,ae=(Y==null?void 0:Y.error)||((B=Y[0])===null||B===void 0?void 0:B.error);if(ae){x(Me,`RPC '${e}' stream ${s} received error:`,ae);const Re=ae.status;let ce=(function(y){const b=me[y];if(b!==void 0)return Uh(b)})(Re),_=ae.message;ce===void 0&&(ce=k.INTERNAL,_="Unknown error status: "+Re+" with message "+ae.message),S=!0,A.__(new P(ce,_)),g.close()}else x(Me,`RPC '${e}' stream ${s} received:`,z),A.a_(z)}})),R(c,eh.STAT_EVENT,(N=>{N.stat===Oa.PROXY?x(Me,`RPC '${e}' stream ${s} detected buffering proxy`):N.stat===Oa.NOPROXY&&x(Me,`RPC '${e}' stream ${s} detected no buffering proxy`)})),setTimeout((()=>{A.o_()}),0),A}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Ia(){return typeof document<"u"?document:null}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Mi(r){return new Bg(r,!0)}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class _o{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=n,this.E_=s,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),n=Math.max(0,Date.now()-this.m_),s=Math.max(0,t-n);s>0&&x("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,s,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const el="PersistentStream";class Zh{constructor(e,t,n,s,i,o,c,l){this.Fi=e,this.w_=n,this.S_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new _o(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===k.RESOURCE_EXHAUSTED?(Nt(t.toString()),Nt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===k.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([n,s])=>{this.b_===t&&this.W_(n,s)}),(n=>{e((()=>{const s=new P(k.UNKNOWN,"Fetching auth token failed: "+n.message);return this.G_(s)}))}))}W_(e,t){const n=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{n((()=>this.listener.Zo()))})),this.stream.e_((()=>{n((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((s=>{n((()=>this.G_(s)))})),this.stream.onMessage((s=>{n((()=>++this.C_==1?this.j_(s):this.onNext(s)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return x(el,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(x(el,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class Fy extends Zh{constructor(e,t,n,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,o),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=Gg(this.serializer,e),n=(function(s){if(!("targetChange"in s))return j.min();const i=s.targetChange;return i.targetIds&&i.targetIds.length?j.min():i.readTime?We(i.readTime):j.min()})(e);return this.listener.J_(t,n)}H_(e){const t={};t.database=qa(this.serializer),t.addTarget=(function(s,i){let o;const c=i.target;if(o=Va(c)?{documents:Wg(s,c)}:{query:Qg(s,c).Vt},o.targetId=i.targetId,i.resumeToken.approximateByteSize()>0){o.resumeToken=qh(s,i.resumeToken);const l=Fa(s,i.expectedCount);l!==null&&(o.expectedCount=l)}else if(i.snapshotVersion.compareTo(j.min())>0){o.readTime=ci(s,i.snapshotVersion.toTimestamp());const l=Fa(s,i.expectedCount);l!==null&&(o.expectedCount=l)}return o})(this.serializer,e);const n=Yg(this.serializer,e);n&&(t.labels=n),this.k_(t)}Y_(e){const t={};t.database=qa(this.serializer),t.removeTarget=e,this.k_(t)}}class jy extends Zh{constructor(e,t,n,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,o),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return J(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,J(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){J(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=Kg(e.writeResults,e.commitTime),n=We(e.commitTime);return this.listener.ta(n,t)}na(){const e={};e.database=qa(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((n=>Hh(this.serializer,n)))};this.k_(t)}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class qy{}class By extends qy{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.ra=!1}ia(){if(this.ra)throw new P(k.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,n,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Wo(e,ja(t,n),s,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===k.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new P(k.UNKNOWN,i.toString())}))}Jo(e,t,n,s,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,c])=>this.connection.Jo(e,ja(t,n),s,o,c,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===k.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new P(k.UNKNOWN,o.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class $y{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Nt(t),this._a=!1):x("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Sr="RemoteStore";class zy{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((o=>{n.enqueueAndForget((async()=>{Dr(this)&&(x(Sr,"Restarting streams for network reachability change."),await(async function(c){const l=$(c);l.Ia.add(4),await os(l),l.Aa.set("Unknown"),l.Ia.delete(4),await Vi(l)})(this))}))})),this.Aa=new $y(n,s)}}async function Vi(r){if(Dr(r))for(const e of r.da)await e(!0)}async function os(r){for(const e of r.da)await e(!1)}function ed(r,e){const t=$(r);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Co(t)?So(t):ln(t).x_()&&To(t,e))}function Io(r,e){const t=$(r),n=ln(t);t.Ta.delete(e),n.x_()&&td(t,e),t.Ta.size===0&&(n.x_()?n.B_():Dr(t)&&t.Aa.set("Unknown"))}function To(r,e){if(r.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(j.min())>0){const t=r.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ln(r).H_(e)}function td(r,e){r.Ra.$e(e),ln(r).Y_(e)}function So(r){r.Ra=new Ug({getRemoteKeysForTarget:e=>r.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>r.Ta.get(e)||null,lt:()=>r.datastore.serializer.databaseId}),ln(r).start(),r.Aa.aa()}function Co(r){return Dr(r)&&!ln(r).M_()&&r.Ta.size>0}function Dr(r){return $(r).Ia.size===0}function rd(r){r.Ra=void 0}async function Hy(r){r.Aa.set("Online")}async function Gy(r){r.Ta.forEach(((e,t)=>{To(r,e)}))}async function Ky(r,e){rd(r),Co(r)?(r.Aa.la(e),So(r)):r.Aa.set("Unknown")}async function Wy(r,e,t){if(r.Aa.set("Online"),e instanceof jh&&e.state===2&&e.cause)try{await(async function(n,s){const i=s.cause;for(const o of s.targetIds)n.Ta.has(o)&&(await n.remoteSyncer.rejectListen(o,i),n.Ta.delete(o),n.Ra.removeTarget(o))})(r,e)}catch(n){x(Sr,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await hi(r,n)}else if(e instanceof Hs?r.Ra.Ye(e):e instanceof Fh?r.Ra.it(e):r.Ra.et(e),!t.isEqual(j.min()))try{const n=await Xh(r.localStore);t.compareTo(n)>=0&&await(function(s,i){const o=s.Ra.Pt(i);return o.targetChanges.forEach(((c,l)=>{if(c.resumeToken.approximateByteSize()>0){const d=s.Ta.get(l);d&&s.Ta.set(l,d.withResumeToken(c.resumeToken,i))}})),o.targetMismatches.forEach(((c,l)=>{const d=s.Ta.get(c);if(!d)return;s.Ta.set(c,d.withResumeToken(Ne.EMPTY_BYTE_STRING,d.snapshotVersion)),td(s,c);const p=new Jt(d.target,c,l,d.sequenceNumber);To(s,p)})),s.remoteSyncer.applyRemoteEvent(o)})(r,t)}catch(n){x(Sr,"Failed to raise snapshot:",n),await hi(r,n)}}async function hi(r,e,t){if(!cn(e))throw e;r.Ia.add(1),await os(r),r.Aa.set("Offline"),t||(t=()=>Xh(r.localStore)),r.asyncQueue.enqueueRetryable((async()=>{x(Sr,"Retrying IndexedDB access"),await t(),r.Ia.delete(1),await Vi(r)}))}function nd(r,e){return e().catch((t=>hi(r,t,e)))}async function Ui(r){const e=$(r),t=ur(e);let n=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:oo;for(;Qy(e);)try{const s=await Ny(e.localStore,n);if(s===null){e.Pa.length===0&&t.B_();break}n=s.batchId,Jy(e,s)}catch(s){await hi(e,s)}sd(e)&&id(e)}function Qy(r){return Dr(r)&&r.Pa.length<10}function Jy(r,e){r.Pa.push(e);const t=ur(r);t.x_()&&t.Z_&&t.X_(e.mutations)}function sd(r){return Dr(r)&&!ur(r).M_()&&r.Pa.length>0}function id(r){ur(r).start()}async function Yy(r){ur(r).na()}async function Xy(r){const e=ur(r);for(const t of r.Pa)e.X_(t.mutations)}async function Zy(r,e,t){const n=r.Pa.shift(),s=mo.from(n,e,t);await nd(r,(()=>r.remoteSyncer.applySuccessfulWrite(s))),await Ui(r)}async function ev(r,e){e&&ur(r).Z_&&await(async function(t,n){if((function(s){return Vh(s)&&s!==k.ABORTED})(n.code)){const s=t.Pa.shift();ur(t).N_(),await nd(t,(()=>t.remoteSyncer.rejectFailedWrite(s.batchId,n))),await Ui(t)}})(r,e),sd(r)&&id(r)}async function tl(r,e){const t=$(r);t.asyncQueue.verifyOperationInProgress(),x(Sr,"RemoteStore received new credentials");const n=Dr(t);t.Ia.add(3),await os(t),n&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Vi(t)}async function tv(r,e){const t=$(r);e?(t.Ia.delete(2),await Vi(t)):e||(t.Ia.add(2),await os(t),t.Aa.set("Unknown"))}function ln(r){return r.Va||(r.Va=(function(e,t,n){const s=$(e);return s.ia(),new Fy(t,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,n)})(r.datastore,r.asyncQueue,{Zo:Hy.bind(null,r),e_:Gy.bind(null,r),n_:Ky.bind(null,r),J_:Wy.bind(null,r)}),r.da.push((async e=>{e?(r.Va.N_(),Co(r)?So(r):r.Aa.set("Unknown")):(await r.Va.stop(),rd(r))}))),r.Va}function ur(r){return r.ma||(r.ma=(function(e,t,n){const s=$(e);return s.ia(),new jy(t,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,n)})(r.datastore,r.asyncQueue,{Zo:()=>Promise.resolve(),e_:Yy.bind(null,r),n_:ev.bind(null,r),ea:Xy.bind(null,r),ta:Zy.bind(null,r)}),r.da.push((async e=>{e?(r.ma.N_(),await Ui(r)):(await r.ma.stop(),r.Pa.length>0&&(x(Sr,`Stopping write stream with ${r.Pa.length} pending writes`),r.Pa=[]))}))),r.ma}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ko{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new lt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){const o=Date.now()+n,c=new ko(e,t,o,s,i);return c.start(n),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new P(k.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Ao(r,e){if(Nt("AsyncQueue",`${e}: ${r}`),cn(r))return new P(k.UNAVAILABLE,`${e}: ${r}`);throw r}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class $r{static emptySet(e){return new $r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||V.comparator(t.key,n.key):(t,n)=>V.comparator(t.key,n.key),this.keyedMap=Pn(),this.sortedSet=new oe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,n)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof $r)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const n=new $r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class rl{constructor(){this.fa=new oe(V.comparator)}track(e){const t=e.doc.key,n=this.fa.get(t);n?e.type!==0&&n.type===3?this.fa=this.fa.insert(t,e):e.type===3&&n.type!==1?this.fa=this.fa.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.fa=this.fa.remove(t):e.type===1&&n.type===2?this.fa=this.fa.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):U(63341,{At:e,ga:n}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,n)=>{e.push(n)})),e}}class tn{constructor(e,t,n,s,i,o,c,l,d){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(e,t,n,s,i){const o=[];return t.forEach((c=>{o.push({type:0,doc:c})})),new tn(e,t,$r.emptySet(t),o,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ni(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class rv{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class nv{constructor(){this.queries=nl(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(e,t){const n=$(e),s=n.queries;n.queries=nl(),s.forEach(((i,o)=>{for(const c of o.wa)c.onError(t)}))})(this,new P(k.ABORTED,"Firestore shutting down"))}}function nl(){return new Ar((r=>Th(r)),Ni)}async function ad(r,e){const t=$(r);let n=3;const s=e.query;let i=t.queries.get(s);i?!i.Sa()&&e.ba()&&(n=2):(i=new rv,n=e.ba()?0:1);try{switch(n){case 0:i.ya=await t.onListen(s,!0);break;case 1:i.ya=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){const c=Ao(o,`Initialization of query '${Mr(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&Do(t)}async function od(r,e){const t=$(r),n=e.query;let s=3;const i=t.queries.get(n);if(i){const o=i.wa.indexOf(e);o>=0&&(i.wa.splice(o,1),i.wa.length===0?s=e.ba()?0:1:!i.Sa()&&e.ba()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function sv(r,e){const t=$(r);let n=!1;for(const s of e){const i=s.query,o=t.queries.get(i);if(o){for(const c of o.wa)c.Ca(s)&&(n=!0);o.ya=s}}n&&Do(t)}function iv(r,e,t){const n=$(r),s=n.queries.get(e);if(s)for(const i of s.wa)i.onError(t);n.queries.delete(e)}function Do(r){r.Da.forEach((e=>{e.next()}))}var za,sl;(sl=za||(za={})).Fa="default",sl.Cache="cache";class cd{constructor(e,t,n){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=n||{}}Ca(e){if(!this.options.includeMetadataChanges){const n=[];for(const s of e.docChanges)s.type!==3&&n.push(s);e=new tn(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const n=t!=="Offline";return(!this.options.ka||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=tn.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==za.Cache}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ud{constructor(e){this.key=e}}class ld{constructor(e){this.key=e}}class av{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=W(),this.mutatedKeys=W(),this.Xa=Sh(e),this.eu=new $r(this.Xa)}get tu(){return this.Ha}nu(e,t){const n=t?t.ru:new rl,s=t?t.eu:this.eu;let i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal(((p,g)=>{const E=s.get(p),S=Ri(this.query,g)?g:null,A=!!E&&this.mutatedKeys.has(E.key),R=!!S&&(S.hasLocalMutations||this.mutatedKeys.has(S.key)&&S.hasCommittedMutations);let N=!1;E&&S?E.data.isEqual(S.data)?A!==R&&(n.track({type:3,doc:S}),N=!0):this.iu(E,S)||(n.track({type:2,doc:S}),N=!0,(l&&this.Xa(S,l)>0||d&&this.Xa(S,d)<0)&&(c=!0)):!E&&S?(n.track({type:0,doc:S}),N=!0):E&&!S&&(n.track({type:1,doc:E}),N=!0,(l||d)&&(c=!0)),N&&(S?(o=o.add(S),i=R?i.add(p):i.delete(p)):(o=o.delete(p),i=i.delete(p)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const p=this.query.limitType==="F"?o.last():o.first();o=o.delete(p.key),i=i.delete(p.key),n.track({type:1,doc:p})}return{eu:o,ru:n,Ds:c,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){const i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const o=e.ru.pa();o.sort(((p,g)=>(function(E,S){const A=R=>{switch(R){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return U(20277,{At:R})}};return A(E)-A(S)})(p.type,g.type)||this.Xa(p.doc,g.doc))),this.su(n),s=s!=null&&s;const c=t&&!s?this.ou():[],l=this.Za.size===0&&this.current&&!s?1:0,d=l!==this.Ya;return this.Ya=l,o.length!==0||d?{snapshot:new tn(this.query,e.eu,i,o,e.mutatedKeys,l===0,d,!1,!!n&&n.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new rl,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=W(),this.eu.forEach((n=>{this.au(n.key)&&(this.Za=this.Za.add(n.key))}));const t=[];return e.forEach((n=>{this.Za.has(n)||t.push(new ld(n))})),this.Za.forEach((n=>{e.has(n)||t.push(new ud(n))})),t}uu(e){this.Ha=e.qs,this.Za=W();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return tn.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const No="SyncEngine";class ov{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}}class cv{constructor(e){this.key=e,this.lu=!1}}class uv{constructor(e,t,n,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new Ar((c=>Th(c)),Ni),this.Tu=new Map,this.Iu=new Set,this.du=new oe(V.comparator),this.Eu=new Map,this.Au=new vo,this.Ru={},this.Vu=new Map,this.mu=en.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function lv(r,e,t=!0){const n=gd(r);let s;const i=n.Pu.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.cu()):s=await hd(n,e,t,!0),s}async function hv(r,e){const t=gd(r);await hd(t,e,!0,!1)}async function hd(r,e,t,n){const s=await Ry(r.localStore,ht(e)),i=s.targetId,o=r.sharedClientState.addLocalQueryTarget(i,t);let c;return n&&(c=await dv(r,e,i,o==="current",s.resumeToken)),r.isPrimaryClient&&t&&ed(r.remoteStore,s),c}async function dv(r,e,t,n,s){r.gu=(g,E,S)=>(async function(A,R,N,B){let z=R.view.nu(N);z.Ds&&(z=await Ju(A.localStore,R.query,!1).then((({documents:ce})=>R.view.nu(ce,z))));const Y=B&&B.targetChanges.get(R.targetId),ae=B&&B.targetMismatches.get(R.targetId)!=null,Re=R.view.applyChanges(z,A.isPrimaryClient,Y,ae);return al(A,R.targetId,Re._u),Re.snapshot})(r,g,E,S);const i=await Ju(r.localStore,e,!0),o=new av(e,i.qs),c=o.nu(i.documents),l=as.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),d=o.applyChanges(c,r.isPrimaryClient,l);al(r,t,d._u);const p=new ov(e,t,o);return r.Pu.set(e,p),r.Tu.has(t)?r.Tu.get(t).push(e):r.Tu.set(t,[e]),d.snapshot}async function fv(r,e,t){const n=$(r),s=n.Pu.get(e),i=n.Tu.get(s.targetId);if(i.length>1)return n.Tu.set(s.targetId,i.filter((o=>!Ni(o,e)))),void n.Pu.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Ba(n.localStore,s.targetId,!1).then((()=>{n.sharedClientState.clearQueryState(s.targetId),t&&Io(n.remoteStore,s.targetId),Ha(n,s.targetId)})).catch(on)):(Ha(n,s.targetId),await Ba(n.localStore,s.targetId,!0))}async function pv(r,e){const t=$(r),n=t.Pu.get(e),s=t.Tu.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Io(t.remoteStore,n.targetId))}async function mv(r,e,t){const n=_v(r);try{const s=await(function(i,o){const c=$(i),l=ie.now(),d=o.reduce(((E,S)=>E.add(S.key)),W());let p,g;return c.persistence.runTransaction("Locally write mutations","readwrite",(E=>{let S=Rt(),A=W();return c.Os.getEntries(E,d).next((R=>{S=R,S.forEach(((N,B)=>{B.isValidDocument()||(A=A.add(N))}))})).next((()=>c.localDocuments.getOverlayedDocuments(E,S))).next((R=>{p=R;const N=[];for(const B of o){const z=Pg(B,p.get(B.key).overlayedDocument);z!=null&&N.push(new fr(B.key,z,yh(z.value.mapValue),Ie.exists(!0)))}return c.mutationQueue.addMutationBatch(E,l,N,o)})).next((R=>{g=R;const N=R.applyToLocalDocumentSet(p,A);return c.documentOverlayCache.saveOverlays(E,R.batchId,N)}))})).then((()=>({batchId:g.batchId,changes:kh(p)})))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(i,o,c){let l=i.Ru[i.currentUser.toKey()];l||(l=new oe(G)),l=l.insert(o,c),i.Ru[i.currentUser.toKey()]=l})(n,s.batchId,t),await cs(n,s.changes),await Ui(n.remoteStore)}catch(s){const i=Ao(s,"Failed to persist write");t.reject(i)}}async function dd(r,e){const t=$(r);try{const n=await Ay(t.localStore,e);e.targetChanges.forEach(((s,i)=>{const o=t.Eu.get(i);o&&(J(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.lu=!0:s.modifiedDocuments.size>0?J(o.lu,14607):s.removedDocuments.size>0&&(J(o.lu,42227),o.lu=!1))})),await cs(t,n,e)}catch(n){await on(n)}}function il(r,e,t){const n=$(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){const s=[];n.Pu.forEach(((i,o)=>{const c=o.view.va(e);c.snapshot&&s.push(c.snapshot)})),(function(i,o){const c=$(i);c.onlineState=o;let l=!1;c.queries.forEach(((d,p)=>{for(const g of p.wa)g.va(o)&&(l=!0)})),l&&Do(c)})(n.eventManager,e),s.length&&n.hu.J_(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function gv(r,e,t){const n=$(r);n.sharedClientState.updateQueryState(e,"rejected",t);const s=n.Eu.get(e),i=s&&s.key;if(i){let o=new oe(V.comparator);o=o.insert(i,_e.newNoDocument(i,j.min()));const c=W().add(i),l=new xi(j.min(),new Map,new oe(G),o,c);await dd(n,l),n.du=n.du.remove(i),n.Eu.delete(e),Ro(n)}else await Ba(n.localStore,e,!1).then((()=>Ha(n,e,t))).catch(on)}async function yv(r,e){const t=$(r),n=e.batch.batchId;try{const s=await ky(t.localStore,e);pd(t,n,null),fd(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await cs(t,s)}catch(s){await on(s)}}async function vv(r,e,t){const n=$(r);try{const s=await(function(i,o){const c=$(i);return c.persistence.runTransaction("Reject batch","readwrite-primary",(l=>{let d;return c.mutationQueue.lookupMutationBatch(l,o).next((p=>(J(p!==null,37113),d=p.keys(),c.mutationQueue.removeMutationBatch(l,p)))).next((()=>c.mutationQueue.performConsistencyCheck(l))).next((()=>c.documentOverlayCache.removeOverlaysForBatchId(l,d,o))).next((()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,d))).next((()=>c.localDocuments.getDocuments(l,d)))}))})(n.localStore,e);pd(n,e,t),fd(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await cs(n,s)}catch(s){await on(s)}}function fd(r,e){(r.Vu.get(e)||[]).forEach((t=>{t.resolve()})),r.Vu.delete(e)}function pd(r,e,t){const n=$(r);let s=n.Ru[n.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ru[n.currentUser.toKey()]=s}}function Ha(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(const n of r.Tu.get(e))r.Pu.delete(n),t&&r.hu.pu(n,t);r.Tu.delete(e),r.isPrimaryClient&&r.Au.zr(e).forEach((n=>{r.Au.containsKey(n)||md(r,n)}))}function md(r,e){r.Iu.delete(e.path.canonicalString());const t=r.du.get(e);t!==null&&(Io(r.remoteStore,t),r.du=r.du.remove(e),r.Eu.delete(t),Ro(r))}function al(r,e,t){for(const n of t)n instanceof ud?(r.Au.addReference(n.key,e),wv(r,n)):n instanceof ld?(x(No,"Document no longer in limbo: "+n.key),r.Au.removeReference(n.key,e),r.Au.containsKey(n.key)||md(r,n.key)):U(19791,{yu:n})}function wv(r,e){const t=e.key,n=t.path.canonicalString();r.du.get(t)||r.Iu.has(n)||(x(No,"New document in limbo: "+t),r.Iu.add(n),Ro(r))}function Ro(r){for(;r.Iu.size>0&&r.du.size<r.maxConcurrentLimboResolutions;){const e=r.Iu.values().next().value;r.Iu.delete(e);const t=new V(Z.fromString(e)),n=r.mu.next();r.Eu.set(n,new cv(t)),r.du=r.du.insert(t,n),ed(r.remoteStore,new Jt(ht(ho(t.path)),n,"TargetPurposeLimboResolution",ki.ue))}}async function cs(r,e,t){const n=$(r),s=[],i=[],o=[];n.Pu.isEmpty()||(n.Pu.forEach(((c,l)=>{o.push(n.gu(l,e,t).then((d=>{var p;if((d||t)&&n.isPrimaryClient){const g=d?!d.fromCache:(p=t==null?void 0:t.targetChanges.get(l.targetId))===null||p===void 0?void 0:p.current;n.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(d){s.push(d);const g=bo.Es(l.targetId,d);i.push(g)}})))})),await Promise.all(o),n.hu.J_(s),await(async function(c,l){const d=$(c);try{await d.persistence.runTransaction("notifyLocalViewChanges","readwrite",(p=>D.forEach(l,(g=>D.forEach(g.Is,(E=>d.persistence.referenceDelegate.addReference(p,g.targetId,E))).next((()=>D.forEach(g.ds,(E=>d.persistence.referenceDelegate.removeReference(p,g.targetId,E)))))))))}catch(p){if(!cn(p))throw p;x(Eo,"Failed to update sequence numbers: "+p)}for(const p of l){const g=p.targetId;if(!p.fromCache){const E=d.Fs.get(g),S=E.snapshotVersion,A=E.withLastLimboFreeSnapshotVersion(S);d.Fs=d.Fs.insert(g,A)}}})(n.localStore,i))}async function bv(r,e){const t=$(r);if(!t.currentUser.isEqual(e)){x(No,"User change. New user:",e.toKey());const n=await Yh(t.localStore,e);t.currentUser=e,(function(s,i){s.Vu.forEach((o=>{o.forEach((c=>{c.reject(new P(k.CANCELLED,i))}))})),s.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await cs(t,n.Bs)}}function Ev(r,e){const t=$(r),n=t.Eu.get(e);if(n&&n.lu)return W().add(n.key);{let s=W();const i=t.Tu.get(e);if(!i)return s;for(const o of i){const c=t.Pu.get(o);s=s.unionWith(c.view.tu)}return s}}function gd(r){const e=$(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=dd.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Ev.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=gv.bind(null,e),e.hu.J_=sv.bind(null,e.eventManager),e.hu.pu=iv.bind(null,e.eventManager),e}function _v(r){const e=$(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=yv.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=vv.bind(null,e),e}class di{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Mi(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Cy(this.persistence,new Iy,e.initialUser,this.serializer)}Du(e){return new Jh(wo.Vi,this.serializer)}bu(e){return new Py}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}di.provider={build:()=>new di};class Iv extends di{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){J(this.persistence.referenceDelegate instanceof li,46915);const n=this.persistence.referenceDelegate.garbageCollector;return new cy(n,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?ze.withCacheSize(this.cacheSizeBytes):ze.DEFAULT;return new Jh((n=>li.Vi(n,t)),this.serializer)}}class Ga{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>il(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=bv.bind(null,this.syncEngine),await tv(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new nv})()}createDatastore(e){const t=Mi(e.databaseInfo.databaseId),n=(function(s){return new Uy(s)})(e.databaseInfo);return(function(s,i,o,c){return new By(s,i,o,c)})(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(t,n,s,i,o){return new zy(t,n,s,i,o)})(this.localStore,this.datastore,e.asyncQueue,(t=>il(this.syncEngine,t,0)),(function(){return Zu.C()?new Zu:new Ly})())}createSyncEngine(e,t){return(function(n,s,i,o,c,l,d){const p=new uv(n,s,i,o,c,l);return d&&(p.fu=!0),p})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(n){const s=$(n);x(Sr,"RemoteStore shutting down."),s.Ia.add(5),await os(s),s.Ea.shutdown(),s.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Ga.provider={build:()=>new Ga};/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*//**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class yd{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Nt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Tv{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new P(k.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await(async function(n,s){const i=$(n),o={documents:s.map((p=>ui(i.serializer,p)))},c=await i.Jo("BatchGetDocuments",i.serializer.databaseId,Z.emptyPath(),o,s.length),l=new Map;c.forEach((p=>{const g=Hg(i.serializer,p);l.set(g.key.toString(),g)}));const d=[];return s.forEach((p=>{const g=l.get(p.toString());J(!!g,55234,{key:p}),d.push(g)})),d})(this.datastore,e);return t.forEach((n=>this.recordVersion(n))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new Li(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,n)=>{const s=V.fromPath(n);this.mutations.push(new Mh(s,this.precondition(s)))})),await(async function(t,n){const s=$(t),i={writes:n.map((o=>Hh(s.serializer,o)))};await s.Wo("Commit",s.serializer.databaseId,Z.emptyPath(),i)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw U(50498,{Wu:e.constructor.name});t=j.min()}const n=this.readVersions.get(e.key.toString());if(n){if(!t.isEqual(n))throw new P(k.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(j.min())?Ie.exists(!1):Ie.updateTime(t):Ie.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(j.min()))throw new P(k.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Ie.updateTime(t)}return Ie.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Sv{constructor(e,t,n,s,i){this.asyncQueue=e,this.datastore=t,this.options=n,this.updateFunction=s,this.deferred=i,this.Gu=n.maxAttempts,this.F_=new _o(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_((async()=>{const e=new Tv(this.datastore),t=this.Ju(e);t&&t.then((n=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(n)})).catch((s=>{this.Hu(s)}))))})).catch((n=>{this.Hu(n)}))}))}Ju(e){try{const t=this.updateFunction(e);return!ss(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget((()=>(this.ju(),Promise.resolve())))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!Vh(t)}return!1}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const lr="FirestoreClient";class Cv{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this.databaseInfo=s,this.user=Ve.UNAUTHENTICATED,this.clientId=ao.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,(async o=>{x(lr,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(n,(o=>(x(lr,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new lt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const n=Ao(t,"Failed to shutdown persistence");e.reject(n)}})),e.promise}}async function Ta(r,e){r.asyncQueue.verifyOperationInProgress(),x(lr,"Initializing OfflineComponentProvider");const t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener((async s=>{n.isEqual(s)||(await Yh(e.localStore,s),n=s)})),e.persistence.setDatabaseDeletedListener((()=>{sr("Terminating Firestore due to IndexedDb database deletion"),r.terminate().then((()=>{x("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((s=>{sr("Terminating Firestore due to IndexedDb database deletion failed",s)}))})),r._offlineComponents=e}async function ol(r,e){r.asyncQueue.verifyOperationInProgress();const t=await kv(r);x(lr,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener((n=>tl(e.remoteStore,n))),r.setAppCheckTokenChangeListener(((n,s)=>tl(e.remoteStore,s))),r._onlineComponents=e}async function kv(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){x(lr,"Using user provided OfflineComponentProvider");try{await Ta(r,r._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(n){return n.name==="FirebaseError"?n.code===k.FAILED_PRECONDITION||n.code===k.UNIMPLEMENTED:!(typeof DOMException<"u"&&n instanceof DOMException)||n.code===22||n.code===20||n.code===11})(t))throw t;sr("Error using user provided cache. Falling back to memory cache: "+t),await Ta(r,new di)}}else x(lr,"Using default OfflineComponentProvider"),await Ta(r,new Iv(void 0));return r._offlineComponents}async function Oo(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(x(lr,"Using user provided OnlineComponentProvider"),await ol(r,r._uninitializedComponentsProvider._online)):(x(lr,"Using default OnlineComponentProvider"),await ol(r,new Ga))),r._onlineComponents}function Av(r){return Oo(r).then((e=>e.syncEngine))}function Dv(r){return Oo(r).then((e=>e.datastore))}async function vd(r){const e=await Oo(r),t=e.eventManager;return t.onListen=lv.bind(null,e.syncEngine),t.onUnlisten=fv.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=hv.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=pv.bind(null,e.syncEngine),t}function Nv(r,e,t={}){const n=new lt;return r.asyncQueue.enqueueAndForget((async()=>(function(s,i,o,c,l){const d=new yd({next:g=>{d.Ou(),i.enqueueAndForget((()=>od(s,p)));const E=g.docs.has(o);!E&&g.fromCache?l.reject(new P(k.UNAVAILABLE,"Failed to get document because the client is offline.")):E&&g.fromCache&&c&&c.source==="server"?l.reject(new P(k.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(g)},error:g=>l.reject(g)}),p=new cd(ho(o.path),d,{includeMetadataChanges:!0,ka:!0});return ad(s,p)})(await vd(r),r.asyncQueue,e,t,n))),n.promise}function Rv(r,e,t={}){const n=new lt;return r.asyncQueue.enqueueAndForget((async()=>(function(s,i,o,c,l){const d=new yd({next:g=>{d.Ou(),i.enqueueAndForget((()=>od(s,p))),g.fromCache&&c.source==="server"?l.reject(new P(k.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(g)},error:g=>l.reject(g)}),p=new cd(o,d,{includeMetadataChanges:!0,ka:!0});return ad(s,p)})(await vd(r),r.asyncQueue,e,t,n))),n.promise}/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function wd(r){const e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const cl=new Map;/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const bd="firestore.googleapis.com",ul=!0;class ll{constructor(e){var t,n;if(e.host===void 0){if(e.ssl!==void 0)throw new P(k.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=bd,this.ssl=ul}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:ul;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Qh;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<ay)throw new P(k.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Gm("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=wd((n=e.experimentalLongPollingOptions)!==null&&n!==void 0?n:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new P(k.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new P(k.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new P(k.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(t,n){return t.timeoutSeconds===n.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Fi{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new ll({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new P(k.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new P(k.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new ll(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(t){if(!t)return new Vm;switch(t.type){case"firstParty":return new qm(t.sessionIndex||"0",t.iamToken||null,t.authTokenFactory||null);case"provider":return t.client;default:throw new P(k.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(e){const t=cl.get(e);t&&(x("ComponentProvider","Removing Datastore"),cl.delete(e),t.terminate())})(this),Promise.resolve()}}function Ov(r,e,t,n={}){var s;r=nt(r,Fi);const i=nn(e),o=r._getSettings(),c=Object.assign(Object.assign({},o),{emulatorOptions:r._getEmulatorOptions()}),l=`${e}:${t}`;i&&($l(`https://${l}`),zl("Firestore",!0)),o.host!==bd&&o.host!==l&&sr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const d=Object.assign(Object.assign({},o),{host:l,ssl:i,emulatorOptions:n});if(!_r(d,c)&&(r._setSettings(d),n.mockUserToken)){let p,g;if(typeof n.mockUserToken=="string")p=n.mockUserToken,g=Ve.MOCK_USER;else{p=lp(n.mockUserToken,(s=r._app)===null||s===void 0?void 0:s.options.projectId);const E=n.mockUserToken.sub||n.mockUserToken.user_id;if(!E)throw new P(k.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Ve(E)}r._authCredentials=new Um(new sh(p,g))}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class pr{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new pr(this.firestore,e,this._query)}}class le{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new rr(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new le(this.firestore,e,this._key)}toJSON(){return{type:le._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(ns(t,le._jsonSchema))return new le(e,n||null,new V(Z.fromString(t.referencePath)))}}le._jsonSchemaVersion="firestore/documentReference/1.0",le._jsonSchema={type:ve("string",le._jsonSchemaVersion),referencePath:ve("string")};class rr extends pr{constructor(e,t,n){super(e,t,ho(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new le(this.firestore,null,new V(e))}withConverter(e){return new rr(this.firestore,e,this._path)}}function Pv(r,e,...t){if(r=he(r),ah("collection","path",e),r instanceof Fi){const n=Z.fromString(e,...t);return Tu(n),new rr(r,null,n)}{if(!(r instanceof le||r instanceof rr))throw new P(k.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(Z.fromString(e,...t));return Tu(n),new rr(r.firestore,null,n)}}function Ot(r,e,...t){if(r=he(r),arguments.length===1&&(e=ao.newId()),ah("doc","path",e),r instanceof Fi){const n=Z.fromString(e,...t);return Iu(n),new le(r,null,new V(n))}{if(!(r instanceof le||r instanceof rr))throw new P(k.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(Z.fromString(e,...t));return Iu(n),new le(r.firestore,r instanceof rr?r.converter:null,new V(n))}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const hl="AsyncQueue";class dl{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new _o(this,"async_queue_retry"),this.oc=()=>{const n=Ia();n&&x(hl,"Visibility state changed to "+n.visibilityState),this.F_.y_()},this._c=e;const t=Ia();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Ia();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new lt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!cn(e))throw e;x(hl,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((n=>{throw this.tc=n,this.nc=!1,Nt("INTERNAL UNHANDLED ERROR: ",fl(n)),n})).then((n=>(this.nc=!1,n))))));return this._c=t,t}enqueueAfterDelay(e,t,n){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const s=ko.createAndSchedule(this,e,t,n,(i=>this.lc(i)));return this.ec.push(s),s}ac(){this.tc&&U(47125,{hc:fl(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,n)=>t.targetTimeMs-n.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function fl(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}class Nr extends Fi{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new dl,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new dl(e),this._firestoreClient=void 0,await e}}}function Lv(r,e){const t=typeof r=="object"?r:Wl(),n=typeof r=="string"?r:ri,s=so(t,"firestore").getImmediate({identifier:n});if(!s._initialized){const i=cp("firestore");i&&Ov(s,...i)}return s}function us(r){if(r._terminated)throw new P(k.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||xv(r),r._firestoreClient}function xv(r){var e,t,n;const s=r._freezeSettings(),i=(function(o,c,l,d){return new ng(o,c,l,d.host,d.ssl,d.experimentalForceLongPolling,d.experimentalAutoDetectLongPolling,wd(d.experimentalLongPollingOptions),d.useFetchStreams,d.isUsingEmulator)})(r._databaseId,((e=r._app)===null||e===void 0?void 0:e.options.appId)||"",r._persistenceKey,s);r._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&!((n=s.localCache)===null||n===void 0)&&n._onlineComponentProvider&&(r._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),r._firestoreClient=new Cv(r._authCredentials,r._appCheckCredentials,r._queue,i,r._componentsProvider&&(function(o){const c=o==null?void 0:o._online.build();return{_offline:o==null?void 0:o._offline.build(c),_online:c}})(r._componentsProvider))}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Ge{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Ge(Ne.fromBase64String(e))}catch(t){throw new P(k.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Ge(Ne.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Ge._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ns(e,Ge._jsonSchema))return Ge.fromBase64String(e.bytes)}}Ge._jsonSchemaVersion="firestore/bytes/1.0",Ge._jsonSchema={type:ve("string",Ge._jsonSchemaVersion),bytes:ve("string")};/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class hn{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new P(k.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ae(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ji{constructor(e){this._methodName=e}}/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class dt{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new P(k.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new P(k.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return G(this._lat,e._lat)||G(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:dt._jsonSchemaVersion}}static fromJSON(e){if(ns(e,dt._jsonSchema))return new dt(e.latitude,e.longitude)}}dt._jsonSchemaVersion="firestore/geoPoint/1.0",dt._jsonSchema={type:ve("string",dt._jsonSchemaVersion),latitude:ve("number"),longitude:ve("number")};/**
* @license
* Copyright 2024 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ft{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(t,n){if(t.length!==n.length)return!1;for(let s=0;s<t.length;++s)if(t[s]!==n[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:ft._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ns(e,ft._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new ft(e.vectorValues);throw new P(k.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}ft._jsonSchemaVersion="firestore/vectorValue/1.0",ft._jsonSchema={type:ve("string",ft._jsonSchemaVersion),vectorValues:ve("object")};/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Mv=/^__.*__$/;class Vv{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new fr(e,this.data,this.fieldMask,t,this.fieldTransforms):new is(e,this.data,t,this.fieldTransforms)}}class Ed{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new fr(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function _d(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw U(40011,{Ec:r})}}class Po{constructor(e,t,n,s,i,o){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new Po(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const n=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Rc({path:n,mc:!1});return s.fc(e),s}gc(e){var t;const n=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Rc({path:n,mc:!1});return s.Ac(),s}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return fi(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(_d(this.Ec)&&Mv.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class Uv{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Mi(e)}Dc(e,t,n,s=!1){return new Po({Ec:e,methodName:t,bc:n,path:Ae.emptyPath(),mc:!1,Sc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function dn(r){const e=r._freezeSettings(),t=Mi(r._databaseId);return new Uv(r._databaseId,!!e.ignoreUndefinedProperties,t)}function Lo(r,e,t,n,s,i={}){const o=r.Dc(i.merge||i.mergeFields?2:0,e,t,s);Uo("Data must be an object, but it was:",o,n);const c=Td(n,o);let l,d;if(i.merge)l=new Ke(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const p=[];for(const g of i.mergeFields){const E=Ka(e,g,t);if(!o.contains(E))throw new P(k.INVALID_ARGUMENT,`Field '${E}' is specified in your field mask but missing from your input data.`);Cd(p,E)||p.push(E)}l=new Ke(p),d=o.fieldTransforms.filter((g=>l.covers(g.field)))}else l=null,d=o.fieldTransforms;return new Vv(new Be(c),l,d)}class qi extends ji{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof qi}}class xo extends ji{_toFieldTransform(e){return new Dg(e.path,new Wn)}isEqual(e){return e instanceof xo}}function Mo(r,e,t,n){const s=r.Dc(1,e,t);Uo("Data must be an object, but it was:",s,n);const i=[],o=Be.empty();dr(n,((l,d)=>{const p=Fo(e,l,t);d=he(d);const g=s.gc(p);if(d instanceof qi)i.push(p);else{const E=ls(d,g);E!=null&&(i.push(p),o.set(p,E))}}));const c=new Ke(i);return new Ed(o,c,s.fieldTransforms)}function Vo(r,e,t,n,s,i){const o=r.Dc(1,e,t),c=[Ka(e,n,t)],l=[s];if(i.length%2!=0)throw new P(k.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let E=0;E<i.length;E+=2)c.push(Ka(e,i[E])),l.push(i[E+1]);const d=[],p=Be.empty();for(let E=c.length-1;E>=0;--E)if(!Cd(d,c[E])){const S=c[E];let A=l[E];A=he(A);const R=o.gc(S);if(A instanceof qi)d.push(S);else{const N=ls(A,R);N!=null&&(d.push(S),p.set(S,N))}}const g=new Ke(d);return new Ed(p,g,o.fieldTransforms)}function Id(r,e,t,n=!1){return ls(t,r.Dc(n?4:3,e))}function ls(r,e){if(Sd(r=he(r)))return Uo("Unsupported field value:",e,r),Td(r,e);if(r instanceof ji)return(function(t,n){if(!_d(n.Ec))throw n.wc(`${t._methodName}() can only be used with update() and set()`);if(!n.path)throw n.wc(`${t._methodName}() is not currently supported inside arrays`);const s=t._toFieldTransform(n);s&&n.fieldTransforms.push(s)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(t,n){const s=[];let i=0;for(const o of t){let c=ls(o,n.yc(i));c==null&&(c={nullValue:"NULL_VALUE"}),s.push(c),i++}return{arrayValue:{values:s}}})(r,e)}return(function(t,n){if((t=he(t))===null)return{nullValue:"NULL_VALUE"};if(typeof t=="number")return Cg(n.serializer,t);if(typeof t=="boolean")return{booleanValue:t};if(typeof t=="string")return{stringValue:t};if(t instanceof Date){const s=ie.fromDate(t);return{timestampValue:ci(n.serializer,s)}}if(t instanceof ie){const s=new ie(t.seconds,1e3*Math.floor(t.nanoseconds/1e3));return{timestampValue:ci(n.serializer,s)}}if(t instanceof dt)return{geoPointValue:{latitude:t.latitude,longitude:t.longitude}};if(t instanceof Ge)return{bytesValue:qh(n.serializer,t._byteString)};if(t instanceof le){const s=n.databaseId,i=t.firestore._databaseId;if(!i.isEqual(s))throw n.wc(`Document reference is for database ${i.projectId}/${i.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:yo(t.firestore._databaseId||n.databaseId,t._key.path)}}if(t instanceof ft)return(function(s,i){return{mapValue:{fields:{[mh]:{stringValue:gh},[ni]:{arrayValue:{values:s.toArray().map((o=>{if(typeof o!="number")throw i.wc("VectorValues must only contain numeric values.");return po(i.serializer,o)}))}}}}}})(t,n);throw n.wc(`Unsupported field value: ${Ci(t)}`)})(r,e)}function Td(r,e){const t={};return uh(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):dr(r,((n,s)=>{const i=ls(s,e.Vc(n));i!=null&&(t[n]=i)})),{mapValue:{fields:t}}}function Sd(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof ie||r instanceof dt||r instanceof Ge||r instanceof le||r instanceof ji||r instanceof ft)}function Uo(r,e,t){if(!Sd(t)||!oh(t)){const n=Ci(t);throw n==="an object"?e.wc(r+" a custom object"):e.wc(r+" "+n)}}function Ka(r,e,t){if((e=he(e))instanceof hn)return e._internalPath;if(typeof e=="string")return Fo(r,e);throw fi("Field path arguments must be of type string or ",r,!1,void 0,t)}const Fv=new RegExp("[~\\*/\\[\\]]");function Fo(r,e,t){if(e.search(Fv)>=0)throw fi(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new hn(...e.split("."))._internalPath}catch{throw fi(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function fi(r,e,t,n,s){const i=n&&!n.isEmpty(),o=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${n}`),o&&(l+=` in document ${s}`),l+=")"),new P(k.INVALID_ARGUMENT,c+r+l)}function Cd(r,e){return r.some((t=>t.isEqual(e)))}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Yn{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new le(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new jv(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(jo("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class jv extends Yn{data(){return super.data()}}function jo(r,e){return typeof e=="string"?Fo(r,e):e instanceof hn?e._internalPath:e._delegate._internalPath}class qo{}class Bo extends qo{}function qv(r,e,...t){let n=[];e instanceof qo&&n.push(e),n=n.concat(t),(function(s){const i=s.filter((c=>c instanceof $o)).length,o=s.filter((c=>c instanceof Bi)).length;if(i>1||i>0&&o>0)throw new P(k.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(const s of n)r=s._apply(r);return r}class Bi extends Bo{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new Bi(e,t,n)}_apply(e){const t=this._parse(e);return kd(e._query,t),new pr(e.firestore,e.converter,Ua(e._query,t))}_parse(e){const t=dn(e.firestore);return(function(n,s,i,o,c,l,d){let p;if(c.isKeyField()){if(l==="array-contains"||l==="array-contains-any")throw new P(k.INVALID_ARGUMENT,`Invalid Query. You can't perform '${l}' queries on documentId().`);if(l==="in"||l==="not-in"){ml(d,l);const g=[];for(const E of d)g.push(pl(o,n,E));p={arrayValue:{values:g}}}else p=pl(o,n,d)}else l!=="in"&&l!=="not-in"&&l!=="array-contains-any"||ml(d,l),p=Id(i,s,d,l==="in"||l==="not-in");return ye.create(c,l,p)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function zt(r,e,t){const n=e,s=jo("where",r);return Bi._create(s,n,t)}class $o extends qo{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new $o(e,t)}_parse(e){const t=this._queryConstraints.map((n=>n._parse(e))).filter((n=>n.getFilters().length>0));return t.length===1?t[0]:st.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(n,s){let i=n;const o=s.getFlattenedFilters();for(const c of o)kd(i,c),i=Ua(i,c)})(e._query,t),new pr(e.firestore,e.converter,Ua(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class zo extends Bo{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new zo(e,t,n)}_apply(e){return new pr(e.firestore,e.converter,ai(e._query,this._limit,this._limitType))}}function Bv(r){return zo._create("limit",r,"F")}class Ho extends Bo{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new Ho(e,t,n)}_apply(e){const t=zv(e,this.type,this._docOrFields,this._inclusive);return new pr(e.firestore,e.converter,(function(n,s){return new un(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),n.limit,n.limitType,s,n.endAt)})(e._query,t))}}function $v(...r){return Ho._create("startAfter",r,!1)}function zv(r,e,t,n){if(t[0]=he(t[0]),t[0]instanceof Yn)return(function(s,i,o,c,l){if(!c)throw new P(k.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${o}().`);const d=[];for(const p of Br(s))if(p.field.isKeyField())d.push(si(i,c.key));else{const g=c.data.field(p.field);if(Ai(g))throw new P(k.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+p.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(g===null){const E=p.field.canonicalString();throw new P(k.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${E}' (used as the orderBy) does not exist.`)}d.push(g)}return new Zr(d,l)})(r._query,r.firestore._databaseId,e,t[0]._document,n);{const s=dn(r.firestore);return(function(i,o,c,l,d,p){const g=i.explicitOrderBy;if(d.length>g.length)throw new P(k.INVALID_ARGUMENT,`Too many arguments provided to ${l}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const E=[];for(let S=0;S<d.length;S++){const A=d[S];if(g[S].field.isKeyField()){if(typeof A!="string")throw new P(k.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${l}(), but got a ${typeof A}`);if(!fo(i)&&A.indexOf("/")!==-1)throw new P(k.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${l}() must be a plain document ID, but '${A}' contains a slash.`);const R=i.path.child(Z.fromString(A));if(!V.isDocumentKey(R))throw new P(k.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${l}() must result in a valid document path, but '${R}' is not because it contains an odd number of segments.`);const N=new V(R);E.push(si(o,N))}else{const R=Id(c,l,A);E.push(R)}}return new Zr(E,p)})(r._query,r.firestore._databaseId,s,e,t,n)}}function pl(r,e,t){if(typeof(t=he(t))=="string"){if(t==="")throw new P(k.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!fo(e)&&t.indexOf("/")!==-1)throw new P(k.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const n=e.path.child(Z.fromString(t));if(!V.isDocumentKey(n))throw new P(k.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return si(r,new V(n))}if(t instanceof le)return si(r,t._key);throw new P(k.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ci(t)}.`)}function ml(r,e){if(!Array.isArray(r)||r.length===0)throw new P(k.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function kd(r,e){const t=(function(n,s){for(const i of n)for(const o of i.getFlattenedFilters())if(s.indexOf(o.op)>=0)return o.op;return null})(r.filters,(function(n){switch(n){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new P(k.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new P(k.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Ad{convertValue(e,t="none"){switch(cr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return de(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(or(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw U(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const n={};return dr(e,((s,i)=>{n[s]=this.convertValue(i,t)})),n}convertVectorValue(e){var t,n,s;const i=(s=(n=(t=e.fields)===null||t===void 0?void 0:t[ni].arrayValue)===null||n===void 0?void 0:n.values)===null||s===void 0?void 0:s.map((o=>de(o.doubleValue)));return new ft(i)}convertGeoPoint(e){return new dt(de(e.latitude),de(e.longitude))}convertArray(e,t){return(e.values||[]).map((n=>this.convertValue(n,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const n=Di(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(Hn(e));default:return null}}convertTimestamp(e){const t=ar(e);return new ie(t.seconds,t.nanos)}convertDocumentKey(e,t){const n=Z.fromString(e);J(Wh(n),9688,{name:e});const s=new Gn(n.get(1),n.get(3)),i=new V(n.popFirst(5));return s.isEqual(t)||Nt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Go(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}class Hv extends Ad{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ge(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new le(this.firestore,null,t)}}class Fr{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class nr extends Yn{constructor(e,t,n,s,i,o){super(e,t,n,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Gs(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const n=this._document.data.field(jo("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new P(k.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=nr._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()||(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED")),t}}nr._jsonSchemaVersion="firestore/documentSnapshot/1.0",nr._jsonSchema={type:ve("string",nr._jsonSchemaVersion),bundleSource:ve("string","DocumentSnapshot"),bundleName:ve("string"),bundle:ve("string")};class Gs extends nr{data(e={}){return super.data(e)}}class zr{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Fr(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((n=>{e.call(t,new Gs(this._firestore,this._userDataWriter,n.key,n,new Fr(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new P(k.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(n,s){if(n._snapshot.oldDocs.isEmpty()){let i=0;return n._snapshot.docChanges.map((o=>{const c=new Gs(n._firestore,n._userDataWriter,o.doc.key,o.doc,new Fr(n._snapshot.mutatedKeys.has(o.doc.key),n._snapshot.fromCache),n.query.converter);return o.doc,{type:"added",doc:c,oldIndex:-1,newIndex:i++}}))}{let i=n._snapshot.oldDocs;return n._snapshot.docChanges.filter((o=>s||o.type!==3)).map((o=>{const c=new Gs(n._firestore,n._userDataWriter,o.doc.key,o.doc,new Fr(n._snapshot.mutatedKeys.has(o.doc.key),n._snapshot.fromCache),n.query.converter);let l=-1,d=-1;return o.type!==0&&(l=i.indexOf(o.doc.key),i=i.delete(o.doc.key)),o.type!==1&&(i=i.add(o.doc),d=i.indexOf(o.doc.key)),{type:Gv(o.type),doc:c,oldIndex:l,newIndex:d}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new P(k.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=zr._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ao.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],n=[],s=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function Gv(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return U(61501,{type:r})}}zr._jsonSchemaVersion="firestore/querySnapshot/1.0",zr._jsonSchema={type:ve("string",zr._jsonSchemaVersion),bundleSource:ve("string","QuerySnapshot"),bundleName:ve("string"),bundle:ve("string")};class Ko extends Ad{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ge(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new le(this.firestore,null,t)}}function Dd(r){r=nt(r,le);const e=nt(r.firestore,Nr);return Nv(us(e),r._key,{source:"server"}).then((t=>Jv(e,r,t)))}function Kv(r){r=nt(r,pr);const e=nt(r.firestore,Nr),t=us(e),n=new Ko(e);return Rv(t,r._query,{source:"server"}).then((s=>new zr(e,n,r,s)))}function Wv(r,e,t){r=nt(r,le);const n=nt(r.firestore,Nr),s=Go(r.converter,e,t);return Wo(n,[Lo(dn(n),"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,Ie.none())])}function Qv(r,e,t,...n){r=nt(r,le);const s=nt(r.firestore,Nr),i=dn(s);let o;return o=typeof(e=he(e))=="string"||e instanceof hn?Vo(i,"updateDoc",r._key,e,t,n):Mo(i,"updateDoc",r._key,e),Wo(s,[o.toMutation(r._key,Ie.exists(!0))])}function Wo(r,e){return(function(t,n){const s=new lt;return t.asyncQueue.enqueueAndForget((async()=>mv(await Av(t),n,s))),s.promise})(us(r),e)}function Jv(r,e,t){const n=t.docs.get(e._key),s=new Ko(r);return new nr(r,s,e._key,n,new Fr(t.hasPendingWrites,t.fromCache),e.converter)}/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Yv={maxAttempts:5};/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Xv{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=dn(e)}set(e,t,n){this._verifyNotCommitted();const s=Yt(e,this._firestore),i=Go(s.converter,t,n),o=Lo(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(o.toMutation(s._key,Ie.none())),this}update(e,t,n,...s){this._verifyNotCommitted();const i=Yt(e,this._firestore);let o;return o=typeof(t=he(t))=="string"||t instanceof hn?Vo(this._dataReader,"WriteBatch.update",i._key,t,n,s):Mo(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,Ie.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Yt(e,this._firestore);return this._mutations=this._mutations.concat(new Li(t._key,Ie.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new P(k.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Yt(r,e){if((r=he(r)).firestore!==e)throw new P(k.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Zv{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=dn(e)}get(e){const t=Yt(e,this._firestore),n=new Hv(this._firestore);return this._transaction.lookup([t._key]).then((s=>{if(!s||s.length!==1)return U(24041);const i=s[0];if(i.isFoundDocument())return new Yn(this._firestore,n,i.key,i,t.converter);if(i.isNoDocument())return new Yn(this._firestore,n,t._key,null,t.converter);throw U(18433,{doc:i})}))}set(e,t,n){const s=Yt(e,this._firestore),i=Go(s.converter,t,n),o=Lo(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,n);return this._transaction.set(s._key,o),this}update(e,t,n,...s){const i=Yt(e,this._firestore);let o;return o=typeof(t=he(t))=="string"||t instanceof hn?Vo(this._dataReader,"Transaction.update",i._key,t,n,s):Mo(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,o),this}delete(e){const t=Yt(e,this._firestore);return this._transaction.delete(t._key),this}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ew extends Zv{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=Yt(e,this._firestore),n=new Ko(this._firestore);return super.get(e).then((s=>new nr(this._firestore,n,t._key,s._document,new Fr(!1,!1),t.converter)))}}function xt(r,e,t){r=nt(r,Nr);const n=Object.assign(Object.assign({},Yv),t);return(function(s){if(s.maxAttempts<1)throw new P(k.INVALID_ARGUMENT,"Max attempts must be at least 1")})(n),(function(s,i,o){const c=new lt;return s.asyncQueue.enqueueAndForget((async()=>{const l=await Dv(s);new Sv(s.asyncQueue,l,o,i,c).zu()})),c.promise})(us(r),(s=>e(new ew(r,s))),n)}function Nd(){return new xo("serverTimestamp")}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function tw(r){return us(r=nt(r,Nr)),new Xv(r,(e=>Wo(r,e)))}(function(r,e=!0){(function(t){an=t})(sn),Qr(new Ir("firestore",((t,{instanceIdentifier:n,options:s})=>{const i=t.getProvider("app").getImmediate(),o=new Nr(new Fm(t.getProvider("auth-internal")),new Bm(i,t.getProvider("app-check-internal")),(function(c,l){if(!Object.prototype.hasOwnProperty.apply(c.options,["projectId"]))throw new P(k.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Gn(c.options.projectId,l)})(i,n),i);return s=Object.assign({useFetchStreams:e},s),o._setSettings(s),o}),"PUBLIC").setMultipleInstances(!0)),er(vu,wu,r),er(vu,wu,"esm2017")})();const De=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(new Date),fe=r=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(r/100);function rw(r,e,t,n,s,i=De()){const o=new Date(r+"T12:00:00Z");o.setUTCDate(o.getUTCDate()+e);const c=e?o.toISOString().slice(0,10):"",l=n&&t>=0?t+n:-1,d=c&&c<=i||l>=0&&s>=l?"Devido":l>=0&&s<0?"Odômetro indisponível":"Programado";return{end:c,target:l,status:d}}function O(r){return String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const pt=r=>["aberta","agendada","em_execucao"].includes(r),rn=r=>(r.qty||0)*(r.unitCost||0)-(r.discount||0)+(r.freight||0);var nw="firebase",sw="11.10.0";/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/er(nw,sw,"app");function Qo(r,e){var t={};for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&e.indexOf(n)<0&&(t[n]=r[n]);if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(r);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(r,n[s])&&(t[n[s]]=r[n[s]]);return t}function Rd(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const iw=Rd,Od=new ts("auth","Firebase",Rd());/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const pi=new ro("@firebase/auth");function aw(r,...e){pi.logLevel<=K.WARN&&pi.warn(`Auth (${sn}): ${r}`,...e)}function Ks(r,...e){pi.logLevel<=K.ERROR&&pi.error(`Auth (${sn}): ${r}`,...e)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function it(r,...e){throw Jo(r,...e)}function mt(r,...e){return Jo(r,...e)}function Pd(r,e,t){const n=Object.assign(Object.assign({},iw()),{[e]:t});return new ts("auth","Firebase",n).create(e,{appName:r.name})}function kt(r){return Pd(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Jo(r,...e){if(typeof r!="string"){const t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return Od.create(r,...e)}function q(r,e,...t){if(!r)throw Jo(e,...t)}function Tt(r){const e="INTERNAL ASSERTION FAILED: "+r;throw Ks(e),new Error(e)}function Pt(r,e){r||Tt(e)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Wa(){var r;return typeof self<"u"&&((r=self.location)===null||r===void 0?void 0:r.href)||""}function ow(){return gl()==="http:"||gl()==="https:"}function gl(){var r;return typeof self<"u"&&((r=self.location)===null||r===void 0?void 0:r.protocol)||null}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function cw(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(ow()||gp()||"connection"in navigator)?navigator.onLine:!0}function uw(){if(typeof navigator>"u")return null;const r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class hs{constructor(e,t){this.shortDelay=e,this.longDelay=t,Pt(t>e,"Short delay should be less than long delay!"),this.isMobile=fp()||yp()}get(){return cw()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Yo(r,e){Pt(r.emulator,"Emulator should always be set here");const{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Ld{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Tt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Tt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Tt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const lw={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const hw=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],dw=new hs(3e4,6e4);function Mt(r,e){return r.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:r.tenantId}):e}async function Vt(r,e,t,n,s={}){return xd(r,s,async()=>{let i={},o={};n&&(e==="GET"?o=n:i={body:JSON.stringify(n)});const c=rs(Object.assign({key:r.config.apiKey},o)).slice(1),l=await r._getAdditionalHeaders();l["Content-Type"]="application/json",r.languageCode&&(l["X-Firebase-Locale"]=r.languageCode);const d=Object.assign({method:e,headers:l},i);return mp()||(d.referrerPolicy="no-referrer"),r.emulatorConfig&&nn(r.emulatorConfig.host)&&(d.credentials="include"),Ld.fetch()(await Md(r,r.config.apiHost,t,c),d)})}async function xd(r,e,t){r._canInitEmulator=!1;const n=Object.assign(Object.assign({},lw),e);try{const s=new pw(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw js(r,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const c=i.ok?o.errorMessage:o.error.message,[l,d]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw js(r,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw js(r,"email-already-in-use",o);if(l==="USER_DISABLED")throw js(r,"user-disabled",o);const p=n[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Pd(r,p,d);it(r,p)}}catch(s){if(s instanceof Lt)throw s;it(r,"network-request-failed",{message:String(s)})}}async function ds(r,e,t,n,s={}){const i=await Vt(r,e,t,n,s);return"mfaPendingCredential"in i&&it(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function Md(r,e,t,n){const s=`${e}${t}?${n}`,i=r,o=i.config.emulator?Yo(r.config,s):`${r.config.apiScheme}://${s}`;return hw.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function fw(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class pw{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(mt(this.auth,"network-request-failed")),dw.get())})}}function js(r,e,t){const n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);const s=mt(r,e,n);return s.customData._tokenResponse=t,s}function yl(r){return r!==void 0&&r.enterprise!==void 0}class mw{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return fw(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function gw(r,e){return Vt(r,"GET","/v2/recaptchaConfig",Mt(r,e))}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function yw(r,e){return Vt(r,"POST","/v1/accounts:delete",e)}async function mi(r,e){return Vt(r,"POST","/v1/accounts:lookup",e)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Bn(r){if(r)try{const e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function vw(r,e=!1){const t=he(r),n=await t.getIdToken(e),s=Xo(n);q(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:n,authTime:Bn(Sa(s.auth_time)),issuedAtTime:Bn(Sa(s.iat)),expirationTime:Bn(Sa(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Sa(r){return Number(r)*1e3}function Xo(r){const[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Ks("JWT malformed, contained fewer than 3 sections"),null;try{const s=Fl(t);return s?JSON.parse(s):(Ks("Failed to decode base64 JWT payload"),null)}catch(s){return Ks("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function vl(r){const e=Xo(r);return q(e,"internal-error"),q(typeof e.exp<"u","internal-error"),q(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function Xn(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw n instanceof Lt&&ww(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function ww({code:r}){return r==="auth/user-disabled"||r==="auth/user-token-expired"}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class bw{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const n=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Qa{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Bn(this.lastLoginAt),this.creationTime=Bn(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function gi(r){var e;const t=r.auth,n=await r.getIdToken(),s=await Xn(r,mi(t,{idToken:n}));q(s==null?void 0:s.users.length,t,"internal-error");const i=s.users[0];r._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Vd(i.providerUserInfo):[],c=_w(r.providerData,o),l=r.isAnonymous,d=!(r.email&&i.passwordHash)&&!(c!=null&&c.length),p=l?d:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new Qa(i.createdAt,i.lastLoginAt),isAnonymous:p};Object.assign(r,g)}async function Ew(r){const e=he(r);await gi(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function _w(r,e){return[...r.filter(t=>!e.some(n=>n.providerId===t.providerId)),...e]}function Vd(r){return r.map(e=>{var{providerId:t}=e,n=Qo(e,["providerId"]);return{providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}})}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function Iw(r,e){const t=await xd(r,{},async()=>{const n=rs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,o=await Md(r,s,"/v1/token",`key=${i}`),c=await r._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:c,body:n};return r.emulatorConfig&&nn(r.emulatorConfig.host)&&(l.credentials="include"),Ld.fetch()(o,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Tw(r,e){return Vt(r,"POST","/v2/accounts:revokeToken",Mt(r,e))}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Hr{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){q(e.idToken,"internal-error"),q(typeof e.idToken<"u","internal-error"),q(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):vl(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){q(e.length!==0,"internal-error");const t=vl(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(q(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:s,expiresIn:i}=await Iw(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){const{refreshToken:n,accessToken:s,expirationTime:i}=t,o=new Hr;return n&&(q(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),s&&(q(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(q(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Hr,this.toJSON())}_performRefresh(){return Tt("not implemented")}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Bt(r,e){q(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}class rt{constructor(e){var{uid:t,auth:n,stsTokenManager:s}=e,i=Qo(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new bw(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=n,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Qa(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await Xn(this,this.stsTokenManager.getToken(this.auth,e));return q(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return vw(this,e)}reload(){return Ew(this)}_assign(e){this!==e&&(q(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new rt(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){q(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await gi(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Xe(this.auth.app))return Promise.reject(kt(this.auth));const e=await this.getIdToken();return await Xn(this,yw(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var n,s,i,o,c,l,d,p;const g=(n=t.displayName)!==null&&n!==void 0?n:void 0,E=(s=t.email)!==null&&s!==void 0?s:void 0,S=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,A=(o=t.photoURL)!==null&&o!==void 0?o:void 0,R=(c=t.tenantId)!==null&&c!==void 0?c:void 0,N=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,B=(d=t.createdAt)!==null&&d!==void 0?d:void 0,z=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:Y,emailVerified:ae,isAnonymous:Re,providerData:ce,stsTokenManager:_}=t;q(Y&&_,e,"internal-error");const y=Hr.fromJSON(this.name,_);q(typeof Y=="string",e,"internal-error"),Bt(g,e.name),Bt(E,e.name),q(typeof ae=="boolean",e,"internal-error"),q(typeof Re=="boolean",e,"internal-error"),Bt(S,e.name),Bt(A,e.name),Bt(R,e.name),Bt(N,e.name),Bt(B,e.name),Bt(z,e.name);const b=new rt({uid:Y,auth:e,email:E,emailVerified:ae,displayName:g,isAnonymous:Re,photoURL:A,phoneNumber:S,tenantId:R,stsTokenManager:y,createdAt:B,lastLoginAt:z});return ce&&Array.isArray(ce)&&(b.providerData=ce.map(m=>Object.assign({},m))),N&&(b._redirectEventId=N),b}static async _fromIdTokenResponse(e,t,n=!1){const s=new Hr;s.updateFromServerResponse(t);const i=new rt({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await gi(i),i}static async _fromGetAccountInfoResponse(e,t,n){const s=t.users[0];q(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Vd(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new Hr;c.updateFromIdToken(n);const l=new rt({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Qa(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,d),l}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const wl=new Map;function St(r){Pt(r instanceof Function,"Expected a class definition");let e=wl.get(r);return e?(Pt(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,wl.set(r,e),e)}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Ud{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Ud.type="NONE";const bl=Ud;/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Ws(r,e,t){return`firebase:${r}:${e}:${t}`}class Gr{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;const{config:s,name:i}=this.auth;this.fullUserKey=Ws(this.userKey,s.apiKey,i),this.fullPersistenceKey=Ws("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await mi(this.auth,{idToken:e}).catch(()=>{});return t?rt._fromGetAccountInfoResponse(this.auth,t,e):null}return rt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,n="authUser"){if(!t.length)return new Gr(St(bl),e,n);const s=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||St(bl);const o=Ws(n,e.config.apiKey,e.name);let c=null;for(const d of t)try{const p=await d._get(o);if(p){let g;if(typeof p=="string"){const E=await mi(e,{idToken:p}).catch(()=>{});if(!E)break;g=await rt._fromGetAccountInfoResponse(e,E,p)}else g=rt._fromJSON(e,p);d!==i&&(c=g),i=d;break}}catch{}const l=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new Gr(i,e,n):(i=l[0],c&&await i._set(o,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new Gr(i,e,n))}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function El(r){const e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Bd(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Fd(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(zd(e))return"Blackberry";if(Hd(e))return"Webos";if(jd(e))return"Safari";if((e.includes("chrome/")||qd(e))&&!e.includes("edge/"))return"Chrome";if($d(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if((n==null?void 0:n.length)===2)return n[1]}return"Other"}function Fd(r=Fe()){return/firefox\//i.test(r)}function jd(r=Fe()){const e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function qd(r=Fe()){return/crios\//i.test(r)}function Bd(r=Fe()){return/iemobile/i.test(r)}function $d(r=Fe()){return/android/i.test(r)}function zd(r=Fe()){return/blackberry/i.test(r)}function Hd(r=Fe()){return/webos/i.test(r)}function Zo(r=Fe()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function Sw(r=Fe()){var e;return Zo(r)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Cw(){return vp()&&document.documentMode===10}function Gd(r=Fe()){return Zo(r)||$d(r)||Hd(r)||zd(r)||/windows phone/i.test(r)||Bd(r)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Kd(r,e=[]){let t;switch(r){case"Browser":t=El(Fe());break;case"Worker":t=`${El(Fe())}-${r}`;break;default:t=r}const n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${sn}/${n}`}/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class kw{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=i=>new Promise((o,c)=>{try{const l=e(i);o(l)}catch(l){c(l)}});n.onAbort=t,this.queue.push(n);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n==null?void 0:n.message})}}}/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function Aw(r,e={}){return Vt(r,"GET","/v2/passwordPolicy",Mt(r,e))}/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Dw=6;class Nw{constructor(e){var t,n,s,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:Dw,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(n=e.allowedNonAlphanumericCharacters)===null||n===void 0?void 0:n.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,n,s,i,o,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(n=l.meetsMaxPasswordLength)!==null&&n!==void 0?n:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Rw{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new _l(this),this.idTokenSubscription=new _l(this),this.beforeStateQueue=new kw(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Od,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=St(t)),this._initializationPromise=this.queue(async()=>{var n,s,i;if(!this._deleted&&(this.persistenceManager=await Gr.create(this,e),(n=this._resolvePersistenceManagerAvailable)===null||n===void 0||n.call(this),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await mi(this,{idToken:e}),n=await rt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Xe(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let s=n,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===c)&&l!=null&&l.user&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return q(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await gi(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=uw()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Xe(this.app))return Promise.reject(kt(this));const t=e?he(e):null;return t&&q(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&q(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Xe(this.app)?Promise.reject(kt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Xe(this.app)?Promise.reject(kt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(St(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Aw(this),t=new Nw(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ts("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await Tw(this,n)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&St(e)||this._popupRedirectResolver;q(t,this,"argument-error"),this.redirectPersistenceManager=await Gr.create(this,[St(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,n;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const n=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==n&&(this.lastNotifiedUid=n,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(q(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,n,s);return()=>{o=!0,l()}}else{const l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return q(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Kd(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const n=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());n&&(t["X-Firebase-Client"]=n);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;if(Xe(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&aw(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function mr(r){return he(r)}class _l{constructor(e){this.auth=e,this.observer=null,this.addObserver=Cp(t=>this.observer=t)}get next(){return q(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/let $i={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Ow(r){$i=r}function Wd(r){return $i.loadJS(r)}function Pw(){return $i.recaptchaEnterpriseScript}function Lw(){return $i.gapiScript}function xw(r){return`__${r}${Math.floor(Math.random()*1e6)}`}class Mw{constructor(){this.enterprise=new Vw}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Vw{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const Uw="recaptcha-enterprise",Qd="NO_RECAPTCHA";class Fw{constructor(e){this.type=Uw,this.auth=mr(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{gw(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const d=new mw(l);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(l=>{c(l)})})}function s(i,o,c){const l=window.grecaptcha;yl(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(Qd)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Mw().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{n(this.auth).then(c=>{if(!t&&yl(window.grecaptcha))s(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=Pw();l.length!==0&&(l+=c),Wd(l).then(()=>{s(c,i,o)}).catch(d=>{o(d)})}}).catch(c=>{o(c)})})}}async function Il(r,e,t,n=!1,s=!1){const i=new Fw(r);let o;if(s)o=Qd;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}const c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){const l=c.phoneEnrollmentInfo.phoneNumber,d=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){const l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return n?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function yi(r,e,t,n,s){var i;if(!((i=r._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await Il(r,e,t,t==="getOobCode");return n(r,o)}else return n(r,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const c=await Il(r,e,t,t==="getOobCode");return n(r,c)}else return Promise.reject(o)})}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function jw(r,e){const t=so(r,"auth");if(t.isInitialized()){const n=t.getImmediate(),s=t.getOptions();if(_r(s,e??{}))return n;it(n,"already-initialized")}return t.initialize({options:e})}function qw(r,e){const t=(e==null?void 0:e.persistence)||[],n=(Array.isArray(t)?t:[t]).map(St);e!=null&&e.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e==null?void 0:e.popupRedirectResolver)}function Bw(r,e,t){const n=mr(r);q(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");const s=!1,i=Jd(e),{host:o,port:c}=$w(e),l=c===null?"":`:${c}`,d={url:`${i}//${o}${l}/`},p=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){q(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),q(_r(d,n.config.emulator)&&_r(p,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=d,n.emulatorConfig=p,n.settings.appVerificationDisabledForTesting=!0,nn(o)?($l(`${i}//${o}${l}`),zl("Auth",!0)):zw()}function Jd(r){const e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function $w(r){const e=Jd(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};const n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){const i=s[1];return{host:i,port:Tl(n.substr(i.length+1))}}else{const[i,o]=n.split(":");return{host:i,port:Tl(o)}}}function Tl(r){if(!r)return null;const e=Number(r);return isNaN(e)?null:e}function zw(){function r(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class ec{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Tt("not implemented")}_getIdTokenResponse(e){return Tt("not implemented")}_linkToIdToken(e,t){return Tt("not implemented")}_getReauthenticationResolver(e){return Tt("not implemented")}}async function Hw(r,e){return Vt(r,"POST","/v1/accounts:signUp",e)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function Gw(r,e){return ds(r,"POST","/v1/accounts:signInWithPassword",Mt(r,e))}async function Kw(r,e){return Vt(r,"POST","/v1/accounts:sendOobCode",Mt(r,e))}async function Ww(r,e){return Kw(r,e)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function Qw(r,e){return ds(r,"POST","/v1/accounts:signInWithEmailLink",Mt(r,e))}async function Jw(r,e){return ds(r,"POST","/v1/accounts:signInWithEmailLink",Mt(r,e))}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Zn extends ec{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new Zn(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new Zn(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&t!=null&&t.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return yi(e,t,"signInWithPassword",Gw);case"emailLink":return Qw(e,{email:this._email,oobCode:this._password});default:it(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return yi(e,n,"signUpPassword",Hw);case"emailLink":return Jw(e,{idToken:t,email:this._email,oobCode:this._password});default:it(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function Kr(r,e){return ds(r,"POST","/v1/accounts:signInWithIdp",Mt(r,e))}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Yw="http://localhost";class Cr extends ec{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Cr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):it("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s}=t,i=Qo(t,["providerId","signInMethod"]);if(!n||!s)return null;const o=new Cr(n,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return Kr(e,t)}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,Kr(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Kr(e,t)}buildRequest(){const e={requestUri:Yw,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=rs(t)}return e}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Xw(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Zw(r){const e=Nn(Rn(r)).link,t=e?Nn(Rn(e)).deep_link_id:null,n=Nn(Rn(r)).deep_link_id;return(n?Nn(Rn(n)).link:null)||n||t||e||r}class tc{constructor(e){var t,n,s,i,o,c;const l=Nn(Rn(e)),d=(t=l.apiKey)!==null&&t!==void 0?t:null,p=(n=l.oobCode)!==null&&n!==void 0?n:null,g=Xw((s=l.mode)!==null&&s!==void 0?s:null);q(d&&p&&g,"argument-error"),this.apiKey=d,this.operation=g,this.code=p,this.continueUrl=(i=l.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=l.lang)!==null&&o!==void 0?o:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){const t=Zw(e);try{return new tc(t)}catch{return null}}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class fn{constructor(){this.providerId=fn.PROVIDER_ID}static credential(e,t){return Zn._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const n=tc.parseLink(t);return q(n,"argument-error"),Zn._fromEmailAndCode(e,n.code,n.tenantId)}}fn.PROVIDER_ID="password";fn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";fn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Yd{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class fs extends Yd{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Ht extends fs{constructor(){super("facebook.com")}static credential(e){return Cr._fromParams({providerId:Ht.PROVIDER_ID,signInMethod:Ht.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ht.credentialFromTaggedObject(e)}static credentialFromError(e){return Ht.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ht.credential(e.oauthAccessToken)}catch{return null}}}Ht.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ht.PROVIDER_ID="facebook.com";/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Gt extends fs{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Cr._fromParams({providerId:Gt.PROVIDER_ID,signInMethod:Gt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Gt.credentialFromTaggedObject(e)}static credentialFromError(e){return Gt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return Gt.credential(t,n)}catch{return null}}}Gt.GOOGLE_SIGN_IN_METHOD="google.com";Gt.PROVIDER_ID="google.com";/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Kt extends fs{constructor(){super("github.com")}static credential(e){return Cr._fromParams({providerId:Kt.PROVIDER_ID,signInMethod:Kt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Kt.credentialFromTaggedObject(e)}static credentialFromError(e){return Kt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Kt.credential(e.oauthAccessToken)}catch{return null}}}Kt.GITHUB_SIGN_IN_METHOD="github.com";Kt.PROVIDER_ID="github.com";/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class Wt extends fs{constructor(){super("twitter.com")}static credential(e,t){return Cr._fromParams({providerId:Wt.PROVIDER_ID,signInMethod:Wt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Wt.credentialFromTaggedObject(e)}static credentialFromError(e){return Wt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return Wt.credential(t,n)}catch{return null}}}Wt.TWITTER_SIGN_IN_METHOD="twitter.com";Wt.PROVIDER_ID="twitter.com";/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function eb(r,e){return ds(r,"POST","/v1/accounts:signUp",Mt(r,e))}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class kr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){const i=await rt._fromIdTokenResponse(e,n,s),o=Sl(n);return new kr({user:i,providerId:o,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const s=Sl(n);return new kr({user:e,providerId:s,_tokenResponse:n,operationType:t})}}function Sl(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class vi extends Lt{constructor(e,t,n,s){var i;super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,vi.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new vi(e,t,n,s)}}function Xd(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?vi._fromErrorAndOperation(r,s,e,n):s})}async function tb(r,e,t=!1){const n=await Xn(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return kr._forOperation(r,"link",n)}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function rb(r,e,t=!1){const{auth:n}=r;if(Xe(n.app))return Promise.reject(kt(n));const s="reauthenticate";try{const i=await Xn(r,Xd(n,s,e,r),t);q(i.idToken,n,"internal-error");const o=Xo(i.idToken);q(o,n,"internal-error");const{sub:c}=o;return q(r.uid===c,n,"user-mismatch"),kr._forOperation(r,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&it(n,"user-mismatch"),i}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function Zd(r,e,t=!1){if(Xe(r.app))return Promise.reject(kt(r));const n="signIn",s=await Xd(r,n,e),i=await kr._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}async function nb(r,e){return Zd(mr(r),e)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function ef(r){const e=mr(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function sb(r,e,t){const n=mr(r);await yi(n,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",Ww)}async function ib(r,e,t){if(Xe(r.app))return Promise.reject(kt(r));const n=mr(r),s=await yi(n,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",eb).catch(o=>{throw o.code==="auth/password-does-not-meet-requirements"&&ef(r),o}),i=await kr._fromIdTokenResponse(n,"signIn",s);return await n._updateCurrentUser(i.user),i}function ab(r,e,t){return Xe(r.app)?Promise.reject(kt(r)):nb(he(r),fn.credential(e,t)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&ef(r),n})}function ob(r,e,t,n){return he(r).onIdTokenChanged(e,t,n)}function cb(r,e,t){return he(r).beforeAuthStateChanged(e,t)}function ub(r,e,t,n){return he(r).onAuthStateChanged(e,t,n)}function lb(r){return he(r).signOut()}const wi="__sak";/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class tf{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(wi,"1"),this.storage.removeItem(wi),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const hb=1e3,db=10;class rf extends tf{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Gd(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,l)=>{this.notifyListeners(o,l)});return}const n=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(n);!t&&this.localCache[n]===o||this.notifyListeners(n,o)},i=this.storage.getItem(n);Cw()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,db):s()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},hb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}rf.type="LOCAL";const fb=rf;/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class nf extends tf{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}nf.type="SESSION";const sf=nf;/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function pb(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class zi{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const n=new zi(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});const c=Array.from(o).map(async d=>d(t.origin,i)),l=await pb(c);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}zi.receivers=[];/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function rc(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class mb{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,l)=>{const d=rc("",20);s.port1.start();const p=setTimeout(()=>{l(new Error("unsupported_event"))},n);o={messageChannel:s,onMessage(g){const E=g;if(E.data.eventId===d)switch(E.data.status){case"ack":clearTimeout(p),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(E.data.response);break;default:clearTimeout(p),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function gt(){return window}function gb(r){gt().location.href=r}/**
* @license
* Copyright 2020 Google LLC.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function af(){return typeof gt().WorkerGlobalScope<"u"&&typeof gt().importScripts=="function"}async function yb(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function vb(){var r;return((r=navigator==null?void 0:navigator.serviceWorker)===null||r===void 0?void 0:r.controller)||null}function wb(){return af()?self:null}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const of="firebaseLocalStorageDb",bb=1,bi="firebaseLocalStorage",cf="fbase_key";class ps{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Hi(r,e){return r.transaction([bi],e?"readwrite":"readonly").objectStore(bi)}function Eb(){const r=indexedDB.deleteDatabase(of);return new ps(r).toPromise()}function Ja(){const r=indexedDB.open(of,bb);return new Promise((e,t)=>{r.addEventListener("error",()=>{t(r.error)}),r.addEventListener("upgradeneeded",()=>{const n=r.result;try{n.createObjectStore(bi,{keyPath:cf})}catch(s){t(s)}}),r.addEventListener("success",async()=>{const n=r.result;n.objectStoreNames.contains(bi)?e(n):(n.close(),await Eb(),e(await Ja()))})})}async function Cl(r,e,t){const n=Hi(r,!0).put({[cf]:e,value:t});return new ps(n).toPromise()}async function _b(r,e){const t=Hi(r,!1).get(e),n=await new ps(t).toPromise();return n===void 0?null:n.value}function kl(r,e){const t=Hi(r,!0).delete(e);return new ps(t).toPromise()}const Ib=800,Tb=3;class uf{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ja(),this.db)}async _withRetries(e){let t=0;for(;;)try{const n=await this._openDb();return await e(n)}catch(n){if(t++>Tb)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return af()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=zi._getInstance(wb()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await yb(),!this.activeServiceWorker)return;this.sender=new mb(this.activeServiceWorker);const n=await this.sender._send("ping",{},800);n&&!((e=n[0])===null||e===void 0)&&e.fulfilled&&!((t=n[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||vb()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ja();return await Cl(e,wi,"1"),await kl(e,wi),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>Cl(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(n=>_b(n,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>kl(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=Hi(s,!1).getAll();return new ps(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],n=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)n.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!n.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const s of Array.from(n))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Ib)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}uf.type="LOCAL";const Sb=uf;new hs(3e4,6e4);/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function Cb(r,e){return e?St(e):(q(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class nc extends ec{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Kr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Kr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Kr(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function kb(r){return Zd(r.auth,new nc(r),r.bypassAuthState)}function Ab(r){const{auth:e,user:t}=r;return q(t,e,"internal-error"),rb(t,new nc(r),r.bypassAuthState)}async function Db(r){const{auth:e,user:t}=r;return q(t,e,"internal-error"),tb(t,new nc(r),r.bypassAuthState)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class lf{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return kb;case"linkViaPopup":case"linkViaRedirect":return Db;case"reauthViaPopup":case"reauthViaRedirect":return Ab;default:it(this.auth,"internal-error")}}resolve(e){Pt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Pt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Nb=new hs(2e3,1e4);class jr extends lf{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,jr.currentPopupAction&&jr.currentPopupAction.cancel(),jr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return q(e,this.auth,"internal-error"),e}async onExecution(){Pt(this.filter.length===1,"Popup operations only handle one event");const e=rc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(mt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(mt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,jr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,n;if(!((n=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||n===void 0)&&n.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(mt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Nb.get())};e()}}jr.currentPopupAction=null;/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Rb="pendingRedirect",Qs=new Map;class Ob extends lf{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=Qs.get(this.auth._key());if(!e){try{const t=await Pb(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(t)}catch(t){e=()=>Promise.reject(t)}Qs.set(this.auth._key(),e)}return this.bypassAuthState||Qs.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Pb(r,e){const t=Mb(e),n=xb(r);if(!await n._isAvailable())return!1;const s=await n._get(t)==="true";return await n._remove(t),s}function Lb(r,e){Qs.set(r._key(),e)}function xb(r){return St(r._redirectPersistence)}function Mb(r){return Ws(Rb,r.config.apiKey,r.name)}async function Vb(r,e,t=!1){if(Xe(r.app))return Promise.reject(kt(r));const n=mr(r),s=Cb(n,e),i=await new Ob(n,s,t).execute();return i&&!t&&(delete i.user._redirectEventId,await n._persistUserIfCurrent(i.user),await n._setRedirectUser(null,e)),i}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Ub=600*1e3;class Fb{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!jb(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var n;if(e.error&&!hf(e)){const s=((n=e.error.code)===null||n===void 0?void 0:n.split("auth/")[1])||"internal-error";t.onError(mt(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Ub&&this.cachedEventUids.clear(),this.cachedEventUids.has(Al(e))}saveEventToCache(e){this.cachedEventUids.add(Al(e)),this.lastProcessedEventTime=Date.now()}}function Al(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function hf({type:r,error:e}){return r==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function jb(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return hf(r);default:return!1}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/async function qb(r,e={}){return Vt(r,"GET","/v1/projects",e)}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Bb=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,$b=/^https?/;async function zb(r){if(r.config.emulator)return;const{authorizedDomains:e}=await qb(r);for(const t of e)try{if(Hb(t))return}catch{}it(r,"unauthorized-domain")}function Hb(r){const e=Wa(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){const i=new URL(r);return i.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&i.hostname===n}if(!$b.test(t))return!1;if(Bb.test(r))return n===r;const s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
* @license
* Copyright 2020 Google LLC.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Gb=new hs(3e4,6e4);function Dl(){const r=gt().___jsl;if(r!=null&&r.H){for(const e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function Kb(r){return new Promise((e,t)=>{var n,s,i;function o(){Dl(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Dl(),t(mt(r,"network-request-failed"))},timeout:Gb.get()})}if(!((s=(n=gt().gapi)===null||n===void 0?void 0:n.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=gt().gapi)===null||i===void 0)&&i.load)o();else{const c=xw("iframefcb");return gt()[c]=()=>{gapi.load?o():t(mt(r,"network-request-failed"))},Wd(`${Lw()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw Js=null,e})}let Js=null;function Wb(r){return Js=Js||Kb(r),Js}/**
* @license
* Copyright 2020 Google LLC.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Qb=new hs(5e3,15e3),Jb="__/auth/iframe",Yb="emulator/auth/iframe",Xb={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Zb=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function eE(r){const e=r.config;q(e.authDomain,r,"auth-domain-config-required");const t=e.emulator?Yo(e,Yb):`https://${r.config.authDomain}/${Jb}`,n={apiKey:e.apiKey,appName:r.name,v:sn},s=Zb.get(r.config.apiHost);s&&(n.eid=s);const i=r._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${rs(n).slice(1)}`}async function tE(r){const e=await Wb(r),t=gt().gapi;return q(t,r,"internal-error"),e.open({where:document.body,url:eE(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Xb,dontclear:!0},n=>new Promise(async(s,i)=>{await n.restyle({setHideOnLeave:!1});const o=mt(r,"network-request-failed"),c=gt().setTimeout(()=>{i(o)},Qb.get());function l(){gt().clearTimeout(c),s(n)}n.ping(l).then(l,()=>{i(o)})}))}/**
* @license
* Copyright 2020 Google LLC.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const rE={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},nE=500,sE=600,iE="_blank",aE="http://localhost";class Nl{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function oE(r,e,t,n=nE,s=sE){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-n)/2,0).toString();let c="";const l=Object.assign(Object.assign({},rE),{width:n.toString(),height:s.toString(),top:i,left:o}),d=Fe().toLowerCase();t&&(c=qd(d)?iE:t),Fd(d)&&(e=e||aE,l.scrollbars="yes");const p=Object.entries(l).reduce((E,[S,A])=>`${E}${S}=${A},`,"");if(Sw(d)&&c!=="_self")return cE(e||"",c),new Nl(null);const g=window.open(e||"",c,p);q(g,r,"popup-blocked");try{g.focus()}catch{}return new Nl(g)}function cE(r,e){const t=document.createElement("a");t.href=r,t.target=e;const n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const uE="__/auth/handler",lE="emulator/auth/handler",hE=encodeURIComponent("fac");async function Rl(r,e,t,n,s,i){q(r.config.authDomain,r,"auth-domain-config-required"),q(r.config.apiKey,r,"invalid-api-key");const o={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:sn,eventId:s};if(e instanceof Yd){e.setDefaultLanguage(r.languageCode),o.providerId=e.providerId||"",Sp(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,g]of Object.entries({}))o[p]=g}if(e instanceof fs){const p=e.getScopes().filter(g=>g!=="");p.length>0&&(o.scopes=p.join(","))}r.tenantId&&(o.tid=r.tenantId);const c=o;for(const p of Object.keys(c))c[p]===void 0&&delete c[p];const l=await r._getAppCheckToken(),d=l?`#${hE}=${encodeURIComponent(l)}`:"";return`${dE(r)}?${rs(c).slice(1)}${d}`}function dE({config:r}){return r.emulator?Yo(r,lE):`https://${r.authDomain}/${uE}`}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const Ca="webStorageSupport";class fE{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=sf,this._completeRedirectFn=Vb,this._overrideRedirectResult=Lb}async _openPopup(e,t,n,s){var i;Pt((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await Rl(e,t,n,Wa(),s);return oE(e,o,rc())}async _openRedirect(e,t,n,s){await this._originValidation(e);const i=await Rl(e,t,n,Wa(),s);return gb(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(Pt(i,"If manager is not set, promise should be"),i)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){const t=await tE(e),n=new Fb(e);return t.register("authEvent",s=>(q(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Ca,{type:Ca},n=>{var s;const i=(s=n==null?void 0:n[0])===null||s===void 0?void 0:s[Ca];i!==void 0&&t(!!i),it(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=zb(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Gd()||jd()||Zo()}}const pE=fE;var Ol="@firebase/auth",Pl="1.10.8";/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/class mE{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(n=>{e((n==null?void 0:n.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){q(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/function gE(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function yE(r){Qr(new Ir("auth",(e,{options:t})=>{const n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=n.options;q(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});const l={apiKey:o,authDomain:c,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Kd(r)},d=new Rw(n,s,i,l);return qw(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Qr(new Ir("auth-internal",e=>{const t=mr(e.getProvider("auth").getImmediate());return(n=>new mE(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),er(Ol,Pl,gE(r)),er(Ol,Pl,"esm2017")}/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/const vE=300,wE=Bl("authIdTokenMaxAge")||vE;let Ll=null;const bE=r=>async e=>{const t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>wE)return;const s=t==null?void 0:t.token;Ll!==s&&(Ll=s,await fetch(r,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function EE(r=Wl()){const e=so(r,"auth");if(e.isInitialized())return e.getImmediate();const t=jw(r,{popupRedirectResolver:pE,persistence:[Sb,fb,sf]}),n=Bl("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(n,location.origin);if(location.origin===i.origin){const o=bE(i.toString());cb(t,o,()=>o(t.currentUser)),ob(t,c=>o(c))}}const s=jl("auth");return s&&Bw(t,`http://${s}`),t}function _E(){var r,e;return(e=(r=document.getElementsByTagName("head"))===null||r===void 0?void 0:r[0])!==null&&e!==void 0?e:document}Ow({loadJS(r){return new Promise((e,t)=>{const n=document.createElement("script");n.setAttribute("src",r),n.onload=e,n.onerror=s=>{const i=mt("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",_E().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});yE("Browser");const IE={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_FIREBASE_API_KEY:"AIzaSyDWQ_ZkXYywvawF5g82-khqu9kA_y_aKhg",VITE_FIREBASE_APP_ID:"1:594855740151:web:c25074439bfc12cf8b89f2",VITE_FIREBASE_AUTH_DOMAIN:"garagem-57fb0.firebaseapp.com",VITE_FIREBASE_MESSAGING_SENDER_ID:"594855740151",VITE_FIREBASE_PROJECT_ID:"garagem-57fb0",VITE_FIREBASE_STORAGE_BUCKET:"garagem-57fb0.firebasestorage.app",VITE_ORG_ID:"garagem"},Qt=IE,TE=Qt.VITE_FIREBASE_PROJECT_ID,Ei=Kl({projectId:TE,apiKey:Qt.VITE_FIREBASE_API_KEY,appId:Qt.VITE_FIREBASE_APP_ID,authDomain:Qt.VITE_FIREBASE_AUTH_DOMAIN,storageBucket:Qt.VITE_FIREBASE_STORAGE_BUCKET,messagingSenderId:Qt.VITE_FIREBASE_MESSAGING_SENDER_ID}),ut=Ei?EE(Ei):null,at=Ei?Lv(Ei):null,Ys=Qt.VITE_ORG_ID,SE=(r,e)=>ab(ut,r,e),CE=(r,e)=>ib(ut,r,e),kE=r=>sb(ut,r),Ya=()=>lb(ut);let pe="",sc="";const bt=r=>Pv(at,"organizations",Ys,r),se=(r,e)=>Ot(bt(r),e);function AE(r){if(!ut){r("login");return}ub(ut,async e=>{var t;if(pe="",sc=(e==null?void 0:e.email)||"",!e){r("login");return}try{const n=(await Dd(se("members",e.uid))).data();if(((t=ut==null?void 0:ut.currentUser)==null?void 0:t.uid)!==e.uid)return;n!=null&&n.active?(pe=n.role,r("ok")):r("denied")}catch{r("denied")}})}async function Ct(r,e=[]){const t=[];let n;do{const s=pe==="mecanico"&&r==="orders"?[zt("executor","==",sc)]:[],i=await Kv(qv(bt(r),...e,...s,...n?[$v(n)]:[],Bv(200)));t.push(...i.docs.map(o=>({...o.data(),id:o.id}))),n=i.size===200?i.docs.at(-1):void 0}while(n);return t}const Qe=()=>({updatedBy:ut.currentUser.uid,updatedAt:Nd()}),Je=()=>({...Qe(),createdBy:ut.currentUser.uid,createdAt:Nd()});async function df(r,e){const t=r==="assets"?e.plate:r==="parts"?e.sku:null,n=t?se(r,t):Ot(bt(r));t?await xt(at,async s=>{if((await s.get(n)).exists())throw Error("Identificador já cadastrado.");s.set(n,{...e,...Je()})}):await Wv(n,{...e,...Je()})}async function Xs(r,e,t){await Qv(se(r,e),{...t,...Qe()})}async function DE(r,e,t,n,s=""){if(!navigator.onLine)throw Error("É necessária conexão para movimentar o estoque.");const i=Ot(bt("movements"));await xt(at,async o=>{const c=se(r==="entrada"?"purchases":"lots",e),l=(await o.get(c)).data();if(!l||!Number.isSafeInteger(t)||t<=0)throw Error("Quantidade inválida.");let d=e,p=l.purchaseId;if(r==="entrada"){if(l.received+t>l.qty)throw Error("Quantidade superior ao saldo do pedido.");d=i.id,p=e,o.set(se("lots",d),{purchaseId:p,partId:l.partId,received:t,balance:t,unitCost:l.unitCost,lastMove:i.id,date:n,...Je()}),o.update(c,{received:l.received+t,lastMove:i.id,...Qe()})}else{const g=se("orders",s),E=(await o.get(g)).data();if(!E||!pt(E.status)||t>l.balance-(l.reserved||0))throw Error("Confira a OS e o saldo atual do lote.");o.update(c,{balance:l.balance-t,lastMove:i.id,...Qe()}),o.update(g,{materials:E.materials+t*l.unitCost,lastMove:i.id,...Qe()})}o.set(i,{kind:r,lotId:d,purchaseId:p,orderId:s,qty:t,date:n,...Je()})})}async function NE(r,e,t,n){await xt(at,async s=>{const i=se("orders",r),o=(await s.get(i)).data();if(!o||!pt(o.status)||e<o.date)throw Error("Confira a situação da OS e a data da conclusão.");if(t){const c=se("plans",t),l=(await s.get(c)).data();if(!l||l.assetId!==o.assetId||l.type!==o.type||l.date>e||n<l.km||l.intervalKm&&n<0)throw Error("Confira o plano, a data e o odômetro de conclusão.");s.update(c,{date:e,km:n,lastOrderId:r,...Qe()})}s.update(i,{status:"concluida",completedDate:e,...t?{planId:t}:{},...Qe()})})}async function RE(r,e){const t=Ot(bt("externalItems")),n=se("orders",r);await xt(at,async s=>{const i=(await s.get(n)).data();if(!i||!pt(i.status))throw Error("A OS precisa estar aberta.");s.set(t,{...e,orderId:r,...Je()}),s.update(n,{directCost:(i.directCost||0)+e.qty*e.unitCost,lastExternalId:t.id,...Qe()})})}async function OE(r){await xt(at,async e=>{const t=r.map(n=>se("assets",n.plate));if((await Promise.all(t.map(n=>e.get(n)))).some(n=>n.exists()))throw Error("Há placas já cadastradas. Nenhum ativo foi importado.");t.forEach((n,s)=>e.set(n,{...r[s],...Je()}))})}async function PE(r){const e=tw(at),t=Ot(bt("purchases")).id;for(const n of r)e.set(Ot(bt("purchases")),{...n,orderRef:t,received:0,lastMove:"",...Je()});await e.commit()}async function LE(r,e,t){if(r==="orders"){const n=await Promise.all([Ct(r,[zt("status","in",["aberta","agendada","em_execucao"])]),Ct(r,[zt("completedDate",">=",e),zt("completedDate","<=",t)])]);return[...new Map(n.flat().map(s=>[s.id,s])).values()]}return r==="movements"||r==="payments"||r==="refunds"?Ct(r,[zt("date",">=",e),zt("date","<=",t)]):Ct(r)}const xE=r=>Ct("externalItems",[zt("orderId","==",r)]);async function ME(){const r=await Dd(se("settings","alerts"));return r.exists()?[{...r.data(),id:r.id}]:[]}const VE=r=>Ct("reservations",[zt("orderId","==",r)]);async function UE(r,e,t,n){const s=n.trim();if(!navigator.onLine)throw Error("É necessária conexão para registrar a devolução.");if(!Number.isSafeInteger(e)||e<=0)throw Error("Informe uma quantidade inteira positiva.");if(!s||s.length>500)throw Error("Informe um motivo com até 500 caracteres.");const i=Ot(bt("movements")),o=se("movements",r);await xt(at,async c=>{const l=(await c.get(o)).data();if(!l||!["entrada","consumo"].includes(l.kind))throw Error("Selecione uma entrada ou uma instalação.");const d=(l.reversed??0)+e;if(d>l.qty)throw Error("A quantidade supera o saldo a devolver desse movimento.");if(t<l.date)throw Error("A devolução deve ocorrer a partir da data do movimento original.");const p=l.kind==="entrada",g=se("lots",l.lotId),E=p?se("purchases",l.purchaseId):se("orders",l.orderId),[S,A]=await Promise.all([c.get(g),c.get(E)]),R=S.data(),N=A.data();if(!R||!N)throw Error("O lote ou o registro de origem está indisponível.");const B={lastMove:i.id,...Qe()};if(p){if(e>R.balance||e>N.received)throw Error("A quantidade supera o saldo disponível para o fornecedor.");c.update(E,{received:N.received-e,...B})}else{if(!["aberta","agendada","em_execucao"].includes(N.status))throw Error("A devolução de uma instalação exige uma OS ativa.");c.update(E,{materials:N.materials-e*R.unitCost,...B})}c.update(g,{balance:R.balance+(p?-e:e),...B}),c.update(o,{reversed:d,lastReversal:i.id,...Qe()}),c.set(i,{kind:p?"devolucao_fornecedor":"devolucao_estoque",lotId:l.lotId,purchaseId:l.purchaseId,orderId:l.orderId,sourceId:r,date:t,qty:e,reason:s,...Je()})})}const ff="plate;type;model;fleet;km;date;status";function FE(r){const e=r.replace(/^\uFEFF/,"").trim().split(/\r?\n/);if(e.shift()!==ff)throw Error("Use o cabeçalho do modelo, mantendo a ordem das colunas.");if(!e.length||e.length>50)throw Error("Importe de 1 a 50 ativos por arquivo.");const t=new Set;return e.map((n,s)=>{const i=n.split(";").map(R=>R.trim()),[o,c,l,d,p,g,E]=i,S=o.toUpperCase().replace("-",""),A=p===""?-1:Number(p);if(i.length!==7||!/^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(S)||t.has(S)||!["caminhao","carreta"].includes(c)||!l||!Number.isSafeInteger(A)||A<-1||!/^\d{4}-\d{2}-\d{2}$/.test(g)||!Number.isFinite(Date.parse(g))||new Date(g).toISOString().slice(0,10)!==g||!["ativo","em_manutencao","inativo","vendido"].includes(E))throw Error("Linha "+(s+2)+" inválida ou placa duplicada.");return t.add(S),{plate:S,type:c,model:l,fleet:d,km:A,date:g,status:E}})}async function xn(r,e,t){const n=(await r.get(se(e,t))).data();if(!n)throw Error("Registro de origem indisponível.");return n}function Gi(r,e,t,n,s,i,o){const c=r==="consumo",l=Ot(bt(c?"movements":"inventoryControls"));if(!Number.isSafeInteger(s)||s<=0)throw Error("Informe uma quantidade inteira positiva.");return xt(at,async d=>{let p=e,g=t,E=n;if(E){const z=await xn(d,"reservations",E);if(p=z.lotId,g=z.orderId,s>z.remaining)throw Error("Quantidade superior à reserva.")}const S=await xn(d,"lots",p),A=g?await xn(d,"orders",g):void 0,R=S.balance-(S.reserved||0),N=Qe();if(["reserva","ajuste_saida"].includes(r)&&s>R)throw Error("Saldo livre insuficiente.");if(r==="reserva")E=l.id,d.set(se("reservations",E),{lotId:p,orderId:g,qty:s,remaining:s,date:i,lastControl:l.id,...Je()});else if(E){const z=await xn(d,"reservations",E);d.update(se("reservations",E),{remaining:z.remaining-s,lastControl:l.id,...N})}if(c){d.update(se("lots",p),{balance:S.balance-s,reserved:S.reserved-s,lastMove:l.id,...N}),d.update(se("orders",g),{reservedUnits:A.reservedUnits-s,materials:A.materials+S.unitCost*s,lastMove:l.id,...N}),d.set(l,{kind:r,lotId:p,orderId:g,purchaseId:S.purchaseId,reservationId:E,qty:s,date:i,...Je()});return}const B=["reserva","ajuste_entrada"].includes(r)?s:-s;A?(d.update(se("orders",g),{reservedUnits:(A.reservedUnits||0)+B,lastReservation:l.id,...N}),d.update(se("lots",p),{reserved:(S.reserved||0)+B,lastControl:l.id,...N})):d.update(se("lots",p),{balance:S.balance+B,adjustment:(S.adjustment||0)+B,lastControl:l.id,...N}),d.set(l,{kind:r,lotId:p,orderId:g,reservationId:E,qty:s,date:i,reason:o,...Je()})})}const jE=(r,e,t,n,s)=>Gi("reserva",r,e,"",t,n,s),qE=(r,e,t,n)=>Gi("liberacao","","",r,e,t,n),BE=(r,e,t)=>Gi("consumo","","",r,e,t,""),$E=(r,e,t,n)=>Gi(e>0?"ajuste_entrada":"ajuste_saida",r,"","",Math.abs(e),t,n),zE=(r,e,t,n)=>df("warrantyClaims",{warrantyId:r,date:e,reason:t,originKind:n,status:"aberta",closedDate:"",resolution:""}),HE=(r,e,t)=>Xs("warrantyClaims",r,{status:"encerrada",closedDate:e,resolution:t});function GE(r,e,t){const n=se("settings","alerts");return xt(at,async s=>{const i=(await s.get(n)).exists(),o={nearDays:r,midDays:e,urgentDays:t};i?s.update(n,{...o,...Qe()}):s.set(n,{...o,...Je()})})}function KE(r,e,t,n){const s=Ot(bt("refunds"));return xt(at,async i=>{const o=await xn(i,"payments",r),c=(o.refunded||0)+e;if(c>o.amount)throw Error("Reembolso superior ao valor pago.");i.update(se("payments",r),{refunded:c,lastRefund:s.id,...Qe()}),i.set(s,{paymentId:r,amount:e,date:t,reason:n,...Je()})})}const yt={assets:[["plate","Placa","plate"],["fleet","Número de frota","text"],["type","Tipo","select","caminhao|carreta"],["model","Marca e modelo","text"],["status","Situação","select","ativo|em_manutencao|inativo|vendido"],["km","Odômetro (km)","km"],["date","Data de referência","date"],["year","Ano (0 se desconhecido)","number"],["chassis","Chassi","optional"],["entryDate","Data de entrada","optionalDate"],["notes","Observações","optional"]],parts:[["sku","SKU","sku"],["name","Nome da peça","text"],["unit","Unidade","select","un|jogo|litro|metro|kg"],["minimum","Estoque mínimo","number"],["brand","Marca de referência","text"],["category","Categoria","optional"],["manufacturerCode","Código de fabricante","optional"],["compatibility","Compatibilidade","optional"],["description","Descrição","optional"]],suppliers:[["name","Razão social / nome","text"],["contact","Contato","optional"],["taxId","CPF / CNPJ","optional"],["city","Cidade / UF","optional"],["address","Endereço","optional"],["categories","Categoria","select","ambos|pecas|servicos"],["notes","Observações","optional"]],purchases:[["supplierId","Fornecedor","ref","suppliers"],["partId","Peça","ref","parts"],["brand","Marca comprada","text"],["qty","Quantidade pedida","positive"],["unitCost","Custo unitário (R$)","money"],["date","Data da compra","date"],["invoice","Referência fiscal","optional"],["warranty","Garantia até","optionalDate"]],orders:[["assetId","Ativo","ref","assets"],["type","Tipo de serviço","select","preventiva|corretiva|troca_oleo|revisao|inspecao|outro"],["date","Data de abertura","date"],["scheduledDate","Data programada","optionalDate"],["mode","Execução","select","interna|externa"],["priority","Criticidade","select","normal|alta|critica"],["executor","E-mail do executor","email"],["location","Garagem ou oficina responsável","text"],["description","Diagnóstico e serviço","text"],["labor","Mão de obra / serviços (R$)","money"]],plans:[["assetId","Ativo","ref","assets"],["type","Plano","select","revisao|troca_oleo|inspecao|freio"],["date","Última execução","date"],["days","Intervalo em dias (0 se inaplicável)","number"],["km","Odômetro na execução","km"],["intervalKm","Intervalo em km (0 se inaplicável)","number"]],warranties:[["assetId","Ativo","ref","assets"],["orderId","OS de origem","ref","orders"],["issuer","Emitente","text"],["type","Cobertura","select","instalacao|servico"],["date","Início","date"],["endDate","Término documentado","optionalDate"],["coverage","Condições e referência","text"]],payments:[["purchaseId","Compra","optRef","purchases"],["orderId","Ordem de serviço","optRef","orders"],["date","Data do pagamento","date"],["amount","Valor pago (R$)","money"],["note","Referência","text"]]},ms={dashboard:"Visão geral",assets:"Frota",orders:"Ordens de serviço",plans:"Agenda preventiva",parts:"Catálogo de peças",suppliers:"Fornecedores",purchases:"Compras",lots:"Estoque",warranties:"Garantias",payments:"Pagamentos",reports:"Relatórios",settings:"Configurações"},qr={dashboard:"dashboard",assets:"frota",orders:"manutencoes",plans:"agenda",parts:"pecas",suppliers:"fornecedores",purchases:"compras",lots:"estoque",warranties:"garantias",payments:"pagamentos",reports:"relatorios",settings:"configuracoes"},WE={assets:["gerente"],parts:["comprador"],suppliers:["comprador"],purchases:["comprador"],orders:["gerente"],plans:["gerente"],warranties:["gerente","comprador"],payments:["financeiro"]},pf=document.querySelector("#app"),F=r=>document.querySelector(r);let tt=!1,es={},M="dashboard",Xa=!1,$t="",Mn=0,Ye=0,_i="",Za=!1;const H=r=>es[r]||[],Ue=(r,e)=>H(r).find(t=>t.id===e),Ze=r=>{var e;return pe==="admin"||((e=WE[r])==null?void 0:e.includes(pe))},At=r=>pe!=="mecanico"||!["purchases","suppliers","payments","reports","externalItems","reservations","inventoryControls","warrantyClaims","refunds"].includes(r),we=(r,e)=>{const t=Ue(r,e);return t?t.plate||t.name||(r==="plans"?t.assetId+" · "+vt(t.type):"")||(r==="orders"?"OS ":r==="purchases"?"Compra ":"Lote ")+e.slice(0,7):e},Te=r=>r?r.split("-").reverse().join("/"):"—",vt=r=>String(r??"").replaceAll("_"," "),QE=r=>r.charAt(0).toUpperCase()+r.slice(1),Et=r=>{const e=r.code||"";return e.includes("permission-denied")?"Seu perfil não tem permissão para esta operação. Confira o vínculo e as regras publicadas.":e.startsWith("auth/")?"Não foi possível autenticar. Confira o e-mail, a senha e o método de acesso habilitado.":r instanceof Error?r.message:"Não foi possível concluir a operação."},mf='<div class="brand"><b>▰</b>Pátio</div>';function eo(r){if(Xa=r==="ok",es={},Mn++,Xa){hr();return}if(pf.innerHTML='<div class="login"><div class="poster">'+mf+'<div><small>Gestão de garagem</small><h1>Frota e<br>manutenção.</h1></div><small>Central de operações</small></div><div class="loginbox"><span class="eyebrow">Acesso da equipe</span><h1>'+(r==="denied"?"Acesso indisponível":tt?"Criar conta":"Entrar no Pátio")+"</h1>"+(r==="denied"?'<p>Se acabou de criar sua conta, peça ao administrador para ativar seu vínculo com a empresa. O acesso aos dados só é liberado após essa aprovação.</p><button id="exit">Sair</button>':'<form class="stack" id="login"><label>E-mail corporativo<input name="email" type="email" autocomplete="username" required></label><label>Senha<input name="password" type="password" minlength="8" autocomplete="'+(tt?"new-password":"current-password")+'" required></label>'+(tt?'<label>Confirmar senha<input name="confirmPassword" type="password" minlength="8" autocomplete="new-password" required></label>':"")+"<button >"+(tt?"Criar conta":"Entrar")+"</button>"+(tt?"":'<button class="link" id="reset" type="button">Recuperar senha</button>')+'<button class="link" id="toggleRegister" type="button">'+(tt?"Já tenho conta. Entrar":"Criar conta")+"</button></form>")+'<div id="notice" role="status"></div></div></div>',r==="denied"){F("#exit").onclick=()=>Ya();return}const e=F("#login");F("#toggleRegister").onclick=()=>{tt=!tt,eo("login")},e.onsubmit=async t=>{t.preventDefault();try{if(tt){if(e.password.value!==e.confirmPassword.value){F("#notice").textContent="As senhas não coincidem.";return}await CE(e.email.value,e.password.value),tt=!1,await Ya(),eo("denied")}else await SE(e.email.value,e.password.value)}catch(n){F("#notice").textContent=Et(n)}},tt||(F("#reset").onclick=async()=>{if(e.email.reportValidity())try{await kE(e.email.value),F("#notice").textContent="Confira as instruções de recuperação no seu e-mail."}catch(t){F("#notice").textContent=Et(t)}})}const gf=["assets","parts","suppliers","purchases","lots","movements","orders","plans","warranties","payments","externalItems","reservations","inventoryControls","settings","warrantyClaims","refunds"],JE={assets:["assets","orders","plans","warranties","movements","lots","parts"],orders:["orders","assets","lots","parts","movements","plans","externalItems","warranties"],plans:["plans","assets"],parts:["parts","lots"],suppliers:["suppliers"],purchases:["purchases","suppliers","parts","lots","payments"],lots:["lots","parts","movements","orders","suppliers","purchases","inventoryControls","reservations"],warranties:["warranties","orders","assets","purchases","parts","warrantyClaims","settings"],payments:["payments","orders","purchases","refunds"],settings:["settings"]};async function hr(){if(!Xa)return;const r=++Mn,[e,t=""]=location.hash.slice(2).split("?"),[n,s]=e.split("/"),i=new URLSearchParams(t);M=Object.keys(qr).find(o=>qr[o]===n)||"dashboard",$t=M==="assets"&&s||"",At(M)||(M="dashboard"),i.has("q")&&sessionStorage.setItem("q-"+M,i.get("q")||""),pf.innerHTML='<div class="layout"><aside>'+mf+"<nav>"+Object.keys(qr).filter(At).map(o=>'<a class="'+(o===M?"active":"")+'" href="#/'+qr[o]+'">'+ms[o]+"</a>").join("")+'</nav></aside><div><header><button class="link menu" id="menu" aria-label="Alternar menu">☰ Menu</button><button id="lookup" class="link">⌕ Busca geral</button><span>'+O(sc)+" · "+O(pe)+'</span><button class="link" id="exit">Sair</button></header><main aria-live="polite">Carregando registros…</main></div></div>',F("#lookup").onclick=s_,F("#menu").onclick=()=>{F("aside").classList.toggle(innerWidth<=760?"open":"hidden")},F("#exit").onclick=()=>Ya();try{const o=(JE[M]||gf).filter(At),c=["dashboard","reports"].includes(M),l=sessionStorage.end||De(),d=sessionStorage.start||l.slice(0,7)+"-01",p=new Date(l.slice(0,7)+"-01T12:00:00Z");p.setUTCMonth(p.getUTCMonth()-5);const g=[p.toISOString().slice(0,10),d].sort()[0],E=await Promise.all(o.filter(S=>!c||!["externalItems","reservations","inventoryControls"].includes(S)).map(async S=>[S,S==="settings"?await ME():c?await LE(S,S==="orders"?g:d,l):await Ct(S)]));if(r!==Mn)return;if(es=Object.fromEntries(E),M==="lots"&&pe==="mecanico"){const S=await Promise.all(H("orders").filter(A=>pt(A.status)).map(A=>VE(A.id)));if(r!==Mn)return;es.reservations=S.flat()}vf()}catch(o){r===Mn&&(F("main").innerHTML='<p class="notice">'+O(Et(o))+'</p><button id="retry">Tentar novamente</button>',F("#retry").onclick=hr)}}function to([r,e,t,n],s){let i="";if(t==="select"||t==="ref"||t==="optRef"){const o=t==="select"?n.split("|").map(c=>[c,c==="caminhao"?"Caminhão":QE(vt(c))]):H(n).filter(c=>r!=="orderId"||M!=="lots"||pt(c.status)).map(c=>[c.id,we(n,c.id)]);i='<select name="'+r+'" '+(t==="optRef"?"":"required")+'><option value="">Selecione</option>'+o.map(([c,l])=>'<option value="'+O(c)+'" '+(c===s?"selected":"")+">"+O(l)+"</option>").join("")+"</select>"}else{const o=["money","number","positive","km"].includes(t),c=["date","optionalDate"].includes(t);i='<input name="'+r+'" type="'+(o?"number":c?"date":t==="email"?"email":"text")+'" '+(["optional","optionalDate","km"].includes(t)?"":"required ")+(o?' min="'+(t==="positive"?1:0)+'" step="'+(t==="money"?".01":"1")+'" ':"")+(t==="plate"?'pattern="[A-Za-z]{3}-?[0-9][A-Za-z0-9][0-9]{2}" ':t==="sku"?'pattern="[A-Za-z0-9_-]+" ':"")+'value="'+O(s??(t==="date"?De():["number","money"].includes(t)?0:""))+'">'}return"<label>"+O(e)+i+"</label>"}function ot(r,e,t,n={}){const s=document.createElement("dialog");document.body.append(s),s.innerHTML="<h2>"+O(r)+'</h2><form><div class="fields">'+e.map(d=>to(d,n[d[0]])).join("")+'</div><p class="error" role="alert"></p><div class="actions"><button>Confirmar</button><button type="button" class="link">Voltar</button></div></form>';const i=s.querySelector("form");let o=!1,c=!1;i.oninput=()=>{o=!0};const l=()=>{!c&&(!o||confirm("Descartar as alterações?"))&&s.close()};s.oncancel=d=>{d.preventDefault(),l()},s.onclose=()=>s.remove(),s.querySelector(".link").onclick=l,i.onsubmit=async d=>{if(d.preventDefault(),c)return;c=!0;const p=i.querySelector("button");p.disabled=!0;try{const g=new FormData(i),E={};for(const[S,,A]of e){const R=String(g.get(S)||"").trim();E[S]=A==="money"?Math.round(Number(R)*100):["km","number","positive"].includes(A)?R===""?-1:Number(R):A==="plate"?R.toUpperCase().replace("-",""):A==="sku"?R.toUpperCase():R}await t(E),s.close(),await hr()}catch(g){s.querySelector(".error").textContent=Et(g)}finally{c=!1,p.disabled=!1}},s.showModal()}function yf(r,e={}){if(r==="purchases"){n_();return}ot("Novo registro · "+ms[r],yt[r],async t=>{var n;if(r==="purchases"&&Object.assign(t,{received:0,lastMove:""}),r==="orders"&&Object.assign(t,{materials:0,lastMove:"",status:t.scheduledDate?"agendada":"aberta",completedDate:""}),r==="payments"&&(+!!t.purchaseId+ +!!t.orderId!=1||t.amount<=0))throw Error("Escolha uma única origem e informe um valor positivo.");if(r==="plans"&&(!t.days&&!t.intervalKm||t.intervalKm&&t.km<0))throw Error("Informe um intervalo e a leitura de referência para planos por km.");if(r==="warranties"&&(t.endDate&&t.endDate<t.date||((n=Ue("orders",t.orderId))==null?void 0:n.assetId)!==t.assetId))throw Error("Confira o período e o ativo da OS.");await df(r,t)},e)}const ge=(r,e,t)=>'<button data-act="'+r+'" data-id="'+O(e)+'">'+t+"</button>";function YE(r,e){if(r==="inspect"){M==="orders"&&pe==="mecanico"?xE(e).then(t=>{M==="orders"&&(es.externalItems=t,Ml(e))}).catch(t=>alert(Et(t))):Ml(e);return}if(r==="detail"){location.hash="/frota/"+encodeURIComponent(e);return}if(r==="receive"||r==="consume"){const t=[["qty","Quantidade","positive"],["date","Data","date"]];r==="consume"&&t.unshift(["orderId","OS aberta","ref","orders"]),ot(r==="receive"?"Receber peças":"Aplicar lote em OS",t,n=>DE(r==="receive"?"entrada":"consumo",e,n.qty,n.date,n.orderId));return}if(r==="start"||r==="cancelOS"){ot(r==="start"?"Iniciar execução da OS":"Cancelar OS sem peças aplicadas",[],()=>Xs("orders",e,{status:r==="start"?"em_execucao":"cancelada"}));return}if(["reserve","release","applyReserved","adjust","claim","claimPurchase","closeClaim","refund"].includes(r)){const t=[["date","Data","date"]];r==="reserve"&&t.unshift(["orderId","OS","ref","orders"]),r==="adjust"&&t.push(["sign","Tipo do ajuste","select","entrada|saida"]),["reserve","release","applyReserved","adjust"].includes(r)&&t.push(["qty","Quantidade","positive"]),r==="refund"&&t.push(["amount","Valor devolvido (R$)","money"]),r!=="applyReserved"&&t.push(["reason",r==="closeClaim"?"Resultado da reclamação":"Justificativa","text"]),ot({reserve:"Reservar material",release:"Liberar reserva",applyReserved:"Aplicar reserva na OS",adjust:"Ajustar saldo físico",claim:"Abrir reclamação",claimPurchase:"Reclamar garantia de compra",closeClaim:"Encerrar reclamação",refund:"Registrar reembolso"}[r],t,n=>r==="reserve"?jE(e,n.orderId,n.qty,n.date,n.reason):r==="release"?qE(e,n.qty,n.date,n.reason):r==="applyReserved"?BE(e,n.qty,n.date):r==="adjust"?$E(e,(n.sign==="saida"?-1:1)*n.qty,n.date,n.reason):r==="refund"?KE(e,n.amount,n.date,n.reason):r==="closeClaim"?HE(e,n.date,n.reason):zE(e,n.date,n.reason,r==="claimPurchase"?"compra":"garantia"));return}if(r==="reverse"){ot("Devolver peças",[["qty","Quantidade","positive"],["date","Data da devolução","date"],["reason","Motivo","text"]],t=>UE(e,t.qty,t.date,t.reason));return}if(r==="external"){ot("Peça fornecida pela oficina",[["name","Peça","text"],["brand","Marca","text"],["qty","Quantidade","positive"],["unitCost","Custo unitário (R$)","money"],["date","Instalação","date"]],t=>RE(e,t));return}if(r==="close"){ot("Concluir ordem de serviço",[["completedDate","Data da conclusão","date"],["planId","Plano atendido (opcional)","optRef","plans"],["km","Odômetro na execução","km"]],t=>NE(e,t.completedDate,t.planId,t.km));return}if(r==="km"){ot("Registrar leitura",[["km","Odômetro atual","number"],["date","Data da leitura","date"]],async t=>{const n=Ue("assets",e);if(t.km<n.km||t.date<n.date)throw Error("Leitura ou data anterior à registrada.");await Xs("assets",e,t)});return}if(r==="newOS"){yf("orders",{assetId:e});return}if(r==="edit"){const t=Ue(M,e),n=yt[M].filter(([s])=>M==="assets"?["status","year","chassis","entryDate","notes","model","fleet"].includes(s):!["sku","unit","plate","km","date","model","fleet","type"].includes(s));ot("Editar cadastro",n,s=>Xs(M,e,s),t)}}function ee(r,e){return'<div class="scroll"><table><thead><tr>'+r.map(t=>'<th scope="col">'+O(t)+"</th>").join("")+"</tr></thead><tbody>"+e.map(t=>"<tr>"+t.map(n=>"<td>"+n+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>"+(e.length?"":'<p class="muted">Nenhum registro encontrado.</p>')}function ne(r,e){return'<section class="panel"><h2>'+O(r)+"</h2>"+e+"</section>"}function Wr(r){const e=Ue("assets",r.assetId),t=rw(r.date,r.days,r.km,r.intervalKm,(e==null?void 0:e.km)??-1);return t.status==="Programado"&&r.intervalKm&&(!(e!=null&&e.date)||Date.parse(De())-Date.parse(e.date)>30*864e5)&&(t.status="Odômetro desatualizado"),t.status==="Programado"&&t.end&&Date.parse(t.end)-Date.parse(De())<=30*864e5&&(t.status="Na janela de 30 dias"),t}function XE(){var r;const e=sessionStorage.start||De().slice(0,7)+"-01",t=sessionStorage.end||De(),n=m=>m>=e&&m<=t,s=H("orders").filter(m=>m.status==="concluida"&&n(m.completedDate)),i=s.reduce((m,v)=>m+v.materials+v.labor+(v.directCost||0),0),o=H("purchases").filter(m=>n(m.date)),c=H("payments").filter(m=>n(m.date)),l=H("plans").filter(m=>Wr(m).status==="Devido"),d=m=>H("lots").filter(v=>v.partId===m).reduce((v,I)=>v+I.balance,0),p=H("parts").filter(m=>d(m.id)<m.minimum),g=[["Ativos em operação",H("assets").filter(m=>m.status==="ativo").length,"frota"],["OS em aberto",H("orders").filter(m=>pt(m.status)).length,"manutencoes"],["Em manutenção",H("assets").filter(m=>m.status==="em_manutencao").length,"frota"],["Preventivas devidas",l.length,"agenda"],["Peças abaixo do mínimo",p.length,"pecas"]];At("reports")&&g.push(["Pedidos no período",fe(o.reduce((m,v)=>m+rn(v),0)),"compras"],["Custo de OS concluídas",fe(i),"manutencoes"],["Pagamentos no período",fe(c.reduce((m,v)=>m+v.amount,0)-H("refunds").filter(m=>n(m.date)).reduce((m,v)=>m+v.amount,0)),"pagamentos"]);const E=m=>M==="reports"&&sessionStorage.getItem("report-"+m)||"",S=["assets","suppliers","parts"].map(m=>"<label>"+ms[m]+'<select data-filter="'+m+'"><option value="">Todos</option>'+H(m).map(v=>'<option value="'+O(v.id)+'" '+(E(m)===v.id?"selected":"")+">"+O(we(m,v.id))+"</option>").join("")+"</select></label>").join(""),A=s.filter(m=>!E("assets")||E("assets")===m.assetId),R=m=>(!E("suppliers")||E("suppliers")===m.supplierId)&&(!E("parts")||E("parts")===m.partId),N=o.filter(R),B=new Map;for(const m of N)B.set(m.supplierId,(B.get(m.supplierId)||0)+rn(m));const z=new Map;for(const m of H("movements").filter(v=>v.kind==="consumo"&&n(v.date))){const v=Ue("lots",m.lotId),I=v&&Ue("purchases",v.purchaseId),w=Ue("orders",m.orderId);if(!v||I&&!R(I)||E("assets")&&E("assets")!==(w==null?void 0:w.assetId))continue;const Se=m.qty-(m.reversed||0);if(Se<=0)continue;const Oe=z.get(v.partId)||{events:0,qty:0};Oe.events++,Oe.qty+=Se,z.set(v.partId,Oe)}const Y=new Map;for(const m of A)Y.set(m.assetId,(Y.get(m.assetId)||0)+m.materials+m.labor+(m.directCost||0));const ae=new Date(t+"T12:00:00Z");ae.setUTCDate(1);const Re=Array.from({length:6},(m,v)=>{const I=new Date(ae);I.setUTCMonth(I.getUTCMonth()-5+v);const w=I.toISOString().slice(0,7);return[w,H("orders").filter(Se=>{var Oe;return((Oe=Se.completedDate)==null?void 0:Oe.startsWith(w))&&(!E("assets")||E("assets")===Se.assetId)}).reduce((Se,Oe)=>Se+Oe.materials+Oe.labor+(Oe.directCost||0),0)]}),ce=Math.max(1,...Re.map(m=>m[1])),_=ne("Custo de manutenção · últimos seis meses",ee(["Mês de conclusão","Custo","Distribuição"],Re.map(([m,v])=>[m.split("-").reverse().join("/"),fe(v),'<div class="bar" style="width:'+Math.round(v/ce*100)+'%"></div>']))),y=new Map;for(const m of H("movements").filter(v=>n(v.date)&&["entrada","devolucao_fornecedor"].includes(v.kind))){const v=Ue("purchases",m.purchaseId);if(!v||!R(v))continue;const I=we("suppliers",v.supplierId)+" · "+(((r=Ue("parts",v.partId))==null?void 0:r.unit)||"");y.set(I,(y.get(I)||0)+(m.kind==="entrada"?m.qty:-m.qty))}const b=_+ne("Custo por ativo no período",ee(["Ativo","Custo de OS concluídas"],[...Y].map(([m,v])=>[O(we("assets",m)),fe(v)])))+ne("Recebimento líquido por fornecedor e unidade",ee(["Fornecedor · unidade","Quantidade"],[...y].map(([m,v])=>[O(m),v])))+ne("Peças sem aplicação no período",ee(["SKU","Peça"],H("parts").filter(m=>!z.has(m.id)&&(!E("parts")||m.id===E("parts"))).map(m=>[O(m.sku),O(m.name)])));return'<div class="filters"><label>Período<select id="preset"><option value="">Personalizado</option><option value="month">Mês atual</option><option value="previous">Mês anterior</option><option value="90">Últimos 90 dias</option><option value="year">Ano atual</option></select></label><label>De<input id="start" type="date" value="'+O(e)+'"></label><label>Até<input id="end" type="date" value="'+O(t)+'"></label><button id="period">Aplicar período</button></div><div class="metrics">'+g.map(([m,v,I])=>'<a class="card" href="#/'+I+"?q="+encodeURIComponent(m==="Ativos em operação"?"ativo":m==="Em manutenção"?"em manutencao":"")+"&f="+encodeURIComponent(m)+'">'+m+"<strong>"+O(v)+"</strong></a>").join("")+"</div>"+ne("Fila de atenção",ee(["Origem","Pendência"],[...l.map(m=>[O(we("assets",m.assetId)),O(vt(m.type))+" · devido"]),...H("orders").filter(m=>pt(m.status)&&m.scheduledDate&&m.scheduledDate<De()).map(m=>[O(we("orders",m.id)),"OS atrasada · "+Te(m.scheduledDate)]),...H("warranties").filter(m=>Ti(m.endDate).startsWith("A vencer")).map(m=>[O(m.issuer),"Garantia · "+Ti(m.endDate)]),...p.map(m=>[O(m.name),"Saldo "+d(m.id)+" / mínimo "+m.minimum]),...H("purchases").filter(m=>m.received<m.qty).map(m=>[O(we("purchases",m.id)),"A receber · "+(m.qty-m.received)])]))+(M==="reports"?'<div class="filters">'+S+"</div>":"")+ne("Peças aplicadas no período",ee(["Peça","Aplicações","Quantidade","Unidade"],[...z].sort((m,v)=>v[1].events-m[1].events).map(([m,v])=>{var I;return[O(we("parts",m)),v.events,v.qty,O((I=Ue("parts",m))==null?void 0:I.unit)]})))+(At("reports")?ne("Fornecedores por valor de pedidos",ee(["Fornecedor","Total no período"],[...B].sort((m,v)=>v[1]-m[1]).map(([m,v])=>[O(we("suppliers",m)),fe(v)])))+(M==="reports"?b:_):"")}function Ii(r,[e,,t,n]){const s=r[e];return t.includes("Ref")||t==="ref"?O(we(n,s)):t==="date"||t==="optionalDate"?Te(s):t==="money"?fe(s):t==="km"&&s<0?"Não informado":O(vt(s)||"—")}function ZE(){const r=Ue("assets",$t);if(!r)return"<p>Ativo não encontrado.</p>";const e=H("orders").filter(s=>s.assetId===$t).sort((s,i)=>i.date.localeCompare(s.date)),t=H("plans").filter(s=>s.assetId===$t),n=H("movements").filter(s=>s.kind==="consumo"&&e.some(i=>i.id===s.orderId));return'<a href="#/frota">← Frota</a><h1>'+O(r.plate)+"</h1><p>"+O(r.model)+" · "+O(vt(r.status))+" · "+(r.km<0?"Odômetro não informado":r.km+" km")+'</p><div class="actions">'+(Ze("orders")?ge("newOS",$t,"Abrir OS"):"")+(["admin","gerente","mecanico"].includes(pe)?ge("km",$t,"Registrar quilometragem"):"")+"</div>"+ne("Cadastro do ativo",ee(["Campo","Valor"],yt.assets.map(s=>[O(s[1]),Ii(r,s)])))+ne("Histórico de serviços",ee(["Abertura","Serviço","Local","Executor","Situação","Custo"],e.map(s=>[Te(s.date),O(s.description),O(s.location),O(s.executor),vt(s.status),fe(s.materials+s.labor+(s.directCost||0))])))+ne("Planos preventivos",ee(["Plano","Última execução","Próxima data","Próximo km"],t.map(s=>[O(vt(s.type)),Te(s.date),Te(Wr(s).end),Wr(s).target<0?"—":Wr(s).target])))+ne("Peças aplicadas",ee(["Data","Peça","Lote","Quantidade"],n.map(s=>{var i;return[Te(s.date),O(we("parts",(i=Ue("lots",s.lotId))==null?void 0:i.partId)),O(s.lotId),s.qty]})))+ne("Garantias do ativo",ee(["Emitente","Cobertura","Término"],H("warranties").filter(s=>s.assetId===$t).map(s=>[O(s.issuer),O(s.coverage),Te(s.endDate)])))}function e_(){return ne("Movimentações",ee(["Data","Operação","Lote","Quantidade","OS","Ações"],[...H("movements")].sort((r,e)=>e.date.localeCompare(r.date)).map(r=>[Te(r.date),O(vt(r.kind)),O(r.lotId),r.qty,O(r.orderId||"—"),(r.kind==="entrada"&&Ze("purchases")||r.kind==="consumo"&&Ze("orders"))&&r.qty>(r.reversed||0)?ge("reverse",r.id,"Devolver"):""])))}function t_(){const r=yt[M]||[["id","Lote","text"],["partId","Peça","ref","parts"],["date","Entrada","date"],["received","Recebido","number"],["balance","Saldo físico","number"],["unitCost","Custo unitário","money"]],e=(sessionStorage.getItem("q-"+M)||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR"),t=r.filter(([c])=>!["year","chassis","entryDate","notes","manufacturerCode","compatibility","description","address","taxId","discount","freight"].includes(c)||M==="orders"&&c==="description"),n=new URLSearchParams(location.hash.split("?")[1]||"").get("f"),s=H(M).filter(c=>{if(n==="Ativos em operação")return c.status==="ativo";if(n==="Em manutenção")return c.status==="em_manutencao";if(n==="OS em aberto")return pt(c.status);if(n==="Preventivas devidas")return Wr(c).status==="Devido";if(n==="Peças abaixo do mínimo")return H("lots").filter(l=>l.partId===c.id).reduce((l,d)=>l+d.balance,0)<c.minimum;if(["Pedidos no período","Pagamentos no período","Custo de OS concluídas"].includes(n||"")){const l=n==="Custo de OS concluídas"?c.completedDate:c.date;return l>=(sessionStorage.start||De().slice(0,7)+"-01")&&l<=(sessionStorage.end||De())}return!0}).filter(c=>[c.id,...r.map(l=>Ii(c,l))].join(" ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR").includes(e)).sort((c,l)=>String(c[_i]??c.date??c.id).localeCompare(String(l[_i]??l.date??l.id),"pt-BR",{numeric:!0})*(Za?-1:1));Ye=Math.min(Ye,Math.max(0,Math.floor((s.length-1)/25)*25));const i={lots:["Reservado","Livre"],purchases:["Pedido","Recebido / pedido","Total líquido"],orders:["Situação","Peças de estoque","Peças da oficina"],plans:["Próxima data","Próximo km","Situação"],warranties:["Situação"]},o=s.slice(Ye,Ye+25).map(c=>{const l=t.map(p=>Ii(c,p)),d=[];if(M==="purchases"&&(l.push(O((c.orderRef||c.id).slice(0,8)),c.received+" / "+c.qty,fe(rn(c))),Ze(M)&&c.received<c.qty&&d.push(ge("receive",c.id,"Receber"))),M==="orders"&&(l.push(O(vt(c.status)),fe(c.materials),fe(c.directCost||0)),["admin","gerente","mecanico"].includes(pe)&&pt(c.status)&&d.push(ge("external",c.id,"Peça da oficina"),ge("close",c.id,"Concluir")),Ze("orders")&&pt(c.status)&&(c.status!=="em_execucao"&&d.push(ge("start",c.id,"Iniciar")),!c.lastMove&&!c.lastExternalId&&d.push(ge("cancelOS",c.id,"Cancelar")))),M==="plans"){const p=Wr(c);l.push(Te(p.end),p.target<0?"—":String(p.target),p.status)}return M==="lots"&&l.push(String(c.reserved||0),String(c.balance-(c.reserved||0))),M==="warranties"&&l.push(Ti(c.endDate)),M==="assets"&&d.push(ge("detail",c.id,"Ficha")),["purchases","orders","lots"].includes(M)&&d.push(ge("inspect",c.id,"Detalhes")),["assets","parts","suppliers"].includes(M)&&Ze(M)&&d.push(ge("edit",c.id,"Editar")),M==="lots"&&pe==="admin"&&d.push(ge("adjust",c.id,"Ajustar")),M==="lots"&&c.balance>(c.reserved||0)&&["admin","gerente","comprador"].includes(pe)&&d.push(ge("reserve",c.id,"Reservar")),M==="payments"&&Ze("payments")&&c.amount>(c.refunded||0)&&d.push(ge("refund",c.id,"Reembolsar")),M==="warranties"&&Ze("warranties")&&d.push(ge("claim",c.id,"Reclamar")),M==="lots"&&c.balance>(c.reserved||0)&&["admin","gerente","mecanico"].includes(pe)&&d.push(ge("consume",c.id,"Aplicar em OS")),[...l,d.join(" ")]});return ee([...t.map(c=>c[1]),...i[M]||[],"Ações"],o)+'<div class="pager"><button id="prev" '+(Ye?"":"disabled")+">Anterior</button><small>"+(s.length?Ye+1:0)+"–"+Math.min(s.length,Ye+25)+" de "+s.length+'</small><button id="next" '+(Ye+25>=s.length?"disabled":"")+">Próxima</button></div>"}function Ti(r){if(!r)return"Não informada";const e=H("settings")[0]||{nearDays:30,midDays:15,urgentDays:7},t=(Date.parse(r)-Date.parse(De()))/864e5;return t<0?"Vencida":t<=e.nearDays?"A vencer · "+t+" dias"+(t<=e.urgentDays?" · urgente":t<=e.midDays?" · atenção":""):"Vigente"}function ic(r,e,t){const n=URL.createObjectURL(new Blob([e],{type:t})),s=document.createElement("a");s.href=n,s.download=r,s.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function xl(r){const e=[...document.querySelectorAll("main section")].map(n=>{var s;return{titulo:(s=n.querySelector("h2"))==null?void 0:s.textContent,linhas:[...n.querySelectorAll("tr")].map(i=>[...i.cells].map(o=>o.textContent||""))}});e.unshift({titulo:"Indicadores",linhas:[["Período",sessionStorage.start||De().slice(0,7)+"-01",sessionStorage.end||De()],...[...document.querySelectorAll(".card")].map(n=>{var s,i;return[((s=n.firstChild)==null?void 0:s.textContent)||"",((i=n.querySelector("strong"))==null?void 0:i.textContent)||""]})]});const t=n=>'"'+(/^[=+@-]/.test(n)?"'":"")+n.replaceAll('"','""')+'"';ic("relatorio-"+De()+(r?".csv":".json"),r?"\uFEFF"+e.map(n=>[n.titulo,...n.linhas.map(s=>s.map(t).join(";"))].join(`\r
`)).join(`\r
\r
`):JSON.stringify(e,null,2),r?"text/csv":"application/json")}function vf(){const r=F("main");if($t){r.innerHTML=ZE();return}const e='<span class="eyebrow">Central de operações</span><div class="toolbar"><h1>'+ms[M]+"</h1>"+(yt[M]&&Ze(M)?'<button id="add">+ Novo registro</button>':"")+"</div>";if(["dashboard","reports"].includes(M)){r.innerHTML=e+XE()+(M==="reports"?'<div class="actions"><button id="csv">Exportar CSV</button><button id="json">Exportar JSON</button></div>':""),document.querySelectorAll("[data-filter]").forEach(s=>s.onchange=()=>{sessionStorage.setItem("report-"+s.dataset.filter,s.value),vf()}),F("#preset").onchange=s=>{const i=s.target.value;if(!i)return;let o=De(),c=o.slice(0,7)+"-01";const l=new Date(c+"T12:00:00Z");if(i==="previous"&&(l.setUTCDate(0),o=l.toISOString().slice(0,10),c=o.slice(0,7)+"-01"),i==="90"){const d=new Date(o+"T12:00:00Z");d.setUTCDate(d.getUTCDate()-89),c=d.toISOString().slice(0,10)}i==="year"&&(c=o.slice(0,4)+"-01-01"),sessionStorage.start=c,sessionStorage.end=o,hr()},F("#period").onclick=()=>{const s=F("#start").value,i=F("#end").value;s&&i&&s<=i?(sessionStorage.start=s,sessionStorage.end=i,hr()):alert("Informe um intervalo válido.")},M==="reports"&&(F("#csv").onclick=()=>xl(!0),F("#json").onclick=()=>xl(!1));return}if(M==="settings"){r.innerHTML=e+ne("Acesso da equipe","<p>Empresa <b>"+O(Ys)+"</b> · Perfil <b>"+O(pe)+"</b></p><p>O administrador provisiona usuários e perfis pelo console Firebase.</p>")+(pe==="admin"?ne("Cópia de segurança",'<p>Exporta os registros operacionais da empresa. Guarde o arquivo em local protegido.</p><button id="backup">Exportar dados JSON</button><p id="backupStatus" role="status"></p>'):""),pe==="admin"&&(r.insertAdjacentHTML("beforeend",ne("Janelas de alerta",'<p>Antecedência em dias para vencimentos de garantia.</p><button id="alerts">Configurar prazos</button>')),F("#alerts").onclick=()=>ot("Faixas de vencimento",[["nearDays","Aviso inicial","positive"],["midDays","Atenção","positive"],["urgentDays","Urgente","positive"]],s=>GE(s.nearDays,s.midDays,s.urgentDays),H("settings")[0]||{nearDays:30,midDays:15,urgentDays:7})),pe==="admin"&&(F("#backup").onclick=async()=>{try{F("#backupStatus").textContent="Lendo registros…";const s=Object.fromEntries(await Promise.all(gf.map(async i=>[i,await Ct(i)])));ic("patio-"+Ys+"-"+De()+".json",JSON.stringify({version:1,project:Qt.VITE_FIREBASE_PROJECT_ID,org:Ys,exportedAt:new Date().toISOString(),data:s}),"application/json"),F("#backupStatus").textContent="Cópia exportada."}catch(s){F("#backupStatus").textContent=Et(s)}});return}if(r.innerHTML=e+(location.hash.includes("&f=")?"<p>Filtro do painel · "+O(new URLSearchParams(location.hash.split("?")[1]).get("f"))+' <a href="#/'+qr[M]+'?q=">Limpar</a></p>':"")+'<section class="panel"><div class="filters"><label>Pesquisar<input id="search" type="search" value="'+O(sessionStorage.getItem("q-"+M)||"")+'" placeholder="Buscar nos registros"></label><label>Ordenar por<select id="sort">'+(yt[M]||[["date","Entrada"],["balance","Saldo"]]).map(s=>'<option value="'+s[0]+'">'+s[1]+"</option>").join("")+'</select></label><button class="link" id="direction">Inverter ordem</button></div><div id="grid"></div></section>'+(M==="lots"?e_():"")+(M==="warranties"&&At("purchases")?ne("Garantias de compra",ee(["Peça","Marca","Nota fiscal","Término","Situação"],H("purchases").filter(s=>s.received>0).map(s=>[O(we("parts",s.partId)),O(s.brand),O(s.invoice),Te(s.warranty),Ti(s.warranty)+(s.warranty&&Ze("warranties")?" "+ge("claimPurchase",s.id,"Reclamar"):"")]))):""),M==="assets"&&pe==="admin"){const s=document.createElement("button");s.textContent="Importar CSV",s.onclick=r_,F(".toolbar").append(s)}M==="lots"&&(r.insertAdjacentHTML("beforeend",ne("Reservas por OS",ee(["OS","Lote","Reservado","Restante","Ações"],H("reservations").filter(s=>s.remaining>0).map(s=>[O(we("orders",s.orderId)),O(s.lotId),s.qty,s.remaining,(["admin","comprador","gerente"].includes(pe)?ge("release",s.id,"Liberar"):"")+(["admin","gerente","mecanico"].includes(pe)?ge("applyReserved",s.id,"Aplicar reserva"):"")])))),At("inventoryControls")&&r.insertAdjacentHTML("beforeend",ne("Histórico de ajustes e reservas",ee(["Data","Operação","Lote","Quantidade","Motivo"],H("inventoryControls").map(s=>[Te(s.date),O(vt(s.kind)),O(s.lotId),s.qty,O(s.reason)]))))),M==="warranties"&&At("warrantyClaims")&&r.insertAdjacentHTML("beforeend",ne("Reclamações",ee(["Data","Origem","Motivo","Situação","Resultado","Ação"],H("warrantyClaims").map(s=>[Te(s.date),O(s.warrantyId),O(s.reason),O(s.status),O(s.resolution),s.status==="aberta"&&Ze("orders")?ge("closeClaim",s.id,"Encerrar"):""])))),M==="payments"&&r.insertAdjacentHTML("beforeend",ne("Reembolsos efetivados",ee(["Data","Pagamento","Valor","Motivo"],H("refunds").map(s=>[Te(s.date),O(s.paymentId),fe(s.amount),O(s.reason)])))),Ze(M)&&yt[M]&&(F("#add").onclick=()=>yf(M));const t=F("#sort");M==="lots"&&(t.value="date"),_i=t.value;const n=()=>{F("#grid").innerHTML=t_(),F("#prev").onclick=()=>{Ye-=25,n()},F("#next").onclick=()=>{Ye+=25,n()}};F("#search").oninput=s=>{sessionStorage.setItem("q-"+M,s.target.value),Ye=0,n()},t.onchange=()=>{_i=t.value,n()},F("#direction").onclick=()=>{Za=!Za,n()},n()}document.addEventListener("click",r=>{const e=r.target.closest("[data-act]");e&&YE(e.dataset.act,e.dataset.id)});window.addEventListener("hashchange",()=>{Ye=0,hr()});AE(eo);function r_(){const r=document.createElement("dialog");document.body.append(r),r.innerHTML='<h2>Importar frota</h2><p>Use até 50 linhas por arquivo, separadas por ponto e vírgula. Deixe km vazio quando inaplicável.</p><button class="link" id="model">Baixar modelo CSV</button><label>Arquivo CSV<input type="file" accept=".csv,text/csv"></label><div id="preview" role="status"></div><div class="actions"><button disabled id="apply">Importar ativos</button><button class="link" id="cancel">Fechar</button></div>',r.onclose=()=>r.remove(),r.showModal();let e=[];const t=r.querySelector("#apply");F("#model").onclick=()=>ic("modelo-frota.csv",ff+`
ABC1D23;caminhao;Modelo exemplo;01;100000;`+De()+";ativo","text/csv");const n=r.querySelector("input");n.onchange=async()=>{t.disabled=!0;try{if(e=FE(await n.files[0].text()),e.some(s=>Ue("assets",s.plate)))throw Error("Arquivo contém placa já cadastrada.");F("#preview").innerHTML=ee(["Placa","Modelo","Tipo"],e.map(s=>[O(s.plate),O(s.model),O(s.type)])),t.disabled=!1}catch(s){F("#preview").textContent=Et(s)}},F("#cancel").onclick=()=>r.close(),t.onclick=async()=>{t.disabled=!0;try{await OE(e),r.close(),await hr()}catch(s){F("#preview").textContent=Et(s),t.disabled=!1}}}function n_(){const r=document.createElement("dialog");document.body.append(r);const e=yt.purchases.filter(([E])=>["supplierId","invoice","date"].includes(E)),t=[...yt.purchases.filter(([E])=>!e.some(S=>S[0]===E)),["discount","Desconto da linha (R$)","money"],["freight","Frete da linha (R$)","money"]];r.innerHTML='<h2>Novo pedido de compra</h2><form><div class="fields">'+e.map(E=>to(E)).join("")+'</div><div id="lines"></div><button class="link" type="button" id="another">+ Adicionar item</button><p id="total"></p><p class="error" role="alert"></p><div class="actions"><button>Registrar pedido</button><button class="link" type="button" id="back">Voltar</button></div></form>';const n=r.querySelector("form"),s=r.querySelector("#lines");let i=!1,o=!1;const c=(E,S)=>Object.fromEntries(S.map(([A,,R])=>{const N=E.querySelector("[name="+A+"]").value.trim();return[A,R==="money"?Math.round(Number(N)*100):R==="positive"?Number(N):N]})),l=()=>[...s.children].map(E=>c(E,t)),d=()=>{F("#total").textContent="Total do pedido · "+fe(l().reduce((E,S)=>E+rn(S),0))};function p(){if(s.children.length>=25)return;const E=document.createElement("fieldset");E.innerHTML='<legend>Item do pedido</legend><div class="fields">'+t.map(S=>to(S)).join("")+'</div><button type="button" class="link">Remover item</button>',E.querySelector("button").onclick=()=>{s.children.length>1&&(i=!0,E.remove(),d())},s.append(E),d()}p(),r.showModal(),F("#another").onclick=()=>{i=!0,p()},n.oninput=()=>{i=!0,d()};const g=()=>{!o&&(!i||confirm("Descartar pedido em edição?"))&&r.close()};F("#back").onclick=g,r.oncancel=E=>{E.preventDefault(),g()},r.onclose=()=>r.remove(),n.onsubmit=async E=>{if(E.preventDefault(),o)return;o=!0;const S=n.querySelector("button:not([type])");S.disabled=!0;try{const A=c(n,e),R=l();if(R.some(N=>Number(N.discount)>Number(N.qty)*Number(N.unitCost)))throw Error("O desconto supera o valor dos itens da linha.");await PE(R.map(N=>({...A,...N,supplierName:we("suppliers",String(A.supplierId))}))),r.close(),await hr()}catch(A){r.querySelector(".error").textContent=Et(A)}finally{o=!1,S.disabled=!1}}}function Ml(r){const e=Ue(M,r),t=document.createElement("dialog");document.body.append(t),t.onclose=()=>t.remove();let n="";if(M==="orders")n=ee(["Campo","Registro"],yt.orders.map(s=>[O(s[1]),Ii(e,s)]))+ne("Peças do estoque",ee(["Data","Lote","Quantidade","Devolvidas"],H("movements").filter(s=>s.orderId===r&&s.kind==="consumo").map(s=>[Te(s.date),O(s.lotId),s.qty,s.reversed||0])))+ne("Materiais da oficina",ee(["Peça","Marca","Quantidade","Valor"],H("externalItems").filter(s=>s.orderId===r).map(s=>[O(s.name),O(s.brand),s.qty,fe(s.qty*s.unitCost)])))+"<p>Custo da OS · <b>"+fe(e.materials+e.labor+(e.directCost||0))+"</b></p>";else if(M==="purchases"){const s=H("purchases").filter(i=>e.orderRef?i.orderRef===e.orderRef:i.id===r);n="<p>"+O(e.supplierName||we("suppliers",e.supplierId))+" · "+Te(e.date)+" · NF "+O(e.invoice||"—")+"</p>"+ee(["Peça","Marca","Pedida","Recebida","Desconto","Frete","Total"],s.map(i=>[O(we("parts",i.partId)),O(i.brand),i.qty,i.received,fe(i.discount||0),fe(i.freight||0),fe(rn(i))]))+"<p>Total líquido · <b>"+fe(s.reduce((i,o)=>i+rn(o),0))+"</b></p>"+ne("Entregas",ee(["Data","Lote","Recebido"],H("lots").filter(i=>s.some(o=>o.id===i.purchaseId)).map(i=>[Te(i.date),O(i.id),i.received])))+ne("Pagamentos vinculados",ee(["Data","Valor"],H("payments").filter(i=>s.some(o=>o.id===i.purchaseId)).map(i=>[Te(i.date),fe(i.amount)])))}else{const s=Ue("purchases",e.purchaseId);n="<p>"+O(we("parts",e.partId))+" · "+O(e.id)+"</p>"+ee(["Origem","Valor"],[["Compra",O(e.purchaseId)],["Fornecedor",O((s==null?void 0:s.supplierName)||we("suppliers",s==null?void 0:s.supplierId)||"Restrito")],["Marca",O((s==null?void 0:s.brand)||"—")],["Garantia do lote",Te(s==null?void 0:s.warranty)],["Custo unitário",fe(e.unitCost)],["Saldo",e.balance]])}t.innerHTML="<h2>"+O(we(M,r))+"</h2>"+n+"<button>Fechar</button>",t.querySelector("button").onclick=()=>t.close(),t.showModal()}function s_(){const r=document.createElement("dialog");document.body.append(r),r.onclose=()=>r.remove(),r.innerHTML='<h2>Busca geral</h2><label>Placa, frota, chassi, peça, fornecedor, OS ou nota fiscal<input id="globalTerm" type="search" minlength="2" required></label><div class="actions"><button id="goSearch">Buscar</button><button class="link" id="endSearch">Fechar</button></div><div id="matches" role="status"></div>',r.showModal(),F("#endSearch").onclick=()=>r.close();const e=async()=>{const t=F("#globalTerm").value.trim();if(t.length<2)return;const n=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();F("#matches").textContent="Buscando…";try{const s=await Promise.all(["assets","parts","suppliers","orders","purchases"].filter(At).map(async i=>(await Ct(i)).filter(o=>n([o.id,...Object.entries(o).filter(([c])=>!["createdBy","updatedBy"].includes(c)).map(([,c])=>typeof c=="string"?c:"")].join(" ")).includes(n(t))).slice(0,25).map(o=>'<p><a href="#/'+qr[i]+(i==="assets"?"/"+encodeURIComponent(o.id):"?q="+encodeURIComponent(o.id))+'">'+ms[i]+" · "+O(o.plate||o.name||o.invoice||o.description||o.id)+"</a></p>").join("")));if(!r.open)return;F("#matches").innerHTML=s.join("")||"<p>Nenhum registro encontrado.</p>",r.querySelectorAll("a").forEach(i=>i.onclick=()=>r.close())}catch(s){r.open&&(F("#matches").textContent=Et(s))}};F("#goSearch").onclick=e,F("#globalTerm").onkeydown=t=>{t.key==="Enter"&&e()}}
