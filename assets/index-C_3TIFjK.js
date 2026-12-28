(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const yp=()=>{};var fl={};/**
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
 */const Hu=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},vp=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],a=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],a=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},Wu={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],a=s+1<n.length,c=a?n[s+1]:0,l=s+2<n.length,h=l?n[s+2]:0,f=i>>2,_=(i&3)<<4|c>>4;let m=(c&15)<<2|h>>6,w=h&63;l||(w=64,a||(m=64)),r.push(t[f],t[_],t[m],t[w])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Hu(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):vp(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const h=s<n.length?t[n.charAt(s)]:64;++s;const _=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||h==null||_==null)throw new Ep;const m=i<<2|c>>4;if(r.push(m),h!==64){const w=c<<4&240|h>>2;if(r.push(w),_!==64){const C=h<<6&192|_;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class Ep extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Ip=function(n){const e=Hu(n);return Wu.encodeByteArray(e,!0)},ci=function(n){return Ip(n).replace(/\./g,"")},Gu=function(n){try{return Wu.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function wp(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Tp=()=>wp().__FIREBASE_DEFAULTS__,Ap=()=>{if(typeof process>"u"||typeof fl>"u")return;const n=fl.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},bp=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Gu(n[1]);return e&&JSON.parse(e)},Mi=()=>{try{return yp()||Tp()||Ap()||bp()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Ku=n=>{var e,t;return(t=(e=Mi())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Sp=n=>{const e=Ku(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Qu=()=>{var n;return(n=Mi())===null||n===void 0?void 0:n.config},Ju=n=>{var e;return(e=Mi())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class Rp{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function hr(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Yu(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function Cp(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[ci(JSON.stringify(t)),ci(JSON.stringify(a)),""].join(".")}const zr={};function Pp(){const n={prod:[],emulator:[]};for(const e of Object.keys(zr))zr[e]?n.emulator.push(e):n.prod.push(e);return n}function Dp(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let pl=!1;function Xu(n,e){if(typeof window>"u"||typeof document>"u"||!hr(window.location.host)||zr[n]===e||zr[n]||pl)return;zr[n]=e;function t(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=Pp().prod.length>0;function a(){const m=document.getElementById(r);m&&m.remove()}function c(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function l(m,w){m.setAttribute("width","24"),m.setAttribute("id",w),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function h(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{pl=!0,a()},m}function f(m,w){m.setAttribute("id",w),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function _(){const m=Dp(r),w=t("text"),C=document.getElementById(w)||document.createElement("span"),S=t("learnmore"),R=document.getElementById(S)||document.createElement("a"),M=t("preprendIcon"),F=document.getElementById(M)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const j=m.element;c(j),f(R,S);const ie=h();l(F,M),j.append(F,C,R,ie),document.body.appendChild(j)}i?(C.innerText="Preview backend disconnected.",F.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(F.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,C.innerText="Preview backend running in this workspace."),C.setAttribute("id",w)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",_):_()}/**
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
 */function Je(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function kp(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Je())}function Vp(){var n;const e=(n=Mi())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Np(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Op(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Mp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Lp(){const n=Je();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function xp(){return!Vp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Fp(){try{return typeof indexedDB=="object"}catch{return!1}}function Up(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const qp="FirebaseError";class Ft extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=qp,Object.setPrototypeOf(this,Ft.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,as.prototype.create)}}class as{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?jp(i,r):"Error",c=`${this.serviceName}: ${a} (${s}).`;return new Ft(s,c,r)}}function jp(n,e){return n.replace(Bp,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const Bp=/\{\$([^}]+)}/g;function $p(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Cn(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],a=e[s];if(ml(i)&&ml(a)){if(!Cn(i,a))return!1}else if(i!==a)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function ml(n){return n!==null&&typeof n=="object"}/**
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
 */function cs(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function xr(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Fr(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function zp(n,e){const t=new Hp(n,e);return t.subscribe.bind(t)}class Hp{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Wp(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=Co),s.error===void 0&&(s.error=Co),s.complete===void 0&&(s.complete=Co);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Wp(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Co(){}/**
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
 */function me(n){return n&&n._delegate?n._delegate:n}class Pn{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const An="[DEFAULT]";/**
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
 */class Gp{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Rp;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Qp(e))try{this.getOrInitializeService({instanceIdentifier:An})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=An){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=An){return this.instances.has(e)}getOptions(e=An){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,a]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&a.resolve(s)}return s}onInit(e,t){var r;const s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const a=this.instances.get(s);return a&&e(a,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Kp(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=An){return this.component?this.component.multipleInstances?e:An:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Kp(n){return n===An?void 0:n}function Qp(n){return n.instantiationMode==="EAGER"}/**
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
 */class Jp{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Gp(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var J;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(J||(J={}));const Yp={debug:J.DEBUG,verbose:J.VERBOSE,info:J.INFO,warn:J.WARN,error:J.ERROR,silent:J.SILENT},Xp=J.INFO,Zp={[J.DEBUG]:"log",[J.VERBOSE]:"log",[J.INFO]:"info",[J.WARN]:"warn",[J.ERROR]:"error"},em=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=Zp[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ha{constructor(e){this.name=e,this._logLevel=Xp,this._logHandler=em,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in J))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Yp[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,J.DEBUG,...e),this._logHandler(this,J.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,J.VERBOSE,...e),this._logHandler(this,J.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,J.INFO,...e),this._logHandler(this,J.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,J.WARN,...e),this._logHandler(this,J.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,J.ERROR,...e),this._logHandler(this,J.ERROR,...e)}}const tm=(n,e)=>e.some(t=>n instanceof t);let gl,_l;function nm(){return gl||(gl=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function rm(){return _l||(_l=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Zu=new WeakMap,Uo=new WeakMap,eh=new WeakMap,Po=new WeakMap,da=new WeakMap;function sm(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",a)},i=()=>{t(en(n.result)),s()},a=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Zu.set(t,n)}).catch(()=>{}),da.set(e,n),e}function im(n){if(Uo.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",a),n.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",a),n.addEventListener("abort",a)});Uo.set(n,e)}let qo={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Uo.get(n);if(e==="objectStoreNames")return n.objectStoreNames||eh.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return en(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function om(n){qo=n(qo)}function am(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(Do(this),e,...t);return eh.set(r,e.sort?e.sort():[e]),en(r)}:rm().includes(n)?function(...e){return n.apply(Do(this),e),en(Zu.get(this))}:function(...e){return en(n.apply(Do(this),e))}}function cm(n){return typeof n=="function"?am(n):(n instanceof IDBTransaction&&im(n),tm(n,nm())?new Proxy(n,qo):n)}function en(n){if(n instanceof IDBRequest)return sm(n);if(Po.has(n))return Po.get(n);const e=cm(n);return e!==n&&(Po.set(n,e),da.set(e,n)),e}const Do=n=>da.get(n);function lm(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const a=indexedDB.open(n,e),c=en(a);return r&&a.addEventListener("upgradeneeded",l=>{r(en(a.result),l.oldVersion,l.newVersion,en(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",h=>s(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}const um=["get","getKey","getAll","getAllKeys","count"],hm=["put","add","delete","clear"],ko=new Map;function yl(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(ko.get(e))return ko.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=hm.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||um.includes(t)))return;const i=async function(a,...c){const l=this.transaction(a,s?"readwrite":"readonly");let h=l.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),s&&l.done]))[0]};return ko.set(e,i),i}om(n=>({...n,get:(e,t,r)=>yl(e,t)||n.get(e,t,r),has:(e,t)=>!!yl(e,t)||n.has(e,t)}));/**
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
 */class dm{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(fm(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function fm(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const jo="@firebase/app",vl="0.13.2";/**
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
 */const Ot=new ha("@firebase/app"),pm="@firebase/app-compat",mm="@firebase/analytics-compat",gm="@firebase/analytics",_m="@firebase/app-check-compat",ym="@firebase/app-check",vm="@firebase/auth",Em="@firebase/auth-compat",Im="@firebase/database",wm="@firebase/data-connect",Tm="@firebase/database-compat",Am="@firebase/functions",bm="@firebase/functions-compat",Sm="@firebase/installations",Rm="@firebase/installations-compat",Cm="@firebase/messaging",Pm="@firebase/messaging-compat",Dm="@firebase/performance",km="@firebase/performance-compat",Vm="@firebase/remote-config",Nm="@firebase/remote-config-compat",Om="@firebase/storage",Mm="@firebase/storage-compat",Lm="@firebase/firestore",xm="@firebase/ai",Fm="@firebase/firestore-compat",Um="firebase",qm="11.10.0";/**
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
 */const Bo="[DEFAULT]",jm={[jo]:"fire-core",[pm]:"fire-core-compat",[gm]:"fire-analytics",[mm]:"fire-analytics-compat",[ym]:"fire-app-check",[_m]:"fire-app-check-compat",[vm]:"fire-auth",[Em]:"fire-auth-compat",[Im]:"fire-rtdb",[wm]:"fire-data-connect",[Tm]:"fire-rtdb-compat",[Am]:"fire-fn",[bm]:"fire-fn-compat",[Sm]:"fire-iid",[Rm]:"fire-iid-compat",[Cm]:"fire-fcm",[Pm]:"fire-fcm-compat",[Dm]:"fire-perf",[km]:"fire-perf-compat",[Vm]:"fire-rc",[Nm]:"fire-rc-compat",[Om]:"fire-gcs",[Mm]:"fire-gcs-compat",[Lm]:"fire-fst",[Fm]:"fire-fst-compat",[xm]:"fire-vertex","fire-js":"fire-js",[Um]:"fire-js-all"};/**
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
 */const li=new Map,Bm=new Map,$o=new Map;function El(n,e){try{n.container.addComponent(e)}catch(t){Ot.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function rr(n){const e=n.name;if($o.has(e))return Ot.debug(`There were multiple attempts to register component ${e}.`),!1;$o.set(e,n);for(const t of li.values())El(t,n);for(const t of Bm.values())El(t,n);return!0}function fa(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function ut(n){return n==null?!1:n.settings!==void 0}/**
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
 */const $m={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},tn=new as("app","Firebase",$m);/**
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
 */class zm{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Pn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw tn.create("app-deleted",{appName:this._name})}}/**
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
 */const dr=qm;function th(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Bo,automaticDataCollectionEnabled:!0},e),s=r.name;if(typeof s!="string"||!s)throw tn.create("bad-app-name",{appName:String(s)});if(t||(t=Qu()),!t)throw tn.create("no-options");const i=li.get(s);if(i){if(Cn(t,i.options)&&Cn(r,i.config))return i;throw tn.create("duplicate-app",{appName:s})}const a=new Jp(s);for(const l of $o.values())a.addComponent(l);const c=new zm(t,r,a);return li.set(s,c),c}function nh(n=Bo){const e=li.get(n);if(!e&&n===Bo&&Qu())return th();if(!e)throw tn.create("no-app",{appName:n});return e}function nn(n,e,t){var r;let s=(r=jm[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),a=e.match(/\s|\//);if(i||a){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Ot.warn(c.join(" "));return}rr(new Pn(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const Hm="firebase-heartbeat-database",Wm=1,Jr="firebase-heartbeat-store";let Vo=null;function rh(){return Vo||(Vo=lm(Hm,Wm,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Jr)}catch(t){console.warn(t)}}}}).catch(n=>{throw tn.create("idb-open",{originalErrorMessage:n.message})})),Vo}async function Gm(n){try{const t=(await rh()).transaction(Jr),r=await t.objectStore(Jr).get(sh(n));return await t.done,r}catch(e){if(e instanceof Ft)Ot.warn(e.message);else{const t=tn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Ot.warn(t.message)}}}async function Il(n,e){try{const r=(await rh()).transaction(Jr,"readwrite");await r.objectStore(Jr).put(e,sh(n)),await r.done}catch(t){if(t instanceof Ft)Ot.warn(t.message);else{const r=tn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Ot.warn(r.message)}}}function sh(n){return`${n.name}!${n.options.appId}`}/**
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
 */const Km=1024,Qm=30;class Jm{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Xm(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=wl();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>Qm){const a=Zm(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Ot.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=wl(),{heartbeatsToSend:r,unsentEntries:s}=Ym(this._heartbeatsCache.heartbeats),i=ci(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return Ot.warn(t),""}}}function wl(){return new Date().toISOString().substring(0,10)}function Ym(n,e=Km){const t=[];let r=n.slice();for(const s of n){const i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),Tl(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Tl(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class Xm{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Fp()?Up().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Gm(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Il(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Il(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Tl(n){return ci(JSON.stringify({version:2,heartbeats:n})).length}function Zm(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function eg(n){rr(new Pn("platform-logger",e=>new dm(e),"PRIVATE")),rr(new Pn("heartbeat",e=>new Jm(e),"PRIVATE")),nn(jo,vl,n),nn(jo,vl,"esm2017"),nn("fire-js","")}eg("");var Al=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var rn,ih;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,y){function I(){}I.prototype=y.prototype,T.D=y.prototype,T.prototype=new I,T.prototype.constructor=T,T.C=function(g,v,A){for(var E=Array(arguments.length-2),Le=2;Le<arguments.length;Le++)E[Le-2]=arguments[Le];return y.prototype[v].apply(g,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,y,I){I||(I=0);var g=Array(16);if(typeof y=="string")for(var v=0;16>v;++v)g[v]=y.charCodeAt(I++)|y.charCodeAt(I++)<<8|y.charCodeAt(I++)<<16|y.charCodeAt(I++)<<24;else for(v=0;16>v;++v)g[v]=y[I++]|y[I++]<<8|y[I++]<<16|y[I++]<<24;y=T.g[0],I=T.g[1],v=T.g[2];var A=T.g[3],E=y+(A^I&(v^A))+g[0]+3614090360&4294967295;y=I+(E<<7&4294967295|E>>>25),E=A+(v^y&(I^v))+g[1]+3905402710&4294967295,A=y+(E<<12&4294967295|E>>>20),E=v+(I^A&(y^I))+g[2]+606105819&4294967295,v=A+(E<<17&4294967295|E>>>15),E=I+(y^v&(A^y))+g[3]+3250441966&4294967295,I=v+(E<<22&4294967295|E>>>10),E=y+(A^I&(v^A))+g[4]+4118548399&4294967295,y=I+(E<<7&4294967295|E>>>25),E=A+(v^y&(I^v))+g[5]+1200080426&4294967295,A=y+(E<<12&4294967295|E>>>20),E=v+(I^A&(y^I))+g[6]+2821735955&4294967295,v=A+(E<<17&4294967295|E>>>15),E=I+(y^v&(A^y))+g[7]+4249261313&4294967295,I=v+(E<<22&4294967295|E>>>10),E=y+(A^I&(v^A))+g[8]+1770035416&4294967295,y=I+(E<<7&4294967295|E>>>25),E=A+(v^y&(I^v))+g[9]+2336552879&4294967295,A=y+(E<<12&4294967295|E>>>20),E=v+(I^A&(y^I))+g[10]+4294925233&4294967295,v=A+(E<<17&4294967295|E>>>15),E=I+(y^v&(A^y))+g[11]+2304563134&4294967295,I=v+(E<<22&4294967295|E>>>10),E=y+(A^I&(v^A))+g[12]+1804603682&4294967295,y=I+(E<<7&4294967295|E>>>25),E=A+(v^y&(I^v))+g[13]+4254626195&4294967295,A=y+(E<<12&4294967295|E>>>20),E=v+(I^A&(y^I))+g[14]+2792965006&4294967295,v=A+(E<<17&4294967295|E>>>15),E=I+(y^v&(A^y))+g[15]+1236535329&4294967295,I=v+(E<<22&4294967295|E>>>10),E=y+(v^A&(I^v))+g[1]+4129170786&4294967295,y=I+(E<<5&4294967295|E>>>27),E=A+(I^v&(y^I))+g[6]+3225465664&4294967295,A=y+(E<<9&4294967295|E>>>23),E=v+(y^I&(A^y))+g[11]+643717713&4294967295,v=A+(E<<14&4294967295|E>>>18),E=I+(A^y&(v^A))+g[0]+3921069994&4294967295,I=v+(E<<20&4294967295|E>>>12),E=y+(v^A&(I^v))+g[5]+3593408605&4294967295,y=I+(E<<5&4294967295|E>>>27),E=A+(I^v&(y^I))+g[10]+38016083&4294967295,A=y+(E<<9&4294967295|E>>>23),E=v+(y^I&(A^y))+g[15]+3634488961&4294967295,v=A+(E<<14&4294967295|E>>>18),E=I+(A^y&(v^A))+g[4]+3889429448&4294967295,I=v+(E<<20&4294967295|E>>>12),E=y+(v^A&(I^v))+g[9]+568446438&4294967295,y=I+(E<<5&4294967295|E>>>27),E=A+(I^v&(y^I))+g[14]+3275163606&4294967295,A=y+(E<<9&4294967295|E>>>23),E=v+(y^I&(A^y))+g[3]+4107603335&4294967295,v=A+(E<<14&4294967295|E>>>18),E=I+(A^y&(v^A))+g[8]+1163531501&4294967295,I=v+(E<<20&4294967295|E>>>12),E=y+(v^A&(I^v))+g[13]+2850285829&4294967295,y=I+(E<<5&4294967295|E>>>27),E=A+(I^v&(y^I))+g[2]+4243563512&4294967295,A=y+(E<<9&4294967295|E>>>23),E=v+(y^I&(A^y))+g[7]+1735328473&4294967295,v=A+(E<<14&4294967295|E>>>18),E=I+(A^y&(v^A))+g[12]+2368359562&4294967295,I=v+(E<<20&4294967295|E>>>12),E=y+(I^v^A)+g[5]+4294588738&4294967295,y=I+(E<<4&4294967295|E>>>28),E=A+(y^I^v)+g[8]+2272392833&4294967295,A=y+(E<<11&4294967295|E>>>21),E=v+(A^y^I)+g[11]+1839030562&4294967295,v=A+(E<<16&4294967295|E>>>16),E=I+(v^A^y)+g[14]+4259657740&4294967295,I=v+(E<<23&4294967295|E>>>9),E=y+(I^v^A)+g[1]+2763975236&4294967295,y=I+(E<<4&4294967295|E>>>28),E=A+(y^I^v)+g[4]+1272893353&4294967295,A=y+(E<<11&4294967295|E>>>21),E=v+(A^y^I)+g[7]+4139469664&4294967295,v=A+(E<<16&4294967295|E>>>16),E=I+(v^A^y)+g[10]+3200236656&4294967295,I=v+(E<<23&4294967295|E>>>9),E=y+(I^v^A)+g[13]+681279174&4294967295,y=I+(E<<4&4294967295|E>>>28),E=A+(y^I^v)+g[0]+3936430074&4294967295,A=y+(E<<11&4294967295|E>>>21),E=v+(A^y^I)+g[3]+3572445317&4294967295,v=A+(E<<16&4294967295|E>>>16),E=I+(v^A^y)+g[6]+76029189&4294967295,I=v+(E<<23&4294967295|E>>>9),E=y+(I^v^A)+g[9]+3654602809&4294967295,y=I+(E<<4&4294967295|E>>>28),E=A+(y^I^v)+g[12]+3873151461&4294967295,A=y+(E<<11&4294967295|E>>>21),E=v+(A^y^I)+g[15]+530742520&4294967295,v=A+(E<<16&4294967295|E>>>16),E=I+(v^A^y)+g[2]+3299628645&4294967295,I=v+(E<<23&4294967295|E>>>9),E=y+(v^(I|~A))+g[0]+4096336452&4294967295,y=I+(E<<6&4294967295|E>>>26),E=A+(I^(y|~v))+g[7]+1126891415&4294967295,A=y+(E<<10&4294967295|E>>>22),E=v+(y^(A|~I))+g[14]+2878612391&4294967295,v=A+(E<<15&4294967295|E>>>17),E=I+(A^(v|~y))+g[5]+4237533241&4294967295,I=v+(E<<21&4294967295|E>>>11),E=y+(v^(I|~A))+g[12]+1700485571&4294967295,y=I+(E<<6&4294967295|E>>>26),E=A+(I^(y|~v))+g[3]+2399980690&4294967295,A=y+(E<<10&4294967295|E>>>22),E=v+(y^(A|~I))+g[10]+4293915773&4294967295,v=A+(E<<15&4294967295|E>>>17),E=I+(A^(v|~y))+g[1]+2240044497&4294967295,I=v+(E<<21&4294967295|E>>>11),E=y+(v^(I|~A))+g[8]+1873313359&4294967295,y=I+(E<<6&4294967295|E>>>26),E=A+(I^(y|~v))+g[15]+4264355552&4294967295,A=y+(E<<10&4294967295|E>>>22),E=v+(y^(A|~I))+g[6]+2734768916&4294967295,v=A+(E<<15&4294967295|E>>>17),E=I+(A^(v|~y))+g[13]+1309151649&4294967295,I=v+(E<<21&4294967295|E>>>11),E=y+(v^(I|~A))+g[4]+4149444226&4294967295,y=I+(E<<6&4294967295|E>>>26),E=A+(I^(y|~v))+g[11]+3174756917&4294967295,A=y+(E<<10&4294967295|E>>>22),E=v+(y^(A|~I))+g[2]+718787259&4294967295,v=A+(E<<15&4294967295|E>>>17),E=I+(A^(v|~y))+g[9]+3951481745&4294967295,T.g[0]=T.g[0]+y&4294967295,T.g[1]=T.g[1]+(v+(E<<21&4294967295|E>>>11))&4294967295,T.g[2]=T.g[2]+v&4294967295,T.g[3]=T.g[3]+A&4294967295}r.prototype.u=function(T,y){y===void 0&&(y=T.length);for(var I=y-this.blockSize,g=this.B,v=this.h,A=0;A<y;){if(v==0)for(;A<=I;)s(this,T,A),A+=this.blockSize;if(typeof T=="string"){for(;A<y;)if(g[v++]=T.charCodeAt(A++),v==this.blockSize){s(this,g),v=0;break}}else for(;A<y;)if(g[v++]=T[A++],v==this.blockSize){s(this,g),v=0;break}}this.h=v,this.o+=y},r.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var y=1;y<T.length-8;++y)T[y]=0;var I=8*this.o;for(y=T.length-8;y<T.length;++y)T[y]=I&255,I/=256;for(this.u(T),T=Array(16),y=I=0;4>y;++y)for(var g=0;32>g;g+=8)T[I++]=this.g[y]>>>g&255;return T};function i(T,y){var I=c;return Object.prototype.hasOwnProperty.call(I,T)?I[T]:I[T]=y(T)}function a(T,y){this.h=y;for(var I=[],g=!0,v=T.length-1;0<=v;v--){var A=T[v]|0;g&&A==y||(I[v]=A,g=!1)}this.g=I}var c={};function l(T){return-128<=T&&128>T?i(T,function(y){return new a([y|0],0>y?-1:0)}):new a([T|0],0>T?-1:0)}function h(T){if(isNaN(T)||!isFinite(T))return _;if(0>T)return R(h(-T));for(var y=[],I=1,g=0;T>=I;g++)y[g]=T/I|0,I*=4294967296;return new a(y,0)}function f(T,y){if(T.length==0)throw Error("number format error: empty string");if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(T.charAt(0)=="-")return R(f(T.substring(1),y));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var I=h(Math.pow(y,8)),g=_,v=0;v<T.length;v+=8){var A=Math.min(8,T.length-v),E=parseInt(T.substring(v,v+A),y);8>A?(A=h(Math.pow(y,A)),g=g.j(A).add(h(E))):(g=g.j(I),g=g.add(h(E)))}return g}var _=l(0),m=l(1),w=l(16777216);n=a.prototype,n.m=function(){if(S(this))return-R(this).m();for(var T=0,y=1,I=0;I<this.g.length;I++){var g=this.i(I);T+=(0<=g?g:4294967296+g)*y,y*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(C(this))return"0";if(S(this))return"-"+R(this).toString(T);for(var y=h(Math.pow(T,6)),I=this,g="";;){var v=ie(I,y).g;I=M(I,v.j(y));var A=((0<I.g.length?I.g[0]:I.h)>>>0).toString(T);if(I=v,C(I))return A+g;for(;6>A.length;)A="0"+A;g=A+g}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function C(T){if(T.h!=0)return!1;for(var y=0;y<T.g.length;y++)if(T.g[y]!=0)return!1;return!0}function S(T){return T.h==-1}n.l=function(T){return T=M(this,T),S(T)?-1:C(T)?0:1};function R(T){for(var y=T.g.length,I=[],g=0;g<y;g++)I[g]=~T.g[g];return new a(I,~T.h).add(m)}n.abs=function(){return S(this)?R(this):this},n.add=function(T){for(var y=Math.max(this.g.length,T.g.length),I=[],g=0,v=0;v<=y;v++){var A=g+(this.i(v)&65535)+(T.i(v)&65535),E=(A>>>16)+(this.i(v)>>>16)+(T.i(v)>>>16);g=E>>>16,A&=65535,E&=65535,I[v]=E<<16|A}return new a(I,I[I.length-1]&-2147483648?-1:0)};function M(T,y){return T.add(R(y))}n.j=function(T){if(C(this)||C(T))return _;if(S(this))return S(T)?R(this).j(R(T)):R(R(this).j(T));if(S(T))return R(this.j(R(T)));if(0>this.l(w)&&0>T.l(w))return h(this.m()*T.m());for(var y=this.g.length+T.g.length,I=[],g=0;g<2*y;g++)I[g]=0;for(g=0;g<this.g.length;g++)for(var v=0;v<T.g.length;v++){var A=this.i(g)>>>16,E=this.i(g)&65535,Le=T.i(v)>>>16,Be=T.i(v)&65535;I[2*g+2*v]+=E*Be,F(I,2*g+2*v),I[2*g+2*v+1]+=A*Be,F(I,2*g+2*v+1),I[2*g+2*v+1]+=E*Le,F(I,2*g+2*v+1),I[2*g+2*v+2]+=A*Le,F(I,2*g+2*v+2)}for(g=0;g<y;g++)I[g]=I[2*g+1]<<16|I[2*g];for(g=y;g<2*y;g++)I[g]=0;return new a(I,0)};function F(T,y){for(;(T[y]&65535)!=T[y];)T[y+1]+=T[y]>>>16,T[y]&=65535,y++}function j(T,y){this.g=T,this.h=y}function ie(T,y){if(C(y))throw Error("division by zero");if(C(T))return new j(_,_);if(S(T))return y=ie(R(T),y),new j(R(y.g),R(y.h));if(S(y))return y=ie(T,R(y)),new j(R(y.g),y.h);if(30<T.g.length){if(S(T)||S(y))throw Error("slowDivide_ only works with positive integers.");for(var I=m,g=y;0>=g.l(T);)I=ke(I),g=ke(g);var v=Z(I,1),A=Z(g,1);for(g=Z(g,2),I=Z(I,2);!C(g);){var E=A.add(g);0>=E.l(T)&&(v=v.add(I),A=E),g=Z(g,1),I=Z(I,1)}return y=M(T,v.j(y)),new j(v,y)}for(v=_;0<=T.l(y);){for(I=Math.max(1,Math.floor(T.m()/y.m())),g=Math.ceil(Math.log(I)/Math.LN2),g=48>=g?1:Math.pow(2,g-48),A=h(I),E=A.j(y);S(E)||0<E.l(T);)I-=g,A=h(I),E=A.j(y);C(A)&&(A=m),v=v.add(A),T=M(T,E)}return new j(v,T)}n.A=function(T){return ie(this,T).h},n.and=function(T){for(var y=Math.max(this.g.length,T.g.length),I=[],g=0;g<y;g++)I[g]=this.i(g)&T.i(g);return new a(I,this.h&T.h)},n.or=function(T){for(var y=Math.max(this.g.length,T.g.length),I=[],g=0;g<y;g++)I[g]=this.i(g)|T.i(g);return new a(I,this.h|T.h)},n.xor=function(T){for(var y=Math.max(this.g.length,T.g.length),I=[],g=0;g<y;g++)I[g]=this.i(g)^T.i(g);return new a(I,this.h^T.h)};function ke(T){for(var y=T.g.length+1,I=[],g=0;g<y;g++)I[g]=T.i(g)<<1|T.i(g-1)>>>31;return new a(I,T.h)}function Z(T,y){var I=y>>5;y%=32;for(var g=T.g.length-I,v=[],A=0;A<g;A++)v[A]=0<y?T.i(A+I)>>>y|T.i(A+I+1)<<32-y:T.i(A+I);return new a(v,T.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,ih=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=f,rn=a}).apply(typeof Al<"u"?Al:typeof self<"u"?self:typeof window<"u"?window:{});var Bs=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var oh,Ur,ah,Ks,zo,ch,lh,uh;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,d){return o==Array.prototype||o==Object.prototype||(o[u]=d.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Bs=="object"&&Bs];for(var u=0;u<o.length;++u){var d=o[u];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function s(o,u){if(u)e:{var d=r;o=o.split(".");for(var p=0;p<o.length-1;p++){var b=o[p];if(!(b in d))break e;d=d[b]}o=o[o.length-1],p=d[o],u=u(p),u!=p&&u!=null&&e(d,o,{configurable:!0,writable:!0,value:u})}}function i(o,u){o instanceof String&&(o+="");var d=0,p=!1,b={next:function(){if(!p&&d<o.length){var P=d++;return{value:u(P,o[P]),done:!1}}return p=!0,{done:!0,value:void 0}}};return b[Symbol.iterator]=function(){return b},b}s("Array.prototype.values",function(o){return o||function(){return i(this,function(u,d){return d})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},c=this||self;function l(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function h(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function f(o,u,d){return o.call.apply(o.bind,arguments)}function _(o,u,d){if(!o)throw Error();if(2<arguments.length){var p=Array.prototype.slice.call(arguments,2);return function(){var b=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(b,p),o.apply(u,b)}}return function(){return o.apply(u,arguments)}}function m(o,u,d){return m=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:_,m.apply(null,arguments)}function w(o,u){var d=Array.prototype.slice.call(arguments,1);return function(){var p=d.slice();return p.push.apply(p,arguments),o.apply(this,p)}}function C(o,u){function d(){}d.prototype=u.prototype,o.aa=u.prototype,o.prototype=new d,o.prototype.constructor=o,o.Qb=function(p,b,P){for(var O=Array(arguments.length-2),ce=2;ce<arguments.length;ce++)O[ce-2]=arguments[ce];return u.prototype[b].apply(p,O)}}function S(o){const u=o.length;if(0<u){const d=Array(u);for(let p=0;p<u;p++)d[p]=o[p];return d}return[]}function R(o,u){for(let d=1;d<arguments.length;d++){const p=arguments[d];if(l(p)){const b=o.length||0,P=p.length||0;o.length=b+P;for(let O=0;O<P;O++)o[b+O]=p[O]}else o.push(p)}}class M{constructor(u,d){this.i=u,this.j=d,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function F(o){return/^[\s\xa0]*$/.test(o)}function j(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function ie(o){return ie[" "](o),o}ie[" "]=function(){};var ke=j().indexOf("Gecko")!=-1&&!(j().toLowerCase().indexOf("webkit")!=-1&&j().indexOf("Edge")==-1)&&!(j().indexOf("Trident")!=-1||j().indexOf("MSIE")!=-1)&&j().indexOf("Edge")==-1;function Z(o,u,d){for(const p in o)u.call(d,o[p],p,o)}function T(o,u){for(const d in o)u.call(void 0,o[d],d,o)}function y(o){const u={};for(const d in o)u[d]=o[d];return u}const I="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function g(o,u){let d,p;for(let b=1;b<arguments.length;b++){p=arguments[b];for(d in p)o[d]=p[d];for(let P=0;P<I.length;P++)d=I[P],Object.prototype.hasOwnProperty.call(p,d)&&(o[d]=p[d])}}function v(o){var u=1;o=o.split(":");const d=[];for(;0<u&&o.length;)d.push(o.shift()),u--;return o.length&&d.push(o.join(":")),d}function A(o){c.setTimeout(()=>{throw o},0)}function E(){var o=ro;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class Le{constructor(){this.h=this.g=null}add(u,d){const p=Be.get();p.set(u,d),this.h?this.h.next=p:this.g=p,this.h=p}}var Be=new M(()=>new xf,o=>o.reset());class xf{constructor(){this.next=this.g=this.h=null}set(u,d){this.h=u,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let Er,Ir=!1,ro=new Le,fc=()=>{const o=c.Promise.resolve(void 0);Er=()=>{o.then(Ff)}};var Ff=()=>{for(var o;o=E();){try{o.h.call(o.g)}catch(d){A(d)}var u=Be;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}Ir=!1};function jt(){this.s=this.s,this.C=this.C}jt.prototype.s=!1,jt.prototype.ma=function(){this.s||(this.s=!0,this.N())},jt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function $e(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}$e.prototype.h=function(){this.defaultPrevented=!0};var Uf=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const d=()=>{};c.addEventListener("test",d,u),c.removeEventListener("test",d,u)}catch{}return o})();function wr(o,u){if($e.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var d=this.type=o.type,p=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(ke){e:{try{ie(u.nodeName);var b=!0;break e}catch{}b=!1}b||(u=null)}}else d=="mouseover"?u=o.fromElement:d=="mouseout"&&(u=o.toElement);this.relatedTarget=u,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:qf[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&wr.aa.h.call(this)}}C(wr,$e);var qf={2:"touch",3:"pen",4:"mouse"};wr.prototype.h=function(){wr.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Ts="closure_listenable_"+(1e6*Math.random()|0),jf=0;function Bf(o,u,d,p,b){this.listener=o,this.proxy=null,this.src=u,this.type=d,this.capture=!!p,this.ha=b,this.key=++jf,this.da=this.fa=!1}function As(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function bs(o){this.src=o,this.g={},this.h=0}bs.prototype.add=function(o,u,d,p,b){var P=o.toString();o=this.g[P],o||(o=this.g[P]=[],this.h++);var O=io(o,u,p,b);return-1<O?(u=o[O],d||(u.fa=!1)):(u=new Bf(u,this.src,P,!!p,b),u.fa=d,o.push(u)),u};function so(o,u){var d=u.type;if(d in o.g){var p=o.g[d],b=Array.prototype.indexOf.call(p,u,void 0),P;(P=0<=b)&&Array.prototype.splice.call(p,b,1),P&&(As(u),o.g[d].length==0&&(delete o.g[d],o.h--))}}function io(o,u,d,p){for(var b=0;b<o.length;++b){var P=o[b];if(!P.da&&P.listener==u&&P.capture==!!d&&P.ha==p)return b}return-1}var oo="closure_lm_"+(1e6*Math.random()|0),ao={};function pc(o,u,d,p,b){if(Array.isArray(u)){for(var P=0;P<u.length;P++)pc(o,u[P],d,p,b);return null}return d=_c(d),o&&o[Ts]?o.K(u,d,h(p)?!!p.capture:!1,b):$f(o,u,d,!1,p,b)}function $f(o,u,d,p,b,P){if(!u)throw Error("Invalid event type");var O=h(b)?!!b.capture:!!b,ce=lo(o);if(ce||(o[oo]=ce=new bs(o)),d=ce.add(u,d,p,O,P),d.proxy)return d;if(p=zf(),d.proxy=p,p.src=o,p.listener=d,o.addEventListener)Uf||(b=O),b===void 0&&(b=!1),o.addEventListener(u.toString(),p,b);else if(o.attachEvent)o.attachEvent(gc(u.toString()),p);else if(o.addListener&&o.removeListener)o.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return d}function zf(){function o(d){return u.call(o.src,o.listener,d)}const u=Hf;return o}function mc(o,u,d,p,b){if(Array.isArray(u))for(var P=0;P<u.length;P++)mc(o,u[P],d,p,b);else p=h(p)?!!p.capture:!!p,d=_c(d),o&&o[Ts]?(o=o.i,u=String(u).toString(),u in o.g&&(P=o.g[u],d=io(P,d,p,b),-1<d&&(As(P[d]),Array.prototype.splice.call(P,d,1),P.length==0&&(delete o.g[u],o.h--)))):o&&(o=lo(o))&&(u=o.g[u.toString()],o=-1,u&&(o=io(u,d,p,b)),(d=-1<o?u[o]:null)&&co(d))}function co(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[Ts])so(u.i,o);else{var d=o.type,p=o.proxy;u.removeEventListener?u.removeEventListener(d,p,o.capture):u.detachEvent?u.detachEvent(gc(d),p):u.addListener&&u.removeListener&&u.removeListener(p),(d=lo(u))?(so(d,o),d.h==0&&(d.src=null,u[oo]=null)):As(o)}}}function gc(o){return o in ao?ao[o]:ao[o]="on"+o}function Hf(o,u){if(o.da)o=!0;else{u=new wr(u,this);var d=o.listener,p=o.ha||o.src;o.fa&&co(o),o=d.call(p,u)}return o}function lo(o){return o=o[oo],o instanceof bs?o:null}var uo="__closure_events_fn_"+(1e9*Math.random()>>>0);function _c(o){return typeof o=="function"?o:(o[uo]||(o[uo]=function(u){return o.handleEvent(u)}),o[uo])}function ze(){jt.call(this),this.i=new bs(this),this.M=this,this.F=null}C(ze,jt),ze.prototype[Ts]=!0,ze.prototype.removeEventListener=function(o,u,d,p){mc(this,o,u,d,p)};function Ye(o,u){var d,p=o.F;if(p)for(d=[];p;p=p.F)d.push(p);if(o=o.M,p=u.type||u,typeof u=="string")u=new $e(u,o);else if(u instanceof $e)u.target=u.target||o;else{var b=u;u=new $e(p,o),g(u,b)}if(b=!0,d)for(var P=d.length-1;0<=P;P--){var O=u.g=d[P];b=Ss(O,p,!0,u)&&b}if(O=u.g=o,b=Ss(O,p,!0,u)&&b,b=Ss(O,p,!1,u)&&b,d)for(P=0;P<d.length;P++)O=u.g=d[P],b=Ss(O,p,!1,u)&&b}ze.prototype.N=function(){if(ze.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var d=o.g[u],p=0;p<d.length;p++)As(d[p]);delete o.g[u],o.h--}}this.F=null},ze.prototype.K=function(o,u,d,p){return this.i.add(String(o),u,!1,d,p)},ze.prototype.L=function(o,u,d,p){return this.i.add(String(o),u,!0,d,p)};function Ss(o,u,d,p){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var b=!0,P=0;P<u.length;++P){var O=u[P];if(O&&!O.da&&O.capture==d){var ce=O.listener,xe=O.ha||O.src;O.fa&&so(o.i,O),b=ce.call(xe,p)!==!1&&b}}return b&&!p.defaultPrevented}function yc(o,u,d){if(typeof o=="function")d&&(o=m(o,d));else if(o&&typeof o.handleEvent=="function")o=m(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:c.setTimeout(o,u||0)}function vc(o){o.g=yc(()=>{o.g=null,o.i&&(o.i=!1,vc(o))},o.l);const u=o.h;o.h=null,o.m.apply(null,u)}class Wf extends jt{constructor(u,d){super(),this.m=u,this.l=d,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:vc(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Tr(o){jt.call(this),this.h=o,this.g={}}C(Tr,jt);var Ec=[];function Ic(o){Z(o.g,function(u,d){this.g.hasOwnProperty(d)&&co(u)},o),o.g={}}Tr.prototype.N=function(){Tr.aa.N.call(this),Ic(this)},Tr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ho=c.JSON.stringify,Gf=c.JSON.parse,Kf=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function fo(){}fo.prototype.h=null;function wc(o){return o.h||(o.h=o.i())}function Tc(){}var Ar={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function po(){$e.call(this,"d")}C(po,$e);function mo(){$e.call(this,"c")}C(mo,$e);var En={},Ac=null;function Rs(){return Ac=Ac||new ze}En.La="serverreachability";function bc(o){$e.call(this,En.La,o)}C(bc,$e);function br(o){const u=Rs();Ye(u,new bc(u))}En.STAT_EVENT="statevent";function Sc(o,u){$e.call(this,En.STAT_EVENT,o),this.stat=u}C(Sc,$e);function Xe(o){const u=Rs();Ye(u,new Sc(u,o))}En.Ma="timingevent";function Rc(o,u){$e.call(this,En.Ma,o),this.size=u}C(Rc,$e);function Sr(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},u)}function Rr(){this.g=!0}Rr.prototype.xa=function(){this.g=!1};function Qf(o,u,d,p,b,P){o.info(function(){if(o.g)if(P)for(var O="",ce=P.split("&"),xe=0;xe<ce.length;xe++){var se=ce[xe].split("=");if(1<se.length){var He=se[0];se=se[1];var We=He.split("_");O=2<=We.length&&We[1]=="type"?O+(He+"="+se+"&"):O+(He+"=redacted&")}}else O=null;else O=P;return"XMLHTTP REQ ("+p+") [attempt "+b+"]: "+u+`
`+d+`
`+O})}function Jf(o,u,d,p,b,P,O){o.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+b+"]: "+u+`
`+d+`
`+P+" "+O})}function Fn(o,u,d,p){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+Xf(o,d)+(p?" "+p:"")})}function Yf(o,u){o.info(function(){return"TIMEOUT: "+u})}Rr.prototype.info=function(){};function Xf(o,u){if(!o.g)return u;if(!u)return null;try{var d=JSON.parse(u);if(d){for(o=0;o<d.length;o++)if(Array.isArray(d[o])){var p=d[o];if(!(2>p.length)){var b=p[1];if(Array.isArray(b)&&!(1>b.length)){var P=b[0];if(P!="noop"&&P!="stop"&&P!="close")for(var O=1;O<b.length;O++)b[O]=""}}}}return ho(d)}catch{return u}}var Cs={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Cc={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},go;function Ps(){}C(Ps,fo),Ps.prototype.g=function(){return new XMLHttpRequest},Ps.prototype.i=function(){return{}},go=new Ps;function Bt(o,u,d,p){this.j=o,this.i=u,this.l=d,this.R=p||1,this.U=new Tr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Pc}function Pc(){this.i=null,this.g="",this.h=!1}var Dc={},_o={};function yo(o,u,d){o.L=1,o.v=Ns(Ct(u)),o.m=d,o.P=!0,kc(o,null)}function kc(o,u){o.F=Date.now(),Ds(o),o.A=Ct(o.v);var d=o.A,p=o.R;Array.isArray(p)||(p=[String(p)]),Hc(d.i,"t",p),o.C=0,d=o.j.J,o.h=new Pc,o.g=ll(o.j,d?u:null,!o.m),0<o.O&&(o.M=new Wf(m(o.Y,o,o.g),o.O)),u=o.U,d=o.g,p=o.ca;var b="readystatechange";Array.isArray(b)||(b&&(Ec[0]=b.toString()),b=Ec);for(var P=0;P<b.length;P++){var O=pc(d,b[P],p||u.handleEvent,!1,u.h||u);if(!O)break;u.g[O.key]=O}u=o.H?y(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),br(),Qf(o.i,o.u,o.A,o.l,o.R,o.m)}Bt.prototype.ca=function(o){o=o.target;const u=this.M;u&&Pt(o)==3?u.j():this.Y(o)},Bt.prototype.Y=function(o){try{if(o==this.g)e:{const We=Pt(this.g);var u=this.g.Ba();const jn=this.g.Z();if(!(3>We)&&(We!=3||this.g&&(this.h.h||this.g.oa()||Xc(this.g)))){this.J||We!=4||u==7||(u==8||0>=jn?br(3):br(2)),vo(this);var d=this.g.Z();this.X=d;t:if(Vc(this)){var p=Xc(this.g);o="";var b=p.length,P=Pt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){In(this),Cr(this);var O="";break t}this.h.i=new c.TextDecoder}for(u=0;u<b;u++)this.h.h=!0,o+=this.h.i.decode(p[u],{stream:!(P&&u==b-1)});p.length=0,this.h.g+=o,this.C=0,O=this.h.g}else O=this.g.oa();if(this.o=d==200,Jf(this.i,this.u,this.A,this.l,this.R,We,d),this.o){if(this.T&&!this.K){t:{if(this.g){var ce,xe=this.g;if((ce=xe.g?xe.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!F(ce)){var se=ce;break t}}se=null}if(d=se)Fn(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Eo(this,d);else{this.o=!1,this.s=3,Xe(12),In(this),Cr(this);break e}}if(this.P){d=!0;let pt;for(;!this.J&&this.C<O.length;)if(pt=Zf(this,O),pt==_o){We==4&&(this.s=4,Xe(14),d=!1),Fn(this.i,this.l,null,"[Incomplete Response]");break}else if(pt==Dc){this.s=4,Xe(15),Fn(this.i,this.l,O,"[Invalid Chunk]"),d=!1;break}else Fn(this.i,this.l,pt,null),Eo(this,pt);if(Vc(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),We!=4||O.length!=0||this.h.h||(this.s=1,Xe(16),d=!1),this.o=this.o&&d,!d)Fn(this.i,this.l,O,"[Invalid Chunked Response]"),In(this),Cr(this);else if(0<O.length&&!this.W){this.W=!0;var He=this.j;He.g==this&&He.ba&&!He.M&&(He.j.info("Great, no buffering proxy detected. Bytes received: "+O.length),So(He),He.M=!0,Xe(11))}}else Fn(this.i,this.l,O,null),Eo(this,O);We==4&&In(this),this.o&&!this.J&&(We==4?il(this.j,this):(this.o=!1,Ds(this)))}else gp(this.g),d==400&&0<O.indexOf("Unknown SID")?(this.s=3,Xe(12)):(this.s=0,Xe(13)),In(this),Cr(this)}}}catch{}finally{}};function Vc(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Zf(o,u){var d=o.C,p=u.indexOf(`
`,d);return p==-1?_o:(d=Number(u.substring(d,p)),isNaN(d)?Dc:(p+=1,p+d>u.length?_o:(u=u.slice(p,p+d),o.C=p+d,u)))}Bt.prototype.cancel=function(){this.J=!0,In(this)};function Ds(o){o.S=Date.now()+o.I,Nc(o,o.I)}function Nc(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Sr(m(o.ba,o),u)}function vo(o){o.B&&(c.clearTimeout(o.B),o.B=null)}Bt.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(Yf(this.i,this.A),this.L!=2&&(br(),Xe(17)),In(this),this.s=2,Cr(this)):Nc(this,this.S-o)};function Cr(o){o.j.G==0||o.J||il(o.j,o)}function In(o){vo(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,Ic(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function Eo(o,u){try{var d=o.j;if(d.G!=0&&(d.g==o||Io(d.h,o))){if(!o.K&&Io(d.h,o)&&d.G==3){try{var p=d.Da.g.parse(u)}catch{p=null}if(Array.isArray(p)&&p.length==3){var b=p;if(b[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<o.F)Us(d),xs(d);else break e;bo(d),Xe(18)}}else d.za=b[1],0<d.za-d.T&&37500>b[2]&&d.F&&d.v==0&&!d.C&&(d.C=Sr(m(d.Za,d),6e3));if(1>=Lc(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else Tn(d,11)}else if((o.K||d.g==o)&&Us(d),!F(u))for(b=d.Da.g.parse(u),u=0;u<b.length;u++){let se=b[u];if(d.T=se[0],se=se[1],d.G==2)if(se[0]=="c"){d.K=se[1],d.ia=se[2];const He=se[3];He!=null&&(d.la=He,d.j.info("VER="+d.la));const We=se[4];We!=null&&(d.Aa=We,d.j.info("SVER="+d.Aa));const jn=se[5];jn!=null&&typeof jn=="number"&&0<jn&&(p=1.5*jn,d.L=p,d.j.info("backChannelRequestTimeoutMs_="+p)),p=d;const pt=o.g;if(pt){const js=pt.g?pt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(js){var P=p.h;P.g||js.indexOf("spdy")==-1&&js.indexOf("quic")==-1&&js.indexOf("h2")==-1||(P.j=P.l,P.g=new Set,P.h&&(wo(P,P.h),P.h=null))}if(p.D){const Ro=pt.g?pt.g.getResponseHeader("X-HTTP-Session-Id"):null;Ro&&(p.ya=Ro,ue(p.I,p.D,Ro))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-o.F,d.j.info("Handshake RTT: "+d.R+"ms")),p=d;var O=o;if(p.qa=cl(p,p.J?p.ia:null,p.W),O.K){xc(p.h,O);var ce=O,xe=p.L;xe&&(ce.I=xe),ce.B&&(vo(ce),Ds(ce)),p.g=O}else rl(p);0<d.i.length&&Fs(d)}else se[0]!="stop"&&se[0]!="close"||Tn(d,7);else d.G==3&&(se[0]=="stop"||se[0]=="close"?se[0]=="stop"?Tn(d,7):Ao(d):se[0]!="noop"&&d.l&&d.l.ta(se),d.v=0)}}br(4)}catch{}}var ep=class{constructor(o,u){this.g=o,this.map=u}};function Oc(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Mc(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Lc(o){return o.h?1:o.g?o.g.size:0}function Io(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function wo(o,u){o.g?o.g.add(u):o.h=u}function xc(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}Oc.prototype.cancel=function(){if(this.i=Fc(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function Fc(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(const d of o.g.values())u=u.concat(d.D);return u}return S(o.i)}function tp(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(l(o)){for(var u=[],d=o.length,p=0;p<d;p++)u.push(o[p]);return u}u=[],d=0;for(p in o)u[d++]=o[p];return u}function np(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(l(o)||typeof o=="string"){var u=[];o=o.length;for(var d=0;d<o;d++)u.push(d);return u}u=[],d=0;for(const p in o)u[d++]=p;return u}}}function Uc(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(l(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var d=np(o),p=tp(o),b=p.length,P=0;P<b;P++)u.call(void 0,p[P],d&&d[P],o)}var qc=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function rp(o,u){if(o){o=o.split("&");for(var d=0;d<o.length;d++){var p=o[d].indexOf("="),b=null;if(0<=p){var P=o[d].substring(0,p);b=o[d].substring(p+1)}else P=o[d];u(P,b?decodeURIComponent(b.replace(/\+/g," ")):"")}}}function wn(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof wn){this.h=o.h,ks(this,o.j),this.o=o.o,this.g=o.g,Vs(this,o.s),this.l=o.l;var u=o.i,d=new kr;d.i=u.i,u.g&&(d.g=new Map(u.g),d.h=u.h),jc(this,d),this.m=o.m}else o&&(u=String(o).match(qc))?(this.h=!1,ks(this,u[1]||"",!0),this.o=Pr(u[2]||""),this.g=Pr(u[3]||"",!0),Vs(this,u[4]),this.l=Pr(u[5]||"",!0),jc(this,u[6]||"",!0),this.m=Pr(u[7]||"")):(this.h=!1,this.i=new kr(null,this.h))}wn.prototype.toString=function(){var o=[],u=this.j;u&&o.push(Dr(u,Bc,!0),":");var d=this.g;return(d||u=="file")&&(o.push("//"),(u=this.o)&&o.push(Dr(u,Bc,!0),"@"),o.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&o.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&o.push("/"),o.push(Dr(d,d.charAt(0)=="/"?op:ip,!0))),(d=this.i.toString())&&o.push("?",d),(d=this.m)&&o.push("#",Dr(d,cp)),o.join("")};function Ct(o){return new wn(o)}function ks(o,u,d){o.j=d?Pr(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function Vs(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function jc(o,u,d){u instanceof kr?(o.i=u,lp(o.i,o.h)):(d||(u=Dr(u,ap)),o.i=new kr(u,o.h))}function ue(o,u,d){o.i.set(u,d)}function Ns(o){return ue(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Pr(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Dr(o,u,d){return typeof o=="string"?(o=encodeURI(o).replace(u,sp),d&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function sp(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Bc=/[#\/\?@]/g,ip=/[#\?:]/g,op=/[#\?]/g,ap=/[#\?@]/g,cp=/#/g;function kr(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function $t(o){o.g||(o.g=new Map,o.h=0,o.i&&rp(o.i,function(u,d){o.add(decodeURIComponent(u.replace(/\+/g," ")),d)}))}n=kr.prototype,n.add=function(o,u){$t(this),this.i=null,o=Un(this,o);var d=this.g.get(o);return d||this.g.set(o,d=[]),d.push(u),this.h+=1,this};function $c(o,u){$t(o),u=Un(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function zc(o,u){return $t(o),u=Un(o,u),o.g.has(u)}n.forEach=function(o,u){$t(this),this.g.forEach(function(d,p){d.forEach(function(b){o.call(u,b,p,this)},this)},this)},n.na=function(){$t(this);const o=Array.from(this.g.values()),u=Array.from(this.g.keys()),d=[];for(let p=0;p<u.length;p++){const b=o[p];for(let P=0;P<b.length;P++)d.push(u[p])}return d},n.V=function(o){$t(this);let u=[];if(typeof o=="string")zc(this,o)&&(u=u.concat(this.g.get(Un(this,o))));else{o=Array.from(this.g.values());for(let d=0;d<o.length;d++)u=u.concat(o[d])}return u},n.set=function(o,u){return $t(this),this.i=null,o=Un(this,o),zc(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function Hc(o,u,d){$c(o,u),0<d.length&&(o.i=null,o.g.set(Un(o,u),S(d)),o.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],u=Array.from(this.g.keys());for(var d=0;d<u.length;d++){var p=u[d];const P=encodeURIComponent(String(p)),O=this.V(p);for(p=0;p<O.length;p++){var b=P;O[p]!==""&&(b+="="+encodeURIComponent(String(O[p]))),o.push(b)}}return this.i=o.join("&")};function Un(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function lp(o,u){u&&!o.j&&($t(o),o.i=null,o.g.forEach(function(d,p){var b=p.toLowerCase();p!=b&&($c(this,p),Hc(this,b,d))},o)),o.j=u}function up(o,u){const d=new Rr;if(c.Image){const p=new Image;p.onload=w(zt,d,"TestLoadImage: loaded",!0,u,p),p.onerror=w(zt,d,"TestLoadImage: error",!1,u,p),p.onabort=w(zt,d,"TestLoadImage: abort",!1,u,p),p.ontimeout=w(zt,d,"TestLoadImage: timeout",!1,u,p),c.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=o}else u(!1)}function hp(o,u){const d=new Rr,p=new AbortController,b=setTimeout(()=>{p.abort(),zt(d,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:p.signal}).then(P=>{clearTimeout(b),P.ok?zt(d,"TestPingServer: ok",!0,u):zt(d,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(b),zt(d,"TestPingServer: error",!1,u)})}function zt(o,u,d,p,b){try{b&&(b.onload=null,b.onerror=null,b.onabort=null,b.ontimeout=null),p(d)}catch{}}function dp(){this.g=new Kf}function fp(o,u,d){const p=d||"";try{Uc(o,function(b,P){let O=b;h(b)&&(O=ho(b)),u.push(p+P+"="+encodeURIComponent(O))})}catch(b){throw u.push(p+"type="+encodeURIComponent("_badmap")),b}}function Os(o){this.l=o.Ub||null,this.j=o.eb||!1}C(Os,fo),Os.prototype.g=function(){return new Ms(this.l,this.j)},Os.prototype.i=(function(o){return function(){return o}})({});function Ms(o,u){ze.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}C(Ms,ze),n=Ms.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,Nr(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||c).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Vr(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Nr(this)),this.g&&(this.readyState=3,Nr(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Wc(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Wc(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?Vr(this):Nr(this),this.readyState==3&&Wc(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Vr(this))},n.Qa=function(o){this.g&&(this.response=o,Vr(this))},n.ga=function(){this.g&&Vr(this)};function Vr(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Nr(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],u=this.h.entries();for(var d=u.next();!d.done;)d=d.value,o.push(d[0]+": "+d[1]),d=u.next();return o.join(`\r
`)};function Nr(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Ms.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Gc(o){let u="";return Z(o,function(d,p){u+=p,u+=":",u+=d,u+=`\r
`}),u}function To(o,u,d){e:{for(p in d){var p=!1;break e}p=!0}p||(d=Gc(d),typeof o=="string"?d!=null&&encodeURIComponent(String(d)):ue(o,u,d))}function Ee(o){ze.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}C(Ee,ze);var pp=/^https?$/i,mp=["POST","PUT"];n=Ee.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,d,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():go.g(),this.v=this.o?wc(this.o):wc(go),this.g.onreadystatechange=m(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(P){Kc(this,P);return}if(o=d||"",d=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var b in p)d.set(b,p[b]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(const P of p.keys())d.set(P,p.get(P));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(d.keys()).find(P=>P.toLowerCase()=="content-type"),b=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(mp,u,void 0))||p||b||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[P,O]of d)this.g.setRequestHeader(P,O);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Yc(this),this.u=!0,this.g.send(o),this.u=!1}catch(P){Kc(this,P)}};function Kc(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,Qc(o),Ls(o)}function Qc(o){o.A||(o.A=!0,Ye(o,"complete"),Ye(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Ye(this,"complete"),Ye(this,"abort"),Ls(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ls(this,!0)),Ee.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Jc(this):this.bb())},n.bb=function(){Jc(this)};function Jc(o){if(o.h&&typeof a<"u"&&(!o.v[1]||Pt(o)!=4||o.Z()!=2)){if(o.u&&Pt(o)==4)yc(o.Ea,0,o);else if(Ye(o,"readystatechange"),Pt(o)==4){o.h=!1;try{const O=o.Z();e:switch(O){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var d;if(!(d=u)){var p;if(p=O===0){var b=String(o.D).match(qc)[1]||null;!b&&c.self&&c.self.location&&(b=c.self.location.protocol.slice(0,-1)),p=!pp.test(b?b.toLowerCase():"")}d=p}if(d)Ye(o,"complete"),Ye(o,"success");else{o.m=6;try{var P=2<Pt(o)?o.g.statusText:""}catch{P=""}o.l=P+" ["+o.Z()+"]",Qc(o)}}finally{Ls(o)}}}}function Ls(o,u){if(o.g){Yc(o);const d=o.g,p=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||Ye(o,"ready");try{d.onreadystatechange=p}catch{}}}function Yc(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function Pt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<Pt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),Gf(u)}};function Xc(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function gp(o){const u={};o=(o.g&&2<=Pt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<o.length;p++){if(F(o[p]))continue;var d=v(o[p]);const b=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();const P=u[b]||[];u[b]=P,P.push(d)}T(u,function(p){return p.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Or(o,u,d){return d&&d.internalChannelParams&&d.internalChannelParams[o]||u}function Zc(o){this.Aa=0,this.i=[],this.j=new Rr,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Or("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Or("baseRetryDelayMs",5e3,o),this.cb=Or("retryDelaySeedMs",1e4,o),this.Wa=Or("forwardChannelMaxRetries",2,o),this.wa=Or("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Oc(o&&o.concurrentRequestLimit),this.Da=new dp,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Zc.prototype,n.la=8,n.G=1,n.connect=function(o,u,d,p){Xe(0),this.W=o,this.H=u||{},d&&p!==void 0&&(this.H.OSID=d,this.H.OAID=p),this.F=this.X,this.I=cl(this,null,this.W),Fs(this)};function Ao(o){if(el(o),o.G==3){var u=o.U++,d=Ct(o.I);if(ue(d,"SID",o.K),ue(d,"RID",u),ue(d,"TYPE","terminate"),Mr(o,d),u=new Bt(o,o.j,u),u.L=2,u.v=Ns(Ct(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(u.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=u.v,d=!0),d||(u.g=ll(u.j,null),u.g.ea(u.v)),u.F=Date.now(),Ds(u)}al(o)}function xs(o){o.g&&(So(o),o.g.cancel(),o.g=null)}function el(o){xs(o),o.u&&(c.clearTimeout(o.u),o.u=null),Us(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function Fs(o){if(!Mc(o.h)&&!o.s){o.s=!0;var u=o.Ga;Er||fc(),Ir||(Er(),Ir=!0),ro.add(u,o),o.B=0}}function _p(o,u){return Lc(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Sr(m(o.Ga,o,u),ol(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const b=new Bt(this,this.j,o);let P=this.o;if(this.S&&(P?(P=y(P),g(P,this.S)):P=this.S),this.m!==null||this.O||(b.H=P,P=null),this.P)e:{for(var u=0,d=0;d<this.i.length;d++){t:{var p=this.i[d];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(u+=p,4096<u){u=d;break e}if(u===4096||d===this.i.length-1){u=d+1;break e}}u=1e3}else u=1e3;u=nl(this,b,u),d=Ct(this.I),ue(d,"RID",o),ue(d,"CVER",22),this.D&&ue(d,"X-HTTP-Session-Id",this.D),Mr(this,d),P&&(this.O?u="headers="+encodeURIComponent(String(Gc(P)))+"&"+u:this.m&&To(d,this.m,P)),wo(this.h,b),this.Ua&&ue(d,"TYPE","init"),this.P?(ue(d,"$req",u),ue(d,"SID","null"),b.T=!0,yo(b,d,null)):yo(b,d,u),this.G=2}}else this.G==3&&(o?tl(this,o):this.i.length==0||Mc(this.h)||tl(this))};function tl(o,u){var d;u?d=u.l:d=o.U++;const p=Ct(o.I);ue(p,"SID",o.K),ue(p,"RID",d),ue(p,"AID",o.T),Mr(o,p),o.m&&o.o&&To(p,o.m,o.o),d=new Bt(o,o.j,d,o.B+1),o.m===null&&(d.H=o.o),u&&(o.i=u.D.concat(o.i)),u=nl(o,d,1e3),d.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),wo(o.h,d),yo(d,p,u)}function Mr(o,u){o.H&&Z(o.H,function(d,p){ue(u,p,d)}),o.l&&Uc({},function(d,p){ue(u,p,d)})}function nl(o,u,d){d=Math.min(o.i.length,d);var p=o.l?m(o.l.Na,o.l,o):null;e:{var b=o.i;let P=-1;for(;;){const O=["count="+d];P==-1?0<d?(P=b[0].g,O.push("ofs="+P)):P=0:O.push("ofs="+P);let ce=!0;for(let xe=0;xe<d;xe++){let se=b[xe].g;const He=b[xe].map;if(se-=P,0>se)P=Math.max(0,b[xe].g-100),ce=!1;else try{fp(He,O,"req"+se+"_")}catch{p&&p(He)}}if(ce){p=O.join("&");break e}}}return o=o.i.splice(0,d),u.D=o,p}function rl(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;Er||fc(),Ir||(Er(),Ir=!0),ro.add(u,o),o.v=0}}function bo(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Sr(m(o.Fa,o),ol(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,sl(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Sr(m(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Xe(10),xs(this),sl(this))};function So(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function sl(o){o.g=new Bt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=Ct(o.qa);ue(u,"RID","rpc"),ue(u,"SID",o.K),ue(u,"AID",o.T),ue(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&ue(u,"TO",o.ja),ue(u,"TYPE","xmlhttp"),Mr(o,u),o.m&&o.o&&To(u,o.m,o.o),o.L&&(o.g.I=o.L);var d=o.g;o=o.ia,d.L=1,d.v=Ns(Ct(u)),d.m=null,d.P=!0,kc(d,o)}n.Za=function(){this.C!=null&&(this.C=null,xs(this),bo(this),Xe(19))};function Us(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function il(o,u){var d=null;if(o.g==u){Us(o),So(o),o.g=null;var p=2}else if(Io(o.h,u))d=u.D,xc(o.h,u),p=1;else return;if(o.G!=0){if(u.o)if(p==1){d=u.m?u.m.length:0,u=Date.now()-u.F;var b=o.B;p=Rs(),Ye(p,new Rc(p,d)),Fs(o)}else rl(o);else if(b=u.s,b==3||b==0&&0<u.X||!(p==1&&_p(o,u)||p==2&&bo(o)))switch(d&&0<d.length&&(u=o.h,u.i=u.i.concat(d)),b){case 1:Tn(o,5);break;case 4:Tn(o,10);break;case 3:Tn(o,6);break;default:Tn(o,2)}}}function ol(o,u){let d=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(d*=2),d*u}function Tn(o,u){if(o.j.info("Error code "+u),u==2){var d=m(o.fb,o),p=o.Xa;const b=!p;p=new wn(p||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||ks(p,"https"),Ns(p),b?up(p.toString(),d):hp(p.toString(),d)}else Xe(2);o.G=0,o.l&&o.l.sa(u),al(o),el(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Xe(2)):(this.j.info("Failed to ping google.com"),Xe(1))};function al(o){if(o.G=0,o.ka=[],o.l){const u=Fc(o.h);(u.length!=0||o.i.length!=0)&&(R(o.ka,u),R(o.ka,o.i),o.h.i.length=0,S(o.i),o.i.length=0),o.l.ra()}}function cl(o,u,d){var p=d instanceof wn?Ct(d):new wn(d);if(p.g!="")u&&(p.g=u+"."+p.g),Vs(p,p.s);else{var b=c.location;p=b.protocol,u=u?u+"."+b.hostname:b.hostname,b=+b.port;var P=new wn(null);p&&ks(P,p),u&&(P.g=u),b&&Vs(P,b),d&&(P.l=d),p=P}return d=o.D,u=o.ya,d&&u&&ue(p,d,u),ue(p,"VER",o.la),Mr(o,p),p}function ll(o,u,d){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new Ee(new Os({eb:d})):new Ee(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function ul(){}n=ul.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function qs(){}qs.prototype.g=function(o,u){return new ot(o,u)};function ot(o,u){ze.call(this),this.g=new Zc(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!F(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!F(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new qn(this)}C(ot,ze),ot.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},ot.prototype.close=function(){Ao(this.g)},ot.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var d={};d.__data__=o,o=d}else this.u&&(d={},d.__data__=ho(o),o=d);u.i.push(new ep(u.Ya++,o)),u.G==3&&Fs(u)},ot.prototype.N=function(){this.g.l=null,delete this.j,Ao(this.g),delete this.g,ot.aa.N.call(this)};function hl(o){po.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(const d in u){o=d;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}C(hl,po);function dl(){mo.call(this),this.status=1}C(dl,mo);function qn(o){this.g=o}C(qn,ul),qn.prototype.ua=function(){Ye(this.g,"a")},qn.prototype.ta=function(o){Ye(this.g,new hl(o))},qn.prototype.sa=function(o){Ye(this.g,new dl)},qn.prototype.ra=function(){Ye(this.g,"b")},qs.prototype.createWebChannel=qs.prototype.g,ot.prototype.send=ot.prototype.o,ot.prototype.open=ot.prototype.m,ot.prototype.close=ot.prototype.close,uh=function(){return new qs},lh=function(){return Rs()},ch=En,zo={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Cs.NO_ERROR=0,Cs.TIMEOUT=8,Cs.HTTP_ERROR=6,Ks=Cs,Cc.COMPLETE="complete",ah=Cc,Tc.EventType=Ar,Ar.OPEN="a",Ar.CLOSE="b",Ar.ERROR="c",Ar.MESSAGE="d",ze.prototype.listen=ze.prototype.K,Ur=Tc,Ee.prototype.listenOnce=Ee.prototype.L,Ee.prototype.getLastError=Ee.prototype.Ka,Ee.prototype.getLastErrorCode=Ee.prototype.Ba,Ee.prototype.getStatus=Ee.prototype.Z,Ee.prototype.getResponseJson=Ee.prototype.Oa,Ee.prototype.getResponseText=Ee.prototype.oa,Ee.prototype.send=Ee.prototype.ea,Ee.prototype.setWithCredentials=Ee.prototype.Ha,oh=Ee}).apply(typeof Bs<"u"?Bs:typeof self<"u"?self:typeof window<"u"?window:{});const bl="@firebase/firestore",Sl="4.8.0";/**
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
 */class Qe{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Qe.UNAUTHENTICATED=new Qe(null),Qe.GOOGLE_CREDENTIALS=new Qe("google-credentials-uid"),Qe.FIRST_PARTY=new Qe("first-party-uid"),Qe.MOCK_USER=new Qe("mock-user");/**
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
 */const Dn=new ha("@firebase/firestore");function Bn(){return Dn.logLevel}function x(n,...e){if(Dn.logLevel<=J.DEBUG){const t=e.map(pa);Dn.debug(`Firestore (${fr}): ${n}`,...t)}}function Mt(n,...e){if(Dn.logLevel<=J.ERROR){const t=e.map(pa);Dn.error(`Firestore (${fr}): ${n}`,...t)}}function cn(n,...e){if(Dn.logLevel<=J.WARN){const t=e.map(pa);Dn.warn(`Firestore (${fr}): ${n}`,...t)}}function pa(n){if(typeof n=="string")return n;try{/**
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
 */function $(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,hh(n,r,t)}function hh(n,e,t){let r=`FIRESTORE (${fr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Mt(r),new Error(r)}function re(n,e,t,r){let s="Unexpected state";typeof t=="string"?s=t:r=t,n||hh(e,s,r)}function G(n,e){return n}/**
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
 */const D={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class N extends Ft{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class It{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class dh{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class tg{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Qe.UNAUTHENTICATED)))}shutdown(){}}class ng{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class rg{constructor(e){this.t=e,this.currentUser=Qe.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){re(this.o===void 0,42304);let r=this.i;const s=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let i=new It;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new It,e.enqueueRetryable((()=>s(this.currentUser)))};const a=()=>{const l=i;e.enqueueRetryable((async()=>{await l.promise,await s(this.currentUser)}))},c=l=>{x("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(x("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new It)}}),0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(x("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(re(typeof r.accessToken=="string",31837,{l:r}),new dh(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return re(e===null||typeof e=="string",2055,{h:e}),new Qe(e)}}class sg{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Qe.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class ig{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new sg(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Qe.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Rl{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class og{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,ut(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){re(this.o===void 0,3512);const r=i=>{i.error!=null&&x("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const a=i.token!==this.m;return this.m=i.token,x("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>r(i)))};const s=i=>{x("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):x("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Rl(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(re(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Rl(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function ag(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */function fh(){return new TextEncoder}/**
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
 */class ma{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=ag(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%62))}return r}}function Q(n,e){return n<e?-1:n>e?1:0}function Ho(n,e){let t=0;for(;t<n.length&&t<e.length;){const r=n.codePointAt(t),s=e.codePointAt(t);if(r!==s){if(r<128&&s<128)return Q(r,s);{const i=fh(),a=cg(i.encode(Cl(n,t)),i.encode(Cl(e,t)));return a!==0?a:Q(r,s)}}t+=r>65535?2:1}return Q(n.length,e.length)}function Cl(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function cg(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return Q(n[t],e[t]);return Q(n.length,e.length)}function sr(n,e,t){return n.length===e.length&&n.every(((r,s)=>t(r,e[s])))}/**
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
 */const Pl="__name__";class Et{constructor(e,t,r){t===void 0?t=0:t>e.length&&$(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&$(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Et.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Et?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=Et.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return Q(e.length,t.length)}static compareSegments(e,t){const r=Et.isNumericId(e),s=Et.isNumericId(t);return r&&!s?-1:!r&&s?1:r&&s?Et.extractNumericId(e).compare(Et.extractNumericId(t)):Ho(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return rn.fromString(e.substring(4,e.length-2))}}class oe extends Et{construct(e,t,r){return new oe(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new N(D.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((s=>s.length>0)))}return new oe(t)}static emptyPath(){return new oe([])}}const lg=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Ue extends Et{construct(e,t,r){return new Ue(e,t,r)}static isValidIdentifier(e){return lg.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Ue.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Pl}static keyField(){return new Ue([Pl])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new N(D.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let a=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new N(D.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new N(D.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else c==="`"?(a=!a,s++):c!=="."||a?(r+=c,s++):(i(),s++)}if(i(),a)throw new N(D.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Ue(t)}static emptyPath(){return new Ue([])}}/**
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
 */class q{constructor(e){this.path=e}static fromPath(e){return new q(oe.fromString(e))}static fromName(e){return new q(oe.fromString(e).popFirst(5))}static empty(){return new q(oe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&oe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return oe.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new q(new oe(e.slice()))}}/**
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
 */function ph(n,e,t){if(!t)throw new N(D.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function ug(n,e,t,r){if(e===!0&&r===!0)throw new N(D.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Dl(n){if(!q.isDocumentKey(n))throw new N(D.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function kl(n){if(q.isDocumentKey(n))throw new N(D.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function mh(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Li(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":$(12329,{type:typeof n})}function ft(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new N(D.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Li(n);throw new N(D.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function De(n,e){const t={typeString:n};return e&&(t.value=e),t}function ls(n,e){if(!mh(n))throw new N(D.INVALID_ARGUMENT,"JSON must be an object");let t;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}const a=n[r];if(s&&typeof a!==s){t=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&a!==i.value){t=`Expected '${r}' field to equal '${i.value}'`;break}}if(t)throw new N(D.INVALID_ARGUMENT,t);return!0}/**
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
 */const Vl=-62135596800,Nl=1e6;class he{static now(){return he.fromMillis(Date.now())}static fromDate(e){return he.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Nl);return new he(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new N(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new N(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Vl)throw new N(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new N(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Nl}_compareTo(e){return this.seconds===e.seconds?Q(this.nanoseconds,e.nanoseconds):Q(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:he._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ls(e,he._jsonSchema))return new he(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Vl;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}he._jsonSchemaVersion="firestore/timestamp/1.0",he._jsonSchema={type:De("string",he._jsonSchemaVersion),seconds:De("number"),nanoseconds:De("number")};/**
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
 */class H{static fromTimestamp(e){return new H(e)}static min(){return new H(new he(0,0))}static max(){return new H(new he(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Yr=-1;function hg(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=H.fromTimestamp(r===1e9?new he(t+1,0):new he(t,r));return new ln(s,q.empty(),e)}function dg(n){return new ln(n.readTime,n.key,Yr)}class ln{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new ln(H.min(),q.empty(),Yr)}static max(){return new ln(H.max(),q.empty(),Yr)}}function fg(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=q.comparator(n.documentKey,e.documentKey),t!==0?t:Q(n.largestBatchId,e.largestBatchId))}/**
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
 */const pg="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class mg{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function pr(n){if(n.code!==D.FAILED_PRECONDITION||n.message!==pg)throw n;x("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class V{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&$(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new V(((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof V?t:V.resolve(t)}catch(t){return V.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):V.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):V.reject(t)}static resolve(e){return new V(((t,r)=>{t(e)}))}static reject(e){return new V(((t,r)=>{r(e)}))}static waitFor(e){return new V(((t,r)=>{let s=0,i=0,a=!1;e.forEach((c=>{++s,c.next((()=>{++i,a&&i===s&&t()}),(l=>r(l)))})),a=!0,i===s&&t()}))}static or(e){let t=V.resolve(!1);for(const r of e)t=t.next((s=>s?V.resolve(s):r()));return t}static forEach(e,t){const r=[];return e.forEach(((s,i)=>{r.push(t.call(this,s,i))})),this.waitFor(r)}static mapArray(e,t){return new V(((r,s)=>{const i=e.length,a=new Array(i);let c=0;for(let l=0;l<i;l++){const h=l;t(e[h]).next((f=>{a[h]=f,++c,c===i&&r(a)}),(f=>s(f)))}}))}static doWhile(e,t){return new V(((r,s)=>{const i=()=>{e()===!0?t().next((()=>{i()}),s):r()};i()}))}}function gg(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function mr(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class xi{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}xi.ue=-1;/**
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
 */const ga=-1;function us(n){return n==null}function ui(n){return n===0&&1/n==-1/0}function _g(n){return typeof n=="number"&&Number.isInteger(n)&&!ui(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const gh="";function yg(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Ol(e)),e=vg(n.get(t),e);return Ol(e)}function vg(n,e){let t=e;const r=n.length;for(let s=0;s<r;s++){const i=n.charAt(s);switch(i){case"\0":t+="";break;case gh:t+="";break;default:t+=i}}return t}function Ol(n){return n+gh+""}/**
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
 */function Ml(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function mn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function _h(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class ve{constructor(e,t){this.comparator=e,this.root=t||Fe.EMPTY}insert(e,t){return new ve(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Fe.BLACK,null,null))}remove(e){return new ve(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Fe.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new $s(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new $s(this.root,e,this.comparator,!1)}getReverseIterator(){return new $s(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new $s(this.root,e,this.comparator,!0)}}class $s{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Fe{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??Fe.RED,this.left=s??Fe.EMPTY,this.right=i??Fe.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new Fe(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Fe.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return Fe.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Fe.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Fe.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw $(43730,{key:this.key,value:this.value});if(this.right.isRed())throw $(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw $(27949);return e+(this.isRed()?0:1)}}Fe.EMPTY=null,Fe.RED=!0,Fe.BLACK=!1;Fe.EMPTY=new class{constructor(){this.size=0}get key(){throw $(57766)}get value(){throw $(16141)}get color(){throw $(16727)}get left(){throw $(29726)}get right(){throw $(36894)}copy(e,t,r,s,i){return this}insert(e,t,r){return new Fe(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Ne{constructor(e){this.comparator=e,this.data=new ve(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Ll(this.data.getIterator())}getIteratorFrom(e){return new Ll(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof Ne)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new Ne(this.comparator);return t.data=e,t}}class Ll{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class ct{constructor(e){this.fields=e,e.sort(Ue.comparator)}static empty(){return new ct([])}unionWith(e){let t=new Ne(Ue.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new ct(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return sr(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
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
 */class yh extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class je{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new yh("Invalid base64 string: "+i):i}})(e);return new je(t)}static fromUint8Array(e){const t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new je(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Q(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}je.EMPTY_BYTE_STRING=new je("");const Eg=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function un(n){if(re(!!n,39018),typeof n=="string"){let e=0;const t=Eg.exec(n);if(re(!!t,46558,{timestamp:n}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Te(n.seconds),nanos:Te(n.nanos)}}function Te(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function hn(n){return typeof n=="string"?je.fromBase64String(n):je.fromUint8Array(n)}/**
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
 */const vh="server_timestamp",Eh="__type__",Ih="__previous_value__",wh="__local_write_time__";function Fi(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Eh])===null||t===void 0?void 0:t.stringValue)===vh}function Ui(n){const e=n.mapValue.fields[Ih];return Fi(e)?Ui(e):e}function Xr(n){const e=un(n.mapValue.fields[wh].timestampValue);return new he(e.seconds,e.nanos)}/**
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
 */class Ig{constructor(e,t,r,s,i,a,c,l,h,f){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=h,this.isUsingEmulator=f}}const hi="(default)";class Zr{constructor(e,t){this.projectId=e,this.database=t||hi}static empty(){return new Zr("","")}get isDefaultDatabase(){return this.database===hi}isEqual(e){return e instanceof Zr&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const Th="__type__",wg="__max__",zs={mapValue:{}},Ah="__vector__",di="value";function dn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Fi(n)?4:Ag(n)?9007199254740991:Tg(n)?10:11:$(28295,{value:n})}function Rt(n,e){if(n===e)return!0;const t=dn(n);if(t!==dn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Xr(n).isEqual(Xr(e));case 3:return(function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const a=un(s.timestampValue),c=un(i.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(s,i){return hn(s.bytesValue).isEqual(hn(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(s,i){return Te(s.geoPointValue.latitude)===Te(i.geoPointValue.latitude)&&Te(s.geoPointValue.longitude)===Te(i.geoPointValue.longitude)})(n,e);case 2:return(function(s,i){if("integerValue"in s&&"integerValue"in i)return Te(s.integerValue)===Te(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const a=Te(s.doubleValue),c=Te(i.doubleValue);return a===c?ui(a)===ui(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return sr(n.arrayValue.values||[],e.arrayValue.values||[],Rt);case 10:case 11:return(function(s,i){const a=s.mapValue.fields||{},c=i.mapValue.fields||{};if(Ml(a)!==Ml(c))return!1;for(const l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!Rt(a[l],c[l])))return!1;return!0})(n,e);default:return $(52216,{left:n})}}function es(n,e){return(n.values||[]).find((t=>Rt(t,e)))!==void 0}function ir(n,e){if(n===e)return 0;const t=dn(n),r=dn(e);if(t!==r)return Q(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return Q(n.booleanValue,e.booleanValue);case 2:return(function(i,a){const c=Te(i.integerValue||i.doubleValue),l=Te(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return xl(n.timestampValue,e.timestampValue);case 4:return xl(Xr(n),Xr(e));case 5:return Ho(n.stringValue,e.stringValue);case 6:return(function(i,a){const c=hn(i),l=hn(a);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(i,a){const c=i.split("/"),l=a.split("/");for(let h=0;h<c.length&&h<l.length;h++){const f=Q(c[h],l[h]);if(f!==0)return f}return Q(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,a){const c=Q(Te(i.latitude),Te(a.latitude));return c!==0?c:Q(Te(i.longitude),Te(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Fl(n.arrayValue,e.arrayValue);case 10:return(function(i,a){var c,l,h,f;const _=i.fields||{},m=a.fields||{},w=(c=_[di])===null||c===void 0?void 0:c.arrayValue,C=(l=m[di])===null||l===void 0?void 0:l.arrayValue,S=Q(((h=w==null?void 0:w.values)===null||h===void 0?void 0:h.length)||0,((f=C==null?void 0:C.values)===null||f===void 0?void 0:f.length)||0);return S!==0?S:Fl(w,C)})(n.mapValue,e.mapValue);case 11:return(function(i,a){if(i===zs.mapValue&&a===zs.mapValue)return 0;if(i===zs.mapValue)return 1;if(a===zs.mapValue)return-1;const c=i.fields||{},l=Object.keys(c),h=a.fields||{},f=Object.keys(h);l.sort(),f.sort();for(let _=0;_<l.length&&_<f.length;++_){const m=Ho(l[_],f[_]);if(m!==0)return m;const w=ir(c[l[_]],h[f[_]]);if(w!==0)return w}return Q(l.length,f.length)})(n.mapValue,e.mapValue);default:throw $(23264,{le:t})}}function xl(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Q(n,e);const t=un(n),r=un(e),s=Q(t.seconds,r.seconds);return s!==0?s:Q(t.nanos,r.nanos)}function Fl(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=ir(t[s],r[s]);if(i)return i}return Q(t.length,r.length)}function or(n){return Wo(n)}function Wo(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=un(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return hn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return q.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=Wo(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const a of r)i?i=!1:s+=",",s+=`${a}:${Wo(t.fields[a])}`;return s+"}"})(n.mapValue):$(61005,{value:n})}function Qs(n){switch(dn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Ui(n);return e?16+Qs(e):16;case 5:return 2*n.stringValue.length;case 6:return hn(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((s,i)=>s+Qs(i)),0)})(n.arrayValue);case 10:case 11:return(function(r){let s=0;return mn(r.fields,((i,a)=>{s+=i.length+Qs(a)})),s})(n.mapValue);default:throw $(13486,{value:n})}}function fi(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Go(n){return!!n&&"integerValue"in n}function _a(n){return!!n&&"arrayValue"in n}function Ul(n){return!!n&&"nullValue"in n}function ql(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Js(n){return!!n&&"mapValue"in n}function Tg(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Th])===null||t===void 0?void 0:t.stringValue)===Ah}function Hr(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return mn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Hr(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Hr(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Ag(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===wg}/**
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
 */class et{constructor(e){this.value=e}static empty(){return new et({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Js(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Hr(t)}setAll(e){let t=Ue.emptyPath(),r={},s=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,s),r={},s=[],t=c.popLast()}a?r[c.lastSegment()]=Hr(a):s.push(c.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());Js(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Rt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Js(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){mn(t,((s,i)=>e[s]=i));for(const s of r)delete e[s]}clone(){return new et(Hr(this.value))}}function bh(n){const e=[];return mn(n.fields,((t,r)=>{const s=new Ue([t]);if(Js(r)){const i=bh(r.mapValue).fields;if(i.length===0)e.push(s);else for(const a of i)e.push(s.child(a))}else e.push(s)})),new ct(e)}/**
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
 */class Me{constructor(e,t,r,s,i,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new Me(e,0,H.min(),H.min(),H.min(),et.empty(),0)}static newFoundDocument(e,t,r,s){return new Me(e,1,t,H.min(),r,s,0)}static newNoDocument(e,t){return new Me(e,2,t,H.min(),H.min(),et.empty(),0)}static newUnknownDocument(e,t){return new Me(e,3,t,H.min(),H.min(),et.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(H.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=et.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=et.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=H.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Me&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Me(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class ar{constructor(e,t){this.position=e,this.inclusive=t}}function jl(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],a=n.position[s];if(i.field.isKeyField()?r=q.comparator(q.fromName(a.referenceValue),t.key):r=ir(a,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Bl(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Rt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class pi{constructor(e,t="asc"){this.field=e,this.dir=t}}function bg(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Sh{}class Pe extends Sh{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Rg(e,t,r):t==="array-contains"?new Dg(e,r):t==="in"?new kg(e,r):t==="not-in"?new Vg(e,r):t==="array-contains-any"?new Ng(e,r):new Pe(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Cg(e,r):new Pg(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(ir(t,this.value)):t!==null&&dn(this.value)===dn(t)&&this.matchesComparison(ir(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return $(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class _t extends Sh{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new _t(e,t)}matches(e){return Rh(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function Rh(n){return n.op==="and"}function Ch(n){return Sg(n)&&Rh(n)}function Sg(n){for(const e of n.filters)if(e instanceof _t)return!1;return!0}function Ko(n){if(n instanceof Pe)return n.field.canonicalString()+n.op.toString()+or(n.value);if(Ch(n))return n.filters.map((e=>Ko(e))).join(",");{const e=n.filters.map((t=>Ko(t))).join(",");return`${n.op}(${e})`}}function Ph(n,e){return n instanceof Pe?(function(r,s){return s instanceof Pe&&r.op===s.op&&r.field.isEqual(s.field)&&Rt(r.value,s.value)})(n,e):n instanceof _t?(function(r,s){return s instanceof _t&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce(((i,a,c)=>i&&Ph(a,s.filters[c])),!0):!1})(n,e):void $(19439)}function Dh(n){return n instanceof Pe?(function(t){return`${t.field.canonicalString()} ${t.op} ${or(t.value)}`})(n):n instanceof _t?(function(t){return t.op.toString()+" {"+t.getFilters().map(Dh).join(" ,")+"}"})(n):"Filter"}class Rg extends Pe{constructor(e,t,r){super(e,t,r),this.key=q.fromName(r.referenceValue)}matches(e){const t=q.comparator(e.key,this.key);return this.matchesComparison(t)}}class Cg extends Pe{constructor(e,t){super(e,"in",t),this.keys=kh("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class Pg extends Pe{constructor(e,t){super(e,"not-in",t),this.keys=kh("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function kh(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>q.fromName(r.referenceValue)))}class Dg extends Pe{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return _a(t)&&es(t.arrayValue,this.value)}}class kg extends Pe{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&es(this.value.arrayValue,t)}}class Vg extends Pe{constructor(e,t){super(e,"not-in",t)}matches(e){if(es(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!es(this.value.arrayValue,t)}}class Ng extends Pe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!_a(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>es(this.value.arrayValue,r)))}}/**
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
 */class Og{constructor(e,t=null,r=[],s=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=a,this.endAt=c,this.Pe=null}}function $l(n,e=null,t=[],r=[],s=null,i=null,a=null){return new Og(n,e,t,r,s,i,a)}function ya(n){const e=G(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Ko(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(i){return i.field.canonicalString()+i.dir})(r))).join(","),us(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>or(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>or(r))).join(",")),e.Pe=t}return e.Pe}function va(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!bg(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Ph(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Bl(n.startAt,e.startAt)&&Bl(n.endAt,e.endAt)}function Qo(n){return q.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class gr{constructor(e,t=null,r=[],s=[],i=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function Mg(n,e,t,r,s,i,a,c){return new gr(n,e,t,r,s,i,a,c)}function Ea(n){return new gr(n)}function zl(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Ia(n){return n.collectionGroup!==null}function Jn(n){const e=G(n);if(e.Te===null){e.Te=[];const t=new Set;for(const i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Ne(Ue.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((h=>{h.isInequality()&&(c=c.add(h.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new pi(i,r))})),t.has(Ue.keyField().canonicalString())||e.Te.push(new pi(Ue.keyField(),r))}return e.Te}function wt(n){const e=G(n);return e.Ie||(e.Ie=Lg(e,Jn(n))),e.Ie}function Lg(n,e){if(n.limitType==="F")return $l(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((s=>{const i=s.dir==="desc"?"asc":"desc";return new pi(s.field,i)}));const t=n.endAt?new ar(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new ar(n.startAt.position,n.startAt.inclusive):null;return $l(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Jo(n,e){const t=n.filters.concat([e]);return new gr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function mi(n,e,t){return new gr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function qi(n,e){return va(wt(n),wt(e))&&n.limitType===e.limitType}function Vh(n){return`${ya(wt(n))}|lt:${n.limitType}`}function $n(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((s=>Dh(s))).join(", ")}]`),us(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((s=>or(s))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((s=>or(s))).join(",")),`Target(${r})`})(wt(n))}; limitType=${n.limitType})`}function ji(n,e){return e.isFoundDocument()&&(function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):q.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(const i of Jn(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(a,c,l){const h=jl(a,c,l);return a.inclusive?h<=0:h<0})(r.startAt,Jn(r),s)||r.endAt&&!(function(a,c,l){const h=jl(a,c,l);return a.inclusive?h>=0:h>0})(r.endAt,Jn(r),s))})(n,e)}function xg(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Nh(n){return(e,t)=>{let r=!1;for(const s of Jn(n)){const i=Fg(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function Fg(n,e,t){const r=n.field.isKeyField()?q.comparator(e.key,t.key):(function(i,a,c){const l=a.data.field(i),h=c.data.field(i);return l!==null&&h!==null?ir(l,h):$(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return $(19790,{direction:n.dir})}}/**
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
 */class On{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){mn(this.inner,((t,r)=>{for(const[s,i]of r)e(s,i)}))}isEmpty(){return _h(this.inner)}size(){return this.innerSize}}/**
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
 */const Ug=new ve(q.comparator);function Lt(){return Ug}const Oh=new ve(q.comparator);function qr(...n){let e=Oh;for(const t of n)e=e.insert(t.key,t);return e}function Mh(n){let e=Oh;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Rn(){return Wr()}function Lh(){return Wr()}function Wr(){return new On((n=>n.toString()),((n,e)=>n.isEqual(e)))}const qg=new ve(q.comparator),jg=new Ne(q.comparator);function Y(...n){let e=jg;for(const t of n)e=e.add(t);return e}const Bg=new Ne(Q);function $g(){return Bg}/**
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
 */function wa(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ui(e)?"-0":e}}function xh(n){return{integerValue:""+n}}function zg(n,e){return _g(e)?xh(e):wa(n,e)}/**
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
 */class Bi{constructor(){this._=void 0}}function Hg(n,e,t){return n instanceof ts?(function(s,i){const a={fields:{[Eh]:{stringValue:vh},[wh]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Fi(i)&&(i=Ui(i)),i&&(a.fields[Ih]=i),{mapValue:a}})(t,e):n instanceof ns?Uh(n,e):n instanceof rs?qh(n,e):(function(s,i){const a=Fh(s,i),c=Hl(a)+Hl(s.Ee);return Go(a)&&Go(s.Ee)?xh(c):wa(s.serializer,c)})(n,e)}function Wg(n,e,t){return n instanceof ns?Uh(n,e):n instanceof rs?qh(n,e):t}function Fh(n,e){return n instanceof gi?(function(r){return Go(r)||(function(i){return!!i&&"doubleValue"in i})(r)})(e)?e:{integerValue:0}:null}class ts extends Bi{}class ns extends Bi{constructor(e){super(),this.elements=e}}function Uh(n,e){const t=jh(e);for(const r of n.elements)t.some((s=>Rt(s,r)))||t.push(r);return{arrayValue:{values:t}}}class rs extends Bi{constructor(e){super(),this.elements=e}}function qh(n,e){let t=jh(e);for(const r of n.elements)t=t.filter((s=>!Rt(s,r)));return{arrayValue:{values:t}}}class gi extends Bi{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Hl(n){return Te(n.integerValue||n.doubleValue)}function jh(n){return _a(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class Gg{constructor(e,t){this.field=e,this.transform=t}}function Kg(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof ns&&s instanceof ns||r instanceof rs&&s instanceof rs?sr(r.elements,s.elements,Rt):r instanceof gi&&s instanceof gi?Rt(r.Ee,s.Ee):r instanceof ts&&s instanceof ts})(n.transform,e.transform)}class Qg{constructor(e,t){this.version=e,this.transformResults=t}}class Ve{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Ve}static exists(e){return new Ve(void 0,e)}static updateTime(e){return new Ve(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ys(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class $i{}function Bh(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new ds(n.key,Ve.none()):new hs(n.key,n.data,Ve.none());{const t=n.data,r=et.empty();let s=new Ne(Ue.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?r.delete(i):r.set(i,a),s=s.add(i)}return new gn(n.key,r,new ct(s.toArray()),Ve.none())}}function Jg(n,e,t){n instanceof hs?(function(s,i,a){const c=s.value.clone(),l=Gl(s.fieldTransforms,i,a.transformResults);c.setAll(l),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof gn?(function(s,i,a){if(!Ys(s.precondition,i))return void i.convertToUnknownDocument(a.version);const c=Gl(s.fieldTransforms,i,a.transformResults),l=i.data;l.setAll($h(s)),l.setAll(c),i.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function Gr(n,e,t,r){return n instanceof hs?(function(i,a,c,l){if(!Ys(i.precondition,a))return c;const h=i.value.clone(),f=Kl(i.fieldTransforms,l,a);return h.setAll(f),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof gn?(function(i,a,c,l){if(!Ys(i.precondition,a))return c;const h=Kl(i.fieldTransforms,l,a),f=a.data;return f.setAll($h(i)),f.setAll(h),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((_=>_.field)))})(n,e,t,r):(function(i,a,c){return Ys(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function Yg(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=Fh(r.transform,s||null);i!=null&&(t===null&&(t=et.empty()),t.set(r.field,i))}return t||null}function Wl(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&sr(r,s,((i,a)=>Kg(i,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class hs extends $i{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class gn extends $i{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function $h(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Gl(n,e,t){const r=new Map;re(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let s=0;s<t.length;s++){const i=n[s],a=i.transform,c=e.data.field(i.field);r.set(i.field,Wg(a,c,t[s]))}return r}function Kl(n,e,t){const r=new Map;for(const s of n){const i=s.transform,a=t.data.field(s.field);r.set(s.field,Hg(i,a,e))}return r}class ds extends $i{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class zh extends $i{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Xg{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&Jg(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=Gr(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=Gr(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Lh();return this.mutations.forEach((s=>{const i=e.get(s.key),a=i.overlayedDocument;let c=this.applyToLocalView(a,i.mutatedFields);c=t.has(s.key)?null:c;const l=Bh(a,c);l!==null&&r.set(s.key,l),a.isValidDocument()||a.convertToNoDocument(H.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),Y())}isEqual(e){return this.batchId===e.batchId&&sr(this.mutations,e.mutations,((t,r)=>Wl(t,r)))&&sr(this.baseMutations,e.baseMutations,((t,r)=>Wl(t,r)))}}class Ta{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){re(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let s=(function(){return qg})();const i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,r[a].version);return new Ta(e,t,r,s)}}/**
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
 */class Zg{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class e_{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var Ce,ee;function Hh(n){switch(n){case D.OK:return $(64938);case D.CANCELLED:case D.UNKNOWN:case D.DEADLINE_EXCEEDED:case D.RESOURCE_EXHAUSTED:case D.INTERNAL:case D.UNAVAILABLE:case D.UNAUTHENTICATED:return!1;case D.INVALID_ARGUMENT:case D.NOT_FOUND:case D.ALREADY_EXISTS:case D.PERMISSION_DENIED:case D.FAILED_PRECONDITION:case D.ABORTED:case D.OUT_OF_RANGE:case D.UNIMPLEMENTED:case D.DATA_LOSS:return!0;default:return $(15467,{code:n})}}function Wh(n){if(n===void 0)return Mt("GRPC error has no .code"),D.UNKNOWN;switch(n){case Ce.OK:return D.OK;case Ce.CANCELLED:return D.CANCELLED;case Ce.UNKNOWN:return D.UNKNOWN;case Ce.DEADLINE_EXCEEDED:return D.DEADLINE_EXCEEDED;case Ce.RESOURCE_EXHAUSTED:return D.RESOURCE_EXHAUSTED;case Ce.INTERNAL:return D.INTERNAL;case Ce.UNAVAILABLE:return D.UNAVAILABLE;case Ce.UNAUTHENTICATED:return D.UNAUTHENTICATED;case Ce.INVALID_ARGUMENT:return D.INVALID_ARGUMENT;case Ce.NOT_FOUND:return D.NOT_FOUND;case Ce.ALREADY_EXISTS:return D.ALREADY_EXISTS;case Ce.PERMISSION_DENIED:return D.PERMISSION_DENIED;case Ce.FAILED_PRECONDITION:return D.FAILED_PRECONDITION;case Ce.ABORTED:return D.ABORTED;case Ce.OUT_OF_RANGE:return D.OUT_OF_RANGE;case Ce.UNIMPLEMENTED:return D.UNIMPLEMENTED;case Ce.DATA_LOSS:return D.DATA_LOSS;default:return $(39323,{code:n})}}(ee=Ce||(Ce={}))[ee.OK=0]="OK",ee[ee.CANCELLED=1]="CANCELLED",ee[ee.UNKNOWN=2]="UNKNOWN",ee[ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ee[ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ee[ee.NOT_FOUND=5]="NOT_FOUND",ee[ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",ee[ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",ee[ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",ee[ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ee[ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ee[ee.ABORTED=10]="ABORTED",ee[ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",ee[ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",ee[ee.INTERNAL=13]="INTERNAL",ee[ee.UNAVAILABLE=14]="UNAVAILABLE",ee[ee.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const t_=new rn([4294967295,4294967295],0);function Ql(n){const e=fh().encode(n),t=new ih;return t.update(e),new Uint8Array(t.digest())}function Jl(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new rn([t,r],0),new rn([s,i],0)]}class Aa{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new jr(`Invalid padding: ${t}`);if(r<0)throw new jr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new jr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new jr(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=rn.fromNumber(this.fe)}pe(e,t,r){let s=e.add(t.multiply(rn.fromNumber(r)));return s.compare(t_)===1&&(s=new rn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=Ql(e),[r,s]=Jl(t);for(let i=0;i<this.hashCount;i++){const a=this.pe(r,s,i);if(!this.ye(a))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new Aa(i,s,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;const t=Ql(e),[r,s]=Jl(t);for(let i=0;i<this.hashCount;i++){const a=this.pe(r,s,i);this.we(a)}}we(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class jr extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class zi{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,fs.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new zi(H.min(),s,new ve(Q),Lt(),Y())}}class fs{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new fs(r,t,Y(),Y(),Y())}}/**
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
 */class Xs{constructor(e,t,r,s){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=s}}class Gh{constructor(e,t){this.targetId=e,this.De=t}}class Kh{constructor(e,t,r=je.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class Yl{constructor(){this.ve=0,this.Ce=Xl(),this.Fe=je.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Y(),t=Y(),r=Y();return this.Ce.forEach(((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:$(38017,{changeType:i})}})),new fs(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=Xl()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,re(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class n_{constructor(e){this.We=e,this.Ge=new Map,this.ze=Lt(),this.je=Hs(),this.Je=Hs(),this.He=new ve(Q)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:$(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,s)=>{this.nt(s)&&t(s)}))}it(e){const t=e.targetId,r=e.De.count,s=this.st(t);if(s){const i=s.target;if(Qo(i))if(r===0){const a=new q(i.path);this.Xe(t,a,Me.newNoDocument(a,H.min()))}else re(r===1,20013,{expectedCount:r});else{const a=this.ot(t);if(a!==r){const c=this._t(e),l=c?this.ut(c,e,a):1;if(l!==0){this.rt(t);const h=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let a,c;try{a=hn(r).toUint8Array()}catch(l){if(l instanceof yh)return cn("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Aa(a,s,i)}catch(l){return cn(l instanceof jr?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.fe===0?null:c}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){const r=this.We.getRemoteKeysForTarget(t);let s=0;return r.forEach((i=>{const a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,i,null),s++)})),s}Pt(e){const t=new Map;this.Ge.forEach(((i,a)=>{const c=this.st(a);if(c){if(i.current&&Qo(c.target)){const l=new q(c.target.path);this.Tt(l).has(a)||this.It(a,l)||this.Xe(a,l,Me.newNoDocument(l,e))}i.Ne&&(t.set(a,i.Le()),i.ke())}}));let r=Y();this.Je.forEach(((i,a)=>{let c=!0;a.forEachWhile((l=>{const h=this.st(l);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(i))})),this.ze.forEach(((i,a)=>a.setReadTime(e)));const s=new zi(e,t,this.He,this.ze,r);return this.ze=Lt(),this.je=Hs(),this.Je=Hs(),this.He=new ve(Q),s}Ze(e,t){if(!this.nt(e))return;const r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;const s=this.tt(e);this.It(e,t)?s.qe(t,1):s.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Yl,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Ne(Q),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Ne(Q),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||x("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Yl),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function Hs(){return new ve(q.comparator)}function Xl(){return new ve(q.comparator)}const r_={asc:"ASCENDING",desc:"DESCENDING"},s_={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},i_={and:"AND",or:"OR"};class o_{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Yo(n,e){return n.useProto3Json||us(e)?e:{value:e}}function _i(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Qh(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function a_(n,e){return _i(n,e.toTimestamp())}function lt(n){return re(!!n,49232),H.fromTimestamp((function(t){const r=un(t);return new he(r.seconds,r.nanos)})(n))}function ba(n,e){return Xo(n,e).canonicalString()}function Xo(n,e){const t=(function(s){return new oe(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Jh(n){const e=oe.fromString(n);return re(nd(e),10190,{key:e.toString()}),e}function yi(n,e){return ba(n.databaseId,e.path)}function Kr(n,e){const t=Jh(e);if(t.get(1)!==n.databaseId.projectId)throw new N(D.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new N(D.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new q(Xh(t))}function Yh(n,e){return ba(n.databaseId,e)}function c_(n){const e=Jh(n);return e.length===4?oe.emptyPath():Xh(e)}function Zo(n){return new oe(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Xh(n){return re(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Zl(n,e,t){return{name:yi(n,e),fields:t.value.mapValue.fields}}function l_(n,e){return"found"in e?(function(r,s){re(!!s.found,43571),s.found.name,s.found.updateTime;const i=Kr(r,s.found.name),a=lt(s.found.updateTime),c=s.found.createTime?lt(s.found.createTime):H.min(),l=new et({mapValue:{fields:s.found.fields}});return Me.newFoundDocument(i,a,c,l)})(n,e):"missing"in e?(function(r,s){re(!!s.missing,3894),re(!!s.readTime,22933);const i=Kr(r,s.missing),a=lt(s.readTime);return Me.newNoDocument(i,a)})(n,e):$(7234,{result:e})}function u_(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:$(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(h,f){return h.useProto3Json?(re(f===void 0||typeof f=="string",58123),je.fromBase64String(f||"")):(re(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),je.fromUint8Array(f||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(h){const f=h.code===void 0?D.UNKNOWN:Wh(h.code);return new N(f,h.message||"")})(a);t=new Kh(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Kr(n,r.document.name),i=lt(r.document.updateTime),a=r.document.createTime?lt(r.document.createTime):H.min(),c=new et({mapValue:{fields:r.document.fields}}),l=Me.newFoundDocument(s,i,a,c),h=r.targetIds||[],f=r.removedTargetIds||[];t=new Xs(h,f,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Kr(n,r.document),i=r.readTime?lt(r.readTime):H.min(),a=Me.newNoDocument(s,i),c=r.removedTargetIds||[];t=new Xs([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Kr(n,r.document),i=r.removedTargetIds||[];t=new Xs([],i,s,null)}else{if(!("filter"in e))return $(11601,{At:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,a=new e_(s,i),c=r.targetId;t=new Gh(c,a)}}return t}function Zh(n,e){let t;if(e instanceof hs)t={update:Zl(n,e.key,e.value)};else if(e instanceof ds)t={delete:yi(n,e.key)};else if(e instanceof gn)t={update:Zl(n,e.key,e.data),updateMask:v_(e.fieldMask)};else{if(!(e instanceof zh))return $(16599,{Rt:e.type});t={verify:yi(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(i,a){const c=a.transform;if(c instanceof ts)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof ns)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof rs)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof gi)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw $(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:a_(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:$(27497)})(n,e.precondition)),t}function h_(n,e){return n&&n.length>0?(re(e!==void 0,14353),n.map((t=>(function(s,i){let a=s.updateTime?lt(s.updateTime):lt(i);return a.isEqual(H.min())&&(a=lt(i)),new Qg(a,s.transformResults||[])})(t,e)))):[]}function d_(n,e){return{documents:[Yh(n,e.path)]}}function f_(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Yh(n,s);const i=(function(h){if(h.length!==0)return td(_t.create(h,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const a=(function(h){if(h.length!==0)return h.map((f=>(function(m){return{field:zn(m.field),direction:g_(m.dir)}})(f)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const c=Yo(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{Vt:t,parent:s}}function p_(n){let e=c_(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){re(r===1,65062);const f=t.from[0];f.allDescendants?s=f.collectionId:e=e.child(f.collectionId)}let i=[];t.where&&(i=(function(_){const m=ed(_);return m instanceof _t&&Ch(m)?m.getFilters():[m]})(t.where));let a=[];t.orderBy&&(a=(function(_){return _.map((m=>(function(C){return new pi(Hn(C.field),(function(R){switch(R){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(C.direction))})(m)))})(t.orderBy));let c=null;t.limit&&(c=(function(_){let m;return m=typeof _=="object"?_.value:_,us(m)?null:m})(t.limit));let l=null;t.startAt&&(l=(function(_){const m=!!_.before,w=_.values||[];return new ar(w,m)})(t.startAt));let h=null;return t.endAt&&(h=(function(_){const m=!_.before,w=_.values||[];return new ar(w,m)})(t.endAt)),Mg(e,s,a,i,c,"F",l,h)}function m_(n,e){const t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return $(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function ed(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=Hn(t.unaryFilter.field);return Pe.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Hn(t.unaryFilter.field);return Pe.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Hn(t.unaryFilter.field);return Pe.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=Hn(t.unaryFilter.field);return Pe.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return $(61313);default:return $(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Pe.create(Hn(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return $(58110);default:return $(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return _t.create(t.compositeFilter.filters.map((r=>ed(r))),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return $(1026)}})(t.compositeFilter.op))})(n):$(30097,{filter:n})}function g_(n){return r_[n]}function __(n){return s_[n]}function y_(n){return i_[n]}function zn(n){return{fieldPath:n.canonicalString()}}function Hn(n){return Ue.fromServerFormat(n.fieldPath)}function td(n){return n instanceof Pe?(function(t){if(t.op==="=="){if(ql(t.value))return{unaryFilter:{field:zn(t.field),op:"IS_NAN"}};if(Ul(t.value))return{unaryFilter:{field:zn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(ql(t.value))return{unaryFilter:{field:zn(t.field),op:"IS_NOT_NAN"}};if(Ul(t.value))return{unaryFilter:{field:zn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:zn(t.field),op:__(t.op),value:t.value}}})(n):n instanceof _t?(function(t){const r=t.getFilters().map((s=>td(s)));return r.length===1?r[0]:{compositeFilter:{op:y_(t.op),filters:r}}})(n):$(54877,{filter:n})}function v_(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function nd(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class Xt{constructor(e,t,r,s,i=H.min(),a=H.min(),c=je.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new Xt(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Xt(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Xt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Xt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class E_{constructor(e){this.gt=e}}function I_(n){const e=p_({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?mi(e,e.limit,"L"):e}/**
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
 */class w_{constructor(){this.Dn=new T_}addToCollectionParentIndex(e,t){return this.Dn.add(t),V.resolve()}getCollectionParents(e,t){return V.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return V.resolve()}deleteFieldIndex(e,t){return V.resolve()}deleteAllFieldIndexes(e){return V.resolve()}createTargetIndexes(e,t){return V.resolve()}getDocumentsMatchingTarget(e,t){return V.resolve(null)}getIndexType(e,t){return V.resolve(0)}getFieldIndexes(e,t){return V.resolve([])}getNextCollectionGroupToUpdate(e){return V.resolve(null)}getMinOffset(e,t){return V.resolve(ln.min())}getMinOffsetFromCollectionGroup(e,t){return V.resolve(ln.min())}updateCollectionGroup(e,t,r){return V.resolve()}updateIndexEntries(e,t){return V.resolve()}}class T_{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new Ne(oe.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Ne(oe.comparator)).toArray()}}/**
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
 */const eu={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},rd=41943040;class st{static withCacheSize(e){return new st(e,st.DEFAULT_COLLECTION_PERCENTILE,st.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}}/**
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
 */st.DEFAULT_COLLECTION_PERCENTILE=10,st.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,st.DEFAULT=new st(rd,st.DEFAULT_COLLECTION_PERCENTILE,st.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),st.DISABLED=new st(-1,0,0);/**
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
 */class cr{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new cr(0)}static ur(){return new cr(-1)}}/**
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
 */const tu="LruGarbageCollector",A_=1048576;function nu([n,e],[t,r]){const s=Q(n,t);return s===0?Q(e,r):s}class b_{constructor(e){this.Tr=e,this.buffer=new Ne(nu),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();nu(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class S_{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){x(tu,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){mr(t)?x(tu,"Ignoring IndexedDB error during garbage collection: ",t):await pr(t)}await this.Rr(3e5)}))}}class R_{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return V.resolve(xi.ue);const r=new b_(t);return this.Vr.forEachTarget(e,(s=>r.Er(s.sequenceNumber))).next((()=>this.Vr.gr(e,(s=>r.Er(s))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(x("LruGarbageCollector","Garbage collection skipped; disabled"),V.resolve(eu)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(x("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),eu):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,s,i,a,c,l,h;const f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((_=>(_>this.params.maximumSequenceNumbersToCollect?(x("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${_}`),s=this.params.maximumSequenceNumbersToCollect):s=_,a=Date.now(),this.nthSequenceNumber(e,s)))).next((_=>(r=_,c=Date.now(),this.removeTargets(e,r,t)))).next((_=>(i=_,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((_=>(h=Date.now(),Bn()<=J.DEBUG&&x("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-f}ms
	Determined least recently used ${s} in `+(c-a)+`ms
	Removed ${i} targets in `+(l-c)+`ms
	Removed ${_} documents in `+(h-l)+`ms
Total Duration: ${h-f}ms`),V.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:_}))))}}function C_(n,e){return new R_(n,e)}/**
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
 */class P_{constructor(){this.changes=new On((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Me.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?V.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class D_{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class k_{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((s=>(r=s,this.remoteDocumentCache.getEntry(e,t)))).next((s=>(r!==null&&Gr(r.mutation,s,ct.empty(),he.now()),s)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,Y()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=Y()){const s=Rn();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,r).next((i=>{let a=qr();return i.forEach(((c,l)=>{a=a.insert(c,l.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const r=Rn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,Y())))}populateOverlays(e,t,r){const s=[];return r.forEach((i=>{t.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(e,s).next((i=>{i.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,s){let i=Lt();const a=Wr(),c=(function(){return Wr()})();return t.forEach(((l,h)=>{const f=r.get(h.key);s.has(h.key)&&(f===void 0||f.mutation instanceof gn)?i=i.insert(h.key,h):f!==void 0?(a.set(h.key,f.mutation.getFieldMask()),Gr(f.mutation,h,f.mutation.getFieldMask(),he.now())):a.set(h.key,ct.empty())})),this.recalculateAndSaveOverlays(e,i).next((l=>(l.forEach(((h,f)=>a.set(h,f))),t.forEach(((h,f)=>{var _;return c.set(h,new D_(f,(_=a.get(h))!==null&&_!==void 0?_:null))})),c)))}recalculateAndSaveOverlays(e,t){const r=Wr();let s=new ve(((a,c)=>a-c)),i=Y();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const c of a)c.keys().forEach((l=>{const h=t.get(l);if(h===null)return;let f=r.get(l)||ct.empty();f=c.applyToLocalView(h,f),r.set(l,f);const _=(s.get(c.batchId)||Y()).add(l);s=s.insert(c.batchId,_)}))})).next((()=>{const a=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),h=l.key,f=l.value,_=Lh();f.forEach((m=>{if(!i.has(m)){const w=Bh(t.get(m),r.get(m));w!==null&&_.set(m,w),i=i.add(m)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,_))}return V.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,s){return(function(a){return q.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Ia(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next((i=>{const a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):V.resolve(Rn());let c=Yr,l=i;return a.next((h=>V.forEach(h,((f,_)=>(c<_.largestBatchId&&(c=_.largestBatchId),i.get(f)?V.resolve():this.remoteDocumentCache.getEntry(e,f).next((m=>{l=l.insert(f,m)}))))).next((()=>this.populateOverlays(e,h,i))).next((()=>this.computeViews(e,l,h,Y()))).next((f=>({batchId:c,changes:Mh(f)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new q(t)).next((r=>{let s=qr();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let a=qr();return this.indexManager.getCollectionParents(e,i).next((c=>V.forEach(c,(l=>{const h=(function(_,m){return new gr(m,null,_.explicitOrderBy.slice(),_.filters.slice(),_.limit,_.limitType,_.startAt,_.endAt)})(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,h,r,s).next((f=>{f.forEach(((_,m)=>{a=a.insert(_,m)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s)))).next((a=>{i.forEach(((l,h)=>{const f=h.getKey();a.get(f)===null&&(a=a.insert(f,Me.newInvalidDocument(f)))}));let c=qr();return a.forEach(((l,h)=>{const f=i.get(l);f!==void 0&&Gr(f.mutation,h,ct.empty(),he.now()),ji(t,h)&&(c=c.insert(l,h))})),c}))}}/**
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
 */class V_{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return V.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:lt(s.createTime)}})(t)),V.resolve()}getNamedQuery(e,t){return V.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(s){return{name:s.name,query:I_(s.bundledQuery),readTime:lt(s.readTime)}})(t)),V.resolve()}}/**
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
 */class N_{constructor(){this.overlays=new ve(q.comparator),this.kr=new Map}getOverlay(e,t){return V.resolve(this.overlays.get(t))}getOverlays(e,t){const r=Rn();return V.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((s,i)=>{this.wt(e,t,i)})),V.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.kr.get(r);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(r)),V.resolve()}getOverlaysForCollection(e,t,r){const s=Rn(),i=t.length+1,a=new q(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){const l=c.getNext().value,h=l.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return V.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new ve(((h,f)=>h-f));const a=this.overlays.getIterator();for(;a.hasNext();){const h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let f=i.get(h.largestBatchId);f===null&&(f=Rn(),i=i.insert(h.largestBatchId,f)),f.set(h.getKey(),h)}}const c=Rn(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((h,f)=>c.set(h,f))),!(c.size()>=s)););return V.resolve(c)}wt(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const a=this.kr.get(s.largestBatchId).delete(r.key);this.kr.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new Zg(t,r));let i=this.kr.get(t);i===void 0&&(i=Y(),this.kr.set(t,i)),this.kr.set(t,i.add(r.key))}}/**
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
 */class O_{constructor(){this.sessionToken=je.EMPTY_BYTE_STRING}getSessionToken(e){return V.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,V.resolve()}}/**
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
 */class Sa{constructor(){this.qr=new Ne(Oe.Qr),this.$r=new Ne(Oe.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const r=new Oe(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new Oe(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){const t=new q(new oe([])),r=new Oe(t,e),s=new Oe(t,e+1),i=[];return this.$r.forEachInRange([r,s],(a=>{this.Wr(a),i.push(a.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new q(new oe([])),r=new Oe(t,e),s=new Oe(t,e+1);let i=Y();return this.$r.forEachInRange([r,s],(a=>{i=i.add(a.key)})),i}containsKey(e){const t=new Oe(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class Oe{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return q.comparator(e.key,t.key)||Q(e.Hr,t.Hr)}static Ur(e,t){return Q(e.Hr,t.Hr)||q.comparator(e.key,t.key)}}/**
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
 */class M_{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Ne(Oe.Qr)}checkEmpty(e){return V.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new Xg(i,t,r,s);this.mutationQueue.push(a);for(const c of s)this.Yr=this.Yr.add(new Oe(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return V.resolve(a)}lookupMutationBatch(e,t){return V.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.Xr(r),i=s<0?0:s;return V.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return V.resolve(this.mutationQueue.length===0?ga:this.er-1)}getAllMutationBatches(e){return V.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new Oe(t,0),s=new Oe(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([r,s],(a=>{const c=this.Zr(a.Hr);i.push(c)})),V.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Ne(Q);return t.forEach((s=>{const i=new Oe(s,0),a=new Oe(s,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,a],(c=>{r=r.add(c.Hr)}))})),V.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;q.isDocumentKey(i)||(i=i.child(""));const a=new Oe(new q(i),0);let c=new Ne(Q);return this.Yr.forEachWhile((l=>{const h=l.key.path;return!!r.isPrefixOf(h)&&(h.length===s&&(c=c.add(l.Hr)),!0)}),a),V.resolve(this.ei(c))}ei(e){const t=[];return e.forEach((r=>{const s=this.Zr(r);s!==null&&t.push(s)})),t}removeMutationBatch(e,t){re(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return V.forEach(t.mutations,(s=>{const i=new Oe(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){const r=new Oe(t,0),s=this.Yr.firstAfterOrEqual(r);return V.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,V.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class L_{constructor(e){this.ni=e,this.docs=(function(){return new ve(q.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return V.resolve(r?r.document.mutableCopy():Me.newInvalidDocument(t))}getEntries(e,t){let r=Lt();return t.forEach((s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():Me.newInvalidDocument(s))})),V.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=Lt();const a=t.path,c=new q(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:h,value:{document:f}}=l.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||fg(dg(f),r)<=0||(s.has(f.key)||ji(t,f))&&(i=i.insert(f.key,f.mutableCopy()))}return V.resolve(i)}getAllFromCollectionGroup(e,t,r,s){$(9500)}ri(e,t){return V.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new x_(this)}getSize(e){return V.resolve(this.size)}}class x_ extends P_{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((r,s)=>{s.isValidDocument()?t.push(this.Or.addEntry(e,s)):this.Or.removeEntry(r)})),V.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class F_{constructor(e){this.persistence=e,this.ii=new On((t=>ya(t)),va),this.lastRemoteSnapshotVersion=H.min(),this.highestTargetId=0,this.si=0,this.oi=new Sa,this.targetCount=0,this._i=cr.ar()}forEachTarget(e,t){return this.ii.forEach(((r,s)=>t(s))),V.resolve()}getLastRemoteSnapshotVersion(e){return V.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return V.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),V.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),V.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new cr(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,V.resolve()}updateTargetData(e,t){return this.hr(t),V.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,V.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.ii.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)})),V.waitFor(i).next((()=>s))}getTargetCount(e){return V.resolve(this.targetCount)}getTargetData(e,t){const r=this.ii.get(t)||null;return V.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),V.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach((a=>{i.push(s.markPotentiallyOrphaned(e,a))})),V.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),V.resolve()}getMatchingKeysForTargetId(e,t){const r=this.oi.Jr(t);return V.resolve(r)}containsKey(e,t){return V.resolve(this.oi.containsKey(t))}}/**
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
 */class sd{constructor(e,t){this.ai={},this.overlays={},this.ui=new xi(0),this.ci=!1,this.ci=!0,this.li=new O_,this.referenceDelegate=e(this),this.hi=new F_(this),this.indexManager=new w_,this.remoteDocumentCache=(function(s){return new L_(s)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new E_(t),this.Ti=new V_(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new N_,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new M_(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){x("MemoryPersistence","Starting transaction:",e);const s=new U_(this.ui.next());return this.referenceDelegate.Ii(),r(s).next((i=>this.referenceDelegate.di(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}Ei(e,t){return V.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}}class U_ extends mg{constructor(e){super(),this.currentSequenceNumber=e}}class Ra{constructor(e){this.persistence=e,this.Ai=new Sa,this.Ri=null}static Vi(e){return new Ra(e)}get mi(){if(this.Ri)return this.Ri;throw $(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),V.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),V.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),V.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((s=>this.mi.add(s.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((s=>{s.forEach((i=>this.mi.add(i.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return V.forEach(this.mi,(r=>{const s=q.fromPath(r);return this.fi(e,s).next((i=>{i||t.removeEntry(s,H.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return V.or([()=>V.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class vi{constructor(e,t){this.persistence=e,this.gi=new On((r=>yg(r.path)),((r,s)=>r.isEqual(s))),this.garbageCollector=C_(this,t)}static Vi(e,t){return new vi(e,t)}Ii(){}di(e){return V.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((s=>r+s))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return V.forEach(this.gi,((r,s)=>this.Sr(e,r,s).next((i=>i?V.resolve():t(s)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(r++,i.removeEntry(a,H.min()))})))).next((()=>i.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),V.resolve()}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),V.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),V.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),V.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Qs(e.data.value)),t}Sr(e,t,r){return V.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const s=this.gi.get(t);return V.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class Ca{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=s}static Es(e,t){let r=Y(),s=Y();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new Ca(e,t.fromCache,r,s)}}/**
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
 */class q_{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class j_{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return xp()?8:gg(Je())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.ps(e,t).next((a=>{i.result=a})).next((()=>{if(!i.result)return this.ys(e,t,s,r).next((a=>{i.result=a}))})).next((()=>{if(i.result)return;const a=new q_;return this.ws(e,t,a).next((c=>{if(i.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>i.result))}Ss(e,t,r,s){return r.documentReadCount<this.Vs?(Bn()<=J.DEBUG&&x("QueryEngine","SDK will not create cache indexes for query:",$n(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),V.resolve()):(Bn()<=J.DEBUG&&x("QueryEngine","Query:",$n(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.fs*s?(Bn()<=J.DEBUG&&x("QueryEngine","The SDK decides to create cache indexes for query:",$n(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,wt(t))):V.resolve())}ps(e,t){if(zl(t))return V.resolve(null);let r=wt(t);return this.indexManager.getIndexType(e,r).next((s=>s===0?null:(t.limit!==null&&s===1&&(t=mi(t,null,"F"),r=wt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((i=>{const a=Y(...i);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{const h=this.bs(t,c);return this.Ds(t,h,a,l.readTime)?this.ps(e,mi(t,null,"F")):this.vs(e,h,t,l)}))))})))))}ys(e,t,r,s){return zl(t)||s.isEqual(H.min())?V.resolve(null):this.gs.getDocuments(e,r).next((i=>{const a=this.bs(t,i);return this.Ds(t,a,r,s)?V.resolve(null):(Bn()<=J.DEBUG&&x("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),$n(t)),this.vs(e,a,t,hg(s,Yr)).next((c=>c)))}))}bs(e,t){let r=new Ne(Nh(e));return t.forEach(((s,i)=>{ji(e,i)&&(r=r.add(i))})),r}Ds(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}ws(e,t,r){return Bn()<=J.DEBUG&&x("QueryEngine","Using full collection scan to execute query:",$n(t)),this.gs.getDocumentsMatchingQuery(e,t,ln.min(),r)}vs(e,t,r,s){return this.gs.getDocumentsMatchingQuery(e,r,s).next((i=>(t.forEach((a=>{i=i.insert(a.key,a)})),i)))}}/**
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
 */const Pa="LocalStore",B_=3e8;class $_{constructor(e,t,r,s){this.persistence=e,this.Cs=t,this.serializer=s,this.Fs=new ve(Q),this.Ms=new On((i=>ya(i)),va),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new k_(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function z_(n,e,t,r){return new $_(n,e,t,r)}async function id(n,e){const t=G(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next((i=>(s=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((i=>{const a=[],c=[];let l=Y();for(const h of s){a.push(h.batchId);for(const f of h.mutations)l=l.add(f.key)}for(const h of i){c.push(h.batchId);for(const f of h.mutations)l=l.add(f.key)}return t.localDocuments.getDocuments(r,l).next((h=>({Bs:h,removedBatchIds:a,addedBatchIds:c})))}))}))}function H_(n,e){const t=G(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{const s=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,l,h,f){const _=h.batch,m=_.keys();let w=V.resolve();return m.forEach((C=>{w=w.next((()=>f.getEntry(l,C))).next((S=>{const R=h.docVersions.get(C);re(R!==null,48541),S.version.compareTo(R)<0&&(_.applyToRemoteDocument(S,h),S.isValidDocument()&&(S.setReadTime(h.commitVersion),f.addEntry(S)))}))})),w.next((()=>c.mutationQueue.removeMutationBatch(l,_)))})(t,r,e,i).next((()=>i.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let l=Y();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(l=l.add(c.batch.mutations[h].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(r,s)))}))}function od(n){const e=G(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function W_(n,e){const t=G(n),r=e.snapshotVersion;let s=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});s=t.Fs;const c=[];e.targetChanges.forEach(((f,_)=>{const m=s.get(_);if(!m)return;c.push(t.hi.removeMatchingKeys(i,f.removedDocuments,_).next((()=>t.hi.addMatchingKeys(i,f.addedDocuments,_))));let w=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(_)!==null?w=w.withResumeToken(je.EMPTY_BYTE_STRING,H.min()).withLastLimboFreeSnapshotVersion(H.min()):f.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(f.resumeToken,r)),s=s.insert(_,w),(function(S,R,M){return S.resumeToken.approximateByteSize()===0||R.snapshotVersion.toMicroseconds()-S.snapshotVersion.toMicroseconds()>=B_?!0:M.addedDocuments.size+M.modifiedDocuments.size+M.removedDocuments.size>0})(m,w,f)&&c.push(t.hi.updateTargetData(i,w))}));let l=Lt(),h=Y();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,f))})),c.push(G_(i,a,e.documentUpdates).next((f=>{l=f.Ls,h=f.ks}))),!r.isEqual(H.min())){const f=t.hi.getLastRemoteSnapshotVersion(i).next((_=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,r)));c.push(f)}return V.waitFor(c).next((()=>a.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,l,h))).next((()=>l))})).then((i=>(t.Fs=s,i)))}function G_(n,e,t){let r=Y(),s=Y();return t.forEach((i=>r=r.add(i))),e.getEntries(n,r).next((i=>{let a=Lt();return t.forEach(((c,l)=>{const h=i.get(c);l.isFoundDocument()!==h.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(H.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!h.isValidDocument()||l.version.compareTo(h.version)>0||l.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):x(Pa,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",l.version)})),{Ls:a,ks:s}}))}function K_(n,e){const t=G(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=ga),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function Q_(n,e){const t=G(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let s;return t.hi.getTargetData(r,e).next((i=>i?(s=i,V.resolve(s)):t.hi.allocateTargetId(r).next((a=>(s=new Xt(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,s).next((()=>s)))))))})).then((r=>{const s=t.Fs.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function ea(n,e,t){const r=G(n),s=r.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,(a=>r.persistence.referenceDelegate.removeTarget(a,s)))}catch(a){if(!mr(a))throw a;x(Pa,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(s.target)}function ru(n,e,t){const r=G(n);let s=H.min(),i=Y();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,h,f){const _=G(l),m=_.Ms.get(f);return m!==void 0?V.resolve(_.Fs.get(m)):_.hi.getTargetData(h,f)})(r,a,wt(e)).next((c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,c.targetId).next((l=>{i=l}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?s:H.min(),t?i:Y()))).next((c=>(J_(r,xg(e),c),{documents:c,qs:i})))))}function J_(n,e,t){let r=n.xs.get(e)||H.min();t.forEach(((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)})),n.xs.set(e,r)}class su{constructor(){this.activeTargetIds=$g()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Y_{constructor(){this.Fo=new su,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new su,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class X_{xo(e){}shutdown(){}}/**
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
 */const iu="ConnectivityMonitor";class ou{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){x(iu,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){x(iu,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Ws=null;function ta(){return Ws===null?Ws=(function(){return 268435456+Math.round(2147483648*Math.random())})():Ws++,"0x"+Ws.toString(16)}/**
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
 */const No="RestConnection",Z_={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class ey{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${s}`,this.Ko=this.databaseId.database===hi?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Wo(e,t,r,s,i){const a=ta(),c=this.Go(e,t.toUriEncodedString());x(No,`Sending RPC '${e}' ${a}:`,c,r);const l={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(l,s,i);const{host:h}=new URL(c),f=hr(h);return this.jo(e,c,l,r,f).then((_=>(x(No,`Received RPC '${e}' ${a}: `,_),_)),(_=>{throw cn(No,`RPC '${e}' ${a} failed with error: `,_,"url: ",c,"request:",r),_}))}Jo(e,t,r,s,i,a){return this.Wo(e,t,r,s,i)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+fr})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((s,i)=>e[i]=s)),r&&r.headers.forEach(((s,i)=>e[i]=s))}Go(e,t){const r=Z_[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}}/**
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
 */class ty{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const Ge="WebChannelConnection";class ny extends ey{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,s,i){const a=ta();return new Promise(((c,l)=>{const h=new oh;h.setWithCredentials(!0),h.listenOnce(ah.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case Ks.NO_ERROR:const _=h.getResponseJson();x(Ge,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(_)),c(_);break;case Ks.TIMEOUT:x(Ge,`RPC '${e}' ${a} timed out`),l(new N(D.DEADLINE_EXCEEDED,"Request time out"));break;case Ks.HTTP_ERROR:const m=h.getStatus();if(x(Ge,`RPC '${e}' ${a} failed with status:`,m,"response text:",h.getResponseText()),m>0){let w=h.getResponseJson();Array.isArray(w)&&(w=w[0]);const C=w==null?void 0:w.error;if(C&&C.status&&C.message){const S=(function(M){const F=M.toLowerCase().replace(/_/g,"-");return Object.values(D).indexOf(F)>=0?F:D.UNKNOWN})(C.status);l(new N(S,C.message))}else l(new N(D.UNKNOWN,"Server responded with status "+h.getStatus()))}else l(new N(D.UNAVAILABLE,"Connection failed."));break;default:$(9055,{c_:e,streamId:a,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{x(Ge,`RPC '${e}' ${a} completed.`)}}));const f=JSON.stringify(s);x(Ge,`RPC '${e}' ${a} sending request:`,s),h.send(t,"POST",f,r,15)}))}P_(e,t,r){const s=ta(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=uh(),c=lh(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(l.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(l.useFetchStreams=!0),this.zo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const f=i.join("");x(Ge,`Creating RPC '${e}' stream ${s}: ${f}`,l);const _=a.createWebChannel(f,l);this.T_(_);let m=!1,w=!1;const C=new ty({Ho:R=>{w?x(Ge,`Not sending because RPC '${e}' stream ${s} is closed:`,R):(m||(x(Ge,`Opening RPC '${e}' stream ${s} transport.`),_.open(),m=!0),x(Ge,`RPC '${e}' stream ${s} sending:`,R),_.send(R))},Yo:()=>_.close()}),S=(R,M,F)=>{R.listen(M,(j=>{try{F(j)}catch(ie){setTimeout((()=>{throw ie}),0)}}))};return S(_,Ur.EventType.OPEN,(()=>{w||(x(Ge,`RPC '${e}' stream ${s} transport opened.`),C.s_())})),S(_,Ur.EventType.CLOSE,(()=>{w||(w=!0,x(Ge,`RPC '${e}' stream ${s} transport closed`),C.__(),this.I_(_))})),S(_,Ur.EventType.ERROR,(R=>{w||(w=!0,cn(Ge,`RPC '${e}' stream ${s} transport errored. Name:`,R.name,"Message:",R.message),C.__(new N(D.UNAVAILABLE,"The operation could not be completed")))})),S(_,Ur.EventType.MESSAGE,(R=>{var M;if(!w){const F=R.data[0];re(!!F,16349);const j=F,ie=(j==null?void 0:j.error)||((M=j[0])===null||M===void 0?void 0:M.error);if(ie){x(Ge,`RPC '${e}' stream ${s} received error:`,ie);const ke=ie.status;let Z=(function(I){const g=Ce[I];if(g!==void 0)return Wh(g)})(ke),T=ie.message;Z===void 0&&(Z=D.INTERNAL,T="Unknown error status: "+ke+" with message "+ie.message),w=!0,C.__(new N(Z,T)),_.close()}else x(Ge,`RPC '${e}' stream ${s} received:`,F),C.a_(F)}})),S(c,ch.STAT_EVENT,(R=>{R.stat===zo.PROXY?x(Ge,`RPC '${e}' stream ${s} detected buffering proxy`):R.stat===zo.NOPROXY&&x(Ge,`RPC '${e}' stream ${s} detected no buffering proxy`)})),setTimeout((()=>{C.o_()}),0),C}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Oo(){return typeof document<"u"?document:null}/**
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
 */function Hi(n){return new o_(n,!0)}/**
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
 */class Da{constructor(e,t,r=1e3,s=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=s,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),s=Math.max(0,t-r);s>0&&x("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,s,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const au="PersistentStream";class ad{constructor(e,t,r,s,i,a,c,l){this.Fi=e,this.w_=r,this.S_=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new Da(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===D.RESOURCE_EXHAUSTED?(Mt(t.toString()),Mt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===D.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,s])=>{this.b_===t&&this.W_(r,s)}),(r=>{e((()=>{const s=new N(D.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(s)}))}))}W_(e,t){const r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((s=>{r((()=>this.G_(s)))})),this.stream.onMessage((s=>{r((()=>++this.C_==1?this.j_(s):this.onNext(s)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return x(au,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(x(au,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class ry extends ad{constructor(e,t,r,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,a),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=u_(this.serializer,e),r=(function(i){if(!("targetChange"in i))return H.min();const a=i.targetChange;return a.targetIds&&a.targetIds.length?H.min():a.readTime?lt(a.readTime):H.min()})(e);return this.listener.J_(t,r)}H_(e){const t={};t.database=Zo(this.serializer),t.addTarget=(function(i,a){let c;const l=a.target;if(c=Qo(l)?{documents:d_(i,l)}:{query:f_(i,l).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=Qh(i,a.resumeToken);const h=Yo(i,a.expectedCount);h!==null&&(c.expectedCount=h)}else if(a.snapshotVersion.compareTo(H.min())>0){c.readTime=_i(i,a.snapshotVersion.toTimestamp());const h=Yo(i,a.expectedCount);h!==null&&(c.expectedCount=h)}return c})(this.serializer,e);const r=m_(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){const t={};t.database=Zo(this.serializer),t.removeTarget=e,this.k_(t)}}class sy extends ad{constructor(e,t,r,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,a),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return re(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,re(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){re(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=h_(e.writeResults,e.commitTime),r=lt(e.commitTime);return this.listener.ta(r,t)}na(){const e={};e.database=Zo(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((r=>Zh(this.serializer,r)))};this.k_(t)}}/**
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
 */class iy{}class oy extends iy{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.ra=!1}ia(){if(this.ra)throw new N(D.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,a])=>this.connection.Wo(e,Xo(t,r),s,i,a))).catch((i=>{throw i.name==="FirebaseError"?(i.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new N(D.UNKNOWN,i.toString())}))}Jo(e,t,r,s,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,Xo(t,r),s,a,c,i))).catch((a=>{throw a.name==="FirebaseError"?(a.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new N(D.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class ay{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Mt(t),this._a=!1):x("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const kn="RemoteStore";class cy{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{Mn(this)&&(x(kn,"Restarting streams for network reachability change."),await(async function(l){const h=G(l);h.Ia.add(4),await ps(h),h.Aa.set("Unknown"),h.Ia.delete(4),await Wi(h)})(this))}))})),this.Aa=new ay(r,s)}}async function Wi(n){if(Mn(n))for(const e of n.da)await e(!0)}async function ps(n){for(const e of n.da)await e(!1)}function cd(n,e){const t=G(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Oa(t)?Na(t):_r(t).x_()&&Va(t,e))}function ka(n,e){const t=G(n),r=_r(t);t.Ta.delete(e),r.x_()&&ld(t,e),t.Ta.size===0&&(r.x_()?r.B_():Mn(t)&&t.Aa.set("Unknown"))}function Va(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(H.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}_r(n).H_(e)}function ld(n,e){n.Ra.$e(e),_r(n).Y_(e)}function Na(n){n.Ra=new n_({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),_r(n).start(),n.Aa.aa()}function Oa(n){return Mn(n)&&!_r(n).M_()&&n.Ta.size>0}function Mn(n){return G(n).Ia.size===0}function ud(n){n.Ra=void 0}async function ly(n){n.Aa.set("Online")}async function uy(n){n.Ta.forEach(((e,t)=>{Va(n,e)}))}async function hy(n,e){ud(n),Oa(n)?(n.Aa.la(e),Na(n)):n.Aa.set("Unknown")}async function dy(n,e,t){if(n.Aa.set("Online"),e instanceof Kh&&e.state===2&&e.cause)try{await(async function(s,i){const a=i.cause;for(const c of i.targetIds)s.Ta.has(c)&&(await s.remoteSyncer.rejectListen(c,a),s.Ta.delete(c),s.Ra.removeTarget(c))})(n,e)}catch(r){x(kn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Ei(n,r)}else if(e instanceof Xs?n.Ra.Ye(e):e instanceof Gh?n.Ra.it(e):n.Ra.et(e),!t.isEqual(H.min()))try{const r=await od(n.localStore);t.compareTo(r)>=0&&await(function(i,a){const c=i.Ra.Pt(a);return c.targetChanges.forEach(((l,h)=>{if(l.resumeToken.approximateByteSize()>0){const f=i.Ta.get(h);f&&i.Ta.set(h,f.withResumeToken(l.resumeToken,a))}})),c.targetMismatches.forEach(((l,h)=>{const f=i.Ta.get(l);if(!f)return;i.Ta.set(l,f.withResumeToken(je.EMPTY_BYTE_STRING,f.snapshotVersion)),ld(i,l);const _=new Xt(f.target,l,h,f.sequenceNumber);Va(i,_)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){x(kn,"Failed to raise snapshot:",r),await Ei(n,r)}}async function Ei(n,e,t){if(!mr(e))throw e;n.Ia.add(1),await ps(n),n.Aa.set("Offline"),t||(t=()=>od(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{x(kn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Wi(n)}))}function hd(n,e){return e().catch((t=>Ei(n,t,e)))}async function Gi(n){const e=G(n),t=fn(e);let r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:ga;for(;fy(e);)try{const s=await K_(e.localStore,r);if(s===null){e.Pa.length===0&&t.B_();break}r=s.batchId,py(e,s)}catch(s){await Ei(e,s)}dd(e)&&fd(e)}function fy(n){return Mn(n)&&n.Pa.length<10}function py(n,e){n.Pa.push(e);const t=fn(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function dd(n){return Mn(n)&&!fn(n).M_()&&n.Pa.length>0}function fd(n){fn(n).start()}async function my(n){fn(n).na()}async function gy(n){const e=fn(n);for(const t of n.Pa)e.X_(t.mutations)}async function _y(n,e,t){const r=n.Pa.shift(),s=Ta.from(r,e,t);await hd(n,(()=>n.remoteSyncer.applySuccessfulWrite(s))),await Gi(n)}async function yy(n,e){e&&fn(n).Z_&&await(async function(r,s){if((function(a){return Hh(a)&&a!==D.ABORTED})(s.code)){const i=r.Pa.shift();fn(r).N_(),await hd(r,(()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s))),await Gi(r)}})(n,e),dd(n)&&fd(n)}async function cu(n,e){const t=G(n);t.asyncQueue.verifyOperationInProgress(),x(kn,"RemoteStore received new credentials");const r=Mn(t);t.Ia.add(3),await ps(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Wi(t)}async function vy(n,e){const t=G(n);e?(t.Ia.delete(2),await Wi(t)):e||(t.Ia.add(2),await ps(t),t.Aa.set("Unknown"))}function _r(n){return n.Va||(n.Va=(function(t,r,s){const i=G(t);return i.ia(),new ry(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Zo:ly.bind(null,n),e_:uy.bind(null,n),n_:hy.bind(null,n),J_:dy.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Oa(n)?Na(n):n.Aa.set("Unknown")):(await n.Va.stop(),ud(n))}))),n.Va}function fn(n){return n.ma||(n.ma=(function(t,r,s){const i=G(t);return i.ia(),new sy(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:my.bind(null,n),n_:yy.bind(null,n),ea:gy.bind(null,n),ta:_y.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Gi(n)):(await n.ma.stop(),n.Pa.length>0&&(x(kn,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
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
 */class Ma{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new It,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const a=Date.now()+r,c=new Ma(e,t,a,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new N(D.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function La(n,e){if(Mt("AsyncQueue",`${e}: ${n}`),mr(n))return new N(D.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class Yn{static emptySet(e){return new Yn(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||q.comparator(t.key,r.key):(t,r)=>q.comparator(t.key,r.key),this.keyedMap=qr(),this.sortedSet=new ve(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Yn)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new Yn;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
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
 */class lu{constructor(){this.fa=new ve(q.comparator)}track(e){const t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):$(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}}class lr{constructor(e,t,r,s,i,a,c,l,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,s,i){const a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new lr(e,t,Yn.emptySet(t),a,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&qi(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class Ey{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class Iy{constructor(){this.queries=uu(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){const s=G(t),i=s.queries;s.queries=uu(),i.forEach(((a,c)=>{for(const l of c.wa)l.onError(r)}))})(this,new N(D.ABORTED,"Firestore shutting down"))}}function uu(){return new On((n=>Vh(n)),qi)}async function pd(n,e){const t=G(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.Sa()&&e.ba()&&(r=2):(i=new Ey,r=e.ba()?0:1);try{switch(r){case 0:i.ya=await t.onListen(s,!0);break;case 1:i.ya=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){const c=La(a,`Initialization of query '${$n(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&xa(t)}async function md(n,e){const t=G(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const a=i.wa.indexOf(e);a>=0&&(i.wa.splice(a,1),i.wa.length===0?s=e.ba()?0:1:!i.Sa()&&e.ba()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function wy(n,e){const t=G(n);let r=!1;for(const s of e){const i=s.query,a=t.queries.get(i);if(a){for(const c of a.wa)c.Ca(s)&&(r=!0);a.ya=s}}r&&xa(t)}function Ty(n,e,t){const r=G(n),s=r.queries.get(e);if(s)for(const i of s.wa)i.onError(t);r.queries.delete(e)}function xa(n){n.Da.forEach((e=>{e.next()}))}var na,hu;(hu=na||(na={})).Fa="default",hu.Cache="cache";class gd{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new lr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=lr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==na.Cache}}/**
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
 */class _d{constructor(e){this.key=e}}class yd{constructor(e){this.key=e}}class Ay{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Y(),this.mutatedKeys=Y(),this.Xa=Nh(e),this.eu=new Yn(this.Xa)}get tu(){return this.Ha}nu(e,t){const r=t?t.ru:new lu,s=t?t.eu:this.eu;let i=t?t.mutatedKeys:this.mutatedKeys,a=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,h=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal(((f,_)=>{const m=s.get(f),w=ji(this.query,_)?_:null,C=!!m&&this.mutatedKeys.has(m.key),S=!!w&&(w.hasLocalMutations||this.mutatedKeys.has(w.key)&&w.hasCommittedMutations);let R=!1;m&&w?m.data.isEqual(w.data)?C!==S&&(r.track({type:3,doc:w}),R=!0):this.iu(m,w)||(r.track({type:2,doc:w}),R=!0,(l&&this.Xa(w,l)>0||h&&this.Xa(w,h)<0)&&(c=!0)):!m&&w?(r.track({type:0,doc:w}),R=!0):m&&!w&&(r.track({type:1,doc:m}),R=!0,(l||h)&&(c=!0)),R&&(w?(a=a.add(w),i=S?i.add(f):i.delete(f)):(a=a.delete(f),i=i.delete(f)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const f=this.query.limitType==="F"?a.last():a.first();a=a.delete(f.key),i=i.delete(f.key),r.track({type:1,doc:f})}return{eu:a,ru:r,Ds:c,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort(((f,_)=>(function(w,C){const S=R=>{switch(R){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return $(20277,{At:R})}};return S(w)-S(C)})(f.type,_.type)||this.Xa(f.doc,_.doc))),this.su(r),s=s!=null&&s;const c=t&&!s?this.ou():[],l=this.Za.size===0&&this.current&&!s?1:0,h=l!==this.Ya;return this.Ya=l,a.length!==0||h?{snapshot:new lr(this.query,e.eu,i,a,e.mutatedKeys,l===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new lu,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=Y(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));const t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new yd(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new _d(r))})),t}uu(e){this.Ha=e.qs,this.Za=Y();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return lr.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const Fa="SyncEngine";class by{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class Sy{constructor(e){this.key=e,this.lu=!1}}class Ry{constructor(e,t,r,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new On((c=>Vh(c)),qi),this.Tu=new Map,this.Iu=new Set,this.du=new ve(q.comparator),this.Eu=new Map,this.Au=new Sa,this.Ru={},this.Vu=new Map,this.mu=cr.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function Cy(n,e,t=!0){const r=Ad(n);let s;const i=r.Pu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.cu()):s=await vd(r,e,t,!0),s}async function Py(n,e){const t=Ad(n);await vd(t,e,!0,!1)}async function vd(n,e,t,r){const s=await Q_(n.localStore,wt(e)),i=s.targetId,a=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await Dy(n,e,i,a==="current",s.resumeToken)),n.isPrimaryClient&&t&&cd(n.remoteStore,s),c}async function Dy(n,e,t,r,s){n.gu=(_,m,w)=>(async function(S,R,M,F){let j=R.view.nu(M);j.Ds&&(j=await ru(S.localStore,R.query,!1).then((({documents:T})=>R.view.nu(T,j))));const ie=F&&F.targetChanges.get(R.targetId),ke=F&&F.targetMismatches.get(R.targetId)!=null,Z=R.view.applyChanges(j,S.isPrimaryClient,ie,ke);return fu(S,R.targetId,Z._u),Z.snapshot})(n,_,m,w);const i=await ru(n.localStore,e,!0),a=new Ay(e,i.qs),c=a.nu(i.documents),l=fs.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),h=a.applyChanges(c,n.isPrimaryClient,l);fu(n,t,h._u);const f=new by(e,t,a);return n.Pu.set(e,f),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),h.snapshot}async function ky(n,e,t){const r=G(n),s=r.Pu.get(e),i=r.Tu.get(s.targetId);if(i.length>1)return r.Tu.set(s.targetId,i.filter((a=>!qi(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await ea(r.localStore,s.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(s.targetId),t&&ka(r.remoteStore,s.targetId),ra(r,s.targetId)})).catch(pr)):(ra(r,s.targetId),await ea(r.localStore,s.targetId,!0))}async function Vy(n,e){const t=G(n),r=t.Pu.get(e),s=t.Tu.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),ka(t.remoteStore,r.targetId))}async function Ny(n,e,t){const r=qy(n);try{const s=await(function(a,c){const l=G(a),h=he.now(),f=c.reduce(((w,C)=>w.add(C.key)),Y());let _,m;return l.persistence.runTransaction("Locally write mutations","readwrite",(w=>{let C=Lt(),S=Y();return l.Os.getEntries(w,f).next((R=>{C=R,C.forEach(((M,F)=>{F.isValidDocument()||(S=S.add(M))}))})).next((()=>l.localDocuments.getOverlayedDocuments(w,C))).next((R=>{_=R;const M=[];for(const F of c){const j=Yg(F,_.get(F.key).overlayedDocument);j!=null&&M.push(new gn(F.key,j,bh(j.value.mapValue),Ve.exists(!0)))}return l.mutationQueue.addMutationBatch(w,h,M,c)})).next((R=>{m=R;const M=R.applyToLocalDocumentSet(_,S);return l.documentOverlayCache.saveOverlays(w,R.batchId,M)}))})).then((()=>({batchId:m.batchId,changes:Mh(_)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),(function(a,c,l){let h=a.Ru[a.currentUser.toKey()];h||(h=new ve(Q)),h=h.insert(c,l),a.Ru[a.currentUser.toKey()]=h})(r,s.batchId,t),await ms(r,s.changes),await Gi(r.remoteStore)}catch(s){const i=La(s,"Failed to persist write");t.reject(i)}}async function Ed(n,e){const t=G(n);try{const r=await W_(t.localStore,e);e.targetChanges.forEach(((s,i)=>{const a=t.Eu.get(i);a&&(re(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.lu=!0:s.modifiedDocuments.size>0?re(a.lu,14607):s.removedDocuments.size>0&&(re(a.lu,42227),a.lu=!1))})),await ms(t,r,e)}catch(r){await pr(r)}}function du(n,e,t){const r=G(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Pu.forEach(((i,a)=>{const c=a.view.va(e);c.snapshot&&s.push(c.snapshot)})),(function(a,c){const l=G(a);l.onlineState=c;let h=!1;l.queries.forEach(((f,_)=>{for(const m of _.wa)m.va(c)&&(h=!0)})),h&&xa(l)})(r.eventManager,e),s.length&&r.hu.J_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function Oy(n,e,t){const r=G(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Eu.get(e),i=s&&s.key;if(i){let a=new ve(q.comparator);a=a.insert(i,Me.newNoDocument(i,H.min()));const c=Y().add(i),l=new zi(H.min(),new Map,new ve(Q),a,c);await Ed(r,l),r.du=r.du.remove(i),r.Eu.delete(e),Ua(r)}else await ea(r.localStore,e,!1).then((()=>ra(r,e,t))).catch(pr)}async function My(n,e){const t=G(n),r=e.batch.batchId;try{const s=await H_(t.localStore,e);wd(t,r,null),Id(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await ms(t,s)}catch(s){await pr(s)}}async function Ly(n,e,t){const r=G(n);try{const s=await(function(a,c){const l=G(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",(h=>{let f;return l.mutationQueue.lookupMutationBatch(h,c).next((_=>(re(_!==null,37113),f=_.keys(),l.mutationQueue.removeMutationBatch(h,_)))).next((()=>l.mutationQueue.performConsistencyCheck(h))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(h,f,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,f))).next((()=>l.localDocuments.getDocuments(h,f)))}))})(r.localStore,e);wd(r,e,t),Id(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await ms(r,s)}catch(s){await pr(s)}}function Id(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function wd(n,e,t){const r=G(n);let s=r.Ru[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ru[r.currentUser.toKey()]=s}}function ra(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||Td(n,r)}))}function Td(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(ka(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Ua(n))}function fu(n,e,t){for(const r of t)r instanceof _d?(n.Au.addReference(r.key,e),xy(n,r)):r instanceof yd?(x(Fa,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||Td(n,r.key)):$(19791,{yu:r})}function xy(n,e){const t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(x(Fa,"New document in limbo: "+t),n.Iu.add(r),Ua(n))}function Ua(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new q(oe.fromString(e)),r=n.mu.next();n.Eu.set(r,new Sy(t)),n.du=n.du.insert(t,r),cd(n.remoteStore,new Xt(wt(Ea(t.path)),r,"TargetPurposeLimboResolution",xi.ue))}}async function ms(n,e,t){const r=G(n),s=[],i=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((c,l)=>{a.push(r.gu(l,e,t).then((h=>{var f;if((h||t)&&r.isPrimaryClient){const _=h?!h.fromCache:(f=t==null?void 0:t.targetChanges.get(l.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(l.targetId,_?"current":"not-current")}if(h){s.push(h);const _=Ca.Es(l.targetId,h);i.push(_)}})))})),await Promise.all(a),r.hu.J_(s),await(async function(l,h){const f=G(l);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(_=>V.forEach(h,(m=>V.forEach(m.Is,(w=>f.persistence.referenceDelegate.addReference(_,m.targetId,w))).next((()=>V.forEach(m.ds,(w=>f.persistence.referenceDelegate.removeReference(_,m.targetId,w)))))))))}catch(_){if(!mr(_))throw _;x(Pa,"Failed to update sequence numbers: "+_)}for(const _ of h){const m=_.targetId;if(!_.fromCache){const w=f.Fs.get(m),C=w.snapshotVersion,S=w.withLastLimboFreeSnapshotVersion(C);f.Fs=f.Fs.insert(m,S)}}})(r.localStore,i))}async function Fy(n,e){const t=G(n);if(!t.currentUser.isEqual(e)){x(Fa,"User change. New user:",e.toKey());const r=await id(t.localStore,e);t.currentUser=e,(function(i,a){i.Vu.forEach((c=>{c.forEach((l=>{l.reject(new N(D.CANCELLED,a))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await ms(t,r.Bs)}}function Uy(n,e){const t=G(n),r=t.Eu.get(e);if(r&&r.lu)return Y().add(r.key);{let s=Y();const i=t.Tu.get(e);if(!i)return s;for(const a of i){const c=t.Pu.get(a);s=s.unionWith(c.view.tu)}return s}}function Ad(n){const e=G(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Ed.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Uy.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Oy.bind(null,e),e.hu.J_=wy.bind(null,e.eventManager),e.hu.pu=Ty.bind(null,e.eventManager),e}function qy(n){const e=G(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=My.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Ly.bind(null,e),e}class Ii{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Hi(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return z_(this.persistence,new j_,e.initialUser,this.serializer)}Du(e){return new sd(Ra.Vi,this.serializer)}bu(e){return new Y_}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Ii.provider={build:()=>new Ii};class jy extends Ii{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){re(this.persistence.referenceDelegate instanceof vi,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new S_(r,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?st.withCacheSize(this.cacheSizeBytes):st.DEFAULT;return new sd((r=>vi.Vi(r,t)),this.serializer)}}class sa{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>du(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Fy.bind(null,this.syncEngine),await vy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Iy})()}createDatastore(e){const t=Hi(e.databaseInfo.databaseId),r=(function(i){return new ny(i)})(e.databaseInfo);return(function(i,a,c,l){return new oy(i,a,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,a,c){return new cy(r,s,i,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>du(this.syncEngine,t,0)),(function(){return ou.C()?new ou:new X_})())}createSyncEngine(e,t){return(function(s,i,a,c,l,h,f){const _=new Ry(s,i,a,c,l,h);return f&&(_.fu=!0),_})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(s){const i=G(s);x(kn,"RemoteStore shutting down."),i.Ia.add(5),await ps(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}sa.provider={build:()=>new sa};/**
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
 */class bd{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Mt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */class By{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new N(D.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await(async function(s,i){const a=G(s),c={documents:i.map((_=>yi(a.serializer,_)))},l=await a.Jo("BatchGetDocuments",a.serializer.databaseId,oe.emptyPath(),c,i.length),h=new Map;l.forEach((_=>{const m=l_(a.serializer,_);h.set(m.key.toString(),m)}));const f=[];return i.forEach((_=>{const m=h.get(_.toString());re(!!m,55234,{key:_}),f.push(m)})),f})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new ds(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{const s=q.fromPath(r);this.mutations.push(new zh(s,this.precondition(s)))})),await(async function(r,s){const i=G(r),a={writes:s.map((c=>Zh(i.serializer,c)))};await i.Wo("Commit",i.serializer.databaseId,oe.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw $(50498,{Wu:e.constructor.name});t=H.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new N(D.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(H.min())?Ve.exists(!1):Ve.updateTime(t):Ve.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(H.min()))throw new N(D.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Ve.updateTime(t)}return Ve.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class $y{constructor(e,t,r,s,i){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=s,this.deferred=i,this.Gu=r.maxAttempts,this.F_=new Da(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_((async()=>{const e=new By(this.datastore),t=this.Ju(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((s=>{this.Hu(s)}))))})).catch((r=>{this.Hu(r)}))}))}Ju(e){try{const t=this.updateFunction(e);return!us(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget((()=>(this.ju(),Promise.resolve())))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!Hh(t)}return!1}}/**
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
 */const pn="FirestoreClient";class zy{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=Qe.UNAUTHENTICATED,this.clientId=ma.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,(async a=>{x(pn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(x(pn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new It;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=La(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function Mo(n,e){n.asyncQueue.verifyOperationInProgress(),x(pn,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async s=>{r.isEqual(s)||(await id(e.localStore,s),r=s)})),e.persistence.setDatabaseDeletedListener((()=>{cn("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{x("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((s=>{cn("Terminating Firestore due to IndexedDb database deletion failed",s)}))})),n._offlineComponents=e}async function pu(n,e){n.asyncQueue.verifyOperationInProgress();const t=await Hy(n);x(pn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>cu(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,s)=>cu(e.remoteStore,s))),n._onlineComponents=e}async function Hy(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){x(pn,"Using user provided OfflineComponentProvider");try{await Mo(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===D.FAILED_PRECONDITION||s.code===D.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;cn("Error using user provided cache. Falling back to memory cache: "+t),await Mo(n,new Ii)}}else x(pn,"Using default OfflineComponentProvider"),await Mo(n,new jy(void 0));return n._offlineComponents}async function qa(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(x(pn,"Using user provided OnlineComponentProvider"),await pu(n,n._uninitializedComponentsProvider._online)):(x(pn,"Using default OnlineComponentProvider"),await pu(n,new sa))),n._onlineComponents}function Wy(n){return qa(n).then((e=>e.syncEngine))}function Gy(n){return qa(n).then((e=>e.datastore))}async function Sd(n){const e=await qa(n),t=e.eventManager;return t.onListen=Cy.bind(null,e.syncEngine),t.onUnlisten=ky.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Py.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Vy.bind(null,e.syncEngine),t}function Ky(n,e,t={}){const r=new It;return n.asyncQueue.enqueueAndForget((async()=>(function(i,a,c,l,h){const f=new bd({next:m=>{f.Ou(),a.enqueueAndForget((()=>md(i,_)));const w=m.docs.has(c);!w&&m.fromCache?h.reject(new N(D.UNAVAILABLE,"Failed to get document because the client is offline.")):w&&m.fromCache&&l&&l.source==="server"?h.reject(new N(D.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(m)},error:m=>h.reject(m)}),_=new gd(Ea(c.path),f,{includeMetadataChanges:!0,ka:!0});return pd(i,_)})(await Sd(n),n.asyncQueue,e,t,r))),r.promise}function Qy(n,e,t={}){const r=new It;return n.asyncQueue.enqueueAndForget((async()=>(function(i,a,c,l,h){const f=new bd({next:m=>{f.Ou(),a.enqueueAndForget((()=>md(i,_))),m.fromCache&&l.source==="server"?h.reject(new N(D.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(m)},error:m=>h.reject(m)}),_=new gd(c,f,{includeMetadataChanges:!0,ka:!0});return pd(i,_)})(await Sd(n),n.asyncQueue,e,t,r))),r.promise}/**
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
 */function Rd(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const mu=new Map;/**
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
 */const Cd="firestore.googleapis.com",gu=!0;class _u{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new N(D.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Cd,this.ssl=gu}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:gu;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=rd;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<A_)throw new N(D.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}ug("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Rd((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new N(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new N(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new N(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Ki{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new _u({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new N(D.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new N(D.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new _u(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new tg;switch(r.type){case"firstParty":return new ig(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new N(D.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=mu.get(t);r&&(x("ComponentProvider","Removing Datastore"),mu.delete(t),r.terminate())})(this),Promise.resolve()}}function Jy(n,e,t,r={}){var s;n=ft(n,Ki);const i=hr(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),l=`${e}:${t}`;i&&(Yu(`https://${l}`),Xu("Firestore",!0)),a.host!==Cd&&a.host!==l&&cn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const h=Object.assign(Object.assign({},a),{host:l,ssl:i,emulatorOptions:r});if(!Cn(h,c)&&(n._setSettings(h),r.mockUserToken)){let f,_;if(typeof r.mockUserToken=="string")f=r.mockUserToken,_=Qe.MOCK_USER;else{f=Cp(r.mockUserToken,(s=n._app)===null||s===void 0?void 0:s.options.projectId);const m=r.mockUserToken.sub||r.mockUserToken.user_id;if(!m)throw new N(D.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");_=new Qe(m)}n._authCredentials=new ng(new dh(f,_))}}/**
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
 */class _n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new _n(this.firestore,e,this._query)}}class Ie{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new sn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Ie(this.firestore,e,this._key)}toJSON(){return{type:Ie._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(ls(t,Ie._jsonSchema))return new Ie(e,r||null,new q(oe.fromString(t.referencePath)))}}Ie._jsonSchemaVersion="firestore/documentReference/1.0",Ie._jsonSchema={type:De("string",Ie._jsonSchemaVersion),referencePath:De("string")};class sn extends _n{constructor(e,t,r){super(e,t,Ea(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Ie(this.firestore,null,new q(e))}withConverter(e){return new sn(this.firestore,e,this._path)}}function Yy(n,e,...t){if(n=me(n),ph("collection","path",e),n instanceof Ki){const r=oe.fromString(e,...t);return kl(r),new sn(n,null,r)}{if(!(n instanceof Ie||n instanceof sn))throw new N(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(oe.fromString(e,...t));return kl(r),new sn(n.firestore,null,r)}}function we(n,e,...t){if(n=me(n),arguments.length===1&&(e=ma.newId()),ph("doc","path",e),n instanceof Ki){const r=oe.fromString(e,...t);return Dl(r),new Ie(n,null,new q(r))}{if(!(n instanceof Ie||n instanceof sn))throw new N(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(oe.fromString(e,...t));return Dl(r),new Ie(n.firestore,n instanceof sn?n.converter:null,new q(r))}}/**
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
 */const yu="AsyncQueue";class vu{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new Da(this,"async_queue_retry"),this.oc=()=>{const r=Oo();r&&x(yu,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;const t=Oo();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Oo();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new It;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!mr(e))throw e;x(yu,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,Mt("INTERNAL UNHANDLED ERROR: ",Eu(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const s=Ma.createAndSchedule(this,e,t,r,(i=>this.lc(i)));return this.ec.push(s),s}ac(){this.tc&&$(47125,{hc:Eu(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function Eu(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class yn extends Ki{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new vu,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new vu(e),this._firestoreClient=void 0,await e}}}function Xy(n,e){const t=typeof n=="object"?n:nh(),r=typeof n=="string"?n:hi,s=fa(t,"firestore").getImmediate({identifier:r});if(!s._initialized){const i=Sp("firestore");i&&Jy(s,...i)}return s}function gs(n){if(n._terminated)throw new N(D.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Zy(n),n._firestoreClient}function Zy(n){var e,t,r;const s=n._freezeSettings(),i=(function(c,l,h,f){return new Ig(c,l,h,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Rd(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new zy(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){const l=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(l),_online:l}})(n._componentsProvider))}/**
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
 */class at{constructor(e){this._byteString=e}static fromBase64String(e){try{return new at(je.fromBase64String(e))}catch(t){throw new N(D.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new at(je.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:at._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ls(e,at._jsonSchema))return at.fromBase64String(e.bytes)}}at._jsonSchemaVersion="firestore/bytes/1.0",at._jsonSchema={type:De("string",at._jsonSchemaVersion),bytes:De("string")};/**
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
 */class yr{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new N(D.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ue(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Qi{constructor(e){this._methodName=e}}/**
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
 */class Tt{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new N(D.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new N(D.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Q(this._lat,e._lat)||Q(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Tt._jsonSchemaVersion}}static fromJSON(e){if(ls(e,Tt._jsonSchema))return new Tt(e.latitude,e.longitude)}}Tt._jsonSchemaVersion="firestore/geoPoint/1.0",Tt._jsonSchema={type:De("string",Tt._jsonSchemaVersion),latitude:De("number"),longitude:De("number")};/**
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
 */class At{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:At._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ls(e,At._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new At(e.vectorValues);throw new N(D.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}At._jsonSchemaVersion="firestore/vectorValue/1.0",At._jsonSchema={type:De("string",At._jsonSchemaVersion),vectorValues:De("object")};/**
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
 */const ev=/^__.*__$/;class tv{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new gn(e,this.data,this.fieldMask,t,this.fieldTransforms):new hs(e,this.data,t,this.fieldTransforms)}}class Pd{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new gn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Dd(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw $(40011,{Ec:n})}}class ja{constructor(e,t,r,s,i,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new ja(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Rc({path:r,mc:!1});return s.fc(e),s}gc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Rc({path:r,mc:!1});return s.Ac(),s}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return wi(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Dd(this.Ec)&&ev.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class nv{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Hi(e)}Dc(e,t,r,s=!1){return new ja({Ec:e,methodName:t,bc:r,path:Ue.emptyPath(),mc:!1,Sc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function vr(n){const e=n._freezeSettings(),t=Hi(n._databaseId);return new nv(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Ba(n,e,t,r,s,i={}){const a=n.Dc(i.merge||i.mergeFields?2:0,e,t,s);Wa("Data must be an object, but it was:",a,r);const c=Vd(r,a);let l,h;if(i.merge)l=new ct(a.fieldMask),h=a.fieldTransforms;else if(i.mergeFields){const f=[];for(const _ of i.mergeFields){const m=ia(e,_,t);if(!a.contains(m))throw new N(D.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);Od(f,m)||f.push(m)}l=new ct(f),h=a.fieldTransforms.filter((_=>l.covers(_.field)))}else l=null,h=a.fieldTransforms;return new tv(new et(c),l,h)}class Ji extends Qi{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Ji}}class $a extends Qi{_toFieldTransform(e){return new Gg(e.path,new ts)}isEqual(e){return e instanceof $a}}function za(n,e,t,r){const s=n.Dc(1,e,t);Wa("Data must be an object, but it was:",s,r);const i=[],a=et.empty();mn(r,((l,h)=>{const f=Ga(e,l,t);h=me(h);const _=s.gc(f);if(h instanceof Ji)i.push(f);else{const m=_s(h,_);m!=null&&(i.push(f),a.set(f,m))}}));const c=new ct(i);return new Pd(a,c,s.fieldTransforms)}function Ha(n,e,t,r,s,i){const a=n.Dc(1,e,t),c=[ia(e,r,t)],l=[s];if(i.length%2!=0)throw new N(D.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)c.push(ia(e,i[m])),l.push(i[m+1]);const h=[],f=et.empty();for(let m=c.length-1;m>=0;--m)if(!Od(h,c[m])){const w=c[m];let C=l[m];C=me(C);const S=a.gc(w);if(C instanceof Ji)h.push(w);else{const R=_s(C,S);R!=null&&(h.push(w),f.set(w,R))}}const _=new ct(h);return new Pd(f,_,a.fieldTransforms)}function kd(n,e,t,r=!1){return _s(t,n.Dc(r?4:3,e))}function _s(n,e){if(Nd(n=me(n)))return Wa("Unsupported field value:",e,n),Vd(n,e);if(n instanceof Qi)return(function(r,s){if(!Dd(s.Ec))throw s.wc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.wc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,s){const i=[];let a=0;for(const c of r){let l=_s(c,s.yc(a));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),a++}return{arrayValue:{values:i}}})(n,e)}return(function(r,s){if((r=me(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return zg(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=he.fromDate(r);return{timestampValue:_i(s.serializer,i)}}if(r instanceof he){const i=new he(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:_i(s.serializer,i)}}if(r instanceof Tt)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof at)return{bytesValue:Qh(s.serializer,r._byteString)};if(r instanceof Ie){const i=s.databaseId,a=r.firestore._databaseId;if(!a.isEqual(i))throw s.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:ba(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof At)return(function(a,c){return{mapValue:{fields:{[Th]:{stringValue:Ah},[di]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw c.wc("VectorValues must only contain numeric values.");return wa(c.serializer,h)}))}}}}}})(r,s);throw s.wc(`Unsupported field value: ${Li(r)}`)})(n,e)}function Vd(n,e){const t={};return _h(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):mn(n,((r,s)=>{const i=_s(s,e.Vc(r));i!=null&&(t[r]=i)})),{mapValue:{fields:t}}}function Nd(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof he||n instanceof Tt||n instanceof at||n instanceof Ie||n instanceof Qi||n instanceof At)}function Wa(n,e,t){if(!Nd(t)||!mh(t)){const r=Li(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function ia(n,e,t){if((e=me(e))instanceof yr)return e._internalPath;if(typeof e=="string")return Ga(n,e);throw wi("Field path arguments must be of type string or ",n,!1,void 0,t)}const rv=new RegExp("[~\\*/\\[\\]]");function Ga(n,e,t){if(e.search(rv)>=0)throw wi(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new yr(...e.split("."))._internalPath}catch{throw wi(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function wi(n,e,t,r,s){const i=r&&!r.isEmpty(),a=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||a)&&(l+=" (found",i&&(l+=` in field ${r}`),a&&(l+=` in document ${s}`),l+=")"),new N(D.INVALID_ARGUMENT,c+n+l)}function Od(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class ss{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ie(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new sv(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Ka("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class sv extends ss{data(){return super.data()}}function Ka(n,e){return typeof e=="string"?Ga(n,e):e instanceof yr?e._internalPath:e._delegate._internalPath}class Qa{}class Ja extends Qa{}function iv(n,e,...t){let r=[];e instanceof Qa&&r.push(e),r=r.concat(t),(function(i){const a=i.filter((l=>l instanceof Ya)).length,c=i.filter((l=>l instanceof Yi)).length;if(a>1||a>0&&c>0)throw new N(D.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const s of r)n=s._apply(n);return n}class Yi extends Ja{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Yi(e,t,r)}_apply(e){const t=this._parse(e);return Md(e._query,t),new _n(e.firestore,e.converter,Jo(e._query,t))}_parse(e){const t=vr(e.firestore);return(function(i,a,c,l,h,f,_){let m;if(h.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new N(D.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){wu(_,f);const C=[];for(const S of _)C.push(Iu(l,i,S));m={arrayValue:{values:C}}}else m=Iu(l,i,_)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||wu(_,f),m=kd(c,a,_,f==="in"||f==="not-in");return Pe.create(h,f,m)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function tt(n,e,t){const r=e,s=Ka("where",n);return Yi._create(s,r,t)}class Ya extends Qa{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Ya(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:_t.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s;const c=i.getFlattenedFilters();for(const l of c)Md(a,l),a=Jo(a,l)})(e._query,t),new _n(e.firestore,e.converter,Jo(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Xa extends Ja{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new Xa(e,t,r)}_apply(e){return new _n(e.firestore,e.converter,mi(e._query,this._limit,this._limitType))}}function ov(n){return Xa._create("limit",n,"F")}class Za extends Ja{constructor(e,t,r){super(),this.type=e,this._docOrFields=t,this._inclusive=r}static _create(e,t,r){return new Za(e,t,r)}_apply(e){const t=cv(e,this.type,this._docOrFields,this._inclusive);return new _n(e.firestore,e.converter,(function(s,i){return new gr(s.path,s.collectionGroup,s.explicitOrderBy.slice(),s.filters.slice(),s.limit,s.limitType,i,s.endAt)})(e._query,t))}}function av(...n){return Za._create("startAfter",n,!1)}function cv(n,e,t,r){if(t[0]=me(t[0]),t[0]instanceof ss)return(function(i,a,c,l,h){if(!l)throw new N(D.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${c}().`);const f=[];for(const _ of Jn(i))if(_.field.isKeyField())f.push(fi(a,l.key));else{const m=l.data.field(_.field);if(Fi(m))throw new N(D.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+_.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(m===null){const w=_.field.canonicalString();throw new N(D.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${w}' (used as the orderBy) does not exist.`)}f.push(m)}return new ar(f,h)})(n._query,n.firestore._databaseId,e,t[0]._document,r);{const s=vr(n.firestore);return(function(a,c,l,h,f,_){const m=a.explicitOrderBy;if(f.length>m.length)throw new N(D.INVALID_ARGUMENT,`Too many arguments provided to ${h}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const w=[];for(let C=0;C<f.length;C++){const S=f[C];if(m[C].field.isKeyField()){if(typeof S!="string")throw new N(D.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${h}(), but got a ${typeof S}`);if(!Ia(a)&&S.indexOf("/")!==-1)throw new N(D.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${h}() must be a plain document ID, but '${S}' contains a slash.`);const R=a.path.child(oe.fromString(S));if(!q.isDocumentKey(R))throw new N(D.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${h}() must result in a valid document path, but '${R}' is not because it contains an odd number of segments.`);const M=new q(R);w.push(fi(c,M))}else{const R=kd(l,h,S);w.push(R)}}return new ar(w,_)})(n._query,n.firestore._databaseId,s,e,t,r)}}function Iu(n,e,t){if(typeof(t=me(t))=="string"){if(t==="")throw new N(D.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Ia(e)&&t.indexOf("/")!==-1)throw new N(D.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(oe.fromString(t));if(!q.isDocumentKey(r))throw new N(D.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return fi(n,new q(r))}if(t instanceof Ie)return fi(n,t._key);throw new N(D.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Li(t)}.`)}function wu(n,e){if(!Array.isArray(n)||n.length===0)throw new N(D.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Md(n,e){const t=(function(s,i){for(const a of s)for(const c of a.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new N(D.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new N(D.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Ld{convertValue(e,t="none"){switch(dn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Te(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(hn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw $(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return mn(e,((s,i)=>{r[s]=this.convertValue(i,t)})),r}convertVectorValue(e){var t,r,s;const i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t[di].arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map((a=>Te(a.doubleValue)));return new At(i)}convertGeoPoint(e){return new Tt(Te(e.latitude),Te(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Ui(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Xr(e));default:return null}}convertTimestamp(e){const t=un(e);return new he(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=oe.fromString(e);re(nd(r),9688,{name:e});const s=new Zr(r.get(1),r.get(3)),i=new q(r.popFirst(5));return s.isEqual(t)||Mt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function ec(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}class lv extends Ld{constructor(e){super(),this.firestore=e}convertBytes(e){return new at(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ie(this.firestore,null,t)}}class Wn{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class on extends ss{constructor(e,t,r,s,i,a){super(e,t,r,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Zs(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Ka("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new N(D.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=on._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}on._jsonSchemaVersion="firestore/documentSnapshot/1.0",on._jsonSchema={type:De("string",on._jsonSchemaVersion),bundleSource:De("string","DocumentSnapshot"),bundleName:De("string"),bundle:De("string")};class Zs extends on{data(e={}){return super.data(e)}}class Xn{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Wn(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Zs(this._firestore,this._userDataWriter,r.key,r,new Wn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new N(D.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map((c=>{const l=new Zs(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Wn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{const l=new Zs(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Wn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let h=-1,f=-1;return c.type!==0&&(h=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),f=a.indexOf(c.doc.key)),{type:uv(c.type),doc:l,oldIndex:h,newIndex:f}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new N(D.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Xn._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ma.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],r=[],s=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function uv(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return $(61501,{type:n})}}Xn._jsonSchemaVersion="firestore/querySnapshot/1.0",Xn._jsonSchema={type:De("string",Xn._jsonSchemaVersion),bundleSource:De("string","QuerySnapshot"),bundleName:De("string"),bundle:De("string")};class tc extends Ld{constructor(e){super(),this.firestore=e}convertBytes(e){return new at(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ie(this.firestore,null,t)}}function yt(n){n=ft(n,Ie);const e=ft(n.firestore,yn);return Ky(gs(e),n._key,{source:"server"}).then((t=>fv(e,n,t)))}function hv(n){n=ft(n,_n);const e=ft(n.firestore,yn),t=gs(e),r=new tc(e);return Qy(t,n._query,{source:"server"}).then((s=>new Xn(e,r,n,s)))}function xd(n,e,t){n=ft(n,Ie);const r=ft(n.firestore,yn),s=ec(n.converter,e,t);return Xi(r,[Ba(vr(r),"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,Ve.none())])}function Fd(n,e,t,...r){n=ft(n,Ie);const s=ft(n.firestore,yn),i=vr(s);let a;return a=typeof(e=me(e))=="string"||e instanceof yr?Ha(i,"updateDoc",n._key,e,t,r):za(i,"updateDoc",n._key,e),Xi(s,[a.toMutation(n._key,Ve.exists(!0))])}function dv(n){return Xi(ft(n.firestore,yn),[new ds(n._key,Ve.none())])}function Xi(n,e){return(function(r,s){const i=new It;return r.asyncQueue.enqueueAndForget((async()=>Ny(await Wy(r),s,i))),i.promise})(gs(n),e)}function fv(n,e,t){const r=t.docs.get(e._key),s=new tc(n);return new on(n,s,e._key,r,new Wn(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */const pv={maxAttempts:5};/**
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
 */class mv{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=vr(e)}set(e,t,r){this._verifyNotCommitted();const s=Zt(e,this._firestore),i=ec(s.converter,t,r),a=Ba(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(a.toMutation(s._key,Ve.none())),this}update(e,t,r,...s){this._verifyNotCommitted();const i=Zt(e,this._firestore);let a;return a=typeof(t=me(t))=="string"||t instanceof yr?Ha(this._dataReader,"WriteBatch.update",i._key,t,r,s):za(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,Ve.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Zt(e,this._firestore);return this._mutations=this._mutations.concat(new ds(t._key,Ve.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new N(D.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Zt(n,e){if((n=me(n)).firestore!==e)throw new N(D.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */class gv{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=vr(e)}get(e){const t=Zt(e,this._firestore),r=new lv(this._firestore);return this._transaction.lookup([t._key]).then((s=>{if(!s||s.length!==1)return $(24041);const i=s[0];if(i.isFoundDocument())return new ss(this._firestore,r,i.key,i,t.converter);if(i.isNoDocument())return new ss(this._firestore,r,t._key,null,t.converter);throw $(18433,{doc:i})}))}set(e,t,r){const s=Zt(e,this._firestore),i=ec(s.converter,t,r),a=Ba(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,a),this}update(e,t,r,...s){const i=Zt(e,this._firestore);let a;return a=typeof(t=me(t))=="string"||t instanceof yr?Ha(this._dataReader,"Transaction.update",i._key,t,r,s):za(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,a),this}delete(e){const t=Zt(e,this._firestore);return this._transaction.delete(t._key),this}}/**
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
 */class _v extends gv{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=Zt(e,this._firestore),r=new tc(this._firestore);return super.get(e).then((s=>new on(this._firestore,r,t._key,s._document,new Wn(!1,!1),t.converter)))}}function be(n,e,t){n=ft(n,yn);const r=Object.assign(Object.assign({},pv),t);return(function(i){if(i.maxAttempts<1)throw new N(D.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(i,a,c){const l=new It;return i.asyncQueue.enqueueAndForget((async()=>{const h=await Gy(i);new $y(i.asyncQueue,h,c,a,l).zu()})),l.promise})(gs(n),(s=>e(new _v(n,s))),r)}function Ud(){return new $a("serverTimestamp")}/**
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
 */function qd(n){return gs(n=ft(n,yn)),new mv(n,(e=>Xi(n,e)))}(function(e,t=!0){(function(s){fr=s})(dr),rr(new Pn("firestore",((r,{instanceIdentifier:s,options:i})=>{const a=r.getProvider("app").getImmediate(),c=new yn(new rg(r.getProvider("auth-internal")),new og(a,r.getProvider("app-check-internal")),(function(h,f){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new N(D.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Zr(h.options.projectId,f)})(a,s),a);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),nn(bl,Sl,e),nn(bl,Sl,"esm2017")})();const Re=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(new Date),X=n=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(n/100);function yv(n,e,t,r,s,i=Re()){const a=new Date(n+"T12:00:00Z");a.setUTCDate(a.getUTCDate()+e);const c=e?a.toISOString().slice(0,10):"",l=r&&t>=0?t+r:-1,h=c&&c<=i||l>=0&&s>=l?"Devido":l>=0&&s<0?"Odômetro indisponível":"Programado";return{end:c,target:l,status:h}}function k(n){return String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const dt=n=>["aberta","agendada","em_execucao"].includes(n),ur=n=>(n.qty||0)*(n.unitCost||0)-(n.discount||0)+(n.freight||0);var vv="firebase",Ev="11.10.0";/**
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
 */nn(vv,Ev,"app");function nc(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function jd(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Iv=jd,Bd=new as("auth","Firebase",jd());/**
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
 */const Ti=new ha("@firebase/auth");function wv(n,...e){Ti.logLevel<=J.WARN&&Ti.warn(`Auth (${dr}): ${n}`,...e)}function ei(n,...e){Ti.logLevel<=J.ERROR&&Ti.error(`Auth (${dr}): ${n}`,...e)}/**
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
 */function vt(n,...e){throw rc(n,...e)}function bt(n,...e){return rc(n,...e)}function $d(n,e,t){const r=Object.assign(Object.assign({},Iv()),{[e]:t});return new as("auth","Firebase",r).create(e,{appName:n.name})}function Vt(n){return $d(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function rc(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Bd.create(n,...e)}function W(n,e,...t){if(!n)throw rc(e,...t)}function Dt(n){const e="INTERNAL ASSERTION FAILED: "+n;throw ei(e),new Error(e)}function xt(n,e){n||Dt(e)}/**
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
 */function oa(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Tv(){return Tu()==="http:"||Tu()==="https:"}function Tu(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function Av(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Tv()||Op()||"connection"in navigator)?navigator.onLine:!0}function bv(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class ys{constructor(e,t){this.shortDelay=e,this.longDelay=t,xt(t>e,"Short delay should be less than long delay!"),this.isMobile=kp()||Mp()}get(){return Av()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function sc(n,e){xt(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class zd{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Dt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Dt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Dt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Sv={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Rv=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Cv=new ys(3e4,6e4);function Ut(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function qt(n,e,t,r,s={}){return Hd(n,s,async()=>{let i={},a={};r&&(e==="GET"?a=r:i={body:JSON.stringify(r)});const c=cs(Object.assign({key:n.config.apiKey},a)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const h=Object.assign({method:e,headers:l},i);return Np()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&hr(n.emulatorConfig.host)&&(h.credentials="include"),zd.fetch()(await Wd(n,n.config.apiHost,t,c),h)})}async function Hd(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},Sv),e);try{const s=new Dv(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const a=await i.json();if("needConfirmation"in a)throw Gs(n,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{const c=i.ok?a.errorMessage:a.error.message,[l,h]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Gs(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw Gs(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw Gs(n,"user-disabled",a);const f=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw $d(n,f,h);vt(n,f)}}catch(s){if(s instanceof Ft)throw s;vt(n,"network-request-failed",{message:String(s)})}}async function vs(n,e,t,r,s={}){const i=await qt(n,e,t,r,s);return"mfaPendingCredential"in i&&vt(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function Wd(n,e,t,r){const s=`${e}${t}?${r}`,i=n,a=i.config.emulator?sc(n.config,s):`${n.config.apiScheme}://${s}`;return Rv.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function Pv(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Dv{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(bt(this.auth,"network-request-failed")),Cv.get())})}}function Gs(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=bt(n,e,r);return s.customData._tokenResponse=t,s}function Au(n){return n!==void 0&&n.enterprise!==void 0}class kv{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Pv(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Vv(n,e){return qt(n,"GET","/v2/recaptchaConfig",Ut(n,e))}/**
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
 */async function Nv(n,e){return qt(n,"POST","/v1/accounts:delete",e)}async function Ai(n,e){return qt(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Qr(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Ov(n,e=!1){const t=me(n),r=await t.getIdToken(e),s=ic(r);W(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,a=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Qr(Lo(s.auth_time)),issuedAtTime:Qr(Lo(s.iat)),expirationTime:Qr(Lo(s.exp)),signInProvider:a||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Lo(n){return Number(n)*1e3}function ic(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return ei("JWT malformed, contained fewer than 3 sections"),null;try{const s=Gu(t);return s?JSON.parse(s):(ei("Failed to decode base64 JWT payload"),null)}catch(s){return ei("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function bu(n){const e=ic(n);return W(e,"internal-error"),W(typeof e.exp<"u","internal-error"),W(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function is(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Ft&&Mv(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Mv({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class Lv{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class aa{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Qr(this.lastLoginAt),this.creationTime=Qr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function bi(n){var e;const t=n.auth,r=await n.getIdToken(),s=await is(n,Ai(t,{idToken:r}));W(s==null?void 0:s.users.length,t,"internal-error");const i=s.users[0];n._notifyReloadListener(i);const a=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Kd(i.providerUserInfo):[],c=xv(n.providerData,a),l=n.isAnonymous,h=!(n.email&&i.passwordHash)&&!(c!=null&&c.length),f=l?h:!1,_={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new aa(i.createdAt,i.lastLoginAt),isAnonymous:f};Object.assign(n,_)}async function Gd(n){const e=me(n);await bi(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function xv(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Kd(n){return n.map(e=>{var{providerId:t}=e,r=nc(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function Fv(n,e){const t=await Hd(n,{},async()=>{const r=cs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,a=await Wd(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:c,body:r};return n.emulatorConfig&&hr(n.emulatorConfig.host)&&(l.credentials="include"),zd.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Uv(n,e){return qt(n,"POST","/v2/accounts:revokeToken",Ut(n,e))}/**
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
 */class Zn{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){W(e.idToken,"internal-error"),W(typeof e.idToken<"u","internal-error"),W(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):bu(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){W(e.length!==0,"internal-error");const t=bu(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(W(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await Fv(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,a=new Zn;return r&&(W(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),s&&(W(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(W(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Zn,this.toJSON())}_performRefresh(){return Dt("not implemented")}}/**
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
 */function Ht(n,e){W(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class gt{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=nc(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Lv(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new aa(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await is(this,this.stsTokenManager.getToken(this.auth,e));return W(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Ov(this,e)}reload(){return Gd(this)}_assign(e){this!==e&&(W(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new gt(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){W(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await bi(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(ut(this.auth.app))return Promise.reject(Vt(this.auth));const e=await this.getIdToken();return await is(this,Nv(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,a,c,l,h,f;const _=(r=t.displayName)!==null&&r!==void 0?r:void 0,m=(s=t.email)!==null&&s!==void 0?s:void 0,w=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,C=(a=t.photoURL)!==null&&a!==void 0?a:void 0,S=(c=t.tenantId)!==null&&c!==void 0?c:void 0,R=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,M=(h=t.createdAt)!==null&&h!==void 0?h:void 0,F=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:j,emailVerified:ie,isAnonymous:ke,providerData:Z,stsTokenManager:T}=t;W(j&&T,e,"internal-error");const y=Zn.fromJSON(this.name,T);W(typeof j=="string",e,"internal-error"),Ht(_,e.name),Ht(m,e.name),W(typeof ie=="boolean",e,"internal-error"),W(typeof ke=="boolean",e,"internal-error"),Ht(w,e.name),Ht(C,e.name),Ht(S,e.name),Ht(R,e.name),Ht(M,e.name),Ht(F,e.name);const I=new gt({uid:j,auth:e,email:m,emailVerified:ie,displayName:_,isAnonymous:ke,photoURL:C,phoneNumber:w,tenantId:S,stsTokenManager:y,createdAt:M,lastLoginAt:F});return Z&&Array.isArray(Z)&&(I.providerData=Z.map(g=>Object.assign({},g))),R&&(I._redirectEventId=R),I}static async _fromIdTokenResponse(e,t,r=!1){const s=new Zn;s.updateFromServerResponse(t);const i=new gt({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await bi(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];W(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Kd(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new Zn;c.updateFromIdToken(r);const l=new gt({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:a}),h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new aa(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,h),l}}/**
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
 */const Su=new Map;function kt(n){xt(n instanceof Function,"Expected a class definition");let e=Su.get(n);return e?(xt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Su.set(n,e),e)}/**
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
 */class Qd{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Qd.type="NONE";const Ru=Qd;/**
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
 */function ti(n,e,t){return`firebase:${n}:${e}:${t}`}class er{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=ti(this.userKey,s.apiKey,i),this.fullPersistenceKey=ti("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Ai(this.auth,{idToken:e}).catch(()=>{});return t?gt._fromGetAccountInfoResponse(this.auth,t,e):null}return gt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new er(kt(Ru),e,r);const s=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let i=s[0]||kt(Ru);const a=ti(r,e.config.apiKey,e.name);let c=null;for(const h of t)try{const f=await h._get(a);if(f){let _;if(typeof f=="string"){const m=await Ai(e,{idToken:f}).catch(()=>{});if(!m)break;_=await gt._fromGetAccountInfoResponse(e,m,f)}else _=gt._fromJSON(e,f);h!==i&&(c=_),i=h;break}}catch{}const l=s.filter(h=>h._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new er(i,e,r):(i=l[0],c&&await i._set(a,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==i)try{await h._remove(a)}catch{}})),new er(i,e,r))}}/**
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
 */function Cu(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Zd(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Jd(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(tf(e))return"Blackberry";if(nf(e))return"Webos";if(Yd(e))return"Safari";if((e.includes("chrome/")||Xd(e))&&!e.includes("edge/"))return"Chrome";if(ef(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Jd(n=Je()){return/firefox\//i.test(n)}function Yd(n=Je()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Xd(n=Je()){return/crios\//i.test(n)}function Zd(n=Je()){return/iemobile/i.test(n)}function ef(n=Je()){return/android/i.test(n)}function tf(n=Je()){return/blackberry/i.test(n)}function nf(n=Je()){return/webos/i.test(n)}function oc(n=Je()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function qv(n=Je()){var e;return oc(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function jv(){return Lp()&&document.documentMode===10}function rf(n=Je()){return oc(n)||ef(n)||nf(n)||tf(n)||/windows phone/i.test(n)||Zd(n)}/**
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
 */function sf(n,e=[]){let t;switch(n){case"Browser":t=Cu(Je());break;case"Worker":t=`${Cu(Je())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${dr}/${r}`}/**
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
 */class Bv{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((a,c)=>{try{const l=e(i);a(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function $v(n,e={}){return qt(n,"GET","/v2/passwordPolicy",Ut(n,e))}/**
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
 */const zv=6;class Hv{constructor(e){var t,r,s,i;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:zv,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,a,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(a=l.containsNumericCharacter)!==null&&a!==void 0?a:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class Wv{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Pu(this),this.idTokenSubscription=new Pu(this),this.beforeStateQueue=new Bv(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Bd,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=kt(t)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await er.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Ai(this,{idToken:e}),r=await gt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(ut(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!a||a===c)&&(l!=null&&l.user)&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return W(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await bi(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=bv()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(ut(this.app))return Promise.reject(Vt(this));const t=e?me(e):null;return t&&W(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&W(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return ut(this.app)?Promise.reject(Vt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return ut(this.app)?Promise.reject(Vt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(kt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await $v(this),t=new Hv(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new as("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await Uv(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&kt(e)||this._popupRedirectResolver;W(t,this,"argument-error"),this.redirectPersistenceManager=await er.create(this,[kt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let a=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(W(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,s);return()=>{a=!0,l()}}else{const l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return W(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=sf(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;if(ut(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&wv(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function vn(n){return me(n)}class Pu{constructor(e){this.auth=e,this.observer=null,this.addObserver=zp(t=>this.observer=t)}get next(){return W(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Zi={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Gv(n){Zi=n}function of(n){return Zi.loadJS(n)}function Kv(){return Zi.recaptchaEnterpriseScript}function Qv(){return Zi.gapiScript}function Jv(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class Yv{constructor(){this.enterprise=new Xv}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Xv{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const Zv="recaptcha-enterprise",af="NO_RECAPTCHA";class eE{constructor(e){this.type=Zv,this.auth=vn(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,c)=>{Vv(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const h=new kv(l);return i.tenantId==null?i._agentRecaptchaConfig=h:i._tenantRecaptchaConfigs[i.tenantId]=h,a(h.siteKey)}}).catch(l=>{c(l)})})}function s(i,a,c){const l=window.grecaptcha;Au(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(h=>{a(h)}).catch(()=>{a(af)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Yv().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{r(this.auth).then(c=>{if(!t&&Au(window.grecaptcha))s(c,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=Kv();l.length!==0&&(l+=c),of(l).then(()=>{s(c,i,a)}).catch(h=>{a(h)})}}).catch(c=>{a(c)})})}}async function Du(n,e,t,r=!1,s=!1){const i=new eE(n);let a;if(s)a=af;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}const c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){const l=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){const l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Si(n,e,t,r,s){var i;if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await Du(n,e,t,t==="getOobCode");return r(n,a)}else return r(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const c=await Du(n,e,t,t==="getOobCode");return r(n,c)}else return Promise.reject(a)})}/**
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
 */function tE(n,e){const t=fa(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(Cn(i,e??{}))return s;vt(s,"already-initialized")}return t.initialize({options:e})}function nE(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(kt);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function rE(n,e,t){const r=vn(n);W(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=cf(e),{host:a,port:c}=sE(e),l=c===null?"":`:${c}`,h={url:`${i}//${a}${l}/`},f=Object.freeze({host:a,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){W(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),W(Cn(h,r.config.emulator)&&Cn(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,hr(a)?(Yu(`${i}//${a}${l}`),Xu("Auth",!0)):iE()}function cf(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function sE(n){const e=cf(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:ku(r.substr(i.length+1))}}else{const[i,a]=r.split(":");return{host:i,port:ku(a)}}}function ku(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function iE(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class ac{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Dt("not implemented")}_getIdTokenResponse(e){return Dt("not implemented")}_linkToIdToken(e,t){return Dt("not implemented")}_getReauthenticationResolver(e){return Dt("not implemented")}}async function oE(n,e){return qt(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function aE(n,e){return vs(n,"POST","/v1/accounts:signInWithPassword",Ut(n,e))}async function lf(n,e){return qt(n,"POST","/v1/accounts:sendOobCode",Ut(n,e))}async function cE(n,e){return lf(n,e)}async function lE(n,e){return lf(n,e)}/**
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
 */async function uE(n,e){return vs(n,"POST","/v1/accounts:signInWithEmailLink",Ut(n,e))}async function hE(n,e){return vs(n,"POST","/v1/accounts:signInWithEmailLink",Ut(n,e))}/**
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
 */class os extends ac{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new os(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new os(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Si(e,t,"signInWithPassword",aE);case"emailLink":return uE(e,{email:this._email,oobCode:this._password});default:vt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Si(e,r,"signUpPassword",oE);case"emailLink":return hE(e,{idToken:t,email:this._email,oobCode:this._password});default:vt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function tr(n,e){return vs(n,"POST","/v1/accounts:signInWithIdp",Ut(n,e))}/**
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
 */const dE="http://localhost";class Vn extends ac{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Vn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):vt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=nc(t,["providerId","signInMethod"]);if(!r||!s)return null;const a=new Vn(r,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return tr(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,tr(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,tr(e,t)}buildRequest(){const e={requestUri:dE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=cs(t)}return e}}/**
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
 */function fE(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function pE(n){const e=xr(Fr(n)).link,t=e?xr(Fr(e)).deep_link_id:null,r=xr(Fr(n)).deep_link_id;return(r?xr(Fr(r)).link:null)||r||t||e||n}class cc{constructor(e){var t,r,s,i,a,c;const l=xr(Fr(e)),h=(t=l.apiKey)!==null&&t!==void 0?t:null,f=(r=l.oobCode)!==null&&r!==void 0?r:null,_=fE((s=l.mode)!==null&&s!==void 0?s:null);W(h&&f&&_,"argument-error"),this.apiKey=h,this.operation=_,this.code=f,this.continueUrl=(i=l.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(a=l.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){const t=pE(e);try{return new cc(t)}catch{return null}}}/**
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
 */class Ln{constructor(){this.providerId=Ln.PROVIDER_ID}static credential(e,t){return os._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=cc.parseLink(t);return W(r,"argument-error"),os._fromEmailAndCode(e,r.code,r.tenantId)}}Ln.PROVIDER_ID="password";Ln.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Ln.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class Es extends uf{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Gt extends Es{constructor(){super("facebook.com")}static credential(e){return Vn._fromParams({providerId:Gt.PROVIDER_ID,signInMethod:Gt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Gt.credentialFromTaggedObject(e)}static credentialFromError(e){return Gt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Gt.credential(e.oauthAccessToken)}catch{return null}}}Gt.FACEBOOK_SIGN_IN_METHOD="facebook.com";Gt.PROVIDER_ID="facebook.com";/**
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
 */class Kt extends Es{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Vn._fromParams({providerId:Kt.PROVIDER_ID,signInMethod:Kt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Kt.credentialFromTaggedObject(e)}static credentialFromError(e){return Kt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Kt.credential(t,r)}catch{return null}}}Kt.GOOGLE_SIGN_IN_METHOD="google.com";Kt.PROVIDER_ID="google.com";/**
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
 */class Qt extends Es{constructor(){super("github.com")}static credential(e){return Vn._fromParams({providerId:Qt.PROVIDER_ID,signInMethod:Qt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Qt.credentialFromTaggedObject(e)}static credentialFromError(e){return Qt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Qt.credential(e.oauthAccessToken)}catch{return null}}}Qt.GITHUB_SIGN_IN_METHOD="github.com";Qt.PROVIDER_ID="github.com";/**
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
 */class Jt extends Es{constructor(){super("twitter.com")}static credential(e,t){return Vn._fromParams({providerId:Jt.PROVIDER_ID,signInMethod:Jt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Jt.credentialFromTaggedObject(e)}static credentialFromError(e){return Jt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return Jt.credential(t,r)}catch{return null}}}Jt.TWITTER_SIGN_IN_METHOD="twitter.com";Jt.PROVIDER_ID="twitter.com";/**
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
 */async function mE(n,e){return vs(n,"POST","/v1/accounts:signUp",Ut(n,e))}/**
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
 */class Nn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await gt._fromIdTokenResponse(e,r,s),a=Vu(r);return new Nn({user:i,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=Vu(r);return new Nn({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function Vu(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class Ri extends Ft{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Ri.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new Ri(e,t,r,s)}}function hf(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Ri._fromErrorAndOperation(n,i,e,r):i})}async function gE(n,e,t=!1){const r=await is(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Nn._forOperation(n,"link",r)}/**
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
 */async function df(n,e,t=!1){const{auth:r}=n;if(ut(r.app))return Promise.reject(Vt(r));const s="reauthenticate";try{const i=await is(n,hf(r,s,e,n),t);W(i.idToken,r,"internal-error");const a=ic(i.idToken);W(a,r,"internal-error");const{sub:c}=a;return W(n.uid===c,r,"user-mismatch"),Nn._forOperation(n,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&vt(r,"user-mismatch"),i}}/**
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
 */async function ff(n,e,t=!1){if(ut(n.app))return Promise.reject(Vt(n));const r="signIn",s=await hf(n,r,e),i=await Nn._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function _E(n,e){return ff(vn(n),e)}async function yE(n,e){return df(me(n),e)}/**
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
 */async function pf(n){const e=vn(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function vE(n,e,t){const r=vn(n);await Si(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",lE)}async function EE(n,e,t){if(ut(n.app))return Promise.reject(Vt(n));const r=vn(n),a=await Si(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",mE).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&pf(n),l}),c=await Nn._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(c.user),c}function IE(n,e,t){return ut(n.app)?Promise.reject(Vt(n)):_E(me(n),Ln.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&pf(n),r})}async function mf(n,e){const t=me(n),s={requestType:"VERIFY_EMAIL",idToken:await n.getIdToken()},{email:i}=await cE(t.auth,s);i!==n.email&&await n.reload()}function wE(n,e,t,r){return me(n).onIdTokenChanged(e,t,r)}function TE(n,e,t){return me(n).beforeAuthStateChanged(e,t)}function AE(n,e,t,r){return me(n).onAuthStateChanged(e,t,r)}function bE(n){return me(n).signOut()}const Ci="__sak";/**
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
 */class gf{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Ci,"1"),this.storage.removeItem(Ci),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const SE=1e3,RE=10;class _f extends gf{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=rf(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},i=this.storage.getItem(r);jv()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,RE):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},SE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}_f.type="LOCAL";const CE=_f;/**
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
 */function PE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class eo{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new eo(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(a).map(async h=>h(t.origin,i)),l=await PE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}eo.receivers=[];/**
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
 */function lc(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class DE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((c,l)=>{const h=lc("",20);s.port1.start();const f=setTimeout(()=>{l(new Error("unsupported_event"))},r);a={messageChannel:s,onMessage(_){const m=_;if(m.data.eventId===h)switch(m.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(f),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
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
 */function St(){return window}function kE(n){St().location.href=n}/**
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
 */function Ef(){return typeof St().WorkerGlobalScope<"u"&&typeof St().importScripts=="function"}async function VE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function NE(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function OE(){return Ef()?self:null}/**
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
 */const If="firebaseLocalStorageDb",ME=1,Pi="firebaseLocalStorage",wf="fbase_key";class Is{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function to(n,e){return n.transaction([Pi],e?"readwrite":"readonly").objectStore(Pi)}function LE(){const n=indexedDB.deleteDatabase(If);return new Is(n).toPromise()}function ca(){const n=indexedDB.open(If,ME);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(Pi,{keyPath:wf})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(Pi)?e(r):(r.close(),await LE(),e(await ca()))})})}async function Nu(n,e,t){const r=to(n,!0).put({[wf]:e,value:t});return new Is(r).toPromise()}async function xE(n,e){const t=to(n,!1).get(e),r=await new Is(t).toPromise();return r===void 0?null:r.value}function Ou(n,e){const t=to(n,!0).delete(e);return new Is(t).toPromise()}const FE=800,UE=3;class Tf{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await ca(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>UE)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Ef()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=eo._getInstance(OE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await VE(),!this.activeServiceWorker)return;this.sender=new DE(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||NE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await ca();return await Nu(e,Ci,"1"),await Ou(e,Ci),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Nu(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>xE(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Ou(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=to(s,!1).getAll();return new Is(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),FE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Tf.type="LOCAL";const qE=Tf;new ys(3e4,6e4);/**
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
 */function jE(n,e){return e?kt(e):(W(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class uc extends ac{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return tr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return tr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return tr(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function BE(n){return ff(n.auth,new uc(n),n.bypassAuthState)}function $E(n){const{auth:e,user:t}=n;return W(t,e,"internal-error"),df(t,new uc(n),n.bypassAuthState)}async function zE(n){const{auth:e,user:t}=n;return W(t,e,"internal-error"),gE(t,new uc(n),n.bypassAuthState)}/**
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
 */class Af{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return BE;case"linkViaPopup":case"linkViaRedirect":return zE;case"reauthViaPopup":case"reauthViaRedirect":return $E;default:vt(this.auth,"internal-error")}}resolve(e){xt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){xt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const HE=new ys(2e3,1e4);class Gn extends Af{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Gn.currentPopupAction&&Gn.currentPopupAction.cancel(),Gn.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return W(e,this.auth,"internal-error"),e}async onExecution(){xt(this.filter.length===1,"Popup operations only handle one event");const e=lc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(bt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(bt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Gn.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(bt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,HE.get())};e()}}Gn.currentPopupAction=null;/**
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
 */const WE="pendingRedirect",ni=new Map;class GE extends Af{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=ni.get(this.auth._key());if(!e){try{const r=await KE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}ni.set(this.auth._key(),e)}return this.bypassAuthState||ni.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function KE(n,e){const t=YE(e),r=JE(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function QE(n,e){ni.set(n._key(),e)}function JE(n){return kt(n._redirectPersistence)}function YE(n){return ti(WE,n.config.apiKey,n.name)}async function XE(n,e,t=!1){if(ut(n.app))return Promise.reject(Vt(n));const r=vn(n),s=jE(r,e),a=await new GE(r,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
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
 */const ZE=600*1e3;class eI{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!tI(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!bf(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(bt(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=ZE&&this.cachedEventUids.clear(),this.cachedEventUids.has(Mu(e))}saveEventToCache(e){this.cachedEventUids.add(Mu(e)),this.lastProcessedEventTime=Date.now()}}function Mu(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function bf({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function tI(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return bf(n);default:return!1}}/**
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
 */async function nI(n,e={}){return qt(n,"GET","/v1/projects",e)}/**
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
 */const rI=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,sI=/^https?/;async function iI(n){if(n.config.emulator)return;const{authorizedDomains:e}=await nI(n);for(const t of e)try{if(oI(t))return}catch{}vt(n,"unauthorized-domain")}function oI(n){const e=oa(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!sI.test(t))return!1;if(rI.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const aI=new ys(3e4,6e4);function Lu(){const n=St().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function cI(n){return new Promise((e,t)=>{var r,s,i;function a(){Lu(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Lu(),t(bt(n,"network-request-failed"))},timeout:aI.get()})}if(!((s=(r=St().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=St().gapi)===null||i===void 0)&&i.load)a();else{const c=Jv("iframefcb");return St()[c]=()=>{gapi.load?a():t(bt(n,"network-request-failed"))},of(`${Qv()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw ri=null,e})}let ri=null;function lI(n){return ri=ri||cI(n),ri}/**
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
 */const uI=new ys(5e3,15e3),hI="__/auth/iframe",dI="emulator/auth/iframe",fI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},pI=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function mI(n){const e=n.config;W(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?sc(e,dI):`https://${n.config.authDomain}/${hI}`,r={apiKey:e.apiKey,appName:n.name,v:dr},s=pI.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${cs(r).slice(1)}`}async function gI(n){const e=await lI(n),t=St().gapi;return W(t,n,"internal-error"),e.open({where:document.body,url:mI(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:fI,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const a=bt(n,"network-request-failed"),c=St().setTimeout(()=>{i(a)},uI.get());function l(){St().clearTimeout(c),s(r)}r.ping(l).then(l,()=>{i(a)})}))}/**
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
 */const _I={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},yI=500,vI=600,EI="_blank",II="http://localhost";class xu{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function wI(n,e,t,r=yI,s=vI){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},_I),{width:r.toString(),height:s.toString(),top:i,left:a}),h=Je().toLowerCase();t&&(c=Xd(h)?EI:t),Jd(h)&&(e=e||II,l.scrollbars="yes");const f=Object.entries(l).reduce((m,[w,C])=>`${m}${w}=${C},`,"");if(qv(h)&&c!=="_self")return TI(e||"",c),new xu(null);const _=window.open(e||"",c,f);W(_,n,"popup-blocked");try{_.focus()}catch{}return new xu(_)}function TI(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const AI="__/auth/handler",bI="emulator/auth/handler",SI=encodeURIComponent("fac");async function Fu(n,e,t,r,s,i){W(n.config.authDomain,n,"auth-domain-config-required"),W(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:dr,eventId:s};if(e instanceof uf){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",$p(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,_]of Object.entries({}))a[f]=_}if(e instanceof Es){const f=e.getScopes().filter(_=>_!=="");f.length>0&&(a.scopes=f.join(","))}n.tenantId&&(a.tid=n.tenantId);const c=a;for(const f of Object.keys(c))c[f]===void 0&&delete c[f];const l=await n._getAppCheckToken(),h=l?`#${SI}=${encodeURIComponent(l)}`:"";return`${RI(n)}?${cs(c).slice(1)}${h}`}function RI({config:n}){return n.emulator?sc(n,bI):`https://${n.authDomain}/${AI}`}/**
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
 */const xo="webStorageSupport";class CI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=vf,this._completeRedirectFn=XE,this._overrideRedirectResult=QE}async _openPopup(e,t,r,s){var i;xt((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const a=await Fu(e,t,r,oa(),s);return wI(e,a,lc())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await Fu(e,t,r,oa(),s);return kE(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(xt(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await gI(e),r=new eI(e);return t.register("authEvent",s=>(W(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(xo,{type:xo},s=>{var i;const a=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[xo];a!==void 0&&t(!!a),vt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=iI(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return rf()||Yd()||oc()}}const PI=CI;var Uu="@firebase/auth",qu="1.10.8";/**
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
 */class DI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){W(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function kI(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function VI(n){rr(new Pn("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;W(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:sf(n)},h=new Wv(r,s,i,l);return nE(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),rr(new Pn("auth-internal",e=>{const t=vn(e.getProvider("auth").getImmediate());return(r=>new DI(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),nn(Uu,qu,kI(n)),nn(Uu,qu,"esm2017")}/**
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
 */const NI=300,OI=Ju("authIdTokenMaxAge")||NI;let ju=null;const MI=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>OI)return;const s=t==null?void 0:t.token;ju!==s&&(ju=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function LI(n=nh()){const e=fa(n,"auth");if(e.isInitialized())return e.getImmediate();const t=tE(n,{popupRedirectResolver:PI,persistence:[qE,CE,vf]}),r=Ju("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const a=MI(i.toString());TE(t,a,()=>a(t.currentUser)),wE(t,c=>a(c))}}const s=Ku("auth");return s&&rE(t,`http://${s}`),t}function xI(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}Gv({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=bt("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",xI().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});VI("Browser");const FI={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_FIREBASE_API_KEY:"AIzaSyDWQ_ZkXYywvawF5g82-khqu9kA_y_aKhg",VITE_FIREBASE_APP_ID:"1:594855740151:web:c25074439bfc12cf8b89f2",VITE_FIREBASE_AUTH_DOMAIN:"garagem-57fb0.firebaseapp.com",VITE_FIREBASE_MESSAGING_SENDER_ID:"594855740151",VITE_FIREBASE_PROJECT_ID:"garagem-57fb0",VITE_FIREBASE_STORAGE_BUCKET:"garagem-57fb0.firebasestorage.app",VITE_ORG_ID:"garagem"},Yt=FI,UI=Yt.VITE_FIREBASE_PROJECT_ID,Di=th({projectId:UI,apiKey:Yt.VITE_FIREBASE_API_KEY,appId:Yt.VITE_FIREBASE_APP_ID,authDomain:Yt.VITE_FIREBASE_AUTH_DOMAIN,storageBucket:Yt.VITE_FIREBASE_STORAGE_BUCKET,messagingSenderId:Yt.VITE_FIREBASE_MESSAGING_SENDER_ID}),ge=Di?LI(Di):null,de=Di?Xy(Di):null,si=Yt.VITE_ORG_ID,qI=(n,e)=>IE(ge,n,e);async function jI(n,e){const t=await EE(ge,n,e);return await mf(t.user),t}async function BI(){return ge!=null&&ge.currentUser?(await Gd(ge.currentUser),ge.currentUser.emailVerified):!1}async function $I(n){if(!de||!n.email||!n.emailVerified)return!1;const e=B("members",n.uid),t=B("invites",n.email.toLowerCase());return be(de,async r=>{const s=await r.get(e);if(s.exists())return s.data().active===!0;const i=await r.get(t),a=i.data();return i.exists()&&((a==null?void 0:a.active)!==!0||a.email!==n.email.toLowerCase())?!1:(r.set(e,{email:n.email.toLowerCase(),role:(a==null?void 0:a.role)||"mecanico",active:!0,...ae()}),!0)})}const zI=n=>vE(ge,n),HI=()=>ge!=null&&ge.currentUser?mf(ge.currentUser):Promise.reject(new Error("Entre novamente para reenviar o e-mail.")),Sf=()=>bE(ge);let K="",xn="";const _e=n=>Yy(de,"organizations",si,n),B=(n,e)=>we(_e(n),e);function WI(n){if(!ge){n("login");return}AE(ge,async e=>{var t;if(K="",xn=(e==null?void 0:e.email)||"",!e){n("login");return}if(!e.emailVerified){n("verify-email");return}try{let r=(await yt(B("members",e.uid))).data();if(r||await $I(e)&&(r=(await yt(B("members",e.uid))).data()),((t=ge==null?void 0:ge.currentUser)==null?void 0:t.uid)!==e.uid)return;r!=null&&r.active?(K=r.role,n("ok")):n("pending")}catch{n("access-error")}})}const Fo=1;let Lr=null;function GI(){return K!=="admin"?Promise.resolve():Lr||(Lr=(async()=>{const n=B("settings","schemaMigration"),e=await yt(n);if(e.exists()&&e.data().version>=Fo)return;const t=await Se("payables");for(const r of t)r.paymentMethod||r.cancelled||await be(de,async s=>{const i=B("payables",r.id),a=await s.get(i);!a.exists()||a.data().paymentMethod||a.data().cancelled||s.update(i,{paymentMethod:"nao_informado",...ye()})});await be(de,async r=>{var i;const s=await r.get(n);(((i=s.data())==null?void 0:i.version)||0)>=Fo||r.set(n,{version:Fo,...s.exists()?ye():ae()},{merge:!0})})})().finally(()=>{Lr=null}),Lr)}async function Se(n,e=[]){const t=[];let r;do{const s=K==="mecanico"&&n==="orders"?[tt("executor","==",xn)]:[],i=await hv(iv(_e(n),...e,...s,...r?[av(r)]:[],ov(200)));t.push(...i.docs.map(a=>({...a.data(),id:a.id}))),r=i.size===200?i.docs.at(-1):void 0}while(r);return t}const ye=()=>({updatedBy:ge.currentUser.uid,updatedAt:Ud()}),ae=()=>({...ye(),createdBy:ge.currentUser.uid,createdAt:Ud()});async function hc(n,e){const t=n==="assets"?e.plate:n==="parts"?e.sku:n==="invites"?e.email.toLowerCase():null,r=t?B(n,t):we(_e(n));t?await be(de,async s=>{if((await s.get(r)).exists())throw Error("Identificador já cadastrado.");s.set(r,{...e,...ae()})}):await xd(r,{...e,...ae()})}async function bn(n,e,t){await Fd(B(n,e),{...t,...ye()})}async function KI(n,e,t,r,s=""){if(!navigator.onLine)throw Error("É necessária conexão para movimentar o estoque.");const i=we(_e("movements"));await be(de,async a=>{const c=B(n==="entrada"?"purchases":"lots",e),l=(await a.get(c)).data();if(!l||!Number.isSafeInteger(t)||t<=0)throw Error("Quantidade inválida.");let h=e,f=l.purchaseId;if(n==="entrada"){if(l.received+t>l.qty)throw Error("Quantidade superior ao saldo do pedido.");h=i.id,f=e,a.set(B("lots",h),{purchaseId:f,partId:l.partId,received:t,balance:t,unitCost:l.unitCost,lastMove:i.id,date:r,...ae()}),a.update(c,{received:l.received+t,lastMove:i.id,...ye()})}else{const _=B("orders",s),m=(await a.get(_)).data();if(!m||!dt(m.status)||t>l.balance-(l.reserved||0))throw Error("Confira a OS e o saldo atual do lote.");a.update(c,{balance:l.balance-t,lastMove:i.id,...ye()}),a.update(_,{materials:m.materials+t*l.unitCost,lastMove:i.id,...ye()})}a.set(i,{kind:n,lotId:h,purchaseId:f,orderId:s,qty:t,date:r,...ae()})})}async function QI(n,e,t,r){const s=await Se("externalItems",[tt("orderId","==",n)]),i=await Se("movements",[tt("orderId","==",n)]),a=new Map;for(const l of s){const h=l.installments||1;a.set(l.id,Array.from({length:h},()=>we(_e("payables"))))}const c=we(_e("payables"));await be(de,async l=>{var w,C;const h=B("orders",n),f=(await l.get(h)).data();if(!f||!dt(f.status)||e<f.date)throw Error("Confira a situação da OS e a data da conclusão.");const _=s.reduce((S,R)=>S+R.qty*R.unitCost,0);if((w=f.initialMoveIds)!=null&&w.some(S=>!i.some(R=>R.id===S))||(C=f.initialExternalIds)!=null&&C.some(S=>!s.some(R=>R.id===S))||_!==(f.directCost||0))throw Error("As peças da oficina foram alteradas. Tente concluir a OS novamente.");if(t){const S=B("plans",t),R=(await l.get(S)).data();if(!R||R.assetId!==f.assetId||R.type!==f.type||R.date>e||r<R.km||R.intervalKm&&r<0)throw Error("Confira o plano, a data e o odômetro de conclusão.");l.update(S,{date:e,km:r,lastOrderId:n,...ye()})}l.update(h,{status:"concluida",completedDate:e,exitKm:r,...t?{planId:t}:{},...ye()});const m=f.executorName||f.location;for(const S of s){if(S.billingPosted)continue;const R=S.qty*S.unitCost,M=S.installments||1,F=Math.floor(R/M),j=R%M,[ie,ke,Z]=(S.dueDate||S.date).split("-").map(Number);for(let T=0;T<M;T++){const y=new Date(Date.UTC(ie,ke-1+T,1)),I=new Date(Date.UTC(y.getUTCFullYear(),y.getUTCMonth()+1,0)).getUTCDate();y.setUTCDate(Math.min(Z,I));const g=F+(T<j?1:0);if(g<=0)continue;const v="Parcela "+(T+1)+"/"+M+" · Peça: "+S.name+(S.brand?" · "+S.brand:"")+" — "+S.qty+" × "+X(S.unitCost)+" = "+X(R);l.set(a.get(S.id)[T],{purchaseId:"",orderId:n,sourceId:S.id,componentType:"peca",supplierName:S.supplierName||m,responsible:m,component:v,amount:g,installment:T+1,installments:M,dueDate:y.toISOString().slice(0,10),paymentMethod:S.paymentMethod||"boleto",paid:!1,...ae()})}}f.mode==="externa"&&f.labor>0&&!f.laborBilled&&l.set(c,{purchaseId:"",orderId:n,sourceId:"labor",componentType:"mao_de_obra",supplierName:m,responsible:m,component:"Mão de obra — "+f.description,amount:f.labor,installment:1,installments:1,dueDate:f.dueDate||e,paymentMethod:f.paymentMethod||"boleto",paid:!1,...ae()})})}async function JI(n,e){const t=e.paymentTerms==="parcelado"?Number(e.installments):1;if(!Number.isInteger(t)||t<1||t>12)throw Error("Informe entre 1 e 12 parcelas.");const r=e.qty*e.unitCost;if(r>0&&r<t)throw Error("O valor da peça deve cobrir ao menos um centavo em cada parcela.");const s={...e};if(delete s.paymentTerms,!/^\d{4}-\d{2}-\d{2}$/.test(e.dueDate)||!e.paymentMethod)throw Error("Informe forma e vencimento do pagamento.");const i=we(_e("externalItems")),a=B("orders",n),c=Array.from({length:t},()=>we(_e("payables")));await be(de,async l=>{const h=(await l.get(a)).data();if(!h||!dt(h.status))throw Error("Aguarde a geração das cobranças da OS.");l.set(i,{...s,installments:t,billingPosted:r>0,orderId:n,...ae()});for(let f=0;f<t&&r>0;f++){const[_,m,w]=e.dueDate.split("-").map(Number),C=new Date(Date.UTC(_,m-1+f,1));C.setUTCDate(Math.min(w,new Date(Date.UTC(C.getUTCFullYear(),C.getUTCMonth()+1,0)).getUTCDate())),l.set(c[f],{purchaseId:"",orderId:n,sourceId:i.id,componentType:"peca",supplierName:e.supplierName||h.executorName||h.location,responsible:h.executorName||h.location,component:"Peça: "+e.name+" — "+e.qty+" × "+X(e.unitCost),amount:Math.floor(r/t)+(f<r%t?1:0),installment:f+1,installments:t,dueDate:C.toISOString().slice(0,10),paymentMethod:e.paymentMethod,paid:!1,...ae()})}l.update(a,{directCost:(h.directCost||0)+e.qty*e.unitCost,lastExternalId:i.id,...ye()})})}async function YI(n){await be(de,async e=>{const t=n.map(s=>B("assets",s.plate));if((await Promise.all(t.map(s=>e.get(s)))).some(s=>s.exists()))throw Error("Há placas já cadastradas. Nenhum ativo foi importado.");t.forEach((s,i)=>e.set(s,{...n[i],...ae()}))})}async function XI(n,e,t){const r=qd(de),s=we(_e("purchases")).id;if(e!==void 0){if(!e.trim())throw Error("Informe o nome do fornecedor.");const i=we(_e("suppliers"));r.set(i,{name:e,contact:"",city:"",taxId:"",...ae()}),n=n.map(a=>({...a,supplierId:i.id}))}if(t&&(!t.responsible.trim()||!Number.isInteger(t.installments)||t.installments<1||t.installments>36||!/^\d{4}-\d{2}-\d{2}$/.test(t.dueDate)||!t.paymentMethod))throw Error("Confira responsável, vencimento e parcelas (1 a 36).");for(const i of n){const a=we(_e("purchases"));if(r.set(a,{...i,orderRef:s,received:0,lastMove:"",...ae()}),t){const c=i.qty*i.unitCost-(i.discount||0)+(i.freight||0);if(c<t.installments)throw Error("O valor deve permitir parcelas de pelo menos um centavo.");const[l,h,f]=t.dueDate.split("-").map(Number);for(let _=0;_<t.installments;_++){const m=new Date(Date.UTC(l,h-1+_,1)),w=new Date(Date.UTC(m.getUTCFullYear(),m.getUTCMonth()+1,0)).getUTCDate();m.setUTCDate(Math.min(f,w)),r.set(we(_e("payables")),{purchaseId:a.id,supplierName:i.supplierName,responsible:t.responsible,amount:Math.floor(c/t.installments)+(_<c%t.installments?1:0),installment:_+1,installments:t.installments,dueDate:m.toISOString().slice(0,10),paymentMethod:t.paymentMethod,paid:!1,...ae()})}}}await r.commit()}async function ZI(n,e,t){if(n==="orders"){const r=await Promise.all([Se(n,[tt("status","in",["aberta","agendada","em_execucao"])]),Se(n,[tt("completedDate",">=",e),tt("completedDate","<=",t)])]);return[...new Map(r.flat().map(s=>[s.id,s])).values()]}return n==="movements"||n==="payments"||n==="refunds"?Se(n,[tt("date",">=",e),tt("date","<=",t)]):Se(n)}const ew=n=>Se("externalItems",[tt("orderId","==",n)]);async function tw(){const n=await yt(B("settings","alerts"));return n.exists()?[{...n.data(),id:n.id}]:[]}const nw=n=>Se("reservations",[tt("orderId","==",n)]);async function rw(n,e,t){if(e.length+t.length>10)throw Error("Selecione até 10 peças por OS.");if(new Set(e.map(m=>m.lotId)).size!==e.length||e.some(m=>!m.lotId||!Number.isSafeInteger(m.qty)||m.qty<1)||t.some(m=>!m.name.trim()||m.name.trim().length>40||!Number.isSafeInteger(m.qty)||m.qty<1||!Number.isSafeInteger(m.unitCost)||m.unitCost<1))throw Error("Confira as peças e quantidades da OS.");const r=Number(n.installments||1),s=t.reduce((m,w)=>m+w.qty*w.unitCost,0),i=n.labor+s;if(!Number.isSafeInteger(i)||!Number.isInteger(r)||r<1||r>12||i>0&&i<r||!n.paymentMethod||!/^\d{4}-\d{2}-\d{2}$/.test(n.dueDate))throw Error("Confira forma, parcelas e vencimento do pagamento.");const a=we(_e("orders")),c=B("counters","orders"),l=e.map(()=>we(_e("movements"))),h=t.map(()=>we(_e("externalItems"))),f=await Promise.all(e.map(m=>yt(B("lots",m.lotId))));e.forEach((m,w)=>{const C=f[w].data();if(!C||m.qty>C.balance-(C.reserved||0))throw Error("Saldo insuficiente para uma das peças do estoque.")});const _=await be(de,async m=>{const w=(await m.get(c)).data(),C=((w==null?void 0:w.value)||0)+1;return m.set(c,{value:C,orderId:a.id}),m.set(a,{...n,laborBilled:n.labor>0,sequence:C,materials:0,lastMove:"",initialMoveIds:l.map(S=>S.id),initialStockLines:e.map((S,R)=>({id:l[R].id,lotId:S.lotId,qty:S.qty})),directCost:0,lastExternalId:"",initialExternalIds:h.map(S=>S.id),initialOfficeLines:t.map((S,R)=>({id:h[R].id,name:S.name.trim(),qty:S.qty,unitCost:S.unitCost})),billTotal:i,billComponent:("OS "+String(C).padStart(4,"0")+" · Mão de obra: "+X(n.labor)+t.map(S=>" · "+S.name.trim()+": "+S.qty+" × "+X(S.unitCost)+" = "+X(S.qty*S.unitCost)).join("")+" · Total: "+X(i)).slice(0,1e3),...ae()}),C});try{await Rf(a.id)}catch(m){return console.warn("OS criada; peças ou cobrança serão retomadas no próximo acesso:",m),{billingPending:!0,sequence:_}}return{billingPending:!1,sequence:_}}async function Rf(n){if(!["admin","gerente"].includes(K))return;const t=(await yt(B("orders",n))).data();if(!(t!=null&&t.billComponent)||t.deleted||t.cancelled||(await yt(B("orderBilling",n))).exists())return;for(const i of t.initialStockLines||[]){const a=B("movements",i.id);await be(de,async c=>{if((await c.get(a)).exists())return;const l=B("lots",i.lotId),h=B("orders",n),[f,_]=await Promise.all([c.get(l),c.get(h)]),m=f.data(),w=_.data();if(!m||!w||!dt(w.status)||i.qty>m.balance-(m.reserved||0))throw Error("Saldo insuficiente para concluir as peças do estoque da OS.");c.update(l,{balance:m.balance-i.qty,lastMove:i.id,...ye()}),c.update(h,{materials:(w.materials||0)+i.qty*m.unitCost,lastMove:i.id,...ye()}),c.set(a,{kind:"consumo",lotId:i.lotId,orderId:n,purchaseId:m.purchaseId,qty:i.qty,date:t.date,...ae()})})}for(const i of t.initialOfficeLines||[]){const a=B("externalItems",i.id);await be(de,async c=>{if((await c.get(a)).exists())return;const l=(await c.get(B("orders",n))).data();if(!l||!dt(l.status))throw Error("A OS precisa estar aberta para registrar as peças da oficina.");c.set(a,{orderId:n,name:i.name,brand:"",qty:i.qty,unitCost:i.unitCost,date:t.date,supplierName:t.executorName||t.location,installments:t.installments,paymentMethod:t.paymentMethod,dueDate:t.dueDate,billingPosted:!0,...ae()}),c.update(B("orders",n),{directCost:(l.directCost||0)+i.qty*i.unitCost,lastExternalId:i.id,...ye()})})}const r=t.installments||1,s=t.billTotal;for(let i=0;i<r&&s>0;i++){const a=B("payables",n+"-parcela-"+(i+1)),[c,l,h]=t.dueDate.split("-").map(Number),f=new Date(Date.UTC(c,l-1+i,1));f.setUTCDate(Math.min(h,new Date(Date.UTC(f.getUTCFullYear(),f.getUTCMonth()+1,0)).getUTCDate())),await be(de,async _=>{var m,w;(await _.get(a)).exists()||_.set(a,{purchaseId:"",orderId:n,sourceId:(m=t.initialExternalIds)!=null&&m.length?"bundle":"labor",componentType:(w=t.initialExternalIds)!=null&&w.length?"os_lote":"mao_de_obra",supplierName:t.executorName||t.location,responsible:t.executorName||t.location,component:t.billComponent,amount:Math.floor(s/r)+(i<s%r?1:0),installment:i+1,installments:r,dueDate:f.toISOString().slice(0,10),paymentMethod:t.paymentMethod,paid:!1,...ae()})})}await be(de,async i=>{const a=B("orderBilling",n);(await i.get(a)).exists()||i.set(a,{orderId:n,...ae()})})}async function Cf(n){if(!n.orderId||!["instalacao","servico"].includes(n.type||""))throw Error("Garantia da OS inválida.");const e=n.orderId,r=(await yt(B("orders",e))).data(),s=n.type==="instalacao"?r==null?void 0:r.partWarranty:r==null?void 0:r.laborWarranty;if(!r||!s||r.deleted||r.cancelled)throw Error("Garantia da OS não encontrada.");const i=(await Se("warranties",[tt("orderId","==",e)])).find(c=>c.type===n.type&&!c.deleted&&!c.cancelled);if(i)return i.id;const a=B("warranties",n.id);return await be(de,async c=>{(await c.get(a)).exists()||c.set(a,{assetId:r.assetId,orderId:e,issuer:r.executorName||r.location||"Garagem",type:n.type,date:r.date,endDate:s,coverage:(n.type==="instalacao"?"Peças":"Mão de obra")+" da OS "+(r.sequence?String(r.sequence).padStart(4,"0"):e.slice(0,7)),...ae()})}),a.id}async function sw(){if(!["admin","gerente"].includes(K))return;const[n,e]=await Promise.all([Se("orders"),Se("warranties")]),t=new Set(e.filter(r=>!r.deleted&&!r.cancelled).map(r=>`${r.orderId}:${r.type}`));for(const r of n)if(!(r.deleted||r.cancelled)){for(const[s,i,a]of[["partWarranty","instalacao","pecas"],["laborWarranty","servico","mao-de-obra"]])if(!(!r[s]||t.has(`${r.id}:${i}`)))try{await Cf({orderId:r.id,type:i,id:`osw-${r.id}-${a}`}),t.add(`${r.id}:${i}`)}catch(c){console.warn("Não foi possível registrar a garantia da OS",r.id,c)}}}async function iw(){if(["admin","gerente"].includes(K))for(const n of await Se("orders",[tt("billComponent",">","")]))await Rf(n.id)}const ki=(n,e,t,r)=>({kind:n,action:e,targetId:t,name:r.name.trim(),eventDate:r.date,reason:r.reason.trim(),supplier:r.supplier.trim(),amountPaid:r.amountPaid,actor:xn,...ae()});async function ow(n,e,t,r){if(K!=="admin")throw Error("Apenas o administrador pode confirmar esta ação.");if(!r.name.trim()||!r.reason.trim()||!r.supplier.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||r.amountPaid<0)throw Error("Preencha responsável, data, motivo, fornecedor ou oficina e valor pago.");const s=(await Se("payables")).filter(_=>(n==="orders"?_.orderId:_.purchaseId)===e),i=(await Se("payments")).filter(_=>(n==="orders"?_.orderId:_.purchaseId)===e),a=n==="orders"?(await Se("movements",[tt("orderId","==",e)])).filter(_=>_.kind==="consumo"&&_.qty>(_.reversed||0)):[],c=s.filter(_=>_.paid).reduce((_,m)=>_+m.amount,0)+i.reduce((_,m)=>_+m.amount-(m.refunded||0),0);if(c!==r.amountPaid)throw Error("O valor pago deve corresponder aos pagamentos registrados: "+(c/100).toFixed(2).replace(".",",")+".");const l=B(n,e),h=we(_e("deletionLogs")),f=we(_e("refundRequests"));await be(de,async _=>{const m=(await _.get(l)).data();if(!m||m.deleted||m.cancelled)throw Error("Registro já encerrado.");if(n==="purchases"&&m.received>0)throw Error("Devolva as peças recebidas antes de excluir ou cancelar a compra.");if(n==="orders"&&(a.length||m.materials||m.reservedUnits))throw Error("Reverta as peças e reservas da OS antes de excluir ou cancelar.");if(t==="excluir"&&c>0)throw Error("Há valor pago. Use Cancelar para registrar o estorno.");_.update(l,{[t==="excluir"?"deleted":"cancelled"]:!0,lastAuditId:h.id,...ye()});for(const w of s)t==="excluir"?_.delete(B("payables",w.id)):_.update(B("payables",w.id),{cancelled:!0,...ye()});_.set(h,ki(n,t,e,r)),t==="cancelar"&&c>0&&_.set(f,{...ki(n,"estorno",e,r),status:"pendente"})})}async function aw(n){if(K!=="admin")throw Error("Apenas o administrador pode confirmar o estorno.");await be(de,async e=>{const t=B("refundRequests",n),r=(await e.get(t)).data();if(!r||r.status!=="pendente")throw Error("Estorno indisponível.");e.update(t,{status:"concluido",...ye()}),e.set(we(_e("deletionLogs")),ki(r.kind,"estorno_concluido",r.targetId,{name:r.name,date:r.eventDate,reason:r.reason,supplier:r.supplier,amountPaid:r.amountPaid}))})}const cw=["assets","parts","suppliers","purchases","lots","movements","orders","plans","warranties","payments","externalItems","reservations","inventoryControls","warrantyClaims","refunds","payables","refundRequests","orderBilling"],Pf=21e4;async function la(n,e){const t=await crypto.subtle.importKey("raw",new TextEncoder().encode(n),"PBKDF2",!1,["deriveBits"]),r=Uint8Array.from(e.match(/.{2}/g).map(i=>parseInt(i,16))),s=await crypto.subtle.deriveBits({name:"PBKDF2",salt:r,iterations:Pf,hash:"SHA-256"},t,256);return Array.from(new Uint8Array(s),i=>i.toString(16).padStart(2,"0")).join("")}async function lw(n){const e=ge==null?void 0:ge.currentUser;if(!(e!=null&&e.email))throw Error("Entre novamente na conta de administrador.");await yE(e,Ln.credential(e.email,n))}async function uw(){return K!=="admin"?!1:(await yt(B("settings","resetSecurity"))).exists()}async function hw(n,e){if(K!=="admin")throw Error("Apenas o administrador pode alterar esta senha.");if(e.length<6)throw Error("Use pelo menos 6 caracteres para a senha de exclusão geral.");const t=Array.from(crypto.getRandomValues(new Uint8Array(16)),s=>s.toString(16).padStart(2,"0")).join(""),r=await la(e,t);await be(de,async s=>{const i=B("settings","resetSecurity"),a=(await s.get(i)).data();if(a&&(!n||await la(n,a.salt)!==a.hash))throw Error("A senha atual de exclusão geral está incorreta.");const c=we(_e("deletionLogs"));s.set(c,ki("seguranca",a?"senha_reset_alterada":"senha_reset_criada","resetSecurity",{name:xn,date:Re(),reason:"Alteração da senha de exclusão geral",supplier:"Sistema",amountPaid:0})),a?s.update(i,{salt:t,hash:r,lastAuditId:c.id,...ye()}):s.set(i,{salt:t,hash:r,iterations:Pf,lastAuditId:c.id,...ae()})})}async function dw(n,e,t,r){if(K!=="admin"||!n.trim()||!e.trim()||!t||!r)throw Error("Preencha nome, motivo e as duas senhas.");const s=(await yt(B("settings","resetSecurity"))).data();if(!s)throw Error("Crie a senha de exclusão geral em Configurações antes do reset.");if(await la(r,s.salt)!==s.hash)throw Error("Senha de exclusão geral incorreta.");await lw(t);const i=we(_e("deletionLogs"));await xd(i,{kind:"geral",action:"reset_iniciado",targetId:"geral",name:n.trim(),eventDate:new Date().toISOString().slice(0,10),reason:e.trim(),supplier:"geral",amountPaid:0,actor:xn,...ae()});for(const a of cw){const c=await Se(a);for(let l=0;l<c.length;l+=300){const h=qd(de);for(const f of c.slice(l,l+300))h.delete(B(a,f.id));await h.commit()}}(await yt(B("counters","orders"))).exists()&&await dv(B("counters","orders")),await Fd(i,{action:"reset_concluido",...ye()})}async function fw(){return Se("members",[tt("role","==","mecanico"),tt("active","==",!0)])}async function pw(n,e,t,r){const s=r.trim();if(!navigator.onLine)throw Error("É necessária conexão para registrar a devolução.");if(!Number.isSafeInteger(e)||e<=0)throw Error("Informe uma quantidade inteira positiva.");if(!s||s.length>500)throw Error("Informe um motivo com até 500 caracteres.");const i=we(_e("movements")),a=B("movements",n);await be(de,async c=>{const l=(await c.get(a)).data();if(!l||!["entrada","consumo"].includes(l.kind))throw Error("Selecione uma entrada ou uma instalação.");const h=(l.reversed??0)+e;if(h>l.qty)throw Error("A quantidade supera o saldo a devolver desse movimento.");if(t<l.date)throw Error("A devolução deve ocorrer a partir da data do movimento original.");const f=l.kind==="entrada",_=B("lots",l.lotId),m=f?B("purchases",l.purchaseId):B("orders",l.orderId),[w,C]=await Promise.all([c.get(_),c.get(m)]),S=w.data(),R=C.data();if(!S||!R)throw Error("O lote ou o registro de origem está indisponível.");const M={lastMove:i.id,...ye()};if(f){if(e>S.balance||e>R.received)throw Error("A quantidade supera o saldo disponível para o fornecedor.");c.update(m,{received:R.received-e,...M})}else{if(!["aberta","agendada","em_execucao"].includes(R.status))throw Error("A devolução de uma instalação exige uma OS ativa.");c.update(m,{materials:R.materials-e*S.unitCost,...M})}c.update(_,{balance:S.balance+(f?-e:e),...M}),c.update(a,{reversed:h,lastReversal:i.id,...ye()}),c.set(i,{kind:f?"devolucao_fornecedor":"devolucao_estoque",lotId:l.lotId,purchaseId:l.purchaseId,orderId:l.orderId,sourceId:n,date:t,qty:e,reason:s,...ae()})})}const Df="plate;type;model;fleet;km;date;status";function mw(n){const e=n.replace(/^\uFEFF/,"").trim().split(/\r?\n/);if(e.shift()!==Df)throw Error("Use o cabeçalho do modelo, mantendo a ordem das colunas.");if(!e.length||e.length>50)throw Error("Importe de 1 a 50 ativos por arquivo.");const t=new Set;return e.map((r,s)=>{const i=r.split(";").map(S=>S.trim()),[a,c,l,h,f,_,m]=i,w=a.toUpperCase().replace("-",""),C=f===""?-1:Number(f);if(i.length!==7||!/^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(w)||t.has(w)||!["caminhao","carreta"].includes(c)||!l||!Number.isSafeInteger(C)||C<-1||!/^\d{4}-\d{2}-\d{2}$/.test(_)||!Number.isFinite(Date.parse(_))||new Date(_).toISOString().slice(0,10)!==_||!["ativo","em_manutencao","inativo","vendido"].includes(m))throw Error("Linha "+(s+2)+" inválida ou placa duplicada.");return t.add(w),{plate:w,type:c,model:l,fleet:h,km:C,date:_,status:m}})}function gw(n,e){const t=e.filter(i=>!i.deleted&&!i.cancelled),r=new Set(t.filter(i=>i.orderId).map(i=>`${i.orderId}:${i.type}`)),s=[];for(const i of n){if(i.deleted||i.cancelled)continue;const a=i.sequence?String(i.sequence).padStart(4,"0"):i.id.slice(0,7);for(const[c,l,h,f]of[["partWarranty","instalacao","pecas","Peças"],["laborWarranty","servico","mao-de-obra","Mão de obra"]])!i[c]||r.has(`${i.id}:${l}`)||s.push({id:`osw-${i.id}-${h}`,orderId:i.id,assetId:i.assetId,issuer:i.executorName||i.location||"Garagem",type:l,date:i.date,endDate:i[c],coverage:`${f} da OS ${a}`,virtual:!0})}return[...t,...s]}async function Br(n,e,t){const r=(await n.get(B(e,t))).data();if(!r)throw Error("Registro de origem indisponível.");return r}function no(n,e,t,r,s,i,a){const c=n==="consumo",l=we(_e(c?"movements":"inventoryControls"));if(!Number.isSafeInteger(s)||s<=0)throw Error("Informe uma quantidade inteira positiva.");return be(de,async h=>{let f=e,_=t,m=r;if(m){const F=await Br(h,"reservations",m);if(f=F.lotId,_=F.orderId,s>F.remaining)throw Error("Quantidade superior à reserva.")}const w=await Br(h,"lots",f),C=_?await Br(h,"orders",_):void 0,S=w.balance-(w.reserved||0),R=ye();if(["reserva","ajuste_saida"].includes(n)&&s>S)throw Error("Saldo livre insuficiente.");if(n==="reserva")m=l.id,h.set(B("reservations",m),{lotId:f,orderId:_,qty:s,remaining:s,date:i,lastControl:l.id,...ae()});else if(m){const F=await Br(h,"reservations",m);h.update(B("reservations",m),{remaining:F.remaining-s,lastControl:l.id,...R})}if(c){h.update(B("lots",f),{balance:w.balance-s,reserved:w.reserved-s,lastMove:l.id,...R}),h.update(B("orders",_),{reservedUnits:C.reservedUnits-s,materials:C.materials+w.unitCost*s,lastMove:l.id,...R}),h.set(l,{kind:n,lotId:f,orderId:_,purchaseId:w.purchaseId,reservationId:m,qty:s,date:i,...ae()});return}const M=["reserva","ajuste_entrada"].includes(n)?s:-s;C?(h.update(B("orders",_),{reservedUnits:(C.reservedUnits||0)+M,lastReservation:l.id,...R}),h.update(B("lots",f),{reserved:(w.reserved||0)+M,lastControl:l.id,...R})):h.update(B("lots",f),{balance:w.balance+M,adjustment:(w.adjustment||0)+M,lastControl:l.id,...R}),h.set(l,{kind:n,lotId:f,orderId:_,reservationId:m,qty:s,date:i,reason:a,...ae()})})}const _w=(n,e,t,r,s)=>no("reserva",n,e,"",t,r,s),yw=(n,e,t,r)=>no("liberacao","","",n,e,t,r),vw=(n,e,t)=>no("consumo","","",n,e,t,""),Ew=(n,e,t,r)=>no(e>0?"ajuste_entrada":"ajuste_saida",n,"","",Math.abs(e),t,r),Iw=(n,e,t,r)=>hc("warrantyClaims",{warrantyId:n,date:e,reason:t,originKind:r,status:"aberta",closedDate:"",resolution:""}),ww=(n,e,t)=>bn("warrantyClaims",n,{status:"encerrada",closedDate:e,resolution:t});function Tw(n,e,t){const r=B("settings","alerts");return be(de,async s=>{const i=(await s.get(r)).exists(),a={nearDays:n,midDays:e,urgentDays:t};i?s.update(r,{...a,...ye()}):s.set(r,{...a,...ae()})})}function Aw(n,e,t,r){const s=we(_e("refunds"));return be(de,async i=>{const a=await Br(i,"payments",n),c=(a.refunded||0)+e;if(c>a.amount)throw Error("Reembolso superior ao valor pago.");i.update(B("payments",n),{refunded:c,lastRefund:s.id,...ye()}),i.set(s,{paymentId:n,amount:e,date:t,reason:r,...ae()})})}const ht={invites:[["email","E-mail autorizado","email"],["role","Perfil","select","gerente|comprador|mecanico|financeiro"]],assets:[["plate","Placa","plate"],["fleet","Número de frota","text"],["type","Tipo","select","caminhao|carreta"],["model","Marca e modelo","text"],["status","Situação","select","ativo|em_manutencao|inativo|vendido"],["km","Odômetro (km)","km"],["date","Data de referência","date"],["year","Ano (0 se desconhecido)","number"],["chassis","Chassi","optional"],["entryDate","Data de entrada","optionalDate"],["notes","Observações","optional"]],parts:[["sku","SKU","sku"],["name","Nome da peça","text"],["unit","Unidade","select","un|jogo|litro|metro|kg"],["minimum","Estoque mínimo","number"],["brand","Marca de referência","text"],["category","Categoria","optional"],["manufacturerCode","Código de fabricante","optional"],["compatibility","Compatibilidade","optional"],["description","Descrição","optional"]],suppliers:[["name","Razão social / nome","text"],["contact","Contato","optional"],["taxId","CPF / CNPJ","optional"],["city","Cidade / UF","optional"],["address","Endereço","optional"],["categories","Categoria","select","ambos|pecas|servicos"],["notes","Observações","optional"]],purchases:[["supplierId","Fornecedor","ref","suppliers"],["partId","Peça","ref","parts"],["brand","Marca comprada","text"],["qty","Quantidade pedida","positive"],["unitCost","Custo unitário (R$)","money"],["date","Data da compra","date"],["invoice","Referência fiscal","optional"],["warranty","Garantia até","optionalDate"]],orders:[["assetId","Ativo","ref","assets"],["type","Tipo de serviço","select","preventiva|corretiva|troca_oleo|revisao|inspecao|outro"],["date","Data de abertura","date"],["scheduledDate","Data programada","optionalDate"],["mode","Execução","select","interna|externa"],["priority","Criticidade","select","normal|alta|critica"],["executorName","Nome do mecânico ou da oficina","text"],["entryKm","Quilometragem de entrada","km"],["notes","Observações","optional"],["partWarranty","Garantia das peças até","optionalDate"],["laborWarranty","Garantia da mão de obra até","optionalDate"],["location","Garagem ou oficina responsável","text"],["description","Diagnóstico e serviço","text"],["labor","Mão de obra / serviços (R$)","money"]],plans:[["assetId","Ativo","ref","assets"],["type","Plano","select","revisao|troca_oleo|inspecao|freio"],["date","Última execução","date"],["days","Intervalo em dias (0 se inaplicável)","number"],["km","Odômetro na execução","km"],["intervalKm","Intervalo em km (0 se inaplicável)","number"]],warranties:[["assetId","Ativo","ref","assets"],["orderId","OS de origem","ref","orders"],["issuer","Emitente","text"],["type","Cobertura","select","instalacao|servico"],["date","Início","date"],["endDate","Término documentado","optionalDate"],["coverage","Condições e referência","text"]],payments:[["purchaseId","Compra","optRef","purchases"],["orderId","Ordem de serviço","optRef","orders"],["date","Data do pagamento","date"],["amount","Valor pago (R$)","money"],["note","Referência","text"]]},ws={dashboard:"Visão geral",assets:"Frota",orders:"Ordens de serviço",plans:"Agenda preventiva",parts:"Catálogo de peças",suppliers:"Fornecedores",purchases:"Compras",lots:"Estoque",warranties:"Garantias",payments:"Pagamentos",reports:"Relatórios",members:"Usuários",deletionLogs:"Log de exclusões",settings:"Configurações"},Kn={dashboard:"dashboard",assets:"frota",orders:"manutencoes",plans:"agenda",suppliers:"fornecedores",purchases:"compras",lots:"estoque",warranties:"garantias",payments:"pagamentos",reports:"relatorios",members:"usuarios",deletionLogs:"exclusoes",settings:"configuracoes"},bw={invites:["admin"],assets:["gerente"],parts:["comprador"],suppliers:["comprador"],purchases:["comprador"],orders:["gerente"],plans:["gerente"],warranties:["gerente","comprador"],payments:["financeiro"]},kf=document.querySelector("#app");let ii=null;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),ii=n});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});async function Sw(){if(window.matchMedia("(display-mode: standalone)").matches||navigator.standalone){alert("O Pátio já está instalado neste aparelho.");return}if(ii){const e=ii;ii=null,await e.prompt(),await e.userChoice;return}const n=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;alert(n?"No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.":"Abra o menu do navegador e escolha Instalar aplicativo ou Adicionar à tela inicial. No computador, procure o ícone de instalação na barra de endereços.")}document.documentElement.dataset.theme="dark";const U=n=>document.querySelector(n);let mt=!1,an={},L="dashboard",Sn=!1,Wt="",$r=0,rt=0,Vi="",ua=!1;const z=n=>n==="warranties"?gw(an.orders||[],an.warranties||[]):(an[n]||[]).filter(e=>!e.deleted&&!e.cancelled),pe=(n,e)=>z(n).find(t=>t.id===e),Ze=n=>{var e;return K==="admin"||((e=bw[n])==null?void 0:e.includes(K))},Nt=n=>(!["members","deletionLogs"].includes(n)||K==="admin")&&(K!=="mecanico"||!["purchases","suppliers","payments","reports","externalItems","reservations","inventoryControls","warrantyClaims","refunds","payables","refundRequests"].includes(n)),fe=(n,e)=>{const t=pe(n,e);return n==="orders"&&(t!=null&&t.sequence)?"OS "+String(t.sequence).padStart(4,"0"):t?t.plate||t.name||(n==="plans"?t.assetId+" · "+it(t.type):"")||(n==="orders"?"OS ":n==="purchases"?"Compra ":"Lote ")+e.slice(0,7):e},Ae=n=>n?n.split("-").reverse().join("/"):"—",it=n=>String(n??"").replaceAll("_"," "),Rw=n=>n.charAt(0).toUpperCase()+n.slice(1),qe=n=>{const e=n.code||"";return e.includes("permission-denied")?"Seu perfil não tem permissão para esta operação. Confira o vínculo e as regras publicadas.":e==="auth/unauthorized-domain"?"Este domínio não está autorizado no Firebase Authentication. Adicione o domínio do aplicativo em Authentication → Settings → Authorized domains.":e==="auth/invalid-credential"||e==="auth/wrong-password"||e==="auth/user-not-found"?"E-mail ou senha inválidos. Confira os dados ou use Recuperar senha.":e==="auth/email-already-in-use"?"Este e-mail já possui uma conta. Entre com sua senha ou use Recuperar senha.":e==="auth/weak-password"?"A senha deve ter pelo menos 8 caracteres.":e==="auth/operation-not-allowed"?"Este método de entrada ainda não está habilitado no Firebase Authentication.":e==="auth/popup-blocked"||e==="auth/operation-not-supported-in-this-environment"?"O navegador bloqueou a janela de acesso. Permita pop-ups para este site e tente novamente.":e==="auth/network-request-failed"?"Não foi possível conectar ao Firebase. Verifique a conexão e tente novamente.":e==="auth/too-many-requests"?"O Firebase limitou temporariamente os envios ou tentativas. Aguarde alguns minutos e tente reenviar a confirmação.":e==="auth/quota-exceeded"?"O limite de e-mails do Firebase foi atingido. Aguarde a renovação da cota ou configure o envio de e-mails no Firebase Authentication.":e==="auth/unauthorized-continue-uri"||e==="auth/invalid-continue-uri"||e==="auth/missing-continue-uri"?"O domínio usado no link de confirmação não está autorizado. Adicione o domínio do app em Firebase Authentication → Settings → Authorized domains.":e==="auth/popup-closed-by-user"?"A janela do Google foi fechada antes da conclusão do acesso.":e.startsWith("auth/")?"Não foi possível autenticar. Confira o e-mail, a senha e o método de acesso habilitado.":n instanceof Error?n.message:"Não foi possível concluir a operação."},Vf='<a class="brand" href="#/dashboard"><b>▰</b>Pátio</a>';function Nf(n){if(Sn=n==="ok",an={},$r++,Sn){nt(),K==="admin"&&GI().then(()=>{Sn&&nt()}).catch(t=>console.warn("Migração de registros pendente:",t)),["admin","gerente"].includes(K)&&(iw().then(()=>{Sn&&nt()}).catch(t=>console.warn("Cobrança de OS pendente:",t)),sw().then(()=>{Sn&&nt()}).catch(t=>console.warn("Garantia de OS pendente:",t)));return}if(kf.innerHTML='<div class="login"><div class="poster">'+Vf+'<div><small>Gestão de garagem</small><h1>Frota e<br>manutenção.</h1></div><small>Central de operações</small></div><div class="loginbox"><span class="eyebrow">Acesso da equipe</span><h1>'+(n==="pending"?"Acesso ainda não liberado":n==="verify-email"?"Confirme seu e-mail":n==="access-error"?"Não foi possível verificar o acesso":mt?"Criar conta":"Entrar no Pátio")+"</h1>"+(n==="pending"||n==="verify-email"||n==="access-error"?"<p>"+(n==="pending"?"Este acesso está desativado. Peça ao administrador para reativar sua conta ou revisar seu perfil.":n==="verify-email"?"O link de confirmação foi solicitado para <strong>"+k(xn)+"</strong>. Confira também Spam, Lixo eletrônico e Promoções. Se não chegar, use o botão para reenviar.":"Não foi possível criar ou ler seu perfil no Firestore. Publique as regras atualizadas do arquivo firestore.rules; depois atualize esta página.")+"</p>"+(n==="verify-email"?'<button id="checkEmail">Já confirmei meu e-mail</button><button class="link" id="resendEmail" type="button">Reenviar confirmação</button>':"")+'<button id="exit" class="link">Sair</button>':'<form class="stack" id="login"><label>E-mail<input name="email" type="email" autocomplete="email" required></label><label>Senha<input name="password" type="password" '+(mt?'minlength="8" ':"")+'autocomplete="'+(mt?"new-password":"current-password")+'" required></label>'+(mt?'<label>Confirmar senha<input name="confirmPassword" type="password" minlength="8" autocomplete="new-password" required></label>':"")+"<button >"+(mt?"Criar conta":"Entrar")+"</button>"+(mt?"":'<button class="link" id="reset" type="button">Recuperar senha</button>')+'<button class="link" id="toggleRegister" type="button">'+(mt?"Já tenho conta. Entrar":"Criar conta")+"</button></form>")+'<div id="notice" role="status"></div></div></div>',n==="pending"||n==="verify-email"||n==="access-error"){U("#exit").onclick=()=>Sf(),n==="verify-email"&&(U("#resendEmail").onclick=async()=>{try{await HI(),U("#notice").textContent="Novo link de confirmação enviado."}catch(t){U("#notice").textContent=qe(t)}},U("#checkEmail").onclick=async()=>{try{await BI()?location.reload():U("#notice").textContent="Ainda não encontramos a confirmação. Abra o link recebido por e-mail e tente novamente."}catch(t){U("#notice").textContent=qe(t)}});return}const e=U("#login");U("#toggleRegister").onclick=()=>{mt=!mt,Nf("login")},e.onsubmit=async t=>{t.preventDefault();const r=e.elements.namedItem("email").value.trim(),s=e.elements.namedItem("password").value;try{if(mt){const i=e.elements.namedItem("confirmPassword").value;if(s!==i){U("#notice").textContent="As senhas não coincidem.";return}await jI(r,s)}else await qI(r,s)}catch(i){U("#notice").textContent=qe(i)}},mt||(U("#reset").onclick=async()=>{const t=e.elements.namedItem("email").value.trim();if(!t){U("#notice").textContent="Informe seu e-mail para receber o link de recuperação.";return}try{await zI(t),U("#notice").textContent="Confira as instruções de recuperação no seu e-mail."}catch(r){U("#notice").textContent=qe(r)}})}const Of=["assets","parts","suppliers","purchases","lots","movements","orders","plans","warranties","payments","externalItems","reservations","inventoryControls","settings","warrantyClaims","refunds","invites","payables","refundRequests"],Cw={assets:["assets","orders","plans","warranties","movements","lots","parts"],orders:["purchases","payments","orders","assets","lots","parts","movements","plans","externalItems","warranties"],plans:["plans","assets"],parts:["parts","lots"],suppliers:["suppliers"],purchases:["purchases","suppliers","parts","lots","payments"],lots:["lots","parts","movements","orders","suppliers","purchases","inventoryControls","reservations"],warranties:["warranties","orders","assets","purchases","parts","warrantyClaims","settings"],payments:["payables","payments","orders","purchases","refunds"],settings:["settings","invites"],members:["members"],deletionLogs:["deletionLogs","refundRequests"]};async function nt(){if(!Sn)return;const n=++$r,[e,t=""]=location.hash.slice(2).split("?"),[r,s]=e.split("/"),i=new URLSearchParams(t);L=Object.keys(Kn).find(a=>Kn[a]===r)||"dashboard",Wt=L==="assets"&&s||"",Nt(L)||(L="dashboard"),i.has("q")&&sessionStorage.setItem("q-"+L,i.get("q")||""),kf.innerHTML='<div class="layout"><aside>'+Vf+"<nav>"+Object.keys(Kn).filter(Nt).map(a=>'<a class="'+(a===L?"active":"")+'" href="#/'+Kn[a]+'">'+ws[a]+"</a>").join("")+'</nav></aside><div><header><button class="link menu" id="menu" aria-label="Alternar menu">☰ Menu</button><a class="header-brand" href="#/dashboard">▰ Pátio</a><button id="lookup" class="link">⌕ Busca geral</button><span>'+k(K)+'</span></header><main aria-live="polite">Carregando registros…</main></div></div>',U("#lookup").onclick=Fw,U("#menu").onclick=()=>{const a=U("aside");a.classList.toggle(innerWidth<=760?"open":"hidden"),innerWidth<=760&&document.body.classList.toggle("drawer-open",a.classList.contains("open"))},document.querySelectorAll("aside nav a").forEach(a=>{a.onclick=()=>{var c;(c=document.querySelector("aside"))==null||c.classList.remove("open"),document.body.classList.remove("drawer-open")}});try{const a=(Cw[L]||Of).filter(Nt).filter(w=>w!=="invites"||K==="admin"),c=["dashboard","reports"].includes(L),l=sessionStorage.end||Re(),h=sessionStorage.start||l.slice(0,7)+"-01",f=new Date(l.slice(0,7)+"-01T12:00:00Z");f.setUTCMonth(f.getUTCMonth()-5);const _=[f.toISOString().slice(0,10),h].sort()[0],m=await Promise.all(a.filter(w=>!c||!["externalItems","reservations","inventoryControls"].includes(w)).map(async w=>[w,w==="settings"?await tw():c?await ZI(w,w==="orders"?_:h,l):await Se(w)]));if(n!==$r)return;if(an=Object.fromEntries(m),L==="lots"&&K==="mecanico"){const w=await Promise.all(z("orders").filter(C=>dt(C.status)).map(C=>nw(C.id)));if(n!==$r)return;an.reservations=w.flat()}Lf()}catch(a){n===$r&&(U("main").innerHTML='<p class="notice">'+k(qe(a))+'</p><button id="retry">Tentar novamente</button>',U("#retry").onclick=nt)}}function oi([n,e,t,r],s){let i="";if(t==="select"||t==="ref"||t==="optRef"){const a=t==="select"?r.split("|").map(c=>[c,c==="caminhao"?"Caminhão":c==="avista"?"À vista":Rw(it(c))]):z(r).filter(c=>n!=="orderId"||L!=="lots"||dt(c.status)).filter(c=>n!=="initialLot"||c.balance>(c.reserved||0)).map(c=>[c.id,n==="initialLot"?fe("parts",c.partId)+" · lote "+c.id+" · saldo "+(c.balance-(c.reserved||0)):fe(r,c.id)]);i='<select name="'+n+'" '+(t==="optRef"?"":"required")+'><option value="">Selecione</option>'+a.map(([c,l])=>'<option value="'+k(c)+'" '+(c===s?"selected":"")+">"+k(l)+"</option>").join("")+"</select>"}else{const a=["money","number","positive","km"].includes(t),c=["date","optionalDate"].includes(t);i='<input name="'+n+'" type="'+(t==="password"?"password":a?"number":c?"date":t==="email"?"email":"text")+'" '+(["optional","optionalDate","km"].includes(t)?"":"required ")+(a?' min="'+(t==="positive"?1:0)+'" step="'+(t==="money"?".01":"1")+'" ':"")+(t==="plate"?'pattern="[A-Za-z]{3}-?[0-9][A-Za-z0-9][0-9]{2}" ':t==="sku"?'pattern="[A-Za-z0-9_-]+" ':"")+'value="'+k(s??(t==="date"?Re():["number","money"].includes(t)?0:""))+'">'}return"<label>"+k(e)+i+"</label>"}function Ke(n,e,t,r={}){const s=document.createElement("dialog");document.body.append(s),s.innerHTML="<h2>"+k(n)+'</h2><form><div class="fields">'+e.map(w=>oi(w,r[w[0]])).join("")+'</div><p class="error" role="alert"></p><div class="actions"><button>Confirmar</button><button type="button" class="link">Voltar</button></div></form>';const i=s.querySelector("[name=mode]"),a=s.querySelector("[name=executorName]");if(i&&a){const w=()=>{a.parentElement.firstChild.textContent=i.value==="externa"?"Nome da oficina / fornecedor":"Nome do mecânico"};i.addEventListener("change",w),w()}const c=s.querySelector("[name=paymentTerms]"),l=s.querySelector("[name=installments]");if(c&&l){const w=()=>{l.parentElement.hidden=c.value!=="parcelado",c.value==="avista"?l.value="1":Number(l.value)<2&&(l.value="2")};c.addEventListener("change",w),w()}const h=s.querySelector("form");let f=!1,_=!1;h.oninput=()=>{f=!0};const m=()=>{!_&&(!f||confirm("Descartar as alterações?"))&&s.close()};return s.oncancel=w=>{w.preventDefault(),m()},s.onclose=()=>s.remove(),s.querySelector(".link").onclick=m,h.onsubmit=async w=>{if(w.preventDefault(),_)return;_=!0;const C=h.querySelector("button");C.disabled=!0;try{const S=new FormData(h),R={};for(const[M,,F]of e){const j=String(S.get(M)||"").trim();R[M]=F==="money"?Math.round(Number(j)*100):["km","number","positive"].includes(F)?j===""?-1:Number(j):F==="plate"?j.toUpperCase().replace("-",""):F==="sku"?j.toUpperCase():j}await t(R),s.close(),await nt()}catch(S){s.querySelector(".error").textContent=qe(S)}finally{_=!1,C.disabled=!1}},s.showModal(),s}async function Pw(n){const e=await fw();an.mechanics=e.map(a=>{var c;return{...a,name:a.name||((c=a.email)==null?void 0:c.split("@")[0])||a.id}});const t=Ke("Nova ordem de serviço",[...ht.orders,["account","Conta do mecânico (opcional)","optRef","mechanics"],["paymentMethod","Forma de pagamento","select","pix|dinheiro|transferencia|boleto|cartao"],["installments","Parcelas (1 para à vista, até 12)","positive"],["dueDate","Vencimento / primeira parcela","date"]],async a=>{var w;const{account:c,...l}=a,h=[],f=[];for(const C of t.querySelectorAll(".os-part-row")){const S=Number(C.querySelector(".part-qty").value);if(!Number.isSafeInteger(S)||S<1)throw Error("Informe a quantidade de cada peça.");if(C.dataset.source==="estoque"){const R=C.querySelector(".part-lot").value;if(!R||h.some(M=>M.lotId===R))throw Error("Selecione peças diferentes do estoque em cada linha.");h.push({lotId:R,qty:S})}else{const R=C.querySelector(".part-name").value.trim(),M=Math.round(Number(C.querySelector(".part-price").value)*100);if(!R||!Number.isSafeInteger(M)||M<1)throw Error("Informe o nome e o valor de cada peça da oficina.");f.push({name:R,qty:S,unitCost:M})}}const _=l.mode==="interna"&&((w=pe("mechanics",c))==null?void 0:w.email)||"",m=await rw({...l,executor:_,materials:0,lastMove:"",completedDate:"",status:l.scheduledDate?"agendada":"aberta"},h,f);m.billingPending&&alert("OS "+String(m.sequence).padStart(4,"0")+" salva. O registro das peças ou cobranças pendentes será retomado no próximo acesso de um administrador ou gerente.")},{installments:1,dueDate:Re(),...n}),r=document.createElement("fieldset");r.className="os-parts",r.innerHTML='<legend>Peças usadas nesta OS</legend><div class="os-part-list"></div><div class="os-part-add"><button type="button" data-add="estoque">+ Peça do estoque</button><button type="button" data-add="oficina">+ Peça da oficina</button></div><small>Adicione até 10 peças. Cada linha tem sua própria quantidade.</small>',t.querySelector(".fields").append(r);const s=r.querySelector(".os-part-list"),i=z("lots").filter(a=>a.balance>(a.reserved||0)).map(a=>'<option value="'+k(a.id)+'">'+k(fe("parts",a.partId))+" · saldo "+k(a.balance-(a.reserved||0))+"</option>").join("");r.querySelectorAll("[data-add]").forEach(a=>{a.onclick=()=>{const c=a.dataset.add;if(s.children.length>=10){t.querySelector(".error").textContent="Limite de 10 peças por OS.";return}const l=document.createElement("div");l.className="os-part-row",l.dataset.source=c,l.innerHTML=c==="estoque"?'<strong>Peça do estoque</strong><label>Peça / lote<select class="part-lot" required><option value="">Selecione</option>'+i+'</select></label><label>Quantidade<input class="part-qty" type="number" min="1" step="1" required></label><button type="button" class="link remove-part">Remover</button>':'<strong>Peça da oficina</strong><label>Nome da peça<input class="part-name" type="text" maxlength="40" required></label><label>Quantidade<input class="part-qty" type="number" min="1" step="1" required></label><label>Valor unitário (R$)<input class="part-price" type="number" min="0.01" step="0.01" required></label><button type="button" class="link remove-part">Remover</button>',l.querySelector(".remove-part").onclick=()=>l.remove(),s.append(l),t.querySelector(".error").textContent=""}})}function ai(n,e={}){if(n==="orders"){Pw(e).catch(t=>alert(qe(t)));return}if(n==="purchases"){Lw();return}Ke("Novo registro · "+ws[n],ht[n],async t=>{var r;if(n==="purchases"&&Object.assign(t,{received:0,lastMove:""}),n==="payments"&&(+!!t.purchaseId+ +!!t.orderId!=1||t.amount<=0))throw Error("Escolha uma única origem e informe um valor positivo.");if(n==="plans"&&(!t.days&&!t.intervalKm||t.intervalKm&&t.km<0))throw Error("Informe um intervalo e a leitura de referência para planos por km.");if(n==="warranties"&&(t.endDate&&t.endDate<t.date||((r=pe("orders",t.orderId))==null?void 0:r.assetId)!==t.assetId))throw Error("Confira o período e o ativo da OS.");await hc(n,t)},e)}const le=(n,e,t)=>'<button data-act="'+n+'" data-id="'+k(e)+'">'+t+"</button>";function Mf(n,e){if(n==="resetPassword"){uw().then(t=>{Ke(t?"Alterar senha de exclusão geral":"Criar senha de exclusão geral",[...t?[["oldResetPassword","Senha atual de exclusão geral","password"]]:[],["newResetPassword","Nova senha de exclusão geral (mínimo 6 caracteres)","password"],["confirmResetPassword","Confirme a nova senha","password"]],async r=>{if(r.newResetPassword!==r.confirmResetPassword)throw Error("As novas senhas não coincidem.");await hw(r.oldResetPassword||"",r.newResetPassword)})}).catch(t=>alert(qe(t)));return}if(n==="settleRefund"){confirm("Confirma que o valor já foi devolvido?")&&aw(e).then(nt).catch(t=>alert(qe(t)));return}if(n==="deleteOrder"||n==="deletePurchase"||n==="cancelOrder"||n==="cancelPurchase"){const t=n.endsWith("Order")?"orders":"purchases",r=n.startsWith("delete")?"excluir":"cancelar",s=pe(t,e);Ke((r==="excluir"?"Excluir lançamento errado ou duplicado":"Cancelar serviço ou compra")+" · "+fe(t,e),[["name","Nome do responsável","text"],["date","Data","date"],["reason","Motivo","text"],["supplier","Fornecedor ou oficina","text"],["amountPaid","Valor já pago (R$)","money"]],i=>ow(t,e,r,i),{supplier:(s==null?void 0:s.supplierName)||(s==null?void 0:s.executorName)||(s==null?void 0:s.location)||"Não informado",amountPaid:0});return}if(n==="resetAll"){Ke("Reset geral dos registros operacionais",[["name","Seu nome","text"],["reason","Motivo","text"],["accountPassword","Senha da sua conta Firebase","password"],["resetPassword","Senha de exclusão geral","password"]],async t=>{confirm("Apagar todos os registros operacionais? Usuários e permissões serão mantidos.")&&(await dw(t.name,t.reason,t.accountPassword,t.resetPassword),location.hash="/dashboard")});return}if(n==="payBill"){const t=pe("payables",e);t&&confirm("Confirmar alteração do pagamento?")&&bn("payables",e,{paid:!t.paid}).then(nt).catch(r=>alert(qe(r)));return}if(n==="editMember"&&K==="admin"){const t=pe("members",e);if(!t)return;Ke("Permissões · "+(t.email||e),[["role","Função","select","admin|gerente|comprador|mecanico|financeiro"],["status","Acesso","select","ativo|desativado"]],async r=>{await bn("members",e,{role:r.role,active:r.status==="ativo"})},{role:t.role,status:t.active?"ativo":"desativado"});return}if(n==="inspect"){L==="orders"&&K==="mecanico"?ew(e).then(t=>{L==="orders"&&(an.externalItems=t,$u(e))}).catch(t=>alert(qe(t))):$u(e);return}if(n==="toggleInvite"){const t=pe("invites",e);if(!t)return;const r=!t.active;confirm((r?"Reativar convite para ":"Revogar convite de ")+t.email+"?")&&bn("invites",e,{active:r}).then(nt).catch(s=>alert(qe(s)));return}if(n==="detail"){location.hash="/frota/"+encodeURIComponent(e);return}if(n==="receive"||n==="consume"){const t=[["qty","Quantidade","positive"],["date","Data","date"]];n==="consume"&&t.unshift(["orderId","OS aberta","ref","orders"]),Ke(n==="receive"?"Receber peças":"Aplicar lote em OS",t,r=>KI(n==="receive"?"entrada":"consumo",e,r.qty,r.date,r.orderId));return}if(n==="start"||n==="cancelOS"){Ke(n==="start"?"Iniciar execução da OS":"Cancelar OS sem peças aplicadas",[],()=>bn("orders",e,{status:n==="start"?"em_execucao":"cancelada"}));return}if(["reserve","release","applyReserved","adjust","claim","claimPurchase","closeClaim","refund"].includes(n)){const t=[["date","Data","date"]];n==="reserve"&&t.unshift(["orderId","OS","ref","orders"]),n==="adjust"&&t.push(["sign","Tipo do ajuste","select","entrada|saida"]),["reserve","release","applyReserved","adjust"].includes(n)&&t.push(["qty","Quantidade","positive"]),n==="refund"&&t.push(["amount","Valor devolvido (R$)","money"]),n!=="applyReserved"&&t.push(["reason",n==="closeClaim"?"Resultado da reclamação":"Justificativa","text"]),Ke({reserve:"Reservar material",release:"Liberar reserva",applyReserved:"Aplicar reserva na OS",adjust:"Ajustar saldo físico",claim:"Abrir reclamação",claimPurchase:"Reclamar garantia de compra",closeClaim:"Encerrar reclamação",refund:"Registrar reembolso"}[n],t,async s=>{if(n==="reserve")return _w(e,s.orderId,s.qty,s.date,s.reason);if(n==="release")return yw(e,s.qty,s.date,s.reason);if(n==="applyReserved")return vw(e,s.qty,s.date);if(n==="adjust")return Ew(e,(s.sign==="saida"?-1:1)*s.qty,s.date,s.reason);if(n==="refund")return Aw(e,s.amount,s.date,s.reason);if(n==="closeClaim")return ww(e,s.date,s.reason);const i=n==="claim"?pe("warranties",e):null,a=i!=null&&i.virtual?await Cf(i):e;return Iw(a,s.date,s.reason,n==="claimPurchase"?"compra":"garantia")});return}if(n==="reverse"){Ke("Devolver peças",[["qty","Quantidade","positive"],["date","Data da devolução","date"],["reason","Motivo","text"]],t=>pw(e,t.qty,t.date,t.reason));return}if(n==="external"){Ke("Peça fornecida pela oficina",[["supplierName","Oficina / fornecedor","text"],["name","Peça","text"],["brand","Marca","text"],["qty","Quantidade","positive"],["unitCost","Custo unitário (R$)","money"],["date","Instalação","date"],["paymentTerms","Condição de pagamento","select","avista|parcelado"],["paymentMethod","Forma de pagamento","select","pix|dinheiro|transferencia|boleto|cartao"],["dueDate","Vencimento / primeira parcela","date"],["installments","Número de parcelas (máximo 12)","positive"]],t=>{if(t.paymentTerms==="parcelado"&&t.installments>12)throw Error("Informe até 12 parcelas.");return t.installments=t.paymentTerms==="parcelado"?t.installments:1,JI(e,t)},{installments:2,dueDate:new Date().toISOString().slice(0,10)});return}if(n==="close"){Ke("Concluir ordem de serviço",[["completedDate","Data da conclusão","date"],["planId","Plano atendido (opcional)","optRef","plans"],["km","Odômetro na execução","km"]],t=>QI(e,t.completedDate,t.planId,t.km));return}if(n==="km"){Ke("Registrar leitura",[["km","Odômetro atual","number"],["date","Data da leitura","date"]],async t=>{const r=pe("assets",e);if(t.km<r.km||t.date<r.date)throw Error("Leitura ou data anterior à registrada.");await bn("assets",e,t)});return}if(n==="newOS"){ai("orders",{assetId:e});return}if(n==="edit"){const t=pe(L,e),r=ht[L].filter(([s])=>L==="assets"?["status","year","chassis","entryDate","notes","model","fleet"].includes(s):!["sku","unit","plate","km","date","model","fleet","type"].includes(s));Ke("Editar cadastro",r,s=>bn(L,e,s),t)}}function ne(n,e,t=[]){return'<div class="scroll"><table><thead><tr>'+n.map(r=>'<th scope="col">'+k(r)+"</th>").join("")+"</tr></thead><tbody>"+e.map((r,s)=>"<tr"+(t[s]||"")+">"+r.map(i=>"<td>"+(typeof i=="number"?new Intl.NumberFormat("pt-BR").format(i):i)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>"+(e.length?"":'<p class="muted">Nenhum registro encontrado.</p>')}function te(n,e){return'<section class="panel"><h2>'+k(n)+"</h2>"+e+"</section>"}function nr(n){const e=pe("assets",n.assetId),t=yv(n.date,n.days,n.km,n.intervalKm,(e==null?void 0:e.km)??-1);return t.status==="Programado"&&n.intervalKm&&(!(e!=null&&e.date)||Date.parse(Re())-Date.parse(e.date)>30*864e5)&&(t.status="Odômetro desatualizado"),t.status==="Programado"&&t.end&&Date.parse(t.end)-Date.parse(Re())<=30*864e5&&(t.status="Na janela de 30 dias"),t}function Dw(){var I;const n=sessionStorage.start||Re().slice(0,7)+"-01",e=sessionStorage.end||Re(),t=g=>g>=n&&g<=e,r=z("orders").filter(g=>g.status==="concluida"&&t(g.completedDate)),s=r.reduce((g,v)=>g+v.materials+v.labor+(v.directCost||0),0),i=z("purchases").filter(g=>t(g.date)),a=z("payments").filter(g=>t(g.date)),c=z("plans").filter(g=>nr(g).status==="Devido"),l=g=>z("lots").filter(v=>v.partId===g).reduce((v,A)=>v+A.balance,0),h=z("parts").filter(g=>l(g.id)<g.minimum),f=[["Ativos em operação",z("assets").filter(g=>g.status==="ativo").length,"frota"],["OS em aberto",z("orders").filter(g=>dt(g.status)).length,"manutencoes"],["Em manutenção",z("assets").filter(g=>g.status==="em_manutencao").length,"frota"],["Preventivas devidas",c.length,"agenda"],["Peças abaixo do mínimo",h.length,"estoque"]];K==="admin"&&f.push(["Estorno",z("refundRequests").filter(g=>g.status==="pendente").length,"exclusoes"]),Nt("reports")&&f.push(["Pedidos no período",X(i.reduce((g,v)=>g+ur(v),0)),"compras"],["Custo de OS concluídas",X(s),"manutencoes"],["Pagamentos no período",X(a.reduce((g,v)=>g+v.amount,0)-z("refunds").filter(g=>t(g.date)).reduce((g,v)=>g+v.amount,0)),"pagamentos"]);const _=g=>L==="reports"&&sessionStorage.getItem("report-"+g)||"",m=["assets","suppliers","parts"].map(g=>"<label>"+ws[g]+'<select data-filter="'+g+'"><option value="">Todos</option>'+z(g).map(v=>'<option value="'+k(v.id)+'" '+(_(g)===v.id?"selected":"")+">"+k(fe(g,v.id))+"</option>").join("")+"</select></label>").join(""),w=r.filter(g=>!_("assets")||_("assets")===g.assetId),C=g=>(!_("suppliers")||_("suppliers")===g.supplierId)&&(!_("parts")||_("parts")===g.partId),S=i.filter(C),R=new Map;for(const g of S)R.set(g.supplierId,(R.get(g.supplierId)||0)+ur(g));const M=new Map;for(const g of z("movements").filter(v=>v.kind==="consumo"&&t(v.date))){const v=pe("lots",g.lotId),A=v&&pe("purchases",v.purchaseId),E=pe("orders",g.orderId);if(!v||A&&!C(A)||_("assets")&&_("assets")!==(E==null?void 0:E.assetId))continue;const Le=g.qty-(g.reversed||0);if(Le<=0)continue;const Be=M.get(v.partId)||{events:0,qty:0};Be.events++,Be.qty+=Le,M.set(v.partId,Be)}const F=new Map;for(const g of w)F.set(g.assetId,(F.get(g.assetId)||0)+g.materials+g.labor+(g.directCost||0));const j=new Date(e+"T12:00:00Z");j.setUTCDate(1);const ie=Array.from({length:6},(g,v)=>{const A=new Date(j);A.setUTCMonth(A.getUTCMonth()-5+v);const E=A.toISOString().slice(0,7);return[E,z("orders").filter(Le=>{var Be;return((Be=Le.completedDate)==null?void 0:Be.startsWith(E))&&(!_("assets")||_("assets")===Le.assetId)}).reduce((Le,Be)=>Le+Be.materials+Be.labor+(Be.directCost||0),0)]}),ke=Math.max(1,...ie.map(g=>g[1])),Z=te("Custo de manutenção · últimos seis meses",ne(["Mês de conclusão","Custo","Distribuição"],ie.map(([g,v])=>[g.split("-").reverse().join("/"),X(v),'<div class="bar" style="width:'+Math.round(v/ke*100)+'%"></div>']))),T=new Map;for(const g of z("movements").filter(v=>t(v.date)&&["entrada","devolucao_fornecedor"].includes(v.kind))){const v=pe("purchases",g.purchaseId);if(!v||!C(v))continue;const A=fe("suppliers",v.supplierId)+" · "+(((I=pe("parts",v.partId))==null?void 0:I.unit)||"");T.set(A,(T.get(A)||0)+(g.kind==="entrada"?g.qty:-g.qty))}const y=Z+te("Custo por ativo no período",ne(["Ativo","Custo de OS concluídas"],[...F].map(([g,v])=>[k(fe("assets",g)),X(v)])))+te("Recebimento líquido por fornecedor e unidade",ne(["Fornecedor · unidade","Quantidade"],[...T].map(([g,v])=>[k(g),v])))+te("Peças sem aplicação no período",ne(["SKU","Peça"],z("parts").filter(g=>!M.has(g.id)&&(!_("parts")||g.id===_("parts"))).map(g=>[k(g.sku),k(g.name)])));return'<div class="filters"><label>Período<select id="preset"><option value="">Personalizado</option><option value="day">Dia</option><option value="week">Semana</option><option value="month">Mês</option><option value="previous">Mês anterior</option><option value="90">Últimos 90 dias</option><option value="year">Ano</option><option value="previousDay">Dia anterior</option><option value="previousWeek">Semana anterior</option><option value="previousYear">Ano anterior</option></select></label><label>De<input id="start" type="date" value="'+k(n)+'"></label><label>Até<input id="end" type="date" value="'+k(e)+'"></label><button id="period">Ver intervalo selecionado</button></div><div class="metrics">'+f.map(([g,v,A])=>'<a class="card" href="#/'+A+"?q="+encodeURIComponent(g==="Ativos em operação"?"ativo":g==="Em manutenção"?"em manutencao":"")+"&f="+encodeURIComponent(g)+'">'+g+"<strong>"+k(v)+"</strong></a>").join("")+"</div>"+te("Fila de atenção",ne(["Origem","Pendência"],[...c.map(g=>[k(fe("assets",g.assetId)),k(it(g.type))+" · devido"]),...z("orders").filter(g=>dt(g.status)&&g.scheduledDate&&g.scheduledDate<Re()).map(g=>[k(fe("orders",g.id)),"OS atrasada · "+Ae(g.scheduledDate)]),...z("warranties").filter(g=>Oi(g.endDate).startsWith("A vencer")).map(g=>[k(g.issuer),"Garantia · "+Oi(g.endDate)]),...h.map(g=>[k(g.name),"Saldo "+l(g.id)+" / mínimo "+g.minimum]),...z("purchases").filter(g=>g.received<g.qty).map(g=>[k(fe("purchases",g.id)),"A receber · "+(g.qty-g.received)])]))+(L==="reports"?'<div class="filters">'+m+"</div>":"")+te("Peças aplicadas no período",ne(["Peça","Aplicações","Quantidade","Unidade"],[...M].sort((g,v)=>v[1].events-g[1].events).map(([g,v])=>{var A;return[k(fe("parts",g)),v.events,v.qty,k((A=pe("parts",g))==null?void 0:A.unit)]})))+(Nt("reports")?te("Fornecedores por valor de pedidos",ne(["Fornecedor","Total no período"],[...R].sort((g,v)=>v[1]-g[1]).map(([g,v])=>[k(fe("suppliers",g)),X(v)])))+(L==="reports"?y:Z):"")}function Ni(n,[e,,t,r]){const s=n[e];return t.includes("Ref")||t==="ref"?k(fe(r,s)):t==="date"||t==="optionalDate"?Ae(s):t==="money"?X(s):t==="km"&&s<0?"Não informado":typeof s=="number"?new Intl.NumberFormat("pt-BR").format(s):k(it(s)||"—")}function kw(){const n=window.open("","_blank");if(!n){alert("Permita janelas para gerar o relatório.");return}n.document.write("<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>Relatório do veículo</title><style>body{font:14px Arial;color:#172b25;padding:28px}h1{margin-bottom:4px}section{margin:16px 0;border:1px solid #ccd5ce;padding:12px;border-radius:8px}table{width:100%;border-collapse:collapse;table-layout:fixed}thead{display:table-header-group}tr{break-inside:avoid}td,th{overflow-wrap:anywhere}h2{break-after:avoid}@page{size:A4 landscape;margin:12mm}td,th{border-bottom:1px solid #ccd5ce;text-align:left;padding:6px}button,a{display:none}@media print{body{padding:0}}</style></head><body>"+document.querySelector("main").innerHTML+"</body></html>"),n.document.close(),n.focus(),setTimeout(()=>n.print(),250)}function Vw(){const n=pe("assets",Wt);if(!n)return"<p>Ativo não encontrado.</p>";const e=z("orders").filter(s=>s.assetId===Wt).sort((s,i)=>i.date.localeCompare(s.date)),t=z("plans").filter(s=>s.assetId===Wt),r=z("movements").filter(s=>s.kind==="consumo"&&e.some(i=>i.id===s.orderId));return'<div class="asset-actions"><a href="#/frota">← Frota</a><button id="assetPdf" type="button">Baixar relatório PDF</button></div><h1>'+k(n.plate)+"</h1><p>"+k(n.model)+" · "+k(it(n.status))+" · "+(n.km<0?"Odômetro não informado":n.km+" km")+'</p><div class="actions">'+(Ze("orders")?le("newOS",Wt,"Abrir OS"):"")+(["admin","gerente","mecanico"].includes(K)?le("km",Wt,"Registrar quilometragem"):"")+"</div>"+te("Cadastro do ativo",ne(["Campo","Valor"],ht.assets.map(s=>[k(s[1]),Ni(n,s)])))+te("Histórico de serviços",ne(["Abertura","Serviço","Local","Responsável","Situação","Custo"],e.map(s=>[Ae(s.date),k(s.description),k(s.location),k(s.executorName||s.location),it(s.status),X(s.materials+s.labor+(s.directCost||0))])))+te("Planos preventivos",ne(["Plano","Última execução","Próxima data","Próximo km"],t.map(s=>[k(it(s.type)),Ae(s.date),Ae(nr(s).end),nr(s).target<0?"—":nr(s).target])))+te("Peças aplicadas",ne(["Data","Peça","Lote","Quantidade"],r.map(s=>{var i;return[Ae(s.date),k(fe("parts",(i=pe("lots",s.lotId))==null?void 0:i.partId)),k(s.lotId),s.qty]})))+te("Garantias do ativo",ne(["Emitente","Cobertura","Término"],z("warranties").filter(s=>s.assetId===Wt).map(s=>[k(s.issuer),k(s.coverage),Ae(s.endDate)])))}function Nw(){return te("Movimentações",ne(["Data","Operação","Lote","Quantidade","OS","Ações"],[...z("movements")].sort((n,e)=>e.date.localeCompare(n.date)).map(n=>[Ae(n.date),k(it(n.kind)),k(n.lotId),n.qty,k(n.orderId||"—"),(n.kind==="entrada"&&Ze("purchases")||n.kind==="consumo"&&Ze("orders"))&&n.qty>(n.reversed||0)?le("reverse",n.id,"Devolver"):""])))}function Ow(){const n=ht[L]||[["id","Lote","text"],["partId","Peça","ref","parts"],["date","Entrada","date"],["received","Recebido","number"],["balance","Saldo físico","number"],["unitCost","Custo unitário","money"]],e=(sessionStorage.getItem("q-"+L)||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR"),t=n.filter(([l])=>!["year","chassis","entryDate","notes","manufacturerCode","compatibility","description","address","taxId","discount","freight"].includes(l)||L==="orders"&&l==="description"),r=new URLSearchParams(location.hash.split("?")[1]||"").get("f"),i=z(L).filter(l=>{if(r==="Ativos em operação")return l.status==="ativo";if(r==="Em manutenção")return l.status==="em_manutencao";if(r==="OS em aberto")return dt(l.status);if(r==="Preventivas devidas")return nr(l).status==="Devido";if(r==="Peças abaixo do mínimo")return z("lots").filter(h=>h.partId===l.id).reduce((h,f)=>h+f.balance,0)<l.minimum;if(["Pedidos no período","Pagamentos no período","Custo de OS concluídas"].includes(r||"")){const h=r==="Custo de OS concluídas"?l.completedDate:l.date;return h>=(sessionStorage.start||Re().slice(0,7)+"-01")&&h<=(sessionStorage.end||Re())}return!0}).filter(l=>!l.deleted).filter(l=>[l.id,...n.map(h=>Ni(l,h))].join(" ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR").includes(e)).sort((l,h)=>String(l[Vi]??l.date??l.id).localeCompare(String(h[Vi]??h.date??h.id),"pt-BR",{numeric:!0})*(ua?-1:1));rt=Math.min(rt,Math.max(0,Math.floor((i.length-1)/25)*25));const a={lots:["Reservado","Livre"],purchases:["Pedido","Recebido / pedido","Total líquido"],orders:["Situação","Peças de estoque","Peças da oficina"],plans:["Próxima data","Próximo km","Situação"],warranties:["Situação"]},c=i.slice(rt,rt+25).map(l=>{const h=t.map(_=>Ni(l,_)),f=[];if(L==="orders"&&h.unshift(k(fe("orders",l.id))),L==="assets"&&h.length){const _="#/frota/"+encodeURIComponent(l.id);h[0]='<a class="asset-open-link" href="'+k(_)+'" aria-label="Abrir histórico do ativo '+k(l.plate)+'">'+h[0]+"</a>",f.push(le("detail",l.id,"Ver histórico"))}if(L==="purchases"&&(K==="admin"&&f.push(le("deletePurchase",l.id,"Excluir erro"),le("cancelPurchase",l.id,"Cancelar")),h.push(k((l.orderRef||l.id).slice(0,8)),l.received+" / "+l.qty,X(ur(l))),Ze(L)&&l.received<l.qty&&f.push(le("receive",l.id,"Receber"))),L==="orders"&&(K==="admin"&&f.push(le("deleteOrder",l.id,"Excluir erro"),le("cancelOrder",l.id,"Cancelar")),h.push(k(it(l.status)),X(l.materials),X(l.directCost||0)),["admin","gerente","mecanico"].includes(K)&&dt(l.status)&&f.push(le("external",l.id,"Peça da oficina"),le("close",l.id,"Concluir")),Ze("orders")&&dt(l.status)&&l.status!=="em_execucao"&&f.push(le("start",l.id,"Iniciar"))),L==="plans"){const _=nr(l);h.push(Ae(_.end),_.target<0?"—":String(_.target),_.status)}return L==="lots"&&h.push(String(l.reserved||0),String(l.balance-(l.reserved||0))),L==="warranties"&&h.push(Oi(l.endDate)),["purchases","orders","lots"].includes(L)&&f.push(le("inspect",l.id,"Detalhes")),["assets","parts","suppliers"].includes(L)&&Ze(L)&&f.push(le("edit",l.id,"Editar")),L==="lots"&&K==="admin"&&f.push(le("adjust",l.id,"Ajustar")),L==="lots"&&l.balance>(l.reserved||0)&&["admin","gerente","comprador"].includes(K)&&f.push(le("reserve",l.id,"Reservar")),L==="payments"&&Ze("payments")&&l.amount>(l.refunded||0)&&f.push(le("refund",l.id,"Reembolsar")),L==="warranties"&&Ze("warranties")&&f.push(le("claim",l.id,"Reclamar")),L==="lots"&&l.balance>(l.reserved||0)&&["admin","gerente","mecanico"].includes(K)&&f.push(le("consume",l.id,"Aplicar em OS")),[...h,f.join(" ")]});return ne([...L==="orders"?["Número da OS"]:[],...t.map(l=>l[1]),...a[L]||[],"Ações"],c,L==="assets"?i.slice(rt,rt+25).map(l=>' data-act="detail" data-id="'+k(l.id)+'" tabindex="0" role="link" aria-label="Abrir histórico do ativo '+k(l.plate)+'"'):[])+'<div class="pager"><button id="prev" '+(rt?"":"disabled")+">Anterior</button><small>"+(i.length?rt+1:0)+"–"+Math.min(i.length,rt+25)+" de "+i.length+'</small><button id="next" '+(rt+25>=i.length?"disabled":"")+">Próxima</button></div>"}function Oi(n){if(!n)return"Não informada";const e=z("settings")[0]||{nearDays:30,midDays:15,urgentDays:7},t=(Date.parse(n)-Date.parse(Re()))/864e5;return t<0?"Vencida":t<=e.nearDays?"A vencer · "+t+" dias"+(t<=e.urgentDays?" · urgente":t<=e.midDays?" · atenção":""):"Vigente"}function dc(n,e,t){const r=URL.createObjectURL(new Blob([e],{type:t})),s=document.createElement("a");s.href=r,s.download=n,s.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function Bu(n){const e=[...document.querySelectorAll("main section")].map(r=>{var s;return{titulo:(s=r.querySelector("h2"))==null?void 0:s.textContent,linhas:[...r.querySelectorAll("tr")].map(i=>[...i.cells].map(a=>a.textContent||""))}});e.unshift({titulo:"Indicadores",linhas:[["Período",sessionStorage.start||Re().slice(0,7)+"-01",sessionStorage.end||Re()],...[...document.querySelectorAll(".card")].map(r=>{var s,i;return[((s=r.firstChild)==null?void 0:s.textContent)||"",((i=r.querySelector("strong"))==null?void 0:i.textContent)||""]})]});const t=r=>'"'+(/^[=+@-]/.test(r)?"'":"")+r.replace(/[\r\n\t]+/g," ").replaceAll('"','""')+'"';dc("relatorio-"+Re()+(n?".csv":".json"),n?"\uFEFF"+e.map(r=>[r.titulo,...r.linhas.map(s=>s.map(t).join(";"))].join(`\r
`)).join(`\r
\r
`):JSON.stringify(e,null,2),n?"text/csv":"application/json")}function Lf(){const n=U("main");if(Wt){n.innerHTML=Vw(),U("#assetPdf").onclick=()=>kw();return}const e=new Date;e.setDate(e.getDate()+7);const t=z("payables").filter(c=>!c.paid&&c.dueDate<=e.toISOString().slice(0,10)),s=(t.length?'<p class="notice" role="status">'+t.length+" conta(s) vencida(s) ou com vencimento nos próximos 7 dias. Consulte Pagamentos.</p>":"")+'<span class="eyebrow">Central de operações</span><div class="toolbar"><h1>'+ws[L]+"</h1>"+(ht[L]&&Ze(L)?'<button id="add">+ Novo registro</button>':"")+"</div>";if(["dashboard","reports"].includes(L)){n.innerHTML=s+(L==="dashboard"?'<div class="install-area"><button id="installApp" type="button">Instalar aplicativo</button></div>':"")+Dw()+(L==="reports"?'<div class="actions"><button id="csv">Exportar CSV</button><button id="json">Exportar JSON</button></div>':""),L==="dashboard"&&(U("#installApp").onclick=()=>{Sw().catch(()=>alert("Não foi possível abrir a instalação. Use o menu do navegador para instalar o aplicativo."))}),document.querySelectorAll("[data-filter]").forEach(c=>c.onchange=()=>{sessionStorage.setItem("report-"+c.dataset.filter,c.value),Lf()}),U("#preset").onchange=c=>{const l=c.target.value;if(!l)return;let h=Re(),f=h.slice(0,7)+"-01";if(l==="day"&&(f=h),l==="previousDay"){const m=new Date(h+"T12:00:00Z");m.setUTCDate(m.getUTCDate()-1),f=h=m.toISOString().slice(0,10)}if(l==="week"||l==="previousWeek"){const m=new Date(h+"T12:00:00Z");m.setUTCDate(m.getUTCDate()-(m.getUTCDay()+6)%7-(l==="previousWeek"?7:0)),f=m.toISOString().slice(0,10),m.setUTCDate(m.getUTCDate()+6),h=m.toISOString().slice(0,10)}if(l==="previousYear"){const m=Number(h.slice(0,4))-1;f=m+"-01-01",h=m+"-12-31"}const _=new Date(f+"T12:00:00Z");if(l==="previous"&&(_.setUTCDate(0),h=_.toISOString().slice(0,10),f=h.slice(0,7)+"-01"),l==="90"){const m=new Date(h+"T12:00:00Z");m.setUTCDate(m.getUTCDate()-89),f=m.toISOString().slice(0,10)}l==="year"&&(f=h.slice(0,4)+"-01-01"),sessionStorage.start=f,sessionStorage.end=h,nt()},U("#period").onclick=()=>{const c=U("#start").value,l=U("#end").value;c&&l&&c<=l?(sessionStorage.start=c,sessionStorage.end=l,nt()):alert("Informe um intervalo válido.")},L==="reports"&&(U("#csv").onclick=()=>Bu(!0),U("#json").onclick=()=>Bu(!1));return}if(L==="payments"){n.innerHTML=s+te("Contas a pagar",ne(["Fornecedor","Responsável","Detalhe do pagamento","Valor","Condição","Forma","Vencimento","Situação","Ação"],z("payables").filter(c=>!c.paid).sort((c,l)=>c.dueDate.localeCompare(l.dueDate)).map(c=>[k(c.supplierName),k(c.responsible),k(c.component||(c.orderId?"Ordem de serviço":"Compra de peças")),X(c.amount),c.installments===1?"À vista":c.installment+"/"+c.installments,k(c.paymentMethod==="nao_informado"?"Não informado":it(c.paymentMethod||"Não informado")),Ae(c.dueDate),c.paid?"Pago":"Em aberto",["admin","financeiro"].includes(K)?le("payBill",c.id,c.paid?"Marcar não pago":"Marcar pago"):""])))+te("Contas pagas",ne(["Fornecedor","Responsável","Detalhe do pagamento","Valor","Parcela","Forma","Vencimento"],z("payables").filter(c=>c.paid).sort((c,l)=>c.dueDate.localeCompare(l.dueDate)).map(c=>[k(c.supplierName),k(c.responsible),k(c.component||(c.orderId?"Ordem de serviço":"Compra de peças")),X(c.amount),c.installment+"/"+c.installments,k(c.paymentMethod==="nao_informado"?"Não informado":it(c.paymentMethod||"Não informado")),Ae(c.dueDate)])))+te("Pagamentos avulsos",ne(["Data","Valor","Referência"],z("payments").map(c=>[Ae(c.date),X(c.amount),k(c.note)]))),Ze("payments")&&(U("#add").onclick=()=>ai("payments"));return}if(L==="deletionLogs"&&K==="admin"){n.innerHTML=s+te("Histórico de exclusões e cancelamentos",ne(["Ação","Tipo","Registro","Responsável","Data","Motivo","Valor pago"],z("deletionLogs").map(c=>[k(c.action||"excluir"),k(c.kind||"orders"),k(c.targetId||c.orderId),k(c.name||c.actor),k(c.eventDate||"—"),k(c.reason),X(c.amountPaid||0)])))+te("Estorno",ne(["Registro","Fornecedor ou oficina","Valor","Situação","Ação"],z("refundRequests").map(c=>[k(c.targetId),k(c.supplier),X(c.amountPaid),k(c.status),c.status==="pendente"?le("settleRefund",c.id,"Confirmar devolução"):""])))+te("Reset geral",'<p>Apaga frota, ordens, compras, estoque, pagamentos e demais registros operacionais. Usuários, permissões e este log permanecem. Configure a senha de exclusão geral em Configurações.</p><button data-act="resetAll" type="button">Resetar registros operacionais</button>');return}if(L==="members"){n.innerHTML=s+te("Usuários","<p>Altere a função e o acesso de cada usuário. As permissões seguem a função selecionada.</p>"+ne(["E-mail","Função","Acesso","Ação"],z("members").map(c=>[k(c.email||"—"),k(it(c.role)),c.active?"Ativo":"Desativado",le("editMember",c.id,"Editar permissões")])));return}if(L==="settings"){n.innerHTML=s+'<div class="actions"><button data-act="logout" type="button">Sair da conta</button></div>'+te("Acesso da equipe","<p>Empresa <b>"+k(si)+"</b> · Perfil <b>"+k(K)+"</b></p><p>Depois do primeiro administrador, a equipe recebe acesso por convite de e-mail. O app cria o vínculo automaticamente após a pessoa confirmar o e-mail.</p>")+(K==="admin"?te("Senha de exclusão geral",'<p>Defina uma senha própria para o reset geral. Cada criação ou troca fica registrada no Log de exclusão.</p><button data-act="resetPassword" type="button">Criar ou alterar senha</button>')+te("Cópia de segurança",'<p>Exporta os registros operacionais da empresa. Guarde o arquivo em local protegido.</p><button id="backup">Exportar dados JSON</button><p id="backupStatus" role="status"></p>'):""),K==="admin"&&(n.insertAdjacentHTML("beforeend",te("Acesso por e-mail",'<p>Convide pelo e-mail. A pessoa precisa confirmar esse endereço antes do primeiro acesso.</p><button id="invitePerson">Autorizar e-mail</button>'+ne(["E-mail","Perfil","Situação","Ação"],z("invites").map(c=>[k(c.email),k(it(c.role)),c.active?"Ativo":"Revogado",le("toggleInvite",c.id,c.active?"Revogar":"Reativar")])))),U("#invitePerson").onclick=()=>Ke("Autorizar acesso por e-mail",ht.invites,c=>hc("invites",{email:c.email.toLowerCase(),role:c.role,active:!0})),document.querySelector("#alerts")||n.insertAdjacentHTML("beforeend",te("Janelas de alerta",'<p>Antecedência em dias para vencimentos de garantia.</p><button id="alerts">Configurar prazos</button>')),U("#alerts").onclick=()=>Ke("Faixas de vencimento",[["nearDays","Aviso inicial","positive"],["midDays","Atenção","positive"],["urgentDays","Urgente","positive"]],c=>Tw(c.nearDays,c.midDays,c.urgentDays),z("settings")[0]||{nearDays:30,midDays:15,urgentDays:7})),K==="admin"&&(U("#backup").onclick=async()=>{try{U("#backupStatus").textContent="Lendo registros…";const c=Object.fromEntries(await Promise.all(Of.map(async l=>[l,await Se(l)])));dc("patio-"+si+"-"+Re()+".json",JSON.stringify({version:1,project:Yt.VITE_FIREBASE_PROJECT_ID,org:si,exportedAt:new Date().toISOString(),data:c}),"application/json"),U("#backupStatus").textContent="Cópia exportada."}catch(c){U("#backupStatus").textContent=qe(c)}});return}if(n.innerHTML=s+(L==="purchases"&&Ze("parts")?'<button id="newPart">Cadastrar peça</button>':"")+(location.hash.includes("&f=")?"<p>Filtro do painel · "+k(new URLSearchParams(location.hash.split("?")[1]).get("f"))+' <a href="#/'+Kn[L]+'?q=">Limpar</a></p>':"")+'<section class="panel"><div class="filters"><label>Pesquisar<input id="search" type="search" value="'+k(sessionStorage.getItem("q-"+L)||"")+'" placeholder="Buscar nos registros"></label><label>Ordenar por<select id="sort">'+(ht[L]||[["date","Entrada"],["balance","Saldo"]]).map(c=>'<option value="'+c[0]+'">'+c[1]+"</option>").join("")+'</select></label><button class="link" id="direction">Inverter ordem</button></div><div id="grid"></div></section>'+(L==="lots"?Nw():"")+(L==="warranties"&&Nt("purchases")?te("Garantias de compra",ne(["Peça","Marca","Nota fiscal","Término","Situação"],z("purchases").filter(c=>c.received>0).map(c=>[k(fe("parts",c.partId)),k(c.brand),k(c.invoice),Ae(c.warranty),Oi(c.warranty)+(c.warranty&&Ze("warranties")?" "+le("claimPurchase",c.id,"Reclamar"):"")]))):""),L==="assets"&&K==="admin"){const c=document.createElement("button");c.textContent="Importar CSV",c.onclick=Mw,U(".toolbar").append(c)}L==="lots"&&(n.insertAdjacentHTML("beforeend",te("Reservas por OS",ne(["OS","Lote","Reservado","Restante","Ações"],z("reservations").filter(c=>c.remaining>0).map(c=>[k(fe("orders",c.orderId)),k(c.lotId),c.qty,c.remaining,(["admin","comprador","gerente"].includes(K)?le("release",c.id,"Liberar"):"")+(["admin","gerente","mecanico"].includes(K)?le("applyReserved",c.id,"Aplicar reserva"):"")])))),Nt("inventoryControls")&&n.insertAdjacentHTML("beforeend",te("Histórico de ajustes e reservas",ne(["Data","Operação","Lote","Quantidade","Motivo"],z("inventoryControls").map(c=>[Ae(c.date),k(it(c.kind)),k(c.lotId),c.qty,k(c.reason)]))))),L==="warranties"&&Nt("warrantyClaims")&&n.insertAdjacentHTML("beforeend",te("Reclamações",ne(["Data","Origem","Motivo","Situação","Resultado","Ação"],z("warrantyClaims").map(c=>[Ae(c.date),k(c.warrantyId),k(c.reason),k(c.status),k(c.resolution),c.status==="aberta"&&Ze("orders")?le("closeClaim",c.id,"Encerrar"):""])))),L==="payments"&&n.insertAdjacentHTML("beforeend",te("Reembolsos efetivados",ne(["Data","Pagamento","Valor","Motivo"],z("refunds").map(c=>[Ae(c.date),k(c.paymentId),X(c.amount),k(c.reason)])))),L==="purchases"&&Ze("parts")&&(U("#newPart").onclick=()=>ai("parts")),Ze(L)&&ht[L]&&(U("#add").onclick=()=>ai(L));const i=U("#sort");L==="lots"&&(i.value="date"),Vi=i.value;const a=()=>{U("#grid").innerHTML=Ow(),U("#prev").onclick=()=>{rt-=25,a()},U("#next").onclick=()=>{rt+=25,a()}};U("#search").oninput=c=>{sessionStorage.setItem("q-"+L,c.target.value),rt=0,a()},i.onchange=()=>{Vi=i.value,a()},U("#direction").onclick=()=>{ua=!ua,a()},a()}document.addEventListener("click",n=>{const e=n.target.closest("[data-act]");if((e==null?void 0:e.dataset.act)==="logout"){Sf();return}e&&Mf(e.dataset.act,e.dataset.id)});document.addEventListener("keydown",n=>{if(n.key!=="Enter"&&n.key!==" ")return;const e=n.target.closest('tr[data-act="detail"]');e&&(n.preventDefault(),Mf("detail",e.dataset.id))});window.addEventListener("hashchange",()=>{var n;(n=document.querySelector("aside"))==null||n.classList.remove("open"),document.body.classList.remove("drawer-open"),rt=0,nt()});let Qn=null;document.addEventListener("touchstart",n=>{if(innerWidth<=760&&n.touches.length===1){const e=n.touches[0];e.clientX<=22||document.body.classList.contains("drawer-open")?Qn={x:e.clientX,y:e.clientY}:Qn=null}},{passive:!0});document.addEventListener("touchend",n=>{var s,i;if(!Qn||!n.changedTouches.length)return;const e=n.changedTouches[0],t=e.clientX-Qn.x,r=Math.abs(e.clientY-Qn.y);Qn=null,!(r>70)&&(t>65&&e.clientX>75?((s=document.querySelector("aside"))==null||s.classList.add("open"),document.body.classList.add("drawer-open")):t<-65&&((i=document.querySelector("aside"))==null||i.classList.remove("open"),document.body.classList.remove("drawer-open")))},{passive:!0});WI(Nf);function Mw(){const n=document.createElement("dialog");document.body.append(n),n.innerHTML='<h2>Importar frota</h2><p>Use até 50 linhas por arquivo, separadas por ponto e vírgula. Deixe km vazio quando inaplicável.</p><button class="link" id="model">Baixar modelo CSV</button><label>Arquivo CSV<input type="file" accept=".csv,text/csv"></label><div id="preview" role="status"></div><div class="actions"><button disabled id="apply">Importar ativos</button><button class="link" id="cancel">Fechar</button></div>',n.onclose=()=>n.remove(),n.showModal();let e=[];const t=n.querySelector("#apply");U("#model").onclick=()=>dc("modelo-frota.csv",Df+`
ABC1D23;caminhao;Modelo exemplo;01;100000;`+Re()+";ativo","text/csv");const r=n.querySelector("input");r.onchange=async()=>{t.disabled=!0;try{if(e=mw(await r.files[0].text()),e.some(s=>pe("assets",s.plate)))throw Error("Arquivo contém placa já cadastrada.");U("#preview").innerHTML=ne(["Placa","Modelo","Tipo"],e.map(s=>[k(s.plate),k(s.model),k(s.type)])),t.disabled=!1}catch(s){U("#preview").textContent=qe(s)}},U("#cancel").onclick=()=>n.close(),t.onclick=async()=>{t.disabled=!0;try{await YI(e),n.close(),await nt()}catch(s){U("#preview").textContent=qe(s),t.disabled=!1}}}function Lw(){const n=document.createElement("dialog");document.body.append(n);const e=ht.purchases.filter(([S])=>["supplierId","invoice","date"].includes(S)),t=[["responsible","Responsável pela compra","text"],["paymentMethod","Forma de pagamento","select","pix|dinheiro|transferencia|boleto|cartao"],["installments","Parcelas (1 para à vista, até 12)","positive"],["dueDate","Vencimento / primeira parcela","date"]],r=[...ht.purchases.filter(([S])=>!e.some(R=>R[0]===S)),["discount","Desconto da linha (R$)","money"],["freight","Frete da linha (R$)","money"]];n.innerHTML='<h2>Novo pedido de compra</h2><form><div class="fields">'+e.map(S=>oi(S)).join("")+t.map(S=>oi(S,S[0]==="installments"?1:S[0]==="responsible"?xn:void 0)).join("")+'</div><div id="lines"></div><button class="link" type="button" id="another">+ Adicionar item</button><p id="total"></p><p class="error" role="alert"></p><div class="actions"><button>Registrar pedido</button><button class="link" type="button" id="back">Voltar</button></div></form>';const s=n.querySelector("[name=supplierId]");s.add(new Option("Cadastrar novo fornecedor…","__novo"));const i=document.createElement("input");i.placeholder="Nome do novo fornecedor",i.setAttribute("aria-label",i.placeholder),i.maxLength=250,i.hidden=!0,s.after(i),s.onchange=()=>{i.hidden=s.value!=="__novo",i.required=!i.hidden};const a=n.querySelector("form"),c=n.querySelector("#lines");let l=!1,h=!1;const f=(S,R)=>Object.fromEntries(R.map(([M,,F])=>{const j=S.querySelector("[name="+M+"]").value.trim();return[M,F==="money"?Math.round(Number(j)*100):F==="positive"?Number(j):j]})),_=()=>[...c.children].map(S=>f(S,r)),m=()=>{U("#total").textContent="Total do pedido · "+X(_().reduce((S,R)=>S+ur(R),0))};function w(){if(c.children.length>=25)return;const S=document.createElement("fieldset");S.innerHTML='<legend>Item do pedido</legend><div class="fields">'+r.map(R=>oi(R)).join("")+'</div><button type="button" class="link">Remover item</button>',S.querySelector("button").onclick=()=>{c.children.length>1&&(l=!0,S.remove(),m())},c.append(S),m()}w(),n.showModal(),U("#another").onclick=()=>{l=!0,w()},a.oninput=()=>{l=!0,m()};const C=()=>{!h&&(!l||confirm("Descartar pedido em edição?"))&&n.close()};U("#back").onclick=C,n.oncancel=S=>{S.preventDefault(),C()},n.onclose=()=>n.remove(),a.onsubmit=async S=>{if(S.preventDefault(),h)return;h=!0;const R=a.querySelector("button:not([type])");R.disabled=!0;try{const M=f(a,e),F=_();if(F.some(Z=>Number(Z.discount)>Number(Z.qty)*Number(Z.unitCost)))throw Error("O desconto supera o valor dos itens da linha.");const j=i.value.trim(),ie=s.value==="__novo"&&z("suppliers").find(Z=>Z.name.toLowerCase()===j.toLowerCase());ie&&(M.supplierId=ie.id);const ke=f(a,t);if(Number(ke.installments)>12)throw Error("Informe até 12 parcelas.");await XI(F.map(Z=>({...M,...Z,supplierName:M.supplierId==="__novo"?j:fe("suppliers",String(M.supplierId))})),M.supplierId==="__novo"?j:void 0,ke),n.close(),await nt()}catch(M){n.querySelector(".error").textContent=qe(M)}finally{h=!1,R.disabled=!1}}}function xw(n){const e=z("payments").filter(t=>t.orderId===n.id).reduce((t,r)=>t+r.amount-(r.refunded||0),0);return e<=0?"Sem pagamento registrado":e>=n.labor+n.materials+(n.directCost||0)?"Pago":"Pago parcialmente"}function $u(n){const e=pe(L,n),t=document.createElement("dialog");document.body.append(t),t.onclose=()=>t.remove();let r="";if(L==="orders")r=ne(["Campo","Registro"],[...ht.orders.map(s=>[k(s[1]),s[0]==="executorName"?k(e.executorName||e.executor):Ni(e,s)]),["Km de saída",k(e.exitKm>=0?e.exitKm:"—")],...K==="mecanico"?[]:[["Pagamento",xw(e)]]])+te("Peças do estoque",ne(["Data","Peça / lote","Fornecedor","Preço unitário","Quantidade","Devolvidas"],z("movements").filter(s=>s.orderId===n&&s.kind==="consumo").map(s=>{var a;const i=pe("lots",s.lotId);return[Ae(s.date),k(fe("parts",i==null?void 0:i.partId)+" · "+s.lotId),k(((a=pe("purchases",s.purchaseId))==null?void 0:a.supplierName)||"—"),X((i==null?void 0:i.unitCost)||0),s.qty,s.reversed||0]})))+te("Materiais da oficina",ne(["Peça","Marca","Fornecedor","Quantidade","Preço unitário","Total"],z("externalItems").filter(s=>s.orderId===n).map(s=>[k(s.name),k(s.brand),k(s.supplierName||(e.mode==="externa"?e.executorName||e.location:"—")),s.qty,X(s.unitCost),X(s.qty*s.unitCost)])))+"<p>Custo da OS · <b>"+X(e.materials+e.labor+(e.directCost||0))+"</b></p>";else if(L==="purchases"){const s=z("purchases").filter(i=>e.orderRef?i.orderRef===e.orderRef:i.id===n);r="<p>"+k(e.supplierName||fe("suppliers",e.supplierId))+" · "+Ae(e.date)+" · NF "+k(e.invoice||"—")+"</p>"+ne(["Peça","Marca","Pedida","Recebida","Desconto","Frete","Total"],s.map(i=>[k(fe("parts",i.partId)),k(i.brand),i.qty,i.received,X(i.discount||0),X(i.freight||0),X(ur(i))]))+"<p>Total líquido · <b>"+X(s.reduce((i,a)=>i+ur(a),0))+"</b></p>"+te("Entregas",ne(["Data","Lote","Recebido"],z("lots").filter(i=>s.some(a=>a.id===i.purchaseId)).map(i=>[Ae(i.date),k(i.id),i.received])))+te("Pagamentos vinculados",ne(["Data","Valor"],z("payments").filter(i=>s.some(a=>a.id===i.purchaseId)).map(i=>[Ae(i.date),X(i.amount)])))}else{const s=pe("purchases",e.purchaseId);r="<p>"+k(fe("parts",e.partId))+" · "+k(e.id)+"</p>"+ne(["Origem","Valor"],[["Compra",k(e.purchaseId)],["Fornecedor",k((s==null?void 0:s.supplierName)||fe("suppliers",s==null?void 0:s.supplierId)||"Restrito")],["Marca",k((s==null?void 0:s.brand)||"—")],["Garantia do lote",Ae(s==null?void 0:s.warranty)],["Custo unitário",X(e.unitCost)],["Saldo",e.balance]])}t.innerHTML="<h2>"+k(fe(L,n))+"</h2>"+r+"<button>Fechar</button>",t.querySelector("button").onclick=()=>t.close(),t.showModal()}function Fw(){const n=document.createElement("dialog");document.body.append(n),n.onclose=()=>n.remove(),n.innerHTML='<h2>Busca geral</h2><label>Placa, frota, chassi, peça, fornecedor, OS ou nota fiscal<input id="globalTerm" type="search" minlength="2" required></label><div class="actions"><button id="goSearch">Buscar</button><button class="link" id="endSearch">Fechar</button></div><div id="matches" role="status"></div>',n.showModal(),U("#endSearch").onclick=()=>n.close();const e=async()=>{const t=U("#globalTerm").value.trim();if(t.length<2)return;const r=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();U("#matches").textContent="Buscando…";try{const s=await Promise.all(["assets","parts","suppliers","orders","purchases"].filter(Nt).map(async i=>(await Se(i)).filter(c=>r([c.id,...Object.entries(c).filter(([l])=>!["createdBy","updatedBy"].includes(l)).map(([,l])=>typeof l=="string"?l:"")].join(" ")).includes(r(t))).slice(0,25).map(c=>'<p><a href="#/'+Kn[i]+(i==="assets"?"/"+encodeURIComponent(c.id):"?q="+encodeURIComponent(c.id))+'">'+ws[i]+" · "+k(c.plate||c.name||c.invoice||c.description||c.id)+"</a></p>").join("")));if(!n.open)return;U("#matches").innerHTML=s.join("")||"<p>Nenhum registro encontrado.</p>",n.querySelectorAll("a").forEach(i=>i.onclick=()=>n.close())}catch(s){n.open&&(U("#matches").textContent=qe(s))}};U("#goSearch").onclick=e,U("#globalTerm").onkeydown=t=>{t.key==="Enter"&&e()}}let zu=Re();setInterval(()=>{const n=Re();Sn&&n!==zu&&!document.querySelector("dialog[open]")&&(zu=n,nt())},6e4);
