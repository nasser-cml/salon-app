(()=>{var Rp=()=>{};var Dp=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},eI=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],o=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],o=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},Np={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],o=i+1<n.length,c=o?n[i+1]:0,u=i+2<n.length,h=u?n[i+2]:0,p=s>>2,m=(s&3)<<4|c>>4,y=(c&15)<<2|h>>6,S=h&63;u||(S=64,o||(y=64)),r.push(t[p],t[m],t[y],t[S])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Dp(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):eI(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let m=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||m==null)throw new bu;let y=s<<2|c>>4;if(r.push(y),h!==64){let S=c<<4&240|h>>2;if(r.push(S),m!==64){let k=h<<6&192|m;r.push(k)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},bu=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},tI=function(n){let e=Dp(n);return Np.encodeByteArray(e,!0)},ns=function(n){return tI(n).replace(/\./g,"")},jo=function(n){try{return Np.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Su(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var nI=()=>Su().__FIREBASE_DEFAULTS__,rI=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},iI=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&jo(n[1]);return e&&JSON.parse(e)},Ru=()=>{try{return Rp()||nI()||rI()||iI()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}};var kp=()=>{var n;return(n=Ru())===null||n===void 0?void 0:n.config},Op=n=>{var e;return(e=Ru())===null||e===void 0?void 0:e[`_${n}`]};var qo=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function qt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function rs(n){return(await fetch(n,{credentials:"include"})).ok}function xp(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[ns(JSON.stringify(t)),ns(JSON.stringify(o)),""].join(".")}var ts={};function sI(){let n={prod:[],emulator:[]};for(let e of Object.keys(ts))ts[e]?n.emulator.push(e):n.prod.push(e);return n}function oI(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var Pp=!1;function Bo(n,e){if(typeof window>"u"||typeof document>"u"||!qt(window.location.host)||ts[n]===e||ts[n]||Pp)return;ts[n]=e;function t(y){return`__firebase__banner__${y}`}let r="__firebase__banner",s=sI().prod.length>0;function o(){let y=document.getElementById(r);y&&y.remove()}function c(y){y.style.display="flex",y.style.background="#7faaf0",y.style.position="fixed",y.style.bottom="5px",y.style.left="5px",y.style.padding=".5em",y.style.borderRadius="5px",y.style.alignItems="center"}function u(y,S){y.setAttribute("width","24"),y.setAttribute("id",S),y.setAttribute("height","24"),y.setAttribute("viewBox","0 0 24 24"),y.setAttribute("fill","none"),y.style.marginLeft="-6px"}function h(){let y=document.createElement("span");return y.style.cursor="pointer",y.style.marginLeft="16px",y.style.fontSize="24px",y.innerHTML=" &times;",y.onclick=()=>{Pp=!0,o()},y}function p(y,S){y.setAttribute("id",S),y.innerText="Learn more",y.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",y.setAttribute("target","__blank"),y.style.paddingLeft="5px",y.style.textDecoration="underline"}function m(){let y=oI(r),S=t("text"),k=document.getElementById(S)||document.createElement("span"),V=t("learnmore"),O=document.getElementById(V)||document.createElement("a"),Q=t("preprendIcon"),z=document.getElementById(Q)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(y.created){let j=y.element;c(j),p(O,V);let X=h();u(z,Q),j.append(z,k,O,X),document.body.appendChild(j)}s?(k.innerText="Preview backend disconnected.",z.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(z.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,k.innerText="Preview backend running in this workspace."),k.setAttribute("id",S)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}function Ne(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Vp(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ne())}function Lp(){var n;let e=(n=Ru())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Mp(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Fp(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Up(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function qp(){let n=Ne();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Pu(){return!Lp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Cu(){return!Lp()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function zo(){try{return typeof indexedDB=="object"}catch{return!1}}function jp(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var aI="FirebaseError",st=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=aI,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ut.prototype.create)}},Ut=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?cI(s,r):"Error",c=`${this.serviceName}: ${o} (${i}).`;return new st(i,c,r)}};function cI(n,e){return n.replace(uI,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var uI=/\{\$([^}]+)}/g;function It(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],o=e[i];if(Cp(s)&&Cp(o)){if(!It(s,o))return!1}else if(s!==o)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function Cp(n){return n!==null&&typeof n=="object"}function $o(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Lr(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Mr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Bp(n,e){let t=new Au(n,e);return t.subscribe.bind(t)}var Au=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");lI(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Tu),i.error===void 0&&(i.error=Tu),i.complete===void 0&&(i.complete=Tu);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function lI(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Tu(){}var Hb=4*60*60*1e3;function ye(n){return n&&n._delegate?n._delegate:n}var dt=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Xn="[DEFAULT]";var Du=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new qo;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(dI(e))try{this.getOrInitializeService({instanceIdentifier:Xn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Xn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Xn){return this.instances.has(e)}getOptions(e=Xn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&o.resolve(i)}return i}onInit(e,t){var r;let i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);let o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:hI(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Xn){return this.component?this.component.multipleInstances?e:Xn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function hI(n){return n===Xn?void 0:n}function dI(n){return n.instantiationMode==="EAGER"}var Go=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Du(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var fI=[],se;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(se||(se={}));var pI={debug:se.DEBUG,verbose:se.VERBOSE,info:se.INFO,warn:se.WARN,error:se.ERROR,silent:se.SILENT},mI=se.INFO,gI={[se.DEBUG]:"log",[se.VERBOSE]:"log",[se.INFO]:"info",[se.WARN]:"warn",[se.ERROR]:"error"},_I=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=gI[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},cn=class{constructor(e){this.name=e,this._logLevel=mI,this._logHandler=_I,this._userLogHandler=null,fI.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in se))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?pI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,se.DEBUG,...e),this._logHandler(this,se.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,se.VERBOSE,...e),this._logHandler(this,se.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,se.INFO,...e),this._logHandler(this,se.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,se.WARN,...e),this._logHandler(this,se.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,se.ERROR,...e),this._logHandler(this,se.ERROR,...e)}};var yI=(n,e)=>e.some(t=>n instanceof t),zp,$p;function vI(){return zp||(zp=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function II(){return $p||($p=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Gp=new WeakMap,ku=new WeakMap,Wp=new WeakMap,Nu=new WeakMap,xu=new WeakMap;function wI(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",o)},s=()=>{t(Pt(n.result)),i()},o=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Gp.set(t,n)}).catch(()=>{}),xu.set(e,n),e}function EI(n){if(ku.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",o),n.removeEventListener("abort",o)},s=()=>{t(),i()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",o),n.addEventListener("abort",o)});ku.set(n,e)}var Ou={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return ku.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Wp.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Pt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Kp(n){Ou=n(Ou)}function TI(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Wo(this),e,...t);return Wp.set(r,e.sort?e.sort():[e]),Pt(r)}:II().includes(n)?function(...e){return n.apply(Wo(this),e),Pt(Gp.get(this))}:function(...e){return Pt(n.apply(Wo(this),e))}}function bI(n){return typeof n=="function"?TI(n):(n instanceof IDBTransaction&&EI(n),yI(n,vI())?new Proxy(n,Ou):n)}function Pt(n){if(n instanceof IDBRequest)return wI(n);if(Nu.has(n))return Nu.get(n);let e=bI(n);return e!==n&&(Nu.set(n,e),xu.set(e,n)),e}var Wo=n=>xu.get(n);function Qp(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let o=indexedDB.open(n,e),c=Pt(o);return r&&o.addEventListener("upgradeneeded",u=>{r(Pt(o.result),u.oldVersion,u.newVersion,Pt(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var AI=["get","getKey","getAll","getAllKeys","count"],SI=["put","add","delete","clear"],Vu=new Map;function Hp(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Vu.get(e))return Vu.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=SI.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||AI.includes(t)))return;let s=async function(o,...c){let u=this.transaction(o,i?"readwrite":"readonly"),h=u.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return Vu.set(e,s),s}Kp(n=>({...n,get:(e,t,r)=>Hp(e,t)||n.get(e,t,r),has:(e,t)=>!!Hp(e,t)||n.has(e,t)}));var Mu=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(RI(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function RI(n){let e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}var Fu="@firebase/app",Jp="0.13.2";var jt=new cn("@firebase/app"),PI="@firebase/app-compat",CI="@firebase/analytics-compat",DI="@firebase/analytics",NI="@firebase/app-check-compat",kI="@firebase/app-check",OI="@firebase/auth",xI="@firebase/auth-compat",VI="@firebase/database",LI="@firebase/data-connect",MI="@firebase/database-compat",FI="@firebase/functions",UI="@firebase/functions-compat",qI="@firebase/installations",jI="@firebase/installations-compat",BI="@firebase/messaging",zI="@firebase/messaging-compat",$I="@firebase/performance",GI="@firebase/performance-compat",WI="@firebase/remote-config",KI="@firebase/remote-config-compat",HI="@firebase/storage",QI="@firebase/storage-compat",JI="@firebase/firestore",YI="@firebase/ai",XI="@firebase/firestore-compat",ZI="firebase",ew="11.10.0";var tw="[DEFAULT]",nw={[Fu]:"fire-core",[PI]:"fire-core-compat",[DI]:"fire-analytics",[CI]:"fire-analytics-compat",[kI]:"fire-app-check",[NI]:"fire-app-check-compat",[OI]:"fire-auth",[xI]:"fire-auth-compat",[VI]:"fire-rtdb",[LI]:"fire-data-connect",[MI]:"fire-rtdb-compat",[FI]:"fire-fn",[UI]:"fire-fn-compat",[qI]:"fire-iid",[jI]:"fire-iid-compat",[BI]:"fire-fcm",[zI]:"fire-fcm-compat",[$I]:"fire-perf",[GI]:"fire-perf-compat",[WI]:"fire-rc",[KI]:"fire-rc-compat",[HI]:"fire-gcs",[QI]:"fire-gcs-compat",[JI]:"fire-fst",[XI]:"fire-fst-compat",[YI]:"fire-vertex","fire-js":"fire-js",[ZI]:"fire-js-all"};var Uu=new Map,rw=new Map,qu=new Map;function Yp(n,e){try{n.container.addComponent(e)}catch(t){jt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function un(n){let e=n.name;if(qu.has(e))return jt.debug(`There were multiple attempts to register component ${e}.`),!1;qu.set(e,n);for(let t of Uu.values())Yp(t,n);for(let t of rw.values())Yp(t,n);return!0}function Ko(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function ot(n){return n==null?!1:n.settings!==void 0}var iw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Zn=new Ut("app","Firebase",iw);var ju=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new dt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Zn.create("app-deleted",{appName:this._name})}};var Fr=ew;function tm(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:tw,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw Zn.create("bad-app-name",{appName:String(i)});if(t||(t=kp()),!t)throw Zn.create("no-options");let s=Uu.get(i);if(s){if(It(t,s.options)&&It(r,s.config))return s;throw Zn.create("duplicate-app",{appName:i})}let o=new Go(i);for(let u of qu.values())o.addComponent(u);let c=new ju(t,r,o);return Uu.set(i,c),c}function wt(n,e,t){var r;let i=(r=nw[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){let c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),jt.warn(c.join(" "));return}un(new dt(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var sw="firebase-heartbeat-database",ow=1,is="firebase-heartbeat-store",Lu=null;function nm(){return Lu||(Lu=Qp(sw,ow,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(is)}catch(t){console.warn(t)}}}}).catch(n=>{throw Zn.create("idb-open",{originalErrorMessage:n.message})})),Lu}async function aw(n){try{let t=(await nm()).transaction(is),r=await t.objectStore(is).get(rm(n));return await t.done,r}catch(e){if(e instanceof st)jt.warn(e.message);else{let t=Zn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});jt.warn(t.message)}}}async function Xp(n,e){try{let r=(await nm()).transaction(is,"readwrite");await r.objectStore(is).put(e,rm(n)),await r.done}catch(t){if(t instanceof st)jt.warn(t.message);else{let r=Zn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});jt.warn(r.message)}}}function rm(n){return`${n.name}!${n.options.appId}`}var cw=1024,uw=30,Bu=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new zu(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Zp();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>uw){let o=hw(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){jt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Zp(),{heartbeatsToSend:r,unsentEntries:i}=lw(this._heartbeatsCache.heartbeats),s=ns(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return jt.warn(t),""}}};function Zp(){return new Date().toISOString().substring(0,10)}function lw(n,e=cw){let t=[],r=n.slice();for(let i of n){let s=t.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),em(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),em(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var zu=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return zo()?jp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await aw(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Xp(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Xp(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function em(n){return ns(JSON.stringify({version:2,heartbeats:n})).length}function hw(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}function dw(n){un(new dt("platform-logger",e=>new Mu(e),"PRIVATE")),un(new dt("heartbeat",e=>new Bu(e),"PRIVATE")),wt(Fu,Jp,n),wt(Fu,Jp,"esm2017"),wt("fire-js","")}dw("");var fw="firebase",pw="11.10.0";wt(fw,pw,"app");function Ho(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function vm(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Im=vm,wm=new Ut("auth","Firebase",vm());var Xo=new cn("@firebase/auth");function gw(n,...e){Xo.logLevel<=se.WARN&&Xo.warn(`Auth (${Fr}): ${n}`,...e)}function Jo(n,...e){Xo.logLevel<=se.ERROR&&Xo.error(`Auth (${Fr}): ${n}`,...e)}function Bt(n,...e){throw fl(n,...e)}function Ur(n,...e){return fl(n,...e)}function Em(n,e,t){let r=Object.assign(Object.assign({},Im()),{[e]:t});return new Ut("auth","Firebase",r).create(e,{appName:n.name})}function dn(n){return Em(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function fl(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return wm.create(n,...e)}function J(n,e,...t){if(!n)throw fl(e,...t)}function Ct(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Jo(e),new Error(e)}function tr(n,e){n||Ct(e)}function _w(){return im()==="http:"||im()==="https:"}function im(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function yw(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(_w()||Fp()||"connection"in navigator)?navigator.onLine:!0}function vw(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var nr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,tr(t>e,"Short delay should be less than long delay!"),this.isMobile=Vp()||Up()}get(){return yw()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function Iw(n,e){tr(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var Zo=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ct("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ct("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ct("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var ww={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var Ew=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Tw=new nr(3e4,6e4);function ke(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function ze(n,e,t,r,i={}){return Tm(n,i,async()=>{let s={},o={};r&&(e==="GET"?o=r:s={body:JSON.stringify(r)});let c=$o(Object.assign({key:n.config.apiKey},o)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let h=Object.assign({method:e,headers:u},s);return Mp()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&qt(n.emulatorConfig.host)&&(h.credentials="include"),Zo.fetch()(await bm(n,n.config.apiHost,t,c),h)})}async function Tm(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},ww),e);try{let i=new Qu(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw os(n,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let c=s.ok?o.errorMessage:o.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw os(n,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw os(n,"email-already-in-use",o);if(u==="USER_DISABLED")throw os(n,"user-disabled",o);let p=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw Em(n,p,h);Bt(n,p)}}catch(i){if(i instanceof st)throw i;Bt(n,"network-request-failed",{message:String(i)})}}async function fn(n,e,t,r,i={}){let s=await ze(n,e,t,r,i);return"mfaPendingCredential"in s&&Bt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function bm(n,e,t,r){let i=`${e}${t}?${r}`,s=n,o=s.config.emulator?Iw(n.config,i):`${n.config.apiScheme}://${i}`;return Ew.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function bw(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Qu=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Ur(this.auth,"network-request-failed")),Tw.get())})}};function os(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Ur(n,e,r);return i.customData._tokenResponse=t,i}function sm(n){return n!==void 0&&n.enterprise!==void 0}var ea=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return bw(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function Am(n,e){return ze(n,"GET","/v2/recaptchaConfig",ke(n,e))}async function Aw(n,e){return ze(n,"POST","/v1/accounts:delete",e)}async function ta(n,e){return ze(n,"POST","/v1/accounts:lookup",e)}function as(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Sm(n,e=!1){let t=ye(n),r=await t.getIdToken(e),i=pl(r);J(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,o=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:as($u(i.auth_time)),issuedAtTime:as($u(i.iat)),expirationTime:as($u(i.exp)),signInProvider:o||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function $u(n){return Number(n)*1e3}function pl(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Jo("JWT malformed, contained fewer than 3 sections"),null;try{let i=jo(t);return i?JSON.parse(i):(Jo("Failed to decode base64 JWT payload"),null)}catch(i){return Jo("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function om(n){let e=pl(n);return J(e,"internal-error"),J(typeof e.exp<"u","internal-error"),J(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Br(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof st&&Sw(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Sw({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var Ju=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var ls=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=as(this.lastLoginAt),this.creationTime=as(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function na(n){var e;let t=n.auth,r=await n.getIdToken(),i=await Br(n,ta(t,{idToken:r}));J(i==null?void 0:i.users.length,t,"internal-error");let s=i.users[0];n._notifyReloadListener(s);let o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?Pm(s.providerUserInfo):[],c=Rw(n.providerData,o),u=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!(c!=null&&c.length),p=u?h:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new ls(s.createdAt,s.lastLoginAt),isAnonymous:p};Object.assign(n,m)}async function Rm(n){let e=ye(n);await na(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Rw(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Pm(n){return n.map(e=>{var{providerId:t}=e,r=Ho(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function Pw(n,e){let t=await Tm(n,{},async()=>{let r=$o({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,o=await bm(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&qt(n.emulatorConfig.host)&&(u.credentials="include"),Zo.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Cw(n,e){return ze(n,"POST","/v2/accounts:revokeToken",ke(n,e))}var cs=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){J(e.idToken,"internal-error"),J(typeof e.idToken<"u","internal-error"),J(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):om(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){J(e.length!==0,"internal-error");let t=om(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(J(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await Pw(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,o=new n;return r&&(J(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),i&&(J(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(J(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Ct("not implemented")}};function ln(n,e){J(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var hn=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=Ho(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Ju(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new ls(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Br(this,this.stsTokenManager.getToken(this.auth,e));return J(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Sm(this,e)}reload(){return Rm(this)}_assign(e){this!==e&&(J(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){J(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await na(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(ot(this.auth.app))return Promise.reject(dn(this.auth));let e=await this.getIdToken();return await Br(this,Aw(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,o,c,u,h,p;let m=(r=t.displayName)!==null&&r!==void 0?r:void 0,y=(i=t.email)!==null&&i!==void 0?i:void 0,S=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,k=(o=t.photoURL)!==null&&o!==void 0?o:void 0,V=(c=t.tenantId)!==null&&c!==void 0?c:void 0,O=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,Q=(h=t.createdAt)!==null&&h!==void 0?h:void 0,z=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:j,emailVerified:X,isAnonymous:re,providerData:Z,stsTokenManager:b}=t;J(j&&b,e,"internal-error");let f=cs.fromJSON(this.name,b);J(typeof j=="string",e,"internal-error"),ln(m,e.name),ln(y,e.name),J(typeof X=="boolean",e,"internal-error"),J(typeof re=="boolean",e,"internal-error"),ln(S,e.name),ln(k,e.name),ln(V,e.name),ln(O,e.name),ln(Q,e.name),ln(z,e.name);let _=new n({uid:j,auth:e,email:y,emailVerified:X,displayName:m,isAnonymous:re,photoURL:k,phoneNumber:S,tenantId:V,stsTokenManager:f,createdAt:Q,lastLoginAt:z});return Z&&Array.isArray(Z)&&(_.providerData=Z.map(I=>Object.assign({},I))),O&&(_._redirectEventId=O),_}static async _fromIdTokenResponse(e,t,r=!1){let i=new cs;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await na(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];J(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Pm(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),c=new cs;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:o}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new ls(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(u,h),u}};var am=new Map;function er(n){tr(n instanceof Function,"Expected a class definition");let e=am.get(n);return e?(tr(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,am.set(n,e),e)}var ra=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};ra.type="NONE";var Yu=ra;function Gu(n,e,t){return`firebase:${n}:${e}:${t}`}var ia=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=Gu(this.userKey,i.apiKey,s),this.fullPersistenceKey=Gu("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await ta(this.auth,{idToken:e}).catch(()=>{});return t?hn._fromGetAccountInfoResponse(this.auth,t,e):null}return hn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(er(Yu),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||er(Yu),o=Gu(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let p=await h._get(o);if(p){let m;if(typeof p=="string"){let y=await ta(e,{idToken:p}).catch(()=>{});if(!y)break;m=await hn._fromGetAccountInfoResponse(e,y,p)}else m=hn._fromJSON(e,p);h!==s&&(c=m),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(o,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(o)}catch{}})),new n(s,e,r))}};function cm(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Cm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Dw(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Nm(e))return"Blackberry";if(km(e))return"Webos";if(Nw(e))return"Safari";if((e.includes("chrome/")||kw(e))&&!e.includes("edge/"))return"Chrome";if(Dm(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Dw(n=Ne()){return/firefox\//i.test(n)}function Nw(n=Ne()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function kw(n=Ne()){return/crios\//i.test(n)}function Cm(n=Ne()){return/iemobile/i.test(n)}function Dm(n=Ne()){return/android/i.test(n)}function Nm(n=Ne()){return/blackberry/i.test(n)}function km(n=Ne()){return/webos/i.test(n)}function Ow(n=Ne()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function xw(){return qp()&&document.documentMode===10}function Vw(n=Ne()){return Ow(n)||Dm(n)||km(n)||Nm(n)||/windows phone/i.test(n)||Cm(n)}function Om(n,e=[]){let t;switch(n){case"Browser":t=cm(Ne());break;case"Worker":t=`${cm(Ne())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Fr}/${r}`}var Xu=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((o,c)=>{try{let u=e(s);o(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}};async function Lw(n,e={}){return ze(n,"GET","/v2/passwordPolicy",ke(n,e))}var Mw=6,Zu=class{constructor(e){var t,r,i,s;let o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:Mw,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,o,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(r=u.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var el=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new sa(this),this.idTokenSubscription=new sa(this),this.beforeStateQueue=new Xu(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=wm,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=er(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await ia.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await ta(this,{idToken:e}),r=await hn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(ot(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i==null?void 0:i._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&(u!=null&&u.user)&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return J(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await na(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=vw()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(ot(this.app))return Promise.reject(dn(this));let t=e?ye(e):null;return t&&J(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&J(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return ot(this.app)?Promise.reject(dn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return ot(this.app)?Promise.reject(dn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(er(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Lw(this),t=new Zu(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Ut("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await Cw(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&er(e)||this._popupRedirectResolver;J(t,this,"argument-error"),this.redirectPersistenceManager=await ia.create(this,[er(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(J(c,this,"internal-error"),c.then(()=>{o||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return J(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Om(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(ot(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&gw(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}};function pn(n){return ye(n)}var sa=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Bp(t=>this.observer=t)}get next(){return J(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var ml={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Fw(n){ml=n}function Uw(n){return ml.loadJS(n)}function qw(){return ml.recaptchaEnterpriseScript}function jw(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var tl=class{constructor(){this.enterprise=new nl}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},nl=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var Bw="recaptcha-enterprise",us="NO_RECAPTCHA",oa=class{constructor(e){this.type=Bw,this.auth=pn(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,c)=>{Am(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new ea(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,o(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,o,c){let u=window.grecaptcha;sm(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{o(h)}).catch(()=>{o(us)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new tl().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{r(this.auth).then(c=>{if(!t&&sm(window.grecaptcha))i(c,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=qw();u.length!==0&&(u+=c),Uw(u).then(()=>{i(c,s,o)}).catch(h=>{o(h)})}}).catch(c=>{o(c)})})}};async function ss(n,e,t,r=!1,i=!1){let s=new oa(n),o;if(i)o=us;else try{o=await s.verify(t)}catch{o=await s.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:h,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function qr(n,e,t,r,i){var s,o;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await ss(n,e,t,t==="getOobCode");return r(n,c)}else return r(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let u=await ss(n,e,t,t==="getOobCode");return r(n,u)}else return Promise.reject(c)});else if(i==="PHONE_PROVIDER")if(!((o=n._getRecaptchaConfig())===null||o===void 0)&&o.isProviderEnabled("PHONE_PROVIDER")){let c=await ss(n,e,t);return r(n,c).catch(async u=>{var h;if(((h=n._getRecaptchaConfig())===null||h===void 0?void 0:h.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let p=await ss(n,e,t,!1,!0);return r(n,p)}return Promise.reject(u)})}else{let c=await ss(n,e,t,!1,!0);return r(n,c)}else return Promise.reject(i+" provider is not supported.")}async function zw(n){let e=pn(n),t=await Am(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new ea(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new oa(e).verify()}function gl(n,e){let t=Ko(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(It(s,e??{}))return i;Bt(i,"already-initialized")}return t.initialize({options:e})}function $w(n,e){let t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(er);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function _l(n,e,t){let r=pn(n);J(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!(t!=null&&t.disableWarnings),s=xm(e),{host:o,port:c}=Gw(e),u=c===null?"":`:${c}`,h={url:`${s}//${o}${u}/`},p=Object.freeze({host:o,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){J(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),J(It(h,r.config.emulator)&&It(p,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=p,r.settings.appVerificationDisabledForTesting=!0,qt(o)?(rs(`${s}//${o}${u}`),Bo("Auth",!0)):i||Ww()}function xm(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function Gw(n){let e=xm(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let s=i[1];return{host:s,port:um(r.substr(s.length+1))}}else{let[s,o]=r.split(":");return{host:s,port:um(o)}}}function um(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function Ww(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var rr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Ct("not implemented")}_getIdTokenResponse(e){return Ct("not implemented")}_linkToIdToken(e,t){return Ct("not implemented")}_getReauthenticationResolver(e){return Ct("not implemented")}};async function Kw(n,e){return ze(n,"POST","/v1/accounts:update",e)}async function Hw(n,e){return ze(n,"POST","/v1/accounts:signUp",e)}async function Qw(n,e){return fn(n,"POST","/v1/accounts:signInWithPassword",ke(n,e))}async function Jw(n,e){return fn(n,"POST","/v1/accounts:signInWithEmailLink",ke(n,e))}async function Yw(n,e){return fn(n,"POST","/v1/accounts:signInWithEmailLink",ke(n,e))}var hs=class n extends rr{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qr(e,t,"signInWithPassword",Qw,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Jw(e,{email:this._email,oobCode:this._password});default:Bt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qr(e,r,"signUpPassword",Hw,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Yw(e,{idToken:t,email:this._email,oobCode:this._password});default:Bt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function jr(n,e){return fn(n,"POST","/v1/accounts:signInWithIdp",ke(n,e))}var Xw="http://localhost",ir=class n extends rr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Bt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=Ho(t,["providerId","signInMethod"]);if(!r||!i)return null;let o=new n(r,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return jr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,jr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,jr(e,t)}buildRequest(){let e={requestUri:Xw,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=$o(t)}return e}};async function lm(n,e){return ze(n,"POST","/v1/accounts:sendVerificationCode",ke(n,e))}async function Zw(n,e){return fn(n,"POST","/v1/accounts:signInWithPhoneNumber",ke(n,e))}async function eE(n,e){let t=await fn(n,"POST","/v1/accounts:signInWithPhoneNumber",ke(n,e));if(t.temporaryProof)throw os(n,"account-exists-with-different-credential",t);return t}var tE={USER_NOT_FOUND:"user-not-found"};async function nE(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return fn(n,"POST","/v1/accounts:signInWithPhoneNumber",ke(n,t),tE)}var ds=class n extends rr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Zw(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return eE(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return nE(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};function rE(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function iE(n){let e=Lr(Mr(n)).link,t=e?Lr(Mr(e)).deep_link_id:null,r=Lr(Mr(n)).deep_link_id;return(r?Lr(Mr(r)).link:null)||r||t||e||n}var aa=class n{constructor(e){var t,r,i,s,o,c;let u=Lr(Mr(e)),h=(t=u.apiKey)!==null&&t!==void 0?t:null,p=(r=u.oobCode)!==null&&r!==void 0?r:null,m=rE((i=u.mode)!==null&&i!==void 0?i:null);J(h&&p&&m,"argument-error"),this.apiKey=h,this.operation=m,this.code=p,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=u.lang)!==null&&o!==void 0?o:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=iE(e);try{return new n(t)}catch{return null}}};var zt=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return hs._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=aa.parseLink(t);return J(r,"argument-error"),hs._fromEmailAndCode(e,r.code,r.tenantId)}};zt.PROVIDER_ID="password";zt.EMAIL_PASSWORD_SIGN_IN_METHOD="password";zt.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var rl=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var zr=class extends rl{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var fs=class n extends zr{constructor(){super("facebook.com")}static credential(e){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};fs.FACEBOOK_SIGN_IN_METHOD="facebook.com";fs.PROVIDER_ID="facebook.com";var ps=class n extends zr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};ps.GOOGLE_SIGN_IN_METHOD="google.com";ps.PROVIDER_ID="google.com";var ms=class n extends zr{constructor(){super("github.com")}static credential(e){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};ms.GITHUB_SIGN_IN_METHOD="github.com";ms.PROVIDER_ID="github.com";var gs=class n extends zr{constructor(){super("twitter.com")}static credential(e,t){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};gs.TWITTER_SIGN_IN_METHOD="twitter.com";gs.PROVIDER_ID="twitter.com";async function sE(n,e){return fn(n,"POST","/v1/accounts:signUp",ke(n,e))}var $r=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await hn._fromIdTokenResponse(e,r,i),o=hm(r);return new n({user:s,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=hm(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function hm(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var il=class n extends st{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function Vm(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?il._fromErrorAndOperation(n,s,e,r):s})}async function oE(n,e,t=!1){let r=await Br(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return $r._forOperation(n,"link",r)}async function Lm(n,e,t=!1){let{auth:r}=n;if(ot(r.app))return Promise.reject(dn(r));let i="reauthenticate";try{let s=await Br(n,Vm(r,i,e,n),t);J(s.idToken,r,"internal-error");let o=pl(s.idToken);J(o,r,"internal-error");let{sub:c}=o;return J(n.uid===c,r,"user-mismatch"),$r._forOperation(n,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&Bt(r,"user-mismatch"),s}}async function Mm(n,e,t=!1){if(ot(n.app))return Promise.reject(dn(n));let r="signIn",i=await Vm(n,r,e),s=await $r._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function Fm(n,e){return Mm(pn(n),e)}async function yl(n,e){return Lm(ye(n),e)}async function Um(n){let e=pn(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function vl(n,e,t){if(ot(n.app))return Promise.reject(dn(n));let r=pn(n),o=await qr(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",sE,"EMAIL_PASSWORD_PROVIDER").catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&Um(n),u}),c=await $r._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(c.user),c}function Il(n,e,t){return ot(n.app)?Promise.reject(dn(n)):Fm(ye(n),zt.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Um(n),r})}function wl(n,e){return aE(ye(n),null,e)}async function aE(n,e,t){let{auth:r}=n,s={idToken:await n.getIdToken(),returnSecureToken:!0};e&&(s.email=e),t&&(s.password=t);let o=await Br(n,Kw(r,s));await n._updateTokensIfNecessary(o,!0)}function El(n,e,t,r){return ye(n).onAuthStateChanged(e,t,r)}function Tl(n){return ye(n).signOut()}function dm(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:start",ke(n,e))}function cE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:finalize",ke(n,e))}function uE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:start",ke(n,e))}function lE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:finalize",ke(n,e))}var ca="__sak";var ua=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(ca,"1"),this.storage.removeItem(ca),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var hE=1e3,dE=10,la=class extends ua{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Vw(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},s=this.storage.getItem(r);xw()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,dE):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},hE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};la.type="LOCAL";var bl=la;var fE=1e3;function Wu(n){var e,t;let r=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${r}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function Ku(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var sl=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Ku(e);if(window.cookieStore){let r=await window.cookieStore.get(t);return r==null?void 0:r.value}return Wu(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Ku(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Ku(e);if(window.cookieStore){let c=h=>{let p=h.changed.find(y=>y.name===r);p&&t(p.value),h.deleted.find(y=>y.name===r)&&t(null)},u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=Wu(r),s=setInterval(()=>{let c=Wu(r);c!==i&&(t(c),i=c)},fE),o=()=>clearInterval(s);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};sl.type="COOKIE";var ol=class extends ua{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};ol.type="SESSION";function pE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var ha=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(o).map(async h=>h(t.origin,s)),u=await pE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};ha.receivers=[];function qm(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var al=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((c,u)=>{let h=qm("",20);i.port1.start();let p=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:i,onMessage(m){let y=m;if(y.data.eventId===h)switch(y.data.status){case"ack":clearTimeout(p),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(y.data.response);break;default:clearTimeout(p),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function fm(){return window}function jm(){return typeof fm().WorkerGlobalScope<"u"&&typeof fm().importScripts=="function"}async function mE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function gE(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function _E(){return jm()?self:null}var Bm="firebaseLocalStorageDb",yE=1,da="firebaseLocalStorage",zm="fbase_key",sr=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function va(n,e){return n.transaction([da],e?"readwrite":"readonly").objectStore(da)}function vE(){let n=indexedDB.deleteDatabase(Bm);return new sr(n).toPromise()}function cl(){let n=indexedDB.open(Bm,yE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(da,{keyPath:zm})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(da)?e(r):(r.close(),await vE(),e(await cl()))})})}async function pm(n,e,t){let r=va(n,!0).put({[zm]:e,value:t});return new sr(r).toPromise()}async function IE(n,e){let t=va(n,!1).get(e),r=await new sr(t).toPromise();return r===void 0?null:r.value}function mm(n,e){let t=va(n,!0).delete(e);return new sr(t).toPromise()}var wE=800,EE=3,fa=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await cl(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>EE)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return jm()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ha._getInstance(_E()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await mE(),!this.activeServiceWorker)return;this.sender=new al(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||gE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await cl();return await pm(e,ca,"1"),await mm(e,ca),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>pm(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>IE(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>mm(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=va(i,!1).getAll();return new sr(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),wE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};fa.type="LOCAL";var Al=fa;function gm(n,e){return ze(n,"POST","/v2/accounts/mfaSignIn:start",ke(n,e))}function TE(n,e){return ze(n,"POST","/v2/accounts/mfaSignIn:finalize",ke(n,e))}function bE(n,e){return ze(n,"POST","/v2/accounts/mfaSignIn:finalize",ke(n,e))}var bA=jw("rcb"),AA=new nr(3e4,6e4);var Yo="recaptcha";async function AE(n,e,t){var r;if(!n._getRecaptchaConfig())try{await zw(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let s=i.session;if("phoneNumber"in i){J(s.type==="enroll",n,"internal-error");let o={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await qr(n,o,"mfaSmsEnrollment",async(p,m)=>{if(m.phoneEnrollmentInfo.captchaResponse===us){J((t==null?void 0:t.type)===Yo,p,"argument-error");let y=await Hu(p,m,t);return dm(p,y)}return dm(p,m)},"PHONE_PROVIDER").catch(p=>Promise.reject(p))).phoneSessionInfo.sessionInfo}else{J(s.type==="signin",n,"internal-error");let o=((r=i.multiFactorHint)===null||r===void 0?void 0:r.uid)||i.multiFactorUid;J(o,n,"missing-multi-factor-info");let c={mfaPendingCredential:s.credential,mfaEnrollmentId:o,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await qr(n,c,"mfaSmsSignIn",async(m,y)=>{if(y.phoneSignInInfo.captchaResponse===us){J((t==null?void 0:t.type)===Yo,m,"argument-error");let S=await Hu(m,y,t);return gm(m,S)}return gm(m,y)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await qr(n,s,"sendVerificationCode",async(h,p)=>{if(p.captchaResponse===us){J((t==null?void 0:t.type)===Yo,h,"argument-error");let m=await Hu(h,p,t);return lm(h,m)}return lm(h,p)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).sessionInfo}}finally{t==null||t._reset()}}async function Hu(n,e,t){J(t.type===Yo,n,"argument-error");let r=await t.verify();J(typeof r=="string",n,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,o=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:o,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,o=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:o,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}var _s=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=pn(e)}verifyPhoneNumber(e,t){return AE(this.auth,e,ye(t))}static credential(e,t){return ds._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?ds._fromTokenResponse(t,r):null}};_s.PROVIDER_ID="phone";_s.PHONE_SIGN_IN_METHOD="phone";var ys=class extends rr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return jr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return jr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return jr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function SE(n){return Mm(n.auth,new ys(n),n.bypassAuthState)}function RE(n){let{auth:e,user:t}=n;return J(t,e,"internal-error"),Lm(t,new ys(n),n.bypassAuthState)}async function PE(n){let{auth:e,user:t}=n;return J(t,e,"internal-error"),oE(t,new ys(n),n.bypassAuthState)}var ul=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return SE;case"linkViaPopup":case"linkViaRedirect":return PE;case"reauthViaPopup":case"reauthViaRedirect":return RE;default:Bt(this.auth,"internal-error")}}resolve(e){tr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){tr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var CE=new nr(2e3,1e4);var ll=class n extends ul{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return J(e,this.auth,"internal-error"),e}async onExecution(){tr(this.filter.length===1,"Popup operations only handle one event");let e=qm();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ur(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Ur(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ur(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,CE.get())};e()}};ll.currentPopupAction=null;var SA=10*60*1e3;var RA=new nr(3e4,6e4);var PA=new nr(5e3,15e3);var CA=encodeURIComponent("fac");var pa=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return Ct("unexpected MultiFactorSessionType")}}},hl=class n extends pa{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return cE(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return TE(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},ma=class{constructor(){}static assertion(e){return hl._fromCredential(e)}};ma.FACTOR_ID="phone";var ga=class{static assertionForEnrollment(e,t){return _a._fromSecret(e,t)}static assertionForSignIn(e,t){return _a._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;J(typeof((t=r.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await uE(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return ya._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};ga.FACTOR_ID="totp";var _a=class n extends pa{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return J(typeof this.secret<"u",e,"argument-error"),lE(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){J(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return bE(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},ya=class n{constructor(e,t,r,i,s,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let i=!1;return(Qo(e)||Qo(t))&&(i=!0),i&&(Qo(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),Qo(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Qo(n){return typeof n>"u"||(n==null?void 0:n.length)===0}var _m="@firebase/auth",ym="1.10.8";var dl=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){J(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function DE(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function NE(n){un(new dt("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;J(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Om(n)},h=new el(r,i,s,u);return $w(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),un(new dt("auth-internal",e=>{let t=pn(e.getProvider("auth").getImmediate());return(r=>new dl(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),wt(_m,ym,DE(n)),wt(_m,ym,"esm2017")}var kE=5*60,DA=Op("authIdTokenMaxAge")||kE;function OE(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}Fw({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=Ur("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",OE().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});NE("Browser");var $m=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Gm={};var $t,Sl;(function(){var n;function e(b,f){function _(){}_.prototype=f.prototype,b.D=f.prototype,b.prototype=new _,b.prototype.constructor=b,b.C=function(I,E,T){for(var v=Array(arguments.length-2),be=2;be<arguments.length;be++)v[be-2]=arguments[be];return f.prototype[E].apply(I,v)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(b,f,_){_||(_=0);var I=Array(16);if(typeof f=="string")for(var E=0;16>E;++E)I[E]=f.charCodeAt(_++)|f.charCodeAt(_++)<<8|f.charCodeAt(_++)<<16|f.charCodeAt(_++)<<24;else for(E=0;16>E;++E)I[E]=f[_++]|f[_++]<<8|f[_++]<<16|f[_++]<<24;f=b.g[0],_=b.g[1],E=b.g[2];var T=b.g[3],v=f+(T^_&(E^T))+I[0]+3614090360&4294967295;f=_+(v<<7&4294967295|v>>>25),v=T+(E^f&(_^E))+I[1]+3905402710&4294967295,T=f+(v<<12&4294967295|v>>>20),v=E+(_^T&(f^_))+I[2]+606105819&4294967295,E=T+(v<<17&4294967295|v>>>15),v=_+(f^E&(T^f))+I[3]+3250441966&4294967295,_=E+(v<<22&4294967295|v>>>10),v=f+(T^_&(E^T))+I[4]+4118548399&4294967295,f=_+(v<<7&4294967295|v>>>25),v=T+(E^f&(_^E))+I[5]+1200080426&4294967295,T=f+(v<<12&4294967295|v>>>20),v=E+(_^T&(f^_))+I[6]+2821735955&4294967295,E=T+(v<<17&4294967295|v>>>15),v=_+(f^E&(T^f))+I[7]+4249261313&4294967295,_=E+(v<<22&4294967295|v>>>10),v=f+(T^_&(E^T))+I[8]+1770035416&4294967295,f=_+(v<<7&4294967295|v>>>25),v=T+(E^f&(_^E))+I[9]+2336552879&4294967295,T=f+(v<<12&4294967295|v>>>20),v=E+(_^T&(f^_))+I[10]+4294925233&4294967295,E=T+(v<<17&4294967295|v>>>15),v=_+(f^E&(T^f))+I[11]+2304563134&4294967295,_=E+(v<<22&4294967295|v>>>10),v=f+(T^_&(E^T))+I[12]+1804603682&4294967295,f=_+(v<<7&4294967295|v>>>25),v=T+(E^f&(_^E))+I[13]+4254626195&4294967295,T=f+(v<<12&4294967295|v>>>20),v=E+(_^T&(f^_))+I[14]+2792965006&4294967295,E=T+(v<<17&4294967295|v>>>15),v=_+(f^E&(T^f))+I[15]+1236535329&4294967295,_=E+(v<<22&4294967295|v>>>10),v=f+(E^T&(_^E))+I[1]+4129170786&4294967295,f=_+(v<<5&4294967295|v>>>27),v=T+(_^E&(f^_))+I[6]+3225465664&4294967295,T=f+(v<<9&4294967295|v>>>23),v=E+(f^_&(T^f))+I[11]+643717713&4294967295,E=T+(v<<14&4294967295|v>>>18),v=_+(T^f&(E^T))+I[0]+3921069994&4294967295,_=E+(v<<20&4294967295|v>>>12),v=f+(E^T&(_^E))+I[5]+3593408605&4294967295,f=_+(v<<5&4294967295|v>>>27),v=T+(_^E&(f^_))+I[10]+38016083&4294967295,T=f+(v<<9&4294967295|v>>>23),v=E+(f^_&(T^f))+I[15]+3634488961&4294967295,E=T+(v<<14&4294967295|v>>>18),v=_+(T^f&(E^T))+I[4]+3889429448&4294967295,_=E+(v<<20&4294967295|v>>>12),v=f+(E^T&(_^E))+I[9]+568446438&4294967295,f=_+(v<<5&4294967295|v>>>27),v=T+(_^E&(f^_))+I[14]+3275163606&4294967295,T=f+(v<<9&4294967295|v>>>23),v=E+(f^_&(T^f))+I[3]+4107603335&4294967295,E=T+(v<<14&4294967295|v>>>18),v=_+(T^f&(E^T))+I[8]+1163531501&4294967295,_=E+(v<<20&4294967295|v>>>12),v=f+(E^T&(_^E))+I[13]+2850285829&4294967295,f=_+(v<<5&4294967295|v>>>27),v=T+(_^E&(f^_))+I[2]+4243563512&4294967295,T=f+(v<<9&4294967295|v>>>23),v=E+(f^_&(T^f))+I[7]+1735328473&4294967295,E=T+(v<<14&4294967295|v>>>18),v=_+(T^f&(E^T))+I[12]+2368359562&4294967295,_=E+(v<<20&4294967295|v>>>12),v=f+(_^E^T)+I[5]+4294588738&4294967295,f=_+(v<<4&4294967295|v>>>28),v=T+(f^_^E)+I[8]+2272392833&4294967295,T=f+(v<<11&4294967295|v>>>21),v=E+(T^f^_)+I[11]+1839030562&4294967295,E=T+(v<<16&4294967295|v>>>16),v=_+(E^T^f)+I[14]+4259657740&4294967295,_=E+(v<<23&4294967295|v>>>9),v=f+(_^E^T)+I[1]+2763975236&4294967295,f=_+(v<<4&4294967295|v>>>28),v=T+(f^_^E)+I[4]+1272893353&4294967295,T=f+(v<<11&4294967295|v>>>21),v=E+(T^f^_)+I[7]+4139469664&4294967295,E=T+(v<<16&4294967295|v>>>16),v=_+(E^T^f)+I[10]+3200236656&4294967295,_=E+(v<<23&4294967295|v>>>9),v=f+(_^E^T)+I[13]+681279174&4294967295,f=_+(v<<4&4294967295|v>>>28),v=T+(f^_^E)+I[0]+3936430074&4294967295,T=f+(v<<11&4294967295|v>>>21),v=E+(T^f^_)+I[3]+3572445317&4294967295,E=T+(v<<16&4294967295|v>>>16),v=_+(E^T^f)+I[6]+76029189&4294967295,_=E+(v<<23&4294967295|v>>>9),v=f+(_^E^T)+I[9]+3654602809&4294967295,f=_+(v<<4&4294967295|v>>>28),v=T+(f^_^E)+I[12]+3873151461&4294967295,T=f+(v<<11&4294967295|v>>>21),v=E+(T^f^_)+I[15]+530742520&4294967295,E=T+(v<<16&4294967295|v>>>16),v=_+(E^T^f)+I[2]+3299628645&4294967295,_=E+(v<<23&4294967295|v>>>9),v=f+(E^(_|~T))+I[0]+4096336452&4294967295,f=_+(v<<6&4294967295|v>>>26),v=T+(_^(f|~E))+I[7]+1126891415&4294967295,T=f+(v<<10&4294967295|v>>>22),v=E+(f^(T|~_))+I[14]+2878612391&4294967295,E=T+(v<<15&4294967295|v>>>17),v=_+(T^(E|~f))+I[5]+4237533241&4294967295,_=E+(v<<21&4294967295|v>>>11),v=f+(E^(_|~T))+I[12]+1700485571&4294967295,f=_+(v<<6&4294967295|v>>>26),v=T+(_^(f|~E))+I[3]+2399980690&4294967295,T=f+(v<<10&4294967295|v>>>22),v=E+(f^(T|~_))+I[10]+4293915773&4294967295,E=T+(v<<15&4294967295|v>>>17),v=_+(T^(E|~f))+I[1]+2240044497&4294967295,_=E+(v<<21&4294967295|v>>>11),v=f+(E^(_|~T))+I[8]+1873313359&4294967295,f=_+(v<<6&4294967295|v>>>26),v=T+(_^(f|~E))+I[15]+4264355552&4294967295,T=f+(v<<10&4294967295|v>>>22),v=E+(f^(T|~_))+I[6]+2734768916&4294967295,E=T+(v<<15&4294967295|v>>>17),v=_+(T^(E|~f))+I[13]+1309151649&4294967295,_=E+(v<<21&4294967295|v>>>11),v=f+(E^(_|~T))+I[4]+4149444226&4294967295,f=_+(v<<6&4294967295|v>>>26),v=T+(_^(f|~E))+I[11]+3174756917&4294967295,T=f+(v<<10&4294967295|v>>>22),v=E+(f^(T|~_))+I[2]+718787259&4294967295,E=T+(v<<15&4294967295|v>>>17),v=_+(T^(E|~f))+I[9]+3951481745&4294967295,b.g[0]=b.g[0]+f&4294967295,b.g[1]=b.g[1]+(E+(v<<21&4294967295|v>>>11))&4294967295,b.g[2]=b.g[2]+E&4294967295,b.g[3]=b.g[3]+T&4294967295}r.prototype.u=function(b,f){f===void 0&&(f=b.length);for(var _=f-this.blockSize,I=this.B,E=this.h,T=0;T<f;){if(E==0)for(;T<=_;)i(this,b,T),T+=this.blockSize;if(typeof b=="string"){for(;T<f;)if(I[E++]=b.charCodeAt(T++),E==this.blockSize){i(this,I),E=0;break}}else for(;T<f;)if(I[E++]=b[T++],E==this.blockSize){i(this,I),E=0;break}}this.h=E,this.o+=f},r.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var f=1;f<b.length-8;++f)b[f]=0;var _=8*this.o;for(f=b.length-8;f<b.length;++f)b[f]=_&255,_/=256;for(this.u(b),b=Array(16),f=_=0;4>f;++f)for(var I=0;32>I;I+=8)b[_++]=this.g[f]>>>I&255;return b};function s(b,f){var _=c;return Object.prototype.hasOwnProperty.call(_,b)?_[b]:_[b]=f(b)}function o(b,f){this.h=f;for(var _=[],I=!0,E=b.length-1;0<=E;E--){var T=b[E]|0;I&&T==f||(_[E]=T,I=!1)}this.g=_}var c={};function u(b){return-128<=b&&128>b?s(b,function(f){return new o([f|0],0>f?-1:0)}):new o([b|0],0>b?-1:0)}function h(b){if(isNaN(b)||!isFinite(b))return m;if(0>b)return O(h(-b));for(var f=[],_=1,I=0;b>=_;I++)f[I]=b/_|0,_*=4294967296;return new o(f,0)}function p(b,f){if(b.length==0)throw Error("number format error: empty string");if(f=f||10,2>f||36<f)throw Error("radix out of range: "+f);if(b.charAt(0)=="-")return O(p(b.substring(1),f));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var _=h(Math.pow(f,8)),I=m,E=0;E<b.length;E+=8){var T=Math.min(8,b.length-E),v=parseInt(b.substring(E,E+T),f);8>T?(T=h(Math.pow(f,T)),I=I.j(T).add(h(v))):(I=I.j(_),I=I.add(h(v)))}return I}var m=u(0),y=u(1),S=u(16777216);n=o.prototype,n.m=function(){if(V(this))return-O(this).m();for(var b=0,f=1,_=0;_<this.g.length;_++){var I=this.i(_);b+=(0<=I?I:4294967296+I)*f,f*=4294967296}return b},n.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(k(this))return"0";if(V(this))return"-"+O(this).toString(b);for(var f=h(Math.pow(b,6)),_=this,I="";;){var E=X(_,f).g;_=Q(_,E.j(f));var T=((0<_.g.length?_.g[0]:_.h)>>>0).toString(b);if(_=E,k(_))return T+I;for(;6>T.length;)T="0"+T;I=T+I}},n.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function k(b){if(b.h!=0)return!1;for(var f=0;f<b.g.length;f++)if(b.g[f]!=0)return!1;return!0}function V(b){return b.h==-1}n.l=function(b){return b=Q(this,b),V(b)?-1:k(b)?0:1};function O(b){for(var f=b.g.length,_=[],I=0;I<f;I++)_[I]=~b.g[I];return new o(_,~b.h).add(y)}n.abs=function(){return V(this)?O(this):this},n.add=function(b){for(var f=Math.max(this.g.length,b.g.length),_=[],I=0,E=0;E<=f;E++){var T=I+(this.i(E)&65535)+(b.i(E)&65535),v=(T>>>16)+(this.i(E)>>>16)+(b.i(E)>>>16);I=v>>>16,T&=65535,v&=65535,_[E]=v<<16|T}return new o(_,_[_.length-1]&-2147483648?-1:0)};function Q(b,f){return b.add(O(f))}n.j=function(b){if(k(this)||k(b))return m;if(V(this))return V(b)?O(this).j(O(b)):O(O(this).j(b));if(V(b))return O(this.j(O(b)));if(0>this.l(S)&&0>b.l(S))return h(this.m()*b.m());for(var f=this.g.length+b.g.length,_=[],I=0;I<2*f;I++)_[I]=0;for(I=0;I<this.g.length;I++)for(var E=0;E<b.g.length;E++){var T=this.i(I)>>>16,v=this.i(I)&65535,be=b.i(E)>>>16,Qe=b.i(E)&65535;_[2*I+2*E]+=v*Qe,z(_,2*I+2*E),_[2*I+2*E+1]+=T*Qe,z(_,2*I+2*E+1),_[2*I+2*E+1]+=v*be,z(_,2*I+2*E+1),_[2*I+2*E+2]+=T*be,z(_,2*I+2*E+2)}for(I=0;I<f;I++)_[I]=_[2*I+1]<<16|_[2*I];for(I=f;I<2*f;I++)_[I]=0;return new o(_,0)};function z(b,f){for(;(b[f]&65535)!=b[f];)b[f+1]+=b[f]>>>16,b[f]&=65535,f++}function j(b,f){this.g=b,this.h=f}function X(b,f){if(k(f))throw Error("division by zero");if(k(b))return new j(m,m);if(V(b))return f=X(O(b),f),new j(O(f.g),O(f.h));if(V(f))return f=X(b,O(f)),new j(O(f.g),f.h);if(30<b.g.length){if(V(b)||V(f))throw Error("slowDivide_ only works with positive integers.");for(var _=y,I=f;0>=I.l(b);)_=re(_),I=re(I);var E=Z(_,1),T=Z(I,1);for(I=Z(I,2),_=Z(_,2);!k(I);){var v=T.add(I);0>=v.l(b)&&(E=E.add(_),T=v),I=Z(I,1),_=Z(_,1)}return f=Q(b,E.j(f)),new j(E,f)}for(E=m;0<=b.l(f);){for(_=Math.max(1,Math.floor(b.m()/f.m())),I=Math.ceil(Math.log(_)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),T=h(_),v=T.j(f);V(v)||0<v.l(b);)_-=I,T=h(_),v=T.j(f);k(T)&&(T=y),E=E.add(T),b=Q(b,v)}return new j(E,b)}n.A=function(b){return X(this,b).h},n.and=function(b){for(var f=Math.max(this.g.length,b.g.length),_=[],I=0;I<f;I++)_[I]=this.i(I)&b.i(I);return new o(_,this.h&b.h)},n.or=function(b){for(var f=Math.max(this.g.length,b.g.length),_=[],I=0;I<f;I++)_[I]=this.i(I)|b.i(I);return new o(_,this.h|b.h)},n.xor=function(b){for(var f=Math.max(this.g.length,b.g.length),_=[],I=0;I<f;I++)_[I]=this.i(I)^b.i(I);return new o(_,this.h^b.h)};function re(b){for(var f=b.g.length+1,_=[],I=0;I<f;I++)_[I]=b.i(I)<<1|b.i(I-1)>>>31;return new o(_,b.h)}function Z(b,f){var _=f>>5;f%=32;for(var I=b.g.length-_,E=[],T=0;T<I;T++)E[T]=0<f?b.i(T+_)>>>f|b.i(T+_+1)<<32-f:b.i(T+_);return new o(E,b.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Sl=Gm.Md5=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=p,$t=Gm.Integer=o}).apply(typeof $m<"u"?$m:typeof self<"u"?self:typeof window<"u"?window:{});var Ia=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Gt={};var Rl,xE,Gr,Pl,vs,wa,Cl,Dl,Nl;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,l,d){return a==Array.prototype||a==Object.prototype||(a[l]=d.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ia=="object"&&Ia];for(var l=0;l<a.length;++l){var d=a[l];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function i(a,l){if(l)e:{var d=r;a=a.split(".");for(var g=0;g<a.length-1;g++){var A=a[g];if(!(A in d))break e;d=d[A]}a=a[a.length-1],g=d[a],l=l(g),l!=g&&l!=null&&e(d,a,{configurable:!0,writable:!0,value:l})}}function s(a,l){a instanceof String&&(a+="");var d=0,g=!1,A={next:function(){if(!g&&d<a.length){var C=d++;return{value:l(C,a[C]),done:!1}}return g=!0,{done:!0,value:void 0}}};return A[Symbol.iterator]=function(){return A},A}i("Array.prototype.values",function(a){return a||function(){return s(this,function(l,d){return d})}});var o=o||{},c=this||self;function u(a){var l=typeof a;return l=l!="object"?l:a?Array.isArray(a)?"array":l:"null",l=="array"||l=="object"&&typeof a.length=="number"}function h(a){var l=typeof a;return l=="object"&&a!=null||l=="function"}function p(a,l,d){return a.call.apply(a.bind,arguments)}function m(a,l,d){if(!a)throw Error();if(2<arguments.length){var g=Array.prototype.slice.call(arguments,2);return function(){var A=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(A,g),a.apply(l,A)}}return function(){return a.apply(l,arguments)}}function y(a,l,d){return y=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:m,y.apply(null,arguments)}function S(a,l){var d=Array.prototype.slice.call(arguments,1);return function(){var g=d.slice();return g.push.apply(g,arguments),a.apply(this,g)}}function k(a,l){function d(){}d.prototype=l.prototype,a.aa=l.prototype,a.prototype=new d,a.prototype.constructor=a,a.Qb=function(g,A,C){for(var M=Array(arguments.length-2),fe=2;fe<arguments.length;fe++)M[fe-2]=arguments[fe];return l.prototype[A].apply(g,M)}}function V(a){let l=a.length;if(0<l){let d=Array(l);for(let g=0;g<l;g++)d[g]=a[g];return d}return[]}function O(a,l){for(let d=1;d<arguments.length;d++){let g=arguments[d];if(u(g)){let A=a.length||0,C=g.length||0;a.length=A+C;for(let M=0;M<C;M++)a[A+M]=g[M]}else a.push(g)}}class Q{constructor(l,d){this.i=l,this.j=d,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function z(a){return/^[\s\xa0]*$/.test(a)}function j(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function X(a){return X[" "](a),a}X[" "]=function(){};var re=j().indexOf("Gecko")!=-1&&!(j().toLowerCase().indexOf("webkit")!=-1&&j().indexOf("Edge")==-1)&&!(j().indexOf("Trident")!=-1||j().indexOf("MSIE")!=-1)&&j().indexOf("Edge")==-1;function Z(a,l,d){for(let g in a)l.call(d,a[g],g,a)}function b(a,l){for(let d in a)l.call(void 0,a[d],d,a)}function f(a){let l={};for(let d in a)l[d]=a[d];return l}let _="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(a,l){let d,g;for(let A=1;A<arguments.length;A++){g=arguments[A];for(d in g)a[d]=g[d];for(let C=0;C<_.length;C++)d=_[C],Object.prototype.hasOwnProperty.call(g,d)&&(a[d]=g[d])}}function E(a){var l=1;a=a.split(":");let d=[];for(;0<l&&a.length;)d.push(a.shift()),l--;return a.length&&d.push(a.join(":")),d}function T(a){c.setTimeout(()=>{throw a},0)}function v(){var a=N;let l=null;return a.g&&(l=a.g,a.g=a.g.next,a.g||(a.h=null),l.next=null),l}class be{constructor(){this.h=this.g=null}add(l,d){let g=Qe.get();g.set(l,d),this.h?this.h.next=g:this.g=g,this.h=g}}var Qe=new Q(()=>new tn,a=>a.reset());class tn{constructor(){this.next=this.g=this.h=null}set(l,d){this.h=l,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let nt,P=!1,N=new be,F=()=>{let a=c.Promise.resolve(void 0);nt=()=>{a.then(ne)}};var ne=()=>{for(var a;a=v();){try{a.h.call(a.g)}catch(d){T(d)}var l=Qe;l.j(a),100>l.h&&(l.h++,a.next=l.g,l.g=a)}P=!1};function K(){this.s=this.s,this.C=this.C}K.prototype.s=!1,K.prototype.ma=function(){this.s||(this.s=!0,this.N())},K.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Y(a,l){this.type=a,this.g=this.target=l,this.defaultPrevented=!1}Y.prototype.h=function(){this.defaultPrevented=!0};var te=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,l=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let d=()=>{};c.addEventListener("test",d,l),c.removeEventListener("test",d,l)}catch{}return a}();function W(a,l){if(Y.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var d=this.type=a.type,g=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=l,l=a.relatedTarget){if(re){e:{try{X(l.nodeName);var A=!0;break e}catch{}A=!1}A||(l=null)}}else d=="mouseover"?l=a.fromElement:d=="mouseout"&&(l=a.toElement);this.relatedTarget=l,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:Le[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&W.aa.h.call(this)}}k(W,Y);var Le={2:"touch",3:"pen",4:"mouse"};W.prototype.h=function(){W.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var yt="closure_listenable_"+(1e6*Math.random()|0),nn=0;function Rt(a,l,d,g,A){this.listener=a,this.proxy=null,this.src=l,this.type=d,this.capture=!!g,this.ha=A,this.key=++nn,this.da=this.fa=!1}function de(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function ge(a){this.src=a,this.g={},this.h=0}ge.prototype.add=function(a,l,d,g,A){var C=a.toString();a=this.g[C],a||(a=this.g[C]=[],this.h++);var M=Je(a,l,g,A);return-1<M?(l=a[M],d||(l.fa=!1)):(l=new Rt(l,this.src,C,!!g,A),l.fa=d,a.push(l)),l};function rn(a,l){var d=l.type;if(d in a.g){var g=a.g[d],A=Array.prototype.indexOf.call(g,l,void 0),C;(C=0<=A)&&Array.prototype.splice.call(g,A,1),C&&(de(l),a.g[d].length==0&&(delete a.g[d],a.h--))}}function Je(a,l,d,g){for(var A=0;A<a.length;++A){var C=a[A];if(!C.da&&C.listener==l&&C.capture==!!d&&C.ha==g)return A}return-1}var rt="closure_lm_"+(1e6*Math.random()|0),Kn={};function Nr(a,l,d,g,A){if(g&&g.once)return Cf(a,l,d,g,A);if(Array.isArray(l)){for(var C=0;C<l.length;C++)Nr(a,l[C],d,g,A);return null}return d=ou(d),a&&a[yt]?a.K(l,d,h(g)?!!g.capture:!!g,A):Pf(a,l,d,!1,g,A)}function Pf(a,l,d,g,A,C){if(!l)throw Error("Invalid event type");var M=h(A)?!!A.capture:!!A,fe=iu(a);if(fe||(a[rt]=fe=new ge(a)),d=fe.add(l,d,g,M,C),d.proxy)return d;if(g=Sv(),d.proxy=g,g.src=a,g.listener=d,a.addEventListener)te||(A=M),A===void 0&&(A=!1),a.addEventListener(l.toString(),g,A);else if(a.attachEvent)a.attachEvent(Nf(l.toString()),g);else if(a.addListener&&a.removeListener)a.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return d}function Sv(){function a(d){return l.call(a.src,a.listener,d)}let l=Rv;return a}function Cf(a,l,d,g,A){if(Array.isArray(l)){for(var C=0;C<l.length;C++)Cf(a,l[C],d,g,A);return null}return d=ou(d),a&&a[yt]?a.L(l,d,h(g)?!!g.capture:!!g,A):Pf(a,l,d,!0,g,A)}function Df(a,l,d,g,A){if(Array.isArray(l))for(var C=0;C<l.length;C++)Df(a,l[C],d,g,A);else g=h(g)?!!g.capture:!!g,d=ou(d),a&&a[yt]?(a=a.i,l=String(l).toString(),l in a.g&&(C=a.g[l],d=Je(C,d,g,A),-1<d&&(de(C[d]),Array.prototype.splice.call(C,d,1),C.length==0&&(delete a.g[l],a.h--)))):a&&(a=iu(a))&&(l=a.g[l.toString()],a=-1,l&&(a=Je(l,d,g,A)),(d=-1<a?l[a]:null)&&ru(d))}function ru(a){if(typeof a!="number"&&a&&!a.da){var l=a.src;if(l&&l[yt])rn(l.i,a);else{var d=a.type,g=a.proxy;l.removeEventListener?l.removeEventListener(d,g,a.capture):l.detachEvent?l.detachEvent(Nf(d),g):l.addListener&&l.removeListener&&l.removeListener(g),(d=iu(l))?(rn(d,a),d.h==0&&(d.src=null,l[rt]=null)):de(a)}}}function Nf(a){return a in Kn?Kn[a]:Kn[a]="on"+a}function Rv(a,l){if(a.da)a=!0;else{l=new W(l,this);var d=a.listener,g=a.ha||a.src;a.fa&&ru(a),a=d.call(g,l)}return a}function iu(a){return a=a[rt],a instanceof ge?a:null}var su="__closure_events_fn_"+(1e9*Math.random()>>>0);function ou(a){return typeof a=="function"?a:(a[su]||(a[su]=function(l){return a.handleEvent(l)}),a[su])}function qe(){K.call(this),this.i=new ge(this),this.M=this,this.F=null}k(qe,K),qe.prototype[yt]=!0,qe.prototype.removeEventListener=function(a,l,d,g){Df(this,a,l,d,g)};function Ye(a,l){var d,g=a.F;if(g)for(d=[];g;g=g.F)d.push(g);if(a=a.M,g=l.type||l,typeof l=="string")l=new Y(l,a);else if(l instanceof Y)l.target=l.target||a;else{var A=l;l=new Y(g,a),I(l,A)}if(A=!0,d)for(var C=d.length-1;0<=C;C--){var M=l.g=d[C];A=Ao(M,g,!0,l)&&A}if(M=l.g=a,A=Ao(M,g,!0,l)&&A,A=Ao(M,g,!1,l)&&A,d)for(C=0;C<d.length;C++)M=l.g=d[C],A=Ao(M,g,!1,l)&&A}qe.prototype.N=function(){if(qe.aa.N.call(this),this.i){var a=this.i,l;for(l in a.g){for(var d=a.g[l],g=0;g<d.length;g++)de(d[g]);delete a.g[l],a.h--}}this.F=null},qe.prototype.K=function(a,l,d,g){return this.i.add(String(a),l,!1,d,g)},qe.prototype.L=function(a,l,d,g){return this.i.add(String(a),l,!0,d,g)};function Ao(a,l,d,g){if(l=a.i.g[String(l)],!l)return!0;l=l.concat();for(var A=!0,C=0;C<l.length;++C){var M=l[C];if(M&&!M.da&&M.capture==d){var fe=M.listener,Fe=M.ha||M.src;M.fa&&rn(a.i,M),A=fe.call(Fe,g)!==!1&&A}}return A&&!g.defaultPrevented}function kf(a,l,d){if(typeof a=="function")d&&(a=y(a,d));else if(a&&typeof a.handleEvent=="function")a=y(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(a,l||0)}function Of(a){a.g=kf(()=>{a.g=null,a.i&&(a.i=!1,Of(a))},a.l);let l=a.h;a.h=null,a.m.apply(null,l)}class Pv extends K{constructor(l,d){super(),this.m=l,this.l=d,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:Of(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ji(a){K.call(this),this.h=a,this.g={}}k(ji,K);var xf=[];function Vf(a){Z(a.g,function(l,d){this.g.hasOwnProperty(d)&&ru(l)},a),a.g={}}ji.prototype.N=function(){ji.aa.N.call(this),Vf(this)},ji.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var au=c.JSON.stringify,Cv=c.JSON.parse,Dv=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function cu(){}cu.prototype.h=null;function Lf(a){return a.h||(a.h=a.i())}function Mf(){}var Bi={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function uu(){Y.call(this,"d")}k(uu,Y);function lu(){Y.call(this,"c")}k(lu,Y);var Hn={},Ff=null;function So(){return Ff=Ff||new qe}Hn.La="serverreachability";function Uf(a){Y.call(this,Hn.La,a)}k(Uf,Y);function zi(a){let l=So();Ye(l,new Uf(l))}Hn.STAT_EVENT="statevent";function qf(a,l){Y.call(this,Hn.STAT_EVENT,a),this.stat=l}k(qf,Y);function Xe(a){let l=So();Ye(l,new qf(l,a))}Hn.Ma="timingevent";function jf(a,l){Y.call(this,Hn.Ma,a),this.size=l}k(jf,Y);function $i(a,l){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},l)}function Gi(){this.g=!0}Gi.prototype.xa=function(){this.g=!1};function Nv(a,l,d,g,A,C){a.info(function(){if(a.g)if(C)for(var M="",fe=C.split("&"),Fe=0;Fe<fe.length;Fe++){var ce=fe[Fe].split("=");if(1<ce.length){var je=ce[0];ce=ce[1];var Be=je.split("_");M=2<=Be.length&&Be[1]=="type"?M+(je+"="+ce+"&"):M+(je+"=redacted&")}}else M=null;else M=C;return"XMLHTTP REQ ("+g+") [attempt "+A+"]: "+l+`
`+d+`
`+M})}function kv(a,l,d,g,A,C,M){a.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+A+"]: "+l+`
`+d+`
`+C+" "+M})}function kr(a,l,d,g){a.info(function(){return"XMLHTTP TEXT ("+l+"): "+xv(a,d)+(g?" "+g:"")})}function Ov(a,l){a.info(function(){return"TIMEOUT: "+l})}Gi.prototype.info=function(){};function xv(a,l){if(!a.g)return l;if(!l)return null;try{var d=JSON.parse(l);if(d){for(a=0;a<d.length;a++)if(Array.isArray(d[a])){var g=d[a];if(!(2>g.length)){var A=g[1];if(Array.isArray(A)&&!(1>A.length)){var C=A[0];if(C!="noop"&&C!="stop"&&C!="close")for(var M=1;M<A.length;M++)A[M]=""}}}}return au(d)}catch{return l}}var Ro={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Bf={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},hu;function Po(){}k(Po,cu),Po.prototype.g=function(){return new XMLHttpRequest},Po.prototype.i=function(){return{}},hu=new Po;function sn(a,l,d,g){this.j=a,this.i=l,this.l=d,this.R=g||1,this.U=new ji(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new zf}function zf(){this.i=null,this.g="",this.h=!1}var $f={},du={};function fu(a,l,d){a.L=1,a.v=ko(Mt(l)),a.m=d,a.P=!0,Gf(a,null)}function Gf(a,l){a.F=Date.now(),Co(a),a.A=Mt(a.v);var d=a.A,g=a.R;Array.isArray(g)||(g=[String(g)]),sp(d.i,"t",g),a.C=0,d=a.j.J,a.h=new zf,a.g=Tp(a.j,d?l:null,!a.m),0<a.O&&(a.M=new Pv(y(a.Y,a,a.g),a.O)),l=a.U,d=a.g,g=a.ca;var A="readystatechange";Array.isArray(A)||(A&&(xf[0]=A.toString()),A=xf);for(var C=0;C<A.length;C++){var M=Nr(d,A[C],g||l.handleEvent,!1,l.h||l);if(!M)break;l.g[M.key]=M}l=a.H?f(a.H):{},a.m?(a.u||(a.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,l)):(a.u="GET",a.g.ea(a.A,a.u,null,l)),zi(),Nv(a.i,a.u,a.A,a.l,a.R,a.m)}sn.prototype.ca=function(a){a=a.target;let l=this.M;l&&Ft(a)==3?l.j():this.Y(a)},sn.prototype.Y=function(a){try{if(a==this.g)e:{let Be=Ft(this.g);var l=this.g.Ba();let Vr=this.g.Z();if(!(3>Be)&&(Be!=3||this.g&&(this.h.h||this.g.oa()||dp(this.g)))){this.J||Be!=4||l==7||(l==8||0>=Vr?zi(3):zi(2)),pu(this);var d=this.g.Z();this.X=d;t:if(Wf(this)){var g=dp(this.g);a="";var A=g.length,C=Ft(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Qn(this),Wi(this);var M="";break t}this.h.i=new c.TextDecoder}for(l=0;l<A;l++)this.h.h=!0,a+=this.h.i.decode(g[l],{stream:!(C&&l==A-1)});g.length=0,this.h.g+=a,this.C=0,M=this.h.g}else M=this.g.oa();if(this.o=d==200,kv(this.i,this.u,this.A,this.l,this.R,Be,d),this.o){if(this.T&&!this.K){t:{if(this.g){var fe,Fe=this.g;if((fe=Fe.g?Fe.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!z(fe)){var ce=fe;break t}}ce=null}if(d=ce)kr(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,mu(this,d);else{this.o=!1,this.s=3,Xe(12),Qn(this),Wi(this);break e}}if(this.P){d=!0;let vt;for(;!this.J&&this.C<M.length;)if(vt=Vv(this,M),vt==du){Be==4&&(this.s=4,Xe(14),d=!1),kr(this.i,this.l,null,"[Incomplete Response]");break}else if(vt==$f){this.s=4,Xe(15),kr(this.i,this.l,M,"[Invalid Chunk]"),d=!1;break}else kr(this.i,this.l,vt,null),mu(this,vt);if(Wf(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Be!=4||M.length!=0||this.h.h||(this.s=1,Xe(16),d=!1),this.o=this.o&&d,!d)kr(this.i,this.l,M,"[Invalid Chunked Response]"),Qn(this),Wi(this);else if(0<M.length&&!this.W){this.W=!0;var je=this.j;je.g==this&&je.ba&&!je.M&&(je.j.info("Great, no buffering proxy detected. Bytes received: "+M.length),wu(je),je.M=!0,Xe(11))}}else kr(this.i,this.l,M,null),mu(this,M);Be==4&&Qn(this),this.o&&!this.J&&(Be==4?vp(this.j,this):(this.o=!1,Co(this)))}else Xv(this.g),d==400&&0<M.indexOf("Unknown SID")?(this.s=3,Xe(12)):(this.s=0,Xe(13)),Qn(this),Wi(this)}}}catch{}finally{}};function Wf(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Vv(a,l){var d=a.C,g=l.indexOf(`
`,d);return g==-1?du:(d=Number(l.substring(d,g)),isNaN(d)?$f:(g+=1,g+d>l.length?du:(l=l.slice(g,g+d),a.C=g+d,l)))}sn.prototype.cancel=function(){this.J=!0,Qn(this)};function Co(a){a.S=Date.now()+a.I,Kf(a,a.I)}function Kf(a,l){if(a.B!=null)throw Error("WatchDog timer not null");a.B=$i(y(a.ba,a),l)}function pu(a){a.B&&(c.clearTimeout(a.B),a.B=null)}sn.prototype.ba=function(){this.B=null;let a=Date.now();0<=a-this.S?(Ov(this.i,this.A),this.L!=2&&(zi(),Xe(17)),Qn(this),this.s=2,Wi(this)):Kf(this,this.S-a)};function Wi(a){a.j.G==0||a.J||vp(a.j,a)}function Qn(a){pu(a);var l=a.M;l&&typeof l.ma=="function"&&l.ma(),a.M=null,Vf(a.U),a.g&&(l=a.g,a.g=null,l.abort(),l.ma())}function mu(a,l){try{var d=a.j;if(d.G!=0&&(d.g==a||gu(d.h,a))){if(!a.K&&gu(d.h,a)&&d.G==3){try{var g=d.Da.g.parse(l)}catch{g=null}if(Array.isArray(g)&&g.length==3){var A=g;if(A[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<a.F)Mo(d),Vo(d);else break e;Iu(d),Xe(18)}}else d.za=A[1],0<d.za-d.T&&37500>A[2]&&d.F&&d.v==0&&!d.C&&(d.C=$i(y(d.Za,d),6e3));if(1>=Jf(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else Yn(d,11)}else if((a.K||d.g==a)&&Mo(d),!z(l))for(A=d.Da.g.parse(l),l=0;l<A.length;l++){let ce=A[l];if(d.T=ce[0],ce=ce[1],d.G==2)if(ce[0]=="c"){d.K=ce[1],d.ia=ce[2];let je=ce[3];je!=null&&(d.la=je,d.j.info("VER="+d.la));let Be=ce[4];Be!=null&&(d.Aa=Be,d.j.info("SVER="+d.Aa));let Vr=ce[5];Vr!=null&&typeof Vr=="number"&&0<Vr&&(g=1.5*Vr,d.L=g,d.j.info("backChannelRequestTimeoutMs_="+g)),g=d;let vt=a.g;if(vt){let Uo=vt.g?vt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Uo){var C=g.h;C.g||Uo.indexOf("spdy")==-1&&Uo.indexOf("quic")==-1&&Uo.indexOf("h2")==-1||(C.j=C.l,C.g=new Set,C.h&&(_u(C,C.h),C.h=null))}if(g.D){let Eu=vt.g?vt.g.getResponseHeader("X-HTTP-Session-Id"):null;Eu&&(g.ya=Eu,_e(g.I,g.D,Eu))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-a.F,d.j.info("Handshake RTT: "+d.R+"ms")),g=d;var M=a;if(g.qa=Ep(g,g.J?g.ia:null,g.W),M.K){Yf(g.h,M);var fe=M,Fe=g.L;Fe&&(fe.I=Fe),fe.B&&(pu(fe),Co(fe)),g.g=M}else _p(g);0<d.i.length&&Lo(d)}else ce[0]!="stop"&&ce[0]!="close"||Yn(d,7);else d.G==3&&(ce[0]=="stop"||ce[0]=="close"?ce[0]=="stop"?Yn(d,7):vu(d):ce[0]!="noop"&&d.l&&d.l.ta(ce),d.v=0)}}zi(4)}catch{}}var Lv=class{constructor(a,l){this.g=a,this.map=l}};function Hf(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Qf(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Jf(a){return a.h?1:a.g?a.g.size:0}function gu(a,l){return a.h?a.h==l:a.g?a.g.has(l):!1}function _u(a,l){a.g?a.g.add(l):a.h=l}function Yf(a,l){a.h&&a.h==l?a.h=null:a.g&&a.g.has(l)&&a.g.delete(l)}Hf.prototype.cancel=function(){if(this.i=Xf(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Xf(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let l=a.i;for(let d of a.g.values())l=l.concat(d.D);return l}return V(a.i)}function Mv(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var l=[],d=a.length,g=0;g<d;g++)l.push(a[g]);return l}l=[],d=0;for(g in a)l[d++]=a[g];return l}function Fv(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var l=[];a=a.length;for(var d=0;d<a;d++)l.push(d);return l}l=[],d=0;for(let g in a)l[d++]=g;return l}}}function Zf(a,l){if(a.forEach&&typeof a.forEach=="function")a.forEach(l,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,l,void 0);else for(var d=Fv(a),g=Mv(a),A=g.length,C=0;C<A;C++)l.call(void 0,g[C],d&&d[C],a)}var ep=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Uv(a,l){if(a){a=a.split("&");for(var d=0;d<a.length;d++){var g=a[d].indexOf("="),A=null;if(0<=g){var C=a[d].substring(0,g);A=a[d].substring(g+1)}else C=a[d];l(C,A?decodeURIComponent(A.replace(/\+/g," ")):"")}}}function Jn(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Jn){this.h=a.h,Do(this,a.j),this.o=a.o,this.g=a.g,No(this,a.s),this.l=a.l;var l=a.i,d=new Qi;d.i=l.i,l.g&&(d.g=new Map(l.g),d.h=l.h),tp(this,d),this.m=a.m}else a&&(l=String(a).match(ep))?(this.h=!1,Do(this,l[1]||"",!0),this.o=Ki(l[2]||""),this.g=Ki(l[3]||"",!0),No(this,l[4]),this.l=Ki(l[5]||"",!0),tp(this,l[6]||"",!0),this.m=Ki(l[7]||"")):(this.h=!1,this.i=new Qi(null,this.h))}Jn.prototype.toString=function(){var a=[],l=this.j;l&&a.push(Hi(l,np,!0),":");var d=this.g;return(d||l=="file")&&(a.push("//"),(l=this.o)&&a.push(Hi(l,np,!0),"@"),a.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&a.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&a.push("/"),a.push(Hi(d,d.charAt(0)=="/"?Bv:jv,!0))),(d=this.i.toString())&&a.push("?",d),(d=this.m)&&a.push("#",Hi(d,$v)),a.join("")};function Mt(a){return new Jn(a)}function Do(a,l,d){a.j=d?Ki(l,!0):l,a.j&&(a.j=a.j.replace(/:$/,""))}function No(a,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);a.s=l}else a.s=null}function tp(a,l,d){l instanceof Qi?(a.i=l,Gv(a.i,a.h)):(d||(l=Hi(l,zv)),a.i=new Qi(l,a.h))}function _e(a,l,d){a.i.set(l,d)}function ko(a){return _e(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Ki(a,l){return a?l?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Hi(a,l,d){return typeof a=="string"?(a=encodeURI(a).replace(l,qv),d&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function qv(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var np=/[#\/\?@]/g,jv=/[#\?:]/g,Bv=/[#\?]/g,zv=/[#\?@]/g,$v=/#/g;function Qi(a,l){this.h=this.g=null,this.i=a||null,this.j=!!l}function on(a){a.g||(a.g=new Map,a.h=0,a.i&&Uv(a.i,function(l,d){a.add(decodeURIComponent(l.replace(/\+/g," ")),d)}))}n=Qi.prototype,n.add=function(a,l){on(this),this.i=null,a=Or(this,a);var d=this.g.get(a);return d||this.g.set(a,d=[]),d.push(l),this.h+=1,this};function rp(a,l){on(a),l=Or(a,l),a.g.has(l)&&(a.i=null,a.h-=a.g.get(l).length,a.g.delete(l))}function ip(a,l){return on(a),l=Or(a,l),a.g.has(l)}n.forEach=function(a,l){on(this),this.g.forEach(function(d,g){d.forEach(function(A){a.call(l,A,g,this)},this)},this)},n.na=function(){on(this);let a=Array.from(this.g.values()),l=Array.from(this.g.keys()),d=[];for(let g=0;g<l.length;g++){let A=a[g];for(let C=0;C<A.length;C++)d.push(l[g])}return d},n.V=function(a){on(this);let l=[];if(typeof a=="string")ip(this,a)&&(l=l.concat(this.g.get(Or(this,a))));else{a=Array.from(this.g.values());for(let d=0;d<a.length;d++)l=l.concat(a[d])}return l},n.set=function(a,l){return on(this),this.i=null,a=Or(this,a),ip(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[l]),this.h+=1,this},n.get=function(a,l){return a?(a=this.V(a),0<a.length?String(a[0]):l):l};function sp(a,l,d){rp(a,l),0<d.length&&(a.i=null,a.g.set(Or(a,l),V(d)),a.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],l=Array.from(this.g.keys());for(var d=0;d<l.length;d++){var g=l[d];let C=encodeURIComponent(String(g)),M=this.V(g);for(g=0;g<M.length;g++){var A=C;M[g]!==""&&(A+="="+encodeURIComponent(String(M[g]))),a.push(A)}}return this.i=a.join("&")};function Or(a,l){return l=String(l),a.j&&(l=l.toLowerCase()),l}function Gv(a,l){l&&!a.j&&(on(a),a.i=null,a.g.forEach(function(d,g){var A=g.toLowerCase();g!=A&&(rp(this,g),sp(this,A,d))},a)),a.j=l}function Wv(a,l){let d=new Gi;if(c.Image){let g=new Image;g.onload=S(an,d,"TestLoadImage: loaded",!0,l,g),g.onerror=S(an,d,"TestLoadImage: error",!1,l,g),g.onabort=S(an,d,"TestLoadImage: abort",!1,l,g),g.ontimeout=S(an,d,"TestLoadImage: timeout",!1,l,g),c.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=a}else l(!1)}function Kv(a,l){let d=new Gi,g=new AbortController,A=setTimeout(()=>{g.abort(),an(d,"TestPingServer: timeout",!1,l)},1e4);fetch(a,{signal:g.signal}).then(C=>{clearTimeout(A),C.ok?an(d,"TestPingServer: ok",!0,l):an(d,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(A),an(d,"TestPingServer: error",!1,l)})}function an(a,l,d,g,A){try{A&&(A.onload=null,A.onerror=null,A.onabort=null,A.ontimeout=null),g(d)}catch{}}function Hv(){this.g=new Dv}function Qv(a,l,d){let g=d||"";try{Zf(a,function(A,C){let M=A;h(A)&&(M=au(A)),l.push(g+C+"="+encodeURIComponent(M))})}catch(A){throw l.push(g+"type="+encodeURIComponent("_badmap")),A}}function Ji(a){this.l=a.Ub||null,this.j=a.eb||!1}k(Ji,cu),Ji.prototype.g=function(){return new Oo(this.l,this.j)},Ji.prototype.i=function(a){return function(){return a}}({});function Oo(a,l){qe.call(this),this.D=a,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}k(Oo,qe),n=Oo.prototype,n.open=function(a,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=l,this.readyState=1,Xi(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(l.body=a),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Yi(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Xi(this)),this.g&&(this.readyState=3,Xi(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;op(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function op(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var l=a.value?a.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!a.done}))&&(this.response=this.responseText+=l)}a.done?Yi(this):Xi(this),this.readyState==3&&op(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,Yi(this))},n.Qa=function(a){this.g&&(this.response=a,Yi(this))},n.ga=function(){this.g&&Yi(this)};function Yi(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Xi(a)}n.setRequestHeader=function(a,l){this.u.append(a,l)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],l=this.h.entries();for(var d=l.next();!d.done;)d=d.value,a.push(d[0]+": "+d[1]),d=l.next();return a.join(`\r
`)};function Xi(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Oo.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function ap(a){let l="";return Z(a,function(d,g){l+=g,l+=":",l+=d,l+=`\r
`}),l}function yu(a,l,d){e:{for(g in d){var g=!1;break e}g=!0}g||(d=ap(d),typeof a=="string"?d!=null&&encodeURIComponent(String(d)):_e(a,l,d))}function we(a){qe.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}k(we,qe);var Jv=/^https?$/i,Yv=["POST","PUT"];n=we.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,l,d,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);l=l?l.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():hu.g(),this.v=this.o?Lf(this.o):Lf(hu),this.g.onreadystatechange=y(this.Ea,this);try{this.B=!0,this.g.open(l,String(a),!0),this.B=!1}catch(C){cp(this,C);return}if(a=d||"",d=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var A in g)d.set(A,g[A]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let C of g.keys())d.set(C,g.get(C));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(d.keys()).find(C=>C.toLowerCase()=="content-type"),A=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(Yv,l,void 0))||g||A||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[C,M]of d)this.g.setRequestHeader(C,M);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{hp(this),this.u=!0,this.g.send(a),this.u=!1}catch(C){cp(this,C)}};function cp(a,l){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=l,a.m=5,up(a),xo(a)}function up(a){a.A||(a.A=!0,Ye(a,"complete"),Ye(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,Ye(this,"complete"),Ye(this,"abort"),xo(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),xo(this,!0)),we.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?lp(this):this.bb())},n.bb=function(){lp(this)};function lp(a){if(a.h&&typeof o<"u"&&(!a.v[1]||Ft(a)!=4||a.Z()!=2)){if(a.u&&Ft(a)==4)kf(a.Ea,0,a);else if(Ye(a,"readystatechange"),Ft(a)==4){a.h=!1;try{let M=a.Z();e:switch(M){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var d;if(!(d=l)){var g;if(g=M===0){var A=String(a.D).match(ep)[1]||null;!A&&c.self&&c.self.location&&(A=c.self.location.protocol.slice(0,-1)),g=!Jv.test(A?A.toLowerCase():"")}d=g}if(d)Ye(a,"complete"),Ye(a,"success");else{a.m=6;try{var C=2<Ft(a)?a.g.statusText:""}catch{C=""}a.l=C+" ["+a.Z()+"]",up(a)}}finally{xo(a)}}}}function xo(a,l){if(a.g){hp(a);let d=a.g,g=a.v[0]?()=>{}:null;a.g=null,a.v=null,l||Ye(a,"ready");try{d.onreadystatechange=g}catch{}}}function hp(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function Ft(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<Ft(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var l=this.g.responseText;return a&&l.indexOf(a)==0&&(l=l.substring(a.length)),Cv(l)}};function dp(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Xv(a){let l={};a=(a.g&&2<=Ft(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<a.length;g++){if(z(a[g]))continue;var d=E(a[g]);let A=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let C=l[A]||[];l[A]=C,C.push(d)}b(l,function(g){return g.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Zi(a,l,d){return d&&d.internalChannelParams&&d.internalChannelParams[a]||l}function fp(a){this.Aa=0,this.i=[],this.j=new Gi,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Zi("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Zi("baseRetryDelayMs",5e3,a),this.cb=Zi("retryDelaySeedMs",1e4,a),this.Wa=Zi("forwardChannelMaxRetries",2,a),this.wa=Zi("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Hf(a&&a.concurrentRequestLimit),this.Da=new Hv,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=fp.prototype,n.la=8,n.G=1,n.connect=function(a,l,d,g){Xe(0),this.W=a,this.H=l||{},d&&g!==void 0&&(this.H.OSID=d,this.H.OAID=g),this.F=this.X,this.I=Ep(this,null,this.W),Lo(this)};function vu(a){if(pp(a),a.G==3){var l=a.U++,d=Mt(a.I);if(_e(d,"SID",a.K),_e(d,"RID",l),_e(d,"TYPE","terminate"),es(a,d),l=new sn(a,a.j,l),l.L=2,l.v=ko(Mt(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=l.v,d=!0),d||(l.g=Tp(l.j,null),l.g.ea(l.v)),l.F=Date.now(),Co(l)}wp(a)}function Vo(a){a.g&&(wu(a),a.g.cancel(),a.g=null)}function pp(a){Vo(a),a.u&&(c.clearTimeout(a.u),a.u=null),Mo(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function Lo(a){if(!Qf(a.h)&&!a.s){a.s=!0;var l=a.Ga;nt||F(),P||(nt(),P=!0),N.add(l,a),a.B=0}}function Zv(a,l){return Jf(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=l.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=$i(y(a.Ga,a,l),Ip(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;let A=new sn(this,this.j,a),C=this.o;if(this.S&&(C?(C=f(C),I(C,this.S)):C=this.S),this.m!==null||this.O||(A.H=C,C=null),this.P)e:{for(var l=0,d=0;d<this.i.length;d++){t:{var g=this.i[d];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(l+=g,4096<l){l=d;break e}if(l===4096||d===this.i.length-1){l=d+1;break e}}l=1e3}else l=1e3;l=gp(this,A,l),d=Mt(this.I),_e(d,"RID",a),_e(d,"CVER",22),this.D&&_e(d,"X-HTTP-Session-Id",this.D),es(this,d),C&&(this.O?l="headers="+encodeURIComponent(String(ap(C)))+"&"+l:this.m&&yu(d,this.m,C)),_u(this.h,A),this.Ua&&_e(d,"TYPE","init"),this.P?(_e(d,"$req",l),_e(d,"SID","null"),A.T=!0,fu(A,d,null)):fu(A,d,l),this.G=2}}else this.G==3&&(a?mp(this,a):this.i.length==0||Qf(this.h)||mp(this))};function mp(a,l){var d;l?d=l.l:d=a.U++;let g=Mt(a.I);_e(g,"SID",a.K),_e(g,"RID",d),_e(g,"AID",a.T),es(a,g),a.m&&a.o&&yu(g,a.m,a.o),d=new sn(a,a.j,d,a.B+1),a.m===null&&(d.H=a.o),l&&(a.i=l.D.concat(a.i)),l=gp(a,d,1e3),d.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),_u(a.h,d),fu(d,g,l)}function es(a,l){a.H&&Z(a.H,function(d,g){_e(l,g,d)}),a.l&&Zf({},function(d,g){_e(l,g,d)})}function gp(a,l,d){d=Math.min(a.i.length,d);var g=a.l?y(a.l.Na,a.l,a):null;e:{var A=a.i;let C=-1;for(;;){let M=["count="+d];C==-1?0<d?(C=A[0].g,M.push("ofs="+C)):C=0:M.push("ofs="+C);let fe=!0;for(let Fe=0;Fe<d;Fe++){let ce=A[Fe].g,je=A[Fe].map;if(ce-=C,0>ce)C=Math.max(0,A[Fe].g-100),fe=!1;else try{Qv(je,M,"req"+ce+"_")}catch{g&&g(je)}}if(fe){g=M.join("&");break e}}}return a=a.i.splice(0,d),l.D=a,g}function _p(a){if(!a.g&&!a.u){a.Y=1;var l=a.Fa;nt||F(),P||(nt(),P=!0),N.add(l,a),a.v=0}}function Iu(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=$i(y(a.Fa,a),Ip(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,yp(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=$i(y(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Xe(10),Vo(this),yp(this))};function wu(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function yp(a){a.g=new sn(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var l=Mt(a.qa);_e(l,"RID","rpc"),_e(l,"SID",a.K),_e(l,"AID",a.T),_e(l,"CI",a.F?"0":"1"),!a.F&&a.ja&&_e(l,"TO",a.ja),_e(l,"TYPE","xmlhttp"),es(a,l),a.m&&a.o&&yu(l,a.m,a.o),a.L&&(a.g.I=a.L);var d=a.g;a=a.ia,d.L=1,d.v=ko(Mt(l)),d.m=null,d.P=!0,Gf(d,a)}n.Za=function(){this.C!=null&&(this.C=null,Vo(this),Iu(this),Xe(19))};function Mo(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function vp(a,l){var d=null;if(a.g==l){Mo(a),wu(a),a.g=null;var g=2}else if(gu(a.h,l))d=l.D,Yf(a.h,l),g=1;else return;if(a.G!=0){if(l.o)if(g==1){d=l.m?l.m.length:0,l=Date.now()-l.F;var A=a.B;g=So(),Ye(g,new jf(g,d)),Lo(a)}else _p(a);else if(A=l.s,A==3||A==0&&0<l.X||!(g==1&&Zv(a,l)||g==2&&Iu(a)))switch(d&&0<d.length&&(l=a.h,l.i=l.i.concat(d)),A){case 1:Yn(a,5);break;case 4:Yn(a,10);break;case 3:Yn(a,6);break;default:Yn(a,2)}}}function Ip(a,l){let d=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(d*=2),d*l}function Yn(a,l){if(a.j.info("Error code "+l),l==2){var d=y(a.fb,a),g=a.Xa;let A=!g;g=new Jn(g||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Do(g,"https"),ko(g),A?Wv(g.toString(),d):Kv(g.toString(),d)}else Xe(2);a.G=0,a.l&&a.l.sa(l),wp(a),pp(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Xe(2)):(this.j.info("Failed to ping google.com"),Xe(1))};function wp(a){if(a.G=0,a.ka=[],a.l){let l=Xf(a.h);(l.length!=0||a.i.length!=0)&&(O(a.ka,l),O(a.ka,a.i),a.h.i.length=0,V(a.i),a.i.length=0),a.l.ra()}}function Ep(a,l,d){var g=d instanceof Jn?Mt(d):new Jn(d);if(g.g!="")l&&(g.g=l+"."+g.g),No(g,g.s);else{var A=c.location;g=A.protocol,l=l?l+"."+A.hostname:A.hostname,A=+A.port;var C=new Jn(null);g&&Do(C,g),l&&(C.g=l),A&&No(C,A),d&&(C.l=d),g=C}return d=a.D,l=a.ya,d&&l&&_e(g,d,l),_e(g,"VER",a.la),es(a,g),g}function Tp(a,l,d){if(l&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=a.Ca&&!a.pa?new we(new Ji({eb:d})):new we(a.pa),l.Ha(a.J),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function bp(){}n=bp.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Fo(){}Fo.prototype.g=function(a,l){return new it(a,l)};function it(a,l){qe.call(this),this.g=new fp(l),this.l=a,this.h=l&&l.messageUrlParams||null,a=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(a?a["X-WebChannel-Content-Type"]=l.messageContentType:a={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(a?a["X-WebChannel-Client-Profile"]=l.va:a={"X-WebChannel-Client-Profile":l.va}),this.g.S=a,(a=l&&l.Sb)&&!z(a)&&(this.g.m=a),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!z(l)&&(this.g.D=l,a=this.h,a!==null&&l in a&&(a=this.h,l in a&&delete a[l])),this.j=new xr(this)}k(it,qe),it.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},it.prototype.close=function(){vu(this.g)},it.prototype.o=function(a){var l=this.g;if(typeof a=="string"){var d={};d.__data__=a,a=d}else this.u&&(d={},d.__data__=au(a),a=d);l.i.push(new Lv(l.Ya++,a)),l.G==3&&Lo(l)},it.prototype.N=function(){this.g.l=null,delete this.j,vu(this.g),delete this.g,it.aa.N.call(this)};function Ap(a){uu.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var l=a.__sm__;if(l){e:{for(let d in l){a=d;break e}a=void 0}(this.i=a)&&(a=this.i,l=l!==null&&a in l?l[a]:void 0),this.data=l}else this.data=a}k(Ap,uu);function Sp(){lu.call(this),this.status=1}k(Sp,lu);function xr(a){this.g=a}k(xr,bp),xr.prototype.ua=function(){Ye(this.g,"a")},xr.prototype.ta=function(a){Ye(this.g,new Ap(a))},xr.prototype.sa=function(a){Ye(this.g,new Sp)},xr.prototype.ra=function(){Ye(this.g,"b")},Fo.prototype.createWebChannel=Fo.prototype.g,it.prototype.send=it.prototype.o,it.prototype.open=it.prototype.m,it.prototype.close=it.prototype.close,Nl=Gt.createWebChannelTransport=function(){return new Fo},Dl=Gt.getStatEventTarget=function(){return So()},Cl=Gt.Event=Hn,wa=Gt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Ro.NO_ERROR=0,Ro.TIMEOUT=8,Ro.HTTP_ERROR=6,vs=Gt.ErrorCode=Ro,Bf.COMPLETE="complete",Pl=Gt.EventType=Bf,Mf.EventType=Bi,Bi.OPEN="a",Bi.CLOSE="b",Bi.ERROR="c",Bi.MESSAGE="d",qe.prototype.listen=qe.prototype.K,Gr=Gt.WebChannel=Mf,xE=Gt.FetchXmlHttpFactory=Ji,we.prototype.listenOnce=we.prototype.L,we.prototype.getLastError=we.prototype.Ka,we.prototype.getLastErrorCode=we.prototype.Ba,we.prototype.getStatus=we.prototype.Z,we.prototype.getResponseJson=we.prototype.Oa,we.prototype.getResponseText=we.prototype.oa,we.prototype.send=we.prototype.ea,we.prototype.setWithCredentials=we.prototype.Ha,Rl=Gt.XhrIo=we}).apply(typeof Ia<"u"?Ia:typeof self<"u"?self:typeof window<"u"?window:{});var Wm="@firebase/firestore",Km="4.8.0";var Re=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Re.UNAUTHENTICATED=new Re(null),Re.GOOGLE_CREDENTIALS=new Re("google-credentials-uid"),Re.FIRST_PARTY=new Re("first-party-uid"),Re.MOCK_USER=new Re("mock-user");var ki="11.10.0";var yr=new cn("@firebase/firestore");function Xr(){return yr.logLevel}function x(n,...e){if(yr.logLevel<=se.DEBUG){let t=e.map(Gd);yr.debug(`Firestore (${ki}): ${n}`,...t)}}function Te(n,...e){if(yr.logLevel<=se.ERROR){let t=e.map(Gd);yr.error(`Firestore (${ki}): ${n}`,...t)}}function Ht(n,...e){if(yr.logLevel<=se.WARN){let t=e.map(Gd);yr.warn(`Firestore (${ki}): ${n}`,...t)}}function Gd(n){if(typeof n=="string")return n;try{return function(t){return JSON.stringify(t)}(n)}catch{return n}}function B(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,c_(n,r,t)}function c_(n,e,t){let r=`FIRESTORE (${ki}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Te(r),new Error(r)}function G(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||c_(e,i,r)}function $(n,e){return n}var D={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},L=class extends st{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var ft=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var Va=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Ul=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Re.UNAUTHENTICATED))}shutdown(){}},ql=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},jl=class{constructor(e){this.t=e,this.currentUser=Re.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){G(this.o===void 0,42304);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new ft;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new ft,e.enqueueRetryable(()=>i(this.currentUser))};let o=()=>{let u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},c=u=>{x("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(x("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new ft)}},0),o()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(x("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(G(typeof r.accessToken=="string",31837,{l:r}),new Va(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return G(e===null||typeof e=="string",2055,{h:e}),new Re(e)}},Bl=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Re.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},zl=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Bl(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(Re.FIRST_PARTY))}shutdown(){}invalidateToken(){}},La=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},$l=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,ot(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){G(this.o===void 0,3512);let r=s=>{s.error!=null&&x("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let o=s.token!==this.m;return this.m=s.token,x("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>r(s))};let i=s=>{x("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):x("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new La(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(G(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new La(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function VE(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}function u_(){return new TextEncoder}var Vs=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=VE(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function ee(n,e){return n<e?-1:n>e?1:0}function Gl(n,e){let t=0;for(;t<n.length&&t<e.length;){let r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return ee(r,i);{let s=u_(),o=LE(s.encode(Hm(n,t)),s.encode(Hm(e,t)));return o!==0?o:ee(r,i)}}t+=r>65535?2:1}return ee(n.length,e.length)}function Hm(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function LE(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return ee(n[t],e[t]);return ee(n.length,e.length)}function ci(n,e,t){return n.length===e.length&&n.every((r,i)=>t(r,e[i]))}function l_(n){return n+"\0"}var Qm="__name__",Ma=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&B(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&B(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return ee(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):Gl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return $t.fromString(e.substring(4,e.length-2))}},ue=class n extends Ma{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new L(D.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(i=>i.length>0))}return new n(t)}static emptyPath(){return new n([])}},ME=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Oe=class n extends Ma{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return ME.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Qm}static keyField(){return new n([Qm])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new L(D.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},o=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new L(D.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new L(D.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(o=!o,i++):c!=="."||o?(r+=c,i++):(s(),i++)}if(s(),o)throw new L(D.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var U=class n{constructor(e){this.path=e}static fromPath(e){return new n(ue.fromString(e))}static fromName(e){return new n(ue.fromString(e).popFirst(5))}static empty(){return new n(ue.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ue.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ue.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ue(e.slice()))}};function h_(n,e,t){if(!t)throw new L(D.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function FE(n,e,t,r){if(e===!0&&r===!0)throw new L(D.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Jm(n){if(!U.isDocumentKey(n))throw new L(D.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Ym(n){if(U.isDocumentKey(n))throw new L(D.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function d_(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Vc(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":B(12329,{type:typeof n})}function tt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new L(D.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Vc(n);throw new L(D.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function UE(n,e){if(e<=0)throw new L(D.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}function Pe(n,e){let t={typeString:n};return e&&(t.value=e),t}function ao(n,e){if(!d_(n))throw new L(D.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let o=n[r];if(i&&typeof o!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&o!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new L(D.INVALID_ARGUMENT,t);return!0}var Xm=-62135596800,Zm=1e6,pe=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Zm);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new L(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new L(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Xm)throw new L(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new L(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Zm}_compareTo(e){return this.seconds===e.seconds?ee(this.nanoseconds,e.nanoseconds):ee(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ao(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Xm;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};pe._jsonSchemaVersion="firestore/timestamp/1.0",pe._jsonSchema={type:Pe("string",pe._jsonSchemaVersion),seconds:Pe("number"),nanoseconds:Pe("number")};var H=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new pe(0,0))}static max(){return new n(new pe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var ui=-1,li=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};function Wl(n){return n.fields.find(e=>e.kind===2)}function ar(n){return n.fields.filter(e=>e.kind!==2)}li.UNKNOWN_ID=-1;var ii=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var Ls=class n{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new n(0,pt.min())}};function f_(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=H.fromTimestamp(r===1e9?new pe(t+1,0):new pe(t,r));return new pt(i,U.empty(),e)}function p_(n){return new pt(n.readTime,n.key,ui)}var pt=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(H.min(),U.empty(),ui)}static max(){return new n(H.max(),U.empty(),ui)}};function Wd(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=U.comparator(n.documentKey,e.documentKey),t!==0?t:ee(n.largestBatchId,e.largestBatchId))}var m_="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Fa=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function Un(n){if(n.code!==D.FAILED_PRECONDITION||n.message!==m_)throw n;x("LocalStore","Unexpectedly lost primary lease")}var R=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&B(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let i=0,s=0,o=!1;e.forEach(c=>{++i,c.next(()=>{++s,o&&s===i&&t()},u=>r(u))}),o=!0,s===i&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(i=>i?n.resolve(i):r());return t}static forEach(e,t){let r=[];return e.forEach((i,s)=>{r.push(t.call(this,i,s))}),this.waitFor(r)}static mapArray(e,t){return new n((r,i)=>{let s=e.length,o=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next(p=>{o[h]=p,++c,c===s&&r(o)},p=>i(p))}})}static doWhile(e,t){return new n((r,i)=>{let s=()=>{e()===!0?t().next(()=>{s()},i):r()};s()})}};var at="SimpleDb",Ua=class n{static open(e,t,r,i){try{return new n(t,e.transaction(i,r))}catch(s){throw new mr(t,s)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.S=new ft,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{t.error?this.S.reject(new mr(e,t.error)):this.S.resolve()},this.transaction.onerror=r=>{let i=Kd(r.target.error);this.S.reject(new mr(e,i))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(x(at,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}v(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new Hl(t)}},hi=class n{static delete(e){return x(at,"Removing database:",e),ur(Su().indexedDB.deleteDatabase(e)).toPromise()}static C(){if(!zo())return!1;if(n.F())return!0;let e=Ne(),t=n.M(e),r=0<t&&t<10,i=g_(e),s=0<i&&i<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||s)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.O)==="YES"}static N(e,t){return e.store(t)}static M(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(r)}constructor(e,t,r){this.name=e,this.version=t,this.B=r,this.L=null,n.M(Ne())===12.2&&Te("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async k(e){return this.db||(x(at,"Opening database:",this.name),this.db=await new Promise((t,r)=>{let i=indexedDB.open(this.name,this.version);i.onsuccess=s=>{let o=s.target.result;t(o)},i.onblocked=()=>{r(new mr(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},i.onerror=s=>{let o=s.target.error;o.name==="VersionError"?r(new L(D.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new L(D.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new mr(e,o))},i.onupgradeneeded=s=>{x(at,'Database "'+this.name+'" requires upgrade from version:',s.oldVersion);let o=s.target.result;if(this.L!==null&&this.L!==s.oldVersion)throw new Error(`refusing to open IndexedDB database due to potential corruption of the IndexedDB database data; this corruption could be caused by clicking the "clear site data" button in a web browser; try reloading the web page to re-initialize the IndexedDB database: lastClosedDbVersion=${this.L}, event.oldVersion=${s.oldVersion}, event.newVersion=${s.newVersion}, db.version=${o.version}`);this.B.q(o,i.transaction,s.oldVersion,this.version).next(()=>{x(at,"Database upgrade to version "+this.version+" complete")})}}),this.db.addEventListener("close",t=>{let r=t.target;this.L=r.version},{passive:!0})),this.db.addEventListener("versionchange",t=>{var r;t.newVersion===null&&(Ht('Received "versionchange" event with newVersion===null; notifying the registered DatabaseDeletedListener, if any'),(r=this.databaseDeletedListener)===null||r===void 0||r.call(this))},{passive:!0}),this.db}setDatabaseDeletedListener(e){if(this.databaseDeletedListener)throw new Error("setDatabaseDeletedListener() may only be called once, and it has already been called");this.databaseDeletedListener=e}async runTransaction(e,t,r,i){let s=t==="readonly",o=0;for(;;){++o;try{this.db=await this.k(e);let c=Ua.open(this.db,e,s?"readonly":"readwrite",r),u=i(c).next(h=>(c.v(),h)).catch(h=>(c.abort(h),R.reject(h))).toPromise();return u.catch(()=>{}),await c.D,u}catch(c){let u=c,h=u.name!=="FirebaseError"&&o<3;if(x(at,"Transaction failed with error:",u.message,"Retrying:",h),this.close(),!h)return Promise.reject(u)}}}close(){this.db&&this.db.close(),this.db=void 0}};function g_(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var Kl=class{constructor(e){this.$=e,this.U=!1,this.K=null}get isDone(){return this.U}get W(){return this.K}set cursor(e){this.$=e}done(){this.U=!0}G(e){this.K=e}delete(){return ur(this.$.delete())}},mr=class extends L{constructor(e,t){super(D.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function qn(n){return n.name==="IndexedDbTransactionError"}var Hl=class{constructor(e){this.store=e}put(e,t){let r;return t!==void 0?(x(at,"PUT",this.store.name,e,t),r=this.store.put(t,e)):(x(at,"PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),ur(r)}add(e){return x(at,"ADD",this.store.name,e,e),ur(this.store.add(e))}get(e){return ur(this.store.get(e)).next(t=>(t===void 0&&(t=null),x(at,"GET",this.store.name,e,t),t))}delete(e){return x(at,"DELETE",this.store.name,e),ur(this.store.delete(e))}count(){return x(at,"COUNT",this.store.name),ur(this.store.count())}j(e,t){let r=this.options(e,t),i=r.index?this.store.index(r.index):this.store;if(typeof i.getAll=="function"){let s=i.getAll(r.range);return new R((o,c)=>{s.onerror=u=>{c(u.target.error)},s.onsuccess=u=>{o(u.target.result)}})}{let s=this.cursor(r),o=[];return this.J(s,(c,u)=>{o.push(u)}).next(()=>o)}}H(e,t){let r=this.store.getAll(e,t===null?void 0:t);return new R((i,s)=>{r.onerror=o=>{s(o.target.error)},r.onsuccess=o=>{i(o.target.result)}})}Y(e,t){x(at,"DELETE ALL",this.store.name);let r=this.options(e,t);r.Z=!1;let i=this.cursor(r);return this.J(i,(s,o,c)=>c.delete())}X(e,t){let r;t?r=e:(r={},t=e);let i=this.cursor(r);return this.J(i,t)}ee(e){let t=this.cursor({});return new R((r,i)=>{t.onerror=s=>{let o=Kd(s.target.error);i(o)},t.onsuccess=s=>{let o=s.target.result;o?e(o.primaryKey,o.value).next(c=>{c?o.continue():r()}):r()}})}J(e,t){let r=[];return new R((i,s)=>{e.onerror=o=>{s(o.target.error)},e.onsuccess=o=>{let c=o.target.result;if(!c)return void i();let u=new Kl(c),h=t(c.primaryKey,c.value,u);if(h instanceof R){let p=h.catch(m=>(u.done(),R.reject(m)));r.push(p)}u.isDone?i():u.W===null?c.continue():c.continue(u.W)}}).next(()=>R.waitFor(r))}options(e,t){let r;return e!==void 0&&(typeof e=="string"?r=e:t=e),{index:r,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let r=this.store.index(e.index);return e.Z?r.openKeyCursor(e.range,t):r.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function ur(n){return new R((e,t)=>{n.onsuccess=r=>{let i=r.target.result;e(i)},n.onerror=r=>{let i=Kd(r.target.error);t(i)}})}var eg=!1;function Kd(n){let e=hi.M(Ne());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(n.message.indexOf(t)>=0){let r=new L("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return eg||(eg=!0,setTimeout(()=>{throw r},0)),r}}return n}var Ss="IndexBackfiller",Ql=class{constructor(e,t){this.asyncQueue=e,this.te=t,this.task=null}start(){this.ne(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}ne(e){x(Ss,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.te.re();x(Ss,`Documents written: ${t}`)}catch(t){qn(t)?x(Ss,"Ignoring IndexedDB error during index backfill: ",t):await Un(t)}await this.ne(6e4)})}},Jl=class{constructor(e,t){this.localStore=e,this.persistence=t}async re(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.ie(t,e))}ie(e,t){let r=new Set,i=t,s=!0;return R.doWhile(()=>s===!0&&i>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return x(Ss,`Processing collection: ${o}`),this.se(e,o,i).next(c=>{i-=c,r.add(o)});s=!1})).next(()=>t-i)}se(e,t,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(i=>this.localStore.localDocuments.getNextDocuments(e,t,i,r).next(s=>{let o=s.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this.oe(i,s)).next(c=>(x(Ss,`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c))).next(()=>o.size)}))}oe(e,t){let r=e;return t.changes.forEach((i,s)=>{let o=p_(s);Wd(o,r)>0&&(r=o)}),new pt(r.readTime,r.documentKey,Math.max(t.batchId,e.largestBatchId))}};var We=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};We.ue=-1;var gr=-1;function co(n){return n==null}function Ms(n){return n===0&&1/n==-1/0}function __(n){return typeof n=="number"&&Number.isInteger(n)&&!Ms(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var qa="";function Ke(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=tg(e)),e=qE(n.get(t),e);return tg(e)}function qE(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case qa:t+="";break;default:t+=s}}return t}function tg(n){return n+qa+""}function Nt(n){let e=n.length;if(G(e>=2,64408,{path:n}),e===2)return G(n.charAt(0)===qa&&n.charAt(1)==="",56145,{path:n}),ue.emptyPath();let t=e-2,r=[],i="";for(let s=0;s<e;){let o=n.indexOf(qa,s);switch((o<0||o>t)&&B(50515,{path:n}),n.charAt(o+1)){case"":let c=n.substring(s,o),u;i.length===0?u=c:(i+=c,u=i,i=""),r.push(u);break;case"":i+=n.substring(s,o),i+="\0";break;case"":i+=n.substring(s,o+1);break;default:B(61167,{path:n})}s=o+2}return new ue(r)}var cr="remoteDocuments",uo="owner",Wr="owner",Fs="mutationQueues",jE="userId",Et="mutations",ng="batchId",fr="userMutationsIndex",rg=["userId","batchId"];function Ra(n,e){return[n,Ke(e)]}function y_(n,e,t){return[n,Ke(e),t]}var BE={},di="documentMutations",ja="remoteDocumentsV14",zE=["prefixPath","collectionGroup","readTime","documentId"],Pa="documentKeyIndex",$E=["prefixPath","collectionGroup","documentId"],v_="collectionGroupIndex",GE=["collectionGroup","readTime","prefixPath","documentId"],Us="remoteDocumentGlobal",Yl="remoteDocumentGlobalKey",fi="targets",I_="queryTargetsIndex",WE=["canonicalId","targetId"],pi="targetDocuments",KE=["targetId","path"],Hd="documentTargetsIndex",HE=["path","targetId"],Ba="targetGlobalKey",_r="targetGlobal",qs="collectionParents",QE=["collectionId","parent"],mi="clientMetadata",JE="clientId",Lc="bundles",YE="bundleId",Mc="namedQueries",XE="name",Qd="indexConfiguration",ZE="indexId",Xl="collectionGroupIndex",eT="collectionGroup",Rs="indexState",tT=["indexId","uid"],w_="sequenceNumberIndex",nT=["uid","sequenceNumber"],Ps="indexEntries",rT=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],E_="documentKeyIndex",iT=["indexId","uid","orderedDocumentKey"],Fc="documentOverlays",sT=["userId","collectionPath","documentId"],Zl="collectionPathOverlayIndex",oT=["userId","collectionPath","largestBatchId"],T_="collectionGroupOverlayIndex",aT=["userId","collectionGroup","largestBatchId"],Jd="globals",cT="name",b_=[Fs,Et,di,cr,fi,uo,_r,pi,mi,Us,qs,Lc,Mc],uT=[...b_,Fc],A_=[Fs,Et,di,ja,fi,uo,_r,pi,mi,Us,qs,Lc,Mc,Fc],S_=A_,Yd=[...S_,Qd,Rs,Ps],lT=Yd,R_=[...Yd,Jd],hT=R_;var js=class extends Fa{constructor(e,t){super(),this.ce=e,this.currentSequenceNumber=t}};function Ve(n,e){let t=$(n);return hi.N(t.ce,e)}function ig(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function jn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function P_(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var ve=class n{constructor(e,t){this.comparator=e,this.root=t||Ot.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ot.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ot.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ri(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ri(this.root,e,this.comparator,!1)}getReverseIterator(){return new ri(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ri(this.root,e,this.comparator,!0)}},ri=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Ot=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw B(43730,{key:this.key,value:this.value});if(this.right.isRed())throw B(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw B(27949);return e+(this.isRed()?0:1)}};Ot.EMPTY=null,Ot.RED=!0,Ot.BLACK=!1;Ot.EMPTY=new class{constructor(){this.size=0}get key(){throw B(57766)}get value(){throw B(16141)}get color(){throw B(16727)}get left(){throw B(29726)}get right(){throw B(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Ot(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var he=class n{constructor(e){this.comparator=e,this.data=new ve(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new za(this.data.getIterator())}getIteratorFrom(e){return new za(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},za=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function Kr(n){return n.hasNext()?n.getNext():void 0}var ct=class n{constructor(e){this.fields=e,e.sort(Oe.comparator)}static empty(){return new n([])}unionWith(e){let t=new he(Oe.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ci(this.fields,e.fields,(t,r)=>t.isEqual(r))}};var $a=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var De=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new $a("Invalid base64 string: "+s):s}}(e);return new n(t)}static fromUint8Array(e){let t=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ee(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};De.EMPTY_BYTE_STRING=new De("");var dT=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Qt(n){if(G(!!n,39018),typeof n=="string"){let e=0,t=dT.exec(n);if(G(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ie(n.seconds),nanos:Ie(n.nanos)}}function Ie(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Jt(n){return typeof n=="string"?De.fromBase64String(n):De.fromUint8Array(n)}var C_="server_timestamp",D_="__type__",N_="__previous_value__",k_="__local_write_time__";function Xd(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[D_])===null||t===void 0?void 0:t.stringValue)===C_}function Uc(n){let e=n.mapValue.fields[N_];return Xd(e)?Uc(e):e}function Bs(n){let e=Qt(n.mapValue.fields[k_].timestampValue);return new pe(e.seconds,e.nanos)}var eh=class{constructor(e,t,r,i,s,o,c,u,h,p){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=p}},Ga="(default)",gi=class n{constructor(e,t){this.projectId=e,this.database=t||Ga}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Ga}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var Zd="__type__",O_="__max__",vn={mapValue:{fields:{__type__:{stringValue:O_}}}},ef="__vector__",_i="value",Ca={nullValue:"NULL_VALUE"};function Sn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Xd(n)?4:x_(n)?9007199254740991:qc(n)?10:11:B(28295,{value:n})}function xt(n,e){if(n===e)return!0;let t=Sn(n);if(t!==Sn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Bs(n).isEqual(Bs(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let o=Qt(i.timestampValue),c=Qt(s.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(i,s){return Jt(i.bytesValue).isEqual(Jt(s.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(i,s){return Ie(i.geoPointValue.latitude)===Ie(s.geoPointValue.latitude)&&Ie(i.geoPointValue.longitude)===Ie(s.geoPointValue.longitude)}(n,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return Ie(i.integerValue)===Ie(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let o=Ie(i.doubleValue),c=Ie(s.doubleValue);return o===c?Ms(o)===Ms(c):isNaN(o)&&isNaN(c)}return!1}(n,e);case 9:return ci(n.arrayValue.values||[],e.arrayValue.values||[],xt);case 10:case 11:return function(i,s){let o=i.mapValue.fields||{},c=s.mapValue.fields||{};if(ig(o)!==ig(c))return!1;for(let u in o)if(o.hasOwnProperty(u)&&(c[u]===void 0||!xt(o[u],c[u])))return!1;return!0}(n,e);default:return B(52216,{left:n})}}function zs(n,e){return(n.values||[]).find(t=>xt(t,e))!==void 0}function Rn(n,e){if(n===e)return 0;let t=Sn(n),r=Sn(e);if(t!==r)return ee(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ee(n.booleanValue,e.booleanValue);case 2:return function(s,o){let c=Ie(s.integerValue||s.doubleValue),u=Ie(o.integerValue||o.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(n,e);case 3:return sg(n.timestampValue,e.timestampValue);case 4:return sg(Bs(n),Bs(e));case 5:return Gl(n.stringValue,e.stringValue);case 6:return function(s,o){let c=Jt(s),u=Jt(o);return c.compareTo(u)}(n.bytesValue,e.bytesValue);case 7:return function(s,o){let c=s.split("/"),u=o.split("/");for(let h=0;h<c.length&&h<u.length;h++){let p=ee(c[h],u[h]);if(p!==0)return p}return ee(c.length,u.length)}(n.referenceValue,e.referenceValue);case 8:return function(s,o){let c=ee(Ie(s.latitude),Ie(o.latitude));return c!==0?c:ee(Ie(s.longitude),Ie(o.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return og(n.arrayValue,e.arrayValue);case 10:return function(s,o){var c,u,h,p;let m=s.fields||{},y=o.fields||{},S=(c=m[_i])===null||c===void 0?void 0:c.arrayValue,k=(u=y[_i])===null||u===void 0?void 0:u.arrayValue,V=ee(((h=S==null?void 0:S.values)===null||h===void 0?void 0:h.length)||0,((p=k==null?void 0:k.values)===null||p===void 0?void 0:p.length)||0);return V!==0?V:og(S,k)}(n.mapValue,e.mapValue);case 11:return function(s,o){if(s===vn.mapValue&&o===vn.mapValue)return 0;if(s===vn.mapValue)return 1;if(o===vn.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=o.fields||{},p=Object.keys(h);u.sort(),p.sort();for(let m=0;m<u.length&&m<p.length;++m){let y=Gl(u[m],p[m]);if(y!==0)return y;let S=Rn(c[u[m]],h[p[m]]);if(S!==0)return S}return ee(u.length,p.length)}(n.mapValue,e.mapValue);default:throw B(23264,{le:t})}}function sg(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ee(n,e);let t=Qt(n),r=Qt(e),i=ee(t.seconds,r.seconds);return i!==0?i:ee(t.nanos,r.nanos)}function og(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Rn(t[i],r[i]);if(s)return s}return ee(t.length,r.length)}function yi(n){return th(n)}function th(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){let r=Qt(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return Jt(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return U.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=th(s);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let o of r)s?s=!1:i+=",",i+=`${o}:${th(t.fields[o])}`;return i+"}"}(n.mapValue):B(61005,{value:n})}function Da(n){switch(Sn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Uc(n);return e?16+Da(e):16;case 5:return 2*n.stringValue.length;case 6:return Jt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((i,s)=>i+Da(s),0)}(n.arrayValue);case 10:case 11:return function(r){let i=0;return jn(r.fields,(s,o)=>{i+=s.length+Da(o)}),i}(n.mapValue);default:throw B(13486,{value:n})}}function $s(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function nh(n){return!!n&&"integerValue"in n}function Gs(n){return!!n&&"arrayValue"in n}function ag(n){return!!n&&"nullValue"in n}function cg(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Na(n){return!!n&&"mapValue"in n}function qc(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Zd])===null||t===void 0?void 0:t.stringValue)===ef}function Cs(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return jn(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Cs(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Cs(n.arrayValue.values[t]);return e}return Object.assign({},n)}function x_(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===O_}var V_={mapValue:{fields:{[Zd]:{stringValue:ef},[_i]:{arrayValue:{}}}}};function fT(n){return"nullValue"in n?Ca:"booleanValue"in n?{booleanValue:!1}:"integerValue"in n||"doubleValue"in n?{doubleValue:NaN}:"timestampValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in n?{stringValue:""}:"bytesValue"in n?{bytesValue:""}:"referenceValue"in n?$s(gi.empty(),U.empty()):"geoPointValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in n?{arrayValue:{}}:"mapValue"in n?qc(n)?V_:{mapValue:{}}:B(35942,{value:n})}function pT(n){return"nullValue"in n?{booleanValue:!1}:"booleanValue"in n?{doubleValue:NaN}:"integerValue"in n||"doubleValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in n?{stringValue:""}:"stringValue"in n?{bytesValue:""}:"bytesValue"in n?$s(gi.empty(),U.empty()):"referenceValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in n?{arrayValue:{}}:"arrayValue"in n?V_:"mapValue"in n?qc(n)?{mapValue:{}}:vn:B(61959,{value:n})}function ug(n,e){let t=Rn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?-1:!n.inclusive&&e.inclusive?1:0}function lg(n,e){let t=Rn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?1:!n.inclusive&&e.inclusive?-1:0}var Ge=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Na(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Cs(t)}setAll(e){let t=Oe.emptyPath(),r={},i=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}o?r[c.lastSegment()]=Cs(o):i.push(c.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Na(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return xt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Na(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){jn(t,(i,s)=>e[i]=s);for(let i of r)delete e[i]}clone(){return new n(Cs(this.value))}};function L_(n){let e=[];return jn(n.fields,(t,r)=>{let i=new Oe([t]);if(Na(r)){let s=L_(r.mapValue).fields;if(s.length===0)e.push(i);else for(let o of s)e.push(i.child(o))}else e.push(i)}),new ct(e)}var xe=class n{constructor(e,t,r,i,s,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=c}static newInvalidDocument(e){return new n(e,0,H.min(),H.min(),H.min(),Ge.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,H.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,H.min(),H.min(),Ge.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,H.min(),H.min(),Ge.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(H.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ge.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ge.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=H.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Pn=class{constructor(e,t){this.position=e,this.inclusive=t}};function hg(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],o=n.position[i];if(s.field.isKeyField()?r=U.comparator(U.fromName(o.referenceValue),t.key):r=Rn(o,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function dg(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!xt(n.position[t],e.position[t]))return!1;return!0}var vr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function mT(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var Wa=class{},oe=class n extends Wa{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new sh(e,t,r):t==="array-contains"?new ch(e,r):t==="in"?new Ka(e,r):t==="not-in"?new uh(e,r):t==="array-contains-any"?new lh(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new oh(e,r):new ah(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Rn(t,this.value)):t!==null&&Sn(this.value)===Sn(t)&&this.matchesComparison(Rn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return B(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},le=class n extends Wa{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return vi(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function vi(n){return n.op==="and"}function rh(n){return n.op==="or"}function tf(n){return M_(n)&&vi(n)}function M_(n){for(let e of n.filters)if(e instanceof le)return!1;return!0}function ih(n){if(n instanceof oe)return n.field.canonicalString()+n.op.toString()+yi(n.value);if(tf(n))return n.filters.map(e=>ih(e)).join(",");{let e=n.filters.map(t=>ih(t)).join(",");return`${n.op}(${e})`}}function F_(n,e){return n instanceof oe?function(r,i){return i instanceof oe&&r.op===i.op&&r.field.isEqual(i.field)&&xt(r.value,i.value)}(n,e):n instanceof le?function(r,i){return i instanceof le&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,o,c)=>s&&F_(o,i.filters[c]),!0):!1}(n,e):void B(19439)}function U_(n,e){let t=n.filters.concat(e);return le.create(t,n.op)}function q_(n){return n instanceof oe?function(t){return`${t.field.canonicalString()} ${t.op} ${yi(t.value)}`}(n):n instanceof le?function(t){return t.op.toString()+" {"+t.getFilters().map(q_).join(" ,")+"}"}(n):"Filter"}var sh=class extends oe{constructor(e,t,r){super(e,t,r),this.key=U.fromName(r.referenceValue)}matches(e){let t=U.comparator(e.key,this.key);return this.matchesComparison(t)}},oh=class extends oe{constructor(e,t){super(e,"in",t),this.keys=j_("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},ah=class extends oe{constructor(e,t){super(e,"not-in",t),this.keys=j_("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function j_(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>U.fromName(r.referenceValue))}var ch=class extends oe{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Gs(t)&&zs(t.arrayValue,this.value)}},Ka=class extends oe{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&zs(this.value.arrayValue,t)}},uh=class extends oe{constructor(e,t){super(e,"not-in",t)}matches(e){if(zs(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!zs(this.value.arrayValue,t)}},lh=class extends oe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Gs(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>zs(this.value.arrayValue,r))}};var hh=class{constructor(e,t=null,r=[],i=[],s=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=c,this.Pe=null}};function dh(n,e=null,t=[],r=[],i=null,s=null,o=null){return new hh(n,e,t,r,i,s,o)}function Ir(n){let e=$(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>ih(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),co(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>yi(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>yi(r)).join(",")),e.Pe=t}return e.Pe}function lo(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!mT(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!F_(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!dg(n.startAt,e.startAt)&&dg(n.endAt,e.endAt)}function Ha(n){return U.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function Qa(n,e){return n.filters.filter(t=>t instanceof oe&&t.field.isEqual(e))}function fg(n,e,t){let r=Ca,i=!0;for(let s of Qa(n,e)){let o=Ca,c=!0;switch(s.op){case"<":case"<=":o=fT(s.value);break;case"==":case"in":case">=":o=s.value;break;case">":o=s.value,c=!1;break;case"!=":case"not-in":o=Ca}ug({value:r,inclusive:i},{value:o,inclusive:c})<0&&(r=o,i=c)}if(t!==null){for(let s=0;s<n.orderBy.length;++s)if(n.orderBy[s].field.isEqual(e)){let o=t.position[s];ug({value:r,inclusive:i},{value:o,inclusive:t.inclusive})<0&&(r=o,i=t.inclusive);break}}return{value:r,inclusive:i}}function pg(n,e,t){let r=vn,i=!0;for(let s of Qa(n,e)){let o=vn,c=!0;switch(s.op){case">=":case">":o=pT(s.value),c=!1;break;case"==":case"in":case"<=":o=s.value;break;case"<":o=s.value,c=!1;break;case"!=":case"not-in":o=vn}lg({value:r,inclusive:i},{value:o,inclusive:c})>0&&(r=o,i=c)}if(t!==null){for(let s=0;s<n.orderBy.length;++s)if(n.orderBy[s].field.isEqual(e)){let o=t.position[s];lg({value:r,inclusive:i},{value:o,inclusive:t.inclusive})>0&&(r=o,i=t.inclusive);break}}return{value:r,inclusive:i}}var Cn=class{constructor(e,t=null,r=[],i=[],s=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=c,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function B_(n,e,t,r,i,s,o,c){return new Cn(n,e,t,r,i,s,o,c)}function ho(n){return new Cn(n)}function mg(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function z_(n){return n.collectionGroup!==null}function Ds(n){let e=$(n);if(e.Te===null){e.Te=[];let t=new Set;for(let s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new he(Oe.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(h=>{h.isInequality()&&(c=c.add(h.field))})}),c})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new vr(s,r))}),t.has(Oe.keyField().canonicalString())||e.Te.push(new vr(Oe.keyField(),r))}return e.Te}function lt(n){let e=$(n);return e.Ie||(e.Ie=gT(e,Ds(n))),e.Ie}function gT(n,e){if(n.limitType==="F")return dh(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(i=>{let s=i.dir==="desc"?"asc":"desc";return new vr(i.field,s)});let t=n.endAt?new Pn(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Pn(n.startAt.position,n.startAt.inclusive):null;return dh(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function fh(n,e){let t=n.filters.concat([e]);return new Cn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Ja(n,e,t){return new Cn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function jc(n,e){return lo(lt(n),lt(e))&&n.limitType===e.limitType}function $_(n){return`${Ir(lt(n))}|lt:${n.limitType}`}function Zr(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(i=>q_(i)).join(", ")}]`),co(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(i=>yi(i)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(i=>yi(i)).join(",")),`Target(${r})`}(lt(n))}; limitType=${n.limitType})`}function fo(n,e){return e.isFoundDocument()&&function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):U.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(n,e)&&function(r,i){for(let s of Ds(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(n,e)&&function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0}(n,e)&&function(r,i){return!(r.startAt&&!function(o,c,u){let h=hg(o,c,u);return o.inclusive?h<=0:h<0}(r.startAt,Ds(r),i)||r.endAt&&!function(o,c,u){let h=hg(o,c,u);return o.inclusive?h>=0:h>0}(r.endAt,Ds(r),i))}(n,e)}function G_(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function W_(n){return(e,t)=>{let r=!1;for(let i of Ds(n)){let s=_T(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function _T(n,e,t){let r=n.field.isKeyField()?U.comparator(e.key,t.key):function(s,o,c){let u=o.data.field(s),h=c.data.field(s);return u!==null&&h!==null?Rn(u,h):B(42886)}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return B(19790,{direction:n.dir})}}var bt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){jn(this.inner,(t,r)=>{for(let[i,s]of r)e(i,s)})}isEmpty(){return P_(this.inner)}size(){return this.innerSize}};var yT=new ve(U.comparator);function ut(){return yT}var K_=new ve(U.comparator);function bs(...n){let e=K_;for(let t of n)e=e.insert(t.key,t);return e}function H_(n){let e=K_;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function kt(){return Ns()}function Q_(){return Ns()}function Ns(){return new bt(n=>n.toString(),(n,e)=>n.isEqual(e))}var vT=new ve(U.comparator),IT=new he(U.comparator);function ie(...n){let e=IT;for(let t of n)e=e.add(t);return e}var wT=new he(ee);function nf(){return wT}function rf(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ms(e)?"-0":e}}function J_(n){return{integerValue:""+n}}function ET(n,e){return __(e)?J_(e):rf(n,e)}var Ii=class{constructor(){this._=void 0}};function TT(n,e,t){return n instanceof Dn?function(i,s){let o={fields:{[D_]:{stringValue:C_},[k_]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Xd(s)&&(s=Uc(s)),s&&(o.fields[N_]=s),{mapValue:o}}(t,e):n instanceof Nn?X_(n,e):n instanceof kn?Z_(n,e):function(i,s){let o=Y_(i,s),c=gg(o)+gg(i.Ee);return nh(o)&&nh(i.Ee)?J_(c):rf(i.serializer,c)}(n,e)}function bT(n,e,t){return n instanceof Nn?X_(n,e):n instanceof kn?Z_(n,e):t}function Y_(n,e){return n instanceof wr?function(r){return nh(r)||function(s){return!!s&&"doubleValue"in s}(r)}(e)?e:{integerValue:0}:null}var Dn=class extends Ii{},Nn=class extends Ii{constructor(e){super(),this.elements=e}};function X_(n,e){let t=ey(e);for(let r of n.elements)t.some(i=>xt(i,r))||t.push(r);return{arrayValue:{values:t}}}var kn=class extends Ii{constructor(e){super(),this.elements=e}};function Z_(n,e){let t=ey(e);for(let r of n.elements)t=t.filter(i=>!xt(i,r));return{arrayValue:{values:t}}}var wr=class extends Ii{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function gg(n){return Ie(n.integerValue||n.doubleValue)}function ey(n){return Gs(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}var Ya=class{constructor(e,t){this.field=e,this.transform=t}};function AT(n,e){return n.field.isEqual(e.field)&&function(r,i){return r instanceof Nn&&i instanceof Nn||r instanceof kn&&i instanceof kn?ci(r.elements,i.elements,xt):r instanceof wr&&i instanceof wr?xt(r.Ee,i.Ee):r instanceof Dn&&i instanceof Dn}(n.transform,e.transform)}var ph=class{constructor(e,t){this.version=e,this.transformResults=t}},Ee=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function ka(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var wi=class{};function ty(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new xn(n.key,Ee.none()):new On(n.key,n.data,Ee.none());{let t=n.data,r=Ge.empty(),i=new he(Oe.comparator);for(let s of e.fields)if(!i.has(s)){let o=t.field(s);o===null&&s.length>1&&(s=s.popLast(),o=t.field(s)),o===null?r.delete(s):r.set(s,o),i=i.add(s)}return new At(n.key,r,new ct(i.toArray()),Ee.none())}}function ST(n,e,t){n instanceof On?function(i,s,o){let c=i.value.clone(),u=yg(i.fieldTransforms,s,o.transformResults);c.setAll(u),s.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(n,e,t):n instanceof At?function(i,s,o){if(!ka(i.precondition,s))return void s.convertToUnknownDocument(o.version);let c=yg(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(ny(i)),u.setAll(c),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(n,e,t):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function ks(n,e,t,r){return n instanceof On?function(s,o,c,u){if(!ka(s.precondition,o))return c;let h=s.value.clone(),p=vg(s.fieldTransforms,u,o);return h.setAll(p),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),null}(n,e,t,r):n instanceof At?function(s,o,c,u){if(!ka(s.precondition,o))return c;let h=vg(s.fieldTransforms,u,o),p=o.data;return p.setAll(ny(s)),p.setAll(h),o.convertToFoundDocument(o.version,p).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(m=>m.field))}(n,e,t,r):function(s,o,c){return ka(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(n,e,t)}function RT(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=Y_(r.transform,i||null);s!=null&&(t===null&&(t=Ge.empty()),t.set(r.field,s))}return t||null}function _g(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&ci(r,i,(s,o)=>AT(s,o))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var On=class extends wi{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},At=class extends wi{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function ny(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function yg(n,e,t){let r=new Map;G(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){let s=n[i],o=s.transform,c=e.data.field(s.field);r.set(s.field,bT(o,c,t[i]))}return r}function vg(n,e,t){let r=new Map;for(let i of n){let s=i.transform,o=t.data.field(i.field);r.set(i.field,TT(s,o,e))}return r}var xn=class extends wi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Ws=class extends wi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var Ks=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&ST(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=ks(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=ks(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=Q_();return this.mutations.forEach(i=>{let s=e.get(i.key),o=s.overlayedDocument,c=this.applyToLocalView(o,s.mutatedFields);c=t.has(i.key)?null:c;let u=ty(o,c);u!==null&&r.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(H.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ie())}isEqual(e){return this.batchId===e.batchId&&ci(this.mutations,e.mutations,(t,r)=>_g(t,r))&&ci(this.baseMutations,e.baseMutations,(t,r)=>_g(t,r))}},mh=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){G(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let i=function(){return vT}(),s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,r[o].version);return new n(e,t,r,i)}};var Hs=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var gh=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var Ae,ae;function ry(n){switch(n){case D.OK:return B(64938);case D.CANCELLED:case D.UNKNOWN:case D.DEADLINE_EXCEEDED:case D.RESOURCE_EXHAUSTED:case D.INTERNAL:case D.UNAVAILABLE:case D.UNAUTHENTICATED:return!1;case D.INVALID_ARGUMENT:case D.NOT_FOUND:case D.ALREADY_EXISTS:case D.PERMISSION_DENIED:case D.FAILED_PRECONDITION:case D.ABORTED:case D.OUT_OF_RANGE:case D.UNIMPLEMENTED:case D.DATA_LOSS:return!0;default:return B(15467,{code:n})}}function iy(n){if(n===void 0)return Te("GRPC error has no .code"),D.UNKNOWN;switch(n){case Ae.OK:return D.OK;case Ae.CANCELLED:return D.CANCELLED;case Ae.UNKNOWN:return D.UNKNOWN;case Ae.DEADLINE_EXCEEDED:return D.DEADLINE_EXCEEDED;case Ae.RESOURCE_EXHAUSTED:return D.RESOURCE_EXHAUSTED;case Ae.INTERNAL:return D.INTERNAL;case Ae.UNAVAILABLE:return D.UNAVAILABLE;case Ae.UNAUTHENTICATED:return D.UNAUTHENTICATED;case Ae.INVALID_ARGUMENT:return D.INVALID_ARGUMENT;case Ae.NOT_FOUND:return D.NOT_FOUND;case Ae.ALREADY_EXISTS:return D.ALREADY_EXISTS;case Ae.PERMISSION_DENIED:return D.PERMISSION_DENIED;case Ae.FAILED_PRECONDITION:return D.FAILED_PRECONDITION;case Ae.ABORTED:return D.ABORTED;case Ae.OUT_OF_RANGE:return D.OUT_OF_RANGE;case Ae.UNIMPLEMENTED:return D.UNIMPLEMENTED;case Ae.DATA_LOSS:return D.DATA_LOSS;default:return B(39323,{code:n})}}(ae=Ae||(Ae={}))[ae.OK=0]="OK",ae[ae.CANCELLED=1]="CANCELLED",ae[ae.UNKNOWN=2]="UNKNOWN",ae[ae.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ae[ae.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ae[ae.NOT_FOUND=5]="NOT_FOUND",ae[ae.ALREADY_EXISTS=6]="ALREADY_EXISTS",ae[ae.PERMISSION_DENIED=7]="PERMISSION_DENIED",ae[ae.UNAUTHENTICATED=16]="UNAUTHENTICATED",ae[ae.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ae[ae.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ae[ae.ABORTED=10]="ABORTED",ae[ae.OUT_OF_RANGE=11]="OUT_OF_RANGE",ae[ae.UNIMPLEMENTED=12]="UNIMPLEMENTED",ae[ae.INTERNAL=13]="INTERNAL",ae[ae.UNAVAILABLE=14]="UNAVAILABLE",ae[ae.DATA_LOSS=15]="DATA_LOSS";var Ig=null;var PT=new $t([4294967295,4294967295],0);function wg(n){let e=u_().encode(n),t=new Sl;return t.update(e),new Uint8Array(t.digest())}function Eg(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new $t([t,r],0),new $t([i,s],0)]}var _h=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new pr(`Invalid padding: ${t}`);if(r<0)throw new pr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new pr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new pr(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=$t.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply($t.fromNumber(r)));return i.compare(PT)===1&&(i=new $t([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=wg(e),[r,i]=Eg(t);for(let s=0;s<this.hashCount;s++){let o=this.pe(r,i,s);if(!this.ye(o))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new n(s,i,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.fe===0)return;let t=wg(e),[r,i]=Eg(t);for(let s=0;s<this.hashCount;s++){let o=this.pe(r,i,s);this.we(o)}}we(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},pr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Qs=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,Js.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(H.min(),i,new ve(ee),ut(),ie())}},Js=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,ie(),ie(),ie())}};var si=class{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}},Xa=class{constructor(e,t){this.targetId=e,this.De=t}},Za=class{constructor(e,t,r=De.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},ec=class{constructor(){this.ve=0,this.Ce=Tg(),this.Fe=De.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=ie(),t=ie(),r=ie();return this.Ce.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:B(38017,{changeType:s})}}),new Js(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=Tg()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,G(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},yh=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=ut(),this.je=Ea(),this.Je=Ea(),this.He=new ve(ee)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,t=>{let r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:B(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach((r,i)=>{this.nt(i)&&t(i)})}it(e){let t=e.targetId,r=e.De.count,i=this.st(t);if(i){let s=i.target;if(Ha(s))if(r===0){let o=new U(s.path);this.Xe(t,o,xe.newNoDocument(o,H.min()))}else G(r===1,20013,{expectedCount:r});else{let o=this.ot(t);if(o!==r){let c=this._t(e),u=c?this.ut(c,e,o):1;if(u!==0){this.rt(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}Ig==null||Ig.ct(function(p,m,y,S,k){var V,O,Q,z,j,X;let re={localCacheCount:p,existenceFilterCount:m.count,databaseId:y.database,projectId:y.projectId},Z=m.unchangedNames;return Z&&(re.bloomFilter={applied:k===0,hashCount:(V=Z==null?void 0:Z.hashCount)!==null&&V!==void 0?V:0,bitmapLength:(z=(Q=(O=Z==null?void 0:Z.bits)===null||O===void 0?void 0:O.bitmap)===null||Q===void 0?void 0:Q.length)!==null&&z!==void 0?z:0,padding:(X=(j=Z==null?void 0:Z.bits)===null||j===void 0?void 0:j.padding)!==null&&X!==void 0?X:0,mightContain:b=>{var f;return(f=S==null?void 0:S.mightContain(b))!==null&&f!==void 0&&f}}),re}(o,e.De,this.We.lt(),c,u))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,o,c;try{o=Jt(r).toUint8Array()}catch(u){if(u instanceof $a)return Ht("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new _h(o,i,s)}catch(u){return Ht(u instanceof pr?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.fe===0?null:c}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){let r=this.We.getRemoteKeysForTarget(t),i=0;return r.forEach(s=>{let o=this.We.lt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,s,null),i++)}),i}Pt(e){let t=new Map;this.Ge.forEach((s,o)=>{let c=this.st(o);if(c){if(s.current&&Ha(c.target)){let u=new U(c.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,xe.newNoDocument(u,e))}s.Ne&&(t.set(o,s.Le()),s.ke())}});let r=ie();this.Je.forEach((s,o)=>{let c=!0;o.forEachWhile(u=>{let h=this.st(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(s))}),this.ze.forEach((s,o)=>o.setReadTime(e));let i=new Qs(e,t,this.He,this.ze,r);return this.ze=ut(),this.je=Ea(),this.Je=Ea(),this.He=new ve(ee),i}Ze(e,t){if(!this.nt(e))return;let r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new ec,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new he(ee),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new he(ee),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||x("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new ec),this.We.getRemoteKeysForTarget(e).forEach(t=>{this.Xe(e,t,null)})}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function Ea(){return new ve(U.comparator)}function Tg(){return new ve(U.comparator)}var CT={asc:"ASCENDING",desc:"DESCENDING"},DT={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},NT={and:"AND",or:"OR"},vh=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Ih(n,e){return n.useProto3Json||co(e)?e:{value:e}}function Ei(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function sy(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function kT(n,e){return Ei(n,e.toTimestamp())}function Me(n){return G(!!n,49232),H.fromTimestamp(function(t){let r=Qt(t);return new pe(r.seconds,r.nanos)}(n))}function sf(n,e){return wh(n,e).canonicalString()}function wh(n,e){let t=function(i){return new ue(["projects",i.projectId,"databases",i.database])}(n).child("documents");return e===void 0?t:t.child(e)}function oy(n){let e=ue.fromString(n);return G(my(e),10190,{key:e.toString()}),e}function Ys(n,e){return sf(n.databaseId,e.path)}function Kt(n,e){let t=oy(e);if(t.get(1)!==n.databaseId.projectId)throw new L(D.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new L(D.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new U(uy(t))}function ay(n,e){return sf(n.databaseId,e)}function cy(n){let e=oy(n);return e.length===4?ue.emptyPath():uy(e)}function Eh(n){return new ue(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function uy(n){return G(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function bg(n,e,t){return{name:Ys(n,e),fields:t.value.mapValue.fields}}function OT(n,e,t){let r=Kt(n,e.name),i=Me(e.updateTime),s=e.createTime?Me(e.createTime):H.min(),o=new Ge({mapValue:{fields:e.fields}}),c=xe.newFoundDocument(r,i,s,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function xT(n,e){return"found"in e?function(r,i){G(!!i.found,43571),i.found.name,i.found.updateTime;let s=Kt(r,i.found.name),o=Me(i.found.updateTime),c=i.found.createTime?Me(i.found.createTime):H.min(),u=new Ge({mapValue:{fields:i.found.fields}});return xe.newFoundDocument(s,o,c,u)}(n,e):"missing"in e?function(r,i){G(!!i.missing,3894),G(!!i.readTime,22933);let s=Kt(r,i.missing),o=Me(i.readTime);return xe.newNoDocument(s,o)}(n,e):B(7234,{result:e})}function VT(n,e){let t;if("targetChange"in e){e.targetChange;let r=function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:B(39313,{state:h})}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(h,p){return h.useProto3Json?(G(p===void 0||typeof p=="string",58123),De.fromBase64String(p||"")):(G(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),De.fromUint8Array(p||new Uint8Array))}(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(h){let p=h.code===void 0?D.UNKNOWN:iy(h.code);return new L(p,h.message||"")}(o);t=new Za(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=Kt(n,r.document.name),s=Me(r.document.updateTime),o=r.document.createTime?Me(r.document.createTime):H.min(),c=new Ge({mapValue:{fields:r.document.fields}}),u=xe.newFoundDocument(i,s,o,c),h=r.targetIds||[],p=r.removedTargetIds||[];t=new si(h,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=Kt(n,r.document),s=r.readTime?Me(r.readTime):H.min(),o=xe.newNoDocument(i,s),c=r.removedTargetIds||[];t=new si([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=Kt(n,r.document),s=r.removedTargetIds||[];t=new si([],s,i,null)}else{if(!("filter"in e))return B(11601,{At:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,o=new gh(i,s),c=r.targetId;t=new Xa(c,o)}}return t}function Xs(n,e){let t;if(e instanceof On)t={update:bg(n,e.key,e.value)};else if(e instanceof xn)t={delete:Ys(n,e.key)};else if(e instanceof At)t={update:bg(n,e.key,e.data),updateMask:jT(e.fieldMask)};else{if(!(e instanceof Ws))return B(16599,{Rt:e.type});t={verify:Ys(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(s,o){let c=o.transform;if(c instanceof Dn)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Nn)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof kn)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof wr)return{fieldPath:o.field.canonicalString(),increment:c.Ee};throw B(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(t.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:kT(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:B(27497)}(n,e.precondition)),t}function Th(n,e){let t=e.currentDocument?function(s){return s.updateTime!==void 0?Ee.updateTime(Me(s.updateTime)):s.exists!==void 0?Ee.exists(s.exists):Ee.none()}(e.currentDocument):Ee.none(),r=e.updateTransforms?e.updateTransforms.map(i=>function(o,c){let u=null;if("setToServerValue"in c)G(c.setToServerValue==="REQUEST_TIME",16630,{proto:c}),u=new Dn;else if("appendMissingElements"in c){let p=c.appendMissingElements.values||[];u=new Nn(p)}else if("removeAllFromArray"in c){let p=c.removeAllFromArray.values||[];u=new kn(p)}else"increment"in c?u=new wr(o,c.increment):B(16584,{proto:c});let h=Oe.fromServerFormat(c.fieldPath);return new Ya(h,u)}(n,i)):[];if(e.update){e.update.name;let i=Kt(n,e.update.name),s=new Ge({mapValue:{fields:e.update.fields}});if(e.updateMask){let o=function(u){let h=u.fieldPaths||[];return new ct(h.map(p=>Oe.fromServerFormat(p)))}(e.updateMask);return new At(i,s,o,t,r)}return new On(i,s,t,r)}if(e.delete){let i=Kt(n,e.delete);return new xn(i,t)}if(e.verify){let i=Kt(n,e.verify);return new Ws(i,t)}return B(1463,{proto:e})}function LT(n,e){return n&&n.length>0?(G(e!==void 0,14353),n.map(t=>function(i,s){let o=i.updateTime?Me(i.updateTime):Me(s);return o.isEqual(H.min())&&(o=Me(s)),new ph(o,i.transformResults||[])}(t,e))):[]}function ly(n,e){return{documents:[ay(n,e.path)]}}function hy(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=ay(n,i);let s=function(h){if(h.length!==0)return py(le.create(h,"and"))}(e.filters);s&&(t.structuredQuery.where=s);let o=function(h){if(h.length!==0)return h.map(p=>function(y){return{field:ei(y.field),direction:FT(y.dir)}}(p))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=Ih(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(h){return{before:h.inclusive,values:h.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(h){return{before:!h.inclusive,values:h.position}}(e.endAt)),{Vt:t,parent:i}}function dy(n){let e=cy(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){G(r===1,65062);let p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let s=[];t.where&&(s=function(m){let y=fy(m);return y instanceof le&&tf(y)?y.getFilters():[y]}(t.where));let o=[];t.orderBy&&(o=function(m){return m.map(y=>function(k){return new vr(ti(k.field),function(O){switch(O){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(k.direction))}(y))}(t.orderBy));let c=null;t.limit&&(c=function(m){let y;return y=typeof m=="object"?m.value:m,co(y)?null:y}(t.limit));let u=null;t.startAt&&(u=function(m){let y=!!m.before,S=m.values||[];return new Pn(S,y)}(t.startAt));let h=null;return t.endAt&&(h=function(m){let y=!m.before,S=m.values||[];return new Pn(S,y)}(t.endAt)),B_(e,i,o,s,c,"F",u,h)}function MT(n,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return B(28987,{purpose:i})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function fy(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=ti(t.unaryFilter.field);return oe.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=ti(t.unaryFilter.field);return oe.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=ti(t.unaryFilter.field);return oe.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=ti(t.unaryFilter.field);return oe.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return B(61313);default:return B(60726)}}(n):n.fieldFilter!==void 0?function(t){return oe.create(ti(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return B(58110);default:return B(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return le.create(t.compositeFilter.filters.map(r=>fy(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return B(1026)}}(t.compositeFilter.op))}(n):B(30097,{filter:n})}function FT(n){return CT[n]}function UT(n){return DT[n]}function qT(n){return NT[n]}function ei(n){return{fieldPath:n.canonicalString()}}function ti(n){return Oe.fromServerFormat(n.fieldPath)}function py(n){return n instanceof oe?function(t){if(t.op==="=="){if(cg(t.value))return{unaryFilter:{field:ei(t.field),op:"IS_NAN"}};if(ag(t.value))return{unaryFilter:{field:ei(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(cg(t.value))return{unaryFilter:{field:ei(t.field),op:"IS_NOT_NAN"}};if(ag(t.value))return{unaryFilter:{field:ei(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ei(t.field),op:UT(t.op),value:t.value}}}(n):n instanceof le?function(t){let r=t.getFilters().map(i=>py(i));return r.length===1?r[0]:{compositeFilter:{op:qT(t.op),filters:r}}}(n):B(54877,{filter:n})}function jT(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function my(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var Ti=class n{constructor(e,t,r,i,s=H.min(),o=H.min(),c=De.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var tc=class{constructor(e){this.gt=e}};function BT(n,e){let t;if(e.document)t=OT(n.gt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let r=U.fromSegments(e.noDocument.path),i=Tr(e.noDocument.readTime);t=xe.newNoDocument(r,i),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return B(56709);{let r=U.fromSegments(e.unknownDocument.path),i=Tr(e.unknownDocument.version);t=xe.newUnknownDocument(r,i)}}return e.readTime&&t.setReadTime(function(i){let s=new pe(i[0],i[1]);return H.fromTimestamp(s)}(e.readTime)),t}function Ag(n,e){let t=e.key,r={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:nc(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(s,o){return{name:Ys(s,o.key),fields:o.data.value.mapValue.fields,updateTime:Ei(s,o.version.toTimestamp()),createTime:Ei(s,o.createTime.toTimestamp())}}(n.gt,e);else if(e.isNoDocument())r.noDocument={path:t.path.toArray(),readTime:Er(e.version)};else{if(!e.isUnknownDocument())return B(57904,{document:e});r.unknownDocument={path:t.path.toArray(),version:Er(e.version)}}return r}function nc(n){let e=n.toTimestamp();return[e.seconds,e.nanoseconds]}function Er(n){let e=n.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Tr(n){let e=new pe(n.seconds,n.nanoseconds);return H.fromTimestamp(e)}function lr(n,e){let t=(e.baseMutations||[]).map(s=>Th(n.gt,s));for(let s=0;s<e.mutations.length-1;++s){let o=e.mutations[s];if(s+1<e.mutations.length&&e.mutations[s+1].transform!==void 0){let c=e.mutations[s+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(s+1,1),++s}}let r=e.mutations.map(s=>Th(n.gt,s)),i=pe.fromMillis(e.localWriteTimeMs);return new Ks(e.batchId,i,t,r)}function As(n){let e=Tr(n.readTime),t=n.lastLimboFreeSnapshotVersion!==void 0?Tr(n.lastLimboFreeSnapshotVersion):H.min(),r;return r=function(s){return s.documents!==void 0}(n.query)?function(s){let o=s.documents.length;return G(o===1,1966,{count:o}),lt(ho(cy(s.documents[0])))}(n.query):function(s){return lt(dy(s))}(n.query),new Ti(r,n.targetId,"TargetPurposeListen",n.lastListenSequenceNumber,e,t,De.fromBase64String(n.resumeToken))}function gy(n,e){let t=Er(e.snapshotVersion),r=Er(e.lastLimboFreeSnapshotVersion),i;i=Ha(e.target)?ly(n.gt,e.target):hy(n.gt,e.target).Vt;let s=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Ir(e.target),readTime:t,resumeToken:s,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:i}}function _y(n){let e=dy({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Ja(e,e.limit,"L"):e}function kl(n,e){return new Hs(e.largestBatchId,Th(n.gt,e.overlayMutation))}function Sg(n,e){let t=e.path.lastSegment();return[n,Ke(e.path.popLast()),t]}function Rg(n,e,t,r){return{indexId:n,uid:e,sequenceNumber:t,readTime:Er(r.readTime),documentKey:Ke(r.documentKey.path),largestBatchId:r.largestBatchId}}var bh=class{getBundleMetadata(e,t){return Pg(e).get(t).next(r=>{if(r)return function(s){return{id:s.bundleId,createTime:Tr(s.createTime),version:s.version}}(r)})}saveBundleMetadata(e,t){return Pg(e).put(function(i){return{bundleId:i.id,createTime:Er(Me(i.createTime)),version:i.version}}(t))}getNamedQuery(e,t){return Cg(e).get(t).next(r=>{if(r)return function(s){return{name:s.name,query:_y(s.bundledQuery),readTime:Tr(s.readTime)}}(r)})}saveNamedQuery(e,t){return Cg(e).put(function(i){return{name:i.name,readTime:Er(Me(i.readTime)),bundledQuery:i.bundledQuery}}(t))}};function Pg(n){return Ve(n,Lc)}function Cg(n){return Ve(n,Mc)}var rc=class n{constructor(e,t){this.serializer=e,this.userId=t}static yt(e,t){let r=t.uid||"";return new n(e,r)}getOverlay(e,t){return Is(e).get(Sg(this.userId,t)).next(r=>r?kl(this.serializer,r):null)}getOverlays(e,t){let r=kt();return R.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,t,r){let i=[];return r.forEach((s,o)=>{let c=new Hs(t,o);i.push(this.wt(e,c))}),R.waitFor(i)}removeOverlaysForBatchId(e,t,r){let i=new Set;t.forEach(o=>i.add(Ke(o.getCollectionPath())));let s=[];return i.forEach(o=>{let c=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);s.push(Is(e).Y(Zl,c))}),R.waitFor(s)}getOverlaysForCollection(e,t,r){let i=kt(),s=Ke(t),o=IDBKeyRange.bound([this.userId,s,r],[this.userId,s,Number.POSITIVE_INFINITY],!0);return Is(e).j(Zl,o).next(c=>{for(let u of c){let h=kl(this.serializer,u);i.set(h.getKey(),h)}return i})}getOverlaysForCollectionGroup(e,t,r,i){let s=kt(),o,c=IDBKeyRange.bound([this.userId,t,r],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Is(e).X({index:T_,range:c},(u,h,p)=>{let m=kl(this.serializer,h);s.size()<i||m.largestBatchId===o?(s.set(m.getKey(),m),o=m.largestBatchId):p.done()}).next(()=>s)}wt(e,t){return Is(e).put(function(i,s,o){let[c,u,h]=Sg(s,o.mutation.key);return{userId:s,collectionPath:u,documentId:h,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:Xs(i.gt,o.mutation)}}(this.serializer,this.userId,t))}};function Is(n){return Ve(n,Fc)}var Ah=class{St(e){return Ve(e,Jd)}getSessionToken(e){return this.St(e).get("sessionToken").next(t=>{let r=t==null?void 0:t.value;return r?De.fromUint8Array(r):De.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.St(e).put({name:"sessionToken",value:t.toUint8Array()})}};var Wt=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(Ie(e.integerValue));else if("doubleValue"in e){let r=Ie(e.doubleValue);isNaN(r)?this.Ct(t,13):(this.Ct(t,15),Ms(r)?t.Ft(0):t.Ft(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ct(t,20),typeof r=="string"&&(r=Qt(r)),t.Mt(`${r.seconds||""}`),t.Ft(r.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(Jt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ct(t,45),t.Ft(r.latitude||0),t.Ft(r.longitude||0)}else"mapValue"in e?x_(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):qc(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):B(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let r=e.fields||{};this.Ct(t,55);for(let i of Object.keys(r))this.xt(i,t),this.Dt(r[i],t)}Lt(e,t){var r,i;let s=e.fields||{};this.Ct(t,53);let o=_i,c=((i=(r=s[o].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(Ie(c)),this.xt(o,t),this.Dt(s[o],t)}qt(e,t){let r=e.values||[];this.Ct(t,50);for(let i of r)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),U.fromName(e).path.forEach(r=>{this.Ct(t,60),this.$t(r,t)})}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};Wt.Ut=new Wt;var Hr=255;function zT(n){if(n===0)return 8;let e=0;return n>>4||(e+=4,n<<=4),n>>6||(e+=2,n<<=2),n>>7||(e+=1),e}function Dg(n){let e=64-function(r){let i=0;for(let s=0;s<8;++s){let o=zT(255&r[s]);if(i+=o,o!==8)break}return i}(n);return Math.ceil(e/8)}var Sh=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Kt(e){let t=e[Symbol.iterator](),r=t.next();for(;!r.done;)this.Wt(r.value),r=t.next();this.Gt()}zt(e){let t=e[Symbol.iterator](),r=t.next();for(;!r.done;)this.jt(r.value),r=t.next();this.Jt()}Ht(e){for(let t of e){let r=t.charCodeAt(0);if(r<128)this.Wt(r);else if(r<2048)this.Wt(960|r>>>6),this.Wt(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Wt(480|r>>>12),this.Wt(128|63&r>>>6),this.Wt(128|63&r);else{let i=t.codePointAt(0);this.Wt(240|i>>>18),this.Wt(128|63&i>>>12),this.Wt(128|63&i>>>6),this.Wt(128|63&i)}}this.Gt()}Yt(e){for(let t of e){let r=t.charCodeAt(0);if(r<128)this.jt(r);else if(r<2048)this.jt(960|r>>>6),this.jt(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.jt(480|r>>>12),this.jt(128|63&r>>>6),this.jt(128|63&r);else{let i=t.codePointAt(0);this.jt(240|i>>>18),this.jt(128|63&i>>>12),this.jt(128|63&i>>>6),this.jt(128|63&i)}}this.Jt()}Zt(e){let t=this.Xt(e),r=Dg(t);this.en(1+r),this.buffer[this.position++]=255&r;for(let i=t.length-r;i<t.length;++i)this.buffer[this.position++]=255&t[i]}tn(e){let t=this.Xt(e),r=Dg(t);this.en(1+r),this.buffer[this.position++]=~(255&r);for(let i=t.length-r;i<t.length;++i)this.buffer[this.position++]=~(255&t[i])}nn(){this.rn(Hr),this.rn(255)}sn(){this._n(Hr),this._n(255)}reset(){this.position=0}seed(e){this.en(e.length),this.buffer.set(e,this.position),this.position+=e.length}an(){return this.buffer.slice(0,this.position)}Xt(e){let t=function(s){let o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,s,!1),new Uint8Array(o.buffer)}(e),r=!!(128&t[0]);t[0]^=r?255:128;for(let i=1;i<t.length;++i)t[i]^=r?255:0;return t}Wt(e){let t=255&e;t===0?(this.rn(0),this.rn(255)):t===Hr?(this.rn(Hr),this.rn(0)):this.rn(t)}jt(e){let t=255&e;t===0?(this._n(0),this._n(255)):t===Hr?(this._n(Hr),this._n(0)):this._n(e)}Gt(){this.rn(0),this.rn(1)}Jt(){this._n(0),this._n(1)}rn(e){this.en(1),this.buffer[this.position++]=e}_n(e){this.en(1),this.buffer[this.position++]=~e}en(e){let t=e+this.position;if(t<=this.buffer.length)return;let r=2*this.buffer.length;r<t&&(r=t);let i=new Uint8Array(r);i.set(this.buffer),this.buffer=i}},Rh=class{constructor(e){this.un=e}Nt(e){this.un.Kt(e)}Mt(e){this.un.Ht(e)}Ft(e){this.un.Zt(e)}vt(){this.un.nn()}},Ph=class{constructor(e){this.un=e}Nt(e){this.un.zt(e)}Mt(e){this.un.Yt(e)}Ft(e){this.un.tn(e)}vt(){this.un.sn()}},hr=class{constructor(){this.un=new Sh,this.cn=new Rh(this.un),this.ln=new Ph(this.un)}seed(e){this.un.seed(e)}hn(e){return e===0?this.cn:this.ln}an(){return this.un.an()}reset(){this.un.reset()}};var dr=class n{constructor(e,t,r,i){this.Pn=e,this.Tn=t,this.In=r,this.dn=i}En(){let e=this.dn.length,t=e===0||this.dn[e-1]===255?e+1:e,r=new Uint8Array(t);return r.set(this.dn,0),t!==e?r.set([0],this.dn.length):++r[r.length-1],new n(this.Pn,this.Tn,this.In,r)}An(e,t,r){return{indexId:this.Pn,uid:e,arrayValue:Oa(this.In),directionalValue:Oa(this.dn),orderedDocumentKey:Oa(t),documentKey:r.path.toArray()}}Rn(e,t,r){let i=this.An(e,t,r);return[i.indexId,i.uid,i.arrayValue,i.directionalValue,i.orderedDocumentKey,i.documentKey]}};function mn(n,e){let t=n.Pn-e.Pn;return t!==0?t:(t=Ng(n.In,e.In),t!==0?t:(t=Ng(n.dn,e.dn),t!==0?t:U.comparator(n.Tn,e.Tn)))}function Ng(n,e){for(let t=0;t<n.length&&t<e.length;++t){let r=n[t]-e[t];if(r!==0)return r}return n.length-e.length}function Oa(n){return Cu()?function(t){let r="";for(let i=0;i<t.length;i++)r+=String.fromCharCode(t[i]);return r}(n):n}function kg(n){return typeof n!="string"?n:function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}(n)}var ic=class{constructor(e){this.Vn=new he((t,r)=>Oe.comparator(t.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.mn=e.orderBy,this.fn=[];for(let t of e.filters){let r=t;r.isInequality()?this.Vn=this.Vn.add(r):this.fn.push(r)}}get gn(){return this.Vn.size>1}pn(e){if(G(e.collectionGroup===this.collectionId,49279),this.gn)return!1;let t=Wl(e);if(t!==void 0&&!this.yn(t))return!1;let r=ar(e),i=new Set,s=0,o=0;for(;s<r.length&&this.yn(r[s]);++s)i=i.add(r[s].fieldPath.canonicalString());if(s===r.length)return!0;if(this.Vn.size>0){let c=this.Vn.getIterator().getNext();if(!i.has(c.field.canonicalString())){let u=r[s];if(!this.wn(c,u)||!this.Sn(this.mn[o++],u))return!1}++s}for(;s<r.length;++s){let c=r[s];if(o>=this.mn.length||!this.Sn(this.mn[o++],c))return!1}return!0}bn(){if(this.gn)return null;let e=new he(Oe.comparator),t=[];for(let r of this.fn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")t.push(new ii(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),t.push(new ii(r.field,0))}for(let r of this.mn)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),t.push(new ii(r.field,r.dir==="asc"?0:1)));return new li(li.UNKNOWN_ID,this.collectionId,t,Ls.empty())}yn(e){for(let t of this.fn)if(this.wn(t,e))return!0;return!1}wn(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let r=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===r}Sn(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};function yy(n){var e,t;if(G(n instanceof oe||n instanceof le,20012),n instanceof oe){if(n instanceof Ka){let i=((t=(e=n.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map(s=>oe.create(n.field,"==",s)))||[];return le.create(i,"or")}return n}let r=n.filters.map(i=>yy(i));return le.create(r,n.op)}function $T(n){if(n.getFilters().length===0)return[];let e=Nh(yy(n));return G(vy(e),7391),Ch(e)||Dh(e)?[e]:e.getFilters()}function Ch(n){return n instanceof oe}function Dh(n){return n instanceof le&&tf(n)}function vy(n){return Ch(n)||Dh(n)||function(t){if(t instanceof le&&rh(t)){for(let r of t.getFilters())if(!Ch(r)&&!Dh(r))return!1;return!0}return!1}(n)}function Nh(n){if(G(n instanceof oe||n instanceof le,34018),n instanceof oe)return n;if(n.filters.length===1)return Nh(n.filters[0]);let e=n.filters.map(r=>Nh(r)),t=le.create(e,n.op);return t=sc(t),vy(t)?t:(G(t instanceof le,64498),G(vi(t),40251),G(t.filters.length>1,57927),t.filters.reduce((r,i)=>of(r,i)))}function of(n,e){let t;return G(n instanceof oe||n instanceof le,38388),G(e instanceof oe||e instanceof le,25473),t=n instanceof oe?e instanceof oe?function(i,s){return le.create([i,s],"and")}(n,e):Og(n,e):e instanceof oe?Og(e,n):function(i,s){if(G(i.filters.length>0&&s.filters.length>0,48005),vi(i)&&vi(s))return U_(i,s.getFilters());let o=rh(i)?i:s,c=rh(i)?s:i,u=o.filters.map(h=>of(h,c));return le.create(u,"or")}(n,e),sc(t)}function Og(n,e){if(vi(e))return U_(e,n.getFilters());{let t=e.filters.map(r=>of(n,r));return le.create(t,"or")}}function sc(n){if(G(n instanceof oe||n instanceof le,11850),n instanceof oe)return n;let e=n.getFilters();if(e.length===1)return sc(e[0]);if(M_(n))return n;let t=e.map(i=>sc(i)),r=[];return t.forEach(i=>{i instanceof oe?r.push(i):i instanceof le&&(i.op===n.op?r.push(...i.filters):r.push(i))}),r.length===1?r[0]:le.create(r,n.op)}var kh=class{constructor(){this.Dn=new Zs}addToCollectionParentIndex(e,t){return this.Dn.add(t),R.resolve()}getCollectionParents(e,t){return R.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return R.resolve()}deleteFieldIndex(e,t){return R.resolve()}deleteAllFieldIndexes(e){return R.resolve()}createTargetIndexes(e,t){return R.resolve()}getDocumentsMatchingTarget(e,t){return R.resolve(null)}getIndexType(e,t){return R.resolve(0)}getFieldIndexes(e,t){return R.resolve([])}getNextCollectionGroupToUpdate(e){return R.resolve(null)}getMinOffset(e,t){return R.resolve(pt.min())}getMinOffsetFromCollectionGroup(e,t){return R.resolve(pt.min())}updateCollectionGroup(e,t,r){return R.resolve()}updateIndexEntries(e,t){return R.resolve()}},Zs=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new he(ue.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new he(ue.comparator)).toArray()}};var xg="IndexedDbIndexManager",Ta=new Uint8Array(0),Oh=class{constructor(e,t){this.databaseId=t,this.vn=new Zs,this.Cn=new bt(r=>Ir(r),(r,i)=>lo(r,i)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.vn.has(t)){let r=t.lastSegment(),i=t.popLast();e.addOnCommittedListener(()=>{this.vn.add(t)});let s={collectionId:r,parent:Ke(i)};return Vg(e).put(s)}return R.resolve()}getCollectionParents(e,t){let r=[],i=IDBKeyRange.bound([t,""],[l_(t),""],!1,!0);return Vg(e).j(i).next(s=>{for(let o of s){if(o.collectionId!==t)break;r.push(Nt(o.parent))}return r})}addFieldIndex(e,t){let r=ws(e),i=function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map(u=>[u.fieldPath.canonicalString(),u.kind])}}(t);delete i.indexId;let s=r.add(i);if(t.indexState){let o=Jr(e);return s.next(c=>{o.put(Rg(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return s.next()}deleteFieldIndex(e,t){let r=ws(e),i=Jr(e),s=Qr(e);return r.delete(t.indexId).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=ws(e),r=Qr(e),i=Jr(e);return t.Y().next(()=>r.Y()).next(()=>i.Y())}createTargetIndexes(e,t){return R.forEach(this.Fn(t),r=>this.getIndexType(e,r).next(i=>{if(i===0||i===1){let s=new ic(r).bn();if(s!=null)return this.addFieldIndex(e,s)}}))}getDocumentsMatchingTarget(e,t){let r=Qr(e),i=!0,s=new Map;return R.forEach(this.Fn(t),o=>this.Mn(e,o).next(c=>{i&&(i=!!c),s.set(o,c)})).next(()=>{if(i){let o=ie(),c=[];return R.forEach(s,(u,h)=>{x(xg,`Using index ${function(j){return`id=${j.indexId}|cg=${j.collectionGroup}|f=${j.fields.map(X=>`${X.fieldPath}:${X.kind}`).join(",")}`}(u)} to execute ${Ir(t)}`);let p=function(j,X){let re=Wl(X);if(re===void 0)return null;for(let Z of Qa(j,re.fieldPath))switch(Z.op){case"array-contains-any":return Z.value.arrayValue.values||[];case"array-contains":return[Z.value]}return null}(h,u),m=function(j,X){let re=new Map;for(let Z of ar(X))for(let b of Qa(j,Z.fieldPath))switch(b.op){case"==":case"in":re.set(Z.fieldPath.canonicalString(),b.value);break;case"not-in":case"!=":return re.set(Z.fieldPath.canonicalString(),b.value),Array.from(re.values())}return null}(h,u),y=function(j,X){let re=[],Z=!0;for(let b of ar(X)){let f=b.kind===0?fg(j,b.fieldPath,j.startAt):pg(j,b.fieldPath,j.startAt);re.push(f.value),Z&&(Z=f.inclusive)}return new Pn(re,Z)}(h,u),S=function(j,X){let re=[],Z=!0;for(let b of ar(X)){let f=b.kind===0?pg(j,b.fieldPath,j.endAt):fg(j,b.fieldPath,j.endAt);re.push(f.value),Z&&(Z=f.inclusive)}return new Pn(re,Z)}(h,u),k=this.xn(u,h,y),V=this.xn(u,h,S),O=this.On(u,h,m),Q=this.Nn(u.indexId,p,k,y.inclusive,V,S.inclusive,O);return R.forEach(Q,z=>r.H(z,t.limit).next(j=>{j.forEach(X=>{let re=U.fromSegments(X.documentKey);o.has(re)||(o=o.add(re),c.push(re))})}))}).next(()=>c)}return R.resolve(null)})}Fn(e){let t=this.Cn.get(e);return t||(e.filters.length===0?t=[e]:t=$T(le.create(e.filters,"and")).map(r=>dh(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.Cn.set(e,t),t)}Nn(e,t,r,i,s,o,c){let u=(t!=null?t.length:1)*Math.max(r.length,s.length),h=u/(t!=null?t.length:1),p=[];for(let m=0;m<u;++m){let y=t?this.Bn(t[m/h]):Ta,S=this.Ln(e,y,r[m%h],i),k=this.kn(e,y,s[m%h],o),V=c.map(O=>this.Ln(e,y,O,!0));p.push(...this.createRange(S,k,V))}return p}Ln(e,t,r,i){let s=new dr(e,U.empty(),t,r);return i?s:s.En()}kn(e,t,r,i){let s=new dr(e,U.empty(),t,r);return i?s.En():s}Mn(e,t){let r=new ic(t),i=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,i).next(s=>{let o=null;for(let c of s)r.pn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o})}getIndexType(e,t){let r=2,i=this.Fn(t);return R.forEach(i,s=>this.Mn(e,s).next(o=>{o?r!==0&&o.fields.length<function(u){let h=new he(Oe.comparator),p=!1;for(let m of u.filters)for(let y of m.getFlattenedFilters())y.field.isKeyField()||(y.op==="array-contains"||y.op==="array-contains-any"?p=!0:h=h.add(y.field));for(let m of u.orderBy)m.field.isKeyField()||(h=h.add(m.field));return h.size+(p?1:0)}(s)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(t)&&i.length>1&&r===2?1:r)}qn(e,t){let r=new hr;for(let i of ar(e)){let s=t.data.field(i.fieldPath);if(s==null)return null;let o=r.hn(i.kind);Wt.Ut.bt(s,o)}return r.an()}Bn(e){let t=new hr;return Wt.Ut.bt(e,t.hn(0)),t.an()}Qn(e,t){let r=new hr;return Wt.Ut.bt($s(this.databaseId,t),r.hn(function(s){let o=ar(s);return o.length===0?0:o[o.length-1].kind}(e))),r.an()}On(e,t,r){if(r===null)return[];let i=[];i.push(new hr);let s=0;for(let o of ar(e)){let c=r[s++];for(let u of i)if(this.$n(t,o.fieldPath)&&Gs(c))i=this.Un(i,o,c);else{let h=u.hn(o.kind);Wt.Ut.bt(c,h)}}return this.Kn(i)}xn(e,t,r){return this.On(e,t,r.position)}Kn(e){let t=[];for(let r=0;r<e.length;++r)t[r]=e[r].an();return t}Un(e,t,r){let i=[...e],s=[];for(let o of r.arrayValue.values||[])for(let c of i){let u=new hr;u.seed(c.an()),Wt.Ut.bt(o,u.hn(t.kind)),s.push(u)}return s}$n(e,t){return!!e.filters.find(r=>r instanceof oe&&r.field.isEqual(t)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,t){let r=ws(e),i=Jr(e);return(t?r.j(Xl,IDBKeyRange.bound(t,t)):r.j()).next(s=>{let o=[];return R.forEach(s,c=>i.get([c.indexId,this.uid]).next(u=>{o.push(function(p,m){let y=m?new Ls(m.sequenceNumber,new pt(Tr(m.readTime),new U(Nt(m.documentKey)),m.largestBatchId)):Ls.empty(),S=p.fields.map(([k,V])=>new ii(Oe.fromServerFormat(k),V));return new li(p.indexId,p.collectionGroup,S,y)}(c,u))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((r,i)=>{let s=r.indexState.sequenceNumber-i.indexState.sequenceNumber;return s!==0?s:ee(r.collectionGroup,i.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,r){let i=ws(e),s=Jr(e);return this.Wn(e).next(o=>i.j(Xl,IDBKeyRange.bound(t,t)).next(c=>R.forEach(c,u=>s.put(Rg(u.indexId,this.uid,o,r)))))}updateIndexEntries(e,t){let r=new Map;return R.forEach(t,(i,s)=>{let o=r.get(i.collectionGroup);return(o?R.resolve(o):this.getFieldIndexes(e,i.collectionGroup)).next(c=>(r.set(i.collectionGroup,c),R.forEach(c,u=>this.Gn(e,i,u).next(h=>{let p=this.zn(s,u);return h.isEqual(p)?R.resolve():this.jn(e,s,u,h,p)}))))})}Jn(e,t,r,i){return Qr(e).put(i.An(this.uid,this.Qn(r,t.key),t.key))}Hn(e,t,r,i){return Qr(e).delete(i.Rn(this.uid,this.Qn(r,t.key),t.key))}Gn(e,t,r){let i=Qr(e),s=new he(mn);return i.X({index:E_,range:IDBKeyRange.only([r.indexId,this.uid,Oa(this.Qn(r,t))])},(o,c)=>{s=s.add(new dr(r.indexId,t,kg(c.arrayValue),kg(c.directionalValue)))}).next(()=>s)}zn(e,t){let r=new he(mn),i=this.qn(t,e);if(i==null)return r;let s=Wl(t);if(s!=null){let o=e.data.field(s.fieldPath);if(Gs(o))for(let c of o.arrayValue.values||[])r=r.add(new dr(t.indexId,e.key,this.Bn(c),i))}else r=r.add(new dr(t.indexId,e.key,Ta,i));return r}jn(e,t,r,i,s){x(xg,"Updating index entries for document '%s'",t.key);let o=[];return function(u,h,p,m,y){let S=u.getIterator(),k=h.getIterator(),V=Kr(S),O=Kr(k);for(;V||O;){let Q=!1,z=!1;if(V&&O){let j=p(V,O);j<0?z=!0:j>0&&(Q=!0)}else V!=null?z=!0:Q=!0;Q?(m(O),O=Kr(k)):z?(y(V),V=Kr(S)):(V=Kr(S),O=Kr(k))}}(i,s,mn,c=>{o.push(this.Jn(e,t,r,c))},c=>{o.push(this.Hn(e,t,r,c))}),R.waitFor(o)}Wn(e){let t=1;return Jr(e).X({index:w_,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,i,s)=>{s.done(),t=i.sequenceNumber+1}).next(()=>t)}createRange(e,t,r){r=r.sort((o,c)=>mn(o,c)).filter((o,c,u)=>!c||mn(o,u[c-1])!==0);let i=[];i.push(e);for(let o of r){let c=mn(o,e),u=mn(o,t);if(c===0)i[0]=e.En();else if(c>0&&u<0)i.push(o),i.push(o.En());else if(u>0)break}i.push(t);let s=[];for(let o=0;o<i.length;o+=2){if(this.Yn(i[o],i[o+1]))return[];let c=i[o].Rn(this.uid,Ta,U.empty()),u=i[o+1].Rn(this.uid,Ta,U.empty());s.push(IDBKeyRange.bound(c,u))}return s}Yn(e,t){return mn(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Lg)}getMinOffset(e,t){return R.mapArray(this.Fn(t),r=>this.Mn(e,r).next(i=>i||B(44426))).next(Lg)}};function Vg(n){return Ve(n,qs)}function Qr(n){return Ve(n,Ps)}function ws(n){return Ve(n,Qd)}function Jr(n){return Ve(n,Rs)}function Lg(n){G(n.length!==0,28825);let e=n[0].indexState.offset,t=e.largestBatchId;for(let r=1;r<n.length;r++){let i=n[r].indexState.offset;Wd(i,e)<0&&(e=i),t<i.largestBatchId&&(t=i.largestBatchId)}return new pt(e.readTime,e.documentKey,t)}var Mg={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Iy=41943040,et=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};function wy(n,e,t){let r=n.store(Et),i=n.store(di),s=[],o=IDBKeyRange.only(t.batchId),c=0,u=r.X({range:o},(p,m,y)=>(c++,y.delete()));s.push(u.next(()=>{G(c===1,47070,{batchId:t.batchId})}));let h=[];for(let p of t.mutations){let m=y_(e,p.key.path,t.batchId);s.push(i.delete(m)),h.push(p.key)}return R.waitFor(s).next(()=>h)}function oc(n){if(!n)return 0;let e;if(n.document)e=n.document;else if(n.unknownDocument)e=n.unknownDocument;else{if(!n.noDocument)throw B(14731);e=n.noDocument}return JSON.stringify(e).length}et.DEFAULT_COLLECTION_PERCENTILE=10,et.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,et.DEFAULT=new et(Iy,et.DEFAULT_COLLECTION_PERCENTILE,et.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),et.DISABLED=new et(-1,0,0);var ac=class n{constructor(e,t,r,i){this.userId=e,this.serializer=t,this.indexManager=r,this.referenceDelegate=i,this.Zn={}}static yt(e,t,r,i){G(e.uid!=="",64387);let s=e.isAuthenticated()?e.uid:"";return new n(s,t,r,i)}checkEmpty(e){let t=!0,r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return gn(e).X({index:fr,range:r},(i,s,o)=>{t=!1,o.done()}).next(()=>t)}addMutationBatch(e,t,r,i){let s=ni(e),o=gn(e);return o.add({}).next(c=>{G(typeof c=="number",49019);let u=new Ks(c,t,r,i),h=function(S,k,V){let O=V.baseMutations.map(z=>Xs(S.gt,z)),Q=V.mutations.map(z=>Xs(S.gt,z));return{userId:k,batchId:V.batchId,localWriteTimeMs:V.localWriteTime.toMillis(),baseMutations:O,mutations:Q}}(this.serializer,this.userId,u),p=[],m=new he((y,S)=>ee(y.canonicalString(),S.canonicalString()));for(let y of i){let S=y_(this.userId,y.key.path,c);m=m.add(y.key.path.popLast()),p.push(o.put(h)),p.push(s.put(S,BE))}return m.forEach(y=>{p.push(this.indexManager.addToCollectionParentIndex(e,y))}),e.addOnCommittedListener(()=>{this.Zn[c]=u.keys()}),R.waitFor(p).next(()=>u)})}lookupMutationBatch(e,t){return gn(e).get(t).next(r=>r?(G(r.userId===this.userId,48,"Unexpected user for mutation batch",{userId:r.userId,batchId:t}),lr(this.serializer,r)):null)}Xn(e,t){return this.Zn[t]?R.resolve(this.Zn[t]):this.lookupMutationBatch(e,t).next(r=>{if(r){let i=r.keys();return this.Zn[t]=i,i}return null})}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=IDBKeyRange.lowerBound([this.userId,r]),s=null;return gn(e).X({index:fr,range:i},(o,c,u)=>{c.userId===this.userId&&(G(c.batchId>=r,47524,{er:r}),s=lr(this.serializer,c)),u.done()}).next(()=>s)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]),r=gr;return gn(e).X({index:fr,range:t,reverse:!0},(i,s,o)=>{r=s.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,gr],[this.userId,Number.POSITIVE_INFINITY]);return gn(e).j(fr,t).next(r=>r.map(i=>lr(this.serializer,i)))}getAllMutationBatchesAffectingDocumentKey(e,t){let r=Ra(this.userId,t.path),i=IDBKeyRange.lowerBound(r),s=[];return ni(e).X({range:i},(o,c,u)=>{let[h,p,m]=o,y=Nt(p);if(h===this.userId&&t.path.isEqual(y))return gn(e).get(m).next(S=>{if(!S)throw B(61480,{tr:o,batchId:m});G(S.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:S.userId,batchId:m}),s.push(lr(this.serializer,S))});u.done()}).next(()=>s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new he(ee),i=[];return t.forEach(s=>{let o=Ra(this.userId,s.path),c=IDBKeyRange.lowerBound(o),u=ni(e).X({range:c},(h,p,m)=>{let[y,S,k]=h,V=Nt(S);y===this.userId&&s.path.isEqual(V)?r=r.add(k):m.done()});i.push(u)}),R.waitFor(i).next(()=>this.nr(e,r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=Ra(this.userId,r),o=IDBKeyRange.lowerBound(s),c=new he(ee);return ni(e).X({range:o},(u,h,p)=>{let[m,y,S]=u,k=Nt(y);m===this.userId&&r.isPrefixOf(k)?k.length===i&&(c=c.add(S)):p.done()}).next(()=>this.nr(e,c))}nr(e,t){let r=[],i=[];return t.forEach(s=>{i.push(gn(e).get(s).next(o=>{if(o===null)throw B(35274,{batchId:s});G(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:s}),r.push(lr(this.serializer,o))}))}),R.waitFor(i).next(()=>r)}removeMutationBatch(e,t){return wy(e.ce,this.userId,t).next(r=>(e.addOnCommittedListener(()=>{this.rr(t.batchId)}),R.forEach(r,i=>this.referenceDelegate.markPotentiallyOrphaned(e,i))))}rr(e){delete this.Zn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return R.resolve();let r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),i=[];return ni(e).X({range:r},(s,o,c)=>{if(s[0]===this.userId){let u=Nt(s[1]);i.push(u)}else c.done()}).next(()=>{G(i.length===0,56720,{ir:i.map(s=>s.canonicalString())})})})}containsKey(e,t){return Ey(e,this.userId,t)}sr(e){return Ty(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:gr,lastStreamToken:""})}};function Ey(n,e,t){let r=Ra(e,t.path),i=r[1],s=IDBKeyRange.lowerBound(r),o=!1;return ni(n).X({range:s,Z:!0},(c,u,h)=>{let[p,m,y]=c;p===e&&m===i&&(o=!0),h.done()}).next(()=>o)}function gn(n){return Ve(n,Et)}function ni(n){return Ve(n,di)}function Ty(n){return Ve(n,Fs)}var bi=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var xh=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.cr(e).next(t=>{let r=new bi(t.highestTargetId);return t.highestTargetId=r.next(),this.lr(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.cr(e).next(t=>H.fromTimestamp(new pe(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.cr(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,r){return this.cr(e).next(i=>(i.highestListenSequenceNumber=t,r&&(i.lastRemoteSnapshotVersion=r.toTimestamp()),t>i.highestListenSequenceNumber&&(i.highestListenSequenceNumber=t),this.lr(e,i)))}addTargetData(e,t){return this.hr(e,t).next(()=>this.cr(e).next(r=>(r.targetCount+=1,this.Pr(t,r),this.lr(e,r))))}updateTargetData(e,t){return this.hr(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>Yr(e).delete(t.targetId)).next(()=>this.cr(e)).next(r=>(G(r.targetCount>0,8065),r.targetCount-=1,this.lr(e,r)))}removeTargets(e,t,r){let i=0,s=[];return Yr(e).X((o,c)=>{let u=As(c);u.sequenceNumber<=t&&r.get(u.targetId)===null&&(i++,s.push(this.removeTargetData(e,u)))}).next(()=>R.waitFor(s)).next(()=>i)}forEachTarget(e,t){return Yr(e).X((r,i)=>{let s=As(i);t(s)})}cr(e){return Fg(e).get(Ba).next(t=>(G(t!==null,2888),t))}lr(e,t){return Fg(e).put(Ba,t)}hr(e,t){return Yr(e).put(gy(this.serializer,t))}Pr(e,t){let r=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,r=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.cr(e).next(t=>t.targetCount)}getTargetData(e,t){let r=Ir(t),i=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]),s=null;return Yr(e).X({range:i,index:I_},(o,c,u)=>{let h=As(c);lo(t,h.target)&&(s=h,u.done())}).next(()=>s)}addMatchingKeys(e,t,r){let i=[],s=yn(e);return t.forEach(o=>{let c=Ke(o.path);i.push(s.put({targetId:r,path:c})),i.push(this.referenceDelegate.addReference(e,r,o))}),R.waitFor(i)}removeMatchingKeys(e,t,r){let i=yn(e);return R.forEach(t,s=>{let o=Ke(s.path);return R.waitFor([i.delete([r,o]),this.referenceDelegate.removeReference(e,r,s)])})}removeMatchingKeysForTargetId(e,t){let r=yn(e),i=IDBKeyRange.bound([t],[t+1],!1,!0);return r.delete(i)}getMatchingKeysForTargetId(e,t){let r=IDBKeyRange.bound([t],[t+1],!1,!0),i=yn(e),s=ie();return i.X({range:r,Z:!0},(o,c,u)=>{let h=Nt(o[1]),p=new U(h);s=s.add(p)}).next(()=>s)}containsKey(e,t){let r=Ke(t.path),i=IDBKeyRange.bound([r],[l_(r)],!1,!0),s=0;return yn(e).X({index:Hd,Z:!0,range:i},([o,c],u,h)=>{o!==0&&(s++,h.done())}).next(()=>s>0)}Et(e,t){return Yr(e).get(t).next(r=>r?As(r):null)}};function Yr(n){return Ve(n,fi)}function Fg(n){return Ve(n,_r)}function yn(n){return Ve(n,pi)}var Ug="LruGarbageCollector",by=1048576;function qg([n,e],[t,r]){let i=ee(n,t);return i===0?ee(e,r):i}var Vh=class{constructor(e){this.Tr=e,this.buffer=new he(qg),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();qg(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},cc=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){x(Ug,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){qn(t)?x(Ug,"Ignoring IndexedDB error during garbage collection: ",t):await Un(t)}await this.Rr(3e5)})}},Lh=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next(r=>Math.floor(t/100*r))}nthSequenceNumber(e,t){if(t===0)return R.resolve(We.ue);let r=new Vh(t);return this.Vr.forEachTarget(e,i=>r.Er(i.sequenceNumber)).next(()=>this.Vr.gr(e,i=>r.Er(i))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(x("LruGarbageCollector","Garbage collection skipped; disabled"),R.resolve(Mg)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(x("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Mg):this.pr(e,t))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,o,c,u,h,p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(m=>(m>this.params.maximumSequenceNumbersToCollect?(x("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,o=Date.now(),this.nthSequenceNumber(e,i))).next(m=>(r=m,c=Date.now(),this.removeTargets(e,r,t))).next(m=>(s=m,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(m=>(h=Date.now(),Xr()<=se.DEBUG&&x("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-p}ms
	Determined least recently used ${i} in `+(c-o)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${m} documents in `+(h-u)+`ms
Total Duration: ${h-p}ms`),R.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:m})))}};function Ay(n,e){return new Lh(n,e)}var Mh=class{constructor(e,t){this.db=e,this.garbageCollector=Ay(this,t)}mr(e){let t=this.yr(e);return this.db.getTargetCache().getTargetCount(e).next(r=>t.next(i=>r+i))}yr(e){let t=0;return this.gr(e,r=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}gr(e,t){return this.wr(e,(r,i)=>t(i))}addReference(e,t,r){return ba(e,r)}removeReference(e,t,r){return ba(e,r)}removeTargets(e,t,r){return this.db.getTargetCache().removeTargets(e,t,r)}markPotentiallyOrphaned(e,t){return ba(e,t)}Sr(e,t){return function(i,s){let o=!1;return Ty(i).ee(c=>Ey(i,c,s).next(u=>(u&&(o=!0),R.resolve(!u)))).next(()=>o)}(e,t)}removeOrphanedDocuments(e,t){let r=this.db.getRemoteDocumentCache().newChangeBuffer(),i=[],s=0;return this.wr(e,(o,c)=>{if(c<=t){let u=this.Sr(e,o).next(h=>{if(!h)return s++,r.getEntry(e,o).next(()=>(r.removeEntry(o,H.min()),yn(e).delete(function(m){return[0,Ke(m.path)]}(o))))});i.push(u)}}).next(()=>R.waitFor(i)).next(()=>r.apply(e)).next(()=>s)}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,t){return ba(e,t)}wr(e,t){let r=yn(e),i,s=We.ue;return r.X({index:Hd},([o,c],{path:u,sequenceNumber:h})=>{o===0?(s!==We.ue&&t(new U(Nt(i)),s),s=h,i=u):s=We.ue}).next(()=>{s!==We.ue&&t(new U(Nt(i)),s)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function ba(n,e){return yn(n).put(function(r,i){return{targetId:0,path:Ke(r.path),sequenceNumber:i}}(e,n.currentSequenceNumber))}var uc=class{constructor(){this.changes=new bt(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,xe.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?R.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var Fh=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,r){return or(e).put(r)}removeEntry(e,t,r){return or(e).delete(function(s,o){let c=s.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],nc(o),c[c.length-1]]}(t,r))}updateMetadata(e,t){return this.getMetadata(e).next(r=>(r.byteSize+=t,this.br(e,r)))}getEntry(e,t){let r=xe.newInvalidDocument(t);return or(e).X({index:Pa,range:IDBKeyRange.only(Es(t))},(i,s)=>{r=this.Dr(t,s)}).next(()=>r)}vr(e,t){let r={size:0,document:xe.newInvalidDocument(t)};return or(e).X({index:Pa,range:IDBKeyRange.only(Es(t))},(i,s)=>{r={document:this.Dr(t,s),size:oc(s)}}).next(()=>r)}getEntries(e,t){let r=ut();return this.Cr(e,t,(i,s)=>{let o=this.Dr(i,s);r=r.insert(i,o)}).next(()=>r)}Fr(e,t){let r=ut(),i=new ve(U.comparator);return this.Cr(e,t,(s,o)=>{let c=this.Dr(s,o);r=r.insert(s,c),i=i.insert(s,oc(o))}).next(()=>({documents:r,Mr:i}))}Cr(e,t,r){if(t.isEmpty())return R.resolve();let i=new he(zg);t.forEach(u=>i=i.add(u));let s=IDBKeyRange.bound(Es(i.first()),Es(i.last())),o=i.getIterator(),c=o.getNext();return or(e).X({index:Pa,range:s},(u,h,p)=>{let m=U.fromSegments([...h.prefixPath,h.collectionGroup,h.documentId]);for(;c&&zg(c,m)<0;)r(c,null),c=o.getNext();c&&c.isEqual(m)&&(r(c,h),c=o.hasNext()?o.getNext():null),c?p.G(Es(c)):p.done()}).next(()=>{for(;c;)r(c,null),c=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,t,r,i,s){let o=t.path,c=[o.popLast().toArray(),o.lastSegment(),nc(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],u=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return or(e).j(IDBKeyRange.bound(c,u,!0)).next(h=>{s==null||s.incrementDocumentReadCount(h.length);let p=ut();for(let m of h){let y=this.Dr(U.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);y.isFoundDocument()&&(fo(t,y)||i.has(y.key))&&(p=p.insert(y.key,y))}return p})}getAllFromCollectionGroup(e,t,r,i){let s=ut(),o=Bg(t,r),c=Bg(t,pt.max());return or(e).X({index:v_,range:IDBKeyRange.bound(o,c,!0)},(u,h,p)=>{let m=this.Dr(U.fromSegments(h.prefixPath.concat(h.collectionGroup,h.documentId)),h);s=s.insert(m.key,m),s.size===i&&p.done()}).next(()=>s)}newChangeBuffer(e){return new Uh(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return jg(e).get(Yl).next(t=>(G(!!t,20021),t))}br(e,t){return jg(e).put(Yl,t)}Dr(e,t){if(t){let r=BT(this.serializer,t);if(!(r.isNoDocument()&&r.version.isEqual(H.min())))return r}return xe.newInvalidDocument(e)}};function Sy(n){return new Fh(n)}var Uh=class extends uc{constructor(e,t){super(),this.Or=e,this.trackRemovals=t,this.Nr=new bt(r=>r.toString(),(r,i)=>r.isEqual(i))}applyChanges(e){let t=[],r=0,i=new he((s,o)=>ee(s.canonicalString(),o.canonicalString()));return this.changes.forEach((s,o)=>{let c=this.Nr.get(s);if(t.push(this.Or.removeEntry(e,s,c.readTime)),o.isValidDocument()){let u=Ag(this.Or.serializer,o);i=i.add(s.path.popLast());let h=oc(u);r+=h-c.size,t.push(this.Or.addEntry(e,s,u))}else if(r-=c.size,this.trackRemovals){let u=Ag(this.Or.serializer,o.convertToNoDocument(H.min()));t.push(this.Or.addEntry(e,s,u))}}),i.forEach(s=>{t.push(this.Or.indexManager.addToCollectionParentIndex(e,s))}),t.push(this.Or.updateMetadata(e,r)),R.waitFor(t)}getFromCache(e,t){return this.Or.vr(e,t).next(r=>(this.Nr.set(t,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,t){return this.Or.Fr(e,t).next(({documents:r,Mr:i})=>(i.forEach((s,o)=>{this.Nr.set(s,{size:o,readTime:r.get(s).readTime})}),r))}};function jg(n){return Ve(n,Us)}function or(n){return Ve(n,ja)}function Es(n){let e=n.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function Bg(n,e){let t=e.documentKey.path.toArray();return[n,nc(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function zg(n,e){let t=n.path.toArray(),r=e.path.toArray(),i=0;for(let s=0;s<t.length-2&&s<r.length-2;++s)if(i=ee(t[s],r[s]),i)return i;return i=ee(t.length,r.length),i||(i=ee(t[t.length-2],r[r.length-2]),i||ee(t[t.length-1],r[r.length-1]))}var qh=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var lc=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(r!==null&&ks(r.mutation,i,ct.empty(),pe.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,ie()).next(()=>r))}getLocalViewOfDocuments(e,t,r=ie()){let i=kt();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,r).next(s=>{let o=bs();return s.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let r=kt();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,ie()))}populateOverlays(e,t,r){let i=[];return r.forEach(s=>{t.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,i){let s=ut(),o=Ns(),c=function(){return Ns()}();return t.forEach((u,h)=>{let p=r.get(h.key);i.has(h.key)&&(p===void 0||p.mutation instanceof At)?s=s.insert(h.key,h):p!==void 0?(o.set(h.key,p.mutation.getFieldMask()),ks(p.mutation,h,p.mutation.getFieldMask(),pe.now())):o.set(h.key,ct.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((h,p)=>o.set(h,p)),t.forEach((h,p)=>{var m;return c.set(h,new qh(p,(m=o.get(h))!==null&&m!==void 0?m:null))}),c))}recalculateAndSaveOverlays(e,t){let r=Ns(),i=new ve((o,c)=>o-c),s=ie();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let h=t.get(u);if(h===null)return;let p=r.get(u)||ct.empty();p=c.applyToLocalView(h,p),r.set(u,p);let m=(i.get(c.batchId)||ie()).add(u);i=i.insert(c.batchId,m)})}).next(()=>{let o=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,p=u.value,m=Q_();p.forEach(y=>{if(!s.has(y)){let S=ty(t.get(y),r.get(y));S!==null&&m.set(y,S),s=s.add(y)}}),o.push(this.documentOverlayCache.saveOverlays(e,h,m))}return R.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,i){return function(o){return U.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):z_(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next(s=>{let o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):R.resolve(kt()),c=ui,u=s;return o.next(h=>R.forEach(h,(p,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),s.get(p)?R.resolve():this.remoteDocumentCache.getEntry(e,p).next(y=>{u=u.insert(p,y)}))).next(()=>this.populateOverlays(e,h,s)).next(()=>this.computeViews(e,u,h,ie())).next(p=>({batchId:c,changes:H_(p)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new U(t)).next(r=>{let i=bs();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,o=bs();return this.indexManager.getCollectionParents(e,s).next(c=>R.forEach(c,u=>{let h=function(m,y){return new Cn(y,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)}(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next(p=>{p.forEach((m,y)=>{o=o.insert(m,y)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i))).next(o=>{s.forEach((u,h)=>{let p=h.getKey();o.get(p)===null&&(o=o.insert(p,xe.newInvalidDocument(p)))});let c=bs();return o.forEach((u,h)=>{let p=s.get(u);p!==void 0&&ks(p.mutation,h,ct.empty(),pe.now()),fo(t,h)&&(c=c.insert(u,h))}),c})}};var jh=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return R.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,function(i){return{id:i.id,version:i.version,createTime:Me(i.createTime)}}(t)),R.resolve()}getNamedQuery(e,t){return R.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,function(i){return{name:i.name,query:_y(i.bundledQuery),readTime:Me(i.readTime)}}(t)),R.resolve()}};var Bh=class{constructor(){this.overlays=new ve(U.comparator),this.kr=new Map}getOverlay(e,t){return R.resolve(this.overlays.get(t))}getOverlays(e,t){let r=kt();return R.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((i,s)=>{this.wt(e,t,s)}),R.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.kr.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.kr.delete(r)),R.resolve()}getOverlaysForCollection(e,t,r){let i=kt(),s=t.length+1,o=new U(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return R.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new ve((h,p)=>h-p),o=this.overlays.getIterator();for(;o.hasNext();){let h=o.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let p=s.get(h.largestBatchId);p===null&&(p=kt(),s=s.insert(h.largestBatchId,p)),p.set(h.getKey(),h)}}let c=kt(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((h,p)=>c.set(h,p)),!(c.size()>=i)););return R.resolve(c)}wt(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let o=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Hs(t,r));let s=this.kr.get(t);s===void 0&&(s=ie(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}};var zh=class{constructor(){this.sessionToken=De.EMPTY_BYTE_STRING}getSessionToken(e){return R.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,R.resolve()}};var eo=class{constructor(){this.qr=new he(Se.Qr),this.$r=new he(Se.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let r=new Se(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Wr(new Se(e,t))}Gr(e,t){e.forEach(r=>this.removeReference(r,t))}zr(e){let t=new U(new ue([])),r=new Se(t,e),i=new Se(t,e+1),s=[];return this.$r.forEachInRange([r,i],o=>{this.Wr(o),s.push(o.key)}),s}jr(){this.qr.forEach(e=>this.Wr(e))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new U(new ue([])),r=new Se(t,e),i=new Se(t,e+1),s=ie();return this.$r.forEachInRange([r,i],o=>{s=s.add(o.key)}),s}containsKey(e){let t=new Se(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Se=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return U.comparator(e.key,t.key)||ee(e.Hr,t.Hr)}static Ur(e,t){return ee(e.Hr,t.Hr)||U.comparator(e.key,t.key)}};var $h=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new he(Se.Qr)}checkEmpty(e){return R.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new Ks(s,t,r,i);this.mutationQueue.push(o);for(let c of i)this.Yr=this.Yr.add(new Se(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return R.resolve(o)}lookupMutationBatch(e,t){return R.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.Xr(r),s=i<0?0:i;return R.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return R.resolve(this.mutationQueue.length===0?gr:this.er-1)}getAllMutationBatches(e){return R.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Se(t,0),i=new Se(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],o=>{let c=this.Zr(o.Hr);s.push(c)}),R.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new he(ee);return t.forEach(i=>{let s=new Se(i,0),o=new Se(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,o],c=>{r=r.add(c.Hr)})}),R.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;U.isDocumentKey(s)||(s=s.child(""));let o=new Se(new U(s),0),c=new he(ee);return this.Yr.forEachWhile(u=>{let h=u.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.Hr)),!0)},o),R.resolve(this.ei(c))}ei(e){let t=[];return e.forEach(r=>{let i=this.Zr(r);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){G(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return R.forEach(t.mutations,i=>{let s=new Se(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.Yr=r})}rr(e){}containsKey(e,t){let r=new Se(t,0),i=this.Yr.firstAfterOrEqual(r);return R.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,R.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Gh=class{constructor(e){this.ni=e,this.docs=function(){return new ve(U.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,o=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return R.resolve(r?r.document.mutableCopy():xe.newInvalidDocument(t))}getEntries(e,t){let r=ut();return t.forEach(i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():xe.newInvalidDocument(i))}),R.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=ut(),o=t.path,c=new U(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:p}}=u.getNext();if(!o.isPrefixOf(h.path))break;h.path.length>o.length+1||Wd(p_(p),r)<=0||(i.has(p.key)||fo(t,p))&&(s=s.insert(p.key,p.mutableCopy()))}return R.resolve(s)}getAllFromCollectionGroup(e,t,r,i){B(9500)}ri(e,t){return R.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new Wh(this)}getSize(e){return R.resolve(this.size)}},Wh=class extends uc{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)}),R.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var Kh=class{constructor(e){this.persistence=e,this.ii=new bt(t=>Ir(t),lo),this.lastRemoteSnapshotVersion=H.min(),this.highestTargetId=0,this.si=0,this.oi=new eo,this.targetCount=0,this._i=bi.ar()}forEachTarget(e,t){return this.ii.forEach((r,i)=>t(i)),R.resolve()}getLastRemoteSnapshotVersion(e){return R.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return R.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),R.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),R.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new bi(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,R.resolve()}updateTargetData(e,t){return this.hr(t),R.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,R.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.ii.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.ii.delete(o),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)}),R.waitFor(s).next(()=>i)}getTargetCount(e){return R.resolve(this.targetCount)}getTargetData(e,t){let r=this.ii.get(t)||null;return R.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),R.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),R.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),R.resolve()}getMatchingKeysForTargetId(e,t){let r=this.oi.Jr(t);return R.resolve(r)}containsKey(e,t){return R.resolve(this.oi.containsKey(t))}};var to=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new We(0),this.ci=!1,this.ci=!0,this.li=new zh,this.referenceDelegate=e(this),this.hi=new Kh(this),this.indexManager=new kh,this.remoteDocumentCache=function(i){return new Gh(i)}(r=>this.referenceDelegate.Pi(r)),this.serializer=new tc(t),this.Ti=new jh(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Bh,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new $h(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){x("MemoryPersistence","Starting transaction:",e);let i=new Hh(this.ui.next());return this.referenceDelegate.Ii(),r(i).next(s=>this.referenceDelegate.di(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Ei(e,t){return R.or(Object.values(this.ai).map(r=>()=>r.containsKey(e,t)))}},Hh=class extends Fa{constructor(e){super(),this.currentSequenceNumber=e}},hc=class n{constructor(e){this.persistence=e,this.Ai=new eo,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw B(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),R.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),R.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),R.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach(i=>this.mi.add(i.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(s=>this.mi.add(s.toString()))}).next(()=>r.removeTargetData(e,t))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return R.forEach(this.mi,r=>{let i=U.fromPath(r);return this.fi(e,i).next(s=>{s||t.removeEntry(i,H.min())})}).next(()=>(this.Ri=null,t.apply(e)))}updateLimboDocument(e,t){return this.fi(e,t).next(r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())})}Pi(e){return 0}fi(e,t){return R.or([()=>R.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},dc=class n{constructor(e,t){this.persistence=e,this.gi=new bt(r=>Ke(r.path),(r,i)=>r.isEqual(i)),this.garbageCollector=Ay(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return R.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>t.next(i=>r+i))}yr(e){let t=0;return this.gr(e,r=>{t++}).next(()=>t)}gr(e,t){return R.forEach(this.gi,(r,i)=>this.Sr(e,r,i).next(s=>s?R.resolve():t(i)))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,o=>this.Sr(e,o,t).next(c=>{c||(r++,s.removeEntry(o,H.min()))})).next(()=>s.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),R.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),R.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),R.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),R.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Da(e.data.value)),t}Sr(e,t,r){return R.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return R.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Qh=class{constructor(e){this.serializer=e}q(e,t,r,i){let s=new Ua("createOrUpgrade",t);r<1&&i>=1&&(function(u){u.createObjectStore(uo)}(e),function(u){u.createObjectStore(Fs,{keyPath:jE}),u.createObjectStore(Et,{keyPath:ng,autoIncrement:!0}).createIndex(fr,rg,{unique:!0}),u.createObjectStore(di)}(e),$g(e),function(u){u.createObjectStore(cr)}(e));let o=R.resolve();return r<3&&i>=3&&(r!==0&&(function(u){u.deleteObjectStore(pi),u.deleteObjectStore(fi),u.deleteObjectStore(_r)}(e),$g(e)),o=o.next(()=>function(u){let h=u.store(_r),p={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:H.min().toTimestamp(),targetCount:0};return h.put(Ba,p)}(s))),r<4&&i>=4&&(r!==0&&(o=o.next(()=>function(u,h){return h.store(Et).j().next(m=>{u.deleteObjectStore(Et),u.createObjectStore(Et,{keyPath:ng,autoIncrement:!0}).createIndex(fr,rg,{unique:!0});let y=h.store(Et),S=m.map(k=>y.put(k));return R.waitFor(S)})}(e,s))),o=o.next(()=>{(function(u){u.createObjectStore(mi,{keyPath:JE})})(e)})),r<5&&i>=5&&(o=o.next(()=>this.pi(s))),r<6&&i>=6&&(o=o.next(()=>(function(u){u.createObjectStore(Us)}(e),this.yi(s)))),r<7&&i>=7&&(o=o.next(()=>this.wi(s))),r<8&&i>=8&&(o=o.next(()=>this.Si(e,s))),r<9&&i>=9&&(o=o.next(()=>{(function(u){u.objectStoreNames.contains("remoteDocumentChanges")&&u.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&i>=10&&(o=o.next(()=>this.bi(s))),r<11&&i>=11&&(o=o.next(()=>{(function(u){u.createObjectStore(Lc,{keyPath:YE})})(e),function(u){u.createObjectStore(Mc,{keyPath:XE})}(e)})),r<12&&i>=12&&(o=o.next(()=>{(function(u){let h=u.createObjectStore(Fc,{keyPath:sT});h.createIndex(Zl,oT,{unique:!1}),h.createIndex(T_,aT,{unique:!1})})(e)})),r<13&&i>=13&&(o=o.next(()=>function(u){let h=u.createObjectStore(ja,{keyPath:zE});h.createIndex(Pa,$E),h.createIndex(v_,GE)}(e)).next(()=>this.Di(e,s)).next(()=>e.deleteObjectStore(cr))),r<14&&i>=14&&(o=o.next(()=>this.Ci(e,s))),r<15&&i>=15&&(o=o.next(()=>function(u){u.createObjectStore(Qd,{keyPath:ZE,autoIncrement:!0}).createIndex(Xl,eT,{unique:!1}),u.createObjectStore(Rs,{keyPath:tT}).createIndex(w_,nT,{unique:!1}),u.createObjectStore(Ps,{keyPath:rT}).createIndex(E_,iT,{unique:!1})}(e))),r<16&&i>=16&&(o=o.next(()=>{t.objectStore(Rs).clear()}).next(()=>{t.objectStore(Ps).clear()})),r<17&&i>=17&&(o=o.next(()=>{(function(u){u.createObjectStore(Jd,{keyPath:cT})})(e)})),r<18&&i>=18&&Cu()&&(o=o.next(()=>{t.objectStore(Rs).clear()}).next(()=>{t.objectStore(Ps).clear()})),o}yi(e){let t=0;return e.store(cr).X((r,i)=>{t+=oc(i)}).next(()=>{let r={byteSize:t};return e.store(Us).put(Yl,r)})}pi(e){let t=e.store(Fs),r=e.store(Et);return t.j().next(i=>R.forEach(i,s=>{let o=IDBKeyRange.bound([s.userId,gr],[s.userId,s.lastAcknowledgedBatchId]);return r.j(fr,o).next(c=>R.forEach(c,u=>{G(u.userId===s.userId,18650,"Cannot process batch from unexpected user",{batchId:u.batchId});let h=lr(this.serializer,u);return wy(e,s.userId,h).next(()=>{})}))}))}wi(e){let t=e.store(pi),r=e.store(cr);return e.store(_r).get(Ba).next(i=>{let s=[];return r.X((o,c)=>{let u=new ue(o),h=function(m){return[0,Ke(m)]}(u);s.push(t.get(h).next(p=>p?R.resolve():(m=>t.put({targetId:0,path:Ke(m),sequenceNumber:i.highestListenSequenceNumber}))(u)))}).next(()=>R.waitFor(s))})}Si(e,t){e.createObjectStore(qs,{keyPath:QE});let r=t.store(qs),i=new Zs,s=o=>{if(i.add(o)){let c=o.lastSegment(),u=o.popLast();return r.put({collectionId:c,parent:Ke(u)})}};return t.store(cr).X({Z:!0},(o,c)=>{let u=new ue(o);return s(u.popLast())}).next(()=>t.store(di).X({Z:!0},([o,c,u],h)=>{let p=Nt(c);return s(p.popLast())}))}bi(e){let t=e.store(fi);return t.X((r,i)=>{let s=As(i),o=gy(this.serializer,s);return t.put(o)})}Di(e,t){let r=t.store(cr),i=[];return r.X((s,o)=>{let c=t.store(ja),u=function(m){return m.document?new U(ue.fromString(m.document.name).popFirst(5)):m.noDocument?U.fromSegments(m.noDocument.path):m.unknownDocument?U.fromSegments(m.unknownDocument.path):B(36783)}(o).path.toArray(),h={prefixPath:u.slice(0,u.length-2),collectionGroup:u[u.length-2],documentId:u[u.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};i.push(c.put(h))}).next(()=>R.waitFor(i))}Ci(e,t){let r=t.store(Et),i=Sy(this.serializer),s=new to(hc.Vi,this.serializer.gt);return r.j().next(o=>{let c=new Map;return o.forEach(u=>{var h;let p=(h=c.get(u.userId))!==null&&h!==void 0?h:ie();lr(this.serializer,u).keys().forEach(m=>p=p.add(m)),c.set(u.userId,p)}),R.forEach(c,(u,h)=>{let p=new Re(h),m=rc.yt(this.serializer,p),y=s.getIndexManager(p),S=ac.yt(p,this.serializer,y,s.referenceDelegate);return new lc(i,S,m,y).recalculateAndSaveOverlaysForDocumentKeys(new js(t,We.ue),u).next()})})}};function $g(n){n.createObjectStore(pi,{keyPath:KE}).createIndex(Hd,HE,{unique:!0}),n.createObjectStore(fi,{keyPath:"targetId"}).createIndex(I_,WE,{unique:!0}),n.createObjectStore(_r)}var _n="IndexedDbPersistence",Ol=18e5,xl=5e3,Vl="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",GT="main",Jh=class n{constructor(e,t,r,i,s,o,c,u,h,p,m=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=r,this.Fi=s,this.window=o,this.document=c,this.Mi=h,this.xi=p,this.Oi=m,this.ui=null,this.ci=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Ni=null,this.inForeground=!1,this.Bi=null,this.Li=null,this.ki=Number.NEGATIVE_INFINITY,this.qi=y=>Promise.resolve(),!n.C())throw new L(D.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Mh(this,i),this.Qi=t+GT,this.serializer=new tc(u),this.$i=new hi(this.Qi,this.Oi,new Qh(this.serializer)),this.li=new Ah,this.hi=new xh(this.referenceDelegate,this.serializer),this.remoteDocumentCache=Sy(this.serializer),this.Ti=new bh,this.window&&this.window.localStorage?this.Ui=this.window.localStorage:(this.Ui=null,p===!1&&Te(_n,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Ki().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new L(D.FAILED_PRECONDITION,Vl);return this.Wi(),this.Gi(),this.zi(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.hi.getHighestSequenceNumber(e))}).then(e=>{this.ui=new We(e,this.Mi)}).then(()=>{this.ci=!0}).catch(e=>(this.$i&&this.$i.close(),Promise.reject(e)))}ji(e){return this.qi=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.$i.setDatabaseDeletedListener(e)}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Fi.enqueueAndForget(async()=>{this.started&&await this.Ki()}))}Ki(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Aa(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Ji(e).next(t=>{t||(this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)))})}).next(()=>this.Hi(e)).next(t=>this.isPrimary&&!t?this.Yi(e).next(()=>!1):!!t&&this.Zi(e).next(()=>!0))).catch(e=>{if(qn(e))return x(_n,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return x(_n,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Fi.enqueueRetryable(()=>this.qi(e)),this.isPrimary=e})}Ji(e){return Ts(e).get(Wr).next(t=>R.resolve(this.Xi(t)))}es(e){return Aa(e).delete(this.clientId)}async ts(){if(this.isPrimary&&!this.ns(this.ki,Ol)){this.ki=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let r=Ve(t,mi);return r.j().next(i=>{let s=this.rs(i,Ol),o=i.filter(c=>s.indexOf(c)===-1);return R.forEach(o,c=>r.delete(c.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ui)for(let t of e)this.Ui.removeItem(this.ss(t.clientId))}}zi(){this.Li=this.Fi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Ki().then(()=>this.ts()).then(()=>this.zi()))}Xi(e){return!!e&&e.ownerId===this.clientId}Hi(e){return this.xi?R.resolve(!0):Ts(e).get(Wr).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,xl)&&!this._s(t.ownerId)){if(this.Xi(t)&&this.networkEnabled)return!0;if(!this.Xi(t)){if(!t.allowTabSynchronization)throw new L(D.FAILED_PRECONDITION,Vl);return!1}}return!(!this.networkEnabled||!this.inForeground)||Aa(e).j().next(r=>this.rs(r,xl).find(i=>{if(this.clientId!==i.clientId){let s=!this.networkEnabled&&i.networkEnabled,o=!this.inForeground&&i.inForeground,c=this.networkEnabled===i.networkEnabled;if(s||o&&c)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&x(_n,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.ci=!1,this.us(),this.Li&&(this.Li.cancel(),this.Li=null),this.cs(),this.ls(),await this.$i.runTransaction("shutdown","readwrite",[uo,mi],e=>{let t=new js(e,We.ue);return this.Yi(t).next(()=>this.es(t))}),this.$i.close(),this.hs()}rs(e,t){return e.filter(r=>this.ns(r.updateTimeMs,t)&&!this._s(r.clientId))}Ps(){return this.runTransaction("getActiveClients","readonly",e=>Aa(e).j().next(t=>this.rs(t,Ol).map(r=>r.clientId)))}get started(){return this.ci}getGlobalsCache(){return this.li}getMutationQueue(e,t){return ac.yt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Oh(e,this.serializer.gt.databaseId)}getDocumentOverlayCache(e){return rc.yt(this.serializer,e)}getBundleCache(){return this.Ti}runTransaction(e,t,r){x(_n,"Starting transaction:",e);let i=t==="readonly"?"readonly":"readwrite",s=function(u){return u===18?hT:u===17?R_:u===16?lT:u===15?Yd:u===14?S_:u===13?A_:u===12?uT:u===11?b_:void B(60245)}(this.Oi),o;return this.$i.runTransaction(e,i,s,c=>(o=new js(c,this.ui?this.ui.next():We.ue),t==="readwrite-primary"?this.Ji(o).next(u=>!!u||this.Hi(o)).next(u=>{if(!u)throw Te(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)),new L(D.FAILED_PRECONDITION,m_);return r(o)}).next(u=>this.Zi(o).next(()=>u)):this.Ts(o).next(()=>r(o)))).then(c=>(o.raiseOnCommittedEvent(),c))}Ts(e){return Ts(e).get(Wr).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,xl)&&!this._s(t.ownerId)&&!this.Xi(t)&&!(this.xi||this.allowTabSynchronization&&t.allowTabSynchronization))throw new L(D.FAILED_PRECONDITION,Vl)})}Zi(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Ts(e).put(Wr,t)}static C(){return hi.C()}Yi(e){let t=Ts(e);return t.get(Wr).next(r=>this.Xi(r)?(x(_n,"Releasing primary lease."),t.delete(Wr)):R.resolve())}ns(e,t){let r=Date.now();return!(e<r-t)&&(!(e>r)||(Te(`Detected an update time that is in the future: ${e} > ${r}`),!1))}Wi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Bi=()=>{this.Fi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Ki()))},this.document.addEventListener("visibilitychange",this.Bi),this.inForeground=this.document.visibilityState==="visible")}cs(){this.Bi&&(this.document.removeEventListener("visibilitychange",this.Bi),this.Bi=null)}Gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Ni=()=>{this.us();let t=/(?:Version|Mobile)\/1[456]/;Pu()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.Fi.enterRestrictedMode(!0),this.Fi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Ni))}ls(){this.Ni&&(this.window.removeEventListener("pagehide",this.Ni),this.Ni=null)}_s(e){var t;try{let r=((t=this.Ui)===null||t===void 0?void 0:t.getItem(this.ss(e)))!==null;return x(_n,`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return Te(_n,"Failed to get zombied client id.",r),!1}}us(){if(this.Ui)try{this.Ui.setItem(this.ss(this.clientId),String(Date.now()))}catch(e){Te("Failed to set zombie client id.",e)}}hs(){if(this.Ui)try{this.Ui.removeItem(this.ss(this.clientId))}catch{}}ss(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function Ts(n){return Ve(n,uo)}function Aa(n){return Ve(n,mi)}function Ry(n,e){let t=n.projectId;return n.isDefaultDatabase||(t+="."+n.database),"firestore/"+e+"/"+t+"/"}var Yh=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=ie(),i=ie();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};var Xh=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var fc=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return Pu()?8:g_(Ne())>0?6:4}()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ps(e,t).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.ys(e,t,i,r).next(o=>{s.result=o})}).next(()=>{if(s.result)return;let o=new Xh;return this.ws(e,t,o).next(c=>{if(s.result=c,this.Rs)return this.Ss(e,t,o,c.size)})}).next(()=>s.result)}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(Xr()<=se.DEBUG&&x("QueryEngine","SDK will not create cache indexes for query:",Zr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),R.resolve()):(Xr()<=se.DEBUG&&x("QueryEngine","Query:",Zr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(Xr()<=se.DEBUG&&x("QueryEngine","The SDK decides to create cache indexes for query:",Zr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,lt(t))):R.resolve())}ps(e,t){if(mg(t))return R.resolve(null);let r=lt(t);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=Ja(t,null,"F"),r=lt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(s=>{let o=ie(...s);return this.gs.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,r).next(u=>{let h=this.bs(t,c);return this.Ds(t,h,o,u.readTime)?this.ps(e,Ja(t,null,"F")):this.vs(e,h,t,u)}))})))}ys(e,t,r,i){return mg(t)||i.isEqual(H.min())?R.resolve(null):this.gs.getDocuments(e,r).next(s=>{let o=this.bs(t,s);return this.Ds(t,o,r,i)?R.resolve(null):(Xr()<=se.DEBUG&&x("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Zr(t)),this.vs(e,o,t,f_(i,ui)).next(c=>c))})}bs(e,t){let r=new he(W_(e));return t.forEach((i,s)=>{fo(e,s)&&(r=r.add(s))}),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return Xr()<=se.DEBUG&&x("QueryEngine","Using full collection scan to execute query:",Zr(t)),this.gs.getDocumentsMatchingQuery(e,t,pt.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next(s=>(t.forEach(o=>{s=s.insert(o.key,o)}),s))}};var af="LocalStore",WT=3e8,Zh=class{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new ve(ee),this.Ms=new bt(s=>Ir(s),lo),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new lc(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Fs))}};function Py(n,e,t,r){return new Zh(n,e,t,r)}async function Cy(n,e){let t=$(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r))).next(s=>{let o=[],c=[],u=ie();for(let h of i){o.push(h.batchId);for(let p of h.mutations)u=u.add(p.key)}for(let h of s){c.push(h.batchId);for(let p of h.mutations)u=u.add(p.key)}return t.localDocuments.getDocuments(r,u).next(h=>({Bs:h,removedBatchIds:o,addedBatchIds:c}))})})}function KT(n,e){let t=$(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{let i=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return function(c,u,h,p){let m=h.batch,y=m.keys(),S=R.resolve();return y.forEach(k=>{S=S.next(()=>p.getEntry(u,k)).next(V=>{let O=h.docVersions.get(k);G(O!==null,48541),V.version.compareTo(O)<0&&(m.applyToRemoteDocument(V,h),V.isValidDocument()&&(V.setReadTime(h.commitVersion),p.addEntry(V)))})}),S.next(()=>c.mutationQueue.removeMutationBatch(u,m))}(t,r,e,s).next(()=>s.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let u=ie();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u}(e))).next(()=>t.localDocuments.getDocuments(r,i))})}function Dy(n){let e=$(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.hi.getLastRemoteSnapshotVersion(t))}function HT(n,e){let t=$(n),r=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{let o=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let c=[];e.targetChanges.forEach((p,m)=>{let y=i.get(m);if(!y)return;c.push(t.hi.removeMatchingKeys(s,p.removedDocuments,m).next(()=>t.hi.addMatchingKeys(s,p.addedDocuments,m)));let S=y.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?S=S.withResumeToken(De.EMPTY_BYTE_STRING,H.min()).withLastLimboFreeSnapshotVersion(H.min()):p.resumeToken.approximateByteSize()>0&&(S=S.withResumeToken(p.resumeToken,r)),i=i.insert(m,S),function(V,O,Q){return V.resumeToken.approximateByteSize()===0||O.snapshotVersion.toMicroseconds()-V.snapshotVersion.toMicroseconds()>=WT?!0:Q.addedDocuments.size+Q.modifiedDocuments.size+Q.removedDocuments.size>0}(y,S,p)&&c.push(t.hi.updateTargetData(s,S))});let u=ut(),h=ie();if(e.documentUpdates.forEach(p=>{e.resolvedLimboDocuments.has(p)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,p))}),c.push(QT(s,o,e.documentUpdates).next(p=>{u=p.Ls,h=p.ks})),!r.isEqual(H.min())){let p=t.hi.getLastRemoteSnapshotVersion(s).next(m=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r));c.push(p)}return R.waitFor(c).next(()=>o.apply(s)).next(()=>t.localDocuments.getLocalViewOfDocuments(s,u,h)).next(()=>u)}).then(s=>(t.Fs=i,s))}function QT(n,e,t){let r=ie(),i=ie();return t.forEach(s=>r=r.add(s)),e.getEntries(n,r).next(s=>{let o=ut();return t.forEach((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(H.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):x(af,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)}),{Ls:o,ks:i}})}function JT(n,e){let t=$(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=gr),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function pc(n,e){let t=$(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return t.hi.getTargetData(r,e).next(s=>s?(i=s,R.resolve(i)):t.hi.allocateTargetId(r).next(o=>(i=new Ti(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next(()=>i))))}).then(r=>{let i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r})}async function Ai(n,e,t){let r=$(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,o=>r.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!qn(o))throw o;x(af,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function ed(n,e,t){let r=$(n),i=H.min(),s=ie();return r.persistence.runTransaction("Execute query","readwrite",o=>function(u,h,p){let m=$(u),y=m.Ms.get(p);return y!==void 0?R.resolve(m.Fs.get(y)):m.hi.getTargetData(h,p)}(r,o,lt(e)).next(c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(o,c.targetId).next(u=>{s=u})}).next(()=>r.Cs.getDocumentsMatchingQuery(o,e,t?i:H.min(),t?s:ie())).next(c=>(Oy(r,G_(e),c),{documents:c,qs:s})))}function Ny(n,e){let t=$(n),r=$(t.hi),i=t.Fs.get(e);return i?Promise.resolve(i.target):t.persistence.runTransaction("Get target data","readonly",s=>r.Et(s,e).next(o=>o?o.target:null))}function ky(n,e){let t=$(n),r=t.xs.get(e)||H.min();return t.persistence.runTransaction("Get new document changes","readonly",i=>t.Os.getAllFromCollectionGroup(i,e,f_(r,ui),Number.MAX_SAFE_INTEGER)).then(i=>(Oy(t,e,i),i))}function Oy(n,e,t){let r=n.xs.get(e)||H.min();t.forEach((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)}),n.xs.set(e,r)}var xy="firestore_clients";function Gg(n,e){return`${xy}_${n}_${e}`}var Vy="firestore_mutations";function Wg(n,e,t){let r=`${Vy}_${n}_${t}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}var Ly="firestore_targets";function Ll(n,e){return`${Ly}_${n}_${e}`}var Dt="SharedClientState",mc=class n{constructor(e,t,r,i){this.user=e,this.batchId=t,this.state=r,this.error=i}static Ks(e,t,r){let i=JSON.parse(r),s,o=typeof i=="object"&&["pending","acknowledged","rejected"].indexOf(i.state)!==-1&&(i.error===void 0||typeof i.error=="object");return o&&i.error&&(o=typeof i.error.message=="string"&&typeof i.error.code=="string",o&&(s=new L(i.error.code,i.error.message))),o?new n(e,t,i.state,s):(Te(Dt,`Failed to parse mutation state for ID '${t}': ${r}`),null)}Ws(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Os=class n{constructor(e,t,r){this.targetId=e,this.state=t,this.error=r}static Ks(e,t){let r=JSON.parse(t),i,s=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return s&&r.error&&(s=typeof r.error.message=="string"&&typeof r.error.code=="string",s&&(i=new L(r.error.code,r.error.message))),s?new n(e,r.state,i):(Te(Dt,`Failed to parse target state for ID '${e}': ${t}`),null)}Ws(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},gc=class n{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Ks(e,t){let r=JSON.parse(t),i=typeof r=="object"&&r.activeTargetIds instanceof Array,s=nf();for(let o=0;i&&o<r.activeTargetIds.length;++o)i=__(r.activeTargetIds[o]),s=s.add(r.activeTargetIds[o]);return i?new n(e,s):(Te(Dt,`Failed to parse client data for instance '${e}': ${t}`),null)}},td=class n{constructor(e,t){this.clientId=e,this.onlineState=t}static Ks(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new n(t.clientId,t.onlineState):(Te(Dt,`Failed to parse online state: ${e}`),null)}},no=class{constructor(){this.activeTargetIds=nf()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},xs=class{constructor(e,t,r,i,s){this.window=e,this.Fi=t,this.persistenceKey=r,this.js=i,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Js=this.Hs.bind(this),this.Ys=new ve(ee),this.started=!1,this.Zs=[];let o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=s,this.Xs=Gg(this.persistenceKey,this.js),this.eo=function(u){return`firestore_sequence_number_${u}`}(this.persistenceKey),this.Ys=this.Ys.insert(this.js,new no),this.no=new RegExp(`^${xy}_${o}_([^_]*)$`),this.ro=new RegExp(`^${Vy}_${o}_(\\d+)(?:_(.*))?$`),this.io=new RegExp(`^${Ly}_${o}_(\\d+)$`),this.so=function(u){return`firestore_online_state_${u}`}(this.persistenceKey),this.oo=function(u){return`firestore_bundle_loaded_v2_${u}`}(this.persistenceKey),this.window.addEventListener("storage",this.Js)}static C(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.Ps();for(let r of e){if(r===this.js)continue;let i=this.getItem(Gg(this.persistenceKey,r));if(i){let s=gc.Ks(r,i);s&&(this.Ys=this.Ys.insert(s.clientId,s))}}this._o();let t=this.storage.getItem(this.so);if(t){let r=this.ao(t);r&&this.uo(r)}for(let r of this.Zs)this.Hs(r);this.Zs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.eo,JSON.stringify(e))}getAllActiveQueryTargets(){return this.co(this.Ys)}isActiveQueryTarget(e){let t=!1;return this.Ys.forEach((r,i)=>{i.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.lo(e,"pending")}updateMutationState(e,t,r){this.lo(e,t,r),this.ho(e)}addLocalQueryTarget(e,t=!0){let r="not-current";if(this.isActiveQueryTarget(e)){let i=this.storage.getItem(Ll(this.persistenceKey,e));if(i){let s=Os.Ks(e,i);s&&(r=s.state)}}return t&&this.Po.Gs(e),this._o(),r}removeLocalQueryTarget(e){this.Po.zs(e),this._o()}isLocalQueryTarget(e){return this.Po.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Ll(this.persistenceKey,e))}updateQueryState(e,t,r){this.To(e,t,r)}handleUserChange(e,t,r){t.forEach(i=>{this.ho(i)}),this.currentUser=e,r.forEach(i=>{this.addPendingMutation(i)})}setOnlineState(e){this.Io(e)}notifyBundleLoaded(e){this.Eo(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Js),this.removeItem(this.Xs),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return x(Dt,"READ",e,t),t}setItem(e,t){x(Dt,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){x(Dt,"REMOVE",e),this.storage.removeItem(e)}Hs(e){let t=e;if(t.storageArea===this.storage){if(x(Dt,"EVENT",t.key,t.newValue),t.key===this.Xs)return void Te("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Fi.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.no.test(t.key)){if(t.newValue==null){let r=this.Ao(t.key);return this.Ro(r,null)}{let r=this.Vo(t.key,t.newValue);if(r)return this.Ro(r.clientId,r)}}else if(this.ro.test(t.key)){if(t.newValue!==null){let r=this.mo(t.key,t.newValue);if(r)return this.fo(r)}}else if(this.io.test(t.key)){if(t.newValue!==null){let r=this.po(t.key,t.newValue);if(r)return this.yo(r)}}else if(t.key===this.so){if(t.newValue!==null){let r=this.ao(t.newValue);if(r)return this.uo(r)}}else if(t.key===this.eo){let r=function(s){let o=We.ue;if(s!=null)try{let c=JSON.parse(s);G(typeof c=="number",30636,{wo:s}),o=c}catch(c){Te(Dt,"Failed to read sequence number from WebStorage",c)}return o}(t.newValue);r!==We.ue&&this.sequenceNumberHandler(r)}else if(t.key===this.oo){let r=this.So(t.newValue);await Promise.all(r.map(i=>this.syncEngine.bo(i)))}}}else this.Zs.push(t)})}}get Po(){return this.Ys.get(this.js)}_o(){this.setItem(this.Xs,this.Po.Ws())}lo(e,t,r){let i=new mc(this.currentUser,e,t,r),s=Wg(this.persistenceKey,this.currentUser,e);this.setItem(s,i.Ws())}ho(e){let t=Wg(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Io(e){let t={clientId:this.js,onlineState:e};this.storage.setItem(this.so,JSON.stringify(t))}To(e,t,r){let i=Ll(this.persistenceKey,e),s=new Os(e,t,r);this.setItem(i,s.Ws())}Eo(e){let t=JSON.stringify(Array.from(e));this.setItem(this.oo,t)}Ao(e){let t=this.no.exec(e);return t?t[1]:null}Vo(e,t){let r=this.Ao(e);return gc.Ks(r,t)}mo(e,t){let r=this.ro.exec(e),i=Number(r[1]),s=r[2]!==void 0?r[2]:null;return mc.Ks(new Re(s),i,t)}po(e,t){let r=this.io.exec(e),i=Number(r[1]);return Os.Ks(i,t)}ao(e){return td.Ks(e)}So(e){return JSON.parse(e)}async fo(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Do(e.batchId,e.state,e.error);x(Dt,`Ignoring mutation for non-active user ${e.user.uid}`)}yo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Ro(e,t){let r=t?this.Ys.insert(e,t):this.Ys.remove(e),i=this.co(this.Ys),s=this.co(r),o=[],c=[];return s.forEach(u=>{i.has(u)||o.push(u)}),i.forEach(u=>{s.has(u)||c.push(u)}),this.syncEngine.Co(o,c).then(()=>{this.Ys=r})}uo(e){this.Ys.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}co(e){let t=nf();return e.forEach((r,i)=>{t=t.unionWith(i.activeTargetIds)}),t}},_c=class{constructor(){this.Fo=new no,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new no,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var nd=class{xo(e){}shutdown(){}};var Kg="ConnectivityMonitor",yc=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){x(Kg,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){x(Kg,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Sa=null;function rd(){return Sa===null?Sa=function(){return 268435456+Math.round(2147483648*Math.random())}():Sa++,"0x"+Sa.toString(16)}var Ml="RestConnection",YT={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},id=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Ga?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){let o=rd(),c=this.Go(e,t.toUriEncodedString());x(Ml,`Sending RPC '${e}' ${o}:`,c,r);let u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,i,s);let{host:h}=new URL(c),p=qt(h);return this.jo(e,c,u,r,p).then(m=>(x(Ml,`Received RPC '${e}' ${o}: `,m),m),m=>{throw Ht(Ml,`RPC '${e}' ${o} failed with error: `,m,"url: ",c,"request:",r),m})}Jo(e,t,r,i,s,o){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+ki}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((i,s)=>e[s]=i),r&&r.headers.forEach((i,s)=>e[s]=i)}Go(e,t){let r=YT[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}};var sd=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var $e="WebChannelConnection",od=class extends id{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){let o=rd();return new Promise((c,u)=>{let h=new Rl;h.setWithCredentials(!0),h.listenOnce(Pl.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case vs.NO_ERROR:let m=h.getResponseJson();x($e,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(m)),c(m);break;case vs.TIMEOUT:x($e,`RPC '${e}' ${o} timed out`),u(new L(D.DEADLINE_EXCEEDED,"Request time out"));break;case vs.HTTP_ERROR:let y=h.getStatus();if(x($e,`RPC '${e}' ${o} failed with status:`,y,"response text:",h.getResponseText()),y>0){let S=h.getResponseJson();Array.isArray(S)&&(S=S[0]);let k=S==null?void 0:S.error;if(k&&k.status&&k.message){let V=function(Q){let z=Q.toLowerCase().replace(/_/g,"-");return Object.values(D).indexOf(z)>=0?z:D.UNKNOWN}(k.status);u(new L(V,k.message))}else u(new L(D.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new L(D.UNAVAILABLE,"Connection failed."));break;default:B(9055,{c_:e,streamId:o,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{x($e,`RPC '${e}' ${o} completed.`)}});let p=JSON.stringify(i);x($e,`RPC '${e}' ${o} sending request:`,i),h.send(t,"POST",p,r,15)})}P_(e,t,r){let i=rd(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Nl(),c=Dl(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let p=s.join("");x($e,`Creating RPC '${e}' stream ${i}: ${p}`,u);let m=o.createWebChannel(p,u);this.T_(m);let y=!1,S=!1,k=new sd({Ho:O=>{S?x($e,`Not sending because RPC '${e}' stream ${i} is closed:`,O):(y||(x($e,`Opening RPC '${e}' stream ${i} transport.`),m.open(),y=!0),x($e,`RPC '${e}' stream ${i} sending:`,O),m.send(O))},Yo:()=>m.close()}),V=(O,Q,z)=>{O.listen(Q,j=>{try{z(j)}catch(X){setTimeout(()=>{throw X},0)}})};return V(m,Gr.EventType.OPEN,()=>{S||(x($e,`RPC '${e}' stream ${i} transport opened.`),k.s_())}),V(m,Gr.EventType.CLOSE,()=>{S||(S=!0,x($e,`RPC '${e}' stream ${i} transport closed`),k.__(),this.I_(m))}),V(m,Gr.EventType.ERROR,O=>{S||(S=!0,Ht($e,`RPC '${e}' stream ${i} transport errored. Name:`,O.name,"Message:",O.message),k.__(new L(D.UNAVAILABLE,"The operation could not be completed")))}),V(m,Gr.EventType.MESSAGE,O=>{var Q;if(!S){let z=O.data[0];G(!!z,16349);let j=z,X=(j==null?void 0:j.error)||((Q=j[0])===null||Q===void 0?void 0:Q.error);if(X){x($e,`RPC '${e}' stream ${i} received error:`,X);let re=X.status,Z=function(_){let I=Ae[_];if(I!==void 0)return iy(I)}(re),b=X.message;Z===void 0&&(Z=D.INTERNAL,b="Unknown error status: "+re+" with message "+X.message),S=!0,k.__(new L(Z,b)),m.close()}else x($e,`RPC '${e}' stream ${i} received:`,z),k.a_(z)}}),V(c,Cl.STAT_EVENT,O=>{O.stat===wa.PROXY?x($e,`RPC '${e}' stream ${i} detected buffering proxy`):O.stat===wa.NOPROXY&&x($e,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{k.o_()},0),k}terminate(){this.u_.forEach(e=>e.close()),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter(t=>t===e)}};function My(){return typeof window<"u"?window:null}function xa(){return typeof document<"u"?document:null}function Bc(n){return new vh(n,!0)}var ro=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&x("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),e())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var Hg="PersistentStream",vc=class{constructor(e,t,r,i,s,o,c,u){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new ro(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===D.RESOURCE_EXHAUSTED?(Te(t.toString()),Te("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===D.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.b_===t&&this.W_(r,i)},r=>{e(()=>{let i=new L(D.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)})})}W_(e,t){let r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo(()=>{r(()=>this.listener.Zo())}),this.stream.e_(()=>{r(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{r(()=>this.G_(i))}),this.stream.onMessage(i=>{r(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(e){return x(Hg,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget(()=>this.b_===e?t():(x(Hg,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},ad=class extends vc{constructor(e,t,r,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,o),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=VT(this.serializer,e),r=function(s){if(!("targetChange"in s))return H.min();let o=s.targetChange;return o.targetIds&&o.targetIds.length?H.min():o.readTime?Me(o.readTime):H.min()}(e);return this.listener.J_(t,r)}H_(e){let t={};t.database=Eh(this.serializer),t.addTarget=function(s,o){let c,u=o.target;if(c=Ha(u)?{documents:ly(s,u)}:{query:hy(s,u).Vt},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=sy(s,o.resumeToken);let h=Ih(s,o.expectedCount);h!==null&&(c.expectedCount=h)}else if(o.snapshotVersion.compareTo(H.min())>0){c.readTime=Ei(s,o.snapshotVersion.toTimestamp());let h=Ih(s,o.expectedCount);h!==null&&(c.expectedCount=h)}return c}(this.serializer,e);let r=MT(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){let t={};t.database=Eh(this.serializer),t.removeTarget=e,this.k_(t)}},cd=class extends vc{constructor(e,t,r,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,o),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return G(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,G(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){G(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=LT(e.writeResults,e.commitTime),r=Me(e.commitTime);return this.listener.ta(r,t)}na(){let e={};e.database=Eh(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>Xs(this.serializer,r))};this.k_(t)}};var ud=class{},ld=class extends ud{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new L(D.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Wo(e,wh(t,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new L(D.UNKNOWN,s.toString())})}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Jo(e,wh(t,r),i,o,c,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new L(D.UNKNOWN,o.toString())})}terminate(){this.ra=!0,this.connection.terminate()}},hd=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Te(t),this._a=!1):x("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var br="RemoteStore",dd=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo(o=>{r.enqueueAndForget(async()=>{Rr(this)&&(x(br,"Restarting streams for network reachability change."),await async function(u){let h=$(u);h.Ia.add(4),await po(h),h.Aa.set("Unknown"),h.Ia.delete(4),await zc(h)}(this))})}),this.Aa=new hd(r,i)}};async function zc(n){if(Rr(n))for(let e of n.da)await e(!0)}async function po(n){for(let e of n.da)await e(!1)}function $c(n,e){let t=$(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),lf(t)?uf(t):xi(t).x_()&&cf(t,e))}function Si(n,e){let t=$(n),r=xi(t);t.Ta.delete(e),r.x_()&&Fy(t,e),t.Ta.size===0&&(r.x_()?r.B_():Rr(t)&&t.Aa.set("Unknown"))}function cf(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(H.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}xi(n).H_(e)}function Fy(n,e){n.Ra.$e(e),xi(n).Y_(e)}function uf(n){n.Ra=new yh({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),xi(n).start(),n.Aa.aa()}function lf(n){return Rr(n)&&!xi(n).M_()&&n.Ta.size>0}function Rr(n){return $(n).Ia.size===0}function Uy(n){n.Ra=void 0}async function XT(n){n.Aa.set("Online")}async function ZT(n){n.Ta.forEach((e,t)=>{cf(n,e)})}async function eb(n,e){Uy(n),lf(n)?(n.Aa.la(e),uf(n)):n.Aa.set("Unknown")}async function tb(n,e,t){if(n.Aa.set("Online"),e instanceof Za&&e.state===2&&e.cause)try{await async function(i,s){let o=s.cause;for(let c of s.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,o),i.Ta.delete(c),i.Ra.removeTarget(c))}(n,e)}catch(r){x(br,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Ic(n,r)}else if(e instanceof si?n.Ra.Ye(e):e instanceof Xa?n.Ra.it(e):n.Ra.et(e),!t.isEqual(H.min()))try{let r=await Dy(n.localStore);t.compareTo(r)>=0&&await function(s,o){let c=s.Ra.Pt(o);return c.targetChanges.forEach((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let p=s.Ta.get(h);p&&s.Ta.set(h,p.withResumeToken(u.resumeToken,o))}}),c.targetMismatches.forEach((u,h)=>{let p=s.Ta.get(u);if(!p)return;s.Ta.set(u,p.withResumeToken(De.EMPTY_BYTE_STRING,p.snapshotVersion)),Fy(s,u);let m=new Ti(p.target,u,h,p.sequenceNumber);cf(s,m)}),s.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(r){x(br,"Failed to raise snapshot:",r),await Ic(n,r)}}async function Ic(n,e,t){if(!qn(e))throw e;n.Ia.add(1),await po(n),n.Aa.set("Offline"),t||(t=()=>Dy(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{x(br,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await zc(n)})}function qy(n,e){return e().catch(t=>Ic(n,t,e))}async function Oi(n){let e=$(n),t=Vn(e),r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:gr;for(;nb(e);)try{let i=await JT(e.localStore,r);if(i===null){e.Pa.length===0&&t.B_();break}r=i.batchId,rb(e,i)}catch(i){await Ic(e,i)}jy(e)&&By(e)}function nb(n){return Rr(n)&&n.Pa.length<10}function rb(n,e){n.Pa.push(e);let t=Vn(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function jy(n){return Rr(n)&&!Vn(n).M_()&&n.Pa.length>0}function By(n){Vn(n).start()}async function ib(n){Vn(n).na()}async function sb(n){let e=Vn(n);for(let t of n.Pa)e.X_(t.mutations)}async function ob(n,e,t){let r=n.Pa.shift(),i=mh.from(r,e,t);await qy(n,()=>n.remoteSyncer.applySuccessfulWrite(i)),await Oi(n)}async function ab(n,e){e&&Vn(n).Z_&&await async function(r,i){if(function(o){return ry(o)&&o!==D.ABORTED}(i.code)){let s=r.Pa.shift();Vn(r).N_(),await qy(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await Oi(r)}}(n,e),jy(n)&&By(n)}async function Qg(n,e){let t=$(n);t.asyncQueue.verifyOperationInProgress(),x(br,"RemoteStore received new credentials");let r=Rr(t);t.Ia.add(3),await po(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await zc(t)}async function fd(n,e){let t=$(n);e?(t.Ia.delete(2),await zc(t)):e||(t.Ia.add(2),await po(t),t.Aa.set("Unknown"))}function xi(n){return n.Va||(n.Va=function(t,r,i){let s=$(t);return s.ia(),new ad(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(n.datastore,n.asyncQueue,{Zo:XT.bind(null,n),e_:ZT.bind(null,n),n_:eb.bind(null,n),J_:tb.bind(null,n)}),n.da.push(async e=>{e?(n.Va.N_(),lf(n)?uf(n):n.Aa.set("Unknown")):(await n.Va.stop(),Uy(n))})),n.Va}function Vn(n){return n.ma||(n.ma=function(t,r,i){let s=$(t);return s.ia(),new cd(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:ib.bind(null,n),n_:ab.bind(null,n),ea:sb.bind(null,n),ta:ob.bind(null,n)}),n.da.push(async e=>{e?(n.ma.N_(),await Oi(n)):(await n.ma.stop(),n.Pa.length>0&&(x(br,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))})),n.ma}var pd=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new ft,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let o=Date.now()+r,c=new n(e,t,o,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new L(D.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function hf(n,e){if(Te("AsyncQueue",`${e}: ${n}`),qn(n))return new L(D.UNAVAILABLE,`${e}: ${n}`);throw n}var wc=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||U.comparator(t.key,r.key):(t,r)=>U.comparator(t.key,r.key),this.keyedMap=bs(),this.sortedSet=new ve(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var Ec=class{constructor(){this.fa=new ve(U.comparator)}track(e){let t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):B(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal((t,r)=>{e.push(r)}),e}},Ri=class n{constructor(e,t,r,i,s,o,c,u,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new n(e,t,wc.emptySet(t),o,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&jc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};var md=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(e=>e.ba())}},gd=class{constructor(){this.queries=Jg(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){let i=$(t),s=i.queries;i.queries=Jg(),s.forEach((o,c)=>{for(let u of c.wa)u.onError(r)})})(this,new L(D.ABORTED,"Firestore shutting down"))}};function Jg(){return new bt(n=>$_(n),jc)}async function zy(n,e){let t=$(n),r=3,i=e.query,s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new md,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(o){let c=hf(o,`Initialization of query '${Zr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&df(t)}async function $y(n,e){let t=$(n),r=e.query,i=3,s=t.queries.get(r);if(s){let o=s.wa.indexOf(e);o>=0&&(s.wa.splice(o,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function cb(n,e){let t=$(n),r=!1;for(let i of e){let s=i.query,o=t.queries.get(s);if(o){for(let c of o.wa)c.Ca(i)&&(r=!0);o.ya=i}}r&&df(t)}function ub(n,e,t){let r=$(n),i=r.queries.get(e);if(i)for(let s of i.wa)s.onError(t);r.queries.delete(e)}function df(n){n.Da.forEach(e=>{e.next()})}var _d,Yg;(Yg=_d||(_d={})).Fa="default",Yg.Cache="cache";var Tc=class{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new Ri(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Ri.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==_d.Cache}};var bc=class{constructor(e){this.key=e}},Ac=class{constructor(e){this.key=e}},yd=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=ie(),this.mutatedKeys=ie(),this.Xa=W_(e),this.eu=new wc(this.Xa)}get tu(){return this.Ha}nu(e,t){let r=t?t.ru:new Ec,i=t?t.eu:this.eu,s=t?t.mutatedKeys:this.mutatedKeys,o=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((p,m)=>{let y=i.get(p),S=fo(this.query,m)?m:null,k=!!y&&this.mutatedKeys.has(y.key),V=!!S&&(S.hasLocalMutations||this.mutatedKeys.has(S.key)&&S.hasCommittedMutations),O=!1;y&&S?y.data.isEqual(S.data)?k!==V&&(r.track({type:3,doc:S}),O=!0):this.iu(y,S)||(r.track({type:2,doc:S}),O=!0,(u&&this.Xa(S,u)>0||h&&this.Xa(S,h)<0)&&(c=!0)):!y&&S?(r.track({type:0,doc:S}),O=!0):y&&!S&&(r.track({type:1,doc:y}),O=!0,(u||h)&&(c=!0)),O&&(S?(o=o.add(S),s=V?s.add(p):s.delete(p)):(o=o.delete(p),s=s.delete(p)))}),this.query.limit!==null)for(;o.size>this.query.limit;){let p=this.query.limitType==="F"?o.last():o.first();o=o.delete(p.key),s=s.delete(p.key),r.track({type:1,doc:p})}return{eu:o,ru:r,Ds:c,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let o=e.ru.pa();o.sort((p,m)=>function(S,k){let V=O=>{switch(O){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return B(20277,{At:O})}};return V(S)-V(k)}(p.type,m.type)||this.Xa(p.doc,m.doc)),this.su(r),i=i!=null&&i;let c=t&&!i?this.ou():[],u=this.Za.size===0&&this.current&&!i?1:0,h=u!==this.Ya;return this.Ya=u,o.length!==0||h?{snapshot:new Ri(this.query,e.eu,s,o,e.mutatedKeys,u===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Ec,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach(t=>this.Ha=this.Ha.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ha=this.Ha.delete(t)),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=ie(),this.eu.forEach(r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))});let t=[];return e.forEach(r=>{this.Za.has(r)||t.push(new Ac(r))}),this.Za.forEach(r=>{e.has(r)||t.push(new bc(r))}),t}uu(e){this.Ha=e.qs,this.Za=ie();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Ri.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Vi="SyncEngine",vd=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Id=class{constructor(e){this.key=e,this.lu=!1}},wd=class{constructor(e,t,r,i,s,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new bt(c=>$_(c),jc),this.Tu=new Map,this.Iu=new Set,this.du=new ve(U.comparator),this.Eu=new Map,this.Au=new eo,this.Ru={},this.Vu=new Map,this.mu=bi.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function lb(n,e,t=!0){let r=Gc(n),i,s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Gy(r,e,t,!0),i}async function hb(n,e){let t=Gc(n);await Gy(t,e,!0,!1)}async function Gy(n,e,t,r){let i=await pc(n.localStore,lt(e)),s=i.targetId,o=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await ff(n,e,s,o==="current",i.resumeToken)),n.isPrimaryClient&&t&&$c(n.remoteStore,i),c}async function ff(n,e,t,r,i){n.gu=(m,y,S)=>async function(V,O,Q,z){let j=O.view.nu(Q);j.Ds&&(j=await ed(V.localStore,O.query,!1).then(({documents:b})=>O.view.nu(b,j)));let X=z&&z.targetChanges.get(O.targetId),re=z&&z.targetMismatches.get(O.targetId)!=null,Z=O.view.applyChanges(j,V.isPrimaryClient,X,re);return Ed(V,O.targetId,Z._u),Z.snapshot}(n,m,y,S);let s=await ed(n.localStore,e,!0),o=new yd(e,s.qs),c=o.nu(s.documents),u=Js.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=o.applyChanges(c,n.isPrimaryClient,u);Ed(n,t,h._u);let p=new vd(e,t,o);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),h.snapshot}async function db(n,e,t){let r=$(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter(o=>!jc(o,e))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Ai(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Si(r.remoteStore,i.targetId),Pi(r,i.targetId)}).catch(Un)):(Pi(r,i.targetId),await Ai(r.localStore,i.targetId,!0))}async function fb(n,e){let t=$(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Si(t.remoteStore,r.targetId))}async function pb(n,e,t){let r=_f(n);try{let i=await function(o,c){let u=$(o),h=pe.now(),p=c.reduce((S,k)=>S.add(k.key),ie()),m,y;return u.persistence.runTransaction("Locally write mutations","readwrite",S=>{let k=ut(),V=ie();return u.Os.getEntries(S,p).next(O=>{k=O,k.forEach((Q,z)=>{z.isValidDocument()||(V=V.add(Q))})}).next(()=>u.localDocuments.getOverlayedDocuments(S,k)).next(O=>{m=O;let Q=[];for(let z of c){let j=RT(z,m.get(z.key).overlayedDocument);j!=null&&Q.push(new At(z.key,j,L_(j.value.mapValue),Ee.exists(!0)))}return u.mutationQueue.addMutationBatch(S,h,Q,c)}).next(O=>{y=O;let Q=O.applyToLocalDocumentSet(m,V);return u.documentOverlayCache.saveOverlays(S,O.batchId,Q)})}).then(()=>({batchId:y.batchId,changes:H_(m)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(o,c,u){let h=o.Ru[o.currentUser.toKey()];h||(h=new ve(ee)),h=h.insert(c,u),o.Ru[o.currentUser.toKey()]=h}(r,i.batchId,t),await Bn(r,i.changes),await Oi(r.remoteStore)}catch(i){let s=hf(i,"Failed to persist write");t.reject(s)}}async function Wy(n,e){let t=$(n);try{let r=await HT(t.localStore,e);e.targetChanges.forEach((i,s)=>{let o=t.Eu.get(s);o&&(G(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?o.lu=!0:i.modifiedDocuments.size>0?G(o.lu,14607):i.removedDocuments.size>0&&(G(o.lu,42227),o.lu=!1))}),await Bn(t,r,e)}catch(r){await Un(r)}}function Xg(n,e,t){let r=$(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Pu.forEach((s,o)=>{let c=o.view.va(e);c.snapshot&&i.push(c.snapshot)}),function(o,c){let u=$(o);u.onlineState=c;let h=!1;u.queries.forEach((p,m)=>{for(let y of m.wa)y.va(c)&&(h=!0)}),h&&df(u)}(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function mb(n,e,t){let r=$(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Eu.get(e),s=i&&i.key;if(s){let o=new ve(U.comparator);o=o.insert(s,xe.newNoDocument(s,H.min()));let c=ie().add(s),u=new Qs(H.min(),new Map,new ve(ee),o,c);await Wy(r,u),r.du=r.du.remove(s),r.Eu.delete(e),gf(r)}else await Ai(r.localStore,e,!1).then(()=>Pi(r,e,t)).catch(Un)}async function gb(n,e){let t=$(n),r=e.batch.batchId;try{let i=await KT(t.localStore,e);mf(t,r,null),pf(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Bn(t,i)}catch(i){await Un(i)}}async function _b(n,e,t){let r=$(n);try{let i=await function(o,c){let u=$(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",h=>{let p;return u.mutationQueue.lookupMutationBatch(h,c).next(m=>(G(m!==null,37113),p=m.keys(),u.mutationQueue.removeMutationBatch(h,m))).next(()=>u.mutationQueue.performConsistencyCheck(h)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(h,p,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,p)).next(()=>u.localDocuments.getDocuments(h,p))})}(r.localStore,e);mf(r,e,t),pf(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Bn(r,i)}catch(i){await Un(i)}}function pf(n,e){(n.Vu.get(e)||[]).forEach(t=>{t.resolve()}),n.Vu.delete(e)}function mf(n,e,t){let r=$(n),i=r.Ru[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Ru[r.currentUser.toKey()]=i}}function Pi(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach(r=>{n.Au.containsKey(r)||Ky(n,r)})}function Ky(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Si(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),gf(n))}function Ed(n,e,t){for(let r of t)r instanceof bc?(n.Au.addReference(r.key,e),yb(n,r)):r instanceof Ac?(x(Vi,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||Ky(n,r.key)):B(19791,{yu:r})}function yb(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(x(Vi,"New document in limbo: "+t),n.Iu.add(r),gf(n))}function gf(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new U(ue.fromString(e)),r=n.mu.next();n.Eu.set(r,new Id(t)),n.du=n.du.insert(t,r),$c(n.remoteStore,new Ti(lt(ho(t.path)),r,"TargetPurposeLimboResolution",We.ue))}}async function Bn(n,e,t){let r=$(n),i=[],s=[],o=[];r.Pu.isEmpty()||(r.Pu.forEach((c,u)=>{o.push(r.gu(u,e,t).then(h=>{var p;if((h||t)&&r.isPrimaryClient){let m=h?!h.fromCache:(p=t==null?void 0:t.targetChanges.get(u.targetId))===null||p===void 0?void 0:p.current;r.sharedClientState.updateQueryState(u.targetId,m?"current":"not-current")}if(h){i.push(h);let m=Yh.Es(u.targetId,h);s.push(m)}}))}),await Promise.all(o),r.hu.J_(i),await async function(u,h){let p=$(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",m=>R.forEach(h,y=>R.forEach(y.Is,S=>p.persistence.referenceDelegate.addReference(m,y.targetId,S)).next(()=>R.forEach(y.ds,S=>p.persistence.referenceDelegate.removeReference(m,y.targetId,S)))))}catch(m){if(!qn(m))throw m;x(af,"Failed to update sequence numbers: "+m)}for(let m of h){let y=m.targetId;if(!m.fromCache){let S=p.Fs.get(y),k=S.snapshotVersion,V=S.withLastLimboFreeSnapshotVersion(k);p.Fs=p.Fs.insert(y,V)}}}(r.localStore,s))}async function vb(n,e){let t=$(n);if(!t.currentUser.isEqual(e)){x(Vi,"User change. New user:",e.toKey());let r=await Cy(t.localStore,e);t.currentUser=e,function(s,o){s.Vu.forEach(c=>{c.forEach(u=>{u.reject(new L(D.CANCELLED,o))})}),s.Vu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Bn(t,r.Bs)}}function Ib(n,e){let t=$(n),r=t.Eu.get(e);if(r&&r.lu)return ie().add(r.key);{let i=ie(),s=t.Tu.get(e);if(!s)return i;for(let o of s){let c=t.Pu.get(o);i=i.unionWith(c.view.tu)}return i}}async function wb(n,e){let t=$(n),r=await ed(t.localStore,e.query,!0),i=e.view.uu(r);return t.isPrimaryClient&&Ed(t,e.targetId,i._u),i}async function Eb(n,e){let t=$(n);return ky(t.localStore,e).then(r=>Bn(t,r))}async function Tb(n,e,t,r){let i=$(n),s=await function(c,u){let h=$(c),p=$(h.mutationQueue);return h.persistence.runTransaction("Lookup mutation documents","readonly",m=>p.Xn(m,u).next(y=>y?h.localDocuments.getDocuments(m,y):R.resolve(null)))}(i.localStore,e);s!==null?(t==="pending"?await Oi(i.remoteStore):t==="acknowledged"||t==="rejected"?(mf(i,e,r||null),pf(i,e),function(c,u){$($(c).mutationQueue).rr(u)}(i.localStore,e)):B(6720,"Unknown batchState",{wu:t}),await Bn(i,s)):x(Vi,"Cannot apply mutation batch with id: "+e)}async function bb(n,e){let t=$(n);if(Gc(t),_f(t),e===!0&&t.fu!==!0){let r=t.sharedClientState.getAllActiveQueryTargets(),i=await Zg(t,r.toArray());t.fu=!0,await fd(t.remoteStore,!0);for(let s of i)$c(t.remoteStore,s)}else if(e===!1&&t.fu!==!1){let r=[],i=Promise.resolve();t.Tu.forEach((s,o)=>{t.sharedClientState.isLocalQueryTarget(o)?r.push(o):i=i.then(()=>(Pi(t,o),Ai(t.localStore,o,!0))),Si(t.remoteStore,o)}),await i,await Zg(t,r),function(o){let c=$(o);c.Eu.forEach((u,h)=>{Si(c.remoteStore,h)}),c.Au.jr(),c.Eu=new Map,c.du=new ve(U.comparator)}(t),t.fu=!1,await fd(t.remoteStore,!1)}}async function Zg(n,e,t){let r=$(n),i=[],s=[];for(let o of e){let c,u=r.Tu.get(o);if(u&&u.length!==0){c=await pc(r.localStore,lt(u[0]));for(let h of u){let p=r.Pu.get(h),m=await wb(r,p);m.snapshot&&s.push(m.snapshot)}}else{let h=await Ny(r.localStore,o);c=await pc(r.localStore,h),await ff(r,Hy(h),o,!1,c.resumeToken)}i.push(c)}return r.hu.J_(s),i}function Hy(n){return B_(n.path,n.collectionGroup,n.orderBy,n.filters,n.limit,"F",n.startAt,n.endAt)}function Ab(n){return function(t){return $($(t).persistence).Ps()}($(n).localStore)}async function Sb(n,e,t,r){let i=$(n);if(i.fu)return void x(Vi,"Ignoring unexpected query state notification.");let s=i.Tu.get(e);if(s&&s.length>0)switch(t){case"current":case"not-current":{let o=await ky(i.localStore,G_(s[0])),c=Qs.createSynthesizedRemoteEventForCurrentChange(e,t==="current",De.EMPTY_BYTE_STRING);await Bn(i,o,c);break}case"rejected":await Ai(i.localStore,e,!0),Pi(i,e,r);break;default:B(64155,t)}}async function Rb(n,e,t){let r=Gc(n);if(r.fu){for(let i of e){if(r.Tu.has(i)&&r.sharedClientState.isActiveQueryTarget(i)){x(Vi,"Adding an already active target "+i);continue}let s=await Ny(r.localStore,i),o=await pc(r.localStore,s);await ff(r,Hy(s),o.targetId,!1,o.resumeToken),$c(r.remoteStore,o)}for(let i of t)r.Tu.has(i)&&await Ai(r.localStore,i,!1).then(()=>{Si(r.remoteStore,i),Pi(r,i)}).catch(Un)}}function Gc(n){let e=$(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Wy.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Ib.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=mb.bind(null,e),e.hu.J_=cb.bind(null,e.eventManager),e.hu.pu=ub.bind(null,e.eventManager),e}function _f(n){let e=$(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=gb.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=_b.bind(null,e),e}var Ar=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Bc(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Py(this.persistence,new fc,e.initialUser,this.serializer)}Du(e){return new to(hc.Vi,this.serializer)}bu(e){return new _c}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Ar.provider={build:()=>new Ar};var Td=class extends Ar{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){G(this.persistence.referenceDelegate instanceof dc,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new cc(r,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?et.withCacheSize(this.cacheSizeBytes):et.DEFAULT;return new to(r=>dc.Vi(r,t),this.serializer)}},Sc=class extends Ar{constructor(e,t,r){super(),this.Mu=e,this.cacheSizeBytes=t,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Mu.initialize(this,e),await _f(this.Mu.syncEngine),await Oi(this.Mu.remoteStore),await this.persistence.ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return Py(this.persistence,new fc,e.initialUser,this.serializer)}Cu(e,t){let r=this.persistence.referenceDelegate.garbageCollector;return new cc(r,e.asyncQueue,t)}Fu(e,t){let r=new Jl(t,this.persistence);return new Ql(e.asyncQueue,r)}Du(e){let t=Ry(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?et.withCacheSize(this.cacheSizeBytes):et.DEFAULT;return new Jh(this.synchronizeTabs,t,e.clientId,r,e.asyncQueue,My(),xa(),this.serializer,this.sharedClientState,!!this.forceOwnership)}bu(e){return new _c}},bd=class extends Sc{constructor(e,t){super(e,t,!1),this.Mu=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Mu.syncEngine;this.sharedClientState instanceof xs&&(this.sharedClientState.syncEngine={Do:Tb.bind(null,t),vo:Sb.bind(null,t),Co:Rb.bind(null,t),Ps:Ab.bind(null,t),bo:Eb.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ji(async r=>{await bb(this.Mu.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}bu(e){let t=My();if(!xs.C(t))throw new L(D.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let r=Ry(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new xs(t,e.asyncQueue,r,e.clientId,e.initialUser)}},Sr=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Xg(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=vb.bind(null,this.syncEngine),await fd(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new gd}()}createDatastore(e){let t=Bc(e.databaseInfo.databaseId),r=function(s){return new od(s)}(e.databaseInfo);return function(s,o,c,u){return new ld(s,o,c,u)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,i,s,o,c){return new dd(r,i,s,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>Xg(this.syncEngine,t,0),function(){return yc.C()?new yc:new nd}())}createSyncEngine(e,t){return function(i,s,o,c,u,h,p){let m=new wd(i,s,o,c,u,h);return p&&(m.fu=!0),m}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let s=$(i);x(br,"RemoteStore shutting down."),s.Ia.add(5),await po(s),s.Ea.shutdown(),s.Aa.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Sr.provider={build:()=>new Sr};var Rc=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Te("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var Ad=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new L(D.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await async function(i,s){let o=$(i),c={documents:s.map(m=>Ys(o.serializer,m))},u=await o.Jo("BatchGetDocuments",o.serializer.databaseId,ue.emptyPath(),c,s.length),h=new Map;u.forEach(m=>{let y=xT(o.serializer,m);h.set(y.key.toString(),y)});let p=[];return s.forEach(m=>{let y=h.get(m.toString());G(!!y,55234,{key:m}),p.push(y)}),p}(this.datastore,e);return t.forEach(r=>this.recordVersion(r)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new xn(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,r)=>{let i=U.fromPath(r);this.mutations.push(new Ws(i,this.precondition(i)))}),await async function(r,i){let s=$(r),o={writes:i.map(c=>Xs(s.serializer,c))};await s.Wo("Commit",s.serializer.databaseId,ue.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw B(50498,{Wu:e.constructor.name});t=H.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new L(D.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(H.min())?Ee.exists(!1):Ee.updateTime(t):Ee.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(H.min()))throw new L(D.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Ee.updateTime(t)}return Ee.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};var Sd=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.Gu=r.maxAttempts,this.F_=new ro(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_(async()=>{let e=new Ad(this.datastore),t=this.Ju(e);t&&t.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(i=>{this.Hu(i)}))}).catch(r=>{this.Hu(r)})})}Ju(e){try{let t=this.updateFunction(e);return!co(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget(()=>(this.ju(),Promise.resolve()))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!ry(t)}return!1}};var Ln="FirestoreClient",Rd=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Re.UNAUTHENTICATED,this.clientId=Vs.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async o=>{x(Ln,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(x(Ln,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new ft;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=hf(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function Fl(n,e){n.asyncQueue.verifyOperationInProgress(),x(Ln,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await Cy(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>{Ht("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then(()=>{x("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{Ht("Terminating Firestore due to IndexedDb database deletion failed",i)})}),n._offlineComponents=e}async function e_(n,e){n.asyncQueue.verifyOperationInProgress();let t=await Pb(n);x(Ln,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>Qg(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>Qg(e.remoteStore,i)),n._onlineComponents=e}async function Pb(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){x(Ln,"Using user provided OfflineComponentProvider");try{await Fl(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===D.FAILED_PRECONDITION||i.code===D.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;Ht("Error using user provided cache. Falling back to memory cache: "+t),await Fl(n,new Ar)}}else x(Ln,"Using default OfflineComponentProvider"),await Fl(n,new Td(void 0));return n._offlineComponents}async function yf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(x(Ln,"Using user provided OnlineComponentProvider"),await e_(n,n._uninitializedComponentsProvider._online)):(x(Ln,"Using default OnlineComponentProvider"),await e_(n,new Sr))),n._onlineComponents}function Cb(n){return yf(n).then(e=>e.syncEngine)}function Db(n){return yf(n).then(e=>e.datastore)}async function Pd(n){let e=await yf(n),t=e.eventManager;return t.onListen=lb.bind(null,e.syncEngine),t.onUnlisten=db.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=hb.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=fb.bind(null,e.syncEngine),t}function Nb(n,e,t={}){let r=new ft;return n.asyncQueue.enqueueAndForget(async()=>function(s,o,c,u,h){let p=new Rc({next:y=>{p.Ou(),o.enqueueAndForget(()=>$y(s,m));let S=y.docs.has(c);!S&&y.fromCache?h.reject(new L(D.UNAVAILABLE,"Failed to get document because the client is offline.")):S&&y.fromCache&&u&&u.source==="server"?h.reject(new L(D.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(y)},error:y=>h.reject(y)}),m=new Tc(ho(c.path),p,{includeMetadataChanges:!0,ka:!0});return zy(s,m)}(await Pd(n),n.asyncQueue,e,t,r)),r.promise}function Qy(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var t_=new Map;var Jy="firestore.googleapis.com",n_=!0,Pc=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new L(D.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Jy,this.ssl=n_}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:n_;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Iy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<by)throw new L(D.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}FE("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Qy((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new L(D.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new L(D.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new L(D.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Ci=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Pc({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new L(D.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new L(D.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Pc(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new Ul;switch(r.type){case"firstParty":return new zl(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new L(D.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let r=t_.get(t);r&&(x("ComponentProvider","Removing Datastore"),t_.delete(t),r.terminate())}(this),Promise.resolve()}};function Yy(n,e,t,r={}){var i;n=tt(n,Ci);let s=qt(e),o=n._getSettings(),c=Object.assign(Object.assign({},o),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;s&&(rs(`https://${u}`),Bo("Firestore",!0)),o.host!==Jy&&o.host!==u&&Ht("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let h=Object.assign(Object.assign({},o),{host:u,ssl:s,emulatorOptions:r});if(!It(h,c)&&(n._setSettings(h),r.mockUserToken)){let p,m;if(typeof r.mockUserToken=="string")p=r.mockUserToken,m=Re.MOCK_USER;else{p=xp(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let y=r.mockUserToken.sub||r.mockUserToken.user_id;if(!y)throw new L(D.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");m=new Re(y)}n._authCredentials=new ql(new Va(p,m))}}var Mn=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ce=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new En(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(ao(t,n._jsonSchema))return new n(e,r||null,new U(ue.fromString(t.referencePath)))}};Ce._jsonSchemaVersion="firestore/documentReference/1.0",Ce._jsonSchema={type:Pe("string",Ce._jsonSchemaVersion),referencePath:Pe("string")};var En=class n extends Mn{constructor(e,t,r){super(e,t,ho(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ce(this.firestore,null,new U(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function St(n,e,...t){if(n=ye(n),h_("collection","path",e),n instanceof Ci){let r=ue.fromString(e,...t);return Ym(r),new En(n,null,r)}{if(!(n instanceof Ce||n instanceof En))throw new L(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ue.fromString(e,...t));return Ym(r),new En(n.firestore,null,r)}}function me(n,e,...t){if(n=ye(n),arguments.length===1&&(e=Vs.newId()),h_("doc","path",e),n instanceof Ci){let r=ue.fromString(e,...t);return Jm(r),new Ce(n,null,new U(r))}{if(!(n instanceof Ce||n instanceof En))throw new L(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ue.fromString(e,...t));return Jm(r),new Ce(n.firestore,n instanceof En?n.converter:null,new U(r))}}var r_="AsyncQueue",Cc=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new ro(this,"async_queue_retry"),this.oc=()=>{let r=xa();r&&x(r_,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;let t=xa();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=xa();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise(()=>{});let t=new ft;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Zu.push(e),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!qn(e))throw e;x(r_,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(e){let t=this._c.then(()=>(this.nc=!0,e().catch(r=>{throw this.tc=r,this.nc=!1,Te("INTERNAL UNHANDLED ERROR: ",i_(r)),r}).then(r=>(this.nc=!1,r))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=pd.createAndSchedule(this,e,t,r,s=>this.lc(s));return this.ec.push(i),i}ac(){this.tc&&B(47125,{hc:i_(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then(()=>{this.ec.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()})}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function i_(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function s_(n){return function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1}(n,["next","error","complete"])}var mt=class extends Ci{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Cc,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Cc(e),this._firestoreClient=void 0,await e}}};function Xy(n,e,t){t||(t=Ga);let r=Ko(n,"firestore");if(r.isInitialized(t)){let i=r.getImmediate({identifier:t}),s=r.getOptions(t);if(It(s,e))return i;throw new L(D.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new L(D.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<by)throw new L(D.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&qt(e.host)&&rs(e.host),r.initialize({options:e,instanceIdentifier:t})}function mo(n){if(n._terminated)throw new L(D.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||kb(n),n._firestoreClient}function kb(n){var e,t,r;let i=n._freezeSettings(),s=function(c,u,h,p){return new eh(c,u,h,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,Qy(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new Rd(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&function(c){let u=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(u),_online:u}}(n._componentsProvider))}var Tt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(De.fromBase64String(e))}catch(t){throw new L(D.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(De.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ao(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Tt._jsonSchemaVersion="firestore/bytes/1.0",Tt._jsonSchema={type:Pe("string",Tt._jsonSchemaVersion),bytes:Pe("string")};var Fn=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new L(D.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Oe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Di=class{constructor(e){this._methodName=e}};var Tn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new L(D.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new L(D.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ee(this._lat,e._lat)||ee(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(ao(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Tn._jsonSchemaVersion="firestore/geoPoint/1.0",Tn._jsonSchema={type:Pe("string",Tn._jsonSchemaVersion),latitude:Pe("number"),longitude:Pe("number")};var bn=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ao(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new L(D.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};bn._jsonSchemaVersion="firestore/vectorValue/1.0",bn._jsonSchema={type:Pe("string",bn._jsonSchemaVersion),vectorValues:Pe("object")};var Ob=/^__.*__$/,Cd=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new At(e,this.data,this.fieldMask,t,this.fieldTransforms):new On(e,this.data,t,this.fieldTransforms)}},Dc=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new At(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Zy(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw B(40011,{Ec:n})}}var Dd=class n{constructor(e,t,r,i,s,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return kc(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Zy(this.Ec)&&Ob.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},Nd=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Bc(e)}Dc(e,t,r,i=!1){return new Dd({Ec:e,methodName:t,bc:r,path:Oe.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Li(n){let e=n._freezeSettings(),t=Bc(n._databaseId);return new Nd(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Wc(n,e,t,r,i,s={}){let o=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);wf("Data must be an object, but it was:",o,r);let c=ev(r,o),u,h;if(s.merge)u=new ct(o.fieldMask),h=o.fieldTransforms;else if(s.mergeFields){let p=[];for(let m of s.mergeFields){let y=Od(e,m,t);if(!o.contains(y))throw new L(D.INVALID_ARGUMENT,`Field '${y}' is specified in your field mask but missing from your input data.`);nv(p,y)||p.push(y)}u=new ct(p),h=o.fieldTransforms.filter(m=>u.covers(m.field))}else u=null,h=o.fieldTransforms;return new Cd(new Ge(c),u,h)}var Nc=class n extends Di{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var kd=class n extends Di{_toFieldTransform(e){return new Ya(e.path,new Dn)}isEqual(e){return e instanceof n}};function vf(n,e,t,r){let i=n.Dc(1,e,t);wf("Data must be an object, but it was:",i,r);let s=[],o=Ge.empty();jn(r,(u,h)=>{let p=Ef(e,u,t);h=ye(h);let m=i.gc(p);if(h instanceof Nc)s.push(p);else{let y=go(h,m);y!=null&&(s.push(p),o.set(p,y))}});let c=new ct(s);return new Dc(o,c,i.fieldTransforms)}function If(n,e,t,r,i,s){let o=n.Dc(1,e,t),c=[Od(e,r,t)],u=[i];if(s.length%2!=0)throw new L(D.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let y=0;y<s.length;y+=2)c.push(Od(e,s[y])),u.push(s[y+1]);let h=[],p=Ge.empty();for(let y=c.length-1;y>=0;--y)if(!nv(h,c[y])){let S=c[y],k=u[y];k=ye(k);let V=o.gc(S);if(k instanceof Nc)h.push(S);else{let O=go(k,V);O!=null&&(h.push(S),p.set(S,O))}}let m=new ct(h);return new Dc(p,m,o.fieldTransforms)}function xb(n,e,t,r=!1){return go(t,n.Dc(r?4:3,e))}function go(n,e){if(tv(n=ye(n)))return wf("Unsupported field value:",e,n),ev(n,e);if(n instanceof Di)return function(r,i){if(!Zy(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return function(r,i){let s=[],o=0;for(let c of r){let u=go(c,i.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),o++}return{arrayValue:{values:s}}}(n,e)}return function(r,i){if((r=ye(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return ET(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=pe.fromDate(r);return{timestampValue:Ei(i.serializer,s)}}if(r instanceof pe){let s=new pe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Ei(i.serializer,s)}}if(r instanceof Tn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Tt)return{bytesValue:sy(i.serializer,r._byteString)};if(r instanceof Ce){let s=i.databaseId,o=r.firestore._databaseId;if(!o.isEqual(s))throw i.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:sf(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof bn)return function(o,c){return{mapValue:{fields:{[Zd]:{stringValue:ef},[_i]:{arrayValue:{values:o.toArray().map(h=>{if(typeof h!="number")throw c.wc("VectorValues must only contain numeric values.");return rf(c.serializer,h)})}}}}}}(r,i);throw i.wc(`Unsupported field value: ${Vc(r)}`)}(n,e)}function ev(n,e){let t={};return P_(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):jn(n,(r,i)=>{let s=go(i,e.Vc(r));s!=null&&(t[r]=s)}),{mapValue:{fields:t}}}function tv(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof pe||n instanceof Tn||n instanceof Tt||n instanceof Ce||n instanceof Di||n instanceof bn)}function wf(n,e,t){if(!tv(t)||!d_(t)){let r=Vc(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function Od(n,e,t){if((e=ye(e))instanceof Fn)return e._internalPath;if(typeof e=="string")return Ef(n,e);throw kc("Field path arguments must be of type string or ",n,!1,void 0,t)}var Vb=new RegExp("[~\\*/\\[\\]]");function Ef(n,e,t){if(e.search(Vb)>=0)throw kc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Fn(...e.split("."))._internalPath}catch{throw kc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function kc(n,e,t,r,i){let s=r&&!r.isEmpty(),o=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${r}`),o&&(u+=` in document ${i}`),u+=")"),new L(D.INVALID_ARGUMENT,c+n+u)}function nv(n,e){return n.some(t=>t.isEqual(e))}var Ni=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Ce(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new xd(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Kc("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},xd=class extends Ni{data(){return super.data()}};function Kc(n,e){return typeof e=="string"?Ef(n,e):e instanceof Fn?e._internalPath:e._delegate._internalPath}function Lb(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new L(D.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var io=class{},so=class extends io{};function Yt(n,e,...t){let r=[];e instanceof io&&r.push(e),r=r.concat(t),function(s){let o=s.filter(u=>u instanceof Vd).length,c=s.filter(u=>u instanceof Oc).length;if(o>1||o>0&&c>0)throw new L(D.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(let i of r)n=i._apply(n);return n}var Oc=class n extends so{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return iv(e._query,t),new Mn(e.firestore,e.converter,fh(e._query,t))}_parse(e){let t=Li(e.firestore);return function(s,o,c,u,h,p,m){let y;if(h.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new L(D.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){a_(m,p);let k=[];for(let V of m)k.push(o_(u,s,V));y={arrayValue:{values:k}}}else y=o_(u,s,m)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||a_(m,p),y=xb(c,o,m,p==="in"||p==="not-in");return oe.create(h,p,y)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function _o(n,e,t){let r=e,i=Kc("where",n);return Oc._create(i,r,t)}var Vd=class n extends io{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:le.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:(function(i,s){let o=i,c=s.getFlattenedFilters();for(let u of c)iv(o,u),o=fh(o,u)}(e._query,t),new Mn(e.firestore,e.converter,fh(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var Ld=class n extends so{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=function(i,s,o){if(i.startAt!==null)throw new L(D.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new L(D.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new vr(s,o)}(e._query,this._field,this._direction);return new Mn(e.firestore,e.converter,function(i,s){let o=i.explicitOrderBy.concat([s]);return new Cn(i.path,i.collectionGroup,o,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)}(e._query,t))}};function Pr(n,e="asc"){let t=e,r=Kc("orderBy",n);return Ld._create(r,t)}var Md=class n extends so{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){return new Mn(e.firestore,e.converter,Ja(e._query,this._limit,this._limitType))}};function rv(n){return UE("limit",n),Md._create("limit",n,"F")}function o_(n,e,t){if(typeof(t=ye(t))=="string"){if(t==="")throw new L(D.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!z_(e)&&t.indexOf("/")!==-1)throw new L(D.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(ue.fromString(t));if(!U.isDocumentKey(r))throw new L(D.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return $s(n,new U(r))}if(t instanceof Ce)return $s(n,t._key);throw new L(D.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Vc(t)}.`)}function a_(n,e){if(!Array.isArray(n)||n.length===0)throw new L(D.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function iv(n,e){let t=function(i,s){for(let o of i)for(let c of o.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null}(n.filters,function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new L(D.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new L(D.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var xc=class{convertValue(e,t="none"){switch(Sn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ie(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Jt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw B(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return jn(e,(i,s)=>{r[i]=this.convertValue(s,t)}),r}convertVectorValue(e){var t,r,i;let s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[_i].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(o=>Ie(o.doubleValue));return new bn(s)}convertGeoPoint(e){return new Tn(Ie(e.latitude),Ie(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Uc(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Bs(e));default:return null}}convertTimestamp(e){let t=Qt(e);return new pe(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=ue.fromString(e);G(my(r),9688,{name:e});let i=new gi(r.get(1),r.get(3)),s=new U(r.popFirst(5));return i.isEqual(t)||Te(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function Hc(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Fd=class extends xc{constructor(e){super(),this.firestore=e}convertBytes(e){return new Tt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ce(this.firestore,null,t)}};var In=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},An=class n extends Ni{constructor(e,t,r,i,s,o){super(e,t,r,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new oi(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Kc("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new L(D.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};An._jsonSchemaVersion="firestore/documentSnapshot/1.0",An._jsonSchema={type:Pe("string",An._jsonSchemaVersion),bundleSource:Pe("string","DocumentSnapshot"),bundleName:Pe("string"),bundle:Pe("string")};var oi=class extends An{data(e={}){return super.data(e)}},ai=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new In(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new oi(this._firestore,this._userDataWriter,r.key,r,new In(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new L(D.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(c=>{let u=new oi(i._firestore,i._userDataWriter,c.doc.key,c.doc,new In(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(c=>s||c.type!==3).map(c=>{let u=new oi(i._firestore,i._userDataWriter,c.doc.key,c.doc,new In(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,p=-1;return c.type!==0&&(h=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),p=o.indexOf(c.doc.key)),{type:Mb(c.type),doc:u,oldIndex:h,newIndex:p}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new L(D.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Vs.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach(s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function Mb(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return B(61501,{type:n})}}function sv(n){n=tt(n,Ce);let e=tt(n.firestore,mt);return Nb(mo(e),n._key).then(t=>cv(e,n,t))}ai._jsonSchemaVersion="firestore/querySnapshot/1.0",ai._jsonSchema={type:Pe("string",ai._jsonSchemaVersion),bundleSource:Pe("string","QuerySnapshot"),bundleName:Pe("string"),bundle:Pe("string")};var oo=class extends xc{constructor(e){super(),this.firestore=e}convertBytes(e){return new Tt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ce(this.firestore,null,t)}};function zn(n,e,t){n=tt(n,Ce);let r=tt(n.firestore,mt),i=Hc(n.converter,e,t);return vo(r,[Wc(Li(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,Ee.none())])}function yo(n,e,t,...r){n=tt(n,Ce);let i=tt(n.firestore,mt),s=Li(i),o;return o=typeof(e=ye(e))=="string"||e instanceof Fn?If(s,"updateDoc",n._key,e,t,r):vf(s,"updateDoc",n._key,e),vo(i,[o.toMutation(n._key,Ee.exists(!0))])}function ov(n){return vo(tt(n.firestore,mt),[new xn(n._key,Ee.none())])}function av(n,e){let t=tt(n.firestore,mt),r=me(n),i=Hc(n.converter,e);return vo(t,[Wc(Li(n.firestore),"addDoc",r._key,i,n.converter!==null,{}).toMutation(r._key,Ee.exists(!1))]).then(()=>r)}function Cr(n,...e){var t,r,i;n=ye(n);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||s_(e[o])||(s=e[o++]);let c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(s_(e[o])){let m=e[o];e[o]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[o+1]=(r=m.error)===null||r===void 0?void 0:r.bind(m),e[o+2]=(i=m.complete)===null||i===void 0?void 0:i.bind(m)}let u,h,p;if(n instanceof Ce)h=tt(n.firestore,mt),p=ho(n._key.path),u={next:m=>{e[o]&&e[o](cv(h,n,m))},error:e[o+1],complete:e[o+2]};else{let m=tt(n,Mn);h=tt(m.firestore,mt),p=m._query;let y=new oo(h);u={next:S=>{e[o]&&e[o](new ai(h,y,m,S))},error:e[o+1],complete:e[o+2]},Lb(n._query)}return function(y,S,k,V){let O=new Rc(V),Q=new Tc(S,O,k);return y.asyncQueue.enqueueAndForget(async()=>zy(await Pd(y),Q)),()=>{O.Ou(),y.asyncQueue.enqueueAndForget(async()=>$y(await Pd(y),Q))}}(mo(h),p,c,u)}function vo(n,e){return function(r,i){let s=new ft;return r.asyncQueue.enqueueAndForget(async()=>pb(await Cb(r),i,s)),s.promise}(mo(n),e)}function cv(n,e,t){let r=t.docs.get(e._key),i=new oo(n);return new An(n,i,e._key,r,new In(t.hasPendingWrites,t.fromCache),e.converter)}var Ud=class{constructor(e){let t;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=Fb(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function uv(n){return new Ud(n)}var qd=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Sr.provider,this._offlineComponentProvider={build:t=>new Sc(t,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}},jd=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Sr.provider,this._offlineComponentProvider={build:t=>new bd(t,e==null?void 0:e.cacheSizeBytes)}}};function Fb(n){return new qd(n==null?void 0:n.forceOwnership)}function lv(){return new jd}var Ub={maxAttempts:5};var Bd=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Li(e)}set(e,t,r){this._verifyNotCommitted();let i=wn(e,this._firestore),s=Hc(i.converter,t,r),o=Wc(this._dataReader,"WriteBatch.set",i._key,s,i.converter!==null,r);return this._mutations.push(o.toMutation(i._key,Ee.none())),this}update(e,t,r,...i){this._verifyNotCommitted();let s=wn(e,this._firestore),o;return o=typeof(t=ye(t))=="string"||t instanceof Fn?If(this._dataReader,"WriteBatch.update",s._key,t,r,i):vf(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(o.toMutation(s._key,Ee.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=wn(e,this._firestore);return this._mutations=this._mutations.concat(new xn(t._key,Ee.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new L(D.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function wn(n,e){if((n=ye(n)).firestore!==e)throw new L(D.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}var zd=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Li(e)}get(e){let t=wn(e,this._firestore),r=new Fd(this._firestore);return this._transaction.lookup([t._key]).then(i=>{if(!i||i.length!==1)return B(24041);let s=i[0];if(s.isFoundDocument())return new Ni(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new Ni(this._firestore,r,t._key,null,t.converter);throw B(18433,{doc:s})})}set(e,t,r){let i=wn(e,this._firestore),s=Hc(i.converter,t,r),o=Wc(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,o),this}update(e,t,r,...i){let s=wn(e,this._firestore),o;return o=typeof(t=ye(t))=="string"||t instanceof Fn?If(this._dataReader,"Transaction.update",s._key,t,r,i):vf(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,o),this}delete(e){let t=wn(e,this._firestore);return this._transaction.delete(t._key),this}};var $d=class extends zd{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=wn(e,this._firestore),r=new oo(this._firestore);return super.get(e).then(i=>new An(this._firestore,r,t._key,i._document,new In(!1,!1),t.converter))}};function hv(n,e,t){n=tt(n,mt);let r=Object.assign(Object.assign({},Ub),t);return function(s){if(s.maxAttempts<1)throw new L(D.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(s,o,c){let u=new ft;return s.asyncQueue.enqueueAndForget(async()=>{let h=await Db(s);new Sd(s.asyncQueue,h,c,o,u).zu()}),u.promise}(mo(n),i=>e(new $d(n,i)),r)}function Dr(){return new kd("serverTimestamp")}function Io(n){return mo(n=tt(n,mt)),new Bd(n,e=>vo(n,e))}(function(e,t=!0){(function(i){ki=i})(Fr),un(new dt("firestore",(r,{instanceIdentifier:i,options:s})=>{let o=r.getProvider("app").getImmediate(),c=new mt(new jl(r.getProvider("auth-internal")),new $l(o,r.getProvider("app-check-internal")),function(h,p){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new L(D.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new gi(h.options.projectId,p)}(o,i),o);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c},"PUBLIC").setMultipleInstances(!0)),wt(Wm,Km,e),wt(Wm,Km,"esm2017")})();function Vt(n){let e=n.trim();if(/[^\d\s+\-.()]/.test(e))return null;let t=e.replace(/\D/g,""),r=e.startsWith("+")||t.startsWith("00"),i=t.replace(/^00/,"");return r?i.length>=9&&i.length<=15&&(!i.startsWith("227")||i.length===11)?i:null:t.length===8?"227"+t:t.length===11&&t.startsWith("227")?t:null}function Xt(n){return/^227\d{8}$/.test(n)?"+227 "+n.slice(3).match(/../g).join(" "):"+"+n}var w=n=>document.getElementById(n),gt=document.documentElement.dataset.mode==="admin",qb="Connexion Internet trop faible. R\xE9essayez.";function q(n,e={},...t){let r=Object.assign(document.createElement(n),e);return r.append(...t.filter(i=>i!=null&&i!=="")),r}var Mi=n=>n.toLocaleString("fr-FR")+" FCFA";function wo(n){let e=Math.floor(n/60),t=n%60;return e?`${e} h${t?" "+String(t).padStart(2,"0"):""}`:`${t} min`}var Tf=()=>{let n=new Date(Date.now()+36e5).toISOString();return{date:n.slice(0,10),minute:Number(n.slice(11,13))*60+Number(n.slice(14,16))}},_t=()=>Tf().date,dv=n=>n?n.toDate().toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"",Zt=(n,e="")=>`https://wa.me/${n}${e?"?text="+encodeURIComponent(e):""}`;async function Ue(n,e){if(n.dataset.occupe)return;let t=n.querySelector(".erreur"),r=n.querySelectorAll("button");n.dataset.occupe="1",t.textContent="",r.forEach(s=>{s.disabled=!0});let i;try{await Promise.race([e(),new Promise((s,o)=>{i=setTimeout(()=>o(new Error("delai")),6e4)})])}catch(s){t.textContent=s.code==="pris"?"Ce cr\xE9neau vient d'\xEAtre pris. Choisissez une autre heure.":s.code==="permission-denied"?"Action refus\xE9e. Rechargez la page et r\xE9essayez.":s.message==="delai"||s.code==="unavailable"?qb:"Une erreur est survenue. R\xE9essayez."}finally{clearTimeout(i),delete n.dataset.occupe,r.forEach(s=>{s.disabled=!1})}}function Fi(n,e){if(n.dataset.sur){delete n.dataset.sur,e();return}let t=n.textContent;n.dataset.sur="1",n.textContent="Touchez encore pour valider",setTimeout(()=>{delete n.dataset.sur,n.textContent=t},4e3)}var en=n=>new Date(n+"T12:00:00Z").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),fv=n=>new Date(n+"T12:00:00Z").toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}),ht=n=>`${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,pv=(n,e)=>new Date(Date.parse(n+"T12:00:00Z")+e*864e5).toISOString().slice(0,10);var jb=["Tresses","Coiffure","Perruques","Poses","Henn\xE9","Maquillage","Soins"];async function mv(n,e,t){let r=Math.min(1,e/Math.max(n.naturalWidth,n.naturalHeight)),i=q("canvas",{width:Math.round(n.naturalWidth*r),height:Math.round(n.naturalHeight*r)}),s=i.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,i.width,i.height),s.drawImage(n,0,0,i.width,i.height);for(let o=.82;;o-=.1){let c=await new Promise(u=>i.toBlob(u,"image/jpeg",o));if(!c)throw new Error("photo");if(c.size<=t||o<.35)return Tt.fromUint8Array(new Uint8Array(await c.arrayBuffer()))}}var Qc=new Map;function Eo(n,e){let t=Qc.get(n);if(t!=null&&t.octets.isEqual(e))return t.url;t&&URL.revokeObjectURL(t.url);let r=URL.createObjectURL(new Blob([e.toUint8Array()],{type:"image/jpeg"}));return Qc.set(n,{octets:e,url:r}),r}function gv(n,e=()=>{}){let t=!1,r=null,i=[],s={},o=null,c=null,u="",h=null,p=null,m="accueil",y=[];try{y=JSON.parse(localStorage.getItem("favoris"))||[]}catch{}w("d-favori").onclick=()=>{y=y.includes(h)?y.filter(f=>f!==h):[...y,h];try{localStorage.setItem("favoris",JSON.stringify(y))}catch{}O(),V()};let S=!1;function k(f){return q("a",{className:"modele",href:"#modele/"+f.id},f.vignette?q("img",{src:Eo("v"+f.id,f.vignette),alt:""}):q("span",{className:"sans-photo"},"Photo \xE0 venir"),q("strong",{},f.nom),q("span",{className:"prix"},Mi(f.prix)),q("small",{},wo(f.duree)))}function V(){w("ajouter-modele").hidden=!t;let f=[...new Set((r||[]).map(T=>T.categorie))].sort((T,v)=>T.localeCompare(v,"fr")),_=(r||[]).filter(T=>y.includes(T.id));_.length&&f.unshift("\u2665 Favoris"),!f.includes(u)&&!(u==="\u2665 Favoris"&&m==="modeles")&&(u=""),w("filtres").hidden=f.length<2,w("filtres").replaceChildren(...["",...f].map(T=>{let v=q("button",{type:"button",onclick:()=>{u=T,V()}},T||"Tout");return v.setAttribute("aria-pressed",String(T===u)),v}));let I=u==="\u2665 Favoris"?_:(r||[]).filter(T=>!u||T.categorie===u);w("grille").replaceChildren(...I.map(k)),w("sans-modele").hidden=I.length>0,w("sans-modele").textContent=u==="\u2665 Favoris"?"Touchez \xAB Ajouter aux favoris \xBB sur un mod\xE8le pour le retrouver ici.":r===null?"Chargement\u2026":t?"Ajoutez votre premier mod\xE8le avec le bouton ci-dessus.":"Les mod\xE8les du salon arrivent bient\xF4t.";let E=(r||[]).filter(T=>T.populaire).slice(0,6);w("populaires").hidden=!E.length,w("grille-populaires").replaceChildren(...E.map(k))}async function O(){let f=(r||[]).find(E=>E.id===h);if(w("detail").hidden=!f,w("detail-absent").hidden=!!f,w("detail-absent").textContent=r===null?"Chargement\u2026":"Ce mod\xE8le n'existe plus.",!f)return;w("d-nom").textContent=f.nom,w("d-favori").textContent=y.includes(f.id)?"\u2665 Dans mes favoris":"\u2661 Ajouter aux favoris",w("d-prix").textContent=`${Mi(f.prix)} \xB7 environ ${wo(f.duree)}`,w("d-categorie").textContent=f.categorie,w("d-description").textContent=f.description,w("d-admin").hidden=!t,w("d-modifier").href="#edition/"+f.id,w("d-reserver").href="#reserver/"+f.id;let _=w("d-photo");if(_.hidden=!f.vignette,!f.vignette)return;let I=Qc.get("g"+f.id);if(_.src=I&&I.version===f.photoLe?I.url:Eo("v"+f.id,f.vignette),_.alt=f.nom,!(I&&I.version===f.photoLe))try{let E=await sv(me(n,"photos",f.id));if(!E.exists()||h!==f.id)return;_.src=Eo("g"+f.id,E.data().image),Qc.get("g"+f.id).version=f.photoLe}catch{}}let Q=()=>i.filter(f=>!f.fin||f.fin>=_t());function z(){let f=Q();w("annonces").hidden=!f.length,w("annonces").replaceChildren(...f.map(_=>q("article",{className:"carte annonce"},q("h2",{},_.titre),q("p",{},_.texte)))),w("liste-annonces").replaceChildren(...i.map(_=>{let I=q("article",{className:"carte"},q("strong",{},_.titre),q("p",{},_.texte),q("small",{},_.fin?_.fin<_t()?"Termin\xE9e":"Visible jusqu'au "+_.fin.split("-").reverse().join("/"):"Sans date de fin"),q("a",{className:"bouton contour",target:"_blank",rel:"noopener",href:Zt("",`*${_.titre}*
${_.texte}

Chafa's Golden Hand : ${new URL("../",location.href.split("#")[0])}`)},"Partager sur WhatsApp")),E=q("button",{type:"button",className:"lien danger"},"Supprimer");return E.onclick=()=>Fi(E,()=>Ue(I,()=>ov(me(n,"annonces",_.id)))),I.append(E,q("p",{className:"erreur"})),I}))}function j(){let f=s,_=!(f.adresse||f.horaires||f.telephone||f.whatsapp);w("contact-vide").hidden=!_,w("presentation").hidden=!f.presentation,w("presentation").textContent=f.presentation||"";let I=[];f.adresse&&I.push(q("dt",{},"Adresse"),q("dd",{},f.adresse)),f.horaires&&I.push(q("dt",{},"Horaires"),q("dd",{},f.horaires)),f.telephone&&I.push(q("dt",{},"T\xE9l\xE9phone"),q("dd",{},Xt(f.telephone))),f.whatsapp&&I.push(q("dt",{},"WhatsApp"),q("dd",{},Xt(f.whatsapp))),w("coordonnees").hidden=_,w("coordonnees").replaceChildren(...I);let E=(v,be,Qe)=>q("a",{className:"bouton"+(Qe?"":" contour"),href:be,target:"_blank",rel:"noopener"},v),T=[];f.whatsapp&&T.push(E("\xC9crire sur WhatsApp",Zt(f.whatsapp,"Bonjour, je vous \xE9cris depuis l'application du salon."),!0)),f.telephone&&T.push(E("Appeler le salon","tel:+"+f.telephone)),(f.carte||f.adresse)&&T.push(E("Ouvrir dans Google Maps",f.carte||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(f.adresse))),w("contact-actions").replaceChildren(...T),w("t-whatsapp").hidden=!f.whatsapp,f.whatsapp&&(w("t-whatsapp").href=Zt(f.whatsapp))}function X(){let f=Date.now()-6048e5;w("n-clientes").textContent=o?o.length:"\u2026",w("n-nouvelles").textContent=o?o.filter(T=>T.inscriteLe&&T.inscriteLe.toMillis()>f).length:"\u2026",w("n-modeles").textContent=r?r.length:"\u2026";let _=w("chercher").value.trim().toLocaleLowerCase("fr"),I=_.replace(/\D/g,""),E=(o||[]).filter(T=>!_||`${T.prenom} ${T.nom}`.toLocaleLowerCase("fr").includes(_)||I&&T.telephone.includes(I));w("liste-clientes").replaceChildren(...E.map(T=>q("article",{className:"carte"},q("strong",{},`${T.prenom} ${T.nom}`),q("p",{},Xt(T.telephone)),q("small",{},"Inscrite le "+dv(T.inscriteLe)),q("a",{className:"bouton contour",href:Zt(T.telephone,`Bonjour ${T.prenom}, ici Chafa's Golden Hand.`),target:"_blank",rel:"noopener"},"\xC9crire sur WhatsApp")))),w("sans-cliente").hidden=E.length>0,w("sans-cliente").textContent=o===null?"Chargement\u2026":_?"Aucune cliente trouv\xE9e.":"Aucune cliente inscrite pour le moment."}function re(){let f=h==="nouveau"?null:(r||[]).find(_=>_.id===h);p=null,w("f-modele").reset(),w("titre-edition").textContent=f?"Modifier le mod\xE8le":"Ajouter un mod\xE8le",w("m-nom").value=(f==null?void 0:f.nom)||"",w("m-categorie").value=(f==null?void 0:f.categorie)||"",w("m-prix").value=(f==null?void 0:f.prix)??"",w("m-heures").value=f?Math.floor(f.duree/60):"",w("m-minutes").value=f?f.duree%60:"",w("m-description").value=(f==null?void 0:f.description)||"",w("m-populaire").checked=!!(f!=null&&f.populaire),w("m-apercu").hidden=!(f!=null&&f.vignette),f!=null&&f.vignette&&(w("m-apercu").src=Eo("v"+f.id,f.vignette)),w("supprimer-modele").hidden=!f,w("f-modele").querySelector(".erreur").textContent=""}w("categories").replaceChildren(...jb.map(f=>q("option",{value:f}))),w("m-photo").onchange=async()=>{let f=w("m-photo").files[0];if(!f)return;let _=w("f-modele").querySelector(".erreur");_.textContent="";let I=new Image;I.src=URL.createObjectURL(f);try{await I.decode(),p={grande:await mv(I,1200,22e4),vignette:await mv(I,420,3e4)},w("m-apercu").src=Eo("apercu",p.grande),w("m-apercu").hidden=!1}catch{p=null,_.textContent="Cette photo ne peut pas \xEAtre lue. Choisissez-en une autre."}finally{URL.revokeObjectURL(I.src)}},w("f-modele").onsubmit=f=>{f.preventDefault();let _=w("f-modele"),I=_.querySelector(".erreur"),E=w("m-nom").value.trim(),T=w("m-categorie").value.trim(),v=Number(w("m-prix").value.replace(/[\s\u00a0\u202f.]/g,"")),be=Number(w("m-heures").value||0)*60+Number(w("m-minutes").value||0);if(!E||!T){I.textContent="Indiquez le nom et la cat\xE9gorie.";return}if(!w("m-prix").value.trim()||!Number.isInteger(v)||v<0||v>1e7){I.textContent="Indiquez le prix en FCFA, en chiffres.";return}if(!Number.isInteger(be)||be<5||be>1440){I.textContent="Indiquez la dur\xE9e, entre 5 minutes et 24 heures.";return}let Qe=h==="nouveau"?null:h,tn=p;Ue(_,async()=>{let nt=Qe?me(n,"modeles",Qe):me(St(n,"modeles")),P=Io(n),N={nom:E,categorie:T,prix:v,duree:be,description:w("m-description").value.trim(),populaire:w("m-populaire").checked};Qe||(N.ajouteLe=Dr()),tn&&(N.vignette=tn.vignette,N.photoLe=Date.now(),P.set(me(n,"photos",nt.id),{image:tn.grande})),P.set(nt,N,{merge:!0}),await P.commit(),m==="edition"&&location.replace("#modele/"+nt.id)})},w("supprimer-modele").onclick=f=>Fi(f.currentTarget,()=>Ue(w("f-modele"),async()=>{let _=Io(n);_.delete(me(n,"modeles",h)),_.delete(me(n,"photos",h)),await _.commit(),location.replace("#modeles")})),w("f-annonce").onsubmit=f=>{f.preventDefault();let _=w("f-annonce"),I=w("a-titre").value.trim(),E=w("a-texte").value.trim();if(!I||!E){_.querySelector(".erreur").textContent="Indiquez le titre et le message.";return}Ue(_,async()=>{await av(St(n,"annonces"),{titre:I,texte:E,fin:w("a-fin").value||"",creeLe:Dr()}),_.reset()})},w("f-infos").onsubmit=f=>{f.preventDefault();let _=w("f-infos"),I=_.querySelector(".erreur"),E=w("i-telephone").value.trim(),T=w("i-whatsapp").value.trim(),v=w("i-carte").value.trim();if(E&&!Vt(E)||T&&!Vt(T)){I.textContent="V\xE9rifiez les num\xE9ros : 8 chiffres, ou l'indicatif avec +.";return}if(v&&!/^https:\/\/(www\.google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)/.test(v)){I.textContent="Collez le lien \xAB Partager \xBB de Google Maps.";return}w("infos-ok").hidden=!0,Ue(_,async()=>{await zn(me(n,"salon","infos"),{presentation:w("i-presentation").value.trim(),adresse:w("i-adresse").value.trim(),horaires:w("i-horaires").value.trim(),telephone:E?Vt(E):"",whatsapp:T?Vt(T):"",carte:v}),w("infos-ok").hidden=!1})};function Z(){for(let f of["presentation","adresse","horaires","carte"])w("i-"+f).value=s[f]||"";for(let f of["telephone","whatsapp"])w("i-"+f).value=s[f]?Xt(s[f]):""}w("f-infos").oninput=()=>{S=!0,w("infos-ok").hidden=!0},w("chercher").oninput=X;let b=(f,_)=>Cr(f,{includeMetadataChanges:!0},_,()=>{});return b(Yt(St(n,"modeles"),Pr("ajouteLe","desc")),f=>{if(f.empty&&f.metadata.fromCache&&r===null)return;let _=r===null;r=f.docs.map(I=>({id:I.id,...I.data()})),V(),O(),X(),_&&m==="edition"&&re(),e()}),b(Yt(St(n,"annonces"),Pr("creeLe","desc")),f=>{i=f.docs.map(_=>({id:_.id,..._.data()})),z()}),b(me(n,"salon","infos"),f=>{s=f.data()||{},e(),j(),m==="infos"&&!S&&Z()}),V(),j(),X(),{get modeles(){return r},get infos(){return s},ouvrir(f,_){m=f,h=_||null,f==="modeles"&&_==="favoris"&&(u="\u2665 Favoris"),f==="modeles"&&V(),f==="modele"&&O(),f==="edition"&&re(),f==="infos"&&(S=!1,w("infos-ok").hidden=!0,Z())},changerAcces(f){t!==f&&(t=f,c==null||c(),c=null,o=null,t&&(c=b(Yt(St(n,"clientes"),Pr("inscriteLe","desc")),_=>{_.empty&&_.metadata.fromCache||(o=_.docs.map(I=>I.data({serverTimestamps:"estimate"})),X())})),V(),O(),X())}}}var $n=30,Jc=["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"],Bb={attente:"En attente",confirme:"Confirm\xE9",annule:"Annul\xE9",termine:"Termin\xE9"},Lt=n=>Number(n.slice(0,2))*60+Number(n.slice(3,5)),yv=n=>new Date(n+"T12:00:00Z").getUTCDay(),_v=(n,e)=>pe.fromDate(new Date(`${n}T${ht(e)}:00+01:00`));function zb(n,e,t,r,i){var h;let s=(h=n==null?void 0:n.jours)==null?void 0:h[yv(e)];if(!s)return[];let o=Math.ceil(t/$n),c=(n.blocages||[]).filter(p=>p.date===e),u=[];for(let p=s.de;p+t<=s.a;p+=$n)if(!(p<i)&&!c.some(m=>p<m.a&&p+o*$n>m.de))for(let m=0;m<n.places;m++){let y=!0;for(let S=0;S<o&&y;S++)y=!r.has(`${e}_${p+S*$n}_${m}`);if(y){u.push(p);break}}return u}function vv(n,e){let t=null,r=null,i=!1,s=null,o=null,c=[],u=[],h="",p=null,m=(P,N)=>Cr(P,{includeMetadataChanges:!0},N,()=>{});function y({id:P,date:N,minute:F,dureeMin:ne,anciens:K=[]},Y){let te=Math.ceil(ne/$n),W=P?me(n,"rendezvous",P):me(St(n,"rendezvous"));return hv(n,async Le=>{for(let yt=0;yt<t.places;yt++){let nn=Array.from({length:te},(ge,rn)=>`${N}_${F+rn*$n}_${yt}`),Rt=await Promise.all(nn.map(ge=>Le.get(me(n,"creneaux",ge))));if(!Rt.every(ge=>!ge.exists()||ge.data().rdv===W.id))continue;K.filter(ge=>!nn.includes(ge)).forEach(ge=>Le.delete(me(n,"creneaux",ge))),Rt.filter(ge=>!ge.exists()).forEach(ge=>Le.set(ge.ref,{date:N,rdv:W.id}));let de={...Y,date:N,minute:F,debut:_v(N,F),creneaux:nn};return P?Le.update(W,de):Le.set(W,{...de,creeLe:Dr()}),W.id}throw Object.assign(new Error("pris"),{code:"pris"})})}function S(P,N){let F=Io(n);return F.update(me(n,"rendezvous",P.id),N),P.creneaux.forEach(ne=>F.delete(me(n,"creneaux",ne))),F.commit()}function k(P){let N=q("div",{className:"filtres"}),F=q("div",{className:"heures"});P.append(q("p",{className:"etiquette"},"Jour"),N,q("p",{className:"etiquette"},"Heure"),F);let ne={dureeMin:0,ignorer:null},K=null,Y=null,te=null,W=null,Le=null,yt=()=>{let de=Tf();return K===de.date?de.minute+(gt?0:60):0};function nn(){Le!==K&&(W==null||W(),Le=K,te=null,W=K&&m(Yt(St(n,"creneaux"),_o("date","==",K)),de=>{de.empty&&de.metadata.fromCache&&te===null||(te=new Set(de.docs.filter(ge=>ge.data().rdv!==ne.ignorer).map(ge=>ge.id)),Rt())}))}function Rt(){var rn;let de=[];for(let Je=0;Je<60&&de.length<30;Je++){let rt=pv(_t(),Je),Kn=(rn=t==null?void 0:t.jours)==null?void 0:rn[yv(rt)];Kn&&!(t.blocages||[]).some(Nr=>Nr.date===rt&&Nr.de<=Kn.de&&Nr.a>=Kn.a)&&de.push(rt)}if(de.includes(K)||(K=de[0]||null,Y=null),N.replaceChildren(...de.map(Je=>{let rt=q("button",{type:"button",onclick:()=>{K=Je,Y=null,nn(),Rt()}},fv(Je));return rt.setAttribute("aria-pressed",String(Je===K)),rt})),!K||!ne.dureeMin||te===null){F.replaceChildren(q("p",{className:"petit"},K?ne.dureeMin?"Chargement\u2026":"Choisissez d'abord une prestation.":"Aucun jour ouvert."));return}let ge=zb(t,K,ne.dureeMin,te,yt());ge.includes(Y)||(Y=null),F.replaceChildren(...ge.length?ge.map(Je=>{let rt=q("button",{type:"button",onclick:()=>{Y=Je,Rt()}},ht(Je));return rt.setAttribute("aria-pressed",String(Je===Y)),rt}):[q("p",{className:"petit"},"Complet ce jour-l\xE0. Choisissez un autre jour.")])}return{regler(de){de.ignorer!==void 0&&de.ignorer!==ne.ignorer&&(Le=null),ne={...ne,...de},de.date&&(K=de.date,Y=de.minute??null),Rt(),nn(),Rt()},arreter(){W==null||W(),W=null,Le=null},get choix(){return K&&Y!==null?{date:K,minute:Y}:null}}}let V=k(w("r-choix")),O=k(w("n-choix")),Q=k(w("d-choix")),z=(P,N)=>{P.replaceChildren(q("option",{value:""},"Choisir une prestation"),...(e.modeles||[]).map(F=>q("option",{value:F.id},`${F.nom} \u2014 ${Mi(F.prix)}`))),P.value=(e.modeles||[]).some(F=>F.id===N)?N:""},j=P=>(e.modeles||[]).find(N=>N.id===P),X=P=>P?`${Mi(P.prix)} \xB7 environ ${wo(P.duree)}`:"";function re(){let P=t&&t.jours&&Object.keys(t.jours).length&&(e.modeles||[]).length;if(w("r-ferme").hidden=!!P,w("r-ferme").textContent=t===null||e.modeles===null?"Chargement\u2026":"La r\xE9servation en ligne n'est pas encore ouverte. Contactez le salon.",w("f-reserver").hidden=!P,w("r-connexion").hidden=!!(r!=null&&r.fiche),w("r-envoyer").hidden=!(r!=null&&r.fiche),!P)return;z(w("r-modele"),w("r-modele").value||p);let N=j(w("r-modele").value);w("r-resume").textContent=X(N),V.regler({dureeMin:(N==null?void 0:N.duree)||0})}w("r-modele").onchange=re,w("f-reserver").onsubmit=P=>{P.preventDefault();let N=w("f-reserver"),F=j(w("r-modele").value),ne=V.choix;if(r!=null&&r.fiche){if(!F||!ne){N.querySelector(".erreur").textContent="Choisissez la prestation, le jour et l'heure.";return}Ue(N,async()=>{await y({...ne,dureeMin:F.duree},{uid:r.uid,cliente:`${r.fiche.prenom} ${r.fiche.nom}`,telephone:r.fiche.telephone,modeleId:F.id,modele:F.nom,prix:F.prix,duree:F.duree,note:w("r-note").value.trim(),statut:"attente"}),N.reset(),w("envoyee").hidden=!1,location.hash="#agenda"})}};let Z=P=>[q("span",{className:"statut "+P.statut},Bb[P.statut]),q("strong",{},`${en(P.date)} \xE0 ${ht(P.minute)}`)];function b(){w("m-connexion").hidden=!!r,w("m-vide").hidden=!r||s!==null&&s.length>0,w("m-vide").textContent=s===null?"Chargement\u2026":"Vous n'avez pas encore de rendez-vous.";let P=pe.now().toMillis(),N=te=>["attente","confirme"].includes(te.statut)&&te.debut.toMillis()>P,F=s||[],ne=F.filter(N).sort((te,W)=>te.debut.toMillis()-W.debut.toMillis()),K=F.filter(te=>!N(te)).sort((te,W)=>W.debut.toMillis()-te.debut.toMillis()),Y=te=>{let W=q("article",{className:"carte rdv"},...Z(te),q("p",{},te.modele),q("small",{},X(te)));if(N(te)){e.infos.whatsapp&&W.append(q("a",{className:"bouton contour",target:"_blank",rel:"noopener",href:Zt(e.infos.whatsapp,`Bonjour, j'ai demand\xE9 un rendez-vous pour ${te.modele} le ${en(te.date)} \xE0 ${ht(te.minute)}. ${te.cliente}`)},"\xC9crire au salon"));let Le=q("button",{type:"button",className:"lien danger"},"Annuler ce rendez-vous");Le.onclick=()=>Fi(Le,()=>Ue(W,()=>S(te,{statut:"annule",annulePar:"cliente"}))),W.append(Le,q("p",{className:"erreur"}))}else j(te.modeleId)&&W.append(q("a",{className:"bouton contour",href:"#reserver/"+te.modeleId},"R\xE9server \xE0 nouveau"));return W};w("m-avenir").replaceChildren(...ne.map(Y)),w("m-historique").hidden=!K.length,w("m-passes").replaceChildren(...K.map(Y))}function f(P){let N=q("article",{className:"carte rdv"},...Z(P),q("p",{},`${P.cliente} \u2014 ${P.modele}`),q("small",{},`${X(P)}${P.telephone?" \xB7 "+Xt(P.telephone):""}`));P.note&&N.append(q("p",{className:"note"},P.note)),P.statut==="annule"&&P.annulePar==="cliente"&&N.append(q("p",{className:"petit"},"Annul\xE9 par la cliente"));let F=(K,Y,te)=>{let W=q("button",{type:"button",className:Y},K);W.onclick=()=>te(W),N.append(W)},ne=me(n,"rendezvous",P.id);if(P.statut==="attente"&&F("Confirmer","bouton",()=>Ue(N,()=>yo(ne,{statut:"confirme"}))),P.statut==="confirme"&&P.date<=_t()&&F("Marquer termin\xE9","bouton",()=>Ue(N,()=>yo(ne,{statut:"termine"}))),P.telephone&&P.statut!=="termine"){let K={attente:`Bonjour ${P.cliente}, nous avons bien re\xE7u votre demande pour ${P.modele} le ${en(P.date)} \xE0 ${ht(P.minute)}.`,confirme:`Bonjour ${P.cliente}, votre rendez-vous est confirm\xE9 : ${P.modele}, le ${en(P.date)} \xE0 ${ht(P.minute)}. \xC0 bient\xF4t ! Chafa's Golden Hand`,annule:`Bonjour ${P.cliente}, votre rendez-vous du ${en(P.date)} \xE0 ${ht(P.minute)} est annul\xE9. \xC9crivez-nous pour choisir une autre date. Chafa's Golden Hand`}[P.statut];N.append(q("a",{className:"bouton contour",target:"_blank",rel:"noopener",href:Zt(P.telephone,K)},"Pr\xE9venir sur WhatsApp"))}return["attente","confirme"].includes(P.statut)&&(N.append(q("a",{className:"lien",href:"#deplacer/"+P.id},"D\xE9placer")),F(P.statut==="attente"?"Refuser":"Annuler","lien danger",K=>Fi(K,()=>Ue(N,()=>S(P,{statut:"annule",annulePar:"salon"}))))),N.append(q("p",{className:"erreur"})),N}function _(){let P=o||[],N=P.filter(W=>W.statut==="attente"),F=P.filter(W=>W.statut==="confirme"),ne=P.filter(W=>W.date===_t()&&["confirme","termine"].includes(W.statut));w("n-jour").textContent=o?ne.length:"\u2026",w("n-attente").textContent=o?N.length:"\u2026",w("n-confirmes").textContent=o?F.length:"\u2026",gt&&(document.title=(N.length?`(${N.length}) `:"")+"Espace salon"),w("s-vide").hidden=o!==null&&P.some(W=>W.statut!=="annule"),w("s-vide").textContent=o===null?"Chargement\u2026":"Aucun rendez-vous pr\xE9vu.",w("s-attente").replaceChildren(...N.length?[q("h2",{},"\xC0 confirmer"),...N.map(f)]:[]);let K=[],Y="";for(let W of P.filter(Le=>["confirme","termine"].includes(Le.statut)))W.date!==Y&&(Y=W.date,K.push(q("h2",{},W.date===_t()?"Aujourd'hui":en(W.date)))),K.push(f(W));w("s-agenda").replaceChildren(...K);let te=[...P.filter(W=>W.statut==="annule"),...c];w("s-historique").hidden=!te.length,w("s-passes").replaceChildren(...te.map(f))}function I(){let P=!!(t!=null&&t.jours&&Object.keys(t.jours).length);if(w("n-ferme").hidden=P,w("f-nouveau").hidden=!P,!P)return;z(w("n-modele"),w("n-modele").value);let N=j(w("n-modele").value);w("n-resume").textContent=X(N),O.regler({dureeMin:(N==null?void 0:N.duree)||0})}w("n-modele").onchange=I,w("f-nouveau").onsubmit=P=>{P.preventDefault();let N=w("f-nouveau"),F=N.querySelector(".erreur"),ne=j(w("n-modele").value),K=O.choix,Y=w("n-nom").value.trim(),te=w("n-tel").value.trim();if(!Y){F.textContent="Indiquez le nom de la cliente.";return}if(te&&!Vt(te)){F.textContent="V\xE9rifiez le num\xE9ro : 8 chiffres, ou l'indicatif avec +.";return}if(!ne||!K){F.textContent="Choisissez la prestation, le jour et l'heure.";return}Ue(N,async()=>{await y({...K,dureeMin:ne.duree},{uid:"",cliente:Y,telephone:te?Vt(te):"",modeleId:ne.id,modele:ne.nom,prix:ne.prix,duree:ne.duree,note:"",statut:"confirme"}),N.reset(),location.hash="#planning"})};function E(P){let N=(o||[]).concat(c).find(F=>F.id===p);if(w("f-deplacer").hidden=!N,!N){w("d-quoi").textContent=o===null?"Chargement\u2026":"Ce rendez-vous n'existe plus.";return}w("d-quoi").textContent=`${N.cliente} \u2014 ${N.modele}. Actuellement ${en(N.date)} \xE0 ${ht(N.minute)}.`,Q.regler({dureeMin:N.duree,ignorer:N.id,...P?{date:N.date}:{}})}w("f-deplacer").onsubmit=P=>{P.preventDefault();let N=w("f-deplacer"),F=(o||[]).concat(c).find(K=>K.id===p),ne=Q.choix;if(!F||!ne){N.querySelector(".erreur").textContent="Choisissez la nouvelle heure.";return}Ue(N,async()=>{await y({id:F.id,...ne,dureeMin:F.duree,anciens:F.creneaux},{statut:"confirme"}),location.hash="#planning"})},w("h-jours").replaceChildren(...[1,2,3,4,5,6,0].map(P=>q("div",{className:"jour"},q("label",{className:"case"},q("input",{type:"checkbox",id:"h-"+P}),Jc[P]),q("input",{type:"time",id:`h-${P}-de`,step:1800,ariaLabel:Jc[P]+", ouverture"}),q("input",{type:"time",id:`h-${P}-a`,step:1800,ariaLabel:Jc[P]+", fermeture"}))));function T(){var P;for(let N=0;N<7;N++){let F=(P=t==null?void 0:t.jours)==null?void 0:P[N];w("h-"+N).checked=!!F,w(`h-${N}-de`).value=ht(F?F.de:540),w(`h-${N}-a`).value=ht(F?F.a:1140)}w("h-places").value=(t==null?void 0:t.places)||1,w("horaires-ok").hidden=!0}function v(){let P=((t==null?void 0:t.blocages)||[]).filter(N=>N.date>=_t()).sort((N,F)=>N.date.localeCompare(F.date)||N.de-F.de);w("b-liste").replaceChildren(...P.map(N=>{let F=q("article",{className:"carte"},q("strong",{},en(N.date)),q("p",{},N.de===0&&N.a===1440?"Toute la journ\xE9e":`De ${ht(N.de)} \xE0 ${ht(N.a)}`)),ne=q("button",{type:"button",className:"lien danger"},"D\xE9bloquer");return ne.onclick=()=>Ue(F,()=>zn(me(n,"salon","agenda"),{blocages:t.blocages.filter(K=>K!==N)},{merge:!0})),F.append(ne,q("p",{className:"erreur"})),F}))}w("f-horaires").oninput=()=>{w("horaires-ok").hidden=!0},w("f-horaires").onsubmit=P=>{P.preventDefault();let N=w("f-horaires"),F=N.querySelector(".erreur"),ne={};for(let Y=0;Y<7;Y++){if(!w("h-"+Y).checked)continue;let te=w(`h-${Y}-de`).value,W=w(`h-${Y}-a`).value;if(!te||!W||Lt(te)%$n||Lt(W)%$n||Lt(W)<=Lt(te)){F.textContent=`${Jc[Y]} : choisissez des heures rondes ou des demi-heures, avec la fermeture apr\xE8s l'ouverture.`;return}ne[Y]={de:Lt(te),a:Lt(W)}}let K=Number(w("h-places").value);if(!Number.isInteger(K)||K<1||K>10){F.textContent="Indiquez entre 1 et 10 clientes en m\xEAme temps.";return}Ue(N,async()=>{await zn(me(n,"salon","agenda"),{jours:ne,places:K,blocages:(t==null?void 0:t.blocages)||[]}),w("horaires-ok").hidden=!1})},w("f-bloquer").onsubmit=P=>{P.preventDefault();let N=w("f-bloquer"),F=N.querySelector(".erreur"),ne=w("b-date").value,K=w("b-de").value,Y=w("b-a").value;if(!ne||ne<_t()){F.textContent="Choisissez une date \xE0 venir.";return}if(!K!=!Y||K&&Lt(Y)<=Lt(K)){F.textContent="Indiquez le d\xE9but et la fin, ou laissez les deux vides.";return}Ue(N,async()=>{let te={date:ne,de:K?Lt(K):0,a:Y?Lt(Y):1440};await zn(me(n,"salon","agenda"),{blocages:[...((t==null?void 0:t.blocages)||[]).filter(W=>W.date>=_t()),te]},{merge:!0}),N.reset()})};function be(){var N;let P={"g-horaires":!!(t!=null&&t.jours&&Object.keys(t.jours).length),"g-infos":!!(e.infos.adresse&&e.infos.whatsapp),"g-modele":!!((N=e.modeles)!=null&&N.length)};for(let[F,ne]of Object.entries(P))w(F).className=ne?"fait":"";w("guide").hidden=!i||t===null||e.modeles===null||Object.values(P).every(Boolean)}w("partager").href=Zt("",`Bonjour ! D\xE9couvrez nos mod\xE8les et prenez rendez-vous en ligne : ${new URL("../",location.href.split("#")[0])}
Chafa's Golden Hand`);let Qe=P=>({id:P.id,...P.data({serverTimestamps:"estimate"})}),tn=!1;m(me(n,"salon","agenda"),P=>{!P.exists()&&P.metadata.fromCache||(t=P.data()||{},h==="horaires"&&!tn&&T(),tn=!0,v(),be(),h==="reserver"&&re(),h==="nouveau"&&I(),h==="deplacer"&&E())});function nt(){if(u.forEach(P=>P()),u=[],s=null,o=null,c=[],i){let P=_v(_t(),0),N=St(n,"rendezvous");u.push(m(Yt(N,_o("debut",">=",P),Pr("debut")),F=>{F.empty&&F.metadata.fromCache||(o=F.docs.map(Qe),_(),h==="deplacer"&&!w("f-deplacer").dataset.occupe&&E())})),u.push(m(Yt(N,_o("debut","<",P),Pr("debut","desc"),rv(100)),F=>{c=F.docs.map(Qe),_()}))}else r&&!gt&&u.push(m(Yt(St(n,"rendezvous"),_o("uid","==",r.uid)),P=>{P.empty&&P.metadata.fromCache||(s=P.docs.map(Qe),b())}));b(),_()}return nt(),{ouvrir(P,N){h=P,p=N||null,V.arreter(),O.arreter(),Q.arreter(),P!=="agenda"&&(w("envoyee").hidden=!0),P==="reserver"&&(w("r-modele").value=p||"",re()),P==="nouveau"&&I(),P==="deplacer"&&E(!0),P==="horaires"&&(T(),v())},changerCompte(P,N){let F=(r==null?void 0:r.uid)!==P;r=P?{uid:P,fiche:N||null}:null,F&&nt(),h==="reserver"&&re()},changerAcces(P){i!==P&&(i=P,nt(),be())},salonChange(){be(),b(),h==="reserver"&&re(),h==="nouveau"&&I()}}}var wv="chafas-golden-hand.firebaseapp.com",Ev=tm({apiKey:"AIzaSyDrQWC1540YchFBAwod-Vx_gZwe3v9KGY8",authDomain:wv,projectId:"chafas-golden-hand",messagingSenderId:"812206771176",appId:"1:812206771176:web:3962efee6665dd7906325d"}),Wn=gl(Ev,{persistence:[Al,bl]}),Ui=Xy(Ev,{localCache:uv({tabManager:lv()})});location.hostname==="localhost"&&(_l(Wn,"http://localhost:9099",{disableWarnings:!0}),Yy(Ui,"localhost",8080));var $b="Connexion Internet trop faible. R\xE9essayez.",Gn=null,Af=gv(Ui,()=>Gn==null?void 0:Gn.salonChange());Gn=vv(Ui,Af);var Iv=gt?{gestion:"gestion",planning:"planning",nouveau:"planning",deplacer:"planning",modeles:"modeles",modele:"modeles",edition:"modeles",clientes:"clientes",annonce:"gestion",infos:"gestion",horaires:"gestion",profil:"profil"}:{accueil:"accueil",modeles:"modeles",modele:"modeles",reserver:"agenda",agenda:"agenda",contact:"contact",profil:"profil"},Gb=gt?"gestion":"accueil",eu=null,Tv=null,Yc="",tu="";function nu(){let[n,e]=location.hash.slice(1).split("/"),t=n in Iv?n:Gb,i=gt&&t!=="profil"&&!eu?Tv===!1?"profil":"reserve":t;w("reserve-texte").textContent=eu===null?"Chargement\u2026":"Votre compte est cr\xE9\xE9. Il reste \xE0 l'activer : pr\xE9venez la personne qui g\xE8re l'application. Cette page s'ouvrira ensuite toute seule.",document.querySelectorAll("main > section").forEach(o=>{o.hidden=o.id!==i}),document.querySelectorAll("nav a").forEach(o=>{o.hash==="#"+Iv[i==="profil"?"profil":t]?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current")});let s=i+"/"+(e||"");s!==Yc&&(i==="profil"&&Yc.startsWith("reserver")?tu="#"+Yc:i!=="profil"&&(tu=""),Yc=s,Af.ouvrir(i,e),Gn.ouvrir(i,e),scrollTo(0,0))}function bf(n){eu!==n&&(eu=n,Af.changerAcces(gt&&!!n),Gn.changerAcces(gt&&!!n),w("proprietaire").hidden=!n,nu())}addEventListener("hashchange",nu);nu();var To=!1,Ze=null,Zc=!1,Xc=[];function qi(n){for(let e of["attente","acces","nommer","f-mdp","connectee"])w(e).hidden=e!==n}function He(n){w("erreur").textContent=n||"",w("erreur").hidden=!n}function Sf(n){To=n,w("titre-acces").textContent=w("envoyer").textContent=n?"Cr\xE9er mon compte":"Se connecter",w("noms").hidden=w("aide-mdp").hidden=!n,w("oublie").hidden=n,w("changer").textContent=n?"J'ai d\xE9j\xE0 un compte":gt?"Premi\xE8re fois ? Cr\xE9er mon compte":"Nouvelle cliente ? Cr\xE9er un compte",w("oublie").textContent=gt?"Mot de passe oubli\xE9 ? Contactez la personne qui g\xE8re l'application.":"Mot de passe oubli\xE9 ? Contactez le salon.",w("mdp").autocomplete=n?"new-password":"current-password",w("mdp").value="",He()}function bv(n){switch(n.code){case"auth/email-already-in-use":return"Ce num\xE9ro a d\xE9j\xE0 un compte. Connectez-vous.";case"auth/invalid-credential":case"auth/user-not-found":case"auth/wrong-password":return"Num\xE9ro ou mot de passe incorrect.";case"actuel":return"Le mot de passe actuel est incorrect.";case"auth/weak-password":return"Choisissez un mot de passe plus long.";case"auth/too-many-requests":return"Trop d'essais. Attendez quelques minutes.";case"auth/network-request-failed":case"unavailable":case"delai":return $b;default:return"Une erreur est survenue. R\xE9essayez dans un instant."}}async function Rf(n){if(Zc)return;Zc=!0,He();let e=document.querySelectorAll("#profil button");e.forEach(r=>{r.disabled=!0});let t;try{await Promise.race([n(),new Promise((r,i)=>{t=setTimeout(()=>i({code:"delai"}),3e4)})])}catch(r){He(bv(r))}finally{clearTimeout(t),Zc=!1,e.forEach(r=>{r.disabled=!1}),Wn.currentUser&&Ze===!1&&bo()}}async function Av(n,e){let t=Wn.currentUser,r={prenom:n.trim().slice(0,60),nom:e.trim().slice(0,60)},i=me(Ui,"clientes",t.uid);Ze?await yo(i,r):await zn(i,{...r,telephone:t.email.split("@")[0],inscriteLe:Dr()})}function bo(){if(!Ze){qi(Zc?"attente":"nommer"),w("titre-nommer").textContent="Terminez votre inscription",w("annuler").hidden=!0;return}w("bonjour").textContent="Bonjour "+Ze.prenom,w("v-nom").textContent=Ze.prenom+" "+Ze.nom,w("v-tel").textContent=Xt(Ze.telephone),w("v-date").textContent=Ze.inscriteLe?Ze.inscriteLe.toDate().toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"",qi("connectee")}El(Wn,n=>{if(Xc.forEach(r=>r()),Xc=[],Ze=null,Tv=!!n,Gn.changerCompte(n==null?void 0:n.uid,null),bf(n?null:!1),nu(),!n){qi("acces");return}w("mdp").value="",qi("attente");let e={includeMetadataChanges:!0},t="";Xc.push(Cr(me(Ui,"clientes",n.uid),e,r=>{if(!r.exists()&&r.metadata.fromCache)return;let i=JSON.stringify(r.data({serverTimestamps:"estimate"})||null);i!==t&&(t=i,Ze=r.exists()?r.data({serverTimestamps:"estimate"}):!1,Gn.changerCompte(n.uid,Ze),bo(),Ze&&tu&&(location.hash=tu))},r=>He(bv(r)))),Xc.push(Cr(me(Ui,"admins",n.uid),e,r=>{(r.exists()||!r.metadata.fromCache)&&bf(r.exists())},()=>bf(!1)))});w("changer").onclick=()=>Sf(!To);w("voir-mdp").onclick=()=>{let n=w("mdp").type==="password";w("mdp").type=n?"text":"password",w("voir-mdp").textContent=n?"Cacher":"Voir"};w("acces").onsubmit=n=>{n.preventDefault();let e=Vt(w("numero").value),t=w("mdp").value;if(To&&(!w("prenom").value.trim()||!w("nom").value.trim()))return He("Indiquez votre pr\xE9nom et votre nom.");if(!e)return He("V\xE9rifiez le num\xE9ro : 8 chiffres, ou l'indicatif du pays avec +.");if(To&&t.length<6)return He("Le mot de passe doit avoir au moins 6 caract\xE8res.");if(!t)return He("Indiquez votre mot de passe.");let r=e+"@"+wv;Rf(async()=>{To?(await vl(Wn,r,t),await Av(w("prenom").value,w("nom").value)):await Il(Wn,r,t)})};w("modifier").onclick=()=>{He(),w("titre-nommer").textContent="Modifier mon nom",w("prenom2").value=Ze.prenom,w("nom2").value=Ze.nom,w("annuler").hidden=!1,qi("nommer")};w("ouvrir-mdp").onclick=()=>{He(),w("mdp-ok").hidden=!0,w("f-mdp").reset(),qi("f-mdp")};w("annuler-mdp").onclick=()=>{He(),bo()};w("f-mdp").onsubmit=n=>{n.preventDefault();let e=w("mdp-actuel").value,t=w("mdp-nouveau").value;if(!e)return He("Indiquez votre mot de passe actuel.");if(t.length<6)return He("Le nouveau mot de passe doit avoir au moins 6 caract\xE8res.");if(t===e)return He("Choisissez un mot de passe diff\xE9rent.");Rf(async()=>{let r=Wn.currentUser;try{await yl(r,zt.credential(r.email,e))}catch(i){throw i.code==="auth/invalid-credential"||i.code==="auth/wrong-password"?{code:"actuel"}:i}await wl(r,t),w("f-mdp").reset(),bo(),w("mdp-ok").hidden=!1})};w("annuler").onclick=()=>{He(),bo()};w("nommer").onsubmit=n=>{if(n.preventDefault(),!w("prenom2").value.trim()||!w("nom2").value.trim())return He("Indiquez votre pr\xE9nom et votre nom.");Rf(()=>Av(w("prenom2").value,w("nom2").value))};document.querySelectorAll(".quitter").forEach(n=>{n.onclick=()=>{Sf(!1),Tl(Wn)}});Sf(!1);})();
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
