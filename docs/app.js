(()=>{var Pp=()=>{};var Dp=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},nI=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],o=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],o=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},kp={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],o=i+1<n.length,c=o?n[i+1]:0,u=i+2<n.length,h=u?n[i+2]:0,f=s>>2,m=(s&3)<<4|c>>4,_=(c&15)<<2|h>>6,S=h&63;u||(S=64,o||(_=64)),r.push(t[f],t[m],t[_],t[S])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Dp(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):nI(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let m=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||m==null)throw new Au;let _=s<<2|c>>4;if(r.push(_),h!==64){let S=c<<4&240|h>>2;if(r.push(S),m!==64){let k=h<<6&192|m;r.push(k)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Au=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},rI=function(n){let e=Dp(n);return kp.encodeByteArray(e,!0)},rs=function(n){return rI(n).replace(/\./g,"")},Bo=function(n){try{return kp.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Ru(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var iI=()=>Ru().__FIREBASE_DEFAULTS__,sI=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},oI=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Bo(n[1]);return e&&JSON.parse(e)},Pu=()=>{try{return Pp()||iI()||sI()||oI()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}};var Op=()=>{var n;return(n=Pu())===null||n===void 0?void 0:n.config},xp=n=>{var e;return(e=Pu())===null||e===void 0?void 0:e[`_${n}`]};var jo=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function jt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function is(n){return(await fetch(n,{credentials:"include"})).ok}function Vp(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[rs(JSON.stringify(t)),rs(JSON.stringify(o)),""].join(".")}var ns={};function aI(){let n={prod:[],emulator:[]};for(let e of Object.keys(ns))ns[e]?n.emulator.push(e):n.prod.push(e);return n}function cI(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var Cp=!1;function zo(n,e){if(typeof window>"u"||typeof document>"u"||!jt(window.location.host)||ns[n]===e||ns[n]||Cp)return;ns[n]=e;function t(_){return`__firebase__banner__${_}`}let r="__firebase__banner",s=aI().prod.length>0;function o(){let _=document.getElementById(r);_&&_.remove()}function c(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function u(_,S){_.setAttribute("width","24"),_.setAttribute("id",S),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function h(){let _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{Cp=!0,o()},_}function f(_,S){_.setAttribute("id",S),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function m(){let _=cI(r),S=t("text"),k=document.getElementById(S)||document.createElement("span"),V=t("learnmore"),O=document.getElementById(V)||document.createElement("a"),G=t("preprendIcon"),$=document.getElementById(G)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){let B=_.element;c(B),f(O,V);let ee=h();u($,G),B.append($,k,O,ee),document.body.appendChild(B)}s?(k.innerText="Preview backend disconnected.",$.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):($.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,k.innerText="Preview backend running in this workspace."),k.setAttribute("id",S)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}function xe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Lp(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(xe())}function Mp(){var n;let e=(n=Pu())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Fp(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Up(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function qp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function jp(){let n=xe();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Cu(){return!Mp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Nu(){return!Mp()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function $o(){try{return typeof indexedDB=="object"}catch{return!1}}function Bp(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var uI="FirebaseError",ot=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=uI,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,qt.prototype.create)}},qt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?lI(s,r):"Error",c=`${this.serviceName}: ${o} (${i}).`;return new ot(i,c,r)}};function lI(n,e){return n.replace(hI,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var hI=/\{\$([^}]+)}/g;function wt(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],o=e[i];if(Np(s)&&Np(o)){if(!wt(s,o))return!1}else if(s!==o)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function Np(n){return n!==null&&typeof n=="object"}function Go(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Lr(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Mr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function zp(n,e){let t=new Su(n,e);return t.subscribe.bind(t)}var Su=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");dI(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=bu),i.error===void 0&&(i.error=bu),i.complete===void 0&&(i.complete=bu);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function dI(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function bu(){}var Jb=4*60*60*1e3;function Ee(n){return n&&n._delegate?n._delegate:n}var pt=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Xn="[DEFAULT]";var Du=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new jo;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(pI(e))try{this.getOrInitializeService({instanceIdentifier:Xn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Xn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Xn){return this.instances.has(e)}getOptions(e=Xn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&o.resolve(i)}return i}onInit(e,t){var r;let i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);let o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:fI(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Xn){return this.component?this.component.multipleInstances?e:Xn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function fI(n){return n===Xn?void 0:n}function pI(n){return n.instantiationMode==="EAGER"}var Wo=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Du(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var mI=[],ue;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ue||(ue={}));var gI={debug:ue.DEBUG,verbose:ue.VERBOSE,info:ue.INFO,warn:ue.WARN,error:ue.ERROR,silent:ue.SILENT},_I=ue.INFO,yI={[ue.DEBUG]:"log",[ue.VERBOSE]:"log",[ue.INFO]:"info",[ue.WARN]:"warn",[ue.ERROR]:"error"},vI=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=yI[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},cn=class{constructor(e){this.name=e,this._logLevel=_I,this._logHandler=vI,this._userLogHandler=null,mI.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ue))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?gI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ue.DEBUG,...e),this._logHandler(this,ue.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ue.VERBOSE,...e),this._logHandler(this,ue.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ue.INFO,...e),this._logHandler(this,ue.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ue.WARN,...e),this._logHandler(this,ue.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ue.ERROR,...e),this._logHandler(this,ue.ERROR,...e)}};var II=(n,e)=>e.some(t=>n instanceof t),$p,Gp;function wI(){return $p||($p=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function EI(){return Gp||(Gp=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Wp=new WeakMap,Ou=new WeakMap,Kp=new WeakMap,ku=new WeakMap,Vu=new WeakMap;function TI(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",o)},s=()=>{t(Ct(n.result)),i()},o=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Wp.set(t,n)}).catch(()=>{}),Vu.set(e,n),e}function bI(n){if(Ou.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",o),n.removeEventListener("abort",o)},s=()=>{t(),i()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",o),n.addEventListener("abort",o)});Ou.set(n,e)}var xu={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ou.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Kp.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ct(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Hp(n){xu=n(xu)}function AI(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Ko(this),e,...t);return Kp.set(r,e.sort?e.sort():[e]),Ct(r)}:EI().includes(n)?function(...e){return n.apply(Ko(this),e),Ct(Wp.get(this))}:function(...e){return Ct(n.apply(Ko(this),e))}}function SI(n){return typeof n=="function"?AI(n):(n instanceof IDBTransaction&&bI(n),II(n,wI())?new Proxy(n,xu):n)}function Ct(n){if(n instanceof IDBRequest)return TI(n);if(ku.has(n))return ku.get(n);let e=SI(n);return e!==n&&(ku.set(n,e),Vu.set(e,n)),e}var Ko=n=>Vu.get(n);function Jp(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let o=indexedDB.open(n,e),c=Ct(o);return r&&o.addEventListener("upgradeneeded",u=>{r(Ct(o.result),u.oldVersion,u.newVersion,Ct(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var RI=["get","getKey","getAll","getAllKeys","count"],PI=["put","add","delete","clear"],Lu=new Map;function Qp(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Lu.get(e))return Lu.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=PI.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||RI.includes(t)))return;let s=async function(o,...c){let u=this.transaction(o,i?"readwrite":"readonly"),h=u.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return Lu.set(e,s),s}Hp(n=>({...n,get:(e,t,r)=>Qp(e,t)||n.get(e,t,r),has:(e,t)=>!!Qp(e,t)||n.has(e,t)}));var Fu=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(CI(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function CI(n){let e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}var Uu="@firebase/app",Yp="0.13.2";var Bt=new cn("@firebase/app"),NI="@firebase/app-compat",DI="@firebase/analytics-compat",kI="@firebase/analytics",OI="@firebase/app-check-compat",xI="@firebase/app-check",VI="@firebase/auth",LI="@firebase/auth-compat",MI="@firebase/database",FI="@firebase/data-connect",UI="@firebase/database-compat",qI="@firebase/functions",jI="@firebase/functions-compat",BI="@firebase/installations",zI="@firebase/installations-compat",$I="@firebase/messaging",GI="@firebase/messaging-compat",WI="@firebase/performance",KI="@firebase/performance-compat",HI="@firebase/remote-config",QI="@firebase/remote-config-compat",JI="@firebase/storage",YI="@firebase/storage-compat",XI="@firebase/firestore",ZI="@firebase/ai",ew="@firebase/firestore-compat",tw="firebase",nw="11.10.0";var rw="[DEFAULT]",iw={[Uu]:"fire-core",[NI]:"fire-core-compat",[kI]:"fire-analytics",[DI]:"fire-analytics-compat",[xI]:"fire-app-check",[OI]:"fire-app-check-compat",[VI]:"fire-auth",[LI]:"fire-auth-compat",[MI]:"fire-rtdb",[FI]:"fire-data-connect",[UI]:"fire-rtdb-compat",[qI]:"fire-fn",[jI]:"fire-fn-compat",[BI]:"fire-iid",[zI]:"fire-iid-compat",[$I]:"fire-fcm",[GI]:"fire-fcm-compat",[WI]:"fire-perf",[KI]:"fire-perf-compat",[HI]:"fire-rc",[QI]:"fire-rc-compat",[JI]:"fire-gcs",[YI]:"fire-gcs-compat",[XI]:"fire-fst",[ew]:"fire-fst-compat",[ZI]:"fire-vertex","fire-js":"fire-js",[tw]:"fire-js-all"};var qu=new Map,sw=new Map,ju=new Map;function Xp(n,e){try{n.container.addComponent(e)}catch(t){Bt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function un(n){let e=n.name;if(ju.has(e))return Bt.debug(`There were multiple attempts to register component ${e}.`),!1;ju.set(e,n);for(let t of qu.values())Xp(t,n);for(let t of sw.values())Xp(t,n);return!0}function Ho(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function at(n){return n==null?!1:n.settings!==void 0}var ow={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Zn=new qt("app","Firebase",ow);var Bu=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new pt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Zn.create("app-deleted",{appName:this._name})}};var Fr=nw;function nm(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:rw,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw Zn.create("bad-app-name",{appName:String(i)});if(t||(t=Op()),!t)throw Zn.create("no-options");let s=qu.get(i);if(s){if(wt(t,s.options)&&wt(r,s.config))return s;throw Zn.create("duplicate-app",{appName:i})}let o=new Wo(i);for(let u of ju.values())o.addComponent(u);let c=new Bu(t,r,o);return qu.set(i,c),c}function Et(n,e,t){var r;let i=(r=iw[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){let c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Bt.warn(c.join(" "));return}un(new pt(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var aw="firebase-heartbeat-database",cw=1,ss="firebase-heartbeat-store",Mu=null;function rm(){return Mu||(Mu=Jp(aw,cw,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(ss)}catch(t){console.warn(t)}}}}).catch(n=>{throw Zn.create("idb-open",{originalErrorMessage:n.message})})),Mu}async function uw(n){try{let t=(await rm()).transaction(ss),r=await t.objectStore(ss).get(im(n));return await t.done,r}catch(e){if(e instanceof ot)Bt.warn(e.message);else{let t=Zn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Bt.warn(t.message)}}}async function Zp(n,e){try{let r=(await rm()).transaction(ss,"readwrite");await r.objectStore(ss).put(e,im(n)),await r.done}catch(t){if(t instanceof ot)Bt.warn(t.message);else{let r=Zn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Bt.warn(r.message)}}}function im(n){return`${n.name}!${n.options.appId}`}var lw=1024,hw=30,zu=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new $u(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=em();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>hw){let o=fw(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Bt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=em(),{heartbeatsToSend:r,unsentEntries:i}=dw(this._heartbeatsCache.heartbeats),s=rs(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return Bt.warn(t),""}}};function em(){return new Date().toISOString().substring(0,10)}function dw(n,e=lw){let t=[],r=n.slice();for(let i of n){let s=t.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),tm(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),tm(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var $u=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return $o()?Bp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await uw(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Zp(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Zp(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function tm(n){return rs(JSON.stringify({version:2,heartbeats:n})).length}function fw(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}function pw(n){un(new pt("platform-logger",e=>new Fu(e),"PRIVATE")),un(new pt("heartbeat",e=>new zu(e),"PRIVATE")),Et(Uu,Yp,n),Et(Uu,Yp,"esm2017"),Et("fire-js","")}pw("");var mw="firebase",gw="11.10.0";Et(mw,gw,"app");function Qo(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function Im(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var wm=Im,Em=new qt("auth","Firebase",Im());var Zo=new cn("@firebase/auth");function yw(n,...e){Zo.logLevel<=ue.WARN&&Zo.warn(`Auth (${Fr}): ${n}`,...e)}function Yo(n,...e){Zo.logLevel<=ue.ERROR&&Zo.error(`Auth (${Fr}): ${n}`,...e)}function zt(n,...e){throw pl(n,...e)}function Ur(n,...e){return pl(n,...e)}function Tm(n,e,t){let r=Object.assign(Object.assign({},wm()),{[e]:t});return new qt("auth","Firebase",r).create(e,{appName:n.name})}function dn(n){return Tm(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function pl(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Em.create(n,...e)}function te(n,e,...t){if(!n)throw pl(e,...t)}function Nt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Yo(e),new Error(e)}function tr(n,e){n||Nt(e)}function vw(){return sm()==="http:"||sm()==="https:"}function sm(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function Iw(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(vw()||Up()||"connection"in navigator)?navigator.onLine:!0}function ww(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var nr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,tr(t>e,"Short delay should be less than long delay!"),this.isMobile=Lp()||qp()}get(){return Iw()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function Ew(n,e){tr(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var ea=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Nt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Nt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Nt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var Tw={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var bw=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Aw=new nr(3e4,6e4);function Ve(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function We(n,e,t,r,i={}){return bm(n,i,async()=>{let s={},o={};r&&(e==="GET"?o=r:s={body:JSON.stringify(r)});let c=Go(Object.assign({key:n.config.apiKey},o)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let h=Object.assign({method:e,headers:u},s);return Fp()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&jt(n.emulatorConfig.host)&&(h.credentials="include"),ea.fetch()(await Am(n,n.config.apiHost,t,c),h)})}async function bm(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},Tw),e);try{let i=new Ju(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw as(n,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let c=s.ok?o.errorMessage:o.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw as(n,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw as(n,"email-already-in-use",o);if(u==="USER_DISABLED")throw as(n,"user-disabled",o);let f=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw Tm(n,f,h);zt(n,f)}}catch(i){if(i instanceof ot)throw i;zt(n,"network-request-failed",{message:String(i)})}}async function fn(n,e,t,r,i={}){let s=await We(n,e,t,r,i);return"mfaPendingCredential"in s&&zt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function Am(n,e,t,r){let i=`${e}${t}?${r}`,s=n,o=s.config.emulator?Ew(n.config,i):`${n.config.apiScheme}://${i}`;return bw.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function Sw(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Ju=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Ur(this.auth,"network-request-failed")),Aw.get())})}};function as(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Ur(n,e,r);return i.customData._tokenResponse=t,i}function om(n){return n!==void 0&&n.enterprise!==void 0}var ta=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Sw(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function Sm(n,e){return We(n,"GET","/v2/recaptchaConfig",Ve(n,e))}async function Rw(n,e){return We(n,"POST","/v1/accounts:delete",e)}async function na(n,e){return We(n,"POST","/v1/accounts:lookup",e)}function cs(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Rm(n,e=!1){let t=Ee(n),r=await t.getIdToken(e),i=ml(r);te(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,o=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:cs(Gu(i.auth_time)),issuedAtTime:cs(Gu(i.iat)),expirationTime:cs(Gu(i.exp)),signInProvider:o||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function Gu(n){return Number(n)*1e3}function ml(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Yo("JWT malformed, contained fewer than 3 sections"),null;try{let i=Bo(t);return i?JSON.parse(i):(Yo("Failed to decode base64 JWT payload"),null)}catch(i){return Yo("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function am(n){let e=ml(n);return te(e,"internal-error"),te(typeof e.exp<"u","internal-error"),te(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Br(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof ot&&Pw(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Pw({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var Yu=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var hs=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=cs(this.lastLoginAt),this.creationTime=cs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function ra(n){var e;let t=n.auth,r=await n.getIdToken(),i=await Br(n,na(t,{idToken:r}));te(i==null?void 0:i.users.length,t,"internal-error");let s=i.users[0];n._notifyReloadListener(s);let o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?Cm(s.providerUserInfo):[],c=Cw(n.providerData,o),u=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!(c!=null&&c.length),f=u?h:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new hs(s.createdAt,s.lastLoginAt),isAnonymous:f};Object.assign(n,m)}async function Pm(n){let e=Ee(n);await ra(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Cw(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Cm(n){return n.map(e=>{var{providerId:t}=e,r=Qo(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function Nw(n,e){let t=await bm(n,{},async()=>{let r=Go({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,o=await Am(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&jt(n.emulatorConfig.host)&&(u.credentials="include"),ea.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Dw(n,e){return We(n,"POST","/v2/accounts:revokeToken",Ve(n,e))}var us=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){te(e.idToken,"internal-error"),te(typeof e.idToken<"u","internal-error"),te(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):am(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){te(e.length!==0,"internal-error");let t=am(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(te(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await Nw(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,o=new n;return r&&(te(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),i&&(te(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(te(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Nt("not implemented")}};function ln(n,e){te(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var hn=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=Qo(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Yu(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new hs(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Br(this,this.stsTokenManager.getToken(this.auth,e));return te(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Rm(this,e)}reload(){return Pm(this)}_assign(e){this!==e&&(te(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){te(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await ra(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(at(this.auth.app))return Promise.reject(dn(this.auth));let e=await this.getIdToken();return await Br(this,Rw(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,o,c,u,h,f;let m=(r=t.displayName)!==null&&r!==void 0?r:void 0,_=(i=t.email)!==null&&i!==void 0?i:void 0,S=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,k=(o=t.photoURL)!==null&&o!==void 0?o:void 0,V=(c=t.tenantId)!==null&&c!==void 0?c:void 0,O=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,G=(h=t.createdAt)!==null&&h!==void 0?h:void 0,$=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:B,emailVerified:ee,isAnonymous:oe,providerData:re,stsTokenManager:w}=t;te(B&&w,e,"internal-error");let y=us.fromJSON(this.name,w);te(typeof B=="string",e,"internal-error"),ln(m,e.name),ln(_,e.name),te(typeof ee=="boolean",e,"internal-error"),te(typeof oe=="boolean",e,"internal-error"),ln(S,e.name),ln(k,e.name),ln(V,e.name),ln(O,e.name),ln(G,e.name),ln($,e.name);let I=new n({uid:B,auth:e,email:_,emailVerified:ee,displayName:m,isAnonymous:oe,photoURL:k,phoneNumber:S,tenantId:V,stsTokenManager:y,createdAt:G,lastLoginAt:$});return re&&Array.isArray(re)&&(I.providerData=re.map(E=>Object.assign({},E))),O&&(I._redirectEventId=O),I}static async _fromIdTokenResponse(e,t,r=!1){let i=new us;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await ra(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];te(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Cm(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),c=new us;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:o}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new hs(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(u,h),u}};var cm=new Map;function er(n){tr(n instanceof Function,"Expected a class definition");let e=cm.get(n);return e?(tr(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,cm.set(n,e),e)}var ia=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};ia.type="NONE";var Xu=ia;function Wu(n,e,t){return`firebase:${n}:${e}:${t}`}var sa=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=Wu(this.userKey,i.apiKey,s),this.fullPersistenceKey=Wu("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await na(this.auth,{idToken:e}).catch(()=>{});return t?hn._fromGetAccountInfoResponse(this.auth,t,e):null}return hn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(er(Xu),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||er(Xu),o=Wu(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let f=await h._get(o);if(f){let m;if(typeof f=="string"){let _=await na(e,{idToken:f}).catch(()=>{});if(!_)break;m=await hn._fromGetAccountInfoResponse(e,_,f)}else m=hn._fromJSON(e,f);h!==s&&(c=m),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(o,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(o)}catch{}})),new n(s,e,r))}};function um(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Nm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(kw(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(km(e))return"Blackberry";if(Om(e))return"Webos";if(Ow(e))return"Safari";if((e.includes("chrome/")||xw(e))&&!e.includes("edge/"))return"Chrome";if(Dm(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function kw(n=xe()){return/firefox\//i.test(n)}function Ow(n=xe()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function xw(n=xe()){return/crios\//i.test(n)}function Nm(n=xe()){return/iemobile/i.test(n)}function Dm(n=xe()){return/android/i.test(n)}function km(n=xe()){return/blackberry/i.test(n)}function Om(n=xe()){return/webos/i.test(n)}function Vw(n=xe()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Lw(){return jp()&&document.documentMode===10}function Mw(n=xe()){return Vw(n)||Dm(n)||Om(n)||km(n)||/windows phone/i.test(n)||Nm(n)}function xm(n,e=[]){let t;switch(n){case"Browser":t=um(xe());break;case"Worker":t=`${um(xe())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Fr}/${r}`}var Zu=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((o,c)=>{try{let u=e(s);o(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}};async function Fw(n,e={}){return We(n,"GET","/v2/passwordPolicy",Ve(n,e))}var Uw=6,el=class{constructor(e){var t,r,i,s;let o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:Uw,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,o,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(r=u.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var tl=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new oa(this),this.idTokenSubscription=new oa(this),this.beforeStateQueue=new Zu(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Em,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=er(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await sa.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await na(this,{idToken:e}),r=await hn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(at(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i==null?void 0:i._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&(u!=null&&u.user)&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return te(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await ra(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=ww()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(at(this.app))return Promise.reject(dn(this));let t=e?Ee(e):null;return t&&te(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&te(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return at(this.app)?Promise.reject(dn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return at(this.app)?Promise.reject(dn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(er(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Fw(this),t=new el(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new qt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await Dw(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&er(e)||this._popupRedirectResolver;te(t,this,"argument-error"),this.redirectPersistenceManager=await sa.create(this,[er(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(te(c,this,"internal-error"),c.then(()=>{o||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return te(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=xm(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(at(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&yw(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}};function pn(n){return Ee(n)}var oa=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=zp(t=>this.observer=t)}get next(){return te(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var gl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function qw(n){gl=n}function jw(n){return gl.loadJS(n)}function Bw(){return gl.recaptchaEnterpriseScript}function zw(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var nl=class{constructor(){this.enterprise=new rl}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},rl=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var $w="recaptcha-enterprise",ls="NO_RECAPTCHA",aa=class{constructor(e){this.type=$w,this.auth=pn(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,c)=>{Sm(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new ta(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,o(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,o,c){let u=window.grecaptcha;om(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{o(h)}).catch(()=>{o(ls)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new nl().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{r(this.auth).then(c=>{if(!t&&om(window.grecaptcha))i(c,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=Bw();u.length!==0&&(u+=c),jw(u).then(()=>{i(c,s,o)}).catch(h=>{o(h)})}}).catch(c=>{o(c)})})}};async function os(n,e,t,r=!1,i=!1){let s=new aa(n),o;if(i)o=ls;else try{o=await s.verify(t)}catch{o=await s.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:h,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function qr(n,e,t,r,i){var s,o;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await os(n,e,t,t==="getOobCode");return r(n,c)}else return r(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let u=await os(n,e,t,t==="getOobCode");return r(n,u)}else return Promise.reject(c)});else if(i==="PHONE_PROVIDER")if(!((o=n._getRecaptchaConfig())===null||o===void 0)&&o.isProviderEnabled("PHONE_PROVIDER")){let c=await os(n,e,t);return r(n,c).catch(async u=>{var h;if(((h=n._getRecaptchaConfig())===null||h===void 0?void 0:h.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let f=await os(n,e,t,!1,!0);return r(n,f)}return Promise.reject(u)})}else{let c=await os(n,e,t,!1,!0);return r(n,c)}else return Promise.reject(i+" provider is not supported.")}async function Gw(n){let e=pn(n),t=await Sm(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new ta(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new aa(e).verify()}function _l(n,e){let t=Ho(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(wt(s,e??{}))return i;zt(i,"already-initialized")}return t.initialize({options:e})}function Ww(n,e){let t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(er);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function yl(n,e,t){let r=pn(n);te(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!(t!=null&&t.disableWarnings),s=Vm(e),{host:o,port:c}=Kw(e),u=c===null?"":`:${c}`,h={url:`${s}//${o}${u}/`},f=Object.freeze({host:o,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){te(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),te(wt(h,r.config.emulator)&&wt(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,jt(o)?(is(`${s}//${o}${u}`),zo("Auth",!0)):i||Hw()}function Vm(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function Kw(n){let e=Vm(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let s=i[1];return{host:s,port:lm(r.substr(s.length+1))}}else{let[s,o]=r.split(":");return{host:s,port:lm(o)}}}function lm(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function Hw(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var rr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Nt("not implemented")}_getIdTokenResponse(e){return Nt("not implemented")}_linkToIdToken(e,t){return Nt("not implemented")}_getReauthenticationResolver(e){return Nt("not implemented")}};async function Qw(n,e){return We(n,"POST","/v1/accounts:update",e)}async function Jw(n,e){return We(n,"POST","/v1/accounts:signUp",e)}async function Yw(n,e){return fn(n,"POST","/v1/accounts:signInWithPassword",Ve(n,e))}async function Xw(n,e){return fn(n,"POST","/v1/accounts:signInWithEmailLink",Ve(n,e))}async function Zw(n,e){return fn(n,"POST","/v1/accounts:signInWithEmailLink",Ve(n,e))}var ds=class n extends rr{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qr(e,t,"signInWithPassword",Yw,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Xw(e,{email:this._email,oobCode:this._password});default:zt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qr(e,r,"signUpPassword",Jw,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Zw(e,{idToken:t,email:this._email,oobCode:this._password});default:zt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function jr(n,e){return fn(n,"POST","/v1/accounts:signInWithIdp",Ve(n,e))}var eE="http://localhost",ir=class n extends rr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):zt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=Qo(t,["providerId","signInMethod"]);if(!r||!i)return null;let o=new n(r,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return jr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,jr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,jr(e,t)}buildRequest(){let e={requestUri:eE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Go(t)}return e}};async function hm(n,e){return We(n,"POST","/v1/accounts:sendVerificationCode",Ve(n,e))}async function tE(n,e){return fn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ve(n,e))}async function nE(n,e){let t=await fn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ve(n,e));if(t.temporaryProof)throw as(n,"account-exists-with-different-credential",t);return t}var rE={USER_NOT_FOUND:"user-not-found"};async function iE(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return fn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ve(n,t),rE)}var fs=class n extends rr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return tE(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return nE(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return iE(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};function sE(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function oE(n){let e=Lr(Mr(n)).link,t=e?Lr(Mr(e)).deep_link_id:null,r=Lr(Mr(n)).deep_link_id;return(r?Lr(Mr(r)).link:null)||r||t||e||n}var ca=class n{constructor(e){var t,r,i,s,o,c;let u=Lr(Mr(e)),h=(t=u.apiKey)!==null&&t!==void 0?t:null,f=(r=u.oobCode)!==null&&r!==void 0?r:null,m=sE((i=u.mode)!==null&&i!==void 0?i:null);te(h&&f&&m,"argument-error"),this.apiKey=h,this.operation=m,this.code=f,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=u.lang)!==null&&o!==void 0?o:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=oE(e);try{return new n(t)}catch{return null}}};var $t=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return ds._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=ca.parseLink(t);return te(r,"argument-error"),ds._fromEmailAndCode(e,r.code,r.tenantId)}};$t.PROVIDER_ID="password";$t.EMAIL_PASSWORD_SIGN_IN_METHOD="password";$t.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var il=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var zr=class extends il{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var ps=class n extends zr{constructor(){super("facebook.com")}static credential(e){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};ps.FACEBOOK_SIGN_IN_METHOD="facebook.com";ps.PROVIDER_ID="facebook.com";var ms=class n extends zr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};ms.GOOGLE_SIGN_IN_METHOD="google.com";ms.PROVIDER_ID="google.com";var gs=class n extends zr{constructor(){super("github.com")}static credential(e){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};gs.GITHUB_SIGN_IN_METHOD="github.com";gs.PROVIDER_ID="github.com";var _s=class n extends zr{constructor(){super("twitter.com")}static credential(e,t){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};_s.TWITTER_SIGN_IN_METHOD="twitter.com";_s.PROVIDER_ID="twitter.com";async function aE(n,e){return fn(n,"POST","/v1/accounts:signUp",Ve(n,e))}var $r=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await hn._fromIdTokenResponse(e,r,i),o=dm(r);return new n({user:s,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=dm(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function dm(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var sl=class n extends ot{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function Lm(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?sl._fromErrorAndOperation(n,s,e,r):s})}async function cE(n,e,t=!1){let r=await Br(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return $r._forOperation(n,"link",r)}async function Mm(n,e,t=!1){let{auth:r}=n;if(at(r.app))return Promise.reject(dn(r));let i="reauthenticate";try{let s=await Br(n,Lm(r,i,e,n),t);te(s.idToken,r,"internal-error");let o=ml(s.idToken);te(o,r,"internal-error");let{sub:c}=o;return te(n.uid===c,r,"user-mismatch"),$r._forOperation(n,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&zt(r,"user-mismatch"),s}}async function Fm(n,e,t=!1){if(at(n.app))return Promise.reject(dn(n));let r="signIn",i=await Lm(n,r,e),s=await $r._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function Um(n,e){return Fm(pn(n),e)}async function vl(n,e){return Mm(Ee(n),e)}async function qm(n){let e=pn(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Il(n,e,t){if(at(n.app))return Promise.reject(dn(n));let r=pn(n),o=await qr(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",aE,"EMAIL_PASSWORD_PROVIDER").catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&qm(n),u}),c=await $r._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(c.user),c}function wl(n,e,t){return at(n.app)?Promise.reject(dn(n)):Um(Ee(n),$t.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&qm(n),r})}function El(n,e){return uE(Ee(n),null,e)}async function uE(n,e,t){let{auth:r}=n,s={idToken:await n.getIdToken(),returnSecureToken:!0};e&&(s.email=e),t&&(s.password=t);let o=await Br(n,Qw(r,s));await n._updateTokensIfNecessary(o,!0)}function Tl(n,e,t,r){return Ee(n).onAuthStateChanged(e,t,r)}function bl(n){return Ee(n).signOut()}function fm(n,e){return We(n,"POST","/v2/accounts/mfaEnrollment:start",Ve(n,e))}function lE(n,e){return We(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ve(n,e))}function hE(n,e){return We(n,"POST","/v2/accounts/mfaEnrollment:start",Ve(n,e))}function dE(n,e){return We(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ve(n,e))}var ua="__sak";var la=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(ua,"1"),this.storage.removeItem(ua),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var fE=1e3,pE=10,ha=class extends la{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Mw(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},s=this.storage.getItem(r);Lw()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,pE):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},fE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};ha.type="LOCAL";var Al=ha;var mE=1e3;function Ku(n){var e,t;let r=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${r}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function Hu(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var ol=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Hu(e);if(window.cookieStore){let r=await window.cookieStore.get(t);return r==null?void 0:r.value}return Ku(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Hu(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Hu(e);if(window.cookieStore){let c=h=>{let f=h.changed.find(_=>_.name===r);f&&t(f.value),h.deleted.find(_=>_.name===r)&&t(null)},u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=Ku(r),s=setInterval(()=>{let c=Ku(r);c!==i&&(t(c),i=c)},mE),o=()=>clearInterval(s);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};ol.type="COOKIE";var al=class extends la{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};al.type="SESSION";function gE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var da=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(o).map(async h=>h(t.origin,s)),u=await gE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};da.receivers=[];function jm(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var cl=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((c,u)=>{let h=jm("",20);i.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:i,onMessage(m){let _=m;if(_.data.eventId===h)switch(_.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(_.data.response);break;default:clearTimeout(f),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function pm(){return window}function Bm(){return typeof pm().WorkerGlobalScope<"u"&&typeof pm().importScripts=="function"}async function _E(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function yE(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function vE(){return Bm()?self:null}var zm="firebaseLocalStorageDb",IE=1,fa="firebaseLocalStorage",$m="fbase_key",sr=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Ia(n,e){return n.transaction([fa],e?"readwrite":"readonly").objectStore(fa)}function wE(){let n=indexedDB.deleteDatabase(zm);return new sr(n).toPromise()}function ul(){let n=indexedDB.open(zm,IE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(fa,{keyPath:$m})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(fa)?e(r):(r.close(),await wE(),e(await ul()))})})}async function mm(n,e,t){let r=Ia(n,!0).put({[$m]:e,value:t});return new sr(r).toPromise()}async function EE(n,e){let t=Ia(n,!1).get(e),r=await new sr(t).toPromise();return r===void 0?null:r.value}function gm(n,e){let t=Ia(n,!0).delete(e);return new sr(t).toPromise()}var TE=800,bE=3,pa=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await ul(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>bE)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Bm()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=da._getInstance(vE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await _E(),!this.activeServiceWorker)return;this.sender=new cl(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||yE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await ul();return await mm(e,ua,"1"),await gm(e,ua),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>mm(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>EE(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>gm(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=Ia(i,!1).getAll();return new sr(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),TE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};pa.type="LOCAL";var Sl=pa;function _m(n,e){return We(n,"POST","/v2/accounts/mfaSignIn:start",Ve(n,e))}function AE(n,e){return We(n,"POST","/v2/accounts/mfaSignIn:finalize",Ve(n,e))}function SE(n,e){return We(n,"POST","/v2/accounts/mfaSignIn:finalize",Ve(n,e))}var SA=zw("rcb"),RA=new nr(3e4,6e4);var Xo="recaptcha";async function RE(n,e,t){var r;if(!n._getRecaptchaConfig())try{await Gw(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let s=i.session;if("phoneNumber"in i){te(s.type==="enroll",n,"internal-error");let o={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await qr(n,o,"mfaSmsEnrollment",async(f,m)=>{if(m.phoneEnrollmentInfo.captchaResponse===ls){te((t==null?void 0:t.type)===Xo,f,"argument-error");let _=await Qu(f,m,t);return fm(f,_)}return fm(f,m)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneSessionInfo.sessionInfo}else{te(s.type==="signin",n,"internal-error");let o=((r=i.multiFactorHint)===null||r===void 0?void 0:r.uid)||i.multiFactorUid;te(o,n,"missing-multi-factor-info");let c={mfaPendingCredential:s.credential,mfaEnrollmentId:o,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await qr(n,c,"mfaSmsSignIn",async(m,_)=>{if(_.phoneSignInInfo.captchaResponse===ls){te((t==null?void 0:t.type)===Xo,m,"argument-error");let S=await Qu(m,_,t);return _m(m,S)}return _m(m,_)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await qr(n,s,"sendVerificationCode",async(h,f)=>{if(f.captchaResponse===ls){te((t==null?void 0:t.type)===Xo,h,"argument-error");let m=await Qu(h,f,t);return hm(h,m)}return hm(h,f)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).sessionInfo}}finally{t==null||t._reset()}}async function Qu(n,e,t){te(t.type===Xo,n,"argument-error");let r=await t.verify();te(typeof r=="string",n,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,o=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:o,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,o=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:o,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}var ys=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=pn(e)}verifyPhoneNumber(e,t){return RE(this.auth,e,Ee(t))}static credential(e,t){return fs._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?fs._fromTokenResponse(t,r):null}};ys.PROVIDER_ID="phone";ys.PHONE_SIGN_IN_METHOD="phone";var vs=class extends rr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return jr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return jr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return jr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function PE(n){return Fm(n.auth,new vs(n),n.bypassAuthState)}function CE(n){let{auth:e,user:t}=n;return te(t,e,"internal-error"),Mm(t,new vs(n),n.bypassAuthState)}async function NE(n){let{auth:e,user:t}=n;return te(t,e,"internal-error"),cE(t,new vs(n),n.bypassAuthState)}var ll=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return PE;case"linkViaPopup":case"linkViaRedirect":return NE;case"reauthViaPopup":case"reauthViaRedirect":return CE;default:zt(this.auth,"internal-error")}}resolve(e){tr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){tr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var DE=new nr(2e3,1e4);var hl=class n extends ll{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return te(e,this.auth,"internal-error"),e}async onExecution(){tr(this.filter.length===1,"Popup operations only handle one event");let e=jm();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ur(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Ur(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ur(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,DE.get())};e()}};hl.currentPopupAction=null;var PA=10*60*1e3;var CA=new nr(3e4,6e4);var NA=new nr(5e3,15e3);var DA=encodeURIComponent("fac");var ma=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return Nt("unexpected MultiFactorSessionType")}}},dl=class n extends ma{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return lE(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return AE(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},ga=class{constructor(){}static assertion(e){return dl._fromCredential(e)}};ga.FACTOR_ID="phone";var _a=class{static assertionForEnrollment(e,t){return ya._fromSecret(e,t)}static assertionForSignIn(e,t){return ya._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;te(typeof((t=r.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await hE(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return va._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};_a.FACTOR_ID="totp";var ya=class n extends ma{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return te(typeof this.secret<"u",e,"argument-error"),dE(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){te(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return SE(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},va=class n{constructor(e,t,r,i,s,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let i=!1;return(Jo(e)||Jo(t))&&(i=!0),i&&(Jo(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),Jo(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Jo(n){return typeof n>"u"||(n==null?void 0:n.length)===0}var ym="@firebase/auth",vm="1.10.8";var fl=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){te(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function kE(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function OE(n){un(new pt("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;te(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:xm(n)},h=new tl(r,i,s,u);return Ww(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),un(new pt("auth-internal",e=>{let t=pn(e.getProvider("auth").getImmediate());return(r=>new fl(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Et(ym,vm,kE(n)),Et(ym,vm,"esm2017")}var xE=5*60,kA=xp("authIdTokenMaxAge")||xE;function VE(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}qw({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=Ur("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",VE().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});OE("Browser");var Gm=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Wm={};var Gt,Rl;(function(){var n;function e(w,y){function I(){}I.prototype=y.prototype,w.D=y.prototype,w.prototype=new I,w.prototype.constructor=w,w.C=function(E,T,A){for(var p=Array(arguments.length-2),M=2;M<arguments.length;M++)p[M-2]=arguments[M];return y.prototype[T].apply(E,p)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(w,y,I){I||(I=0);var E=Array(16);if(typeof y=="string")for(var T=0;16>T;++T)E[T]=y.charCodeAt(I++)|y.charCodeAt(I++)<<8|y.charCodeAt(I++)<<16|y.charCodeAt(I++)<<24;else for(T=0;16>T;++T)E[T]=y[I++]|y[I++]<<8|y[I++]<<16|y[I++]<<24;y=w.g[0],I=w.g[1],T=w.g[2];var A=w.g[3],p=y+(A^I&(T^A))+E[0]+3614090360&4294967295;y=I+(p<<7&4294967295|p>>>25),p=A+(T^y&(I^T))+E[1]+3905402710&4294967295,A=y+(p<<12&4294967295|p>>>20),p=T+(I^A&(y^I))+E[2]+606105819&4294967295,T=A+(p<<17&4294967295|p>>>15),p=I+(y^T&(A^y))+E[3]+3250441966&4294967295,I=T+(p<<22&4294967295|p>>>10),p=y+(A^I&(T^A))+E[4]+4118548399&4294967295,y=I+(p<<7&4294967295|p>>>25),p=A+(T^y&(I^T))+E[5]+1200080426&4294967295,A=y+(p<<12&4294967295|p>>>20),p=T+(I^A&(y^I))+E[6]+2821735955&4294967295,T=A+(p<<17&4294967295|p>>>15),p=I+(y^T&(A^y))+E[7]+4249261313&4294967295,I=T+(p<<22&4294967295|p>>>10),p=y+(A^I&(T^A))+E[8]+1770035416&4294967295,y=I+(p<<7&4294967295|p>>>25),p=A+(T^y&(I^T))+E[9]+2336552879&4294967295,A=y+(p<<12&4294967295|p>>>20),p=T+(I^A&(y^I))+E[10]+4294925233&4294967295,T=A+(p<<17&4294967295|p>>>15),p=I+(y^T&(A^y))+E[11]+2304563134&4294967295,I=T+(p<<22&4294967295|p>>>10),p=y+(A^I&(T^A))+E[12]+1804603682&4294967295,y=I+(p<<7&4294967295|p>>>25),p=A+(T^y&(I^T))+E[13]+4254626195&4294967295,A=y+(p<<12&4294967295|p>>>20),p=T+(I^A&(y^I))+E[14]+2792965006&4294967295,T=A+(p<<17&4294967295|p>>>15),p=I+(y^T&(A^y))+E[15]+1236535329&4294967295,I=T+(p<<22&4294967295|p>>>10),p=y+(T^A&(I^T))+E[1]+4129170786&4294967295,y=I+(p<<5&4294967295|p>>>27),p=A+(I^T&(y^I))+E[6]+3225465664&4294967295,A=y+(p<<9&4294967295|p>>>23),p=T+(y^I&(A^y))+E[11]+643717713&4294967295,T=A+(p<<14&4294967295|p>>>18),p=I+(A^y&(T^A))+E[0]+3921069994&4294967295,I=T+(p<<20&4294967295|p>>>12),p=y+(T^A&(I^T))+E[5]+3593408605&4294967295,y=I+(p<<5&4294967295|p>>>27),p=A+(I^T&(y^I))+E[10]+38016083&4294967295,A=y+(p<<9&4294967295|p>>>23),p=T+(y^I&(A^y))+E[15]+3634488961&4294967295,T=A+(p<<14&4294967295|p>>>18),p=I+(A^y&(T^A))+E[4]+3889429448&4294967295,I=T+(p<<20&4294967295|p>>>12),p=y+(T^A&(I^T))+E[9]+568446438&4294967295,y=I+(p<<5&4294967295|p>>>27),p=A+(I^T&(y^I))+E[14]+3275163606&4294967295,A=y+(p<<9&4294967295|p>>>23),p=T+(y^I&(A^y))+E[3]+4107603335&4294967295,T=A+(p<<14&4294967295|p>>>18),p=I+(A^y&(T^A))+E[8]+1163531501&4294967295,I=T+(p<<20&4294967295|p>>>12),p=y+(T^A&(I^T))+E[13]+2850285829&4294967295,y=I+(p<<5&4294967295|p>>>27),p=A+(I^T&(y^I))+E[2]+4243563512&4294967295,A=y+(p<<9&4294967295|p>>>23),p=T+(y^I&(A^y))+E[7]+1735328473&4294967295,T=A+(p<<14&4294967295|p>>>18),p=I+(A^y&(T^A))+E[12]+2368359562&4294967295,I=T+(p<<20&4294967295|p>>>12),p=y+(I^T^A)+E[5]+4294588738&4294967295,y=I+(p<<4&4294967295|p>>>28),p=A+(y^I^T)+E[8]+2272392833&4294967295,A=y+(p<<11&4294967295|p>>>21),p=T+(A^y^I)+E[11]+1839030562&4294967295,T=A+(p<<16&4294967295|p>>>16),p=I+(T^A^y)+E[14]+4259657740&4294967295,I=T+(p<<23&4294967295|p>>>9),p=y+(I^T^A)+E[1]+2763975236&4294967295,y=I+(p<<4&4294967295|p>>>28),p=A+(y^I^T)+E[4]+1272893353&4294967295,A=y+(p<<11&4294967295|p>>>21),p=T+(A^y^I)+E[7]+4139469664&4294967295,T=A+(p<<16&4294967295|p>>>16),p=I+(T^A^y)+E[10]+3200236656&4294967295,I=T+(p<<23&4294967295|p>>>9),p=y+(I^T^A)+E[13]+681279174&4294967295,y=I+(p<<4&4294967295|p>>>28),p=A+(y^I^T)+E[0]+3936430074&4294967295,A=y+(p<<11&4294967295|p>>>21),p=T+(A^y^I)+E[3]+3572445317&4294967295,T=A+(p<<16&4294967295|p>>>16),p=I+(T^A^y)+E[6]+76029189&4294967295,I=T+(p<<23&4294967295|p>>>9),p=y+(I^T^A)+E[9]+3654602809&4294967295,y=I+(p<<4&4294967295|p>>>28),p=A+(y^I^T)+E[12]+3873151461&4294967295,A=y+(p<<11&4294967295|p>>>21),p=T+(A^y^I)+E[15]+530742520&4294967295,T=A+(p<<16&4294967295|p>>>16),p=I+(T^A^y)+E[2]+3299628645&4294967295,I=T+(p<<23&4294967295|p>>>9),p=y+(T^(I|~A))+E[0]+4096336452&4294967295,y=I+(p<<6&4294967295|p>>>26),p=A+(I^(y|~T))+E[7]+1126891415&4294967295,A=y+(p<<10&4294967295|p>>>22),p=T+(y^(A|~I))+E[14]+2878612391&4294967295,T=A+(p<<15&4294967295|p>>>17),p=I+(A^(T|~y))+E[5]+4237533241&4294967295,I=T+(p<<21&4294967295|p>>>11),p=y+(T^(I|~A))+E[12]+1700485571&4294967295,y=I+(p<<6&4294967295|p>>>26),p=A+(I^(y|~T))+E[3]+2399980690&4294967295,A=y+(p<<10&4294967295|p>>>22),p=T+(y^(A|~I))+E[10]+4293915773&4294967295,T=A+(p<<15&4294967295|p>>>17),p=I+(A^(T|~y))+E[1]+2240044497&4294967295,I=T+(p<<21&4294967295|p>>>11),p=y+(T^(I|~A))+E[8]+1873313359&4294967295,y=I+(p<<6&4294967295|p>>>26),p=A+(I^(y|~T))+E[15]+4264355552&4294967295,A=y+(p<<10&4294967295|p>>>22),p=T+(y^(A|~I))+E[6]+2734768916&4294967295,T=A+(p<<15&4294967295|p>>>17),p=I+(A^(T|~y))+E[13]+1309151649&4294967295,I=T+(p<<21&4294967295|p>>>11),p=y+(T^(I|~A))+E[4]+4149444226&4294967295,y=I+(p<<6&4294967295|p>>>26),p=A+(I^(y|~T))+E[11]+3174756917&4294967295,A=y+(p<<10&4294967295|p>>>22),p=T+(y^(A|~I))+E[2]+718787259&4294967295,T=A+(p<<15&4294967295|p>>>17),p=I+(A^(T|~y))+E[9]+3951481745&4294967295,w.g[0]=w.g[0]+y&4294967295,w.g[1]=w.g[1]+(T+(p<<21&4294967295|p>>>11))&4294967295,w.g[2]=w.g[2]+T&4294967295,w.g[3]=w.g[3]+A&4294967295}r.prototype.u=function(w,y){y===void 0&&(y=w.length);for(var I=y-this.blockSize,E=this.B,T=this.h,A=0;A<y;){if(T==0)for(;A<=I;)i(this,w,A),A+=this.blockSize;if(typeof w=="string"){for(;A<y;)if(E[T++]=w.charCodeAt(A++),T==this.blockSize){i(this,E),T=0;break}}else for(;A<y;)if(E[T++]=w[A++],T==this.blockSize){i(this,E),T=0;break}}this.h=T,this.o+=y},r.prototype.v=function(){var w=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);w[0]=128;for(var y=1;y<w.length-8;++y)w[y]=0;var I=8*this.o;for(y=w.length-8;y<w.length;++y)w[y]=I&255,I/=256;for(this.u(w),w=Array(16),y=I=0;4>y;++y)for(var E=0;32>E;E+=8)w[I++]=this.g[y]>>>E&255;return w};function s(w,y){var I=c;return Object.prototype.hasOwnProperty.call(I,w)?I[w]:I[w]=y(w)}function o(w,y){this.h=y;for(var I=[],E=!0,T=w.length-1;0<=T;T--){var A=w[T]|0;E&&A==y||(I[T]=A,E=!1)}this.g=I}var c={};function u(w){return-128<=w&&128>w?s(w,function(y){return new o([y|0],0>y?-1:0)}):new o([w|0],0>w?-1:0)}function h(w){if(isNaN(w)||!isFinite(w))return m;if(0>w)return O(h(-w));for(var y=[],I=1,E=0;w>=I;E++)y[E]=w/I|0,I*=4294967296;return new o(y,0)}function f(w,y){if(w.length==0)throw Error("number format error: empty string");if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(w.charAt(0)=="-")return O(f(w.substring(1),y));if(0<=w.indexOf("-"))throw Error('number format error: interior "-" character');for(var I=h(Math.pow(y,8)),E=m,T=0;T<w.length;T+=8){var A=Math.min(8,w.length-T),p=parseInt(w.substring(T,T+A),y);8>A?(A=h(Math.pow(y,A)),E=E.j(A).add(h(p))):(E=E.j(I),E=E.add(h(p)))}return E}var m=u(0),_=u(1),S=u(16777216);n=o.prototype,n.m=function(){if(V(this))return-O(this).m();for(var w=0,y=1,I=0;I<this.g.length;I++){var E=this.i(I);w+=(0<=E?E:4294967296+E)*y,y*=4294967296}return w},n.toString=function(w){if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(k(this))return"0";if(V(this))return"-"+O(this).toString(w);for(var y=h(Math.pow(w,6)),I=this,E="";;){var T=ee(I,y).g;I=G(I,T.j(y));var A=((0<I.g.length?I.g[0]:I.h)>>>0).toString(w);if(I=T,k(I))return A+E;for(;6>A.length;)A="0"+A;E=A+E}},n.i=function(w){return 0>w?0:w<this.g.length?this.g[w]:this.h};function k(w){if(w.h!=0)return!1;for(var y=0;y<w.g.length;y++)if(w.g[y]!=0)return!1;return!0}function V(w){return w.h==-1}n.l=function(w){return w=G(this,w),V(w)?-1:k(w)?0:1};function O(w){for(var y=w.g.length,I=[],E=0;E<y;E++)I[E]=~w.g[E];return new o(I,~w.h).add(_)}n.abs=function(){return V(this)?O(this):this},n.add=function(w){for(var y=Math.max(this.g.length,w.g.length),I=[],E=0,T=0;T<=y;T++){var A=E+(this.i(T)&65535)+(w.i(T)&65535),p=(A>>>16)+(this.i(T)>>>16)+(w.i(T)>>>16);E=p>>>16,A&=65535,p&=65535,I[T]=p<<16|A}return new o(I,I[I.length-1]&-2147483648?-1:0)};function G(w,y){return w.add(O(y))}n.j=function(w){if(k(this)||k(w))return m;if(V(this))return V(w)?O(this).j(O(w)):O(O(this).j(w));if(V(w))return O(this.j(O(w)));if(0>this.l(S)&&0>w.l(S))return h(this.m()*w.m());for(var y=this.g.length+w.g.length,I=[],E=0;E<2*y;E++)I[E]=0;for(E=0;E<this.g.length;E++)for(var T=0;T<w.g.length;T++){var A=this.i(E)>>>16,p=this.i(E)&65535,M=w.i(T)>>>16,J=w.i(T)&65535;I[2*E+2*T]+=p*J,$(I,2*E+2*T),I[2*E+2*T+1]+=A*J,$(I,2*E+2*T+1),I[2*E+2*T+1]+=p*M,$(I,2*E+2*T+1),I[2*E+2*T+2]+=A*M,$(I,2*E+2*T+2)}for(E=0;E<y;E++)I[E]=I[2*E+1]<<16|I[2*E];for(E=y;E<2*y;E++)I[E]=0;return new o(I,0)};function $(w,y){for(;(w[y]&65535)!=w[y];)w[y+1]+=w[y]>>>16,w[y]&=65535,y++}function B(w,y){this.g=w,this.h=y}function ee(w,y){if(k(y))throw Error("division by zero");if(k(w))return new B(m,m);if(V(w))return y=ee(O(w),y),new B(O(y.g),O(y.h));if(V(y))return y=ee(w,O(y)),new B(O(y.g),y.h);if(30<w.g.length){if(V(w)||V(y))throw Error("slowDivide_ only works with positive integers.");for(var I=_,E=y;0>=E.l(w);)I=oe(I),E=oe(E);var T=re(I,1),A=re(E,1);for(E=re(E,2),I=re(I,2);!k(E);){var p=A.add(E);0>=p.l(w)&&(T=T.add(I),A=p),E=re(E,1),I=re(I,1)}return y=G(w,T.j(y)),new B(T,y)}for(T=m;0<=w.l(y);){for(I=Math.max(1,Math.floor(w.m()/y.m())),E=Math.ceil(Math.log(I)/Math.LN2),E=48>=E?1:Math.pow(2,E-48),A=h(I),p=A.j(y);V(p)||0<p.l(w);)I-=E,A=h(I),p=A.j(y);k(A)&&(A=_),T=T.add(A),w=G(w,p)}return new B(T,w)}n.A=function(w){return ee(this,w).h},n.and=function(w){for(var y=Math.max(this.g.length,w.g.length),I=[],E=0;E<y;E++)I[E]=this.i(E)&w.i(E);return new o(I,this.h&w.h)},n.or=function(w){for(var y=Math.max(this.g.length,w.g.length),I=[],E=0;E<y;E++)I[E]=this.i(E)|w.i(E);return new o(I,this.h|w.h)},n.xor=function(w){for(var y=Math.max(this.g.length,w.g.length),I=[],E=0;E<y;E++)I[E]=this.i(E)^w.i(E);return new o(I,this.h^w.h)};function oe(w){for(var y=w.g.length+1,I=[],E=0;E<y;E++)I[E]=w.i(E)<<1|w.i(E-1)>>>31;return new o(I,w.h)}function re(w,y){var I=y>>5;y%=32;for(var E=w.g.length-I,T=[],A=0;A<E;A++)T[A]=0<y?w.i(A+I)>>>y|w.i(A+I+1)<<32-y:w.i(A+I);return new o(T,w.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Rl=Wm.Md5=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=f,Gt=Wm.Integer=o}).apply(typeof Gm<"u"?Gm:typeof self<"u"?self:typeof window<"u"?window:{});var wa=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Wt={};var Pl,LE,Gr,Cl,Is,Ea,Nl,Dl,kl;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,l,d){return a==Array.prototype||a==Object.prototype||(a[l]=d.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof wa=="object"&&wa];for(var l=0;l<a.length;++l){var d=a[l];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function i(a,l){if(l)e:{var d=r;a=a.split(".");for(var g=0;g<a.length-1;g++){var b=a[g];if(!(b in d))break e;d=d[b]}a=a[a.length-1],g=d[a],l=l(g),l!=g&&l!=null&&e(d,a,{configurable:!0,writable:!0,value:l})}}function s(a,l){a instanceof String&&(a+="");var d=0,g=!1,b={next:function(){if(!g&&d<a.length){var C=d++;return{value:l(C,a[C]),done:!1}}return g=!0,{done:!0,value:void 0}}};return b[Symbol.iterator]=function(){return b},b}i("Array.prototype.values",function(a){return a||function(){return s(this,function(l,d){return d})}});var o=o||{},c=this||self;function u(a){var l=typeof a;return l=l!="object"?l:a?Array.isArray(a)?"array":l:"null",l=="array"||l=="object"&&typeof a.length=="number"}function h(a){var l=typeof a;return l=="object"&&a!=null||l=="function"}function f(a,l,d){return a.call.apply(a.bind,arguments)}function m(a,l,d){if(!a)throw Error();if(2<arguments.length){var g=Array.prototype.slice.call(arguments,2);return function(){var b=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(b,g),a.apply(l,b)}}return function(){return a.apply(l,arguments)}}function _(a,l,d){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:m,_.apply(null,arguments)}function S(a,l){var d=Array.prototype.slice.call(arguments,1);return function(){var g=d.slice();return g.push.apply(g,arguments),a.apply(this,g)}}function k(a,l){function d(){}d.prototype=l.prototype,a.aa=l.prototype,a.prototype=new d,a.prototype.constructor=a,a.Qb=function(g,b,C){for(var U=Array(arguments.length-2),ye=2;ye<arguments.length;ye++)U[ye-2]=arguments[ye];return l.prototype[b].apply(g,U)}}function V(a){let l=a.length;if(0<l){let d=Array(l);for(let g=0;g<l;g++)d[g]=a[g];return d}return[]}function O(a,l){for(let d=1;d<arguments.length;d++){let g=arguments[d];if(u(g)){let b=a.length||0,C=g.length||0;a.length=b+C;for(let U=0;U<C;U++)a[b+U]=g[U]}else a.push(g)}}class G{constructor(l,d){this.i=l,this.j=d,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function $(a){return/^[\s\xa0]*$/.test(a)}function B(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function ee(a){return ee[" "](a),a}ee[" "]=function(){};var oe=B().indexOf("Gecko")!=-1&&!(B().toLowerCase().indexOf("webkit")!=-1&&B().indexOf("Edge")==-1)&&!(B().indexOf("Trident")!=-1||B().indexOf("MSIE")!=-1)&&B().indexOf("Edge")==-1;function re(a,l,d){for(let g in a)l.call(d,a[g],g,a)}function w(a,l){for(let d in a)l.call(void 0,a[d],d,a)}function y(a){let l={};for(let d in a)l[d]=a[d];return l}let I="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function E(a,l){let d,g;for(let b=1;b<arguments.length;b++){g=arguments[b];for(d in g)a[d]=g[d];for(let C=0;C<I.length;C++)d=I[C],Object.prototype.hasOwnProperty.call(g,d)&&(a[d]=g[d])}}function T(a){var l=1;a=a.split(":");let d=[];for(;0<l&&a.length;)d.push(a.shift()),l--;return a.length&&d.push(a.join(":")),d}function A(a){c.setTimeout(()=>{throw a},0)}function p(){var a=D;let l=null;return a.g&&(l=a.g,a.g=a.g.next,a.g||(a.h=null),l.next=null),l}class M{constructor(){this.h=this.g=null}add(l,d){let g=J.get();g.set(l,d),this.h?this.h.next=g:this.g=g,this.h=g}}var J=new G(()=>new ae,a=>a.reset());class ae{constructor(){this.next=this.g=this.h=null}set(l,d){this.h=l,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let X,R=!1,D=new M,F=()=>{let a=c.Promise.resolve(void 0);X=()=>{a.then(ie)}};var ie=()=>{for(var a;a=p();){try{a.h.call(a.g)}catch(d){A(d)}var l=J;l.j(a),100>l.h&&(l.h++,a.next=l.g,l.g=a)}R=!1};function H(){this.s=this.s,this.C=this.C}H.prototype.s=!1,H.prototype.ma=function(){this.s||(this.s=!0,this.N())},H.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Z(a,l){this.type=a,this.g=this.target=l,this.defaultPrevented=!1}Z.prototype.h=function(){this.defaultPrevented=!0};var ne=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,l=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let d=()=>{};c.addEventListener("test",d,l),c.removeEventListener("test",d,l)}catch{}return a}();function Q(a,l){if(Z.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var d=this.type=a.type,g=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=l,l=a.relatedTarget){if(oe){e:{try{ee(l.nodeName);var b=!0;break e}catch{}b=!1}b||(l=null)}}else d=="mouseover"?l=a.fromElement:d=="mouseout"&&(l=a.toElement);this.relatedTarget=l,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:Ue[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&Q.aa.h.call(this)}}k(Q,Z);var Ue={2:"touch",3:"pen",4:"mouse"};Q.prototype.h=function(){Q.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var vt="closure_listenable_"+(1e6*Math.random()|0),nn=0;function Pt(a,l,d,g,b){this.listener=a,this.proxy=null,this.src=l,this.type=d,this.capture=!!g,this.ha=b,this.key=++nn,this.da=this.fa=!1}function _e(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Ie(a){this.src=a,this.g={},this.h=0}Ie.prototype.add=function(a,l,d,g,b){var C=a.toString();a=this.g[C],a||(a=this.g[C]=[],this.h++);var U=Xe(a,l,g,b);return-1<U?(l=a[U],d||(l.fa=!1)):(l=new Pt(l,this.src,C,!!g,b),l.fa=d,a.push(l)),l};function rn(a,l){var d=l.type;if(d in a.g){var g=a.g[d],b=Array.prototype.indexOf.call(g,l,void 0),C;(C=0<=b)&&Array.prototype.splice.call(g,b,1),C&&(_e(l),a.g[d].length==0&&(delete a.g[d],a.h--))}}function Xe(a,l,d,g){for(var b=0;b<a.length;++b){var C=a[b];if(!C.da&&C.listener==l&&C.capture==!!d&&C.ha==g)return b}return-1}var it="closure_lm_"+(1e6*Math.random()|0),Kn={};function Dr(a,l,d,g,b){if(g&&g.once)return Nf(a,l,d,g,b);if(Array.isArray(l)){for(var C=0;C<l.length;C++)Dr(a,l[C],d,g,b);return null}return d=au(d),a&&a[vt]?a.K(l,d,h(g)?!!g.capture:!!g,b):Cf(a,l,d,!1,g,b)}function Cf(a,l,d,g,b,C){if(!l)throw Error("Invalid event type");var U=h(b)?!!b.capture:!!b,ye=su(a);if(ye||(a[it]=ye=new Ie(a)),d=ye.add(l,d,g,U,C),d.proxy)return d;if(g=Pv(),d.proxy=g,g.src=a,g.listener=d,a.addEventListener)ne||(b=U),b===void 0&&(b=!1),a.addEventListener(l.toString(),g,b);else if(a.attachEvent)a.attachEvent(kf(l.toString()),g);else if(a.addListener&&a.removeListener)a.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return d}function Pv(){function a(d){return l.call(a.src,a.listener,d)}let l=Cv;return a}function Nf(a,l,d,g,b){if(Array.isArray(l)){for(var C=0;C<l.length;C++)Nf(a,l[C],d,g,b);return null}return d=au(d),a&&a[vt]?a.L(l,d,h(g)?!!g.capture:!!g,b):Cf(a,l,d,!0,g,b)}function Df(a,l,d,g,b){if(Array.isArray(l))for(var C=0;C<l.length;C++)Df(a,l[C],d,g,b);else g=h(g)?!!g.capture:!!g,d=au(d),a&&a[vt]?(a=a.i,l=String(l).toString(),l in a.g&&(C=a.g[l],d=Xe(C,d,g,b),-1<d&&(_e(C[d]),Array.prototype.splice.call(C,d,1),C.length==0&&(delete a.g[l],a.h--)))):a&&(a=su(a))&&(l=a.g[l.toString()],a=-1,l&&(a=Xe(l,d,g,b)),(d=-1<a?l[a]:null)&&iu(d))}function iu(a){if(typeof a!="number"&&a&&!a.da){var l=a.src;if(l&&l[vt])rn(l.i,a);else{var d=a.type,g=a.proxy;l.removeEventListener?l.removeEventListener(d,g,a.capture):l.detachEvent?l.detachEvent(kf(d),g):l.addListener&&l.removeListener&&l.removeListener(g),(d=su(l))?(rn(d,a),d.h==0&&(d.src=null,l[it]=null)):_e(a)}}}function kf(a){return a in Kn?Kn[a]:Kn[a]="on"+a}function Cv(a,l){if(a.da)a=!0;else{l=new Q(l,this);var d=a.listener,g=a.ha||a.src;a.fa&&iu(a),a=d.call(g,l)}return a}function su(a){return a=a[it],a instanceof Ie?a:null}var ou="__closure_events_fn_"+(1e9*Math.random()>>>0);function au(a){return typeof a=="function"?a:(a[ou]||(a[ou]=function(l){return a.handleEvent(l)}),a[ou])}function ze(){H.call(this),this.i=new Ie(this),this.M=this,this.F=null}k(ze,H),ze.prototype[vt]=!0,ze.prototype.removeEventListener=function(a,l,d,g){Df(this,a,l,d,g)};function Ze(a,l){var d,g=a.F;if(g)for(d=[];g;g=g.F)d.push(g);if(a=a.M,g=l.type||l,typeof l=="string")l=new Z(l,a);else if(l instanceof Z)l.target=l.target||a;else{var b=l;l=new Z(g,a),E(l,b)}if(b=!0,d)for(var C=d.length-1;0<=C;C--){var U=l.g=d[C];b=So(U,g,!0,l)&&b}if(U=l.g=a,b=So(U,g,!0,l)&&b,b=So(U,g,!1,l)&&b,d)for(C=0;C<d.length;C++)U=l.g=d[C],b=So(U,g,!1,l)&&b}ze.prototype.N=function(){if(ze.aa.N.call(this),this.i){var a=this.i,l;for(l in a.g){for(var d=a.g[l],g=0;g<d.length;g++)_e(d[g]);delete a.g[l],a.h--}}this.F=null},ze.prototype.K=function(a,l,d,g){return this.i.add(String(a),l,!1,d,g)},ze.prototype.L=function(a,l,d,g){return this.i.add(String(a),l,!0,d,g)};function So(a,l,d,g){if(l=a.i.g[String(l)],!l)return!0;l=l.concat();for(var b=!0,C=0;C<l.length;++C){var U=l[C];if(U&&!U.da&&U.capture==d){var ye=U.listener,je=U.ha||U.src;U.fa&&rn(a.i,U),b=ye.call(je,g)!==!1&&b}}return b&&!g.defaultPrevented}function Of(a,l,d){if(typeof a=="function")d&&(a=_(a,d));else if(a&&typeof a.handleEvent=="function")a=_(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(a,l||0)}function xf(a){a.g=Of(()=>{a.g=null,a.i&&(a.i=!1,xf(a))},a.l);let l=a.h;a.h=null,a.m.apply(null,l)}class Nv extends H{constructor(l,d){super(),this.m=l,this.l=d,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:xf(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Bi(a){H.call(this),this.h=a,this.g={}}k(Bi,H);var Vf=[];function Lf(a){re(a.g,function(l,d){this.g.hasOwnProperty(d)&&iu(l)},a),a.g={}}Bi.prototype.N=function(){Bi.aa.N.call(this),Lf(this)},Bi.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var cu=c.JSON.stringify,Dv=c.JSON.parse,kv=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function uu(){}uu.prototype.h=null;function Mf(a){return a.h||(a.h=a.i())}function Ff(){}var zi={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function lu(){Z.call(this,"d")}k(lu,Z);function hu(){Z.call(this,"c")}k(hu,Z);var Hn={},Uf=null;function Ro(){return Uf=Uf||new ze}Hn.La="serverreachability";function qf(a){Z.call(this,Hn.La,a)}k(qf,Z);function $i(a){let l=Ro();Ze(l,new qf(l))}Hn.STAT_EVENT="statevent";function jf(a,l){Z.call(this,Hn.STAT_EVENT,a),this.stat=l}k(jf,Z);function et(a){let l=Ro();Ze(l,new jf(l,a))}Hn.Ma="timingevent";function Bf(a,l){Z.call(this,Hn.Ma,a),this.size=l}k(Bf,Z);function Gi(a,l){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},l)}function Wi(){this.g=!0}Wi.prototype.xa=function(){this.g=!1};function Ov(a,l,d,g,b,C){a.info(function(){if(a.g)if(C)for(var U="",ye=C.split("&"),je=0;je<ye.length;je++){var de=ye[je].split("=");if(1<de.length){var $e=de[0];de=de[1];var Ge=$e.split("_");U=2<=Ge.length&&Ge[1]=="type"?U+($e+"="+de+"&"):U+($e+"=redacted&")}}else U=null;else U=C;return"XMLHTTP REQ ("+g+") [attempt "+b+"]: "+l+`
`+d+`
`+U})}function xv(a,l,d,g,b,C,U){a.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+b+"]: "+l+`
`+d+`
`+C+" "+U})}function kr(a,l,d,g){a.info(function(){return"XMLHTTP TEXT ("+l+"): "+Lv(a,d)+(g?" "+g:"")})}function Vv(a,l){a.info(function(){return"TIMEOUT: "+l})}Wi.prototype.info=function(){};function Lv(a,l){if(!a.g)return l;if(!l)return null;try{var d=JSON.parse(l);if(d){for(a=0;a<d.length;a++)if(Array.isArray(d[a])){var g=d[a];if(!(2>g.length)){var b=g[1];if(Array.isArray(b)&&!(1>b.length)){var C=b[0];if(C!="noop"&&C!="stop"&&C!="close")for(var U=1;U<b.length;U++)b[U]=""}}}}return cu(d)}catch{return l}}var Po={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},zf={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},du;function Co(){}k(Co,uu),Co.prototype.g=function(){return new XMLHttpRequest},Co.prototype.i=function(){return{}},du=new Co;function sn(a,l,d,g){this.j=a,this.i=l,this.l=d,this.R=g||1,this.U=new Bi(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new $f}function $f(){this.i=null,this.g="",this.h=!1}var Gf={},fu={};function pu(a,l,d){a.L=1,a.v=Oo(Ft(l)),a.m=d,a.P=!0,Wf(a,null)}function Wf(a,l){a.F=Date.now(),No(a),a.A=Ft(a.v);var d=a.A,g=a.R;Array.isArray(g)||(g=[String(g)]),op(d.i,"t",g),a.C=0,d=a.j.J,a.h=new $f,a.g=bp(a.j,d?l:null,!a.m),0<a.O&&(a.M=new Nv(_(a.Y,a,a.g),a.O)),l=a.U,d=a.g,g=a.ca;var b="readystatechange";Array.isArray(b)||(b&&(Vf[0]=b.toString()),b=Vf);for(var C=0;C<b.length;C++){var U=Dr(d,b[C],g||l.handleEvent,!1,l.h||l);if(!U)break;l.g[U.key]=U}l=a.H?y(a.H):{},a.m?(a.u||(a.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,l)):(a.u="GET",a.g.ea(a.A,a.u,null,l)),$i(),Ov(a.i,a.u,a.A,a.l,a.R,a.m)}sn.prototype.ca=function(a){a=a.target;let l=this.M;l&&Ut(a)==3?l.j():this.Y(a)},sn.prototype.Y=function(a){try{if(a==this.g)e:{let Ge=Ut(this.g);var l=this.g.Ba();let Vr=this.g.Z();if(!(3>Ge)&&(Ge!=3||this.g&&(this.h.h||this.g.oa()||fp(this.g)))){this.J||Ge!=4||l==7||(l==8||0>=Vr?$i(3):$i(2)),mu(this);var d=this.g.Z();this.X=d;t:if(Kf(this)){var g=fp(this.g);a="";var b=g.length,C=Ut(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Qn(this),Ki(this);var U="";break t}this.h.i=new c.TextDecoder}for(l=0;l<b;l++)this.h.h=!0,a+=this.h.i.decode(g[l],{stream:!(C&&l==b-1)});g.length=0,this.h.g+=a,this.C=0,U=this.h.g}else U=this.g.oa();if(this.o=d==200,xv(this.i,this.u,this.A,this.l,this.R,Ge,d),this.o){if(this.T&&!this.K){t:{if(this.g){var ye,je=this.g;if((ye=je.g?je.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!$(ye)){var de=ye;break t}}de=null}if(d=de)kr(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,gu(this,d);else{this.o=!1,this.s=3,et(12),Qn(this),Ki(this);break e}}if(this.P){d=!0;let It;for(;!this.J&&this.C<U.length;)if(It=Mv(this,U),It==fu){Ge==4&&(this.s=4,et(14),d=!1),kr(this.i,this.l,null,"[Incomplete Response]");break}else if(It==Gf){this.s=4,et(15),kr(this.i,this.l,U,"[Invalid Chunk]"),d=!1;break}else kr(this.i,this.l,It,null),gu(this,It);if(Kf(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Ge!=4||U.length!=0||this.h.h||(this.s=1,et(16),d=!1),this.o=this.o&&d,!d)kr(this.i,this.l,U,"[Invalid Chunked Response]"),Qn(this),Ki(this);else if(0<U.length&&!this.W){this.W=!0;var $e=this.j;$e.g==this&&$e.ba&&!$e.M&&($e.j.info("Great, no buffering proxy detected. Bytes received: "+U.length),Eu($e),$e.M=!0,et(11))}}else kr(this.i,this.l,U,null),gu(this,U);Ge==4&&Qn(this),this.o&&!this.J&&(Ge==4?Ip(this.j,this):(this.o=!1,No(this)))}else eI(this.g),d==400&&0<U.indexOf("Unknown SID")?(this.s=3,et(12)):(this.s=0,et(13)),Qn(this),Ki(this)}}}catch{}finally{}};function Kf(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Mv(a,l){var d=a.C,g=l.indexOf(`
`,d);return g==-1?fu:(d=Number(l.substring(d,g)),isNaN(d)?Gf:(g+=1,g+d>l.length?fu:(l=l.slice(g,g+d),a.C=g+d,l)))}sn.prototype.cancel=function(){this.J=!0,Qn(this)};function No(a){a.S=Date.now()+a.I,Hf(a,a.I)}function Hf(a,l){if(a.B!=null)throw Error("WatchDog timer not null");a.B=Gi(_(a.ba,a),l)}function mu(a){a.B&&(c.clearTimeout(a.B),a.B=null)}sn.prototype.ba=function(){this.B=null;let a=Date.now();0<=a-this.S?(Vv(this.i,this.A),this.L!=2&&($i(),et(17)),Qn(this),this.s=2,Ki(this)):Hf(this,this.S-a)};function Ki(a){a.j.G==0||a.J||Ip(a.j,a)}function Qn(a){mu(a);var l=a.M;l&&typeof l.ma=="function"&&l.ma(),a.M=null,Lf(a.U),a.g&&(l=a.g,a.g=null,l.abort(),l.ma())}function gu(a,l){try{var d=a.j;if(d.G!=0&&(d.g==a||_u(d.h,a))){if(!a.K&&_u(d.h,a)&&d.G==3){try{var g=d.Da.g.parse(l)}catch{g=null}if(Array.isArray(g)&&g.length==3){var b=g;if(b[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<a.F)Fo(d),Lo(d);else break e;wu(d),et(18)}}else d.za=b[1],0<d.za-d.T&&37500>b[2]&&d.F&&d.v==0&&!d.C&&(d.C=Gi(_(d.Za,d),6e3));if(1>=Yf(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else Yn(d,11)}else if((a.K||d.g==a)&&Fo(d),!$(l))for(b=d.Da.g.parse(l),l=0;l<b.length;l++){let de=b[l];if(d.T=de[0],de=de[1],d.G==2)if(de[0]=="c"){d.K=de[1],d.ia=de[2];let $e=de[3];$e!=null&&(d.la=$e,d.j.info("VER="+d.la));let Ge=de[4];Ge!=null&&(d.Aa=Ge,d.j.info("SVER="+d.Aa));let Vr=de[5];Vr!=null&&typeof Vr=="number"&&0<Vr&&(g=1.5*Vr,d.L=g,d.j.info("backChannelRequestTimeoutMs_="+g)),g=d;let It=a.g;if(It){let qo=It.g?It.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(qo){var C=g.h;C.g||qo.indexOf("spdy")==-1&&qo.indexOf("quic")==-1&&qo.indexOf("h2")==-1||(C.j=C.l,C.g=new Set,C.h&&(yu(C,C.h),C.h=null))}if(g.D){let Tu=It.g?It.g.getResponseHeader("X-HTTP-Session-Id"):null;Tu&&(g.ya=Tu,we(g.I,g.D,Tu))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-a.F,d.j.info("Handshake RTT: "+d.R+"ms")),g=d;var U=a;if(g.qa=Tp(g,g.J?g.ia:null,g.W),U.K){Xf(g.h,U);var ye=U,je=g.L;je&&(ye.I=je),ye.B&&(mu(ye),No(ye)),g.g=U}else yp(g);0<d.i.length&&Mo(d)}else de[0]!="stop"&&de[0]!="close"||Yn(d,7);else d.G==3&&(de[0]=="stop"||de[0]=="close"?de[0]=="stop"?Yn(d,7):Iu(d):de[0]!="noop"&&d.l&&d.l.ta(de),d.v=0)}}$i(4)}catch{}}var Fv=class{constructor(a,l){this.g=a,this.map=l}};function Qf(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Jf(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Yf(a){return a.h?1:a.g?a.g.size:0}function _u(a,l){return a.h?a.h==l:a.g?a.g.has(l):!1}function yu(a,l){a.g?a.g.add(l):a.h=l}function Xf(a,l){a.h&&a.h==l?a.h=null:a.g&&a.g.has(l)&&a.g.delete(l)}Qf.prototype.cancel=function(){if(this.i=Zf(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Zf(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let l=a.i;for(let d of a.g.values())l=l.concat(d.D);return l}return V(a.i)}function Uv(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var l=[],d=a.length,g=0;g<d;g++)l.push(a[g]);return l}l=[],d=0;for(g in a)l[d++]=a[g];return l}function qv(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var l=[];a=a.length;for(var d=0;d<a;d++)l.push(d);return l}l=[],d=0;for(let g in a)l[d++]=g;return l}}}function ep(a,l){if(a.forEach&&typeof a.forEach=="function")a.forEach(l,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,l,void 0);else for(var d=qv(a),g=Uv(a),b=g.length,C=0;C<b;C++)l.call(void 0,g[C],d&&d[C],a)}var tp=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function jv(a,l){if(a){a=a.split("&");for(var d=0;d<a.length;d++){var g=a[d].indexOf("="),b=null;if(0<=g){var C=a[d].substring(0,g);b=a[d].substring(g+1)}else C=a[d];l(C,b?decodeURIComponent(b.replace(/\+/g," ")):"")}}}function Jn(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Jn){this.h=a.h,Do(this,a.j),this.o=a.o,this.g=a.g,ko(this,a.s),this.l=a.l;var l=a.i,d=new Ji;d.i=l.i,l.g&&(d.g=new Map(l.g),d.h=l.h),np(this,d),this.m=a.m}else a&&(l=String(a).match(tp))?(this.h=!1,Do(this,l[1]||"",!0),this.o=Hi(l[2]||""),this.g=Hi(l[3]||"",!0),ko(this,l[4]),this.l=Hi(l[5]||"",!0),np(this,l[6]||"",!0),this.m=Hi(l[7]||"")):(this.h=!1,this.i=new Ji(null,this.h))}Jn.prototype.toString=function(){var a=[],l=this.j;l&&a.push(Qi(l,rp,!0),":");var d=this.g;return(d||l=="file")&&(a.push("//"),(l=this.o)&&a.push(Qi(l,rp,!0),"@"),a.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&a.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&a.push("/"),a.push(Qi(d,d.charAt(0)=="/"?$v:zv,!0))),(d=this.i.toString())&&a.push("?",d),(d=this.m)&&a.push("#",Qi(d,Wv)),a.join("")};function Ft(a){return new Jn(a)}function Do(a,l,d){a.j=d?Hi(l,!0):l,a.j&&(a.j=a.j.replace(/:$/,""))}function ko(a,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);a.s=l}else a.s=null}function np(a,l,d){l instanceof Ji?(a.i=l,Kv(a.i,a.h)):(d||(l=Qi(l,Gv)),a.i=new Ji(l,a.h))}function we(a,l,d){a.i.set(l,d)}function Oo(a){return we(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Hi(a,l){return a?l?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Qi(a,l,d){return typeof a=="string"?(a=encodeURI(a).replace(l,Bv),d&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Bv(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var rp=/[#\/\?@]/g,zv=/[#\?:]/g,$v=/[#\?]/g,Gv=/[#\?@]/g,Wv=/#/g;function Ji(a,l){this.h=this.g=null,this.i=a||null,this.j=!!l}function on(a){a.g||(a.g=new Map,a.h=0,a.i&&jv(a.i,function(l,d){a.add(decodeURIComponent(l.replace(/\+/g," ")),d)}))}n=Ji.prototype,n.add=function(a,l){on(this),this.i=null,a=Or(this,a);var d=this.g.get(a);return d||this.g.set(a,d=[]),d.push(l),this.h+=1,this};function ip(a,l){on(a),l=Or(a,l),a.g.has(l)&&(a.i=null,a.h-=a.g.get(l).length,a.g.delete(l))}function sp(a,l){return on(a),l=Or(a,l),a.g.has(l)}n.forEach=function(a,l){on(this),this.g.forEach(function(d,g){d.forEach(function(b){a.call(l,b,g,this)},this)},this)},n.na=function(){on(this);let a=Array.from(this.g.values()),l=Array.from(this.g.keys()),d=[];for(let g=0;g<l.length;g++){let b=a[g];for(let C=0;C<b.length;C++)d.push(l[g])}return d},n.V=function(a){on(this);let l=[];if(typeof a=="string")sp(this,a)&&(l=l.concat(this.g.get(Or(this,a))));else{a=Array.from(this.g.values());for(let d=0;d<a.length;d++)l=l.concat(a[d])}return l},n.set=function(a,l){return on(this),this.i=null,a=Or(this,a),sp(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[l]),this.h+=1,this},n.get=function(a,l){return a?(a=this.V(a),0<a.length?String(a[0]):l):l};function op(a,l,d){ip(a,l),0<d.length&&(a.i=null,a.g.set(Or(a,l),V(d)),a.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],l=Array.from(this.g.keys());for(var d=0;d<l.length;d++){var g=l[d];let C=encodeURIComponent(String(g)),U=this.V(g);for(g=0;g<U.length;g++){var b=C;U[g]!==""&&(b+="="+encodeURIComponent(String(U[g]))),a.push(b)}}return this.i=a.join("&")};function Or(a,l){return l=String(l),a.j&&(l=l.toLowerCase()),l}function Kv(a,l){l&&!a.j&&(on(a),a.i=null,a.g.forEach(function(d,g){var b=g.toLowerCase();g!=b&&(ip(this,g),op(this,b,d))},a)),a.j=l}function Hv(a,l){let d=new Wi;if(c.Image){let g=new Image;g.onload=S(an,d,"TestLoadImage: loaded",!0,l,g),g.onerror=S(an,d,"TestLoadImage: error",!1,l,g),g.onabort=S(an,d,"TestLoadImage: abort",!1,l,g),g.ontimeout=S(an,d,"TestLoadImage: timeout",!1,l,g),c.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=a}else l(!1)}function Qv(a,l){let d=new Wi,g=new AbortController,b=setTimeout(()=>{g.abort(),an(d,"TestPingServer: timeout",!1,l)},1e4);fetch(a,{signal:g.signal}).then(C=>{clearTimeout(b),C.ok?an(d,"TestPingServer: ok",!0,l):an(d,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(b),an(d,"TestPingServer: error",!1,l)})}function an(a,l,d,g,b){try{b&&(b.onload=null,b.onerror=null,b.onabort=null,b.ontimeout=null),g(d)}catch{}}function Jv(){this.g=new kv}function Yv(a,l,d){let g=d||"";try{ep(a,function(b,C){let U=b;h(b)&&(U=cu(b)),l.push(g+C+"="+encodeURIComponent(U))})}catch(b){throw l.push(g+"type="+encodeURIComponent("_badmap")),b}}function Yi(a){this.l=a.Ub||null,this.j=a.eb||!1}k(Yi,uu),Yi.prototype.g=function(){return new xo(this.l,this.j)},Yi.prototype.i=function(a){return function(){return a}}({});function xo(a,l){ze.call(this),this.D=a,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}k(xo,ze),n=xo.prototype,n.open=function(a,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=l,this.readyState=1,Zi(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(l.body=a),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Xi(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Zi(this)),this.g&&(this.readyState=3,Zi(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;ap(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function ap(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var l=a.value?a.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!a.done}))&&(this.response=this.responseText+=l)}a.done?Xi(this):Zi(this),this.readyState==3&&ap(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,Xi(this))},n.Qa=function(a){this.g&&(this.response=a,Xi(this))},n.ga=function(){this.g&&Xi(this)};function Xi(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Zi(a)}n.setRequestHeader=function(a,l){this.u.append(a,l)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],l=this.h.entries();for(var d=l.next();!d.done;)d=d.value,a.push(d[0]+": "+d[1]),d=l.next();return a.join(`\r
`)};function Zi(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(xo.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function cp(a){let l="";return re(a,function(d,g){l+=g,l+=":",l+=d,l+=`\r
`}),l}function vu(a,l,d){e:{for(g in d){var g=!1;break e}g=!0}g||(d=cp(d),typeof a=="string"?d!=null&&encodeURIComponent(String(d)):we(a,l,d))}function Ae(a){ze.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}k(Ae,ze);var Xv=/^https?$/i,Zv=["POST","PUT"];n=Ae.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,l,d,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);l=l?l.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():du.g(),this.v=this.o?Mf(this.o):Mf(du),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(l,String(a),!0),this.B=!1}catch(C){up(this,C);return}if(a=d||"",d=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var b in g)d.set(b,g[b]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let C of g.keys())d.set(C,g.get(C));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(d.keys()).find(C=>C.toLowerCase()=="content-type"),b=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(Zv,l,void 0))||g||b||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[C,U]of d)this.g.setRequestHeader(C,U);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{dp(this),this.u=!0,this.g.send(a),this.u=!1}catch(C){up(this,C)}};function up(a,l){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=l,a.m=5,lp(a),Vo(a)}function lp(a){a.A||(a.A=!0,Ze(a,"complete"),Ze(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,Ze(this,"complete"),Ze(this,"abort"),Vo(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Vo(this,!0)),Ae.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?hp(this):this.bb())},n.bb=function(){hp(this)};function hp(a){if(a.h&&typeof o<"u"&&(!a.v[1]||Ut(a)!=4||a.Z()!=2)){if(a.u&&Ut(a)==4)Of(a.Ea,0,a);else if(Ze(a,"readystatechange"),Ut(a)==4){a.h=!1;try{let U=a.Z();e:switch(U){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var d;if(!(d=l)){var g;if(g=U===0){var b=String(a.D).match(tp)[1]||null;!b&&c.self&&c.self.location&&(b=c.self.location.protocol.slice(0,-1)),g=!Xv.test(b?b.toLowerCase():"")}d=g}if(d)Ze(a,"complete"),Ze(a,"success");else{a.m=6;try{var C=2<Ut(a)?a.g.statusText:""}catch{C=""}a.l=C+" ["+a.Z()+"]",lp(a)}}finally{Vo(a)}}}}function Vo(a,l){if(a.g){dp(a);let d=a.g,g=a.v[0]?()=>{}:null;a.g=null,a.v=null,l||Ze(a,"ready");try{d.onreadystatechange=g}catch{}}}function dp(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function Ut(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<Ut(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var l=this.g.responseText;return a&&l.indexOf(a)==0&&(l=l.substring(a.length)),Dv(l)}};function fp(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function eI(a){let l={};a=(a.g&&2<=Ut(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<a.length;g++){if($(a[g]))continue;var d=T(a[g]);let b=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let C=l[b]||[];l[b]=C,C.push(d)}w(l,function(g){return g.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function es(a,l,d){return d&&d.internalChannelParams&&d.internalChannelParams[a]||l}function pp(a){this.Aa=0,this.i=[],this.j=new Wi,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=es("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=es("baseRetryDelayMs",5e3,a),this.cb=es("retryDelaySeedMs",1e4,a),this.Wa=es("forwardChannelMaxRetries",2,a),this.wa=es("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Qf(a&&a.concurrentRequestLimit),this.Da=new Jv,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=pp.prototype,n.la=8,n.G=1,n.connect=function(a,l,d,g){et(0),this.W=a,this.H=l||{},d&&g!==void 0&&(this.H.OSID=d,this.H.OAID=g),this.F=this.X,this.I=Tp(this,null,this.W),Mo(this)};function Iu(a){if(mp(a),a.G==3){var l=a.U++,d=Ft(a.I);if(we(d,"SID",a.K),we(d,"RID",l),we(d,"TYPE","terminate"),ts(a,d),l=new sn(a,a.j,l),l.L=2,l.v=Oo(Ft(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=l.v,d=!0),d||(l.g=bp(l.j,null),l.g.ea(l.v)),l.F=Date.now(),No(l)}Ep(a)}function Lo(a){a.g&&(Eu(a),a.g.cancel(),a.g=null)}function mp(a){Lo(a),a.u&&(c.clearTimeout(a.u),a.u=null),Fo(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function Mo(a){if(!Jf(a.h)&&!a.s){a.s=!0;var l=a.Ga;X||F(),R||(X(),R=!0),D.add(l,a),a.B=0}}function tI(a,l){return Yf(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=l.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=Gi(_(a.Ga,a,l),wp(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;let b=new sn(this,this.j,a),C=this.o;if(this.S&&(C?(C=y(C),E(C,this.S)):C=this.S),this.m!==null||this.O||(b.H=C,C=null),this.P)e:{for(var l=0,d=0;d<this.i.length;d++){t:{var g=this.i[d];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(l+=g,4096<l){l=d;break e}if(l===4096||d===this.i.length-1){l=d+1;break e}}l=1e3}else l=1e3;l=_p(this,b,l),d=Ft(this.I),we(d,"RID",a),we(d,"CVER",22),this.D&&we(d,"X-HTTP-Session-Id",this.D),ts(this,d),C&&(this.O?l="headers="+encodeURIComponent(String(cp(C)))+"&"+l:this.m&&vu(d,this.m,C)),yu(this.h,b),this.Ua&&we(d,"TYPE","init"),this.P?(we(d,"$req",l),we(d,"SID","null"),b.T=!0,pu(b,d,null)):pu(b,d,l),this.G=2}}else this.G==3&&(a?gp(this,a):this.i.length==0||Jf(this.h)||gp(this))};function gp(a,l){var d;l?d=l.l:d=a.U++;let g=Ft(a.I);we(g,"SID",a.K),we(g,"RID",d),we(g,"AID",a.T),ts(a,g),a.m&&a.o&&vu(g,a.m,a.o),d=new sn(a,a.j,d,a.B+1),a.m===null&&(d.H=a.o),l&&(a.i=l.D.concat(a.i)),l=_p(a,d,1e3),d.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),yu(a.h,d),pu(d,g,l)}function ts(a,l){a.H&&re(a.H,function(d,g){we(l,g,d)}),a.l&&ep({},function(d,g){we(l,g,d)})}function _p(a,l,d){d=Math.min(a.i.length,d);var g=a.l?_(a.l.Na,a.l,a):null;e:{var b=a.i;let C=-1;for(;;){let U=["count="+d];C==-1?0<d?(C=b[0].g,U.push("ofs="+C)):C=0:U.push("ofs="+C);let ye=!0;for(let je=0;je<d;je++){let de=b[je].g,$e=b[je].map;if(de-=C,0>de)C=Math.max(0,b[je].g-100),ye=!1;else try{Yv($e,U,"req"+de+"_")}catch{g&&g($e)}}if(ye){g=U.join("&");break e}}}return a=a.i.splice(0,d),l.D=a,g}function yp(a){if(!a.g&&!a.u){a.Y=1;var l=a.Fa;X||F(),R||(X(),R=!0),D.add(l,a),a.v=0}}function wu(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=Gi(_(a.Fa,a),wp(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,vp(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=Gi(_(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,et(10),Lo(this),vp(this))};function Eu(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function vp(a){a.g=new sn(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var l=Ft(a.qa);we(l,"RID","rpc"),we(l,"SID",a.K),we(l,"AID",a.T),we(l,"CI",a.F?"0":"1"),!a.F&&a.ja&&we(l,"TO",a.ja),we(l,"TYPE","xmlhttp"),ts(a,l),a.m&&a.o&&vu(l,a.m,a.o),a.L&&(a.g.I=a.L);var d=a.g;a=a.ia,d.L=1,d.v=Oo(Ft(l)),d.m=null,d.P=!0,Wf(d,a)}n.Za=function(){this.C!=null&&(this.C=null,Lo(this),wu(this),et(19))};function Fo(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Ip(a,l){var d=null;if(a.g==l){Fo(a),Eu(a),a.g=null;var g=2}else if(_u(a.h,l))d=l.D,Xf(a.h,l),g=1;else return;if(a.G!=0){if(l.o)if(g==1){d=l.m?l.m.length:0,l=Date.now()-l.F;var b=a.B;g=Ro(),Ze(g,new Bf(g,d)),Mo(a)}else yp(a);else if(b=l.s,b==3||b==0&&0<l.X||!(g==1&&tI(a,l)||g==2&&wu(a)))switch(d&&0<d.length&&(l=a.h,l.i=l.i.concat(d)),b){case 1:Yn(a,5);break;case 4:Yn(a,10);break;case 3:Yn(a,6);break;default:Yn(a,2)}}}function wp(a,l){let d=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(d*=2),d*l}function Yn(a,l){if(a.j.info("Error code "+l),l==2){var d=_(a.fb,a),g=a.Xa;let b=!g;g=new Jn(g||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Do(g,"https"),Oo(g),b?Hv(g.toString(),d):Qv(g.toString(),d)}else et(2);a.G=0,a.l&&a.l.sa(l),Ep(a),mp(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),et(2)):(this.j.info("Failed to ping google.com"),et(1))};function Ep(a){if(a.G=0,a.ka=[],a.l){let l=Zf(a.h);(l.length!=0||a.i.length!=0)&&(O(a.ka,l),O(a.ka,a.i),a.h.i.length=0,V(a.i),a.i.length=0),a.l.ra()}}function Tp(a,l,d){var g=d instanceof Jn?Ft(d):new Jn(d);if(g.g!="")l&&(g.g=l+"."+g.g),ko(g,g.s);else{var b=c.location;g=b.protocol,l=l?l+"."+b.hostname:b.hostname,b=+b.port;var C=new Jn(null);g&&Do(C,g),l&&(C.g=l),b&&ko(C,b),d&&(C.l=d),g=C}return d=a.D,l=a.ya,d&&l&&we(g,d,l),we(g,"VER",a.la),ts(a,g),g}function bp(a,l,d){if(l&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=a.Ca&&!a.pa?new Ae(new Yi({eb:d})):new Ae(a.pa),l.Ha(a.J),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ap(){}n=Ap.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Uo(){}Uo.prototype.g=function(a,l){return new st(a,l)};function st(a,l){ze.call(this),this.g=new pp(l),this.l=a,this.h=l&&l.messageUrlParams||null,a=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(a?a["X-WebChannel-Content-Type"]=l.messageContentType:a={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(a?a["X-WebChannel-Client-Profile"]=l.va:a={"X-WebChannel-Client-Profile":l.va}),this.g.S=a,(a=l&&l.Sb)&&!$(a)&&(this.g.m=a),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!$(l)&&(this.g.D=l,a=this.h,a!==null&&l in a&&(a=this.h,l in a&&delete a[l])),this.j=new xr(this)}k(st,ze),st.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},st.prototype.close=function(){Iu(this.g)},st.prototype.o=function(a){var l=this.g;if(typeof a=="string"){var d={};d.__data__=a,a=d}else this.u&&(d={},d.__data__=cu(a),a=d);l.i.push(new Fv(l.Ya++,a)),l.G==3&&Mo(l)},st.prototype.N=function(){this.g.l=null,delete this.j,Iu(this.g),delete this.g,st.aa.N.call(this)};function Sp(a){lu.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var l=a.__sm__;if(l){e:{for(let d in l){a=d;break e}a=void 0}(this.i=a)&&(a=this.i,l=l!==null&&a in l?l[a]:void 0),this.data=l}else this.data=a}k(Sp,lu);function Rp(){hu.call(this),this.status=1}k(Rp,hu);function xr(a){this.g=a}k(xr,Ap),xr.prototype.ua=function(){Ze(this.g,"a")},xr.prototype.ta=function(a){Ze(this.g,new Sp(a))},xr.prototype.sa=function(a){Ze(this.g,new Rp)},xr.prototype.ra=function(){Ze(this.g,"b")},Uo.prototype.createWebChannel=Uo.prototype.g,st.prototype.send=st.prototype.o,st.prototype.open=st.prototype.m,st.prototype.close=st.prototype.close,kl=Wt.createWebChannelTransport=function(){return new Uo},Dl=Wt.getStatEventTarget=function(){return Ro()},Nl=Wt.Event=Hn,Ea=Wt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Po.NO_ERROR=0,Po.TIMEOUT=8,Po.HTTP_ERROR=6,Is=Wt.ErrorCode=Po,zf.COMPLETE="complete",Cl=Wt.EventType=zf,Ff.EventType=zi,zi.OPEN="a",zi.CLOSE="b",zi.ERROR="c",zi.MESSAGE="d",ze.prototype.listen=ze.prototype.K,Gr=Wt.WebChannel=Ff,LE=Wt.FetchXmlHttpFactory=Yi,Ae.prototype.listenOnce=Ae.prototype.L,Ae.prototype.getLastError=Ae.prototype.Ka,Ae.prototype.getLastErrorCode=Ae.prototype.Ba,Ae.prototype.getStatus=Ae.prototype.Z,Ae.prototype.getResponseJson=Ae.prototype.Oa,Ae.prototype.getResponseText=Ae.prototype.oa,Ae.prototype.send=Ae.prototype.ea,Ae.prototype.setWithCredentials=Ae.prototype.Ha,Pl=Wt.XhrIo=Ae}).apply(typeof wa<"u"?wa:typeof self<"u"?self:typeof window<"u"?window:{});var Km="@firebase/firestore",Hm="4.8.0";var Ne=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ne.UNAUTHENTICATED=new Ne(null),Ne.GOOGLE_CREDENTIALS=new Ne("google-credentials-uid"),Ne.FIRST_PARTY=new Ne("first-party-uid"),Ne.MOCK_USER=new Ne("mock-user");var ki="11.10.0";var yr=new cn("@firebase/firestore");function Xr(){return yr.logLevel}function x(n,...e){if(yr.logLevel<=ue.DEBUG){let t=e.map(Wd);yr.debug(`Firestore (${ki}): ${n}`,...t)}}function Re(n,...e){if(yr.logLevel<=ue.ERROR){let t=e.map(Wd);yr.error(`Firestore (${ki}): ${n}`,...t)}}function Qt(n,...e){if(yr.logLevel<=ue.WARN){let t=e.map(Wd);yr.warn(`Firestore (${ki}): ${n}`,...t)}}function Wd(n){if(typeof n=="string")return n;try{return function(t){return JSON.stringify(t)}(n)}catch{return n}}function z(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,u_(n,r,t)}function u_(n,e,t){let r=`FIRESTORE (${ki}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Re(r),new Error(r)}function K(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||u_(e,i,r)}function W(n,e){return n}var N={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},L=class extends ot{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var mt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var La=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},ql=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Ne.UNAUTHENTICATED))}shutdown(){}},jl=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},Bl=class{constructor(e){this.t=e,this.currentUser=Ne.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){K(this.o===void 0,42304);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new mt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new mt,e.enqueueRetryable(()=>i(this.currentUser))};let o=()=>{let u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},c=u=>{x("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(x("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new mt)}},0),o()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(x("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(K(typeof r.accessToken=="string",31837,{l:r}),new La(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return K(e===null||typeof e=="string",2055,{h:e}),new Ne(e)}},zl=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Ne.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},$l=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new zl(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(Ne.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Ma=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Gl=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,at(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){K(this.o===void 0,3512);let r=s=>{s.error!=null&&x("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let o=s.token!==this.m;return this.m=s.token,x("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>r(s))};let i=s=>{x("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):x("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new Ma(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(K(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Ma(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function ME(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}function l_(){return new TextEncoder}var Ls=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=ME(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function se(n,e){return n<e?-1:n>e?1:0}function Wl(n,e){let t=0;for(;t<n.length&&t<e.length;){let r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return se(r,i);{let s=l_(),o=FE(s.encode(Qm(n,t)),s.encode(Qm(e,t)));return o!==0?o:se(r,i)}}t+=r>65535?2:1}return se(n.length,e.length)}function Qm(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function FE(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return se(n[t],e[t]);return se(n.length,e.length)}function ci(n,e,t){return n.length===e.length&&n.every((r,i)=>t(r,e[i]))}function h_(n){return n+"\0"}var Jm="__name__",Fa=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&z(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&z(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return se(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):Wl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Gt.fromString(e.substring(4,e.length-2))}},fe=class n extends Fa{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new L(N.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(i=>i.length>0))}return new n(t)}static emptyPath(){return new n([])}},UE=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Le=class n extends Fa{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return UE.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Jm}static keyField(){return new n([Jm])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new L(N.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},o=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new L(N.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new L(N.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(o=!o,i++):c!=="."||o?(r+=c,i++):(s(),i++)}if(s(),o)throw new L(N.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var j=class n{constructor(e){this.path=e}static fromPath(e){return new n(fe.fromString(e))}static fromName(e){return new n(fe.fromString(e).popFirst(5))}static empty(){return new n(fe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&fe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return fe.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new fe(e.slice()))}};function d_(n,e,t){if(!t)throw new L(N.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function qE(n,e,t,r){if(e===!0&&r===!0)throw new L(N.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Ym(n){if(!j.isDocumentKey(n))throw new L(N.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Xm(n){if(j.isDocumentKey(n))throw new L(N.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function f_(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Lc(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":z(12329,{type:typeof n})}function rt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new L(N.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Lc(n);throw new L(N.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function jE(n,e){if(e<=0)throw new L(N.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}function De(n,e){let t={typeString:n};return e&&(t.value=e),t}function co(n,e){if(!f_(n))throw new L(N.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let o=n[r];if(i&&typeof o!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&o!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new L(N.INVALID_ARGUMENT,t);return!0}var Zm=-62135596800,eg=1e6,ve=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*eg);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new L(N.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new L(N.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Zm)throw new L(N.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new L(N.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/eg}_compareTo(e){return this.seconds===e.seconds?se(this.nanoseconds,e.nanoseconds):se(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(co(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Zm;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};ve._jsonSchemaVersion="firestore/timestamp/1.0",ve._jsonSchema={type:De("string",ve._jsonSchemaVersion),seconds:De("number"),nanoseconds:De("number")};var Y=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new ve(0,0))}static max(){return new n(new ve(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var ui=-1,li=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};function Kl(n){return n.fields.find(e=>e.kind===2)}function ar(n){return n.fields.filter(e=>e.kind!==2)}li.UNKNOWN_ID=-1;var ii=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var Ms=class n{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new n(0,gt.min())}};function p_(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=Y.fromTimestamp(r===1e9?new ve(t+1,0):new ve(t,r));return new gt(i,j.empty(),e)}function m_(n){return new gt(n.readTime,n.key,ui)}var gt=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(Y.min(),j.empty(),ui)}static max(){return new n(Y.max(),j.empty(),ui)}};function Kd(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=j.comparator(n.documentKey,e.documentKey),t!==0?t:se(n.largestBatchId,e.largestBatchId))}var g_="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Ua=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function Un(n){if(n.code!==N.FAILED_PRECONDITION||n.message!==g_)throw n;x("LocalStore","Unexpectedly lost primary lease")}var P=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&z(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let i=0,s=0,o=!1;e.forEach(c=>{++i,c.next(()=>{++s,o&&s===i&&t()},u=>r(u))}),o=!0,s===i&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(i=>i?n.resolve(i):r());return t}static forEach(e,t){let r=[];return e.forEach((i,s)=>{r.push(t.call(this,i,s))}),this.waitFor(r)}static mapArray(e,t){return new n((r,i)=>{let s=e.length,o=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next(f=>{o[h]=f,++c,c===s&&r(o)},f=>i(f))}})}static doWhile(e,t){return new n((r,i)=>{let s=()=>{e()===!0?t().next(()=>{s()},i):r()};s()})}};var ct="SimpleDb",qa=class n{static open(e,t,r,i){try{return new n(t,e.transaction(i,r))}catch(s){throw new mr(t,s)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.S=new mt,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{t.error?this.S.reject(new mr(e,t.error)):this.S.resolve()},this.transaction.onerror=r=>{let i=Hd(r.target.error);this.S.reject(new mr(e,i))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(x(ct,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}v(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new Ql(t)}},hi=class n{static delete(e){return x(ct,"Removing database:",e),ur(Ru().indexedDB.deleteDatabase(e)).toPromise()}static C(){if(!$o())return!1;if(n.F())return!0;let e=xe(),t=n.M(e),r=0<t&&t<10,i=__(e),s=0<i&&i<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||s)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.O)==="YES"}static N(e,t){return e.store(t)}static M(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(r)}constructor(e,t,r){this.name=e,this.version=t,this.B=r,this.L=null,n.M(xe())===12.2&&Re("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async k(e){return this.db||(x(ct,"Opening database:",this.name),this.db=await new Promise((t,r)=>{let i=indexedDB.open(this.name,this.version);i.onsuccess=s=>{let o=s.target.result;t(o)},i.onblocked=()=>{r(new mr(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},i.onerror=s=>{let o=s.target.error;o.name==="VersionError"?r(new L(N.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new L(N.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new mr(e,o))},i.onupgradeneeded=s=>{x(ct,'Database "'+this.name+'" requires upgrade from version:',s.oldVersion);let o=s.target.result;if(this.L!==null&&this.L!==s.oldVersion)throw new Error(`refusing to open IndexedDB database due to potential corruption of the IndexedDB database data; this corruption could be caused by clicking the "clear site data" button in a web browser; try reloading the web page to re-initialize the IndexedDB database: lastClosedDbVersion=${this.L}, event.oldVersion=${s.oldVersion}, event.newVersion=${s.newVersion}, db.version=${o.version}`);this.B.q(o,i.transaction,s.oldVersion,this.version).next(()=>{x(ct,"Database upgrade to version "+this.version+" complete")})}}),this.db.addEventListener("close",t=>{let r=t.target;this.L=r.version},{passive:!0})),this.db.addEventListener("versionchange",t=>{var r;t.newVersion===null&&(Qt('Received "versionchange" event with newVersion===null; notifying the registered DatabaseDeletedListener, if any'),(r=this.databaseDeletedListener)===null||r===void 0||r.call(this))},{passive:!0}),this.db}setDatabaseDeletedListener(e){if(this.databaseDeletedListener)throw new Error("setDatabaseDeletedListener() may only be called once, and it has already been called");this.databaseDeletedListener=e}async runTransaction(e,t,r,i){let s=t==="readonly",o=0;for(;;){++o;try{this.db=await this.k(e);let c=qa.open(this.db,e,s?"readonly":"readwrite",r),u=i(c).next(h=>(c.v(),h)).catch(h=>(c.abort(h),P.reject(h))).toPromise();return u.catch(()=>{}),await c.D,u}catch(c){let u=c,h=u.name!=="FirebaseError"&&o<3;if(x(ct,"Transaction failed with error:",u.message,"Retrying:",h),this.close(),!h)return Promise.reject(u)}}}close(){this.db&&this.db.close(),this.db=void 0}};function __(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var Hl=class{constructor(e){this.$=e,this.U=!1,this.K=null}get isDone(){return this.U}get W(){return this.K}set cursor(e){this.$=e}done(){this.U=!0}G(e){this.K=e}delete(){return ur(this.$.delete())}},mr=class extends L{constructor(e,t){super(N.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function qn(n){return n.name==="IndexedDbTransactionError"}var Ql=class{constructor(e){this.store=e}put(e,t){let r;return t!==void 0?(x(ct,"PUT",this.store.name,e,t),r=this.store.put(t,e)):(x(ct,"PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),ur(r)}add(e){return x(ct,"ADD",this.store.name,e,e),ur(this.store.add(e))}get(e){return ur(this.store.get(e)).next(t=>(t===void 0&&(t=null),x(ct,"GET",this.store.name,e,t),t))}delete(e){return x(ct,"DELETE",this.store.name,e),ur(this.store.delete(e))}count(){return x(ct,"COUNT",this.store.name),ur(this.store.count())}j(e,t){let r=this.options(e,t),i=r.index?this.store.index(r.index):this.store;if(typeof i.getAll=="function"){let s=i.getAll(r.range);return new P((o,c)=>{s.onerror=u=>{c(u.target.error)},s.onsuccess=u=>{o(u.target.result)}})}{let s=this.cursor(r),o=[];return this.J(s,(c,u)=>{o.push(u)}).next(()=>o)}}H(e,t){let r=this.store.getAll(e,t===null?void 0:t);return new P((i,s)=>{r.onerror=o=>{s(o.target.error)},r.onsuccess=o=>{i(o.target.result)}})}Y(e,t){x(ct,"DELETE ALL",this.store.name);let r=this.options(e,t);r.Z=!1;let i=this.cursor(r);return this.J(i,(s,o,c)=>c.delete())}X(e,t){let r;t?r=e:(r={},t=e);let i=this.cursor(r);return this.J(i,t)}ee(e){let t=this.cursor({});return new P((r,i)=>{t.onerror=s=>{let o=Hd(s.target.error);i(o)},t.onsuccess=s=>{let o=s.target.result;o?e(o.primaryKey,o.value).next(c=>{c?o.continue():r()}):r()}})}J(e,t){let r=[];return new P((i,s)=>{e.onerror=o=>{s(o.target.error)},e.onsuccess=o=>{let c=o.target.result;if(!c)return void i();let u=new Hl(c),h=t(c.primaryKey,c.value,u);if(h instanceof P){let f=h.catch(m=>(u.done(),P.reject(m)));r.push(f)}u.isDone?i():u.W===null?c.continue():c.continue(u.W)}}).next(()=>P.waitFor(r))}options(e,t){let r;return e!==void 0&&(typeof e=="string"?r=e:t=e),{index:r,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let r=this.store.index(e.index);return e.Z?r.openKeyCursor(e.range,t):r.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function ur(n){return new P((e,t)=>{n.onsuccess=r=>{let i=r.target.result;e(i)},n.onerror=r=>{let i=Hd(r.target.error);t(i)}})}var tg=!1;function Hd(n){let e=hi.M(xe());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(n.message.indexOf(t)>=0){let r=new L("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return tg||(tg=!0,setTimeout(()=>{throw r},0)),r}}return n}var Rs="IndexBackfiller",Jl=class{constructor(e,t){this.asyncQueue=e,this.te=t,this.task=null}start(){this.ne(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}ne(e){x(Rs,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.te.re();x(Rs,`Documents written: ${t}`)}catch(t){qn(t)?x(Rs,"Ignoring IndexedDB error during index backfill: ",t):await Un(t)}await this.ne(6e4)})}},Yl=class{constructor(e,t){this.localStore=e,this.persistence=t}async re(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.ie(t,e))}ie(e,t){let r=new Set,i=t,s=!0;return P.doWhile(()=>s===!0&&i>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return x(Rs,`Processing collection: ${o}`),this.se(e,o,i).next(c=>{i-=c,r.add(o)});s=!1})).next(()=>t-i)}se(e,t,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(i=>this.localStore.localDocuments.getNextDocuments(e,t,i,r).next(s=>{let o=s.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this.oe(i,s)).next(c=>(x(Rs,`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c))).next(()=>o.size)}))}oe(e,t){let r=e;return t.changes.forEach((i,s)=>{let o=m_(s);Kd(o,r)>0&&(r=o)}),new gt(r.readTime,r.documentKey,Math.max(t.batchId,e.largestBatchId))}};var Qe=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};Qe.ue=-1;var gr=-1;function uo(n){return n==null}function Fs(n){return n===0&&1/n==-1/0}function y_(n){return typeof n=="number"&&Number.isInteger(n)&&!Fs(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var ja="";function Je(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=ng(e)),e=BE(n.get(t),e);return ng(e)}function BE(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case ja:t+="";break;default:t+=s}}return t}function ng(n){return n+ja+""}function kt(n){let e=n.length;if(K(e>=2,64408,{path:n}),e===2)return K(n.charAt(0)===ja&&n.charAt(1)==="",56145,{path:n}),fe.emptyPath();let t=e-2,r=[],i="";for(let s=0;s<e;){let o=n.indexOf(ja,s);switch((o<0||o>t)&&z(50515,{path:n}),n.charAt(o+1)){case"":let c=n.substring(s,o),u;i.length===0?u=c:(i+=c,u=i,i=""),r.push(u);break;case"":i+=n.substring(s,o),i+="\0";break;case"":i+=n.substring(s,o+1);break;default:z(61167,{path:n})}s=o+2}return new fe(r)}var cr="remoteDocuments",lo="owner",Wr="owner",Us="mutationQueues",zE="userId",Tt="mutations",rg="batchId",fr="userMutationsIndex",ig=["userId","batchId"];function Pa(n,e){return[n,Je(e)]}function v_(n,e,t){return[n,Je(e),t]}var $E={},di="documentMutations",Ba="remoteDocumentsV14",GE=["prefixPath","collectionGroup","readTime","documentId"],Ca="documentKeyIndex",WE=["prefixPath","collectionGroup","documentId"],I_="collectionGroupIndex",KE=["collectionGroup","readTime","prefixPath","documentId"],qs="remoteDocumentGlobal",Xl="remoteDocumentGlobalKey",fi="targets",w_="queryTargetsIndex",HE=["canonicalId","targetId"],pi="targetDocuments",QE=["targetId","path"],Qd="documentTargetsIndex",JE=["path","targetId"],za="targetGlobalKey",_r="targetGlobal",js="collectionParents",YE=["collectionId","parent"],mi="clientMetadata",XE="clientId",Mc="bundles",ZE="bundleId",Fc="namedQueries",eT="name",Jd="indexConfiguration",tT="indexId",Zl="collectionGroupIndex",nT="collectionGroup",Ps="indexState",rT=["indexId","uid"],E_="sequenceNumberIndex",iT=["uid","sequenceNumber"],Cs="indexEntries",sT=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],T_="documentKeyIndex",oT=["indexId","uid","orderedDocumentKey"],Uc="documentOverlays",aT=["userId","collectionPath","documentId"],eh="collectionPathOverlayIndex",cT=["userId","collectionPath","largestBatchId"],b_="collectionGroupOverlayIndex",uT=["userId","collectionGroup","largestBatchId"],Yd="globals",lT="name",A_=[Us,Tt,di,cr,fi,lo,_r,pi,mi,qs,js,Mc,Fc],hT=[...A_,Uc],S_=[Us,Tt,di,Ba,fi,lo,_r,pi,mi,qs,js,Mc,Fc,Uc],R_=S_,Xd=[...R_,Jd,Ps,Cs],dT=Xd,P_=[...Xd,Yd],fT=P_;var Bs=class extends Ua{constructor(e,t){super(),this.ce=e,this.currentSequenceNumber=t}};function Fe(n,e){let t=W(n);return hi.N(t.ce,e)}function sg(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function jn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function C_(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var Te=class n{constructor(e,t){this.comparator=e,this.root=t||xt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,xt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,xt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ri(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ri(this.root,e,this.comparator,!1)}getReverseIterator(){return new ri(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ri(this.root,e,this.comparator,!0)}},ri=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},xt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw z(43730,{key:this.key,value:this.value});if(this.right.isRed())throw z(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw z(27949);return e+(this.isRed()?0:1)}};xt.EMPTY=null,xt.RED=!0,xt.BLACK=!1;xt.EMPTY=new class{constructor(){this.size=0}get key(){throw z(57766)}get value(){throw z(16141)}get color(){throw z(16727)}get left(){throw z(29726)}get right(){throw z(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new xt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var ge=class n{constructor(e){this.comparator=e,this.data=new Te(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new $a(this.data.getIterator())}getIteratorFrom(e){return new $a(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},$a=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function Kr(n){return n.hasNext()?n.getNext():void 0}var ut=class n{constructor(e){this.fields=e,e.sort(Le.comparator)}static empty(){return new n([])}unionWith(e){let t=new ge(Le.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ci(this.fields,e.fields,(t,r)=>t.isEqual(r))}};var Ga=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Oe=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Ga("Invalid base64 string: "+s):s}}(e);return new n(t)}static fromUint8Array(e){let t=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return se(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Oe.EMPTY_BYTE_STRING=new Oe("");var pT=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Jt(n){if(K(!!n,39018),typeof n=="string"){let e=0,t=pT.exec(n);if(K(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:be(n.seconds),nanos:be(n.nanos)}}function be(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Yt(n){return typeof n=="string"?Oe.fromBase64String(n):Oe.fromUint8Array(n)}var N_="server_timestamp",D_="__type__",k_="__previous_value__",O_="__local_write_time__";function Zd(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[D_])===null||t===void 0?void 0:t.stringValue)===N_}function qc(n){let e=n.mapValue.fields[k_];return Zd(e)?qc(e):e}function zs(n){let e=Jt(n.mapValue.fields[O_].timestampValue);return new ve(e.seconds,e.nanos)}var th=class{constructor(e,t,r,i,s,o,c,u,h,f){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=f}},Wa="(default)",gi=class n{constructor(e,t){this.projectId=e,this.database=t||Wa}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Wa}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var ef="__type__",x_="__max__",vn={mapValue:{fields:{__type__:{stringValue:x_}}}},tf="__vector__",_i="value",Na={nullValue:"NULL_VALUE"};function Sn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Zd(n)?4:V_(n)?9007199254740991:jc(n)?10:11:z(28295,{value:n})}function Vt(n,e){if(n===e)return!0;let t=Sn(n);if(t!==Sn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return zs(n).isEqual(zs(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let o=Jt(i.timestampValue),c=Jt(s.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(i,s){return Yt(i.bytesValue).isEqual(Yt(s.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(i,s){return be(i.geoPointValue.latitude)===be(s.geoPointValue.latitude)&&be(i.geoPointValue.longitude)===be(s.geoPointValue.longitude)}(n,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return be(i.integerValue)===be(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let o=be(i.doubleValue),c=be(s.doubleValue);return o===c?Fs(o)===Fs(c):isNaN(o)&&isNaN(c)}return!1}(n,e);case 9:return ci(n.arrayValue.values||[],e.arrayValue.values||[],Vt);case 10:case 11:return function(i,s){let o=i.mapValue.fields||{},c=s.mapValue.fields||{};if(sg(o)!==sg(c))return!1;for(let u in o)if(o.hasOwnProperty(u)&&(c[u]===void 0||!Vt(o[u],c[u])))return!1;return!0}(n,e);default:return z(52216,{left:n})}}function $s(n,e){return(n.values||[]).find(t=>Vt(t,e))!==void 0}function Rn(n,e){if(n===e)return 0;let t=Sn(n),r=Sn(e);if(t!==r)return se(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return se(n.booleanValue,e.booleanValue);case 2:return function(s,o){let c=be(s.integerValue||s.doubleValue),u=be(o.integerValue||o.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(n,e);case 3:return og(n.timestampValue,e.timestampValue);case 4:return og(zs(n),zs(e));case 5:return Wl(n.stringValue,e.stringValue);case 6:return function(s,o){let c=Yt(s),u=Yt(o);return c.compareTo(u)}(n.bytesValue,e.bytesValue);case 7:return function(s,o){let c=s.split("/"),u=o.split("/");for(let h=0;h<c.length&&h<u.length;h++){let f=se(c[h],u[h]);if(f!==0)return f}return se(c.length,u.length)}(n.referenceValue,e.referenceValue);case 8:return function(s,o){let c=se(be(s.latitude),be(o.latitude));return c!==0?c:se(be(s.longitude),be(o.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return ag(n.arrayValue,e.arrayValue);case 10:return function(s,o){var c,u,h,f;let m=s.fields||{},_=o.fields||{},S=(c=m[_i])===null||c===void 0?void 0:c.arrayValue,k=(u=_[_i])===null||u===void 0?void 0:u.arrayValue,V=se(((h=S==null?void 0:S.values)===null||h===void 0?void 0:h.length)||0,((f=k==null?void 0:k.values)===null||f===void 0?void 0:f.length)||0);return V!==0?V:ag(S,k)}(n.mapValue,e.mapValue);case 11:return function(s,o){if(s===vn.mapValue&&o===vn.mapValue)return 0;if(s===vn.mapValue)return 1;if(o===vn.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=o.fields||{},f=Object.keys(h);u.sort(),f.sort();for(let m=0;m<u.length&&m<f.length;++m){let _=Wl(u[m],f[m]);if(_!==0)return _;let S=Rn(c[u[m]],h[f[m]]);if(S!==0)return S}return se(u.length,f.length)}(n.mapValue,e.mapValue);default:throw z(23264,{le:t})}}function og(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return se(n,e);let t=Jt(n),r=Jt(e),i=se(t.seconds,r.seconds);return i!==0?i:se(t.nanos,r.nanos)}function ag(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Rn(t[i],r[i]);if(s)return s}return se(t.length,r.length)}function yi(n){return nh(n)}function nh(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){let r=Jt(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return Yt(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return j.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=nh(s);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let o of r)s?s=!1:i+=",",i+=`${o}:${nh(t.fields[o])}`;return i+"}"}(n.mapValue):z(61005,{value:n})}function Da(n){switch(Sn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=qc(n);return e?16+Da(e):16;case 5:return 2*n.stringValue.length;case 6:return Yt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((i,s)=>i+Da(s),0)}(n.arrayValue);case 10:case 11:return function(r){let i=0;return jn(r.fields,(s,o)=>{i+=s.length+Da(o)}),i}(n.mapValue);default:throw z(13486,{value:n})}}function Gs(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function rh(n){return!!n&&"integerValue"in n}function Ws(n){return!!n&&"arrayValue"in n}function cg(n){return!!n&&"nullValue"in n}function ug(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function ka(n){return!!n&&"mapValue"in n}function jc(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[ef])===null||t===void 0?void 0:t.stringValue)===tf}function Ns(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return jn(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Ns(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Ns(n.arrayValue.values[t]);return e}return Object.assign({},n)}function V_(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===x_}var L_={mapValue:{fields:{[ef]:{stringValue:tf},[_i]:{arrayValue:{}}}}};function mT(n){return"nullValue"in n?Na:"booleanValue"in n?{booleanValue:!1}:"integerValue"in n||"doubleValue"in n?{doubleValue:NaN}:"timestampValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in n?{stringValue:""}:"bytesValue"in n?{bytesValue:""}:"referenceValue"in n?Gs(gi.empty(),j.empty()):"geoPointValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in n?{arrayValue:{}}:"mapValue"in n?jc(n)?L_:{mapValue:{}}:z(35942,{value:n})}function gT(n){return"nullValue"in n?{booleanValue:!1}:"booleanValue"in n?{doubleValue:NaN}:"integerValue"in n||"doubleValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in n?{stringValue:""}:"stringValue"in n?{bytesValue:""}:"bytesValue"in n?Gs(gi.empty(),j.empty()):"referenceValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in n?{arrayValue:{}}:"arrayValue"in n?L_:"mapValue"in n?jc(n)?{mapValue:{}}:vn:z(61959,{value:n})}function lg(n,e){let t=Rn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?-1:!n.inclusive&&e.inclusive?1:0}function hg(n,e){let t=Rn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?1:!n.inclusive&&e.inclusive?-1:0}var He=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!ka(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ns(t)}setAll(e){let t=Le.emptyPath(),r={},i=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}o?r[c.lastSegment()]=Ns(o):i.push(c.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());ka(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Vt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];ka(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){jn(t,(i,s)=>e[i]=s);for(let i of r)delete e[i]}clone(){return new n(Ns(this.value))}};function M_(n){let e=[];return jn(n.fields,(t,r)=>{let i=new Le([t]);if(ka(r)){let s=M_(r.mapValue).fields;if(s.length===0)e.push(i);else for(let o of s)e.push(i.child(o))}else e.push(i)}),new ut(e)}var Me=class n{constructor(e,t,r,i,s,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=c}static newInvalidDocument(e){return new n(e,0,Y.min(),Y.min(),Y.min(),He.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,Y.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,Y.min(),Y.min(),He.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,Y.min(),Y.min(),He.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Y.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=He.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=He.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Y.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Pn=class{constructor(e,t){this.position=e,this.inclusive=t}};function dg(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],o=n.position[i];if(s.field.isKeyField()?r=j.comparator(j.fromName(o.referenceValue),t.key):r=Rn(o,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function fg(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Vt(n.position[t],e.position[t]))return!1;return!0}var vr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function _T(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var Ka=class{},le=class n extends Ka{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new oh(e,t,r):t==="array-contains"?new uh(e,r):t==="in"?new Ha(e,r):t==="not-in"?new lh(e,r):t==="array-contains-any"?new hh(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new ah(e,r):new ch(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Rn(t,this.value)):t!==null&&Sn(this.value)===Sn(t)&&this.matchesComparison(Rn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return z(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},pe=class n extends Ka{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return vi(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function vi(n){return n.op==="and"}function ih(n){return n.op==="or"}function nf(n){return F_(n)&&vi(n)}function F_(n){for(let e of n.filters)if(e instanceof pe)return!1;return!0}function sh(n){if(n instanceof le)return n.field.canonicalString()+n.op.toString()+yi(n.value);if(nf(n))return n.filters.map(e=>sh(e)).join(",");{let e=n.filters.map(t=>sh(t)).join(",");return`${n.op}(${e})`}}function U_(n,e){return n instanceof le?function(r,i){return i instanceof le&&r.op===i.op&&r.field.isEqual(i.field)&&Vt(r.value,i.value)}(n,e):n instanceof pe?function(r,i){return i instanceof pe&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,o,c)=>s&&U_(o,i.filters[c]),!0):!1}(n,e):void z(19439)}function q_(n,e){let t=n.filters.concat(e);return pe.create(t,n.op)}function j_(n){return n instanceof le?function(t){return`${t.field.canonicalString()} ${t.op} ${yi(t.value)}`}(n):n instanceof pe?function(t){return t.op.toString()+" {"+t.getFilters().map(j_).join(" ,")+"}"}(n):"Filter"}var oh=class extends le{constructor(e,t,r){super(e,t,r),this.key=j.fromName(r.referenceValue)}matches(e){let t=j.comparator(e.key,this.key);return this.matchesComparison(t)}},ah=class extends le{constructor(e,t){super(e,"in",t),this.keys=B_("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},ch=class extends le{constructor(e,t){super(e,"not-in",t),this.keys=B_("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function B_(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>j.fromName(r.referenceValue))}var uh=class extends le{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ws(t)&&$s(t.arrayValue,this.value)}},Ha=class extends le{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&$s(this.value.arrayValue,t)}},lh=class extends le{constructor(e,t){super(e,"not-in",t)}matches(e){if($s(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!$s(this.value.arrayValue,t)}},hh=class extends le{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ws(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>$s(this.value.arrayValue,r))}};var dh=class{constructor(e,t=null,r=[],i=[],s=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=c,this.Pe=null}};function fh(n,e=null,t=[],r=[],i=null,s=null,o=null){return new dh(n,e,t,r,i,s,o)}function Ir(n){let e=W(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>sh(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),uo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>yi(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>yi(r)).join(",")),e.Pe=t}return e.Pe}function ho(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!_T(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!U_(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!fg(n.startAt,e.startAt)&&fg(n.endAt,e.endAt)}function Qa(n){return j.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function Ja(n,e){return n.filters.filter(t=>t instanceof le&&t.field.isEqual(e))}function pg(n,e,t){let r=Na,i=!0;for(let s of Ja(n,e)){let o=Na,c=!0;switch(s.op){case"<":case"<=":o=mT(s.value);break;case"==":case"in":case">=":o=s.value;break;case">":o=s.value,c=!1;break;case"!=":case"not-in":o=Na}lg({value:r,inclusive:i},{value:o,inclusive:c})<0&&(r=o,i=c)}if(t!==null){for(let s=0;s<n.orderBy.length;++s)if(n.orderBy[s].field.isEqual(e)){let o=t.position[s];lg({value:r,inclusive:i},{value:o,inclusive:t.inclusive})<0&&(r=o,i=t.inclusive);break}}return{value:r,inclusive:i}}function mg(n,e,t){let r=vn,i=!0;for(let s of Ja(n,e)){let o=vn,c=!0;switch(s.op){case">=":case">":o=gT(s.value),c=!1;break;case"==":case"in":case"<=":o=s.value;break;case"<":o=s.value,c=!1;break;case"!=":case"not-in":o=vn}hg({value:r,inclusive:i},{value:o,inclusive:c})>0&&(r=o,i=c)}if(t!==null){for(let s=0;s<n.orderBy.length;++s)if(n.orderBy[s].field.isEqual(e)){let o=t.position[s];hg({value:r,inclusive:i},{value:o,inclusive:t.inclusive})>0&&(r=o,i=t.inclusive);break}}return{value:r,inclusive:i}}var Cn=class{constructor(e,t=null,r=[],i=[],s=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=c,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function z_(n,e,t,r,i,s,o,c){return new Cn(n,e,t,r,i,s,o,c)}function fo(n){return new Cn(n)}function gg(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function $_(n){return n.collectionGroup!==null}function Ds(n){let e=W(n);if(e.Te===null){e.Te=[];let t=new Set;for(let s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new ge(Le.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(h=>{h.isInequality()&&(c=c.add(h.field))})}),c})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new vr(s,r))}),t.has(Le.keyField().canonicalString())||e.Te.push(new vr(Le.keyField(),r))}return e.Te}function ht(n){let e=W(n);return e.Ie||(e.Ie=yT(e,Ds(n))),e.Ie}function yT(n,e){if(n.limitType==="F")return fh(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(i=>{let s=i.dir==="desc"?"asc":"desc";return new vr(i.field,s)});let t=n.endAt?new Pn(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Pn(n.startAt.position,n.startAt.inclusive):null;return fh(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function ph(n,e){let t=n.filters.concat([e]);return new Cn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Ya(n,e,t){return new Cn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Bc(n,e){return ho(ht(n),ht(e))&&n.limitType===e.limitType}function G_(n){return`${Ir(ht(n))}|lt:${n.limitType}`}function Zr(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(i=>j_(i)).join(", ")}]`),uo(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(i=>yi(i)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(i=>yi(i)).join(",")),`Target(${r})`}(ht(n))}; limitType=${n.limitType})`}function po(n,e){return e.isFoundDocument()&&function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):j.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(n,e)&&function(r,i){for(let s of Ds(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(n,e)&&function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0}(n,e)&&function(r,i){return!(r.startAt&&!function(o,c,u){let h=dg(o,c,u);return o.inclusive?h<=0:h<0}(r.startAt,Ds(r),i)||r.endAt&&!function(o,c,u){let h=dg(o,c,u);return o.inclusive?h>=0:h>0}(r.endAt,Ds(r),i))}(n,e)}function W_(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function K_(n){return(e,t)=>{let r=!1;for(let i of Ds(n)){let s=vT(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function vT(n,e,t){let r=n.field.isKeyField()?j.comparator(e.key,t.key):function(s,o,c){let u=o.data.field(s),h=c.data.field(s);return u!==null&&h!==null?Rn(u,h):z(42886)}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return z(19790,{direction:n.dir})}}var At=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){jn(this.inner,(t,r)=>{for(let[i,s]of r)e(i,s)})}isEmpty(){return C_(this.inner)}size(){return this.innerSize}};var IT=new Te(j.comparator);function lt(){return IT}var H_=new Te(j.comparator);function As(...n){let e=H_;for(let t of n)e=e.insert(t.key,t);return e}function Q_(n){let e=H_;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function Ot(){return ks()}function J_(){return ks()}function ks(){return new At(n=>n.toString(),(n,e)=>n.isEqual(e))}var wT=new Te(j.comparator),ET=new ge(j.comparator);function ce(...n){let e=ET;for(let t of n)e=e.add(t);return e}var TT=new ge(se);function rf(){return TT}function sf(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Fs(e)?"-0":e}}function Y_(n){return{integerValue:""+n}}function bT(n,e){return y_(e)?Y_(e):sf(n,e)}var Ii=class{constructor(){this._=void 0}};function AT(n,e,t){return n instanceof Nn?function(i,s){let o={fields:{[D_]:{stringValue:N_},[O_]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Zd(s)&&(s=qc(s)),s&&(o.fields[k_]=s),{mapValue:o}}(t,e):n instanceof Dn?Z_(n,e):n instanceof kn?ey(n,e):function(i,s){let o=X_(i,s),c=_g(o)+_g(i.Ee);return rh(o)&&rh(i.Ee)?Y_(c):sf(i.serializer,c)}(n,e)}function ST(n,e,t){return n instanceof Dn?Z_(n,e):n instanceof kn?ey(n,e):t}function X_(n,e){return n instanceof wr?function(r){return rh(r)||function(s){return!!s&&"doubleValue"in s}(r)}(e)?e:{integerValue:0}:null}var Nn=class extends Ii{},Dn=class extends Ii{constructor(e){super(),this.elements=e}};function Z_(n,e){let t=ty(e);for(let r of n.elements)t.some(i=>Vt(i,r))||t.push(r);return{arrayValue:{values:t}}}var kn=class extends Ii{constructor(e){super(),this.elements=e}};function ey(n,e){let t=ty(e);for(let r of n.elements)t=t.filter(i=>!Vt(i,r));return{arrayValue:{values:t}}}var wr=class extends Ii{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function _g(n){return be(n.integerValue||n.doubleValue)}function ty(n){return Ws(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}var Xa=class{constructor(e,t){this.field=e,this.transform=t}};function RT(n,e){return n.field.isEqual(e.field)&&function(r,i){return r instanceof Dn&&i instanceof Dn||r instanceof kn&&i instanceof kn?ci(r.elements,i.elements,Vt):r instanceof wr&&i instanceof wr?Vt(r.Ee,i.Ee):r instanceof Nn&&i instanceof Nn}(n.transform,e.transform)}var mh=class{constructor(e,t){this.version=e,this.transformResults=t}},Se=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Oa(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var wi=class{};function ny(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new xn(n.key,Se.none()):new On(n.key,n.data,Se.none());{let t=n.data,r=He.empty(),i=new ge(Le.comparator);for(let s of e.fields)if(!i.has(s)){let o=t.field(s);o===null&&s.length>1&&(s=s.popLast(),o=t.field(s)),o===null?r.delete(s):r.set(s,o),i=i.add(s)}return new St(n.key,r,new ut(i.toArray()),Se.none())}}function PT(n,e,t){n instanceof On?function(i,s,o){let c=i.value.clone(),u=vg(i.fieldTransforms,s,o.transformResults);c.setAll(u),s.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(n,e,t):n instanceof St?function(i,s,o){if(!Oa(i.precondition,s))return void s.convertToUnknownDocument(o.version);let c=vg(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(ry(i)),u.setAll(c),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(n,e,t):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function Os(n,e,t,r){return n instanceof On?function(s,o,c,u){if(!Oa(s.precondition,o))return c;let h=s.value.clone(),f=Ig(s.fieldTransforms,u,o);return h.setAll(f),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),null}(n,e,t,r):n instanceof St?function(s,o,c,u){if(!Oa(s.precondition,o))return c;let h=Ig(s.fieldTransforms,u,o),f=o.data;return f.setAll(ry(s)),f.setAll(h),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(m=>m.field))}(n,e,t,r):function(s,o,c){return Oa(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(n,e,t)}function CT(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=X_(r.transform,i||null);s!=null&&(t===null&&(t=He.empty()),t.set(r.field,s))}return t||null}function yg(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&ci(r,i,(s,o)=>RT(s,o))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var On=class extends wi{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},St=class extends wi{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function ry(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function vg(n,e,t){let r=new Map;K(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){let s=n[i],o=s.transform,c=e.data.field(s.field);r.set(s.field,ST(o,c,t[i]))}return r}function Ig(n,e,t){let r=new Map;for(let i of n){let s=i.transform,o=t.data.field(i.field);r.set(i.field,AT(s,o,e))}return r}var xn=class extends wi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Ks=class extends wi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var Hs=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&PT(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Os(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Os(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=J_();return this.mutations.forEach(i=>{let s=e.get(i.key),o=s.overlayedDocument,c=this.applyToLocalView(o,s.mutatedFields);c=t.has(i.key)?null:c;let u=ny(o,c);u!==null&&r.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(Y.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ce())}isEqual(e){return this.batchId===e.batchId&&ci(this.mutations,e.mutations,(t,r)=>yg(t,r))&&ci(this.baseMutations,e.baseMutations,(t,r)=>yg(t,r))}},gh=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){K(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let i=function(){return wT}(),s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,r[o].version);return new n(e,t,r,i)}};var Qs=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var _h=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var Pe,he;function iy(n){switch(n){case N.OK:return z(64938);case N.CANCELLED:case N.UNKNOWN:case N.DEADLINE_EXCEEDED:case N.RESOURCE_EXHAUSTED:case N.INTERNAL:case N.UNAVAILABLE:case N.UNAUTHENTICATED:return!1;case N.INVALID_ARGUMENT:case N.NOT_FOUND:case N.ALREADY_EXISTS:case N.PERMISSION_DENIED:case N.FAILED_PRECONDITION:case N.ABORTED:case N.OUT_OF_RANGE:case N.UNIMPLEMENTED:case N.DATA_LOSS:return!0;default:return z(15467,{code:n})}}function sy(n){if(n===void 0)return Re("GRPC error has no .code"),N.UNKNOWN;switch(n){case Pe.OK:return N.OK;case Pe.CANCELLED:return N.CANCELLED;case Pe.UNKNOWN:return N.UNKNOWN;case Pe.DEADLINE_EXCEEDED:return N.DEADLINE_EXCEEDED;case Pe.RESOURCE_EXHAUSTED:return N.RESOURCE_EXHAUSTED;case Pe.INTERNAL:return N.INTERNAL;case Pe.UNAVAILABLE:return N.UNAVAILABLE;case Pe.UNAUTHENTICATED:return N.UNAUTHENTICATED;case Pe.INVALID_ARGUMENT:return N.INVALID_ARGUMENT;case Pe.NOT_FOUND:return N.NOT_FOUND;case Pe.ALREADY_EXISTS:return N.ALREADY_EXISTS;case Pe.PERMISSION_DENIED:return N.PERMISSION_DENIED;case Pe.FAILED_PRECONDITION:return N.FAILED_PRECONDITION;case Pe.ABORTED:return N.ABORTED;case Pe.OUT_OF_RANGE:return N.OUT_OF_RANGE;case Pe.UNIMPLEMENTED:return N.UNIMPLEMENTED;case Pe.DATA_LOSS:return N.DATA_LOSS;default:return z(39323,{code:n})}}(he=Pe||(Pe={}))[he.OK=0]="OK",he[he.CANCELLED=1]="CANCELLED",he[he.UNKNOWN=2]="UNKNOWN",he[he.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",he[he.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",he[he.NOT_FOUND=5]="NOT_FOUND",he[he.ALREADY_EXISTS=6]="ALREADY_EXISTS",he[he.PERMISSION_DENIED=7]="PERMISSION_DENIED",he[he.UNAUTHENTICATED=16]="UNAUTHENTICATED",he[he.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",he[he.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",he[he.ABORTED=10]="ABORTED",he[he.OUT_OF_RANGE=11]="OUT_OF_RANGE",he[he.UNIMPLEMENTED=12]="UNIMPLEMENTED",he[he.INTERNAL=13]="INTERNAL",he[he.UNAVAILABLE=14]="UNAVAILABLE",he[he.DATA_LOSS=15]="DATA_LOSS";var wg=null;var NT=new Gt([4294967295,4294967295],0);function Eg(n){let e=l_().encode(n),t=new Rl;return t.update(e),new Uint8Array(t.digest())}function Tg(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Gt([t,r],0),new Gt([i,s],0)]}var yh=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new pr(`Invalid padding: ${t}`);if(r<0)throw new pr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new pr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new pr(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Gt.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(Gt.fromNumber(r)));return i.compare(NT)===1&&(i=new Gt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=Eg(e),[r,i]=Tg(t);for(let s=0;s<this.hashCount;s++){let o=this.pe(r,i,s);if(!this.ye(o))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new n(s,i,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.fe===0)return;let t=Eg(e),[r,i]=Tg(t);for(let s=0;s<this.hashCount;s++){let o=this.pe(r,i,s);this.we(o)}}we(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},pr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Js=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,Ys.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(Y.min(),i,new Te(se),lt(),ce())}},Ys=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,ce(),ce(),ce())}};var si=class{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}},Za=class{constructor(e,t){this.targetId=e,this.De=t}},ec=class{constructor(e,t,r=Oe.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},tc=class{constructor(){this.ve=0,this.Ce=bg(),this.Fe=Oe.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=ce(),t=ce(),r=ce();return this.Ce.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:z(38017,{changeType:s})}}),new Ys(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=bg()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,K(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},vh=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=lt(),this.je=Ta(),this.Je=Ta(),this.He=new Te(se)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,t=>{let r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:z(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach((r,i)=>{this.nt(i)&&t(i)})}it(e){let t=e.targetId,r=e.De.count,i=this.st(t);if(i){let s=i.target;if(Qa(s))if(r===0){let o=new j(s.path);this.Xe(t,o,Me.newNoDocument(o,Y.min()))}else K(r===1,20013,{expectedCount:r});else{let o=this.ot(t);if(o!==r){let c=this._t(e),u=c?this.ut(c,e,o):1;if(u!==0){this.rt(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}wg==null||wg.ct(function(f,m,_,S,k){var V,O,G,$,B,ee;let oe={localCacheCount:f,existenceFilterCount:m.count,databaseId:_.database,projectId:_.projectId},re=m.unchangedNames;return re&&(oe.bloomFilter={applied:k===0,hashCount:(V=re==null?void 0:re.hashCount)!==null&&V!==void 0?V:0,bitmapLength:($=(G=(O=re==null?void 0:re.bits)===null||O===void 0?void 0:O.bitmap)===null||G===void 0?void 0:G.length)!==null&&$!==void 0?$:0,padding:(ee=(B=re==null?void 0:re.bits)===null||B===void 0?void 0:B.padding)!==null&&ee!==void 0?ee:0,mightContain:w=>{var y;return(y=S==null?void 0:S.mightContain(w))!==null&&y!==void 0&&y}}),oe}(o,e.De,this.We.lt(),c,u))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,o,c;try{o=Yt(r).toUint8Array()}catch(u){if(u instanceof Ga)return Qt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new yh(o,i,s)}catch(u){return Qt(u instanceof pr?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.fe===0?null:c}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){let r=this.We.getRemoteKeysForTarget(t),i=0;return r.forEach(s=>{let o=this.We.lt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,s,null),i++)}),i}Pt(e){let t=new Map;this.Ge.forEach((s,o)=>{let c=this.st(o);if(c){if(s.current&&Qa(c.target)){let u=new j(c.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,Me.newNoDocument(u,e))}s.Ne&&(t.set(o,s.Le()),s.ke())}});let r=ce();this.Je.forEach((s,o)=>{let c=!0;o.forEachWhile(u=>{let h=this.st(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(s))}),this.ze.forEach((s,o)=>o.setReadTime(e));let i=new Js(e,t,this.He,this.ze,r);return this.ze=lt(),this.je=Ta(),this.Je=Ta(),this.He=new Te(se),i}Ze(e,t){if(!this.nt(e))return;let r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new tc,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new ge(se),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new ge(se),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||x("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new tc),this.We.getRemoteKeysForTarget(e).forEach(t=>{this.Xe(e,t,null)})}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function Ta(){return new Te(j.comparator)}function bg(){return new Te(j.comparator)}var DT={asc:"ASCENDING",desc:"DESCENDING"},kT={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},OT={and:"AND",or:"OR"},Ih=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function wh(n,e){return n.useProto3Json||uo(e)?e:{value:e}}function Ei(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function oy(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function xT(n,e){return Ei(n,e.toTimestamp())}function qe(n){return K(!!n,49232),Y.fromTimestamp(function(t){let r=Jt(t);return new ve(r.seconds,r.nanos)}(n))}function of(n,e){return Eh(n,e).canonicalString()}function Eh(n,e){let t=function(i){return new fe(["projects",i.projectId,"databases",i.database])}(n).child("documents");return e===void 0?t:t.child(e)}function ay(n){let e=fe.fromString(n);return K(gy(e),10190,{key:e.toString()}),e}function Xs(n,e){return of(n.databaseId,e.path)}function Ht(n,e){let t=ay(e);if(t.get(1)!==n.databaseId.projectId)throw new L(N.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new L(N.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new j(ly(t))}function cy(n,e){return of(n.databaseId,e)}function uy(n){let e=ay(n);return e.length===4?fe.emptyPath():ly(e)}function Th(n){return new fe(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function ly(n){return K(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Ag(n,e,t){return{name:Xs(n,e),fields:t.value.mapValue.fields}}function VT(n,e,t){let r=Ht(n,e.name),i=qe(e.updateTime),s=e.createTime?qe(e.createTime):Y.min(),o=new He({mapValue:{fields:e.fields}}),c=Me.newFoundDocument(r,i,s,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function LT(n,e){return"found"in e?function(r,i){K(!!i.found,43571),i.found.name,i.found.updateTime;let s=Ht(r,i.found.name),o=qe(i.found.updateTime),c=i.found.createTime?qe(i.found.createTime):Y.min(),u=new He({mapValue:{fields:i.found.fields}});return Me.newFoundDocument(s,o,c,u)}(n,e):"missing"in e?function(r,i){K(!!i.missing,3894),K(!!i.readTime,22933);let s=Ht(r,i.missing),o=qe(i.readTime);return Me.newNoDocument(s,o)}(n,e):z(7234,{result:e})}function MT(n,e){let t;if("targetChange"in e){e.targetChange;let r=function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:z(39313,{state:h})}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(h,f){return h.useProto3Json?(K(f===void 0||typeof f=="string",58123),Oe.fromBase64String(f||"")):(K(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),Oe.fromUint8Array(f||new Uint8Array))}(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(h){let f=h.code===void 0?N.UNKNOWN:sy(h.code);return new L(f,h.message||"")}(o);t=new ec(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=Ht(n,r.document.name),s=qe(r.document.updateTime),o=r.document.createTime?qe(r.document.createTime):Y.min(),c=new He({mapValue:{fields:r.document.fields}}),u=Me.newFoundDocument(i,s,o,c),h=r.targetIds||[],f=r.removedTargetIds||[];t=new si(h,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=Ht(n,r.document),s=r.readTime?qe(r.readTime):Y.min(),o=Me.newNoDocument(i,s),c=r.removedTargetIds||[];t=new si([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=Ht(n,r.document),s=r.removedTargetIds||[];t=new si([],s,i,null)}else{if(!("filter"in e))return z(11601,{At:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,o=new _h(i,s),c=r.targetId;t=new Za(c,o)}}return t}function Zs(n,e){let t;if(e instanceof On)t={update:Ag(n,e.key,e.value)};else if(e instanceof xn)t={delete:Xs(n,e.key)};else if(e instanceof St)t={update:Ag(n,e.key,e.data),updateMask:zT(e.fieldMask)};else{if(!(e instanceof Ks))return z(16599,{Rt:e.type});t={verify:Xs(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(s,o){let c=o.transform;if(c instanceof Nn)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Dn)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof kn)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof wr)return{fieldPath:o.field.canonicalString(),increment:c.Ee};throw z(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(t.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:xT(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:z(27497)}(n,e.precondition)),t}function bh(n,e){let t=e.currentDocument?function(s){return s.updateTime!==void 0?Se.updateTime(qe(s.updateTime)):s.exists!==void 0?Se.exists(s.exists):Se.none()}(e.currentDocument):Se.none(),r=e.updateTransforms?e.updateTransforms.map(i=>function(o,c){let u=null;if("setToServerValue"in c)K(c.setToServerValue==="REQUEST_TIME",16630,{proto:c}),u=new Nn;else if("appendMissingElements"in c){let f=c.appendMissingElements.values||[];u=new Dn(f)}else if("removeAllFromArray"in c){let f=c.removeAllFromArray.values||[];u=new kn(f)}else"increment"in c?u=new wr(o,c.increment):z(16584,{proto:c});let h=Le.fromServerFormat(c.fieldPath);return new Xa(h,u)}(n,i)):[];if(e.update){e.update.name;let i=Ht(n,e.update.name),s=new He({mapValue:{fields:e.update.fields}});if(e.updateMask){let o=function(u){let h=u.fieldPaths||[];return new ut(h.map(f=>Le.fromServerFormat(f)))}(e.updateMask);return new St(i,s,o,t,r)}return new On(i,s,t,r)}if(e.delete){let i=Ht(n,e.delete);return new xn(i,t)}if(e.verify){let i=Ht(n,e.verify);return new Ks(i,t)}return z(1463,{proto:e})}function FT(n,e){return n&&n.length>0?(K(e!==void 0,14353),n.map(t=>function(i,s){let o=i.updateTime?qe(i.updateTime):qe(s);return o.isEqual(Y.min())&&(o=qe(s)),new mh(o,i.transformResults||[])}(t,e))):[]}function hy(n,e){return{documents:[cy(n,e.path)]}}function dy(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=cy(n,i);let s=function(h){if(h.length!==0)return my(pe.create(h,"and"))}(e.filters);s&&(t.structuredQuery.where=s);let o=function(h){if(h.length!==0)return h.map(f=>function(_){return{field:ei(_.field),direction:qT(_.dir)}}(f))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=wh(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(h){return{before:h.inclusive,values:h.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(h){return{before:!h.inclusive,values:h.position}}(e.endAt)),{Vt:t,parent:i}}function fy(n){let e=uy(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){K(r===1,65062);let f=t.from[0];f.allDescendants?i=f.collectionId:e=e.child(f.collectionId)}let s=[];t.where&&(s=function(m){let _=py(m);return _ instanceof pe&&nf(_)?_.getFilters():[_]}(t.where));let o=[];t.orderBy&&(o=function(m){return m.map(_=>function(k){return new vr(ti(k.field),function(O){switch(O){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(k.direction))}(_))}(t.orderBy));let c=null;t.limit&&(c=function(m){let _;return _=typeof m=="object"?m.value:m,uo(_)?null:_}(t.limit));let u=null;t.startAt&&(u=function(m){let _=!!m.before,S=m.values||[];return new Pn(S,_)}(t.startAt));let h=null;return t.endAt&&(h=function(m){let _=!m.before,S=m.values||[];return new Pn(S,_)}(t.endAt)),z_(e,i,o,s,c,"F",u,h)}function UT(n,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return z(28987,{purpose:i})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function py(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=ti(t.unaryFilter.field);return le.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=ti(t.unaryFilter.field);return le.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=ti(t.unaryFilter.field);return le.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=ti(t.unaryFilter.field);return le.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return z(61313);default:return z(60726)}}(n):n.fieldFilter!==void 0?function(t){return le.create(ti(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return z(58110);default:return z(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return pe.create(t.compositeFilter.filters.map(r=>py(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return z(1026)}}(t.compositeFilter.op))}(n):z(30097,{filter:n})}function qT(n){return DT[n]}function jT(n){return kT[n]}function BT(n){return OT[n]}function ei(n){return{fieldPath:n.canonicalString()}}function ti(n){return Le.fromServerFormat(n.fieldPath)}function my(n){return n instanceof le?function(t){if(t.op==="=="){if(ug(t.value))return{unaryFilter:{field:ei(t.field),op:"IS_NAN"}};if(cg(t.value))return{unaryFilter:{field:ei(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(ug(t.value))return{unaryFilter:{field:ei(t.field),op:"IS_NOT_NAN"}};if(cg(t.value))return{unaryFilter:{field:ei(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ei(t.field),op:jT(t.op),value:t.value}}}(n):n instanceof pe?function(t){let r=t.getFilters().map(i=>my(i));return r.length===1?r[0]:{compositeFilter:{op:BT(t.op),filters:r}}}(n):z(54877,{filter:n})}function zT(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function gy(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var Ti=class n{constructor(e,t,r,i,s=Y.min(),o=Y.min(),c=Oe.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var nc=class{constructor(e){this.gt=e}};function $T(n,e){let t;if(e.document)t=VT(n.gt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let r=j.fromSegments(e.noDocument.path),i=Tr(e.noDocument.readTime);t=Me.newNoDocument(r,i),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return z(56709);{let r=j.fromSegments(e.unknownDocument.path),i=Tr(e.unknownDocument.version);t=Me.newUnknownDocument(r,i)}}return e.readTime&&t.setReadTime(function(i){let s=new ve(i[0],i[1]);return Y.fromTimestamp(s)}(e.readTime)),t}function Sg(n,e){let t=e.key,r={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:rc(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(s,o){return{name:Xs(s,o.key),fields:o.data.value.mapValue.fields,updateTime:Ei(s,o.version.toTimestamp()),createTime:Ei(s,o.createTime.toTimestamp())}}(n.gt,e);else if(e.isNoDocument())r.noDocument={path:t.path.toArray(),readTime:Er(e.version)};else{if(!e.isUnknownDocument())return z(57904,{document:e});r.unknownDocument={path:t.path.toArray(),version:Er(e.version)}}return r}function rc(n){let e=n.toTimestamp();return[e.seconds,e.nanoseconds]}function Er(n){let e=n.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Tr(n){let e=new ve(n.seconds,n.nanoseconds);return Y.fromTimestamp(e)}function lr(n,e){let t=(e.baseMutations||[]).map(s=>bh(n.gt,s));for(let s=0;s<e.mutations.length-1;++s){let o=e.mutations[s];if(s+1<e.mutations.length&&e.mutations[s+1].transform!==void 0){let c=e.mutations[s+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(s+1,1),++s}}let r=e.mutations.map(s=>bh(n.gt,s)),i=ve.fromMillis(e.localWriteTimeMs);return new Hs(e.batchId,i,t,r)}function Ss(n){let e=Tr(n.readTime),t=n.lastLimboFreeSnapshotVersion!==void 0?Tr(n.lastLimboFreeSnapshotVersion):Y.min(),r;return r=function(s){return s.documents!==void 0}(n.query)?function(s){let o=s.documents.length;return K(o===1,1966,{count:o}),ht(fo(uy(s.documents[0])))}(n.query):function(s){return ht(fy(s))}(n.query),new Ti(r,n.targetId,"TargetPurposeListen",n.lastListenSequenceNumber,e,t,Oe.fromBase64String(n.resumeToken))}function _y(n,e){let t=Er(e.snapshotVersion),r=Er(e.lastLimboFreeSnapshotVersion),i;i=Qa(e.target)?hy(n.gt,e.target):dy(n.gt,e.target).Vt;let s=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Ir(e.target),readTime:t,resumeToken:s,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:i}}function yy(n){let e=fy({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Ya(e,e.limit,"L"):e}function Ol(n,e){return new Qs(e.largestBatchId,bh(n.gt,e.overlayMutation))}function Rg(n,e){let t=e.path.lastSegment();return[n,Je(e.path.popLast()),t]}function Pg(n,e,t,r){return{indexId:n,uid:e,sequenceNumber:t,readTime:Er(r.readTime),documentKey:Je(r.documentKey.path),largestBatchId:r.largestBatchId}}var Ah=class{getBundleMetadata(e,t){return Cg(e).get(t).next(r=>{if(r)return function(s){return{id:s.bundleId,createTime:Tr(s.createTime),version:s.version}}(r)})}saveBundleMetadata(e,t){return Cg(e).put(function(i){return{bundleId:i.id,createTime:Er(qe(i.createTime)),version:i.version}}(t))}getNamedQuery(e,t){return Ng(e).get(t).next(r=>{if(r)return function(s){return{name:s.name,query:yy(s.bundledQuery),readTime:Tr(s.readTime)}}(r)})}saveNamedQuery(e,t){return Ng(e).put(function(i){return{name:i.name,readTime:Er(qe(i.readTime)),bundledQuery:i.bundledQuery}}(t))}};function Cg(n){return Fe(n,Mc)}function Ng(n){return Fe(n,Fc)}var ic=class n{constructor(e,t){this.serializer=e,this.userId=t}static yt(e,t){let r=t.uid||"";return new n(e,r)}getOverlay(e,t){return ws(e).get(Rg(this.userId,t)).next(r=>r?Ol(this.serializer,r):null)}getOverlays(e,t){let r=Ot();return P.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,t,r){let i=[];return r.forEach((s,o)=>{let c=new Qs(t,o);i.push(this.wt(e,c))}),P.waitFor(i)}removeOverlaysForBatchId(e,t,r){let i=new Set;t.forEach(o=>i.add(Je(o.getCollectionPath())));let s=[];return i.forEach(o=>{let c=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);s.push(ws(e).Y(eh,c))}),P.waitFor(s)}getOverlaysForCollection(e,t,r){let i=Ot(),s=Je(t),o=IDBKeyRange.bound([this.userId,s,r],[this.userId,s,Number.POSITIVE_INFINITY],!0);return ws(e).j(eh,o).next(c=>{for(let u of c){let h=Ol(this.serializer,u);i.set(h.getKey(),h)}return i})}getOverlaysForCollectionGroup(e,t,r,i){let s=Ot(),o,c=IDBKeyRange.bound([this.userId,t,r],[this.userId,t,Number.POSITIVE_INFINITY],!0);return ws(e).X({index:b_,range:c},(u,h,f)=>{let m=Ol(this.serializer,h);s.size()<i||m.largestBatchId===o?(s.set(m.getKey(),m),o=m.largestBatchId):f.done()}).next(()=>s)}wt(e,t){return ws(e).put(function(i,s,o){let[c,u,h]=Rg(s,o.mutation.key);return{userId:s,collectionPath:u,documentId:h,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:Zs(i.gt,o.mutation)}}(this.serializer,this.userId,t))}};function ws(n){return Fe(n,Uc)}var Sh=class{St(e){return Fe(e,Yd)}getSessionToken(e){return this.St(e).get("sessionToken").next(t=>{let r=t==null?void 0:t.value;return r?Oe.fromUint8Array(r):Oe.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.St(e).put({name:"sessionToken",value:t.toUint8Array()})}};var Kt=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(be(e.integerValue));else if("doubleValue"in e){let r=be(e.doubleValue);isNaN(r)?this.Ct(t,13):(this.Ct(t,15),Fs(r)?t.Ft(0):t.Ft(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ct(t,20),typeof r=="string"&&(r=Jt(r)),t.Mt(`${r.seconds||""}`),t.Ft(r.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(Yt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ct(t,45),t.Ft(r.latitude||0),t.Ft(r.longitude||0)}else"mapValue"in e?V_(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):jc(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):z(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let r=e.fields||{};this.Ct(t,55);for(let i of Object.keys(r))this.xt(i,t),this.Dt(r[i],t)}Lt(e,t){var r,i;let s=e.fields||{};this.Ct(t,53);let o=_i,c=((i=(r=s[o].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(be(c)),this.xt(o,t),this.Dt(s[o],t)}qt(e,t){let r=e.values||[];this.Ct(t,50);for(let i of r)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),j.fromName(e).path.forEach(r=>{this.Ct(t,60),this.$t(r,t)})}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};Kt.Ut=new Kt;var Hr=255;function GT(n){if(n===0)return 8;let e=0;return n>>4||(e+=4,n<<=4),n>>6||(e+=2,n<<=2),n>>7||(e+=1),e}function Dg(n){let e=64-function(r){let i=0;for(let s=0;s<8;++s){let o=GT(255&r[s]);if(i+=o,o!==8)break}return i}(n);return Math.ceil(e/8)}var Rh=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Kt(e){let t=e[Symbol.iterator](),r=t.next();for(;!r.done;)this.Wt(r.value),r=t.next();this.Gt()}zt(e){let t=e[Symbol.iterator](),r=t.next();for(;!r.done;)this.jt(r.value),r=t.next();this.Jt()}Ht(e){for(let t of e){let r=t.charCodeAt(0);if(r<128)this.Wt(r);else if(r<2048)this.Wt(960|r>>>6),this.Wt(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Wt(480|r>>>12),this.Wt(128|63&r>>>6),this.Wt(128|63&r);else{let i=t.codePointAt(0);this.Wt(240|i>>>18),this.Wt(128|63&i>>>12),this.Wt(128|63&i>>>6),this.Wt(128|63&i)}}this.Gt()}Yt(e){for(let t of e){let r=t.charCodeAt(0);if(r<128)this.jt(r);else if(r<2048)this.jt(960|r>>>6),this.jt(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.jt(480|r>>>12),this.jt(128|63&r>>>6),this.jt(128|63&r);else{let i=t.codePointAt(0);this.jt(240|i>>>18),this.jt(128|63&i>>>12),this.jt(128|63&i>>>6),this.jt(128|63&i)}}this.Jt()}Zt(e){let t=this.Xt(e),r=Dg(t);this.en(1+r),this.buffer[this.position++]=255&r;for(let i=t.length-r;i<t.length;++i)this.buffer[this.position++]=255&t[i]}tn(e){let t=this.Xt(e),r=Dg(t);this.en(1+r),this.buffer[this.position++]=~(255&r);for(let i=t.length-r;i<t.length;++i)this.buffer[this.position++]=~(255&t[i])}nn(){this.rn(Hr),this.rn(255)}sn(){this._n(Hr),this._n(255)}reset(){this.position=0}seed(e){this.en(e.length),this.buffer.set(e,this.position),this.position+=e.length}an(){return this.buffer.slice(0,this.position)}Xt(e){let t=function(s){let o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,s,!1),new Uint8Array(o.buffer)}(e),r=!!(128&t[0]);t[0]^=r?255:128;for(let i=1;i<t.length;++i)t[i]^=r?255:0;return t}Wt(e){let t=255&e;t===0?(this.rn(0),this.rn(255)):t===Hr?(this.rn(Hr),this.rn(0)):this.rn(t)}jt(e){let t=255&e;t===0?(this._n(0),this._n(255)):t===Hr?(this._n(Hr),this._n(0)):this._n(e)}Gt(){this.rn(0),this.rn(1)}Jt(){this._n(0),this._n(1)}rn(e){this.en(1),this.buffer[this.position++]=e}_n(e){this.en(1),this.buffer[this.position++]=~e}en(e){let t=e+this.position;if(t<=this.buffer.length)return;let r=2*this.buffer.length;r<t&&(r=t);let i=new Uint8Array(r);i.set(this.buffer),this.buffer=i}},Ph=class{constructor(e){this.un=e}Nt(e){this.un.Kt(e)}Mt(e){this.un.Ht(e)}Ft(e){this.un.Zt(e)}vt(){this.un.nn()}},Ch=class{constructor(e){this.un=e}Nt(e){this.un.zt(e)}Mt(e){this.un.Yt(e)}Ft(e){this.un.tn(e)}vt(){this.un.sn()}},hr=class{constructor(){this.un=new Rh,this.cn=new Ph(this.un),this.ln=new Ch(this.un)}seed(e){this.un.seed(e)}hn(e){return e===0?this.cn:this.ln}an(){return this.un.an()}reset(){this.un.reset()}};var dr=class n{constructor(e,t,r,i){this.Pn=e,this.Tn=t,this.In=r,this.dn=i}En(){let e=this.dn.length,t=e===0||this.dn[e-1]===255?e+1:e,r=new Uint8Array(t);return r.set(this.dn,0),t!==e?r.set([0],this.dn.length):++r[r.length-1],new n(this.Pn,this.Tn,this.In,r)}An(e,t,r){return{indexId:this.Pn,uid:e,arrayValue:xa(this.In),directionalValue:xa(this.dn),orderedDocumentKey:xa(t),documentKey:r.path.toArray()}}Rn(e,t,r){let i=this.An(e,t,r);return[i.indexId,i.uid,i.arrayValue,i.directionalValue,i.orderedDocumentKey,i.documentKey]}};function mn(n,e){let t=n.Pn-e.Pn;return t!==0?t:(t=kg(n.In,e.In),t!==0?t:(t=kg(n.dn,e.dn),t!==0?t:j.comparator(n.Tn,e.Tn)))}function kg(n,e){for(let t=0;t<n.length&&t<e.length;++t){let r=n[t]-e[t];if(r!==0)return r}return n.length-e.length}function xa(n){return Nu()?function(t){let r="";for(let i=0;i<t.length;i++)r+=String.fromCharCode(t[i]);return r}(n):n}function Og(n){return typeof n!="string"?n:function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}(n)}var sc=class{constructor(e){this.Vn=new ge((t,r)=>Le.comparator(t.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.mn=e.orderBy,this.fn=[];for(let t of e.filters){let r=t;r.isInequality()?this.Vn=this.Vn.add(r):this.fn.push(r)}}get gn(){return this.Vn.size>1}pn(e){if(K(e.collectionGroup===this.collectionId,49279),this.gn)return!1;let t=Kl(e);if(t!==void 0&&!this.yn(t))return!1;let r=ar(e),i=new Set,s=0,o=0;for(;s<r.length&&this.yn(r[s]);++s)i=i.add(r[s].fieldPath.canonicalString());if(s===r.length)return!0;if(this.Vn.size>0){let c=this.Vn.getIterator().getNext();if(!i.has(c.field.canonicalString())){let u=r[s];if(!this.wn(c,u)||!this.Sn(this.mn[o++],u))return!1}++s}for(;s<r.length;++s){let c=r[s];if(o>=this.mn.length||!this.Sn(this.mn[o++],c))return!1}return!0}bn(){if(this.gn)return null;let e=new ge(Le.comparator),t=[];for(let r of this.fn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")t.push(new ii(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),t.push(new ii(r.field,0))}for(let r of this.mn)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),t.push(new ii(r.field,r.dir==="asc"?0:1)));return new li(li.UNKNOWN_ID,this.collectionId,t,Ms.empty())}yn(e){for(let t of this.fn)if(this.wn(t,e))return!0;return!1}wn(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let r=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===r}Sn(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};function vy(n){var e,t;if(K(n instanceof le||n instanceof pe,20012),n instanceof le){if(n instanceof Ha){let i=((t=(e=n.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map(s=>le.create(n.field,"==",s)))||[];return pe.create(i,"or")}return n}let r=n.filters.map(i=>vy(i));return pe.create(r,n.op)}function WT(n){if(n.getFilters().length===0)return[];let e=kh(vy(n));return K(Iy(e),7391),Nh(e)||Dh(e)?[e]:e.getFilters()}function Nh(n){return n instanceof le}function Dh(n){return n instanceof pe&&nf(n)}function Iy(n){return Nh(n)||Dh(n)||function(t){if(t instanceof pe&&ih(t)){for(let r of t.getFilters())if(!Nh(r)&&!Dh(r))return!1;return!0}return!1}(n)}function kh(n){if(K(n instanceof le||n instanceof pe,34018),n instanceof le)return n;if(n.filters.length===1)return kh(n.filters[0]);let e=n.filters.map(r=>kh(r)),t=pe.create(e,n.op);return t=oc(t),Iy(t)?t:(K(t instanceof pe,64498),K(vi(t),40251),K(t.filters.length>1,57927),t.filters.reduce((r,i)=>af(r,i)))}function af(n,e){let t;return K(n instanceof le||n instanceof pe,38388),K(e instanceof le||e instanceof pe,25473),t=n instanceof le?e instanceof le?function(i,s){return pe.create([i,s],"and")}(n,e):xg(n,e):e instanceof le?xg(e,n):function(i,s){if(K(i.filters.length>0&&s.filters.length>0,48005),vi(i)&&vi(s))return q_(i,s.getFilters());let o=ih(i)?i:s,c=ih(i)?s:i,u=o.filters.map(h=>af(h,c));return pe.create(u,"or")}(n,e),oc(t)}function xg(n,e){if(vi(e))return q_(e,n.getFilters());{let t=e.filters.map(r=>af(n,r));return pe.create(t,"or")}}function oc(n){if(K(n instanceof le||n instanceof pe,11850),n instanceof le)return n;let e=n.getFilters();if(e.length===1)return oc(e[0]);if(F_(n))return n;let t=e.map(i=>oc(i)),r=[];return t.forEach(i=>{i instanceof le?r.push(i):i instanceof pe&&(i.op===n.op?r.push(...i.filters):r.push(i))}),r.length===1?r[0]:pe.create(r,n.op)}var Oh=class{constructor(){this.Dn=new eo}addToCollectionParentIndex(e,t){return this.Dn.add(t),P.resolve()}getCollectionParents(e,t){return P.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return P.resolve()}deleteFieldIndex(e,t){return P.resolve()}deleteAllFieldIndexes(e){return P.resolve()}createTargetIndexes(e,t){return P.resolve()}getDocumentsMatchingTarget(e,t){return P.resolve(null)}getIndexType(e,t){return P.resolve(0)}getFieldIndexes(e,t){return P.resolve([])}getNextCollectionGroupToUpdate(e){return P.resolve(null)}getMinOffset(e,t){return P.resolve(gt.min())}getMinOffsetFromCollectionGroup(e,t){return P.resolve(gt.min())}updateCollectionGroup(e,t,r){return P.resolve()}updateIndexEntries(e,t){return P.resolve()}},eo=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new ge(fe.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new ge(fe.comparator)).toArray()}};var Vg="IndexedDbIndexManager",ba=new Uint8Array(0),xh=class{constructor(e,t){this.databaseId=t,this.vn=new eo,this.Cn=new At(r=>Ir(r),(r,i)=>ho(r,i)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.vn.has(t)){let r=t.lastSegment(),i=t.popLast();e.addOnCommittedListener(()=>{this.vn.add(t)});let s={collectionId:r,parent:Je(i)};return Lg(e).put(s)}return P.resolve()}getCollectionParents(e,t){let r=[],i=IDBKeyRange.bound([t,""],[h_(t),""],!1,!0);return Lg(e).j(i).next(s=>{for(let o of s){if(o.collectionId!==t)break;r.push(kt(o.parent))}return r})}addFieldIndex(e,t){let r=Es(e),i=function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map(u=>[u.fieldPath.canonicalString(),u.kind])}}(t);delete i.indexId;let s=r.add(i);if(t.indexState){let o=Jr(e);return s.next(c=>{o.put(Pg(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return s.next()}deleteFieldIndex(e,t){let r=Es(e),i=Jr(e),s=Qr(e);return r.delete(t.indexId).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=Es(e),r=Qr(e),i=Jr(e);return t.Y().next(()=>r.Y()).next(()=>i.Y())}createTargetIndexes(e,t){return P.forEach(this.Fn(t),r=>this.getIndexType(e,r).next(i=>{if(i===0||i===1){let s=new sc(r).bn();if(s!=null)return this.addFieldIndex(e,s)}}))}getDocumentsMatchingTarget(e,t){let r=Qr(e),i=!0,s=new Map;return P.forEach(this.Fn(t),o=>this.Mn(e,o).next(c=>{i&&(i=!!c),s.set(o,c)})).next(()=>{if(i){let o=ce(),c=[];return P.forEach(s,(u,h)=>{x(Vg,`Using index ${function(B){return`id=${B.indexId}|cg=${B.collectionGroup}|f=${B.fields.map(ee=>`${ee.fieldPath}:${ee.kind}`).join(",")}`}(u)} to execute ${Ir(t)}`);let f=function(B,ee){let oe=Kl(ee);if(oe===void 0)return null;for(let re of Ja(B,oe.fieldPath))switch(re.op){case"array-contains-any":return re.value.arrayValue.values||[];case"array-contains":return[re.value]}return null}(h,u),m=function(B,ee){let oe=new Map;for(let re of ar(ee))for(let w of Ja(B,re.fieldPath))switch(w.op){case"==":case"in":oe.set(re.fieldPath.canonicalString(),w.value);break;case"not-in":case"!=":return oe.set(re.fieldPath.canonicalString(),w.value),Array.from(oe.values())}return null}(h,u),_=function(B,ee){let oe=[],re=!0;for(let w of ar(ee)){let y=w.kind===0?pg(B,w.fieldPath,B.startAt):mg(B,w.fieldPath,B.startAt);oe.push(y.value),re&&(re=y.inclusive)}return new Pn(oe,re)}(h,u),S=function(B,ee){let oe=[],re=!0;for(let w of ar(ee)){let y=w.kind===0?mg(B,w.fieldPath,B.endAt):pg(B,w.fieldPath,B.endAt);oe.push(y.value),re&&(re=y.inclusive)}return new Pn(oe,re)}(h,u),k=this.xn(u,h,_),V=this.xn(u,h,S),O=this.On(u,h,m),G=this.Nn(u.indexId,f,k,_.inclusive,V,S.inclusive,O);return P.forEach(G,$=>r.H($,t.limit).next(B=>{B.forEach(ee=>{let oe=j.fromSegments(ee.documentKey);o.has(oe)||(o=o.add(oe),c.push(oe))})}))}).next(()=>c)}return P.resolve(null)})}Fn(e){let t=this.Cn.get(e);return t||(e.filters.length===0?t=[e]:t=WT(pe.create(e.filters,"and")).map(r=>fh(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.Cn.set(e,t),t)}Nn(e,t,r,i,s,o,c){let u=(t!=null?t.length:1)*Math.max(r.length,s.length),h=u/(t!=null?t.length:1),f=[];for(let m=0;m<u;++m){let _=t?this.Bn(t[m/h]):ba,S=this.Ln(e,_,r[m%h],i),k=this.kn(e,_,s[m%h],o),V=c.map(O=>this.Ln(e,_,O,!0));f.push(...this.createRange(S,k,V))}return f}Ln(e,t,r,i){let s=new dr(e,j.empty(),t,r);return i?s:s.En()}kn(e,t,r,i){let s=new dr(e,j.empty(),t,r);return i?s.En():s}Mn(e,t){let r=new sc(t),i=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,i).next(s=>{let o=null;for(let c of s)r.pn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o})}getIndexType(e,t){let r=2,i=this.Fn(t);return P.forEach(i,s=>this.Mn(e,s).next(o=>{o?r!==0&&o.fields.length<function(u){let h=new ge(Le.comparator),f=!1;for(let m of u.filters)for(let _ of m.getFlattenedFilters())_.field.isKeyField()||(_.op==="array-contains"||_.op==="array-contains-any"?f=!0:h=h.add(_.field));for(let m of u.orderBy)m.field.isKeyField()||(h=h.add(m.field));return h.size+(f?1:0)}(s)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(t)&&i.length>1&&r===2?1:r)}qn(e,t){let r=new hr;for(let i of ar(e)){let s=t.data.field(i.fieldPath);if(s==null)return null;let o=r.hn(i.kind);Kt.Ut.bt(s,o)}return r.an()}Bn(e){let t=new hr;return Kt.Ut.bt(e,t.hn(0)),t.an()}Qn(e,t){let r=new hr;return Kt.Ut.bt(Gs(this.databaseId,t),r.hn(function(s){let o=ar(s);return o.length===0?0:o[o.length-1].kind}(e))),r.an()}On(e,t,r){if(r===null)return[];let i=[];i.push(new hr);let s=0;for(let o of ar(e)){let c=r[s++];for(let u of i)if(this.$n(t,o.fieldPath)&&Ws(c))i=this.Un(i,o,c);else{let h=u.hn(o.kind);Kt.Ut.bt(c,h)}}return this.Kn(i)}xn(e,t,r){return this.On(e,t,r.position)}Kn(e){let t=[];for(let r=0;r<e.length;++r)t[r]=e[r].an();return t}Un(e,t,r){let i=[...e],s=[];for(let o of r.arrayValue.values||[])for(let c of i){let u=new hr;u.seed(c.an()),Kt.Ut.bt(o,u.hn(t.kind)),s.push(u)}return s}$n(e,t){return!!e.filters.find(r=>r instanceof le&&r.field.isEqual(t)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,t){let r=Es(e),i=Jr(e);return(t?r.j(Zl,IDBKeyRange.bound(t,t)):r.j()).next(s=>{let o=[];return P.forEach(s,c=>i.get([c.indexId,this.uid]).next(u=>{o.push(function(f,m){let _=m?new Ms(m.sequenceNumber,new gt(Tr(m.readTime),new j(kt(m.documentKey)),m.largestBatchId)):Ms.empty(),S=f.fields.map(([k,V])=>new ii(Le.fromServerFormat(k),V));return new li(f.indexId,f.collectionGroup,S,_)}(c,u))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((r,i)=>{let s=r.indexState.sequenceNumber-i.indexState.sequenceNumber;return s!==0?s:se(r.collectionGroup,i.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,r){let i=Es(e),s=Jr(e);return this.Wn(e).next(o=>i.j(Zl,IDBKeyRange.bound(t,t)).next(c=>P.forEach(c,u=>s.put(Pg(u.indexId,this.uid,o,r)))))}updateIndexEntries(e,t){let r=new Map;return P.forEach(t,(i,s)=>{let o=r.get(i.collectionGroup);return(o?P.resolve(o):this.getFieldIndexes(e,i.collectionGroup)).next(c=>(r.set(i.collectionGroup,c),P.forEach(c,u=>this.Gn(e,i,u).next(h=>{let f=this.zn(s,u);return h.isEqual(f)?P.resolve():this.jn(e,s,u,h,f)}))))})}Jn(e,t,r,i){return Qr(e).put(i.An(this.uid,this.Qn(r,t.key),t.key))}Hn(e,t,r,i){return Qr(e).delete(i.Rn(this.uid,this.Qn(r,t.key),t.key))}Gn(e,t,r){let i=Qr(e),s=new ge(mn);return i.X({index:T_,range:IDBKeyRange.only([r.indexId,this.uid,xa(this.Qn(r,t))])},(o,c)=>{s=s.add(new dr(r.indexId,t,Og(c.arrayValue),Og(c.directionalValue)))}).next(()=>s)}zn(e,t){let r=new ge(mn),i=this.qn(t,e);if(i==null)return r;let s=Kl(t);if(s!=null){let o=e.data.field(s.fieldPath);if(Ws(o))for(let c of o.arrayValue.values||[])r=r.add(new dr(t.indexId,e.key,this.Bn(c),i))}else r=r.add(new dr(t.indexId,e.key,ba,i));return r}jn(e,t,r,i,s){x(Vg,"Updating index entries for document '%s'",t.key);let o=[];return function(u,h,f,m,_){let S=u.getIterator(),k=h.getIterator(),V=Kr(S),O=Kr(k);for(;V||O;){let G=!1,$=!1;if(V&&O){let B=f(V,O);B<0?$=!0:B>0&&(G=!0)}else V!=null?$=!0:G=!0;G?(m(O),O=Kr(k)):$?(_(V),V=Kr(S)):(V=Kr(S),O=Kr(k))}}(i,s,mn,c=>{o.push(this.Jn(e,t,r,c))},c=>{o.push(this.Hn(e,t,r,c))}),P.waitFor(o)}Wn(e){let t=1;return Jr(e).X({index:E_,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,i,s)=>{s.done(),t=i.sequenceNumber+1}).next(()=>t)}createRange(e,t,r){r=r.sort((o,c)=>mn(o,c)).filter((o,c,u)=>!c||mn(o,u[c-1])!==0);let i=[];i.push(e);for(let o of r){let c=mn(o,e),u=mn(o,t);if(c===0)i[0]=e.En();else if(c>0&&u<0)i.push(o),i.push(o.En());else if(u>0)break}i.push(t);let s=[];for(let o=0;o<i.length;o+=2){if(this.Yn(i[o],i[o+1]))return[];let c=i[o].Rn(this.uid,ba,j.empty()),u=i[o+1].Rn(this.uid,ba,j.empty());s.push(IDBKeyRange.bound(c,u))}return s}Yn(e,t){return mn(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Mg)}getMinOffset(e,t){return P.mapArray(this.Fn(t),r=>this.Mn(e,r).next(i=>i||z(44426))).next(Mg)}};function Lg(n){return Fe(n,js)}function Qr(n){return Fe(n,Cs)}function Es(n){return Fe(n,Jd)}function Jr(n){return Fe(n,Ps)}function Mg(n){K(n.length!==0,28825);let e=n[0].indexState.offset,t=e.largestBatchId;for(let r=1;r<n.length;r++){let i=n[r].indexState.offset;Kd(i,e)<0&&(e=i),t<i.largestBatchId&&(t=i.largestBatchId)}return new gt(e.readTime,e.documentKey,t)}var Fg={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},wy=41943040,nt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};function Ey(n,e,t){let r=n.store(Tt),i=n.store(di),s=[],o=IDBKeyRange.only(t.batchId),c=0,u=r.X({range:o},(f,m,_)=>(c++,_.delete()));s.push(u.next(()=>{K(c===1,47070,{batchId:t.batchId})}));let h=[];for(let f of t.mutations){let m=v_(e,f.key.path,t.batchId);s.push(i.delete(m)),h.push(f.key)}return P.waitFor(s).next(()=>h)}function ac(n){if(!n)return 0;let e;if(n.document)e=n.document;else if(n.unknownDocument)e=n.unknownDocument;else{if(!n.noDocument)throw z(14731);e=n.noDocument}return JSON.stringify(e).length}nt.DEFAULT_COLLECTION_PERCENTILE=10,nt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,nt.DEFAULT=new nt(wy,nt.DEFAULT_COLLECTION_PERCENTILE,nt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),nt.DISABLED=new nt(-1,0,0);var cc=class n{constructor(e,t,r,i){this.userId=e,this.serializer=t,this.indexManager=r,this.referenceDelegate=i,this.Zn={}}static yt(e,t,r,i){K(e.uid!=="",64387);let s=e.isAuthenticated()?e.uid:"";return new n(s,t,r,i)}checkEmpty(e){let t=!0,r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return gn(e).X({index:fr,range:r},(i,s,o)=>{t=!1,o.done()}).next(()=>t)}addMutationBatch(e,t,r,i){let s=ni(e),o=gn(e);return o.add({}).next(c=>{K(typeof c=="number",49019);let u=new Hs(c,t,r,i),h=function(S,k,V){let O=V.baseMutations.map($=>Zs(S.gt,$)),G=V.mutations.map($=>Zs(S.gt,$));return{userId:k,batchId:V.batchId,localWriteTimeMs:V.localWriteTime.toMillis(),baseMutations:O,mutations:G}}(this.serializer,this.userId,u),f=[],m=new ge((_,S)=>se(_.canonicalString(),S.canonicalString()));for(let _ of i){let S=v_(this.userId,_.key.path,c);m=m.add(_.key.path.popLast()),f.push(o.put(h)),f.push(s.put(S,$E))}return m.forEach(_=>{f.push(this.indexManager.addToCollectionParentIndex(e,_))}),e.addOnCommittedListener(()=>{this.Zn[c]=u.keys()}),P.waitFor(f).next(()=>u)})}lookupMutationBatch(e,t){return gn(e).get(t).next(r=>r?(K(r.userId===this.userId,48,"Unexpected user for mutation batch",{userId:r.userId,batchId:t}),lr(this.serializer,r)):null)}Xn(e,t){return this.Zn[t]?P.resolve(this.Zn[t]):this.lookupMutationBatch(e,t).next(r=>{if(r){let i=r.keys();return this.Zn[t]=i,i}return null})}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=IDBKeyRange.lowerBound([this.userId,r]),s=null;return gn(e).X({index:fr,range:i},(o,c,u)=>{c.userId===this.userId&&(K(c.batchId>=r,47524,{er:r}),s=lr(this.serializer,c)),u.done()}).next(()=>s)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]),r=gr;return gn(e).X({index:fr,range:t,reverse:!0},(i,s,o)=>{r=s.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,gr],[this.userId,Number.POSITIVE_INFINITY]);return gn(e).j(fr,t).next(r=>r.map(i=>lr(this.serializer,i)))}getAllMutationBatchesAffectingDocumentKey(e,t){let r=Pa(this.userId,t.path),i=IDBKeyRange.lowerBound(r),s=[];return ni(e).X({range:i},(o,c,u)=>{let[h,f,m]=o,_=kt(f);if(h===this.userId&&t.path.isEqual(_))return gn(e).get(m).next(S=>{if(!S)throw z(61480,{tr:o,batchId:m});K(S.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:S.userId,batchId:m}),s.push(lr(this.serializer,S))});u.done()}).next(()=>s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new ge(se),i=[];return t.forEach(s=>{let o=Pa(this.userId,s.path),c=IDBKeyRange.lowerBound(o),u=ni(e).X({range:c},(h,f,m)=>{let[_,S,k]=h,V=kt(S);_===this.userId&&s.path.isEqual(V)?r=r.add(k):m.done()});i.push(u)}),P.waitFor(i).next(()=>this.nr(e,r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=Pa(this.userId,r),o=IDBKeyRange.lowerBound(s),c=new ge(se);return ni(e).X({range:o},(u,h,f)=>{let[m,_,S]=u,k=kt(_);m===this.userId&&r.isPrefixOf(k)?k.length===i&&(c=c.add(S)):f.done()}).next(()=>this.nr(e,c))}nr(e,t){let r=[],i=[];return t.forEach(s=>{i.push(gn(e).get(s).next(o=>{if(o===null)throw z(35274,{batchId:s});K(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:s}),r.push(lr(this.serializer,o))}))}),P.waitFor(i).next(()=>r)}removeMutationBatch(e,t){return Ey(e.ce,this.userId,t).next(r=>(e.addOnCommittedListener(()=>{this.rr(t.batchId)}),P.forEach(r,i=>this.referenceDelegate.markPotentiallyOrphaned(e,i))))}rr(e){delete this.Zn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return P.resolve();let r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),i=[];return ni(e).X({range:r},(s,o,c)=>{if(s[0]===this.userId){let u=kt(s[1]);i.push(u)}else c.done()}).next(()=>{K(i.length===0,56720,{ir:i.map(s=>s.canonicalString())})})})}containsKey(e,t){return Ty(e,this.userId,t)}sr(e){return by(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:gr,lastStreamToken:""})}};function Ty(n,e,t){let r=Pa(e,t.path),i=r[1],s=IDBKeyRange.lowerBound(r),o=!1;return ni(n).X({range:s,Z:!0},(c,u,h)=>{let[f,m,_]=c;f===e&&m===i&&(o=!0),h.done()}).next(()=>o)}function gn(n){return Fe(n,Tt)}function ni(n){return Fe(n,di)}function by(n){return Fe(n,Us)}var bi=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var Vh=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.cr(e).next(t=>{let r=new bi(t.highestTargetId);return t.highestTargetId=r.next(),this.lr(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.cr(e).next(t=>Y.fromTimestamp(new ve(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.cr(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,r){return this.cr(e).next(i=>(i.highestListenSequenceNumber=t,r&&(i.lastRemoteSnapshotVersion=r.toTimestamp()),t>i.highestListenSequenceNumber&&(i.highestListenSequenceNumber=t),this.lr(e,i)))}addTargetData(e,t){return this.hr(e,t).next(()=>this.cr(e).next(r=>(r.targetCount+=1,this.Pr(t,r),this.lr(e,r))))}updateTargetData(e,t){return this.hr(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>Yr(e).delete(t.targetId)).next(()=>this.cr(e)).next(r=>(K(r.targetCount>0,8065),r.targetCount-=1,this.lr(e,r)))}removeTargets(e,t,r){let i=0,s=[];return Yr(e).X((o,c)=>{let u=Ss(c);u.sequenceNumber<=t&&r.get(u.targetId)===null&&(i++,s.push(this.removeTargetData(e,u)))}).next(()=>P.waitFor(s)).next(()=>i)}forEachTarget(e,t){return Yr(e).X((r,i)=>{let s=Ss(i);t(s)})}cr(e){return Ug(e).get(za).next(t=>(K(t!==null,2888),t))}lr(e,t){return Ug(e).put(za,t)}hr(e,t){return Yr(e).put(_y(this.serializer,t))}Pr(e,t){let r=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,r=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.cr(e).next(t=>t.targetCount)}getTargetData(e,t){let r=Ir(t),i=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]),s=null;return Yr(e).X({range:i,index:w_},(o,c,u)=>{let h=Ss(c);ho(t,h.target)&&(s=h,u.done())}).next(()=>s)}addMatchingKeys(e,t,r){let i=[],s=yn(e);return t.forEach(o=>{let c=Je(o.path);i.push(s.put({targetId:r,path:c})),i.push(this.referenceDelegate.addReference(e,r,o))}),P.waitFor(i)}removeMatchingKeys(e,t,r){let i=yn(e);return P.forEach(t,s=>{let o=Je(s.path);return P.waitFor([i.delete([r,o]),this.referenceDelegate.removeReference(e,r,s)])})}removeMatchingKeysForTargetId(e,t){let r=yn(e),i=IDBKeyRange.bound([t],[t+1],!1,!0);return r.delete(i)}getMatchingKeysForTargetId(e,t){let r=IDBKeyRange.bound([t],[t+1],!1,!0),i=yn(e),s=ce();return i.X({range:r,Z:!0},(o,c,u)=>{let h=kt(o[1]),f=new j(h);s=s.add(f)}).next(()=>s)}containsKey(e,t){let r=Je(t.path),i=IDBKeyRange.bound([r],[h_(r)],!1,!0),s=0;return yn(e).X({index:Qd,Z:!0,range:i},([o,c],u,h)=>{o!==0&&(s++,h.done())}).next(()=>s>0)}Et(e,t){return Yr(e).get(t).next(r=>r?Ss(r):null)}};function Yr(n){return Fe(n,fi)}function Ug(n){return Fe(n,_r)}function yn(n){return Fe(n,pi)}var qg="LruGarbageCollector",Ay=1048576;function jg([n,e],[t,r]){let i=se(n,t);return i===0?se(e,r):i}var Lh=class{constructor(e){this.Tr=e,this.buffer=new ge(jg),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();jg(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},uc=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){x(qg,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){qn(t)?x(qg,"Ignoring IndexedDB error during garbage collection: ",t):await Un(t)}await this.Rr(3e5)})}},Mh=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next(r=>Math.floor(t/100*r))}nthSequenceNumber(e,t){if(t===0)return P.resolve(Qe.ue);let r=new Lh(t);return this.Vr.forEachTarget(e,i=>r.Er(i.sequenceNumber)).next(()=>this.Vr.gr(e,i=>r.Er(i))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(x("LruGarbageCollector","Garbage collection skipped; disabled"),P.resolve(Fg)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(x("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Fg):this.pr(e,t))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,o,c,u,h,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(m=>(m>this.params.maximumSequenceNumbersToCollect?(x("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,o=Date.now(),this.nthSequenceNumber(e,i))).next(m=>(r=m,c=Date.now(),this.removeTargets(e,r,t))).next(m=>(s=m,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(m=>(h=Date.now(),Xr()<=ue.DEBUG&&x("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${i} in `+(c-o)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${m} documents in `+(h-u)+`ms
Total Duration: ${h-f}ms`),P.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:m})))}};function Sy(n,e){return new Mh(n,e)}var Fh=class{constructor(e,t){this.db=e,this.garbageCollector=Sy(this,t)}mr(e){let t=this.yr(e);return this.db.getTargetCache().getTargetCount(e).next(r=>t.next(i=>r+i))}yr(e){let t=0;return this.gr(e,r=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}gr(e,t){return this.wr(e,(r,i)=>t(i))}addReference(e,t,r){return Aa(e,r)}removeReference(e,t,r){return Aa(e,r)}removeTargets(e,t,r){return this.db.getTargetCache().removeTargets(e,t,r)}markPotentiallyOrphaned(e,t){return Aa(e,t)}Sr(e,t){return function(i,s){let o=!1;return by(i).ee(c=>Ty(i,c,s).next(u=>(u&&(o=!0),P.resolve(!u)))).next(()=>o)}(e,t)}removeOrphanedDocuments(e,t){let r=this.db.getRemoteDocumentCache().newChangeBuffer(),i=[],s=0;return this.wr(e,(o,c)=>{if(c<=t){let u=this.Sr(e,o).next(h=>{if(!h)return s++,r.getEntry(e,o).next(()=>(r.removeEntry(o,Y.min()),yn(e).delete(function(m){return[0,Je(m.path)]}(o))))});i.push(u)}}).next(()=>P.waitFor(i)).next(()=>r.apply(e)).next(()=>s)}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,t){return Aa(e,t)}wr(e,t){let r=yn(e),i,s=Qe.ue;return r.X({index:Qd},([o,c],{path:u,sequenceNumber:h})=>{o===0?(s!==Qe.ue&&t(new j(kt(i)),s),s=h,i=u):s=Qe.ue}).next(()=>{s!==Qe.ue&&t(new j(kt(i)),s)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function Aa(n,e){return yn(n).put(function(r,i){return{targetId:0,path:Je(r.path),sequenceNumber:i}}(e,n.currentSequenceNumber))}var lc=class{constructor(){this.changes=new At(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Me.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?P.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var Uh=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,r){return or(e).put(r)}removeEntry(e,t,r){return or(e).delete(function(s,o){let c=s.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],rc(o),c[c.length-1]]}(t,r))}updateMetadata(e,t){return this.getMetadata(e).next(r=>(r.byteSize+=t,this.br(e,r)))}getEntry(e,t){let r=Me.newInvalidDocument(t);return or(e).X({index:Ca,range:IDBKeyRange.only(Ts(t))},(i,s)=>{r=this.Dr(t,s)}).next(()=>r)}vr(e,t){let r={size:0,document:Me.newInvalidDocument(t)};return or(e).X({index:Ca,range:IDBKeyRange.only(Ts(t))},(i,s)=>{r={document:this.Dr(t,s),size:ac(s)}}).next(()=>r)}getEntries(e,t){let r=lt();return this.Cr(e,t,(i,s)=>{let o=this.Dr(i,s);r=r.insert(i,o)}).next(()=>r)}Fr(e,t){let r=lt(),i=new Te(j.comparator);return this.Cr(e,t,(s,o)=>{let c=this.Dr(s,o);r=r.insert(s,c),i=i.insert(s,ac(o))}).next(()=>({documents:r,Mr:i}))}Cr(e,t,r){if(t.isEmpty())return P.resolve();let i=new ge($g);t.forEach(u=>i=i.add(u));let s=IDBKeyRange.bound(Ts(i.first()),Ts(i.last())),o=i.getIterator(),c=o.getNext();return or(e).X({index:Ca,range:s},(u,h,f)=>{let m=j.fromSegments([...h.prefixPath,h.collectionGroup,h.documentId]);for(;c&&$g(c,m)<0;)r(c,null),c=o.getNext();c&&c.isEqual(m)&&(r(c,h),c=o.hasNext()?o.getNext():null),c?f.G(Ts(c)):f.done()}).next(()=>{for(;c;)r(c,null),c=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,t,r,i,s){let o=t.path,c=[o.popLast().toArray(),o.lastSegment(),rc(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],u=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return or(e).j(IDBKeyRange.bound(c,u,!0)).next(h=>{s==null||s.incrementDocumentReadCount(h.length);let f=lt();for(let m of h){let _=this.Dr(j.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);_.isFoundDocument()&&(po(t,_)||i.has(_.key))&&(f=f.insert(_.key,_))}return f})}getAllFromCollectionGroup(e,t,r,i){let s=lt(),o=zg(t,r),c=zg(t,gt.max());return or(e).X({index:I_,range:IDBKeyRange.bound(o,c,!0)},(u,h,f)=>{let m=this.Dr(j.fromSegments(h.prefixPath.concat(h.collectionGroup,h.documentId)),h);s=s.insert(m.key,m),s.size===i&&f.done()}).next(()=>s)}newChangeBuffer(e){return new qh(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Bg(e).get(Xl).next(t=>(K(!!t,20021),t))}br(e,t){return Bg(e).put(Xl,t)}Dr(e,t){if(t){let r=$T(this.serializer,t);if(!(r.isNoDocument()&&r.version.isEqual(Y.min())))return r}return Me.newInvalidDocument(e)}};function Ry(n){return new Uh(n)}var qh=class extends lc{constructor(e,t){super(),this.Or=e,this.trackRemovals=t,this.Nr=new At(r=>r.toString(),(r,i)=>r.isEqual(i))}applyChanges(e){let t=[],r=0,i=new ge((s,o)=>se(s.canonicalString(),o.canonicalString()));return this.changes.forEach((s,o)=>{let c=this.Nr.get(s);if(t.push(this.Or.removeEntry(e,s,c.readTime)),o.isValidDocument()){let u=Sg(this.Or.serializer,o);i=i.add(s.path.popLast());let h=ac(u);r+=h-c.size,t.push(this.Or.addEntry(e,s,u))}else if(r-=c.size,this.trackRemovals){let u=Sg(this.Or.serializer,o.convertToNoDocument(Y.min()));t.push(this.Or.addEntry(e,s,u))}}),i.forEach(s=>{t.push(this.Or.indexManager.addToCollectionParentIndex(e,s))}),t.push(this.Or.updateMetadata(e,r)),P.waitFor(t)}getFromCache(e,t){return this.Or.vr(e,t).next(r=>(this.Nr.set(t,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,t){return this.Or.Fr(e,t).next(({documents:r,Mr:i})=>(i.forEach((s,o)=>{this.Nr.set(s,{size:o,readTime:r.get(s).readTime})}),r))}};function Bg(n){return Fe(n,qs)}function or(n){return Fe(n,Ba)}function Ts(n){let e=n.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function zg(n,e){let t=e.documentKey.path.toArray();return[n,rc(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function $g(n,e){let t=n.path.toArray(),r=e.path.toArray(),i=0;for(let s=0;s<t.length-2&&s<r.length-2;++s)if(i=se(t[s],r[s]),i)return i;return i=se(t.length,r.length),i||(i=se(t[t.length-2],r[r.length-2]),i||se(t[t.length-1],r[r.length-1]))}var jh=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var hc=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(r!==null&&Os(r.mutation,i,ut.empty(),ve.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,ce()).next(()=>r))}getLocalViewOfDocuments(e,t,r=ce()){let i=Ot();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,r).next(s=>{let o=As();return s.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let r=Ot();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,ce()))}populateOverlays(e,t,r){let i=[];return r.forEach(s=>{t.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,i){let s=lt(),o=ks(),c=function(){return ks()}();return t.forEach((u,h)=>{let f=r.get(h.key);i.has(h.key)&&(f===void 0||f.mutation instanceof St)?s=s.insert(h.key,h):f!==void 0?(o.set(h.key,f.mutation.getFieldMask()),Os(f.mutation,h,f.mutation.getFieldMask(),ve.now())):o.set(h.key,ut.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((h,f)=>o.set(h,f)),t.forEach((h,f)=>{var m;return c.set(h,new jh(f,(m=o.get(h))!==null&&m!==void 0?m:null))}),c))}recalculateAndSaveOverlays(e,t){let r=ks(),i=new Te((o,c)=>o-c),s=ce();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let h=t.get(u);if(h===null)return;let f=r.get(u)||ut.empty();f=c.applyToLocalView(h,f),r.set(u,f);let m=(i.get(c.batchId)||ce()).add(u);i=i.insert(c.batchId,m)})}).next(()=>{let o=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,f=u.value,m=J_();f.forEach(_=>{if(!s.has(_)){let S=ny(t.get(_),r.get(_));S!==null&&m.set(_,S),s=s.add(_)}}),o.push(this.documentOverlayCache.saveOverlays(e,h,m))}return P.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,i){return function(o){return j.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):$_(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next(s=>{let o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):P.resolve(Ot()),c=ui,u=s;return o.next(h=>P.forEach(h,(f,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),s.get(f)?P.resolve():this.remoteDocumentCache.getEntry(e,f).next(_=>{u=u.insert(f,_)}))).next(()=>this.populateOverlays(e,h,s)).next(()=>this.computeViews(e,u,h,ce())).next(f=>({batchId:c,changes:Q_(f)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new j(t)).next(r=>{let i=As();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,o=As();return this.indexManager.getCollectionParents(e,s).next(c=>P.forEach(c,u=>{let h=function(m,_){return new Cn(_,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)}(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next(f=>{f.forEach((m,_)=>{o=o.insert(m,_)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i))).next(o=>{s.forEach((u,h)=>{let f=h.getKey();o.get(f)===null&&(o=o.insert(f,Me.newInvalidDocument(f)))});let c=As();return o.forEach((u,h)=>{let f=s.get(u);f!==void 0&&Os(f.mutation,h,ut.empty(),ve.now()),po(t,h)&&(c=c.insert(u,h))}),c})}};var Bh=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return P.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,function(i){return{id:i.id,version:i.version,createTime:qe(i.createTime)}}(t)),P.resolve()}getNamedQuery(e,t){return P.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,function(i){return{name:i.name,query:yy(i.bundledQuery),readTime:qe(i.readTime)}}(t)),P.resolve()}};var zh=class{constructor(){this.overlays=new Te(j.comparator),this.kr=new Map}getOverlay(e,t){return P.resolve(this.overlays.get(t))}getOverlays(e,t){let r=Ot();return P.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((i,s)=>{this.wt(e,t,s)}),P.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.kr.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.kr.delete(r)),P.resolve()}getOverlaysForCollection(e,t,r){let i=Ot(),s=t.length+1,o=new j(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return P.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Te((h,f)=>h-f),o=this.overlays.getIterator();for(;o.hasNext();){let h=o.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let f=s.get(h.largestBatchId);f===null&&(f=Ot(),s=s.insert(h.largestBatchId,f)),f.set(h.getKey(),h)}}let c=Ot(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((h,f)=>c.set(h,f)),!(c.size()>=i)););return P.resolve(c)}wt(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let o=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Qs(t,r));let s=this.kr.get(t);s===void 0&&(s=ce(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}};var $h=class{constructor(){this.sessionToken=Oe.EMPTY_BYTE_STRING}getSessionToken(e){return P.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,P.resolve()}};var to=class{constructor(){this.qr=new ge(Ce.Qr),this.$r=new ge(Ce.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let r=new Ce(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Wr(new Ce(e,t))}Gr(e,t){e.forEach(r=>this.removeReference(r,t))}zr(e){let t=new j(new fe([])),r=new Ce(t,e),i=new Ce(t,e+1),s=[];return this.$r.forEachInRange([r,i],o=>{this.Wr(o),s.push(o.key)}),s}jr(){this.qr.forEach(e=>this.Wr(e))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new j(new fe([])),r=new Ce(t,e),i=new Ce(t,e+1),s=ce();return this.$r.forEachInRange([r,i],o=>{s=s.add(o.key)}),s}containsKey(e){let t=new Ce(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Ce=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return j.comparator(e.key,t.key)||se(e.Hr,t.Hr)}static Ur(e,t){return se(e.Hr,t.Hr)||j.comparator(e.key,t.key)}};var Gh=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new ge(Ce.Qr)}checkEmpty(e){return P.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new Hs(s,t,r,i);this.mutationQueue.push(o);for(let c of i)this.Yr=this.Yr.add(new Ce(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return P.resolve(o)}lookupMutationBatch(e,t){return P.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.Xr(r),s=i<0?0:i;return P.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return P.resolve(this.mutationQueue.length===0?gr:this.er-1)}getAllMutationBatches(e){return P.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Ce(t,0),i=new Ce(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],o=>{let c=this.Zr(o.Hr);s.push(c)}),P.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new ge(se);return t.forEach(i=>{let s=new Ce(i,0),o=new Ce(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,o],c=>{r=r.add(c.Hr)})}),P.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;j.isDocumentKey(s)||(s=s.child(""));let o=new Ce(new j(s),0),c=new ge(se);return this.Yr.forEachWhile(u=>{let h=u.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.Hr)),!0)},o),P.resolve(this.ei(c))}ei(e){let t=[];return e.forEach(r=>{let i=this.Zr(r);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){K(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return P.forEach(t.mutations,i=>{let s=new Ce(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.Yr=r})}rr(e){}containsKey(e,t){let r=new Ce(t,0),i=this.Yr.firstAfterOrEqual(r);return P.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,P.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Wh=class{constructor(e){this.ni=e,this.docs=function(){return new Te(j.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,o=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return P.resolve(r?r.document.mutableCopy():Me.newInvalidDocument(t))}getEntries(e,t){let r=lt();return t.forEach(i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():Me.newInvalidDocument(i))}),P.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=lt(),o=t.path,c=new j(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:f}}=u.getNext();if(!o.isPrefixOf(h.path))break;h.path.length>o.length+1||Kd(m_(f),r)<=0||(i.has(f.key)||po(t,f))&&(s=s.insert(f.key,f.mutableCopy()))}return P.resolve(s)}getAllFromCollectionGroup(e,t,r,i){z(9500)}ri(e,t){return P.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new Kh(this)}getSize(e){return P.resolve(this.size)}},Kh=class extends lc{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)}),P.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var Hh=class{constructor(e){this.persistence=e,this.ii=new At(t=>Ir(t),ho),this.lastRemoteSnapshotVersion=Y.min(),this.highestTargetId=0,this.si=0,this.oi=new to,this.targetCount=0,this._i=bi.ar()}forEachTarget(e,t){return this.ii.forEach((r,i)=>t(i)),P.resolve()}getLastRemoteSnapshotVersion(e){return P.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return P.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),P.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),P.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new bi(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,P.resolve()}updateTargetData(e,t){return this.hr(t),P.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,P.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.ii.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.ii.delete(o),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)}),P.waitFor(s).next(()=>i)}getTargetCount(e){return P.resolve(this.targetCount)}getTargetData(e,t){let r=this.ii.get(t)||null;return P.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),P.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),P.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),P.resolve()}getMatchingKeysForTargetId(e,t){let r=this.oi.Jr(t);return P.resolve(r)}containsKey(e,t){return P.resolve(this.oi.containsKey(t))}};var no=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new Qe(0),this.ci=!1,this.ci=!0,this.li=new $h,this.referenceDelegate=e(this),this.hi=new Hh(this),this.indexManager=new Oh,this.remoteDocumentCache=function(i){return new Wh(i)}(r=>this.referenceDelegate.Pi(r)),this.serializer=new nc(t),this.Ti=new Bh(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new zh,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new Gh(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){x("MemoryPersistence","Starting transaction:",e);let i=new Qh(this.ui.next());return this.referenceDelegate.Ii(),r(i).next(s=>this.referenceDelegate.di(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Ei(e,t){return P.or(Object.values(this.ai).map(r=>()=>r.containsKey(e,t)))}},Qh=class extends Ua{constructor(e){super(),this.currentSequenceNumber=e}},dc=class n{constructor(e){this.persistence=e,this.Ai=new to,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw z(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),P.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),P.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),P.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach(i=>this.mi.add(i.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(s=>this.mi.add(s.toString()))}).next(()=>r.removeTargetData(e,t))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return P.forEach(this.mi,r=>{let i=j.fromPath(r);return this.fi(e,i).next(s=>{s||t.removeEntry(i,Y.min())})}).next(()=>(this.Ri=null,t.apply(e)))}updateLimboDocument(e,t){return this.fi(e,t).next(r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())})}Pi(e){return 0}fi(e,t){return P.or([()=>P.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},fc=class n{constructor(e,t){this.persistence=e,this.gi=new At(r=>Je(r.path),(r,i)=>r.isEqual(i)),this.garbageCollector=Sy(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return P.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>t.next(i=>r+i))}yr(e){let t=0;return this.gr(e,r=>{t++}).next(()=>t)}gr(e,t){return P.forEach(this.gi,(r,i)=>this.Sr(e,r,i).next(s=>s?P.resolve():t(i)))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,o=>this.Sr(e,o,t).next(c=>{c||(r++,s.removeEntry(o,Y.min()))})).next(()=>s.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),P.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),P.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),P.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),P.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Da(e.data.value)),t}Sr(e,t,r){return P.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return P.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Jh=class{constructor(e){this.serializer=e}q(e,t,r,i){let s=new qa("createOrUpgrade",t);r<1&&i>=1&&(function(u){u.createObjectStore(lo)}(e),function(u){u.createObjectStore(Us,{keyPath:zE}),u.createObjectStore(Tt,{keyPath:rg,autoIncrement:!0}).createIndex(fr,ig,{unique:!0}),u.createObjectStore(di)}(e),Gg(e),function(u){u.createObjectStore(cr)}(e));let o=P.resolve();return r<3&&i>=3&&(r!==0&&(function(u){u.deleteObjectStore(pi),u.deleteObjectStore(fi),u.deleteObjectStore(_r)}(e),Gg(e)),o=o.next(()=>function(u){let h=u.store(_r),f={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:Y.min().toTimestamp(),targetCount:0};return h.put(za,f)}(s))),r<4&&i>=4&&(r!==0&&(o=o.next(()=>function(u,h){return h.store(Tt).j().next(m=>{u.deleteObjectStore(Tt),u.createObjectStore(Tt,{keyPath:rg,autoIncrement:!0}).createIndex(fr,ig,{unique:!0});let _=h.store(Tt),S=m.map(k=>_.put(k));return P.waitFor(S)})}(e,s))),o=o.next(()=>{(function(u){u.createObjectStore(mi,{keyPath:XE})})(e)})),r<5&&i>=5&&(o=o.next(()=>this.pi(s))),r<6&&i>=6&&(o=o.next(()=>(function(u){u.createObjectStore(qs)}(e),this.yi(s)))),r<7&&i>=7&&(o=o.next(()=>this.wi(s))),r<8&&i>=8&&(o=o.next(()=>this.Si(e,s))),r<9&&i>=9&&(o=o.next(()=>{(function(u){u.objectStoreNames.contains("remoteDocumentChanges")&&u.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&i>=10&&(o=o.next(()=>this.bi(s))),r<11&&i>=11&&(o=o.next(()=>{(function(u){u.createObjectStore(Mc,{keyPath:ZE})})(e),function(u){u.createObjectStore(Fc,{keyPath:eT})}(e)})),r<12&&i>=12&&(o=o.next(()=>{(function(u){let h=u.createObjectStore(Uc,{keyPath:aT});h.createIndex(eh,cT,{unique:!1}),h.createIndex(b_,uT,{unique:!1})})(e)})),r<13&&i>=13&&(o=o.next(()=>function(u){let h=u.createObjectStore(Ba,{keyPath:GE});h.createIndex(Ca,WE),h.createIndex(I_,KE)}(e)).next(()=>this.Di(e,s)).next(()=>e.deleteObjectStore(cr))),r<14&&i>=14&&(o=o.next(()=>this.Ci(e,s))),r<15&&i>=15&&(o=o.next(()=>function(u){u.createObjectStore(Jd,{keyPath:tT,autoIncrement:!0}).createIndex(Zl,nT,{unique:!1}),u.createObjectStore(Ps,{keyPath:rT}).createIndex(E_,iT,{unique:!1}),u.createObjectStore(Cs,{keyPath:sT}).createIndex(T_,oT,{unique:!1})}(e))),r<16&&i>=16&&(o=o.next(()=>{t.objectStore(Ps).clear()}).next(()=>{t.objectStore(Cs).clear()})),r<17&&i>=17&&(o=o.next(()=>{(function(u){u.createObjectStore(Yd,{keyPath:lT})})(e)})),r<18&&i>=18&&Nu()&&(o=o.next(()=>{t.objectStore(Ps).clear()}).next(()=>{t.objectStore(Cs).clear()})),o}yi(e){let t=0;return e.store(cr).X((r,i)=>{t+=ac(i)}).next(()=>{let r={byteSize:t};return e.store(qs).put(Xl,r)})}pi(e){let t=e.store(Us),r=e.store(Tt);return t.j().next(i=>P.forEach(i,s=>{let o=IDBKeyRange.bound([s.userId,gr],[s.userId,s.lastAcknowledgedBatchId]);return r.j(fr,o).next(c=>P.forEach(c,u=>{K(u.userId===s.userId,18650,"Cannot process batch from unexpected user",{batchId:u.batchId});let h=lr(this.serializer,u);return Ey(e,s.userId,h).next(()=>{})}))}))}wi(e){let t=e.store(pi),r=e.store(cr);return e.store(_r).get(za).next(i=>{let s=[];return r.X((o,c)=>{let u=new fe(o),h=function(m){return[0,Je(m)]}(u);s.push(t.get(h).next(f=>f?P.resolve():(m=>t.put({targetId:0,path:Je(m),sequenceNumber:i.highestListenSequenceNumber}))(u)))}).next(()=>P.waitFor(s))})}Si(e,t){e.createObjectStore(js,{keyPath:YE});let r=t.store(js),i=new eo,s=o=>{if(i.add(o)){let c=o.lastSegment(),u=o.popLast();return r.put({collectionId:c,parent:Je(u)})}};return t.store(cr).X({Z:!0},(o,c)=>{let u=new fe(o);return s(u.popLast())}).next(()=>t.store(di).X({Z:!0},([o,c,u],h)=>{let f=kt(c);return s(f.popLast())}))}bi(e){let t=e.store(fi);return t.X((r,i)=>{let s=Ss(i),o=_y(this.serializer,s);return t.put(o)})}Di(e,t){let r=t.store(cr),i=[];return r.X((s,o)=>{let c=t.store(Ba),u=function(m){return m.document?new j(fe.fromString(m.document.name).popFirst(5)):m.noDocument?j.fromSegments(m.noDocument.path):m.unknownDocument?j.fromSegments(m.unknownDocument.path):z(36783)}(o).path.toArray(),h={prefixPath:u.slice(0,u.length-2),collectionGroup:u[u.length-2],documentId:u[u.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};i.push(c.put(h))}).next(()=>P.waitFor(i))}Ci(e,t){let r=t.store(Tt),i=Ry(this.serializer),s=new no(dc.Vi,this.serializer.gt);return r.j().next(o=>{let c=new Map;return o.forEach(u=>{var h;let f=(h=c.get(u.userId))!==null&&h!==void 0?h:ce();lr(this.serializer,u).keys().forEach(m=>f=f.add(m)),c.set(u.userId,f)}),P.forEach(c,(u,h)=>{let f=new Ne(h),m=ic.yt(this.serializer,f),_=s.getIndexManager(f),S=cc.yt(f,this.serializer,_,s.referenceDelegate);return new hc(i,S,m,_).recalculateAndSaveOverlaysForDocumentKeys(new Bs(t,Qe.ue),u).next()})})}};function Gg(n){n.createObjectStore(pi,{keyPath:QE}).createIndex(Qd,JE,{unique:!0}),n.createObjectStore(fi,{keyPath:"targetId"}).createIndex(w_,HE,{unique:!0}),n.createObjectStore(_r)}var _n="IndexedDbPersistence",xl=18e5,Vl=5e3,Ll="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",KT="main",Yh=class n{constructor(e,t,r,i,s,o,c,u,h,f,m=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=r,this.Fi=s,this.window=o,this.document=c,this.Mi=h,this.xi=f,this.Oi=m,this.ui=null,this.ci=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Ni=null,this.inForeground=!1,this.Bi=null,this.Li=null,this.ki=Number.NEGATIVE_INFINITY,this.qi=_=>Promise.resolve(),!n.C())throw new L(N.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Fh(this,i),this.Qi=t+KT,this.serializer=new nc(u),this.$i=new hi(this.Qi,this.Oi,new Jh(this.serializer)),this.li=new Sh,this.hi=new Vh(this.referenceDelegate,this.serializer),this.remoteDocumentCache=Ry(this.serializer),this.Ti=new Ah,this.window&&this.window.localStorage?this.Ui=this.window.localStorage:(this.Ui=null,f===!1&&Re(_n,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Ki().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new L(N.FAILED_PRECONDITION,Ll);return this.Wi(),this.Gi(),this.zi(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.hi.getHighestSequenceNumber(e))}).then(e=>{this.ui=new Qe(e,this.Mi)}).then(()=>{this.ci=!0}).catch(e=>(this.$i&&this.$i.close(),Promise.reject(e)))}ji(e){return this.qi=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.$i.setDatabaseDeletedListener(e)}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Fi.enqueueAndForget(async()=>{this.started&&await this.Ki()}))}Ki(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Sa(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Ji(e).next(t=>{t||(this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)))})}).next(()=>this.Hi(e)).next(t=>this.isPrimary&&!t?this.Yi(e).next(()=>!1):!!t&&this.Zi(e).next(()=>!0))).catch(e=>{if(qn(e))return x(_n,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return x(_n,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Fi.enqueueRetryable(()=>this.qi(e)),this.isPrimary=e})}Ji(e){return bs(e).get(Wr).next(t=>P.resolve(this.Xi(t)))}es(e){return Sa(e).delete(this.clientId)}async ts(){if(this.isPrimary&&!this.ns(this.ki,xl)){this.ki=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let r=Fe(t,mi);return r.j().next(i=>{let s=this.rs(i,xl),o=i.filter(c=>s.indexOf(c)===-1);return P.forEach(o,c=>r.delete(c.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ui)for(let t of e)this.Ui.removeItem(this.ss(t.clientId))}}zi(){this.Li=this.Fi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Ki().then(()=>this.ts()).then(()=>this.zi()))}Xi(e){return!!e&&e.ownerId===this.clientId}Hi(e){return this.xi?P.resolve(!0):bs(e).get(Wr).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,Vl)&&!this._s(t.ownerId)){if(this.Xi(t)&&this.networkEnabled)return!0;if(!this.Xi(t)){if(!t.allowTabSynchronization)throw new L(N.FAILED_PRECONDITION,Ll);return!1}}return!(!this.networkEnabled||!this.inForeground)||Sa(e).j().next(r=>this.rs(r,Vl).find(i=>{if(this.clientId!==i.clientId){let s=!this.networkEnabled&&i.networkEnabled,o=!this.inForeground&&i.inForeground,c=this.networkEnabled===i.networkEnabled;if(s||o&&c)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&x(_n,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.ci=!1,this.us(),this.Li&&(this.Li.cancel(),this.Li=null),this.cs(),this.ls(),await this.$i.runTransaction("shutdown","readwrite",[lo,mi],e=>{let t=new Bs(e,Qe.ue);return this.Yi(t).next(()=>this.es(t))}),this.$i.close(),this.hs()}rs(e,t){return e.filter(r=>this.ns(r.updateTimeMs,t)&&!this._s(r.clientId))}Ps(){return this.runTransaction("getActiveClients","readonly",e=>Sa(e).j().next(t=>this.rs(t,xl).map(r=>r.clientId)))}get started(){return this.ci}getGlobalsCache(){return this.li}getMutationQueue(e,t){return cc.yt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new xh(e,this.serializer.gt.databaseId)}getDocumentOverlayCache(e){return ic.yt(this.serializer,e)}getBundleCache(){return this.Ti}runTransaction(e,t,r){x(_n,"Starting transaction:",e);let i=t==="readonly"?"readonly":"readwrite",s=function(u){return u===18?fT:u===17?P_:u===16?dT:u===15?Xd:u===14?R_:u===13?S_:u===12?hT:u===11?A_:void z(60245)}(this.Oi),o;return this.$i.runTransaction(e,i,s,c=>(o=new Bs(c,this.ui?this.ui.next():Qe.ue),t==="readwrite-primary"?this.Ji(o).next(u=>!!u||this.Hi(o)).next(u=>{if(!u)throw Re(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)),new L(N.FAILED_PRECONDITION,g_);return r(o)}).next(u=>this.Zi(o).next(()=>u)):this.Ts(o).next(()=>r(o)))).then(c=>(o.raiseOnCommittedEvent(),c))}Ts(e){return bs(e).get(Wr).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,Vl)&&!this._s(t.ownerId)&&!this.Xi(t)&&!(this.xi||this.allowTabSynchronization&&t.allowTabSynchronization))throw new L(N.FAILED_PRECONDITION,Ll)})}Zi(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return bs(e).put(Wr,t)}static C(){return hi.C()}Yi(e){let t=bs(e);return t.get(Wr).next(r=>this.Xi(r)?(x(_n,"Releasing primary lease."),t.delete(Wr)):P.resolve())}ns(e,t){let r=Date.now();return!(e<r-t)&&(!(e>r)||(Re(`Detected an update time that is in the future: ${e} > ${r}`),!1))}Wi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Bi=()=>{this.Fi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Ki()))},this.document.addEventListener("visibilitychange",this.Bi),this.inForeground=this.document.visibilityState==="visible")}cs(){this.Bi&&(this.document.removeEventListener("visibilitychange",this.Bi),this.Bi=null)}Gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Ni=()=>{this.us();let t=/(?:Version|Mobile)\/1[456]/;Cu()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.Fi.enterRestrictedMode(!0),this.Fi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Ni))}ls(){this.Ni&&(this.window.removeEventListener("pagehide",this.Ni),this.Ni=null)}_s(e){var t;try{let r=((t=this.Ui)===null||t===void 0?void 0:t.getItem(this.ss(e)))!==null;return x(_n,`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return Re(_n,"Failed to get zombied client id.",r),!1}}us(){if(this.Ui)try{this.Ui.setItem(this.ss(this.clientId),String(Date.now()))}catch(e){Re("Failed to set zombie client id.",e)}}hs(){if(this.Ui)try{this.Ui.removeItem(this.ss(this.clientId))}catch{}}ss(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function bs(n){return Fe(n,lo)}function Sa(n){return Fe(n,mi)}function Py(n,e){let t=n.projectId;return n.isDefaultDatabase||(t+="."+n.database),"firestore/"+e+"/"+t+"/"}var Xh=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=ce(),i=ce();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};var Zh=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var pc=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return Cu()?8:__(xe())>0?6:4}()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ps(e,t).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.ys(e,t,i,r).next(o=>{s.result=o})}).next(()=>{if(s.result)return;let o=new Zh;return this.ws(e,t,o).next(c=>{if(s.result=c,this.Rs)return this.Ss(e,t,o,c.size)})}).next(()=>s.result)}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(Xr()<=ue.DEBUG&&x("QueryEngine","SDK will not create cache indexes for query:",Zr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),P.resolve()):(Xr()<=ue.DEBUG&&x("QueryEngine","Query:",Zr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(Xr()<=ue.DEBUG&&x("QueryEngine","The SDK decides to create cache indexes for query:",Zr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,ht(t))):P.resolve())}ps(e,t){if(gg(t))return P.resolve(null);let r=ht(t);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=Ya(t,null,"F"),r=ht(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(s=>{let o=ce(...s);return this.gs.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,r).next(u=>{let h=this.bs(t,c);return this.Ds(t,h,o,u.readTime)?this.ps(e,Ya(t,null,"F")):this.vs(e,h,t,u)}))})))}ys(e,t,r,i){return gg(t)||i.isEqual(Y.min())?P.resolve(null):this.gs.getDocuments(e,r).next(s=>{let o=this.bs(t,s);return this.Ds(t,o,r,i)?P.resolve(null):(Xr()<=ue.DEBUG&&x("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Zr(t)),this.vs(e,o,t,p_(i,ui)).next(c=>c))})}bs(e,t){let r=new ge(K_(e));return t.forEach((i,s)=>{po(e,s)&&(r=r.add(s))}),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return Xr()<=ue.DEBUG&&x("QueryEngine","Using full collection scan to execute query:",Zr(t)),this.gs.getDocumentsMatchingQuery(e,t,gt.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next(s=>(t.forEach(o=>{s=s.insert(o.key,o)}),s))}};var cf="LocalStore",HT=3e8,ed=class{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new Te(se),this.Ms=new At(s=>Ir(s),ho),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new hc(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Fs))}};function Cy(n,e,t,r){return new ed(n,e,t,r)}async function Ny(n,e){let t=W(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r))).next(s=>{let o=[],c=[],u=ce();for(let h of i){o.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}for(let h of s){c.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}return t.localDocuments.getDocuments(r,u).next(h=>({Bs:h,removedBatchIds:o,addedBatchIds:c}))})})}function QT(n,e){let t=W(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{let i=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return function(c,u,h,f){let m=h.batch,_=m.keys(),S=P.resolve();return _.forEach(k=>{S=S.next(()=>f.getEntry(u,k)).next(V=>{let O=h.docVersions.get(k);K(O!==null,48541),V.version.compareTo(O)<0&&(m.applyToRemoteDocument(V,h),V.isValidDocument()&&(V.setReadTime(h.commitVersion),f.addEntry(V)))})}),S.next(()=>c.mutationQueue.removeMutationBatch(u,m))}(t,r,e,s).next(()=>s.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let u=ce();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u}(e))).next(()=>t.localDocuments.getDocuments(r,i))})}function Dy(n){let e=W(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.hi.getLastRemoteSnapshotVersion(t))}function JT(n,e){let t=W(n),r=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{let o=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let c=[];e.targetChanges.forEach((f,m)=>{let _=i.get(m);if(!_)return;c.push(t.hi.removeMatchingKeys(s,f.removedDocuments,m).next(()=>t.hi.addMatchingKeys(s,f.addedDocuments,m)));let S=_.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?S=S.withResumeToken(Oe.EMPTY_BYTE_STRING,Y.min()).withLastLimboFreeSnapshotVersion(Y.min()):f.resumeToken.approximateByteSize()>0&&(S=S.withResumeToken(f.resumeToken,r)),i=i.insert(m,S),function(V,O,G){return V.resumeToken.approximateByteSize()===0||O.snapshotVersion.toMicroseconds()-V.snapshotVersion.toMicroseconds()>=HT?!0:G.addedDocuments.size+G.modifiedDocuments.size+G.removedDocuments.size>0}(_,S,f)&&c.push(t.hi.updateTargetData(s,S))});let u=lt(),h=ce();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,f))}),c.push(YT(s,o,e.documentUpdates).next(f=>{u=f.Ls,h=f.ks})),!r.isEqual(Y.min())){let f=t.hi.getLastRemoteSnapshotVersion(s).next(m=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r));c.push(f)}return P.waitFor(c).next(()=>o.apply(s)).next(()=>t.localDocuments.getLocalViewOfDocuments(s,u,h)).next(()=>u)}).then(s=>(t.Fs=i,s))}function YT(n,e,t){let r=ce(),i=ce();return t.forEach(s=>r=r.add(s)),e.getEntries(n,r).next(s=>{let o=lt();return t.forEach((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(Y.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):x(cf,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)}),{Ls:o,ks:i}})}function XT(n,e){let t=W(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=gr),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function mc(n,e){let t=W(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return t.hi.getTargetData(r,e).next(s=>s?(i=s,P.resolve(i)):t.hi.allocateTargetId(r).next(o=>(i=new Ti(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next(()=>i))))}).then(r=>{let i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r})}async function Ai(n,e,t){let r=W(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,o=>r.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!qn(o))throw o;x(cf,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function td(n,e,t){let r=W(n),i=Y.min(),s=ce();return r.persistence.runTransaction("Execute query","readwrite",o=>function(u,h,f){let m=W(u),_=m.Ms.get(f);return _!==void 0?P.resolve(m.Fs.get(_)):m.hi.getTargetData(h,f)}(r,o,ht(e)).next(c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(o,c.targetId).next(u=>{s=u})}).next(()=>r.Cs.getDocumentsMatchingQuery(o,e,t?i:Y.min(),t?s:ce())).next(c=>(xy(r,W_(e),c),{documents:c,qs:s})))}function ky(n,e){let t=W(n),r=W(t.hi),i=t.Fs.get(e);return i?Promise.resolve(i.target):t.persistence.runTransaction("Get target data","readonly",s=>r.Et(s,e).next(o=>o?o.target:null))}function Oy(n,e){let t=W(n),r=t.xs.get(e)||Y.min();return t.persistence.runTransaction("Get new document changes","readonly",i=>t.Os.getAllFromCollectionGroup(i,e,p_(r,ui),Number.MAX_SAFE_INTEGER)).then(i=>(xy(t,e,i),i))}function xy(n,e,t){let r=n.xs.get(e)||Y.min();t.forEach((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)}),n.xs.set(e,r)}var Vy="firestore_clients";function Wg(n,e){return`${Vy}_${n}_${e}`}var Ly="firestore_mutations";function Kg(n,e,t){let r=`${Ly}_${n}_${t}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}var My="firestore_targets";function Ml(n,e){return`${My}_${n}_${e}`}var Dt="SharedClientState",gc=class n{constructor(e,t,r,i){this.user=e,this.batchId=t,this.state=r,this.error=i}static Ks(e,t,r){let i=JSON.parse(r),s,o=typeof i=="object"&&["pending","acknowledged","rejected"].indexOf(i.state)!==-1&&(i.error===void 0||typeof i.error=="object");return o&&i.error&&(o=typeof i.error.message=="string"&&typeof i.error.code=="string",o&&(s=new L(i.error.code,i.error.message))),o?new n(e,t,i.state,s):(Re(Dt,`Failed to parse mutation state for ID '${t}': ${r}`),null)}Ws(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},xs=class n{constructor(e,t,r){this.targetId=e,this.state=t,this.error=r}static Ks(e,t){let r=JSON.parse(t),i,s=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return s&&r.error&&(s=typeof r.error.message=="string"&&typeof r.error.code=="string",s&&(i=new L(r.error.code,r.error.message))),s?new n(e,r.state,i):(Re(Dt,`Failed to parse target state for ID '${e}': ${t}`),null)}Ws(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},_c=class n{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Ks(e,t){let r=JSON.parse(t),i=typeof r=="object"&&r.activeTargetIds instanceof Array,s=rf();for(let o=0;i&&o<r.activeTargetIds.length;++o)i=y_(r.activeTargetIds[o]),s=s.add(r.activeTargetIds[o]);return i?new n(e,s):(Re(Dt,`Failed to parse client data for instance '${e}': ${t}`),null)}},nd=class n{constructor(e,t){this.clientId=e,this.onlineState=t}static Ks(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new n(t.clientId,t.onlineState):(Re(Dt,`Failed to parse online state: ${e}`),null)}},ro=class{constructor(){this.activeTargetIds=rf()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},Vs=class{constructor(e,t,r,i,s){this.window=e,this.Fi=t,this.persistenceKey=r,this.js=i,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Js=this.Hs.bind(this),this.Ys=new Te(se),this.started=!1,this.Zs=[];let o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=s,this.Xs=Wg(this.persistenceKey,this.js),this.eo=function(u){return`firestore_sequence_number_${u}`}(this.persistenceKey),this.Ys=this.Ys.insert(this.js,new ro),this.no=new RegExp(`^${Vy}_${o}_([^_]*)$`),this.ro=new RegExp(`^${Ly}_${o}_(\\d+)(?:_(.*))?$`),this.io=new RegExp(`^${My}_${o}_(\\d+)$`),this.so=function(u){return`firestore_online_state_${u}`}(this.persistenceKey),this.oo=function(u){return`firestore_bundle_loaded_v2_${u}`}(this.persistenceKey),this.window.addEventListener("storage",this.Js)}static C(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.Ps();for(let r of e){if(r===this.js)continue;let i=this.getItem(Wg(this.persistenceKey,r));if(i){let s=_c.Ks(r,i);s&&(this.Ys=this.Ys.insert(s.clientId,s))}}this._o();let t=this.storage.getItem(this.so);if(t){let r=this.ao(t);r&&this.uo(r)}for(let r of this.Zs)this.Hs(r);this.Zs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.eo,JSON.stringify(e))}getAllActiveQueryTargets(){return this.co(this.Ys)}isActiveQueryTarget(e){let t=!1;return this.Ys.forEach((r,i)=>{i.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.lo(e,"pending")}updateMutationState(e,t,r){this.lo(e,t,r),this.ho(e)}addLocalQueryTarget(e,t=!0){let r="not-current";if(this.isActiveQueryTarget(e)){let i=this.storage.getItem(Ml(this.persistenceKey,e));if(i){let s=xs.Ks(e,i);s&&(r=s.state)}}return t&&this.Po.Gs(e),this._o(),r}removeLocalQueryTarget(e){this.Po.zs(e),this._o()}isLocalQueryTarget(e){return this.Po.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Ml(this.persistenceKey,e))}updateQueryState(e,t,r){this.To(e,t,r)}handleUserChange(e,t,r){t.forEach(i=>{this.ho(i)}),this.currentUser=e,r.forEach(i=>{this.addPendingMutation(i)})}setOnlineState(e){this.Io(e)}notifyBundleLoaded(e){this.Eo(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Js),this.removeItem(this.Xs),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return x(Dt,"READ",e,t),t}setItem(e,t){x(Dt,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){x(Dt,"REMOVE",e),this.storage.removeItem(e)}Hs(e){let t=e;if(t.storageArea===this.storage){if(x(Dt,"EVENT",t.key,t.newValue),t.key===this.Xs)return void Re("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Fi.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.no.test(t.key)){if(t.newValue==null){let r=this.Ao(t.key);return this.Ro(r,null)}{let r=this.Vo(t.key,t.newValue);if(r)return this.Ro(r.clientId,r)}}else if(this.ro.test(t.key)){if(t.newValue!==null){let r=this.mo(t.key,t.newValue);if(r)return this.fo(r)}}else if(this.io.test(t.key)){if(t.newValue!==null){let r=this.po(t.key,t.newValue);if(r)return this.yo(r)}}else if(t.key===this.so){if(t.newValue!==null){let r=this.ao(t.newValue);if(r)return this.uo(r)}}else if(t.key===this.eo){let r=function(s){let o=Qe.ue;if(s!=null)try{let c=JSON.parse(s);K(typeof c=="number",30636,{wo:s}),o=c}catch(c){Re(Dt,"Failed to read sequence number from WebStorage",c)}return o}(t.newValue);r!==Qe.ue&&this.sequenceNumberHandler(r)}else if(t.key===this.oo){let r=this.So(t.newValue);await Promise.all(r.map(i=>this.syncEngine.bo(i)))}}}else this.Zs.push(t)})}}get Po(){return this.Ys.get(this.js)}_o(){this.setItem(this.Xs,this.Po.Ws())}lo(e,t,r){let i=new gc(this.currentUser,e,t,r),s=Kg(this.persistenceKey,this.currentUser,e);this.setItem(s,i.Ws())}ho(e){let t=Kg(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Io(e){let t={clientId:this.js,onlineState:e};this.storage.setItem(this.so,JSON.stringify(t))}To(e,t,r){let i=Ml(this.persistenceKey,e),s=new xs(e,t,r);this.setItem(i,s.Ws())}Eo(e){let t=JSON.stringify(Array.from(e));this.setItem(this.oo,t)}Ao(e){let t=this.no.exec(e);return t?t[1]:null}Vo(e,t){let r=this.Ao(e);return _c.Ks(r,t)}mo(e,t){let r=this.ro.exec(e),i=Number(r[1]),s=r[2]!==void 0?r[2]:null;return gc.Ks(new Ne(s),i,t)}po(e,t){let r=this.io.exec(e),i=Number(r[1]);return xs.Ks(i,t)}ao(e){return nd.Ks(e)}So(e){return JSON.parse(e)}async fo(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Do(e.batchId,e.state,e.error);x(Dt,`Ignoring mutation for non-active user ${e.user.uid}`)}yo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Ro(e,t){let r=t?this.Ys.insert(e,t):this.Ys.remove(e),i=this.co(this.Ys),s=this.co(r),o=[],c=[];return s.forEach(u=>{i.has(u)||o.push(u)}),i.forEach(u=>{s.has(u)||c.push(u)}),this.syncEngine.Co(o,c).then(()=>{this.Ys=r})}uo(e){this.Ys.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}co(e){let t=rf();return e.forEach((r,i)=>{t=t.unionWith(i.activeTargetIds)}),t}},yc=class{constructor(){this.Fo=new ro,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new ro,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var rd=class{xo(e){}shutdown(){}};var Hg="ConnectivityMonitor",vc=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){x(Hg,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){x(Hg,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Ra=null;function id(){return Ra===null?Ra=function(){return 268435456+Math.round(2147483648*Math.random())}():Ra++,"0x"+Ra.toString(16)}var Fl="RestConnection",ZT={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},sd=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Wa?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){let o=id(),c=this.Go(e,t.toUriEncodedString());x(Fl,`Sending RPC '${e}' ${o}:`,c,r);let u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,i,s);let{host:h}=new URL(c),f=jt(h);return this.jo(e,c,u,r,f).then(m=>(x(Fl,`Received RPC '${e}' ${o}: `,m),m),m=>{throw Qt(Fl,`RPC '${e}' ${o} failed with error: `,m,"url: ",c,"request:",r),m})}Jo(e,t,r,i,s,o){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+ki}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((i,s)=>e[s]=i),r&&r.headers.forEach((i,s)=>e[s]=i)}Go(e,t){let r=ZT[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}};var od=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var Ke="WebChannelConnection",ad=class extends sd{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){let o=id();return new Promise((c,u)=>{let h=new Pl;h.setWithCredentials(!0),h.listenOnce(Cl.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case Is.NO_ERROR:let m=h.getResponseJson();x(Ke,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(m)),c(m);break;case Is.TIMEOUT:x(Ke,`RPC '${e}' ${o} timed out`),u(new L(N.DEADLINE_EXCEEDED,"Request time out"));break;case Is.HTTP_ERROR:let _=h.getStatus();if(x(Ke,`RPC '${e}' ${o} failed with status:`,_,"response text:",h.getResponseText()),_>0){let S=h.getResponseJson();Array.isArray(S)&&(S=S[0]);let k=S==null?void 0:S.error;if(k&&k.status&&k.message){let V=function(G){let $=G.toLowerCase().replace(/_/g,"-");return Object.values(N).indexOf($)>=0?$:N.UNKNOWN}(k.status);u(new L(V,k.message))}else u(new L(N.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new L(N.UNAVAILABLE,"Connection failed."));break;default:z(9055,{c_:e,streamId:o,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{x(Ke,`RPC '${e}' ${o} completed.`)}});let f=JSON.stringify(i);x(Ke,`RPC '${e}' ${o} sending request:`,i),h.send(t,"POST",f,r,15)})}P_(e,t,r){let i=id(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=kl(),c=Dl(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let f=s.join("");x(Ke,`Creating RPC '${e}' stream ${i}: ${f}`,u);let m=o.createWebChannel(f,u);this.T_(m);let _=!1,S=!1,k=new od({Ho:O=>{S?x(Ke,`Not sending because RPC '${e}' stream ${i} is closed:`,O):(_||(x(Ke,`Opening RPC '${e}' stream ${i} transport.`),m.open(),_=!0),x(Ke,`RPC '${e}' stream ${i} sending:`,O),m.send(O))},Yo:()=>m.close()}),V=(O,G,$)=>{O.listen(G,B=>{try{$(B)}catch(ee){setTimeout(()=>{throw ee},0)}})};return V(m,Gr.EventType.OPEN,()=>{S||(x(Ke,`RPC '${e}' stream ${i} transport opened.`),k.s_())}),V(m,Gr.EventType.CLOSE,()=>{S||(S=!0,x(Ke,`RPC '${e}' stream ${i} transport closed`),k.__(),this.I_(m))}),V(m,Gr.EventType.ERROR,O=>{S||(S=!0,Qt(Ke,`RPC '${e}' stream ${i} transport errored. Name:`,O.name,"Message:",O.message),k.__(new L(N.UNAVAILABLE,"The operation could not be completed")))}),V(m,Gr.EventType.MESSAGE,O=>{var G;if(!S){let $=O.data[0];K(!!$,16349);let B=$,ee=(B==null?void 0:B.error)||((G=B[0])===null||G===void 0?void 0:G.error);if(ee){x(Ke,`RPC '${e}' stream ${i} received error:`,ee);let oe=ee.status,re=function(I){let E=Pe[I];if(E!==void 0)return sy(E)}(oe),w=ee.message;re===void 0&&(re=N.INTERNAL,w="Unknown error status: "+oe+" with message "+ee.message),S=!0,k.__(new L(re,w)),m.close()}else x(Ke,`RPC '${e}' stream ${i} received:`,$),k.a_($)}}),V(c,Nl.STAT_EVENT,O=>{O.stat===Ea.PROXY?x(Ke,`RPC '${e}' stream ${i} detected buffering proxy`):O.stat===Ea.NOPROXY&&x(Ke,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{k.o_()},0),k}terminate(){this.u_.forEach(e=>e.close()),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter(t=>t===e)}};function Fy(){return typeof window<"u"?window:null}function Va(){return typeof document<"u"?document:null}function zc(n){return new Ih(n,!0)}var io=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&x("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),e())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var Qg="PersistentStream",Ic=class{constructor(e,t,r,i,s,o,c,u){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new io(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===N.RESOURCE_EXHAUSTED?(Re(t.toString()),Re("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===N.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.b_===t&&this.W_(r,i)},r=>{e(()=>{let i=new L(N.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)})})}W_(e,t){let r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo(()=>{r(()=>this.listener.Zo())}),this.stream.e_(()=>{r(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{r(()=>this.G_(i))}),this.stream.onMessage(i=>{r(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(e){return x(Qg,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget(()=>this.b_===e?t():(x(Qg,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},cd=class extends Ic{constructor(e,t,r,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,o),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=MT(this.serializer,e),r=function(s){if(!("targetChange"in s))return Y.min();let o=s.targetChange;return o.targetIds&&o.targetIds.length?Y.min():o.readTime?qe(o.readTime):Y.min()}(e);return this.listener.J_(t,r)}H_(e){let t={};t.database=Th(this.serializer),t.addTarget=function(s,o){let c,u=o.target;if(c=Qa(u)?{documents:hy(s,u)}:{query:dy(s,u).Vt},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=oy(s,o.resumeToken);let h=wh(s,o.expectedCount);h!==null&&(c.expectedCount=h)}else if(o.snapshotVersion.compareTo(Y.min())>0){c.readTime=Ei(s,o.snapshotVersion.toTimestamp());let h=wh(s,o.expectedCount);h!==null&&(c.expectedCount=h)}return c}(this.serializer,e);let r=UT(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){let t={};t.database=Th(this.serializer),t.removeTarget=e,this.k_(t)}},ud=class extends Ic{constructor(e,t,r,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,o),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return K(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,K(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){K(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=FT(e.writeResults,e.commitTime),r=qe(e.commitTime);return this.listener.ta(r,t)}na(){let e={};e.database=Th(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>Zs(this.serializer,r))};this.k_(t)}};var ld=class{},hd=class extends ld{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new L(N.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Wo(e,Eh(t,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===N.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new L(N.UNKNOWN,s.toString())})}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Jo(e,Eh(t,r),i,o,c,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===N.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new L(N.UNKNOWN,o.toString())})}terminate(){this.ra=!0,this.connection.terminate()}},dd=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Re(t),this._a=!1):x("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var br="RemoteStore",fd=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo(o=>{r.enqueueAndForget(async()=>{Rr(this)&&(x(br,"Restarting streams for network reachability change."),await async function(u){let h=W(u);h.Ia.add(4),await mo(h),h.Aa.set("Unknown"),h.Ia.delete(4),await $c(h)}(this))})}),this.Aa=new dd(r,i)}};async function $c(n){if(Rr(n))for(let e of n.da)await e(!0)}async function mo(n){for(let e of n.da)await e(!1)}function Gc(n,e){let t=W(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),hf(t)?lf(t):xi(t).x_()&&uf(t,e))}function Si(n,e){let t=W(n),r=xi(t);t.Ta.delete(e),r.x_()&&Uy(t,e),t.Ta.size===0&&(r.x_()?r.B_():Rr(t)&&t.Aa.set("Unknown"))}function uf(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Y.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}xi(n).H_(e)}function Uy(n,e){n.Ra.$e(e),xi(n).Y_(e)}function lf(n){n.Ra=new vh({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),xi(n).start(),n.Aa.aa()}function hf(n){return Rr(n)&&!xi(n).M_()&&n.Ta.size>0}function Rr(n){return W(n).Ia.size===0}function qy(n){n.Ra=void 0}async function eb(n){n.Aa.set("Online")}async function tb(n){n.Ta.forEach((e,t)=>{uf(n,e)})}async function nb(n,e){qy(n),hf(n)?(n.Aa.la(e),lf(n)):n.Aa.set("Unknown")}async function rb(n,e,t){if(n.Aa.set("Online"),e instanceof ec&&e.state===2&&e.cause)try{await async function(i,s){let o=s.cause;for(let c of s.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,o),i.Ta.delete(c),i.Ra.removeTarget(c))}(n,e)}catch(r){x(br,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await wc(n,r)}else if(e instanceof si?n.Ra.Ye(e):e instanceof Za?n.Ra.it(e):n.Ra.et(e),!t.isEqual(Y.min()))try{let r=await Dy(n.localStore);t.compareTo(r)>=0&&await function(s,o){let c=s.Ra.Pt(o);return c.targetChanges.forEach((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let f=s.Ta.get(h);f&&s.Ta.set(h,f.withResumeToken(u.resumeToken,o))}}),c.targetMismatches.forEach((u,h)=>{let f=s.Ta.get(u);if(!f)return;s.Ta.set(u,f.withResumeToken(Oe.EMPTY_BYTE_STRING,f.snapshotVersion)),Uy(s,u);let m=new Ti(f.target,u,h,f.sequenceNumber);uf(s,m)}),s.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(r){x(br,"Failed to raise snapshot:",r),await wc(n,r)}}async function wc(n,e,t){if(!qn(e))throw e;n.Ia.add(1),await mo(n),n.Aa.set("Offline"),t||(t=()=>Dy(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{x(br,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await $c(n)})}function jy(n,e){return e().catch(t=>wc(n,t,e))}async function Oi(n){let e=W(n),t=Vn(e),r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:gr;for(;ib(e);)try{let i=await XT(e.localStore,r);if(i===null){e.Pa.length===0&&t.B_();break}r=i.batchId,sb(e,i)}catch(i){await wc(e,i)}By(e)&&zy(e)}function ib(n){return Rr(n)&&n.Pa.length<10}function sb(n,e){n.Pa.push(e);let t=Vn(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function By(n){return Rr(n)&&!Vn(n).M_()&&n.Pa.length>0}function zy(n){Vn(n).start()}async function ob(n){Vn(n).na()}async function ab(n){let e=Vn(n);for(let t of n.Pa)e.X_(t.mutations)}async function cb(n,e,t){let r=n.Pa.shift(),i=gh.from(r,e,t);await jy(n,()=>n.remoteSyncer.applySuccessfulWrite(i)),await Oi(n)}async function ub(n,e){e&&Vn(n).Z_&&await async function(r,i){if(function(o){return iy(o)&&o!==N.ABORTED}(i.code)){let s=r.Pa.shift();Vn(r).N_(),await jy(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await Oi(r)}}(n,e),By(n)&&zy(n)}async function Jg(n,e){let t=W(n);t.asyncQueue.verifyOperationInProgress(),x(br,"RemoteStore received new credentials");let r=Rr(t);t.Ia.add(3),await mo(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await $c(t)}async function pd(n,e){let t=W(n);e?(t.Ia.delete(2),await $c(t)):e||(t.Ia.add(2),await mo(t),t.Aa.set("Unknown"))}function xi(n){return n.Va||(n.Va=function(t,r,i){let s=W(t);return s.ia(),new cd(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(n.datastore,n.asyncQueue,{Zo:eb.bind(null,n),e_:tb.bind(null,n),n_:nb.bind(null,n),J_:rb.bind(null,n)}),n.da.push(async e=>{e?(n.Va.N_(),hf(n)?lf(n):n.Aa.set("Unknown")):(await n.Va.stop(),qy(n))})),n.Va}function Vn(n){return n.ma||(n.ma=function(t,r,i){let s=W(t);return s.ia(),new ud(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:ob.bind(null,n),n_:ub.bind(null,n),ea:ab.bind(null,n),ta:cb.bind(null,n)}),n.da.push(async e=>{e?(n.ma.N_(),await Oi(n)):(await n.ma.stop(),n.Pa.length>0&&(x(br,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))})),n.ma}var md=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new mt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let o=Date.now()+r,c=new n(e,t,o,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new L(N.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function df(n,e){if(Re("AsyncQueue",`${e}: ${n}`),qn(n))return new L(N.UNAVAILABLE,`${e}: ${n}`);throw n}var Ec=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||j.comparator(t.key,r.key):(t,r)=>j.comparator(t.key,r.key),this.keyedMap=As(),this.sortedSet=new Te(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var Tc=class{constructor(){this.fa=new Te(j.comparator)}track(e){let t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):z(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal((t,r)=>{e.push(r)}),e}},Ri=class n{constructor(e,t,r,i,s,o,c,u,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new n(e,t,Ec.emptySet(t),o,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Bc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};var gd=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(e=>e.ba())}},_d=class{constructor(){this.queries=Yg(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){let i=W(t),s=i.queries;i.queries=Yg(),s.forEach((o,c)=>{for(let u of c.wa)u.onError(r)})})(this,new L(N.ABORTED,"Firestore shutting down"))}};function Yg(){return new At(n=>G_(n),Bc)}async function $y(n,e){let t=W(n),r=3,i=e.query,s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new gd,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(o){let c=df(o,`Initialization of query '${Zr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&ff(t)}async function Gy(n,e){let t=W(n),r=e.query,i=3,s=t.queries.get(r);if(s){let o=s.wa.indexOf(e);o>=0&&(s.wa.splice(o,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function lb(n,e){let t=W(n),r=!1;for(let i of e){let s=i.query,o=t.queries.get(s);if(o){for(let c of o.wa)c.Ca(i)&&(r=!0);o.ya=i}}r&&ff(t)}function hb(n,e,t){let r=W(n),i=r.queries.get(e);if(i)for(let s of i.wa)s.onError(t);r.queries.delete(e)}function ff(n){n.Da.forEach(e=>{e.next()})}var yd,Xg;(Xg=yd||(yd={})).Fa="default",Xg.Cache="cache";var bc=class{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new Ri(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Ri.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==yd.Cache}};var Ac=class{constructor(e){this.key=e}},Sc=class{constructor(e){this.key=e}},vd=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=ce(),this.mutatedKeys=ce(),this.Xa=K_(e),this.eu=new Ec(this.Xa)}get tu(){return this.Ha}nu(e,t){let r=t?t.ru:new Tc,i=t?t.eu:this.eu,s=t?t.mutatedKeys:this.mutatedKeys,o=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((f,m)=>{let _=i.get(f),S=po(this.query,m)?m:null,k=!!_&&this.mutatedKeys.has(_.key),V=!!S&&(S.hasLocalMutations||this.mutatedKeys.has(S.key)&&S.hasCommittedMutations),O=!1;_&&S?_.data.isEqual(S.data)?k!==V&&(r.track({type:3,doc:S}),O=!0):this.iu(_,S)||(r.track({type:2,doc:S}),O=!0,(u&&this.Xa(S,u)>0||h&&this.Xa(S,h)<0)&&(c=!0)):!_&&S?(r.track({type:0,doc:S}),O=!0):_&&!S&&(r.track({type:1,doc:_}),O=!0,(u||h)&&(c=!0)),O&&(S?(o=o.add(S),s=V?s.add(f):s.delete(f)):(o=o.delete(f),s=s.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){let f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),s=s.delete(f.key),r.track({type:1,doc:f})}return{eu:o,ru:r,Ds:c,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let o=e.ru.pa();o.sort((f,m)=>function(S,k){let V=O=>{switch(O){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return z(20277,{At:O})}};return V(S)-V(k)}(f.type,m.type)||this.Xa(f.doc,m.doc)),this.su(r),i=i!=null&&i;let c=t&&!i?this.ou():[],u=this.Za.size===0&&this.current&&!i?1:0,h=u!==this.Ya;return this.Ya=u,o.length!==0||h?{snapshot:new Ri(this.query,e.eu,s,o,e.mutatedKeys,u===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Tc,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach(t=>this.Ha=this.Ha.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ha=this.Ha.delete(t)),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=ce(),this.eu.forEach(r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))});let t=[];return e.forEach(r=>{this.Za.has(r)||t.push(new Sc(r))}),this.Za.forEach(r=>{e.has(r)||t.push(new Ac(r))}),t}uu(e){this.Ha=e.qs,this.Za=ce();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Ri.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Vi="SyncEngine",Id=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},wd=class{constructor(e){this.key=e,this.lu=!1}},Ed=class{constructor(e,t,r,i,s,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new At(c=>G_(c),Bc),this.Tu=new Map,this.Iu=new Set,this.du=new Te(j.comparator),this.Eu=new Map,this.Au=new to,this.Ru={},this.Vu=new Map,this.mu=bi.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function db(n,e,t=!0){let r=Wc(n),i,s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Wy(r,e,t,!0),i}async function fb(n,e){let t=Wc(n);await Wy(t,e,!0,!1)}async function Wy(n,e,t,r){let i=await mc(n.localStore,ht(e)),s=i.targetId,o=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await pf(n,e,s,o==="current",i.resumeToken)),n.isPrimaryClient&&t&&Gc(n.remoteStore,i),c}async function pf(n,e,t,r,i){n.gu=(m,_,S)=>async function(V,O,G,$){let B=O.view.nu(G);B.Ds&&(B=await td(V.localStore,O.query,!1).then(({documents:w})=>O.view.nu(w,B)));let ee=$&&$.targetChanges.get(O.targetId),oe=$&&$.targetMismatches.get(O.targetId)!=null,re=O.view.applyChanges(B,V.isPrimaryClient,ee,oe);return Td(V,O.targetId,re._u),re.snapshot}(n,m,_,S);let s=await td(n.localStore,e,!0),o=new vd(e,s.qs),c=o.nu(s.documents),u=Ys.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=o.applyChanges(c,n.isPrimaryClient,u);Td(n,t,h._u);let f=new Id(e,t,o);return n.Pu.set(e,f),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),h.snapshot}async function pb(n,e,t){let r=W(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter(o=>!Bc(o,e))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Ai(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Si(r.remoteStore,i.targetId),Pi(r,i.targetId)}).catch(Un)):(Pi(r,i.targetId),await Ai(r.localStore,i.targetId,!0))}async function mb(n,e){let t=W(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Si(t.remoteStore,r.targetId))}async function gb(n,e,t){let r=yf(n);try{let i=await function(o,c){let u=W(o),h=ve.now(),f=c.reduce((S,k)=>S.add(k.key),ce()),m,_;return u.persistence.runTransaction("Locally write mutations","readwrite",S=>{let k=lt(),V=ce();return u.Os.getEntries(S,f).next(O=>{k=O,k.forEach((G,$)=>{$.isValidDocument()||(V=V.add(G))})}).next(()=>u.localDocuments.getOverlayedDocuments(S,k)).next(O=>{m=O;let G=[];for(let $ of c){let B=CT($,m.get($.key).overlayedDocument);B!=null&&G.push(new St($.key,B,M_(B.value.mapValue),Se.exists(!0)))}return u.mutationQueue.addMutationBatch(S,h,G,c)}).next(O=>{_=O;let G=O.applyToLocalDocumentSet(m,V);return u.documentOverlayCache.saveOverlays(S,O.batchId,G)})}).then(()=>({batchId:_.batchId,changes:Q_(m)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(o,c,u){let h=o.Ru[o.currentUser.toKey()];h||(h=new Te(se)),h=h.insert(c,u),o.Ru[o.currentUser.toKey()]=h}(r,i.batchId,t),await Bn(r,i.changes),await Oi(r.remoteStore)}catch(i){let s=df(i,"Failed to persist write");t.reject(s)}}async function Ky(n,e){let t=W(n);try{let r=await JT(t.localStore,e);e.targetChanges.forEach((i,s)=>{let o=t.Eu.get(s);o&&(K(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?o.lu=!0:i.modifiedDocuments.size>0?K(o.lu,14607):i.removedDocuments.size>0&&(K(o.lu,42227),o.lu=!1))}),await Bn(t,r,e)}catch(r){await Un(r)}}function Zg(n,e,t){let r=W(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Pu.forEach((s,o)=>{let c=o.view.va(e);c.snapshot&&i.push(c.snapshot)}),function(o,c){let u=W(o);u.onlineState=c;let h=!1;u.queries.forEach((f,m)=>{for(let _ of m.wa)_.va(c)&&(h=!0)}),h&&ff(u)}(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function _b(n,e,t){let r=W(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Eu.get(e),s=i&&i.key;if(s){let o=new Te(j.comparator);o=o.insert(s,Me.newNoDocument(s,Y.min()));let c=ce().add(s),u=new Js(Y.min(),new Map,new Te(se),o,c);await Ky(r,u),r.du=r.du.remove(s),r.Eu.delete(e),_f(r)}else await Ai(r.localStore,e,!1).then(()=>Pi(r,e,t)).catch(Un)}async function yb(n,e){let t=W(n),r=e.batch.batchId;try{let i=await QT(t.localStore,e);gf(t,r,null),mf(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Bn(t,i)}catch(i){await Un(i)}}async function vb(n,e,t){let r=W(n);try{let i=await function(o,c){let u=W(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",h=>{let f;return u.mutationQueue.lookupMutationBatch(h,c).next(m=>(K(m!==null,37113),f=m.keys(),u.mutationQueue.removeMutationBatch(h,m))).next(()=>u.mutationQueue.performConsistencyCheck(h)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(h,f,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,f)).next(()=>u.localDocuments.getDocuments(h,f))})}(r.localStore,e);gf(r,e,t),mf(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Bn(r,i)}catch(i){await Un(i)}}function mf(n,e){(n.Vu.get(e)||[]).forEach(t=>{t.resolve()}),n.Vu.delete(e)}function gf(n,e,t){let r=W(n),i=r.Ru[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Ru[r.currentUser.toKey()]=i}}function Pi(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach(r=>{n.Au.containsKey(r)||Hy(n,r)})}function Hy(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Si(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),_f(n))}function Td(n,e,t){for(let r of t)r instanceof Ac?(n.Au.addReference(r.key,e),Ib(n,r)):r instanceof Sc?(x(Vi,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||Hy(n,r.key)):z(19791,{yu:r})}function Ib(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(x(Vi,"New document in limbo: "+t),n.Iu.add(r),_f(n))}function _f(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new j(fe.fromString(e)),r=n.mu.next();n.Eu.set(r,new wd(t)),n.du=n.du.insert(t,r),Gc(n.remoteStore,new Ti(ht(fo(t.path)),r,"TargetPurposeLimboResolution",Qe.ue))}}async function Bn(n,e,t){let r=W(n),i=[],s=[],o=[];r.Pu.isEmpty()||(r.Pu.forEach((c,u)=>{o.push(r.gu(u,e,t).then(h=>{var f;if((h||t)&&r.isPrimaryClient){let m=h?!h.fromCache:(f=t==null?void 0:t.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(u.targetId,m?"current":"not-current")}if(h){i.push(h);let m=Xh.Es(u.targetId,h);s.push(m)}}))}),await Promise.all(o),r.hu.J_(i),await async function(u,h){let f=W(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",m=>P.forEach(h,_=>P.forEach(_.Is,S=>f.persistence.referenceDelegate.addReference(m,_.targetId,S)).next(()=>P.forEach(_.ds,S=>f.persistence.referenceDelegate.removeReference(m,_.targetId,S)))))}catch(m){if(!qn(m))throw m;x(cf,"Failed to update sequence numbers: "+m)}for(let m of h){let _=m.targetId;if(!m.fromCache){let S=f.Fs.get(_),k=S.snapshotVersion,V=S.withLastLimboFreeSnapshotVersion(k);f.Fs=f.Fs.insert(_,V)}}}(r.localStore,s))}async function wb(n,e){let t=W(n);if(!t.currentUser.isEqual(e)){x(Vi,"User change. New user:",e.toKey());let r=await Ny(t.localStore,e);t.currentUser=e,function(s,o){s.Vu.forEach(c=>{c.forEach(u=>{u.reject(new L(N.CANCELLED,o))})}),s.Vu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Bn(t,r.Bs)}}function Eb(n,e){let t=W(n),r=t.Eu.get(e);if(r&&r.lu)return ce().add(r.key);{let i=ce(),s=t.Tu.get(e);if(!s)return i;for(let o of s){let c=t.Pu.get(o);i=i.unionWith(c.view.tu)}return i}}async function Tb(n,e){let t=W(n),r=await td(t.localStore,e.query,!0),i=e.view.uu(r);return t.isPrimaryClient&&Td(t,e.targetId,i._u),i}async function bb(n,e){let t=W(n);return Oy(t.localStore,e).then(r=>Bn(t,r))}async function Ab(n,e,t,r){let i=W(n),s=await function(c,u){let h=W(c),f=W(h.mutationQueue);return h.persistence.runTransaction("Lookup mutation documents","readonly",m=>f.Xn(m,u).next(_=>_?h.localDocuments.getDocuments(m,_):P.resolve(null)))}(i.localStore,e);s!==null?(t==="pending"?await Oi(i.remoteStore):t==="acknowledged"||t==="rejected"?(gf(i,e,r||null),mf(i,e),function(c,u){W(W(c).mutationQueue).rr(u)}(i.localStore,e)):z(6720,"Unknown batchState",{wu:t}),await Bn(i,s)):x(Vi,"Cannot apply mutation batch with id: "+e)}async function Sb(n,e){let t=W(n);if(Wc(t),yf(t),e===!0&&t.fu!==!0){let r=t.sharedClientState.getAllActiveQueryTargets(),i=await e_(t,r.toArray());t.fu=!0,await pd(t.remoteStore,!0);for(let s of i)Gc(t.remoteStore,s)}else if(e===!1&&t.fu!==!1){let r=[],i=Promise.resolve();t.Tu.forEach((s,o)=>{t.sharedClientState.isLocalQueryTarget(o)?r.push(o):i=i.then(()=>(Pi(t,o),Ai(t.localStore,o,!0))),Si(t.remoteStore,o)}),await i,await e_(t,r),function(o){let c=W(o);c.Eu.forEach((u,h)=>{Si(c.remoteStore,h)}),c.Au.jr(),c.Eu=new Map,c.du=new Te(j.comparator)}(t),t.fu=!1,await pd(t.remoteStore,!1)}}async function e_(n,e,t){let r=W(n),i=[],s=[];for(let o of e){let c,u=r.Tu.get(o);if(u&&u.length!==0){c=await mc(r.localStore,ht(u[0]));for(let h of u){let f=r.Pu.get(h),m=await Tb(r,f);m.snapshot&&s.push(m.snapshot)}}else{let h=await ky(r.localStore,o);c=await mc(r.localStore,h),await pf(r,Qy(h),o,!1,c.resumeToken)}i.push(c)}return r.hu.J_(s),i}function Qy(n){return z_(n.path,n.collectionGroup,n.orderBy,n.filters,n.limit,"F",n.startAt,n.endAt)}function Rb(n){return function(t){return W(W(t).persistence).Ps()}(W(n).localStore)}async function Pb(n,e,t,r){let i=W(n);if(i.fu)return void x(Vi,"Ignoring unexpected query state notification.");let s=i.Tu.get(e);if(s&&s.length>0)switch(t){case"current":case"not-current":{let o=await Oy(i.localStore,W_(s[0])),c=Js.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Oe.EMPTY_BYTE_STRING);await Bn(i,o,c);break}case"rejected":await Ai(i.localStore,e,!0),Pi(i,e,r);break;default:z(64155,t)}}async function Cb(n,e,t){let r=Wc(n);if(r.fu){for(let i of e){if(r.Tu.has(i)&&r.sharedClientState.isActiveQueryTarget(i)){x(Vi,"Adding an already active target "+i);continue}let s=await ky(r.localStore,i),o=await mc(r.localStore,s);await pf(r,Qy(s),o.targetId,!1,o.resumeToken),Gc(r.remoteStore,o)}for(let i of t)r.Tu.has(i)&&await Ai(r.localStore,i,!1).then(()=>{Si(r.remoteStore,i),Pi(r,i)}).catch(Un)}}function Wc(n){let e=W(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Ky.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Eb.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=_b.bind(null,e),e.hu.J_=lb.bind(null,e.eventManager),e.hu.pu=hb.bind(null,e.eventManager),e}function yf(n){let e=W(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=yb.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=vb.bind(null,e),e}var Ar=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=zc(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Cy(this.persistence,new pc,e.initialUser,this.serializer)}Du(e){return new no(dc.Vi,this.serializer)}bu(e){return new yc}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Ar.provider={build:()=>new Ar};var bd=class extends Ar{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){K(this.persistence.referenceDelegate instanceof fc,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new uc(r,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?nt.withCacheSize(this.cacheSizeBytes):nt.DEFAULT;return new no(r=>fc.Vi(r,t),this.serializer)}},Rc=class extends Ar{constructor(e,t,r){super(),this.Mu=e,this.cacheSizeBytes=t,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Mu.initialize(this,e),await yf(this.Mu.syncEngine),await Oi(this.Mu.remoteStore),await this.persistence.ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return Cy(this.persistence,new pc,e.initialUser,this.serializer)}Cu(e,t){let r=this.persistence.referenceDelegate.garbageCollector;return new uc(r,e.asyncQueue,t)}Fu(e,t){let r=new Yl(t,this.persistence);return new Jl(e.asyncQueue,r)}Du(e){let t=Py(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?nt.withCacheSize(this.cacheSizeBytes):nt.DEFAULT;return new Yh(this.synchronizeTabs,t,e.clientId,r,e.asyncQueue,Fy(),Va(),this.serializer,this.sharedClientState,!!this.forceOwnership)}bu(e){return new yc}},Ad=class extends Rc{constructor(e,t){super(e,t,!1),this.Mu=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Mu.syncEngine;this.sharedClientState instanceof Vs&&(this.sharedClientState.syncEngine={Do:Ab.bind(null,t),vo:Pb.bind(null,t),Co:Cb.bind(null,t),Ps:Rb.bind(null,t),bo:bb.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ji(async r=>{await Sb(this.Mu.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}bu(e){let t=Fy();if(!Vs.C(t))throw new L(N.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let r=Py(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Vs(t,e.asyncQueue,r,e.clientId,e.initialUser)}},Sr=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Zg(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=wb.bind(null,this.syncEngine),await pd(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new _d}()}createDatastore(e){let t=zc(e.databaseInfo.databaseId),r=function(s){return new ad(s)}(e.databaseInfo);return function(s,o,c,u){return new hd(s,o,c,u)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,i,s,o,c){return new fd(r,i,s,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>Zg(this.syncEngine,t,0),function(){return vc.C()?new vc:new rd}())}createSyncEngine(e,t){return function(i,s,o,c,u,h,f){let m=new Ed(i,s,o,c,u,h);return f&&(m.fu=!0),m}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let s=W(i);x(br,"RemoteStore shutting down."),s.Ia.add(5),await mo(s),s.Ea.shutdown(),s.Aa.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Sr.provider={build:()=>new Sr};var Pc=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Re("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var Sd=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new L(N.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await async function(i,s){let o=W(i),c={documents:s.map(m=>Xs(o.serializer,m))},u=await o.Jo("BatchGetDocuments",o.serializer.databaseId,fe.emptyPath(),c,s.length),h=new Map;u.forEach(m=>{let _=LT(o.serializer,m);h.set(_.key.toString(),_)});let f=[];return s.forEach(m=>{let _=h.get(m.toString());K(!!_,55234,{key:m}),f.push(_)}),f}(this.datastore,e);return t.forEach(r=>this.recordVersion(r)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new xn(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,r)=>{let i=j.fromPath(r);this.mutations.push(new Ks(i,this.precondition(i)))}),await async function(r,i){let s=W(r),o={writes:i.map(c=>Zs(s.serializer,c))};await s.Wo("Commit",s.serializer.databaseId,fe.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw z(50498,{Wu:e.constructor.name});t=Y.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new L(N.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(Y.min())?Se.exists(!1):Se.updateTime(t):Se.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(Y.min()))throw new L(N.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Se.updateTime(t)}return Se.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};var Rd=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.Gu=r.maxAttempts,this.F_=new io(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_(async()=>{let e=new Sd(this.datastore),t=this.Ju(e);t&&t.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(i=>{this.Hu(i)}))}).catch(r=>{this.Hu(r)})})}Ju(e){try{let t=this.updateFunction(e);return!uo(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget(()=>(this.ju(),Promise.resolve()))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!iy(t)}return!1}};var Ln="FirestoreClient",Pd=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Ne.UNAUTHENTICATED,this.clientId=Ls.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async o=>{x(Ln,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(x(Ln,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new mt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=df(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function Ul(n,e){n.asyncQueue.verifyOperationInProgress(),x(Ln,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await Ny(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>{Qt("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then(()=>{x("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{Qt("Terminating Firestore due to IndexedDb database deletion failed",i)})}),n._offlineComponents=e}async function t_(n,e){n.asyncQueue.verifyOperationInProgress();let t=await Nb(n);x(Ln,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>Jg(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>Jg(e.remoteStore,i)),n._onlineComponents=e}async function Nb(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){x(Ln,"Using user provided OfflineComponentProvider");try{await Ul(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===N.FAILED_PRECONDITION||i.code===N.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;Qt("Error using user provided cache. Falling back to memory cache: "+t),await Ul(n,new Ar)}}else x(Ln,"Using default OfflineComponentProvider"),await Ul(n,new bd(void 0));return n._offlineComponents}async function vf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(x(Ln,"Using user provided OnlineComponentProvider"),await t_(n,n._uninitializedComponentsProvider._online)):(x(Ln,"Using default OnlineComponentProvider"),await t_(n,new Sr))),n._onlineComponents}function Db(n){return vf(n).then(e=>e.syncEngine)}function kb(n){return vf(n).then(e=>e.datastore)}async function Cd(n){let e=await vf(n),t=e.eventManager;return t.onListen=db.bind(null,e.syncEngine),t.onUnlisten=pb.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=fb.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=mb.bind(null,e.syncEngine),t}function Ob(n,e,t={}){let r=new mt;return n.asyncQueue.enqueueAndForget(async()=>function(s,o,c,u,h){let f=new Pc({next:_=>{f.Ou(),o.enqueueAndForget(()=>Gy(s,m));let S=_.docs.has(c);!S&&_.fromCache?h.reject(new L(N.UNAVAILABLE,"Failed to get document because the client is offline.")):S&&_.fromCache&&u&&u.source==="server"?h.reject(new L(N.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(_)},error:_=>h.reject(_)}),m=new bc(fo(c.path),f,{includeMetadataChanges:!0,ka:!0});return $y(s,m)}(await Cd(n),n.asyncQueue,e,t,r)),r.promise}function Jy(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var n_=new Map;var Yy="firestore.googleapis.com",r_=!0,Cc=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new L(N.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Yy,this.ssl=r_}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:r_;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=wy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Ay)throw new L(N.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}qE("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Jy((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new L(N.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new L(N.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new L(N.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Ci=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Cc({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new L(N.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new L(N.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Cc(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new ql;switch(r.type){case"firstParty":return new $l(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new L(N.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let r=n_.get(t);r&&(x("ComponentProvider","Removing Datastore"),n_.delete(t),r.terminate())}(this),Promise.resolve()}};function Xy(n,e,t,r={}){var i;n=rt(n,Ci);let s=jt(e),o=n._getSettings(),c=Object.assign(Object.assign({},o),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;s&&(is(`https://${u}`),zo("Firestore",!0)),o.host!==Yy&&o.host!==u&&Qt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let h=Object.assign(Object.assign({},o),{host:u,ssl:s,emulatorOptions:r});if(!wt(h,c)&&(n._setSettings(h),r.mockUserToken)){let f,m;if(typeof r.mockUserToken=="string")f=r.mockUserToken,m=Ne.MOCK_USER;else{f=Vp(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let _=r.mockUserToken.sub||r.mockUserToken.user_id;if(!_)throw new L(N.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");m=new Ne(_)}n._authCredentials=new jl(new La(f,m))}}var Mn=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},ke=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new En(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(co(t,n._jsonSchema))return new n(e,r||null,new j(fe.fromString(t.referencePath)))}};ke._jsonSchemaVersion="firestore/documentReference/1.0",ke._jsonSchema={type:De("string",ke._jsonSchemaVersion),referencePath:De("string")};var En=class n extends Mn{constructor(e,t,r){super(e,t,fo(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new ke(this.firestore,null,new j(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Rt(n,e,...t){if(n=Ee(n),d_("collection","path",e),n instanceof Ci){let r=fe.fromString(e,...t);return Xm(r),new En(n,null,r)}{if(!(n instanceof ke||n instanceof En))throw new L(N.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(fe.fromString(e,...t));return Xm(r),new En(n.firestore,null,r)}}function me(n,e,...t){if(n=Ee(n),arguments.length===1&&(e=Ls.newId()),d_("doc","path",e),n instanceof Ci){let r=fe.fromString(e,...t);return Ym(r),new ke(n,null,new j(r))}{if(!(n instanceof ke||n instanceof En))throw new L(N.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(fe.fromString(e,...t));return Ym(r),new ke(n.firestore,n instanceof En?n.converter:null,new j(r))}}var i_="AsyncQueue",Nc=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new io(this,"async_queue_retry"),this.oc=()=>{let r=Va();r&&x(i_,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;let t=Va();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=Va();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise(()=>{});let t=new mt;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Zu.push(e),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!qn(e))throw e;x(i_,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(e){let t=this._c.then(()=>(this.nc=!0,e().catch(r=>{throw this.tc=r,this.nc=!1,Re("INTERNAL UNHANDLED ERROR: ",s_(r)),r}).then(r=>(this.nc=!1,r))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=md.createAndSchedule(this,e,t,r,s=>this.lc(s));return this.ec.push(i),i}ac(){this.tc&&z(47125,{hc:s_(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then(()=>{this.ec.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()})}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function s_(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function o_(n){return function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1}(n,["next","error","complete"])}var _t=class extends Ci{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Nc,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Nc(e),this._firestoreClient=void 0,await e}}};function Zy(n,e,t){t||(t=Wa);let r=Ho(n,"firestore");if(r.isInitialized(t)){let i=r.getImmediate({identifier:t}),s=r.getOptions(t);if(wt(s,e))return i;throw new L(N.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new L(N.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Ay)throw new L(N.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&jt(e.host)&&is(e.host),r.initialize({options:e,instanceIdentifier:t})}function go(n){if(n._terminated)throw new L(N.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||xb(n),n._firestoreClient}function xb(n){var e,t,r;let i=n._freezeSettings(),s=function(c,u,h,f){return new th(c,u,h,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Jy(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new Pd(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&function(c){let u=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(u),_online:u}}(n._componentsProvider))}var bt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Oe.fromBase64String(e))}catch(t){throw new L(N.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Oe.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(co(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};bt._jsonSchemaVersion="firestore/bytes/1.0",bt._jsonSchema={type:De("string",bt._jsonSchemaVersion),bytes:De("string")};var Fn=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new L(N.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Le(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Ni=class{constructor(e){this._methodName=e}};var Tn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new L(N.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new L(N.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return se(this._lat,e._lat)||se(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(co(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Tn._jsonSchemaVersion="firestore/geoPoint/1.0",Tn._jsonSchema={type:De("string",Tn._jsonSchemaVersion),latitude:De("number"),longitude:De("number")};var bn=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(co(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new L(N.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};bn._jsonSchemaVersion="firestore/vectorValue/1.0",bn._jsonSchema={type:De("string",bn._jsonSchemaVersion),vectorValues:De("object")};var Vb=/^__.*__$/,Nd=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new St(e,this.data,this.fieldMask,t,this.fieldTransforms):new On(e,this.data,t,this.fieldTransforms)}},Dc=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new St(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function ev(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw z(40011,{Ec:n})}}var Dd=class n{constructor(e,t,r,i,s,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Oc(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(ev(this.Ec)&&Vb.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},kd=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||zc(e)}Dc(e,t,r,i=!1){return new Dd({Ec:e,methodName:t,bc:r,path:Le.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Li(n){let e=n._freezeSettings(),t=zc(n._databaseId);return new kd(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Kc(n,e,t,r,i,s={}){let o=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);Ef("Data must be an object, but it was:",o,r);let c=tv(r,o),u,h;if(s.merge)u=new ut(o.fieldMask),h=o.fieldTransforms;else if(s.mergeFields){let f=[];for(let m of s.mergeFields){let _=xd(e,m,t);if(!o.contains(_))throw new L(N.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);rv(f,_)||f.push(_)}u=new ut(f),h=o.fieldTransforms.filter(m=>u.covers(m.field))}else u=null,h=o.fieldTransforms;return new Nd(new He(c),u,h)}var kc=class n extends Ni{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var Od=class n extends Ni{_toFieldTransform(e){return new Xa(e.path,new Nn)}isEqual(e){return e instanceof n}};function If(n,e,t,r){let i=n.Dc(1,e,t);Ef("Data must be an object, but it was:",i,r);let s=[],o=He.empty();jn(r,(u,h)=>{let f=Tf(e,u,t);h=Ee(h);let m=i.gc(f);if(h instanceof kc)s.push(f);else{let _=_o(h,m);_!=null&&(s.push(f),o.set(f,_))}});let c=new ut(s);return new Dc(o,c,i.fieldTransforms)}function wf(n,e,t,r,i,s){let o=n.Dc(1,e,t),c=[xd(e,r,t)],u=[i];if(s.length%2!=0)throw new L(N.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<s.length;_+=2)c.push(xd(e,s[_])),u.push(s[_+1]);let h=[],f=He.empty();for(let _=c.length-1;_>=0;--_)if(!rv(h,c[_])){let S=c[_],k=u[_];k=Ee(k);let V=o.gc(S);if(k instanceof kc)h.push(S);else{let O=_o(k,V);O!=null&&(h.push(S),f.set(S,O))}}let m=new ut(h);return new Dc(f,m,o.fieldTransforms)}function Lb(n,e,t,r=!1){return _o(t,n.Dc(r?4:3,e))}function _o(n,e){if(nv(n=Ee(n)))return Ef("Unsupported field value:",e,n),tv(n,e);if(n instanceof Ni)return function(r,i){if(!ev(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return function(r,i){let s=[],o=0;for(let c of r){let u=_o(c,i.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),o++}return{arrayValue:{values:s}}}(n,e)}return function(r,i){if((r=Ee(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return bT(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=ve.fromDate(r);return{timestampValue:Ei(i.serializer,s)}}if(r instanceof ve){let s=new ve(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Ei(i.serializer,s)}}if(r instanceof Tn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof bt)return{bytesValue:oy(i.serializer,r._byteString)};if(r instanceof ke){let s=i.databaseId,o=r.firestore._databaseId;if(!o.isEqual(s))throw i.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:of(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof bn)return function(o,c){return{mapValue:{fields:{[ef]:{stringValue:tf},[_i]:{arrayValue:{values:o.toArray().map(h=>{if(typeof h!="number")throw c.wc("VectorValues must only contain numeric values.");return sf(c.serializer,h)})}}}}}}(r,i);throw i.wc(`Unsupported field value: ${Lc(r)}`)}(n,e)}function tv(n,e){let t={};return C_(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):jn(n,(r,i)=>{let s=_o(i,e.Vc(r));s!=null&&(t[r]=s)}),{mapValue:{fields:t}}}function nv(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ve||n instanceof Tn||n instanceof bt||n instanceof ke||n instanceof Ni||n instanceof bn)}function Ef(n,e,t){if(!nv(t)||!f_(t)){let r=Lc(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function xd(n,e,t){if((e=Ee(e))instanceof Fn)return e._internalPath;if(typeof e=="string")return Tf(n,e);throw Oc("Field path arguments must be of type string or ",n,!1,void 0,t)}var Mb=new RegExp("[~\\*/\\[\\]]");function Tf(n,e,t){if(e.search(Mb)>=0)throw Oc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Fn(...e.split("."))._internalPath}catch{throw Oc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Oc(n,e,t,r,i){let s=r&&!r.isEmpty(),o=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${r}`),o&&(u+=` in document ${i}`),u+=")"),new L(N.INVALID_ARGUMENT,c+n+u)}function rv(n,e){return n.some(t=>t.isEqual(e))}var Di=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new ke(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Vd(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Hc("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Vd=class extends Di{data(){return super.data()}};function Hc(n,e){return typeof e=="string"?Tf(n,e):e instanceof Fn?e._internalPath:e._delegate._internalPath}function Fb(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new L(N.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var so=class{},oo=class extends so{};function Xt(n,e,...t){let r=[];e instanceof so&&r.push(e),r=r.concat(t),function(s){let o=s.filter(u=>u instanceof Ld).length,c=s.filter(u=>u instanceof xc).length;if(o>1||o>0&&c>0)throw new L(N.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(let i of r)n=i._apply(n);return n}var xc=class n extends oo{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return sv(e._query,t),new Mn(e.firestore,e.converter,ph(e._query,t))}_parse(e){let t=Li(e.firestore);return function(s,o,c,u,h,f,m){let _;if(h.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new L(N.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){c_(m,f);let k=[];for(let V of m)k.push(a_(u,s,V));_={arrayValue:{values:k}}}else _=a_(u,s,m)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||c_(m,f),_=Lb(c,o,m,f==="in"||f==="not-in");return le.create(h,f,_)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function yo(n,e,t){let r=e,i=Hc("where",n);return xc._create(i,r,t)}var Ld=class n extends so{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:pe.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:(function(i,s){let o=i,c=s.getFlattenedFilters();for(let u of c)sv(o,u),o=ph(o,u)}(e._query,t),new Mn(e.firestore,e.converter,ph(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var Md=class n extends oo{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=function(i,s,o){if(i.startAt!==null)throw new L(N.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new L(N.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new vr(s,o)}(e._query,this._field,this._direction);return new Mn(e.firestore,e.converter,function(i,s){let o=i.explicitOrderBy.concat([s]);return new Cn(i.path,i.collectionGroup,o,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)}(e._query,t))}};function Pr(n,e="asc"){let t=e,r=Hc("orderBy",n);return Md._create(r,t)}var Fd=class n extends oo{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){return new Mn(e.firestore,e.converter,Ya(e._query,this._limit,this._limitType))}};function iv(n){return jE("limit",n),Fd._create("limit",n,"F")}function a_(n,e,t){if(typeof(t=Ee(t))=="string"){if(t==="")throw new L(N.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!$_(e)&&t.indexOf("/")!==-1)throw new L(N.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(fe.fromString(t));if(!j.isDocumentKey(r))throw new L(N.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Gs(n,new j(r))}if(t instanceof ke)return Gs(n,t._key);throw new L(N.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Lc(t)}.`)}function c_(n,e){if(!Array.isArray(n)||n.length===0)throw new L(N.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function sv(n,e){let t=function(i,s){for(let o of i)for(let c of o.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null}(n.filters,function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new L(N.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new L(N.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var Vc=class{convertValue(e,t="none"){switch(Sn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return be(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Yt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw z(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return jn(e,(i,s)=>{r[i]=this.convertValue(s,t)}),r}convertVectorValue(e){var t,r,i;let s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[_i].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(o=>be(o.doubleValue));return new bn(s)}convertGeoPoint(e){return new Tn(be(e.latitude),be(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=qc(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(zs(e));default:return null}}convertTimestamp(e){let t=Jt(e);return new ve(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=fe.fromString(e);K(gy(r),9688,{name:e});let i=new gi(r.get(1),r.get(3)),s=new j(r.popFirst(5));return i.isEqual(t)||Re(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function Qc(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Ud=class extends Vc{constructor(e){super(),this.firestore=e}convertBytes(e){return new bt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new ke(this.firestore,null,t)}};var In=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},An=class n extends Di{constructor(e,t,r,i,s,o){super(e,t,r,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new oi(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Hc("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new L(N.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};An._jsonSchemaVersion="firestore/documentSnapshot/1.0",An._jsonSchema={type:De("string",An._jsonSchemaVersion),bundleSource:De("string","DocumentSnapshot"),bundleName:De("string"),bundle:De("string")};var oi=class extends An{data(e={}){return super.data(e)}},ai=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new In(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new oi(this._firestore,this._userDataWriter,r.key,r,new In(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new L(N.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(c=>{let u=new oi(i._firestore,i._userDataWriter,c.doc.key,c.doc,new In(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(c=>s||c.type!==3).map(c=>{let u=new oi(i._firestore,i._userDataWriter,c.doc.key,c.doc,new In(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,f=-1;return c.type!==0&&(h=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),f=o.indexOf(c.doc.key)),{type:Ub(c.type),doc:u,oldIndex:h,newIndex:f}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new L(N.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ls.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach(s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function Ub(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return z(61501,{type:n})}}function ov(n){n=rt(n,ke);let e=rt(n.firestore,_t);return Ob(go(e),n._key).then(t=>uv(e,n,t))}ai._jsonSchemaVersion="firestore/querySnapshot/1.0",ai._jsonSchema={type:De("string",ai._jsonSchemaVersion),bundleSource:De("string","QuerySnapshot"),bundleName:De("string"),bundle:De("string")};var ao=class extends Vc{constructor(e){super(),this.firestore=e}convertBytes(e){return new bt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new ke(this.firestore,null,t)}};function zn(n,e,t){n=rt(n,ke);let r=rt(n.firestore,_t),i=Qc(n.converter,e,t);return Io(r,[Kc(Li(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,Se.none())])}function vo(n,e,t,...r){n=rt(n,ke);let i=rt(n.firestore,_t),s=Li(i),o;return o=typeof(e=Ee(e))=="string"||e instanceof Fn?wf(s,"updateDoc",n._key,e,t,r):If(s,"updateDoc",n._key,e),Io(i,[o.toMutation(n._key,Se.exists(!0))])}function av(n){return Io(rt(n.firestore,_t),[new xn(n._key,Se.none())])}function cv(n,e){let t=rt(n.firestore,_t),r=me(n),i=Qc(n.converter,e);return Io(t,[Kc(Li(n.firestore),"addDoc",r._key,i,n.converter!==null,{}).toMutation(r._key,Se.exists(!1))]).then(()=>r)}function Cr(n,...e){var t,r,i;n=Ee(n);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||o_(e[o])||(s=e[o++]);let c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(o_(e[o])){let m=e[o];e[o]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[o+1]=(r=m.error)===null||r===void 0?void 0:r.bind(m),e[o+2]=(i=m.complete)===null||i===void 0?void 0:i.bind(m)}let u,h,f;if(n instanceof ke)h=rt(n.firestore,_t),f=fo(n._key.path),u={next:m=>{e[o]&&e[o](uv(h,n,m))},error:e[o+1],complete:e[o+2]};else{let m=rt(n,Mn);h=rt(m.firestore,_t),f=m._query;let _=new ao(h);u={next:S=>{e[o]&&e[o](new ai(h,_,m,S))},error:e[o+1],complete:e[o+2]},Fb(n._query)}return function(_,S,k,V){let O=new Pc(V),G=new bc(S,O,k);return _.asyncQueue.enqueueAndForget(async()=>$y(await Cd(_),G)),()=>{O.Ou(),_.asyncQueue.enqueueAndForget(async()=>Gy(await Cd(_),G))}}(go(h),f,c,u)}function Io(n,e){return function(r,i){let s=new mt;return r.asyncQueue.enqueueAndForget(async()=>gb(await Db(r),i,s)),s.promise}(go(n),e)}function uv(n,e,t){let r=t.docs.get(e._key),i=new ao(n);return new An(n,i,e._key,r,new In(t.hasPendingWrites,t.fromCache),e.converter)}var qd=class{constructor(e){let t;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=qb(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function lv(n){return new qd(n)}var jd=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Sr.provider,this._offlineComponentProvider={build:t=>new Rc(t,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}},Bd=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Sr.provider,this._offlineComponentProvider={build:t=>new Ad(t,e==null?void 0:e.cacheSizeBytes)}}};function qb(n){return new jd(n==null?void 0:n.forceOwnership)}function hv(){return new Bd}var jb={maxAttempts:5};var zd=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Li(e)}set(e,t,r){this._verifyNotCommitted();let i=wn(e,this._firestore),s=Qc(i.converter,t,r),o=Kc(this._dataReader,"WriteBatch.set",i._key,s,i.converter!==null,r);return this._mutations.push(o.toMutation(i._key,Se.none())),this}update(e,t,r,...i){this._verifyNotCommitted();let s=wn(e,this._firestore),o;return o=typeof(t=Ee(t))=="string"||t instanceof Fn?wf(this._dataReader,"WriteBatch.update",s._key,t,r,i):If(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(o.toMutation(s._key,Se.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=wn(e,this._firestore);return this._mutations=this._mutations.concat(new xn(t._key,Se.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new L(N.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function wn(n,e){if((n=Ee(n)).firestore!==e)throw new L(N.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}var $d=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Li(e)}get(e){let t=wn(e,this._firestore),r=new Ud(this._firestore);return this._transaction.lookup([t._key]).then(i=>{if(!i||i.length!==1)return z(24041);let s=i[0];if(s.isFoundDocument())return new Di(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new Di(this._firestore,r,t._key,null,t.converter);throw z(18433,{doc:s})})}set(e,t,r){let i=wn(e,this._firestore),s=Qc(i.converter,t,r),o=Kc(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,o),this}update(e,t,r,...i){let s=wn(e,this._firestore),o;return o=typeof(t=Ee(t))=="string"||t instanceof Fn?wf(this._dataReader,"Transaction.update",s._key,t,r,i):If(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,o),this}delete(e){let t=wn(e,this._firestore);return this._transaction.delete(t._key),this}};var Gd=class extends $d{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=wn(e,this._firestore),r=new ao(this._firestore);return super.get(e).then(i=>new An(this._firestore,r,t._key,i._document,new In(!1,!1),t.converter))}};function dv(n,e,t){n=rt(n,_t);let r=Object.assign(Object.assign({},jb),t);return function(s){if(s.maxAttempts<1)throw new L(N.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(s,o,c){let u=new mt;return s.asyncQueue.enqueueAndForget(async()=>{let h=await kb(s);new Rd(s.asyncQueue,h,c,o,u).zu()}),u.promise}(go(n),i=>e(new Gd(n,i)),r)}function Nr(){return new Od("serverTimestamp")}function Mi(n){return go(n=rt(n,_t)),new zd(n,e=>Io(n,e))}(function(e,t=!0){(function(i){ki=i})(Fr),un(new pt("firestore",(r,{instanceIdentifier:i,options:s})=>{let o=r.getProvider("app").getImmediate(),c=new _t(new Bl(r.getProvider("auth-internal")),new Gl(o,r.getProvider("app-check-internal")),function(h,f){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new L(N.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new gi(h.options.projectId,f)}(o,i),o);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c},"PUBLIC").setMultipleInstances(!0)),Et(Km,Hm,e),Et(Km,Hm,"esm2017")})();function Lt(n){let e=n.trim();if(/[^\d\s+\-.()]/.test(e))return null;let t=e.replace(/\D/g,""),r=e.startsWith("+")||t.startsWith("00"),i=t.replace(/^00/,"");return r?i.length>=9&&i.length<=15&&(!i.startsWith("227")||i.length===11)?i:null:t.length===8?"227"+t:t.length===11&&t.startsWith("227")?t:null}function Zt(n){return/^227\d{8}$/.test(n)?"+227 "+n.slice(3).match(/../g).join(" "):"+"+n}var v=n=>document.getElementById(n),dt=document.documentElement.dataset.mode==="admin",Bb="Connexion Internet trop faible. R\xE9essayez.";function q(n,e={},...t){let r=Object.assign(document.createElement(n),e);return r.append(...t.filter(i=>i!=null&&i!=="")),r}var Fi=n=>n.toLocaleString("fr-FR")+" FCFA";function wo(n){let e=Math.floor(n/60),t=n%60;return e?`${e} h${t?" "+String(t).padStart(2,"0"):""}`:`${t} min`}var bf=()=>{let n=new Date(Date.now()+36e5).toISOString();return{date:n.slice(0,10),minute:Number(n.slice(11,13))*60+Number(n.slice(14,16))}},yt=()=>bf().date,fv=n=>n?n.toDate().toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"",en=(n,e="")=>`https://wa.me/${n}${e?"?text="+encodeURIComponent(e):""}`;async function Be(n,e){if(n.dataset.occupe)return;let t=n.querySelector(".erreur"),r=n.querySelectorAll("button");n.dataset.occupe="1",t.textContent="",r.forEach(s=>{s.disabled=!0});let i;try{await Promise.race([e(),new Promise((s,o)=>{i=setTimeout(()=>o(new Error("delai")),6e4)})])}catch(s){t.textContent=s.code==="pris"?"Ce cr\xE9neau vient d'\xEAtre pris. Choisissez une autre heure.":s.code==="permission-denied"?"Action refus\xE9e. Rechargez la page et r\xE9essayez.":s.message==="delai"||s.code==="unavailable"?Bb:"Une erreur est survenue. R\xE9essayez."}finally{clearTimeout(i),delete n.dataset.occupe,r.forEach(s=>{s.disabled=!1})}}function Ui(n,e){if(n.dataset.sur){delete n.dataset.sur,e();return}let t=n.textContent;n.dataset.sur="1",n.textContent="Touchez encore pour valider",setTimeout(()=>{delete n.dataset.sur,n.textContent=t},4e3)}var tn=n=>new Date(n+"T12:00:00Z").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),pv=n=>new Date(n+"T12:00:00Z").toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}),ft=n=>`${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,mv=(n,e)=>new Date(Date.parse(n+"T12:00:00Z")+e*864e5).toISOString().slice(0,10),Eo=location.hostname.endsWith("androidplatform.net")?"https://nasser-cml.github.io/salon-app/":new URL(dt?"../":"./",location.href.split("#")[0]).href;var zb=["Tresses","Coiffure","Perruques","Poses","Henn\xE9","Maquillage","Soins"];async function gv(n,e,t){let r=Math.min(1,e/Math.max(n.naturalWidth,n.naturalHeight)),i=q("canvas",{width:Math.round(n.naturalWidth*r),height:Math.round(n.naturalHeight*r)}),s=i.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,i.width,i.height),s.drawImage(n,0,0,i.width,i.height);for(let o=.82;;o-=.1){let c=await new Promise(u=>i.toBlob(u,"image/jpeg",o));if(!c)throw new Error("photo");if(c.size<=t||o<.35)return bt.fromUint8Array(new Uint8Array(await c.arrayBuffer()))}}async function _v(n){let e=new Image;e.src=URL.createObjectURL(n);try{return await e.decode(),{grande:await gv(e,1200,22e4),vignette:await gv(e,420,3e4)}}finally{URL.revokeObjectURL(e.src)}}var Jc=new Map;function To(n,e){let t=Jc.get(n);if(t!=null&&t.octets.isEqual(e))return t.url;t&&URL.revokeObjectURL(t.url);let r=URL.createObjectURL(new Blob([e.toUint8Array()],{type:"image/jpeg"}));return Jc.set(n,{octets:e,url:r}),r}function yv(n,e=()=>{}){let t=!1,r=null,i=[],s={},o=null,c=null,u="",h=null,f=null,m="accueil",_=[];try{_=JSON.parse(localStorage.getItem("favoris"))||[]}catch{}v("d-favori").onclick=()=>{_=_.includes(h)?_.filter(p=>p!==h):[..._,h];try{localStorage.setItem("favoris",JSON.stringify(_))}catch{}oe(),ee()};let S=!1,k=document.documentElement.dataset.mode==="admin"?"../":"";function V(p){let M=p.categorie.toLocaleLowerCase("fr"),J=M.includes("henn")?"henne":M.includes("maquil")?"maquillage":/tress|natt|coif|perru|pose/.test(M)?"tresse":"";return q("span",{className:"sans-photo"},...J?[q("img",{src:`${k}${J}.webp`,alt:""})]:[],q("span",{},"Photo \xE0 venir"))}function O(p){return q("a",{className:"modele",href:"#modele/"+p.id},p.vignette?q("img",{src:To("v"+p.id,p.vignette),alt:""}):V(p),q("strong",{},p.nom),q("span",{className:"prix"},Fi(p.prix)),q("small",{},wo(p.duree)))}let G=null,$=null;function B(p){let M=(G==null?void 0:G.id)===p.id?G:null,J=q("button",{type:"button",className:"mini contour",disabled:!!G&&!G.fini,onclick:()=>{$=p.id,v("photo-rapide").value="",v("photo-rapide").click()}},(M==null?void 0:M.texte)||(p.vignette?"Remplacer la photo":"Mettre une photo"));J.setAttribute("aria-live","polite");let ae=q("a",{className:"mini",href:"#edition/"+p.id},"Nom et prix");return ae.setAttribute("aria-label","Modifier le nom et le prix : "+p.nom),q("div",{className:"gestion-modele"},O(p),ae,J)}v("photo-rapide").onchange=async()=>{let p=v("photo-rapide").files[0],M=$;if(!p||!M)return;let J=(X,R)=>{G={id:M,texte:X,fini:R},ee()};J("Envoi\u2026",!1);let ae;try{ae=await _v(p)}catch{J("Photo illisible, r\xE9essayez",!0);return}try{if(!navigator.onLine)throw new Error("hors ligne");let X=Mi(n);X.set(me(n,"photos",M),{image:ae.grande}),X.update(me(n,"modeles",M),{vignette:ae.vignette,photoLe:Date.now()}),await X.commit(),J("Photo enregistr\xE9e \u2713",!0)}catch{J("\xC9chec, r\xE9essayez",!0)}};function ee(){v("ajouter-modele").hidden=!t;let p=[...new Set((r||[]).map(X=>X.categorie))].sort((X,R)=>X.localeCompare(R,"fr")),M=(r||[]).filter(X=>_.includes(X.id));M.length&&p.unshift("\u2665 Favoris"),!p.includes(u)&&!(u==="\u2665 Favoris"&&m==="modeles")&&(u=""),v("filtres").hidden=p.length<2,v("filtres").replaceChildren(...["",...p].map(X=>{let R=q("button",{type:"button",onclick:()=>{u=X,ee()}},X||"Tout");return R.setAttribute("aria-pressed",String(X===u)),R}));let J=u==="\u2665 Favoris"?M:(r||[]).filter(X=>!u||X.categorie===u);v("grille").replaceChildren(...J.map(t?B:O)),v("sans-modele").hidden=J.length>0,v("sans-modele").textContent=u==="\u2665 Favoris"?"Touchez \xAB Ajouter aux favoris \xBB sur un mod\xE8le pour le retrouver ici.":r===null?"Chargement\u2026":t?"Ajoutez votre premier mod\xE8le avec le bouton ci-dessus.":"Les mod\xE8les du salon arrivent bient\xF4t.";let ae=(r||[]).filter(X=>X.populaire).slice(0,6);v("populaires").hidden=!ae.length,v("grille-populaires").replaceChildren(...ae.map(O))}async function oe(){let p=(r||[]).find(ae=>ae.id===h);if(v("detail").hidden=!p,v("detail-absent").hidden=!!p,v("detail-absent").textContent=r===null?"Chargement\u2026":"Ce mod\xE8le n'existe plus.",!p)return;v("d-nom").textContent=p.nom,v("d-favori").textContent=_.includes(p.id)?"\u2665 Dans mes favoris":"\u2661 Ajouter aux favoris",v("d-prix").textContent=`${Fi(p.prix)} \xB7 environ ${wo(p.duree)}`,v("d-categorie").textContent=p.categorie,v("d-description").textContent=p.description,v("d-admin").hidden=!t,v("d-modifier").href="#edition/"+p.id,v("d-reserver").href="#reserver/"+p.id;let M=v("d-photo");if(M.hidden=!p.vignette,!p.vignette)return;let J=Jc.get("g"+p.id);if(M.src=J&&J.version===p.photoLe?J.url:To("v"+p.id,p.vignette),M.alt=p.nom,!(J&&J.version===p.photoLe))try{let ae=await ov(me(n,"photos",p.id));if(!ae.exists()||h!==p.id)return;M.src=To("g"+p.id,ae.data().image),Jc.get("g"+p.id).version=p.photoLe}catch{}}let re=()=>i.filter(p=>!p.fin||p.fin>=yt());function w(){let p=re();v("annonces").hidden=!p.length,v("annonces").replaceChildren(...p.map(M=>q("article",{className:"carte annonce"},q("h2",{},M.titre),q("p",{},M.texte)))),v("liste-annonces").replaceChildren(...i.map(M=>{let J=q("article",{className:"carte"},q("strong",{},M.titre),q("p",{},M.texte),q("small",{},M.fin?M.fin<yt()?"Termin\xE9e":"Visible jusqu'au "+M.fin.split("-").reverse().join("/"):"Sans date de fin"),q("a",{className:"bouton contour",target:"_blank",rel:"noopener",href:en("",`*${M.titre}*
${M.texte}

Chafa's Golden Hand : ${Eo}`)},"Partager sur WhatsApp")),ae=q("button",{type:"button",className:"lien danger"},"Supprimer");return ae.onclick=()=>Ui(ae,()=>Be(J,()=>av(me(n,"annonces",M.id)))),J.append(ae,q("p",{className:"erreur"})),J}))}function y(){let p=s,M=!(p.adresse||p.horaires||p.telephone||p.whatsapp);v("contact-vide").hidden=!M,v("presentation").hidden=!p.presentation,v("presentation").textContent=p.presentation||"";let J=[];p.adresse&&J.push(q("dt",{},"Adresse"),q("dd",{},p.adresse)),p.horaires&&J.push(q("dt",{},"Horaires"),q("dd",{},p.horaires)),p.telephone&&J.push(q("dt",{},"T\xE9l\xE9phone"),q("dd",{},Zt(p.telephone))),p.whatsapp&&J.push(q("dt",{},"WhatsApp"),q("dd",{},Zt(p.whatsapp))),v("coordonnees").hidden=M,v("coordonnees").replaceChildren(...J);let ae=(R,D,F)=>q("a",{className:"bouton"+(F?"":" contour"),href:D,target:"_blank",rel:"noopener"},R),X=[];p.whatsapp&&X.push(ae("\xC9crire sur WhatsApp",en(p.whatsapp,"Bonjour, je vous \xE9cris depuis l'application du salon."),!0)),p.telephone&&X.push(ae("Appeler le salon","tel:+"+p.telephone)),(p.carte||p.adresse)&&X.push(ae("Ouvrir dans Google Maps",p.carte||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p.adresse))),v("contact-actions").replaceChildren(...X),v("t-whatsapp").hidden=!p.whatsapp,p.whatsapp&&(v("t-whatsapp").href=en(p.whatsapp))}function I(){let p=Date.now()-6048e5;v("n-clientes").textContent=o?o.length:"\u2026",v("n-nouvelles").textContent=o?o.filter(X=>X.inscriteLe&&X.inscriteLe.toMillis()>p).length:"\u2026",v("n-modeles").textContent=r?r.length:"\u2026";let M=v("chercher").value.trim().toLocaleLowerCase("fr"),J=M.replace(/\D/g,""),ae=(o||[]).filter(X=>!M||`${X.prenom} ${X.nom}`.toLocaleLowerCase("fr").includes(M)||J&&X.telephone.includes(J));v("liste-clientes").replaceChildren(...ae.map(X=>q("article",{className:"carte"},q("strong",{},`${X.prenom} ${X.nom}`),q("p",{},Zt(X.telephone)),q("small",{},"Inscrite le "+fv(X.inscriteLe)),q("a",{className:"bouton contour",href:en(X.telephone,`Bonjour ${X.prenom}, ici Chafa's Golden Hand.`),target:"_blank",rel:"noopener"},"\xC9crire sur WhatsApp")))),v("sans-cliente").hidden=ae.length>0,v("sans-cliente").textContent=o===null?"Chargement\u2026":M?"Aucune cliente trouv\xE9e.":"Aucune cliente inscrite pour le moment."}function E(){let p=h==="nouveau"?null:(r||[]).find(M=>M.id===h);f=null,v("f-modele").reset(),v("titre-edition").textContent=p?"Modifier le mod\xE8le":"Ajouter un mod\xE8le",v("m-nom").value=(p==null?void 0:p.nom)||"",v("m-categorie").value=(p==null?void 0:p.categorie)||"",v("m-prix").value=(p==null?void 0:p.prix)??"",v("m-heures").value=p?Math.floor(p.duree/60):"",v("m-minutes").value=p?p.duree%60:"",v("m-description").value=(p==null?void 0:p.description)||"",v("m-populaire").checked=!!(p!=null&&p.populaire),v("m-apercu").hidden=!(p!=null&&p.vignette),v("m-photo-texte").textContent=p!=null&&p.vignette?"Remplacer la photo":"Choisir une photo",p!=null&&p.vignette&&(v("m-apercu").src=To("v"+p.id,p.vignette)),v("supprimer-modele").hidden=!p,v("f-modele").querySelector(".erreur").textContent=""}v("categories").replaceChildren(...zb.map(p=>q("option",{value:p}))),v("m-photo").onchange=async()=>{let p=v("m-photo").files[0];if(!p)return;let M=v("f-modele").querySelector(".erreur");M.textContent="";try{f=await _v(p),v("m-apercu").src=To("apercu",f.grande),v("m-apercu").hidden=!1,v("m-photo-texte").textContent="Remplacer la photo"}catch{f=null,M.textContent="Cette photo ne peut pas \xEAtre lue. Choisissez-en une autre."}},v("f-modele").onsubmit=p=>{p.preventDefault();let M=v("f-modele"),J=M.querySelector(".erreur"),ae=v("m-nom").value.trim(),X=v("m-categorie").value.trim(),R=Number(v("m-prix").value.replace(/[\s\u00a0\u202f.]/g,"")),D=Number(v("m-heures").value||0)*60+Number(v("m-minutes").value||0);if(!ae||!X){J.textContent="Indiquez le nom et la cat\xE9gorie.";return}if(!v("m-prix").value.trim()||!Number.isInteger(R)||R<0||R>1e7){J.textContent="Indiquez le prix en FCFA, en chiffres.";return}if(!Number.isInteger(D)||D<5||D>1440){J.textContent="Indiquez la dur\xE9e, entre 5 minutes et 24 heures.";return}let F=h==="nouveau"?null:h,ie=f;Be(M,async()=>{let H=F?me(n,"modeles",F):me(Rt(n,"modeles")),Z=Mi(n),ne={nom:ae,categorie:X,prix:R,duree:D,description:v("m-description").value.trim(),populaire:v("m-populaire").checked};F||(ne.ajouteLe=Nr()),ie&&(ne.vignette=ie.vignette,ne.photoLe=Date.now(),Z.set(me(n,"photos",H.id),{image:ie.grande})),Z.set(H,ne,{merge:!0}),await Z.commit(),m==="edition"&&location.replace("#modele/"+H.id)})},v("supprimer-modele").onclick=p=>Ui(p.currentTarget,()=>Be(v("f-modele"),async()=>{let M=Mi(n);M.delete(me(n,"modeles",h)),M.delete(me(n,"photos",h)),await M.commit(),m==="edition"&&location.replace("#modeles")})),v("f-annonce").onsubmit=p=>{p.preventDefault();let M=v("f-annonce"),J=v("a-titre").value.trim(),ae=v("a-texte").value.trim();if(!J||!ae){M.querySelector(".erreur").textContent="Indiquez le titre et le message.";return}Be(M,async()=>{await cv(Rt(n,"annonces"),{titre:J,texte:ae,fin:v("a-fin").value||"",creeLe:Nr()}),M.reset()})},v("f-infos").onsubmit=p=>{p.preventDefault();let M=v("f-infos"),J=M.querySelector(".erreur"),ae=v("i-telephone").value.trim(),X=v("i-whatsapp").value.trim(),R=v("i-carte").value.trim();if(ae&&!Lt(ae)||X&&!Lt(X)){J.textContent="V\xE9rifiez les num\xE9ros : 8 chiffres, ou l'indicatif avec +.";return}if(R&&!/^https:\/\/(www\.google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)/.test(R)){J.textContent="Collez le lien \xAB Partager \xBB de Google Maps.";return}v("infos-ok").hidden=!0,Be(M,async()=>{await zn(me(n,"salon","infos"),{presentation:v("i-presentation").value.trim(),adresse:v("i-adresse").value.trim(),horaires:v("i-horaires").value.trim(),telephone:ae?Lt(ae):"",whatsapp:X?Lt(X):"",carte:R}),v("infos-ok").hidden=!1})};function T(){for(let p of["presentation","adresse","horaires","carte"])v("i-"+p).value=s[p]||"";for(let p of["telephone","whatsapp"])v("i-"+p).value=s[p]?Zt(s[p]):""}v("f-infos").oninput=()=>{S=!0,v("infos-ok").hidden=!0},v("chercher").oninput=I;let A=(p,M)=>Cr(p,{includeMetadataChanges:!0},M,()=>{});return A(Xt(Rt(n,"modeles"),Pr("ajouteLe","desc")),p=>{if(p.empty&&p.metadata.fromCache&&r===null)return;let M=r===null;r=p.docs.map(J=>({id:J.id,...J.data()})),ee(),oe(),I(),M&&m==="edition"&&E(),e()}),A(Xt(Rt(n,"annonces"),Pr("creeLe","desc")),p=>{i=p.docs.map(M=>({id:M.id,...M.data()})),w()}),A(me(n,"salon","infos"),p=>{s=p.data()||{},e(),y(),m==="infos"&&!S&&T()}),ee(),y(),I(),{get modeles(){return r},get infos(){return s},ouvrir(p,M){m=p,h=M||null,p==="modeles"&&M==="favoris"&&(u="\u2665 Favoris"),p==="modeles"&&(G!=null&&G.fini&&(G=null),ee()),p==="modele"&&oe(),p==="edition"&&E(),p==="infos"&&(S=!1,v("infos-ok").hidden=!0,T())},changerAcces(p){t!==p&&(t=p,c==null||c(),c=null,o=null,t&&(c=A(Xt(Rt(n,"clientes"),Pr("inscriteLe","desc")),M=>{M.empty&&M.metadata.fromCache||(o=M.docs.map(J=>J.data({serverTimestamps:"estimate"})),I())})),ee(),oe(),I())}}}var $n=30,Yc=["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"],$b={attente:"En attente",confirme:"Confirm\xE9",annule:"Annul\xE9",termine:"Termin\xE9"},Mt=n=>Number(n.slice(0,2))*60+Number(n.slice(3,5)),Iv=n=>new Date(n+"T12:00:00Z").getUTCDay(),vv=(n,e)=>ve.fromDate(new Date(`${n}T${ft(e)}:00+01:00`));function Gb(n,e,t,r,i){var h;let s=(h=n==null?void 0:n.jours)==null?void 0:h[Iv(e)];if(!s)return[];let o=Math.ceil(t/$n),c=(n.blocages||[]).filter(f=>f.date===e),u=[];for(let f=s.de;f+t<=s.a;f+=$n)if(!(f<i)&&!c.some(m=>f<m.a&&f+o*$n>m.de))for(let m=0;m<n.places;m++){let _=!0;for(let S=0;S<o&&_;S++)_=!r.has(`${e}_${f+S*$n}_${m}`);if(_){u.push(f);break}}return u}function wv(n,e){let t=null,r=null,i=!1,s=null,o=null,c=[],u=[],h="",f=null,m=(R,D)=>Cr(R,{includeMetadataChanges:!0},D,()=>{});function _({id:R,date:D,minute:F,dureeMin:ie,anciens:H=[]},Z){let ne=Math.ceil(ie/$n),Q=R?me(n,"rendezvous",R):me(Rt(n,"rendezvous"));return dv(n,async Ue=>{for(let vt=0;vt<t.places;vt++){let nn=Array.from({length:ne},(Ie,rn)=>`${D}_${F+rn*$n}_${vt}`),Pt=await Promise.all(nn.map(Ie=>Ue.get(me(n,"creneaux",Ie))));if(!Pt.every(Ie=>!Ie.exists()||Ie.data().rdv===Q.id))continue;H.filter(Ie=>!nn.includes(Ie)).forEach(Ie=>Ue.delete(me(n,"creneaux",Ie))),Pt.filter(Ie=>!Ie.exists()).forEach(Ie=>Ue.set(Ie.ref,{date:D,rdv:Q.id}));let _e={...Z,date:D,minute:F,debut:vv(D,F),creneaux:nn};return R?Ue.update(Q,_e):Ue.set(Q,{..._e,creeLe:Nr()}),Q.id}throw Object.assign(new Error("pris"),{code:"pris"})})}function S(R,D){let F=Mi(n);return F.update(me(n,"rendezvous",R.id),D),R.creneaux.forEach(ie=>F.delete(me(n,"creneaux",ie))),F.commit()}function k(R){let D=q("div",{className:"filtres"}),F=q("div",{className:"heures"});R.append(q("p",{className:"etiquette"},"Jour"),D,q("p",{className:"etiquette"},"Heure"),F);let ie={dureeMin:0,ignorer:null},H=null,Z=null,ne=null,Q=null,Ue=null,vt=()=>{let _e=bf();return H===_e.date?_e.minute+(dt?0:60):0};function nn(){Ue!==H&&(Q==null||Q(),Ue=H,ne=null,Q=H&&m(Xt(Rt(n,"creneaux"),yo("date","==",H)),_e=>{_e.empty&&_e.metadata.fromCache&&ne===null||(ne=new Set(_e.docs.filter(Ie=>Ie.data().rdv!==ie.ignorer).map(Ie=>Ie.id)),Pt())}))}function Pt(){var rn;let _e=[];for(let Xe=0;Xe<60&&_e.length<30;Xe++){let it=mv(yt(),Xe),Kn=(rn=t==null?void 0:t.jours)==null?void 0:rn[Iv(it)];Kn&&!(t.blocages||[]).some(Dr=>Dr.date===it&&Dr.de<=Kn.de&&Dr.a>=Kn.a)&&_e.push(it)}if(_e.includes(H)||(H=_e[0]||null,Z=null),D.replaceChildren(..._e.map(Xe=>{let it=q("button",{type:"button",onclick:()=>{H=Xe,Z=null,nn(),Pt()}},pv(Xe));return it.setAttribute("aria-pressed",String(Xe===H)),it})),!H||!ie.dureeMin||ne===null){F.replaceChildren(q("p",{className:"petit"},H?ie.dureeMin?"Chargement\u2026":"Choisissez d'abord une prestation.":"Aucun jour ouvert."));return}let Ie=Gb(t,H,ie.dureeMin,ne,vt());Ie.includes(Z)||(Z=null),F.replaceChildren(...Ie.length?Ie.map(Xe=>{let it=q("button",{type:"button",onclick:()=>{Z=Xe,Pt()}},ft(Xe));return it.setAttribute("aria-pressed",String(Xe===Z)),it}):[q("p",{className:"petit"},"Complet ce jour-l\xE0. Choisissez un autre jour.")])}return{regler(_e){_e.ignorer!==void 0&&_e.ignorer!==ie.ignorer&&(Ue=null),ie={...ie,..._e},_e.date&&(H=_e.date,Z=_e.minute??null),Pt(),nn(),Pt()},arreter(){Q==null||Q(),Q=null,Ue=null},get choix(){return H&&Z!==null?{date:H,minute:Z}:null}}}let V=k(v("r-choix")),O=k(v("n-choix")),G=k(v("d-choix")),$=(R,D)=>{R.replaceChildren(q("option",{value:""},"Choisir une prestation"),...(e.modeles||[]).map(F=>q("option",{value:F.id},`${F.nom} \u2014 ${Fi(F.prix)}`))),R.value=(e.modeles||[]).some(F=>F.id===D)?D:""},B=R=>(e.modeles||[]).find(D=>D.id===R),ee=R=>R?`${Fi(R.prix)} \xB7 environ ${wo(R.duree)}`:"";function oe(){let R=t&&t.jours&&Object.keys(t.jours).length&&(e.modeles||[]).length;if(v("r-ferme").hidden=!!R,v("r-ferme").textContent=t===null||e.modeles===null?"Chargement\u2026":"La r\xE9servation en ligne n'est pas encore ouverte. Contactez le salon.",v("f-reserver").hidden=!R,v("r-connexion").hidden=!!(r!=null&&r.fiche),v("r-envoyer").hidden=!(r!=null&&r.fiche),!R)return;$(v("r-modele"),v("r-modele").value||f);let D=B(v("r-modele").value);v("r-resume").textContent=ee(D),V.regler({dureeMin:(D==null?void 0:D.duree)||0})}v("r-modele").onchange=oe,v("f-reserver").onsubmit=R=>{R.preventDefault();let D=v("f-reserver"),F=B(v("r-modele").value),ie=V.choix;if(r!=null&&r.fiche){if(!F||!ie){D.querySelector(".erreur").textContent="Choisissez la prestation, le jour et l'heure.";return}Be(D,async()=>{await _({...ie,dureeMin:F.duree},{uid:r.uid,cliente:`${r.fiche.prenom} ${r.fiche.nom}`,telephone:r.fiche.telephone,modeleId:F.id,modele:F.nom,prix:F.prix,duree:F.duree,note:v("r-note").value.trim(),statut:"attente"}),D.reset(),v("envoyee").hidden=!1,location.hash="#agenda"})}};let re=R=>[q("span",{className:"statut "+R.statut},$b[R.statut]),q("strong",{},`${tn(R.date)} \xE0 ${ft(R.minute)}`)];function w(){v("m-connexion").hidden=!!r,v("m-vide").hidden=!r||s!==null&&s.length>0,v("m-vide").textContent=s===null?"Chargement\u2026":"Vous n'avez pas encore de rendez-vous.";let R=ve.now().toMillis(),D=ne=>["attente","confirme"].includes(ne.statut)&&ne.debut.toMillis()>R,F=s||[],ie=F.filter(D).sort((ne,Q)=>ne.debut.toMillis()-Q.debut.toMillis()),H=F.filter(ne=>!D(ne)).sort((ne,Q)=>Q.debut.toMillis()-ne.debut.toMillis()),Z=ne=>{let Q=q("article",{className:"carte rdv"},...re(ne),q("p",{},ne.modele),q("small",{},ee(ne)));if(D(ne)){e.infos.whatsapp&&Q.append(q("a",{className:"bouton contour",target:"_blank",rel:"noopener",href:en(e.infos.whatsapp,`Bonjour, j'ai demand\xE9 un rendez-vous pour ${ne.modele} le ${tn(ne.date)} \xE0 ${ft(ne.minute)}. ${ne.cliente}`)},"\xC9crire au salon"));let Ue=q("button",{type:"button",className:"lien danger"},"Annuler ce rendez-vous");Ue.onclick=()=>Ui(Ue,()=>Be(Q,()=>S(ne,{statut:"annule",annulePar:"cliente"}))),Q.append(Ue,q("p",{className:"erreur"}))}else B(ne.modeleId)&&Q.append(q("a",{className:"bouton contour",href:"#reserver/"+ne.modeleId},"R\xE9server \xE0 nouveau"));return Q};v("m-avenir").replaceChildren(...ie.map(Z)),v("m-historique").hidden=!H.length,v("m-passes").replaceChildren(...H.map(Z))}function y(R){let D=q("article",{className:"carte rdv"},...re(R),q("p",{},`${R.cliente} \u2014 ${R.modele}`),q("small",{},`${ee(R)}${R.telephone?" \xB7 "+Zt(R.telephone):""}`));R.note&&D.append(q("p",{className:"note"},R.note)),R.statut==="annule"&&R.annulePar==="cliente"&&D.append(q("p",{className:"petit"},"Annul\xE9 par la cliente"));let F=(H,Z,ne)=>{let Q=q("button",{type:"button",className:Z},H);Q.onclick=()=>ne(Q),D.append(Q)},ie=me(n,"rendezvous",R.id);if(R.statut==="attente"&&F("Confirmer","bouton",()=>Be(D,()=>vo(ie,{statut:"confirme"}))),R.statut==="confirme"&&R.date<=yt()&&F("Marquer termin\xE9","bouton",()=>Be(D,()=>vo(ie,{statut:"termine"}))),R.telephone&&R.statut!=="termine"){let H={attente:`Bonjour ${R.cliente}, nous avons bien re\xE7u votre demande pour ${R.modele} le ${tn(R.date)} \xE0 ${ft(R.minute)}.`,confirme:`Bonjour ${R.cliente}, votre rendez-vous est confirm\xE9 : ${R.modele}, le ${tn(R.date)} \xE0 ${ft(R.minute)}. \xC0 bient\xF4t ! Chafa's Golden Hand`,annule:`Bonjour ${R.cliente}, votre rendez-vous du ${tn(R.date)} \xE0 ${ft(R.minute)} est annul\xE9. \xC9crivez-nous pour choisir une autre date. Chafa's Golden Hand`}[R.statut];D.append(q("a",{className:"bouton contour",target:"_blank",rel:"noopener",href:en(R.telephone,H)},"Pr\xE9venir sur WhatsApp"))}return["attente","confirme"].includes(R.statut)&&(D.append(q("a",{className:"lien",href:"#deplacer/"+R.id},"D\xE9placer")),F(R.statut==="attente"?"Refuser":"Annuler","lien danger",H=>Ui(H,()=>Be(D,()=>S(R,{statut:"annule",annulePar:"salon"}))))),D.append(q("p",{className:"erreur"})),D}function I(){let R=o||[],D=R.filter(Q=>Q.statut==="attente"),F=R.filter(Q=>Q.statut==="confirme"),ie=R.filter(Q=>Q.date===yt()&&["confirme","termine"].includes(Q.statut));v("n-jour").textContent=o?ie.length:"\u2026",v("n-attente").textContent=o?D.length:"\u2026",v("n-confirmes").textContent=o?F.length:"\u2026",dt&&(document.title=(D.length?`(${D.length}) `:"")+"Espace salon"),v("s-vide").hidden=o!==null&&R.some(Q=>Q.statut!=="annule"),v("s-vide").textContent=o===null?"Chargement\u2026":"Aucun rendez-vous pr\xE9vu.",v("s-attente").replaceChildren(...D.length?[q("h2",{},"\xC0 confirmer"),...D.map(y)]:[]);let H=[],Z="";for(let Q of R.filter(Ue=>["confirme","termine"].includes(Ue.statut)))Q.date!==Z&&(Z=Q.date,H.push(q("h2",{},Q.date===yt()?"Aujourd'hui":tn(Q.date)))),H.push(y(Q));v("s-agenda").replaceChildren(...H);let ne=[...R.filter(Q=>Q.statut==="annule"),...c];v("s-historique").hidden=!ne.length,v("s-passes").replaceChildren(...ne.map(y))}function E(){let R=!!(t!=null&&t.jours&&Object.keys(t.jours).length);if(v("n-ferme").hidden=R,v("f-nouveau").hidden=!R,!R)return;$(v("n-modele"),v("n-modele").value);let D=B(v("n-modele").value);v("n-resume").textContent=ee(D),O.regler({dureeMin:(D==null?void 0:D.duree)||0})}v("n-modele").onchange=E,v("f-nouveau").onsubmit=R=>{R.preventDefault();let D=v("f-nouveau"),F=D.querySelector(".erreur"),ie=B(v("n-modele").value),H=O.choix,Z=v("n-nom").value.trim(),ne=v("n-tel").value.trim();if(!Z){F.textContent="Indiquez le nom de la cliente.";return}if(ne&&!Lt(ne)){F.textContent="V\xE9rifiez le num\xE9ro : 8 chiffres, ou l'indicatif avec +.";return}if(!ie||!H){F.textContent="Choisissez la prestation, le jour et l'heure.";return}Be(D,async()=>{await _({...H,dureeMin:ie.duree},{uid:"",cliente:Z,telephone:ne?Lt(ne):"",modeleId:ie.id,modele:ie.nom,prix:ie.prix,duree:ie.duree,note:"",statut:"confirme"}),D.reset(),location.hash="#planning"})};function T(R){let D=(o||[]).concat(c).find(F=>F.id===f);if(v("f-deplacer").hidden=!D,!D){v("d-quoi").textContent=o===null?"Chargement\u2026":"Ce rendez-vous n'existe plus.";return}v("d-quoi").textContent=`${D.cliente} \u2014 ${D.modele}. Actuellement ${tn(D.date)} \xE0 ${ft(D.minute)}.`,G.regler({dureeMin:D.duree,ignorer:D.id,...R?{date:D.date}:{}})}v("f-deplacer").onsubmit=R=>{R.preventDefault();let D=v("f-deplacer"),F=(o||[]).concat(c).find(H=>H.id===f),ie=G.choix;if(!F||!ie){D.querySelector(".erreur").textContent="Choisissez la nouvelle heure.";return}Be(D,async()=>{await _({id:F.id,...ie,dureeMin:F.duree,anciens:F.creneaux},{statut:"confirme"}),location.hash="#planning"})},v("h-jours").replaceChildren(...[1,2,3,4,5,6,0].map(R=>q("div",{className:"jour"},q("label",{className:"case"},q("input",{type:"checkbox",id:"h-"+R}),Yc[R]),q("input",{type:"time",id:`h-${R}-de`,step:1800,ariaLabel:Yc[R]+", ouverture"}),q("input",{type:"time",id:`h-${R}-a`,step:1800,ariaLabel:Yc[R]+", fermeture"}))));function A(){var R;for(let D=0;D<7;D++){let F=(R=t==null?void 0:t.jours)==null?void 0:R[D];v("h-"+D).checked=!!F,v(`h-${D}-de`).value=ft(F?F.de:540),v(`h-${D}-a`).value=ft(F?F.a:1140)}v("h-places").value=(t==null?void 0:t.places)||1,v("horaires-ok").hidden=!0}function p(){let R=((t==null?void 0:t.blocages)||[]).filter(D=>D.date>=yt()).sort((D,F)=>D.date.localeCompare(F.date)||D.de-F.de);v("b-liste").replaceChildren(...R.map(D=>{let F=q("article",{className:"carte"},q("strong",{},tn(D.date)),q("p",{},D.de===0&&D.a===1440?"Toute la journ\xE9e":`De ${ft(D.de)} \xE0 ${ft(D.a)}`)),ie=q("button",{type:"button",className:"lien danger"},"D\xE9bloquer");return ie.onclick=()=>Be(F,()=>zn(me(n,"salon","agenda"),{blocages:t.blocages.filter(H=>H!==D)},{merge:!0})),F.append(ie,q("p",{className:"erreur"})),F}))}v("f-horaires").oninput=()=>{v("horaires-ok").hidden=!0},v("f-horaires").onsubmit=R=>{R.preventDefault();let D=v("f-horaires"),F=D.querySelector(".erreur"),ie={};for(let Z=0;Z<7;Z++){if(!v("h-"+Z).checked)continue;let ne=v(`h-${Z}-de`).value,Q=v(`h-${Z}-a`).value;if(!ne||!Q||Mt(ne)%$n||Mt(Q)%$n||Mt(Q)<=Mt(ne)){F.textContent=`${Yc[Z]} : choisissez des heures rondes ou des demi-heures, avec la fermeture apr\xE8s l'ouverture.`;return}ie[Z]={de:Mt(ne),a:Mt(Q)}}let H=Number(v("h-places").value);if(!Number.isInteger(H)||H<1||H>10){F.textContent="Indiquez entre 1 et 10 clientes en m\xEAme temps.";return}Be(D,async()=>{await zn(me(n,"salon","agenda"),{jours:ie,places:H,blocages:(t==null?void 0:t.blocages)||[]}),v("horaires-ok").hidden=!1})},v("f-bloquer").onsubmit=R=>{R.preventDefault();let D=v("f-bloquer"),F=D.querySelector(".erreur"),ie=v("b-date").value,H=v("b-de").value,Z=v("b-a").value;if(!ie||ie<yt()){F.textContent="Choisissez une date \xE0 venir.";return}if(!H!=!Z||H&&Mt(Z)<=Mt(H)){F.textContent="Indiquez le d\xE9but et la fin, ou laissez les deux vides.";return}Be(D,async()=>{let ne={date:ie,de:H?Mt(H):0,a:Z?Mt(Z):1440};await zn(me(n,"salon","agenda"),{blocages:[...((t==null?void 0:t.blocages)||[]).filter(Q=>Q.date>=yt()),ne]},{merge:!0}),D.reset()})};function M(){var D;let R={"g-horaires":!!(t!=null&&t.jours&&Object.keys(t.jours).length),"g-infos":!!(e.infos.adresse&&e.infos.whatsapp),"g-modele":!!((D=e.modeles)!=null&&D.length)};for(let[F,ie]of Object.entries(R))v(F).className=ie?"fait":"";v("guide").hidden=!i||t===null||e.modeles===null||Object.values(R).every(Boolean)}v("voir-clientes").href=Eo,v("partager").href=en("",`Bonjour ! D\xE9couvrez nos mod\xE8les et prenez rendez-vous en ligne : ${Eo}
Chafa's Golden Hand`);let J=R=>({id:R.id,...R.data({serverTimestamps:"estimate"})}),ae=!1;m(me(n,"salon","agenda"),R=>{!R.exists()&&R.metadata.fromCache||(t=R.data()||{},h==="horaires"&&!ae&&A(),ae=!0,p(),M(),h==="reserver"&&oe(),h==="nouveau"&&E(),h==="deplacer"&&T())});function X(){if(u.forEach(R=>R()),u=[],s=null,o=null,c=[],i){let R=vv(yt(),0),D=Rt(n,"rendezvous");u.push(m(Xt(D,yo("debut",">=",R),Pr("debut")),F=>{F.empty&&F.metadata.fromCache||(o=F.docs.map(J),I(),h==="deplacer"&&!v("f-deplacer").dataset.occupe&&T())})),u.push(m(Xt(D,yo("debut","<",R),Pr("debut","desc"),iv(100)),F=>{c=F.docs.map(J),I()}))}else r&&!dt&&u.push(m(Xt(Rt(n,"rendezvous"),yo("uid","==",r.uid)),R=>{R.empty&&R.metadata.fromCache||(s=R.docs.map(J),w())}));w(),I()}return X(),{ouvrir(R,D){h=R,f=D||null,V.arreter(),O.arreter(),G.arreter(),R!=="agenda"&&(v("envoyee").hidden=!0),R==="reserver"&&(v("r-modele").value=f||"",oe()),R==="nouveau"&&E(),R==="deplacer"&&T(!0),R==="horaires"&&(A(),p())},changerCompte(R,D){let F=(r==null?void 0:r.uid)!==R;r=R?{uid:R,fiche:D||null}:null,F&&X(),h==="reserver"&&oe()},changerAcces(R){i!==R&&(i=R,X(),M())},salonChange(){M(),w(),h==="reserver"&&oe(),h==="nouveau"&&E()}}}var Tv="chafas-golden-hand.firebaseapp.com",bv=nm({apiKey:"AIzaSyDrQWC1540YchFBAwod-Vx_gZwe3v9KGY8",authDomain:Tv,projectId:"chafas-golden-hand",messagingSenderId:"812206771176",appId:"1:812206771176:web:3962efee6665dd7906325d"}),Wn=_l(bv,{persistence:[Sl,Al]}),qi=Zy(bv,{localCache:lv({tabManager:hv()})});location.hostname==="localhost"&&(yl(Wn,"http://localhost:9099",{disableWarnings:!0}),Xy(qi,"localhost",8080));var Wb="Connexion Internet trop faible. R\xE9essayez.",Gn=null,Sf=yv(qi,()=>Gn==null?void 0:Gn.salonChange());Gn=wv(qi,Sf);var Ev=dt?{gestion:"gestion",planning:"planning",nouveau:"planning",deplacer:"planning",modeles:"modeles",modele:"modeles",edition:"modeles",clientes:"clientes",annonce:"gestion",infos:"gestion",horaires:"gestion",profil:"profil"}:{accueil:"accueil",modeles:"modeles",modele:"modeles",reserver:"agenda",agenda:"agenda",contact:"contact",profil:"profil"},Kb=dt?"gestion":"accueil",tu=null,Av=null,Xc="",nu="";function ru(){let[n,e]=location.hash.slice(1).split("/"),t=n in Ev?n:Kb,i=dt&&t!=="profil"&&!tu?Av===!1?"profil":"reserve":t;v("reserve-texte").textContent=tu===null?"Chargement\u2026":"Votre compte est cr\xE9\xE9. Il reste \xE0 l'activer : pr\xE9venez la personne qui g\xE8re l'application. Cette page s'ouvrira ensuite toute seule.",document.querySelectorAll("main > section").forEach(o=>{o.hidden=o.id!==i}),document.querySelectorAll("nav a").forEach(o=>{o.hash==="#"+Ev[i==="profil"?"profil":t]?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current")});let s=i+"/"+(e||"");s!==Xc&&(i==="profil"&&Xc.startsWith("reserver")?nu="#"+Xc:i!=="profil"&&(nu=""),Xc=s,Sf.ouvrir(i,e),Gn.ouvrir(i,e),scrollTo(0,0))}function Af(n){tu!==n&&(tu=n,Sf.changerAcces(dt&&!!n),Gn.changerAcces(dt&&!!n),v("proprietaire").hidden=!n,ru())}addEventListener("hashchange",ru);ru();var bo=!1,tt=null,eu=!1,Zc=[];function ji(n){for(let e of["attente","acces","nommer","f-mdp","connectee"])v(e).hidden=e!==n}function Ye(n){v("erreur").textContent=n||"",v("erreur").hidden=!n}function Rf(n){bo=n,v("titre-acces").textContent=v("envoyer").textContent=n?"Cr\xE9er mon compte":"Se connecter",v("noms").hidden=v("aide-mdp").hidden=!n,v("oublie").hidden=n,v("changer").textContent=n?"J'ai d\xE9j\xE0 un compte":dt?"Premi\xE8re fois ? Cr\xE9er mon compte":"Nouvelle cliente ? Cr\xE9er un compte",v("oublie").textContent=dt?"Mot de passe oubli\xE9 ? Contactez la personne qui g\xE8re l'application.":"Mot de passe oubli\xE9 ? Contactez le salon.",v("mdp").autocomplete=n?"new-password":"current-password",v("mdp").value="",Ye()}function Sv(n){switch(n.code){case"auth/email-already-in-use":return"Ce num\xE9ro a d\xE9j\xE0 un compte. Connectez-vous.";case"auth/invalid-credential":case"auth/user-not-found":case"auth/wrong-password":return"Num\xE9ro ou mot de passe incorrect.";case"actuel":return"Le mot de passe actuel est incorrect.";case"auth/weak-password":return"Choisissez un mot de passe plus long.";case"auth/too-many-requests":return"Trop d'essais. Attendez quelques minutes.";case"auth/network-request-failed":case"unavailable":case"delai":return Wb;default:return"Une erreur est survenue. R\xE9essayez dans un instant."}}async function Pf(n){if(eu)return;eu=!0,Ye();let e=document.querySelectorAll("#profil button");e.forEach(r=>{r.disabled=!0});let t;try{await Promise.race([n(),new Promise((r,i)=>{t=setTimeout(()=>i({code:"delai"}),3e4)})])}catch(r){Ye(Sv(r))}finally{clearTimeout(t),eu=!1,e.forEach(r=>{r.disabled=!1}),Wn.currentUser&&tt===!1&&Ao()}}async function Rv(n,e){let t=Wn.currentUser,r={prenom:n.trim().slice(0,60),nom:e.trim().slice(0,60)},i=me(qi,"clientes",t.uid);tt?await vo(i,r):await zn(i,{...r,telephone:t.email.split("@")[0],inscriteLe:Nr()})}function Ao(){if(!tt){ji(eu?"attente":"nommer"),v("titre-nommer").textContent="Terminez votre inscription",v("annuler").hidden=!0;return}v("bonjour").textContent="Bonjour "+tt.prenom,v("v-nom").textContent=tt.prenom+" "+tt.nom,v("v-tel").textContent=Zt(tt.telephone),v("v-date").textContent=tt.inscriteLe?tt.inscriteLe.toDate().toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"",ji("connectee")}Tl(Wn,n=>{if(Zc.forEach(r=>r()),Zc=[],tt=null,Av=!!n,Gn.changerCompte(n==null?void 0:n.uid,null),Af(n?null:!1),ru(),!n){ji("acces");return}v("mdp").value="",ji("attente");let e={includeMetadataChanges:!0},t="";Zc.push(Cr(me(qi,"clientes",n.uid),e,r=>{if(!r.exists()&&r.metadata.fromCache)return;let i=JSON.stringify(r.data({serverTimestamps:"estimate"})||null);i!==t&&(t=i,tt=r.exists()?r.data({serverTimestamps:"estimate"}):!1,Gn.changerCompte(n.uid,tt),Ao(),tt&&nu&&(location.hash=nu))},r=>Ye(Sv(r)))),Zc.push(Cr(me(qi,"admins",n.uid),e,r=>{(r.exists()||!r.metadata.fromCache)&&Af(r.exists())},()=>Af(!1)))});v("changer").onclick=()=>Rf(!bo);v("voir-mdp").onclick=()=>{let n=v("mdp").type==="password";v("mdp").type=n?"text":"password",v("voir-mdp").textContent=n?"Cacher":"Voir"};v("acces").onsubmit=n=>{n.preventDefault();let e=Lt(v("numero").value),t=v("mdp").value;if(bo&&(!v("prenom").value.trim()||!v("nom").value.trim()))return Ye("Indiquez votre pr\xE9nom et votre nom.");if(!e)return Ye("V\xE9rifiez le num\xE9ro : 8 chiffres, ou l'indicatif du pays avec +.");if(bo&&t.length<6)return Ye("Le mot de passe doit avoir au moins 6 caract\xE8res.");if(!t)return Ye("Indiquez votre mot de passe.");let r=e+"@"+Tv;Pf(async()=>{bo?(await Il(Wn,r,t),await Rv(v("prenom").value,v("nom").value)):await wl(Wn,r,t)})};v("modifier").onclick=()=>{Ye(),v("titre-nommer").textContent="Modifier mon nom",v("prenom2").value=tt.prenom,v("nom2").value=tt.nom,v("annuler").hidden=!1,ji("nommer")};v("ouvrir-mdp").onclick=()=>{Ye(),v("mdp-ok").hidden=!0,v("f-mdp").reset(),ji("f-mdp")};v("annuler-mdp").onclick=()=>{Ye(),Ao()};v("f-mdp").onsubmit=n=>{n.preventDefault();let e=v("mdp-actuel").value,t=v("mdp-nouveau").value;if(!e)return Ye("Indiquez votre mot de passe actuel.");if(t.length<6)return Ye("Le nouveau mot de passe doit avoir au moins 6 caract\xE8res.");if(t===e)return Ye("Choisissez un mot de passe diff\xE9rent.");Pf(async()=>{let r=Wn.currentUser;try{await vl(r,$t.credential(r.email,e))}catch(i){throw i.code==="auth/invalid-credential"||i.code==="auth/wrong-password"?{code:"actuel"}:i}await El(r,t),v("f-mdp").reset(),Ao(),v("mdp-ok").hidden=!1})};v("annuler").onclick=()=>{Ye(),Ao()};v("nommer").onsubmit=n=>{if(n.preventDefault(),!v("prenom2").value.trim()||!v("nom2").value.trim())return Ye("Indiquez votre pr\xE9nom et votre nom.");Pf(()=>Rv(v("prenom2").value,v("nom2").value))};document.querySelectorAll(".quitter").forEach(n=>{n.onclick=()=>{Rf(!1),bl(Wn)}});Rf(!1);})();
/*! Bundled license information:

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/util/dist/index.esm2017.js:
  (**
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
   *)

@firebase/component/dist/esm/index.esm2017.js:
  (**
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
   *)

@firebase/logger/dist/esm/index.esm2017.js:
  (**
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
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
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
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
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
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

firebase/app/dist/esm/index.esm.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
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
   *)
  (**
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
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
  *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law | agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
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
   *)
*/
