(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const Ap=()=>{};var pl={};/**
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
 */const Wu=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Sp=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],a=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],a=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},Gu={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],a=s+1<n.length,c=a?n[s+1]:0,l=s+2<n.length,d=l?n[s+2]:0,f=i>>2,p=(i&3)<<4|c>>4;let m=(c&15)<<2|d>>6,w=d&63;l||(w=64,a||(m=64)),r.push(t[f],t[p],t[m],t[w])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Wu(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Sp(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const d=s<n.length?t[n.charAt(s)]:64;++s;const p=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||d==null||p==null)throw new Rp;const m=i<<2|c>>4;if(r.push(m),d!==64){const w=c<<4&240|d>>2;if(r.push(w),p!==64){const R=d<<6&192|p;r.push(R)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class Rp extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Cp=function(n){const e=Wu(n);return Gu.encodeByteArray(e,!0)},ci=function(n){return Cp(n).replace(/\./g,"")},Ku=function(n){try{return Gu.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Pp(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Dp=()=>Pp().__FIREBASE_DEFAULTS__,kp=()=>{if(typeof process>"u"||typeof pl>"u")return;const n=pl.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Np=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Ku(n[1]);return e&&JSON.parse(e)},xi=()=>{try{return Ap()||Dp()||kp()||Np()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Qu=n=>{var e,t;return(t=(e=xi())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Vp=n=>{const e=Qu(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Ju=()=>{var n;return(n=xi())===null||n===void 0?void 0:n.config},Yu=n=>{var e;return(e=xi())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class Op{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function dr(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Xu(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function Mp(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[ci(JSON.stringify(t)),ci(JSON.stringify(a)),""].join(".")}const zr={};function xp(){const n={prod:[],emulator:[]};for(const e of Object.keys(zr))zr[e]?n.emulator.push(e):n.prod.push(e);return n}function Lp(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let ml=!1;function Zu(n,e){if(typeof window>"u"||typeof document>"u"||!dr(window.location.host)||zr[n]===e||zr[n]||ml)return;zr[n]=e;function t(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=xp().prod.length>0;function a(){const m=document.getElementById(r);m&&m.remove()}function c(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function l(m,w){m.setAttribute("width","24"),m.setAttribute("id",w),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{ml=!0,a()},m}function f(m,w){m.setAttribute("id",w),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function p(){const m=Lp(r),w=t("text"),R=document.getElementById(w)||document.createElement("span"),C=t("learnmore"),b=document.getElementById(C)||document.createElement("a"),N=t("preprendIcon"),M=document.getElementById(N)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const O=m.element;c(O),f(b,C);const B=d();l(M,N),O.append(M,R,b,B),document.body.appendChild(O)}i?(R.innerText="Preview backend disconnected.",M.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(M.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,R.innerText="Preview backend running in this workspace."),R.setAttribute("id",w)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",p):p()}/**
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
 */function Ze(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Fp(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ze())}function Up(){var n;const e=(n=xi())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function qp(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Bp(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function jp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function $p(){const n=Ze();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function zp(){return!Up()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Hp(){try{return typeof indexedDB=="object"}catch{return!1}}function Wp(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const Gp="FirebaseError";class Ut extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Gp,Object.setPrototypeOf(this,Ut.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,as.prototype.create)}}class as{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?Kp(i,r):"Error",c=`${this.serviceName}: ${a} (${s}).`;return new Ut(s,c,r)}}function Kp(n,e){return n.replace(Qp,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const Qp=/\{\$([^}]+)}/g;function Jp(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Pn(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],a=e[s];if(gl(i)&&gl(a)){if(!Pn(i,a))return!1}else if(i!==a)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function gl(n){return n!==null&&typeof n=="object"}/**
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
 */function cs(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Lr(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Fr(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Yp(n,e){const t=new Xp(n,e);return t.subscribe.bind(t)}class Xp{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Zp(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=Po),s.error===void 0&&(s.error=Po),s.complete===void 0&&(s.complete=Po);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Zp(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Po(){}/**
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
 */function Ie(n){return n&&n._delegate?n._delegate:n}class Dn{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Sn="[DEFAULT]";/**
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
 */class em{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Op;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(nm(e))try{this.getOrInitializeService({instanceIdentifier:Sn})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Sn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Sn){return this.instances.has(e)}getOptions(e=Sn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,a]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&a.resolve(s)}return s}onInit(e,t){var r;const s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const a=this.instances.get(s);return a&&e(a,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:tm(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Sn){return this.component?this.component.multipleInstances?e:Sn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function tm(n){return n===Sn?void 0:n}function nm(n){return n.instantiationMode==="EAGER"}/**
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
 */class rm{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new em(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Z;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Z||(Z={}));const sm={debug:Z.DEBUG,verbose:Z.VERBOSE,info:Z.INFO,warn:Z.WARN,error:Z.ERROR,silent:Z.SILENT},im=Z.INFO,om={[Z.DEBUG]:"log",[Z.VERBOSE]:"log",[Z.INFO]:"info",[Z.WARN]:"warn",[Z.ERROR]:"error"},am=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=om[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ha{constructor(e){this.name=e,this._logLevel=im,this._logHandler=am,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Z))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?sm[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Z.DEBUG,...e),this._logHandler(this,Z.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Z.VERBOSE,...e),this._logHandler(this,Z.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Z.INFO,...e),this._logHandler(this,Z.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Z.WARN,...e),this._logHandler(this,Z.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Z.ERROR,...e),this._logHandler(this,Z.ERROR,...e)}}const cm=(n,e)=>e.some(t=>n instanceof t);let _l,yl;function lm(){return _l||(_l=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function um(){return yl||(yl=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const ed=new WeakMap,qo=new WeakMap,td=new WeakMap,Do=new WeakMap,fa=new WeakMap;function dm(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",a)},i=()=>{t(nn(n.result)),s()},a=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&ed.set(t,n)}).catch(()=>{}),fa.set(e,n),e}function hm(n){if(qo.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",a),n.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",a),n.addEventListener("abort",a)});qo.set(n,e)}let Bo={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return qo.get(n);if(e==="objectStoreNames")return n.objectStoreNames||td.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return nn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function fm(n){Bo=n(Bo)}function pm(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(ko(this),e,...t);return td.set(r,e.sort?e.sort():[e]),nn(r)}:um().includes(n)?function(...e){return n.apply(ko(this),e),nn(ed.get(this))}:function(...e){return nn(n.apply(ko(this),e))}}function mm(n){return typeof n=="function"?pm(n):(n instanceof IDBTransaction&&hm(n),cm(n,lm())?new Proxy(n,Bo):n)}function nn(n){if(n instanceof IDBRequest)return dm(n);if(Do.has(n))return Do.get(n);const e=mm(n);return e!==n&&(Do.set(n,e),fa.set(e,n)),e}const ko=n=>fa.get(n);function gm(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const a=indexedDB.open(n,e),c=nn(a);return r&&a.addEventListener("upgradeneeded",l=>{r(nn(a.result),l.oldVersion,l.newVersion,nn(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const _m=["get","getKey","getAll","getAllKeys","count"],ym=["put","add","delete","clear"],No=new Map;function vl(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(No.get(e))return No.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=ym.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||_m.includes(t)))return;const i=async function(a,...c){const l=this.transaction(a,s?"readwrite":"readonly");let d=l.store;return r&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),s&&l.done]))[0]};return No.set(e,i),i}fm(n=>({...n,get:(e,t,r)=>vl(e,t)||n.get(e,t,r),has:(e,t)=>!!vl(e,t)||n.has(e,t)}));/**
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
 */class vm{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Im(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function Im(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const jo="@firebase/app",Il="0.13.2";/**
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
 */const Mt=new ha("@firebase/app"),Em="@firebase/app-compat",wm="@firebase/analytics-compat",Tm="@firebase/analytics",bm="@firebase/app-check-compat",Am="@firebase/app-check",Sm="@firebase/auth",Rm="@firebase/auth-compat",Cm="@firebase/database",Pm="@firebase/data-connect",Dm="@firebase/database-compat",km="@firebase/functions",Nm="@firebase/functions-compat",Vm="@firebase/installations",Om="@firebase/installations-compat",Mm="@firebase/messaging",xm="@firebase/messaging-compat",Lm="@firebase/performance",Fm="@firebase/performance-compat",Um="@firebase/remote-config",qm="@firebase/remote-config-compat",Bm="@firebase/storage",jm="@firebase/storage-compat",$m="@firebase/firestore",zm="@firebase/ai",Hm="@firebase/firestore-compat",Wm="firebase",Gm="11.10.0";/**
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
 */const $o="[DEFAULT]",Km={[jo]:"fire-core",[Em]:"fire-core-compat",[Tm]:"fire-analytics",[wm]:"fire-analytics-compat",[Am]:"fire-app-check",[bm]:"fire-app-check-compat",[Sm]:"fire-auth",[Rm]:"fire-auth-compat",[Cm]:"fire-rtdb",[Pm]:"fire-data-connect",[Dm]:"fire-rtdb-compat",[km]:"fire-fn",[Nm]:"fire-fn-compat",[Vm]:"fire-iid",[Om]:"fire-iid-compat",[Mm]:"fire-fcm",[xm]:"fire-fcm-compat",[Lm]:"fire-perf",[Fm]:"fire-perf-compat",[Um]:"fire-rc",[qm]:"fire-rc-compat",[Bm]:"fire-gcs",[jm]:"fire-gcs-compat",[$m]:"fire-fst",[Hm]:"fire-fst-compat",[zm]:"fire-vertex","fire-js":"fire-js",[Wm]:"fire-js-all"};/**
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
 */const li=new Map,Qm=new Map,zo=new Map;function El(n,e){try{n.container.addComponent(e)}catch(t){Mt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function sr(n){const e=n.name;if(zo.has(e))return Mt.debug(`There were multiple attempts to register component ${e}.`),!1;zo.set(e,n);for(const t of li.values())El(t,n);for(const t of Qm.values())El(t,n);return!0}function pa(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function ft(n){return n==null?!1:n.settings!==void 0}/**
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
 */const Jm={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},rn=new as("app","Firebase",Jm);/**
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
 */class Ym{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Dn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw rn.create("app-deleted",{appName:this._name})}}/**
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
 */const hr=Gm;function nd(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:$o,automaticDataCollectionEnabled:!0},e),s=r.name;if(typeof s!="string"||!s)throw rn.create("bad-app-name",{appName:String(s)});if(t||(t=Ju()),!t)throw rn.create("no-options");const i=li.get(s);if(i){if(Pn(t,i.options)&&Pn(r,i.config))return i;throw rn.create("duplicate-app",{appName:s})}const a=new rm(s);for(const l of zo.values())a.addComponent(l);const c=new Ym(t,r,a);return li.set(s,c),c}function rd(n=$o){const e=li.get(n);if(!e&&n===$o&&Ju())return nd();if(!e)throw rn.create("no-app",{appName:n});return e}function sn(n,e,t){var r;let s=(r=Km[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),a=e.match(/\s|\//);if(i||a){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Mt.warn(c.join(" "));return}sr(new Dn(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const Xm="firebase-heartbeat-database",Zm=1,Jr="firebase-heartbeat-store";let Vo=null;function sd(){return Vo||(Vo=gm(Xm,Zm,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Jr)}catch(t){console.warn(t)}}}}).catch(n=>{throw rn.create("idb-open",{originalErrorMessage:n.message})})),Vo}async function eg(n){try{const t=(await sd()).transaction(Jr),r=await t.objectStore(Jr).get(id(n));return await t.done,r}catch(e){if(e instanceof Ut)Mt.warn(e.message);else{const t=rn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Mt.warn(t.message)}}}async function wl(n,e){try{const r=(await sd()).transaction(Jr,"readwrite");await r.objectStore(Jr).put(e,id(n)),await r.done}catch(t){if(t instanceof Ut)Mt.warn(t.message);else{const r=rn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Mt.warn(r.message)}}}function id(n){return`${n.name}!${n.options.appId}`}/**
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
 */const tg=1024,ng=30;class rg{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new ig(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Tl();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>ng){const a=og(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Mt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Tl(),{heartbeatsToSend:r,unsentEntries:s}=sg(this._heartbeatsCache.heartbeats),i=ci(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return Mt.warn(t),""}}}function Tl(){return new Date().toISOString().substring(0,10)}function sg(n,e=tg){const t=[];let r=n.slice();for(const s of n){const i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),bl(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),bl(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class ig{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Hp()?Wp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await eg(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return wl(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return wl(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function bl(n){return ci(JSON.stringify({version:2,heartbeats:n})).length}function og(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function ag(n){sr(new Dn("platform-logger",e=>new vm(e),"PRIVATE")),sr(new Dn("heartbeat",e=>new rg(e),"PRIVATE")),sn(jo,Il,n),sn(jo,Il,"esm2017"),sn("fire-js","")}ag("");var Al=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var on,od;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,y){function E(){}E.prototype=y.prototype,T.D=y.prototype,T.prototype=new E,T.prototype.constructor=T,T.C=function(_,v,A){for(var I=Array(arguments.length-2),Ue=2;Ue<arguments.length;Ue++)I[Ue-2]=arguments[Ue];return y.prototype[v].apply(_,I)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,y,E){E||(E=0);var _=Array(16);if(typeof y=="string")for(var v=0;16>v;++v)_[v]=y.charCodeAt(E++)|y.charCodeAt(E++)<<8|y.charCodeAt(E++)<<16|y.charCodeAt(E++)<<24;else for(v=0;16>v;++v)_[v]=y[E++]|y[E++]<<8|y[E++]<<16|y[E++]<<24;y=T.g[0],E=T.g[1],v=T.g[2];var A=T.g[3],I=y+(A^E&(v^A))+_[0]+3614090360&4294967295;y=E+(I<<7&4294967295|I>>>25),I=A+(v^y&(E^v))+_[1]+3905402710&4294967295,A=y+(I<<12&4294967295|I>>>20),I=v+(E^A&(y^E))+_[2]+606105819&4294967295,v=A+(I<<17&4294967295|I>>>15),I=E+(y^v&(A^y))+_[3]+3250441966&4294967295,E=v+(I<<22&4294967295|I>>>10),I=y+(A^E&(v^A))+_[4]+4118548399&4294967295,y=E+(I<<7&4294967295|I>>>25),I=A+(v^y&(E^v))+_[5]+1200080426&4294967295,A=y+(I<<12&4294967295|I>>>20),I=v+(E^A&(y^E))+_[6]+2821735955&4294967295,v=A+(I<<17&4294967295|I>>>15),I=E+(y^v&(A^y))+_[7]+4249261313&4294967295,E=v+(I<<22&4294967295|I>>>10),I=y+(A^E&(v^A))+_[8]+1770035416&4294967295,y=E+(I<<7&4294967295|I>>>25),I=A+(v^y&(E^v))+_[9]+2336552879&4294967295,A=y+(I<<12&4294967295|I>>>20),I=v+(E^A&(y^E))+_[10]+4294925233&4294967295,v=A+(I<<17&4294967295|I>>>15),I=E+(y^v&(A^y))+_[11]+2304563134&4294967295,E=v+(I<<22&4294967295|I>>>10),I=y+(A^E&(v^A))+_[12]+1804603682&4294967295,y=E+(I<<7&4294967295|I>>>25),I=A+(v^y&(E^v))+_[13]+4254626195&4294967295,A=y+(I<<12&4294967295|I>>>20),I=v+(E^A&(y^E))+_[14]+2792965006&4294967295,v=A+(I<<17&4294967295|I>>>15),I=E+(y^v&(A^y))+_[15]+1236535329&4294967295,E=v+(I<<22&4294967295|I>>>10),I=y+(v^A&(E^v))+_[1]+4129170786&4294967295,y=E+(I<<5&4294967295|I>>>27),I=A+(E^v&(y^E))+_[6]+3225465664&4294967295,A=y+(I<<9&4294967295|I>>>23),I=v+(y^E&(A^y))+_[11]+643717713&4294967295,v=A+(I<<14&4294967295|I>>>18),I=E+(A^y&(v^A))+_[0]+3921069994&4294967295,E=v+(I<<20&4294967295|I>>>12),I=y+(v^A&(E^v))+_[5]+3593408605&4294967295,y=E+(I<<5&4294967295|I>>>27),I=A+(E^v&(y^E))+_[10]+38016083&4294967295,A=y+(I<<9&4294967295|I>>>23),I=v+(y^E&(A^y))+_[15]+3634488961&4294967295,v=A+(I<<14&4294967295|I>>>18),I=E+(A^y&(v^A))+_[4]+3889429448&4294967295,E=v+(I<<20&4294967295|I>>>12),I=y+(v^A&(E^v))+_[9]+568446438&4294967295,y=E+(I<<5&4294967295|I>>>27),I=A+(E^v&(y^E))+_[14]+3275163606&4294967295,A=y+(I<<9&4294967295|I>>>23),I=v+(y^E&(A^y))+_[3]+4107603335&4294967295,v=A+(I<<14&4294967295|I>>>18),I=E+(A^y&(v^A))+_[8]+1163531501&4294967295,E=v+(I<<20&4294967295|I>>>12),I=y+(v^A&(E^v))+_[13]+2850285829&4294967295,y=E+(I<<5&4294967295|I>>>27),I=A+(E^v&(y^E))+_[2]+4243563512&4294967295,A=y+(I<<9&4294967295|I>>>23),I=v+(y^E&(A^y))+_[7]+1735328473&4294967295,v=A+(I<<14&4294967295|I>>>18),I=E+(A^y&(v^A))+_[12]+2368359562&4294967295,E=v+(I<<20&4294967295|I>>>12),I=y+(E^v^A)+_[5]+4294588738&4294967295,y=E+(I<<4&4294967295|I>>>28),I=A+(y^E^v)+_[8]+2272392833&4294967295,A=y+(I<<11&4294967295|I>>>21),I=v+(A^y^E)+_[11]+1839030562&4294967295,v=A+(I<<16&4294967295|I>>>16),I=E+(v^A^y)+_[14]+4259657740&4294967295,E=v+(I<<23&4294967295|I>>>9),I=y+(E^v^A)+_[1]+2763975236&4294967295,y=E+(I<<4&4294967295|I>>>28),I=A+(y^E^v)+_[4]+1272893353&4294967295,A=y+(I<<11&4294967295|I>>>21),I=v+(A^y^E)+_[7]+4139469664&4294967295,v=A+(I<<16&4294967295|I>>>16),I=E+(v^A^y)+_[10]+3200236656&4294967295,E=v+(I<<23&4294967295|I>>>9),I=y+(E^v^A)+_[13]+681279174&4294967295,y=E+(I<<4&4294967295|I>>>28),I=A+(y^E^v)+_[0]+3936430074&4294967295,A=y+(I<<11&4294967295|I>>>21),I=v+(A^y^E)+_[3]+3572445317&4294967295,v=A+(I<<16&4294967295|I>>>16),I=E+(v^A^y)+_[6]+76029189&4294967295,E=v+(I<<23&4294967295|I>>>9),I=y+(E^v^A)+_[9]+3654602809&4294967295,y=E+(I<<4&4294967295|I>>>28),I=A+(y^E^v)+_[12]+3873151461&4294967295,A=y+(I<<11&4294967295|I>>>21),I=v+(A^y^E)+_[15]+530742520&4294967295,v=A+(I<<16&4294967295|I>>>16),I=E+(v^A^y)+_[2]+3299628645&4294967295,E=v+(I<<23&4294967295|I>>>9),I=y+(v^(E|~A))+_[0]+4096336452&4294967295,y=E+(I<<6&4294967295|I>>>26),I=A+(E^(y|~v))+_[7]+1126891415&4294967295,A=y+(I<<10&4294967295|I>>>22),I=v+(y^(A|~E))+_[14]+2878612391&4294967295,v=A+(I<<15&4294967295|I>>>17),I=E+(A^(v|~y))+_[5]+4237533241&4294967295,E=v+(I<<21&4294967295|I>>>11),I=y+(v^(E|~A))+_[12]+1700485571&4294967295,y=E+(I<<6&4294967295|I>>>26),I=A+(E^(y|~v))+_[3]+2399980690&4294967295,A=y+(I<<10&4294967295|I>>>22),I=v+(y^(A|~E))+_[10]+4293915773&4294967295,v=A+(I<<15&4294967295|I>>>17),I=E+(A^(v|~y))+_[1]+2240044497&4294967295,E=v+(I<<21&4294967295|I>>>11),I=y+(v^(E|~A))+_[8]+1873313359&4294967295,y=E+(I<<6&4294967295|I>>>26),I=A+(E^(y|~v))+_[15]+4264355552&4294967295,A=y+(I<<10&4294967295|I>>>22),I=v+(y^(A|~E))+_[6]+2734768916&4294967295,v=A+(I<<15&4294967295|I>>>17),I=E+(A^(v|~y))+_[13]+1309151649&4294967295,E=v+(I<<21&4294967295|I>>>11),I=y+(v^(E|~A))+_[4]+4149444226&4294967295,y=E+(I<<6&4294967295|I>>>26),I=A+(E^(y|~v))+_[11]+3174756917&4294967295,A=y+(I<<10&4294967295|I>>>22),I=v+(y^(A|~E))+_[2]+718787259&4294967295,v=A+(I<<15&4294967295|I>>>17),I=E+(A^(v|~y))+_[9]+3951481745&4294967295,T.g[0]=T.g[0]+y&4294967295,T.g[1]=T.g[1]+(v+(I<<21&4294967295|I>>>11))&4294967295,T.g[2]=T.g[2]+v&4294967295,T.g[3]=T.g[3]+A&4294967295}r.prototype.u=function(T,y){y===void 0&&(y=T.length);for(var E=y-this.blockSize,_=this.B,v=this.h,A=0;A<y;){if(v==0)for(;A<=E;)s(this,T,A),A+=this.blockSize;if(typeof T=="string"){for(;A<y;)if(_[v++]=T.charCodeAt(A++),v==this.blockSize){s(this,_),v=0;break}}else for(;A<y;)if(_[v++]=T[A++],v==this.blockSize){s(this,_),v=0;break}}this.h=v,this.o+=y},r.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var y=1;y<T.length-8;++y)T[y]=0;var E=8*this.o;for(y=T.length-8;y<T.length;++y)T[y]=E&255,E/=256;for(this.u(T),T=Array(16),y=E=0;4>y;++y)for(var _=0;32>_;_+=8)T[E++]=this.g[y]>>>_&255;return T};function i(T,y){var E=c;return Object.prototype.hasOwnProperty.call(E,T)?E[T]:E[T]=y(T)}function a(T,y){this.h=y;for(var E=[],_=!0,v=T.length-1;0<=v;v--){var A=T[v]|0;_&&A==y||(E[v]=A,_=!1)}this.g=E}var c={};function l(T){return-128<=T&&128>T?i(T,function(y){return new a([y|0],0>y?-1:0)}):new a([T|0],0>T?-1:0)}function d(T){if(isNaN(T)||!isFinite(T))return p;if(0>T)return b(d(-T));for(var y=[],E=1,_=0;T>=E;_++)y[_]=T/E|0,E*=4294967296;return new a(y,0)}function f(T,y){if(T.length==0)throw Error("number format error: empty string");if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(T.charAt(0)=="-")return b(f(T.substring(1),y));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var E=d(Math.pow(y,8)),_=p,v=0;v<T.length;v+=8){var A=Math.min(8,T.length-v),I=parseInt(T.substring(v,v+A),y);8>A?(A=d(Math.pow(y,A)),_=_.j(A).add(d(I))):(_=_.j(E),_=_.add(d(I)))}return _}var p=l(0),m=l(1),w=l(16777216);n=a.prototype,n.m=function(){if(C(this))return-b(this).m();for(var T=0,y=1,E=0;E<this.g.length;E++){var _=this.i(E);T+=(0<=_?_:4294967296+_)*y,y*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(R(this))return"0";if(C(this))return"-"+b(this).toString(T);for(var y=d(Math.pow(T,6)),E=this,_="";;){var v=B(E,y).g;E=N(E,v.j(y));var A=((0<E.g.length?E.g[0]:E.h)>>>0).toString(T);if(E=v,R(E))return A+_;for(;6>A.length;)A="0"+A;_=A+_}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function R(T){if(T.h!=0)return!1;for(var y=0;y<T.g.length;y++)if(T.g[y]!=0)return!1;return!0}function C(T){return T.h==-1}n.l=function(T){return T=N(this,T),C(T)?-1:R(T)?0:1};function b(T){for(var y=T.g.length,E=[],_=0;_<y;_++)E[_]=~T.g[_];return new a(E,~T.h).add(m)}n.abs=function(){return C(this)?b(this):this},n.add=function(T){for(var y=Math.max(this.g.length,T.g.length),E=[],_=0,v=0;v<=y;v++){var A=_+(this.i(v)&65535)+(T.i(v)&65535),I=(A>>>16)+(this.i(v)>>>16)+(T.i(v)>>>16);_=I>>>16,A&=65535,I&=65535,E[v]=I<<16|A}return new a(E,E[E.length-1]&-2147483648?-1:0)};function N(T,y){return T.add(b(y))}n.j=function(T){if(R(this)||R(T))return p;if(C(this))return C(T)?b(this).j(b(T)):b(b(this).j(T));if(C(T))return b(this.j(b(T)));if(0>this.l(w)&&0>T.l(w))return d(this.m()*T.m());for(var y=this.g.length+T.g.length,E=[],_=0;_<2*y;_++)E[_]=0;for(_=0;_<this.g.length;_++)for(var v=0;v<T.g.length;v++){var A=this.i(_)>>>16,I=this.i(_)&65535,Ue=T.i(v)>>>16,He=T.i(v)&65535;E[2*_+2*v]+=I*He,M(E,2*_+2*v),E[2*_+2*v+1]+=A*He,M(E,2*_+2*v+1),E[2*_+2*v+1]+=I*Ue,M(E,2*_+2*v+1),E[2*_+2*v+2]+=A*Ue,M(E,2*_+2*v+2)}for(_=0;_<y;_++)E[_]=E[2*_+1]<<16|E[2*_];for(_=y;_<2*y;_++)E[_]=0;return new a(E,0)};function M(T,y){for(;(T[y]&65535)!=T[y];)T[y+1]+=T[y]>>>16,T[y]&=65535,y++}function O(T,y){this.g=T,this.h=y}function B(T,y){if(R(y))throw Error("division by zero");if(R(T))return new O(p,p);if(C(T))return y=B(b(T),y),new O(b(y.g),b(y.h));if(C(y))return y=B(T,b(y)),new O(b(y.g),y.h);if(30<T.g.length){if(C(T)||C(y))throw Error("slowDivide_ only works with positive integers.");for(var E=m,_=y;0>=_.l(T);)E=fe(E),_=fe(_);var v=Y(E,1),A=Y(_,1);for(_=Y(_,2),E=Y(E,2);!R(_);){var I=A.add(_);0>=I.l(T)&&(v=v.add(E),A=I),_=Y(_,1),E=Y(E,1)}return y=N(T,v.j(y)),new O(v,y)}for(v=p;0<=T.l(y);){for(E=Math.max(1,Math.floor(T.m()/y.m())),_=Math.ceil(Math.log(E)/Math.LN2),_=48>=_?1:Math.pow(2,_-48),A=d(E),I=A.j(y);C(I)||0<I.l(T);)E-=_,A=d(E),I=A.j(y);R(A)&&(A=m),v=v.add(A),T=N(T,I)}return new O(v,T)}n.A=function(T){return B(this,T).h},n.and=function(T){for(var y=Math.max(this.g.length,T.g.length),E=[],_=0;_<y;_++)E[_]=this.i(_)&T.i(_);return new a(E,this.h&T.h)},n.or=function(T){for(var y=Math.max(this.g.length,T.g.length),E=[],_=0;_<y;_++)E[_]=this.i(_)|T.i(_);return new a(E,this.h|T.h)},n.xor=function(T){for(var y=Math.max(this.g.length,T.g.length),E=[],_=0;_<y;_++)E[_]=this.i(_)^T.i(_);return new a(E,this.h^T.h)};function fe(T){for(var y=T.g.length+1,E=[],_=0;_<y;_++)E[_]=T.i(_)<<1|T.i(_-1)>>>31;return new a(E,T.h)}function Y(T,y){var E=y>>5;y%=32;for(var _=T.g.length-E,v=[],A=0;A<_;A++)v[A]=0<y?T.i(A+E)>>>y|T.i(A+E+1)<<32-y:T.i(A+E);return new a(v,T.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,od=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=f,on=a}).apply(typeof Al<"u"?Al:typeof self<"u"?self:typeof window<"u"?window:{});var js=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ad,Ur,cd,Ks,Ho,ld,ud,dd;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,h){return o==Array.prototype||o==Object.prototype||(o[u]=h.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof js=="object"&&js];for(var u=0;u<o.length;++u){var h=o[u];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var r=t(this);function s(o,u){if(u)e:{var h=r;o=o.split(".");for(var g=0;g<o.length-1;g++){var S=o[g];if(!(S in h))break e;h=h[S]}o=o[o.length-1],g=h[o],u=u(g),u!=g&&u!=null&&e(h,o,{configurable:!0,writable:!0,value:u})}}function i(o,u){o instanceof String&&(o+="");var h=0,g=!1,S={next:function(){if(!g&&h<o.length){var P=h++;return{value:u(P,o[P]),done:!1}}return g=!0,{done:!0,value:void 0}}};return S[Symbol.iterator]=function(){return S},S}s("Array.prototype.values",function(o){return o||function(){return i(this,function(u,h){return h})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},c=this||self;function l(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function d(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function f(o,u,h){return o.call.apply(o.bind,arguments)}function p(o,u,h){if(!o)throw Error();if(2<arguments.length){var g=Array.prototype.slice.call(arguments,2);return function(){var S=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(S,g),o.apply(u,S)}}return function(){return o.apply(u,arguments)}}function m(o,u,h){return m=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:p,m.apply(null,arguments)}function w(o,u){var h=Array.prototype.slice.call(arguments,1);return function(){var g=h.slice();return g.push.apply(g,arguments),o.apply(this,g)}}function R(o,u){function h(){}h.prototype=u.prototype,o.aa=u.prototype,o.prototype=new h,o.prototype.constructor=o,o.Qb=function(g,S,P){for(var L=Array(arguments.length-2),pe=2;pe<arguments.length;pe++)L[pe-2]=arguments[pe];return u.prototype[S].apply(g,L)}}function C(o){const u=o.length;if(0<u){const h=Array(u);for(let g=0;g<u;g++)h[g]=o[g];return h}return[]}function b(o,u){for(let h=1;h<arguments.length;h++){const g=arguments[h];if(l(g)){const S=o.length||0,P=g.length||0;o.length=S+P;for(let L=0;L<P;L++)o[S+L]=g[L]}else o.push(g)}}class N{constructor(u,h){this.i=u,this.j=h,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function M(o){return/^[\s\xa0]*$/.test(o)}function O(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function B(o){return B[" "](o),o}B[" "]=function(){};var fe=O().indexOf("Gecko")!=-1&&!(O().toLowerCase().indexOf("webkit")!=-1&&O().indexOf("Edge")==-1)&&!(O().indexOf("Trident")!=-1||O().indexOf("MSIE")!=-1)&&O().indexOf("Edge")==-1;function Y(o,u,h){for(const g in o)u.call(h,o[g],g,o)}function T(o,u){for(const h in o)u.call(void 0,o[h],h,o)}function y(o){const u={};for(const h in o)u[h]=o[h];return u}const E="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function _(o,u){let h,g;for(let S=1;S<arguments.length;S++){g=arguments[S];for(h in g)o[h]=g[h];for(let P=0;P<E.length;P++)h=E[P],Object.prototype.hasOwnProperty.call(g,h)&&(o[h]=g[h])}}function v(o){var u=1;o=o.split(":");const h=[];for(;0<u&&o.length;)h.push(o.shift()),u--;return o.length&&h.push(o.join(":")),h}function A(o){c.setTimeout(()=>{throw o},0)}function I(){var o=so;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class Ue{constructor(){this.h=this.g=null}add(u,h){const g=He.get();g.set(u,h),this.h?this.h.next=g:this.g=g,this.h=g}}var He=new N(()=>new zf,o=>o.reset());class zf{constructor(){this.next=this.g=this.h=null}set(u,h){this.h=u,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let Ir,Er=!1,so=new Ue,pc=()=>{const o=c.Promise.resolve(void 0);Ir=()=>{o.then(Hf)}};var Hf=()=>{for(var o;o=I();){try{o.h.call(o.g)}catch(h){A(h)}var u=He;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}Er=!1};function jt(){this.s=this.s,this.C=this.C}jt.prototype.s=!1,jt.prototype.ma=function(){this.s||(this.s=!0,this.N())},jt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function We(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}We.prototype.h=function(){this.defaultPrevented=!0};var Wf=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const h=()=>{};c.addEventListener("test",h,u),c.removeEventListener("test",h,u)}catch{}return o})();function wr(o,u){if(We.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var h=this.type=o.type,g=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(fe){e:{try{B(u.nodeName);var S=!0;break e}catch{}S=!1}S||(u=null)}}else h=="mouseover"?u=o.fromElement:h=="mouseout"&&(u=o.toElement);this.relatedTarget=u,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:Gf[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&wr.aa.h.call(this)}}R(wr,We);var Gf={2:"touch",3:"pen",4:"mouse"};wr.prototype.h=function(){wr.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Ts="closure_listenable_"+(1e6*Math.random()|0),Kf=0;function Qf(o,u,h,g,S){this.listener=o,this.proxy=null,this.src=u,this.type=h,this.capture=!!g,this.ha=S,this.key=++Kf,this.da=this.fa=!1}function bs(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function As(o){this.src=o,this.g={},this.h=0}As.prototype.add=function(o,u,h,g,S){var P=o.toString();o=this.g[P],o||(o=this.g[P]=[],this.h++);var L=oo(o,u,g,S);return-1<L?(u=o[L],h||(u.fa=!1)):(u=new Qf(u,this.src,P,!!g,S),u.fa=h,o.push(u)),u};function io(o,u){var h=u.type;if(h in o.g){var g=o.g[h],S=Array.prototype.indexOf.call(g,u,void 0),P;(P=0<=S)&&Array.prototype.splice.call(g,S,1),P&&(bs(u),o.g[h].length==0&&(delete o.g[h],o.h--))}}function oo(o,u,h,g){for(var S=0;S<o.length;++S){var P=o[S];if(!P.da&&P.listener==u&&P.capture==!!h&&P.ha==g)return S}return-1}var ao="closure_lm_"+(1e6*Math.random()|0),co={};function mc(o,u,h,g,S){if(Array.isArray(u)){for(var P=0;P<u.length;P++)mc(o,u[P],h,g,S);return null}return h=yc(h),o&&o[Ts]?o.K(u,h,d(g)?!!g.capture:!1,S):Jf(o,u,h,!1,g,S)}function Jf(o,u,h,g,S,P){if(!u)throw Error("Invalid event type");var L=d(S)?!!S.capture:!!S,pe=uo(o);if(pe||(o[ao]=pe=new As(o)),h=pe.add(u,h,g,L,P),h.proxy)return h;if(g=Yf(),h.proxy=g,g.src=o,g.listener=h,o.addEventListener)Wf||(S=L),S===void 0&&(S=!1),o.addEventListener(u.toString(),g,S);else if(o.attachEvent)o.attachEvent(_c(u.toString()),g);else if(o.addListener&&o.removeListener)o.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return h}function Yf(){function o(h){return u.call(o.src,o.listener,h)}const u=Xf;return o}function gc(o,u,h,g,S){if(Array.isArray(u))for(var P=0;P<u.length;P++)gc(o,u[P],h,g,S);else g=d(g)?!!g.capture:!!g,h=yc(h),o&&o[Ts]?(o=o.i,u=String(u).toString(),u in o.g&&(P=o.g[u],h=oo(P,h,g,S),-1<h&&(bs(P[h]),Array.prototype.splice.call(P,h,1),P.length==0&&(delete o.g[u],o.h--)))):o&&(o=uo(o))&&(u=o.g[u.toString()],o=-1,u&&(o=oo(u,h,g,S)),(h=-1<o?u[o]:null)&&lo(h))}function lo(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[Ts])io(u.i,o);else{var h=o.type,g=o.proxy;u.removeEventListener?u.removeEventListener(h,g,o.capture):u.detachEvent?u.detachEvent(_c(h),g):u.addListener&&u.removeListener&&u.removeListener(g),(h=uo(u))?(io(h,o),h.h==0&&(h.src=null,u[ao]=null)):bs(o)}}}function _c(o){return o in co?co[o]:co[o]="on"+o}function Xf(o,u){if(o.da)o=!0;else{u=new wr(u,this);var h=o.listener,g=o.ha||o.src;o.fa&&lo(o),o=h.call(g,u)}return o}function uo(o){return o=o[ao],o instanceof As?o:null}var ho="__closure_events_fn_"+(1e9*Math.random()>>>0);function yc(o){return typeof o=="function"?o:(o[ho]||(o[ho]=function(u){return o.handleEvent(u)}),o[ho])}function Ge(){jt.call(this),this.i=new As(this),this.M=this,this.F=null}R(Ge,jt),Ge.prototype[Ts]=!0,Ge.prototype.removeEventListener=function(o,u,h,g){gc(this,o,u,h,g)};function et(o,u){var h,g=o.F;if(g)for(h=[];g;g=g.F)h.push(g);if(o=o.M,g=u.type||u,typeof u=="string")u=new We(u,o);else if(u instanceof We)u.target=u.target||o;else{var S=u;u=new We(g,o),_(u,S)}if(S=!0,h)for(var P=h.length-1;0<=P;P--){var L=u.g=h[P];S=Ss(L,g,!0,u)&&S}if(L=u.g=o,S=Ss(L,g,!0,u)&&S,S=Ss(L,g,!1,u)&&S,h)for(P=0;P<h.length;P++)L=u.g=h[P],S=Ss(L,g,!1,u)&&S}Ge.prototype.N=function(){if(Ge.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var h=o.g[u],g=0;g<h.length;g++)bs(h[g]);delete o.g[u],o.h--}}this.F=null},Ge.prototype.K=function(o,u,h,g){return this.i.add(String(o),u,!1,h,g)},Ge.prototype.L=function(o,u,h,g){return this.i.add(String(o),u,!0,h,g)};function Ss(o,u,h,g){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var S=!0,P=0;P<u.length;++P){var L=u[P];if(L&&!L.da&&L.capture==h){var pe=L.listener,qe=L.ha||L.src;L.fa&&io(o.i,L),S=pe.call(qe,g)!==!1&&S}}return S&&!g.defaultPrevented}function vc(o,u,h){if(typeof o=="function")h&&(o=m(o,h));else if(o&&typeof o.handleEvent=="function")o=m(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:c.setTimeout(o,u||0)}function Ic(o){o.g=vc(()=>{o.g=null,o.i&&(o.i=!1,Ic(o))},o.l);const u=o.h;o.h=null,o.m.apply(null,u)}class Zf extends jt{constructor(u,h){super(),this.m=u,this.l=h,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:Ic(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Tr(o){jt.call(this),this.h=o,this.g={}}R(Tr,jt);var Ec=[];function wc(o){Y(o.g,function(u,h){this.g.hasOwnProperty(h)&&lo(u)},o),o.g={}}Tr.prototype.N=function(){Tr.aa.N.call(this),wc(this)},Tr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var fo=c.JSON.stringify,ep=c.JSON.parse,tp=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function po(){}po.prototype.h=null;function Tc(o){return o.h||(o.h=o.i())}function bc(){}var br={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function mo(){We.call(this,"d")}R(mo,We);function go(){We.call(this,"c")}R(go,We);var wn={},Ac=null;function Rs(){return Ac=Ac||new Ge}wn.La="serverreachability";function Sc(o){We.call(this,wn.La,o)}R(Sc,We);function Ar(o){const u=Rs();et(u,new Sc(u))}wn.STAT_EVENT="statevent";function Rc(o,u){We.call(this,wn.STAT_EVENT,o),this.stat=u}R(Rc,We);function tt(o){const u=Rs();et(u,new Rc(u,o))}wn.Ma="timingevent";function Cc(o,u){We.call(this,wn.Ma,o),this.size=u}R(Cc,We);function Sr(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},u)}function Rr(){this.g=!0}Rr.prototype.xa=function(){this.g=!1};function np(o,u,h,g,S,P){o.info(function(){if(o.g)if(P)for(var L="",pe=P.split("&"),qe=0;qe<pe.length;qe++){var oe=pe[qe].split("=");if(1<oe.length){var Ke=oe[0];oe=oe[1];var Qe=Ke.split("_");L=2<=Qe.length&&Qe[1]=="type"?L+(Ke+"="+oe+"&"):L+(Ke+"=redacted&")}}else L=null;else L=P;return"XMLHTTP REQ ("+g+") [attempt "+S+"]: "+u+`
`+h+`
`+L})}function rp(o,u,h,g,S,P,L){o.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+S+"]: "+u+`
`+h+`
`+P+" "+L})}function Un(o,u,h,g){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+ip(o,h)+(g?" "+g:"")})}function sp(o,u){o.info(function(){return"TIMEOUT: "+u})}Rr.prototype.info=function(){};function ip(o,u){if(!o.g)return u;if(!u)return null;try{var h=JSON.parse(u);if(h){for(o=0;o<h.length;o++)if(Array.isArray(h[o])){var g=h[o];if(!(2>g.length)){var S=g[1];if(Array.isArray(S)&&!(1>S.length)){var P=S[0];if(P!="noop"&&P!="stop"&&P!="close")for(var L=1;L<S.length;L++)S[L]=""}}}}return fo(h)}catch{return u}}var Cs={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Pc={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},_o;function Ps(){}R(Ps,po),Ps.prototype.g=function(){return new XMLHttpRequest},Ps.prototype.i=function(){return{}},_o=new Ps;function $t(o,u,h,g){this.j=o,this.i=u,this.l=h,this.R=g||1,this.U=new Tr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Dc}function Dc(){this.i=null,this.g="",this.h=!1}var kc={},yo={};function vo(o,u,h){o.L=1,o.v=Vs(Pt(u)),o.m=h,o.P=!0,Nc(o,null)}function Nc(o,u){o.F=Date.now(),Ds(o),o.A=Pt(o.v);var h=o.A,g=o.R;Array.isArray(g)||(g=[String(g)]),Wc(h.i,"t",g),o.C=0,h=o.j.J,o.h=new Dc,o.g=ul(o.j,h?u:null,!o.m),0<o.O&&(o.M=new Zf(m(o.Y,o,o.g),o.O)),u=o.U,h=o.g,g=o.ca;var S="readystatechange";Array.isArray(S)||(S&&(Ec[0]=S.toString()),S=Ec);for(var P=0;P<S.length;P++){var L=mc(h,S[P],g||u.handleEvent,!1,u.h||u);if(!L)break;u.g[L.key]=L}u=o.H?y(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),Ar(),np(o.i,o.u,o.A,o.l,o.R,o.m)}$t.prototype.ca=function(o){o=o.target;const u=this.M;u&&Dt(o)==3?u.j():this.Y(o)},$t.prototype.Y=function(o){try{if(o==this.g)e:{const Qe=Dt(this.g);var u=this.g.Ba();const jn=this.g.Z();if(!(3>Qe)&&(Qe!=3||this.g&&(this.h.h||this.g.oa()||Zc(this.g)))){this.J||Qe!=4||u==7||(u==8||0>=jn?Ar(3):Ar(2)),Io(this);var h=this.g.Z();this.X=h;t:if(Vc(this)){var g=Zc(this.g);o="";var S=g.length,P=Dt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Tn(this),Cr(this);var L="";break t}this.h.i=new c.TextDecoder}for(u=0;u<S;u++)this.h.h=!0,o+=this.h.i.decode(g[u],{stream:!(P&&u==S-1)});g.length=0,this.h.g+=o,this.C=0,L=this.h.g}else L=this.g.oa();if(this.o=h==200,rp(this.i,this.u,this.A,this.l,this.R,Qe,h),this.o){if(this.T&&!this.K){t:{if(this.g){var pe,qe=this.g;if((pe=qe.g?qe.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!M(pe)){var oe=pe;break t}}oe=null}if(h=oe)Un(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Eo(this,h);else{this.o=!1,this.s=3,tt(12),Tn(this),Cr(this);break e}}if(this.P){h=!0;let mt;for(;!this.J&&this.C<L.length;)if(mt=op(this,L),mt==yo){Qe==4&&(this.s=4,tt(14),h=!1),Un(this.i,this.l,null,"[Incomplete Response]");break}else if(mt==kc){this.s=4,tt(15),Un(this.i,this.l,L,"[Invalid Chunk]"),h=!1;break}else Un(this.i,this.l,mt,null),Eo(this,mt);if(Vc(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Qe!=4||L.length!=0||this.h.h||(this.s=1,tt(16),h=!1),this.o=this.o&&h,!h)Un(this.i,this.l,L,"[Invalid Chunked Response]"),Tn(this),Cr(this);else if(0<L.length&&!this.W){this.W=!0;var Ke=this.j;Ke.g==this&&Ke.ba&&!Ke.M&&(Ke.j.info("Great, no buffering proxy detected. Bytes received: "+L.length),Ro(Ke),Ke.M=!0,tt(11))}}else Un(this.i,this.l,L,null),Eo(this,L);Qe==4&&Tn(this),this.o&&!this.J&&(Qe==4?ol(this.j,this):(this.o=!1,Ds(this)))}else Tp(this.g),h==400&&0<L.indexOf("Unknown SID")?(this.s=3,tt(12)):(this.s=0,tt(13)),Tn(this),Cr(this)}}}catch{}finally{}};function Vc(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function op(o,u){var h=o.C,g=u.indexOf(`
`,h);return g==-1?yo:(h=Number(u.substring(h,g)),isNaN(h)?kc:(g+=1,g+h>u.length?yo:(u=u.slice(g,g+h),o.C=g+h,u)))}$t.prototype.cancel=function(){this.J=!0,Tn(this)};function Ds(o){o.S=Date.now()+o.I,Oc(o,o.I)}function Oc(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Sr(m(o.ba,o),u)}function Io(o){o.B&&(c.clearTimeout(o.B),o.B=null)}$t.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(sp(this.i,this.A),this.L!=2&&(Ar(),tt(17)),Tn(this),this.s=2,Cr(this)):Oc(this,this.S-o)};function Cr(o){o.j.G==0||o.J||ol(o.j,o)}function Tn(o){Io(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,wc(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function Eo(o,u){try{var h=o.j;if(h.G!=0&&(h.g==o||wo(h.h,o))){if(!o.K&&wo(h.h,o)&&h.G==3){try{var g=h.Da.g.parse(u)}catch{g=null}if(Array.isArray(g)&&g.length==3){var S=g;if(S[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<o.F)Us(h),Ls(h);else break e;So(h),tt(18)}}else h.za=S[1],0<h.za-h.T&&37500>S[2]&&h.F&&h.v==0&&!h.C&&(h.C=Sr(m(h.Za,h),6e3));if(1>=Lc(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else An(h,11)}else if((o.K||h.g==o)&&Us(h),!M(u))for(S=h.Da.g.parse(u),u=0;u<S.length;u++){let oe=S[u];if(h.T=oe[0],oe=oe[1],h.G==2)if(oe[0]=="c"){h.K=oe[1],h.ia=oe[2];const Ke=oe[3];Ke!=null&&(h.la=Ke,h.j.info("VER="+h.la));const Qe=oe[4];Qe!=null&&(h.Aa=Qe,h.j.info("SVER="+h.Aa));const jn=oe[5];jn!=null&&typeof jn=="number"&&0<jn&&(g=1.5*jn,h.L=g,h.j.info("backChannelRequestTimeoutMs_="+g)),g=h;const mt=o.g;if(mt){const Bs=mt.g?mt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Bs){var P=g.h;P.g||Bs.indexOf("spdy")==-1&&Bs.indexOf("quic")==-1&&Bs.indexOf("h2")==-1||(P.j=P.l,P.g=new Set,P.h&&(To(P,P.h),P.h=null))}if(g.D){const Co=mt.g?mt.g.getResponseHeader("X-HTTP-Session-Id"):null;Co&&(g.ya=Co,_e(g.I,g.D,Co))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-o.F,h.j.info("Handshake RTT: "+h.R+"ms")),g=h;var L=o;if(g.qa=ll(g,g.J?g.ia:null,g.W),L.K){Fc(g.h,L);var pe=L,qe=g.L;qe&&(pe.I=qe),pe.B&&(Io(pe),Ds(pe)),g.g=L}else sl(g);0<h.i.length&&Fs(h)}else oe[0]!="stop"&&oe[0]!="close"||An(h,7);else h.G==3&&(oe[0]=="stop"||oe[0]=="close"?oe[0]=="stop"?An(h,7):Ao(h):oe[0]!="noop"&&h.l&&h.l.ta(oe),h.v=0)}}Ar(4)}catch{}}var ap=class{constructor(o,u){this.g=o,this.map=u}};function Mc(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function xc(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Lc(o){return o.h?1:o.g?o.g.size:0}function wo(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function To(o,u){o.g?o.g.add(u):o.h=u}function Fc(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}Mc.prototype.cancel=function(){if(this.i=Uc(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function Uc(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(const h of o.g.values())u=u.concat(h.D);return u}return C(o.i)}function cp(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(l(o)){for(var u=[],h=o.length,g=0;g<h;g++)u.push(o[g]);return u}u=[],h=0;for(g in o)u[h++]=o[g];return u}function lp(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(l(o)||typeof o=="string"){var u=[];o=o.length;for(var h=0;h<o;h++)u.push(h);return u}u=[],h=0;for(const g in o)u[h++]=g;return u}}}function qc(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(l(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var h=lp(o),g=cp(o),S=g.length,P=0;P<S;P++)u.call(void 0,g[P],h&&h[P],o)}var Bc=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function up(o,u){if(o){o=o.split("&");for(var h=0;h<o.length;h++){var g=o[h].indexOf("="),S=null;if(0<=g){var P=o[h].substring(0,g);S=o[h].substring(g+1)}else P=o[h];u(P,S?decodeURIComponent(S.replace(/\+/g," ")):"")}}}function bn(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof bn){this.h=o.h,ks(this,o.j),this.o=o.o,this.g=o.g,Ns(this,o.s),this.l=o.l;var u=o.i,h=new kr;h.i=u.i,u.g&&(h.g=new Map(u.g),h.h=u.h),jc(this,h),this.m=o.m}else o&&(u=String(o).match(Bc))?(this.h=!1,ks(this,u[1]||"",!0),this.o=Pr(u[2]||""),this.g=Pr(u[3]||"",!0),Ns(this,u[4]),this.l=Pr(u[5]||"",!0),jc(this,u[6]||"",!0),this.m=Pr(u[7]||"")):(this.h=!1,this.i=new kr(null,this.h))}bn.prototype.toString=function(){var o=[],u=this.j;u&&o.push(Dr(u,$c,!0),":");var h=this.g;return(h||u=="file")&&(o.push("//"),(u=this.o)&&o.push(Dr(u,$c,!0),"@"),o.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&o.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(Dr(h,h.charAt(0)=="/"?fp:hp,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",Dr(h,mp)),o.join("")};function Pt(o){return new bn(o)}function ks(o,u,h){o.j=h?Pr(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function Ns(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function jc(o,u,h){u instanceof kr?(o.i=u,gp(o.i,o.h)):(h||(u=Dr(u,pp)),o.i=new kr(u,o.h))}function _e(o,u,h){o.i.set(u,h)}function Vs(o){return _e(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Pr(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Dr(o,u,h){return typeof o=="string"?(o=encodeURI(o).replace(u,dp),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function dp(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var $c=/[#\/\?@]/g,hp=/[#\?:]/g,fp=/[#\?]/g,pp=/[#\?@]/g,mp=/#/g;function kr(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function zt(o){o.g||(o.g=new Map,o.h=0,o.i&&up(o.i,function(u,h){o.add(decodeURIComponent(u.replace(/\+/g," ")),h)}))}n=kr.prototype,n.add=function(o,u){zt(this),this.i=null,o=qn(this,o);var h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(u),this.h+=1,this};function zc(o,u){zt(o),u=qn(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function Hc(o,u){return zt(o),u=qn(o,u),o.g.has(u)}n.forEach=function(o,u){zt(this),this.g.forEach(function(h,g){h.forEach(function(S){o.call(u,S,g,this)},this)},this)},n.na=function(){zt(this);const o=Array.from(this.g.values()),u=Array.from(this.g.keys()),h=[];for(let g=0;g<u.length;g++){const S=o[g];for(let P=0;P<S.length;P++)h.push(u[g])}return h},n.V=function(o){zt(this);let u=[];if(typeof o=="string")Hc(this,o)&&(u=u.concat(this.g.get(qn(this,o))));else{o=Array.from(this.g.values());for(let h=0;h<o.length;h++)u=u.concat(o[h])}return u},n.set=function(o,u){return zt(this),this.i=null,o=qn(this,o),Hc(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function Wc(o,u,h){zc(o,u),0<h.length&&(o.i=null,o.g.set(qn(o,u),C(h)),o.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],u=Array.from(this.g.keys());for(var h=0;h<u.length;h++){var g=u[h];const P=encodeURIComponent(String(g)),L=this.V(g);for(g=0;g<L.length;g++){var S=P;L[g]!==""&&(S+="="+encodeURIComponent(String(L[g]))),o.push(S)}}return this.i=o.join("&")};function qn(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function gp(o,u){u&&!o.j&&(zt(o),o.i=null,o.g.forEach(function(h,g){var S=g.toLowerCase();g!=S&&(zc(this,g),Wc(this,S,h))},o)),o.j=u}function _p(o,u){const h=new Rr;if(c.Image){const g=new Image;g.onload=w(Ht,h,"TestLoadImage: loaded",!0,u,g),g.onerror=w(Ht,h,"TestLoadImage: error",!1,u,g),g.onabort=w(Ht,h,"TestLoadImage: abort",!1,u,g),g.ontimeout=w(Ht,h,"TestLoadImage: timeout",!1,u,g),c.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=o}else u(!1)}function yp(o,u){const h=new Rr,g=new AbortController,S=setTimeout(()=>{g.abort(),Ht(h,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:g.signal}).then(P=>{clearTimeout(S),P.ok?Ht(h,"TestPingServer: ok",!0,u):Ht(h,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(S),Ht(h,"TestPingServer: error",!1,u)})}function Ht(o,u,h,g,S){try{S&&(S.onload=null,S.onerror=null,S.onabort=null,S.ontimeout=null),g(h)}catch{}}function vp(){this.g=new tp}function Ip(o,u,h){const g=h||"";try{qc(o,function(S,P){let L=S;d(S)&&(L=fo(S)),u.push(g+P+"="+encodeURIComponent(L))})}catch(S){throw u.push(g+"type="+encodeURIComponent("_badmap")),S}}function Os(o){this.l=o.Ub||null,this.j=o.eb||!1}R(Os,po),Os.prototype.g=function(){return new Ms(this.l,this.j)},Os.prototype.i=(function(o){return function(){return o}})({});function Ms(o,u){Ge.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}R(Ms,Ge),n=Ms.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,Vr(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||c).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Nr(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Vr(this)),this.g&&(this.readyState=3,Vr(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Gc(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Gc(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?Nr(this):Vr(this),this.readyState==3&&Gc(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Nr(this))},n.Qa=function(o){this.g&&(this.response=o,Nr(this))},n.ga=function(){this.g&&Nr(this)};function Nr(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Vr(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],u=this.h.entries();for(var h=u.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=u.next();return o.join(`\r
`)};function Vr(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Ms.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Kc(o){let u="";return Y(o,function(h,g){u+=g,u+=":",u+=h,u+=`\r
`}),u}function bo(o,u,h){e:{for(g in h){var g=!1;break e}g=!0}g||(h=Kc(h),typeof o=="string"?h!=null&&encodeURIComponent(String(h)):_e(o,u,h))}function Ae(o){Ge.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}R(Ae,Ge);var Ep=/^https?$/i,wp=["POST","PUT"];n=Ae.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,h,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():_o.g(),this.v=this.o?Tc(this.o):Tc(_o),this.g.onreadystatechange=m(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(P){Qc(this,P);return}if(o=h||"",h=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var S in g)h.set(S,g[S]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(const P of g.keys())h.set(P,g.get(P));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(h.keys()).find(P=>P.toLowerCase()=="content-type"),S=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(wp,u,void 0))||g||S||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[P,L]of h)this.g.setRequestHeader(P,L);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Xc(this),this.u=!0,this.g.send(o),this.u=!1}catch(P){Qc(this,P)}};function Qc(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,Jc(o),xs(o)}function Jc(o){o.A||(o.A=!0,et(o,"complete"),et(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,et(this,"complete"),et(this,"abort"),xs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),xs(this,!0)),Ae.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Yc(this):this.bb())},n.bb=function(){Yc(this)};function Yc(o){if(o.h&&typeof a<"u"&&(!o.v[1]||Dt(o)!=4||o.Z()!=2)){if(o.u&&Dt(o)==4)vc(o.Ea,0,o);else if(et(o,"readystatechange"),Dt(o)==4){o.h=!1;try{const L=o.Z();e:switch(L){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var h;if(!(h=u)){var g;if(g=L===0){var S=String(o.D).match(Bc)[1]||null;!S&&c.self&&c.self.location&&(S=c.self.location.protocol.slice(0,-1)),g=!Ep.test(S?S.toLowerCase():"")}h=g}if(h)et(o,"complete"),et(o,"success");else{o.m=6;try{var P=2<Dt(o)?o.g.statusText:""}catch{P=""}o.l=P+" ["+o.Z()+"]",Jc(o)}}finally{xs(o)}}}}function xs(o,u){if(o.g){Xc(o);const h=o.g,g=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||et(o,"ready");try{h.onreadystatechange=g}catch{}}}function Xc(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function Dt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<Dt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),ep(u)}};function Zc(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Tp(o){const u={};o=(o.g&&2<=Dt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<o.length;g++){if(M(o[g]))continue;var h=v(o[g]);const S=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();const P=u[S]||[];u[S]=P,P.push(h)}T(u,function(g){return g.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Or(o,u,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||u}function el(o){this.Aa=0,this.i=[],this.j=new Rr,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Or("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Or("baseRetryDelayMs",5e3,o),this.cb=Or("retryDelaySeedMs",1e4,o),this.Wa=Or("forwardChannelMaxRetries",2,o),this.wa=Or("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Mc(o&&o.concurrentRequestLimit),this.Da=new vp,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=el.prototype,n.la=8,n.G=1,n.connect=function(o,u,h,g){tt(0),this.W=o,this.H=u||{},h&&g!==void 0&&(this.H.OSID=h,this.H.OAID=g),this.F=this.X,this.I=ll(this,null,this.W),Fs(this)};function Ao(o){if(tl(o),o.G==3){var u=o.U++,h=Pt(o.I);if(_e(h,"SID",o.K),_e(h,"RID",u),_e(h,"TYPE","terminate"),Mr(o,h),u=new $t(o,o.j,u),u.L=2,u.v=Vs(Pt(h)),h=!1,c.navigator&&c.navigator.sendBeacon)try{h=c.navigator.sendBeacon(u.v.toString(),"")}catch{}!h&&c.Image&&(new Image().src=u.v,h=!0),h||(u.g=ul(u.j,null),u.g.ea(u.v)),u.F=Date.now(),Ds(u)}cl(o)}function Ls(o){o.g&&(Ro(o),o.g.cancel(),o.g=null)}function tl(o){Ls(o),o.u&&(c.clearTimeout(o.u),o.u=null),Us(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function Fs(o){if(!xc(o.h)&&!o.s){o.s=!0;var u=o.Ga;Ir||pc(),Er||(Ir(),Er=!0),so.add(u,o),o.B=0}}function bp(o,u){return Lc(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Sr(m(o.Ga,o,u),al(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const S=new $t(this,this.j,o);let P=this.o;if(this.S&&(P?(P=y(P),_(P,this.S)):P=this.S),this.m!==null||this.O||(S.H=P,P=null),this.P)e:{for(var u=0,h=0;h<this.i.length;h++){t:{var g=this.i[h];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(u+=g,4096<u){u=h;break e}if(u===4096||h===this.i.length-1){u=h+1;break e}}u=1e3}else u=1e3;u=rl(this,S,u),h=Pt(this.I),_e(h,"RID",o),_e(h,"CVER",22),this.D&&_e(h,"X-HTTP-Session-Id",this.D),Mr(this,h),P&&(this.O?u="headers="+encodeURIComponent(String(Kc(P)))+"&"+u:this.m&&bo(h,this.m,P)),To(this.h,S),this.Ua&&_e(h,"TYPE","init"),this.P?(_e(h,"$req",u),_e(h,"SID","null"),S.T=!0,vo(S,h,null)):vo(S,h,u),this.G=2}}else this.G==3&&(o?nl(this,o):this.i.length==0||xc(this.h)||nl(this))};function nl(o,u){var h;u?h=u.l:h=o.U++;const g=Pt(o.I);_e(g,"SID",o.K),_e(g,"RID",h),_e(g,"AID",o.T),Mr(o,g),o.m&&o.o&&bo(g,o.m,o.o),h=new $t(o,o.j,h,o.B+1),o.m===null&&(h.H=o.o),u&&(o.i=u.D.concat(o.i)),u=rl(o,h,1e3),h.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),To(o.h,h),vo(h,g,u)}function Mr(o,u){o.H&&Y(o.H,function(h,g){_e(u,g,h)}),o.l&&qc({},function(h,g){_e(u,g,h)})}function rl(o,u,h){h=Math.min(o.i.length,h);var g=o.l?m(o.l.Na,o.l,o):null;e:{var S=o.i;let P=-1;for(;;){const L=["count="+h];P==-1?0<h?(P=S[0].g,L.push("ofs="+P)):P=0:L.push("ofs="+P);let pe=!0;for(let qe=0;qe<h;qe++){let oe=S[qe].g;const Ke=S[qe].map;if(oe-=P,0>oe)P=Math.max(0,S[qe].g-100),pe=!1;else try{Ip(Ke,L,"req"+oe+"_")}catch{g&&g(Ke)}}if(pe){g=L.join("&");break e}}}return o=o.i.splice(0,h),u.D=o,g}function sl(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;Ir||pc(),Er||(Ir(),Er=!0),so.add(u,o),o.v=0}}function So(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Sr(m(o.Fa,o),al(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,il(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Sr(m(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,tt(10),Ls(this),il(this))};function Ro(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function il(o){o.g=new $t(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=Pt(o.qa);_e(u,"RID","rpc"),_e(u,"SID",o.K),_e(u,"AID",o.T),_e(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&_e(u,"TO",o.ja),_e(u,"TYPE","xmlhttp"),Mr(o,u),o.m&&o.o&&bo(u,o.m,o.o),o.L&&(o.g.I=o.L);var h=o.g;o=o.ia,h.L=1,h.v=Vs(Pt(u)),h.m=null,h.P=!0,Nc(h,o)}n.Za=function(){this.C!=null&&(this.C=null,Ls(this),So(this),tt(19))};function Us(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function ol(o,u){var h=null;if(o.g==u){Us(o),Ro(o),o.g=null;var g=2}else if(wo(o.h,u))h=u.D,Fc(o.h,u),g=1;else return;if(o.G!=0){if(u.o)if(g==1){h=u.m?u.m.length:0,u=Date.now()-u.F;var S=o.B;g=Rs(),et(g,new Cc(g,h)),Fs(o)}else sl(o);else if(S=u.s,S==3||S==0&&0<u.X||!(g==1&&bp(o,u)||g==2&&So(o)))switch(h&&0<h.length&&(u=o.h,u.i=u.i.concat(h)),S){case 1:An(o,5);break;case 4:An(o,10);break;case 3:An(o,6);break;default:An(o,2)}}}function al(o,u){let h=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(h*=2),h*u}function An(o,u){if(o.j.info("Error code "+u),u==2){var h=m(o.fb,o),g=o.Xa;const S=!g;g=new bn(g||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||ks(g,"https"),Vs(g),S?_p(g.toString(),h):yp(g.toString(),h)}else tt(2);o.G=0,o.l&&o.l.sa(u),cl(o),tl(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),tt(2)):(this.j.info("Failed to ping google.com"),tt(1))};function cl(o){if(o.G=0,o.ka=[],o.l){const u=Uc(o.h);(u.length!=0||o.i.length!=0)&&(b(o.ka,u),b(o.ka,o.i),o.h.i.length=0,C(o.i),o.i.length=0),o.l.ra()}}function ll(o,u,h){var g=h instanceof bn?Pt(h):new bn(h);if(g.g!="")u&&(g.g=u+"."+g.g),Ns(g,g.s);else{var S=c.location;g=S.protocol,u=u?u+"."+S.hostname:S.hostname,S=+S.port;var P=new bn(null);g&&ks(P,g),u&&(P.g=u),S&&Ns(P,S),h&&(P.l=h),g=P}return h=o.D,u=o.ya,h&&u&&_e(g,h,u),_e(g,"VER",o.la),Mr(o,g),g}function ul(o,u,h){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new Ae(new Os({eb:h})):new Ae(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function dl(){}n=dl.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function qs(){}qs.prototype.g=function(o,u){return new ct(o,u)};function ct(o,u){Ge.call(this),this.g=new el(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!M(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!M(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new Bn(this)}R(ct,Ge),ct.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},ct.prototype.close=function(){Ao(this.g)},ct.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.u&&(h={},h.__data__=fo(o),o=h);u.i.push(new ap(u.Ya++,o)),u.G==3&&Fs(u)},ct.prototype.N=function(){this.g.l=null,delete this.j,Ao(this.g),delete this.g,ct.aa.N.call(this)};function hl(o){mo.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(const h in u){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}R(hl,mo);function fl(){go.call(this),this.status=1}R(fl,go);function Bn(o){this.g=o}R(Bn,dl),Bn.prototype.ua=function(){et(this.g,"a")},Bn.prototype.ta=function(o){et(this.g,new hl(o))},Bn.prototype.sa=function(o){et(this.g,new fl)},Bn.prototype.ra=function(){et(this.g,"b")},qs.prototype.createWebChannel=qs.prototype.g,ct.prototype.send=ct.prototype.o,ct.prototype.open=ct.prototype.m,ct.prototype.close=ct.prototype.close,dd=function(){return new qs},ud=function(){return Rs()},ld=wn,Ho={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Cs.NO_ERROR=0,Cs.TIMEOUT=8,Cs.HTTP_ERROR=6,Ks=Cs,Pc.COMPLETE="complete",cd=Pc,bc.EventType=br,br.OPEN="a",br.CLOSE="b",br.ERROR="c",br.MESSAGE="d",Ge.prototype.listen=Ge.prototype.K,Ur=bc,Ae.prototype.listenOnce=Ae.prototype.L,Ae.prototype.getLastError=Ae.prototype.Ka,Ae.prototype.getLastErrorCode=Ae.prototype.Ba,Ae.prototype.getStatus=Ae.prototype.Z,Ae.prototype.getResponseJson=Ae.prototype.Oa,Ae.prototype.getResponseText=Ae.prototype.oa,Ae.prototype.send=Ae.prototype.ea,Ae.prototype.setWithCredentials=Ae.prototype.Ha,ad=Ae}).apply(typeof js<"u"?js:typeof self<"u"?self:typeof window<"u"?window:{});const Sl="@firebase/firestore",Rl="4.8.0";/**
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
 */class Ye{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Ye.UNAUTHENTICATED=new Ye(null),Ye.GOOGLE_CREDENTIALS=new Ye("google-credentials-uid"),Ye.FIRST_PARTY=new Ye("first-party-uid"),Ye.MOCK_USER=new Ye("mock-user");/**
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
 */let fr="11.10.0";/**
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
 */const kn=new ha("@firebase/firestore");function $n(){return kn.logLevel}function U(n,...e){if(kn.logLevel<=Z.DEBUG){const t=e.map(ma);kn.debug(`Firestore (${fr}): ${n}`,...t)}}function xt(n,...e){if(kn.logLevel<=Z.ERROR){const t=e.map(ma);kn.error(`Firestore (${fr}): ${n}`,...t)}}function ln(n,...e){if(kn.logLevel<=Z.WARN){const t=e.map(ma);kn.warn(`Firestore (${fr}): ${n}`,...t)}}function ma(n){if(typeof n=="string")return n;try{/**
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
*/return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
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
 */function H(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,hd(n,r,t)}function hd(n,e,t){let r=`FIRESTORE (${fr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw xt(r),new Error(r)}function se(n,e,t,r){let s="Unexpected state";typeof t=="string"?s=t:r=t,n||hd(e,s,r)}function Q(n,e){return n}/**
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
 */const k={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class x extends Ut{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Et{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class fd{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class cg{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ye.UNAUTHENTICATED)))}shutdown(){}}class lg{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class ug{constructor(e){this.t=e,this.currentUser=Ye.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){se(this.o===void 0,42304);let r=this.i;const s=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let i=new Et;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Et,e.enqueueRetryable((()=>s(this.currentUser)))};const a=()=>{const l=i;e.enqueueRetryable((async()=>{await l.promise,await s(this.currentUser)}))},c=l=>{U("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(U("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Et)}}),0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(U("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(se(typeof r.accessToken=="string",31837,{l:r}),new fd(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return se(e===null||typeof e=="string",2055,{h:e}),new Ye(e)}}class dg{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Ye.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class hg{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new dg(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ye.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Cl{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class fg{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,ft(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){se(this.o===void 0,3512);const r=i=>{i.error!=null&&U("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const a=i.token!==this.m;return this.m=i.token,U("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>r(i)))};const s=i=>{U("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):U("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Cl(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(se(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Cl(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function pg(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */function pd(){return new TextEncoder}/**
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
 */class ga{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=pg(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%62))}return r}}function X(n,e){return n<e?-1:n>e?1:0}function Wo(n,e){let t=0;for(;t<n.length&&t<e.length;){const r=n.codePointAt(t),s=e.codePointAt(t);if(r!==s){if(r<128&&s<128)return X(r,s);{const i=pd(),a=mg(i.encode(Pl(n,t)),i.encode(Pl(e,t)));return a!==0?a:X(r,s)}}t+=r>65535?2:1}return X(n.length,e.length)}function Pl(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function mg(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return X(n[t],e[t]);return X(n.length,e.length)}function ir(n,e,t){return n.length===e.length&&n.every(((r,s)=>t(r,e[s])))}/**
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
 */const Dl="__name__";class It{constructor(e,t,r){t===void 0?t=0:t>e.length&&H(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&H(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return It.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof It?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=It.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return X(e.length,t.length)}static compareSegments(e,t){const r=It.isNumericId(e),s=It.isNumericId(t);return r&&!s?-1:!r&&s?1:r&&s?It.extractNumericId(e).compare(It.extractNumericId(t)):Wo(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return on.fromString(e.substring(4,e.length-2))}}class de extends It{construct(e,t,r){return new de(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new x(k.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((s=>s.length>0)))}return new de(t)}static emptyPath(){return new de([])}}const gg=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class $e extends It{construct(e,t,r){return new $e(e,t,r)}static isValidIdentifier(e){return gg.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),$e.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Dl}static keyField(){return new $e([Dl])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new x(k.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let a=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new x(k.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new x(k.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else c==="`"?(a=!a,s++):c!=="."||a?(r+=c,s++):(i(),s++)}if(i(),a)throw new x(k.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new $e(t)}static emptyPath(){return new $e([])}}/**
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
 */class ${constructor(e){this.path=e}static fromPath(e){return new $(de.fromString(e))}static fromName(e){return new $(de.fromString(e).popFirst(5))}static empty(){return new $(de.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&de.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return de.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new $(new de(e.slice()))}}/**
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
 */function md(n,e,t){if(!t)throw new x(k.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function _g(n,e,t,r){if(e===!0&&r===!0)throw new x(k.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function kl(n){if(!$.isDocumentKey(n))throw new x(k.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Nl(n){if($.isDocumentKey(n))throw new x(k.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function gd(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Li(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":H(12329,{type:typeof n})}function pt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new x(k.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Li(n);throw new x(k.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function Ne(n,e){const t={typeString:n};return e&&(t.value=e),t}function ls(n,e){if(!gd(n))throw new x(k.INVALID_ARGUMENT,"JSON must be an object");let t;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}const a=n[r];if(s&&typeof a!==s){t=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&a!==i.value){t=`Expected '${r}' field to equal '${i.value}'`;break}}if(t)throw new x(k.INVALID_ARGUMENT,t);return!0}/**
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
 */const Vl=-62135596800,Ol=1e6;class ye{static now(){return ye.fromMillis(Date.now())}static fromDate(e){return ye.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Ol);return new ye(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new x(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new x(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Vl)throw new x(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new x(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Ol}_compareTo(e){return this.seconds===e.seconds?X(this.nanoseconds,e.nanoseconds):X(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:ye._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ls(e,ye._jsonSchema))return new ye(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Vl;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}ye._jsonSchemaVersion="firestore/timestamp/1.0",ye._jsonSchema={type:Ne("string",ye._jsonSchemaVersion),seconds:Ne("number"),nanoseconds:Ne("number")};/**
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
 */class W{static fromTimestamp(e){return new W(e)}static min(){return new W(new ye(0,0))}static max(){return new W(new ye(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Yr=-1;function yg(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=W.fromTimestamp(r===1e9?new ye(t+1,0):new ye(t,r));return new un(s,$.empty(),e)}function vg(n){return new un(n.readTime,n.key,Yr)}class un{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new un(W.min(),$.empty(),Yr)}static max(){return new un(W.max(),$.empty(),Yr)}}function Ig(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=$.comparator(n.documentKey,e.documentKey),t!==0?t:X(n.largestBatchId,e.largestBatchId))}/**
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
 */const Eg="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class wg{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function pr(n){if(n.code!==k.FAILED_PRECONDITION||n.message!==Eg)throw n;U("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class V{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&H(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new V(((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof V?t:V.resolve(t)}catch(t){return V.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):V.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):V.reject(t)}static resolve(e){return new V(((t,r)=>{t(e)}))}static reject(e){return new V(((t,r)=>{r(e)}))}static waitFor(e){return new V(((t,r)=>{let s=0,i=0,a=!1;e.forEach((c=>{++s,c.next((()=>{++i,a&&i===s&&t()}),(l=>r(l)))})),a=!0,i===s&&t()}))}static or(e){let t=V.resolve(!1);for(const r of e)t=t.next((s=>s?V.resolve(s):r()));return t}static forEach(e,t){const r=[];return e.forEach(((s,i)=>{r.push(t.call(this,s,i))})),this.waitFor(r)}static mapArray(e,t){return new V(((r,s)=>{const i=e.length,a=new Array(i);let c=0;for(let l=0;l<i;l++){const d=l;t(e[d]).next((f=>{a[d]=f,++c,c===i&&r(a)}),(f=>s(f)))}}))}static doWhile(e,t){return new V(((r,s)=>{const i=()=>{e()===!0?t().next((()=>{i()}),s):r()};i()}))}}function Tg(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function mr(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class Fi{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}Fi.ue=-1;/**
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
 */const _a=-1;function us(n){return n==null}function ui(n){return n===0&&1/n==-1/0}function bg(n){return typeof n=="number"&&Number.isInteger(n)&&!ui(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const _d="";function Ag(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Ml(e)),e=Sg(n.get(t),e);return Ml(e)}function Sg(n,e){let t=e;const r=n.length;for(let s=0;s<r;s++){const i=n.charAt(s);switch(i){case"\0":t+="";break;case _d:t+="";break;default:t+=i}}return t}function Ml(n){return n+_d+""}/**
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
 */function xl(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function gn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function yd(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class be{constructor(e,t){this.comparator=e,this.root=t||je.EMPTY}insert(e,t){return new be(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,je.BLACK,null,null))}remove(e){return new be(this.comparator,this.root.remove(e,this.comparator).copy(null,null,je.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new $s(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new $s(this.root,e,this.comparator,!1)}getReverseIterator(){return new $s(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new $s(this.root,e,this.comparator,!0)}}class $s{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class je{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??je.RED,this.left=s??je.EMPTY,this.right=i??je.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new je(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return je.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return je.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,je.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,je.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw H(43730,{key:this.key,value:this.value});if(this.right.isRed())throw H(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw H(27949);return e+(this.isRed()?0:1)}}je.EMPTY=null,je.RED=!0,je.BLACK=!1;je.EMPTY=new class{constructor(){this.size=0}get key(){throw H(57766)}get value(){throw H(16141)}get color(){throw H(16727)}get left(){throw H(29726)}get right(){throw H(36894)}copy(e,t,r,s,i){return this}insert(e,t,r){return new je(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Oe{constructor(e){this.comparator=e,this.data=new be(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Ll(this.data.getIterator())}getIteratorFrom(e){return new Ll(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof Oe)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new Oe(this.comparator);return t.data=e,t}}class Ll{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class ut{constructor(e){this.fields=e,e.sort($e.comparator)}static empty(){return new ut([])}unionWith(e){let t=new Oe($e.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new ut(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ir(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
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
 */class vd extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class ze{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new vd("Invalid base64 string: "+i):i}})(e);return new ze(t)}static fromUint8Array(e){const t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new ze(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return X(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}ze.EMPTY_BYTE_STRING=new ze("");const Rg=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function dn(n){if(se(!!n,39018),typeof n=="string"){let e=0;const t=Rg.exec(n);if(se(!!t,46558,{timestamp:n}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ce(n.seconds),nanos:Ce(n.nanos)}}function Ce(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function hn(n){return typeof n=="string"?ze.fromBase64String(n):ze.fromUint8Array(n)}/**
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
 */const Id="server_timestamp",Ed="__type__",wd="__previous_value__",Td="__local_write_time__";function Ui(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Ed])===null||t===void 0?void 0:t.stringValue)===Id}function qi(n){const e=n.mapValue.fields[wd];return Ui(e)?qi(e):e}function Xr(n){const e=dn(n.mapValue.fields[Td].timestampValue);return new ye(e.seconds,e.nanos)}/**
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
 */class Cg{constructor(e,t,r,s,i,a,c,l,d,f){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=d,this.isUsingEmulator=f}}const di="(default)";class Zr{constructor(e,t){this.projectId=e,this.database=t||di}static empty(){return new Zr("","")}get isDefaultDatabase(){return this.database===di}isEqual(e){return e instanceof Zr&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const bd="__type__",Pg="__max__",zs={mapValue:{}},Ad="__vector__",hi="value";function fn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Ui(n)?4:kg(n)?9007199254740991:Dg(n)?10:11:H(28295,{value:n})}function Ct(n,e){if(n===e)return!0;const t=fn(n);if(t!==fn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Xr(n).isEqual(Xr(e));case 3:return(function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const a=dn(s.timestampValue),c=dn(i.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(s,i){return hn(s.bytesValue).isEqual(hn(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(s,i){return Ce(s.geoPointValue.latitude)===Ce(i.geoPointValue.latitude)&&Ce(s.geoPointValue.longitude)===Ce(i.geoPointValue.longitude)})(n,e);case 2:return(function(s,i){if("integerValue"in s&&"integerValue"in i)return Ce(s.integerValue)===Ce(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const a=Ce(s.doubleValue),c=Ce(i.doubleValue);return a===c?ui(a)===ui(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return ir(n.arrayValue.values||[],e.arrayValue.values||[],Ct);case 10:case 11:return(function(s,i){const a=s.mapValue.fields||{},c=i.mapValue.fields||{};if(xl(a)!==xl(c))return!1;for(const l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!Ct(a[l],c[l])))return!1;return!0})(n,e);default:return H(52216,{left:n})}}function es(n,e){return(n.values||[]).find((t=>Ct(t,e)))!==void 0}function or(n,e){if(n===e)return 0;const t=fn(n),r=fn(e);if(t!==r)return X(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return X(n.booleanValue,e.booleanValue);case 2:return(function(i,a){const c=Ce(i.integerValue||i.doubleValue),l=Ce(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return Fl(n.timestampValue,e.timestampValue);case 4:return Fl(Xr(n),Xr(e));case 5:return Wo(n.stringValue,e.stringValue);case 6:return(function(i,a){const c=hn(i),l=hn(a);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(i,a){const c=i.split("/"),l=a.split("/");for(let d=0;d<c.length&&d<l.length;d++){const f=X(c[d],l[d]);if(f!==0)return f}return X(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,a){const c=X(Ce(i.latitude),Ce(a.latitude));return c!==0?c:X(Ce(i.longitude),Ce(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Ul(n.arrayValue,e.arrayValue);case 10:return(function(i,a){var c,l,d,f;const p=i.fields||{},m=a.fields||{},w=(c=p[hi])===null||c===void 0?void 0:c.arrayValue,R=(l=m[hi])===null||l===void 0?void 0:l.arrayValue,C=X(((d=w==null?void 0:w.values)===null||d===void 0?void 0:d.length)||0,((f=R==null?void 0:R.values)===null||f===void 0?void 0:f.length)||0);return C!==0?C:Ul(w,R)})(n.mapValue,e.mapValue);case 11:return(function(i,a){if(i===zs.mapValue&&a===zs.mapValue)return 0;if(i===zs.mapValue)return 1;if(a===zs.mapValue)return-1;const c=i.fields||{},l=Object.keys(c),d=a.fields||{},f=Object.keys(d);l.sort(),f.sort();for(let p=0;p<l.length&&p<f.length;++p){const m=Wo(l[p],f[p]);if(m!==0)return m;const w=or(c[l[p]],d[f[p]]);if(w!==0)return w}return X(l.length,f.length)})(n.mapValue,e.mapValue);default:throw H(23264,{le:t})}}function Fl(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return X(n,e);const t=dn(n),r=dn(e),s=X(t.seconds,r.seconds);return s!==0?s:X(t.nanos,r.nanos)}function Ul(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=or(t[s],r[s]);if(i)return i}return X(t.length,r.length)}function ar(n){return Go(n)}function Go(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=dn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return hn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return $.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=Go(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const a of r)i?i=!1:s+=",",s+=`${a}:${Go(t.fields[a])}`;return s+"}"})(n.mapValue):H(61005,{value:n})}function Qs(n){switch(fn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=qi(n);return e?16+Qs(e):16;case 5:return 2*n.stringValue.length;case 6:return hn(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((s,i)=>s+Qs(i)),0)})(n.arrayValue);case 10:case 11:return(function(r){let s=0;return gn(r.fields,((i,a)=>{s+=i.length+Qs(a)})),s})(n.mapValue);default:throw H(13486,{value:n})}}function fi(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Ko(n){return!!n&&"integerValue"in n}function ya(n){return!!n&&"arrayValue"in n}function ql(n){return!!n&&"nullValue"in n}function Bl(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Js(n){return!!n&&"mapValue"in n}function Dg(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[bd])===null||t===void 0?void 0:t.stringValue)===Ad}function Hr(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return gn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Hr(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Hr(n.arrayValue.values[t]);return e}return Object.assign({},n)}function kg(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Pg}/**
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
 */class rt{constructor(e){this.value=e}static empty(){return new rt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Js(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Hr(t)}setAll(e){let t=$e.emptyPath(),r={},s=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,s),r={},s=[],t=c.popLast()}a?r[c.lastSegment()]=Hr(a):s.push(c.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());Js(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Ct(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Js(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){gn(t,((s,i)=>e[s]=i));for(const s of r)delete e[s]}clone(){return new rt(Hr(this.value))}}function Sd(n){const e=[];return gn(n.fields,((t,r)=>{const s=new $e([t]);if(Js(r)){const i=Sd(r.mapValue).fields;if(i.length===0)e.push(s);else for(const a of i)e.push(s.child(a))}else e.push(s)})),new ut(e)}/**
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
 */class xe{constructor(e,t,r,s,i,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new xe(e,0,W.min(),W.min(),W.min(),rt.empty(),0)}static newFoundDocument(e,t,r,s){return new xe(e,1,t,W.min(),r,s,0)}static newNoDocument(e,t){return new xe(e,2,t,W.min(),W.min(),rt.empty(),0)}static newUnknownDocument(e,t){return new xe(e,3,t,W.min(),W.min(),rt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(W.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=rt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=rt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=W.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof xe&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new xe(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class cr{constructor(e,t){this.position=e,this.inclusive=t}}function jl(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],a=n.position[s];if(i.field.isKeyField()?r=$.comparator($.fromName(a.referenceValue),t.key):r=or(a,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function $l(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Ct(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class pi{constructor(e,t="asc"){this.field=e,this.dir=t}}function Ng(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Rd{}class ke extends Rd{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Og(e,t,r):t==="array-contains"?new Lg(e,r):t==="in"?new Fg(e,r):t==="not-in"?new Ug(e,r):t==="array-contains-any"?new qg(e,r):new ke(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Mg(e,r):new xg(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(or(t,this.value)):t!==null&&fn(this.value)===fn(t)&&this.matchesComparison(or(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return H(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class yt extends Rd{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new yt(e,t)}matches(e){return Cd(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function Cd(n){return n.op==="and"}function Pd(n){return Vg(n)&&Cd(n)}function Vg(n){for(const e of n.filters)if(e instanceof yt)return!1;return!0}function Qo(n){if(n instanceof ke)return n.field.canonicalString()+n.op.toString()+ar(n.value);if(Pd(n))return n.filters.map((e=>Qo(e))).join(",");{const e=n.filters.map((t=>Qo(t))).join(",");return`${n.op}(${e})`}}function Dd(n,e){return n instanceof ke?(function(r,s){return s instanceof ke&&r.op===s.op&&r.field.isEqual(s.field)&&Ct(r.value,s.value)})(n,e):n instanceof yt?(function(r,s){return s instanceof yt&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce(((i,a,c)=>i&&Dd(a,s.filters[c])),!0):!1})(n,e):void H(19439)}function kd(n){return n instanceof ke?(function(t){return`${t.field.canonicalString()} ${t.op} ${ar(t.value)}`})(n):n instanceof yt?(function(t){return t.op.toString()+" {"+t.getFilters().map(kd).join(" ,")+"}"})(n):"Filter"}class Og extends ke{constructor(e,t,r){super(e,t,r),this.key=$.fromName(r.referenceValue)}matches(e){const t=$.comparator(e.key,this.key);return this.matchesComparison(t)}}class Mg extends ke{constructor(e,t){super(e,"in",t),this.keys=Nd("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class xg extends ke{constructor(e,t){super(e,"not-in",t),this.keys=Nd("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Nd(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>$.fromName(r.referenceValue)))}class Lg extends ke{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return ya(t)&&es(t.arrayValue,this.value)}}class Fg extends ke{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&es(this.value.arrayValue,t)}}class Ug extends ke{constructor(e,t){super(e,"not-in",t)}matches(e){if(es(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!es(this.value.arrayValue,t)}}class qg extends ke{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!ya(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>es(this.value.arrayValue,r)))}}/**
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
 */class Bg{constructor(e,t=null,r=[],s=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=a,this.endAt=c,this.Pe=null}}function zl(n,e=null,t=[],r=[],s=null,i=null,a=null){return new Bg(n,e,t,r,s,i,a)}function va(n){const e=Q(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Qo(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(i){return i.field.canonicalString()+i.dir})(r))).join(","),us(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>ar(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>ar(r))).join(",")),e.Pe=t}return e.Pe}function Ia(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Ng(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Dd(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!$l(n.startAt,e.startAt)&&$l(n.endAt,e.endAt)}function Jo(n){return $.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class gr{constructor(e,t=null,r=[],s=[],i=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function jg(n,e,t,r,s,i,a,c){return new gr(n,e,t,r,s,i,a,c)}function Ea(n){return new gr(n)}function Hl(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function wa(n){return n.collectionGroup!==null}function Yn(n){const e=Q(n);if(e.Te===null){e.Te=[];const t=new Set;for(const i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Oe($e.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((d=>{d.isInequality()&&(c=c.add(d.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new pi(i,r))})),t.has($e.keyField().canonicalString())||e.Te.push(new pi($e.keyField(),r))}return e.Te}function wt(n){const e=Q(n);return e.Ie||(e.Ie=$g(e,Yn(n))),e.Ie}function $g(n,e){if(n.limitType==="F")return zl(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((s=>{const i=s.dir==="desc"?"asc":"desc";return new pi(s.field,i)}));const t=n.endAt?new cr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new cr(n.startAt.position,n.startAt.inclusive):null;return zl(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Yo(n,e){const t=n.filters.concat([e]);return new gr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function mi(n,e,t){return new gr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Bi(n,e){return Ia(wt(n),wt(e))&&n.limitType===e.limitType}function Vd(n){return`${va(wt(n))}|lt:${n.limitType}`}function zn(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((s=>kd(s))).join(", ")}]`),us(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((s=>ar(s))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((s=>ar(s))).join(",")),`Target(${r})`})(wt(n))}; limitType=${n.limitType})`}function ji(n,e){return e.isFoundDocument()&&(function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):$.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(const i of Yn(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(a,c,l){const d=jl(a,c,l);return a.inclusive?d<=0:d<0})(r.startAt,Yn(r),s)||r.endAt&&!(function(a,c,l){const d=jl(a,c,l);return a.inclusive?d>=0:d>0})(r.endAt,Yn(r),s))})(n,e)}function zg(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Od(n){return(e,t)=>{let r=!1;for(const s of Yn(n)){const i=Hg(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function Hg(n,e,t){const r=n.field.isKeyField()?$.comparator(e.key,t.key):(function(i,a,c){const l=a.data.field(i),d=c.data.field(i);return l!==null&&d!==null?or(l,d):H(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return H(19790,{direction:n.dir})}}/**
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
 */class xn{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){gn(this.inner,((t,r)=>{for(const[s,i]of r)e(s,i)}))}isEmpty(){return yd(this.inner)}size(){return this.innerSize}}/**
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
 */const Wg=new be($.comparator);function Lt(){return Wg}const Md=new be($.comparator);function qr(...n){let e=Md;for(const t of n)e=e.insert(t.key,t);return e}function xd(n){let e=Md;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Cn(){return Wr()}function Ld(){return Wr()}function Wr(){return new xn((n=>n.toString()),((n,e)=>n.isEqual(e)))}const Gg=new be($.comparator),Kg=new Oe($.comparator);function ee(...n){let e=Kg;for(const t of n)e=e.add(t);return e}const Qg=new Oe(X);function Jg(){return Qg}/**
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
 */function Ta(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ui(e)?"-0":e}}function Fd(n){return{integerValue:""+n}}function Yg(n,e){return bg(e)?Fd(e):Ta(n,e)}/**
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
 */class $i{constructor(){this._=void 0}}function Xg(n,e,t){return n instanceof ts?(function(s,i){const a={fields:{[Ed]:{stringValue:Id},[Td]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Ui(i)&&(i=qi(i)),i&&(a.fields[wd]=i),{mapValue:a}})(t,e):n instanceof ns?qd(n,e):n instanceof rs?Bd(n,e):(function(s,i){const a=Ud(s,i),c=Wl(a)+Wl(s.Ee);return Ko(a)&&Ko(s.Ee)?Fd(c):Ta(s.serializer,c)})(n,e)}function Zg(n,e,t){return n instanceof ns?qd(n,e):n instanceof rs?Bd(n,e):t}function Ud(n,e){return n instanceof gi?(function(r){return Ko(r)||(function(i){return!!i&&"doubleValue"in i})(r)})(e)?e:{integerValue:0}:null}class ts extends $i{}class ns extends $i{constructor(e){super(),this.elements=e}}function qd(n,e){const t=jd(e);for(const r of n.elements)t.some((s=>Ct(s,r)))||t.push(r);return{arrayValue:{values:t}}}class rs extends $i{constructor(e){super(),this.elements=e}}function Bd(n,e){let t=jd(e);for(const r of n.elements)t=t.filter((s=>!Ct(s,r)));return{arrayValue:{values:t}}}class gi extends $i{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Wl(n){return Ce(n.integerValue||n.doubleValue)}function jd(n){return ya(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class e_{constructor(e,t){this.field=e,this.transform=t}}function t_(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof ns&&s instanceof ns||r instanceof rs&&s instanceof rs?ir(r.elements,s.elements,Ct):r instanceof gi&&s instanceof gi?Ct(r.Ee,s.Ee):r instanceof ts&&s instanceof ts})(n.transform,e.transform)}class n_{constructor(e,t){this.version=e,this.transformResults=t}}class Ve{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Ve}static exists(e){return new Ve(void 0,e)}static updateTime(e){return new Ve(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ys(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class zi{}function $d(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new hs(n.key,Ve.none()):new ds(n.key,n.data,Ve.none());{const t=n.data,r=rt.empty();let s=new Oe($e.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?r.delete(i):r.set(i,a),s=s.add(i)}return new _n(n.key,r,new ut(s.toArray()),Ve.none())}}function r_(n,e,t){n instanceof ds?(function(s,i,a){const c=s.value.clone(),l=Kl(s.fieldTransforms,i,a.transformResults);c.setAll(l),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof _n?(function(s,i,a){if(!Ys(s.precondition,i))return void i.convertToUnknownDocument(a.version);const c=Kl(s.fieldTransforms,i,a.transformResults),l=i.data;l.setAll(zd(s)),l.setAll(c),i.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function Gr(n,e,t,r){return n instanceof ds?(function(i,a,c,l){if(!Ys(i.precondition,a))return c;const d=i.value.clone(),f=Ql(i.fieldTransforms,l,a);return d.setAll(f),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null})(n,e,t,r):n instanceof _n?(function(i,a,c,l){if(!Ys(i.precondition,a))return c;const d=Ql(i.fieldTransforms,l,a),f=a.data;return f.setAll(zd(i)),f.setAll(d),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((p=>p.field)))})(n,e,t,r):(function(i,a,c){return Ys(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function s_(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=Ud(r.transform,s||null);i!=null&&(t===null&&(t=rt.empty()),t.set(r.field,i))}return t||null}function Gl(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&ir(r,s,((i,a)=>t_(i,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class ds extends zi{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class _n extends zi{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function zd(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Kl(n,e,t){const r=new Map;se(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let s=0;s<t.length;s++){const i=n[s],a=i.transform,c=e.data.field(i.field);r.set(i.field,Zg(a,c,t[s]))}return r}function Ql(n,e,t){const r=new Map;for(const s of n){const i=s.transform,a=t.data.field(s.field);r.set(s.field,Xg(i,a,e))}return r}class hs extends zi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Hd extends zi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class i_{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&r_(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=Gr(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=Gr(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Ld();return this.mutations.forEach((s=>{const i=e.get(s.key),a=i.overlayedDocument;let c=this.applyToLocalView(a,i.mutatedFields);c=t.has(s.key)?null:c;const l=$d(a,c);l!==null&&r.set(s.key,l),a.isValidDocument()||a.convertToNoDocument(W.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ee())}isEqual(e){return this.batchId===e.batchId&&ir(this.mutations,e.mutations,((t,r)=>Gl(t,r)))&&ir(this.baseMutations,e.baseMutations,((t,r)=>Gl(t,r)))}}class ba{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){se(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let s=(function(){return Gg})();const i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,r[a].version);return new ba(e,t,r,s)}}/**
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
 */class o_{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class a_{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var De,ne;function Wd(n){switch(n){case k.OK:return H(64938);case k.CANCELLED:case k.UNKNOWN:case k.DEADLINE_EXCEEDED:case k.RESOURCE_EXHAUSTED:case k.INTERNAL:case k.UNAVAILABLE:case k.UNAUTHENTICATED:return!1;case k.INVALID_ARGUMENT:case k.NOT_FOUND:case k.ALREADY_EXISTS:case k.PERMISSION_DENIED:case k.FAILED_PRECONDITION:case k.ABORTED:case k.OUT_OF_RANGE:case k.UNIMPLEMENTED:case k.DATA_LOSS:return!0;default:return H(15467,{code:n})}}function Gd(n){if(n===void 0)return xt("GRPC error has no .code"),k.UNKNOWN;switch(n){case De.OK:return k.OK;case De.CANCELLED:return k.CANCELLED;case De.UNKNOWN:return k.UNKNOWN;case De.DEADLINE_EXCEEDED:return k.DEADLINE_EXCEEDED;case De.RESOURCE_EXHAUSTED:return k.RESOURCE_EXHAUSTED;case De.INTERNAL:return k.INTERNAL;case De.UNAVAILABLE:return k.UNAVAILABLE;case De.UNAUTHENTICATED:return k.UNAUTHENTICATED;case De.INVALID_ARGUMENT:return k.INVALID_ARGUMENT;case De.NOT_FOUND:return k.NOT_FOUND;case De.ALREADY_EXISTS:return k.ALREADY_EXISTS;case De.PERMISSION_DENIED:return k.PERMISSION_DENIED;case De.FAILED_PRECONDITION:return k.FAILED_PRECONDITION;case De.ABORTED:return k.ABORTED;case De.OUT_OF_RANGE:return k.OUT_OF_RANGE;case De.UNIMPLEMENTED:return k.UNIMPLEMENTED;case De.DATA_LOSS:return k.DATA_LOSS;default:return H(39323,{code:n})}}(ne=De||(De={}))[ne.OK=0]="OK",ne[ne.CANCELLED=1]="CANCELLED",ne[ne.UNKNOWN=2]="UNKNOWN",ne[ne.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ne[ne.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ne[ne.NOT_FOUND=5]="NOT_FOUND",ne[ne.ALREADY_EXISTS=6]="ALREADY_EXISTS",ne[ne.PERMISSION_DENIED=7]="PERMISSION_DENIED",ne[ne.UNAUTHENTICATED=16]="UNAUTHENTICATED",ne[ne.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ne[ne.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ne[ne.ABORTED=10]="ABORTED",ne[ne.OUT_OF_RANGE=11]="OUT_OF_RANGE",ne[ne.UNIMPLEMENTED=12]="UNIMPLEMENTED",ne[ne.INTERNAL=13]="INTERNAL",ne[ne.UNAVAILABLE=14]="UNAVAILABLE",ne[ne.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const c_=new on([4294967295,4294967295],0);function Jl(n){const e=pd().encode(n),t=new od;return t.update(e),new Uint8Array(t.digest())}function Yl(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new on([t,r],0),new on([s,i],0)]}class Aa{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Br(`Invalid padding: ${t}`);if(r<0)throw new Br(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Br(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Br(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=on.fromNumber(this.fe)}pe(e,t,r){let s=e.add(t.multiply(on.fromNumber(r)));return s.compare(c_)===1&&(s=new on([s.getBits(0),s.getBits(1)],0)),s.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=Jl(e),[r,s]=Yl(t);for(let i=0;i<this.hashCount;i++){const a=this.pe(r,s,i);if(!this.ye(a))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new Aa(i,s,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;const t=Jl(e),[r,s]=Yl(t);for(let i=0;i<this.hashCount;i++){const a=this.pe(r,s,i);this.we(a)}}we(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class Br extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Hi{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,fs.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Hi(W.min(),s,new be(X),Lt(),ee())}}class fs{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new fs(r,t,ee(),ee(),ee())}}/**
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
 */class Xs{constructor(e,t,r,s){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=s}}class Kd{constructor(e,t){this.targetId=e,this.De=t}}class Qd{constructor(e,t,r=ze.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class Xl{constructor(){this.ve=0,this.Ce=Zl(),this.Fe=ze.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=ee(),t=ee(),r=ee();return this.Ce.forEach(((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:H(38017,{changeType:i})}})),new fs(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=Zl()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,se(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class l_{constructor(e){this.We=e,this.Ge=new Map,this.ze=Lt(),this.je=Hs(),this.Je=Hs(),this.He=new be(X)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:H(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,s)=>{this.nt(s)&&t(s)}))}it(e){const t=e.targetId,r=e.De.count,s=this.st(t);if(s){const i=s.target;if(Jo(i))if(r===0){const a=new $(i.path);this.Xe(t,a,xe.newNoDocument(a,W.min()))}else se(r===1,20013,{expectedCount:r});else{const a=this.ot(t);if(a!==r){const c=this._t(e),l=c?this.ut(c,e,a):1;if(l!==0){this.rt(t);const d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let a,c;try{a=hn(r).toUint8Array()}catch(l){if(l instanceof vd)return ln("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Aa(a,s,i)}catch(l){return ln(l instanceof Br?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.fe===0?null:c}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){const r=this.We.getRemoteKeysForTarget(t);let s=0;return r.forEach((i=>{const a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,i,null),s++)})),s}Pt(e){const t=new Map;this.Ge.forEach(((i,a)=>{const c=this.st(a);if(c){if(i.current&&Jo(c.target)){const l=new $(c.target.path);this.Tt(l).has(a)||this.It(a,l)||this.Xe(a,l,xe.newNoDocument(l,e))}i.Ne&&(t.set(a,i.Le()),i.ke())}}));let r=ee();this.Je.forEach(((i,a)=>{let c=!0;a.forEachWhile((l=>{const d=this.st(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(i))})),this.ze.forEach(((i,a)=>a.setReadTime(e)));const s=new Hi(e,t,this.He,this.ze,r);return this.ze=Lt(),this.je=Hs(),this.Je=Hs(),this.He=new be(X),s}Ze(e,t){if(!this.nt(e))return;const r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;const s=this.tt(e);this.It(e,t)?s.qe(t,1):s.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Xl,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Oe(X),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Oe(X),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||U("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Xl),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function Hs(){return new be($.comparator)}function Zl(){return new be($.comparator)}const u_={asc:"ASCENDING",desc:"DESCENDING"},d_={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},h_={and:"AND",or:"OR"};class f_{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Xo(n,e){return n.useProto3Json||us(e)?e:{value:e}}function _i(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Jd(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function p_(n,e){return _i(n,e.toTimestamp())}function ht(n){return se(!!n,49232),W.fromTimestamp((function(t){const r=dn(t);return new ye(r.seconds,r.nanos)})(n))}function Sa(n,e){return Zo(n,e).canonicalString()}function Zo(n,e){const t=(function(s){return new de(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Yd(n){const e=de.fromString(n);return se(rh(e),10190,{key:e.toString()}),e}function yi(n,e){return Sa(n.databaseId,e.path)}function Kr(n,e){const t=Yd(e);if(t.get(1)!==n.databaseId.projectId)throw new x(k.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new x(k.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new $(Zd(t))}function Xd(n,e){return Sa(n.databaseId,e)}function m_(n){const e=Yd(n);return e.length===4?de.emptyPath():Zd(e)}function ea(n){return new de(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Zd(n){return se(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function eu(n,e,t){return{name:yi(n,e),fields:t.value.mapValue.fields}}function g_(n,e){return"found"in e?(function(r,s){se(!!s.found,43571),s.found.name,s.found.updateTime;const i=Kr(r,s.found.name),a=ht(s.found.updateTime),c=s.found.createTime?ht(s.found.createTime):W.min(),l=new rt({mapValue:{fields:s.found.fields}});return xe.newFoundDocument(i,a,c,l)})(n,e):"missing"in e?(function(r,s){se(!!s.missing,3894),se(!!s.readTime,22933);const i=Kr(r,s.missing),a=ht(s.readTime);return xe.newNoDocument(i,a)})(n,e):H(7234,{result:e})}function __(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:H(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(d,f){return d.useProto3Json?(se(f===void 0||typeof f=="string",58123),ze.fromBase64String(f||"")):(se(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),ze.fromUint8Array(f||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(d){const f=d.code===void 0?k.UNKNOWN:Gd(d.code);return new x(f,d.message||"")})(a);t=new Qd(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Kr(n,r.document.name),i=ht(r.document.updateTime),a=r.document.createTime?ht(r.document.createTime):W.min(),c=new rt({mapValue:{fields:r.document.fields}}),l=xe.newFoundDocument(s,i,a,c),d=r.targetIds||[],f=r.removedTargetIds||[];t=new Xs(d,f,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Kr(n,r.document),i=r.readTime?ht(r.readTime):W.min(),a=xe.newNoDocument(s,i),c=r.removedTargetIds||[];t=new Xs([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Kr(n,r.document),i=r.removedTargetIds||[];t=new Xs([],i,s,null)}else{if(!("filter"in e))return H(11601,{At:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,a=new a_(s,i),c=r.targetId;t=new Kd(c,a)}}return t}function eh(n,e){let t;if(e instanceof ds)t={update:eu(n,e.key,e.value)};else if(e instanceof hs)t={delete:yi(n,e.key)};else if(e instanceof _n)t={update:eu(n,e.key,e.data),updateMask:S_(e.fieldMask)};else{if(!(e instanceof Hd))return H(16599,{Rt:e.type});t={verify:yi(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(i,a){const c=a.transform;if(c instanceof ts)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof ns)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof rs)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof gi)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw H(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:p_(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:H(27497)})(n,e.precondition)),t}function y_(n,e){return n&&n.length>0?(se(e!==void 0,14353),n.map((t=>(function(s,i){let a=s.updateTime?ht(s.updateTime):ht(i);return a.isEqual(W.min())&&(a=ht(i)),new n_(a,s.transformResults||[])})(t,e)))):[]}function v_(n,e){return{documents:[Xd(n,e.path)]}}function I_(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Xd(n,s);const i=(function(d){if(d.length!==0)return nh(yt.create(d,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const a=(function(d){if(d.length!==0)return d.map((f=>(function(m){return{field:Hn(m.field),direction:T_(m.dir)}})(f)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const c=Xo(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{Vt:t,parent:s}}function E_(n){let e=m_(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){se(r===1,65062);const f=t.from[0];f.allDescendants?s=f.collectionId:e=e.child(f.collectionId)}let i=[];t.where&&(i=(function(p){const m=th(p);return m instanceof yt&&Pd(m)?m.getFilters():[m]})(t.where));let a=[];t.orderBy&&(a=(function(p){return p.map((m=>(function(R){return new pi(Wn(R.field),(function(b){switch(b){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(R.direction))})(m)))})(t.orderBy));let c=null;t.limit&&(c=(function(p){let m;return m=typeof p=="object"?p.value:p,us(m)?null:m})(t.limit));let l=null;t.startAt&&(l=(function(p){const m=!!p.before,w=p.values||[];return new cr(w,m)})(t.startAt));let d=null;return t.endAt&&(d=(function(p){const m=!p.before,w=p.values||[];return new cr(w,m)})(t.endAt)),jg(e,s,a,i,c,"F",l,d)}function w_(n,e){const t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return H(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function th(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=Wn(t.unaryFilter.field);return ke.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Wn(t.unaryFilter.field);return ke.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Wn(t.unaryFilter.field);return ke.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=Wn(t.unaryFilter.field);return ke.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return H(61313);default:return H(60726)}})(n):n.fieldFilter!==void 0?(function(t){return ke.create(Wn(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return H(58110);default:return H(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return yt.create(t.compositeFilter.filters.map((r=>th(r))),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return H(1026)}})(t.compositeFilter.op))})(n):H(30097,{filter:n})}function T_(n){return u_[n]}function b_(n){return d_[n]}function A_(n){return h_[n]}function Hn(n){return{fieldPath:n.canonicalString()}}function Wn(n){return $e.fromServerFormat(n.fieldPath)}function nh(n){return n instanceof ke?(function(t){if(t.op==="=="){if(Bl(t.value))return{unaryFilter:{field:Hn(t.field),op:"IS_NAN"}};if(ql(t.value))return{unaryFilter:{field:Hn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Bl(t.value))return{unaryFilter:{field:Hn(t.field),op:"IS_NOT_NAN"}};if(ql(t.value))return{unaryFilter:{field:Hn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Hn(t.field),op:b_(t.op),value:t.value}}})(n):n instanceof yt?(function(t){const r=t.getFilters().map((s=>nh(s)));return r.length===1?r[0]:{compositeFilter:{op:A_(t.op),filters:r}}})(n):H(54877,{filter:n})}function S_(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function rh(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class en{constructor(e,t,r,s,i=W.min(),a=W.min(),c=ze.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new en(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new en(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new en(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new en(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class R_{constructor(e){this.gt=e}}function C_(n){const e=E_({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?mi(e,e.limit,"L"):e}/**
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
 */class P_{constructor(){this.Dn=new D_}addToCollectionParentIndex(e,t){return this.Dn.add(t),V.resolve()}getCollectionParents(e,t){return V.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return V.resolve()}deleteFieldIndex(e,t){return V.resolve()}deleteAllFieldIndexes(e){return V.resolve()}createTargetIndexes(e,t){return V.resolve()}getDocumentsMatchingTarget(e,t){return V.resolve(null)}getIndexType(e,t){return V.resolve(0)}getFieldIndexes(e,t){return V.resolve([])}getNextCollectionGroupToUpdate(e){return V.resolve(null)}getMinOffset(e,t){return V.resolve(un.min())}getMinOffsetFromCollectionGroup(e,t){return V.resolve(un.min())}updateCollectionGroup(e,t,r){return V.resolve()}updateIndexEntries(e,t){return V.resolve()}}class D_{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new Oe(de.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Oe(de.comparator)).toArray()}}/**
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
 */const tu={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},sh=41943040;class at{static withCacheSize(e){return new at(e,at.DEFAULT_COLLECTION_PERCENTILE,at.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}}/**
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
 */at.DEFAULT_COLLECTION_PERCENTILE=10,at.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,at.DEFAULT=new at(sh,at.DEFAULT_COLLECTION_PERCENTILE,at.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),at.DISABLED=new at(-1,0,0);/**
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
 */class lr{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new lr(0)}static ur(){return new lr(-1)}}/**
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
 */const nu="LruGarbageCollector",k_=1048576;function ru([n,e],[t,r]){const s=X(n,t);return s===0?X(e,r):s}class N_{constructor(e){this.Tr=e,this.buffer=new Oe(ru),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();ru(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class V_{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){U(nu,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){mr(t)?U(nu,"Ignoring IndexedDB error during garbage collection: ",t):await pr(t)}await this.Rr(3e5)}))}}class O_{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return V.resolve(Fi.ue);const r=new N_(t);return this.Vr.forEachTarget(e,(s=>r.Er(s.sequenceNumber))).next((()=>this.Vr.gr(e,(s=>r.Er(s))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(U("LruGarbageCollector","Garbage collection skipped; disabled"),V.resolve(tu)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(U("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),tu):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,s,i,a,c,l,d;const f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((p=>(p>this.params.maximumSequenceNumbersToCollect?(U("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),s=this.params.maximumSequenceNumbersToCollect):s=p,a=Date.now(),this.nthSequenceNumber(e,s)))).next((p=>(r=p,c=Date.now(),this.removeTargets(e,r,t)))).next((p=>(i=p,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((p=>(d=Date.now(),$n()<=Z.DEBUG&&U("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-f}ms
	Determined least recently used ${s} in `+(c-a)+`ms
	Removed ${i} targets in `+(l-c)+`ms
	Removed ${p} documents in `+(d-l)+`ms
Total Duration: ${d-f}ms`),V.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:p}))))}}function M_(n,e){return new O_(n,e)}/**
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
 */class x_{constructor(){this.changes=new xn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,xe.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?V.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class L_{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class F_{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((s=>(r=s,this.remoteDocumentCache.getEntry(e,t)))).next((s=>(r!==null&&Gr(r.mutation,s,ut.empty(),ye.now()),s)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,ee()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=ee()){const s=Cn();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,r).next((i=>{let a=qr();return i.forEach(((c,l)=>{a=a.insert(c,l.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const r=Cn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,ee())))}populateOverlays(e,t,r){const s=[];return r.forEach((i=>{t.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(e,s).next((i=>{i.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,s){let i=Lt();const a=Wr(),c=(function(){return Wr()})();return t.forEach(((l,d)=>{const f=r.get(d.key);s.has(d.key)&&(f===void 0||f.mutation instanceof _n)?i=i.insert(d.key,d):f!==void 0?(a.set(d.key,f.mutation.getFieldMask()),Gr(f.mutation,d,f.mutation.getFieldMask(),ye.now())):a.set(d.key,ut.empty())})),this.recalculateAndSaveOverlays(e,i).next((l=>(l.forEach(((d,f)=>a.set(d,f))),t.forEach(((d,f)=>{var p;return c.set(d,new L_(f,(p=a.get(d))!==null&&p!==void 0?p:null))})),c)))}recalculateAndSaveOverlays(e,t){const r=Wr();let s=new be(((a,c)=>a-c)),i=ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const c of a)c.keys().forEach((l=>{const d=t.get(l);if(d===null)return;let f=r.get(l)||ut.empty();f=c.applyToLocalView(d,f),r.set(l,f);const p=(s.get(c.batchId)||ee()).add(l);s=s.insert(c.batchId,p)}))})).next((()=>{const a=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),d=l.key,f=l.value,p=Ld();f.forEach((m=>{if(!i.has(m)){const w=$d(t.get(m),r.get(m));w!==null&&p.set(m,w),i=i.add(m)}})),a.push(this.documentOverlayCache.saveOverlays(e,d,p))}return V.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,s){return(function(a){return $.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):wa(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next((i=>{const a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):V.resolve(Cn());let c=Yr,l=i;return a.next((d=>V.forEach(d,((f,p)=>(c<p.largestBatchId&&(c=p.largestBatchId),i.get(f)?V.resolve():this.remoteDocumentCache.getEntry(e,f).next((m=>{l=l.insert(f,m)}))))).next((()=>this.populateOverlays(e,d,i))).next((()=>this.computeViews(e,l,d,ee()))).next((f=>({batchId:c,changes:xd(f)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new $(t)).next((r=>{let s=qr();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let a=qr();return this.indexManager.getCollectionParents(e,i).next((c=>V.forEach(c,(l=>{const d=(function(p,m){return new gr(m,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)})(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next((f=>{f.forEach(((p,m)=>{a=a.insert(p,m)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s)))).next((a=>{i.forEach(((l,d)=>{const f=d.getKey();a.get(f)===null&&(a=a.insert(f,xe.newInvalidDocument(f)))}));let c=qr();return a.forEach(((l,d)=>{const f=i.get(l);f!==void 0&&Gr(f.mutation,d,ut.empty(),ye.now()),ji(t,d)&&(c=c.insert(l,d))})),c}))}}/**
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
 */class U_{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return V.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:ht(s.createTime)}})(t)),V.resolve()}getNamedQuery(e,t){return V.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(s){return{name:s.name,query:C_(s.bundledQuery),readTime:ht(s.readTime)}})(t)),V.resolve()}}/**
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
 */class q_{constructor(){this.overlays=new be($.comparator),this.kr=new Map}getOverlay(e,t){return V.resolve(this.overlays.get(t))}getOverlays(e,t){const r=Cn();return V.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((s,i)=>{this.wt(e,t,i)})),V.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.kr.get(r);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(r)),V.resolve()}getOverlaysForCollection(e,t,r){const s=Cn(),i=t.length+1,a=new $(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){const l=c.getNext().value,d=l.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return V.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new be(((d,f)=>d-f));const a=this.overlays.getIterator();for(;a.hasNext();){const d=a.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>r){let f=i.get(d.largestBatchId);f===null&&(f=Cn(),i=i.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}const c=Cn(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((d,f)=>c.set(d,f))),!(c.size()>=s)););return V.resolve(c)}wt(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const a=this.kr.get(s.largestBatchId).delete(r.key);this.kr.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new o_(t,r));let i=this.kr.get(t);i===void 0&&(i=ee(),this.kr.set(t,i)),this.kr.set(t,i.add(r.key))}}/**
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
 */class B_{constructor(){this.sessionToken=ze.EMPTY_BYTE_STRING}getSessionToken(e){return V.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,V.resolve()}}/**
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
 */class Ra{constructor(){this.qr=new Oe(Me.Qr),this.$r=new Oe(Me.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const r=new Me(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new Me(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){const t=new $(new de([])),r=new Me(t,e),s=new Me(t,e+1),i=[];return this.$r.forEachInRange([r,s],(a=>{this.Wr(a),i.push(a.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new $(new de([])),r=new Me(t,e),s=new Me(t,e+1);let i=ee();return this.$r.forEachInRange([r,s],(a=>{i=i.add(a.key)})),i}containsKey(e){const t=new Me(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class Me{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return $.comparator(e.key,t.key)||X(e.Hr,t.Hr)}static Ur(e,t){return X(e.Hr,t.Hr)||$.comparator(e.key,t.key)}}/**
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
 */class j_{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Oe(Me.Qr)}checkEmpty(e){return V.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new i_(i,t,r,s);this.mutationQueue.push(a);for(const c of s)this.Yr=this.Yr.add(new Me(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return V.resolve(a)}lookupMutationBatch(e,t){return V.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.Xr(r),i=s<0?0:s;return V.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return V.resolve(this.mutationQueue.length===0?_a:this.er-1)}getAllMutationBatches(e){return V.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new Me(t,0),s=new Me(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([r,s],(a=>{const c=this.Zr(a.Hr);i.push(c)})),V.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Oe(X);return t.forEach((s=>{const i=new Me(s,0),a=new Me(s,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,a],(c=>{r=r.add(c.Hr)}))})),V.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;$.isDocumentKey(i)||(i=i.child(""));const a=new Me(new $(i),0);let c=new Oe(X);return this.Yr.forEachWhile((l=>{const d=l.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(c=c.add(l.Hr)),!0)}),a),V.resolve(this.ei(c))}ei(e){const t=[];return e.forEach((r=>{const s=this.Zr(r);s!==null&&t.push(s)})),t}removeMutationBatch(e,t){se(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return V.forEach(t.mutations,(s=>{const i=new Me(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){const r=new Me(t,0),s=this.Yr.firstAfterOrEqual(r);return V.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,V.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class $_{constructor(e){this.ni=e,this.docs=(function(){return new be($.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return V.resolve(r?r.document.mutableCopy():xe.newInvalidDocument(t))}getEntries(e,t){let r=Lt();return t.forEach((s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():xe.newInvalidDocument(s))})),V.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=Lt();const a=t.path,c=new $(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:d,value:{document:f}}=l.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||Ig(vg(f),r)<=0||(s.has(f.key)||ji(t,f))&&(i=i.insert(f.key,f.mutableCopy()))}return V.resolve(i)}getAllFromCollectionGroup(e,t,r,s){H(9500)}ri(e,t){return V.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new z_(this)}getSize(e){return V.resolve(this.size)}}class z_ extends x_{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((r,s)=>{s.isValidDocument()?t.push(this.Or.addEntry(e,s)):this.Or.removeEntry(r)})),V.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class H_{constructor(e){this.persistence=e,this.ii=new xn((t=>va(t)),Ia),this.lastRemoteSnapshotVersion=W.min(),this.highestTargetId=0,this.si=0,this.oi=new Ra,this.targetCount=0,this._i=lr.ar()}forEachTarget(e,t){return this.ii.forEach(((r,s)=>t(s))),V.resolve()}getLastRemoteSnapshotVersion(e){return V.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return V.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),V.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),V.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new lr(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,V.resolve()}updateTargetData(e,t){return this.hr(t),V.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,V.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.ii.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)})),V.waitFor(i).next((()=>s))}getTargetCount(e){return V.resolve(this.targetCount)}getTargetData(e,t){const r=this.ii.get(t)||null;return V.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),V.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach((a=>{i.push(s.markPotentiallyOrphaned(e,a))})),V.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),V.resolve()}getMatchingKeysForTargetId(e,t){const r=this.oi.Jr(t);return V.resolve(r)}containsKey(e,t){return V.resolve(this.oi.containsKey(t))}}/**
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
 */class ih{constructor(e,t){this.ai={},this.overlays={},this.ui=new Fi(0),this.ci=!1,this.ci=!0,this.li=new B_,this.referenceDelegate=e(this),this.hi=new H_(this),this.indexManager=new P_,this.remoteDocumentCache=(function(s){return new $_(s)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new R_(t),this.Ti=new U_(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new q_,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new j_(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){U("MemoryPersistence","Starting transaction:",e);const s=new W_(this.ui.next());return this.referenceDelegate.Ii(),r(s).next((i=>this.referenceDelegate.di(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}Ei(e,t){return V.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}}class W_ extends wg{constructor(e){super(),this.currentSequenceNumber=e}}class Ca{constructor(e){this.persistence=e,this.Ai=new Ra,this.Ri=null}static Vi(e){return new Ca(e)}get mi(){if(this.Ri)return this.Ri;throw H(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),V.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),V.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),V.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((s=>this.mi.add(s.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((s=>{s.forEach((i=>this.mi.add(i.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return V.forEach(this.mi,(r=>{const s=$.fromPath(r);return this.fi(e,s).next((i=>{i||t.removeEntry(s,W.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return V.or([()=>V.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class vi{constructor(e,t){this.persistence=e,this.gi=new xn((r=>Ag(r.path)),((r,s)=>r.isEqual(s))),this.garbageCollector=M_(this,t)}static Vi(e,t){return new vi(e,t)}Ii(){}di(e){return V.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((s=>r+s))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return V.forEach(this.gi,((r,s)=>this.Sr(e,r,s).next((i=>i?V.resolve():t(s)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(r++,i.removeEntry(a,W.min()))})))).next((()=>i.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),V.resolve()}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),V.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),V.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),V.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Qs(e.data.value)),t}Sr(e,t,r){return V.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const s=this.gi.get(t);return V.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class Pa{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=s}static Es(e,t){let r=ee(),s=ee();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new Pa(e,t.fromCache,r,s)}}/**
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
 */class G_{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class K_{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return zp()?8:Tg(Ze())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.ps(e,t).next((a=>{i.result=a})).next((()=>{if(!i.result)return this.ys(e,t,s,r).next((a=>{i.result=a}))})).next((()=>{if(i.result)return;const a=new G_;return this.ws(e,t,a).next((c=>{if(i.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>i.result))}Ss(e,t,r,s){return r.documentReadCount<this.Vs?($n()<=Z.DEBUG&&U("QueryEngine","SDK will not create cache indexes for query:",zn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),V.resolve()):($n()<=Z.DEBUG&&U("QueryEngine","Query:",zn(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.fs*s?($n()<=Z.DEBUG&&U("QueryEngine","The SDK decides to create cache indexes for query:",zn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,wt(t))):V.resolve())}ps(e,t){if(Hl(t))return V.resolve(null);let r=wt(t);return this.indexManager.getIndexType(e,r).next((s=>s===0?null:(t.limit!==null&&s===1&&(t=mi(t,null,"F"),r=wt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((i=>{const a=ee(...i);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{const d=this.bs(t,c);return this.Ds(t,d,a,l.readTime)?this.ps(e,mi(t,null,"F")):this.vs(e,d,t,l)}))))})))))}ys(e,t,r,s){return Hl(t)||s.isEqual(W.min())?V.resolve(null):this.gs.getDocuments(e,r).next((i=>{const a=this.bs(t,i);return this.Ds(t,a,r,s)?V.resolve(null):($n()<=Z.DEBUG&&U("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),zn(t)),this.vs(e,a,t,yg(s,Yr)).next((c=>c)))}))}bs(e,t){let r=new Oe(Od(e));return t.forEach(((s,i)=>{ji(e,i)&&(r=r.add(i))})),r}Ds(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}ws(e,t,r){return $n()<=Z.DEBUG&&U("QueryEngine","Using full collection scan to execute query:",zn(t)),this.gs.getDocumentsMatchingQuery(e,t,un.min(),r)}vs(e,t,r,s){return this.gs.getDocumentsMatchingQuery(e,r,s).next((i=>(t.forEach((a=>{i=i.insert(a.key,a)})),i)))}}/**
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
 */const Da="LocalStore",Q_=3e8;class J_{constructor(e,t,r,s){this.persistence=e,this.Cs=t,this.serializer=s,this.Fs=new be(X),this.Ms=new xn((i=>va(i)),Ia),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new F_(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function Y_(n,e,t,r){return new J_(n,e,t,r)}async function oh(n,e){const t=Q(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next((i=>(s=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((i=>{const a=[],c=[];let l=ee();for(const d of s){a.push(d.batchId);for(const f of d.mutations)l=l.add(f.key)}for(const d of i){c.push(d.batchId);for(const f of d.mutations)l=l.add(f.key)}return t.localDocuments.getDocuments(r,l).next((d=>({Bs:d,removedBatchIds:a,addedBatchIds:c})))}))}))}function X_(n,e){const t=Q(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{const s=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,l,d,f){const p=d.batch,m=p.keys();let w=V.resolve();return m.forEach((R=>{w=w.next((()=>f.getEntry(l,R))).next((C=>{const b=d.docVersions.get(R);se(b!==null,48541),C.version.compareTo(b)<0&&(p.applyToRemoteDocument(C,d),C.isValidDocument()&&(C.setReadTime(d.commitVersion),f.addEntry(C)))}))})),w.next((()=>c.mutationQueue.removeMutationBatch(l,p)))})(t,r,e,i).next((()=>i.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let l=ee();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(l=l.add(c.batch.mutations[d].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(r,s)))}))}function ah(n){const e=Q(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function Z_(n,e){const t=Q(n),r=e.snapshotVersion;let s=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});s=t.Fs;const c=[];e.targetChanges.forEach(((f,p)=>{const m=s.get(p);if(!m)return;c.push(t.hi.removeMatchingKeys(i,f.removedDocuments,p).next((()=>t.hi.addMatchingKeys(i,f.addedDocuments,p))));let w=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(p)!==null?w=w.withResumeToken(ze.EMPTY_BYTE_STRING,W.min()).withLastLimboFreeSnapshotVersion(W.min()):f.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(f.resumeToken,r)),s=s.insert(p,w),(function(C,b,N){return C.resumeToken.approximateByteSize()===0||b.snapshotVersion.toMicroseconds()-C.snapshotVersion.toMicroseconds()>=Q_?!0:N.addedDocuments.size+N.modifiedDocuments.size+N.removedDocuments.size>0})(m,w,f)&&c.push(t.hi.updateTargetData(i,w))}));let l=Lt(),d=ee();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,f))})),c.push(ey(i,a,e.documentUpdates).next((f=>{l=f.Ls,d=f.ks}))),!r.isEqual(W.min())){const f=t.hi.getLastRemoteSnapshotVersion(i).next((p=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,r)));c.push(f)}return V.waitFor(c).next((()=>a.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,l,d))).next((()=>l))})).then((i=>(t.Fs=s,i)))}function ey(n,e,t){let r=ee(),s=ee();return t.forEach((i=>r=r.add(i))),e.getEntries(n,r).next((i=>{let a=Lt();return t.forEach(((c,l)=>{const d=i.get(c);l.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(W.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):U(Da,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",l.version)})),{Ls:a,ks:s}}))}function ty(n,e){const t=Q(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=_a),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function ny(n,e){const t=Q(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let s;return t.hi.getTargetData(r,e).next((i=>i?(s=i,V.resolve(s)):t.hi.allocateTargetId(r).next((a=>(s=new en(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,s).next((()=>s)))))))})).then((r=>{const s=t.Fs.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function ta(n,e,t){const r=Q(n),s=r.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,(a=>r.persistence.referenceDelegate.removeTarget(a,s)))}catch(a){if(!mr(a))throw a;U(Da,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(s.target)}function su(n,e,t){const r=Q(n);let s=W.min(),i=ee();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,d,f){const p=Q(l),m=p.Ms.get(f);return m!==void 0?V.resolve(p.Fs.get(m)):p.hi.getTargetData(d,f)})(r,a,wt(e)).next((c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,c.targetId).next((l=>{i=l}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?s:W.min(),t?i:ee()))).next((c=>(ry(r,zg(e),c),{documents:c,qs:i})))))}function ry(n,e,t){let r=n.xs.get(e)||W.min();t.forEach(((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)})),n.xs.set(e,r)}class iu{constructor(){this.activeTargetIds=Jg()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class sy{constructor(){this.Fo=new iu,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new iu,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class iy{xo(e){}shutdown(){}}/**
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
 */const ou="ConnectivityMonitor";class au{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){U(ou,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){U(ou,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Ws=null;function na(){return Ws===null?Ws=(function(){return 268435456+Math.round(2147483648*Math.random())})():Ws++,"0x"+Ws.toString(16)}/**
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
 */const Oo="RestConnection",oy={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class ay{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${s}`,this.Ko=this.databaseId.database===di?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Wo(e,t,r,s,i){const a=na(),c=this.Go(e,t.toUriEncodedString());U(Oo,`Sending RPC '${e}' ${a}:`,c,r);const l={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(l,s,i);const{host:d}=new URL(c),f=dr(d);return this.jo(e,c,l,r,f).then((p=>(U(Oo,`Received RPC '${e}' ${a}: `,p),p)),(p=>{throw ln(Oo,`RPC '${e}' ${a} failed with error: `,p,"url: ",c,"request:",r),p}))}Jo(e,t,r,s,i,a){return this.Wo(e,t,r,s,i)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+fr})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((s,i)=>e[i]=s)),r&&r.headers.forEach(((s,i)=>e[i]=s))}Go(e,t){const r=oy[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}}/**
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
 */class cy{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const Je="WebChannelConnection";class ly extends ay{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,s,i){const a=na();return new Promise(((c,l)=>{const d=new ad;d.setWithCredentials(!0),d.listenOnce(cd.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case Ks.NO_ERROR:const p=d.getResponseJson();U(Je,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(p)),c(p);break;case Ks.TIMEOUT:U(Je,`RPC '${e}' ${a} timed out`),l(new x(k.DEADLINE_EXCEEDED,"Request time out"));break;case Ks.HTTP_ERROR:const m=d.getStatus();if(U(Je,`RPC '${e}' ${a} failed with status:`,m,"response text:",d.getResponseText()),m>0){let w=d.getResponseJson();Array.isArray(w)&&(w=w[0]);const R=w==null?void 0:w.error;if(R&&R.status&&R.message){const C=(function(N){const M=N.toLowerCase().replace(/_/g,"-");return Object.values(k).indexOf(M)>=0?M:k.UNKNOWN})(R.status);l(new x(C,R.message))}else l(new x(k.UNKNOWN,"Server responded with status "+d.getStatus()))}else l(new x(k.UNAVAILABLE,"Connection failed."));break;default:H(9055,{c_:e,streamId:a,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{U(Je,`RPC '${e}' ${a} completed.`)}}));const f=JSON.stringify(s);U(Je,`RPC '${e}' ${a} sending request:`,s),d.send(t,"POST",f,r,15)}))}P_(e,t,r){const s=na(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=dd(),c=ud(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.zo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const f=i.join("");U(Je,`Creating RPC '${e}' stream ${s}: ${f}`,l);const p=a.createWebChannel(f,l);this.T_(p);let m=!1,w=!1;const R=new cy({Ho:b=>{w?U(Je,`Not sending because RPC '${e}' stream ${s} is closed:`,b):(m||(U(Je,`Opening RPC '${e}' stream ${s} transport.`),p.open(),m=!0),U(Je,`RPC '${e}' stream ${s} sending:`,b),p.send(b))},Yo:()=>p.close()}),C=(b,N,M)=>{b.listen(N,(O=>{try{M(O)}catch(B){setTimeout((()=>{throw B}),0)}}))};return C(p,Ur.EventType.OPEN,(()=>{w||(U(Je,`RPC '${e}' stream ${s} transport opened.`),R.s_())})),C(p,Ur.EventType.CLOSE,(()=>{w||(w=!0,U(Je,`RPC '${e}' stream ${s} transport closed`),R.__(),this.I_(p))})),C(p,Ur.EventType.ERROR,(b=>{w||(w=!0,ln(Je,`RPC '${e}' stream ${s} transport errored. Name:`,b.name,"Message:",b.message),R.__(new x(k.UNAVAILABLE,"The operation could not be completed")))})),C(p,Ur.EventType.MESSAGE,(b=>{var N;if(!w){const M=b.data[0];se(!!M,16349);const O=M,B=(O==null?void 0:O.error)||((N=O[0])===null||N===void 0?void 0:N.error);if(B){U(Je,`RPC '${e}' stream ${s} received error:`,B);const fe=B.status;let Y=(function(E){const _=De[E];if(_!==void 0)return Gd(_)})(fe),T=B.message;Y===void 0&&(Y=k.INTERNAL,T="Unknown error status: "+fe+" with message "+B.message),w=!0,R.__(new x(Y,T)),p.close()}else U(Je,`RPC '${e}' stream ${s} received:`,M),R.a_(M)}})),C(c,ld.STAT_EVENT,(b=>{b.stat===Ho.PROXY?U(Je,`RPC '${e}' stream ${s} detected buffering proxy`):b.stat===Ho.NOPROXY&&U(Je,`RPC '${e}' stream ${s} detected no buffering proxy`)})),setTimeout((()=>{R.o_()}),0),R}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Mo(){return typeof document<"u"?document:null}/**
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
 */function Wi(n){return new f_(n,!0)}/**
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
 */class ka{constructor(e,t,r=1e3,s=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=s,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),s=Math.max(0,t-r);s>0&&U("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,s,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const cu="PersistentStream";class ch{constructor(e,t,r,s,i,a,c,l){this.Fi=e,this.w_=r,this.S_=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new ka(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===k.RESOURCE_EXHAUSTED?(xt(t.toString()),xt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===k.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,s])=>{this.b_===t&&this.W_(r,s)}),(r=>{e((()=>{const s=new x(k.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(s)}))}))}W_(e,t){const r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((s=>{r((()=>this.G_(s)))})),this.stream.onMessage((s=>{r((()=>++this.C_==1?this.j_(s):this.onNext(s)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return U(cu,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(U(cu,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class uy extends ch{constructor(e,t,r,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,a),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=__(this.serializer,e),r=(function(i){if(!("targetChange"in i))return W.min();const a=i.targetChange;return a.targetIds&&a.targetIds.length?W.min():a.readTime?ht(a.readTime):W.min()})(e);return this.listener.J_(t,r)}H_(e){const t={};t.database=ea(this.serializer),t.addTarget=(function(i,a){let c;const l=a.target;if(c=Jo(l)?{documents:v_(i,l)}:{query:I_(i,l).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=Jd(i,a.resumeToken);const d=Xo(i,a.expectedCount);d!==null&&(c.expectedCount=d)}else if(a.snapshotVersion.compareTo(W.min())>0){c.readTime=_i(i,a.snapshotVersion.toTimestamp());const d=Xo(i,a.expectedCount);d!==null&&(c.expectedCount=d)}return c})(this.serializer,e);const r=w_(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){const t={};t.database=ea(this.serializer),t.removeTarget=e,this.k_(t)}}class dy extends ch{constructor(e,t,r,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,a),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return se(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,se(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){se(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=y_(e.writeResults,e.commitTime),r=ht(e.commitTime);return this.listener.ta(r,t)}na(){const e={};e.database=ea(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((r=>eh(this.serializer,r)))};this.k_(t)}}/**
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
 */class hy{}class fy extends hy{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.ra=!1}ia(){if(this.ra)throw new x(k.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,a])=>this.connection.Wo(e,Zo(t,r),s,i,a))).catch((i=>{throw i.name==="FirebaseError"?(i.code===k.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new x(k.UNKNOWN,i.toString())}))}Jo(e,t,r,s,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,Zo(t,r),s,a,c,i))).catch((a=>{throw a.name==="FirebaseError"?(a.code===k.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new x(k.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class py{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(xt(t),this._a=!1):U("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const Nn="RemoteStore";class my{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{Ln(this)&&(U(Nn,"Restarting streams for network reachability change."),await(async function(l){const d=Q(l);d.Ia.add(4),await ps(d),d.Aa.set("Unknown"),d.Ia.delete(4),await Gi(d)})(this))}))})),this.Aa=new py(r,s)}}async function Gi(n){if(Ln(n))for(const e of n.da)await e(!0)}async function ps(n){for(const e of n.da)await e(!1)}function lh(n,e){const t=Q(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Ma(t)?Oa(t):_r(t).x_()&&Va(t,e))}function Na(n,e){const t=Q(n),r=_r(t);t.Ta.delete(e),r.x_()&&uh(t,e),t.Ta.size===0&&(r.x_()?r.B_():Ln(t)&&t.Aa.set("Unknown"))}function Va(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(W.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}_r(n).H_(e)}function uh(n,e){n.Ra.$e(e),_r(n).Y_(e)}function Oa(n){n.Ra=new l_({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),_r(n).start(),n.Aa.aa()}function Ma(n){return Ln(n)&&!_r(n).M_()&&n.Ta.size>0}function Ln(n){return Q(n).Ia.size===0}function dh(n){n.Ra=void 0}async function gy(n){n.Aa.set("Online")}async function _y(n){n.Ta.forEach(((e,t)=>{Va(n,e)}))}async function yy(n,e){dh(n),Ma(n)?(n.Aa.la(e),Oa(n)):n.Aa.set("Unknown")}async function vy(n,e,t){if(n.Aa.set("Online"),e instanceof Qd&&e.state===2&&e.cause)try{await(async function(s,i){const a=i.cause;for(const c of i.targetIds)s.Ta.has(c)&&(await s.remoteSyncer.rejectListen(c,a),s.Ta.delete(c),s.Ra.removeTarget(c))})(n,e)}catch(r){U(Nn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Ii(n,r)}else if(e instanceof Xs?n.Ra.Ye(e):e instanceof Kd?n.Ra.it(e):n.Ra.et(e),!t.isEqual(W.min()))try{const r=await ah(n.localStore);t.compareTo(r)>=0&&await(function(i,a){const c=i.Ra.Pt(a);return c.targetChanges.forEach(((l,d)=>{if(l.resumeToken.approximateByteSize()>0){const f=i.Ta.get(d);f&&i.Ta.set(d,f.withResumeToken(l.resumeToken,a))}})),c.targetMismatches.forEach(((l,d)=>{const f=i.Ta.get(l);if(!f)return;i.Ta.set(l,f.withResumeToken(ze.EMPTY_BYTE_STRING,f.snapshotVersion)),uh(i,l);const p=new en(f.target,l,d,f.sequenceNumber);Va(i,p)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){U(Nn,"Failed to raise snapshot:",r),await Ii(n,r)}}async function Ii(n,e,t){if(!mr(e))throw e;n.Ia.add(1),await ps(n),n.Aa.set("Offline"),t||(t=()=>ah(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{U(Nn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Gi(n)}))}function hh(n,e){return e().catch((t=>Ii(n,t,e)))}async function Ki(n){const e=Q(n),t=pn(e);let r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:_a;for(;Iy(e);)try{const s=await ty(e.localStore,r);if(s===null){e.Pa.length===0&&t.B_();break}r=s.batchId,Ey(e,s)}catch(s){await Ii(e,s)}fh(e)&&ph(e)}function Iy(n){return Ln(n)&&n.Pa.length<10}function Ey(n,e){n.Pa.push(e);const t=pn(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function fh(n){return Ln(n)&&!pn(n).M_()&&n.Pa.length>0}function ph(n){pn(n).start()}async function wy(n){pn(n).na()}async function Ty(n){const e=pn(n);for(const t of n.Pa)e.X_(t.mutations)}async function by(n,e,t){const r=n.Pa.shift(),s=ba.from(r,e,t);await hh(n,(()=>n.remoteSyncer.applySuccessfulWrite(s))),await Ki(n)}async function Ay(n,e){e&&pn(n).Z_&&await(async function(r,s){if((function(a){return Wd(a)&&a!==k.ABORTED})(s.code)){const i=r.Pa.shift();pn(r).N_(),await hh(r,(()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s))),await Ki(r)}})(n,e),fh(n)&&ph(n)}async function lu(n,e){const t=Q(n);t.asyncQueue.verifyOperationInProgress(),U(Nn,"RemoteStore received new credentials");const r=Ln(t);t.Ia.add(3),await ps(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Gi(t)}async function Sy(n,e){const t=Q(n);e?(t.Ia.delete(2),await Gi(t)):e||(t.Ia.add(2),await ps(t),t.Aa.set("Unknown"))}function _r(n){return n.Va||(n.Va=(function(t,r,s){const i=Q(t);return i.ia(),new uy(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Zo:gy.bind(null,n),e_:_y.bind(null,n),n_:yy.bind(null,n),J_:vy.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Ma(n)?Oa(n):n.Aa.set("Unknown")):(await n.Va.stop(),dh(n))}))),n.Va}function pn(n){return n.ma||(n.ma=(function(t,r,s){const i=Q(t);return i.ia(),new dy(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:wy.bind(null,n),n_:Ay.bind(null,n),ea:Ty.bind(null,n),ta:by.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Ki(n)):(await n.ma.stop(),n.Pa.length>0&&(U(Nn,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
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
 */class xa{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Et,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const a=Date.now()+r,c=new xa(e,t,a,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new x(k.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function La(n,e){if(xt("AsyncQueue",`${e}: ${n}`),mr(n))return new x(k.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class Xn{static emptySet(e){return new Xn(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||$.comparator(t.key,r.key):(t,r)=>$.comparator(t.key,r.key),this.keyedMap=qr(),this.sortedSet=new be(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Xn)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new Xn;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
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
 */class uu{constructor(){this.fa=new be($.comparator)}track(e){const t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):H(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}}class ur{constructor(e,t,r,s,i,a,c,l,d){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(e,t,r,s,i){const a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new ur(e,t,Xn.emptySet(t),a,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Bi(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class Ry{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class Cy{constructor(){this.queries=du(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){const s=Q(t),i=s.queries;s.queries=du(),i.forEach(((a,c)=>{for(const l of c.wa)l.onError(r)}))})(this,new x(k.ABORTED,"Firestore shutting down"))}}function du(){return new xn((n=>Vd(n)),Bi)}async function mh(n,e){const t=Q(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.Sa()&&e.ba()&&(r=2):(i=new Ry,r=e.ba()?0:1);try{switch(r){case 0:i.ya=await t.onListen(s,!0);break;case 1:i.ya=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){const c=La(a,`Initialization of query '${zn(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&Fa(t)}async function gh(n,e){const t=Q(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const a=i.wa.indexOf(e);a>=0&&(i.wa.splice(a,1),i.wa.length===0?s=e.ba()?0:1:!i.Sa()&&e.ba()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function Py(n,e){const t=Q(n);let r=!1;for(const s of e){const i=s.query,a=t.queries.get(i);if(a){for(const c of a.wa)c.Ca(s)&&(r=!0);a.ya=s}}r&&Fa(t)}function Dy(n,e,t){const r=Q(n),s=r.queries.get(e);if(s)for(const i of s.wa)i.onError(t);r.queries.delete(e)}function Fa(n){n.Da.forEach((e=>{e.next()}))}var ra,hu;(hu=ra||(ra={})).Fa="default",hu.Cache="cache";class _h{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new ur(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=ur.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==ra.Cache}}/**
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
 */class yh{constructor(e){this.key=e}}class vh{constructor(e){this.key=e}}class ky{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=ee(),this.mutatedKeys=ee(),this.Xa=Od(e),this.eu=new Xn(this.Xa)}get tu(){return this.Ha}nu(e,t){const r=t?t.ru:new uu,s=t?t.eu:this.eu;let i=t?t.mutatedKeys:this.mutatedKeys,a=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal(((f,p)=>{const m=s.get(f),w=ji(this.query,p)?p:null,R=!!m&&this.mutatedKeys.has(m.key),C=!!w&&(w.hasLocalMutations||this.mutatedKeys.has(w.key)&&w.hasCommittedMutations);let b=!1;m&&w?m.data.isEqual(w.data)?R!==C&&(r.track({type:3,doc:w}),b=!0):this.iu(m,w)||(r.track({type:2,doc:w}),b=!0,(l&&this.Xa(w,l)>0||d&&this.Xa(w,d)<0)&&(c=!0)):!m&&w?(r.track({type:0,doc:w}),b=!0):m&&!w&&(r.track({type:1,doc:m}),b=!0,(l||d)&&(c=!0)),b&&(w?(a=a.add(w),i=C?i.add(f):i.delete(f)):(a=a.delete(f),i=i.delete(f)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const f=this.query.limitType==="F"?a.last():a.first();a=a.delete(f.key),i=i.delete(f.key),r.track({type:1,doc:f})}return{eu:a,ru:r,Ds:c,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort(((f,p)=>(function(w,R){const C=b=>{switch(b){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return H(20277,{At:b})}};return C(w)-C(R)})(f.type,p.type)||this.Xa(f.doc,p.doc))),this.su(r),s=s!=null&&s;const c=t&&!s?this.ou():[],l=this.Za.size===0&&this.current&&!s?1:0,d=l!==this.Ya;return this.Ya=l,a.length!==0||d?{snapshot:new ur(this.query,e.eu,i,a,e.mutatedKeys,l===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new uu,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=ee(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));const t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new vh(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new yh(r))})),t}uu(e){this.Ha=e.qs,this.Za=ee();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return ur.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const Ua="SyncEngine";class Ny{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class Vy{constructor(e){this.key=e,this.lu=!1}}class Oy{constructor(e,t,r,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new xn((c=>Vd(c)),Bi),this.Tu=new Map,this.Iu=new Set,this.du=new be($.comparator),this.Eu=new Map,this.Au=new Ra,this.Ru={},this.Vu=new Map,this.mu=lr.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function My(n,e,t=!0){const r=Ah(n);let s;const i=r.Pu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.cu()):s=await Ih(r,e,t,!0),s}async function xy(n,e){const t=Ah(n);await Ih(t,e,!0,!1)}async function Ih(n,e,t,r){const s=await ny(n.localStore,wt(e)),i=s.targetId,a=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await Ly(n,e,i,a==="current",s.resumeToken)),n.isPrimaryClient&&t&&lh(n.remoteStore,s),c}async function Ly(n,e,t,r,s){n.gu=(p,m,w)=>(async function(C,b,N,M){let O=b.view.nu(N);O.Ds&&(O=await su(C.localStore,b.query,!1).then((({documents:T})=>b.view.nu(T,O))));const B=M&&M.targetChanges.get(b.targetId),fe=M&&M.targetMismatches.get(b.targetId)!=null,Y=b.view.applyChanges(O,C.isPrimaryClient,B,fe);return pu(C,b.targetId,Y._u),Y.snapshot})(n,p,m,w);const i=await su(n.localStore,e,!0),a=new ky(e,i.qs),c=a.nu(i.documents),l=fs.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),d=a.applyChanges(c,n.isPrimaryClient,l);pu(n,t,d._u);const f=new Ny(e,t,a);return n.Pu.set(e,f),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function Fy(n,e,t){const r=Q(n),s=r.Pu.get(e),i=r.Tu.get(s.targetId);if(i.length>1)return r.Tu.set(s.targetId,i.filter((a=>!Bi(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await ta(r.localStore,s.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(s.targetId),t&&Na(r.remoteStore,s.targetId),sa(r,s.targetId)})).catch(pr)):(sa(r,s.targetId),await ta(r.localStore,s.targetId,!0))}async function Uy(n,e){const t=Q(n),r=t.Pu.get(e),s=t.Tu.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Na(t.remoteStore,r.targetId))}async function qy(n,e,t){const r=Gy(n);try{const s=await(function(a,c){const l=Q(a),d=ye.now(),f=c.reduce(((w,R)=>w.add(R.key)),ee());let p,m;return l.persistence.runTransaction("Locally write mutations","readwrite",(w=>{let R=Lt(),C=ee();return l.Os.getEntries(w,f).next((b=>{R=b,R.forEach(((N,M)=>{M.isValidDocument()||(C=C.add(N))}))})).next((()=>l.localDocuments.getOverlayedDocuments(w,R))).next((b=>{p=b;const N=[];for(const M of c){const O=s_(M,p.get(M.key).overlayedDocument);O!=null&&N.push(new _n(M.key,O,Sd(O.value.mapValue),Ve.exists(!0)))}return l.mutationQueue.addMutationBatch(w,d,N,c)})).next((b=>{m=b;const N=b.applyToLocalDocumentSet(p,C);return l.documentOverlayCache.saveOverlays(w,b.batchId,N)}))})).then((()=>({batchId:m.batchId,changes:xd(p)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),(function(a,c,l){let d=a.Ru[a.currentUser.toKey()];d||(d=new be(X)),d=d.insert(c,l),a.Ru[a.currentUser.toKey()]=d})(r,s.batchId,t),await ms(r,s.changes),await Ki(r.remoteStore)}catch(s){const i=La(s,"Failed to persist write");t.reject(i)}}async function Eh(n,e){const t=Q(n);try{const r=await Z_(t.localStore,e);e.targetChanges.forEach(((s,i)=>{const a=t.Eu.get(i);a&&(se(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.lu=!0:s.modifiedDocuments.size>0?se(a.lu,14607):s.removedDocuments.size>0&&(se(a.lu,42227),a.lu=!1))})),await ms(t,r,e)}catch(r){await pr(r)}}function fu(n,e,t){const r=Q(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Pu.forEach(((i,a)=>{const c=a.view.va(e);c.snapshot&&s.push(c.snapshot)})),(function(a,c){const l=Q(a);l.onlineState=c;let d=!1;l.queries.forEach(((f,p)=>{for(const m of p.wa)m.va(c)&&(d=!0)})),d&&Fa(l)})(r.eventManager,e),s.length&&r.hu.J_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function By(n,e,t){const r=Q(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Eu.get(e),i=s&&s.key;if(i){let a=new be($.comparator);a=a.insert(i,xe.newNoDocument(i,W.min()));const c=ee().add(i),l=new Hi(W.min(),new Map,new be(X),a,c);await Eh(r,l),r.du=r.du.remove(i),r.Eu.delete(e),qa(r)}else await ta(r.localStore,e,!1).then((()=>sa(r,e,t))).catch(pr)}async function jy(n,e){const t=Q(n),r=e.batch.batchId;try{const s=await X_(t.localStore,e);Th(t,r,null),wh(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await ms(t,s)}catch(s){await pr(s)}}async function $y(n,e,t){const r=Q(n);try{const s=await(function(a,c){const l=Q(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let f;return l.mutationQueue.lookupMutationBatch(d,c).next((p=>(se(p!==null,37113),f=p.keys(),l.mutationQueue.removeMutationBatch(d,p)))).next((()=>l.mutationQueue.performConsistencyCheck(d))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(d,f,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f))).next((()=>l.localDocuments.getDocuments(d,f)))}))})(r.localStore,e);Th(r,e,t),wh(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await ms(r,s)}catch(s){await pr(s)}}function wh(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function Th(n,e,t){const r=Q(n);let s=r.Ru[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ru[r.currentUser.toKey()]=s}}function sa(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||bh(n,r)}))}function bh(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(Na(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),qa(n))}function pu(n,e,t){for(const r of t)r instanceof yh?(n.Au.addReference(r.key,e),zy(n,r)):r instanceof vh?(U(Ua,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||bh(n,r.key)):H(19791,{yu:r})}function zy(n,e){const t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(U(Ua,"New document in limbo: "+t),n.Iu.add(r),qa(n))}function qa(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new $(de.fromString(e)),r=n.mu.next();n.Eu.set(r,new Vy(t)),n.du=n.du.insert(t,r),lh(n.remoteStore,new en(wt(Ea(t.path)),r,"TargetPurposeLimboResolution",Fi.ue))}}async function ms(n,e,t){const r=Q(n),s=[],i=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((c,l)=>{a.push(r.gu(l,e,t).then((d=>{var f;if((d||t)&&r.isPrimaryClient){const p=d?!d.fromCache:(f=t==null?void 0:t.targetChanges.get(l.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(l.targetId,p?"current":"not-current")}if(d){s.push(d);const p=Pa.Es(l.targetId,d);i.push(p)}})))})),await Promise.all(a),r.hu.J_(s),await(async function(l,d){const f=Q(l);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(p=>V.forEach(d,(m=>V.forEach(m.Is,(w=>f.persistence.referenceDelegate.addReference(p,m.targetId,w))).next((()=>V.forEach(m.ds,(w=>f.persistence.referenceDelegate.removeReference(p,m.targetId,w)))))))))}catch(p){if(!mr(p))throw p;U(Da,"Failed to update sequence numbers: "+p)}for(const p of d){const m=p.targetId;if(!p.fromCache){const w=f.Fs.get(m),R=w.snapshotVersion,C=w.withLastLimboFreeSnapshotVersion(R);f.Fs=f.Fs.insert(m,C)}}})(r.localStore,i))}async function Hy(n,e){const t=Q(n);if(!t.currentUser.isEqual(e)){U(Ua,"User change. New user:",e.toKey());const r=await oh(t.localStore,e);t.currentUser=e,(function(i,a){i.Vu.forEach((c=>{c.forEach((l=>{l.reject(new x(k.CANCELLED,a))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await ms(t,r.Bs)}}function Wy(n,e){const t=Q(n),r=t.Eu.get(e);if(r&&r.lu)return ee().add(r.key);{let s=ee();const i=t.Tu.get(e);if(!i)return s;for(const a of i){const c=t.Pu.get(a);s=s.unionWith(c.view.tu)}return s}}function Ah(n){const e=Q(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Eh.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Wy.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=By.bind(null,e),e.hu.J_=Py.bind(null,e.eventManager),e.hu.pu=Dy.bind(null,e.eventManager),e}function Gy(n){const e=Q(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=jy.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=$y.bind(null,e),e}class Ei{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Wi(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Y_(this.persistence,new K_,e.initialUser,this.serializer)}Du(e){return new ih(Ca.Vi,this.serializer)}bu(e){return new sy}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Ei.provider={build:()=>new Ei};class Ky extends Ei{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){se(this.persistence.referenceDelegate instanceof vi,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new V_(r,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?at.withCacheSize(this.cacheSizeBytes):at.DEFAULT;return new ih((r=>vi.Vi(r,t)),this.serializer)}}class ia{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>fu(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Hy.bind(null,this.syncEngine),await Sy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Cy})()}createDatastore(e){const t=Wi(e.databaseInfo.databaseId),r=(function(i){return new ly(i)})(e.databaseInfo);return(function(i,a,c,l){return new fy(i,a,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,a,c){return new my(r,s,i,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>fu(this.syncEngine,t,0)),(function(){return au.C()?new au:new iy})())}createSyncEngine(e,t){return(function(s,i,a,c,l,d,f){const p=new Oy(s,i,a,c,l,d);return f&&(p.fu=!0),p})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(s){const i=Q(s);U(Nn,"RemoteStore shutting down."),i.Ia.add(5),await ps(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}ia.provider={build:()=>new ia};/**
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
 */class Sh{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):xt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */class Qy{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new x(k.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await(async function(s,i){const a=Q(s),c={documents:i.map((p=>yi(a.serializer,p)))},l=await a.Jo("BatchGetDocuments",a.serializer.databaseId,de.emptyPath(),c,i.length),d=new Map;l.forEach((p=>{const m=g_(a.serializer,p);d.set(m.key.toString(),m)}));const f=[];return i.forEach((p=>{const m=d.get(p.toString());se(!!m,55234,{key:p}),f.push(m)})),f})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new hs(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{const s=$.fromPath(r);this.mutations.push(new Hd(s,this.precondition(s)))})),await(async function(r,s){const i=Q(r),a={writes:s.map((c=>eh(i.serializer,c)))};await i.Wo("Commit",i.serializer.databaseId,de.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw H(50498,{Wu:e.constructor.name});t=W.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new x(k.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(W.min())?Ve.exists(!1):Ve.updateTime(t):Ve.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(W.min()))throw new x(k.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Ve.updateTime(t)}return Ve.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class Jy{constructor(e,t,r,s,i){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=s,this.deferred=i,this.Gu=r.maxAttempts,this.F_=new ka(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_((async()=>{const e=new Qy(this.datastore),t=this.Ju(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((s=>{this.Hu(s)}))))})).catch((r=>{this.Hu(r)}))}))}Ju(e){try{const t=this.updateFunction(e);return!us(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget((()=>(this.ju(),Promise.resolve())))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!Wd(t)}return!1}}/**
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
 */const mn="FirestoreClient";class Yy{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=Ye.UNAUTHENTICATED,this.clientId=ga.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,(async a=>{U(mn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(U(mn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Et;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=La(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function xo(n,e){n.asyncQueue.verifyOperationInProgress(),U(mn,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async s=>{r.isEqual(s)||(await oh(e.localStore,s),r=s)})),e.persistence.setDatabaseDeletedListener((()=>{ln("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{U("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((s=>{ln("Terminating Firestore due to IndexedDb database deletion failed",s)}))})),n._offlineComponents=e}async function mu(n,e){n.asyncQueue.verifyOperationInProgress();const t=await Xy(n);U(mn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>lu(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,s)=>lu(e.remoteStore,s))),n._onlineComponents=e}async function Xy(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){U(mn,"Using user provided OfflineComponentProvider");try{await xo(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===k.FAILED_PRECONDITION||s.code===k.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;ln("Error using user provided cache. Falling back to memory cache: "+t),await xo(n,new Ei)}}else U(mn,"Using default OfflineComponentProvider"),await xo(n,new Ky(void 0));return n._offlineComponents}async function Ba(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(U(mn,"Using user provided OnlineComponentProvider"),await mu(n,n._uninitializedComponentsProvider._online)):(U(mn,"Using default OnlineComponentProvider"),await mu(n,new ia))),n._onlineComponents}function Zy(n){return Ba(n).then((e=>e.syncEngine))}function ev(n){return Ba(n).then((e=>e.datastore))}async function Rh(n){const e=await Ba(n),t=e.eventManager;return t.onListen=My.bind(null,e.syncEngine),t.onUnlisten=Fy.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=xy.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Uy.bind(null,e.syncEngine),t}function tv(n,e,t={}){const r=new Et;return n.asyncQueue.enqueueAndForget((async()=>(function(i,a,c,l,d){const f=new Sh({next:m=>{f.Ou(),a.enqueueAndForget((()=>gh(i,p)));const w=m.docs.has(c);!w&&m.fromCache?d.reject(new x(k.UNAVAILABLE,"Failed to get document because the client is offline.")):w&&m.fromCache&&l&&l.source==="server"?d.reject(new x(k.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),p=new _h(Ea(c.path),f,{includeMetadataChanges:!0,ka:!0});return mh(i,p)})(await Rh(n),n.asyncQueue,e,t,r))),r.promise}function nv(n,e,t={}){const r=new Et;return n.asyncQueue.enqueueAndForget((async()=>(function(i,a,c,l,d){const f=new Sh({next:m=>{f.Ou(),a.enqueueAndForget((()=>gh(i,p))),m.fromCache&&l.source==="server"?d.reject(new x(k.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(m)},error:m=>d.reject(m)}),p=new _h(c,f,{includeMetadataChanges:!0,ka:!0});return mh(i,p)})(await Rh(n),n.asyncQueue,e,t,r))),r.promise}/**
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
 */function Ch(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const gu=new Map;/**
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
 */const Ph="firestore.googleapis.com",_u=!0;class yu{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new x(k.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Ph,this.ssl=_u}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:_u;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=sh;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<k_)throw new x(k.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}_g("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Ch((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new x(k.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new x(k.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new x(k.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Qi{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new yu({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new x(k.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new x(k.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new yu(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new cg;switch(r.type){case"firstParty":return new hg(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new x(k.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=gu.get(t);r&&(U("ComponentProvider","Removing Datastore"),gu.delete(t),r.terminate())})(this),Promise.resolve()}}function rv(n,e,t,r={}){var s;n=pt(n,Qi);const i=dr(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),l=`${e}:${t}`;i&&(Xu(`https://${l}`),Zu("Firestore",!0)),a.host!==Ph&&a.host!==l&&ln("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const d=Object.assign(Object.assign({},a),{host:l,ssl:i,emulatorOptions:r});if(!Pn(d,c)&&(n._setSettings(d),r.mockUserToken)){let f,p;if(typeof r.mockUserToken=="string")f=r.mockUserToken,p=Ye.MOCK_USER;else{f=Mp(r.mockUserToken,(s=n._app)===null||s===void 0?void 0:s.options.projectId);const m=r.mockUserToken.sub||r.mockUserToken.user_id;if(!m)throw new x(k.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");p=new Ye(m)}n._authCredentials=new lg(new fd(f,p))}}/**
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
 */class yn{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new yn(this.firestore,e,this._query)}}class Se{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new an(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Se(this.firestore,e,this._key)}toJSON(){return{type:Se._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(ls(t,Se._jsonSchema))return new Se(e,r||null,new $(de.fromString(t.referencePath)))}}Se._jsonSchemaVersion="firestore/documentReference/1.0",Se._jsonSchema={type:Ne("string",Se._jsonSchemaVersion),referencePath:Ne("string")};class an extends yn{constructor(e,t,r){super(e,t,Ea(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Se(this.firestore,null,new $(e))}withConverter(e){return new an(this.firestore,e,this._path)}}function sv(n,e,...t){if(n=Ie(n),md("collection","path",e),n instanceof Qi){const r=de.fromString(e,...t);return Nl(r),new an(n,null,r)}{if(!(n instanceof Se||n instanceof an))throw new x(k.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(de.fromString(e,...t));return Nl(r),new an(n.firestore,null,r)}}function Re(n,e,...t){if(n=Ie(n),arguments.length===1&&(e=ga.newId()),md("doc","path",e),n instanceof Qi){const r=de.fromString(e,...t);return kl(r),new Se(n,null,new $(r))}{if(!(n instanceof Se||n instanceof an))throw new x(k.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(de.fromString(e,...t));return kl(r),new Se(n.firestore,n instanceof an?n.converter:null,new $(r))}}/**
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
 */const vu="AsyncQueue";class Iu{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new ka(this,"async_queue_retry"),this.oc=()=>{const r=Mo();r&&U(vu,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;const t=Mo();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Mo();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new Et;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!mr(e))throw e;U(vu,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,xt("INTERNAL UNHANDLED ERROR: ",Eu(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const s=xa.createAndSchedule(this,e,t,r,(i=>this.lc(i)));return this.ec.push(s),s}ac(){this.tc&&H(47125,{hc:Eu(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function Eu(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class vn extends Qi{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new Iu,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Iu(e),this._firestoreClient=void 0,await e}}}function iv(n,e){const t=typeof n=="object"?n:rd(),r=typeof n=="string"?n:di,s=pa(t,"firestore").getImmediate({identifier:r});if(!s._initialized){const i=Vp("firestore");i&&rv(s,...i)}return s}function gs(n){if(n._terminated)throw new x(k.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||ov(n),n._firestoreClient}function ov(n){var e,t,r;const s=n._freezeSettings(),i=(function(c,l,d,f){return new Cg(c,l,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Ch(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new Yy(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){const l=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(l),_online:l}})(n._componentsProvider))}/**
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
 */class lt{constructor(e){this._byteString=e}static fromBase64String(e){try{return new lt(ze.fromBase64String(e))}catch(t){throw new x(k.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new lt(ze.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:lt._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ls(e,lt._jsonSchema))return lt.fromBase64String(e.bytes)}}lt._jsonSchemaVersion="firestore/bytes/1.0",lt._jsonSchema={type:Ne("string",lt._jsonSchemaVersion),bytes:Ne("string")};/**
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
 */class yr{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new x(k.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new $e(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Ji{constructor(e){this._methodName=e}}/**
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
 */class Tt{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new x(k.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new x(k.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return X(this._lat,e._lat)||X(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Tt._jsonSchemaVersion}}static fromJSON(e){if(ls(e,Tt._jsonSchema))return new Tt(e.latitude,e.longitude)}}Tt._jsonSchemaVersion="firestore/geoPoint/1.0",Tt._jsonSchema={type:Ne("string",Tt._jsonSchemaVersion),latitude:Ne("number"),longitude:Ne("number")};/**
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
 */class bt{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:bt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ls(e,bt._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new bt(e.vectorValues);throw new x(k.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}bt._jsonSchemaVersion="firestore/vectorValue/1.0",bt._jsonSchema={type:Ne("string",bt._jsonSchemaVersion),vectorValues:Ne("object")};/**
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
 */const av=/^__.*__$/;class cv{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new _n(e,this.data,this.fieldMask,t,this.fieldTransforms):new ds(e,this.data,t,this.fieldTransforms)}}class Dh{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new _n(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function kh(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw H(40011,{Ec:n})}}class ja{constructor(e,t,r,s,i,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new ja(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Rc({path:r,mc:!1});return s.fc(e),s}gc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Rc({path:r,mc:!1});return s.Ac(),s}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return wi(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(kh(this.Ec)&&av.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class lv{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Wi(e)}Dc(e,t,r,s=!1){return new ja({Ec:e,methodName:t,bc:r,path:$e.emptyPath(),mc:!1,Sc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function vr(n){const e=n._freezeSettings(),t=Wi(n._databaseId);return new lv(n._databaseId,!!e.ignoreUndefinedProperties,t)}function $a(n,e,t,r,s,i={}){const a=n.Dc(i.merge||i.mergeFields?2:0,e,t,s);Ga("Data must be an object, but it was:",a,r);const c=Vh(r,a);let l,d;if(i.merge)l=new ut(a.fieldMask),d=a.fieldTransforms;else if(i.mergeFields){const f=[];for(const p of i.mergeFields){const m=oa(e,p,t);if(!a.contains(m))throw new x(k.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);Mh(f,m)||f.push(m)}l=new ut(f),d=a.fieldTransforms.filter((p=>l.covers(p.field)))}else l=null,d=a.fieldTransforms;return new cv(new rt(c),l,d)}class Yi extends Ji{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Yi}}class za extends Ji{_toFieldTransform(e){return new e_(e.path,new ts)}isEqual(e){return e instanceof za}}function Ha(n,e,t,r){const s=n.Dc(1,e,t);Ga("Data must be an object, but it was:",s,r);const i=[],a=rt.empty();gn(r,((l,d)=>{const f=Ka(e,l,t);d=Ie(d);const p=s.gc(f);if(d instanceof Yi)i.push(f);else{const m=_s(d,p);m!=null&&(i.push(f),a.set(f,m))}}));const c=new ut(i);return new Dh(a,c,s.fieldTransforms)}function Wa(n,e,t,r,s,i){const a=n.Dc(1,e,t),c=[oa(e,r,t)],l=[s];if(i.length%2!=0)throw new x(k.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)c.push(oa(e,i[m])),l.push(i[m+1]);const d=[],f=rt.empty();for(let m=c.length-1;m>=0;--m)if(!Mh(d,c[m])){const w=c[m];let R=l[m];R=Ie(R);const C=a.gc(w);if(R instanceof Yi)d.push(w);else{const b=_s(R,C);b!=null&&(d.push(w),f.set(w,b))}}const p=new ut(d);return new Dh(f,p,a.fieldTransforms)}function Nh(n,e,t,r=!1){return _s(t,n.Dc(r?4:3,e))}function _s(n,e){if(Oh(n=Ie(n)))return Ga("Unsupported field value:",e,n),Vh(n,e);if(n instanceof Ji)return(function(r,s){if(!kh(s.Ec))throw s.wc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.wc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,s){const i=[];let a=0;for(const c of r){let l=_s(c,s.yc(a));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),a++}return{arrayValue:{values:i}}})(n,e)}return(function(r,s){if((r=Ie(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Yg(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=ye.fromDate(r);return{timestampValue:_i(s.serializer,i)}}if(r instanceof ye){const i=new ye(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:_i(s.serializer,i)}}if(r instanceof Tt)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof lt)return{bytesValue:Jd(s.serializer,r._byteString)};if(r instanceof Se){const i=s.databaseId,a=r.firestore._databaseId;if(!a.isEqual(i))throw s.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Sa(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof bt)return(function(a,c){return{mapValue:{fields:{[bd]:{stringValue:Ad},[hi]:{arrayValue:{values:a.toArray().map((d=>{if(typeof d!="number")throw c.wc("VectorValues must only contain numeric values.");return Ta(c.serializer,d)}))}}}}}})(r,s);throw s.wc(`Unsupported field value: ${Li(r)}`)})(n,e)}function Vh(n,e){const t={};return yd(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):gn(n,((r,s)=>{const i=_s(s,e.Vc(r));i!=null&&(t[r]=i)})),{mapValue:{fields:t}}}function Oh(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ye||n instanceof Tt||n instanceof lt||n instanceof Se||n instanceof Ji||n instanceof bt)}function Ga(n,e,t){if(!Oh(t)||!gd(t)){const r=Li(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function oa(n,e,t){if((e=Ie(e))instanceof yr)return e._internalPath;if(typeof e=="string")return Ka(n,e);throw wi("Field path arguments must be of type string or ",n,!1,void 0,t)}const uv=new RegExp("[~\\*/\\[\\]]");function Ka(n,e,t){if(e.search(uv)>=0)throw wi(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new yr(...e.split("."))._internalPath}catch{throw wi(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function wi(n,e,t,r,s){const i=r&&!r.isEmpty(),a=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||a)&&(l+=" (found",i&&(l+=` in field ${r}`),a&&(l+=` in document ${s}`),l+=")"),new x(k.INVALID_ARGUMENT,c+n+l)}function Mh(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class ss{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Se(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new dv(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Qa("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class dv extends ss{data(){return super.data()}}function Qa(n,e){return typeof e=="string"?Ka(n,e):e instanceof yr?e._internalPath:e._delegate._internalPath}class Ja{}class Ya extends Ja{}function hv(n,e,...t){let r=[];e instanceof Ja&&r.push(e),r=r.concat(t),(function(i){const a=i.filter((l=>l instanceof Xa)).length,c=i.filter((l=>l instanceof Xi)).length;if(a>1||a>0&&c>0)throw new x(k.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const s of r)n=s._apply(n);return n}class Xi extends Ya{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Xi(e,t,r)}_apply(e){const t=this._parse(e);return xh(e._query,t),new yn(e.firestore,e.converter,Yo(e._query,t))}_parse(e){const t=vr(e.firestore);return(function(i,a,c,l,d,f,p){let m;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new x(k.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){Tu(p,f);const R=[];for(const C of p)R.push(wu(l,i,C));m={arrayValue:{values:R}}}else m=wu(l,i,p)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||Tu(p,f),m=Nh(c,a,p,f==="in"||f==="not-in");return ke.create(d,f,m)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Ee(n,e,t){const r=e,s=Qa("where",n);return Xi._create(s,r,t)}class Xa extends Ja{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Xa(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:yt.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s;const c=i.getFlattenedFilters();for(const l of c)xh(a,l),a=Yo(a,l)})(e._query,t),new yn(e.firestore,e.converter,Yo(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Za extends Ya{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new Za(e,t,r)}_apply(e){return new yn(e.firestore,e.converter,mi(e._query,this._limit,this._limitType))}}function fv(n){return Za._create("limit",n,"F")}class ec extends Ya{constructor(e,t,r){super(),this.type=e,this._docOrFields=t,this._inclusive=r}static _create(e,t,r){return new ec(e,t,r)}_apply(e){const t=mv(e,this.type,this._docOrFields,this._inclusive);return new yn(e.firestore,e.converter,(function(s,i){return new gr(s.path,s.collectionGroup,s.explicitOrderBy.slice(),s.filters.slice(),s.limit,s.limitType,i,s.endAt)})(e._query,t))}}function pv(...n){return ec._create("startAfter",n,!1)}function mv(n,e,t,r){if(t[0]=Ie(t[0]),t[0]instanceof ss)return(function(i,a,c,l,d){if(!l)throw new x(k.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${c}().`);const f=[];for(const p of Yn(i))if(p.field.isKeyField())f.push(fi(a,l.key));else{const m=l.data.field(p.field);if(Ui(m))throw new x(k.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+p.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(m===null){const w=p.field.canonicalString();throw new x(k.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${w}' (used as the orderBy) does not exist.`)}f.push(m)}return new cr(f,d)})(n._query,n.firestore._databaseId,e,t[0]._document,r);{const s=vr(n.firestore);return(function(a,c,l,d,f,p){const m=a.explicitOrderBy;if(f.length>m.length)throw new x(k.INVALID_ARGUMENT,`Too many arguments provided to ${d}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const w=[];for(let R=0;R<f.length;R++){const C=f[R];if(m[R].field.isKeyField()){if(typeof C!="string")throw new x(k.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${d}(), but got a ${typeof C}`);if(!wa(a)&&C.indexOf("/")!==-1)throw new x(k.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${d}() must be a plain document ID, but '${C}' contains a slash.`);const b=a.path.child(de.fromString(C));if(!$.isDocumentKey(b))throw new x(k.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${d}() must result in a valid document path, but '${b}' is not because it contains an odd number of segments.`);const N=new $(b);w.push(fi(c,N))}else{const b=Nh(l,d,C);w.push(b)}}return new cr(w,p)})(n._query,n.firestore._databaseId,s,e,t,r)}}function wu(n,e,t){if(typeof(t=Ie(t))=="string"){if(t==="")throw new x(k.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!wa(e)&&t.indexOf("/")!==-1)throw new x(k.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(de.fromString(t));if(!$.isDocumentKey(r))throw new x(k.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return fi(n,new $(r))}if(t instanceof Se)return fi(n,t._key);throw new x(k.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Li(t)}.`)}function Tu(n,e){if(!Array.isArray(n)||n.length===0)throw new x(k.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function xh(n,e){const t=(function(s,i){for(const a of s)for(const c of a.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new x(k.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new x(k.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Lh{convertValue(e,t="none"){switch(fn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ce(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(hn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw H(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return gn(e,((s,i)=>{r[s]=this.convertValue(i,t)})),r}convertVectorValue(e){var t,r,s;const i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t[hi].arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map((a=>Ce(a.doubleValue)));return new bt(i)}convertGeoPoint(e){return new Tt(Ce(e.latitude),Ce(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=qi(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Xr(e));default:return null}}convertTimestamp(e){const t=dn(e);return new ye(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=de.fromString(e);se(rh(r),9688,{name:e});const s=new Zr(r.get(1),r.get(3)),i=new $(r.popFirst(5));return s.isEqual(t)||xt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function tc(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}class gv extends Lh{constructor(e){super(),this.firestore=e}convertBytes(e){return new lt(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Se(this.firestore,null,t)}}class Gn{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class cn extends ss{constructor(e,t,r,s,i,a){super(e,t,r,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Zs(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Qa("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new x(k.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=cn._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}cn._jsonSchemaVersion="firestore/documentSnapshot/1.0",cn._jsonSchema={type:Ne("string",cn._jsonSchemaVersion),bundleSource:Ne("string","DocumentSnapshot"),bundleName:Ne("string"),bundle:Ne("string")};class Zs extends cn{data(e={}){return super.data(e)}}class Zn{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Gn(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Zs(this._firestore,this._userDataWriter,r.key,r,new Gn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new x(k.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map((c=>{const l=new Zs(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Gn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{const l=new Zs(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Gn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,f=-1;return c.type!==0&&(d=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),f=a.indexOf(c.doc.key)),{type:_v(c.type),doc:l,oldIndex:d,newIndex:f}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new x(k.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Zn._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ga.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],r=[],s=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function _v(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return H(61501,{type:n})}}Zn._jsonSchemaVersion="firestore/querySnapshot/1.0",Zn._jsonSchema={type:Ne("string",Zn._jsonSchemaVersion),bundleSource:Ne("string","QuerySnapshot"),bundleName:Ne("string"),bundle:Ne("string")};class nc extends Lh{constructor(e){super(),this.firestore=e}convertBytes(e){return new lt(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Se(this.firestore,null,t)}}function it(n){n=pt(n,Se);const e=pt(n.firestore,vn);return tv(gs(e),n._key,{source:"server"}).then((t=>Iv(e,n,t)))}function yv(n){n=pt(n,yn);const e=pt(n.firestore,vn),t=gs(e),r=new nc(e);return nv(t,n._query,{source:"server"}).then((s=>new Zn(e,r,n,s)))}function Fh(n,e,t){n=pt(n,Se);const r=pt(n.firestore,vn),s=tc(n.converter,e,t);return Zi(r,[$a(vr(r),"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,Ve.none())])}function Ti(n,e,t,...r){n=pt(n,Se);const s=pt(n.firestore,vn),i=vr(s);let a;return a=typeof(e=Ie(e))=="string"||e instanceof yr?Wa(i,"updateDoc",n._key,e,t,r):Ha(i,"updateDoc",n._key,e),Zi(s,[a.toMutation(n._key,Ve.exists(!0))])}function vv(n){return Zi(pt(n.firestore,vn),[new hs(n._key,Ve.none())])}function Zi(n,e){return(function(r,s){const i=new Et;return r.asyncQueue.enqueueAndForget((async()=>qy(await Zy(r),s,i))),i.promise})(gs(n),e)}function Iv(n,e,t){const r=t.docs.get(e._key),s=new nc(n);return new cn(n,s,e._key,r,new Gn(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */const Ev={maxAttempts:5};/**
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
 */class wv{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=vr(e)}set(e,t,r){this._verifyNotCommitted();const s=tn(e,this._firestore),i=tc(s.converter,t,r),a=$a(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(a.toMutation(s._key,Ve.none())),this}update(e,t,r,...s){this._verifyNotCommitted();const i=tn(e,this._firestore);let a;return a=typeof(t=Ie(t))=="string"||t instanceof yr?Wa(this._dataReader,"WriteBatch.update",i._key,t,r,s):Ha(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,Ve.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=tn(e,this._firestore);return this._mutations=this._mutations.concat(new hs(t._key,Ve.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new x(k.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function tn(n,e){if((n=Ie(n)).firestore!==e)throw new x(k.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */class Tv{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=vr(e)}get(e){const t=tn(e,this._firestore),r=new gv(this._firestore);return this._transaction.lookup([t._key]).then((s=>{if(!s||s.length!==1)return H(24041);const i=s[0];if(i.isFoundDocument())return new ss(this._firestore,r,i.key,i,t.converter);if(i.isNoDocument())return new ss(this._firestore,r,t._key,null,t.converter);throw H(18433,{doc:i})}))}set(e,t,r){const s=tn(e,this._firestore),i=tc(s.converter,t,r),a=$a(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,a),this}update(e,t,r,...s){const i=tn(e,this._firestore);let a;return a=typeof(t=Ie(t))=="string"||t instanceof yr?Wa(this._dataReader,"Transaction.update",i._key,t,r,s):Ha(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,a),this}delete(e){const t=tn(e,this._firestore);return this._transaction.delete(t._key),this}}/**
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
 */class bv extends Tv{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=tn(e,this._firestore),r=new nc(this._firestore);return super.get(e).then((s=>new cn(this._firestore,r,t._key,s._document,new Gn(!1,!1),t.converter)))}}function me(n,e,t){n=pt(n,vn);const r=Object.assign(Object.assign({},Ev),t);return(function(i){if(i.maxAttempts<1)throw new x(k.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(i,a,c){const l=new Et;return i.asyncQueue.enqueueAndForget((async()=>{const d=await ev(i);new Jy(i.asyncQueue,d,c,a,l).zu()})),l.promise})(gs(n),(s=>e(new bv(n,s))),r)}function Uh(){return new za("serverTimestamp")}/**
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
 */function qh(n){return gs(n=pt(n,vn)),new wv(n,(e=>Zi(n,e)))}(function(e,t=!0){(function(s){fr=s})(hr),sr(new Dn("firestore",((r,{instanceIdentifier:s,options:i})=>{const a=r.getProvider("app").getImmediate(),c=new vn(new ug(r.getProvider("auth-internal")),new fg(a,r.getProvider("app-check-internal")),(function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new x(k.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Zr(d.options.projectId,f)})(a,s),a);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),sn(Sl,Rl,e),sn(Sl,Rl,"esm2017")})();const ve=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(new Date),K=n=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(n/100);function Av(n,e,t,r,s,i=ve()){const a=new Date(n+"T12:00:00Z");a.setUTCDate(a.getUTCDate()+e);const c=e?a.toISOString().slice(0,10):"",l=r&&t>=0?t+r:-1,d=c&&c<=i||l>=0&&s>=l?"Devido":l>=0&&s<0?"Odômetro indisponível":"Programado";return{end:c,target:l,status:d}}function D(n){return String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const Fe=n=>["aberta","agendada","em_execucao"].includes(n),Vn=n=>(n.qty||0)*(n.unitCost||0)-(n.discount||0)+(n.freight||0);var Sv="firebase",Rv="11.10.0";/**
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
 */sn(Sv,Rv,"app");function rc(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function Bh(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Cv=Bh,jh=new as("auth","Firebase",Bh());/**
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
 */const bi=new ha("@firebase/auth");function Pv(n,...e){bi.logLevel<=Z.WARN&&bi.warn(`Auth (${hr}): ${n}`,...e)}function ei(n,...e){bi.logLevel<=Z.ERROR&&bi.error(`Auth (${hr}): ${n}`,...e)}/**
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
 */function vt(n,...e){throw sc(n,...e)}function At(n,...e){return sc(n,...e)}function $h(n,e,t){const r=Object.assign(Object.assign({},Cv()),{[e]:t});return new as("auth","Firebase",r).create(e,{appName:n.name})}function Vt(n){return $h(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function sc(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return jh.create(n,...e)}function G(n,e,...t){if(!n)throw sc(e,...t)}function kt(n){const e="INTERNAL ASSERTION FAILED: "+n;throw ei(e),new Error(e)}function Ft(n,e){n||kt(e)}/**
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
 */function aa(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Dv(){return bu()==="http:"||bu()==="https:"}function bu(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function kv(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Dv()||Bp()||"connection"in navigator)?navigator.onLine:!0}function Nv(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class ys{constructor(e,t){this.shortDelay=e,this.longDelay=t,Ft(t>e,"Short delay should be less than long delay!"),this.isMobile=Fp()||jp()}get(){return kv()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function ic(n,e){Ft(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class zh{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;kt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;kt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;kt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Vv={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Ov=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Mv=new ys(3e4,6e4);function qt(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Bt(n,e,t,r,s={}){return Hh(n,s,async()=>{let i={},a={};r&&(e==="GET"?a=r:i={body:JSON.stringify(r)});const c=cs(Object.assign({key:n.config.apiKey},a)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const d=Object.assign({method:e,headers:l},i);return qp()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&dr(n.emulatorConfig.host)&&(d.credentials="include"),zh.fetch()(await Wh(n,n.config.apiHost,t,c),d)})}async function Hh(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},Vv),e);try{const s=new Lv(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const a=await i.json();if("needConfirmation"in a)throw Gs(n,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{const c=i.ok?a.errorMessage:a.error.message,[l,d]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Gs(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw Gs(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw Gs(n,"user-disabled",a);const f=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw $h(n,f,d);vt(n,f)}}catch(s){if(s instanceof Ut)throw s;vt(n,"network-request-failed",{message:String(s)})}}async function vs(n,e,t,r,s={}){const i=await Bt(n,e,t,r,s);return"mfaPendingCredential"in i&&vt(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function Wh(n,e,t,r){const s=`${e}${t}?${r}`,i=n,a=i.config.emulator?ic(n.config,s):`${n.config.apiScheme}://${s}`;return Ov.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function xv(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Lv{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(At(this.auth,"network-request-failed")),Mv.get())})}}function Gs(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=At(n,e,r);return s.customData._tokenResponse=t,s}function Au(n){return n!==void 0&&n.enterprise!==void 0}class Fv{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return xv(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Uv(n,e){return Bt(n,"GET","/v2/recaptchaConfig",qt(n,e))}/**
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
 */async function qv(n,e){return Bt(n,"POST","/v1/accounts:delete",e)}async function Ai(n,e){return Bt(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Qr(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Bv(n,e=!1){const t=Ie(n),r=await t.getIdToken(e),s=oc(r);G(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,a=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Qr(Lo(s.auth_time)),issuedAtTime:Qr(Lo(s.iat)),expirationTime:Qr(Lo(s.exp)),signInProvider:a||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Lo(n){return Number(n)*1e3}function oc(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return ei("JWT malformed, contained fewer than 3 sections"),null;try{const s=Ku(t);return s?JSON.parse(s):(ei("Failed to decode base64 JWT payload"),null)}catch(s){return ei("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Su(n){const e=oc(n);return G(e,"internal-error"),G(typeof e.exp<"u","internal-error"),G(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function is(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Ut&&jv(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function jv({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class $v{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class ca{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Qr(this.lastLoginAt),this.creationTime=Qr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Si(n){var e;const t=n.auth,r=await n.getIdToken(),s=await is(n,Ai(t,{idToken:r}));G(s==null?void 0:s.users.length,t,"internal-error");const i=s.users[0];n._notifyReloadListener(i);const a=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Kh(i.providerUserInfo):[],c=zv(n.providerData,a),l=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!(c!=null&&c.length),f=l?d:!1,p={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new ca(i.createdAt,i.lastLoginAt),isAnonymous:f};Object.assign(n,p)}async function Gh(n){const e=Ie(n);await Si(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function zv(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Kh(n){return n.map(e=>{var{providerId:t}=e,r=rc(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function Hv(n,e){const t=await Hh(n,{},async()=>{const r=cs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,a=await Wh(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:c,body:r};return n.emulatorConfig&&dr(n.emulatorConfig.host)&&(l.credentials="include"),zh.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Wv(n,e){return Bt(n,"POST","/v2/accounts:revokeToken",qt(n,e))}/**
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
 */class er{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){G(e.idToken,"internal-error"),G(typeof e.idToken<"u","internal-error"),G(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Su(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){G(e.length!==0,"internal-error");const t=Su(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(G(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await Hv(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,a=new er;return r&&(G(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),s&&(G(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(G(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new er,this.toJSON())}_performRefresh(){return kt("not implemented")}}/**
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
 */function Wt(n,e){G(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class _t{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=rc(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new $v(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new ca(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await is(this,this.stsTokenManager.getToken(this.auth,e));return G(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Bv(this,e)}reload(){return Gh(this)}_assign(e){this!==e&&(G(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new _t(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){G(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Si(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(ft(this.auth.app))return Promise.reject(Vt(this.auth));const e=await this.getIdToken();return await is(this,qv(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,a,c,l,d,f;const p=(r=t.displayName)!==null&&r!==void 0?r:void 0,m=(s=t.email)!==null&&s!==void 0?s:void 0,w=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,R=(a=t.photoURL)!==null&&a!==void 0?a:void 0,C=(c=t.tenantId)!==null&&c!==void 0?c:void 0,b=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,N=(d=t.createdAt)!==null&&d!==void 0?d:void 0,M=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:O,emailVerified:B,isAnonymous:fe,providerData:Y,stsTokenManager:T}=t;G(O&&T,e,"internal-error");const y=er.fromJSON(this.name,T);G(typeof O=="string",e,"internal-error"),Wt(p,e.name),Wt(m,e.name),G(typeof B=="boolean",e,"internal-error"),G(typeof fe=="boolean",e,"internal-error"),Wt(w,e.name),Wt(R,e.name),Wt(C,e.name),Wt(b,e.name),Wt(N,e.name),Wt(M,e.name);const E=new _t({uid:O,auth:e,email:m,emailVerified:B,displayName:p,isAnonymous:fe,photoURL:R,phoneNumber:w,tenantId:C,stsTokenManager:y,createdAt:N,lastLoginAt:M});return Y&&Array.isArray(Y)&&(E.providerData=Y.map(_=>Object.assign({},_))),b&&(E._redirectEventId=b),E}static async _fromIdTokenResponse(e,t,r=!1){const s=new er;s.updateFromServerResponse(t);const i=new _t({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Si(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];G(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Kh(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new er;c.updateFromIdToken(r);const l=new _t({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new ca(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,d),l}}/**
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
 */const Ru=new Map;function Nt(n){Ft(n instanceof Function,"Expected a class definition");let e=Ru.get(n);return e?(Ft(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Ru.set(n,e),e)}/**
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
 */class Qh{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Qh.type="NONE";const Cu=Qh;/**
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
 */function ti(n,e,t){return`firebase:${n}:${e}:${t}`}class tr{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=ti(this.userKey,s.apiKey,i),this.fullPersistenceKey=ti("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Ai(this.auth,{idToken:e}).catch(()=>{});return t?_t._fromGetAccountInfoResponse(this.auth,t,e):null}return _t._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new tr(Nt(Cu),e,r);const s=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||Nt(Cu);const a=ti(r,e.config.apiKey,e.name);let c=null;for(const d of t)try{const f=await d._get(a);if(f){let p;if(typeof f=="string"){const m=await Ai(e,{idToken:f}).catch(()=>{});if(!m)break;p=await _t._fromGetAccountInfoResponse(e,m,f)}else p=_t._fromJSON(e,f);d!==i&&(c=p),i=d;break}}catch{}const l=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new tr(i,e,r):(i=l[0],c&&await i._set(a,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(a)}catch{}})),new tr(i,e,r))}}/**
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
 */function Pu(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Zh(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Jh(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(tf(e))return"Blackberry";if(nf(e))return"Webos";if(Yh(e))return"Safari";if((e.includes("chrome/")||Xh(e))&&!e.includes("edge/"))return"Chrome";if(ef(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Jh(n=Ze()){return/firefox\//i.test(n)}function Yh(n=Ze()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Xh(n=Ze()){return/crios\//i.test(n)}function Zh(n=Ze()){return/iemobile/i.test(n)}function ef(n=Ze()){return/android/i.test(n)}function tf(n=Ze()){return/blackberry/i.test(n)}function nf(n=Ze()){return/webos/i.test(n)}function ac(n=Ze()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Gv(n=Ze()){var e;return ac(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Kv(){return $p()&&document.documentMode===10}function rf(n=Ze()){return ac(n)||ef(n)||nf(n)||tf(n)||/windows phone/i.test(n)||Zh(n)}/**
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
 */function sf(n,e=[]){let t;switch(n){case"Browser":t=Pu(Ze());break;case"Worker":t=`${Pu(Ze())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${hr}/${r}`}/**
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
 */class Qv{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((a,c)=>{try{const l=e(i);a(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function Jv(n,e={}){return Bt(n,"GET","/v2/passwordPolicy",qt(n,e))}/**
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
 */const Yv=6;class Xv{constructor(e){var t,r,s,i;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:Yv,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,a,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(a=l.containsNumericCharacter)!==null&&a!==void 0?a:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class Zv{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Du(this),this.idTokenSubscription=new Du(this),this.beforeStateQueue=new Qv(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=jh,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Nt(t)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await tr.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Ai(this,{idToken:e}),r=await _t._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(ft(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!a||a===c)&&(l!=null&&l.user)&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return G(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Si(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Nv()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(ft(this.app))return Promise.reject(Vt(this));const t=e?Ie(e):null;return t&&G(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&G(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return ft(this.app)?Promise.reject(Vt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return ft(this.app)?Promise.reject(Vt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Nt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Jv(this),t=new Xv(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new as("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await Wv(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Nt(e)||this._popupRedirectResolver;G(t,this,"argument-error"),this.redirectPersistenceManager=await tr.create(this,[Nt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let a=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(G(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,s);return()=>{a=!0,l()}}else{const l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return G(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=sf(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;if(ft(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&Pv(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function In(n){return Ie(n)}class Du{constructor(e){this.auth=e,this.observer=null,this.addObserver=Yp(t=>this.observer=t)}get next(){return G(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let eo={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function eI(n){eo=n}function of(n){return eo.loadJS(n)}function tI(){return eo.recaptchaEnterpriseScript}function nI(){return eo.gapiScript}function rI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class sI{constructor(){this.enterprise=new iI}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class iI{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const oI="recaptcha-enterprise",af="NO_RECAPTCHA";class aI{constructor(e){this.type=oI,this.auth=In(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,c)=>{Uv(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const d=new Fv(l);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,a(d.siteKey)}}).catch(l=>{c(l)})})}function s(i,a,c){const l=window.grecaptcha;Au(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(d=>{a(d)}).catch(()=>{a(af)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new sI().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{r(this.auth).then(c=>{if(!t&&Au(window.grecaptcha))s(c,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=tI();l.length!==0&&(l+=c),of(l).then(()=>{s(c,i,a)}).catch(d=>{a(d)})}}).catch(c=>{a(c)})})}}async function ku(n,e,t,r=!1,s=!1){const i=new aI(n);let a;if(s)a=af;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}const c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){const l=c.phoneEnrollmentInfo.phoneNumber,d=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){const l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Ri(n,e,t,r,s){var i;if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await ku(n,e,t,t==="getOobCode");return r(n,a)}else return r(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const c=await ku(n,e,t,t==="getOobCode");return r(n,c)}else return Promise.reject(a)})}/**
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
 */function cI(n,e){const t=pa(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(Pn(i,e??{}))return s;vt(s,"already-initialized")}return t.initialize({options:e})}function lI(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(Nt);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function uI(n,e,t){const r=In(n);G(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=cf(e),{host:a,port:c}=dI(e),l=c===null?"":`:${c}`,d={url:`${i}//${a}${l}/`},f=Object.freeze({host:a,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){G(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),G(Pn(d,r.config.emulator)&&Pn(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,dr(a)?(Xu(`${i}//${a}${l}`),Zu("Auth",!0)):hI()}function cf(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function dI(n){const e=cf(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:Nu(r.substr(i.length+1))}}else{const[i,a]=r.split(":");return{host:i,port:Nu(a)}}}function Nu(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function hI(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class cc{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return kt("not implemented")}_getIdTokenResponse(e){return kt("not implemented")}_linkToIdToken(e,t){return kt("not implemented")}_getReauthenticationResolver(e){return kt("not implemented")}}async function fI(n,e){return Bt(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function pI(n,e){return vs(n,"POST","/v1/accounts:signInWithPassword",qt(n,e))}async function lf(n,e){return Bt(n,"POST","/v1/accounts:sendOobCode",qt(n,e))}async function mI(n,e){return lf(n,e)}async function gI(n,e){return lf(n,e)}/**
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
 */async function _I(n,e){return vs(n,"POST","/v1/accounts:signInWithEmailLink",qt(n,e))}async function yI(n,e){return vs(n,"POST","/v1/accounts:signInWithEmailLink",qt(n,e))}/**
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
 */class os extends cc{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new os(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new os(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ri(e,t,"signInWithPassword",pI);case"emailLink":return _I(e,{email:this._email,oobCode:this._password});default:vt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ri(e,r,"signUpPassword",fI);case"emailLink":return yI(e,{idToken:t,email:this._email,oobCode:this._password});default:vt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function nr(n,e){return vs(n,"POST","/v1/accounts:signInWithIdp",qt(n,e))}/**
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
 */const vI="http://localhost";class On extends cc{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new On(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):vt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=rc(t,["providerId","signInMethod"]);if(!r||!s)return null;const a=new On(r,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return nr(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,nr(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,nr(e,t)}buildRequest(){const e={requestUri:vI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=cs(t)}return e}}/**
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
 */function II(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function EI(n){const e=Lr(Fr(n)).link,t=e?Lr(Fr(e)).deep_link_id:null,r=Lr(Fr(n)).deep_link_id;return(r?Lr(Fr(r)).link:null)||r||t||e||n}class lc{constructor(e){var t,r,s,i,a,c;const l=Lr(Fr(e)),d=(t=l.apiKey)!==null&&t!==void 0?t:null,f=(r=l.oobCode)!==null&&r!==void 0?r:null,p=II((s=l.mode)!==null&&s!==void 0?s:null);G(d&&f&&p,"argument-error"),this.apiKey=d,this.operation=p,this.code=f,this.continueUrl=(i=l.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(a=l.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){const t=EI(e);try{return new lc(t)}catch{return null}}}/**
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
 */class Fn{constructor(){this.providerId=Fn.PROVIDER_ID}static credential(e,t){return os._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=lc.parseLink(t);return G(r,"argument-error"),os._fromEmailAndCode(e,r.code,r.tenantId)}}Fn.PROVIDER_ID="password";Fn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Fn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class uf{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Is extends uf{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Qt extends Is{constructor(){super("facebook.com")}static credential(e){return On._fromParams({providerId:Qt.PROVIDER_ID,signInMethod:Qt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Qt.credentialFromTaggedObject(e)}static credentialFromError(e){return Qt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Qt.credential(e.oauthAccessToken)}catch{return null}}}Qt.FACEBOOK_SIGN_IN_METHOD="facebook.com";Qt.PROVIDER_ID="facebook.com";/**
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
 */class Jt extends Is{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return On._fromParams({providerId:Jt.PROVIDER_ID,signInMethod:Jt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Jt.credentialFromTaggedObject(e)}static credentialFromError(e){return Jt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Jt.credential(t,r)}catch{return null}}}Jt.GOOGLE_SIGN_IN_METHOD="google.com";Jt.PROVIDER_ID="google.com";/**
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
 */class Yt extends Is{constructor(){super("github.com")}static credential(e){return On._fromParams({providerId:Yt.PROVIDER_ID,signInMethod:Yt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Yt.credentialFromTaggedObject(e)}static credentialFromError(e){return Yt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Yt.credential(e.oauthAccessToken)}catch{return null}}}Yt.GITHUB_SIGN_IN_METHOD="github.com";Yt.PROVIDER_ID="github.com";/**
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
 */class Xt extends Is{constructor(){super("twitter.com")}static credential(e,t){return On._fromParams({providerId:Xt.PROVIDER_ID,signInMethod:Xt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Xt.credentialFromTaggedObject(e)}static credentialFromError(e){return Xt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return Xt.credential(t,r)}catch{return null}}}Xt.TWITTER_SIGN_IN_METHOD="twitter.com";Xt.PROVIDER_ID="twitter.com";/**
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
 */async function wI(n,e){return vs(n,"POST","/v1/accounts:signUp",qt(n,e))}/**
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
 */class Mn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await _t._fromIdTokenResponse(e,r,s),a=Vu(r);return new Mn({user:i,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=Vu(r);return new Mn({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function Vu(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class Ci extends Ut{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Ci.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new Ci(e,t,r,s)}}function df(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Ci._fromErrorAndOperation(n,i,e,r):i})}async function TI(n,e,t=!1){const r=await is(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Mn._forOperation(n,"link",r)}/**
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
 */async function hf(n,e,t=!1){const{auth:r}=n;if(ft(r.app))return Promise.reject(Vt(r));const s="reauthenticate";try{const i=await is(n,df(r,s,e,n),t);G(i.idToken,r,"internal-error");const a=oc(i.idToken);G(a,r,"internal-error");const{sub:c}=a;return G(n.uid===c,r,"user-mismatch"),Mn._forOperation(n,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&vt(r,"user-mismatch"),i}}/**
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
 */async function ff(n,e,t=!1){if(ft(n.app))return Promise.reject(Vt(n));const r="signIn",s=await df(n,r,e),i=await Mn._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function bI(n,e){return ff(In(n),e)}async function AI(n,e){return hf(Ie(n),e)}/**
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
 */async function pf(n){const e=In(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function SI(n,e,t){const r=In(n);await Ri(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",gI)}async function RI(n,e,t){if(ft(n.app))return Promise.reject(Vt(n));const r=In(n),a=await Ri(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",wI).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&pf(n),l}),c=await Mn._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(c.user),c}function CI(n,e,t){return ft(n.app)?Promise.reject(Vt(n)):bI(Ie(n),Fn.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&pf(n),r})}async function mf(n,e){const t=Ie(n),s={requestType:"VERIFY_EMAIL",idToken:await n.getIdToken()},{email:i}=await mI(t.auth,s);i!==n.email&&await n.reload()}function PI(n,e,t,r){return Ie(n).onIdTokenChanged(e,t,r)}function DI(n,e,t){return Ie(n).beforeAuthStateChanged(e,t)}function kI(n,e,t,r){return Ie(n).onAuthStateChanged(e,t,r)}function NI(n){return Ie(n).signOut()}const Pi="__sak";/**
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
 */class gf{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Pi,"1"),this.storage.removeItem(Pi),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const VI=1e3,OI=10;class _f extends gf{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=rf(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},i=this.storage.getItem(r);Kv()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,OI):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},VI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}_f.type="LOCAL";const MI=_f;/**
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
 */class yf extends gf{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}yf.type="SESSION";const vf=yf;/**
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
 */function xI(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class to{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new to(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(a).map(async d=>d(t.origin,i)),l=await xI(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}to.receivers=[];/**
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
 */function uc(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class LI{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((c,l)=>{const d=uc("",20);s.port1.start();const f=setTimeout(()=>{l(new Error("unsupported_event"))},r);a={messageChannel:s,onMessage(p){const m=p;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(f),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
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
 */function St(){return window}function FI(n){St().location.href=n}/**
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
 */function If(){return typeof St().WorkerGlobalScope<"u"&&typeof St().importScripts=="function"}async function UI(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function qI(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function BI(){return If()?self:null}/**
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
 */const Ef="firebaseLocalStorageDb",jI=1,Di="firebaseLocalStorage",wf="fbase_key";class Es{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function no(n,e){return n.transaction([Di],e?"readwrite":"readonly").objectStore(Di)}function $I(){const n=indexedDB.deleteDatabase(Ef);return new Es(n).toPromise()}function la(){const n=indexedDB.open(Ef,jI);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(Di,{keyPath:wf})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(Di)?e(r):(r.close(),await $I(),e(await la()))})})}async function Ou(n,e,t){const r=no(n,!0).put({[wf]:e,value:t});return new Es(r).toPromise()}async function zI(n,e){const t=no(n,!1).get(e),r=await new Es(t).toPromise();return r===void 0?null:r.value}function Mu(n,e){const t=no(n,!0).delete(e);return new Es(t).toPromise()}const HI=800,WI=3;class Tf{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await la(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>WI)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return If()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=to._getInstance(BI()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await UI(),!this.activeServiceWorker)return;this.sender=new LI(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||qI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await la();return await Ou(e,Pi,"1"),await Mu(e,Pi),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Ou(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>zI(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Mu(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=no(s,!1).getAll();return new Es(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),HI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Tf.type="LOCAL";const GI=Tf;new ys(3e4,6e4);/**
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
 */function KI(n,e){return e?Nt(e):(G(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class dc extends cc{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return nr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return nr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return nr(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function QI(n){return ff(n.auth,new dc(n),n.bypassAuthState)}function JI(n){const{auth:e,user:t}=n;return G(t,e,"internal-error"),hf(t,new dc(n),n.bypassAuthState)}async function YI(n){const{auth:e,user:t}=n;return G(t,e,"internal-error"),TI(t,new dc(n),n.bypassAuthState)}/**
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
 */class bf{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return QI;case"linkViaPopup":case"linkViaRedirect":return YI;case"reauthViaPopup":case"reauthViaRedirect":return JI;default:vt(this.auth,"internal-error")}}resolve(e){Ft(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ft(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const XI=new ys(2e3,1e4);class Kn extends bf{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Kn.currentPopupAction&&Kn.currentPopupAction.cancel(),Kn.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return G(e,this.auth,"internal-error"),e}async onExecution(){Ft(this.filter.length===1,"Popup operations only handle one event");const e=uc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(At(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(At(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Kn.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(At(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,XI.get())};e()}}Kn.currentPopupAction=null;/**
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
 */const ZI="pendingRedirect",ni=new Map;class eE extends bf{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=ni.get(this.auth._key());if(!e){try{const r=await tE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}ni.set(this.auth._key(),e)}return this.bypassAuthState||ni.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function tE(n,e){const t=sE(e),r=rE(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function nE(n,e){ni.set(n._key(),e)}function rE(n){return Nt(n._redirectPersistence)}function sE(n){return ti(ZI,n.config.apiKey,n.name)}async function iE(n,e,t=!1){if(ft(n.app))return Promise.reject(Vt(n));const r=In(n),s=KI(r,e),a=await new eE(r,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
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
 */const oE=600*1e3;class aE{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!cE(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!Af(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(At(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=oE&&this.cachedEventUids.clear(),this.cachedEventUids.has(xu(e))}saveEventToCache(e){this.cachedEventUids.add(xu(e)),this.lastProcessedEventTime=Date.now()}}function xu(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Af({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function cE(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Af(n);default:return!1}}/**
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
 */async function lE(n,e={}){return Bt(n,"GET","/v1/projects",e)}/**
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
 */const uE=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,dE=/^https?/;async function hE(n){if(n.config.emulator)return;const{authorizedDomains:e}=await lE(n);for(const t of e)try{if(fE(t))return}catch{}vt(n,"unauthorized-domain")}function fE(n){const e=aa(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!dE.test(t))return!1;if(uE.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const pE=new ys(3e4,6e4);function Lu(){const n=St().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function mE(n){return new Promise((e,t)=>{var r,s,i;function a(){Lu(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Lu(),t(At(n,"network-request-failed"))},timeout:pE.get()})}if(!((s=(r=St().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=St().gapi)===null||i===void 0)&&i.load)a();else{const c=rI("iframefcb");return St()[c]=()=>{gapi.load?a():t(At(n,"network-request-failed"))},of(`${nI()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw ri=null,e})}let ri=null;function gE(n){return ri=ri||mE(n),ri}/**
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
 */const _E=new ys(5e3,15e3),yE="__/auth/iframe",vE="emulator/auth/iframe",IE={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},EE=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function wE(n){const e=n.config;G(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?ic(e,vE):`https://${n.config.authDomain}/${yE}`,r={apiKey:e.apiKey,appName:n.name,v:hr},s=EE.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${cs(r).slice(1)}`}async function TE(n){const e=await gE(n),t=St().gapi;return G(t,n,"internal-error"),e.open({where:document.body,url:wE(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:IE,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const a=At(n,"network-request-failed"),c=St().setTimeout(()=>{i(a)},_E.get());function l(){St().clearTimeout(c),s(r)}r.ping(l).then(l,()=>{i(a)})}))}/**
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
 */const bE={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},AE=500,SE=600,RE="_blank",CE="http://localhost";class Fu{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function PE(n,e,t,r=AE,s=SE){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},bE),{width:r.toString(),height:s.toString(),top:i,left:a}),d=Ze().toLowerCase();t&&(c=Xh(d)?RE:t),Jh(d)&&(e=e||CE,l.scrollbars="yes");const f=Object.entries(l).reduce((m,[w,R])=>`${m}${w}=${R},`,"");if(Gv(d)&&c!=="_self")return DE(e||"",c),new Fu(null);const p=window.open(e||"",c,f);G(p,n,"popup-blocked");try{p.focus()}catch{}return new Fu(p)}function DE(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const kE="__/auth/handler",NE="emulator/auth/handler",VE=encodeURIComponent("fac");async function Uu(n,e,t,r,s,i){G(n.config.authDomain,n,"auth-domain-config-required"),G(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:hr,eventId:s};if(e instanceof uf){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",Jp(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,p]of Object.entries({}))a[f]=p}if(e instanceof Is){const f=e.getScopes().filter(p=>p!=="");f.length>0&&(a.scopes=f.join(","))}n.tenantId&&(a.tid=n.tenantId);const c=a;for(const f of Object.keys(c))c[f]===void 0&&delete c[f];const l=await n._getAppCheckToken(),d=l?`#${VE}=${encodeURIComponent(l)}`:"";return`${OE(n)}?${cs(c).slice(1)}${d}`}function OE({config:n}){return n.emulator?ic(n,NE):`https://${n.authDomain}/${kE}`}/**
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
 */const Fo="webStorageSupport";class ME{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=vf,this._completeRedirectFn=iE,this._overrideRedirectResult=nE}async _openPopup(e,t,r,s){var i;Ft((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const a=await Uu(e,t,r,aa(),s);return PE(e,a,uc())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await Uu(e,t,r,aa(),s);return FI(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(Ft(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await TE(e),r=new aE(e);return t.register("authEvent",s=>(G(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Fo,{type:Fo},s=>{var i;const a=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[Fo];a!==void 0&&t(!!a),vt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=hE(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return rf()||Yh()||ac()}}const xE=ME;var qu="@firebase/auth",Bu="1.10.8";/**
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
 */class LE{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){G(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function FE(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function UE(n){sr(new Dn("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;G(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:sf(n)},d=new Zv(r,s,i,l);return lI(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),sr(new Dn("auth-internal",e=>{const t=In(e.getProvider("auth").getImmediate());return(r=>new LE(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),sn(qu,Bu,FE(n)),sn(qu,Bu,"esm2017")}/**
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
 */const qE=300,BE=Yu("authIdTokenMaxAge")||qE;let ju=null;const jE=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>BE)return;const s=t==null?void 0:t.token;ju!==s&&(ju=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function $E(n=rd()){const e=pa(n,"auth");if(e.isInitialized())return e.getImmediate();const t=cI(n,{popupRedirectResolver:xE,persistence:[GI,MI,vf]}),r=Yu("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const a=jE(i.toString());DI(t,a,()=>a(t.currentUser)),PI(t,c=>a(c))}}const s=Qu("auth");return s&&uI(t,`http://${s}`),t}function zE(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}eI({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=At("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",zE().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});UE("Browser");const HE={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_FIREBASE_API_KEY:"AIzaSyDWQ_ZkXYywvawF5g82-khqu9kA_y_aKhg",VITE_FIREBASE_APP_ID:"1:594855740151:web:c25074439bfc12cf8b89f2",VITE_FIREBASE_AUTH_DOMAIN:"garagem-57fb0.firebaseapp.com",VITE_FIREBASE_MESSAGING_SENDER_ID:"594855740151",VITE_FIREBASE_PROJECT_ID:"garagem-57fb0",VITE_FIREBASE_STORAGE_BUCKET:"garagem-57fb0.firebasestorage.app",VITE_ORG_ID:"garagem"},Zt=HE,WE=Zt.VITE_FIREBASE_PROJECT_ID,ki=nd({projectId:WE,apiKey:Zt.VITE_FIREBASE_API_KEY,appId:Zt.VITE_FIREBASE_APP_ID,authDomain:Zt.VITE_FIREBASE_AUTH_DOMAIN,storageBucket:Zt.VITE_FIREBASE_STORAGE_BUCKET,messagingSenderId:Zt.VITE_FIREBASE_MESSAGING_SENDER_ID}),we=ki?$E(ki):null,le=ki?iv(ki):null,si=Zt.VITE_ORG_ID,GE=(n,e)=>CI(we,n,e);async function KE(n,e){const t=await RI(we,n,e);return await mf(t.user),t}async function QE(){return we!=null&&we.currentUser?(await Gh(we.currentUser),we.currentUser.emailVerified):!1}async function JE(n){if(!le||!n.email||!n.emailVerified)return!1;const e=q("members",n.uid),t=q("invites",n.email.toLowerCase());return me(le,async r=>{const s=await r.get(e);if(s.exists())return s.data().active===!0;const i=await r.get(t),a=i.data();return i.exists()&&((a==null?void 0:a.active)!==!0||a.email!==n.email.toLowerCase())?!1:(r.set(e,{email:n.email.toLowerCase(),role:(a==null?void 0:a.role)||"mecanico",active:!0,...ie()}),!0)})}const YE=n=>SI(we,n),XE=()=>we!=null&&we.currentUser?mf(we.currentUser):Promise.reject(new Error("Entre novamente para reenviar o e-mail.")),Sf=()=>NI(we);let J="",En="";const Te=n=>sv(le,"organizations",si,n),q=(n,e)=>Re(Te(n),e);function ZE(n){if(!we){n("login");return}kI(we,async e=>{var t;if(J="",En=(e==null?void 0:e.email)||"",!e){n("login");return}if(!e.emailVerified){n("verify-email");return}try{let r=(await it(q("members",e.uid))).data();if(r||await JE(e)&&(r=(await it(q("members",e.uid))).data()),((t=we==null?void 0:we.currentUser)==null?void 0:t.uid)!==e.uid)return;r!=null&&r.active?(J=r.role,n("ok")):n("pending")}catch{n("access-error")}})}const Uo=1;let xr=null;function ew(){return J!=="admin"?Promise.resolve():xr||(xr=(async()=>{const n=q("settings","schemaMigration"),e=await it(n);if(e.exists()&&e.data().version>=Uo)return;const t=await he("payables");for(const r of t)r.paymentMethod||r.cancelled||await me(le,async s=>{const i=q("payables",r.id),a=await s.get(i);!a.exists()||a.data().paymentMethod||a.data().cancelled||s.update(i,{paymentMethod:"nao_informado",...ce()})});await me(le,async r=>{var i;const s=await r.get(n);(((i=s.data())==null?void 0:i.version)||0)>=Uo||r.set(n,{version:Uo,...s.exists()?ce():ie()},{merge:!0})})})().finally(()=>{xr=null}),xr)}async function he(n,e=[]){const t=[];let r;do{const s=J==="mecanico"&&n==="orders"?[Ee("executor","==",En)]:[],i=await yv(hv(Te(n),...e,...s,...r?[pv(r)]:[],fv(200)));t.push(...i.docs.map(a=>({...a.data(),id:a.id}))),r=i.size===200?i.docs.at(-1):void 0}while(r);return t}const ce=()=>({updatedBy:we.currentUser.uid,updatedAt:Uh()}),ie=()=>({...ce(),createdBy:we.currentUser.uid,createdAt:Uh()});async function hc(n,e){const t=n==="assets"?e.plate:n==="parts"?e.sku:n==="invites"?e.email.toLowerCase():null,r=t?q(n,t):Re(Te(n));t?await me(le,async s=>{if((await s.get(r)).exists())throw Error("Identificador já cadastrado.");s.set(r,{...e,...ie()})}):await Fh(r,{...e,...ie()})}async function Rn(n,e,t){await Ti(q(n,e),{...t,...ce()})}async function Rf(n,e,t,r,s=""){if(!navigator.onLine)throw Error("É necessária conexão para movimentar o estoque.");const i=Re(Te("movements"));await me(le,async a=>{const c=q(n==="entrada"?"purchases":"lots",e),l=(await a.get(c)).data();if(!l||!Number.isSafeInteger(t)||t<=0)throw Error("Quantidade inválida.");let d=e,f=l.purchaseId;if(n==="entrada"){if(l.received+t>l.qty)throw Error("Quantidade superior ao saldo do pedido.");d=i.id,f=e,a.set(q("lots",d),{purchaseId:f,partId:l.partId,received:t,balance:t,unitCost:l.unitCost,lastMove:i.id,date:r,...ie()}),a.update(c,{received:l.received+t,lastMove:i.id,...ce()})}else{const p=q("orders",s),m=(await a.get(p)).data();if(!m||!Fe(m.status)||t>l.balance-(l.reserved||0))throw Error("Confira a OS e o saldo atual do lote.");a.update(c,{balance:l.balance-t,lastMove:i.id,...ce()}),a.update(p,{materials:m.materials+t*l.unitCost,lastMove:i.id,...ce()})}a.set(i,{kind:n,lotId:d,purchaseId:f,orderId:s,qty:t,date:r,...ie()})})}async function tw(n,e,t,r){const s=await he("externalItems",[Ee("orderId","==",n)]),i=await he("movements",[Ee("orderId","==",n)]),a=new Map;for(const l of s.filter(d=>!d.cancelled)){const d=l.installments||1;a.set(l.id,Array.from({length:d},()=>Re(Te("payables"))))}const c=Re(Te("payables"));await me(le,async l=>{var w,R;const d=q("orders",n),f=(await l.get(d)).data();if(!f||!Fe(f.status)||f.editPending||e<f.date)throw Error("Confira a situação da OS e a data da conclusão.");const p=s.filter(C=>!C.cancelled).reduce((C,b)=>C+b.qty*b.unitCost,0);if((w=f.initialMoveIds)!=null&&w.some(C=>!i.some(b=>b.id===C))||(R=f.initialExternalIds)!=null&&R.some(C=>!s.some(b=>b.id===C))||p!==(f.directCost||0))throw Error("As peças da oficina foram alteradas. Tente concluir a OS novamente.");if(t){const C=q("plans",t),b=(await l.get(C)).data();if(!b||b.assetId!==f.assetId||b.type!==f.type||b.date>e||r<b.km||b.intervalKm&&r<0)throw Error("Confira o plano, a data e o odômetro de conclusão.");l.update(C,{date:e,km:r,lastOrderId:n,...ce()})}l.update(d,{status:"concluida",completedDate:e,exitKm:r,...t?{planId:t}:{},...ce()});const m=f.executorName||f.location;for(const C of s){if(C.cancelled||C.billingPosted)continue;const b=C.qty*C.unitCost,N=C.installments||1,M=Math.floor(b/N),O=b%N,[B,fe,Y]=(C.dueDate||C.date).split("-").map(Number);for(let T=0;T<N;T++){const y=new Date(Date.UTC(B,fe-1+T,1)),E=new Date(Date.UTC(y.getUTCFullYear(),y.getUTCMonth()+1,0)).getUTCDate();y.setUTCDate(Math.min(Y,E));const _=M+(T<O?1:0);if(_<=0)continue;const v="Parcela "+(T+1)+"/"+N+" · Peça: "+C.name+(C.brand?" · "+C.brand:"")+" — "+C.qty+" × "+K(C.unitCost)+" = "+K(b);l.set(a.get(C.id)[T],{purchaseId:"",orderId:n,sourceId:C.id,componentType:"peca",supplierName:C.supplierName||m,responsible:m,component:v,amount:_,installment:T+1,installments:N,dueDate:y.toISOString().slice(0,10),paymentMethod:C.paymentMethod||"boleto",paid:!1,...ie()})}}f.mode==="externa"&&f.labor>0&&!f.laborBilled&&l.set(c,{purchaseId:"",orderId:n,sourceId:"labor",componentType:"mao_de_obra",supplierName:m,responsible:m,component:"Mão de obra — "+f.description,amount:f.labor,installment:1,installments:1,dueDate:f.dueDate||e,paymentMethod:f.paymentMethod||"boleto",paid:!1,...ie()})})}async function nw(n,e){const t=e.paymentTerms==="parcelado"?Number(e.installments):1;if(!Number.isInteger(t)||t<1||t>12)throw Error("Informe entre 1 e 12 parcelas.");const r=e.qty*e.unitCost;if(r>0&&r<t)throw Error("O valor da peça deve cobrir ao menos um centavo em cada parcela.");const s={...e};if(delete s.paymentTerms,!/^\d{4}-\d{2}-\d{2}$/.test(e.dueDate)||!e.paymentMethod)throw Error("Informe forma e vencimento do pagamento.");const i=Re(Te("externalItems")),a=q("orders",n),c=Array.from({length:t},()=>Re(Te("payables")));await me(le,async l=>{const d=(await l.get(a)).data();if(!d||!Fe(d.status))throw Error("Aguarde a geração das cobranças da OS.");l.set(i,{...s,installments:t,billingPosted:r>0,orderId:n,...ie()});for(let f=0;f<t&&r>0;f++){const[p,m,w]=e.dueDate.split("-").map(Number),R=new Date(Date.UTC(p,m-1+f,1));R.setUTCDate(Math.min(w,new Date(Date.UTC(R.getUTCFullYear(),R.getUTCMonth()+1,0)).getUTCDate())),l.set(c[f],{purchaseId:"",orderId:n,sourceId:i.id,componentType:"peca",supplierName:e.supplierName||d.executorName||d.location,responsible:d.executorName||d.location,component:"Peça: "+e.name+" — "+e.qty+" × "+K(e.unitCost),amount:Math.floor(r/t)+(f<r%t?1:0),installment:f+1,installments:t,dueDate:R.toISOString().slice(0,10),paymentMethod:e.paymentMethod,paid:!1,...ie()})}l.update(a,{directCost:(d.directCost||0)+e.qty*e.unitCost,lastExternalId:i.id,...ce()})})}async function rw(n){await me(le,async e=>{const t=n.map(s=>q("assets",s.plate));if((await Promise.all(t.map(s=>e.get(s)))).some(s=>s.exists()))throw Error("Há placas já cadastradas. Nenhum ativo foi importado.");t.forEach((s,i)=>e.set(s,{...n[i],...ie()}))})}async function sw(n,e,t){const r=qh(le),s=Re(Te("purchases")).id;if(e!==void 0){if(!e.trim())throw Error("Informe o nome do fornecedor.");const i=Re(Te("suppliers"));r.set(i,{name:e,contact:"",city:"",taxId:"",...ie()}),n=n.map(a=>({...a,supplierId:i.id}))}if(t&&(!t.responsible.trim()||!Number.isInteger(t.installments)||t.installments<1||t.installments>36||!/^\d{4}-\d{2}-\d{2}$/.test(t.dueDate)||!t.paymentMethod))throw Error("Confira responsável, vencimento e parcelas (1 a 36).");for(const i of n){const a=Re(Te("purchases"));if(r.set(a,{...i,orderRef:s,received:0,lastMove:"",...ie()}),t){const c=i.qty*i.unitCost-(i.discount||0)+(i.freight||0);if(c<t.installments)throw Error("O valor deve permitir parcelas de pelo menos um centavo.");const[l,d,f]=t.dueDate.split("-").map(Number);for(let p=0;p<t.installments;p++){const m=new Date(Date.UTC(l,d-1+p,1)),w=new Date(Date.UTC(m.getUTCFullYear(),m.getUTCMonth()+1,0)).getUTCDate();m.setUTCDate(Math.min(f,w)),r.set(Re(Te("payables")),{purchaseId:a.id,supplierName:i.supplierName,responsible:t.responsible,amount:Math.floor(c/t.installments)+(p<c%t.installments?1:0),installment:p+1,installments:t.installments,dueDate:m.toISOString().slice(0,10),paymentMethod:t.paymentMethod,paid:!1,...ie()})}}}await r.commit()}async function iw(n,e,t){if(n==="orders"){const r=await Promise.all([he(n,[Ee("status","in",["aberta","agendada","em_execucao"])]),he(n,[Ee("completedDate",">=",e),Ee("completedDate","<=",t)])]);return[...new Map(r.flat().map(s=>[s.id,s])).values()]}return n==="movements"||n==="payments"||n==="refunds"?he(n,[Ee("date",">=",e),Ee("date","<=",t)]):he(n)}const ow=n=>he("externalItems",[Ee("orderId","==",n)]);async function aw(){const n=await it(q("settings","alerts"));return n.exists()?[{...n.data(),id:n.id}]:[]}const cw=n=>he("reservations",[Ee("orderId","==",n)]);async function lw(n,e,t){var m,w;if(n.mode==="indefinido"&&(n.executor="",n.executorName=((m=n.executorName)==null?void 0:m.trim())||"A definir",n.location=((w=n.location)==null?void 0:w.trim())||"A definir"),e.length+t.length>10)throw Error("Selecione até 10 peças por OS.");if(new Set(e.map(R=>R.lotId)).size!==e.length||e.some(R=>!R.lotId||!Number.isSafeInteger(R.qty)||R.qty<1)||t.some(R=>!R.name.trim()||R.name.trim().length>40||!Number.isSafeInteger(R.qty)||R.qty<1||!Number.isSafeInteger(R.unitCost)||R.unitCost<1))throw Error("Confira as peças e quantidades da OS.");const r=Number(n.installments||1),s=t.reduce((R,C)=>R+C.qty*C.unitCost,0),i=n.labor+s;if(!Number.isSafeInteger(i)||!Number.isInteger(r)||r<1||r>12||i>0&&i<r||i>0&&(!n.paymentMethod||!/^\d{4}-\d{2}-\d{2}$/.test(n.dueDate)))throw Error("Confira forma, parcelas e vencimento do pagamento.");n.paymentMethod=n.paymentMethod||"nao_informado",n.dueDate=n.dueDate||"";const a=Re(Te("orders")),c=q("counters","orders"),l=e.map(()=>Re(Te("movements"))),d=t.map(()=>Re(Te("externalItems"))),f=await Promise.all(e.map(R=>it(q("lots",R.lotId))));e.forEach((R,C)=>{const b=f[C].data();if(!b||R.qty>b.balance-(b.reserved||0))throw Error("Saldo insuficiente para uma das peças do estoque.")});const p=await me(le,async R=>{const C=(await R.get(c)).data(),b=((C==null?void 0:C.value)||0)+1;return R.set(c,{value:b,orderId:a.id}),R.set(a,{...n,laborBilled:n.labor>0,sequence:b,materials:0,lastMove:"",initialMoveIds:l.map(N=>N.id),initialStockLines:e.map((N,M)=>({id:l[M].id,lotId:N.lotId,qty:N.qty})),directCost:0,lastExternalId:"",initialExternalIds:d.map(N=>N.id),initialOfficeLines:t.map((N,M)=>({id:d[M].id,name:N.name.trim(),qty:N.qty,unitCost:N.unitCost})),billTotal:i,billComponent:("OS "+String(b).padStart(4,"0")+" · Mão de obra: "+K(n.labor)+t.map(N=>" · "+N.name.trim()+": "+N.qty+" × "+K(N.unitCost)+" = "+K(N.qty*N.unitCost)).join("")+" · Total: "+K(i)).slice(0,1e3),...ie()}),b});try{await Cf(a.id)}catch(R){return console.warn("OS criada; peças ou cobrança serão retomadas no próximo acesso:",R),{billingPending:!0,sequence:p}}return{billingPending:!1,sequence:p}}async function Cf(n){if(!["admin","gerente"].includes(J))return;const t=(await it(q("orders",n))).data();if(!(t!=null&&t.billComponent)||t.deleted||t.cancelled||(await it(q("orderBilling",n))).exists())return;for(const i of t.initialStockLines||[]){const a=q("movements",i.id);await me(le,async c=>{if((await c.get(a)).exists())return;const l=q("lots",i.lotId),d=q("orders",n),[f,p]=await Promise.all([c.get(l),c.get(d)]),m=f.data(),w=p.data();if(!m||!w||!Fe(w.status)||i.qty>m.balance-(m.reserved||0))throw Error("Saldo insuficiente para concluir as peças do estoque da OS.");c.update(l,{balance:m.balance-i.qty,lastMove:i.id,...ce()}),c.update(d,{materials:(w.materials||0)+i.qty*m.unitCost,lastMove:i.id,...ce()}),c.set(a,{kind:"consumo",lotId:i.lotId,orderId:n,purchaseId:m.purchaseId,qty:i.qty,date:t.date,...ie()})})}for(const i of t.initialOfficeLines||[]){const a=q("externalItems",i.id);await me(le,async c=>{if((await c.get(a)).exists())return;const l=(await c.get(q("orders",n))).data();if(!l||!Fe(l.status))throw Error("A OS precisa estar aberta para registrar as peças da oficina.");c.set(a,{orderId:n,name:i.name,brand:"",qty:i.qty,unitCost:i.unitCost,date:t.date,supplierName:t.executorName||t.location,installments:t.installments,paymentMethod:t.paymentMethod,dueDate:t.dueDate,billingPosted:!0,...ie()}),c.update(q("orders",n),{directCost:(l.directCost||0)+i.qty*i.unitCost,lastExternalId:i.id,...ce()})})}const r=t.installments||1,s=t.billTotal;for(let i=0;i<r&&s>0;i++){const a=q("payables",n+"-parcela-"+(i+1)),[c,l,d]=t.dueDate.split("-").map(Number),f=new Date(Date.UTC(c,l-1+i,1));f.setUTCDate(Math.min(d,new Date(Date.UTC(f.getUTCFullYear(),f.getUTCMonth()+1,0)).getUTCDate())),await me(le,async p=>{var m,w;(await p.get(a)).exists()||p.set(a,{purchaseId:"",orderId:n,sourceId:(m=t.initialExternalIds)!=null&&m.length?"bundle":"labor",componentType:(w=t.initialExternalIds)!=null&&w.length?"os_lote":"mao_de_obra",supplierName:t.executorName||t.location,responsible:t.executorName||t.location,component:t.billComponent,amount:Math.floor(s/r)+(i<s%r?1:0),installment:i+1,installments:r,dueDate:f.toISOString().slice(0,10),paymentMethod:t.paymentMethod,paid:!1,...ie()})})}await me(le,async i=>{const a=q("orderBilling",n);(await i.get(a)).exists()||i.set(a,{orderId:n,...ie()})})}async function Pf(n){if(!n.orderId||!["instalacao","servico"].includes(n.type||""))throw Error("Garantia da OS inválida.");const e=n.orderId,r=(await it(q("orders",e))).data(),s=n.type==="instalacao"?r==null?void 0:r.partWarranty:r==null?void 0:r.laborWarranty;if(!r||!s||r.deleted||r.cancelled)throw Error("Garantia da OS não encontrada.");const i=(await he("warranties",[Ee("orderId","==",e)])).find(c=>c.type===n.type&&!c.deleted&&!c.cancelled);if(i)return i.id;const a=q("warranties",n.id);return await me(le,async c=>{(await c.get(a)).exists()||c.set(a,{assetId:r.assetId,orderId:e,issuer:r.executorName||r.location||"Garagem",type:n.type,date:r.date,endDate:s,coverage:(n.type==="instalacao"?"Peças":"Mão de obra")+" da OS "+(r.sequence?String(r.sequence).padStart(4,"0"):e.slice(0,7)),...ie()})}),a.id}async function uw(){if(!["admin","gerente"].includes(J))return;const[n,e]=await Promise.all([he("orders"),he("warranties")]),t=new Set(e.filter(r=>!r.deleted&&!r.cancelled).map(r=>`${r.orderId}:${r.type}`));for(const r of n)if(!(r.deleted||r.cancelled)){for(const[s,i,a]of[["partWarranty","instalacao","pecas"],["laborWarranty","servico","mao-de-obra"]])if(!(!r[s]||t.has(`${r.id}:${i}`)))try{await Pf({orderId:r.id,type:i,id:`osw-${r.id}-${a}`}),t.add(`${r.id}:${i}`)}catch(c){console.warn("Não foi possível registrar a garantia da OS",r.id,c)}}}async function dw(){if(["admin","gerente"].includes(J))for(const n of await he("orders",[Ee("billComponent",">","")]))n.editPending||await Cf(n.id)}const Ni=(n,e,t,r)=>({kind:n,action:e,targetId:t,name:r.name.trim(),eventDate:r.date,reason:r.reason.trim(),supplier:r.supplier.trim(),amountPaid:r.amountPaid,actor:En,...ie()});async function hw(n,e,t,r){if(J!=="admin")throw Error("Apenas o administrador pode confirmar esta ação.");if(!r.name.trim()||!r.reason.trim()||!r.supplier.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||r.amountPaid<0)throw Error("Preencha responsável, data, motivo, fornecedor ou oficina e valor pago.");const s=(await he("payables")).filter(p=>(n==="orders"?p.orderId:p.purchaseId)===e),i=(await he("payments")).filter(p=>(n==="orders"?p.orderId:p.purchaseId)===e),a=n==="orders"?(await he("movements",[Ee("orderId","==",e)])).filter(p=>p.kind==="consumo"&&p.qty>(p.reversed||0)):[],c=s.filter(p=>p.paid).reduce((p,m)=>p+m.amount,0)+i.reduce((p,m)=>p+m.amount-(m.refunded||0),0);if(c!==r.amountPaid)throw Error("O valor pago deve corresponder aos pagamentos registrados: "+(c/100).toFixed(2).replace(".",",")+".");const l=q(n,e),d=Re(Te("deletionLogs")),f=Re(Te("refundRequests"));await me(le,async p=>{const m=(await p.get(l)).data();if(!m||m.deleted||m.cancelled)throw Error("Registro já encerrado.");if(n==="purchases"&&m.received>0)throw Error("Devolva as peças recebidas antes de excluir ou cancelar a compra.");if(n==="orders"&&(a.length||m.materials||m.reservedUnits))throw Error("Reverta as peças e reservas da OS antes de excluir ou cancelar.");if(t==="excluir"&&c>0)throw Error("Há valor pago. Use Cancelar para registrar o estorno.");p.update(l,{[t==="excluir"?"deleted":"cancelled"]:!0,lastAuditId:d.id,...ce()});for(const w of s)t==="excluir"?p.delete(q("payables",w.id)):p.update(q("payables",w.id),{cancelled:!0,...ce()});p.set(d,Ni(n,t,e,r)),t==="cancelar"&&c>0&&p.set(f,{...Ni(n,"estorno",e,r),status:"pendente"})})}async function fw(n){if(J!=="admin")throw Error("Apenas o administrador pode confirmar o estorno.");await me(le,async e=>{const t=q("refundRequests",n),r=(await e.get(t)).data();if(!r||r.status!=="pendente")throw Error("Estorno indisponível.");e.update(t,{status:"concluido",...ce()}),e.set(Re(Te("deletionLogs")),Ni(r.kind,"estorno_concluido",r.targetId,{name:r.name,date:r.eventDate,reason:r.reason,supplier:r.supplier,amountPaid:r.amountPaid}))})}const pw=["assets","parts","suppliers","purchases","lots","movements","orders","plans","warranties","payments","externalItems","reservations","inventoryControls","warrantyClaims","refunds","payables","refundRequests","orderBilling"],Df=21e4;async function ua(n,e){const t=await crypto.subtle.importKey("raw",new TextEncoder().encode(n),"PBKDF2",!1,["deriveBits"]),r=Uint8Array.from(e.match(/.{2}/g).map(i=>parseInt(i,16))),s=await crypto.subtle.deriveBits({name:"PBKDF2",salt:r,iterations:Df,hash:"SHA-256"},t,256);return Array.from(new Uint8Array(s),i=>i.toString(16).padStart(2,"0")).join("")}async function mw(n){const e=we==null?void 0:we.currentUser;if(!(e!=null&&e.email))throw Error("Entre novamente na conta de administrador.");await AI(e,Fn.credential(e.email,n))}async function gw(){return J!=="admin"?!1:(await it(q("settings","resetSecurity"))).exists()}async function _w(n,e){if(J!=="admin")throw Error("Apenas o administrador pode alterar esta senha.");if(e.length<6)throw Error("Use pelo menos 6 caracteres para a senha de exclusão geral.");const t=Array.from(crypto.getRandomValues(new Uint8Array(16)),s=>s.toString(16).padStart(2,"0")).join(""),r=await ua(e,t);await me(le,async s=>{const i=q("settings","resetSecurity"),a=(await s.get(i)).data();if(a&&(!n||await ua(n,a.salt)!==a.hash))throw Error("A senha atual de exclusão geral está incorreta.");const c=Re(Te("deletionLogs"));s.set(c,Ni("seguranca",a?"senha_reset_alterada":"senha_reset_criada","resetSecurity",{name:En,date:ve(),reason:"Alteração da senha de exclusão geral",supplier:"Sistema",amountPaid:0})),a?s.update(i,{salt:t,hash:r,lastAuditId:c.id,...ce()}):s.set(i,{salt:t,hash:r,iterations:Df,lastAuditId:c.id,...ie()})})}async function yw(n,e,t,r){if(J!=="admin"||!n.trim()||!e.trim()||!t||!r)throw Error("Preencha nome, motivo e as duas senhas.");const s=(await it(q("settings","resetSecurity"))).data();if(!s)throw Error("Crie a senha de exclusão geral em Configurações antes do reset.");if(await ua(r,s.salt)!==s.hash)throw Error("Senha de exclusão geral incorreta.");await mw(t);const i=Re(Te("deletionLogs"));await Fh(i,{kind:"geral",action:"reset_iniciado",targetId:"geral",name:n.trim(),eventDate:new Date().toISOString().slice(0,10),reason:e.trim(),supplier:"geral",amountPaid:0,actor:En,...ie()});for(const a of pw){const c=await he(a);for(let l=0;l<c.length;l+=300){const d=qh(le);for(const f of c.slice(l,l+300))d.delete(q(a,f.id));await d.commit()}}(await it(q("counters","orders"))).exists()&&await vv(q("counters","orders")),await Ti(i,{action:"reset_concluido",...ce()})}async function kf(){return he("members",[Ee("role","==","mecanico"),Ee("active","==",!0)])}async function Nf(n,e,t,r){const s=r.trim();if(!navigator.onLine)throw Error("É necessária conexão para registrar a devolução.");if(!Number.isSafeInteger(e)||e<=0)throw Error("Informe uma quantidade inteira positiva.");if(!s||s.length>500)throw Error("Informe um motivo com até 500 caracteres.");const i=Re(Te("movements")),a=q("movements",n);await me(le,async c=>{const l=(await c.get(a)).data();if(!l||!["entrada","consumo"].includes(l.kind))throw Error("Selecione uma entrada ou uma instalação.");const d=(l.reversed??0)+e;if(d>l.qty)throw Error("A quantidade supera o saldo a devolver desse movimento.");if(t<l.date)throw Error("A devolução deve ocorrer a partir da data do movimento original.");const f=l.kind==="entrada",p=q("lots",l.lotId),m=f?q("purchases",l.purchaseId):q("orders",l.orderId),[w,R]=await Promise.all([c.get(p),c.get(m)]),C=w.data(),b=R.data();if(!C||!b)throw Error("O lote ou o registro de origem está indisponível.");const N={lastMove:i.id,...ce()};if(f){if(e>C.balance||e>b.received)throw Error("A quantidade supera o saldo disponível para o fornecedor.");c.update(m,{received:b.received-e,...N})}else{if(!["aberta","agendada","em_execucao"].includes(b.status))throw Error("A devolução de uma instalação exige uma OS ativa.");c.update(m,{materials:b.materials-e*C.unitCost,...N})}c.update(p,{balance:C.balance+(f?-e:e),...N}),c.update(a,{reversed:d,lastReversal:i.id,...ce()}),c.set(i,{kind:f?"devolucao_fornecedor":"devolucao_estoque",lotId:l.lotId,purchaseId:l.purchaseId,orderId:l.orderId,sourceId:n,date:t,qty:e,reason:s,...ie()})})}const Vf="plate;type;model;fleet;km;date;status";function vw(n){const e=n.replace(/^\uFEFF/,"").trim().split(/\r?\n/);if(e.shift()!==Vf)throw Error("Use o cabeçalho do modelo, mantendo a ordem das colunas.");if(!e.length||e.length>50)throw Error("Importe de 1 a 50 ativos por arquivo.");const t=new Set;return e.map((r,s)=>{const i=r.split(";").map(C=>C.trim()),[a,c,l,d,f,p,m]=i,w=a.toUpperCase().replace("-",""),R=f===""?-1:Number(f);if(i.length!==7||!/^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(w)||t.has(w)||!["caminhao","carreta"].includes(c)||!l||!Number.isSafeInteger(R)||R<-1||!/^\d{4}-\d{2}-\d{2}$/.test(p)||!Number.isFinite(Date.parse(p))||new Date(p).toISOString().slice(0,10)!==p||!["ativo","em_manutencao","inativo","vendido"].includes(m))throw Error("Linha "+(s+2)+" inválida ou placa duplicada.");return t.add(w),{plate:w,type:c,model:l,fleet:d,km:R,date:p,status:m}})}const Iw=(n,e)=>n.name===e.name&&n.qty===e.qty&&n.unitCost===e.unitCost;async function Ew(n,e,t,r,s){var N,M;if(e.mode==="indefinido"&&(e.executor="",e.executorName=((N=e.executorName)==null?void 0:N.trim())||"A definir",e.location=((M=e.location)==null?void 0:M.trim())||"A definir"),!["admin","gerente"].includes(J))throw Error("Apenas administrador ou gerente pode editar a OS.");if(!s.trim())throw Error("Informe o motivo da correção.");if(t.length+r.length>10||new Set(t.map(O=>O.lotId)).size!==t.length||t.some(O=>!O.lotId||!Number.isSafeInteger(O.qty)||O.qty<1)||r.some(O=>!O.name.trim()||O.name.length>40||!Number.isSafeInteger(O.qty)||O.qty<1||!Number.isSafeInteger(O.unitCost)||O.unitCost<1))throw Error("Confira as peças. A OS aceita até 10 itens.");const i=e.labor+r.reduce((O,B)=>O+B.qty*B.unitCost,0);if(!Number.isSafeInteger(i)||!Number.isInteger(e.installments)||e.installments<1||e.installments>12||i>0&&(i<e.installments||!e.paymentMethod||!/^\d{4}-\d{2}-\d{2}$/.test(e.dueDate)))throw Error("Confira valores, parcelas e vencimento.");e.paymentMethod=e.paymentMethod||"nao_informado",e.dueDate=e.dueDate||"";const a=q("orders",n),[c,l,d,f]=await Promise.all([it(a),he("payables",[Ee("orderId","==",n)]),he("payments",[Ee("orderId","==",n)]),he("reservations",[Ee("orderId","==",n)])]),p=c.data();if(!p||!Fe(p.status)||p.deleted||p.cancelled)throw Error("Somente OS abertas podem ser editadas.");if(l.some(O=>O.paid)||d.length)throw Error("Esta OS já possui pagamento. A edição está bloqueada.");if(f.some(O=>O.remaining>0))throw Error("Libere as reservas da OS antes de editar as peças.");if(p.editPending)throw Error("Uma correção desta OS está em andamento. Aguarde a conclusão e atualize a página.");const m=(p.editVersion||0)+1,w=n+"-v"+m,R=q("orderEdits",w),b=("OS "+(p.sequence?String(p.sequence).padStart(4,"0"):n.slice(0,7))+" · Mão de obra: "+K(e.labor)+r.map(O=>" · "+O.name+": "+O.qty+" × "+K(O.unitCost)+" = "+K(O.qty*O.unitCost)).join("")+" · Total: "+K(i)).slice(0,1e3);await me(le,async O=>{const B=(await O.get(a)).data();if(!B||!Fe(B.status)||B.editPending||B.editVersion!==p.editVersion)throw Error("A OS foi alterada. Atualize a página antes de editar.");const fe={...e,laborBilled:e.labor>0,billTotal:i,billComponent:b,editVersion:m,lastEditId:w,editPending:!0};O.set(R,{orderId:n,version:m,reason:s.trim(),status:"pendente",details:fe,stock:t,office:r,actor:En,...ie()}),O.update(a,{...fe,...ce()})}),await Of(w)}async function Of(n){if(!["admin","gerente"].includes(J))return;const e=q("orderEdits",n),t=(await it(e)).data();if(!t||t.status!=="pendente")return;const r=t.orderId,s=t.stock,i=t.office,a=q("orders",r),c=(await it(a)).data();if(!c||!Fe(c.status)||!c.editPending||c.lastEditId!==n)throw Error("A correção da OS não pode continuar.");const l=new Map(s.map(b=>[b.lotId,b.qty])),d=(await he("movements",[Ee("orderId","==",r)])).filter(b=>b.kind==="consumo"&&b.qty>(b.reversed||0)),f=new Map;for(const b of d)f.set(b.lotId,(f.get(b.lotId)||0)+b.qty-(b.reversed||0));for(const b of new Set([...f.keys(),...l.keys()])){let N=(l.get(b)||0)-(f.get(b)||0);if(N<0)for(const M of d.filter(O=>O.lotId===b)){if(N===0)break;const O=Math.min(-N,M.qty-(M.reversed||0));O>0&&(await Nf(M.id,O,ve()>M.date?ve():M.date,"Correção da OS "+r),N+=O)}else N>0&&await Rf("consumo",b,N,ve()>c.date?ve():c.date,r)}const p=(await he("externalItems",[Ee("orderId","==",r)])).filter(b=>!b.cancelled),m=new Set;for(const b of p){const N=i.findIndex((M,O)=>!m.has(O)&&Iw(M,{name:b.name,qty:b.qty,unitCost:b.unitCost})&&b.supplierName===(c.executorName||c.location)&&b.date===c.date&&b.installments===c.installments&&b.paymentMethod===c.paymentMethod&&b.dueDate===c.dueDate);if(N>=0){m.add(N);continue}await me(le,async M=>{const O=q("externalItems",b.id),[B,fe]=await Promise.all([M.get(O),M.get(a)]),Y=B.data(),T=fe.data();if(!(!Y||Y.cancelled)){if(!T||!Fe(T.status)||T.lastEditId!==n)throw Error("OS alterada durante a correção.");M.update(O,{cancelled:!0,...ce()}),M.update(a,{directCost:T.directCost-Y.qty*Y.unitCost,lastEditExternalId:b.id,...ce()})}})}for(let b=0;b<i.length;b++){if(m.has(b))continue;const N=i[b],M=q("externalItems",n+"-piece-"+b);await me(le,async O=>{if((await O.get(M)).exists())return;const B=(await O.get(a)).data();if(!B||!Fe(B.status)||B.lastEditId!==n)throw Error("OS alterada durante a correção.");O.set(M,{orderId:r,name:N.name,brand:"",qty:N.qty,unitCost:N.unitCost,date:B.date,supplierName:B.executorName||B.location,installments:B.installments,paymentMethod:B.paymentMethod,dueDate:B.dueDate,billingPosted:!0,...ie()}),O.update(a,{directCost:(B.directCost||0)+N.qty*N.unitCost,lastExternalId:M.id,...ce()})})}for(const b of await he("payables",[Ee("orderId","==",r)])){if(b.paid)throw Error("Uma parcela foi paga durante a edição.");!b.cancelled&&b.sourceId!==n&&await Ti(q("payables",b.id),{cancelled:!0,...ce()})}const w=(await it(a)).data(),R=w.installments||1,C=w.billTotal;for(let b=0;b<R&&C>0;b++){const N=new Date(w.dueDate+"T12:00:00Z"),M=N.getUTCDate();N.setUTCDate(1),N.setUTCMonth(N.getUTCMonth()+b),N.setUTCDate(Math.min(M,new Date(Date.UTC(N.getUTCFullYear(),N.getUTCMonth()+1,0)).getUTCDate()));const O=q("payables",n+"-bill-"+(b+1));await me(le,async B=>{(await B.get(O)).exists()||B.set(O,{purchaseId:"",orderId:r,sourceId:n,componentType:"os_edicao",supplierName:w.executorName||w.location,responsible:w.executorName||w.location,component:w.billComponent,amount:Math.floor(C/R)+(b<C%R?1:0),installment:b+1,installments:R,dueDate:N.toISOString().slice(0,10),paymentMethod:w.paymentMethod,paid:!1,...ie()})})}for(const[b,N,M]of[["partWarranty","instalacao","pecas"],["laborWarranty","servico","mao-de-obra"]]){const O=`osw-${r}-${M}`,B=(await he("warranties",[Ee("orderId","==",r)])).filter(T=>T.type===N),fe=B.find(T=>!T.cancelled)||B.find(T=>T.id===O),Y=w[b]||"";fe?await Ti(q("warranties",fe.id),{assetId:w.assetId,date:w.date,endDate:Y,issuer:w.executorName||w.location,cancelled:!Y,...ce()}):Y&&await me(le,async T=>{const y=q("warranties",O);(await T.get(y)).exists()||T.set(y,{assetId:w.assetId,orderId:r,issuer:w.executorName||w.location,type:N,date:w.date,endDate:Y,coverage:(N==="instalacao"?"Peças":"Mão de obra")+" da OS "+(w.sequence?String(w.sequence).padStart(4,"0"):r.slice(0,7)),...ie()})})}await me(le,async b=>{var O,B;const[N,M]=await Promise.all([b.get(a),b.get(e)]);if(((O=M.data())==null?void 0:O.status)==="pendente"){if(((B=N.data())==null?void 0:B.lastEditId)!==n)throw Error("A edição foi substituída.");b.update(e,{status:"concluida",...ce()}),b.update(a,{editPending:!1,...ce()})}})}async function ww(){if(["admin","gerente"].includes(J))for(const n of await he("orderEdits",[Ee("status","==","pendente")]))await Of(n.id)}function Tw(n,e){const t=e.filter(i=>!i.deleted&&!i.cancelled),r=new Set(t.filter(i=>i.orderId).map(i=>`${i.orderId}:${i.type}`)),s=[];for(const i of n){if(i.deleted||i.cancelled)continue;const a=i.sequence?String(i.sequence).padStart(4,"0"):i.id.slice(0,7);for(const[c,l,d,f]of[["partWarranty","instalacao","pecas","Peças"],["laborWarranty","servico","mao-de-obra","Mão de obra"]])!i[c]||r.has(`${i.id}:${l}`)||s.push({id:`osw-${i.id}-${d}`,orderId:i.id,assetId:i.assetId,issuer:i.executorName||i.location||"Garagem",type:l,date:i.date,endDate:i[c],coverage:`${f} da OS ${a}`,virtual:!0})}return[...t,...s]}async function jr(n,e,t){const r=(await n.get(q(e,t))).data();if(!r)throw Error("Registro de origem indisponível.");return r}function ro(n,e,t,r,s,i,a){const c=n==="consumo",l=Re(Te(c?"movements":"inventoryControls"));if(!Number.isSafeInteger(s)||s<=0)throw Error("Informe uma quantidade inteira positiva.");return me(le,async d=>{let f=e,p=t,m=r;if(m){const M=await jr(d,"reservations",m);if(f=M.lotId,p=M.orderId,s>M.remaining)throw Error("Quantidade superior à reserva.")}const w=await jr(d,"lots",f),R=p?await jr(d,"orders",p):void 0,C=w.balance-(w.reserved||0),b=ce();if(["reserva","ajuste_saida"].includes(n)&&s>C)throw Error("Saldo livre insuficiente.");if(n==="reserva")m=l.id,d.set(q("reservations",m),{lotId:f,orderId:p,qty:s,remaining:s,date:i,lastControl:l.id,...ie()});else if(m){const M=await jr(d,"reservations",m);d.update(q("reservations",m),{remaining:M.remaining-s,lastControl:l.id,...b})}if(c){d.update(q("lots",f),{balance:w.balance-s,reserved:w.reserved-s,lastMove:l.id,...b}),d.update(q("orders",p),{reservedUnits:R.reservedUnits-s,materials:R.materials+w.unitCost*s,lastMove:l.id,...b}),d.set(l,{kind:n,lotId:f,orderId:p,purchaseId:w.purchaseId,reservationId:m,qty:s,date:i,...ie()});return}const N=["reserva","ajuste_entrada"].includes(n)?s:-s;R?(d.update(q("orders",p),{reservedUnits:(R.reservedUnits||0)+N,lastReservation:l.id,...b}),d.update(q("lots",f),{reserved:(w.reserved||0)+N,lastControl:l.id,...b})):d.update(q("lots",f),{balance:w.balance+N,adjustment:(w.adjustment||0)+N,lastControl:l.id,...b}),d.set(l,{kind:n,lotId:f,orderId:p,reservationId:m,qty:s,date:i,reason:a,...ie()})})}const bw=(n,e,t,r,s)=>ro("reserva",n,e,"",t,r,s),Aw=(n,e,t,r)=>ro("liberacao","","",n,e,t,r),Sw=(n,e,t)=>ro("consumo","","",n,e,t,""),Rw=(n,e,t,r)=>ro(e>0?"ajuste_entrada":"ajuste_saida",n,"","",Math.abs(e),t,r),Cw=(n,e,t,r)=>hc("warrantyClaims",{warrantyId:n,date:e,reason:t,originKind:r,status:"aberta",closedDate:"",resolution:""}),Pw=(n,e,t)=>Rn("warrantyClaims",n,{status:"encerrada",closedDate:e,resolution:t});function Dw(n,e,t){const r=q("settings","alerts");return me(le,async s=>{const i=(await s.get(r)).exists(),a={nearDays:n,midDays:e,urgentDays:t};i?s.update(r,{...a,...ce()}):s.set(r,{...a,...ie()})})}function kw(n,e,t,r){const s=Re(Te("refunds"));return me(le,async i=>{const a=await jr(i,"payments",n),c=(a.refunded||0)+e;if(c>a.amount)throw Error("Reembolso superior ao valor pago.");i.update(q("payments",n),{refunded:c,lastRefund:s.id,...ce()}),i.set(s,{paymentId:n,amount:e,date:t,reason:r,...ie()})})}const dt={invites:[["email","E-mail autorizado","email"],["role","Perfil","select","gerente|comprador|mecanico|financeiro"]],assets:[["plate","Placa","plate"],["fleet","Número de frota","text"],["type","Tipo","select","caminhao|carreta"],["model","Marca e modelo","text"],["status","Situação","select","ativo|em_manutencao|inativo|vendido"],["km","Odômetro (km)","km"],["date","Data de referência","date"],["year","Ano (0 se desconhecido)","number"],["chassis","Chassi","optional"],["entryDate","Data de entrada","optionalDate"],["notes","Observações","optional"]],parts:[["sku","SKU","sku"],["name","Nome da peça","text"],["unit","Unidade","select","un|jogo|litro|metro|kg"],["minimum","Estoque mínimo","number"],["brand","Marca de referência","text"],["category","Categoria","optional"],["manufacturerCode","Código de fabricante","optional"],["compatibility","Compatibilidade","optional"],["description","Descrição","optional"]],suppliers:[["name","Razão social / nome","text"],["contact","Contato","optional"],["taxId","CPF / CNPJ","optional"],["city","Cidade / UF","optional"],["address","Endereço","optional"],["categories","Categoria","select","ambos|pecas|servicos"],["notes","Observações","optional"]],purchases:[["supplierId","Fornecedor","ref","suppliers"],["partId","Peça","ref","parts"],["brand","Marca comprada","text"],["qty","Quantidade pedida","positive"],["unitCost","Custo unitário (R$)","money"],["date","Data da compra","date"],["invoice","Referência fiscal","optional"],["warranty","Garantia até","optionalDate"]],orders:[["assetId","Ativo","ref","assets"],["type","Tipo de serviço","select","preventiva|corretiva|troca_oleo|revisao|inspecao|outro"],["date","Data de abertura","date"],["scheduledDate","Data programada","optionalDate"],["mode","Execução","select","interna|externa|indefinido"],["priority","Criticidade","select","normal|alta|critica"],["executorName","Nome do mecânico ou da oficina","text"],["entryKm","Quilometragem de entrada","km"],["notes","Observações","optional"],["partWarranty","Garantia das peças até","optionalDate"],["laborWarranty","Garantia da mão de obra até","optionalDate"],["location","Garagem ou oficina responsável","text"],["description","Diagnóstico e serviço","text"],["labor","Mão de obra / serviços (R$)","money"]],plans:[["assetId","Ativo","ref","assets"],["type","Plano","select","revisao|troca_oleo|inspecao|freio"],["date","Última execução","date"],["days","Intervalo em dias (0 se inaplicável)","number"],["km","Odômetro na execução","km"],["intervalKm","Intervalo em km (0 se inaplicável)","number"]],warranties:[["assetId","Ativo","ref","assets"],["orderId","OS de origem","ref","orders"],["issuer","Emitente","text"],["type","Cobertura","select","instalacao|servico"],["date","Início","date"],["endDate","Término documentado","optionalDate"],["coverage","Condições e referência","text"]],payments:[["purchaseId","Compra","optRef","purchases"],["orderId","Ordem de serviço","optRef","orders"],["date","Data do pagamento","date"],["amount","Valor pago (R$)","money"],["note","Referência","text"]]},ws={dashboard:"Visão geral",assets:"Frota",orders:"Ordens de serviço",plans:"Agenda preventiva",parts:"Catálogo de peças",suppliers:"Fornecedores",purchases:"Compras",lots:"Estoque",warranties:"Garantias",payments:"Pagamentos",reports:"Relatórios",members:"Usuários",deletionLogs:"Log de exclusões",settings:"Configurações"},Qn={dashboard:"dashboard",assets:"frota",orders:"manutencoes",plans:"agenda",suppliers:"fornecedores",purchases:"compras",lots:"estoque",warranties:"garantias",payments:"pagamentos",reports:"relatorios",members:"usuarios",deletionLogs:"exclusoes",settings:"configuracoes"},Nw={invites:["admin"],assets:["gerente"],parts:["comprador"],suppliers:["comprador"],purchases:["comprador"],orders:["gerente"],plans:["gerente"],warranties:["gerente","comprador"],payments:["financeiro"]},Mf=document.querySelector("#app");let ii=null;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),ii=n});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});async function Vw(){if(window.matchMedia("(display-mode: standalone)").matches||navigator.standalone){alert("O Pátio já está instalado neste aparelho.");return}if(ii){const e=ii;ii=null,await e.prompt(),await e.userChoice;return}const n=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;alert(n?"No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.":"Abra o menu do navegador e escolha Instalar aplicativo ou Adicionar à tela inicial. No computador, procure o ícone de instalação na barra de endereços.")}document.documentElement.dataset.theme="dark";const j=n=>document.querySelector(n);let gt=!1,Rt={},F="dashboard",Gt=!1,Kt="",$r=0,ot=0,Vi="",da=!1;const z=n=>n==="warranties"?Tw(Rt.orders||[],Rt.warranties||[]):(Rt[n]||[]).filter(e=>!e.deleted&&!e.cancelled),ae=(n,e)=>z(n).find(t=>t.id===e),nt=n=>{var e;return J==="admin"||((e=Nw[n])==null?void 0:e.includes(J))},Ot=n=>(!["members","deletionLogs"].includes(n)||J==="admin")&&(J!=="mecanico"||!["purchases","suppliers","payments","reports","externalItems","reservations","inventoryControls","warrantyClaims","refunds","payables","refundRequests"].includes(n)),ge=(n,e)=>{const t=ae(n,e);return n==="orders"&&(t!=null&&t.sequence)?"OS "+String(t.sequence).padStart(4,"0"):t?t.plate||t.name||(n==="plans"?t.assetId+" · "+st(t.type):"")||(n==="orders"?"OS ":n==="purchases"?"Compra ":"Lote ")+e.slice(0,7):e},Pe=n=>n?n.split("-").reverse().join("/"):"—",st=n=>String(n??"").replaceAll("_"," "),Ow=n=>n.charAt(0).toUpperCase()+n.slice(1),Le=n=>{const e=n.code||"";return e.includes("permission-denied")?"Seu perfil não tem permissão para esta operação. Confira o vínculo e as regras publicadas.":e==="auth/unauthorized-domain"?"Este domínio não está autorizado no Firebase Authentication. Adicione o domínio do aplicativo em Authentication → Settings → Authorized domains.":e==="auth/invalid-credential"||e==="auth/wrong-password"||e==="auth/user-not-found"?"E-mail ou senha inválidos. Confira os dados ou use Recuperar senha.":e==="auth/email-already-in-use"?"Este e-mail já possui uma conta. Entre com sua senha ou use Recuperar senha.":e==="auth/weak-password"?"A senha deve ter pelo menos 8 caracteres.":e==="auth/operation-not-allowed"?"Este método de entrada ainda não está habilitado no Firebase Authentication.":e==="auth/popup-blocked"||e==="auth/operation-not-supported-in-this-environment"?"O navegador bloqueou a janela de acesso. Permita pop-ups para este site e tente novamente.":e==="auth/network-request-failed"?"Não foi possível conectar ao Firebase. Verifique a conexão e tente novamente.":e==="auth/too-many-requests"?"O Firebase limitou temporariamente os envios ou tentativas. Aguarde alguns minutos e tente reenviar a confirmação.":e==="auth/quota-exceeded"?"O limite de e-mails do Firebase foi atingido. Aguarde a renovação da cota ou configure o envio de e-mails no Firebase Authentication.":e==="auth/unauthorized-continue-uri"||e==="auth/invalid-continue-uri"||e==="auth/missing-continue-uri"?"O domínio usado no link de confirmação não está autorizado. Adicione o domínio do app em Firebase Authentication → Settings → Authorized domains.":e==="auth/popup-closed-by-user"?"A janela do Google foi fechada antes da conclusão do acesso.":e.startsWith("auth/")?"Não foi possível autenticar. Confira o e-mail, a senha e o método de acesso habilitado.":n instanceof Error?n.message:"Não foi possível concluir a operação."},xf='<a class="brand" href="#/dashboard"><b>▰</b>Pátio</a>';function Lf(n){if(Gt=n==="ok",Rt={},$r++,Gt){Xe(),J==="admin"&&ew().then(()=>{Gt&&Xe()}).catch(t=>console.warn("Migração de registros pendente:",t)),["admin","gerente"].includes(J)&&(ww().then(()=>{Gt&&Xe()}).catch(t=>console.warn("Correção de OS pendente:",t)),dw().then(()=>{Gt&&Xe()}).catch(t=>console.warn("Cobrança de OS pendente:",t)),uw().then(()=>{Gt&&Xe()}).catch(t=>console.warn("Garantia de OS pendente:",t)));return}if(Mf.innerHTML='<div class="login"><div class="poster">'+xf+'<div><small>Gestão de garagem</small><h1>Frota e<br>manutenção.</h1></div><small>Central de operações</small></div><div class="loginbox"><span class="eyebrow">Acesso da equipe</span><h1>'+(n==="pending"?"Acesso ainda não liberado":n==="verify-email"?"Confirme seu e-mail":n==="access-error"?"Não foi possível verificar o acesso":gt?"Criar conta":"Entrar no Pátio")+"</h1>"+(n==="pending"||n==="verify-email"||n==="access-error"?"<p>"+(n==="pending"?"Este acesso está desativado. Peça ao administrador para reativar sua conta ou revisar seu perfil.":n==="verify-email"?"O link de confirmação foi solicitado para <strong>"+D(En)+"</strong>. Confira também Spam, Lixo eletrônico e Promoções. Se não chegar, use o botão para reenviar.":"Não foi possível criar ou ler seu perfil no Firestore. Publique as regras atualizadas do arquivo firestore.rules; depois atualize esta página.")+"</p>"+(n==="verify-email"?'<button id="checkEmail">Já confirmei meu e-mail</button><button class="link" id="resendEmail" type="button">Reenviar confirmação</button>':"")+'<button id="exit" class="link">Sair</button>':'<form class="stack" id="login"><label>E-mail<input name="email" type="email" autocomplete="email" required></label><label>Senha<input name="password" type="password" '+(gt?'minlength="8" ':"")+'autocomplete="'+(gt?"new-password":"current-password")+'" required></label>'+(gt?'<label>Confirmar senha<input name="confirmPassword" type="password" minlength="8" autocomplete="new-password" required></label>':"")+"<button >"+(gt?"Criar conta":"Entrar")+"</button>"+(gt?"":'<button class="link" id="reset" type="button">Recuperar senha</button>')+'<button class="link" id="toggleRegister" type="button">'+(gt?"Já tenho conta. Entrar":"Criar conta")+"</button></form>")+'<div id="notice" role="status"></div></div></div>',n==="pending"||n==="verify-email"||n==="access-error"){j("#exit").onclick=()=>Sf(),n==="verify-email"&&(j("#resendEmail").onclick=async()=>{try{await XE(),j("#notice").textContent="Novo link de confirmação enviado."}catch(t){j("#notice").textContent=Le(t)}},j("#checkEmail").onclick=async()=>{try{await QE()?location.reload():j("#notice").textContent="Ainda não encontramos a confirmação. Abra o link recebido por e-mail e tente novamente."}catch(t){j("#notice").textContent=Le(t)}});return}const e=j("#login");j("#toggleRegister").onclick=()=>{gt=!gt,Lf("login")},e.onsubmit=async t=>{t.preventDefault();const r=e.elements.namedItem("email").value.trim(),s=e.elements.namedItem("password").value;try{if(gt){const i=e.elements.namedItem("confirmPassword").value;if(s!==i){j("#notice").textContent="As senhas não coincidem.";return}await KE(r,s)}else await GE(r,s)}catch(i){j("#notice").textContent=Le(i)}},gt||(j("#reset").onclick=async()=>{const t=e.elements.namedItem("email").value.trim();if(!t){j("#notice").textContent="Informe seu e-mail para receber o link de recuperação.";return}try{await YE(t),j("#notice").textContent="Confira as instruções de recuperação no seu e-mail."}catch(r){j("#notice").textContent=Le(r)}})}const Ff=["assets","parts","suppliers","purchases","lots","movements","orders","plans","warranties","payments","externalItems","reservations","inventoryControls","settings","warrantyClaims","refunds","invites","payables","refundRequests"],Mw={assets:["assets","orders","plans","warranties","movements","lots","parts"],orders:["purchases","payments","payables","orders","assets","lots","parts","movements","plans","externalItems","warranties"],plans:["plans","assets"],parts:["parts","lots"],suppliers:["suppliers"],purchases:["purchases","suppliers","parts","lots","payments"],lots:["lots","parts","movements","orders","suppliers","purchases","inventoryControls","reservations"],warranties:["warranties","orders","assets","purchases","parts","warrantyClaims","settings"],payments:["payables","payments","orders","purchases","parts","assets","refunds"],settings:["settings","invites"],members:["members"],deletionLogs:["deletionLogs","refundRequests"]};async function Xe(){if(!Gt)return;const n=++$r,[e,t=""]=location.hash.slice(2).split("?"),[r,s]=e.split("/"),i=new URLSearchParams(t);F=Object.keys(Qn).find(a=>Qn[a]===r)||"dashboard",Kt=F==="assets"&&s||"",Ot(F)||(F="dashboard"),i.has("q")&&sessionStorage.setItem("q-"+F,i.get("q")||""),Mf.innerHTML='<div class="layout"><aside>'+xf+"<nav>"+Object.keys(Qn).filter(Ot).map(a=>'<a class="'+(a===F?"active":"")+'" href="#/'+Qn[a]+'">'+ws[a]+"</a>").join("")+'</nav></aside><div><header><button class="link menu" id="menu" aria-label="Alternar menu">☰ Menu</button><a class="header-brand" href="#/dashboard">▰ Pátio</a><button id="lookup" class="link">⌕ Busca geral</button><span>'+D(J)+'</span></header><main aria-live="polite">Carregando registros…</main></div></div>',j("#lookup").onclick=Qw,j("#menu").onclick=()=>{const a=j("aside");a.classList.toggle(innerWidth<=760?"open":"hidden"),innerWidth<=760&&document.body.classList.toggle("drawer-open",a.classList.contains("open"))},document.querySelectorAll("aside nav a").forEach(a=>{a.onclick=()=>{var c;(c=document.querySelector("aside"))==null||c.classList.remove("open"),document.body.classList.remove("drawer-open")}});try{const a=(Mw[F]||Ff).filter(Ot).filter(w=>w!=="invites"||J==="admin"),c=["dashboard","reports"].includes(F),l=sessionStorage.end||ve(),d=sessionStorage.start||l.slice(0,7)+"-01",f=new Date(l.slice(0,7)+"-01T12:00:00Z");f.setUTCMonth(f.getUTCMonth()-5);const p=[f.toISOString().slice(0,10),d].sort()[0],m=await Promise.all(a.filter(w=>!c||!["externalItems","reservations","inventoryControls"].includes(w)).map(async w=>[w,w==="settings"?await aw():c?await iw(w,w==="orders"?p:d,l):await he(w)]));if(n!==$r)return;if(Rt=Object.fromEntries(m),F==="lots"&&J==="mecanico"){const w=await Promise.all(z("orders").filter(R=>Fe(R.status)).map(R=>cw(R.id)));if(n!==$r)return;Rt.reservations=w.flat()}$f()}catch(a){n===$r&&(j("main").innerHTML='<p class="notice">'+D(Le(a))+'</p><button id="retry">Tentar novamente</button>',j("#retry").onclick=Xe)}}function oi([n,e,t,r],s){let i="";if(["select","optSelect","ref","optRef"].includes(t)){const a=["select","optSelect"].includes(t)?r.split("|").map(c=>[c,c==="caminhao"?"Caminhão":c==="avista"?"À vista":Ow(st(c))]):z(r).filter(c=>n!=="orderId"||F!=="lots"||Fe(c.status)).filter(c=>n!=="initialLot"||c.balance>(c.reserved||0)).map(c=>[c.id,n==="initialLot"?ge("parts",c.partId)+" · lote "+c.id+" · saldo "+(c.balance-(c.reserved||0)):ge(r,c.id)]);i='<select name="'+n+'" '+(["optRef","optSelect"].includes(t)?"":"required")+'><option value="">Selecione</option>'+a.map(([c,l])=>'<option value="'+D(c)+'" '+(c===s?"selected":"")+">"+D(l)+"</option>").join("")+"</select>"}else{const a=["money","optionalMoney","number","positive","km"].includes(t),c=["date","optionalDate"].includes(t);i='<input name="'+n+'" type="'+(t==="password"?"password":a?"number":c?"date":t==="email"?"email":"text")+'" '+(["optional","optionalDate","optionalMoney","km"].includes(t)?"":"required ")+(a?' min="'+(t==="positive"?1:0)+'" step="'+(["money","optionalMoney"].includes(t)?".01":"1")+'" ':"")+(t==="plate"?'pattern="[A-Za-z]{3}-?[0-9][A-Za-z0-9][0-9]{2}" ':t==="sku"?'pattern="[A-Za-z0-9_-]+" ':"")+'value="'+D(s??(t==="date"?ve():["number","money"].includes(t)?0:""))+'">'}return"<label>"+D(e)+i+"</label>"}function Be(n,e,t,r={}){const s=document.createElement("dialog");document.body.append(s),s.innerHTML="<h2>"+D(n)+'</h2><form><div class="fields">'+e.map(w=>oi(w,r[w[0]])).join("")+'</div><p class="error" role="alert"></p><div class="actions"><button>Confirmar</button><button type="button" class="link">Voltar</button></div></form>';const i=s.querySelector("[name=mode]"),a=s.querySelector("[name=executorName]");if(i&&a){const w=s.querySelector("[name=location]"),R=()=>{const C=i.value==="indefinido";a.parentElement.firstChild.textContent=i.value==="externa"?"Nome da oficina / fornecedor":C?"Responsável (a definir)":"Nome do mecânico",a.required=!C,w&&(w.required=!C)};i.addEventListener("change",R),R()}const c=s.querySelector("[name=paymentTerms]"),l=s.querySelector("[name=installments]");if(c&&l){const w=()=>{l.parentElement.hidden=c.value!=="parcelado",c.value==="avista"?l.value="1":Number(l.value)<2&&(l.value="2")};c.addEventListener("change",w),w()}const d=s.querySelector("form");let f=!1,p=!1;d.oninput=()=>{f=!0};const m=()=>{!p&&(!f||confirm("Descartar as alterações?"))&&s.close()};return s.oncancel=w=>{w.preventDefault(),m()},s.onclose=()=>s.remove(),s.querySelector(".link").onclick=m,d.onsubmit=async w=>{if(w.preventDefault(),p)return;p=!0;const R=d.querySelector("button");R.disabled=!0;try{const C=new FormData(d),b={};for(const[N,,M]of e){const O=String(C.get(N)||"").trim();b[N]=["money","optionalMoney"].includes(M)?Math.round(Number(O)*100):["km","number","positive"].includes(M)?O===""?-1:Number(O):M==="plate"?O.toUpperCase().replace("-",""):M==="sku"?O.toUpperCase():O}await t(b),s.close(),await Xe()}catch(C){s.querySelector(".error").textContent=Le(C)}finally{p=!1,R.disabled=!1}},s.showModal(),s}function Uf(n){const e=[],t=[];for(const r of n.querySelectorAll(".os-part-row")){const s=Number(r.querySelector(".part-qty").value);if(!Number.isSafeInteger(s)||s<1)throw Error("Informe a quantidade de cada peça.");if(r.dataset.source==="estoque"){const i=r.querySelector(".part-lot").value;if(!i||e.some(a=>a.lotId===i))throw Error("Selecione peças diferentes do estoque em cada linha.");e.push({lotId:i,qty:s})}else{const i=r.querySelector(".part-name").value.trim(),a=Math.round(Number(r.querySelector(".part-price").value)*100);if(!i||!Number.isSafeInteger(a)||a<1)throw Error("Informe o nome e o valor de cada peça da oficina.");t.push({name:i,qty:s,unitCost:a})}}return{stock:e,office:t}}function qf(n,e={stock:[],office:[]}){const t=document.createElement("fieldset");t.className="os-parts",t.innerHTML='<legend>Peças usadas nesta OS</legend><div class="os-part-list"></div><div class="os-part-add"><button type="button" data-add="estoque">+ Peça do estoque</button><button type="button" data-add="oficina">+ Peça da oficina</button></div><small>Adicione até 10 peças. Cada linha tem sua própria quantidade.</small>',n.querySelector(".fields").append(t);const r=t.querySelector(".os-part-list"),s=z("lots").filter(a=>a.balance>(a.reserved||0)||e.stock.some(c=>c.lotId===a.id)).map(a=>'<option value="'+D(a.id)+'">'+D(ge("parts",a.partId))+" · saldo "+D(a.balance-(a.reserved||0))+"</option>").join("");t.querySelectorAll("[data-add]").forEach(a=>{a.onclick=()=>{const c=a.dataset.add;if(r.children.length>=10){n.querySelector(".error").textContent="Limite de 10 peças por OS.";return}i(c)}});function i(a,c={}){const l=document.createElement("div");l.className="os-part-row",l.dataset.source=a,l.innerHTML=a==="estoque"?'<strong>Peça do estoque</strong><label>Peça / lote<select class="part-lot" required><option value="">Selecione</option>'+s+'</select></label><label>Quantidade<input class="part-qty" type="number" min="1" step="1" required></label><button type="button" class="link remove-part">Remover</button>':'<strong>Peça da oficina</strong><label>Nome da peça<input class="part-name" type="text" maxlength="40" required></label><label>Quantidade<input class="part-qty" type="number" min="1" step="1" required></label><label>Valor unitário (R$)<input class="part-price" type="number" min="0.01" step="0.01" required></label><button type="button" class="link remove-part">Remover</button>',l.querySelector(".remove-part").onclick=()=>l.remove(),r.append(l),a==="estoque"?l.querySelector(".part-lot").value=c.lotId||"":(l.querySelector(".part-name").value=c.name||"",l.querySelector(".part-price").value=c.unitCost?String(c.unitCost/100):""),l.querySelector(".part-qty").value=c.qty?String(c.qty):"",n.querySelector(".error").textContent=""}e.stock.forEach(a=>i("estoque",a)),e.office.forEach(a=>i("oficina",a))}async function xw(n){const e=await kf();Rt.mechanics=e.map(r=>{var s;return{...r,name:r.name||((s=r.email)==null?void 0:s.split("@")[0])||r.id}});const t=Be("Nova ordem de serviço",[...dt.orders.map(r=>r[0]==="labor"?[r[0],"Mão de obra / serviços (R$) — opcional","optionalMoney"]:r),["account","Conta do mecânico (opcional)","optRef","mechanics"],["paymentMethod","Forma de pagamento (opcional sem valor)","optSelect","pix|dinheiro|transferencia|boleto|cartao"],["installments","Parcelas (1 para à vista, até 12)","positive"],["dueDate","Vencimento / primeira parcela (opcional sem valor)","optionalDate"]],async r=>{var f;const{account:s,...i}=r,{stock:a,office:c}=Uf(t),l=i.mode==="interna"&&((f=ae("mechanics",s))==null?void 0:f.email)||"",d=await lw({...i,executor:l,materials:0,lastMove:"",completedDate:"",status:i.scheduledDate?"agendada":"aberta"},a,c);d.billingPending&&alert("OS "+String(d.sequence).padStart(4,"0")+" salva. O registro das peças ou cobranças pendentes será retomado no próximo acesso de um administrador ou gerente.")},{installments:1,paymentMethod:"",dueDate:"",...n});qf(t)}async function Lw(n){var c;const e=await kf();Rt.mechanics=e.map(l=>{var d;return{...l,name:l.name||((d=l.email)==null?void 0:d.split("@")[0])||l.id}});const t=new Map;z("movements").filter(l=>l.orderId===n.id&&l.kind==="consumo").forEach(l=>t.set(l.lotId,(t.get(l.lotId)||0)+l.qty-(l.reversed||0)));const r={stock:[...t].filter(([,l])=>l>0).map(([l,d])=>({lotId:l,qty:d})),office:z("externalItems").filter(l=>l.orderId===n.id).map(l=>({name:l.name,qty:l.qty,unitCost:l.unitCost}))},s=[...dt.orders.map(l=>l[0]==="labor"?[l[0],"Mão de obra / serviços (R$) — opcional","optionalMoney"]:l),["account","Conta do mecânico (opcional)","optRef","mechanics"],["paymentMethod","Forma de pagamento (opcional sem valor)","optSelect","pix|dinheiro|transferencia|boleto|cartao"],["installments","Parcelas (1 para à vista, até 12)","positive"],["dueDate","Vencimento / primeira parcela (opcional sem valor)","optionalDate"],["editReason","Motivo da correção","text"]],i={...n,labor:n.labor/100,installments:n.installments||1,paymentMethod:n.paymentMethod==="nao_informado"?"":n.paymentMethod||"",dueDate:n.dueDate||"",executorName:n.mode==="indefinido"&&n.executorName==="A definir"?"":n.executorName,location:n.mode==="indefinido"&&n.location==="A definir"?"":n.location,account:((c=Rt.mechanics.find(l=>l.email===n.executor))==null?void 0:c.id)||""},a=Be("Editar "+ge("orders",n.id),s,async l=>{var C;const{account:d,editReason:f,...p}=l,{stock:m,office:w}=Uf(a),R=p.mode==="interna"&&(((C=ae("mechanics",d))==null?void 0:C.email)||n.executor)||"";await Ew(n.id,{...p,executor:R},m,w,f)},i);qf(a,r)}function ai(n,e={}){if(n==="orders"){xw(e).catch(t=>alert(Le(t)));return}if(n==="purchases"){Gw();return}Be("Novo registro · "+ws[n],dt[n],async t=>{var r;if(n==="purchases"&&Object.assign(t,{received:0,lastMove:""}),n==="payments"&&(+!!t.purchaseId+ +!!t.orderId!=1||t.amount<=0))throw Error("Escolha uma única origem e informe um valor positivo.");if(n==="plans"&&(!t.days&&!t.intervalKm||t.intervalKm&&t.km<0))throw Error("Informe um intervalo e a leitura de referência para planos por km.");if(n==="warranties"&&(t.endDate&&t.endDate<t.date||((r=ae("orders",t.orderId))==null?void 0:r.assetId)!==t.assetId))throw Error("Confira o período e o ativo da OS.");await hc(n,t)},e)}const ue=(n,e,t)=>'<button data-act="'+n+'" data-id="'+D(e)+'">'+t+"</button>";function Bf(n,e){if(n==="resetPassword"){gw().then(t=>{Be(t?"Alterar senha de exclusão geral":"Criar senha de exclusão geral",[...t?[["oldResetPassword","Senha atual de exclusão geral","password"]]:[],["newResetPassword","Nova senha de exclusão geral (mínimo 6 caracteres)","password"],["confirmResetPassword","Confirme a nova senha","password"]],async r=>{if(r.newResetPassword!==r.confirmResetPassword)throw Error("As novas senhas não coincidem.");await _w(r.oldResetPassword||"",r.newResetPassword)})}).catch(t=>alert(Le(t)));return}if(n==="settleRefund"){confirm("Confirma que o valor já foi devolvido?")&&fw(e).then(Xe).catch(t=>alert(Le(t)));return}if(n==="deleteOrder"||n==="deletePurchase"||n==="cancelOrder"||n==="cancelPurchase"){const t=n.endsWith("Order")?"orders":"purchases",r=n.startsWith("delete")?"excluir":"cancelar",s=ae(t,e);Be((r==="excluir"?"Excluir lançamento errado ou duplicado":"Cancelar serviço ou compra")+" · "+ge(t,e),[["name","Nome do responsável","text"],["date","Data","date"],["reason","Motivo","text"],["supplier","Fornecedor ou oficina","text"],["amountPaid","Valor já pago (R$)","money"]],i=>hw(t,e,r,i),{supplier:(s==null?void 0:s.supplierName)||(s==null?void 0:s.executorName)||(s==null?void 0:s.location)||"Não informado",amountPaid:0});return}if(n==="resetAll"){Be("Reset geral dos registros operacionais",[["name","Seu nome","text"],["reason","Motivo","text"],["accountPassword","Senha da sua conta Firebase","password"],["resetPassword","Senha de exclusão geral","password"]],async t=>{confirm("Apagar todos os registros operacionais? Usuários e permissões serão mantidos.")&&(await yw(t.name,t.reason,t.accountPassword,t.resetPassword),location.hash="/dashboard")});return}if(n==="payBill"){const t=ae("payables",e);t&&confirm("Confirmar alteração do pagamento?")&&Rn("payables",e,{paid:!t.paid}).then(Xe).catch(r=>alert(Le(r)));return}if(n==="billDetail"){qw(e);return}if(n==="editMember"&&J==="admin"){const t=ae("members",e);if(!t)return;Be("Permissões · "+(t.email||e),[["role","Função","select","admin|gerente|comprador|mecanico|financeiro"],["status","Acesso","select","ativo|desativado"]],async r=>{await Rn("members",e,{role:r.role,active:r.status==="ativo"})},{role:t.role,status:t.active?"ativo":"desativado"});return}if(n==="inspect"){F==="orders"&&J==="mecanico"?ow(e).then(t=>{F==="orders"&&(Rt.externalItems=t,zu(e))}).catch(t=>alert(Le(t))):zu(e);return}if(n==="toggleInvite"){const t=ae("invites",e);if(!t)return;const r=!t.active;confirm((r?"Reativar convite para ":"Revogar convite de ")+t.email+"?")&&Rn("invites",e,{active:r}).then(Xe).catch(s=>alert(Le(s)));return}if(n==="detail"){location.hash="/frota/"+encodeURIComponent(e);return}if(n==="receive"||n==="consume"){const t=[["qty","Quantidade","positive"],["date","Data","date"]];n==="consume"&&t.unshift(["orderId","OS aberta","ref","orders"]),Be(n==="receive"?"Receber peças":"Aplicar lote em OS",t,r=>Rf(n==="receive"?"entrada":"consumo",e,r.qty,r.date,r.orderId));return}if(n==="start"||n==="cancelOS"){Be(n==="start"?"Iniciar execução da OS":"Cancelar OS sem peças aplicadas",[],()=>Rn("orders",e,{status:n==="start"?"em_execucao":"cancelada"}));return}if(["reserve","release","applyReserved","adjust","claim","claimPurchase","closeClaim","refund"].includes(n)){const t=[["date","Data","date"]];n==="reserve"&&t.unshift(["orderId","OS","ref","orders"]),n==="adjust"&&t.push(["sign","Tipo do ajuste","select","entrada|saida"]),["reserve","release","applyReserved","adjust"].includes(n)&&t.push(["qty","Quantidade","positive"]),n==="refund"&&t.push(["amount","Valor devolvido (R$)","money"]),n!=="applyReserved"&&t.push(["reason",n==="closeClaim"?"Resultado da reclamação":"Justificativa","text"]),Be({reserve:"Reservar material",release:"Liberar reserva",applyReserved:"Aplicar reserva na OS",adjust:"Ajustar saldo físico",claim:"Abrir reclamação",claimPurchase:"Reclamar garantia de compra",closeClaim:"Encerrar reclamação",refund:"Registrar reembolso"}[n],t,async s=>{if(n==="reserve")return bw(e,s.orderId,s.qty,s.date,s.reason);if(n==="release")return Aw(e,s.qty,s.date,s.reason);if(n==="applyReserved")return Sw(e,s.qty,s.date);if(n==="adjust")return Rw(e,(s.sign==="saida"?-1:1)*s.qty,s.date,s.reason);if(n==="refund")return kw(e,s.amount,s.date,s.reason);if(n==="closeClaim")return Pw(e,s.date,s.reason);const i=n==="claim"?ae("warranties",e):null,a=i!=null&&i.virtual?await Pf(i):e;return Cw(a,s.date,s.reason,n==="claimPurchase"?"compra":"garantia")});return}if(n==="reverse"){Be("Devolver peças",[["qty","Quantidade","positive"],["date","Data da devolução","date"],["reason","Motivo","text"]],t=>Nf(e,t.qty,t.date,t.reason));return}if(n==="external"){Be("Peça fornecida pela oficina",[["supplierName","Oficina / fornecedor","text"],["name","Peça","text"],["brand","Marca","text"],["qty","Quantidade","positive"],["unitCost","Custo unitário (R$)","money"],["date","Instalação","date"],["paymentTerms","Condição de pagamento","select","avista|parcelado"],["paymentMethod","Forma de pagamento","select","pix|dinheiro|transferencia|boleto|cartao"],["dueDate","Vencimento / primeira parcela","date"],["installments","Número de parcelas (máximo 12)","positive"]],t=>{if(t.paymentTerms==="parcelado"&&t.installments>12)throw Error("Informe até 12 parcelas.");return t.installments=t.paymentTerms==="parcelado"?t.installments:1,nw(e,t)},{installments:2,dueDate:new Date().toISOString().slice(0,10)});return}if(n==="close"){Be("Concluir ordem de serviço",[["completedDate","Data da conclusão","date"],["planId","Plano atendido (opcional)","optRef","plans"],["km","Odômetro na execução","km"]],t=>tw(e,t.completedDate,t.planId,t.km));return}if(n==="km"){Be("Registrar leitura",[["km","Odômetro atual","number"],["date","Data da leitura","date"]],async t=>{const r=ae("assets",e);if(t.km<r.km||t.date<r.date)throw Error("Leitura ou data anterior à registrada.");await Rn("assets",e,t)});return}if(n==="editOS"){const t=ae("orders",e);t&&Lw(t).catch(r=>alert(Le(r)));return}if(n==="newOS"){ai("orders",{assetId:e});return}if(n==="edit"){const t=ae(F,e),r=dt[F].filter(([s])=>F==="assets"?["status","year","chassis","entryDate","notes","model","fleet"].includes(s):!["sku","unit","plate","km","date","model","fleet","type"].includes(s));Be("Editar cadastro",r,s=>Rn(F,e,s),t)}}function te(n,e,t=[]){return'<div class="scroll"><table><thead><tr>'+n.map(r=>'<th scope="col">'+D(r)+"</th>").join("")+"</tr></thead><tbody>"+e.map((r,s)=>"<tr"+(t[s]||"")+">"+r.map(i=>"<td>"+(typeof i=="number"?new Intl.NumberFormat("pt-BR").format(i):i)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>"+(e.length?"":'<p class="muted">Nenhum registro encontrado.</p>')}function re(n,e){return'<section class="panel"><h2>'+D(n)+"</h2>"+e+"</section>"}function jf(n){return n.installments===1?"À vista":`Parcelado · ${n.installment}/${n.installments}`}function Fw(n){if(!n.orderId)return"Sem OS";const e=ae("orders",n.orderId);return e!=null&&e.sequence?`OS ${String(e.sequence).padStart(4,"0")}`:`OS ${n.orderId.slice(0,7)}`}function Uw(n){const e=n.orderId?ae("orders",n.orderId):null,t=n.purchaseId?ae("purchases",n.purchaseId):null,r=e?ae("assets",e.assetId):null,s=n.component||(e?"Ordem de serviço":"Compra de peças"),i=e?`OS ${e.sequence?String(e.sequence).padStart(4,"0"):e.id}`:t?`Compra ${t.orderRef||t.id}`:"Lançamento avulso",a=[["Origem",D(i)],["Fornecedor",D(n.supplierName||"—")],["Responsável / oficina",D(n.responsible||"—")],["Valor desta cobrança",K(n.amount)],["Condição",D(jf(n))],["Forma de pagamento",D(n.paymentMethod==="nao_informado"?"Não informada":st(n.paymentMethod||"Não informada"))],["Vencimento",Pe(n.dueDate)],["Situação",n.paid?"Paga":"Em aberto"]];return r&&a.push(["Veículo",D(r.plate||r.id)]),e&&(a.push(["Serviço",D(e.description||"—")]),a.push(["Execução",D(st(e.mode||"indefinido"))]),a.push(["Mão de obra da OS",K(e.labor||0)]),a.push(["Peças da oficina",K(e.directCost||0)]),e.billTotal!==void 0&&a.push(["Total da cobrança da OS",K(e.billTotal)]),e.notes&&a.push(["Observações da OS",D(e.notes)])),t&&(a.push(["Peça comprada",D(ge("parts",t.partId))]),a.push(["Quantidade",t.qty||0]),a.push(["Valor unitário",K(t.unitCost||0)]),a.push(["Desconto",K(t.discount||0)]),a.push(["Frete",K(t.freight||0)]),a.push(["Total da compra",K(Vn(t))]),t.invoice&&a.push(["Nota fiscal",D(t.invoice)])),`<h2>Relatório detalhado da cobrança</h2>${te(["Campo","Informação"],a)}<h3>Composição do valor</h3><p class="bill-composition">${D(s)}</p>`}function qw(n){const e=ae("payables",n);if(!e)return;const t=Uw(e),r=document.createElement("dialog");r.className="bill-report",r.innerHTML=t+'<div class="actions"><button type="button" id="printBill">Imprimir / salvar PDF</button><button type="button" class="link" id="closeBill">Fechar</button></div>',document.body.append(r),r.onclose=()=>r.remove(),r.querySelector("#closeBill").onclick=()=>r.close(),r.querySelector("#printBill").onclick=()=>{const s=window.open("","_blank");if(!s){alert("Permita janelas para gerar o relatório.");return}s.document.write("<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>Relatório detalhado da cobrança</title><style>body{font:14px/1.5 Arial;color:#172b25;padding:24px}h2{margin-bottom:20px}table{width:100%;border-collapse:collapse;table-layout:fixed}tr{break-inside:avoid}td,th{border-bottom:1px solid #ccd5ce;text-align:left;padding:8px;overflow-wrap:anywhere}.bill-composition{white-space:pre-wrap;overflow-wrap:anywhere}@page{size:A4 portrait;margin:15mm}</style></head><body>"+t+"</body></html>"),s.document.close(),s.focus(),setTimeout(()=>s.print(),250)},r.showModal()}function rr(n){const e=ae("assets",n.assetId),t=Av(n.date,n.days,n.km,n.intervalKm,(e==null?void 0:e.km)??-1);return t.status==="Programado"&&n.intervalKm&&(!(e!=null&&e.date)||Date.parse(ve())-Date.parse(e.date)>30*864e5)&&(t.status="Odômetro desatualizado"),t.status==="Programado"&&t.end&&Date.parse(t.end)-Date.parse(ve())<=30*864e5&&(t.status="Na janela de 30 dias"),t}function Bw(){var E;const n=sessionStorage.start||ve().slice(0,7)+"-01",e=sessionStorage.end||ve(),t=_=>_>=n&&_<=e,r=z("orders").filter(_=>_.status==="concluida"&&t(_.completedDate)),s=r.reduce((_,v)=>_+v.materials+v.labor+(v.directCost||0),0),i=z("purchases").filter(_=>t(_.date)),a=z("payments").filter(_=>t(_.date)),c=z("plans").filter(_=>rr(_).status==="Devido"),l=_=>z("lots").filter(v=>v.partId===_).reduce((v,A)=>v+A.balance,0),d=z("parts").filter(_=>l(_.id)<_.minimum),f=[["Ativos em operação",z("assets").filter(_=>_.status==="ativo").length,"frota"],["OS em aberto",z("orders").filter(_=>Fe(_.status)).length,"manutencoes"],["Em manutenção",z("assets").filter(_=>_.status==="em_manutencao").length,"frota"],["Preventivas devidas",c.length,"agenda"],["Peças abaixo do mínimo",d.length,"estoque"]];J==="admin"&&f.push(["Estorno",z("refundRequests").filter(_=>_.status==="pendente").length,"exclusoes"]),Ot("reports")&&f.push(["Pedidos no período",K(i.reduce((_,v)=>_+Vn(v),0)),"compras"],["Custo de OS concluídas",K(s),"manutencoes"],["Pagamentos no período",K(a.reduce((_,v)=>_+v.amount,0)-z("refunds").filter(_=>t(_.date)).reduce((_,v)=>_+v.amount,0)),"pagamentos"]);const p=_=>F==="reports"&&sessionStorage.getItem("report-"+_)||"",m=["assets","suppliers","parts"].map(_=>"<label>"+ws[_]+'<select data-filter="'+_+'"><option value="">Todos</option>'+z(_).map(v=>'<option value="'+D(v.id)+'" '+(p(_)===v.id?"selected":"")+">"+D(ge(_,v.id))+"</option>").join("")+"</select></label>").join(""),w=r.filter(_=>!p("assets")||p("assets")===_.assetId),R=_=>(!p("suppliers")||p("suppliers")===_.supplierId)&&(!p("parts")||p("parts")===_.partId),C=i.filter(R),b=new Map;for(const _ of C)b.set(_.supplierId,(b.get(_.supplierId)||0)+Vn(_));const N=new Map;for(const _ of z("movements").filter(v=>v.kind==="consumo"&&t(v.date))){const v=ae("lots",_.lotId),A=v&&ae("purchases",v.purchaseId),I=ae("orders",_.orderId);if(!v||A&&!R(A)||p("assets")&&p("assets")!==(I==null?void 0:I.assetId))continue;const Ue=_.qty-(_.reversed||0);if(Ue<=0)continue;const He=N.get(v.partId)||{events:0,qty:0};He.events++,He.qty+=Ue,N.set(v.partId,He)}const M=new Map;for(const _ of w)M.set(_.assetId,(M.get(_.assetId)||0)+_.materials+_.labor+(_.directCost||0));const O=new Date(e+"T12:00:00Z");O.setUTCDate(1);const B=Array.from({length:6},(_,v)=>{const A=new Date(O);A.setUTCMonth(A.getUTCMonth()-5+v);const I=A.toISOString().slice(0,7);return[I,z("orders").filter(Ue=>{var He;return((He=Ue.completedDate)==null?void 0:He.startsWith(I))&&(!p("assets")||p("assets")===Ue.assetId)}).reduce((Ue,He)=>Ue+He.materials+He.labor+(He.directCost||0),0)]}),fe=Math.max(1,...B.map(_=>_[1])),Y=re("Custo de manutenção · últimos seis meses",te(["Mês de conclusão","Custo","Distribuição"],B.map(([_,v])=>[_.split("-").reverse().join("/"),K(v),'<div class="bar" style="width:'+Math.round(v/fe*100)+'%"></div>']))),T=new Map;for(const _ of z("movements").filter(v=>t(v.date)&&["entrada","devolucao_fornecedor"].includes(v.kind))){const v=ae("purchases",_.purchaseId);if(!v||!R(v))continue;const A=ge("suppliers",v.supplierId)+" · "+(((E=ae("parts",v.partId))==null?void 0:E.unit)||"");T.set(A,(T.get(A)||0)+(_.kind==="entrada"?_.qty:-_.qty))}const y=Y+re("Custo por ativo no período",te(["Ativo","Custo de OS concluídas"],[...M].map(([_,v])=>[D(ge("assets",_)),K(v)])))+re("Recebimento líquido por fornecedor e unidade",te(["Fornecedor · unidade","Quantidade"],[...T].map(([_,v])=>[D(_),v])))+re("Peças sem aplicação no período",te(["SKU","Peça"],z("parts").filter(_=>!N.has(_.id)&&(!p("parts")||_.id===p("parts"))).map(_=>[D(_.sku),D(_.name)])));return'<div class="filters"><label>Período<select id="preset"><option value="">Personalizado</option><option value="day">Dia</option><option value="week">Semana</option><option value="month">Mês</option><option value="previous">Mês anterior</option><option value="90">Últimos 90 dias</option><option value="year">Ano</option><option value="previousDay">Dia anterior</option><option value="previousWeek">Semana anterior</option><option value="previousYear">Ano anterior</option></select></label><label>De<input id="start" type="date" value="'+D(n)+'"></label><label>Até<input id="end" type="date" value="'+D(e)+'"></label><button id="period">Ver intervalo selecionado</button></div><div class="metrics">'+f.map(([_,v,A])=>'<a class="card" href="#/'+A+"?q="+encodeURIComponent(_==="Ativos em operação"?"ativo":_==="Em manutenção"?"em manutencao":"")+"&f="+encodeURIComponent(_)+'">'+_+"<strong>"+D(v)+"</strong></a>").join("")+"</div>"+re("Fila de atenção",te(["Origem","Pendência"],[...c.map(_=>[D(ge("assets",_.assetId)),D(st(_.type))+" · devido"]),...z("orders").filter(_=>Fe(_.status)&&_.scheduledDate&&_.scheduledDate<ve()).map(_=>[D(ge("orders",_.id)),"OS atrasada · "+Pe(_.scheduledDate)]),...z("warranties").filter(_=>Mi(_.endDate).startsWith("A vencer")).map(_=>[D(_.issuer),"Garantia · "+Mi(_.endDate)]),...d.map(_=>[D(_.name),"Saldo "+l(_.id)+" / mínimo "+_.minimum]),...z("purchases").filter(_=>_.received<_.qty).map(_=>[D(ge("purchases",_.id)),"A receber · "+(_.qty-_.received)])]))+(F==="reports"?'<div class="filters">'+m+"</div>":"")+re("Peças aplicadas no período",te(["Peça","Aplicações","Quantidade","Unidade"],[...N].sort((_,v)=>v[1].events-_[1].events).map(([_,v])=>{var A;return[D(ge("parts",_)),v.events,v.qty,D((A=ae("parts",_))==null?void 0:A.unit)]})))+(Ot("reports")?re("Fornecedores por valor de pedidos",te(["Fornecedor","Total no período"],[...b].sort((_,v)=>v[1]-_[1]).map(([_,v])=>[D(ge("suppliers",_)),K(v)])))+(F==="reports"?y:Y):"")}function Oi(n,[e,,t,r]){const s=n[e];return t.includes("Ref")||t==="ref"?D(ge(r,s)):t==="date"||t==="optionalDate"?Pe(s):t==="money"?K(s):t==="km"&&s<0?"Não informado":typeof s=="number"?new Intl.NumberFormat("pt-BR").format(s):D(st(s)||"—")}function jw(){const n=window.open("","_blank");if(!n){alert("Permita janelas para gerar o relatório.");return}n.document.write("<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>Relatório do veículo</title><style>body{font:14px Arial;color:#172b25;padding:28px}h1{margin-bottom:4px}section{margin:16px 0;border:1px solid #ccd5ce;padding:12px;border-radius:8px}table{width:100%;border-collapse:collapse;table-layout:fixed}thead{display:table-header-group}tr{break-inside:avoid}td,th{overflow-wrap:anywhere}h2{break-after:avoid}@page{size:A4 landscape;margin:12mm}td,th{border-bottom:1px solid #ccd5ce;text-align:left;padding:6px}button,a{display:none}@media print{body{padding:0}}</style></head><body>"+document.querySelector("main").innerHTML+"</body></html>"),n.document.close(),n.focus(),setTimeout(()=>n.print(),250)}function $w(){const n=ae("assets",Kt);if(!n)return"<p>Ativo não encontrado.</p>";const e=z("orders").filter(s=>s.assetId===Kt).sort((s,i)=>i.date.localeCompare(s.date)),t=z("plans").filter(s=>s.assetId===Kt),r=z("movements").filter(s=>s.kind==="consumo"&&e.some(i=>i.id===s.orderId));return'<div class="asset-actions"><a href="#/frota">← Frota</a><button id="assetPdf" type="button">Baixar relatório PDF</button></div><h1>'+D(n.plate)+"</h1><p>"+D(n.model)+" · "+D(st(n.status))+" · "+(n.km<0?"Odômetro não informado":n.km+" km")+'</p><div class="actions">'+(nt("orders")?ue("newOS",Kt,"Abrir OS"):"")+(["admin","gerente","mecanico"].includes(J)?ue("km",Kt,"Registrar quilometragem"):"")+"</div>"+re("Cadastro do ativo",te(["Campo","Valor"],dt.assets.map(s=>[D(s[1]),Oi(n,s)])))+re("Histórico de serviços",te(["Abertura","Serviço","Local","Responsável","Situação","Custo"],e.map(s=>[Pe(s.date),D(s.description),D(s.location),D(s.executorName||s.location),st(s.status),K(s.materials+s.labor+(s.directCost||0))])))+re("Planos preventivos",te(["Plano","Última execução","Próxima data","Próximo km"],t.map(s=>[D(st(s.type)),Pe(s.date),Pe(rr(s).end),rr(s).target<0?"—":rr(s).target])))+re("Peças aplicadas",te(["Data","Peça","Lote","Quantidade"],r.map(s=>{var i;return[Pe(s.date),D(ge("parts",(i=ae("lots",s.lotId))==null?void 0:i.partId)),D(s.lotId),s.qty]})))+re("Garantias do ativo",te(["Emitente","Cobertura","Término"],z("warranties").filter(s=>s.assetId===Kt).map(s=>[D(s.issuer),D(s.coverage),Pe(s.endDate)])))}function zw(){return re("Movimentações",te(["Data","Operação","Lote","Quantidade","OS","Ações"],[...z("movements")].sort((n,e)=>e.date.localeCompare(n.date)).map(n=>[Pe(n.date),D(st(n.kind)),D(n.lotId),n.qty,D(n.orderId||"—"),(n.kind==="entrada"&&nt("purchases")||n.kind==="consumo"&&nt("orders"))&&n.qty>(n.reversed||0)?ue("reverse",n.id,"Devolver"):""])))}function Hw(){const n=dt[F]||[["id","Lote","text"],["partId","Peça","ref","parts"],["date","Entrada","date"],["received","Recebido","number"],["balance","Saldo físico","number"],["unitCost","Custo unitário","money"]],e=(sessionStorage.getItem("q-"+F)||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR"),t=n.filter(([l])=>!["year","chassis","entryDate","notes","manufacturerCode","compatibility","description","address","taxId","discount","freight"].includes(l)||F==="orders"&&l==="description"),r=new URLSearchParams(location.hash.split("?")[1]||"").get("f"),i=z(F).filter(l=>{if(r==="Ativos em operação")return l.status==="ativo";if(r==="Em manutenção")return l.status==="em_manutencao";if(r==="OS em aberto")return Fe(l.status);if(r==="Preventivas devidas")return rr(l).status==="Devido";if(r==="Peças abaixo do mínimo")return z("lots").filter(d=>d.partId===l.id).reduce((d,f)=>d+f.balance,0)<l.minimum;if(["Pedidos no período","Pagamentos no período","Custo de OS concluídas"].includes(r||"")){const d=r==="Custo de OS concluídas"?l.completedDate:l.date;return d>=(sessionStorage.start||ve().slice(0,7)+"-01")&&d<=(sessionStorage.end||ve())}return!0}).filter(l=>!l.deleted).filter(l=>[l.id,...n.map(d=>Oi(l,d))].join(" ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR").includes(e)).sort((l,d)=>String(l[Vi]??l.date??l.id).localeCompare(String(d[Vi]??d.date??d.id),"pt-BR",{numeric:!0})*(da?-1:1));ot=Math.min(ot,Math.max(0,Math.floor((i.length-1)/25)*25));const a={lots:["Reservado","Livre"],purchases:["Pedido","Recebido / pedido","Total líquido"],orders:["Situação","Peças de estoque","Peças da oficina"],plans:["Próxima data","Próximo km","Situação"],warranties:["Situação"]},c=i.slice(ot,ot+25).map(l=>{const d=t.map(p=>Oi(l,p)),f=[];if(F==="orders"&&d.unshift(D(ge("orders",l.id))),F==="assets"&&d.length){const p="#/frota/"+encodeURIComponent(l.id);d[0]='<a class="asset-open-link" href="'+D(p)+'" aria-label="Abrir histórico do ativo '+D(l.plate)+'">'+d[0]+"</a>",f.push(ue("detail",l.id,"Ver histórico"))}if(F==="purchases"&&(J==="admin"&&f.push(ue("deletePurchase",l.id,"Excluir erro"),ue("cancelPurchase",l.id,"Cancelar")),d.push(D((l.orderRef||l.id).slice(0,8)),l.received+" / "+l.qty,K(Vn(l))),nt(F)&&l.received<l.qty&&f.push(ue("receive",l.id,"Receber"))),F==="orders"&&(J==="admin"&&f.push(ue("deleteOrder",l.id,"Excluir erro"),ue("cancelOrder",l.id,"Cancelar")),["admin","gerente"].includes(J)&&Fe(l.status)&&!l.editPending&&!z("payables").some(p=>p.orderId===l.id&&p.paid)&&!z("payments").some(p=>p.orderId===l.id)&&f.push(ue("editOS",l.id,"Editar OS")),d.push(D(st(l.status)),K(l.materials),K(l.directCost||0)),["admin","gerente","mecanico"].includes(J)&&Fe(l.status)&&!l.editPending&&f.push(ue("external",l.id,"Peça da oficina"),ue("close",l.id,"Concluir")),nt("orders")&&Fe(l.status)&&l.status!=="em_execucao"&&f.push(ue("start",l.id,"Iniciar"))),F==="plans"){const p=rr(l);d.push(Pe(p.end),p.target<0?"—":String(p.target),p.status)}return F==="lots"&&d.push(String(l.reserved||0),String(l.balance-(l.reserved||0))),F==="warranties"&&d.push(Mi(l.endDate)),["purchases","orders","lots"].includes(F)&&f.push(ue("inspect",l.id,"Detalhes")),["assets","parts","suppliers"].includes(F)&&nt(F)&&f.push(ue("edit",l.id,"Editar")),F==="lots"&&J==="admin"&&f.push(ue("adjust",l.id,"Ajustar")),F==="lots"&&l.balance>(l.reserved||0)&&["admin","gerente","comprador"].includes(J)&&f.push(ue("reserve",l.id,"Reservar")),F==="payments"&&nt("payments")&&l.amount>(l.refunded||0)&&f.push(ue("refund",l.id,"Reembolsar")),F==="warranties"&&nt("warranties")&&f.push(ue("claim",l.id,"Reclamar")),F==="lots"&&l.balance>(l.reserved||0)&&["admin","gerente","mecanico"].includes(J)&&f.push(ue("consume",l.id,"Aplicar em OS")),[...d,f.join(" ")]});return te([...F==="orders"?["Número da OS"]:[],...t.map(l=>l[1]),...a[F]||[],"Ações"],c,F==="assets"?i.slice(ot,ot+25).map(l=>' data-act="detail" data-id="'+D(l.id)+'" tabindex="0" role="link" aria-label="Abrir histórico do ativo '+D(l.plate)+'"'):[])+'<div class="pager"><button id="prev" '+(ot?"":"disabled")+">Anterior</button><small>"+(i.length?ot+1:0)+"–"+Math.min(i.length,ot+25)+" de "+i.length+'</small><button id="next" '+(ot+25>=i.length?"disabled":"")+">Próxima</button></div>"}function Mi(n){if(!n)return"Não informada";const e=z("settings")[0]||{nearDays:30,midDays:15,urgentDays:7},t=(Date.parse(n)-Date.parse(ve()))/864e5;return t<0?"Vencida":t<=e.nearDays?"A vencer · "+t+" dias"+(t<=e.urgentDays?" · urgente":t<=e.midDays?" · atenção":""):"Vigente"}function fc(n,e,t){const r=URL.createObjectURL(new Blob([e],{type:t})),s=document.createElement("a");s.href=r,s.download=n,s.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function $u(n){const e=[...document.querySelectorAll("main section")].map(r=>{var s;return{titulo:(s=r.querySelector("h2"))==null?void 0:s.textContent,linhas:[...r.querySelectorAll("tr")].map(i=>[...i.cells].map(a=>a.textContent||""))}});e.unshift({titulo:"Indicadores",linhas:[["Período",sessionStorage.start||ve().slice(0,7)+"-01",sessionStorage.end||ve()],...[...document.querySelectorAll(".card")].map(r=>{var s,i;return[((s=r.firstChild)==null?void 0:s.textContent)||"",((i=r.querySelector("strong"))==null?void 0:i.textContent)||""]})]});const t=r=>'"'+(/^[=+@-]/.test(r)?"'":"")+r.replace(/[\r\n\t]+/g," ").replaceAll('"','""')+'"';fc("relatorio-"+ve()+(n?".csv":".json"),n?"\uFEFF"+e.map(r=>[r.titulo,...r.linhas.map(s=>s.map(t).join(";"))].join(`\r
`)).join(`\r
\r
`):JSON.stringify(e,null,2),n?"text/csv":"application/json")}function $f(){const n=j("main");if(Kt){n.innerHTML=$w(),j("#assetPdf").onclick=()=>jw();return}const e=new Date;e.setDate(e.getDate()+7);const t=z("payables").filter(c=>!c.paid&&c.dueDate<=e.toISOString().slice(0,10)),s=(t.length?'<p class="notice" role="status">'+t.length+" conta(s) vencida(s) ou com vencimento nos próximos 7 dias. Consulte Pagamentos.</p>":"")+'<span class="eyebrow">Central de operações</span><div class="toolbar"><h1>'+ws[F]+"</h1>"+(dt[F]&&nt(F)?'<button id="add">+ Novo registro</button>':"")+"</div>";if(["dashboard","reports"].includes(F)){n.innerHTML=s+(F==="dashboard"?'<div class="install-area"><button id="installApp" type="button">Instalar aplicativo</button></div>':"")+Bw()+(F==="reports"?'<div class="actions"><button id="csv">Exportar CSV</button><button id="json">Exportar JSON</button></div>':""),F==="dashboard"&&(j("#installApp").onclick=()=>{Vw().catch(()=>alert("Não foi possível abrir a instalação. Use o menu do navegador para instalar o aplicativo."))}),document.querySelectorAll("[data-filter]").forEach(c=>c.onchange=()=>{sessionStorage.setItem("report-"+c.dataset.filter,c.value),$f()}),j("#preset").onchange=c=>{const l=c.target.value;if(!l)return;let d=ve(),f=d.slice(0,7)+"-01";if(l==="day"&&(f=d),l==="previousDay"){const m=new Date(d+"T12:00:00Z");m.setUTCDate(m.getUTCDate()-1),f=d=m.toISOString().slice(0,10)}if(l==="week"||l==="previousWeek"){const m=new Date(d+"T12:00:00Z");m.setUTCDate(m.getUTCDate()-(m.getUTCDay()+6)%7-(l==="previousWeek"?7:0)),f=m.toISOString().slice(0,10),m.setUTCDate(m.getUTCDate()+6),d=m.toISOString().slice(0,10)}if(l==="previousYear"){const m=Number(d.slice(0,4))-1;f=m+"-01-01",d=m+"-12-31"}const p=new Date(f+"T12:00:00Z");if(l==="previous"&&(p.setUTCDate(0),d=p.toISOString().slice(0,10),f=d.slice(0,7)+"-01"),l==="90"){const m=new Date(d+"T12:00:00Z");m.setUTCDate(m.getUTCDate()-89),f=m.toISOString().slice(0,10)}l==="year"&&(f=d.slice(0,4)+"-01-01"),sessionStorage.start=f,sessionStorage.end=d,Xe()},j("#period").onclick=()=>{const c=j("#start").value,l=j("#end").value;c&&l&&c<=l?(sessionStorage.start=c,sessionStorage.end=l,Xe()):alert("Informe um intervalo válido.")},F==="reports"&&(j("#csv").onclick=()=>$u(!0),j("#json").onclick=()=>$u(!1));return}if(F==="payments"){const c=z("payables").filter(m=>!m.paid).sort((m,w)=>m.dueDate.localeCompare(w.dueDate)),l=z("payables").filter(m=>m.paid).sort((m,w)=>m.dueDate.localeCompare(w.dueDate)),d=["OS","Fornecedor","Responsável/Oficina","Valor","Condição","Forma de pg","Vencimento","Ação"],f=(m,w)=>[D(Fw(m)),D(m.supplierName||"—"),D(m.responsible||"—"),K(m.amount),D(jf(m)),D(m.paymentMethod==="nao_informado"?"Não informada":st(m.paymentMethod||"Não informada")),Pe(m.dueDate),w?ue("billDetail",m.id,"Ver relatório"):["admin","financeiro"].includes(J)?ue("payBill",m.id,"Marcar pago"):ue("billDetail",m.id,"Ver relatório")],p=m=>` data-act="billDetail" data-id="${D(m.id)}" tabindex="0" role="button" aria-label="Abrir relatório detalhado da cobrança de ${D(m.supplierName||"fornecedor")}"`;n.innerHTML=s+re("Cobranças em aberto",'<div class="bill-table">'+te(d,c.map(m=>f(m,!1)),c.map(p))+"</div>")+re("Contas pagas",'<div class="bill-table">'+te(d,l.map(m=>f(m,!0)),l.map(p))+"</div>")+re("Pagamentos avulsos",te(["Data","Valor","Referência"],z("payments").map(m=>[Pe(m.date),K(m.amount),D(m.note)]))),nt("payments")&&(j("#add").onclick=()=>ai("payments"));return}if(F==="deletionLogs"&&J==="admin"){n.innerHTML=s+re("Histórico de exclusões e cancelamentos",te(["Ação","Tipo","Registro","Responsável","Data","Motivo","Valor pago"],z("deletionLogs").map(c=>[D(c.action||"excluir"),D(c.kind||"orders"),D(c.targetId||c.orderId),D(c.name||c.actor),D(c.eventDate||"—"),D(c.reason),K(c.amountPaid||0)])))+re("Estorno",te(["Registro","Fornecedor ou oficina","Valor","Situação","Ação"],z("refundRequests").map(c=>[D(c.targetId),D(c.supplier),K(c.amountPaid),D(c.status),c.status==="pendente"?ue("settleRefund",c.id,"Confirmar devolução"):""])))+re("Reset geral",'<p>Apaga frota, ordens, compras, estoque, pagamentos e demais registros operacionais. Usuários, permissões e este log permanecem. Configure a senha de exclusão geral em Configurações.</p><button data-act="resetAll" type="button">Resetar registros operacionais</button>');return}if(F==="members"){n.innerHTML=s+re("Usuários","<p>Altere a função e o acesso de cada usuário. As permissões seguem a função selecionada.</p>"+te(["E-mail","Função","Acesso","Ação"],z("members").map(c=>[D(c.email||"—"),D(st(c.role)),c.active?"Ativo":"Desativado",ue("editMember",c.id,"Editar permissões")])));return}if(F==="settings"){n.innerHTML=s+'<div class="actions"><button data-act="logout" type="button">Sair da conta</button></div>'+re("Acesso da equipe","<p>Empresa <b>"+D(si)+"</b> · Perfil <b>"+D(J)+"</b></p><p>Depois do primeiro administrador, a equipe recebe acesso por convite de e-mail. O app cria o vínculo automaticamente após a pessoa confirmar o e-mail.</p>")+(J==="admin"?re("Senha de exclusão geral",'<p>Defina uma senha própria para o reset geral. Cada criação ou troca fica registrada no Log de exclusão.</p><button data-act="resetPassword" type="button">Criar ou alterar senha</button>')+re("Cópia de segurança",'<p>Exporta os registros operacionais da empresa. Guarde o arquivo em local protegido.</p><button id="backup">Exportar dados JSON</button><p id="backupStatus" role="status"></p>'):""),J==="admin"&&(n.insertAdjacentHTML("beforeend",re("Acesso por e-mail",'<p>Convide pelo e-mail. A pessoa precisa confirmar esse endereço antes do primeiro acesso.</p><button id="invitePerson">Autorizar e-mail</button>'+te(["E-mail","Perfil","Situação","Ação"],z("invites").map(c=>[D(c.email),D(st(c.role)),c.active?"Ativo":"Revogado",ue("toggleInvite",c.id,c.active?"Revogar":"Reativar")])))),j("#invitePerson").onclick=()=>Be("Autorizar acesso por e-mail",dt.invites,c=>hc("invites",{email:c.email.toLowerCase(),role:c.role,active:!0})),document.querySelector("#alerts")||n.insertAdjacentHTML("beforeend",re("Janelas de alerta",'<p>Antecedência em dias para vencimentos de garantia.</p><button id="alerts">Configurar prazos</button>')),j("#alerts").onclick=()=>Be("Faixas de vencimento",[["nearDays","Aviso inicial","positive"],["midDays","Atenção","positive"],["urgentDays","Urgente","positive"]],c=>Dw(c.nearDays,c.midDays,c.urgentDays),z("settings")[0]||{nearDays:30,midDays:15,urgentDays:7})),J==="admin"&&(j("#backup").onclick=async()=>{try{j("#backupStatus").textContent="Lendo registros…";const c=Object.fromEntries(await Promise.all(Ff.map(async l=>[l,await he(l)])));fc("patio-"+si+"-"+ve()+".json",JSON.stringify({version:1,project:Zt.VITE_FIREBASE_PROJECT_ID,org:si,exportedAt:new Date().toISOString(),data:c}),"application/json"),j("#backupStatus").textContent="Cópia exportada."}catch(c){j("#backupStatus").textContent=Le(c)}});return}if(n.innerHTML=s+(F==="purchases"&&nt("parts")?'<button id="newPart">Cadastrar peça</button>':"")+(location.hash.includes("&f=")?"<p>Filtro do painel · "+D(new URLSearchParams(location.hash.split("?")[1]).get("f"))+' <a href="#/'+Qn[F]+'?q=">Limpar</a></p>':"")+'<section class="panel"><div class="filters"><label>Pesquisar<input id="search" type="search" value="'+D(sessionStorage.getItem("q-"+F)||"")+'" placeholder="Buscar nos registros"></label><label>Ordenar por<select id="sort">'+(dt[F]||[["date","Entrada"],["balance","Saldo"]]).map(c=>'<option value="'+c[0]+'">'+c[1]+"</option>").join("")+'</select></label><button class="link" id="direction">Inverter ordem</button></div><div id="grid"></div></section>'+(F==="lots"?zw():"")+(F==="warranties"&&Ot("purchases")?re("Garantias de compra",te(["Peça","Marca","Nota fiscal","Término","Situação"],z("purchases").filter(c=>c.received>0).map(c=>[D(ge("parts",c.partId)),D(c.brand),D(c.invoice),Pe(c.warranty),Mi(c.warranty)+(c.warranty&&nt("warranties")?" "+ue("claimPurchase",c.id,"Reclamar"):"")]))):""),F==="assets"&&J==="admin"){const c=document.createElement("button");c.textContent="Importar CSV",c.onclick=Ww,j(".toolbar").append(c)}F==="lots"&&(n.insertAdjacentHTML("beforeend",re("Reservas por OS",te(["OS","Lote","Reservado","Restante","Ações"],z("reservations").filter(c=>c.remaining>0).map(c=>[D(ge("orders",c.orderId)),D(c.lotId),c.qty,c.remaining,(["admin","comprador","gerente"].includes(J)?ue("release",c.id,"Liberar"):"")+(["admin","gerente","mecanico"].includes(J)?ue("applyReserved",c.id,"Aplicar reserva"):"")])))),Ot("inventoryControls")&&n.insertAdjacentHTML("beforeend",re("Histórico de ajustes e reservas",te(["Data","Operação","Lote","Quantidade","Motivo"],z("inventoryControls").map(c=>[Pe(c.date),D(st(c.kind)),D(c.lotId),c.qty,D(c.reason)]))))),F==="warranties"&&Ot("warrantyClaims")&&n.insertAdjacentHTML("beforeend",re("Reclamações",te(["Data","Origem","Motivo","Situação","Resultado","Ação"],z("warrantyClaims").map(c=>[Pe(c.date),D(c.warrantyId),D(c.reason),D(c.status),D(c.resolution),c.status==="aberta"&&nt("orders")?ue("closeClaim",c.id,"Encerrar"):""])))),F==="payments"&&n.insertAdjacentHTML("beforeend",re("Reembolsos efetivados",te(["Data","Pagamento","Valor","Motivo"],z("refunds").map(c=>[Pe(c.date),D(c.paymentId),K(c.amount),D(c.reason)])))),F==="purchases"&&nt("parts")&&(j("#newPart").onclick=()=>ai("parts")),nt(F)&&dt[F]&&(j("#add").onclick=()=>ai(F));const i=j("#sort");F==="lots"&&(i.value="date"),Vi=i.value;const a=()=>{j("#grid").innerHTML=Hw(),j("#prev").onclick=()=>{ot-=25,a()},j("#next").onclick=()=>{ot+=25,a()}};j("#search").oninput=c=>{sessionStorage.setItem("q-"+F,c.target.value),ot=0,a()},i.onchange=()=>{Vi=i.value,a()},j("#direction").onclick=()=>{da=!da,a()},a()}document.addEventListener("click",n=>{const e=n.target.closest("[data-act]");if((e==null?void 0:e.dataset.act)==="logout"){Sf();return}e&&Bf(e.dataset.act,e.dataset.id)});document.addEventListener("keydown",n=>{if(n.key!=="Enter"&&n.key!==" "||n.target.closest("button, a"))return;const e=n.target.closest('tr[data-act="detail"], tr[data-act="billDetail"]');e&&(n.preventDefault(),Bf(e.dataset.act,e.dataset.id))});window.addEventListener("hashchange",()=>{var n;(n=document.querySelector("aside"))==null||n.classList.remove("open"),document.body.classList.remove("drawer-open"),ot=0,Xe()});let Jn=null;document.addEventListener("touchstart",n=>{if(innerWidth<=760&&n.touches.length===1){const e=n.touches[0];e.clientX<=22||document.body.classList.contains("drawer-open")?Jn={x:e.clientX,y:e.clientY}:Jn=null}},{passive:!0});document.addEventListener("touchend",n=>{var s,i;if(!Jn||!n.changedTouches.length)return;const e=n.changedTouches[0],t=e.clientX-Jn.x,r=Math.abs(e.clientY-Jn.y);Jn=null,!(r>70)&&(t>65&&e.clientX>75?((s=document.querySelector("aside"))==null||s.classList.add("open"),document.body.classList.add("drawer-open")):t<-65&&((i=document.querySelector("aside"))==null||i.classList.remove("open"),document.body.classList.remove("drawer-open")))},{passive:!0});ZE(Lf);function Ww(){const n=document.createElement("dialog");document.body.append(n),n.innerHTML='<h2>Importar frota</h2><p>Use até 50 linhas por arquivo, separadas por ponto e vírgula. Deixe km vazio quando inaplicável.</p><button class="link" id="model">Baixar modelo CSV</button><label>Arquivo CSV<input type="file" accept=".csv,text/csv"></label><div id="preview" role="status"></div><div class="actions"><button disabled id="apply">Importar ativos</button><button class="link" id="cancel">Fechar</button></div>',n.onclose=()=>n.remove(),n.showModal();let e=[];const t=n.querySelector("#apply");j("#model").onclick=()=>fc("modelo-frota.csv",Vf+`
ABC1D23;caminhao;Modelo exemplo;01;100000;`+ve()+";ativo","text/csv");const r=n.querySelector("input");r.onchange=async()=>{t.disabled=!0;try{if(e=vw(await r.files[0].text()),e.some(s=>ae("assets",s.plate)))throw Error("Arquivo contém placa já cadastrada.");j("#preview").innerHTML=te(["Placa","Modelo","Tipo"],e.map(s=>[D(s.plate),D(s.model),D(s.type)])),t.disabled=!1}catch(s){j("#preview").textContent=Le(s)}},j("#cancel").onclick=()=>n.close(),t.onclick=async()=>{t.disabled=!0;try{await rw(e),n.close(),await Xe()}catch(s){j("#preview").textContent=Le(s),t.disabled=!1}}}function Gw(){const n=document.createElement("dialog");document.body.append(n);const e=dt.purchases.filter(([C])=>["supplierId","invoice","date"].includes(C)),t=[["responsible","Responsável pela compra","text"],["paymentMethod","Forma de pagamento","select","pix|dinheiro|transferencia|boleto|cartao"],["installments","Parcelas (1 para à vista, até 12)","positive"],["dueDate","Vencimento / primeira parcela","date"]],r=[...dt.purchases.filter(([C])=>!e.some(b=>b[0]===C)),["discount","Desconto da linha (R$)","money"],["freight","Frete da linha (R$)","money"]];n.innerHTML='<h2>Novo pedido de compra</h2><form><div class="fields">'+e.map(C=>oi(C)).join("")+t.map(C=>oi(C,C[0]==="installments"?1:C[0]==="responsible"?En:void 0)).join("")+'</div><div id="lines"></div><button class="link" type="button" id="another">+ Adicionar item</button><p id="total"></p><p class="error" role="alert"></p><div class="actions"><button>Registrar pedido</button><button class="link" type="button" id="back">Voltar</button></div></form>';const s=n.querySelector("[name=supplierId]");s.add(new Option("Cadastrar novo fornecedor…","__novo"));const i=document.createElement("input");i.placeholder="Nome do novo fornecedor",i.setAttribute("aria-label",i.placeholder),i.maxLength=250,i.hidden=!0,s.after(i),s.onchange=()=>{i.hidden=s.value!=="__novo",i.required=!i.hidden};const a=n.querySelector("form"),c=n.querySelector("#lines");let l=!1,d=!1;const f=(C,b)=>Object.fromEntries(b.map(([N,,M])=>{const O=C.querySelector("[name="+N+"]").value.trim();return[N,["money","optionalMoney"].includes(M)?Math.round(Number(O)*100):M==="positive"?Number(O):O]})),p=()=>[...c.children].map(C=>f(C,r)),m=()=>{j("#total").textContent="Total do pedido · "+K(p().reduce((C,b)=>C+Vn(b),0))};function w(){if(c.children.length>=25)return;const C=document.createElement("fieldset");C.innerHTML='<legend>Item do pedido</legend><div class="fields">'+r.map(b=>oi(b)).join("")+'</div><button type="button" class="link">Remover item</button>',C.querySelector("button").onclick=()=>{c.children.length>1&&(l=!0,C.remove(),m())},c.append(C),m()}w(),n.showModal(),j("#another").onclick=()=>{l=!0,w()},a.oninput=()=>{l=!0,m()};const R=()=>{!d&&(!l||confirm("Descartar pedido em edição?"))&&n.close()};j("#back").onclick=R,n.oncancel=C=>{C.preventDefault(),R()},n.onclose=()=>n.remove(),a.onsubmit=async C=>{if(C.preventDefault(),d)return;d=!0;const b=a.querySelector("button:not([type])");b.disabled=!0;try{const N=f(a,e),M=p();if(M.some(Y=>Number(Y.discount)>Number(Y.qty)*Number(Y.unitCost)))throw Error("O desconto supera o valor dos itens da linha.");const O=i.value.trim(),B=s.value==="__novo"&&z("suppliers").find(Y=>Y.name.toLowerCase()===O.toLowerCase());B&&(N.supplierId=B.id);const fe=f(a,t);if(Number(fe.installments)>12)throw Error("Informe até 12 parcelas.");await sw(M.map(Y=>({...N,...Y,supplierName:N.supplierId==="__novo"?O:ge("suppliers",String(N.supplierId))})),N.supplierId==="__novo"?O:void 0,fe),n.close(),await Xe()}catch(N){n.querySelector(".error").textContent=Le(N)}finally{d=!1,b.disabled=!1}}}function Kw(n){const e=z("payments").filter(t=>t.orderId===n.id).reduce((t,r)=>t+r.amount-(r.refunded||0),0);return e<=0?"Sem pagamento registrado":e>=n.labor+n.materials+(n.directCost||0)?"Pago":"Pago parcialmente"}function zu(n){const e=ae(F,n),t=document.createElement("dialog");document.body.append(t),t.onclose=()=>t.remove();let r="";if(F==="orders")r=te(["Campo","Registro"],[...dt.orders.map(s=>[D(s[1]),s[0]==="executorName"?D(e.executorName||e.executor):Oi(e,s)]),["Km de saída",D(e.exitKm>=0?e.exitKm:"—")],...J==="mecanico"?[]:[["Pagamento",Kw(e)]]])+re("Peças do estoque",te(["Data","Peça / lote","Fornecedor","Preço unitário","Quantidade","Devolvidas"],z("movements").filter(s=>s.orderId===n&&s.kind==="consumo").map(s=>{var a;const i=ae("lots",s.lotId);return[Pe(s.date),D(ge("parts",i==null?void 0:i.partId)+" · "+s.lotId),D(((a=ae("purchases",s.purchaseId))==null?void 0:a.supplierName)||"—"),K((i==null?void 0:i.unitCost)||0),s.qty,s.reversed||0]})))+re("Materiais da oficina",te(["Peça","Marca","Fornecedor","Quantidade","Preço unitário","Total"],z("externalItems").filter(s=>s.orderId===n).map(s=>[D(s.name),D(s.brand),D(s.supplierName||(e.mode==="externa"?e.executorName||e.location:"—")),s.qty,K(s.unitCost),K(s.qty*s.unitCost)])))+"<p>Custo da OS · <b>"+K(e.materials+e.labor+(e.directCost||0))+"</b></p>";else if(F==="purchases"){const s=z("purchases").filter(i=>e.orderRef?i.orderRef===e.orderRef:i.id===n);r="<p>"+D(e.supplierName||ge("suppliers",e.supplierId))+" · "+Pe(e.date)+" · NF "+D(e.invoice||"—")+"</p>"+te(["Peça","Marca","Pedida","Recebida","Desconto","Frete","Total"],s.map(i=>[D(ge("parts",i.partId)),D(i.brand),i.qty,i.received,K(i.discount||0),K(i.freight||0),K(Vn(i))]))+"<p>Total líquido · <b>"+K(s.reduce((i,a)=>i+Vn(a),0))+"</b></p>"+re("Entregas",te(["Data","Lote","Recebido"],z("lots").filter(i=>s.some(a=>a.id===i.purchaseId)).map(i=>[Pe(i.date),D(i.id),i.received])))+re("Pagamentos vinculados",te(["Data","Valor"],z("payments").filter(i=>s.some(a=>a.id===i.purchaseId)).map(i=>[Pe(i.date),K(i.amount)])))}else{const s=ae("purchases",e.purchaseId);r="<p>"+D(ge("parts",e.partId))+" · "+D(e.id)+"</p>"+te(["Origem","Valor"],[["Compra",D(e.purchaseId)],["Fornecedor",D((s==null?void 0:s.supplierName)||ge("suppliers",s==null?void 0:s.supplierId)||"Restrito")],["Marca",D((s==null?void 0:s.brand)||"—")],["Garantia do lote",Pe(s==null?void 0:s.warranty)],["Custo unitário",K(e.unitCost)],["Saldo",e.balance]])}t.innerHTML="<h2>"+D(ge(F,n))+"</h2>"+r+"<button>Fechar</button>",t.querySelector("button").onclick=()=>t.close(),t.showModal()}function Qw(){const n=document.createElement("dialog");document.body.append(n),n.onclose=()=>n.remove(),n.innerHTML='<h2>Busca geral</h2><label>Placa, frota, chassi, peça, fornecedor, OS ou nota fiscal<input id="globalTerm" type="search" minlength="2" required></label><div class="actions"><button id="goSearch">Buscar</button><button class="link" id="endSearch">Fechar</button></div><div id="matches" role="status"></div>',n.showModal(),j("#endSearch").onclick=()=>n.close();const e=async()=>{const t=j("#globalTerm").value.trim();if(t.length<2)return;const r=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();j("#matches").textContent="Buscando…";try{const s=await Promise.all(["assets","parts","suppliers","orders","purchases"].filter(Ot).map(async i=>(await he(i)).filter(c=>r([c.id,...Object.entries(c).filter(([l])=>!["createdBy","updatedBy"].includes(l)).map(([,l])=>typeof l=="string"?l:"")].join(" ")).includes(r(t))).slice(0,25).map(c=>'<p><a href="#/'+Qn[i]+(i==="assets"?"/"+encodeURIComponent(c.id):"?q="+encodeURIComponent(c.id))+'">'+ws[i]+" · "+D(c.plate||c.name||c.invoice||c.description||c.id)+"</a></p>").join("")));if(!n.open)return;j("#matches").innerHTML=s.join("")||"<p>Nenhum registro encontrado.</p>",n.querySelectorAll("a").forEach(i=>i.onclick=()=>n.close())}catch(s){n.open&&(j("#matches").textContent=Le(s))}};j("#goSearch").onclick=e,j("#globalTerm").onkeydown=t=>{t.key==="Enter"&&e()}}let Hu=ve();setInterval(()=>{const n=ve();Gt&&n!==Hu&&!document.querySelector("dialog[open]")&&(Hu=n,Xe())},6e4);
