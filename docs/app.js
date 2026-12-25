(()=>{var bp=()=>{};var Rp=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let i=r.charCodeAt(n);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(i=65536+((i&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Yv=function(r){let e=[],t=0,n=0;for(;t<r.length;){let i=r[t++];if(i<128)e[n++]=String.fromCharCode(i);else if(i>191&&i<224){let s=r[t++];e[n++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=r[t++],o=r[t++],c=r[t++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|c&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{let s=r[t++],o=r[t++];e[n++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},Pp={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let i=0;i<r.length;i+=3){let s=r[i],o=i+1<r.length,c=o?r[i+1]:0,u=i+2<r.length,h=u?r[i+2]:0,p=s>>2,m=(s&3)<<4|c>>4,y=(c&15)<<2|h>>6,S=h&63;u||(S=64,o||(y=64)),n.push(t[p],t[m],t[y],t[S])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(Rp(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):Yv(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let i=0;i<r.length;){let s=t[r.charAt(i++)],c=i<r.length?t[r.charAt(i)]:0;++i;let h=i<r.length?t[r.charAt(i)]:64;++i;let m=i<r.length?t[r.charAt(i)]:64;if(++i,s==null||c==null||h==null||m==null)throw new Eu;let y=s<<2|c>>4;if(n.push(y),h!==64){let S=c<<4&240|h>>2;if(n.push(S),m!==64){let N=h<<6&192|m;n.push(N)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},Eu=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Xv=function(r){let e=Rp(r);return Pp.encodeByteArray(e,!0)},Zi=function(r){return Xv(r).replace(/\./g,"")},Uo=function(r){try{return Pp.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function bu(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Zv=()=>bu().__FIREBASE_DEFAULTS__,eI=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},tI=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&Uo(r[1]);return e&&JSON.parse(e)},Au=()=>{try{return bp()||Zv()||eI()||tI()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}};var Cp=()=>{var r;return(r=Au())===null||r===void 0?void 0:r.config},Dp=r=>{var e;return(e=Au())===null||e===void 0?void 0:e[`_${r}`]};var Fo=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};function jt(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function es(r){return(await fetch(r,{credentials:"include"})).ok}function Np(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},n=e||"demo-project",i=r.iat||0,s=r.sub||r.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o=Object.assign({iss:`https://securetoken.google.com/${n}`,aud:n,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},r);return[Zi(JSON.stringify(t)),Zi(JSON.stringify(o)),""].join(".")}var Xi={};function nI(){let r={prod:[],emulator:[]};for(let e of Object.keys(Xi))Xi[e]?r.emulator.push(e):r.prod.push(e);return r}function rI(r){let e=document.getElementById(r),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",r),t=!0),{created:t,element:e}}var Ap=!1;function qo(r,e){if(typeof window>"u"||typeof document>"u"||!jt(window.location.host)||Xi[r]===e||Xi[r]||Ap)return;Xi[r]=e;function t(y){return`__firebase__banner__${y}`}let n="__firebase__banner",s=nI().prod.length>0;function o(){let y=document.getElementById(n);y&&y.remove()}function c(y){y.style.display="flex",y.style.background="#7faaf0",y.style.position="fixed",y.style.bottom="5px",y.style.left="5px",y.style.padding=".5em",y.style.borderRadius="5px",y.style.alignItems="center"}function u(y,S){y.setAttribute("width","24"),y.setAttribute("id",S),y.setAttribute("height","24"),y.setAttribute("viewBox","0 0 24 24"),y.setAttribute("fill","none"),y.style.marginLeft="-6px"}function h(){let y=document.createElement("span");return y.style.cursor="pointer",y.style.marginLeft="16px",y.style.fontSize="24px",y.innerHTML=" &times;",y.onclick=()=>{Ap=!0,o()},y}function p(y,S){y.setAttribute("id",S),y.innerText="Learn more",y.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",y.setAttribute("target","__blank"),y.style.paddingLeft="5px",y.style.textDecoration="underline"}function m(){let y=rI(n),S=t("text"),N=document.getElementById(S)||document.createElement("span"),V=t("learnmore"),O=document.getElementById(V)||document.createElement("a"),H=t("preprendIcon"),z=document.getElementById(H)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(y.created){let j=y.element;c(j),p(O,V);let Y=h();u(z,H),j.append(z,N,O,Y),document.body.appendChild(j)}s?(N.innerText="Preview backend disconnected.",z.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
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
</defs>`,N.innerText="Preview backend running in this workspace."),N.setAttribute("id",S)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}function ke(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function kp(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ke())}function Op(){var r;let e=(r=Au())===null||r===void 0?void 0:r.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function xp(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Vp(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function Lp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Mp(){let r=ke();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function Su(){return!Op()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Ru(){return!Op()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function jo(){try{return typeof indexedDB=="object"}catch{return!1}}function Fp(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(n);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var iI="FirebaseError",rt=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=iI,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,qt.prototype.create)}},qt=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?sI(s,n):"Error",c=`${this.serviceName}: ${o} (${i}).`;return new rt(i,c,n)}};function sI(r,e){return r.replace(oI,(t,n)=>{let i=e[n];return i!=null?String(i):`<${n}?>`})}var oI=/\{\$([^}]+)}/g;function _t(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let i of t){if(!n.includes(i))return!1;let s=r[i],o=e[i];if(Sp(s)&&Sp(o)){if(!_t(s,o))return!1}else if(s!==o)return!1}for(let i of n)if(!t.includes(i))return!1;return!0}function Sp(r){return r!==null&&typeof r=="object"}function Bo(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Vr(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[i,s]=n.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Lr(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}function Up(r,e){let t=new Tu(r,e);return t.subscribe.bind(t)}var Tu=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let i;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");aI(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:n},i.next===void 0&&(i.next=wu),i.error===void 0&&(i.error=wu),i.complete===void 0&&(i.complete=wu);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function aI(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function wu(){}var $b=4*60*60*1e3;function Ie(r){return r&&r._delegate?r._delegate:r}var ht=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Jn="[DEFAULT]";var Pu=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new Fo;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&n.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(uI(e))try{this.getOrInitializeService({instanceIdentifier:Jn})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});n.resolve(s)}catch{}}}}clearInstance(e=Jn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Jn){return this.instances.has(e)}getOptions(e=Jn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[s,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);n===c&&o.resolve(i)}return i}onInit(e,t){var n;let i=this.normalizeInstanceIdentifier(t),s=(n=this.onInitCallbacks.get(i))!==null&&n!==void 0?n:new Set;s.add(e),this.onInitCallbacks.set(i,s);let o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let i of n)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:cI(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Jn){return this.component?this.component.multipleInstances?e:Jn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function cI(r){return r===Jn?void 0:r}function uI(r){return r.instantiationMode==="EAGER"}var zo=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Pu(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var lI=[],se;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(se||(se={}));var hI={debug:se.DEBUG,verbose:se.VERBOSE,info:se.INFO,warn:se.WARN,error:se.ERROR,silent:se.SILENT},dI=se.INFO,fI={[se.DEBUG]:"log",[se.VERBOSE]:"log",[se.INFO]:"info",[se.WARN]:"warn",[se.ERROR]:"error"},pI=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),i=fI[e];if(i)console[i](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},rn=class{constructor(e){this.name=e,this._logLevel=dI,this._logHandler=pI,this._userLogHandler=null,lI.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in se))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?hI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,se.DEBUG,...e),this._logHandler(this,se.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,se.VERBOSE,...e),this._logHandler(this,se.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,se.INFO,...e),this._logHandler(this,se.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,se.WARN,...e),this._logHandler(this,se.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,se.ERROR,...e),this._logHandler(this,se.ERROR,...e)}};var mI=(r,e)=>e.some(t=>r instanceof t),qp,jp;function gI(){return qp||(qp=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function _I(){return jp||(jp=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Bp=new WeakMap,Du=new WeakMap,zp=new WeakMap,Cu=new WeakMap,ku=new WeakMap;function yI(r){let e=new Promise((t,n)=>{let i=()=>{r.removeEventListener("success",s),r.removeEventListener("error",o)},s=()=>{t(St(r.result)),i()},o=()=>{n(r.error),i()};r.addEventListener("success",s),r.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Bp.set(t,r)}).catch(()=>{}),ku.set(e,r),e}function vI(r){if(Du.has(r))return;let e=new Promise((t,n)=>{let i=()=>{r.removeEventListener("complete",s),r.removeEventListener("error",o),r.removeEventListener("abort",o)},s=()=>{t(),i()},o=()=>{n(r.error||new DOMException("AbortError","AbortError")),i()};r.addEventListener("complete",s),r.addEventListener("error",o),r.addEventListener("abort",o)});Du.set(r,e)}var Nu={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return Du.get(r);if(e==="objectStoreNames")return r.objectStoreNames||zp.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return St(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function $p(r){Nu=r(Nu)}function II(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call($o(this),e,...t);return zp.set(n,e.sort?e.sort():[e]),St(n)}:_I().includes(r)?function(...e){return r.apply($o(this),e),St(Bp.get(this))}:function(...e){return St(r.apply($o(this),e))}}function wI(r){return typeof r=="function"?II(r):(r instanceof IDBTransaction&&vI(r),mI(r,gI())?new Proxy(r,Nu):r)}function St(r){if(r instanceof IDBRequest)return yI(r);if(Cu.has(r))return Cu.get(r);let e=wI(r);return e!==r&&(Cu.set(r,e),ku.set(e,r)),e}var $o=r=>ku.get(r);function Wp(r,e,{blocked:t,upgrade:n,blocking:i,terminated:s}={}){let o=indexedDB.open(r,e),c=St(o);return n&&o.addEventListener("upgradeneeded",u=>{n(St(o.result),u.oldVersion,u.newVersion,St(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var EI=["get","getKey","getAll","getAllKeys","count"],TI=["put","add","delete","clear"],Ou=new Map;function Gp(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(Ou.get(e))return Ou.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,i=TI.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(i||EI.includes(t)))return;let s=async function(o,...c){let u=this.transaction(o,i?"readwrite":"readonly"),h=u.store;return n&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return Ou.set(e,s),s}$p(r=>({...r,get:(e,t,n)=>Gp(e,t)||r.get(e,t,n),has:(e,t)=>!!Gp(e,t)||r.has(e,t)}));var Vu=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(bI(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function bI(r){let e=r.getComponent();return(e==null?void 0:e.type)==="VERSION"}var Lu="@firebase/app",Kp="0.13.2";var Bt=new rn("@firebase/app"),AI="@firebase/app-compat",SI="@firebase/analytics-compat",RI="@firebase/analytics",PI="@firebase/app-check-compat",CI="@firebase/app-check",DI="@firebase/auth",NI="@firebase/auth-compat",kI="@firebase/database",OI="@firebase/data-connect",xI="@firebase/database-compat",VI="@firebase/functions",LI="@firebase/functions-compat",MI="@firebase/installations",FI="@firebase/installations-compat",UI="@firebase/messaging",qI="@firebase/messaging-compat",jI="@firebase/performance",BI="@firebase/performance-compat",zI="@firebase/remote-config",$I="@firebase/remote-config-compat",GI="@firebase/storage",WI="@firebase/storage-compat",KI="@firebase/firestore",HI="@firebase/ai",QI="@firebase/firestore-compat",JI="firebase",YI="11.10.0";var XI="[DEFAULT]",ZI={[Lu]:"fire-core",[AI]:"fire-core-compat",[RI]:"fire-analytics",[SI]:"fire-analytics-compat",[CI]:"fire-app-check",[PI]:"fire-app-check-compat",[DI]:"fire-auth",[NI]:"fire-auth-compat",[kI]:"fire-rtdb",[OI]:"fire-data-connect",[xI]:"fire-rtdb-compat",[VI]:"fire-fn",[LI]:"fire-fn-compat",[MI]:"fire-iid",[FI]:"fire-iid-compat",[UI]:"fire-fcm",[qI]:"fire-fcm-compat",[jI]:"fire-perf",[BI]:"fire-perf-compat",[zI]:"fire-rc",[$I]:"fire-rc-compat",[GI]:"fire-gcs",[WI]:"fire-gcs-compat",[KI]:"fire-fst",[QI]:"fire-fst-compat",[HI]:"fire-vertex","fire-js":"fire-js",[JI]:"fire-js-all"};var Mu=new Map,ew=new Map,Fu=new Map;function Hp(r,e){try{r.container.addComponent(e)}catch(t){Bt.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function sn(r){let e=r.name;if(Fu.has(e))return Bt.debug(`There were multiple attempts to register component ${e}.`),!1;Fu.set(e,r);for(let t of Mu.values())Hp(t,r);for(let t of ew.values())Hp(t,r);return!0}function Go(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function it(r){return r==null?!1:r.settings!==void 0}var tw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Yn=new qt("app","Firebase",tw);var Uu=class{constructor(e,t,n){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new ht("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Yn.create("app-deleted",{appName:this._name})}};var Mr=YI;function Xp(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n=Object.assign({name:XI,automaticDataCollectionEnabled:!0},e),i=n.name;if(typeof i!="string"||!i)throw Yn.create("bad-app-name",{appName:String(i)});if(t||(t=Cp()),!t)throw Yn.create("no-options");let s=Mu.get(i);if(s){if(_t(t,s.options)&&_t(n,s.config))return s;throw Yn.create("duplicate-app",{appName:i})}let o=new zo(i);for(let u of Fu.values())o.addComponent(u);let c=new Uu(t,n,o);return Mu.set(i,c),c}function yt(r,e,t){var n;let i=(n=ZI[r])!==null&&n!==void 0?n:r;t&&(i+=`-${t}`);let s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){let c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Bt.warn(c.join(" "));return}sn(new ht(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var nw="firebase-heartbeat-database",rw=1,ts="firebase-heartbeat-store",xu=null;function Zp(){return xu||(xu=Wp(nw,rw,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(ts)}catch(t){console.warn(t)}}}}).catch(r=>{throw Yn.create("idb-open",{originalErrorMessage:r.message})})),xu}async function iw(r){try{let t=(await Zp()).transaction(ts),n=await t.objectStore(ts).get(em(r));return await t.done,n}catch(e){if(e instanceof rt)Bt.warn(e.message);else{let t=Yn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Bt.warn(t.message)}}}async function Qp(r,e){try{let n=(await Zp()).transaction(ts,"readwrite");await n.objectStore(ts).put(e,em(r)),await n.done}catch(t){if(t instanceof rt)Bt.warn(t.message);else{let n=Yn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Bt.warn(n.message)}}}function em(r){return`${r.name}!${r.options.appId}`}var sw=1024,ow=30,qu=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new ju(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Jp();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>ow){let o=cw(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(n){Bt.warn(n)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Jp(),{heartbeatsToSend:n,unsentEntries:i}=aw(this._heartbeatsCache.heartbeats),s=Zi(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return Bt.warn(t),""}}};function Jp(){return new Date().toISOString().substring(0,10)}function aw(r,e=sw){let t=[],n=r.slice();for(let i of r){let s=t.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),Yp(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Yp(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var ju=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return jo()?Fp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await iw(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Qp(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Qp(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Yp(r){return Zi(JSON.stringify({version:2,heartbeats:r})).length}function cw(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}function uw(r){sn(new ht("platform-logger",e=>new Vu(e),"PRIVATE")),sn(new ht("heartbeat",e=>new qu(e),"PRIVATE")),yt(Lu,Kp,r),yt(Lu,Kp,"esm2017"),yt("fire-js","")}uw("");var lw="firebase",hw="11.10.0";yt(lw,hw,"app");function Wo(r,e){var t={};for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&e.indexOf(n)<0&&(t[n]=r[n]);if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,n=Object.getOwnPropertySymbols(r);i<n.length;i++)e.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(r,n[i])&&(t[n[i]]=r[n[i]]);return t}function gm(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var _m=gm,ym=new qt("auth","Firebase",gm());var Jo=new rn("@firebase/auth");function fw(r,...e){Jo.logLevel<=se.WARN&&Jo.warn(`Auth (${Mr}): ${r}`,...e)}function Ho(r,...e){Jo.logLevel<=se.ERROR&&Jo.error(`Auth (${Mr}): ${r}`,...e)}function zt(r,...e){throw hl(r,...e)}function Fr(r,...e){return hl(r,...e)}function vm(r,e,t){let n=Object.assign(Object.assign({},_m()),{[e]:t});return new qt("auth","Firebase",n).create(e,{appName:r.name})}function cn(r){return vm(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function hl(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return ym.create(r,...e)}function J(r,e,...t){if(!r)throw hl(e,...t)}function Rt(r){let e="INTERNAL ASSERTION FAILED: "+r;throw Ho(e),new Error(e)}function Zn(r,e){r||Rt(e)}function pw(){return tm()==="http:"||tm()==="https:"}function tm(){var r;return typeof self<"u"&&((r=self.location)===null||r===void 0?void 0:r.protocol)||null}function mw(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(pw()||Vp()||"connection"in navigator)?navigator.onLine:!0}function gw(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}var er=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Zn(t>e,"Short delay should be less than long delay!"),this.isMobile=kp()||Lp()}get(){return mw()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function _w(r,e){Zn(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var Yo=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Rt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Rt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Rt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var yw={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var vw=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Iw=new er(3e4,6e4);function Oe(r,e){return r.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:r.tenantId}):e}async function Je(r,e,t,n,i={}){return Im(r,i,async()=>{let s={},o={};n&&(e==="GET"?o=n:s={body:JSON.stringify(n)});let c=Bo(Object.assign({key:r.config.apiKey},o)).slice(1),u=await r._getAdditionalHeaders();u["Content-Type"]="application/json",r.languageCode&&(u["X-Firebase-Locale"]=r.languageCode);let h=Object.assign({method:e,headers:u},s);return xp()||(h.referrerPolicy="no-referrer"),r.emulatorConfig&&jt(r.emulatorConfig.host)&&(h.credentials="include"),Yo.fetch()(await wm(r,r.config.apiHost,t,c),h)})}async function Im(r,e,t){r._canInitEmulator=!1;let n=Object.assign(Object.assign({},yw),e);try{let i=new Ku(r),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw rs(r,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let c=s.ok?o.errorMessage:o.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw rs(r,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw rs(r,"email-already-in-use",o);if(u==="USER_DISABLED")throw rs(r,"user-disabled",o);let p=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw vm(r,p,h);zt(r,p)}}catch(i){if(i instanceof rt)throw i;zt(r,"network-request-failed",{message:String(i)})}}async function un(r,e,t,n,i={}){let s=await Je(r,e,t,n,i);return"mfaPendingCredential"in s&&zt(r,"multi-factor-auth-required",{_serverResponse:s}),s}async function wm(r,e,t,n){let i=`${e}${t}?${n}`,s=r,o=s.config.emulator?_w(r.config,i):`${r.config.apiScheme}://${i}`;return vw.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function ww(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Ku=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Fr(this.auth,"network-request-failed")),Iw.get())})}};function rs(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let i=Fr(r,e,n);return i.customData._tokenResponse=t,i}function nm(r){return r!==void 0&&r.enterprise!==void 0}var Xo=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return ww(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function Em(r,e){return Je(r,"GET","/v2/recaptchaConfig",Oe(r,e))}async function Ew(r,e){return Je(r,"POST","/v1/accounts:delete",e)}async function Zo(r,e){return Je(r,"POST","/v1/accounts:lookup",e)}function is(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Tm(r,e=!1){let t=Ie(r),n=await t.getIdToken(e),i=dl(n);J(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,o=s==null?void 0:s.sign_in_provider;return{claims:i,token:n,authTime:is(Bu(i.auth_time)),issuedAtTime:is(Bu(i.iat)),expirationTime:is(Bu(i.exp)),signInProvider:o||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function Bu(r){return Number(r)*1e3}function dl(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Ho("JWT malformed, contained fewer than 3 sections"),null;try{let i=Uo(t);return i?JSON.parse(i):(Ho("Failed to decode base64 JWT payload"),null)}catch(i){return Ho("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function rm(r){let e=dl(r);return J(e,"internal-error"),J(typeof e.exp<"u","internal-error"),J(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function as(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw n instanceof rt&&Tw(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function Tw({code:r}){return r==="auth/user-disabled"||r==="auth/user-token-expired"}var Hu=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var cs=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=is(this.lastLoginAt),this.creationTime=is(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function ea(r){var e;let t=r.auth,n=await r.getIdToken(),i=await as(r,Zo(t,{idToken:n}));J(i==null?void 0:i.users.length,t,"internal-error");let s=i.users[0];r._notifyReloadListener(s);let o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?Am(s.providerUserInfo):[],c=bw(r.providerData,o),u=r.isAnonymous,h=!(r.email&&s.passwordHash)&&!(c!=null&&c.length),p=u?h:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new cs(s.createdAt,s.lastLoginAt),isAnonymous:p};Object.assign(r,m)}async function bm(r){let e=Ie(r);await ea(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function bw(r,e){return[...r.filter(n=>!e.some(i=>i.providerId===n.providerId)),...e]}function Am(r){return r.map(e=>{var{providerId:t}=e,n=Wo(e,["providerId"]);return{providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}})}async function Aw(r,e){let t=await Im(r,{},async()=>{let n=Bo({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=r.config,o=await wm(r,i,"/v1/token",`key=${s}`),c=await r._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:n};return r.emulatorConfig&&jt(r.emulatorConfig.host)&&(u.credentials="include"),Yo.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Sw(r,e){return Je(r,"POST","/v2/accounts:revokeToken",Oe(r,e))}var ss=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){J(e.idToken,"internal-error"),J(typeof e.idToken<"u","internal-error"),J(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):rm(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){J(e.length!==0,"internal-error");let t=rm(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(J(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:i,expiresIn:s}=await Aw(e,t);this.updateTokensAndExpiration(n,i,Number(s))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:i,expirationTime:s}=t,o=new r;return n&&(J(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),i&&(J(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(J(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return Rt("not implemented")}};function on(r,e){J(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var an=class r{constructor(e){var{uid:t,auth:n,stsTokenManager:i}=e,s=Wo(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Hu(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=n,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new cs(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await as(this,this.stsTokenManager.getToken(this.auth,e));return J(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Tm(this,e)}reload(){return bm(this)}_assign(e){this!==e&&(J(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new r(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){J(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await ea(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(it(this.auth.app))return Promise.reject(cn(this.auth));let e=await this.getIdToken();return await as(this,Ew(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var n,i,s,o,c,u,h,p;let m=(n=t.displayName)!==null&&n!==void 0?n:void 0,y=(i=t.email)!==null&&i!==void 0?i:void 0,S=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,N=(o=t.photoURL)!==null&&o!==void 0?o:void 0,V=(c=t.tenantId)!==null&&c!==void 0?c:void 0,O=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,H=(h=t.createdAt)!==null&&h!==void 0?h:void 0,z=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:j,emailVerified:Y,isAnonymous:re,providerData:X,stsTokenManager:b}=t;J(j&&b,e,"internal-error");let f=ss.fromJSON(this.name,b);J(typeof j=="string",e,"internal-error"),on(m,e.name),on(y,e.name),J(typeof Y=="boolean",e,"internal-error"),J(typeof re=="boolean",e,"internal-error"),on(S,e.name),on(N,e.name),on(V,e.name),on(O,e.name),on(H,e.name),on(z,e.name);let _=new r({uid:j,auth:e,email:y,emailVerified:Y,displayName:m,isAnonymous:re,photoURL:N,phoneNumber:S,tenantId:V,stsTokenManager:f,createdAt:H,lastLoginAt:z});return X&&Array.isArray(X)&&(_.providerData=X.map(I=>Object.assign({},I))),O&&(_._redirectEventId=O),_}static async _fromIdTokenResponse(e,t,n=!1){let i=new ss;i.updateFromServerResponse(t);let s=new r({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:n});return await ea(s),s}static async _fromGetAccountInfoResponse(e,t,n){let i=t.users[0];J(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Am(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),c=new ss;c.updateFromIdToken(n);let u=new r({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:o}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new cs(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(u,h),u}};var im=new Map;function Xn(r){Zn(r instanceof Function,"Expected a class definition");let e=im.get(r);return e?(Zn(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,im.set(r,e),e)}var ta=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};ta.type="NONE";var Qu=ta;function zu(r,e,t){return`firebase:${r}:${e}:${t}`}var na=class r{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:s}=this.auth;this.fullUserKey=zu(this.userKey,i.apiKey,s),this.fullPersistenceKey=zu("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Zo(this.auth,{idToken:e}).catch(()=>{});return t?an._fromGetAccountInfoResponse(this.auth,t,e):null}return an._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,n="authUser"){if(!t.length)return new r(Xn(Qu),e,n);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||Xn(Qu),o=zu(n,e.config.apiKey,e.name),c=null;for(let h of t)try{let p=await h._get(o);if(p){let m;if(typeof p=="string"){let y=await Zo(e,{idToken:p}).catch(()=>{});if(!y)break;m=await an._fromGetAccountInfoResponse(e,y,p)}else m=an._fromJSON(e,p);h!==s&&(c=m),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new r(s,e,n):(s=u[0],c&&await s._set(o,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(o)}catch{}})),new r(s,e,n))}};function sm(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Sm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Rw(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Pm(e))return"Blackberry";if(Cm(e))return"Webos";if(Pw(e))return"Safari";if((e.includes("chrome/")||Cw(e))&&!e.includes("edge/"))return"Chrome";if(Rm(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if((n==null?void 0:n.length)===2)return n[1]}return"Other"}function Rw(r=ke()){return/firefox\//i.test(r)}function Pw(r=ke()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Cw(r=ke()){return/crios\//i.test(r)}function Sm(r=ke()){return/iemobile/i.test(r)}function Rm(r=ke()){return/android/i.test(r)}function Pm(r=ke()){return/blackberry/i.test(r)}function Cm(r=ke()){return/webos/i.test(r)}function Dw(r=ke()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function Nw(){return Mp()&&document.documentMode===10}function kw(r=ke()){return Dw(r)||Rm(r)||Cm(r)||Pm(r)||/windows phone/i.test(r)||Sm(r)}function Dm(r,e=[]){let t;switch(r){case"Browser":t=sm(ke());break;case"Worker":t=`${sm(ke())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Mr}/${n}`}var Ju=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=s=>new Promise((o,c)=>{try{let u=e(s);o(u)}catch(u){c(u)}});n.onAbort=t,this.queue.push(n);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n==null?void 0:n.message})}}};async function Ow(r,e={}){return Je(r,"GET","/v2/passwordPolicy",Oe(r,e))}var xw=6,Yu=class{constructor(e){var t,n,i,s;let o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:xw,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(n=e.allowedNonAlphanumericCharacters)===null||n===void 0?void 0:n.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,n,i,s,o,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(n=u.meetsMaxPasswordLength)!==null&&n!==void 0?n:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let i=0;i<e.length;i++)n=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var Xu=class{constructor(e,t,n,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ra(this),this.idTokenSubscription=new ra(this),this.beforeStateQueue=new Ju(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=ym,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Xn(t)),this._initializationPromise=this.queue(async()=>{var n,i,s;if(!this._deleted&&(this.persistenceManager=await na.create(this,e),(n=this._resolvePersistenceManagerAvailable)===null||n===void 0||n.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Zo(this,{idToken:e}),n=await an._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(it(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let n=await this.assertedPersistence.getCurrentUser(),i=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i==null?void 0:i._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&(u!=null&&u.user)&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return J(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await ea(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=gw()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(it(this.app))return Promise.reject(cn(this));let t=e?Ie(e):null;return t&&J(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&J(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return it(this.app)?Promise.reject(cn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return it(this.app)?Promise.reject(cn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Xn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Ow(this),t=new Yu(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new qt("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await Sw(this,n)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Xn(e)||this._popupRedirectResolver;J(t,this,"argument-error"),this.redirectPersistenceManager=await na.create(this,[Xn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,n;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let n=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==n&&(this.lastNotifiedUid=n,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(J(c,this,"internal-error"),c.then(()=>{o||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,n,i);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return J(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Dm(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let n=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());n&&(t["X-Firebase-Client"]=n);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(it(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&fw(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}};function ln(r){return Ie(r)}var ra=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Up(t=>this.observer=t)}get next(){return J(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var fl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Vw(r){fl=r}function Lw(r){return fl.loadJS(r)}function Mw(){return fl.recaptchaEnterpriseScript}function Fw(r){return`__${r}${Math.floor(Math.random()*1e6)}`}var Zu=class{constructor(){this.enterprise=new el}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},el=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var Uw="recaptcha-enterprise",os="NO_RECAPTCHA",ia=class{constructor(e){this.type=Uw,this.auth=ln(e)}async verify(e="verify",t=!1){async function n(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,c)=>{Em(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new Xo(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,o(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,o,c){let u=window.grecaptcha;nm(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{o(h)}).catch(()=>{o(os)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Zu().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{n(this.auth).then(c=>{if(!t&&nm(window.grecaptcha))i(c,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=Mw();u.length!==0&&(u+=c),Lw(u).then(()=>{i(c,s,o)}).catch(h=>{o(h)})}}).catch(c=>{o(c)})})}};async function ns(r,e,t,n=!1,i=!1){let s=new ia(r),o;if(i)o=os;else try{o=await s.verify(t)}catch{o=await s.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:h,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return n?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Ur(r,e,t,n,i){var s,o;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((s=r._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await ns(r,e,t,t==="getOobCode");return n(r,c)}else return n(r,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let u=await ns(r,e,t,t==="getOobCode");return n(r,u)}else return Promise.reject(c)});else if(i==="PHONE_PROVIDER")if(!((o=r._getRecaptchaConfig())===null||o===void 0)&&o.isProviderEnabled("PHONE_PROVIDER")){let c=await ns(r,e,t);return n(r,c).catch(async u=>{var h;if(((h=r._getRecaptchaConfig())===null||h===void 0?void 0:h.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let p=await ns(r,e,t,!1,!0);return n(r,p)}return Promise.reject(u)})}else{let c=await ns(r,e,t,!1,!0);return n(r,c)}else return Promise.reject(i+" provider is not supported.")}async function qw(r){let e=ln(r),t=await Em(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Xo(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new ia(e).verify()}function pl(r,e){let t=Go(r,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(_t(s,e??{}))return i;zt(i,"already-initialized")}return t.initialize({options:e})}function jw(r,e){let t=(e==null?void 0:e.persistence)||[],n=(Array.isArray(t)?t:[t]).map(Xn);e!=null&&e.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e==null?void 0:e.popupRedirectResolver)}function ml(r,e,t){let n=ln(r);J(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let i=!!(t!=null&&t.disableWarnings),s=Nm(e),{host:o,port:c}=Bw(e),u=c===null?"":`:${c}`,h={url:`${s}//${o}${u}/`},p=Object.freeze({host:o,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!n._canInitEmulator){J(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),J(_t(h,n.config.emulator)&&_t(p,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=h,n.emulatorConfig=p,n.settings.appVerificationDisabledForTesting=!0,jt(o)?(es(`${s}//${o}${u}`),qo("Auth",!0)):i||zw()}function Nm(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function Bw(r){let e=Nm(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(n);if(i){let s=i[1];return{host:s,port:om(n.substr(s.length+1))}}else{let[s,o]=n.split(":");return{host:s,port:om(o)}}}function om(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function zw(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}var tr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Rt("not implemented")}_getIdTokenResponse(e){return Rt("not implemented")}_linkToIdToken(e,t){return Rt("not implemented")}_getReauthenticationResolver(e){return Rt("not implemented")}};async function $w(r,e){return Je(r,"POST","/v1/accounts:signUp",e)}async function Gw(r,e){return un(r,"POST","/v1/accounts:signInWithPassword",Oe(r,e))}async function Ww(r,e){return un(r,"POST","/v1/accounts:signInWithEmailLink",Oe(r,e))}async function Kw(r,e){return un(r,"POST","/v1/accounts:signInWithEmailLink",Oe(r,e))}var us=class r extends tr{constructor(e,t,n,i=null){super("password",n),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ur(e,t,"signInWithPassword",Gw,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Ww(e,{email:this._email,oobCode:this._password});default:zt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ur(e,n,"signUpPassword",$w,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Kw(e,{idToken:t,email:this._email,oobCode:this._password});default:zt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function qr(r,e){return un(r,"POST","/v1/accounts:signInWithIdp",Oe(r,e))}var Hw="http://localhost",nr=class r extends tr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):zt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:i}=t,s=Wo(t,["providerId","signInMethod"]);if(!n||!i)return null;let o=new r(n,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return qr(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,qr(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,qr(e,t)}buildRequest(){let e={requestUri:Hw,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Bo(t)}return e}};async function am(r,e){return Je(r,"POST","/v1/accounts:sendVerificationCode",Oe(r,e))}async function Qw(r,e){return un(r,"POST","/v1/accounts:signInWithPhoneNumber",Oe(r,e))}async function Jw(r,e){let t=await un(r,"POST","/v1/accounts:signInWithPhoneNumber",Oe(r,e));if(t.temporaryProof)throw rs(r,"account-exists-with-different-credential",t);return t}var Yw={USER_NOT_FOUND:"user-not-found"};async function Xw(r,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return un(r,"POST","/v1/accounts:signInWithPhoneNumber",Oe(r,t),Yw)}var ls=class r extends tr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Qw(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return Jw(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return Xw(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:i,temporaryProof:s}=e;return!n&&!t&&!i&&!s?null:new r({verificationId:t,verificationCode:n,phoneNumber:i,temporaryProof:s})}};function Zw(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function eE(r){let e=Vr(Lr(r)).link,t=e?Vr(Lr(e)).deep_link_id:null,n=Vr(Lr(r)).deep_link_id;return(n?Vr(Lr(n)).link:null)||n||t||e||r}var sa=class r{constructor(e){var t,n,i,s,o,c;let u=Vr(Lr(e)),h=(t=u.apiKey)!==null&&t!==void 0?t:null,p=(n=u.oobCode)!==null&&n!==void 0?n:null,m=Zw((i=u.mode)!==null&&i!==void 0?i:null);J(h&&p&&m,"argument-error"),this.apiKey=h,this.operation=m,this.code=p,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=u.lang)!==null&&o!==void 0?o:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=eE(e);try{return new r(t)}catch{return null}}};var rr=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return us._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=sa.parseLink(t);return J(n,"argument-error"),us._fromEmailAndCode(e,n.code,n.tenantId)}};rr.PROVIDER_ID="password";rr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";rr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var tl=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var jr=class extends tl{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var hs=class r extends jr{constructor(){super("facebook.com")}static credential(e){return nr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};hs.FACEBOOK_SIGN_IN_METHOD="facebook.com";hs.PROVIDER_ID="facebook.com";var ds=class r extends jr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return nr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};ds.GOOGLE_SIGN_IN_METHOD="google.com";ds.PROVIDER_ID="google.com";var fs=class r extends jr{constructor(){super("github.com")}static credential(e){return nr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};fs.GITHUB_SIGN_IN_METHOD="github.com";fs.PROVIDER_ID="github.com";var ps=class r extends jr{constructor(){super("twitter.com")}static credential(e,t){return nr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};ps.TWITTER_SIGN_IN_METHOD="twitter.com";ps.PROVIDER_ID="twitter.com";async function tE(r,e){return un(r,"POST","/v1/accounts:signUp",Oe(r,e))}var Br=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,i=!1){let s=await an._fromIdTokenResponse(e,n,i),o=cm(n);return new r({user:s,providerId:o,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let i=cm(n);return new r({user:e,providerId:i,_tokenResponse:n,operationType:t})}};function cm(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}var nl=class r extends rt{constructor(e,t,n,i){var s;super(t.code,t.message),this.operationType=n,this.user=i,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,i){return new r(e,t,n,i)}};function km(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?nl._fromErrorAndOperation(r,s,e,n):s})}async function nE(r,e,t=!1){let n=await as(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return Br._forOperation(r,"link",n)}async function rE(r,e,t=!1){let{auth:n}=r;if(it(n.app))return Promise.reject(cn(n));let i="reauthenticate";try{let s=await as(r,km(n,i,e,r),t);J(s.idToken,n,"internal-error");let o=dl(s.idToken);J(o,n,"internal-error");let{sub:c}=o;return J(r.uid===c,n,"user-mismatch"),Br._forOperation(r,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&zt(n,"user-mismatch"),s}}async function Om(r,e,t=!1){if(it(r.app))return Promise.reject(cn(r));let n="signIn",i=await km(r,n,e),s=await Br._fromIdTokenResponse(r,n,i);return t||await r._updateCurrentUser(s.user),s}async function xm(r,e){return Om(ln(r),e)}async function Vm(r){let e=ln(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function gl(r,e,t){if(it(r.app))return Promise.reject(cn(r));let n=ln(r),o=await Ur(n,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",tE,"EMAIL_PASSWORD_PROVIDER").catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&Vm(r),u}),c=await Br._fromIdTokenResponse(n,"signIn",o);return await n._updateCurrentUser(c.user),c}function _l(r,e,t){return it(r.app)?Promise.reject(cn(r)):xm(Ie(r),rr.credential(e,t)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&Vm(r),n})}function yl(r,e,t,n){return Ie(r).onAuthStateChanged(e,t,n)}function vl(r){return Ie(r).signOut()}function um(r,e){return Je(r,"POST","/v2/accounts/mfaEnrollment:start",Oe(r,e))}function iE(r,e){return Je(r,"POST","/v2/accounts/mfaEnrollment:finalize",Oe(r,e))}function sE(r,e){return Je(r,"POST","/v2/accounts/mfaEnrollment:start",Oe(r,e))}function oE(r,e){return Je(r,"POST","/v2/accounts/mfaEnrollment:finalize",Oe(r,e))}var oa="__sak";var aa=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(oa,"1"),this.storage.removeItem(oa),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var aE=1e3,cE=10,ca=class extends aa{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=kw(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),i=this.localCache[t];n!==i&&e(t,i,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let n=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let o=this.storage.getItem(n);!t&&this.localCache[n]===o||this.notifyListeners(n,o)},s=this.storage.getItem(n);Nw()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,cE):i()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let i of Array.from(n))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},aE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};ca.type="LOCAL";var Il=ca;var uE=1e3;function $u(r){var e,t;let n=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${n}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function Gu(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var rl=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Gu(e);if(window.cookieStore){let n=await window.cookieStore.get(t);return n==null?void 0:n.value}return $u(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=Gu(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=Gu(e);if(window.cookieStore){let c=h=>{let p=h.changed.find(y=>y.name===n);p&&t(p.value),h.deleted.find(y=>y.name===n)&&t(null)},u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=$u(n),s=setInterval(()=>{let c=$u(n);c!==i&&(t(c),i=c)},uE),o=()=>clearInterval(s);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};rl.type="COOKIE";var il=class extends aa{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};il.type="SESSION";function lE(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var ua=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:i,data:s}=t.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:i});let c=Array.from(o).map(async h=>h(t.origin,s)),u=await lE(c);t.ports[0].postMessage({status:"done",eventId:n,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};ua.receivers=[];function Lm(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}var sl=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((c,u)=>{let h=Lm("",20);i.port1.start();let p=setTimeout(()=>{u(new Error("unsupported_event"))},n);o={messageChannel:i,onMessage(m){let y=m;if(y.data.eventId===h)switch(y.data.status){case"ack":clearTimeout(p),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(y.data.response);break;default:clearTimeout(p),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function lm(){return window}function Mm(){return typeof lm().WorkerGlobalScope<"u"&&typeof lm().importScripts=="function"}async function hE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function dE(){var r;return((r=navigator==null?void 0:navigator.serviceWorker)===null||r===void 0?void 0:r.controller)||null}function fE(){return Mm()?self:null}var Fm="firebaseLocalStorageDb",pE=1,la="firebaseLocalStorage",Um="fbase_key",ir=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function _a(r,e){return r.transaction([la],e?"readwrite":"readonly").objectStore(la)}function mE(){let r=indexedDB.deleteDatabase(Fm);return new ir(r).toPromise()}function ol(){let r=indexedDB.open(Fm,pE);return new Promise((e,t)=>{r.addEventListener("error",()=>{t(r.error)}),r.addEventListener("upgradeneeded",()=>{let n=r.result;try{n.createObjectStore(la,{keyPath:Um})}catch(i){t(i)}}),r.addEventListener("success",async()=>{let n=r.result;n.objectStoreNames.contains(la)?e(n):(n.close(),await mE(),e(await ol()))})})}async function hm(r,e,t){let n=_a(r,!0).put({[Um]:e,value:t});return new ir(n).toPromise()}async function gE(r,e){let t=_a(r,!1).get(e),n=await new ir(t).toPromise();return n===void 0?null:n.value}function dm(r,e){let t=_a(r,!0).delete(e);return new ir(t).toPromise()}var _E=800,yE=3,ha=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await ol(),this.db)}async _withRetries(e){let t=0;for(;;)try{let n=await this._openDb();return await e(n)}catch(n){if(t++>yE)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Mm()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ua._getInstance(fE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await hE(),!this.activeServiceWorker)return;this.sender=new sl(this.activeServiceWorker);let n=await this.sender._send("ping",{},800);n&&!((e=n[0])===null||e===void 0)&&e.fulfilled&&!((t=n[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||dE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await ol();return await hm(e,oa,"1"),await dm(e,oa),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>hm(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(n=>gE(n,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>dm(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=_a(i,!1).getAll();return new ir(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],n=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)n.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!n.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let i of Array.from(n))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),_E)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};ha.type="LOCAL";var wl=ha;function fm(r,e){return Je(r,"POST","/v2/accounts/mfaSignIn:start",Oe(r,e))}function vE(r,e){return Je(r,"POST","/v2/accounts/mfaSignIn:finalize",Oe(r,e))}function IE(r,e){return Je(r,"POST","/v2/accounts/mfaSignIn:finalize",Oe(r,e))}var IA=Fw("rcb"),wA=new er(3e4,6e4);var Qo="recaptcha";async function wE(r,e,t){var n;if(!r._getRecaptchaConfig())try{await qw(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let s=i.session;if("phoneNumber"in i){J(s.type==="enroll",r,"internal-error");let o={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Ur(r,o,"mfaSmsEnrollment",async(p,m)=>{if(m.phoneEnrollmentInfo.captchaResponse===os){J((t==null?void 0:t.type)===Qo,p,"argument-error");let y=await Wu(p,m,t);return um(p,y)}return um(p,m)},"PHONE_PROVIDER").catch(p=>Promise.reject(p))).phoneSessionInfo.sessionInfo}else{J(s.type==="signin",r,"internal-error");let o=((n=i.multiFactorHint)===null||n===void 0?void 0:n.uid)||i.multiFactorUid;J(o,r,"missing-multi-factor-info");let c={mfaPendingCredential:s.credential,mfaEnrollmentId:o,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Ur(r,c,"mfaSmsSignIn",async(m,y)=>{if(y.phoneSignInInfo.captchaResponse===os){J((t==null?void 0:t.type)===Qo,m,"argument-error");let S=await Wu(m,y,t);return fm(m,S)}return fm(m,y)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Ur(r,s,"sendVerificationCode",async(h,p)=>{if(p.captchaResponse===os){J((t==null?void 0:t.type)===Qo,h,"argument-error");let m=await Wu(h,p,t);return am(h,m)}return am(h,p)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).sessionInfo}}finally{t==null||t._reset()}}async function Wu(r,e,t){J(t.type===Qo,r,"argument-error");let n=await t.verify();J(typeof n=="string",r,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,o=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:n,captchaResponse:o,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,o=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:s,clientType:o,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:n}),i}var ms=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=ln(e)}verifyPhoneNumber(e,t){return wE(this.auth,e,Ie(t))}static credential(e,t){return ls._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?ls._fromTokenResponse(t,n):null}};ms.PROVIDER_ID="phone";ms.PHONE_SIGN_IN_METHOD="phone";var gs=class extends tr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return qr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return qr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return qr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function EE(r){return Om(r.auth,new gs(r),r.bypassAuthState)}function TE(r){let{auth:e,user:t}=r;return J(t,e,"internal-error"),rE(t,new gs(r),r.bypassAuthState)}async function bE(r){let{auth:e,user:t}=r;return J(t,e,"internal-error"),nE(t,new gs(r),r.bypassAuthState)}var al=class{constructor(e,t,n,i,s=!1){this.auth=e,this.resolver=n,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:n,postBody:i,tenantId:s,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:n,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return EE;case"linkViaPopup":case"linkViaRedirect":return bE;case"reauthViaPopup":case"reauthViaRedirect":return TE;default:zt(this.auth,"internal-error")}}resolve(e){Zn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Zn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var AE=new er(2e3,1e4);var cl=class r extends al{constructor(e,t,n,i,s){super(e,t,i,s),this.provider=n,this.authWindow=null,this.pollId=null,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return J(e,this.auth,"internal-error"),e}async onExecution(){Zn(this.filter.length===1,"Popup operations only handle one event");let e=Lm();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Fr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Fr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,r.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,n;if(!((n=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||n===void 0)&&n.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Fr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,AE.get())};e()}};cl.currentPopupAction=null;var EA=10*60*1e3;var TA=new er(3e4,6e4);var bA=new er(5e3,15e3);var AA=encodeURIComponent("fac");var da=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return Rt("unexpected MultiFactorSessionType")}}},ul=class r extends da{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return iE(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return vE(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},fa=class{constructor(){}static assertion(e){return ul._fromCredential(e)}};fa.FACTOR_ID="phone";var pa=class{static assertionForEnrollment(e,t){return ma._fromSecret(e,t)}static assertionForSignIn(e,t){return ma._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let n=e;J(typeof((t=n.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await sE(n.user.auth,{idToken:n.credential,totpEnrollmentInfo:{}});return ga._fromStartTotpMfaEnrollmentResponse(i,n.user.auth)}};pa.FACTOR_ID="totp";var ma=class r extends da{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return J(typeof this.secret<"u",e,"argument-error"),oE(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){J(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return IE(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},ga=class r{constructor(e,t,n,i,s,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var n;let i=!1;return(Ko(e)||Ko(t))&&(i=!0),i&&(Ko(e)&&(e=((n=this.auth.currentUser)===null||n===void 0?void 0:n.email)||"unknownuser"),Ko(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Ko(r){return typeof r>"u"||(r==null?void 0:r.length)===0}var pm="@firebase/auth",mm="1.10.8";var ll=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e((n==null?void 0:n.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){J(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function SE(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function RE(r){sn(new ht("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=n.options;J(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});let u={apiKey:o,authDomain:c,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Dm(r)},h=new Xu(n,i,s,u);return jw(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),sn(new ht("auth-internal",e=>{let t=ln(e.getProvider("auth").getImmediate());return(n=>new ll(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),yt(pm,mm,SE(r)),yt(pm,mm,"esm2017")}var PE=5*60,SA=Dp("authIdTokenMaxAge")||PE;function CE(){var r,e;return(e=(r=document.getElementsByTagName("head"))===null||r===void 0?void 0:r[0])!==null&&e!==void 0?e:document}Vw({loadJS(r){return new Promise((e,t)=>{let n=document.createElement("script");n.setAttribute("src",r),n.onload=e,n.onerror=i=>{let s=Fr("internal-error");s.customData=i,t(s)},n.type="text/javascript",n.charset="UTF-8",CE().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});RE("Browser");var qm=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},jm={};var $t,El;(function(){var r;function e(b,f){function _(){}_.prototype=f.prototype,b.D=f.prototype,b.prototype=new _,b.prototype.constructor=b,b.C=function(I,E,T){for(var v=Array(arguments.length-2),Ae=2;Ae<arguments.length;Ae++)v[Ae-2]=arguments[Ae];return f.prototype[E].apply(I,v)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(n,t),n.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(b,f,_){_||(_=0);var I=Array(16);if(typeof f=="string")for(var E=0;16>E;++E)I[E]=f.charCodeAt(_++)|f.charCodeAt(_++)<<8|f.charCodeAt(_++)<<16|f.charCodeAt(_++)<<24;else for(E=0;16>E;++E)I[E]=f[_++]|f[_++]<<8|f[_++]<<16|f[_++]<<24;f=b.g[0],_=b.g[1],E=b.g[2];var T=b.g[3],v=f+(T^_&(E^T))+I[0]+3614090360&4294967295;f=_+(v<<7&4294967295|v>>>25),v=T+(E^f&(_^E))+I[1]+3905402710&4294967295,T=f+(v<<12&4294967295|v>>>20),v=E+(_^T&(f^_))+I[2]+606105819&4294967295,E=T+(v<<17&4294967295|v>>>15),v=_+(f^E&(T^f))+I[3]+3250441966&4294967295,_=E+(v<<22&4294967295|v>>>10),v=f+(T^_&(E^T))+I[4]+4118548399&4294967295,f=_+(v<<7&4294967295|v>>>25),v=T+(E^f&(_^E))+I[5]+1200080426&4294967295,T=f+(v<<12&4294967295|v>>>20),v=E+(_^T&(f^_))+I[6]+2821735955&4294967295,E=T+(v<<17&4294967295|v>>>15),v=_+(f^E&(T^f))+I[7]+4249261313&4294967295,_=E+(v<<22&4294967295|v>>>10),v=f+(T^_&(E^T))+I[8]+1770035416&4294967295,f=_+(v<<7&4294967295|v>>>25),v=T+(E^f&(_^E))+I[9]+2336552879&4294967295,T=f+(v<<12&4294967295|v>>>20),v=E+(_^T&(f^_))+I[10]+4294925233&4294967295,E=T+(v<<17&4294967295|v>>>15),v=_+(f^E&(T^f))+I[11]+2304563134&4294967295,_=E+(v<<22&4294967295|v>>>10),v=f+(T^_&(E^T))+I[12]+1804603682&4294967295,f=_+(v<<7&4294967295|v>>>25),v=T+(E^f&(_^E))+I[13]+4254626195&4294967295,T=f+(v<<12&4294967295|v>>>20),v=E+(_^T&(f^_))+I[14]+2792965006&4294967295,E=T+(v<<17&4294967295|v>>>15),v=_+(f^E&(T^f))+I[15]+1236535329&4294967295,_=E+(v<<22&4294967295|v>>>10),v=f+(E^T&(_^E))+I[1]+4129170786&4294967295,f=_+(v<<5&4294967295|v>>>27),v=T+(_^E&(f^_))+I[6]+3225465664&4294967295,T=f+(v<<9&4294967295|v>>>23),v=E+(f^_&(T^f))+I[11]+643717713&4294967295,E=T+(v<<14&4294967295|v>>>18),v=_+(T^f&(E^T))+I[0]+3921069994&4294967295,_=E+(v<<20&4294967295|v>>>12),v=f+(E^T&(_^E))+I[5]+3593408605&4294967295,f=_+(v<<5&4294967295|v>>>27),v=T+(_^E&(f^_))+I[10]+38016083&4294967295,T=f+(v<<9&4294967295|v>>>23),v=E+(f^_&(T^f))+I[15]+3634488961&4294967295,E=T+(v<<14&4294967295|v>>>18),v=_+(T^f&(E^T))+I[4]+3889429448&4294967295,_=E+(v<<20&4294967295|v>>>12),v=f+(E^T&(_^E))+I[9]+568446438&4294967295,f=_+(v<<5&4294967295|v>>>27),v=T+(_^E&(f^_))+I[14]+3275163606&4294967295,T=f+(v<<9&4294967295|v>>>23),v=E+(f^_&(T^f))+I[3]+4107603335&4294967295,E=T+(v<<14&4294967295|v>>>18),v=_+(T^f&(E^T))+I[8]+1163531501&4294967295,_=E+(v<<20&4294967295|v>>>12),v=f+(E^T&(_^E))+I[13]+2850285829&4294967295,f=_+(v<<5&4294967295|v>>>27),v=T+(_^E&(f^_))+I[2]+4243563512&4294967295,T=f+(v<<9&4294967295|v>>>23),v=E+(f^_&(T^f))+I[7]+1735328473&4294967295,E=T+(v<<14&4294967295|v>>>18),v=_+(T^f&(E^T))+I[12]+2368359562&4294967295,_=E+(v<<20&4294967295|v>>>12),v=f+(_^E^T)+I[5]+4294588738&4294967295,f=_+(v<<4&4294967295|v>>>28),v=T+(f^_^E)+I[8]+2272392833&4294967295,T=f+(v<<11&4294967295|v>>>21),v=E+(T^f^_)+I[11]+1839030562&4294967295,E=T+(v<<16&4294967295|v>>>16),v=_+(E^T^f)+I[14]+4259657740&4294967295,_=E+(v<<23&4294967295|v>>>9),v=f+(_^E^T)+I[1]+2763975236&4294967295,f=_+(v<<4&4294967295|v>>>28),v=T+(f^_^E)+I[4]+1272893353&4294967295,T=f+(v<<11&4294967295|v>>>21),v=E+(T^f^_)+I[7]+4139469664&4294967295,E=T+(v<<16&4294967295|v>>>16),v=_+(E^T^f)+I[10]+3200236656&4294967295,_=E+(v<<23&4294967295|v>>>9),v=f+(_^E^T)+I[13]+681279174&4294967295,f=_+(v<<4&4294967295|v>>>28),v=T+(f^_^E)+I[0]+3936430074&4294967295,T=f+(v<<11&4294967295|v>>>21),v=E+(T^f^_)+I[3]+3572445317&4294967295,E=T+(v<<16&4294967295|v>>>16),v=_+(E^T^f)+I[6]+76029189&4294967295,_=E+(v<<23&4294967295|v>>>9),v=f+(_^E^T)+I[9]+3654602809&4294967295,f=_+(v<<4&4294967295|v>>>28),v=T+(f^_^E)+I[12]+3873151461&4294967295,T=f+(v<<11&4294967295|v>>>21),v=E+(T^f^_)+I[15]+530742520&4294967295,E=T+(v<<16&4294967295|v>>>16),v=_+(E^T^f)+I[2]+3299628645&4294967295,_=E+(v<<23&4294967295|v>>>9),v=f+(E^(_|~T))+I[0]+4096336452&4294967295,f=_+(v<<6&4294967295|v>>>26),v=T+(_^(f|~E))+I[7]+1126891415&4294967295,T=f+(v<<10&4294967295|v>>>22),v=E+(f^(T|~_))+I[14]+2878612391&4294967295,E=T+(v<<15&4294967295|v>>>17),v=_+(T^(E|~f))+I[5]+4237533241&4294967295,_=E+(v<<21&4294967295|v>>>11),v=f+(E^(_|~T))+I[12]+1700485571&4294967295,f=_+(v<<6&4294967295|v>>>26),v=T+(_^(f|~E))+I[3]+2399980690&4294967295,T=f+(v<<10&4294967295|v>>>22),v=E+(f^(T|~_))+I[10]+4293915773&4294967295,E=T+(v<<15&4294967295|v>>>17),v=_+(T^(E|~f))+I[1]+2240044497&4294967295,_=E+(v<<21&4294967295|v>>>11),v=f+(E^(_|~T))+I[8]+1873313359&4294967295,f=_+(v<<6&4294967295|v>>>26),v=T+(_^(f|~E))+I[15]+4264355552&4294967295,T=f+(v<<10&4294967295|v>>>22),v=E+(f^(T|~_))+I[6]+2734768916&4294967295,E=T+(v<<15&4294967295|v>>>17),v=_+(T^(E|~f))+I[13]+1309151649&4294967295,_=E+(v<<21&4294967295|v>>>11),v=f+(E^(_|~T))+I[4]+4149444226&4294967295,f=_+(v<<6&4294967295|v>>>26),v=T+(_^(f|~E))+I[11]+3174756917&4294967295,T=f+(v<<10&4294967295|v>>>22),v=E+(f^(T|~_))+I[2]+718787259&4294967295,E=T+(v<<15&4294967295|v>>>17),v=_+(T^(E|~f))+I[9]+3951481745&4294967295,b.g[0]=b.g[0]+f&4294967295,b.g[1]=b.g[1]+(E+(v<<21&4294967295|v>>>11))&4294967295,b.g[2]=b.g[2]+E&4294967295,b.g[3]=b.g[3]+T&4294967295}n.prototype.u=function(b,f){f===void 0&&(f=b.length);for(var _=f-this.blockSize,I=this.B,E=this.h,T=0;T<f;){if(E==0)for(;T<=_;)i(this,b,T),T+=this.blockSize;if(typeof b=="string"){for(;T<f;)if(I[E++]=b.charCodeAt(T++),E==this.blockSize){i(this,I),E=0;break}}else for(;T<f;)if(I[E++]=b[T++],E==this.blockSize){i(this,I),E=0;break}}this.h=E,this.o+=f},n.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var f=1;f<b.length-8;++f)b[f]=0;var _=8*this.o;for(f=b.length-8;f<b.length;++f)b[f]=_&255,_/=256;for(this.u(b),b=Array(16),f=_=0;4>f;++f)for(var I=0;32>I;I+=8)b[_++]=this.g[f]>>>I&255;return b};function s(b,f){var _=c;return Object.prototype.hasOwnProperty.call(_,b)?_[b]:_[b]=f(b)}function o(b,f){this.h=f;for(var _=[],I=!0,E=b.length-1;0<=E;E--){var T=b[E]|0;I&&T==f||(_[E]=T,I=!1)}this.g=_}var c={};function u(b){return-128<=b&&128>b?s(b,function(f){return new o([f|0],0>f?-1:0)}):new o([b|0],0>b?-1:0)}function h(b){if(isNaN(b)||!isFinite(b))return m;if(0>b)return O(h(-b));for(var f=[],_=1,I=0;b>=_;I++)f[I]=b/_|0,_*=4294967296;return new o(f,0)}function p(b,f){if(b.length==0)throw Error("number format error: empty string");if(f=f||10,2>f||36<f)throw Error("radix out of range: "+f);if(b.charAt(0)=="-")return O(p(b.substring(1),f));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var _=h(Math.pow(f,8)),I=m,E=0;E<b.length;E+=8){var T=Math.min(8,b.length-E),v=parseInt(b.substring(E,E+T),f);8>T?(T=h(Math.pow(f,T)),I=I.j(T).add(h(v))):(I=I.j(_),I=I.add(h(v)))}return I}var m=u(0),y=u(1),S=u(16777216);r=o.prototype,r.m=function(){if(V(this))return-O(this).m();for(var b=0,f=1,_=0;_<this.g.length;_++){var I=this.i(_);b+=(0<=I?I:4294967296+I)*f,f*=4294967296}return b},r.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(N(this))return"0";if(V(this))return"-"+O(this).toString(b);for(var f=h(Math.pow(b,6)),_=this,I="";;){var E=Y(_,f).g;_=H(_,E.j(f));var T=((0<_.g.length?_.g[0]:_.h)>>>0).toString(b);if(_=E,N(_))return T+I;for(;6>T.length;)T="0"+T;I=T+I}},r.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function N(b){if(b.h!=0)return!1;for(var f=0;f<b.g.length;f++)if(b.g[f]!=0)return!1;return!0}function V(b){return b.h==-1}r.l=function(b){return b=H(this,b),V(b)?-1:N(b)?0:1};function O(b){for(var f=b.g.length,_=[],I=0;I<f;I++)_[I]=~b.g[I];return new o(_,~b.h).add(y)}r.abs=function(){return V(this)?O(this):this},r.add=function(b){for(var f=Math.max(this.g.length,b.g.length),_=[],I=0,E=0;E<=f;E++){var T=I+(this.i(E)&65535)+(b.i(E)&65535),v=(T>>>16)+(this.i(E)>>>16)+(b.i(E)>>>16);I=v>>>16,T&=65535,v&=65535,_[E]=v<<16|T}return new o(_,_[_.length-1]&-2147483648?-1:0)};function H(b,f){return b.add(O(f))}r.j=function(b){if(N(this)||N(b))return m;if(V(this))return V(b)?O(this).j(O(b)):O(O(this).j(b));if(V(b))return O(this.j(O(b)));if(0>this.l(S)&&0>b.l(S))return h(this.m()*b.m());for(var f=this.g.length+b.g.length,_=[],I=0;I<2*f;I++)_[I]=0;for(I=0;I<this.g.length;I++)for(var E=0;E<b.g.length;E++){var T=this.i(I)>>>16,v=this.i(I)&65535,Ae=b.i(E)>>>16,Xe=b.i(E)&65535;_[2*I+2*E]+=v*Xe,z(_,2*I+2*E),_[2*I+2*E+1]+=T*Xe,z(_,2*I+2*E+1),_[2*I+2*E+1]+=v*Ae,z(_,2*I+2*E+1),_[2*I+2*E+2]+=T*Ae,z(_,2*I+2*E+2)}for(I=0;I<f;I++)_[I]=_[2*I+1]<<16|_[2*I];for(I=f;I<2*f;I++)_[I]=0;return new o(_,0)};function z(b,f){for(;(b[f]&65535)!=b[f];)b[f+1]+=b[f]>>>16,b[f]&=65535,f++}function j(b,f){this.g=b,this.h=f}function Y(b,f){if(N(f))throw Error("division by zero");if(N(b))return new j(m,m);if(V(b))return f=Y(O(b),f),new j(O(f.g),O(f.h));if(V(f))return f=Y(b,O(f)),new j(O(f.g),f.h);if(30<b.g.length){if(V(b)||V(f))throw Error("slowDivide_ only works with positive integers.");for(var _=y,I=f;0>=I.l(b);)_=re(_),I=re(I);var E=X(_,1),T=X(I,1);for(I=X(I,2),_=X(_,2);!N(I);){var v=T.add(I);0>=v.l(b)&&(E=E.add(_),T=v),I=X(I,1),_=X(_,1)}return f=H(b,E.j(f)),new j(E,f)}for(E=m;0<=b.l(f);){for(_=Math.max(1,Math.floor(b.m()/f.m())),I=Math.ceil(Math.log(_)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),T=h(_),v=T.j(f);V(v)||0<v.l(b);)_-=I,T=h(_),v=T.j(f);N(T)&&(T=y),E=E.add(T),b=H(b,v)}return new j(E,b)}r.A=function(b){return Y(this,b).h},r.and=function(b){for(var f=Math.max(this.g.length,b.g.length),_=[],I=0;I<f;I++)_[I]=this.i(I)&b.i(I);return new o(_,this.h&b.h)},r.or=function(b){for(var f=Math.max(this.g.length,b.g.length),_=[],I=0;I<f;I++)_[I]=this.i(I)|b.i(I);return new o(_,this.h|b.h)},r.xor=function(b){for(var f=Math.max(this.g.length,b.g.length),_=[],I=0;I<f;I++)_[I]=this.i(I)^b.i(I);return new o(_,this.h^b.h)};function re(b){for(var f=b.g.length+1,_=[],I=0;I<f;I++)_[I]=b.i(I)<<1|b.i(I-1)>>>31;return new o(_,b.h)}function X(b,f){var _=f>>5;f%=32;for(var I=b.g.length-_,E=[],T=0;T<I;T++)E[T]=0<f?b.i(T+_)>>>f|b.i(T+_+1)<<32-f:b.i(T+_);return new o(E,b.h)}n.prototype.digest=n.prototype.v,n.prototype.reset=n.prototype.s,n.prototype.update=n.prototype.u,El=jm.Md5=n,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=p,$t=jm.Integer=o}).apply(typeof qm<"u"?qm:typeof self<"u"?self:typeof window<"u"?window:{});var ya=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Gt={};var Tl,DE,zr,bl,_s,va,Al,Sl,Rl;(function(){var r,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,l,d){return a==Array.prototype||a==Object.prototype||(a[l]=d.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof ya=="object"&&ya];for(var l=0;l<a.length;++l){var d=a[l];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var n=t(this);function i(a,l){if(l)e:{var d=n;a=a.split(".");for(var g=0;g<a.length-1;g++){var A=a[g];if(!(A in d))break e;d=d[A]}a=a[a.length-1],g=d[a],l=l(g),l!=g&&l!=null&&e(d,a,{configurable:!0,writable:!0,value:l})}}function s(a,l){a instanceof String&&(a+="");var d=0,g=!1,A={next:function(){if(!g&&d<a.length){var C=d++;return{value:l(C,a[C]),done:!1}}return g=!0,{done:!0,value:void 0}}};return A[Symbol.iterator]=function(){return A},A}i("Array.prototype.values",function(a){return a||function(){return s(this,function(l,d){return d})}});var o=o||{},c=this||self;function u(a){var l=typeof a;return l=l!="object"?l:a?Array.isArray(a)?"array":l:"null",l=="array"||l=="object"&&typeof a.length=="number"}function h(a){var l=typeof a;return l=="object"&&a!=null||l=="function"}function p(a,l,d){return a.call.apply(a.bind,arguments)}function m(a,l,d){if(!a)throw Error();if(2<arguments.length){var g=Array.prototype.slice.call(arguments,2);return function(){var A=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(A,g),a.apply(l,A)}}return function(){return a.apply(l,arguments)}}function y(a,l,d){return y=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:m,y.apply(null,arguments)}function S(a,l){var d=Array.prototype.slice.call(arguments,1);return function(){var g=d.slice();return g.push.apply(g,arguments),a.apply(this,g)}}function N(a,l){function d(){}d.prototype=l.prototype,a.aa=l.prototype,a.prototype=new d,a.prototype.constructor=a,a.Qb=function(g,A,C){for(var M=Array(arguments.length-2),de=2;de<arguments.length;de++)M[de-2]=arguments[de];return l.prototype[A].apply(g,M)}}function V(a){let l=a.length;if(0<l){let d=Array(l);for(let g=0;g<l;g++)d[g]=a[g];return d}return[]}function O(a,l){for(let d=1;d<arguments.length;d++){let g=arguments[d];if(u(g)){let A=a.length||0,C=g.length||0;a.length=A+C;for(let M=0;M<C;M++)a[A+M]=g[M]}else a.push(g)}}class H{constructor(l,d){this.i=l,this.j=d,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function z(a){return/^[\s\xa0]*$/.test(a)}function j(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function Y(a){return Y[" "](a),a}Y[" "]=function(){};var re=j().indexOf("Gecko")!=-1&&!(j().toLowerCase().indexOf("webkit")!=-1&&j().indexOf("Edge")==-1)&&!(j().indexOf("Trident")!=-1||j().indexOf("MSIE")!=-1)&&j().indexOf("Edge")==-1;function X(a,l,d){for(let g in a)l.call(d,a[g],g,a)}function b(a,l){for(let d in a)l.call(void 0,a[d],d,a)}function f(a){let l={};for(let d in a)l[d]=a[d];return l}let _="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(a,l){let d,g;for(let A=1;A<arguments.length;A++){g=arguments[A];for(d in g)a[d]=g[d];for(let C=0;C<_.length;C++)d=_[C],Object.prototype.hasOwnProperty.call(g,d)&&(a[d]=g[d])}}function E(a){var l=1;a=a.split(":");let d=[];for(;0<l&&a.length;)d.push(a.shift()),l--;return a.length&&d.push(a.join(":")),d}function T(a){c.setTimeout(()=>{throw a},0)}function v(){var a=F;let l=null;return a.g&&(l=a.g,a.g=a.g.next,a.g||(a.h=null),l.next=null),l}class Ae{constructor(){this.h=this.g=null}add(l,d){let g=Xe.get();g.set(l,d),this.h?this.h.next=g:this.g=g,this.h=g}}var Xe=new H(()=>new Lt,a=>a.reset());class Lt{constructor(){this.next=this.g=this.h=null}set(l,d){this.h=l,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let P,k=!1,F=new Ae,te=()=>{let a=c.Promise.resolve(void 0);P=()=>{a.then(Z)}};var Z=()=>{for(var a;a=v();){try{a.h.call(a.g)}catch(d){T(d)}var l=Xe;l.j(a),100>l.h&&(l.h++,a.next=l.g,l.g=a)}k=!1};function ne(){this.s=this.s,this.C=this.C}ne.prototype.s=!1,ne.prototype.ma=function(){this.s||(this.s=!0,this.N())},ne.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function W(a,l){this.type=a,this.g=this.target=l,this.defaultPrevented=!1}W.prototype.h=function(){this.defaultPrevented=!0};var Q=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,l=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let d=()=>{};c.addEventListener("test",d,l),c.removeEventListener("test",d,l)}catch{}return a}();function we(a,l){if(W.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var d=this.type=a.type,g=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=l,l=a.relatedTarget){if(re){e:{try{Y(l.nodeName);var A=!0;break e}catch{}A=!1}A||(l=null)}}else d=="mouseover"?l=a.fromElement:d=="mouseout"&&(l=a.toElement);this.relatedTarget=l,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:zn[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&we.aa.h.call(this)}}N(we,W);var zn={2:"touch",3:"pen",4:"mouse"};we.prototype.h=function(){we.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var lt="closure_listenable_"+(1e6*Math.random()|0),At=0;function ye(a,l,d,g,A){this.listener=a,this.proxy=null,this.src=l,this.type=d,this.capture=!!g,this.ha=A,this.key=++At,this.da=this.fa=!1}function me(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Mt(a){this.src=a,this.g={},this.h=0}Mt.prototype.add=function(a,l,d,g,A){var C=a.toString();a=this.g[C],a||(a=this.g[C]=[],this.h++);var M=tt(a,l,g,A);return-1<M?(l=a[M],d||(l.fa=!1)):(l=new ye(l,this.src,C,!!g,A),l.fa=d,a.push(l)),l};function Ke(a,l){var d=l.type;if(d in a.g){var g=a.g[d],A=Array.prototype.indexOf.call(g,l,void 0),C;(C=0<=A)&&Array.prototype.splice.call(g,A,1),C&&(me(l),a.g[d].length==0&&(delete a.g[d],a.h--))}}function tt(a,l,d,g){for(var A=0;A<a.length;++A){var C=a[A];if(!C.da&&C.listener==l&&C.capture==!!d&&C.ha==g)return A}return-1}var $n="closure_lm_"+(1e6*Math.random()|0),Gn={};function bf(a,l,d,g,A){if(g&&g.once)return Sf(a,l,d,g,A);if(Array.isArray(l)){for(var C=0;C<l.length;C++)bf(a,l[C],d,g,A);return null}return d=iu(d),a&&a[lt]?a.K(l,d,h(g)?!!g.capture:!!g,A):Af(a,l,d,!1,g,A)}function Af(a,l,d,g,A,C){if(!l)throw Error("Invalid event type");var M=h(A)?!!A.capture:!!A,de=nu(a);if(de||(a[$n]=de=new Mt(a)),d=de.add(l,d,g,M,C),d.proxy)return d;if(g=Tv(),d.proxy=g,g.src=a,g.listener=d,a.addEventListener)Q||(A=M),A===void 0&&(A=!1),a.addEventListener(l.toString(),g,A);else if(a.attachEvent)a.attachEvent(Pf(l.toString()),g);else if(a.addListener&&a.removeListener)a.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return d}function Tv(){function a(d){return l.call(a.src,a.listener,d)}let l=bv;return a}function Sf(a,l,d,g,A){if(Array.isArray(l)){for(var C=0;C<l.length;C++)Sf(a,l[C],d,g,A);return null}return d=iu(d),a&&a[lt]?a.L(l,d,h(g)?!!g.capture:!!g,A):Af(a,l,d,!0,g,A)}function Rf(a,l,d,g,A){if(Array.isArray(l))for(var C=0;C<l.length;C++)Rf(a,l[C],d,g,A);else g=h(g)?!!g.capture:!!g,d=iu(d),a&&a[lt]?(a=a.i,l=String(l).toString(),l in a.g&&(C=a.g[l],d=tt(C,d,g,A),-1<d&&(me(C[d]),Array.prototype.splice.call(C,d,1),C.length==0&&(delete a.g[l],a.h--)))):a&&(a=nu(a))&&(l=a.g[l.toString()],a=-1,l&&(a=tt(l,d,g,A)),(d=-1<a?l[a]:null)&&tu(d))}function tu(a){if(typeof a!="number"&&a&&!a.da){var l=a.src;if(l&&l[lt])Ke(l.i,a);else{var d=a.type,g=a.proxy;l.removeEventListener?l.removeEventListener(d,g,a.capture):l.detachEvent?l.detachEvent(Pf(d),g):l.addListener&&l.removeListener&&l.removeListener(g),(d=nu(l))?(Ke(d,a),d.h==0&&(d.src=null,l[$n]=null)):me(a)}}}function Pf(a){return a in Gn?Gn[a]:Gn[a]="on"+a}function bv(a,l){if(a.da)a=!0;else{l=new we(l,this);var d=a.listener,g=a.ha||a.src;a.fa&&tu(a),a=d.call(g,l)}return a}function nu(a){return a=a[$n],a instanceof Mt?a:null}var ru="__closure_events_fn_"+(1e9*Math.random()>>>0);function iu(a){return typeof a=="function"?a:(a[ru]||(a[ru]=function(l){return a.handleEvent(l)}),a[ru])}function qe(){ne.call(this),this.i=new Mt(this),this.M=this,this.F=null}N(qe,ne),qe.prototype[lt]=!0,qe.prototype.removeEventListener=function(a,l,d,g){Rf(this,a,l,d,g)};function He(a,l){var d,g=a.F;if(g)for(d=[];g;g=g.F)d.push(g);if(a=a.M,g=l.type||l,typeof l=="string")l=new W(l,a);else if(l instanceof W)l.target=l.target||a;else{var A=l;l=new W(g,a),I(l,A)}if(A=!0,d)for(var C=d.length-1;0<=C;C--){var M=l.g=d[C];A=To(M,g,!0,l)&&A}if(M=l.g=a,A=To(M,g,!0,l)&&A,A=To(M,g,!1,l)&&A,d)for(C=0;C<d.length;C++)M=l.g=d[C],A=To(M,g,!1,l)&&A}qe.prototype.N=function(){if(qe.aa.N.call(this),this.i){var a=this.i,l;for(l in a.g){for(var d=a.g[l],g=0;g<d.length;g++)me(d[g]);delete a.g[l],a.h--}}this.F=null},qe.prototype.K=function(a,l,d,g){return this.i.add(String(a),l,!1,d,g)},qe.prototype.L=function(a,l,d,g){return this.i.add(String(a),l,!0,d,g)};function To(a,l,d,g){if(l=a.i.g[String(l)],!l)return!0;l=l.concat();for(var A=!0,C=0;C<l.length;++C){var M=l[C];if(M&&!M.da&&M.capture==d){var de=M.listener,Fe=M.ha||M.src;M.fa&&Ke(a.i,M),A=de.call(Fe,g)!==!1&&A}}return A&&!g.defaultPrevented}function Cf(a,l,d){if(typeof a=="function")d&&(a=y(a,d));else if(a&&typeof a.handleEvent=="function")a=y(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(a,l||0)}function Df(a){a.g=Cf(()=>{a.g=null,a.i&&(a.i=!1,Df(a))},a.l);let l=a.h;a.h=null,a.m.apply(null,l)}class Av extends ne{constructor(l,d){super(),this.m=l,this.l=d,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:Df(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Fi(a){ne.call(this),this.h=a,this.g={}}N(Fi,ne);var Nf=[];function kf(a){X(a.g,function(l,d){this.g.hasOwnProperty(d)&&tu(l)},a),a.g={}}Fi.prototype.N=function(){Fi.aa.N.call(this),kf(this)},Fi.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var su=c.JSON.stringify,Sv=c.JSON.parse,Rv=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function ou(){}ou.prototype.h=null;function Of(a){return a.h||(a.h=a.i())}function xf(){}var Ui={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function au(){W.call(this,"d")}N(au,W);function cu(){W.call(this,"c")}N(cu,W);var Wn={},Vf=null;function bo(){return Vf=Vf||new qe}Wn.La="serverreachability";function Lf(a){W.call(this,Wn.La,a)}N(Lf,W);function qi(a){let l=bo();He(l,new Lf(l))}Wn.STAT_EVENT="statevent";function Mf(a,l){W.call(this,Wn.STAT_EVENT,a),this.stat=l}N(Mf,W);function Qe(a){let l=bo();He(l,new Mf(l,a))}Wn.Ma="timingevent";function Ff(a,l){W.call(this,Wn.Ma,a),this.size=l}N(Ff,W);function ji(a,l){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},l)}function Bi(){this.g=!0}Bi.prototype.xa=function(){this.g=!1};function Pv(a,l,d,g,A,C){a.info(function(){if(a.g)if(C)for(var M="",de=C.split("&"),Fe=0;Fe<de.length;Fe++){var ce=de[Fe].split("=");if(1<ce.length){var je=ce[0];ce=ce[1];var Be=je.split("_");M=2<=Be.length&&Be[1]=="type"?M+(je+"="+ce+"&"):M+(je+"=redacted&")}}else M=null;else M=C;return"XMLHTTP REQ ("+g+") [attempt "+A+"]: "+l+`
`+d+`
`+M})}function Cv(a,l,d,g,A,C,M){a.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+A+"]: "+l+`
`+d+`
`+C+" "+M})}function Nr(a,l,d,g){a.info(function(){return"XMLHTTP TEXT ("+l+"): "+Nv(a,d)+(g?" "+g:"")})}function Dv(a,l){a.info(function(){return"TIMEOUT: "+l})}Bi.prototype.info=function(){};function Nv(a,l){if(!a.g)return l;if(!l)return null;try{var d=JSON.parse(l);if(d){for(a=0;a<d.length;a++)if(Array.isArray(d[a])){var g=d[a];if(!(2>g.length)){var A=g[1];if(Array.isArray(A)&&!(1>A.length)){var C=A[0];if(C!="noop"&&C!="stop"&&C!="close")for(var M=1;M<A.length;M++)A[M]=""}}}}return su(d)}catch{return l}}var Ao={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Uf={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},uu;function So(){}N(So,ou),So.prototype.g=function(){return new XMLHttpRequest},So.prototype.i=function(){return{}},uu=new So;function en(a,l,d,g){this.j=a,this.i=l,this.l=d,this.R=g||1,this.U=new Fi(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new qf}function qf(){this.i=null,this.g="",this.h=!1}var jf={},lu={};function hu(a,l,d){a.L=1,a.v=Do(Ft(l)),a.m=d,a.P=!0,Bf(a,null)}function Bf(a,l){a.F=Date.now(),Ro(a),a.A=Ft(a.v);var d=a.A,g=a.R;Array.isArray(g)||(g=[String(g)]),np(d.i,"t",g),a.C=0,d=a.j.J,a.h=new qf,a.g=Ip(a.j,d?l:null,!a.m),0<a.O&&(a.M=new Av(y(a.Y,a,a.g),a.O)),l=a.U,d=a.g,g=a.ca;var A="readystatechange";Array.isArray(A)||(A&&(Nf[0]=A.toString()),A=Nf);for(var C=0;C<A.length;C++){var M=bf(d,A[C],g||l.handleEvent,!1,l.h||l);if(!M)break;l.g[M.key]=M}l=a.H?f(a.H):{},a.m?(a.u||(a.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,l)):(a.u="GET",a.g.ea(a.A,a.u,null,l)),qi(),Pv(a.i,a.u,a.A,a.l,a.R,a.m)}en.prototype.ca=function(a){a=a.target;let l=this.M;l&&Ut(a)==3?l.j():this.Y(a)},en.prototype.Y=function(a){try{if(a==this.g)e:{let Be=Ut(this.g);var l=this.g.Ba();let xr=this.g.Z();if(!(3>Be)&&(Be!=3||this.g&&(this.h.h||this.g.oa()||up(this.g)))){this.J||Be!=4||l==7||(l==8||0>=xr?qi(3):qi(2)),du(this);var d=this.g.Z();this.X=d;t:if(zf(this)){var g=up(this.g);a="";var A=g.length,C=Ut(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Kn(this),zi(this);var M="";break t}this.h.i=new c.TextDecoder}for(l=0;l<A;l++)this.h.h=!0,a+=this.h.i.decode(g[l],{stream:!(C&&l==A-1)});g.length=0,this.h.g+=a,this.C=0,M=this.h.g}else M=this.g.oa();if(this.o=d==200,Cv(this.i,this.u,this.A,this.l,this.R,Be,d),this.o){if(this.T&&!this.K){t:{if(this.g){var de,Fe=this.g;if((de=Fe.g?Fe.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!z(de)){var ce=de;break t}}ce=null}if(d=ce)Nr(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,fu(this,d);else{this.o=!1,this.s=3,Qe(12),Kn(this),zi(this);break e}}if(this.P){d=!0;let gt;for(;!this.J&&this.C<M.length;)if(gt=kv(this,M),gt==lu){Be==4&&(this.s=4,Qe(14),d=!1),Nr(this.i,this.l,null,"[Incomplete Response]");break}else if(gt==jf){this.s=4,Qe(15),Nr(this.i,this.l,M,"[Invalid Chunk]"),d=!1;break}else Nr(this.i,this.l,gt,null),fu(this,gt);if(zf(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Be!=4||M.length!=0||this.h.h||(this.s=1,Qe(16),d=!1),this.o=this.o&&d,!d)Nr(this.i,this.l,M,"[Invalid Chunked Response]"),Kn(this),zi(this);else if(0<M.length&&!this.W){this.W=!0;var je=this.j;je.g==this&&je.ba&&!je.M&&(je.j.info("Great, no buffering proxy detected. Bytes received: "+M.length),vu(je),je.M=!0,Qe(11))}}else Nr(this.i,this.l,M,null),fu(this,M);Be==4&&Kn(this),this.o&&!this.J&&(Be==4?gp(this.j,this):(this.o=!1,Ro(this)))}else Qv(this.g),d==400&&0<M.indexOf("Unknown SID")?(this.s=3,Qe(12)):(this.s=0,Qe(13)),Kn(this),zi(this)}}}catch{}finally{}};function zf(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function kv(a,l){var d=a.C,g=l.indexOf(`
`,d);return g==-1?lu:(d=Number(l.substring(d,g)),isNaN(d)?jf:(g+=1,g+d>l.length?lu:(l=l.slice(g,g+d),a.C=g+d,l)))}en.prototype.cancel=function(){this.J=!0,Kn(this)};function Ro(a){a.S=Date.now()+a.I,$f(a,a.I)}function $f(a,l){if(a.B!=null)throw Error("WatchDog timer not null");a.B=ji(y(a.ba,a),l)}function du(a){a.B&&(c.clearTimeout(a.B),a.B=null)}en.prototype.ba=function(){this.B=null;let a=Date.now();0<=a-this.S?(Dv(this.i,this.A),this.L!=2&&(qi(),Qe(17)),Kn(this),this.s=2,zi(this)):$f(this,this.S-a)};function zi(a){a.j.G==0||a.J||gp(a.j,a)}function Kn(a){du(a);var l=a.M;l&&typeof l.ma=="function"&&l.ma(),a.M=null,kf(a.U),a.g&&(l=a.g,a.g=null,l.abort(),l.ma())}function fu(a,l){try{var d=a.j;if(d.G!=0&&(d.g==a||pu(d.h,a))){if(!a.K&&pu(d.h,a)&&d.G==3){try{var g=d.Da.g.parse(l)}catch{g=null}if(Array.isArray(g)&&g.length==3){var A=g;if(A[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<a.F)Vo(d),Oo(d);else break e;yu(d),Qe(18)}}else d.za=A[1],0<d.za-d.T&&37500>A[2]&&d.F&&d.v==0&&!d.C&&(d.C=ji(y(d.Za,d),6e3));if(1>=Kf(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else Qn(d,11)}else if((a.K||d.g==a)&&Vo(d),!z(l))for(A=d.Da.g.parse(l),l=0;l<A.length;l++){let ce=A[l];if(d.T=ce[0],ce=ce[1],d.G==2)if(ce[0]=="c"){d.K=ce[1],d.ia=ce[2];let je=ce[3];je!=null&&(d.la=je,d.j.info("VER="+d.la));let Be=ce[4];Be!=null&&(d.Aa=Be,d.j.info("SVER="+d.Aa));let xr=ce[5];xr!=null&&typeof xr=="number"&&0<xr&&(g=1.5*xr,d.L=g,d.j.info("backChannelRequestTimeoutMs_="+g)),g=d;let gt=a.g;if(gt){let Mo=gt.g?gt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Mo){var C=g.h;C.g||Mo.indexOf("spdy")==-1&&Mo.indexOf("quic")==-1&&Mo.indexOf("h2")==-1||(C.j=C.l,C.g=new Set,C.h&&(mu(C,C.h),C.h=null))}if(g.D){let Iu=gt.g?gt.g.getResponseHeader("X-HTTP-Session-Id"):null;Iu&&(g.ya=Iu,ge(g.I,g.D,Iu))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-a.F,d.j.info("Handshake RTT: "+d.R+"ms")),g=d;var M=a;if(g.qa=vp(g,g.J?g.ia:null,g.W),M.K){Hf(g.h,M);var de=M,Fe=g.L;Fe&&(de.I=Fe),de.B&&(du(de),Ro(de)),g.g=M}else pp(g);0<d.i.length&&xo(d)}else ce[0]!="stop"&&ce[0]!="close"||Qn(d,7);else d.G==3&&(ce[0]=="stop"||ce[0]=="close"?ce[0]=="stop"?Qn(d,7):_u(d):ce[0]!="noop"&&d.l&&d.l.ta(ce),d.v=0)}}qi(4)}catch{}}var Ov=class{constructor(a,l){this.g=a,this.map=l}};function Gf(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Wf(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Kf(a){return a.h?1:a.g?a.g.size:0}function pu(a,l){return a.h?a.h==l:a.g?a.g.has(l):!1}function mu(a,l){a.g?a.g.add(l):a.h=l}function Hf(a,l){a.h&&a.h==l?a.h=null:a.g&&a.g.has(l)&&a.g.delete(l)}Gf.prototype.cancel=function(){if(this.i=Qf(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Qf(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let l=a.i;for(let d of a.g.values())l=l.concat(d.D);return l}return V(a.i)}function xv(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var l=[],d=a.length,g=0;g<d;g++)l.push(a[g]);return l}l=[],d=0;for(g in a)l[d++]=a[g];return l}function Vv(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var l=[];a=a.length;for(var d=0;d<a;d++)l.push(d);return l}l=[],d=0;for(let g in a)l[d++]=g;return l}}}function Jf(a,l){if(a.forEach&&typeof a.forEach=="function")a.forEach(l,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,l,void 0);else for(var d=Vv(a),g=xv(a),A=g.length,C=0;C<A;C++)l.call(void 0,g[C],d&&d[C],a)}var Yf=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Lv(a,l){if(a){a=a.split("&");for(var d=0;d<a.length;d++){var g=a[d].indexOf("="),A=null;if(0<=g){var C=a[d].substring(0,g);A=a[d].substring(g+1)}else C=a[d];l(C,A?decodeURIComponent(A.replace(/\+/g," ")):"")}}}function Hn(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Hn){this.h=a.h,Po(this,a.j),this.o=a.o,this.g=a.g,Co(this,a.s),this.l=a.l;var l=a.i,d=new Wi;d.i=l.i,l.g&&(d.g=new Map(l.g),d.h=l.h),Xf(this,d),this.m=a.m}else a&&(l=String(a).match(Yf))?(this.h=!1,Po(this,l[1]||"",!0),this.o=$i(l[2]||""),this.g=$i(l[3]||"",!0),Co(this,l[4]),this.l=$i(l[5]||"",!0),Xf(this,l[6]||"",!0),this.m=$i(l[7]||"")):(this.h=!1,this.i=new Wi(null,this.h))}Hn.prototype.toString=function(){var a=[],l=this.j;l&&a.push(Gi(l,Zf,!0),":");var d=this.g;return(d||l=="file")&&(a.push("//"),(l=this.o)&&a.push(Gi(l,Zf,!0),"@"),a.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&a.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&a.push("/"),a.push(Gi(d,d.charAt(0)=="/"?Uv:Fv,!0))),(d=this.i.toString())&&a.push("?",d),(d=this.m)&&a.push("#",Gi(d,jv)),a.join("")};function Ft(a){return new Hn(a)}function Po(a,l,d){a.j=d?$i(l,!0):l,a.j&&(a.j=a.j.replace(/:$/,""))}function Co(a,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);a.s=l}else a.s=null}function Xf(a,l,d){l instanceof Wi?(a.i=l,Bv(a.i,a.h)):(d||(l=Gi(l,qv)),a.i=new Wi(l,a.h))}function ge(a,l,d){a.i.set(l,d)}function Do(a){return ge(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function $i(a,l){return a?l?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Gi(a,l,d){return typeof a=="string"?(a=encodeURI(a).replace(l,Mv),d&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Mv(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Zf=/[#\/\?@]/g,Fv=/[#\?:]/g,Uv=/[#\?]/g,qv=/[#\?@]/g,jv=/#/g;function Wi(a,l){this.h=this.g=null,this.i=a||null,this.j=!!l}function tn(a){a.g||(a.g=new Map,a.h=0,a.i&&Lv(a.i,function(l,d){a.add(decodeURIComponent(l.replace(/\+/g," ")),d)}))}r=Wi.prototype,r.add=function(a,l){tn(this),this.i=null,a=kr(this,a);var d=this.g.get(a);return d||this.g.set(a,d=[]),d.push(l),this.h+=1,this};function ep(a,l){tn(a),l=kr(a,l),a.g.has(l)&&(a.i=null,a.h-=a.g.get(l).length,a.g.delete(l))}function tp(a,l){return tn(a),l=kr(a,l),a.g.has(l)}r.forEach=function(a,l){tn(this),this.g.forEach(function(d,g){d.forEach(function(A){a.call(l,A,g,this)},this)},this)},r.na=function(){tn(this);let a=Array.from(this.g.values()),l=Array.from(this.g.keys()),d=[];for(let g=0;g<l.length;g++){let A=a[g];for(let C=0;C<A.length;C++)d.push(l[g])}return d},r.V=function(a){tn(this);let l=[];if(typeof a=="string")tp(this,a)&&(l=l.concat(this.g.get(kr(this,a))));else{a=Array.from(this.g.values());for(let d=0;d<a.length;d++)l=l.concat(a[d])}return l},r.set=function(a,l){return tn(this),this.i=null,a=kr(this,a),tp(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[l]),this.h+=1,this},r.get=function(a,l){return a?(a=this.V(a),0<a.length?String(a[0]):l):l};function np(a,l,d){ep(a,l),0<d.length&&(a.i=null,a.g.set(kr(a,l),V(d)),a.h+=d.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],l=Array.from(this.g.keys());for(var d=0;d<l.length;d++){var g=l[d];let C=encodeURIComponent(String(g)),M=this.V(g);for(g=0;g<M.length;g++){var A=C;M[g]!==""&&(A+="="+encodeURIComponent(String(M[g]))),a.push(A)}}return this.i=a.join("&")};function kr(a,l){return l=String(l),a.j&&(l=l.toLowerCase()),l}function Bv(a,l){l&&!a.j&&(tn(a),a.i=null,a.g.forEach(function(d,g){var A=g.toLowerCase();g!=A&&(ep(this,g),np(this,A,d))},a)),a.j=l}function zv(a,l){let d=new Bi;if(c.Image){let g=new Image;g.onload=S(nn,d,"TestLoadImage: loaded",!0,l,g),g.onerror=S(nn,d,"TestLoadImage: error",!1,l,g),g.onabort=S(nn,d,"TestLoadImage: abort",!1,l,g),g.ontimeout=S(nn,d,"TestLoadImage: timeout",!1,l,g),c.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=a}else l(!1)}function $v(a,l){let d=new Bi,g=new AbortController,A=setTimeout(()=>{g.abort(),nn(d,"TestPingServer: timeout",!1,l)},1e4);fetch(a,{signal:g.signal}).then(C=>{clearTimeout(A),C.ok?nn(d,"TestPingServer: ok",!0,l):nn(d,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(A),nn(d,"TestPingServer: error",!1,l)})}function nn(a,l,d,g,A){try{A&&(A.onload=null,A.onerror=null,A.onabort=null,A.ontimeout=null),g(d)}catch{}}function Gv(){this.g=new Rv}function Wv(a,l,d){let g=d||"";try{Jf(a,function(A,C){let M=A;h(A)&&(M=su(A)),l.push(g+C+"="+encodeURIComponent(M))})}catch(A){throw l.push(g+"type="+encodeURIComponent("_badmap")),A}}function Ki(a){this.l=a.Ub||null,this.j=a.eb||!1}N(Ki,ou),Ki.prototype.g=function(){return new No(this.l,this.j)},Ki.prototype.i=function(a){return function(){return a}}({});function No(a,l){qe.call(this),this.D=a,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}N(No,qe),r=No.prototype,r.open=function(a,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=l,this.readyState=1,Qi(this)},r.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(l.body=a),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Hi(this)),this.readyState=0},r.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Qi(this)),this.g&&(this.readyState=3,Qi(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;rp(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function rp(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}r.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var l=a.value?a.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!a.done}))&&(this.response=this.responseText+=l)}a.done?Hi(this):Qi(this),this.readyState==3&&rp(this)}},r.Ra=function(a){this.g&&(this.response=this.responseText=a,Hi(this))},r.Qa=function(a){this.g&&(this.response=a,Hi(this))},r.ga=function(){this.g&&Hi(this)};function Hi(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Qi(a)}r.setRequestHeader=function(a,l){this.u.append(a,l)},r.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],l=this.h.entries();for(var d=l.next();!d.done;)d=d.value,a.push(d[0]+": "+d[1]),d=l.next();return a.join(`\r
`)};function Qi(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(No.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function ip(a){let l="";return X(a,function(d,g){l+=g,l+=":",l+=d,l+=`\r
`}),l}function gu(a,l,d){e:{for(g in d){var g=!1;break e}g=!0}g||(d=ip(d),typeof a=="string"?d!=null&&encodeURIComponent(String(d)):ge(a,l,d))}function Ee(a){qe.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}N(Ee,qe);var Kv=/^https?$/i,Hv=["POST","PUT"];r=Ee.prototype,r.Ha=function(a){this.J=a},r.ea=function(a,l,d,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);l=l?l.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():uu.g(),this.v=this.o?Of(this.o):Of(uu),this.g.onreadystatechange=y(this.Ea,this);try{this.B=!0,this.g.open(l,String(a),!0),this.B=!1}catch(C){sp(this,C);return}if(a=d||"",d=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var A in g)d.set(A,g[A]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let C of g.keys())d.set(C,g.get(C));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(d.keys()).find(C=>C.toLowerCase()=="content-type"),A=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(Hv,l,void 0))||g||A||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[C,M]of d)this.g.setRequestHeader(C,M);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{cp(this),this.u=!0,this.g.send(a),this.u=!1}catch(C){sp(this,C)}};function sp(a,l){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=l,a.m=5,op(a),ko(a)}function op(a){a.A||(a.A=!0,He(a,"complete"),He(a,"error"))}r.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,He(this,"complete"),He(this,"abort"),ko(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ko(this,!0)),Ee.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?ap(this):this.bb())},r.bb=function(){ap(this)};function ap(a){if(a.h&&typeof o<"u"&&(!a.v[1]||Ut(a)!=4||a.Z()!=2)){if(a.u&&Ut(a)==4)Cf(a.Ea,0,a);else if(He(a,"readystatechange"),Ut(a)==4){a.h=!1;try{let M=a.Z();e:switch(M){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var d;if(!(d=l)){var g;if(g=M===0){var A=String(a.D).match(Yf)[1]||null;!A&&c.self&&c.self.location&&(A=c.self.location.protocol.slice(0,-1)),g=!Kv.test(A?A.toLowerCase():"")}d=g}if(d)He(a,"complete"),He(a,"success");else{a.m=6;try{var C=2<Ut(a)?a.g.statusText:""}catch{C=""}a.l=C+" ["+a.Z()+"]",op(a)}}finally{ko(a)}}}}function ko(a,l){if(a.g){cp(a);let d=a.g,g=a.v[0]?()=>{}:null;a.g=null,a.v=null,l||He(a,"ready");try{d.onreadystatechange=g}catch{}}}function cp(a){a.I&&(c.clearTimeout(a.I),a.I=null)}r.isActive=function(){return!!this.g};function Ut(a){return a.g?a.g.readyState:0}r.Z=function(){try{return 2<Ut(this)?this.g.status:-1}catch{return-1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.Oa=function(a){if(this.g){var l=this.g.responseText;return a&&l.indexOf(a)==0&&(l=l.substring(a.length)),Sv(l)}};function up(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Qv(a){let l={};a=(a.g&&2<=Ut(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<a.length;g++){if(z(a[g]))continue;var d=E(a[g]);let A=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let C=l[A]||[];l[A]=C,C.push(d)}b(l,function(g){return g.join(", ")})}r.Ba=function(){return this.m},r.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ji(a,l,d){return d&&d.internalChannelParams&&d.internalChannelParams[a]||l}function lp(a){this.Aa=0,this.i=[],this.j=new Bi,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ji("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ji("baseRetryDelayMs",5e3,a),this.cb=Ji("retryDelaySeedMs",1e4,a),this.Wa=Ji("forwardChannelMaxRetries",2,a),this.wa=Ji("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Gf(a&&a.concurrentRequestLimit),this.Da=new Gv,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}r=lp.prototype,r.la=8,r.G=1,r.connect=function(a,l,d,g){Qe(0),this.W=a,this.H=l||{},d&&g!==void 0&&(this.H.OSID=d,this.H.OAID=g),this.F=this.X,this.I=vp(this,null,this.W),xo(this)};function _u(a){if(hp(a),a.G==3){var l=a.U++,d=Ft(a.I);if(ge(d,"SID",a.K),ge(d,"RID",l),ge(d,"TYPE","terminate"),Yi(a,d),l=new en(a,a.j,l),l.L=2,l.v=Do(Ft(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=l.v,d=!0),d||(l.g=Ip(l.j,null),l.g.ea(l.v)),l.F=Date.now(),Ro(l)}yp(a)}function Oo(a){a.g&&(vu(a),a.g.cancel(),a.g=null)}function hp(a){Oo(a),a.u&&(c.clearTimeout(a.u),a.u=null),Vo(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function xo(a){if(!Wf(a.h)&&!a.s){a.s=!0;var l=a.Ga;P||te(),k||(P(),k=!0),F.add(l,a),a.B=0}}function Jv(a,l){return Kf(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=l.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=ji(y(a.Ga,a,l),_p(a,a.B)),a.B++,!0)}r.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;let A=new en(this,this.j,a),C=this.o;if(this.S&&(C?(C=f(C),I(C,this.S)):C=this.S),this.m!==null||this.O||(A.H=C,C=null),this.P)e:{for(var l=0,d=0;d<this.i.length;d++){t:{var g=this.i[d];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(l+=g,4096<l){l=d;break e}if(l===4096||d===this.i.length-1){l=d+1;break e}}l=1e3}else l=1e3;l=fp(this,A,l),d=Ft(this.I),ge(d,"RID",a),ge(d,"CVER",22),this.D&&ge(d,"X-HTTP-Session-Id",this.D),Yi(this,d),C&&(this.O?l="headers="+encodeURIComponent(String(ip(C)))+"&"+l:this.m&&gu(d,this.m,C)),mu(this.h,A),this.Ua&&ge(d,"TYPE","init"),this.P?(ge(d,"$req",l),ge(d,"SID","null"),A.T=!0,hu(A,d,null)):hu(A,d,l),this.G=2}}else this.G==3&&(a?dp(this,a):this.i.length==0||Wf(this.h)||dp(this))};function dp(a,l){var d;l?d=l.l:d=a.U++;let g=Ft(a.I);ge(g,"SID",a.K),ge(g,"RID",d),ge(g,"AID",a.T),Yi(a,g),a.m&&a.o&&gu(g,a.m,a.o),d=new en(a,a.j,d,a.B+1),a.m===null&&(d.H=a.o),l&&(a.i=l.D.concat(a.i)),l=fp(a,d,1e3),d.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),mu(a.h,d),hu(d,g,l)}function Yi(a,l){a.H&&X(a.H,function(d,g){ge(l,g,d)}),a.l&&Jf({},function(d,g){ge(l,g,d)})}function fp(a,l,d){d=Math.min(a.i.length,d);var g=a.l?y(a.l.Na,a.l,a):null;e:{var A=a.i;let C=-1;for(;;){let M=["count="+d];C==-1?0<d?(C=A[0].g,M.push("ofs="+C)):C=0:M.push("ofs="+C);let de=!0;for(let Fe=0;Fe<d;Fe++){let ce=A[Fe].g,je=A[Fe].map;if(ce-=C,0>ce)C=Math.max(0,A[Fe].g-100),de=!1;else try{Wv(je,M,"req"+ce+"_")}catch{g&&g(je)}}if(de){g=M.join("&");break e}}}return a=a.i.splice(0,d),l.D=a,g}function pp(a){if(!a.g&&!a.u){a.Y=1;var l=a.Fa;P||te(),k||(P(),k=!0),F.add(l,a),a.v=0}}function yu(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=ji(y(a.Fa,a),_p(a,a.v)),a.v++,!0)}r.Fa=function(){if(this.u=null,mp(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=ji(y(this.ab,this),a)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Qe(10),Oo(this),mp(this))};function vu(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function mp(a){a.g=new en(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var l=Ft(a.qa);ge(l,"RID","rpc"),ge(l,"SID",a.K),ge(l,"AID",a.T),ge(l,"CI",a.F?"0":"1"),!a.F&&a.ja&&ge(l,"TO",a.ja),ge(l,"TYPE","xmlhttp"),Yi(a,l),a.m&&a.o&&gu(l,a.m,a.o),a.L&&(a.g.I=a.L);var d=a.g;a=a.ia,d.L=1,d.v=Do(Ft(l)),d.m=null,d.P=!0,Bf(d,a)}r.Za=function(){this.C!=null&&(this.C=null,Oo(this),yu(this),Qe(19))};function Vo(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function gp(a,l){var d=null;if(a.g==l){Vo(a),vu(a),a.g=null;var g=2}else if(pu(a.h,l))d=l.D,Hf(a.h,l),g=1;else return;if(a.G!=0){if(l.o)if(g==1){d=l.m?l.m.length:0,l=Date.now()-l.F;var A=a.B;g=bo(),He(g,new Ff(g,d)),xo(a)}else pp(a);else if(A=l.s,A==3||A==0&&0<l.X||!(g==1&&Jv(a,l)||g==2&&yu(a)))switch(d&&0<d.length&&(l=a.h,l.i=l.i.concat(d)),A){case 1:Qn(a,5);break;case 4:Qn(a,10);break;case 3:Qn(a,6);break;default:Qn(a,2)}}}function _p(a,l){let d=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(d*=2),d*l}function Qn(a,l){if(a.j.info("Error code "+l),l==2){var d=y(a.fb,a),g=a.Xa;let A=!g;g=new Hn(g||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Po(g,"https"),Do(g),A?zv(g.toString(),d):$v(g.toString(),d)}else Qe(2);a.G=0,a.l&&a.l.sa(l),yp(a),hp(a)}r.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Qe(2)):(this.j.info("Failed to ping google.com"),Qe(1))};function yp(a){if(a.G=0,a.ka=[],a.l){let l=Qf(a.h);(l.length!=0||a.i.length!=0)&&(O(a.ka,l),O(a.ka,a.i),a.h.i.length=0,V(a.i),a.i.length=0),a.l.ra()}}function vp(a,l,d){var g=d instanceof Hn?Ft(d):new Hn(d);if(g.g!="")l&&(g.g=l+"."+g.g),Co(g,g.s);else{var A=c.location;g=A.protocol,l=l?l+"."+A.hostname:A.hostname,A=+A.port;var C=new Hn(null);g&&Po(C,g),l&&(C.g=l),A&&Co(C,A),d&&(C.l=d),g=C}return d=a.D,l=a.ya,d&&l&&ge(g,d,l),ge(g,"VER",a.la),Yi(a,g),g}function Ip(a,l,d){if(l&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=a.Ca&&!a.pa?new Ee(new Ki({eb:d})):new Ee(a.pa),l.Ha(a.J),l}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function wp(){}r=wp.prototype,r.ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){};function Lo(){}Lo.prototype.g=function(a,l){return new nt(a,l)};function nt(a,l){qe.call(this),this.g=new lp(l),this.l=a,this.h=l&&l.messageUrlParams||null,a=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(a?a["X-WebChannel-Content-Type"]=l.messageContentType:a={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(a?a["X-WebChannel-Client-Profile"]=l.va:a={"X-WebChannel-Client-Profile":l.va}),this.g.S=a,(a=l&&l.Sb)&&!z(a)&&(this.g.m=a),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!z(l)&&(this.g.D=l,a=this.h,a!==null&&l in a&&(a=this.h,l in a&&delete a[l])),this.j=new Or(this)}N(nt,qe),nt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},nt.prototype.close=function(){_u(this.g)},nt.prototype.o=function(a){var l=this.g;if(typeof a=="string"){var d={};d.__data__=a,a=d}else this.u&&(d={},d.__data__=su(a),a=d);l.i.push(new Ov(l.Ya++,a)),l.G==3&&xo(l)},nt.prototype.N=function(){this.g.l=null,delete this.j,_u(this.g),delete this.g,nt.aa.N.call(this)};function Ep(a){au.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var l=a.__sm__;if(l){e:{for(let d in l){a=d;break e}a=void 0}(this.i=a)&&(a=this.i,l=l!==null&&a in l?l[a]:void 0),this.data=l}else this.data=a}N(Ep,au);function Tp(){cu.call(this),this.status=1}N(Tp,cu);function Or(a){this.g=a}N(Or,wp),Or.prototype.ua=function(){He(this.g,"a")},Or.prototype.ta=function(a){He(this.g,new Ep(a))},Or.prototype.sa=function(a){He(this.g,new Tp)},Or.prototype.ra=function(){He(this.g,"b")},Lo.prototype.createWebChannel=Lo.prototype.g,nt.prototype.send=nt.prototype.o,nt.prototype.open=nt.prototype.m,nt.prototype.close=nt.prototype.close,Rl=Gt.createWebChannelTransport=function(){return new Lo},Sl=Gt.getStatEventTarget=function(){return bo()},Al=Gt.Event=Wn,va=Gt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Ao.NO_ERROR=0,Ao.TIMEOUT=8,Ao.HTTP_ERROR=6,_s=Gt.ErrorCode=Ao,Uf.COMPLETE="complete",bl=Gt.EventType=Uf,xf.EventType=Ui,Ui.OPEN="a",Ui.CLOSE="b",Ui.ERROR="c",Ui.MESSAGE="d",qe.prototype.listen=qe.prototype.K,zr=Gt.WebChannel=xf,DE=Gt.FetchXmlHttpFactory=Ki,Ee.prototype.listenOnce=Ee.prototype.L,Ee.prototype.getLastError=Ee.prototype.Ka,Ee.prototype.getLastErrorCode=Ee.prototype.Ba,Ee.prototype.getStatus=Ee.prototype.Z,Ee.prototype.getResponseJson=Ee.prototype.Oa,Ee.prototype.getResponseText=Ee.prototype.oa,Ee.prototype.send=Ee.prototype.ea,Ee.prototype.setWithCredentials=Ee.prototype.Ha,Tl=Gt.XhrIo=Ee}).apply(typeof ya<"u"?ya:typeof self<"u"?self:typeof window<"u"?window:{});var Bm="@firebase/firestore",zm="4.8.0";var Pe=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Pe.UNAUTHENTICATED=new Pe(null),Pe.GOOGLE_CREDENTIALS=new Pe("google-credentials-uid"),Pe.FIRST_PARTY=new Pe("first-party-uid"),Pe.MOCK_USER=new Pe("mock-user");var Di="11.10.0";var _r=new rn("@firebase/firestore");function Jr(){return _r.logLevel}function x(r,...e){if(_r.logLevel<=se.DEBUG){let t=e.map(jd);_r.debug(`Firestore (${Di}): ${r}`,...t)}}function be(r,...e){if(_r.logLevel<=se.ERROR){let t=e.map(jd);_r.error(`Firestore (${Di}): ${r}`,...t)}}function Ht(r,...e){if(_r.logLevel<=se.WARN){let t=e.map(jd);_r.warn(`Firestore (${Di}): ${r}`,...t)}}function jd(r){if(typeof r=="string")return r;try{return function(t){return JSON.stringify(t)}(r)}catch{return r}}function B(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,i_(r,n,t)}function i_(r,e,t){let n=`FIRESTORE (${Di}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw be(n),new Error(n)}function G(r,e,t,n){let i="Unexpected state";typeof t=="string"?i=t:n=t,r||i_(e,i,n)}function $(r,e){return r}var D={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},L=class extends rt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var dt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var Oa=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Vl=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Pe.UNAUTHENTICATED))}shutdown(){}},Ll=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},Ml=class{constructor(e){this.t=e,this.currentUser=Pe.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){G(this.o===void 0,42304);let n=this.i,i=u=>this.i!==n?(n=this.i,t(u)):Promise.resolve(),s=new dt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new dt,e.enqueueRetryable(()=>i(this.currentUser))};let o=()=>{let u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},c=u=>{x("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(x("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new dt)}},0),o()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.i!==e?(x("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(G(typeof n.accessToken=="string",31837,{l:n}),new Oa(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return G(e===null||typeof e=="string",2055,{h:e}),new Pe(e)}},Fl=class{constructor(e,t,n){this.P=e,this.T=t,this.I=n,this.type="FirstParty",this.user=Pe.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Ul=class{constructor(e,t,n){this.P=e,this.T=t,this.I=n}getToken(){return Promise.resolve(new Fl(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(Pe.FIRST_PARTY))}shutdown(){}invalidateToken(){}},xa=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},ql=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,it(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){G(this.o===void 0,3512);let n=s=>{s.error!=null&&x("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let o=s.token!==this.m;return this.m=s.token,x("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>n(s))};let i=s=>{x("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):x("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new xa(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(G(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new xa(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function NE(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}function s_(){return new TextEncoder}var Os=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let i=NE(40);for(let s=0;s<i.length;++s)n.length<20&&i[s]<t&&(n+=e.charAt(i[s]%62))}return n}};function ee(r,e){return r<e?-1:r>e?1:0}function jl(r,e){let t=0;for(;t<r.length&&t<e.length;){let n=r.codePointAt(t),i=e.codePointAt(t);if(n!==i){if(n<128&&i<128)return ee(n,i);{let s=s_(),o=kE(s.encode($m(r,t)),s.encode($m(e,t)));return o!==0?o:ee(n,i)}}t+=n>65535?2:1}return ee(r.length,e.length)}function $m(r,e){return r.codePointAt(e)>65535?r.substring(e,e+2):r.substring(e,e+1)}function kE(r,e){for(let t=0;t<r.length&&t<e.length;++t)if(r[t]!==e[t])return ee(r[t],e[t]);return ee(r.length,e.length)}function oi(r,e,t){return r.length===e.length&&r.every((n,i)=>t(n,e[i]))}function o_(r){return r+"\0"}var Gm="__name__",Va=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&B(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&B(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let i=0;i<n;i++){let s=r.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return ee(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),i=r.isNumericId(t);return n&&!i?-1:!n&&i?1:n&&i?r.extractNumericId(e).compare(r.extractNumericId(t)):jl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return $t.fromString(e.substring(4,e.length-2))}},ue=class r extends Va{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new L(D.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(i=>i.length>0))}return new r(t)}static emptyPath(){return new r([])}},OE=/^[_a-zA-Z][_a-zA-Z0-9]*$/,xe=class r extends Va{construct(e,t,n){return new r(e,t,n)}static isValidIdentifier(e){return OE.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),r.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Gm}static keyField(){return new r([Gm])}static fromServerFormat(e){let t=[],n="",i=0,s=()=>{if(n.length===0)throw new L(D.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},o=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new L(D.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new L(D.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,i+=2}else c==="`"?(o=!o,i++):c!=="."||o?(n+=c,i++):(s(),i++)}if(s(),o)throw new L(D.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new r(t)}static emptyPath(){return new r([])}};var U=class r{constructor(e){this.path=e}static fromPath(e){return new r(ue.fromString(e))}static fromName(e){return new r(ue.fromString(e).popFirst(5))}static empty(){return new r(ue.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ue.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ue.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new ue(e.slice()))}};function a_(r,e,t){if(!t)throw new L(D.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function xE(r,e,t,n){if(e===!0&&n===!0)throw new L(D.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function Wm(r){if(!U.isDocumentKey(r))throw new L(D.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function Km(r){if(U.isDocumentKey(r))throw new L(D.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function c_(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function Oc(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=function(n){return n.constructor?n.constructor.name:null}(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":B(12329,{type:typeof r})}function et(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new L(D.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Oc(r);throw new L(D.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}function VE(r,e){if(e<=0)throw new L(D.INVALID_ARGUMENT,`Function ${r}() requires a positive number, but it was: ${e}.`)}function Ce(r,e){let t={typeString:r};return e&&(t.value=e),t}function so(r,e){if(!c_(r))throw new L(D.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let i=e[n].typeString,s="value"in e[n]?{value:e[n].value}:void 0;if(!(n in r)){t=`JSON missing required field: '${n}'`;break}let o=r[n];if(i&&typeof o!==i){t=`JSON field '${n}' must be a ${i}.`;break}if(s!==void 0&&o!==s.value){t=`Expected '${n}' field to equal '${s.value}'`;break}}if(t)throw new L(D.INVALID_ARGUMENT,t);return!0}var Hm=-62135596800,Qm=1e6,fe=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*Qm);return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new L(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new L(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Hm)throw new L(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new L(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Qm}_compareTo(e){return this.seconds===e.seconds?ee(this.nanoseconds,e.nanoseconds):ee(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(so(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Hm;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};fe._jsonSchemaVersion="firestore/timestamp/1.0",fe._jsonSchema={type:Ce("string",fe._jsonSchemaVersion),seconds:Ce("number"),nanoseconds:Ce("number")};var K=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new fe(0,0))}static max(){return new r(new fe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var ai=-1,ci=class{constructor(e,t,n,i){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=i}};function Bl(r){return r.fields.find(e=>e.kind===2)}function or(r){return r.fields.filter(e=>e.kind!==2)}ci.UNKNOWN_ID=-1;var ni=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var xs=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,ft.min())}};function u_(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,i=K.fromTimestamp(n===1e9?new fe(t+1,0):new fe(t,n));return new ft(i,U.empty(),e)}function l_(r){return new ft(r.readTime,r.key,ai)}var ft=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(K.min(),U.empty(),ai)}static max(){return new r(K.max(),U.empty(),ai)}};function Bd(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=U.comparator(r.documentKey,e.documentKey),t!==0?t:ee(r.largestBatchId,e.largestBatchId))}var h_="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",La=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function Vn(r){if(r.code!==D.FAILED_PRECONDITION||r.message!==h_)throw r;x("LocalStore","Unexpectedly lost primary lease")}var R=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&B(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(n,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(n,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let i=0,s=0,o=!1;e.forEach(c=>{++i,c.next(()=>{++s,o&&s===i&&t()},u=>n(u))}),o=!0,s===i&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(i=>i?r.resolve(i):n());return t}static forEach(e,t){let n=[];return e.forEach((i,s)=>{n.push(t.call(this,i,s))}),this.waitFor(n)}static mapArray(e,t){return new r((n,i)=>{let s=e.length,o=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next(p=>{o[h]=p,++c,c===s&&n(o)},p=>i(p))}})}static doWhile(e,t){return new r((n,i)=>{let s=()=>{e()===!0?t().next(()=>{s()},i):n()};s()})}};var st="SimpleDb",Ma=class r{static open(e,t,n,i){try{return new r(t,e.transaction(i,n))}catch(s){throw new pr(t,s)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.S=new dt,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{t.error?this.S.reject(new pr(e,t.error)):this.S.resolve()},this.transaction.onerror=n=>{let i=zd(n.target.error);this.S.reject(new pr(e,i))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(x(st,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}v(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new $l(t)}},ui=class r{static delete(e){return x(st,"Removing database:",e),cr(bu().indexedDB.deleteDatabase(e)).toPromise()}static C(){if(!jo())return!1;if(r.F())return!0;let e=ke(),t=r.M(e),n=0<t&&t<10,i=d_(e),s=0<i&&i<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||s)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.O)==="YES"}static N(e,t){return e.store(t)}static M(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.B=n,this.L=null,r.M(ke())===12.2&&be("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async k(e){return this.db||(x(st,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let i=indexedDB.open(this.name,this.version);i.onsuccess=s=>{let o=s.target.result;t(o)},i.onblocked=()=>{n(new pr(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},i.onerror=s=>{let o=s.target.error;o.name==="VersionError"?n(new L(D.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?n(new L(D.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):n(new pr(e,o))},i.onupgradeneeded=s=>{x(st,'Database "'+this.name+'" requires upgrade from version:',s.oldVersion);let o=s.target.result;if(this.L!==null&&this.L!==s.oldVersion)throw new Error(`refusing to open IndexedDB database due to potential corruption of the IndexedDB database data; this corruption could be caused by clicking the "clear site data" button in a web browser; try reloading the web page to re-initialize the IndexedDB database: lastClosedDbVersion=${this.L}, event.oldVersion=${s.oldVersion}, event.newVersion=${s.newVersion}, db.version=${o.version}`);this.B.q(o,i.transaction,s.oldVersion,this.version).next(()=>{x(st,"Database upgrade to version "+this.version+" complete")})}}),this.db.addEventListener("close",t=>{let n=t.target;this.L=n.version},{passive:!0})),this.db.addEventListener("versionchange",t=>{var n;t.newVersion===null&&(Ht('Received "versionchange" event with newVersion===null; notifying the registered DatabaseDeletedListener, if any'),(n=this.databaseDeletedListener)===null||n===void 0||n.call(this))},{passive:!0}),this.db}setDatabaseDeletedListener(e){if(this.databaseDeletedListener)throw new Error("setDatabaseDeletedListener() may only be called once, and it has already been called");this.databaseDeletedListener=e}async runTransaction(e,t,n,i){let s=t==="readonly",o=0;for(;;){++o;try{this.db=await this.k(e);let c=Ma.open(this.db,e,s?"readonly":"readwrite",n),u=i(c).next(h=>(c.v(),h)).catch(h=>(c.abort(h),R.reject(h))).toPromise();return u.catch(()=>{}),await c.D,u}catch(c){let u=c,h=u.name!=="FirebaseError"&&o<3;if(x(st,"Transaction failed with error:",u.message,"Retrying:",h),this.close(),!h)return Promise.reject(u)}}}close(){this.db&&this.db.close(),this.db=void 0}};function d_(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var zl=class{constructor(e){this.$=e,this.U=!1,this.K=null}get isDone(){return this.U}get W(){return this.K}set cursor(e){this.$=e}done(){this.U=!0}G(e){this.K=e}delete(){return cr(this.$.delete())}},pr=class extends L{constructor(e,t){super(D.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function Ln(r){return r.name==="IndexedDbTransactionError"}var $l=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(x(st,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(x(st,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),cr(n)}add(e){return x(st,"ADD",this.store.name,e,e),cr(this.store.add(e))}get(e){return cr(this.store.get(e)).next(t=>(t===void 0&&(t=null),x(st,"GET",this.store.name,e,t),t))}delete(e){return x(st,"DELETE",this.store.name,e),cr(this.store.delete(e))}count(){return x(st,"COUNT",this.store.name),cr(this.store.count())}j(e,t){let n=this.options(e,t),i=n.index?this.store.index(n.index):this.store;if(typeof i.getAll=="function"){let s=i.getAll(n.range);return new R((o,c)=>{s.onerror=u=>{c(u.target.error)},s.onsuccess=u=>{o(u.target.result)}})}{let s=this.cursor(n),o=[];return this.J(s,(c,u)=>{o.push(u)}).next(()=>o)}}H(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new R((i,s)=>{n.onerror=o=>{s(o.target.error)},n.onsuccess=o=>{i(o.target.result)}})}Y(e,t){x(st,"DELETE ALL",this.store.name);let n=this.options(e,t);n.Z=!1;let i=this.cursor(n);return this.J(i,(s,o,c)=>c.delete())}X(e,t){let n;t?n=e:(n={},t=e);let i=this.cursor(n);return this.J(i,t)}ee(e){let t=this.cursor({});return new R((n,i)=>{t.onerror=s=>{let o=zd(s.target.error);i(o)},t.onsuccess=s=>{let o=s.target.result;o?e(o.primaryKey,o.value).next(c=>{c?o.continue():n()}):n()}})}J(e,t){let n=[];return new R((i,s)=>{e.onerror=o=>{s(o.target.error)},e.onsuccess=o=>{let c=o.target.result;if(!c)return void i();let u=new zl(c),h=t(c.primaryKey,c.value,u);if(h instanceof R){let p=h.catch(m=>(u.done(),R.reject(m)));n.push(p)}u.isDone?i():u.W===null?c.continue():c.continue(u.W)}}).next(()=>R.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e.Z?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function cr(r){return new R((e,t)=>{r.onsuccess=n=>{let i=n.target.result;e(i)},r.onerror=n=>{let i=zd(n.target.error);t(i)}})}var Jm=!1;function zd(r){let e=ui.M(ke());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new L("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Jm||(Jm=!0,setTimeout(()=>{throw n},0)),n}}return r}var bs="IndexBackfiller",Gl=class{constructor(e,t){this.asyncQueue=e,this.te=t,this.task=null}start(){this.ne(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}ne(e){x(bs,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.te.re();x(bs,`Documents written: ${t}`)}catch(t){Ln(t)?x(bs,"Ignoring IndexedDB error during index backfill: ",t):await Vn(t)}await this.ne(6e4)})}},Wl=class{constructor(e,t){this.localStore=e,this.persistence=t}async re(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.ie(t,e))}ie(e,t){let n=new Set,i=t,s=!0;return R.doWhile(()=>s===!0&&i>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!n.has(o))return x(bs,`Processing collection: ${o}`),this.se(e,o,i).next(c=>{i-=c,n.add(o)});s=!1})).next(()=>t-i)}se(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(i=>this.localStore.localDocuments.getNextDocuments(e,t,i,n).next(s=>{let o=s.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this.oe(i,s)).next(c=>(x(bs,`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c))).next(()=>o.size)}))}oe(e,t){let n=e;return t.changes.forEach((i,s)=>{let o=l_(s);Bd(o,n)>0&&(n=o)}),new ft(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};var Ge=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this._e(n),this.ae=n=>t.writeSequenceNumber(n))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};Ge.ue=-1;var mr=-1;function oo(r){return r==null}function Vs(r){return r===0&&1/r==-1/0}function f_(r){return typeof r=="number"&&Number.isInteger(r)&&!Vs(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}var Fa="";function We(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=Ym(e)),e=LE(r.get(t),e);return Ym(e)}function LE(r,e){let t=e,n=r.length;for(let i=0;i<n;i++){let s=r.charAt(i);switch(s){case"\0":t+="";break;case Fa:t+="";break;default:t+=s}}return t}function Ym(r){return r+Fa+""}function Ct(r){let e=r.length;if(G(e>=2,64408,{path:r}),e===2)return G(r.charAt(0)===Fa&&r.charAt(1)==="",56145,{path:r}),ue.emptyPath();let t=e-2,n=[],i="";for(let s=0;s<e;){let o=r.indexOf(Fa,s);switch((o<0||o>t)&&B(50515,{path:r}),r.charAt(o+1)){case"":let c=r.substring(s,o),u;i.length===0?u=c:(i+=c,u=i,i=""),n.push(u);break;case"":i+=r.substring(s,o),i+="\0";break;case"":i+=r.substring(s,o+1);break;default:B(61167,{path:r})}s=o+2}return new ue(n)}var ar="remoteDocuments",ao="owner",$r="owner",Ls="mutationQueues",ME="userId",vt="mutations",Xm="batchId",dr="userMutationsIndex",Zm=["userId","batchId"];function Aa(r,e){return[r,We(e)]}function p_(r,e,t){return[r,We(e),t]}var FE={},li="documentMutations",Ua="remoteDocumentsV14",UE=["prefixPath","collectionGroup","readTime","documentId"],Sa="documentKeyIndex",qE=["prefixPath","collectionGroup","documentId"],m_="collectionGroupIndex",jE=["collectionGroup","readTime","prefixPath","documentId"],Ms="remoteDocumentGlobal",Kl="remoteDocumentGlobalKey",hi="targets",g_="queryTargetsIndex",BE=["canonicalId","targetId"],di="targetDocuments",zE=["targetId","path"],$d="documentTargetsIndex",$E=["path","targetId"],qa="targetGlobalKey",gr="targetGlobal",Fs="collectionParents",GE=["collectionId","parent"],fi="clientMetadata",WE="clientId",xc="bundles",KE="bundleId",Vc="namedQueries",HE="name",Gd="indexConfiguration",QE="indexId",Hl="collectionGroupIndex",JE="collectionGroup",As="indexState",YE=["indexId","uid"],__="sequenceNumberIndex",XE=["uid","sequenceNumber"],Ss="indexEntries",ZE=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],y_="documentKeyIndex",eT=["indexId","uid","orderedDocumentKey"],Lc="documentOverlays",tT=["userId","collectionPath","documentId"],Ql="collectionPathOverlayIndex",nT=["userId","collectionPath","largestBatchId"],v_="collectionGroupOverlayIndex",rT=["userId","collectionGroup","largestBatchId"],Wd="globals",iT="name",I_=[Ls,vt,li,ar,hi,ao,gr,di,fi,Ms,Fs,xc,Vc],sT=[...I_,Lc],w_=[Ls,vt,li,Ua,hi,ao,gr,di,fi,Ms,Fs,xc,Vc,Lc],E_=w_,Kd=[...E_,Gd,As,Ss],oT=Kd,T_=[...Kd,Wd],aT=T_;var Us=class extends La{constructor(e,t){super(),this.ce=e,this.currentSequenceNumber=t}};function Le(r,e){let t=$(r);return ui.N(t.ce,e)}function eg(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function Mn(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function b_(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}var _e=class r{constructor(e,t){this.comparator=e,this.root=t||Nt.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Nt.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Nt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let i=this.comparator(e,n.key);if(i===0)return t+n.left.size;i<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ti(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ti(this.root,e,this.comparator,!1)}getReverseIterator(){return new ti(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ti(this.root,e,this.comparator,!0)}},ti=class{constructor(e,t,n,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?n(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Nt=class r{constructor(e,t,n,i,s){this.key=e,this.value=t,this.color=n??r.RED,this.left=i??r.EMPTY,this.right=s??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,i,s){return new r(e??this.key,t??this.value,n??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let i=this,s=n(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,n),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,n)),i.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return r.EMPTY;n=i.right.min(),i=i.copy(n.key,n.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw B(43730,{key:this.key,value:this.value});if(this.right.isRed())throw B(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw B(27949);return e+(this.isRed()?0:1)}};Nt.EMPTY=null,Nt.RED=!0,Nt.BLACK=!1;Nt.EMPTY=new class{constructor(){this.size=0}get key(){throw B(57766)}get value(){throw B(16141)}get color(){throw B(16727)}get left(){throw B(29726)}get right(){throw B(36894)}copy(e,t,n,i,s){return this}insert(e,t,n){return new Nt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var he=class r{constructor(e){this.comparator=e,this.data=new _e(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let i=n.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new ja(this.data.getIterator())}getIteratorFrom(e){return new ja(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=n.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},ja=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function Gr(r){return r.hasNext()?r.getNext():void 0}var ot=class r{constructor(e){this.fields=e,e.sort(xe.comparator)}static empty(){return new r([])}unionWith(e){let t=new he(xe.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return oi(this.fields,e.fields,(t,n)=>t.isEqual(n))}};var Ba=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Ne=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Ba("Invalid base64 string: "+s):s}}(e);return new r(t)}static fromUint8Array(e){let t=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ee(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ne.EMPTY_BYTE_STRING=new Ne("");var cT=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Qt(r){if(G(!!r,39018),typeof r=="string"){let e=0,t=cT.exec(r);if(G(!!t,46558,{timestamp:r}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:ve(r.seconds),nanos:ve(r.nanos)}}function ve(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Jt(r){return typeof r=="string"?Ne.fromBase64String(r):Ne.fromUint8Array(r)}var A_="server_timestamp",S_="__type__",R_="__previous_value__",P_="__local_write_time__";function Hd(r){var e,t;return((t=(((e=r==null?void 0:r.mapValue)===null||e===void 0?void 0:e.fields)||{})[S_])===null||t===void 0?void 0:t.stringValue)===A_}function Mc(r){let e=r.mapValue.fields[R_];return Hd(e)?Mc(e):e}function qs(r){let e=Qt(r.mapValue.fields[P_].timestampValue);return new fe(e.seconds,e.nanos)}var Jl=class{constructor(e,t,n,i,s,o,c,u,h,p){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=p}},za="(default)",pi=class r{constructor(e,t){this.projectId=e,this.database=t||za}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===za}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};var Qd="__type__",C_="__max__",mn={mapValue:{fields:{__type__:{stringValue:C_}}}},Jd="__vector__",mi="value",Ra={nullValue:"NULL_VALUE"};function En(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?Hd(r)?4:D_(r)?9007199254740991:Fc(r)?10:11:B(28295,{value:r})}function kt(r,e){if(r===e)return!0;let t=En(r);if(t!==En(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===e.booleanValue;case 4:return qs(r).isEqual(qs(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let o=Qt(i.timestampValue),c=Qt(s.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(r,e);case 5:return r.stringValue===e.stringValue;case 6:return function(i,s){return Jt(i.bytesValue).isEqual(Jt(s.bytesValue))}(r,e);case 7:return r.referenceValue===e.referenceValue;case 8:return function(i,s){return ve(i.geoPointValue.latitude)===ve(s.geoPointValue.latitude)&&ve(i.geoPointValue.longitude)===ve(s.geoPointValue.longitude)}(r,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return ve(i.integerValue)===ve(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let o=ve(i.doubleValue),c=ve(s.doubleValue);return o===c?Vs(o)===Vs(c):isNaN(o)&&isNaN(c)}return!1}(r,e);case 9:return oi(r.arrayValue.values||[],e.arrayValue.values||[],kt);case 10:case 11:return function(i,s){let o=i.mapValue.fields||{},c=s.mapValue.fields||{};if(eg(o)!==eg(c))return!1;for(let u in o)if(o.hasOwnProperty(u)&&(c[u]===void 0||!kt(o[u],c[u])))return!1;return!0}(r,e);default:return B(52216,{left:r})}}function js(r,e){return(r.values||[]).find(t=>kt(t,e))!==void 0}function Tn(r,e){if(r===e)return 0;let t=En(r),n=En(e);if(t!==n)return ee(t,n);switch(t){case 0:case 9007199254740991:return 0;case 1:return ee(r.booleanValue,e.booleanValue);case 2:return function(s,o){let c=ve(s.integerValue||s.doubleValue),u=ve(o.integerValue||o.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(r,e);case 3:return tg(r.timestampValue,e.timestampValue);case 4:return tg(qs(r),qs(e));case 5:return jl(r.stringValue,e.stringValue);case 6:return function(s,o){let c=Jt(s),u=Jt(o);return c.compareTo(u)}(r.bytesValue,e.bytesValue);case 7:return function(s,o){let c=s.split("/"),u=o.split("/");for(let h=0;h<c.length&&h<u.length;h++){let p=ee(c[h],u[h]);if(p!==0)return p}return ee(c.length,u.length)}(r.referenceValue,e.referenceValue);case 8:return function(s,o){let c=ee(ve(s.latitude),ve(o.latitude));return c!==0?c:ee(ve(s.longitude),ve(o.longitude))}(r.geoPointValue,e.geoPointValue);case 9:return ng(r.arrayValue,e.arrayValue);case 10:return function(s,o){var c,u,h,p;let m=s.fields||{},y=o.fields||{},S=(c=m[mi])===null||c===void 0?void 0:c.arrayValue,N=(u=y[mi])===null||u===void 0?void 0:u.arrayValue,V=ee(((h=S==null?void 0:S.values)===null||h===void 0?void 0:h.length)||0,((p=N==null?void 0:N.values)===null||p===void 0?void 0:p.length)||0);return V!==0?V:ng(S,N)}(r.mapValue,e.mapValue);case 11:return function(s,o){if(s===mn.mapValue&&o===mn.mapValue)return 0;if(s===mn.mapValue)return 1;if(o===mn.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=o.fields||{},p=Object.keys(h);u.sort(),p.sort();for(let m=0;m<u.length&&m<p.length;++m){let y=jl(u[m],p[m]);if(y!==0)return y;let S=Tn(c[u[m]],h[p[m]]);if(S!==0)return S}return ee(u.length,p.length)}(r.mapValue,e.mapValue);default:throw B(23264,{le:t})}}function tg(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return ee(r,e);let t=Qt(r),n=Qt(e),i=ee(t.seconds,n.seconds);return i!==0?i:ee(t.nanos,n.nanos)}function ng(r,e){let t=r.values||[],n=e.values||[];for(let i=0;i<t.length&&i<n.length;++i){let s=Tn(t[i],n[i]);if(s)return s}return ee(t.length,n.length)}function gi(r){return Yl(r)}function Yl(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?function(t){let n=Qt(t);return`time(${n.seconds},${n.nanos})`}(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?function(t){return Jt(t).toBase64()}(r.bytesValue):"referenceValue"in r?function(t){return U.fromName(t).toString()}(r.referenceValue):"geoPointValue"in r?function(t){return`geo(${t.latitude},${t.longitude})`}(r.geoPointValue):"arrayValue"in r?function(t){let n="[",i=!0;for(let s of t.values||[])i?i=!1:n+=",",n+=Yl(s);return n+"]"}(r.arrayValue):"mapValue"in r?function(t){let n=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let o of n)s?s=!1:i+=",",i+=`${o}:${Yl(t.fields[o])}`;return i+"}"}(r.mapValue):B(61005,{value:r})}function Pa(r){switch(En(r)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Mc(r);return e?16+Pa(e):16;case 5:return 2*r.stringValue.length;case 6:return Jt(r.bytesValue).approximateByteSize();case 7:return r.referenceValue.length;case 9:return function(n){return(n.values||[]).reduce((i,s)=>i+Pa(s),0)}(r.arrayValue);case 10:case 11:return function(n){let i=0;return Mn(n.fields,(s,o)=>{i+=s.length+Pa(o)}),i}(r.mapValue);default:throw B(13486,{value:r})}}function Bs(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function Xl(r){return!!r&&"integerValue"in r}function zs(r){return!!r&&"arrayValue"in r}function rg(r){return!!r&&"nullValue"in r}function ig(r){return!!r&&"doubleValue"in r&&isNaN(Number(r.doubleValue))}function Ca(r){return!!r&&"mapValue"in r}function Fc(r){var e,t;return((t=(((e=r==null?void 0:r.mapValue)===null||e===void 0?void 0:e.fields)||{})[Qd])===null||t===void 0?void 0:t.stringValue)===Jd}function Rs(r){if(r.geoPointValue)return{geoPointValue:Object.assign({},r.geoPointValue)};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:Object.assign({},r.timestampValue)};if(r.mapValue){let e={mapValue:{fields:{}}};return Mn(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=Rs(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Rs(r.arrayValue.values[t]);return e}return Object.assign({},r)}function D_(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue===C_}var N_={mapValue:{fields:{[Qd]:{stringValue:Jd},[mi]:{arrayValue:{}}}}};function uT(r){return"nullValue"in r?Ra:"booleanValue"in r?{booleanValue:!1}:"integerValue"in r||"doubleValue"in r?{doubleValue:NaN}:"timestampValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in r?{stringValue:""}:"bytesValue"in r?{bytesValue:""}:"referenceValue"in r?Bs(pi.empty(),U.empty()):"geoPointValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in r?{arrayValue:{}}:"mapValue"in r?Fc(r)?N_:{mapValue:{}}:B(35942,{value:r})}function lT(r){return"nullValue"in r?{booleanValue:!1}:"booleanValue"in r?{doubleValue:NaN}:"integerValue"in r||"doubleValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in r?{stringValue:""}:"stringValue"in r?{bytesValue:""}:"bytesValue"in r?Bs(pi.empty(),U.empty()):"referenceValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in r?{arrayValue:{}}:"arrayValue"in r?N_:"mapValue"in r?Fc(r)?{mapValue:{}}:mn:B(61959,{value:r})}function sg(r,e){let t=Tn(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function og(r,e){let t=Tn(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}var $e=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Ca(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Rs(t)}setAll(e){let t=xe.emptyPath(),n={},i=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,n,i),n={},i=[],t=c.popLast()}o?n[c.lastSegment()]=Rs(o):i.push(c.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,n,i)}delete(e){let t=this.field(e.popLast());Ca(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return kt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let i=t.mapValue.fields[e.get(n)];Ca(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,n){Mn(t,(i,s)=>e[i]=s);for(let i of n)delete e[i]}clone(){return new r(Rs(this.value))}};function k_(r){let e=[];return Mn(r.fields,(t,n)=>{let i=new xe([t]);if(Ca(n)){let s=k_(n.mapValue).fields;if(s.length===0)e.push(i);else for(let o of s)e.push(i.child(o))}else e.push(i)}),new ot(e)}var Ve=class r{constructor(e,t,n,i,s,o,c){this.key=e,this.documentType=t,this.version=n,this.readTime=i,this.createTime=s,this.data=o,this.documentState=c}static newInvalidDocument(e){return new r(e,0,K.min(),K.min(),K.min(),$e.empty(),0)}static newFoundDocument(e,t,n,i){return new r(e,1,t,K.min(),n,i,0)}static newNoDocument(e,t){return new r(e,2,t,K.min(),K.min(),$e.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,K.min(),K.min(),$e.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(K.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=$e.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=$e.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=K.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var bn=class{constructor(e,t){this.position=e,this.inclusive=t}};function ag(r,e,t){let n=0;for(let i=0;i<r.position.length;i++){let s=e[i],o=r.position[i];if(s.field.isKeyField()?n=U.comparator(U.fromName(o.referenceValue),t.key):n=Tn(o,t.data.field(s.field)),s.dir==="desc"&&(n*=-1),n!==0)break}return n}function cg(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!kt(r.position[t],e.position[t]))return!1;return!0}var yr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function hT(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}var $a=class{},oe=class r extends $a{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new th(e,t,n):t==="array-contains"?new ih(e,n):t==="in"?new Ga(e,n):t==="not-in"?new sh(e,n):t==="array-contains-any"?new oh(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new nh(e,n):new rh(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Tn(t,this.value)):t!==null&&En(this.value)===En(t)&&this.matchesComparison(Tn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return B(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},le=class r extends $a{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new r(e,t)}matches(e){return _i(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function _i(r){return r.op==="and"}function Zl(r){return r.op==="or"}function Yd(r){return O_(r)&&_i(r)}function O_(r){for(let e of r.filters)if(e instanceof le)return!1;return!0}function eh(r){if(r instanceof oe)return r.field.canonicalString()+r.op.toString()+gi(r.value);if(Yd(r))return r.filters.map(e=>eh(e)).join(",");{let e=r.filters.map(t=>eh(t)).join(",");return`${r.op}(${e})`}}function x_(r,e){return r instanceof oe?function(n,i){return i instanceof oe&&n.op===i.op&&n.field.isEqual(i.field)&&kt(n.value,i.value)}(r,e):r instanceof le?function(n,i){return i instanceof le&&n.op===i.op&&n.filters.length===i.filters.length?n.filters.reduce((s,o,c)=>s&&x_(o,i.filters[c]),!0):!1}(r,e):void B(19439)}function V_(r,e){let t=r.filters.concat(e);return le.create(t,r.op)}function L_(r){return r instanceof oe?function(t){return`${t.field.canonicalString()} ${t.op} ${gi(t.value)}`}(r):r instanceof le?function(t){return t.op.toString()+" {"+t.getFilters().map(L_).join(" ,")+"}"}(r):"Filter"}var th=class extends oe{constructor(e,t,n){super(e,t,n),this.key=U.fromName(n.referenceValue)}matches(e){let t=U.comparator(e.key,this.key);return this.matchesComparison(t)}},nh=class extends oe{constructor(e,t){super(e,"in",t),this.keys=M_("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},rh=class extends oe{constructor(e,t){super(e,"not-in",t),this.keys=M_("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function M_(r,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(n=>U.fromName(n.referenceValue))}var ih=class extends oe{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return zs(t)&&js(t.arrayValue,this.value)}},Ga=class extends oe{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&js(this.value.arrayValue,t)}},sh=class extends oe{constructor(e,t){super(e,"not-in",t)}matches(e){if(js(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!js(this.value.arrayValue,t)}},oh=class extends oe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!zs(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>js(this.value.arrayValue,n))}};var ah=class{constructor(e,t=null,n=[],i=[],s=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=i,this.limit=s,this.startAt=o,this.endAt=c,this.Pe=null}};function ch(r,e=null,t=[],n=[],i=null,s=null,o=null){return new ah(r,e,t,n,i,s,o)}function vr(r){let e=$(r);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>eh(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>function(s){return s.field.canonicalString()+s.dir}(n)).join(","),oo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>gi(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>gi(n)).join(",")),e.Pe=t}return e.Pe}function co(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!hT(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!x_(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!cg(r.startAt,e.startAt)&&cg(r.endAt,e.endAt)}function Wa(r){return U.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Ka(r,e){return r.filters.filter(t=>t instanceof oe&&t.field.isEqual(e))}function ug(r,e,t){let n=Ra,i=!0;for(let s of Ka(r,e)){let o=Ra,c=!0;switch(s.op){case"<":case"<=":o=uT(s.value);break;case"==":case"in":case">=":o=s.value;break;case">":o=s.value,c=!1;break;case"!=":case"not-in":o=Ra}sg({value:n,inclusive:i},{value:o,inclusive:c})<0&&(n=o,i=c)}if(t!==null){for(let s=0;s<r.orderBy.length;++s)if(r.orderBy[s].field.isEqual(e)){let o=t.position[s];sg({value:n,inclusive:i},{value:o,inclusive:t.inclusive})<0&&(n=o,i=t.inclusive);break}}return{value:n,inclusive:i}}function lg(r,e,t){let n=mn,i=!0;for(let s of Ka(r,e)){let o=mn,c=!0;switch(s.op){case">=":case">":o=lT(s.value),c=!1;break;case"==":case"in":case"<=":o=s.value;break;case"<":o=s.value,c=!1;break;case"!=":case"not-in":o=mn}og({value:n,inclusive:i},{value:o,inclusive:c})>0&&(n=o,i=c)}if(t!==null){for(let s=0;s<r.orderBy.length;++s)if(r.orderBy[s].field.isEqual(e)){let o=t.position[s];og({value:n,inclusive:i},{value:o,inclusive:t.inclusive})>0&&(n=o,i=t.inclusive);break}}return{value:n,inclusive:i}}var An=class{constructor(e,t=null,n=[],i=[],s=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=i,this.limit=s,this.limitType=o,this.startAt=c,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function F_(r,e,t,n,i,s,o,c){return new An(r,e,t,n,i,s,o,c)}function uo(r){return new An(r)}function hg(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function U_(r){return r.collectionGroup!==null}function Ps(r){let e=$(r);if(e.Te===null){e.Te=[];let t=new Set;for(let s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new he(xe.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(h=>{h.isInequality()&&(c=c.add(h.field))})}),c})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new yr(s,n))}),t.has(xe.keyField().canonicalString())||e.Te.push(new yr(xe.keyField(),n))}return e.Te}function ct(r){let e=$(r);return e.Ie||(e.Ie=dT(e,Ps(r))),e.Ie}function dT(r,e){if(r.limitType==="F")return ch(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(i=>{let s=i.dir==="desc"?"asc":"desc";return new yr(i.field,s)});let t=r.endAt?new bn(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new bn(r.startAt.position,r.startAt.inclusive):null;return ch(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function uh(r,e){let t=r.filters.concat([e]);return new An(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function Ha(r,e,t){return new An(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function Uc(r,e){return co(ct(r),ct(e))&&r.limitType===e.limitType}function q_(r){return`${vr(ct(r))}|lt:${r.limitType}`}function Yr(r){return`Query(target=${function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(i=>L_(i)).join(", ")}]`),oo(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(i=>gi(i)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(i=>gi(i)).join(",")),`Target(${n})`}(ct(r))}; limitType=${r.limitType})`}function lo(r,e){return e.isFoundDocument()&&function(n,i){let s=i.key.path;return n.collectionGroup!==null?i.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(s):U.isDocumentKey(n.path)?n.path.isEqual(s):n.path.isImmediateParentOf(s)}(r,e)&&function(n,i){for(let s of Ps(n))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(r,e)&&function(n,i){for(let s of n.filters)if(!s.matches(i))return!1;return!0}(r,e)&&function(n,i){return!(n.startAt&&!function(o,c,u){let h=ag(o,c,u);return o.inclusive?h<=0:h<0}(n.startAt,Ps(n),i)||n.endAt&&!function(o,c,u){let h=ag(o,c,u);return o.inclusive?h>=0:h>0}(n.endAt,Ps(n),i))}(r,e)}function j_(r){return r.collectionGroup||(r.path.length%2==1?r.path.lastSegment():r.path.get(r.path.length-2))}function B_(r){return(e,t)=>{let n=!1;for(let i of Ps(r)){let s=fT(i,e,t);if(s!==0)return s;n=n||i.field.isKeyField()}return 0}}function fT(r,e,t){let n=r.field.isKeyField()?U.comparator(e.key,t.key):function(s,o,c){let u=o.data.field(s),h=c.data.field(s);return u!==null&&h!==null?Tn(u,h):B(42886)}(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return B(19790,{direction:r.dir})}}var wt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[i,s]of n)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),i=this.inner[n];if(i===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let i=0;i<n.length;i++)if(this.equalsFn(n[i][0],e))return n.length===1?delete this.inner[t]:n.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Mn(this.inner,(t,n)=>{for(let[i,s]of n)e(i,s)})}isEmpty(){return b_(this.inner)}size(){return this.innerSize}};var pT=new _e(U.comparator);function at(){return pT}var z_=new _e(U.comparator);function Es(...r){let e=z_;for(let t of r)e=e.insert(t.key,t);return e}function $_(r){let e=z_;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function Dt(){return Cs()}function G_(){return Cs()}function Cs(){return new wt(r=>r.toString(),(r,e)=>r.isEqual(e))}var mT=new _e(U.comparator),gT=new he(U.comparator);function ie(...r){let e=gT;for(let t of r)e=e.add(t);return e}var _T=new he(ee);function Xd(){return _T}function Zd(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Vs(e)?"-0":e}}function W_(r){return{integerValue:""+r}}function yT(r,e){return f_(e)?W_(e):Zd(r,e)}var yi=class{constructor(){this._=void 0}};function vT(r,e,t){return r instanceof Sn?function(i,s){let o={fields:{[S_]:{stringValue:A_},[P_]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Hd(s)&&(s=Mc(s)),s&&(o.fields[R_]=s),{mapValue:o}}(t,e):r instanceof Rn?H_(r,e):r instanceof Pn?Q_(r,e):function(i,s){let o=K_(i,s),c=dg(o)+dg(i.Ee);return Xl(o)&&Xl(i.Ee)?W_(c):Zd(i.serializer,c)}(r,e)}function IT(r,e,t){return r instanceof Rn?H_(r,e):r instanceof Pn?Q_(r,e):t}function K_(r,e){return r instanceof Ir?function(n){return Xl(n)||function(s){return!!s&&"doubleValue"in s}(n)}(e)?e:{integerValue:0}:null}var Sn=class extends yi{},Rn=class extends yi{constructor(e){super(),this.elements=e}};function H_(r,e){let t=J_(e);for(let n of r.elements)t.some(i=>kt(i,n))||t.push(n);return{arrayValue:{values:t}}}var Pn=class extends yi{constructor(e){super(),this.elements=e}};function Q_(r,e){let t=J_(e);for(let n of r.elements)t=t.filter(i=>!kt(i,n));return{arrayValue:{values:t}}}var Ir=class extends yi{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function dg(r){return ve(r.integerValue||r.doubleValue)}function J_(r){return zs(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}var Qa=class{constructor(e,t){this.field=e,this.transform=t}};function wT(r,e){return r.field.isEqual(e.field)&&function(n,i){return n instanceof Rn&&i instanceof Rn||n instanceof Pn&&i instanceof Pn?oi(n.elements,i.elements,kt):n instanceof Ir&&i instanceof Ir?kt(n.Ee,i.Ee):n instanceof Sn&&i instanceof Sn}(r.transform,e.transform)}var lh=class{constructor(e,t){this.version=e,this.transformResults=t}},Te=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Da(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var vi=class{};function Y_(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new Dn(r.key,Te.none()):new Cn(r.key,r.data,Te.none());{let t=r.data,n=$e.empty(),i=new he(xe.comparator);for(let s of e.fields)if(!i.has(s)){let o=t.field(s);o===null&&s.length>1&&(s=s.popLast(),o=t.field(s)),o===null?n.delete(s):n.set(s,o),i=i.add(s)}return new Et(r.key,n,new ot(i.toArray()),Te.none())}}function ET(r,e,t){r instanceof Cn?function(i,s,o){let c=i.value.clone(),u=pg(i.fieldTransforms,s,o.transformResults);c.setAll(u),s.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(r,e,t):r instanceof Et?function(i,s,o){if(!Da(i.precondition,s))return void s.convertToUnknownDocument(o.version);let c=pg(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(X_(i)),u.setAll(c),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(r,e,t):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function Ds(r,e,t,n){return r instanceof Cn?function(s,o,c,u){if(!Da(s.precondition,o))return c;let h=s.value.clone(),p=mg(s.fieldTransforms,u,o);return h.setAll(p),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),null}(r,e,t,n):r instanceof Et?function(s,o,c,u){if(!Da(s.precondition,o))return c;let h=mg(s.fieldTransforms,u,o),p=o.data;return p.setAll(X_(s)),p.setAll(h),o.convertToFoundDocument(o.version,p).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(m=>m.field))}(r,e,t,n):function(s,o,c){return Da(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(r,e,t)}function TT(r,e){let t=null;for(let n of r.fieldTransforms){let i=e.data.field(n.field),s=K_(n.transform,i||null);s!=null&&(t===null&&(t=$e.empty()),t.set(n.field,s))}return t||null}function fg(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!function(n,i){return n===void 0&&i===void 0||!(!n||!i)&&oi(n,i,(s,o)=>wT(s,o))}(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var Cn=class extends vi{constructor(e,t,n,i=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Et=class extends vi{constructor(e,t,n,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function X_(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function pg(r,e,t){let n=new Map;G(r.length===t.length,32656,{Ae:t.length,Re:r.length});for(let i=0;i<t.length;i++){let s=r[i],o=s.transform,c=e.data.field(s.field);n.set(s.field,IT(o,c,t[i]))}return n}function mg(r,e,t){let n=new Map;for(let i of r){let s=i.transform,o=t.data.field(i.field);n.set(i.field,vT(s,o,e))}return n}var Dn=class extends vi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},$s=class extends vi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var Gs=class{constructor(e,t,n,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=i}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&ET(s,e,n[i])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=Ds(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=Ds(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=G_();return this.mutations.forEach(i=>{let s=e.get(i.key),o=s.overlayedDocument,c=this.applyToLocalView(o,s.mutatedFields);c=t.has(i.key)?null:c;let u=Y_(o,c);u!==null&&n.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(K.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ie())}isEqual(e){return this.batchId===e.batchId&&oi(this.mutations,e.mutations,(t,n)=>fg(t,n))&&oi(this.baseMutations,e.baseMutations,(t,n)=>fg(t,n))}},hh=class r{constructor(e,t,n,i){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=i}static from(e,t,n){G(e.mutations.length===n.length,58842,{Ve:e.mutations.length,me:n.length});let i=function(){return mT}(),s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,n[o].version);return new r(e,t,n,i)}};var Ws=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var dh=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var Se,ae;function Z_(r){switch(r){case D.OK:return B(64938);case D.CANCELLED:case D.UNKNOWN:case D.DEADLINE_EXCEEDED:case D.RESOURCE_EXHAUSTED:case D.INTERNAL:case D.UNAVAILABLE:case D.UNAUTHENTICATED:return!1;case D.INVALID_ARGUMENT:case D.NOT_FOUND:case D.ALREADY_EXISTS:case D.PERMISSION_DENIED:case D.FAILED_PRECONDITION:case D.ABORTED:case D.OUT_OF_RANGE:case D.UNIMPLEMENTED:case D.DATA_LOSS:return!0;default:return B(15467,{code:r})}}function ey(r){if(r===void 0)return be("GRPC error has no .code"),D.UNKNOWN;switch(r){case Se.OK:return D.OK;case Se.CANCELLED:return D.CANCELLED;case Se.UNKNOWN:return D.UNKNOWN;case Se.DEADLINE_EXCEEDED:return D.DEADLINE_EXCEEDED;case Se.RESOURCE_EXHAUSTED:return D.RESOURCE_EXHAUSTED;case Se.INTERNAL:return D.INTERNAL;case Se.UNAVAILABLE:return D.UNAVAILABLE;case Se.UNAUTHENTICATED:return D.UNAUTHENTICATED;case Se.INVALID_ARGUMENT:return D.INVALID_ARGUMENT;case Se.NOT_FOUND:return D.NOT_FOUND;case Se.ALREADY_EXISTS:return D.ALREADY_EXISTS;case Se.PERMISSION_DENIED:return D.PERMISSION_DENIED;case Se.FAILED_PRECONDITION:return D.FAILED_PRECONDITION;case Se.ABORTED:return D.ABORTED;case Se.OUT_OF_RANGE:return D.OUT_OF_RANGE;case Se.UNIMPLEMENTED:return D.UNIMPLEMENTED;case Se.DATA_LOSS:return D.DATA_LOSS;default:return B(39323,{code:r})}}(ae=Se||(Se={}))[ae.OK=0]="OK",ae[ae.CANCELLED=1]="CANCELLED",ae[ae.UNKNOWN=2]="UNKNOWN",ae[ae.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ae[ae.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ae[ae.NOT_FOUND=5]="NOT_FOUND",ae[ae.ALREADY_EXISTS=6]="ALREADY_EXISTS",ae[ae.PERMISSION_DENIED=7]="PERMISSION_DENIED",ae[ae.UNAUTHENTICATED=16]="UNAUTHENTICATED",ae[ae.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ae[ae.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ae[ae.ABORTED=10]="ABORTED",ae[ae.OUT_OF_RANGE=11]="OUT_OF_RANGE",ae[ae.UNIMPLEMENTED=12]="UNIMPLEMENTED",ae[ae.INTERNAL=13]="INTERNAL",ae[ae.UNAVAILABLE=14]="UNAVAILABLE",ae[ae.DATA_LOSS=15]="DATA_LOSS";var gg=null;var bT=new $t([4294967295,4294967295],0);function _g(r){let e=s_().encode(r),t=new El;return t.update(e),new Uint8Array(t.digest())}function yg(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new $t([t,n],0),new $t([i,s],0)]}var fh=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new fr(`Invalid padding: ${t}`);if(n<0)throw new fr(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new fr(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new fr(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=$t.fromNumber(this.fe)}pe(e,t,n){let i=e.add(t.multiply($t.fromNumber(n)));return i.compare(bT)===1&&(i=new $t([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=_g(e),[n,i]=yg(t);for(let s=0;s<this.hashCount;s++){let o=this.pe(n,i,s);if(!this.ye(o))return!1}return!0}static create(e,t,n){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new r(s,i,t);return n.forEach(c=>o.insert(c)),o}insert(e){if(this.fe===0)return;let t=_g(e),[n,i]=yg(t);for(let s=0;s<this.hashCount;s++){let o=this.pe(n,i,s);this.we(o)}}we(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},fr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Ks=class r{constructor(e,t,n,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let i=new Map;return i.set(e,Hs.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(K.min(),i,new _e(ee),at(),ie())}},Hs=class r{constructor(e,t,n,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,ie(),ie(),ie())}};var ri=class{constructor(e,t,n,i){this.Se=e,this.removedTargetIds=t,this.key=n,this.be=i}},Ja=class{constructor(e,t){this.targetId=e,this.De=t}},Ya=class{constructor(e,t,n=Ne.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=i}},Xa=class{constructor(){this.ve=0,this.Ce=vg(),this.Fe=Ne.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=ie(),t=ie(),n=ie();return this.Ce.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:n=n.add(i);break;default:B(38017,{changeType:s})}}),new Hs(this.Fe,this.Me,e,t,n)}ke(){this.xe=!1,this.Ce=vg()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,G(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},ph=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=at(),this.je=Ia(),this.Je=Ia(),this.He=new _e(ee)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,t=>{let n=this.tt(t);switch(e.state){case 0:this.nt(t)&&n.Be(e.resumeToken);break;case 1:n.Ue(),n.Oe||n.ke(),n.Be(e.resumeToken);break;case 2:n.Ue(),n.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(n.Ke(),n.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),n.Be(e.resumeToken));break;default:B(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach((n,i)=>{this.nt(i)&&t(i)})}it(e){let t=e.targetId,n=e.De.count,i=this.st(t);if(i){let s=i.target;if(Wa(s))if(n===0){let o=new U(s.path);this.Xe(t,o,Ve.newNoDocument(o,K.min()))}else G(n===1,20013,{expectedCount:n});else{let o=this.ot(t);if(o!==n){let c=this._t(e),u=c?this.ut(c,e,o):1;if(u!==0){this.rt(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}gg==null||gg.ct(function(p,m,y,S,N){var V,O,H,z,j,Y;let re={localCacheCount:p,existenceFilterCount:m.count,databaseId:y.database,projectId:y.projectId},X=m.unchangedNames;return X&&(re.bloomFilter={applied:N===0,hashCount:(V=X==null?void 0:X.hashCount)!==null&&V!==void 0?V:0,bitmapLength:(z=(H=(O=X==null?void 0:X.bits)===null||O===void 0?void 0:O.bitmap)===null||H===void 0?void 0:H.length)!==null&&z!==void 0?z:0,padding:(Y=(j=X==null?void 0:X.bits)===null||j===void 0?void 0:j.padding)!==null&&Y!==void 0?Y:0,mightContain:b=>{var f;return(f=S==null?void 0:S.mightContain(b))!==null&&f!==void 0&&f}}),re}(o,e.De,this.We.lt(),c,u))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:i=0},hashCount:s=0}=t,o,c;try{o=Jt(n).toUint8Array()}catch(u){if(u instanceof Ba)return Ht("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new fh(o,i,s)}catch(u){return Ht(u instanceof fr?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.fe===0?null:c}ut(e,t,n){return t.De.count===n-this.ht(e,t.targetId)?0:2}ht(e,t){let n=this.We.getRemoteKeysForTarget(t),i=0;return n.forEach(s=>{let o=this.We.lt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,s,null),i++)}),i}Pt(e){let t=new Map;this.Ge.forEach((s,o)=>{let c=this.st(o);if(c){if(s.current&&Wa(c.target)){let u=new U(c.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,Ve.newNoDocument(u,e))}s.Ne&&(t.set(o,s.Le()),s.ke())}});let n=ie();this.Je.forEach((s,o)=>{let c=!0;o.forEachWhile(u=>{let h=this.st(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(n=n.add(s))}),this.ze.forEach((s,o)=>o.setReadTime(e));let i=new Ks(e,t,this.He,this.ze,n);return this.ze=at(),this.je=Ia(),this.Je=Ia(),this.He=new _e(ee),i}Ze(e,t){if(!this.nt(e))return;let n=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,n),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,n){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),n&&(this.ze=this.ze.insert(t,n))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Xa,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new he(ee),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new he(ee),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||x("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Xa),this.We.getRemoteKeysForTarget(e).forEach(t=>{this.Xe(e,t,null)})}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function Ia(){return new _e(U.comparator)}function vg(){return new _e(U.comparator)}var AT={asc:"ASCENDING",desc:"DESCENDING"},ST={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},RT={and:"AND",or:"OR"},mh=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function gh(r,e){return r.useProto3Json||oo(e)?e:{value:e}}function Ii(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function ty(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function PT(r,e){return Ii(r,e.toTimestamp())}function Me(r){return G(!!r,49232),K.fromTimestamp(function(t){let n=Qt(t);return new fe(n.seconds,n.nanos)}(r))}function ef(r,e){return _h(r,e).canonicalString()}function _h(r,e){let t=function(i){return new ue(["projects",i.projectId,"databases",i.database])}(r).child("documents");return e===void 0?t:t.child(e)}function ny(r){let e=ue.fromString(r);return G(hy(e),10190,{key:e.toString()}),e}function Qs(r,e){return ef(r.databaseId,e.path)}function Kt(r,e){let t=ny(e);if(t.get(1)!==r.databaseId.projectId)throw new L(D.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new L(D.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new U(sy(t))}function ry(r,e){return ef(r.databaseId,e)}function iy(r){let e=ny(r);return e.length===4?ue.emptyPath():sy(e)}function yh(r){return new ue(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function sy(r){return G(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function Ig(r,e,t){return{name:Qs(r,e),fields:t.value.mapValue.fields}}function CT(r,e,t){let n=Kt(r,e.name),i=Me(e.updateTime),s=e.createTime?Me(e.createTime):K.min(),o=new $e({mapValue:{fields:e.fields}}),c=Ve.newFoundDocument(n,i,s,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function DT(r,e){return"found"in e?function(n,i){G(!!i.found,43571),i.found.name,i.found.updateTime;let s=Kt(n,i.found.name),o=Me(i.found.updateTime),c=i.found.createTime?Me(i.found.createTime):K.min(),u=new $e({mapValue:{fields:i.found.fields}});return Ve.newFoundDocument(s,o,c,u)}(r,e):"missing"in e?function(n,i){G(!!i.missing,3894),G(!!i.readTime,22933);let s=Kt(n,i.missing),o=Me(i.readTime);return Ve.newNoDocument(s,o)}(r,e):B(7234,{result:e})}function NT(r,e){let t;if("targetChange"in e){e.targetChange;let n=function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:B(39313,{state:h})}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(h,p){return h.useProto3Json?(G(p===void 0||typeof p=="string",58123),Ne.fromBase64String(p||"")):(G(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Ne.fromUint8Array(p||new Uint8Array))}(r,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(h){let p=h.code===void 0?D.UNKNOWN:ey(h.code);return new L(p,h.message||"")}(o);t=new Ya(n,i,s,c||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let i=Kt(r,n.document.name),s=Me(n.document.updateTime),o=n.document.createTime?Me(n.document.createTime):K.min(),c=new $e({mapValue:{fields:n.document.fields}}),u=Ve.newFoundDocument(i,s,o,c),h=n.targetIds||[],p=n.removedTargetIds||[];t=new ri(h,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let i=Kt(r,n.document),s=n.readTime?Me(n.readTime):K.min(),o=Ve.newNoDocument(i,s),c=n.removedTargetIds||[];t=new ri([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let i=Kt(r,n.document),s=n.removedTargetIds||[];t=new ri([],s,i,null)}else{if(!("filter"in e))return B(11601,{At:e});{e.filter;let n=e.filter;n.targetId;let{count:i=0,unchangedNames:s}=n,o=new dh(i,s),c=n.targetId;t=new Ja(c,o)}}return t}function Js(r,e){let t;if(e instanceof Cn)t={update:Ig(r,e.key,e.value)};else if(e instanceof Dn)t={delete:Qs(r,e.key)};else if(e instanceof Et)t={update:Ig(r,e.key,e.data),updateMask:MT(e.fieldMask)};else{if(!(e instanceof $s))return B(16599,{Rt:e.type});t={verify:Qs(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>function(s,o){let c=o.transform;if(c instanceof Sn)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Rn)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Pn)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Ir)return{fieldPath:o.field.canonicalString(),increment:c.Ee};throw B(20930,{transform:o.transform})}(0,n))),e.precondition.isNone||(t.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:PT(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:B(27497)}(r,e.precondition)),t}function vh(r,e){let t=e.currentDocument?function(s){return s.updateTime!==void 0?Te.updateTime(Me(s.updateTime)):s.exists!==void 0?Te.exists(s.exists):Te.none()}(e.currentDocument):Te.none(),n=e.updateTransforms?e.updateTransforms.map(i=>function(o,c){let u=null;if("setToServerValue"in c)G(c.setToServerValue==="REQUEST_TIME",16630,{proto:c}),u=new Sn;else if("appendMissingElements"in c){let p=c.appendMissingElements.values||[];u=new Rn(p)}else if("removeAllFromArray"in c){let p=c.removeAllFromArray.values||[];u=new Pn(p)}else"increment"in c?u=new Ir(o,c.increment):B(16584,{proto:c});let h=xe.fromServerFormat(c.fieldPath);return new Qa(h,u)}(r,i)):[];if(e.update){e.update.name;let i=Kt(r,e.update.name),s=new $e({mapValue:{fields:e.update.fields}});if(e.updateMask){let o=function(u){let h=u.fieldPaths||[];return new ot(h.map(p=>xe.fromServerFormat(p)))}(e.updateMask);return new Et(i,s,o,t,n)}return new Cn(i,s,t,n)}if(e.delete){let i=Kt(r,e.delete);return new Dn(i,t)}if(e.verify){let i=Kt(r,e.verify);return new $s(i,t)}return B(1463,{proto:e})}function kT(r,e){return r&&r.length>0?(G(e!==void 0,14353),r.map(t=>function(i,s){let o=i.updateTime?Me(i.updateTime):Me(s);return o.isEqual(K.min())&&(o=Me(s)),new lh(o,i.transformResults||[])}(t,e))):[]}function oy(r,e){return{documents:[ry(r,e.path)]}}function ay(r,e){let t={structuredQuery:{}},n=e.path,i;e.collectionGroup!==null?(i=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=ry(r,i);let s=function(h){if(h.length!==0)return ly(le.create(h,"and"))}(e.filters);s&&(t.structuredQuery.where=s);let o=function(h){if(h.length!==0)return h.map(p=>function(y){return{field:Xr(y.field),direction:xT(y.dir)}}(p))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=gh(r,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(h){return{before:h.inclusive,values:h.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(h){return{before:!h.inclusive,values:h.position}}(e.endAt)),{Vt:t,parent:i}}function cy(r){let e=iy(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,i=null;if(n>0){G(n===1,65062);let p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let s=[];t.where&&(s=function(m){let y=uy(m);return y instanceof le&&Yd(y)?y.getFilters():[y]}(t.where));let o=[];t.orderBy&&(o=function(m){return m.map(y=>function(N){return new yr(Zr(N.field),function(O){switch(O){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(N.direction))}(y))}(t.orderBy));let c=null;t.limit&&(c=function(m){let y;return y=typeof m=="object"?m.value:m,oo(y)?null:y}(t.limit));let u=null;t.startAt&&(u=function(m){let y=!!m.before,S=m.values||[];return new bn(S,y)}(t.startAt));let h=null;return t.endAt&&(h=function(m){let y=!m.before,S=m.values||[];return new bn(S,y)}(t.endAt)),F_(e,i,o,s,c,"F",u,h)}function OT(r,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return B(28987,{purpose:i})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function uy(r){return r.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=Zr(t.unaryFilter.field);return oe.create(n,"==",{doubleValue:NaN});case"IS_NULL":let i=Zr(t.unaryFilter.field);return oe.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=Zr(t.unaryFilter.field);return oe.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=Zr(t.unaryFilter.field);return oe.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return B(61313);default:return B(60726)}}(r):r.fieldFilter!==void 0?function(t){return oe.create(Zr(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return B(58110);default:return B(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(r):r.compositeFilter!==void 0?function(t){return le.create(t.compositeFilter.filters.map(n=>uy(n)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return B(1026)}}(t.compositeFilter.op))}(r):B(30097,{filter:r})}function xT(r){return AT[r]}function VT(r){return ST[r]}function LT(r){return RT[r]}function Xr(r){return{fieldPath:r.canonicalString()}}function Zr(r){return xe.fromServerFormat(r.fieldPath)}function ly(r){return r instanceof oe?function(t){if(t.op==="=="){if(ig(t.value))return{unaryFilter:{field:Xr(t.field),op:"IS_NAN"}};if(rg(t.value))return{unaryFilter:{field:Xr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(ig(t.value))return{unaryFilter:{field:Xr(t.field),op:"IS_NOT_NAN"}};if(rg(t.value))return{unaryFilter:{field:Xr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Xr(t.field),op:VT(t.op),value:t.value}}}(r):r instanceof le?function(t){let n=t.getFilters().map(i=>ly(i));return n.length===1?n[0]:{compositeFilter:{op:LT(t.op),filters:n}}}(r):B(54877,{filter:r})}function MT(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function hy(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}var wi=class r{constructor(e,t,n,i,s=K.min(),o=K.min(),c=Ne.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var Za=class{constructor(e){this.gt=e}};function FT(r,e){let t;if(e.document)t=CT(r.gt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=U.fromSegments(e.noDocument.path),i=Er(e.noDocument.readTime);t=Ve.newNoDocument(n,i),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return B(56709);{let n=U.fromSegments(e.unknownDocument.path),i=Er(e.unknownDocument.version);t=Ve.newUnknownDocument(n,i)}}return e.readTime&&t.setReadTime(function(i){let s=new fe(i[0],i[1]);return K.fromTimestamp(s)}(e.readTime)),t}function wg(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:ec(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=function(s,o){return{name:Qs(s,o.key),fields:o.data.value.mapValue.fields,updateTime:Ii(s,o.version.toTimestamp()),createTime:Ii(s,o.createTime.toTimestamp())}}(r.gt,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:wr(e.version)};else{if(!e.isUnknownDocument())return B(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:wr(e.version)}}return n}function ec(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function wr(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Er(r){let e=new fe(r.seconds,r.nanoseconds);return K.fromTimestamp(e)}function ur(r,e){let t=(e.baseMutations||[]).map(s=>vh(r.gt,s));for(let s=0;s<e.mutations.length-1;++s){let o=e.mutations[s];if(s+1<e.mutations.length&&e.mutations[s+1].transform!==void 0){let c=e.mutations[s+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(s+1,1),++s}}let n=e.mutations.map(s=>vh(r.gt,s)),i=fe.fromMillis(e.localWriteTimeMs);return new Gs(e.batchId,i,t,n)}function Ts(r){let e=Er(r.readTime),t=r.lastLimboFreeSnapshotVersion!==void 0?Er(r.lastLimboFreeSnapshotVersion):K.min(),n;return n=function(s){return s.documents!==void 0}(r.query)?function(s){let o=s.documents.length;return G(o===1,1966,{count:o}),ct(uo(iy(s.documents[0])))}(r.query):function(s){return ct(cy(s))}(r.query),new wi(n,r.targetId,"TargetPurposeListen",r.lastListenSequenceNumber,e,t,Ne.fromBase64String(r.resumeToken))}function dy(r,e){let t=wr(e.snapshotVersion),n=wr(e.lastLimboFreeSnapshotVersion),i;i=Wa(e.target)?oy(r.gt,e.target):ay(r.gt,e.target).Vt;let s=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:vr(e.target),readTime:t,resumeToken:s,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:i}}function fy(r){let e=cy({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Ha(e,e.limit,"L"):e}function Pl(r,e){return new Ws(e.largestBatchId,vh(r.gt,e.overlayMutation))}function Eg(r,e){let t=e.path.lastSegment();return[r,We(e.path.popLast()),t]}function Tg(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:wr(n.readTime),documentKey:We(n.documentKey.path),largestBatchId:n.largestBatchId}}var Ih=class{getBundleMetadata(e,t){return bg(e).get(t).next(n=>{if(n)return function(s){return{id:s.bundleId,createTime:Er(s.createTime),version:s.version}}(n)})}saveBundleMetadata(e,t){return bg(e).put(function(i){return{bundleId:i.id,createTime:wr(Me(i.createTime)),version:i.version}}(t))}getNamedQuery(e,t){return Ag(e).get(t).next(n=>{if(n)return function(s){return{name:s.name,query:fy(s.bundledQuery),readTime:Er(s.readTime)}}(n)})}saveNamedQuery(e,t){return Ag(e).put(function(i){return{name:i.name,readTime:wr(Me(i.readTime)),bundledQuery:i.bundledQuery}}(t))}};function bg(r){return Le(r,xc)}function Ag(r){return Le(r,Vc)}var tc=class r{constructor(e,t){this.serializer=e,this.userId=t}static yt(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return ys(e).get(Eg(this.userId,t)).next(n=>n?Pl(this.serializer,n):null)}getOverlays(e,t){let n=Dt();return R.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&n.set(i,s)})).next(()=>n)}saveOverlays(e,t,n){let i=[];return n.forEach((s,o)=>{let c=new Ws(t,o);i.push(this.wt(e,c))}),R.waitFor(i)}removeOverlaysForBatchId(e,t,n){let i=new Set;t.forEach(o=>i.add(We(o.getCollectionPath())));let s=[];return i.forEach(o=>{let c=IDBKeyRange.bound([this.userId,o,n],[this.userId,o,n+1],!1,!0);s.push(ys(e).Y(Ql,c))}),R.waitFor(s)}getOverlaysForCollection(e,t,n){let i=Dt(),s=We(t),o=IDBKeyRange.bound([this.userId,s,n],[this.userId,s,Number.POSITIVE_INFINITY],!0);return ys(e).j(Ql,o).next(c=>{for(let u of c){let h=Pl(this.serializer,u);i.set(h.getKey(),h)}return i})}getOverlaysForCollectionGroup(e,t,n,i){let s=Dt(),o,c=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return ys(e).X({index:v_,range:c},(u,h,p)=>{let m=Pl(this.serializer,h);s.size()<i||m.largestBatchId===o?(s.set(m.getKey(),m),o=m.largestBatchId):p.done()}).next(()=>s)}wt(e,t){return ys(e).put(function(i,s,o){let[c,u,h]=Eg(s,o.mutation.key);return{userId:s,collectionPath:u,documentId:h,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:Js(i.gt,o.mutation)}}(this.serializer,this.userId,t))}};function ys(r){return Le(r,Lc)}var wh=class{St(e){return Le(e,Wd)}getSessionToken(e){return this.St(e).get("sessionToken").next(t=>{let n=t==null?void 0:t.value;return n?Ne.fromUint8Array(n):Ne.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.St(e).put({name:"sessionToken",value:t.toUint8Array()})}};var Wt=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(ve(e.integerValue));else if("doubleValue"in e){let n=ve(e.doubleValue);isNaN(n)?this.Ct(t,13):(this.Ct(t,15),Vs(n)?t.Ft(0):t.Ft(n))}else if("timestampValue"in e){let n=e.timestampValue;this.Ct(t,20),typeof n=="string"&&(n=Qt(n)),t.Mt(`${n.seconds||""}`),t.Ft(n.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(Jt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let n=e.geoPointValue;this.Ct(t,45),t.Ft(n.latitude||0),t.Ft(n.longitude||0)}else"mapValue"in e?D_(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):Fc(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):B(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let n=e.fields||{};this.Ct(t,55);for(let i of Object.keys(n))this.xt(i,t),this.Dt(n[i],t)}Lt(e,t){var n,i;let s=e.fields||{};this.Ct(t,53);let o=mi,c=((i=(n=s[o].arrayValue)===null||n===void 0?void 0:n.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(ve(c)),this.xt(o,t),this.Dt(s[o],t)}qt(e,t){let n=e.values||[];this.Ct(t,50);for(let i of n)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),U.fromName(e).path.forEach(n=>{this.Ct(t,60),this.$t(n,t)})}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};Wt.Ut=new Wt;var Wr=255;function UT(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function Sg(r){let e=64-function(n){let i=0;for(let s=0;s<8;++s){let o=UT(255&n[s]);if(i+=o,o!==8)break}return i}(r);return Math.ceil(e/8)}var Eh=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Kt(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Wt(n.value),n=t.next();this.Gt()}zt(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.jt(n.value),n=t.next();this.Jt()}Ht(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Wt(n);else if(n<2048)this.Wt(960|n>>>6),this.Wt(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Wt(480|n>>>12),this.Wt(128|63&n>>>6),this.Wt(128|63&n);else{let i=t.codePointAt(0);this.Wt(240|i>>>18),this.Wt(128|63&i>>>12),this.Wt(128|63&i>>>6),this.Wt(128|63&i)}}this.Gt()}Yt(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.jt(n);else if(n<2048)this.jt(960|n>>>6),this.jt(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.jt(480|n>>>12),this.jt(128|63&n>>>6),this.jt(128|63&n);else{let i=t.codePointAt(0);this.jt(240|i>>>18),this.jt(128|63&i>>>12),this.jt(128|63&i>>>6),this.jt(128|63&i)}}this.Jt()}Zt(e){let t=this.Xt(e),n=Sg(t);this.en(1+n),this.buffer[this.position++]=255&n;for(let i=t.length-n;i<t.length;++i)this.buffer[this.position++]=255&t[i]}tn(e){let t=this.Xt(e),n=Sg(t);this.en(1+n),this.buffer[this.position++]=~(255&n);for(let i=t.length-n;i<t.length;++i)this.buffer[this.position++]=~(255&t[i])}nn(){this.rn(Wr),this.rn(255)}sn(){this._n(Wr),this._n(255)}reset(){this.position=0}seed(e){this.en(e.length),this.buffer.set(e,this.position),this.position+=e.length}an(){return this.buffer.slice(0,this.position)}Xt(e){let t=function(s){let o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,s,!1),new Uint8Array(o.buffer)}(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let i=1;i<t.length;++i)t[i]^=n?255:0;return t}Wt(e){let t=255&e;t===0?(this.rn(0),this.rn(255)):t===Wr?(this.rn(Wr),this.rn(0)):this.rn(t)}jt(e){let t=255&e;t===0?(this._n(0),this._n(255)):t===Wr?(this._n(Wr),this._n(0)):this._n(e)}Gt(){this.rn(0),this.rn(1)}Jt(){this._n(0),this._n(1)}rn(e){this.en(1),this.buffer[this.position++]=e}_n(e){this.en(1),this.buffer[this.position++]=~e}en(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let i=new Uint8Array(n);i.set(this.buffer),this.buffer=i}},Th=class{constructor(e){this.un=e}Nt(e){this.un.Kt(e)}Mt(e){this.un.Ht(e)}Ft(e){this.un.Zt(e)}vt(){this.un.nn()}},bh=class{constructor(e){this.un=e}Nt(e){this.un.zt(e)}Mt(e){this.un.Yt(e)}Ft(e){this.un.tn(e)}vt(){this.un.sn()}},lr=class{constructor(){this.un=new Eh,this.cn=new Th(this.un),this.ln=new bh(this.un)}seed(e){this.un.seed(e)}hn(e){return e===0?this.cn:this.ln}an(){return this.un.an()}reset(){this.un.reset()}};var hr=class r{constructor(e,t,n,i){this.Pn=e,this.Tn=t,this.In=n,this.dn=i}En(){let e=this.dn.length,t=e===0||this.dn[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.dn,0),t!==e?n.set([0],this.dn.length):++n[n.length-1],new r(this.Pn,this.Tn,this.In,n)}An(e,t,n){return{indexId:this.Pn,uid:e,arrayValue:Na(this.In),directionalValue:Na(this.dn),orderedDocumentKey:Na(t),documentKey:n.path.toArray()}}Rn(e,t,n){let i=this.An(e,t,n);return[i.indexId,i.uid,i.arrayValue,i.directionalValue,i.orderedDocumentKey,i.documentKey]}};function hn(r,e){let t=r.Pn-e.Pn;return t!==0?t:(t=Rg(r.In,e.In),t!==0?t:(t=Rg(r.dn,e.dn),t!==0?t:U.comparator(r.Tn,e.Tn)))}function Rg(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function Na(r){return Ru()?function(t){let n="";for(let i=0;i<t.length;i++)n+=String.fromCharCode(t[i]);return n}(r):r}function Pg(r){return typeof r!="string"?r:function(t){let n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}(r)}var nc=class{constructor(e){this.Vn=new he((t,n)=>xe.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.mn=e.orderBy,this.fn=[];for(let t of e.filters){let n=t;n.isInequality()?this.Vn=this.Vn.add(n):this.fn.push(n)}}get gn(){return this.Vn.size>1}pn(e){if(G(e.collectionGroup===this.collectionId,49279),this.gn)return!1;let t=Bl(e);if(t!==void 0&&!this.yn(t))return!1;let n=or(e),i=new Set,s=0,o=0;for(;s<n.length&&this.yn(n[s]);++s)i=i.add(n[s].fieldPath.canonicalString());if(s===n.length)return!0;if(this.Vn.size>0){let c=this.Vn.getIterator().getNext();if(!i.has(c.field.canonicalString())){let u=n[s];if(!this.wn(c,u)||!this.Sn(this.mn[o++],u))return!1}++s}for(;s<n.length;++s){let c=n[s];if(o>=this.mn.length||!this.Sn(this.mn[o++],c))return!1}return!0}bn(){if(this.gn)return null;let e=new he(xe.comparator),t=[];for(let n of this.fn)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new ni(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new ni(n.field,0))}for(let n of this.mn)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new ni(n.field,n.dir==="asc"?0:1)));return new ci(ci.UNKNOWN_ID,this.collectionId,t,xs.empty())}yn(e){for(let t of this.fn)if(this.wn(t,e))return!0;return!1}wn(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}Sn(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};function py(r){var e,t;if(G(r instanceof oe||r instanceof le,20012),r instanceof oe){if(r instanceof Ga){let i=((t=(e=r.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map(s=>oe.create(r.field,"==",s)))||[];return le.create(i,"or")}return r}let n=r.filters.map(i=>py(i));return le.create(n,r.op)}function qT(r){if(r.getFilters().length===0)return[];let e=Rh(py(r));return G(my(e),7391),Ah(e)||Sh(e)?[e]:e.getFilters()}function Ah(r){return r instanceof oe}function Sh(r){return r instanceof le&&Yd(r)}function my(r){return Ah(r)||Sh(r)||function(t){if(t instanceof le&&Zl(t)){for(let n of t.getFilters())if(!Ah(n)&&!Sh(n))return!1;return!0}return!1}(r)}function Rh(r){if(G(r instanceof oe||r instanceof le,34018),r instanceof oe)return r;if(r.filters.length===1)return Rh(r.filters[0]);let e=r.filters.map(n=>Rh(n)),t=le.create(e,r.op);return t=rc(t),my(t)?t:(G(t instanceof le,64498),G(_i(t),40251),G(t.filters.length>1,57927),t.filters.reduce((n,i)=>tf(n,i)))}function tf(r,e){let t;return G(r instanceof oe||r instanceof le,38388),G(e instanceof oe||e instanceof le,25473),t=r instanceof oe?e instanceof oe?function(i,s){return le.create([i,s],"and")}(r,e):Cg(r,e):e instanceof oe?Cg(e,r):function(i,s){if(G(i.filters.length>0&&s.filters.length>0,48005),_i(i)&&_i(s))return V_(i,s.getFilters());let o=Zl(i)?i:s,c=Zl(i)?s:i,u=o.filters.map(h=>tf(h,c));return le.create(u,"or")}(r,e),rc(t)}function Cg(r,e){if(_i(e))return V_(e,r.getFilters());{let t=e.filters.map(n=>tf(r,n));return le.create(t,"or")}}function rc(r){if(G(r instanceof oe||r instanceof le,11850),r instanceof oe)return r;let e=r.getFilters();if(e.length===1)return rc(e[0]);if(O_(r))return r;let t=e.map(i=>rc(i)),n=[];return t.forEach(i=>{i instanceof oe?n.push(i):i instanceof le&&(i.op===r.op?n.push(...i.filters):n.push(i))}),n.length===1?n[0]:le.create(n,r.op)}var Ph=class{constructor(){this.Dn=new Ys}addToCollectionParentIndex(e,t){return this.Dn.add(t),R.resolve()}getCollectionParents(e,t){return R.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return R.resolve()}deleteFieldIndex(e,t){return R.resolve()}deleteAllFieldIndexes(e){return R.resolve()}createTargetIndexes(e,t){return R.resolve()}getDocumentsMatchingTarget(e,t){return R.resolve(null)}getIndexType(e,t){return R.resolve(0)}getFieldIndexes(e,t){return R.resolve([])}getNextCollectionGroupToUpdate(e){return R.resolve(null)}getMinOffset(e,t){return R.resolve(ft.min())}getMinOffsetFromCollectionGroup(e,t){return R.resolve(ft.min())}updateCollectionGroup(e,t,n){return R.resolve()}updateIndexEntries(e,t){return R.resolve()}},Ys=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),i=this.index[t]||new he(ue.comparator),s=!i.has(n);return this.index[t]=i.add(n),s}has(e){let t=e.lastSegment(),n=e.popLast(),i=this.index[t];return i&&i.has(n)}getEntries(e){return(this.index[e]||new he(ue.comparator)).toArray()}};var Dg="IndexedDbIndexManager",wa=new Uint8Array(0),Ch=class{constructor(e,t){this.databaseId=t,this.vn=new Ys,this.Cn=new wt(n=>vr(n),(n,i)=>co(n,i)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.vn.has(t)){let n=t.lastSegment(),i=t.popLast();e.addOnCommittedListener(()=>{this.vn.add(t)});let s={collectionId:n,parent:We(i)};return Ng(e).put(s)}return R.resolve()}getCollectionParents(e,t){let n=[],i=IDBKeyRange.bound([t,""],[o_(t),""],!1,!0);return Ng(e).j(i).next(s=>{for(let o of s){if(o.collectionId!==t)break;n.push(Ct(o.parent))}return n})}addFieldIndex(e,t){let n=vs(e),i=function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map(u=>[u.fieldPath.canonicalString(),u.kind])}}(t);delete i.indexId;let s=n.add(i);if(t.indexState){let o=Hr(e);return s.next(c=>{o.put(Tg(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return s.next()}deleteFieldIndex(e,t){let n=vs(e),i=Hr(e),s=Kr(e);return n.delete(t.indexId).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=vs(e),n=Kr(e),i=Hr(e);return t.Y().next(()=>n.Y()).next(()=>i.Y())}createTargetIndexes(e,t){return R.forEach(this.Fn(t),n=>this.getIndexType(e,n).next(i=>{if(i===0||i===1){let s=new nc(n).bn();if(s!=null)return this.addFieldIndex(e,s)}}))}getDocumentsMatchingTarget(e,t){let n=Kr(e),i=!0,s=new Map;return R.forEach(this.Fn(t),o=>this.Mn(e,o).next(c=>{i&&(i=!!c),s.set(o,c)})).next(()=>{if(i){let o=ie(),c=[];return R.forEach(s,(u,h)=>{x(Dg,`Using index ${function(j){return`id=${j.indexId}|cg=${j.collectionGroup}|f=${j.fields.map(Y=>`${Y.fieldPath}:${Y.kind}`).join(",")}`}(u)} to execute ${vr(t)}`);let p=function(j,Y){let re=Bl(Y);if(re===void 0)return null;for(let X of Ka(j,re.fieldPath))switch(X.op){case"array-contains-any":return X.value.arrayValue.values||[];case"array-contains":return[X.value]}return null}(h,u),m=function(j,Y){let re=new Map;for(let X of or(Y))for(let b of Ka(j,X.fieldPath))switch(b.op){case"==":case"in":re.set(X.fieldPath.canonicalString(),b.value);break;case"not-in":case"!=":return re.set(X.fieldPath.canonicalString(),b.value),Array.from(re.values())}return null}(h,u),y=function(j,Y){let re=[],X=!0;for(let b of or(Y)){let f=b.kind===0?ug(j,b.fieldPath,j.startAt):lg(j,b.fieldPath,j.startAt);re.push(f.value),X&&(X=f.inclusive)}return new bn(re,X)}(h,u),S=function(j,Y){let re=[],X=!0;for(let b of or(Y)){let f=b.kind===0?lg(j,b.fieldPath,j.endAt):ug(j,b.fieldPath,j.endAt);re.push(f.value),X&&(X=f.inclusive)}return new bn(re,X)}(h,u),N=this.xn(u,h,y),V=this.xn(u,h,S),O=this.On(u,h,m),H=this.Nn(u.indexId,p,N,y.inclusive,V,S.inclusive,O);return R.forEach(H,z=>n.H(z,t.limit).next(j=>{j.forEach(Y=>{let re=U.fromSegments(Y.documentKey);o.has(re)||(o=o.add(re),c.push(re))})}))}).next(()=>c)}return R.resolve(null)})}Fn(e){let t=this.Cn.get(e);return t||(e.filters.length===0?t=[e]:t=qT(le.create(e.filters,"and")).map(n=>ch(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.Cn.set(e,t),t)}Nn(e,t,n,i,s,o,c){let u=(t!=null?t.length:1)*Math.max(n.length,s.length),h=u/(t!=null?t.length:1),p=[];for(let m=0;m<u;++m){let y=t?this.Bn(t[m/h]):wa,S=this.Ln(e,y,n[m%h],i),N=this.kn(e,y,s[m%h],o),V=c.map(O=>this.Ln(e,y,O,!0));p.push(...this.createRange(S,N,V))}return p}Ln(e,t,n,i){let s=new hr(e,U.empty(),t,n);return i?s:s.En()}kn(e,t,n,i){let s=new hr(e,U.empty(),t,n);return i?s.En():s}Mn(e,t){let n=new nc(t),i=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,i).next(s=>{let o=null;for(let c of s)n.pn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o})}getIndexType(e,t){let n=2,i=this.Fn(t);return R.forEach(i,s=>this.Mn(e,s).next(o=>{o?n!==0&&o.fields.length<function(u){let h=new he(xe.comparator),p=!1;for(let m of u.filters)for(let y of m.getFlattenedFilters())y.field.isKeyField()||(y.op==="array-contains"||y.op==="array-contains-any"?p=!0:h=h.add(y.field));for(let m of u.orderBy)m.field.isKeyField()||(h=h.add(m.field));return h.size+(p?1:0)}(s)&&(n=1):n=0})).next(()=>function(o){return o.limit!==null}(t)&&i.length>1&&n===2?1:n)}qn(e,t){let n=new lr;for(let i of or(e)){let s=t.data.field(i.fieldPath);if(s==null)return null;let o=n.hn(i.kind);Wt.Ut.bt(s,o)}return n.an()}Bn(e){let t=new lr;return Wt.Ut.bt(e,t.hn(0)),t.an()}Qn(e,t){let n=new lr;return Wt.Ut.bt(Bs(this.databaseId,t),n.hn(function(s){let o=or(s);return o.length===0?0:o[o.length-1].kind}(e))),n.an()}On(e,t,n){if(n===null)return[];let i=[];i.push(new lr);let s=0;for(let o of or(e)){let c=n[s++];for(let u of i)if(this.$n(t,o.fieldPath)&&zs(c))i=this.Un(i,o,c);else{let h=u.hn(o.kind);Wt.Ut.bt(c,h)}}return this.Kn(i)}xn(e,t,n){return this.On(e,t,n.position)}Kn(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].an();return t}Un(e,t,n){let i=[...e],s=[];for(let o of n.arrayValue.values||[])for(let c of i){let u=new lr;u.seed(c.an()),Wt.Ut.bt(o,u.hn(t.kind)),s.push(u)}return s}$n(e,t){return!!e.filters.find(n=>n instanceof oe&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=vs(e),i=Hr(e);return(t?n.j(Hl,IDBKeyRange.bound(t,t)):n.j()).next(s=>{let o=[];return R.forEach(s,c=>i.get([c.indexId,this.uid]).next(u=>{o.push(function(p,m){let y=m?new xs(m.sequenceNumber,new ft(Er(m.readTime),new U(Ct(m.documentKey)),m.largestBatchId)):xs.empty(),S=p.fields.map(([N,V])=>new ni(xe.fromServerFormat(N),V));return new ci(p.indexId,p.collectionGroup,S,y)}(c,u))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,i)=>{let s=n.indexState.sequenceNumber-i.indexState.sequenceNumber;return s!==0?s:ee(n.collectionGroup,i.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let i=vs(e),s=Hr(e);return this.Wn(e).next(o=>i.j(Hl,IDBKeyRange.bound(t,t)).next(c=>R.forEach(c,u=>s.put(Tg(u.indexId,this.uid,o,n)))))}updateIndexEntries(e,t){let n=new Map;return R.forEach(t,(i,s)=>{let o=n.get(i.collectionGroup);return(o?R.resolve(o):this.getFieldIndexes(e,i.collectionGroup)).next(c=>(n.set(i.collectionGroup,c),R.forEach(c,u=>this.Gn(e,i,u).next(h=>{let p=this.zn(s,u);return h.isEqual(p)?R.resolve():this.jn(e,s,u,h,p)}))))})}Jn(e,t,n,i){return Kr(e).put(i.An(this.uid,this.Qn(n,t.key),t.key))}Hn(e,t,n,i){return Kr(e).delete(i.Rn(this.uid,this.Qn(n,t.key),t.key))}Gn(e,t,n){let i=Kr(e),s=new he(hn);return i.X({index:y_,range:IDBKeyRange.only([n.indexId,this.uid,Na(this.Qn(n,t))])},(o,c)=>{s=s.add(new hr(n.indexId,t,Pg(c.arrayValue),Pg(c.directionalValue)))}).next(()=>s)}zn(e,t){let n=new he(hn),i=this.qn(t,e);if(i==null)return n;let s=Bl(t);if(s!=null){let o=e.data.field(s.fieldPath);if(zs(o))for(let c of o.arrayValue.values||[])n=n.add(new hr(t.indexId,e.key,this.Bn(c),i))}else n=n.add(new hr(t.indexId,e.key,wa,i));return n}jn(e,t,n,i,s){x(Dg,"Updating index entries for document '%s'",t.key);let o=[];return function(u,h,p,m,y){let S=u.getIterator(),N=h.getIterator(),V=Gr(S),O=Gr(N);for(;V||O;){let H=!1,z=!1;if(V&&O){let j=p(V,O);j<0?z=!0:j>0&&(H=!0)}else V!=null?z=!0:H=!0;H?(m(O),O=Gr(N)):z?(y(V),V=Gr(S)):(V=Gr(S),O=Gr(N))}}(i,s,hn,c=>{o.push(this.Jn(e,t,n,c))},c=>{o.push(this.Hn(e,t,n,c))}),R.waitFor(o)}Wn(e){let t=1;return Hr(e).X({index:__,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,i,s)=>{s.done(),t=i.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((o,c)=>hn(o,c)).filter((o,c,u)=>!c||hn(o,u[c-1])!==0);let i=[];i.push(e);for(let o of n){let c=hn(o,e),u=hn(o,t);if(c===0)i[0]=e.En();else if(c>0&&u<0)i.push(o),i.push(o.En());else if(u>0)break}i.push(t);let s=[];for(let o=0;o<i.length;o+=2){if(this.Yn(i[o],i[o+1]))return[];let c=i[o].Rn(this.uid,wa,U.empty()),u=i[o+1].Rn(this.uid,wa,U.empty());s.push(IDBKeyRange.bound(c,u))}return s}Yn(e,t){return hn(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(kg)}getMinOffset(e,t){return R.mapArray(this.Fn(t),n=>this.Mn(e,n).next(i=>i||B(44426))).next(kg)}};function Ng(r){return Le(r,Fs)}function Kr(r){return Le(r,Ss)}function vs(r){return Le(r,Gd)}function Hr(r){return Le(r,As)}function kg(r){G(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let i=r[n].indexState.offset;Bd(i,e)<0&&(e=i),t<i.largestBatchId&&(t=i.largestBatchId)}return new ft(e.readTime,e.documentKey,t)}var Og={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},gy=41943040,Ze=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};function _y(r,e,t){let n=r.store(vt),i=r.store(li),s=[],o=IDBKeyRange.only(t.batchId),c=0,u=n.X({range:o},(p,m,y)=>(c++,y.delete()));s.push(u.next(()=>{G(c===1,47070,{batchId:t.batchId})}));let h=[];for(let p of t.mutations){let m=p_(e,p.key.path,t.batchId);s.push(i.delete(m)),h.push(p.key)}return R.waitFor(s).next(()=>h)}function ic(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw B(14731);e=r.noDocument}return JSON.stringify(e).length}Ze.DEFAULT_COLLECTION_PERCENTILE=10,Ze.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Ze.DEFAULT=new Ze(gy,Ze.DEFAULT_COLLECTION_PERCENTILE,Ze.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Ze.DISABLED=new Ze(-1,0,0);var sc=class r{constructor(e,t,n,i){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=i,this.Zn={}}static yt(e,t,n,i){G(e.uid!=="",64387);let s=e.isAuthenticated()?e.uid:"";return new r(s,t,n,i)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return dn(e).X({index:dr,range:n},(i,s,o)=>{t=!1,o.done()}).next(()=>t)}addMutationBatch(e,t,n,i){let s=ei(e),o=dn(e);return o.add({}).next(c=>{G(typeof c=="number",49019);let u=new Gs(c,t,n,i),h=function(S,N,V){let O=V.baseMutations.map(z=>Js(S.gt,z)),H=V.mutations.map(z=>Js(S.gt,z));return{userId:N,batchId:V.batchId,localWriteTimeMs:V.localWriteTime.toMillis(),baseMutations:O,mutations:H}}(this.serializer,this.userId,u),p=[],m=new he((y,S)=>ee(y.canonicalString(),S.canonicalString()));for(let y of i){let S=p_(this.userId,y.key.path,c);m=m.add(y.key.path.popLast()),p.push(o.put(h)),p.push(s.put(S,FE))}return m.forEach(y=>{p.push(this.indexManager.addToCollectionParentIndex(e,y))}),e.addOnCommittedListener(()=>{this.Zn[c]=u.keys()}),R.waitFor(p).next(()=>u)})}lookupMutationBatch(e,t){return dn(e).get(t).next(n=>n?(G(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),ur(this.serializer,n)):null)}Xn(e,t){return this.Zn[t]?R.resolve(this.Zn[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let i=n.keys();return this.Zn[t]=i,i}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,i=IDBKeyRange.lowerBound([this.userId,n]),s=null;return dn(e).X({index:dr,range:i},(o,c,u)=>{c.userId===this.userId&&(G(c.batchId>=n,47524,{er:n}),s=ur(this.serializer,c)),u.done()}).next(()=>s)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]),n=mr;return dn(e).X({index:dr,range:t,reverse:!0},(i,s,o)=>{n=s.batchId,o.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,mr],[this.userId,Number.POSITIVE_INFINITY]);return dn(e).j(dr,t).next(n=>n.map(i=>ur(this.serializer,i)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=Aa(this.userId,t.path),i=IDBKeyRange.lowerBound(n),s=[];return ei(e).X({range:i},(o,c,u)=>{let[h,p,m]=o,y=Ct(p);if(h===this.userId&&t.path.isEqual(y))return dn(e).get(m).next(S=>{if(!S)throw B(61480,{tr:o,batchId:m});G(S.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:S.userId,batchId:m}),s.push(ur(this.serializer,S))});u.done()}).next(()=>s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new he(ee),i=[];return t.forEach(s=>{let o=Aa(this.userId,s.path),c=IDBKeyRange.lowerBound(o),u=ei(e).X({range:c},(h,p,m)=>{let[y,S,N]=h,V=Ct(S);y===this.userId&&s.path.isEqual(V)?n=n.add(N):m.done()});i.push(u)}),R.waitFor(i).next(()=>this.nr(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,i=n.length+1,s=Aa(this.userId,n),o=IDBKeyRange.lowerBound(s),c=new he(ee);return ei(e).X({range:o},(u,h,p)=>{let[m,y,S]=u,N=Ct(y);m===this.userId&&n.isPrefixOf(N)?N.length===i&&(c=c.add(S)):p.done()}).next(()=>this.nr(e,c))}nr(e,t){let n=[],i=[];return t.forEach(s=>{i.push(dn(e).get(s).next(o=>{if(o===null)throw B(35274,{batchId:s});G(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:s}),n.push(ur(this.serializer,o))}))}),R.waitFor(i).next(()=>n)}removeMutationBatch(e,t){return _y(e.ce,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.rr(t.batchId)}),R.forEach(n,i=>this.referenceDelegate.markPotentiallyOrphaned(e,i))))}rr(e){delete this.Zn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return R.resolve();let n=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),i=[];return ei(e).X({range:n},(s,o,c)=>{if(s[0]===this.userId){let u=Ct(s[1]);i.push(u)}else c.done()}).next(()=>{G(i.length===0,56720,{ir:i.map(s=>s.canonicalString())})})})}containsKey(e,t){return yy(e,this.userId,t)}sr(e){return vy(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:mr,lastStreamToken:""})}};function yy(r,e,t){let n=Aa(e,t.path),i=n[1],s=IDBKeyRange.lowerBound(n),o=!1;return ei(r).X({range:s,Z:!0},(c,u,h)=>{let[p,m,y]=c;p===e&&m===i&&(o=!0),h.done()}).next(()=>o)}function dn(r){return Le(r,vt)}function ei(r){return Le(r,li)}function vy(r){return Le(r,Ls)}var Ei=class r{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new r(0)}static ur(){return new r(-1)}};var Dh=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.cr(e).next(t=>{let n=new Ei(t.highestTargetId);return t.highestTargetId=n.next(),this.lr(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.cr(e).next(t=>K.fromTimestamp(new fe(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.cr(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.cr(e).next(i=>(i.highestListenSequenceNumber=t,n&&(i.lastRemoteSnapshotVersion=n.toTimestamp()),t>i.highestListenSequenceNumber&&(i.highestListenSequenceNumber=t),this.lr(e,i)))}addTargetData(e,t){return this.hr(e,t).next(()=>this.cr(e).next(n=>(n.targetCount+=1,this.Pr(t,n),this.lr(e,n))))}updateTargetData(e,t){return this.hr(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>Qr(e).delete(t.targetId)).next(()=>this.cr(e)).next(n=>(G(n.targetCount>0,8065),n.targetCount-=1,this.lr(e,n)))}removeTargets(e,t,n){let i=0,s=[];return Qr(e).X((o,c)=>{let u=Ts(c);u.sequenceNumber<=t&&n.get(u.targetId)===null&&(i++,s.push(this.removeTargetData(e,u)))}).next(()=>R.waitFor(s)).next(()=>i)}forEachTarget(e,t){return Qr(e).X((n,i)=>{let s=Ts(i);t(s)})}cr(e){return xg(e).get(qa).next(t=>(G(t!==null,2888),t))}lr(e,t){return xg(e).put(qa,t)}hr(e,t){return Qr(e).put(dy(this.serializer,t))}Pr(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.cr(e).next(t=>t.targetCount)}getTargetData(e,t){let n=vr(t),i=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),s=null;return Qr(e).X({range:i,index:g_},(o,c,u)=>{let h=Ts(c);co(t,h.target)&&(s=h,u.done())}).next(()=>s)}addMatchingKeys(e,t,n){let i=[],s=pn(e);return t.forEach(o=>{let c=We(o.path);i.push(s.put({targetId:n,path:c})),i.push(this.referenceDelegate.addReference(e,n,o))}),R.waitFor(i)}removeMatchingKeys(e,t,n){let i=pn(e);return R.forEach(t,s=>{let o=We(s.path);return R.waitFor([i.delete([n,o]),this.referenceDelegate.removeReference(e,n,s)])})}removeMatchingKeysForTargetId(e,t){let n=pn(e),i=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(i)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),i=pn(e),s=ie();return i.X({range:n,Z:!0},(o,c,u)=>{let h=Ct(o[1]),p=new U(h);s=s.add(p)}).next(()=>s)}containsKey(e,t){let n=We(t.path),i=IDBKeyRange.bound([n],[o_(n)],!1,!0),s=0;return pn(e).X({index:$d,Z:!0,range:i},([o,c],u,h)=>{o!==0&&(s++,h.done())}).next(()=>s>0)}Et(e,t){return Qr(e).get(t).next(n=>n?Ts(n):null)}};function Qr(r){return Le(r,hi)}function xg(r){return Le(r,gr)}function pn(r){return Le(r,di)}var Vg="LruGarbageCollector",Iy=1048576;function Lg([r,e],[t,n]){let i=ee(r,t);return i===0?ee(e,n):i}var Nh=class{constructor(e){this.Tr=e,this.buffer=new he(Lg),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();Lg(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},oc=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){x(Vg,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Ln(t)?x(Vg,"Ignoring IndexedDB error during garbage collection: ",t):await Vn(t)}await this.Rr(3e5)})}},kh=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return R.resolve(Ge.ue);let n=new Nh(t);return this.Vr.forEachTarget(e,i=>n.Er(i.sequenceNumber)).next(()=>this.Vr.gr(e,i=>n.Er(i))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Vr.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(x("LruGarbageCollector","Garbage collection skipped; disabled"),R.resolve(Og)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(x("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Og):this.pr(e,t))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let n,i,s,o,c,u,h,p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(m=>(m>this.params.maximumSequenceNumbersToCollect?(x("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,o=Date.now(),this.nthSequenceNumber(e,i))).next(m=>(n=m,c=Date.now(),this.removeTargets(e,n,t))).next(m=>(s=m,u=Date.now(),this.removeOrphanedDocuments(e,n))).next(m=>(h=Date.now(),Jr()<=se.DEBUG&&x("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-p}ms
	Determined least recently used ${i} in `+(c-o)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${m} documents in `+(h-u)+`ms
Total Duration: ${h-p}ms`),R.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:m})))}};function wy(r,e){return new kh(r,e)}var Oh=class{constructor(e,t){this.db=e,this.garbageCollector=wy(this,t)}mr(e){let t=this.yr(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(i=>n+i))}yr(e){let t=0;return this.gr(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}gr(e,t){return this.wr(e,(n,i)=>t(i))}addReference(e,t,n){return Ea(e,n)}removeReference(e,t,n){return Ea(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Ea(e,t)}Sr(e,t){return function(i,s){let o=!1;return vy(i).ee(c=>yy(i,c,s).next(u=>(u&&(o=!0),R.resolve(!u)))).next(()=>o)}(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),i=[],s=0;return this.wr(e,(o,c)=>{if(c<=t){let u=this.Sr(e,o).next(h=>{if(!h)return s++,n.getEntry(e,o).next(()=>(n.removeEntry(o,K.min()),pn(e).delete(function(m){return[0,We(m.path)]}(o))))});i.push(u)}}).next(()=>R.waitFor(i)).next(()=>n.apply(e)).next(()=>s)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Ea(e,t)}wr(e,t){let n=pn(e),i,s=Ge.ue;return n.X({index:$d},([o,c],{path:u,sequenceNumber:h})=>{o===0?(s!==Ge.ue&&t(new U(Ct(i)),s),s=h,i=u):s=Ge.ue}).next(()=>{s!==Ge.ue&&t(new U(Ct(i)),s)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function Ea(r,e){return pn(r).put(function(n,i){return{targetId:0,path:We(n.path),sequenceNumber:i}}(e,r.currentSequenceNumber))}var ac=class{constructor(){this.changes=new wt(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ve.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?R.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var xh=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return sr(e).put(n)}removeEntry(e,t,n){return sr(e).delete(function(s,o){let c=s.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],ec(o),c[c.length-1]]}(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.br(e,n)))}getEntry(e,t){let n=Ve.newInvalidDocument(t);return sr(e).X({index:Sa,range:IDBKeyRange.only(Is(t))},(i,s)=>{n=this.Dr(t,s)}).next(()=>n)}vr(e,t){let n={size:0,document:Ve.newInvalidDocument(t)};return sr(e).X({index:Sa,range:IDBKeyRange.only(Is(t))},(i,s)=>{n={document:this.Dr(t,s),size:ic(s)}}).next(()=>n)}getEntries(e,t){let n=at();return this.Cr(e,t,(i,s)=>{let o=this.Dr(i,s);n=n.insert(i,o)}).next(()=>n)}Fr(e,t){let n=at(),i=new _e(U.comparator);return this.Cr(e,t,(s,o)=>{let c=this.Dr(s,o);n=n.insert(s,c),i=i.insert(s,ic(o))}).next(()=>({documents:n,Mr:i}))}Cr(e,t,n){if(t.isEmpty())return R.resolve();let i=new he(Ug);t.forEach(u=>i=i.add(u));let s=IDBKeyRange.bound(Is(i.first()),Is(i.last())),o=i.getIterator(),c=o.getNext();return sr(e).X({index:Sa,range:s},(u,h,p)=>{let m=U.fromSegments([...h.prefixPath,h.collectionGroup,h.documentId]);for(;c&&Ug(c,m)<0;)n(c,null),c=o.getNext();c&&c.isEqual(m)&&(n(c,h),c=o.hasNext()?o.getNext():null),c?p.G(Is(c)):p.done()}).next(()=>{for(;c;)n(c,null),c=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,t,n,i,s){let o=t.path,c=[o.popLast().toArray(),o.lastSegment(),ec(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],u=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return sr(e).j(IDBKeyRange.bound(c,u,!0)).next(h=>{s==null||s.incrementDocumentReadCount(h.length);let p=at();for(let m of h){let y=this.Dr(U.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);y.isFoundDocument()&&(lo(t,y)||i.has(y.key))&&(p=p.insert(y.key,y))}return p})}getAllFromCollectionGroup(e,t,n,i){let s=at(),o=Fg(t,n),c=Fg(t,ft.max());return sr(e).X({index:m_,range:IDBKeyRange.bound(o,c,!0)},(u,h,p)=>{let m=this.Dr(U.fromSegments(h.prefixPath.concat(h.collectionGroup,h.documentId)),h);s=s.insert(m.key,m),s.size===i&&p.done()}).next(()=>s)}newChangeBuffer(e){return new Vh(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Mg(e).get(Kl).next(t=>(G(!!t,20021),t))}br(e,t){return Mg(e).put(Kl,t)}Dr(e,t){if(t){let n=FT(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(K.min())))return n}return Ve.newInvalidDocument(e)}};function Ey(r){return new xh(r)}var Vh=class extends ac{constructor(e,t){super(),this.Or=e,this.trackRemovals=t,this.Nr=new wt(n=>n.toString(),(n,i)=>n.isEqual(i))}applyChanges(e){let t=[],n=0,i=new he((s,o)=>ee(s.canonicalString(),o.canonicalString()));return this.changes.forEach((s,o)=>{let c=this.Nr.get(s);if(t.push(this.Or.removeEntry(e,s,c.readTime)),o.isValidDocument()){let u=wg(this.Or.serializer,o);i=i.add(s.path.popLast());let h=ic(u);n+=h-c.size,t.push(this.Or.addEntry(e,s,u))}else if(n-=c.size,this.trackRemovals){let u=wg(this.Or.serializer,o.convertToNoDocument(K.min()));t.push(this.Or.addEntry(e,s,u))}}),i.forEach(s=>{t.push(this.Or.indexManager.addToCollectionParentIndex(e,s))}),t.push(this.Or.updateMetadata(e,n)),R.waitFor(t)}getFromCache(e,t){return this.Or.vr(e,t).next(n=>(this.Nr.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.Or.Fr(e,t).next(({documents:n,Mr:i})=>(i.forEach((s,o)=>{this.Nr.set(s,{size:o,readTime:n.get(s).readTime})}),n))}};function Mg(r){return Le(r,Ms)}function sr(r){return Le(r,Ua)}function Is(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function Fg(r,e){let t=e.documentKey.path.toArray();return[r,ec(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function Ug(r,e){let t=r.path.toArray(),n=e.path.toArray(),i=0;for(let s=0;s<t.length-2&&s<n.length-2;++s)if(i=ee(t[s],n[s]),i)return i;return i=ee(t.length,n.length),i||(i=ee(t[t.length-2],n[n.length-2]),i||ee(t[t.length-1],n[n.length-1]))}var Lh=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var cc=class{constructor(e,t,n,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=i}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(n=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(n!==null&&Ds(n.mutation,i,ot.empty(),fe.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,ie()).next(()=>n))}getLocalViewOfDocuments(e,t,n=ie()){let i=Dt();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,n).next(s=>{let o=Es();return s.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let n=Dt();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,ie()))}populateOverlays(e,t,n){let i=[];return n.forEach(s=>{t.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,n,i){let s=at(),o=Cs(),c=function(){return Cs()}();return t.forEach((u,h)=>{let p=n.get(h.key);i.has(h.key)&&(p===void 0||p.mutation instanceof Et)?s=s.insert(h.key,h):p!==void 0?(o.set(h.key,p.mutation.getFieldMask()),Ds(p.mutation,h,p.mutation.getFieldMask(),fe.now())):o.set(h.key,ot.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((h,p)=>o.set(h,p)),t.forEach((h,p)=>{var m;return c.set(h,new Lh(p,(m=o.get(h))!==null&&m!==void 0?m:null))}),c))}recalculateAndSaveOverlays(e,t){let n=Cs(),i=new _e((o,c)=>o-c),s=ie();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let h=t.get(u);if(h===null)return;let p=n.get(u)||ot.empty();p=c.applyToLocalView(h,p),n.set(u,p);let m=(i.get(c.batchId)||ie()).add(u);i=i.insert(c.batchId,m)})}).next(()=>{let o=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,p=u.value,m=G_();p.forEach(y=>{if(!s.has(y)){let S=Y_(t.get(y),n.get(y));S!==null&&m.set(y,S),s=s.add(y)}}),o.push(this.documentOverlayCache.saveOverlays(e,h,m))}return R.waitFor(o)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,i){return function(o){return U.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):U_(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,i):this.getDocumentsMatchingCollectionQuery(e,t,n,i)}getNextDocuments(e,t,n,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,i).next(s=>{let o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,i-s.size):R.resolve(Dt()),c=ai,u=s;return o.next(h=>R.forEach(h,(p,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),s.get(p)?R.resolve():this.remoteDocumentCache.getEntry(e,p).next(y=>{u=u.insert(p,y)}))).next(()=>this.populateOverlays(e,h,s)).next(()=>this.computeViews(e,u,h,ie())).next(p=>({batchId:c,changes:$_(p)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new U(t)).next(n=>{let i=Es();return n.isFoundDocument()&&(i=i.insert(n.key,n)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,n,i){let s=t.collectionGroup,o=Es();return this.indexManager.getCollectionParents(e,s).next(c=>R.forEach(c,u=>{let h=function(m,y){return new An(y,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)}(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,n,i).next(p=>{p.forEach((m,y)=>{o=o.insert(m,y)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,n,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,s,i))).next(o=>{s.forEach((u,h)=>{let p=h.getKey();o.get(p)===null&&(o=o.insert(p,Ve.newInvalidDocument(p)))});let c=Es();return o.forEach((u,h)=>{let p=s.get(u);p!==void 0&&Ds(p.mutation,h,ot.empty(),fe.now()),lo(t,h)&&(c=c.insert(u,h))}),c})}};var Mh=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return R.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,function(i){return{id:i.id,version:i.version,createTime:Me(i.createTime)}}(t)),R.resolve()}getNamedQuery(e,t){return R.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,function(i){return{name:i.name,query:fy(i.bundledQuery),readTime:Me(i.readTime)}}(t)),R.resolve()}};var Fh=class{constructor(){this.overlays=new _e(U.comparator),this.kr=new Map}getOverlay(e,t){return R.resolve(this.overlays.get(t))}getOverlays(e,t){let n=Dt();return R.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&n.set(i,s)})).next(()=>n)}saveOverlays(e,t,n){return n.forEach((i,s)=>{this.wt(e,t,s)}),R.resolve()}removeOverlaysForBatchId(e,t,n){let i=this.kr.get(n);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.kr.delete(n)),R.resolve()}getOverlaysForCollection(e,t,n){let i=Dt(),s=t.length+1,o=new U(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>n&&i.set(u.getKey(),u)}return R.resolve(i)}getOverlaysForCollectionGroup(e,t,n,i){let s=new _e((h,p)=>h-p),o=this.overlays.getIterator();for(;o.hasNext();){let h=o.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>n){let p=s.get(h.largestBatchId);p===null&&(p=Dt(),s=s.insert(h.largestBatchId,p)),p.set(h.getKey(),h)}}let c=Dt(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((h,p)=>c.set(h,p)),!(c.size()>=i)););return R.resolve(c)}wt(e,t,n){let i=this.overlays.get(n.key);if(i!==null){let o=this.kr.get(i.largestBatchId).delete(n.key);this.kr.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(n.key,new Ws(t,n));let s=this.kr.get(t);s===void 0&&(s=ie(),this.kr.set(t,s)),this.kr.set(t,s.add(n.key))}};var Uh=class{constructor(){this.sessionToken=Ne.EMPTY_BYTE_STRING}getSessionToken(e){return R.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,R.resolve()}};var Xs=class{constructor(){this.qr=new he(Re.Qr),this.$r=new he(Re.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let n=new Re(e,t);this.qr=this.qr.add(n),this.$r=this.$r.add(n)}Kr(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Wr(new Re(e,t))}Gr(e,t){e.forEach(n=>this.removeReference(n,t))}zr(e){let t=new U(new ue([])),n=new Re(t,e),i=new Re(t,e+1),s=[];return this.$r.forEachInRange([n,i],o=>{this.Wr(o),s.push(o.key)}),s}jr(){this.qr.forEach(e=>this.Wr(e))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new U(new ue([])),n=new Re(t,e),i=new Re(t,e+1),s=ie();return this.$r.forEachInRange([n,i],o=>{s=s.add(o.key)}),s}containsKey(e){let t=new Re(e,0),n=this.qr.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},Re=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return U.comparator(e.key,t.key)||ee(e.Hr,t.Hr)}static Ur(e,t){return ee(e.Hr,t.Hr)||U.comparator(e.key,t.key)}};var qh=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new he(Re.Qr)}checkEmpty(e){return R.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,i){let s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new Gs(s,t,n,i);this.mutationQueue.push(o);for(let c of i)this.Yr=this.Yr.add(new Re(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return R.resolve(o)}lookupMutationBatch(e,t){return R.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,i=this.Xr(n),s=i<0?0:i;return R.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return R.resolve(this.mutationQueue.length===0?mr:this.er-1)}getAllMutationBatches(e){return R.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new Re(t,0),i=new Re(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([n,i],o=>{let c=this.Zr(o.Hr);s.push(c)}),R.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new he(ee);return t.forEach(i=>{let s=new Re(i,0),o=new Re(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,o],c=>{n=n.add(c.Hr)})}),R.resolve(this.ei(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,i=n.length+1,s=n;U.isDocumentKey(s)||(s=s.child(""));let o=new Re(new U(s),0),c=new he(ee);return this.Yr.forEachWhile(u=>{let h=u.key.path;return!!n.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.Hr)),!0)},o),R.resolve(this.ei(c))}ei(e){let t=[];return e.forEach(n=>{let i=this.Zr(n);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){G(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.Yr;return R.forEach(t.mutations,i=>{let s=new Re(i.key,t.batchId);return n=n.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.Yr=n})}rr(e){}containsKey(e,t){let n=new Re(t,0),i=this.Yr.firstAfterOrEqual(n);return R.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,R.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var jh=class{constructor(e){this.ni=e,this.docs=function(){return new _e(U.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,i=this.docs.get(n),s=i?i.size:0,o=this.ni(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return R.resolve(n?n.document.mutableCopy():Ve.newInvalidDocument(t))}getEntries(e,t){let n=at();return t.forEach(i=>{let s=this.docs.get(i);n=n.insert(i,s?s.document.mutableCopy():Ve.newInvalidDocument(i))}),R.resolve(n)}getDocumentsMatchingQuery(e,t,n,i){let s=at(),o=t.path,c=new U(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:p}}=u.getNext();if(!o.isPrefixOf(h.path))break;h.path.length>o.length+1||Bd(l_(p),n)<=0||(i.has(p.key)||lo(t,p))&&(s=s.insert(p.key,p.mutableCopy()))}return R.resolve(s)}getAllFromCollectionGroup(e,t,n,i){B(9500)}ri(e,t){return R.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new Bh(this)}getSize(e){return R.resolve(this.size)}},Bh=class extends ac{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach((n,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(n)}),R.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var zh=class{constructor(e){this.persistence=e,this.ii=new wt(t=>vr(t),co),this.lastRemoteSnapshotVersion=K.min(),this.highestTargetId=0,this.si=0,this.oi=new Xs,this.targetCount=0,this._i=Ei.ar()}forEachTarget(e,t){return this.ii.forEach((n,i)=>t(i)),R.resolve()}getLastRemoteSnapshotVersion(e){return R.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return R.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),R.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.si&&(this.si=t),R.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new Ei(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,R.resolve()}updateTargetData(e,t){return this.hr(t),R.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,R.resolve()}removeTargets(e,t,n){let i=0,s=[];return this.ii.forEach((o,c)=>{c.sequenceNumber<=t&&n.get(c.targetId)===null&&(this.ii.delete(o),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)}),R.waitFor(s).next(()=>i)}getTargetCount(e){return R.resolve(this.targetCount)}getTargetData(e,t){let n=this.ii.get(t)||null;return R.resolve(n)}addMatchingKeys(e,t,n){return this.oi.Kr(t,n),R.resolve()}removeMatchingKeys(e,t,n){this.oi.Gr(t,n);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),R.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),R.resolve()}getMatchingKeysForTargetId(e,t){let n=this.oi.Jr(t);return R.resolve(n)}containsKey(e,t){return R.resolve(this.oi.containsKey(t))}};var Zs=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new Ge(0),this.ci=!1,this.ci=!0,this.li=new Uh,this.referenceDelegate=e(this),this.hi=new zh(this),this.indexManager=new Ph,this.remoteDocumentCache=function(i){return new jh(i)}(n=>this.referenceDelegate.Pi(n)),this.serializer=new Za(t),this.Ti=new Mh(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Fh,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.ai[e.toKey()];return n||(n=new qh(t,this.referenceDelegate),this.ai[e.toKey()]=n),n}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,n){x("MemoryPersistence","Starting transaction:",e);let i=new $h(this.ui.next());return this.referenceDelegate.Ii(),n(i).next(s=>this.referenceDelegate.di(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Ei(e,t){return R.or(Object.values(this.ai).map(n=>()=>n.containsKey(e,t)))}},$h=class extends La{constructor(e){super(),this.currentSequenceNumber=e}},uc=class r{constructor(e){this.persistence=e,this.Ai=new Xs,this.Ri=null}static Vi(e){return new r(e)}get mi(){if(this.Ri)return this.Ri;throw B(60996)}addReference(e,t,n){return this.Ai.addReference(n,t),this.mi.delete(n.toString()),R.resolve()}removeReference(e,t,n){return this.Ai.removeReference(n,t),this.mi.add(n.toString()),R.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),R.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach(i=>this.mi.add(i.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(s=>this.mi.add(s.toString()))}).next(()=>n.removeTargetData(e,t))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return R.forEach(this.mi,n=>{let i=U.fromPath(n);return this.fi(e,i).next(s=>{s||t.removeEntry(i,K.min())})}).next(()=>(this.Ri=null,t.apply(e)))}updateLimboDocument(e,t){return this.fi(e,t).next(n=>{n?this.mi.delete(t.toString()):this.mi.add(t.toString())})}Pi(e){return 0}fi(e,t){return R.or([()=>R.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},lc=class r{constructor(e,t){this.persistence=e,this.gi=new wt(n=>We(n.path),(n,i)=>n.isEqual(i)),this.garbageCollector=wy(this,t)}static Vi(e,t){return new r(e,t)}Ii(){}di(e){return R.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(i=>n+i))}yr(e){let t=0;return this.gr(e,n=>{t++}).next(()=>t)}gr(e,t){return R.forEach(this.gi,(n,i)=>this.Sr(e,n,i).next(s=>s?R.resolve():t(i)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,o=>this.Sr(e,o,t).next(c=>{c||(n++,s.removeEntry(o,K.min()))})).next(()=>s.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),R.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.gi.set(n,e.currentSequenceNumber),R.resolve()}removeReference(e,t,n){return this.gi.set(n,e.currentSequenceNumber),R.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),R.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Pa(e.data.value)),t}Sr(e,t,n){return R.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return R.resolve(i!==void 0&&i>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Gh=class{constructor(e){this.serializer=e}q(e,t,n,i){let s=new Ma("createOrUpgrade",t);n<1&&i>=1&&(function(u){u.createObjectStore(ao)}(e),function(u){u.createObjectStore(Ls,{keyPath:ME}),u.createObjectStore(vt,{keyPath:Xm,autoIncrement:!0}).createIndex(dr,Zm,{unique:!0}),u.createObjectStore(li)}(e),qg(e),function(u){u.createObjectStore(ar)}(e));let o=R.resolve();return n<3&&i>=3&&(n!==0&&(function(u){u.deleteObjectStore(di),u.deleteObjectStore(hi),u.deleteObjectStore(gr)}(e),qg(e)),o=o.next(()=>function(u){let h=u.store(gr),p={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:K.min().toTimestamp(),targetCount:0};return h.put(qa,p)}(s))),n<4&&i>=4&&(n!==0&&(o=o.next(()=>function(u,h){return h.store(vt).j().next(m=>{u.deleteObjectStore(vt),u.createObjectStore(vt,{keyPath:Xm,autoIncrement:!0}).createIndex(dr,Zm,{unique:!0});let y=h.store(vt),S=m.map(N=>y.put(N));return R.waitFor(S)})}(e,s))),o=o.next(()=>{(function(u){u.createObjectStore(fi,{keyPath:WE})})(e)})),n<5&&i>=5&&(o=o.next(()=>this.pi(s))),n<6&&i>=6&&(o=o.next(()=>(function(u){u.createObjectStore(Ms)}(e),this.yi(s)))),n<7&&i>=7&&(o=o.next(()=>this.wi(s))),n<8&&i>=8&&(o=o.next(()=>this.Si(e,s))),n<9&&i>=9&&(o=o.next(()=>{(function(u){u.objectStoreNames.contains("remoteDocumentChanges")&&u.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&i>=10&&(o=o.next(()=>this.bi(s))),n<11&&i>=11&&(o=o.next(()=>{(function(u){u.createObjectStore(xc,{keyPath:KE})})(e),function(u){u.createObjectStore(Vc,{keyPath:HE})}(e)})),n<12&&i>=12&&(o=o.next(()=>{(function(u){let h=u.createObjectStore(Lc,{keyPath:tT});h.createIndex(Ql,nT,{unique:!1}),h.createIndex(v_,rT,{unique:!1})})(e)})),n<13&&i>=13&&(o=o.next(()=>function(u){let h=u.createObjectStore(Ua,{keyPath:UE});h.createIndex(Sa,qE),h.createIndex(m_,jE)}(e)).next(()=>this.Di(e,s)).next(()=>e.deleteObjectStore(ar))),n<14&&i>=14&&(o=o.next(()=>this.Ci(e,s))),n<15&&i>=15&&(o=o.next(()=>function(u){u.createObjectStore(Gd,{keyPath:QE,autoIncrement:!0}).createIndex(Hl,JE,{unique:!1}),u.createObjectStore(As,{keyPath:YE}).createIndex(__,XE,{unique:!1}),u.createObjectStore(Ss,{keyPath:ZE}).createIndex(y_,eT,{unique:!1})}(e))),n<16&&i>=16&&(o=o.next(()=>{t.objectStore(As).clear()}).next(()=>{t.objectStore(Ss).clear()})),n<17&&i>=17&&(o=o.next(()=>{(function(u){u.createObjectStore(Wd,{keyPath:iT})})(e)})),n<18&&i>=18&&Ru()&&(o=o.next(()=>{t.objectStore(As).clear()}).next(()=>{t.objectStore(Ss).clear()})),o}yi(e){let t=0;return e.store(ar).X((n,i)=>{t+=ic(i)}).next(()=>{let n={byteSize:t};return e.store(Ms).put(Kl,n)})}pi(e){let t=e.store(Ls),n=e.store(vt);return t.j().next(i=>R.forEach(i,s=>{let o=IDBKeyRange.bound([s.userId,mr],[s.userId,s.lastAcknowledgedBatchId]);return n.j(dr,o).next(c=>R.forEach(c,u=>{G(u.userId===s.userId,18650,"Cannot process batch from unexpected user",{batchId:u.batchId});let h=ur(this.serializer,u);return _y(e,s.userId,h).next(()=>{})}))}))}wi(e){let t=e.store(di),n=e.store(ar);return e.store(gr).get(qa).next(i=>{let s=[];return n.X((o,c)=>{let u=new ue(o),h=function(m){return[0,We(m)]}(u);s.push(t.get(h).next(p=>p?R.resolve():(m=>t.put({targetId:0,path:We(m),sequenceNumber:i.highestListenSequenceNumber}))(u)))}).next(()=>R.waitFor(s))})}Si(e,t){e.createObjectStore(Fs,{keyPath:GE});let n=t.store(Fs),i=new Ys,s=o=>{if(i.add(o)){let c=o.lastSegment(),u=o.popLast();return n.put({collectionId:c,parent:We(u)})}};return t.store(ar).X({Z:!0},(o,c)=>{let u=new ue(o);return s(u.popLast())}).next(()=>t.store(li).X({Z:!0},([o,c,u],h)=>{let p=Ct(c);return s(p.popLast())}))}bi(e){let t=e.store(hi);return t.X((n,i)=>{let s=Ts(i),o=dy(this.serializer,s);return t.put(o)})}Di(e,t){let n=t.store(ar),i=[];return n.X((s,o)=>{let c=t.store(Ua),u=function(m){return m.document?new U(ue.fromString(m.document.name).popFirst(5)):m.noDocument?U.fromSegments(m.noDocument.path):m.unknownDocument?U.fromSegments(m.unknownDocument.path):B(36783)}(o).path.toArray(),h={prefixPath:u.slice(0,u.length-2),collectionGroup:u[u.length-2],documentId:u[u.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};i.push(c.put(h))}).next(()=>R.waitFor(i))}Ci(e,t){let n=t.store(vt),i=Ey(this.serializer),s=new Zs(uc.Vi,this.serializer.gt);return n.j().next(o=>{let c=new Map;return o.forEach(u=>{var h;let p=(h=c.get(u.userId))!==null&&h!==void 0?h:ie();ur(this.serializer,u).keys().forEach(m=>p=p.add(m)),c.set(u.userId,p)}),R.forEach(c,(u,h)=>{let p=new Pe(h),m=tc.yt(this.serializer,p),y=s.getIndexManager(p),S=sc.yt(p,this.serializer,y,s.referenceDelegate);return new cc(i,S,m,y).recalculateAndSaveOverlaysForDocumentKeys(new Us(t,Ge.ue),u).next()})})}};function qg(r){r.createObjectStore(di,{keyPath:zE}).createIndex($d,$E,{unique:!0}),r.createObjectStore(hi,{keyPath:"targetId"}).createIndex(g_,BE,{unique:!0}),r.createObjectStore(gr)}var fn="IndexedDbPersistence",Cl=18e5,Dl=5e3,Nl="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",jT="main",Wh=class r{constructor(e,t,n,i,s,o,c,u,h,p,m=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Fi=s,this.window=o,this.document=c,this.Mi=h,this.xi=p,this.Oi=m,this.ui=null,this.ci=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Ni=null,this.inForeground=!1,this.Bi=null,this.Li=null,this.ki=Number.NEGATIVE_INFINITY,this.qi=y=>Promise.resolve(),!r.C())throw new L(D.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Oh(this,i),this.Qi=t+jT,this.serializer=new Za(u),this.$i=new ui(this.Qi,this.Oi,new Gh(this.serializer)),this.li=new wh,this.hi=new Dh(this.referenceDelegate,this.serializer),this.remoteDocumentCache=Ey(this.serializer),this.Ti=new Ih,this.window&&this.window.localStorage?this.Ui=this.window.localStorage:(this.Ui=null,p===!1&&be(fn,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Ki().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new L(D.FAILED_PRECONDITION,Nl);return this.Wi(),this.Gi(),this.zi(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.hi.getHighestSequenceNumber(e))}).then(e=>{this.ui=new Ge(e,this.Mi)}).then(()=>{this.ci=!0}).catch(e=>(this.$i&&this.$i.close(),Promise.reject(e)))}ji(e){return this.qi=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.$i.setDatabaseDeletedListener(e)}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Fi.enqueueAndForget(async()=>{this.started&&await this.Ki()}))}Ki(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Ta(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Ji(e).next(t=>{t||(this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)))})}).next(()=>this.Hi(e)).next(t=>this.isPrimary&&!t?this.Yi(e).next(()=>!1):!!t&&this.Zi(e).next(()=>!0))).catch(e=>{if(Ln(e))return x(fn,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return x(fn,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Fi.enqueueRetryable(()=>this.qi(e)),this.isPrimary=e})}Ji(e){return ws(e).get($r).next(t=>R.resolve(this.Xi(t)))}es(e){return Ta(e).delete(this.clientId)}async ts(){if(this.isPrimary&&!this.ns(this.ki,Cl)){this.ki=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=Le(t,fi);return n.j().next(i=>{let s=this.rs(i,Cl),o=i.filter(c=>s.indexOf(c)===-1);return R.forEach(o,c=>n.delete(c.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ui)for(let t of e)this.Ui.removeItem(this.ss(t.clientId))}}zi(){this.Li=this.Fi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Ki().then(()=>this.ts()).then(()=>this.zi()))}Xi(e){return!!e&&e.ownerId===this.clientId}Hi(e){return this.xi?R.resolve(!0):ws(e).get($r).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,Dl)&&!this._s(t.ownerId)){if(this.Xi(t)&&this.networkEnabled)return!0;if(!this.Xi(t)){if(!t.allowTabSynchronization)throw new L(D.FAILED_PRECONDITION,Nl);return!1}}return!(!this.networkEnabled||!this.inForeground)||Ta(e).j().next(n=>this.rs(n,Dl).find(i=>{if(this.clientId!==i.clientId){let s=!this.networkEnabled&&i.networkEnabled,o=!this.inForeground&&i.inForeground,c=this.networkEnabled===i.networkEnabled;if(s||o&&c)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&x(fn,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.ci=!1,this.us(),this.Li&&(this.Li.cancel(),this.Li=null),this.cs(),this.ls(),await this.$i.runTransaction("shutdown","readwrite",[ao,fi],e=>{let t=new Us(e,Ge.ue);return this.Yi(t).next(()=>this.es(t))}),this.$i.close(),this.hs()}rs(e,t){return e.filter(n=>this.ns(n.updateTimeMs,t)&&!this._s(n.clientId))}Ps(){return this.runTransaction("getActiveClients","readonly",e=>Ta(e).j().next(t=>this.rs(t,Cl).map(n=>n.clientId)))}get started(){return this.ci}getGlobalsCache(){return this.li}getMutationQueue(e,t){return sc.yt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Ch(e,this.serializer.gt.databaseId)}getDocumentOverlayCache(e){return tc.yt(this.serializer,e)}getBundleCache(){return this.Ti}runTransaction(e,t,n){x(fn,"Starting transaction:",e);let i=t==="readonly"?"readonly":"readwrite",s=function(u){return u===18?aT:u===17?T_:u===16?oT:u===15?Kd:u===14?E_:u===13?w_:u===12?sT:u===11?I_:void B(60245)}(this.Oi),o;return this.$i.runTransaction(e,i,s,c=>(o=new Us(c,this.ui?this.ui.next():Ge.ue),t==="readwrite-primary"?this.Ji(o).next(u=>!!u||this.Hi(o)).next(u=>{if(!u)throw be(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)),new L(D.FAILED_PRECONDITION,h_);return n(o)}).next(u=>this.Zi(o).next(()=>u)):this.Ts(o).next(()=>n(o)))).then(c=>(o.raiseOnCommittedEvent(),c))}Ts(e){return ws(e).get($r).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,Dl)&&!this._s(t.ownerId)&&!this.Xi(t)&&!(this.xi||this.allowTabSynchronization&&t.allowTabSynchronization))throw new L(D.FAILED_PRECONDITION,Nl)})}Zi(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return ws(e).put($r,t)}static C(){return ui.C()}Yi(e){let t=ws(e);return t.get($r).next(n=>this.Xi(n)?(x(fn,"Releasing primary lease."),t.delete($r)):R.resolve())}ns(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(be(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Wi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Bi=()=>{this.Fi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Ki()))},this.document.addEventListener("visibilitychange",this.Bi),this.inForeground=this.document.visibilityState==="visible")}cs(){this.Bi&&(this.document.removeEventListener("visibilitychange",this.Bi),this.Bi=null)}Gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Ni=()=>{this.us();let t=/(?:Version|Mobile)\/1[456]/;Su()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.Fi.enterRestrictedMode(!0),this.Fi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Ni))}ls(){this.Ni&&(this.window.removeEventListener("pagehide",this.Ni),this.Ni=null)}_s(e){var t;try{let n=((t=this.Ui)===null||t===void 0?void 0:t.getItem(this.ss(e)))!==null;return x(fn,`Client '${e}' ${n?"is":"is not"} zombied in LocalStorage`),n}catch(n){return be(fn,"Failed to get zombied client id.",n),!1}}us(){if(this.Ui)try{this.Ui.setItem(this.ss(this.clientId),String(Date.now()))}catch(e){be("Failed to set zombie client id.",e)}}hs(){if(this.Ui)try{this.Ui.removeItem(this.ss(this.clientId))}catch{}}ss(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function ws(r){return Le(r,ao)}function Ta(r){return Le(r,fi)}function Ty(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}var Kh=class r{constructor(e,t,n,i){this.targetId=e,this.fromCache=t,this.Is=n,this.ds=i}static Es(e,t){let n=ie(),i=ie();for(let s of t.docChanges)switch(s.type){case 0:n=n.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new r(e,t.fromCache,n,i)}};var Hh=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var hc=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return Su()?8:d_(ke())>0?6:4}()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,n,i){let s={result:null};return this.ps(e,t).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.ys(e,t,i,n).next(o=>{s.result=o})}).next(()=>{if(s.result)return;let o=new Hh;return this.ws(e,t,o).next(c=>{if(s.result=c,this.Rs)return this.Ss(e,t,o,c.size)})}).next(()=>s.result)}Ss(e,t,n,i){return n.documentReadCount<this.Vs?(Jr()<=se.DEBUG&&x("QueryEngine","SDK will not create cache indexes for query:",Yr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),R.resolve()):(Jr()<=se.DEBUG&&x("QueryEngine","Query:",Yr(t),"scans",n.documentReadCount,"local documents and returns",i,"documents as results."),n.documentReadCount>this.fs*i?(Jr()<=se.DEBUG&&x("QueryEngine","The SDK decides to create cache indexes for query:",Yr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,ct(t))):R.resolve())}ps(e,t){if(hg(t))return R.resolve(null);let n=ct(t);return this.indexManager.getIndexType(e,n).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=Ha(t,null,"F"),n=ct(t)),this.indexManager.getDocumentsMatchingTarget(e,n).next(s=>{let o=ie(...s);return this.gs.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,n).next(u=>{let h=this.bs(t,c);return this.Ds(t,h,o,u.readTime)?this.ps(e,Ha(t,null,"F")):this.vs(e,h,t,u)}))})))}ys(e,t,n,i){return hg(t)||i.isEqual(K.min())?R.resolve(null):this.gs.getDocuments(e,n).next(s=>{let o=this.bs(t,s);return this.Ds(t,o,n,i)?R.resolve(null):(Jr()<=se.DEBUG&&x("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Yr(t)),this.vs(e,o,t,u_(i,ai)).next(c=>c))})}bs(e,t){let n=new he(B_(e));return t.forEach((i,s)=>{lo(e,s)&&(n=n.add(s))}),n}Ds(e,t,n,i){if(e.limit===null)return!1;if(n.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,n){return Jr()<=se.DEBUG&&x("QueryEngine","Using full collection scan to execute query:",Yr(t)),this.gs.getDocumentsMatchingQuery(e,t,ft.min(),n)}vs(e,t,n,i){return this.gs.getDocumentsMatchingQuery(e,n,i).next(s=>(t.forEach(o=>{s=s.insert(o.key,o)}),s))}};var nf="LocalStore",BT=3e8,Qh=class{constructor(e,t,n,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new _e(ee),this.Ms=new wt(s=>vr(s),co),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(n)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new cc(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Fs))}};function by(r,e,t,n){return new Qh(r,e,t,n)}async function Ay(r,e){let t=$(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let i;return t.mutationQueue.getAllMutationBatches(n).next(s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(n))).next(s=>{let o=[],c=[],u=ie();for(let h of i){o.push(h.batchId);for(let p of h.mutations)u=u.add(p.key)}for(let h of s){c.push(h.batchId);for(let p of h.mutations)u=u.add(p.key)}return t.localDocuments.getDocuments(n,u).next(h=>({Bs:h,removedBatchIds:o,addedBatchIds:c}))})})}function zT(r,e){let t=$(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let i=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return function(c,u,h,p){let m=h.batch,y=m.keys(),S=R.resolve();return y.forEach(N=>{S=S.next(()=>p.getEntry(u,N)).next(V=>{let O=h.docVersions.get(N);G(O!==null,48541),V.version.compareTo(O)<0&&(m.applyToRemoteDocument(V,h),V.isValidDocument()&&(V.setReadTime(h.commitVersion),p.addEntry(V)))})}),S.next(()=>c.mutationQueue.removeMutationBatch(u,m))}(t,n,e,s).next(()=>s.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,function(c){let u=ie();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u}(e))).next(()=>t.localDocuments.getDocuments(n,i))})}function Sy(r){let e=$(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.hi.getLastRemoteSnapshotVersion(t))}function $T(r,e){let t=$(r),n=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{let o=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let c=[];e.targetChanges.forEach((p,m)=>{let y=i.get(m);if(!y)return;c.push(t.hi.removeMatchingKeys(s,p.removedDocuments,m).next(()=>t.hi.addMatchingKeys(s,p.addedDocuments,m)));let S=y.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?S=S.withResumeToken(Ne.EMPTY_BYTE_STRING,K.min()).withLastLimboFreeSnapshotVersion(K.min()):p.resumeToken.approximateByteSize()>0&&(S=S.withResumeToken(p.resumeToken,n)),i=i.insert(m,S),function(V,O,H){return V.resumeToken.approximateByteSize()===0||O.snapshotVersion.toMicroseconds()-V.snapshotVersion.toMicroseconds()>=BT?!0:H.addedDocuments.size+H.modifiedDocuments.size+H.removedDocuments.size>0}(y,S,p)&&c.push(t.hi.updateTargetData(s,S))});let u=at(),h=ie();if(e.documentUpdates.forEach(p=>{e.resolvedLimboDocuments.has(p)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,p))}),c.push(GT(s,o,e.documentUpdates).next(p=>{u=p.Ls,h=p.ks})),!n.isEqual(K.min())){let p=t.hi.getLastRemoteSnapshotVersion(s).next(m=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,n));c.push(p)}return R.waitFor(c).next(()=>o.apply(s)).next(()=>t.localDocuments.getLocalViewOfDocuments(s,u,h)).next(()=>u)}).then(s=>(t.Fs=i,s))}function GT(r,e,t){let n=ie(),i=ie();return t.forEach(s=>n=n.add(s)),e.getEntries(r,n).next(s=>{let o=at();return t.forEach((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(K.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):x(nf,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)}),{Ls:o,ks:i}})}function WT(r,e){let t=$(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=mr),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function dc(r,e){let t=$(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let i;return t.hi.getTargetData(n,e).next(s=>s?(i=s,R.resolve(i)):t.hi.allocateTargetId(n).next(o=>(i=new wi(e,o,"TargetPurposeListen",n.currentSequenceNumber),t.hi.addTargetData(n,i).next(()=>i))))}).then(n=>{let i=t.Fs.get(n.targetId);return(i===null||n.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(n.targetId,n),t.Ms.set(e,n.targetId)),n})}async function Ti(r,e,t){let n=$(r),i=n.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",s,o=>n.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!Ln(o))throw o;x(nf,`Failed to update sequence numbers for target ${e}: ${o}`)}n.Fs=n.Fs.remove(e),n.Ms.delete(i.target)}function Jh(r,e,t){let n=$(r),i=K.min(),s=ie();return n.persistence.runTransaction("Execute query","readwrite",o=>function(u,h,p){let m=$(u),y=m.Ms.get(p);return y!==void 0?R.resolve(m.Fs.get(y)):m.hi.getTargetData(h,p)}(n,o,ct(e)).next(c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,n.hi.getMatchingKeysForTargetId(o,c.targetId).next(u=>{s=u})}).next(()=>n.Cs.getDocumentsMatchingQuery(o,e,t?i:K.min(),t?s:ie())).next(c=>(Cy(n,j_(e),c),{documents:c,qs:s})))}function Ry(r,e){let t=$(r),n=$(t.hi),i=t.Fs.get(e);return i?Promise.resolve(i.target):t.persistence.runTransaction("Get target data","readonly",s=>n.Et(s,e).next(o=>o?o.target:null))}function Py(r,e){let t=$(r),n=t.xs.get(e)||K.min();return t.persistence.runTransaction("Get new document changes","readonly",i=>t.Os.getAllFromCollectionGroup(i,e,u_(n,ai),Number.MAX_SAFE_INTEGER)).then(i=>(Cy(t,e,i),i))}function Cy(r,e,t){let n=r.xs.get(e)||K.min();t.forEach((i,s)=>{s.readTime.compareTo(n)>0&&(n=s.readTime)}),r.xs.set(e,n)}var Dy="firestore_clients";function jg(r,e){return`${Dy}_${r}_${e}`}var Ny="firestore_mutations";function Bg(r,e,t){let n=`${Ny}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var ky="firestore_targets";function kl(r,e){return`${ky}_${r}_${e}`}var Pt="SharedClientState",fc=class r{constructor(e,t,n,i){this.user=e,this.batchId=t,this.state=n,this.error=i}static Ks(e,t,n){let i=JSON.parse(n),s,o=typeof i=="object"&&["pending","acknowledged","rejected"].indexOf(i.state)!==-1&&(i.error===void 0||typeof i.error=="object");return o&&i.error&&(o=typeof i.error.message=="string"&&typeof i.error.code=="string",o&&(s=new L(i.error.code,i.error.message))),o?new r(e,t,i.state,s):(be(Pt,`Failed to parse mutation state for ID '${t}': ${n}`),null)}Ws(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Ns=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static Ks(e,t){let n=JSON.parse(t),i,s=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return s&&n.error&&(s=typeof n.error.message=="string"&&typeof n.error.code=="string",s&&(i=new L(n.error.code,n.error.message))),s?new r(e,n.state,i):(be(Pt,`Failed to parse target state for ID '${e}': ${t}`),null)}Ws(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},pc=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Ks(e,t){let n=JSON.parse(t),i=typeof n=="object"&&n.activeTargetIds instanceof Array,s=Xd();for(let o=0;i&&o<n.activeTargetIds.length;++o)i=f_(n.activeTargetIds[o]),s=s.add(n.activeTargetIds[o]);return i?new r(e,s):(be(Pt,`Failed to parse client data for instance '${e}': ${t}`),null)}},Yh=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static Ks(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(be(Pt,`Failed to parse online state: ${e}`),null)}},eo=class{constructor(){this.activeTargetIds=Xd()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},ks=class{constructor(e,t,n,i,s){this.window=e,this.Fi=t,this.persistenceKey=n,this.js=i,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Js=this.Hs.bind(this),this.Ys=new _e(ee),this.started=!1,this.Zs=[];let o=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=s,this.Xs=jg(this.persistenceKey,this.js),this.eo=function(u){return`firestore_sequence_number_${u}`}(this.persistenceKey),this.Ys=this.Ys.insert(this.js,new eo),this.no=new RegExp(`^${Dy}_${o}_([^_]*)$`),this.ro=new RegExp(`^${Ny}_${o}_(\\d+)(?:_(.*))?$`),this.io=new RegExp(`^${ky}_${o}_(\\d+)$`),this.so=function(u){return`firestore_online_state_${u}`}(this.persistenceKey),this.oo=function(u){return`firestore_bundle_loaded_v2_${u}`}(this.persistenceKey),this.window.addEventListener("storage",this.Js)}static C(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.Ps();for(let n of e){if(n===this.js)continue;let i=this.getItem(jg(this.persistenceKey,n));if(i){let s=pc.Ks(n,i);s&&(this.Ys=this.Ys.insert(s.clientId,s))}}this._o();let t=this.storage.getItem(this.so);if(t){let n=this.ao(t);n&&this.uo(n)}for(let n of this.Zs)this.Hs(n);this.Zs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.eo,JSON.stringify(e))}getAllActiveQueryTargets(){return this.co(this.Ys)}isActiveQueryTarget(e){let t=!1;return this.Ys.forEach((n,i)=>{i.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.lo(e,"pending")}updateMutationState(e,t,n){this.lo(e,t,n),this.ho(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let i=this.storage.getItem(kl(this.persistenceKey,e));if(i){let s=Ns.Ks(e,i);s&&(n=s.state)}}return t&&this.Po.Gs(e),this._o(),n}removeLocalQueryTarget(e){this.Po.zs(e),this._o()}isLocalQueryTarget(e){return this.Po.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(kl(this.persistenceKey,e))}updateQueryState(e,t,n){this.To(e,t,n)}handleUserChange(e,t,n){t.forEach(i=>{this.ho(i)}),this.currentUser=e,n.forEach(i=>{this.addPendingMutation(i)})}setOnlineState(e){this.Io(e)}notifyBundleLoaded(e){this.Eo(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Js),this.removeItem(this.Xs),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return x(Pt,"READ",e,t),t}setItem(e,t){x(Pt,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){x(Pt,"REMOVE",e),this.storage.removeItem(e)}Hs(e){let t=e;if(t.storageArea===this.storage){if(x(Pt,"EVENT",t.key,t.newValue),t.key===this.Xs)return void be("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Fi.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.no.test(t.key)){if(t.newValue==null){let n=this.Ao(t.key);return this.Ro(n,null)}{let n=this.Vo(t.key,t.newValue);if(n)return this.Ro(n.clientId,n)}}else if(this.ro.test(t.key)){if(t.newValue!==null){let n=this.mo(t.key,t.newValue);if(n)return this.fo(n)}}else if(this.io.test(t.key)){if(t.newValue!==null){let n=this.po(t.key,t.newValue);if(n)return this.yo(n)}}else if(t.key===this.so){if(t.newValue!==null){let n=this.ao(t.newValue);if(n)return this.uo(n)}}else if(t.key===this.eo){let n=function(s){let o=Ge.ue;if(s!=null)try{let c=JSON.parse(s);G(typeof c=="number",30636,{wo:s}),o=c}catch(c){be(Pt,"Failed to read sequence number from WebStorage",c)}return o}(t.newValue);n!==Ge.ue&&this.sequenceNumberHandler(n)}else if(t.key===this.oo){let n=this.So(t.newValue);await Promise.all(n.map(i=>this.syncEngine.bo(i)))}}}else this.Zs.push(t)})}}get Po(){return this.Ys.get(this.js)}_o(){this.setItem(this.Xs,this.Po.Ws())}lo(e,t,n){let i=new fc(this.currentUser,e,t,n),s=Bg(this.persistenceKey,this.currentUser,e);this.setItem(s,i.Ws())}ho(e){let t=Bg(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Io(e){let t={clientId:this.js,onlineState:e};this.storage.setItem(this.so,JSON.stringify(t))}To(e,t,n){let i=kl(this.persistenceKey,e),s=new Ns(e,t,n);this.setItem(i,s.Ws())}Eo(e){let t=JSON.stringify(Array.from(e));this.setItem(this.oo,t)}Ao(e){let t=this.no.exec(e);return t?t[1]:null}Vo(e,t){let n=this.Ao(e);return pc.Ks(n,t)}mo(e,t){let n=this.ro.exec(e),i=Number(n[1]),s=n[2]!==void 0?n[2]:null;return fc.Ks(new Pe(s),i,t)}po(e,t){let n=this.io.exec(e),i=Number(n[1]);return Ns.Ks(i,t)}ao(e){return Yh.Ks(e)}So(e){return JSON.parse(e)}async fo(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Do(e.batchId,e.state,e.error);x(Pt,`Ignoring mutation for non-active user ${e.user.uid}`)}yo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Ro(e,t){let n=t?this.Ys.insert(e,t):this.Ys.remove(e),i=this.co(this.Ys),s=this.co(n),o=[],c=[];return s.forEach(u=>{i.has(u)||o.push(u)}),i.forEach(u=>{s.has(u)||c.push(u)}),this.syncEngine.Co(o,c).then(()=>{this.Ys=n})}uo(e){this.Ys.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}co(e){let t=Xd();return e.forEach((n,i)=>{t=t.unionWith(i.activeTargetIds)}),t}},mc=class{constructor(){this.Fo=new eo,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,n){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new eo,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Xh=class{xo(e){}shutdown(){}};var zg="ConnectivityMonitor",gc=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){x(zg,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){x(zg,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var ba=null;function Zh(){return ba===null?ba=function(){return 268435456+Math.round(2147483648*Math.random())}():ba++,"0x"+ba.toString(16)}var Ol="RestConnection",KT={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},ed=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${n}/databases/${i}`,this.Ko=this.databaseId.database===za?`project_id=${n}`:`project_id=${n}&database_id=${i}`}Wo(e,t,n,i,s){let o=Zh(),c=this.Go(e,t.toUriEncodedString());x(Ol,`Sending RPC '${e}' ${o}:`,c,n);let u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,i,s);let{host:h}=new URL(c),p=jt(h);return this.jo(e,c,u,n,p).then(m=>(x(Ol,`Received RPC '${e}' ${o}: `,m),m),m=>{throw Ht(Ol,`RPC '${e}' ${o} failed with error: `,m,"url: ",c,"request:",n),m})}Jo(e,t,n,i,s,o){return this.Wo(e,t,n,i,s)}zo(e,t,n){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Di}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((i,s)=>e[s]=i),n&&n.headers.forEach((i,s)=>e[s]=i)}Go(e,t){let n=KT[e];return`${this.$o}/v1/${t}:${n}`}terminate(){}};var td=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var ze="WebChannelConnection",nd=class extends ed{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,n,i,s){let o=Zh();return new Promise((c,u)=>{let h=new Tl;h.setWithCredentials(!0),h.listenOnce(bl.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case _s.NO_ERROR:let m=h.getResponseJson();x(ze,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(m)),c(m);break;case _s.TIMEOUT:x(ze,`RPC '${e}' ${o} timed out`),u(new L(D.DEADLINE_EXCEEDED,"Request time out"));break;case _s.HTTP_ERROR:let y=h.getStatus();if(x(ze,`RPC '${e}' ${o} failed with status:`,y,"response text:",h.getResponseText()),y>0){let S=h.getResponseJson();Array.isArray(S)&&(S=S[0]);let N=S==null?void 0:S.error;if(N&&N.status&&N.message){let V=function(H){let z=H.toLowerCase().replace(/_/g,"-");return Object.values(D).indexOf(z)>=0?z:D.UNKNOWN}(N.status);u(new L(V,N.message))}else u(new L(D.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new L(D.UNAVAILABLE,"Connection failed."));break;default:B(9055,{c_:e,streamId:o,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{x(ze,`RPC '${e}' ${o} completed.`)}});let p=JSON.stringify(i);x(ze,`RPC '${e}' ${o} sending request:`,i),h.send(t,"POST",p,n,15)})}P_(e,t,n){let i=Zh(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Rl(),c=Sl(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,n),u.encodeInitMessageHeaders=!0;let p=s.join("");x(ze,`Creating RPC '${e}' stream ${i}: ${p}`,u);let m=o.createWebChannel(p,u);this.T_(m);let y=!1,S=!1,N=new td({Ho:O=>{S?x(ze,`Not sending because RPC '${e}' stream ${i} is closed:`,O):(y||(x(ze,`Opening RPC '${e}' stream ${i} transport.`),m.open(),y=!0),x(ze,`RPC '${e}' stream ${i} sending:`,O),m.send(O))},Yo:()=>m.close()}),V=(O,H,z)=>{O.listen(H,j=>{try{z(j)}catch(Y){setTimeout(()=>{throw Y},0)}})};return V(m,zr.EventType.OPEN,()=>{S||(x(ze,`RPC '${e}' stream ${i} transport opened.`),N.s_())}),V(m,zr.EventType.CLOSE,()=>{S||(S=!0,x(ze,`RPC '${e}' stream ${i} transport closed`),N.__(),this.I_(m))}),V(m,zr.EventType.ERROR,O=>{S||(S=!0,Ht(ze,`RPC '${e}' stream ${i} transport errored. Name:`,O.name,"Message:",O.message),N.__(new L(D.UNAVAILABLE,"The operation could not be completed")))}),V(m,zr.EventType.MESSAGE,O=>{var H;if(!S){let z=O.data[0];G(!!z,16349);let j=z,Y=(j==null?void 0:j.error)||((H=j[0])===null||H===void 0?void 0:H.error);if(Y){x(ze,`RPC '${e}' stream ${i} received error:`,Y);let re=Y.status,X=function(_){let I=Se[_];if(I!==void 0)return ey(I)}(re),b=Y.message;X===void 0&&(X=D.INTERNAL,b="Unknown error status: "+re+" with message "+Y.message),S=!0,N.__(new L(X,b)),m.close()}else x(ze,`RPC '${e}' stream ${i} received:`,z),N.a_(z)}}),V(c,Al.STAT_EVENT,O=>{O.stat===va.PROXY?x(ze,`RPC '${e}' stream ${i} detected buffering proxy`):O.stat===va.NOPROXY&&x(ze,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{N.o_()},0),N}terminate(){this.u_.forEach(e=>e.close()),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter(t=>t===e)}};function Oy(){return typeof window<"u"?window:null}function ka(){return typeof document<"u"?document:null}function qc(r){return new mh(r,!0)}var to=class{constructor(e,t,n=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=n,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),n=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-n);i>0&&x("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),e())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var $g="PersistentStream",_c=class{constructor(e,t,n,i,s,o,c,u){this.Fi=e,this.w_=n,this.S_=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new to(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===D.RESOURCE_EXHAUSTED?(be(t.toString()),be("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===D.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,i])=>{this.b_===t&&this.W_(n,i)},n=>{e(()=>{let i=new L(D.UNKNOWN,"Fetching auth token failed: "+n.message);return this.G_(i)})})}W_(e,t){let n=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo(()=>{n(()=>this.listener.Zo())}),this.stream.e_(()=>{n(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{n(()=>this.G_(i))}),this.stream.onMessage(i=>{n(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(e){return x($g,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget(()=>this.b_===e?t():(x($g,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},rd=class extends _c{constructor(e,t,n,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,i,o),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=NT(this.serializer,e),n=function(s){if(!("targetChange"in s))return K.min();let o=s.targetChange;return o.targetIds&&o.targetIds.length?K.min():o.readTime?Me(o.readTime):K.min()}(e);return this.listener.J_(t,n)}H_(e){let t={};t.database=yh(this.serializer),t.addTarget=function(s,o){let c,u=o.target;if(c=Wa(u)?{documents:oy(s,u)}:{query:ay(s,u).Vt},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=ty(s,o.resumeToken);let h=gh(s,o.expectedCount);h!==null&&(c.expectedCount=h)}else if(o.snapshotVersion.compareTo(K.min())>0){c.readTime=Ii(s,o.snapshotVersion.toTimestamp());let h=gh(s,o.expectedCount);h!==null&&(c.expectedCount=h)}return c}(this.serializer,e);let n=OT(this.serializer,e);n&&(t.labels=n),this.k_(t)}Y_(e){let t={};t.database=yh(this.serializer),t.removeTarget=e,this.k_(t)}},id=class extends _c{constructor(e,t,n,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,i,o),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return G(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,G(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){G(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=kT(e.writeResults,e.commitTime),n=Me(e.commitTime);return this.listener.ta(n,t)}na(){let e={};e.database=yh(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>Js(this.serializer,n))};this.k_(t)}};var sd=class{},od=class extends sd{constructor(e,t,n,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new L(D.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,n,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Wo(e,_h(t,n),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new L(D.UNKNOWN,s.toString())})}Jo(e,t,n,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Jo(e,_h(t,n),i,o,c,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new L(D.UNKNOWN,o.toString())})}terminate(){this.ra=!0,this.connection.terminate()}},ad=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(be(t),this._a=!1):x("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var Tr="RemoteStore",cd=class{constructor(e,t,n,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo(o=>{n.enqueueAndForget(async()=>{Sr(this)&&(x(Tr,"Restarting streams for network reachability change."),await async function(u){let h=$(u);h.Ia.add(4),await ho(h),h.Aa.set("Unknown"),h.Ia.delete(4),await jc(h)}(this))})}),this.Aa=new ad(n,i)}};async function jc(r){if(Sr(r))for(let e of r.da)await e(!0)}async function ho(r){for(let e of r.da)await e(!1)}function Bc(r,e){let t=$(r);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),of(t)?sf(t):ki(t).x_()&&rf(t,e))}function bi(r,e){let t=$(r),n=ki(t);t.Ta.delete(e),n.x_()&&xy(t,e),t.Ta.size===0&&(n.x_()?n.B_():Sr(t)&&t.Aa.set("Unknown"))}function rf(r,e){if(r.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(K.min())>0){let t=r.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ki(r).H_(e)}function xy(r,e){r.Ra.$e(e),ki(r).Y_(e)}function sf(r){r.Ra=new ph({getRemoteKeysForTarget:e=>r.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>r.Ta.get(e)||null,lt:()=>r.datastore.serializer.databaseId}),ki(r).start(),r.Aa.aa()}function of(r){return Sr(r)&&!ki(r).M_()&&r.Ta.size>0}function Sr(r){return $(r).Ia.size===0}function Vy(r){r.Ra=void 0}async function HT(r){r.Aa.set("Online")}async function QT(r){r.Ta.forEach((e,t)=>{rf(r,e)})}async function JT(r,e){Vy(r),of(r)?(r.Aa.la(e),sf(r)):r.Aa.set("Unknown")}async function YT(r,e,t){if(r.Aa.set("Online"),e instanceof Ya&&e.state===2&&e.cause)try{await async function(i,s){let o=s.cause;for(let c of s.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,o),i.Ta.delete(c),i.Ra.removeTarget(c))}(r,e)}catch(n){x(Tr,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await yc(r,n)}else if(e instanceof ri?r.Ra.Ye(e):e instanceof Ja?r.Ra.it(e):r.Ra.et(e),!t.isEqual(K.min()))try{let n=await Sy(r.localStore);t.compareTo(n)>=0&&await function(s,o){let c=s.Ra.Pt(o);return c.targetChanges.forEach((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let p=s.Ta.get(h);p&&s.Ta.set(h,p.withResumeToken(u.resumeToken,o))}}),c.targetMismatches.forEach((u,h)=>{let p=s.Ta.get(u);if(!p)return;s.Ta.set(u,p.withResumeToken(Ne.EMPTY_BYTE_STRING,p.snapshotVersion)),xy(s,u);let m=new wi(p.target,u,h,p.sequenceNumber);rf(s,m)}),s.remoteSyncer.applyRemoteEvent(c)}(r,t)}catch(n){x(Tr,"Failed to raise snapshot:",n),await yc(r,n)}}async function yc(r,e,t){if(!Ln(e))throw e;r.Ia.add(1),await ho(r),r.Aa.set("Offline"),t||(t=()=>Sy(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{x(Tr,"Retrying IndexedDB access"),await t(),r.Ia.delete(1),await jc(r)})}function Ly(r,e){return e().catch(t=>yc(r,t,e))}async function Ni(r){let e=$(r),t=Nn(e),n=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:mr;for(;XT(e);)try{let i=await WT(e.localStore,n);if(i===null){e.Pa.length===0&&t.B_();break}n=i.batchId,ZT(e,i)}catch(i){await yc(e,i)}My(e)&&Fy(e)}function XT(r){return Sr(r)&&r.Pa.length<10}function ZT(r,e){r.Pa.push(e);let t=Nn(r);t.x_()&&t.Z_&&t.X_(e.mutations)}function My(r){return Sr(r)&&!Nn(r).M_()&&r.Pa.length>0}function Fy(r){Nn(r).start()}async function eb(r){Nn(r).na()}async function tb(r){let e=Nn(r);for(let t of r.Pa)e.X_(t.mutations)}async function nb(r,e,t){let n=r.Pa.shift(),i=hh.from(n,e,t);await Ly(r,()=>r.remoteSyncer.applySuccessfulWrite(i)),await Ni(r)}async function rb(r,e){e&&Nn(r).Z_&&await async function(n,i){if(function(o){return Z_(o)&&o!==D.ABORTED}(i.code)){let s=n.Pa.shift();Nn(n).N_(),await Ly(n,()=>n.remoteSyncer.rejectFailedWrite(s.batchId,i)),await Ni(n)}}(r,e),My(r)&&Fy(r)}async function Gg(r,e){let t=$(r);t.asyncQueue.verifyOperationInProgress(),x(Tr,"RemoteStore received new credentials");let n=Sr(t);t.Ia.add(3),await ho(t),n&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await jc(t)}async function ud(r,e){let t=$(r);e?(t.Ia.delete(2),await jc(t)):e||(t.Ia.add(2),await ho(t),t.Aa.set("Unknown"))}function ki(r){return r.Va||(r.Va=function(t,n,i){let s=$(t);return s.ia(),new rd(n,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(r.datastore,r.asyncQueue,{Zo:HT.bind(null,r),e_:QT.bind(null,r),n_:JT.bind(null,r),J_:YT.bind(null,r)}),r.da.push(async e=>{e?(r.Va.N_(),of(r)?sf(r):r.Aa.set("Unknown")):(await r.Va.stop(),Vy(r))})),r.Va}function Nn(r){return r.ma||(r.ma=function(t,n,i){let s=$(t);return s.ia(),new id(n,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(r.datastore,r.asyncQueue,{Zo:()=>Promise.resolve(),e_:eb.bind(null,r),n_:rb.bind(null,r),ea:tb.bind(null,r),ta:nb.bind(null,r)}),r.da.push(async e=>{e?(r.ma.N_(),await Ni(r)):(await r.ma.stop(),r.Pa.length>0&&(x(Tr,`Stopping write stream with ${r.Pa.length} pending writes`),r.Pa=[]))})),r.ma}var ld=class r{constructor(e,t,n,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=i,this.removalCallback=s,this.deferred=new dt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,i,s){let o=Date.now()+n,c=new r(e,t,o,i,s);return c.start(n),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new L(D.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function af(r,e){if(be("AsyncQueue",`${e}: ${r}`),Ln(r))return new L(D.UNAVAILABLE,`${e}: ${r}`);throw r}var vc=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||U.comparator(t.key,n.key):(t,n)=>U.comparator(t.key,n.key),this.keyedMap=Es(),this.sortedSet=new _e(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=n.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};var Ic=class{constructor(){this.fa=new _e(U.comparator)}track(e){let t=e.doc.key,n=this.fa.get(t);n?e.type!==0&&n.type===3?this.fa=this.fa.insert(t,e):e.type===3&&n.type!==1?this.fa=this.fa.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.fa=this.fa.remove(t):e.type===1&&n.type===2?this.fa=this.fa.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):B(63341,{At:e,ga:n}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal((t,n)=>{e.push(n)}),e}},Ai=class r{constructor(e,t,n,i,s,o,c,u,h){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,n,i,s){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new r(e,t,vc.emptySet(t),o,n,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Uc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==n[i].type||!t[i].doc.isEqual(n[i].doc))return!1;return!0}};var hd=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(e=>e.ba())}},dd=class{constructor(){this.queries=Wg(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,n){let i=$(t),s=i.queries;i.queries=Wg(),s.forEach((o,c)=>{for(let u of c.wa)u.onError(n)})})(this,new L(D.ABORTED,"Firestore shutting down"))}};function Wg(){return new wt(r=>q_(r),Uc)}async function Uy(r,e){let t=$(r),n=3,i=e.query,s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(n=2):(s=new hd,n=e.ba()?0:1);try{switch(n){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(o){let c=af(o,`Initialization of query '${Yr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&cf(t)}async function qy(r,e){let t=$(r),n=e.query,i=3,s=t.queries.get(n);if(s){let o=s.wa.indexOf(e);o>=0&&(s.wa.splice(o,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function ib(r,e){let t=$(r),n=!1;for(let i of e){let s=i.query,o=t.queries.get(s);if(o){for(let c of o.wa)c.Ca(i)&&(n=!0);o.ya=i}}n&&cf(t)}function sb(r,e,t){let n=$(r),i=n.queries.get(e);if(i)for(let s of i.wa)s.onError(t);n.queries.delete(e)}function cf(r){r.Da.forEach(e=>{e.next()})}var fd,Kg;(Kg=fd||(fd={})).Fa="default",Kg.Cache="cache";var wc=class{constructor(e,t,n){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=n||{}}Ca(e){if(!this.options.includeMetadataChanges){let n=[];for(let i of e.docChanges)i.type!==3&&n.push(i);e=new Ai(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let n=t!=="Offline";return(!this.options.ka||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Ai.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==fd.Cache}};var Ec=class{constructor(e){this.key=e}},Tc=class{constructor(e){this.key=e}},pd=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=ie(),this.mutatedKeys=ie(),this.Xa=B_(e),this.eu=new vc(this.Xa)}get tu(){return this.Ha}nu(e,t){let n=t?t.ru:new Ic,i=t?t.eu:this.eu,s=t?t.mutatedKeys:this.mutatedKeys,o=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((p,m)=>{let y=i.get(p),S=lo(this.query,m)?m:null,N=!!y&&this.mutatedKeys.has(y.key),V=!!S&&(S.hasLocalMutations||this.mutatedKeys.has(S.key)&&S.hasCommittedMutations),O=!1;y&&S?y.data.isEqual(S.data)?N!==V&&(n.track({type:3,doc:S}),O=!0):this.iu(y,S)||(n.track({type:2,doc:S}),O=!0,(u&&this.Xa(S,u)>0||h&&this.Xa(S,h)<0)&&(c=!0)):!y&&S?(n.track({type:0,doc:S}),O=!0):y&&!S&&(n.track({type:1,doc:y}),O=!0,(u||h)&&(c=!0)),O&&(S?(o=o.add(S),s=V?s.add(p):s.delete(p)):(o=o.delete(p),s=s.delete(p)))}),this.query.limit!==null)for(;o.size>this.query.limit;){let p=this.query.limitType==="F"?o.last():o.first();o=o.delete(p.key),s=s.delete(p.key),n.track({type:1,doc:p})}return{eu:o,ru:n,Ds:c,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,i){let s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let o=e.ru.pa();o.sort((p,m)=>function(S,N){let V=O=>{switch(O){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return B(20277,{At:O})}};return V(S)-V(N)}(p.type,m.type)||this.Xa(p.doc,m.doc)),this.su(n),i=i!=null&&i;let c=t&&!i?this.ou():[],u=this.Za.size===0&&this.current&&!i?1:0,h=u!==this.Ya;return this.Ya=u,o.length!==0||h?{snapshot:new Ai(this.query,e.eu,s,o,e.mutatedKeys,u===0,h,!1,!!n&&n.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Ic,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach(t=>this.Ha=this.Ha.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ha=this.Ha.delete(t)),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=ie(),this.eu.forEach(n=>{this.au(n.key)&&(this.Za=this.Za.add(n.key))});let t=[];return e.forEach(n=>{this.Za.has(n)||t.push(new Tc(n))}),this.Za.forEach(n=>{e.has(n)||t.push(new Ec(n))}),t}uu(e){this.Ha=e.qs,this.Za=ie();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Ai.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Oi="SyncEngine",md=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},gd=class{constructor(e){this.key=e,this.lu=!1}},_d=class{constructor(e,t,n,i,s,o){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new wt(c=>q_(c),Uc),this.Tu=new Map,this.Iu=new Set,this.du=new _e(U.comparator),this.Eu=new Map,this.Au=new Xs,this.Ru={},this.Vu=new Map,this.mu=Ei.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function ob(r,e,t=!0){let n=zc(r),i,s=n.Pu.get(e);return s?(n.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await jy(n,e,t,!0),i}async function ab(r,e){let t=zc(r);await jy(t,e,!0,!1)}async function jy(r,e,t,n){let i=await dc(r.localStore,ct(e)),s=i.targetId,o=r.sharedClientState.addLocalQueryTarget(s,t),c;return n&&(c=await uf(r,e,s,o==="current",i.resumeToken)),r.isPrimaryClient&&t&&Bc(r.remoteStore,i),c}async function uf(r,e,t,n,i){r.gu=(m,y,S)=>async function(V,O,H,z){let j=O.view.nu(H);j.Ds&&(j=await Jh(V.localStore,O.query,!1).then(({documents:b})=>O.view.nu(b,j)));let Y=z&&z.targetChanges.get(O.targetId),re=z&&z.targetMismatches.get(O.targetId)!=null,X=O.view.applyChanges(j,V.isPrimaryClient,Y,re);return yd(V,O.targetId,X._u),X.snapshot}(r,m,y,S);let s=await Jh(r.localStore,e,!0),o=new pd(e,s.qs),c=o.nu(s.documents),u=Hs.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",i),h=o.applyChanges(c,r.isPrimaryClient,u);yd(r,t,h._u);let p=new md(e,t,o);return r.Pu.set(e,p),r.Tu.has(t)?r.Tu.get(t).push(e):r.Tu.set(t,[e]),h.snapshot}async function cb(r,e,t){let n=$(r),i=n.Pu.get(e),s=n.Tu.get(i.targetId);if(s.length>1)return n.Tu.set(i.targetId,s.filter(o=>!Uc(o,e))),void n.Pu.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(i.targetId),n.sharedClientState.isActiveQueryTarget(i.targetId)||await Ti(n.localStore,i.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(i.targetId),t&&bi(n.remoteStore,i.targetId),Si(n,i.targetId)}).catch(Vn)):(Si(n,i.targetId),await Ti(n.localStore,i.targetId,!0))}async function ub(r,e){let t=$(r),n=t.Pu.get(e),i=t.Tu.get(n.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),bi(t.remoteStore,n.targetId))}async function lb(r,e,t){let n=ff(r);try{let i=await function(o,c){let u=$(o),h=fe.now(),p=c.reduce((S,N)=>S.add(N.key),ie()),m,y;return u.persistence.runTransaction("Locally write mutations","readwrite",S=>{let N=at(),V=ie();return u.Os.getEntries(S,p).next(O=>{N=O,N.forEach((H,z)=>{z.isValidDocument()||(V=V.add(H))})}).next(()=>u.localDocuments.getOverlayedDocuments(S,N)).next(O=>{m=O;let H=[];for(let z of c){let j=TT(z,m.get(z.key).overlayedDocument);j!=null&&H.push(new Et(z.key,j,k_(j.value.mapValue),Te.exists(!0)))}return u.mutationQueue.addMutationBatch(S,h,H,c)}).next(O=>{y=O;let H=O.applyToLocalDocumentSet(m,V);return u.documentOverlayCache.saveOverlays(S,O.batchId,H)})}).then(()=>({batchId:y.batchId,changes:$_(m)}))}(n.localStore,e);n.sharedClientState.addPendingMutation(i.batchId),function(o,c,u){let h=o.Ru[o.currentUser.toKey()];h||(h=new _e(ee)),h=h.insert(c,u),o.Ru[o.currentUser.toKey()]=h}(n,i.batchId,t),await Fn(n,i.changes),await Ni(n.remoteStore)}catch(i){let s=af(i,"Failed to persist write");t.reject(s)}}async function By(r,e){let t=$(r);try{let n=await $T(t.localStore,e);e.targetChanges.forEach((i,s)=>{let o=t.Eu.get(s);o&&(G(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?o.lu=!0:i.modifiedDocuments.size>0?G(o.lu,14607):i.removedDocuments.size>0&&(G(o.lu,42227),o.lu=!1))}),await Fn(t,n,e)}catch(n){await Vn(n)}}function Hg(r,e,t){let n=$(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let i=[];n.Pu.forEach((s,o)=>{let c=o.view.va(e);c.snapshot&&i.push(c.snapshot)}),function(o,c){let u=$(o);u.onlineState=c;let h=!1;u.queries.forEach((p,m)=>{for(let y of m.wa)y.va(c)&&(h=!0)}),h&&cf(u)}(n.eventManager,e),i.length&&n.hu.J_(i),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function hb(r,e,t){let n=$(r);n.sharedClientState.updateQueryState(e,"rejected",t);let i=n.Eu.get(e),s=i&&i.key;if(s){let o=new _e(U.comparator);o=o.insert(s,Ve.newNoDocument(s,K.min()));let c=ie().add(s),u=new Ks(K.min(),new Map,new _e(ee),o,c);await By(n,u),n.du=n.du.remove(s),n.Eu.delete(e),df(n)}else await Ti(n.localStore,e,!1).then(()=>Si(n,e,t)).catch(Vn)}async function db(r,e){let t=$(r),n=e.batch.batchId;try{let i=await zT(t.localStore,e);hf(t,n,null),lf(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await Fn(t,i)}catch(i){await Vn(i)}}async function fb(r,e,t){let n=$(r);try{let i=await function(o,c){let u=$(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",h=>{let p;return u.mutationQueue.lookupMutationBatch(h,c).next(m=>(G(m!==null,37113),p=m.keys(),u.mutationQueue.removeMutationBatch(h,m))).next(()=>u.mutationQueue.performConsistencyCheck(h)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(h,p,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,p)).next(()=>u.localDocuments.getDocuments(h,p))})}(n.localStore,e);hf(n,e,t),lf(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await Fn(n,i)}catch(i){await Vn(i)}}function lf(r,e){(r.Vu.get(e)||[]).forEach(t=>{t.resolve()}),r.Vu.delete(e)}function hf(r,e,t){let n=$(r),i=n.Ru[n.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),n.Ru[n.currentUser.toKey()]=i}}function Si(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Tu.get(e))r.Pu.delete(n),t&&r.hu.pu(n,t);r.Tu.delete(e),r.isPrimaryClient&&r.Au.zr(e).forEach(n=>{r.Au.containsKey(n)||zy(r,n)})}function zy(r,e){r.Iu.delete(e.path.canonicalString());let t=r.du.get(e);t!==null&&(bi(r.remoteStore,t),r.du=r.du.remove(e),r.Eu.delete(t),df(r))}function yd(r,e,t){for(let n of t)n instanceof Ec?(r.Au.addReference(n.key,e),pb(r,n)):n instanceof Tc?(x(Oi,"Document no longer in limbo: "+n.key),r.Au.removeReference(n.key,e),r.Au.containsKey(n.key)||zy(r,n.key)):B(19791,{yu:n})}function pb(r,e){let t=e.key,n=t.path.canonicalString();r.du.get(t)||r.Iu.has(n)||(x(Oi,"New document in limbo: "+t),r.Iu.add(n),df(r))}function df(r){for(;r.Iu.size>0&&r.du.size<r.maxConcurrentLimboResolutions;){let e=r.Iu.values().next().value;r.Iu.delete(e);let t=new U(ue.fromString(e)),n=r.mu.next();r.Eu.set(n,new gd(t)),r.du=r.du.insert(t,n),Bc(r.remoteStore,new wi(ct(uo(t.path)),n,"TargetPurposeLimboResolution",Ge.ue))}}async function Fn(r,e,t){let n=$(r),i=[],s=[],o=[];n.Pu.isEmpty()||(n.Pu.forEach((c,u)=>{o.push(n.gu(u,e,t).then(h=>{var p;if((h||t)&&n.isPrimaryClient){let m=h?!h.fromCache:(p=t==null?void 0:t.targetChanges.get(u.targetId))===null||p===void 0?void 0:p.current;n.sharedClientState.updateQueryState(u.targetId,m?"current":"not-current")}if(h){i.push(h);let m=Kh.Es(u.targetId,h);s.push(m)}}))}),await Promise.all(o),n.hu.J_(i),await async function(u,h){let p=$(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",m=>R.forEach(h,y=>R.forEach(y.Is,S=>p.persistence.referenceDelegate.addReference(m,y.targetId,S)).next(()=>R.forEach(y.ds,S=>p.persistence.referenceDelegate.removeReference(m,y.targetId,S)))))}catch(m){if(!Ln(m))throw m;x(nf,"Failed to update sequence numbers: "+m)}for(let m of h){let y=m.targetId;if(!m.fromCache){let S=p.Fs.get(y),N=S.snapshotVersion,V=S.withLastLimboFreeSnapshotVersion(N);p.Fs=p.Fs.insert(y,V)}}}(n.localStore,s))}async function mb(r,e){let t=$(r);if(!t.currentUser.isEqual(e)){x(Oi,"User change. New user:",e.toKey());let n=await Ay(t.localStore,e);t.currentUser=e,function(s,o){s.Vu.forEach(c=>{c.forEach(u=>{u.reject(new L(D.CANCELLED,o))})}),s.Vu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Fn(t,n.Bs)}}function gb(r,e){let t=$(r),n=t.Eu.get(e);if(n&&n.lu)return ie().add(n.key);{let i=ie(),s=t.Tu.get(e);if(!s)return i;for(let o of s){let c=t.Pu.get(o);i=i.unionWith(c.view.tu)}return i}}async function _b(r,e){let t=$(r),n=await Jh(t.localStore,e.query,!0),i=e.view.uu(n);return t.isPrimaryClient&&yd(t,e.targetId,i._u),i}async function yb(r,e){let t=$(r);return Py(t.localStore,e).then(n=>Fn(t,n))}async function vb(r,e,t,n){let i=$(r),s=await function(c,u){let h=$(c),p=$(h.mutationQueue);return h.persistence.runTransaction("Lookup mutation documents","readonly",m=>p.Xn(m,u).next(y=>y?h.localDocuments.getDocuments(m,y):R.resolve(null)))}(i.localStore,e);s!==null?(t==="pending"?await Ni(i.remoteStore):t==="acknowledged"||t==="rejected"?(hf(i,e,n||null),lf(i,e),function(c,u){$($(c).mutationQueue).rr(u)}(i.localStore,e)):B(6720,"Unknown batchState",{wu:t}),await Fn(i,s)):x(Oi,"Cannot apply mutation batch with id: "+e)}async function Ib(r,e){let t=$(r);if(zc(t),ff(t),e===!0&&t.fu!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),i=await Qg(t,n.toArray());t.fu=!0,await ud(t.remoteStore,!0);for(let s of i)Bc(t.remoteStore,s)}else if(e===!1&&t.fu!==!1){let n=[],i=Promise.resolve();t.Tu.forEach((s,o)=>{t.sharedClientState.isLocalQueryTarget(o)?n.push(o):i=i.then(()=>(Si(t,o),Ti(t.localStore,o,!0))),bi(t.remoteStore,o)}),await i,await Qg(t,n),function(o){let c=$(o);c.Eu.forEach((u,h)=>{bi(c.remoteStore,h)}),c.Au.jr(),c.Eu=new Map,c.du=new _e(U.comparator)}(t),t.fu=!1,await ud(t.remoteStore,!1)}}async function Qg(r,e,t){let n=$(r),i=[],s=[];for(let o of e){let c,u=n.Tu.get(o);if(u&&u.length!==0){c=await dc(n.localStore,ct(u[0]));for(let h of u){let p=n.Pu.get(h),m=await _b(n,p);m.snapshot&&s.push(m.snapshot)}}else{let h=await Ry(n.localStore,o);c=await dc(n.localStore,h),await uf(n,$y(h),o,!1,c.resumeToken)}i.push(c)}return n.hu.J_(s),i}function $y(r){return F_(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function wb(r){return function(t){return $($(t).persistence).Ps()}($(r).localStore)}async function Eb(r,e,t,n){let i=$(r);if(i.fu)return void x(Oi,"Ignoring unexpected query state notification.");let s=i.Tu.get(e);if(s&&s.length>0)switch(t){case"current":case"not-current":{let o=await Py(i.localStore,j_(s[0])),c=Ks.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ne.EMPTY_BYTE_STRING);await Fn(i,o,c);break}case"rejected":await Ti(i.localStore,e,!0),Si(i,e,n);break;default:B(64155,t)}}async function Tb(r,e,t){let n=zc(r);if(n.fu){for(let i of e){if(n.Tu.has(i)&&n.sharedClientState.isActiveQueryTarget(i)){x(Oi,"Adding an already active target "+i);continue}let s=await Ry(n.localStore,i),o=await dc(n.localStore,s);await uf(n,$y(s),o.targetId,!1,o.resumeToken),Bc(n.remoteStore,o)}for(let i of t)n.Tu.has(i)&&await Ti(n.localStore,i,!1).then(()=>{bi(n.remoteStore,i),Si(n,i)}).catch(Vn)}}function zc(r){let e=$(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=By.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=gb.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=hb.bind(null,e),e.hu.J_=ib.bind(null,e.eventManager),e.hu.pu=sb.bind(null,e.eventManager),e}function ff(r){let e=$(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=db.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=fb.bind(null,e),e}var br=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=qc(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return by(this.persistence,new hc,e.initialUser,this.serializer)}Du(e){return new Zs(uc.Vi,this.serializer)}bu(e){return new mc}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};br.provider={build:()=>new br};var vd=class extends br{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){G(this.persistence.referenceDelegate instanceof lc,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new oc(n,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?Ze.withCacheSize(this.cacheSizeBytes):Ze.DEFAULT;return new Zs(n=>lc.Vi(n,t),this.serializer)}},bc=class extends br{constructor(e,t,n){super(),this.Mu=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Mu.initialize(this,e),await ff(this.Mu.syncEngine),await Ni(this.Mu.remoteStore),await this.persistence.ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return by(this.persistence,new hc,e.initialUser,this.serializer)}Cu(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new oc(n,e.asyncQueue,t)}Fu(e,t){let n=new Wl(t,this.persistence);return new Gl(e.asyncQueue,n)}Du(e){let t=Ty(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?Ze.withCacheSize(this.cacheSizeBytes):Ze.DEFAULT;return new Wh(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,Oy(),ka(),this.serializer,this.sharedClientState,!!this.forceOwnership)}bu(e){return new mc}},Id=class extends bc{constructor(e,t){super(e,t,!1),this.Mu=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Mu.syncEngine;this.sharedClientState instanceof ks&&(this.sharedClientState.syncEngine={Do:vb.bind(null,t),vo:Eb.bind(null,t),Co:Tb.bind(null,t),Ps:wb.bind(null,t),bo:yb.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ji(async n=>{await Ib(this.Mu.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}bu(e){let t=Oy();if(!ks.C(t))throw new L(D.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=Ty(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new ks(t,e.asyncQueue,n,e.clientId,e.initialUser)}},Ar=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>Hg(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=mb.bind(null,this.syncEngine),await ud(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new dd}()}createDatastore(e){let t=qc(e.databaseInfo.databaseId),n=function(s){return new nd(s)}(e.databaseInfo);return function(s,o,c,u){return new od(s,o,c,u)}(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return function(n,i,s,o,c){return new cd(n,i,s,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>Hg(this.syncEngine,t,0),function(){return gc.C()?new gc:new Xh}())}createSyncEngine(e,t){return function(i,s,o,c,u,h,p){let m=new _d(i,s,o,c,u,h);return p&&(m.fu=!0),m}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let s=$(i);x(Tr,"RemoteStore shutting down."),s.Ia.add(5),await ho(s),s.Ea.shutdown(),s.Aa.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Ar.provider={build:()=>new Ar};var Ac=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):be("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var wd=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new L(D.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await async function(i,s){let o=$(i),c={documents:s.map(m=>Qs(o.serializer,m))},u=await o.Jo("BatchGetDocuments",o.serializer.databaseId,ue.emptyPath(),c,s.length),h=new Map;u.forEach(m=>{let y=DT(o.serializer,m);h.set(y.key.toString(),y)});let p=[];return s.forEach(m=>{let y=h.get(m.toString());G(!!y,55234,{key:m}),p.push(y)}),p}(this.datastore,e);return t.forEach(n=>this.recordVersion(n)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new Dn(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,n)=>{let i=U.fromPath(n);this.mutations.push(new $s(i,this.precondition(i)))}),await async function(n,i){let s=$(n),o={writes:i.map(c=>Js(s.serializer,c))};await s.Wo("Commit",s.serializer.databaseId,ue.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw B(50498,{Wu:e.constructor.name});t=K.min()}let n=this.readVersions.get(e.key.toString());if(n){if(!t.isEqual(n))throw new L(D.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(K.min())?Te.exists(!1):Te.updateTime(t):Te.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(K.min()))throw new L(D.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Te.updateTime(t)}return Te.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};var Ed=class{constructor(e,t,n,i,s){this.asyncQueue=e,this.datastore=t,this.options=n,this.updateFunction=i,this.deferred=s,this.Gu=n.maxAttempts,this.F_=new to(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_(async()=>{let e=new wd(this.datastore),t=this.Ju(e);t&&t.then(n=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(n)}).catch(i=>{this.Hu(i)}))}).catch(n=>{this.Hu(n)})})}Ju(e){try{let t=this.updateFunction(e);return!oo(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget(()=>(this.ju(),Promise.resolve()))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!Z_(t)}return!1}};var kn="FirestoreClient",Td=class{constructor(e,t,n,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this.databaseInfo=i,this.user=Pe.UNAUTHENTICATED,this.clientId=Os.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(n,async o=>{x(kn,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(n,o=>(x(kn,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new dt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=af(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function xl(r,e){r.asyncQueue.verifyOperationInProgress(),x(kn,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async i=>{n.isEqual(i)||(await Ay(e.localStore,i),n=i)}),e.persistence.setDatabaseDeletedListener(()=>{Ht("Terminating Firestore due to IndexedDb database deletion"),r.terminate().then(()=>{x("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{Ht("Terminating Firestore due to IndexedDb database deletion failed",i)})}),r._offlineComponents=e}async function Jg(r,e){r.asyncQueue.verifyOperationInProgress();let t=await bb(r);x(kn,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>Gg(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,i)=>Gg(e.remoteStore,i)),r._onlineComponents=e}async function bb(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){x(kn,"Using user provided OfflineComponentProvider");try{await xl(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===D.FAILED_PRECONDITION||i.code===D.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;Ht("Error using user provided cache. Falling back to memory cache: "+t),await xl(r,new br)}}else x(kn,"Using default OfflineComponentProvider"),await xl(r,new vd(void 0));return r._offlineComponents}async function pf(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(x(kn,"Using user provided OnlineComponentProvider"),await Jg(r,r._uninitializedComponentsProvider._online)):(x(kn,"Using default OnlineComponentProvider"),await Jg(r,new Ar))),r._onlineComponents}function Ab(r){return pf(r).then(e=>e.syncEngine)}function Sb(r){return pf(r).then(e=>e.datastore)}async function bd(r){let e=await pf(r),t=e.eventManager;return t.onListen=ob.bind(null,e.syncEngine),t.onUnlisten=cb.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=ab.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=ub.bind(null,e.syncEngine),t}function Rb(r,e,t={}){let n=new dt;return r.asyncQueue.enqueueAndForget(async()=>function(s,o,c,u,h){let p=new Ac({next:y=>{p.Ou(),o.enqueueAndForget(()=>qy(s,m));let S=y.docs.has(c);!S&&y.fromCache?h.reject(new L(D.UNAVAILABLE,"Failed to get document because the client is offline.")):S&&y.fromCache&&u&&u.source==="server"?h.reject(new L(D.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(y)},error:y=>h.reject(y)}),m=new wc(uo(c.path),p,{includeMetadataChanges:!0,ka:!0});return Uy(s,m)}(await bd(r),r.asyncQueue,e,t,n)),n.promise}function Gy(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}var Yg=new Map;var Wy="firestore.googleapis.com",Xg=!0,Sc=class{constructor(e){var t,n;if(e.host===void 0){if(e.ssl!==void 0)throw new L(D.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Wy,this.ssl=Xg}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Xg;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=gy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Iy)throw new L(D.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}xE("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Gy((n=e.experimentalLongPollingOptions)!==null&&n!==void 0?n:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new L(D.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new L(D.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new L(D.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(n,i){return n.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Ri=class{constructor(e,t,n,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Sc({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new L(D.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new L(D.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Sc(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(n){if(!n)return new Vl;switch(n.type){case"firstParty":return new Ul(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new L(D.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let n=Yg.get(t);n&&(x("ComponentProvider","Removing Datastore"),Yg.delete(t),n.terminate())}(this),Promise.resolve()}};function Ky(r,e,t,n={}){var i;r=et(r,Ri);let s=jt(e),o=r._getSettings(),c=Object.assign(Object.assign({},o),{emulatorOptions:r._getEmulatorOptions()}),u=`${e}:${t}`;s&&(es(`https://${u}`),qo("Firestore",!0)),o.host!==Wy&&o.host!==u&&Ht("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let h=Object.assign(Object.assign({},o),{host:u,ssl:s,emulatorOptions:n});if(!_t(h,c)&&(r._setSettings(h),n.mockUserToken)){let p,m;if(typeof n.mockUserToken=="string")p=n.mockUserToken,m=Pe.MOCK_USER;else{p=Np(n.mockUserToken,(i=r._app)===null||i===void 0?void 0:i.options.projectId);let y=n.mockUserToken.sub||n.mockUserToken.user_id;if(!y)throw new L(D.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");m=new Pe(y)}r._authCredentials=new Ll(new Oa(p,m))}}var On=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},De=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new yn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(so(t,r._jsonSchema))return new r(e,n||null,new U(ue.fromString(t.referencePath)))}};De._jsonSchemaVersion="firestore/documentReference/1.0",De._jsonSchema={type:Ce("string",De._jsonSchemaVersion),referencePath:Ce("string")};var yn=class r extends On{constructor(e,t,n){super(e,t,uo(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new De(this.firestore,null,new U(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function Tt(r,e,...t){if(r=Ie(r),a_("collection","path",e),r instanceof Ri){let n=ue.fromString(e,...t);return Km(n),new yn(r,null,n)}{if(!(r instanceof De||r instanceof yn))throw new L(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(ue.fromString(e,...t));return Km(n),new yn(r.firestore,null,n)}}function pe(r,e,...t){if(r=Ie(r),arguments.length===1&&(e=Os.newId()),a_("doc","path",e),r instanceof Ri){let n=ue.fromString(e,...t);return Wm(n),new De(r,null,new U(n))}{if(!(r instanceof De||r instanceof yn))throw new L(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(ue.fromString(e,...t));return Wm(n),new De(r.firestore,r instanceof yn?r.converter:null,new U(n))}}var Zg="AsyncQueue",Rc=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new to(this,"async_queue_retry"),this.oc=()=>{let n=ka();n&&x(Zg,"Visibility state changed to "+n.visibilityState),this.F_.y_()},this._c=e;let t=ka();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=ka();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise(()=>{});let t=new dt;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Zu.push(e),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!Ln(e))throw e;x(Zg,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(e){let t=this._c.then(()=>(this.nc=!0,e().catch(n=>{throw this.tc=n,this.nc=!1,be("INTERNAL UNHANDLED ERROR: ",e_(n)),n}).then(n=>(this.nc=!1,n))));return this._c=t,t}enqueueAfterDelay(e,t,n){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=ld.createAndSchedule(this,e,t,n,s=>this.lc(s));return this.ec.push(i),i}ac(){this.tc&&B(47125,{hc:e_(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then(()=>{this.ec.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()})}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function e_(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}function t_(r){return function(t,n){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of n)if(s in i&&typeof i[s]=="function")return!0;return!1}(r,["next","error","complete"])}var pt=class extends Ri{constructor(e,t,n,i){super(e,t,n,i),this.type="firestore",this._queue=new Rc,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Rc(e),this._firestoreClient=void 0,await e}}};function Hy(r,e,t){t||(t=za);let n=Go(r,"firestore");if(n.isInitialized(t)){let i=n.getImmediate({identifier:t}),s=n.getOptions(t);if(_t(s,e))return i;throw new L(D.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new L(D.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Iy)throw new L(D.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&jt(e.host)&&es(e.host),n.initialize({options:e,instanceIdentifier:t})}function fo(r){if(r._terminated)throw new L(D.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||Pb(r),r._firestoreClient}function Pb(r){var e,t,n;let i=r._freezeSettings(),s=function(c,u,h,p){return new Jl(c,u,h,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,Gy(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)}(r._databaseId,((e=r._app)===null||e===void 0?void 0:e.options.appId)||"",r._persistenceKey,i);r._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((n=i.localCache)===null||n===void 0)&&n._onlineComponentProvider)&&(r._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),r._firestoreClient=new Td(r._authCredentials,r._appCheckCredentials,r._queue,s,r._componentsProvider&&function(c){let u=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(u),_online:u}}(r._componentsProvider))}var It=class r{constructor(e){this._byteString=e}static fromBase64String(e){try{return new r(Ne.fromBase64String(e))}catch(t){throw new L(D.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new r(Ne.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:r._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(so(e,r._jsonSchema))return r.fromBase64String(e.bytes)}};It._jsonSchemaVersion="firestore/bytes/1.0",It._jsonSchema={type:Ce("string",It._jsonSchemaVersion),bytes:Ce("string")};var xn=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new L(D.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new xe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Pi=class{constructor(e){this._methodName=e}};var vn=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new L(D.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new L(D.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ee(this._lat,e._lat)||ee(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(so(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};vn._jsonSchemaVersion="firestore/geoPoint/1.0",vn._jsonSchema={type:Ce("string",vn._jsonSchemaVersion),latitude:Ce("number"),longitude:Ce("number")};var In=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(n,i){if(n.length!==i.length)return!1;for(let s=0;s<n.length;++s)if(n[s]!==i[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(so(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new L(D.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};In._jsonSchemaVersion="firestore/vectorValue/1.0",In._jsonSchema={type:Ce("string",In._jsonSchemaVersion),vectorValues:Ce("object")};var Cb=/^__.*__$/,Ad=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new Et(e,this.data,this.fieldMask,t,this.fieldTransforms):new Cn(e,this.data,t,this.fieldTransforms)}},Pc=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new Et(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Qy(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw B(40011,{Ec:r})}}var Sd=class r{constructor(e,t,n,i,s,o){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new r(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let n=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:n,mc:!1});return i.fc(e),i}gc(e){var t;let n=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:n,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Dc(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Qy(this.Ec)&&Cb.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},Rd=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||qc(e)}Dc(e,t,n,i=!1){return new Sd({Ec:e,methodName:t,bc:n,path:xe.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function xi(r){let e=r._freezeSettings(),t=qc(r._databaseId);return new Rd(r._databaseId,!!e.ignoreUndefinedProperties,t)}function $c(r,e,t,n,i,s={}){let o=r.Dc(s.merge||s.mergeFields?2:0,e,t,i);_f("Data must be an object, but it was:",o,n);let c=Jy(n,o),u,h;if(s.merge)u=new ot(o.fieldMask),h=o.fieldTransforms;else if(s.mergeFields){let p=[];for(let m of s.mergeFields){let y=Cd(e,m,t);if(!o.contains(y))throw new L(D.INVALID_ARGUMENT,`Field '${y}' is specified in your field mask but missing from your input data.`);Xy(p,y)||p.push(y)}u=new ot(p),h=o.fieldTransforms.filter(m=>u.covers(m.field))}else u=null,h=o.fieldTransforms;return new Ad(new $e(c),u,h)}var Cc=class r extends Pi{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};var Pd=class r extends Pi{_toFieldTransform(e){return new Qa(e.path,new Sn)}isEqual(e){return e instanceof r}};function mf(r,e,t,n){let i=r.Dc(1,e,t);_f("Data must be an object, but it was:",i,n);let s=[],o=$e.empty();Mn(n,(u,h)=>{let p=yf(e,u,t);h=Ie(h);let m=i.gc(p);if(h instanceof Cc)s.push(p);else{let y=po(h,m);y!=null&&(s.push(p),o.set(p,y))}});let c=new ot(s);return new Pc(o,c,i.fieldTransforms)}function gf(r,e,t,n,i,s){let o=r.Dc(1,e,t),c=[Cd(e,n,t)],u=[i];if(s.length%2!=0)throw new L(D.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let y=0;y<s.length;y+=2)c.push(Cd(e,s[y])),u.push(s[y+1]);let h=[],p=$e.empty();for(let y=c.length-1;y>=0;--y)if(!Xy(h,c[y])){let S=c[y],N=u[y];N=Ie(N);let V=o.gc(S);if(N instanceof Cc)h.push(S);else{let O=po(N,V);O!=null&&(h.push(S),p.set(S,O))}}let m=new ot(h);return new Pc(p,m,o.fieldTransforms)}function Db(r,e,t,n=!1){return po(t,r.Dc(n?4:3,e))}function po(r,e){if(Yy(r=Ie(r)))return _f("Unsupported field value:",e,r),Jy(r,e);if(r instanceof Pi)return function(n,i){if(!Qy(i.Ec))throw i.wc(`${n._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${n._methodName}() is not currently supported inside arrays`);let s=n._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return function(n,i){let s=[],o=0;for(let c of n){let u=po(c,i.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),o++}return{arrayValue:{values:s}}}(r,e)}return function(n,i){if((n=Ie(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return yT(i.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){let s=fe.fromDate(n);return{timestampValue:Ii(i.serializer,s)}}if(n instanceof fe){let s=new fe(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:Ii(i.serializer,s)}}if(n instanceof vn)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof It)return{bytesValue:ty(i.serializer,n._byteString)};if(n instanceof De){let s=i.databaseId,o=n.firestore._databaseId;if(!o.isEqual(s))throw i.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:ef(n.firestore._databaseId||i.databaseId,n._key.path)}}if(n instanceof In)return function(o,c){return{mapValue:{fields:{[Qd]:{stringValue:Jd},[mi]:{arrayValue:{values:o.toArray().map(h=>{if(typeof h!="number")throw c.wc("VectorValues must only contain numeric values.");return Zd(c.serializer,h)})}}}}}}(n,i);throw i.wc(`Unsupported field value: ${Oc(n)}`)}(r,e)}function Jy(r,e){let t={};return b_(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Mn(r,(n,i)=>{let s=po(i,e.Vc(n));s!=null&&(t[n]=s)}),{mapValue:{fields:t}}}function Yy(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof fe||r instanceof vn||r instanceof It||r instanceof De||r instanceof Pi||r instanceof In)}function _f(r,e,t){if(!Yy(t)||!c_(t)){let n=Oc(t);throw n==="an object"?e.wc(r+" a custom object"):e.wc(r+" "+n)}}function Cd(r,e,t){if((e=Ie(e))instanceof xn)return e._internalPath;if(typeof e=="string")return yf(r,e);throw Dc("Field path arguments must be of type string or ",r,!1,void 0,t)}var Nb=new RegExp("[~\\*/\\[\\]]");function yf(r,e,t){if(e.search(Nb)>=0)throw Dc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new xn(...e.split("."))._internalPath}catch{throw Dc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Dc(r,e,t,n,i){let s=n&&!n.isEmpty(),o=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${n}`),o&&(u+=` in document ${i}`),u+=")"),new L(D.INVALID_ARGUMENT,c+r+u)}function Xy(r,e){return r.some(t=>t.isEqual(e))}var Ci=class{constructor(e,t,n,i,s){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new De(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Dd(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Gc("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Dd=class extends Ci{data(){return super.data()}};function Gc(r,e){return typeof e=="string"?yf(r,e):e instanceof xn?e._internalPath:e._delegate._internalPath}function kb(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new L(D.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var no=class{},ro=class extends no{};function Yt(r,e,...t){let n=[];e instanceof no&&n.push(e),n=n.concat(t),function(s){let o=s.filter(u=>u instanceof Nd).length,c=s.filter(u=>u instanceof Nc).length;if(o>1||o>0&&c>0)throw new L(D.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(n);for(let i of n)r=i._apply(r);return r}var Nc=class r extends ro{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return ev(e._query,t),new On(e.firestore,e.converter,uh(e._query,t))}_parse(e){let t=xi(e.firestore);return function(s,o,c,u,h,p,m){let y;if(h.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new L(D.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){r_(m,p);let N=[];for(let V of m)N.push(n_(u,s,V));y={arrayValue:{values:N}}}else y=n_(u,s,m)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||r_(m,p),y=Db(c,o,m,p==="in"||p==="not-in");return oe.create(h,p,y)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function mo(r,e,t){let n=e,i=Gc("where",r);return Nc._create(i,n,t)}var Nd=class r extends no{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:le.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:(function(i,s){let o=i,c=s.getFlattenedFilters();for(let u of c)ev(o,u),o=uh(o,u)}(e._query,t),new On(e.firestore,e.converter,uh(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var kd=class r extends ro{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new r(e,t)}_apply(e){let t=function(i,s,o){if(i.startAt!==null)throw new L(D.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new L(D.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new yr(s,o)}(e._query,this._field,this._direction);return new On(e.firestore,e.converter,function(i,s){let o=i.explicitOrderBy.concat([s]);return new An(i.path,i.collectionGroup,o,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)}(e._query,t))}};function Rr(r,e="asc"){let t=e,n=Gc("orderBy",r);return kd._create(n,t)}var Od=class r extends ro{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new r(e,t,n)}_apply(e){return new On(e.firestore,e.converter,Ha(e._query,this._limit,this._limitType))}};function Zy(r){return VE("limit",r),Od._create("limit",r,"F")}function n_(r,e,t){if(typeof(t=Ie(t))=="string"){if(t==="")throw new L(D.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!U_(e)&&t.indexOf("/")!==-1)throw new L(D.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(ue.fromString(t));if(!U.isDocumentKey(n))throw new L(D.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return Bs(r,new U(n))}if(t instanceof De)return Bs(r,t._key);throw new L(D.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Oc(t)}.`)}function r_(r,e){if(!Array.isArray(r)||r.length===0)throw new L(D.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function ev(r,e){let t=function(i,s){for(let o of i)for(let c of o.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null}(r.filters,function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new L(D.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new L(D.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var kc=class{convertValue(e,t="none"){switch(En(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ve(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Jt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw B(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return Mn(e,(i,s)=>{n[i]=this.convertValue(s,t)}),n}convertVectorValue(e){var t,n,i;let s=(i=(n=(t=e.fields)===null||t===void 0?void 0:t[mi].arrayValue)===null||n===void 0?void 0:n.values)===null||i===void 0?void 0:i.map(o=>ve(o.doubleValue));return new In(s)}convertGeoPoint(e){return new vn(ve(e.latitude),ve(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=Mc(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(qs(e));default:return null}}convertTimestamp(e){let t=Qt(e);return new fe(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=ue.fromString(e);G(hy(n),9688,{name:e});let i=new pi(n.get(1),n.get(3)),s=new U(n.popFirst(5));return i.isEqual(t)||be(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function Wc(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}var xd=class extends kc{constructor(e){super(),this.firestore=e}convertBytes(e){return new It(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new De(this.firestore,null,t)}};var gn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},wn=class r extends Ci{constructor(e,t,n,i,s,o){super(e,t,n,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new ii(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(Gc("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new L(D.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};wn._jsonSchemaVersion="firestore/documentSnapshot/1.0",wn._jsonSchema={type:Ce("string",wn._jsonSchemaVersion),bundleSource:Ce("string","DocumentSnapshot"),bundleName:Ce("string"),bundle:Ce("string")};var ii=class extends wn{data(e={}){return super.data(e)}},si=class r{constructor(e,t,n,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new gn(i.hasPendingWrites,i.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new ii(this._firestore,this._userDataWriter,n.key,n,new gn(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new L(D.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(c=>{let u=new ii(i._firestore,i._userDataWriter,c.doc.key,c.doc,new gn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(c=>s||c.type!==3).map(c=>{let u=new ii(i._firestore,i._userDataWriter,c.doc.key,c.doc,new gn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,p=-1;return c.type!==0&&(h=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),p=o.indexOf(c.doc.key)),{type:Ob(c.type),doc:u,oldIndex:h,newIndex:p}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new L(D.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Os.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],i=[];return this.docs.forEach(s=>{s._document!==null&&(t.push(s._document),n.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function Ob(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return B(61501,{type:r})}}function tv(r){r=et(r,De);let e=et(r.firestore,pt);return Rb(fo(e),r._key).then(t=>iv(e,r,t))}si._jsonSchemaVersion="firestore/querySnapshot/1.0",si._jsonSchema={type:Ce("string",si._jsonSchemaVersion),bundleSource:Ce("string","QuerySnapshot"),bundleName:Ce("string"),bundle:Ce("string")};var io=class extends kc{constructor(e){super(),this.firestore=e}convertBytes(e){return new It(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new De(this.firestore,null,t)}};function Un(r,e,t){r=et(r,De);let n=et(r.firestore,pt),i=Wc(r.converter,e,t);return _o(n,[$c(xi(n),"setDoc",r._key,i,r.converter!==null,t).toMutation(r._key,Te.none())])}function go(r,e,t,...n){r=et(r,De);let i=et(r.firestore,pt),s=xi(i),o;return o=typeof(e=Ie(e))=="string"||e instanceof xn?gf(s,"updateDoc",r._key,e,t,n):mf(s,"updateDoc",r._key,e),_o(i,[o.toMutation(r._key,Te.exists(!0))])}function nv(r){return _o(et(r.firestore,pt),[new Dn(r._key,Te.none())])}function rv(r,e){let t=et(r.firestore,pt),n=pe(r),i=Wc(r.converter,e);return _o(t,[$c(xi(r.firestore),"addDoc",n._key,i,r.converter!==null,{}).toMutation(n._key,Te.exists(!1))]).then(()=>n)}function Pr(r,...e){var t,n,i;r=Ie(r);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||t_(e[o])||(s=e[o++]);let c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(t_(e[o])){let m=e[o];e[o]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[o+1]=(n=m.error)===null||n===void 0?void 0:n.bind(m),e[o+2]=(i=m.complete)===null||i===void 0?void 0:i.bind(m)}let u,h,p;if(r instanceof De)h=et(r.firestore,pt),p=uo(r._key.path),u={next:m=>{e[o]&&e[o](iv(h,r,m))},error:e[o+1],complete:e[o+2]};else{let m=et(r,On);h=et(m.firestore,pt),p=m._query;let y=new io(h);u={next:S=>{e[o]&&e[o](new si(h,y,m,S))},error:e[o+1],complete:e[o+2]},kb(r._query)}return function(y,S,N,V){let O=new Ac(V),H=new wc(S,O,N);return y.asyncQueue.enqueueAndForget(async()=>Uy(await bd(y),H)),()=>{O.Ou(),y.asyncQueue.enqueueAndForget(async()=>qy(await bd(y),H))}}(fo(h),p,c,u)}function _o(r,e){return function(n,i){let s=new dt;return n.asyncQueue.enqueueAndForget(async()=>lb(await Ab(n),i,s)),s.promise}(fo(r),e)}function iv(r,e,t){let n=t.docs.get(e._key),i=new io(r);return new wn(r,i,e._key,n,new gn(t.hasPendingWrites,t.fromCache),e.converter)}var Vd=class{constructor(e){let t;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=xb(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function sv(r){return new Vd(r)}var Ld=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Ar.provider,this._offlineComponentProvider={build:t=>new bc(t,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}},Md=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Ar.provider,this._offlineComponentProvider={build:t=>new Id(t,e==null?void 0:e.cacheSizeBytes)}}};function xb(r){return new Ld(r==null?void 0:r.forceOwnership)}function ov(){return new Md}var Vb={maxAttempts:5};var Fd=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=xi(e)}set(e,t,n){this._verifyNotCommitted();let i=_n(e,this._firestore),s=Wc(i.converter,t,n),o=$c(this._dataReader,"WriteBatch.set",i._key,s,i.converter!==null,n);return this._mutations.push(o.toMutation(i._key,Te.none())),this}update(e,t,n,...i){this._verifyNotCommitted();let s=_n(e,this._firestore),o;return o=typeof(t=Ie(t))=="string"||t instanceof xn?gf(this._dataReader,"WriteBatch.update",s._key,t,n,i):mf(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(o.toMutation(s._key,Te.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=_n(e,this._firestore);return this._mutations=this._mutations.concat(new Dn(t._key,Te.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new L(D.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function _n(r,e){if((r=Ie(r)).firestore!==e)throw new L(D.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}var Ud=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=xi(e)}get(e){let t=_n(e,this._firestore),n=new xd(this._firestore);return this._transaction.lookup([t._key]).then(i=>{if(!i||i.length!==1)return B(24041);let s=i[0];if(s.isFoundDocument())return new Ci(this._firestore,n,s.key,s,t.converter);if(s.isNoDocument())return new Ci(this._firestore,n,t._key,null,t.converter);throw B(18433,{doc:s})})}set(e,t,n){let i=_n(e,this._firestore),s=Wc(i.converter,t,n),o=$c(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,n);return this._transaction.set(i._key,o),this}update(e,t,n,...i){let s=_n(e,this._firestore),o;return o=typeof(t=Ie(t))=="string"||t instanceof xn?gf(this._dataReader,"Transaction.update",s._key,t,n,i):mf(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,o),this}delete(e){let t=_n(e,this._firestore);return this._transaction.delete(t._key),this}};var qd=class extends Ud{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=_n(e,this._firestore),n=new io(this._firestore);return super.get(e).then(i=>new wn(this._firestore,n,t._key,i._document,new gn(!1,!1),t.converter))}};function av(r,e,t){r=et(r,pt);let n=Object.assign(Object.assign({},Vb),t);return function(s){if(s.maxAttempts<1)throw new L(D.INVALID_ARGUMENT,"Max attempts must be at least 1")}(n),function(s,o,c){let u=new dt;return s.asyncQueue.enqueueAndForget(async()=>{let h=await Sb(s);new Ed(s.asyncQueue,h,c,o,u).zu()}),u.promise}(fo(r),i=>e(new qd(r,i)),n)}function Cr(){return new Pd("serverTimestamp")}function yo(r){return fo(r=et(r,pt)),new Fd(r,e=>_o(r,e))}(function(e,t=!0){(function(i){Di=i})(Mr),sn(new ht("firestore",(n,{instanceIdentifier:i,options:s})=>{let o=n.getProvider("app").getImmediate(),c=new pt(new Ml(n.getProvider("auth-internal")),new ql(o,n.getProvider("app-check-internal")),function(h,p){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new L(D.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new pi(h.options.projectId,p)}(o,i),o);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c},"PUBLIC").setMultipleInstances(!0)),yt(Bm,zm,e),yt(Bm,zm,"esm2017")})();function Ot(r){let e=r.trim();if(/[^\d\s+\-.()]/.test(e))return null;let t=e.replace(/\D/g,""),n=e.startsWith("+")||t.startsWith("00"),i=t.replace(/^00/,"");return n?i.length>=9&&i.length<=15&&(!i.startsWith("227")||i.length===11)?i:null:t.length===8?"227"+t:t.length===11&&t.startsWith("227")?t:null}function Xt(r){return/^227\d{8}$/.test(r)?"+227 "+r.slice(3).match(/../g).join(" "):"+"+r}var w=r=>document.getElementById(r),xt=document.documentElement.dataset.mode==="admin",Lb="Connexion Internet trop faible. R\xE9essayez.";function q(r,e={},...t){let n=Object.assign(document.createElement(r),e);return n.append(...t.filter(i=>i!=null&&i!=="")),n}var Vi=r=>r.toLocaleString("fr-FR")+" FCFA";function vo(r){let e=Math.floor(r/60),t=r%60;return e?`${e} h${t?" "+String(t).padStart(2,"0"):""}`:`${t} min`}var vf=()=>{let r=new Date(Date.now()+36e5).toISOString();return{date:r.slice(0,10),minute:Number(r.slice(11,13))*60+Number(r.slice(14,16))}},mt=()=>vf().date,cv=r=>r?r.toDate().toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"",qn=(r,e="")=>`https://wa.me/${r}${e?"?text="+encodeURIComponent(e):""}`;async function Ue(r,e){if(r.dataset.occupe)return;let t=r.querySelector(".erreur"),n=r.querySelectorAll("button");r.dataset.occupe="1",t.textContent="",n.forEach(s=>{s.disabled=!0});let i;try{await Promise.race([e(),new Promise((s,o)=>{i=setTimeout(()=>o(new Error("delai")),6e4)})])}catch(s){t.textContent=s.code==="pris"?"Ce cr\xE9neau vient d'\xEAtre pris. Choisissez une autre heure.":s.code==="permission-denied"?"Action refus\xE9e. Rechargez la page et r\xE9essayez.":s.message==="delai"||s.code==="unavailable"?Lb:"Une erreur est survenue. R\xE9essayez."}finally{clearTimeout(i),delete r.dataset.occupe,n.forEach(s=>{s.disabled=!1})}}function Li(r,e){if(r.dataset.sur){delete r.dataset.sur,e();return}let t=r.textContent;r.dataset.sur="1",r.textContent="Touchez encore pour valider",setTimeout(()=>{delete r.dataset.sur,r.textContent=t},4e3)}var Zt=r=>new Date(r+"T12:00:00Z").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),uv=r=>new Date(r+"T12:00:00Z").toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}),ut=r=>`${String(Math.floor(r/60)).padStart(2,"0")}:${String(r%60).padStart(2,"0")}`,lv=(r,e)=>new Date(Date.parse(r+"T12:00:00Z")+e*864e5).toISOString().slice(0,10);var Mb=["Tresses","Coiffure","Perruques","Poses","Henn\xE9","Maquillage","Soins"];async function hv(r,e,t){let n=Math.min(1,e/Math.max(r.naturalWidth,r.naturalHeight)),i=q("canvas",{width:Math.round(r.naturalWidth*n),height:Math.round(r.naturalHeight*n)}),s=i.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,i.width,i.height),s.drawImage(r,0,0,i.width,i.height);for(let o=.82;;o-=.1){let c=await new Promise(u=>i.toBlob(u,"image/jpeg",o));if(!c)throw new Error("photo");if(c.size<=t||o<.35)return It.fromUint8Array(new Uint8Array(await c.arrayBuffer()))}}var Kc=new Map;function Io(r,e){let t=Kc.get(r);if(t!=null&&t.octets.isEqual(e))return t.url;t&&URL.revokeObjectURL(t.url);let n=URL.createObjectURL(new Blob([e.toUint8Array()],{type:"image/jpeg"}));return Kc.set(r,{octets:e,url:n}),n}function dv(r,e=()=>{}){let t=!1,n=null,i=[],s={},o=null,c=null,u="",h=null,p=null,m="accueil",y=[];try{y=JSON.parse(localStorage.getItem("favoris"))||[]}catch{}w("d-favori").onclick=()=>{y=y.includes(h)?y.filter(f=>f!==h):[...y,h];try{localStorage.setItem("favoris",JSON.stringify(y))}catch{}O(),V()};let S=!1;function N(f){return q("a",{className:"modele",href:"#modele/"+f.id},f.vignette?q("img",{src:Io("v"+f.id,f.vignette),alt:""}):q("span",{className:"sans-photo"},"Photo \xE0 venir"),q("strong",{},f.nom),q("span",{className:"prix"},Vi(f.prix)),q("small",{},vo(f.duree)))}function V(){w("ajouter-modele").hidden=!t;let f=[...new Set((n||[]).map(T=>T.categorie))].sort((T,v)=>T.localeCompare(v,"fr")),_=(n||[]).filter(T=>y.includes(T.id));_.length&&f.unshift("\u2665 Favoris"),!f.includes(u)&&!(u==="\u2665 Favoris"&&m==="modeles")&&(u=""),w("filtres").hidden=f.length<2,w("filtres").replaceChildren(...["",...f].map(T=>{let v=q("button",{type:"button",onclick:()=>{u=T,V()}},T||"Tout");return v.setAttribute("aria-pressed",String(T===u)),v}));let I=u==="\u2665 Favoris"?_:(n||[]).filter(T=>!u||T.categorie===u);w("grille").replaceChildren(...I.map(N)),w("sans-modele").hidden=I.length>0,w("sans-modele").textContent=u==="\u2665 Favoris"?"Touchez \xAB Ajouter aux favoris \xBB sur un mod\xE8le pour le retrouver ici.":n===null?"Chargement\u2026":t?"Ajoutez votre premier mod\xE8le avec le bouton ci-dessus.":"Les mod\xE8les du salon arrivent bient\xF4t.";let E=(n||[]).filter(T=>T.populaire).slice(0,6);w("populaires").hidden=!E.length,w("grille-populaires").replaceChildren(...E.map(N))}async function O(){let f=(n||[]).find(E=>E.id===h);if(w("detail").hidden=!f,w("detail-absent").hidden=!!f,w("detail-absent").textContent=n===null?"Chargement\u2026":"Ce mod\xE8le n'existe plus.",!f)return;w("d-nom").textContent=f.nom,w("d-favori").textContent=y.includes(f.id)?"\u2665 Dans mes favoris":"\u2661 Ajouter aux favoris",w("d-prix").textContent=`${Vi(f.prix)} \xB7 environ ${vo(f.duree)}`,w("d-categorie").textContent=f.categorie,w("d-description").textContent=f.description,w("d-admin").hidden=!t,w("d-modifier").href="#edition/"+f.id,w("d-reserver").href="#reserver/"+f.id;let _=w("d-photo");if(_.hidden=!f.vignette,!f.vignette)return;let I=Kc.get("g"+f.id);if(_.src=I&&I.version===f.photoLe?I.url:Io("v"+f.id,f.vignette),_.alt=f.nom,!(I&&I.version===f.photoLe))try{let E=await tv(pe(r,"photos",f.id));if(!E.exists()||h!==f.id)return;_.src=Io("g"+f.id,E.data().image),Kc.get("g"+f.id).version=f.photoLe}catch{}}let H=()=>i.filter(f=>!f.fin||f.fin>=mt());function z(){let f=H();w("annonces").hidden=!f.length,w("annonces").replaceChildren(...f.map(_=>q("article",{className:"carte annonce"},q("h2",{},_.titre),q("p",{},_.texte)))),w("liste-annonces").replaceChildren(...i.map(_=>{let I=q("article",{className:"carte"},q("strong",{},_.titre),q("p",{},_.texte),q("small",{},_.fin?_.fin<mt()?"Termin\xE9e":"Visible jusqu'au "+_.fin.split("-").reverse().join("/"):"Sans date de fin"),q("a",{className:"bouton contour",target:"_blank",rel:"noopener",href:qn("",`*${_.titre}*
${_.texte}

Chafa's Golden Hand : ${new URL("../",location.href.split("#")[0])}`)},"Partager sur WhatsApp")),E=q("button",{type:"button",className:"lien danger"},"Supprimer");return E.onclick=()=>Li(E,()=>Ue(I,()=>nv(pe(r,"annonces",_.id)))),I.append(E,q("p",{className:"erreur"})),I}))}function j(){let f=s,_=!(f.adresse||f.horaires||f.telephone||f.whatsapp);w("contact-vide").hidden=!_,w("presentation").hidden=!f.presentation,w("presentation").textContent=f.presentation||"";let I=[];f.adresse&&I.push(q("dt",{},"Adresse"),q("dd",{},f.adresse)),f.horaires&&I.push(q("dt",{},"Horaires"),q("dd",{},f.horaires)),f.telephone&&I.push(q("dt",{},"T\xE9l\xE9phone"),q("dd",{},Xt(f.telephone))),f.whatsapp&&I.push(q("dt",{},"WhatsApp"),q("dd",{},Xt(f.whatsapp))),w("coordonnees").hidden=_,w("coordonnees").replaceChildren(...I);let E=(v,Ae,Xe)=>q("a",{className:"bouton"+(Xe?"":" contour"),href:Ae,target:"_blank",rel:"noopener"},v),T=[];f.whatsapp&&T.push(E("\xC9crire sur WhatsApp",qn(f.whatsapp,"Bonjour, je vous \xE9cris depuis l'application du salon."),!0)),f.telephone&&T.push(E("Appeler le salon","tel:+"+f.telephone)),(f.carte||f.adresse)&&T.push(E("Ouvrir dans Google Maps",f.carte||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(f.adresse))),w("contact-actions").replaceChildren(...T),w("t-whatsapp").hidden=!f.whatsapp,f.whatsapp&&(w("t-whatsapp").href=qn(f.whatsapp))}function Y(){let f=Date.now()-6048e5;w("n-clientes").textContent=o?o.length:"\u2026",w("n-nouvelles").textContent=o?o.filter(T=>T.inscriteLe&&T.inscriteLe.toMillis()>f).length:"\u2026",w("n-modeles").textContent=n?n.length:"\u2026";let _=w("chercher").value.trim().toLocaleLowerCase("fr"),I=_.replace(/\D/g,""),E=(o||[]).filter(T=>!_||`${T.prenom} ${T.nom}`.toLocaleLowerCase("fr").includes(_)||I&&T.telephone.includes(I));w("liste-clientes").replaceChildren(...E.map(T=>q("article",{className:"carte"},q("strong",{},`${T.prenom} ${T.nom}`),q("p",{},Xt(T.telephone)),q("small",{},"Inscrite le "+cv(T.inscriteLe)),q("a",{className:"bouton contour",href:qn(T.telephone,`Bonjour ${T.prenom}, ici Chafa's Golden Hand.`),target:"_blank",rel:"noopener"},"\xC9crire sur WhatsApp")))),w("sans-cliente").hidden=E.length>0,w("sans-cliente").textContent=o===null?"Chargement\u2026":_?"Aucune cliente trouv\xE9e.":"Aucune cliente inscrite pour le moment."}function re(){let f=h==="nouveau"?null:(n||[]).find(_=>_.id===h);p=null,w("f-modele").reset(),w("titre-edition").textContent=f?"Modifier le mod\xE8le":"Ajouter un mod\xE8le",w("m-nom").value=(f==null?void 0:f.nom)||"",w("m-categorie").value=(f==null?void 0:f.categorie)||"",w("m-prix").value=(f==null?void 0:f.prix)??"",w("m-heures").value=f?Math.floor(f.duree/60):"",w("m-minutes").value=f?f.duree%60:"",w("m-description").value=(f==null?void 0:f.description)||"",w("m-populaire").checked=!!(f!=null&&f.populaire),w("m-apercu").hidden=!(f!=null&&f.vignette),f!=null&&f.vignette&&(w("m-apercu").src=Io("v"+f.id,f.vignette)),w("supprimer-modele").hidden=!f,w("f-modele").querySelector(".erreur").textContent=""}w("categories").replaceChildren(...Mb.map(f=>q("option",{value:f}))),w("m-photo").onchange=async()=>{let f=w("m-photo").files[0];if(!f)return;let _=w("f-modele").querySelector(".erreur");_.textContent="";let I=new Image;I.src=URL.createObjectURL(f);try{await I.decode(),p={grande:await hv(I,1200,22e4),vignette:await hv(I,420,3e4)},w("m-apercu").src=Io("apercu",p.grande),w("m-apercu").hidden=!1}catch{p=null,_.textContent="Cette photo ne peut pas \xEAtre lue. Choisissez-en une autre."}finally{URL.revokeObjectURL(I.src)}},w("f-modele").onsubmit=f=>{f.preventDefault();let _=w("f-modele"),I=_.querySelector(".erreur"),E=w("m-nom").value.trim(),T=w("m-categorie").value.trim(),v=Number(w("m-prix").value.replace(/[\s\u00a0\u202f.]/g,"")),Ae=Number(w("m-heures").value||0)*60+Number(w("m-minutes").value||0);if(!E||!T){I.textContent="Indiquez le nom et la cat\xE9gorie.";return}if(!w("m-prix").value.trim()||!Number.isInteger(v)||v<0||v>1e7){I.textContent="Indiquez le prix en FCFA, en chiffres.";return}if(!Number.isInteger(Ae)||Ae<5||Ae>1440){I.textContent="Indiquez la dur\xE9e, entre 5 minutes et 24 heures.";return}let Xe=h==="nouveau"?null:h,Lt=p;Ue(_,async()=>{let P=Xe?pe(r,"modeles",Xe):pe(Tt(r,"modeles")),k=yo(r),F={nom:E,categorie:T,prix:v,duree:Ae,description:w("m-description").value.trim(),populaire:w("m-populaire").checked};Xe||(F.ajouteLe=Cr()),Lt&&(F.vignette=Lt.vignette,F.photoLe=Date.now(),k.set(pe(r,"photos",P.id),{image:Lt.grande})),k.set(P,F,{merge:!0}),await k.commit(),m==="edition"&&location.replace("#modele/"+P.id)})},w("supprimer-modele").onclick=f=>Li(f.currentTarget,()=>Ue(w("f-modele"),async()=>{let _=yo(r);_.delete(pe(r,"modeles",h)),_.delete(pe(r,"photos",h)),await _.commit(),location.replace("#modeles")})),w("f-annonce").onsubmit=f=>{f.preventDefault();let _=w("f-annonce"),I=w("a-titre").value.trim(),E=w("a-texte").value.trim();if(!I||!E){_.querySelector(".erreur").textContent="Indiquez le titre et le message.";return}Ue(_,async()=>{await rv(Tt(r,"annonces"),{titre:I,texte:E,fin:w("a-fin").value||"",creeLe:Cr()}),_.reset()})},w("f-infos").onsubmit=f=>{f.preventDefault();let _=w("f-infos"),I=_.querySelector(".erreur"),E=w("i-telephone").value.trim(),T=w("i-whatsapp").value.trim(),v=w("i-carte").value.trim();if(E&&!Ot(E)||T&&!Ot(T)){I.textContent="V\xE9rifiez les num\xE9ros : 8 chiffres, ou l'indicatif avec +.";return}if(v&&!/^https:\/\/(www\.google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)/.test(v)){I.textContent="Collez le lien \xAB Partager \xBB de Google Maps.";return}w("infos-ok").hidden=!0,Ue(_,async()=>{await Un(pe(r,"salon","infos"),{presentation:w("i-presentation").value.trim(),adresse:w("i-adresse").value.trim(),horaires:w("i-horaires").value.trim(),telephone:E?Ot(E):"",whatsapp:T?Ot(T):"",carte:v}),w("infos-ok").hidden=!1})};function X(){for(let f of["presentation","adresse","horaires","carte"])w("i-"+f).value=s[f]||"";for(let f of["telephone","whatsapp"])w("i-"+f).value=s[f]?Xt(s[f]):""}w("f-infos").oninput=()=>{S=!0,w("infos-ok").hidden=!0},w("chercher").oninput=Y;let b=(f,_)=>Pr(f,{includeMetadataChanges:!0},_,()=>{});return b(Yt(Tt(r,"modeles"),Rr("ajouteLe","desc")),f=>{if(f.empty&&f.metadata.fromCache&&n===null)return;let _=n===null;n=f.docs.map(I=>({id:I.id,...I.data()})),V(),O(),Y(),_&&m==="edition"&&re(),e()}),b(Yt(Tt(r,"annonces"),Rr("creeLe","desc")),f=>{i=f.docs.map(_=>({id:_.id,..._.data()})),z()}),b(pe(r,"salon","infos"),f=>{s=f.data()||{},e(),j(),m==="infos"&&!S&&X()}),V(),j(),Y(),{get modeles(){return n},get infos(){return s},ouvrir(f,_){m=f,h=_||null,f==="modeles"&&_==="favoris"&&(u="\u2665 Favoris"),f==="modeles"&&V(),f==="modele"&&O(),f==="edition"&&re(),f==="infos"&&(S=!1,w("infos-ok").hidden=!0,X())},changerAcces(f){t!==f&&(t=f,c==null||c(),c=null,o=null,t&&(c=b(Yt(Tt(r,"clientes"),Rr("inscriteLe","desc")),_=>{_.empty&&_.metadata.fromCache||(o=_.docs.map(I=>I.data({serverTimestamps:"estimate"})),Y())})),V(),O(),Y())}}}var jn=30,Hc=["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"],Fb={attente:"En attente",confirme:"Confirm\xE9",annule:"Annul\xE9",termine:"Termin\xE9"},Vt=r=>Number(r.slice(0,2))*60+Number(r.slice(3,5)),pv=r=>new Date(r+"T12:00:00Z").getUTCDay(),fv=(r,e)=>fe.fromDate(new Date(`${r}T${ut(e)}:00+01:00`));function Ub(r,e,t,n,i){var h;let s=(h=r==null?void 0:r.jours)==null?void 0:h[pv(e)];if(!s)return[];let o=Math.ceil(t/jn),c=(r.blocages||[]).filter(p=>p.date===e),u=[];for(let p=s.de;p+t<=s.a;p+=jn)if(!(p<i)&&!c.some(m=>p<m.a&&p+o*jn>m.de))for(let m=0;m<r.places;m++){let y=!0;for(let S=0;S<o&&y;S++)y=!n.has(`${e}_${p+S*jn}_${m}`);if(y){u.push(p);break}}return u}function mv(r,e){let t=null,n=null,i=!1,s=null,o=null,c=[],u=[],h="",p=null,m=(P,k)=>Pr(P,{includeMetadataChanges:!0},k,()=>{});function y({id:P,date:k,minute:F,dureeMin:te,anciens:Z=[]},ne){let W=Math.ceil(te/jn),Q=P?pe(r,"rendezvous",P):pe(Tt(r,"rendezvous"));return av(r,async we=>{for(let zn=0;zn<t.places;zn++){let lt=Array.from({length:W},(me,Mt)=>`${k}_${F+Mt*jn}_${zn}`),At=await Promise.all(lt.map(me=>we.get(pe(r,"creneaux",me))));if(!At.every(me=>!me.exists()||me.data().rdv===Q.id))continue;Z.filter(me=>!lt.includes(me)).forEach(me=>we.delete(pe(r,"creneaux",me))),At.filter(me=>!me.exists()).forEach(me=>we.set(me.ref,{date:k,rdv:Q.id}));let ye={...ne,date:k,minute:F,debut:fv(k,F),creneaux:lt};return P?we.update(Q,ye):we.set(Q,{...ye,creeLe:Cr()}),Q.id}throw Object.assign(new Error("pris"),{code:"pris"})})}function S(P,k){let F=yo(r);return F.update(pe(r,"rendezvous",P.id),k),P.creneaux.forEach(te=>F.delete(pe(r,"creneaux",te))),F.commit()}function N(P){let k=q("div",{className:"filtres"}),F=q("div",{className:"heures"});P.append(q("p",{className:"etiquette"},"Jour"),k,q("p",{className:"etiquette"},"Heure"),F);let te={dureeMin:0,ignorer:null},Z=null,ne=null,W=null,Q=null,we=null,zn=()=>{let ye=vf();return Z===ye.date?ye.minute+(xt?0:60):0};function lt(){we!==Z&&(Q==null||Q(),we=Z,W=null,Q=Z&&m(Yt(Tt(r,"creneaux"),mo("date","==",Z)),ye=>{ye.empty&&ye.metadata.fromCache&&W===null||(W=new Set(ye.docs.filter(me=>me.data().rdv!==te.ignorer).map(me=>me.id)),At())}))}function At(){var Mt;let ye=[];for(let Ke=0;Ke<60&&ye.length<30;Ke++){let tt=lv(mt(),Ke),$n=(Mt=t==null?void 0:t.jours)==null?void 0:Mt[pv(tt)];$n&&!(t.blocages||[]).some(Gn=>Gn.date===tt&&Gn.de<=$n.de&&Gn.a>=$n.a)&&ye.push(tt)}if(ye.includes(Z)||(Z=ye[0]||null,ne=null),k.replaceChildren(...ye.map(Ke=>{let tt=q("button",{type:"button",onclick:()=>{Z=Ke,ne=null,lt(),At()}},uv(Ke));return tt.setAttribute("aria-pressed",String(Ke===Z)),tt})),!Z||!te.dureeMin||W===null){F.replaceChildren(q("p",{className:"petit"},Z?te.dureeMin?"Chargement\u2026":"Choisissez d'abord une prestation.":"Aucun jour ouvert."));return}let me=Ub(t,Z,te.dureeMin,W,zn());me.includes(ne)||(ne=null),F.replaceChildren(...me.length?me.map(Ke=>{let tt=q("button",{type:"button",onclick:()=>{ne=Ke,At()}},ut(Ke));return tt.setAttribute("aria-pressed",String(Ke===ne)),tt}):[q("p",{className:"petit"},"Complet ce jour-l\xE0. Choisissez un autre jour.")])}return{regler(ye){ye.ignorer!==void 0&&ye.ignorer!==te.ignorer&&(we=null),te={...te,...ye},ye.date&&(Z=ye.date,ne=ye.minute??null),At(),lt(),At()},arreter(){Q==null||Q(),Q=null,we=null},get choix(){return Z&&ne!==null?{date:Z,minute:ne}:null}}}let V=N(w("r-choix")),O=N(w("n-choix")),H=N(w("d-choix")),z=(P,k)=>{P.replaceChildren(q("option",{value:""},"Choisir une prestation"),...(e.modeles||[]).map(F=>q("option",{value:F.id},`${F.nom} \u2014 ${Vi(F.prix)}`))),P.value=(e.modeles||[]).some(F=>F.id===k)?k:""},j=P=>(e.modeles||[]).find(k=>k.id===P),Y=P=>P?`${Vi(P.prix)} \xB7 environ ${vo(P.duree)}`:"";function re(){let P=t&&t.jours&&Object.keys(t.jours).length&&(e.modeles||[]).length;if(w("r-ferme").hidden=!!P,w("r-ferme").textContent=t===null||e.modeles===null?"Chargement\u2026":"La r\xE9servation en ligne n'est pas encore ouverte. Contactez le salon.",w("f-reserver").hidden=!P,w("r-connexion").hidden=!!(n!=null&&n.fiche),w("r-envoyer").hidden=!(n!=null&&n.fiche),!P)return;z(w("r-modele"),w("r-modele").value||p);let k=j(w("r-modele").value);w("r-resume").textContent=Y(k),V.regler({dureeMin:(k==null?void 0:k.duree)||0})}w("r-modele").onchange=re,w("f-reserver").onsubmit=P=>{P.preventDefault();let k=w("f-reserver"),F=j(w("r-modele").value),te=V.choix;if(n!=null&&n.fiche){if(!F||!te){k.querySelector(".erreur").textContent="Choisissez la prestation, le jour et l'heure.";return}Ue(k,async()=>{await y({...te,dureeMin:F.duree},{uid:n.uid,cliente:`${n.fiche.prenom} ${n.fiche.nom}`,telephone:n.fiche.telephone,modeleId:F.id,modele:F.nom,prix:F.prix,duree:F.duree,note:w("r-note").value.trim(),statut:"attente"}),k.reset(),w("envoyee").hidden=!1,location.hash="#agenda"})}};let X=P=>[q("span",{className:"statut "+P.statut},Fb[P.statut]),q("strong",{},`${Zt(P.date)} \xE0 ${ut(P.minute)}`)];function b(){w("m-connexion").hidden=!!n,w("m-vide").hidden=!n||s!==null&&s.length>0,w("m-vide").textContent=s===null?"Chargement\u2026":"Vous n'avez pas encore de rendez-vous.";let P=fe.now().toMillis(),k=W=>["attente","confirme"].includes(W.statut)&&W.debut.toMillis()>P,F=s||[],te=F.filter(k).sort((W,Q)=>W.debut.toMillis()-Q.debut.toMillis()),Z=F.filter(W=>!k(W)).sort((W,Q)=>Q.debut.toMillis()-W.debut.toMillis()),ne=W=>{let Q=q("article",{className:"carte rdv"},...X(W),q("p",{},W.modele),q("small",{},Y(W)));if(k(W)){e.infos.whatsapp&&Q.append(q("a",{className:"bouton contour",target:"_blank",rel:"noopener",href:qn(e.infos.whatsapp,`Bonjour, j'ai demand\xE9 un rendez-vous pour ${W.modele} le ${Zt(W.date)} \xE0 ${ut(W.minute)}. ${W.cliente}`)},"\xC9crire au salon"));let we=q("button",{type:"button",className:"lien danger"},"Annuler ce rendez-vous");we.onclick=()=>Li(we,()=>Ue(Q,()=>S(W,{statut:"annule",annulePar:"cliente"}))),Q.append(we,q("p",{className:"erreur"}))}else j(W.modeleId)&&Q.append(q("a",{className:"bouton contour",href:"#reserver/"+W.modeleId},"R\xE9server \xE0 nouveau"));return Q};w("m-avenir").replaceChildren(...te.map(ne)),w("m-historique").hidden=!Z.length,w("m-passes").replaceChildren(...Z.map(ne))}function f(P){let k=q("article",{className:"carte rdv"},...X(P),q("p",{},`${P.cliente} \u2014 ${P.modele}`),q("small",{},`${Y(P)}${P.telephone?" \xB7 "+Xt(P.telephone):""}`));P.note&&k.append(q("p",{className:"note"},P.note)),P.statut==="annule"&&P.annulePar==="cliente"&&k.append(q("p",{className:"petit"},"Annul\xE9 par la cliente"));let F=(Z,ne,W)=>{let Q=q("button",{type:"button",className:ne},Z);Q.onclick=()=>W(Q),k.append(Q)},te=pe(r,"rendezvous",P.id);if(P.statut==="attente"&&F("Confirmer","bouton",()=>Ue(k,()=>go(te,{statut:"confirme"}))),P.statut==="confirme"&&P.date<=mt()&&F("Marquer termin\xE9","bouton",()=>Ue(k,()=>go(te,{statut:"termine"}))),P.telephone&&P.statut!=="termine"){let Z={attente:`Bonjour ${P.cliente}, nous avons bien re\xE7u votre demande pour ${P.modele} le ${Zt(P.date)} \xE0 ${ut(P.minute)}.`,confirme:`Bonjour ${P.cliente}, votre rendez-vous est confirm\xE9 : ${P.modele}, le ${Zt(P.date)} \xE0 ${ut(P.minute)}. \xC0 bient\xF4t ! Chafa's Golden Hand`,annule:`Bonjour ${P.cliente}, votre rendez-vous du ${Zt(P.date)} \xE0 ${ut(P.minute)} est annul\xE9. \xC9crivez-nous pour choisir une autre date. Chafa's Golden Hand`}[P.statut];k.append(q("a",{className:"bouton contour",target:"_blank",rel:"noopener",href:qn(P.telephone,Z)},"Pr\xE9venir sur WhatsApp"))}return["attente","confirme"].includes(P.statut)&&(k.append(q("a",{className:"lien",href:"#deplacer/"+P.id},"D\xE9placer")),F(P.statut==="attente"?"Refuser":"Annuler","lien danger",Z=>Li(Z,()=>Ue(k,()=>S(P,{statut:"annule",annulePar:"salon"}))))),k.append(q("p",{className:"erreur"})),k}function _(){let P=o||[],k=P.filter(Q=>Q.statut==="attente"),F=P.filter(Q=>Q.statut==="confirme"),te=P.filter(Q=>Q.date===mt()&&["confirme","termine"].includes(Q.statut));w("n-jour").textContent=o?te.length:"\u2026",w("n-attente").textContent=o?k.length:"\u2026",w("n-confirmes").textContent=o?F.length:"\u2026",xt&&(document.title=(k.length?`(${k.length}) `:"")+"Espace salon"),w("s-vide").hidden=o!==null&&P.some(Q=>Q.statut!=="annule"),w("s-vide").textContent=o===null?"Chargement\u2026":"Aucun rendez-vous pr\xE9vu.",w("s-attente").replaceChildren(...k.length?[q("h2",{},"\xC0 confirmer"),...k.map(f)]:[]);let Z=[],ne="";for(let Q of P.filter(we=>["confirme","termine"].includes(we.statut)))Q.date!==ne&&(ne=Q.date,Z.push(q("h2",{},Q.date===mt()?"Aujourd'hui":Zt(Q.date)))),Z.push(f(Q));w("s-agenda").replaceChildren(...Z);let W=[...P.filter(Q=>Q.statut==="annule"),...c];w("s-historique").hidden=!W.length,w("s-passes").replaceChildren(...W.map(f))}function I(){let P=!!(t!=null&&t.jours&&Object.keys(t.jours).length);if(w("n-ferme").hidden=P,w("f-nouveau").hidden=!P,!P)return;z(w("n-modele"),w("n-modele").value);let k=j(w("n-modele").value);w("n-resume").textContent=Y(k),O.regler({dureeMin:(k==null?void 0:k.duree)||0})}w("n-modele").onchange=I,w("f-nouveau").onsubmit=P=>{P.preventDefault();let k=w("f-nouveau"),F=k.querySelector(".erreur"),te=j(w("n-modele").value),Z=O.choix,ne=w("n-nom").value.trim(),W=w("n-tel").value.trim();if(!ne){F.textContent="Indiquez le nom de la cliente.";return}if(W&&!Ot(W)){F.textContent="V\xE9rifiez le num\xE9ro : 8 chiffres, ou l'indicatif avec +.";return}if(!te||!Z){F.textContent="Choisissez la prestation, le jour et l'heure.";return}Ue(k,async()=>{await y({...Z,dureeMin:te.duree},{uid:"",cliente:ne,telephone:W?Ot(W):"",modeleId:te.id,modele:te.nom,prix:te.prix,duree:te.duree,note:"",statut:"confirme"}),k.reset(),location.hash="#planning"})};function E(P){let k=(o||[]).concat(c).find(F=>F.id===p);if(w("f-deplacer").hidden=!k,!k){w("d-quoi").textContent=o===null?"Chargement\u2026":"Ce rendez-vous n'existe plus.";return}w("d-quoi").textContent=`${k.cliente} \u2014 ${k.modele}. Actuellement ${Zt(k.date)} \xE0 ${ut(k.minute)}.`,H.regler({dureeMin:k.duree,ignorer:k.id,...P?{date:k.date}:{}})}w("f-deplacer").onsubmit=P=>{P.preventDefault();let k=w("f-deplacer"),F=(o||[]).concat(c).find(Z=>Z.id===p),te=H.choix;if(!F||!te){k.querySelector(".erreur").textContent="Choisissez la nouvelle heure.";return}Ue(k,async()=>{await y({id:F.id,...te,dureeMin:F.duree,anciens:F.creneaux},{statut:"confirme"}),location.hash="#planning"})},w("h-jours").replaceChildren(...[1,2,3,4,5,6,0].map(P=>q("div",{className:"jour"},q("label",{className:"case"},q("input",{type:"checkbox",id:"h-"+P}),Hc[P]),q("input",{type:"time",id:`h-${P}-de`,step:1800,ariaLabel:Hc[P]+", ouverture"}),q("input",{type:"time",id:`h-${P}-a`,step:1800,ariaLabel:Hc[P]+", fermeture"}))));function T(){var P;for(let k=0;k<7;k++){let F=(P=t==null?void 0:t.jours)==null?void 0:P[k];w("h-"+k).checked=!!F,w(`h-${k}-de`).value=ut(F?F.de:540),w(`h-${k}-a`).value=ut(F?F.a:1140)}w("h-places").value=(t==null?void 0:t.places)||1,w("horaires-ok").hidden=!0}function v(){let P=((t==null?void 0:t.blocages)||[]).filter(k=>k.date>=mt()).sort((k,F)=>k.date.localeCompare(F.date)||k.de-F.de);w("b-liste").replaceChildren(...P.map(k=>{let F=q("article",{className:"carte"},q("strong",{},Zt(k.date)),q("p",{},k.de===0&&k.a===1440?"Toute la journ\xE9e":`De ${ut(k.de)} \xE0 ${ut(k.a)}`)),te=q("button",{type:"button",className:"lien danger"},"D\xE9bloquer");return te.onclick=()=>Ue(F,()=>Un(pe(r,"salon","agenda"),{blocages:t.blocages.filter(Z=>Z!==k)},{merge:!0})),F.append(te,q("p",{className:"erreur"})),F}))}w("f-horaires").oninput=()=>{w("horaires-ok").hidden=!0},w("f-horaires").onsubmit=P=>{P.preventDefault();let k=w("f-horaires"),F=k.querySelector(".erreur"),te={};for(let ne=0;ne<7;ne++){if(!w("h-"+ne).checked)continue;let W=w(`h-${ne}-de`).value,Q=w(`h-${ne}-a`).value;if(!W||!Q||Vt(W)%jn||Vt(Q)%jn||Vt(Q)<=Vt(W)){F.textContent=`${Hc[ne]} : choisissez des heures rondes ou des demi-heures, avec la fermeture apr\xE8s l'ouverture.`;return}te[ne]={de:Vt(W),a:Vt(Q)}}let Z=Number(w("h-places").value);if(!Number.isInteger(Z)||Z<1||Z>10){F.textContent="Indiquez entre 1 et 10 clientes en m\xEAme temps.";return}Ue(k,async()=>{await Un(pe(r,"salon","agenda"),{jours:te,places:Z,blocages:(t==null?void 0:t.blocages)||[]}),w("horaires-ok").hidden=!1})},w("f-bloquer").onsubmit=P=>{P.preventDefault();let k=w("f-bloquer"),F=k.querySelector(".erreur"),te=w("b-date").value,Z=w("b-de").value,ne=w("b-a").value;if(!te||te<mt()){F.textContent="Choisissez une date \xE0 venir.";return}if(!Z!=!ne||Z&&Vt(ne)<=Vt(Z)){F.textContent="Indiquez le d\xE9but et la fin, ou laissez les deux vides.";return}Ue(k,async()=>{let W={date:te,de:Z?Vt(Z):0,a:ne?Vt(ne):1440};await Un(pe(r,"salon","agenda"),{blocages:[...((t==null?void 0:t.blocages)||[]).filter(Q=>Q.date>=mt()),W]},{merge:!0}),k.reset()})};let Ae=P=>({id:P.id,...P.data({serverTimestamps:"estimate"})}),Xe=!1;m(pe(r,"salon","agenda"),P=>{!P.exists()&&P.metadata.fromCache||(t=P.data()||{},h==="horaires"&&!Xe&&T(),Xe=!0,v(),h==="reserver"&&re(),h==="nouveau"&&I(),h==="deplacer"&&E())});function Lt(){if(u.forEach(P=>P()),u=[],s=null,o=null,c=[],i){let P=fv(mt(),0),k=Tt(r,"rendezvous");u.push(m(Yt(k,mo("debut",">=",P),Rr("debut")),F=>{F.empty&&F.metadata.fromCache||(o=F.docs.map(Ae),_(),h==="deplacer"&&!w("f-deplacer").dataset.occupe&&E())})),u.push(m(Yt(k,mo("debut","<",P),Rr("debut","desc"),Zy(100)),F=>{c=F.docs.map(Ae),_()}))}else n&&!xt&&u.push(m(Yt(Tt(r,"rendezvous"),mo("uid","==",n.uid)),P=>{P.empty&&P.metadata.fromCache||(s=P.docs.map(Ae),b())}));b(),_()}return Lt(),{ouvrir(P,k){h=P,p=k||null,V.arreter(),O.arreter(),H.arreter(),P!=="agenda"&&(w("envoyee").hidden=!0),P==="reserver"&&(w("r-modele").value=p||"",re()),P==="nouveau"&&I(),P==="deplacer"&&E(!0),P==="horaires"&&(T(),v())},changerCompte(P,k){let F=(n==null?void 0:n.uid)!==P;n=P?{uid:P,fiche:k||null}:null,F&&Lt(),h==="reserver"&&re()},changerAcces(P){i!==P&&(i=P,Lt())},salonChange(){b(),h==="reserver"&&re(),h==="nouveau"&&I()}}}var _v="chafas-golden-hand.firebaseapp.com",yv=Xp({apiKey:"AIzaSyDrQWC1540YchFBAwod-Vx_gZwe3v9KGY8",authDomain:_v,projectId:"chafas-golden-hand",messagingSenderId:"812206771176",appId:"1:812206771176:web:3962efee6665dd7906325d"}),Dr=pl(yv,{persistence:[wl,Il]}),Mi=Hy(yv,{localCache:sv({tabManager:ov()})});location.hostname==="localhost"&&(ml(Dr,"http://localhost:9099",{disableWarnings:!0}),Ky(Mi,"localhost",8080));var qb="Connexion Internet trop faible. R\xE9essayez.",Bn=null,wf=dv(Mi,()=>Bn==null?void 0:Bn.salonChange());Bn=mv(Mi,wf);var gv=xt?{gestion:"gestion",planning:"planning",nouveau:"planning",deplacer:"planning",modeles:"modeles",modele:"modeles",edition:"modeles",clientes:"clientes",annonce:"gestion",infos:"gestion",horaires:"gestion",profil:"profil"}:{accueil:"accueil",modeles:"modeles",modele:"modeles",reserver:"agenda",agenda:"agenda",contact:"contact",profil:"profil"},jb=xt?"gestion":"accueil",Xc=null,vv=null,Qc="",Zc="";function eu(){let[r,e]=location.hash.slice(1).split("/"),t=r in gv?r:jb,i=xt&&t!=="profil"&&!Xc?vv===!1?"profil":"reserve":t;w("reserve-texte").textContent=Xc===null?"Chargement\u2026":"Ce compte n'a pas encore l'acc\xE8s au salon. Demandez \xE0 la personne qui g\xE8re l'application.",document.querySelectorAll("main > section").forEach(o=>{o.hidden=o.id!==i}),document.querySelectorAll("nav a").forEach(o=>{o.hash==="#"+gv[i==="profil"?"profil":t]?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current")});let s=i+"/"+(e||"");s!==Qc&&(i==="profil"&&Qc.startsWith("reserver")?Zc="#"+Qc:i!=="profil"&&(Zc=""),Qc=s,wf.ouvrir(i,e),Bn.ouvrir(i,e),scrollTo(0,0))}function If(r){Xc!==r&&(Xc=r,wf.changerAcces(xt&&!!r),Bn.changerAcces(xt&&!!r),w("proprietaire").hidden=!r,eu())}addEventListener("hashchange",eu);eu();var wo=!1,Ye=null,Yc=!1,Jc=[];function Eo(r){for(let e of["attente","acces","nommer","connectee"])w(e).hidden=e!==r}function bt(r){w("erreur").textContent=r||"",w("erreur").hidden=!r}function Ef(r){wo=r,w("titre-acces").textContent=w("envoyer").textContent=r?"Cr\xE9er mon compte":"Se connecter",w("noms").hidden=w("aide-mdp").hidden=!r,w("oublie").hidden=r,w("changer").textContent=r?"J'ai d\xE9j\xE0 un compte":"Nouvelle cliente ? Cr\xE9er un compte",w("mdp").autocomplete=r?"new-password":"current-password",w("mdp").value="",bt()}function Iv(r){switch(r.code){case"auth/email-already-in-use":return"Ce num\xE9ro a d\xE9j\xE0 un compte. Connectez-vous.";case"auth/invalid-credential":case"auth/user-not-found":case"auth/wrong-password":return"Num\xE9ro ou mot de passe incorrect.";case"auth/weak-password":return"Choisissez un mot de passe plus long.";case"auth/too-many-requests":return"Trop d'essais. Attendez quelques minutes.";case"auth/network-request-failed":case"unavailable":case"delai":return qb;default:return"Une erreur est survenue. R\xE9essayez dans un instant."}}async function wv(r){if(Yc)return;Yc=!0,bt();let e=document.querySelectorAll("#profil button");e.forEach(n=>{n.disabled=!0});let t;try{await Promise.race([r(),new Promise((n,i)=>{t=setTimeout(()=>i({code:"delai"}),3e4)})])}catch(n){bt(Iv(n))}finally{clearTimeout(t),Yc=!1,e.forEach(n=>{n.disabled=!1}),Dr.currentUser&&Ye===!1&&Tf()}}async function Ev(r,e){let t=Dr.currentUser,n={prenom:r.trim().slice(0,60),nom:e.trim().slice(0,60)},i=pe(Mi,"clientes",t.uid);Ye?await go(i,n):await Un(i,{...n,telephone:t.email.split("@")[0],inscriteLe:Cr()})}function Tf(){if(!Ye){Eo(Yc?"attente":"nommer"),w("titre-nommer").textContent="Terminez votre inscription",w("annuler").hidden=!0;return}w("bonjour").textContent="Bonjour "+Ye.prenom,w("v-nom").textContent=Ye.prenom+" "+Ye.nom,w("v-tel").textContent=Xt(Ye.telephone),w("v-date").textContent=Ye.inscriteLe?Ye.inscriteLe.toDate().toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"",Eo("connectee")}yl(Dr,r=>{if(Jc.forEach(n=>n()),Jc=[],Ye=null,vv=!!r,Bn.changerCompte(r==null?void 0:r.uid,null),If(r?null:!1),eu(),!r){Eo("acces");return}w("mdp").value="",Eo("attente");let e={includeMetadataChanges:!0},t="";Jc.push(Pr(pe(Mi,"clientes",r.uid),e,n=>{if(!n.exists()&&n.metadata.fromCache)return;let i=JSON.stringify(n.data({serverTimestamps:"estimate"})||null);i!==t&&(t=i,Ye=n.exists()?n.data({serverTimestamps:"estimate"}):!1,Bn.changerCompte(r.uid,Ye),Tf(),Ye&&Zc&&(location.hash=Zc))},n=>bt(Iv(n)))),Jc.push(Pr(pe(Mi,"admins",r.uid),e,n=>{(n.exists()||!n.metadata.fromCache)&&If(n.exists())},()=>If(!1)))});w("changer").onclick=()=>Ef(!wo);w("voir-mdp").onclick=()=>{let r=w("mdp").type==="password";w("mdp").type=r?"text":"password",w("voir-mdp").textContent=r?"Cacher":"Voir"};w("acces").onsubmit=r=>{r.preventDefault();let e=Ot(w("numero").value),t=w("mdp").value;if(wo&&(!w("prenom").value.trim()||!w("nom").value.trim()))return bt("Indiquez votre pr\xE9nom et votre nom.");if(!e)return bt("V\xE9rifiez le num\xE9ro : 8 chiffres, ou l'indicatif du pays avec +.");if(wo&&t.length<6)return bt("Le mot de passe doit avoir au moins 6 caract\xE8res.");if(!t)return bt("Indiquez votre mot de passe.");let n=e+"@"+_v;wv(async()=>{wo?(await gl(Dr,n,t),await Ev(w("prenom").value,w("nom").value)):await _l(Dr,n,t)})};w("modifier").onclick=()=>{bt(),w("titre-nommer").textContent="Modifier mon nom",w("prenom2").value=Ye.prenom,w("nom2").value=Ye.nom,w("annuler").hidden=!1,Eo("nommer")};w("annuler").onclick=()=>{bt(),Tf()};w("nommer").onsubmit=r=>{if(r.preventDefault(),!w("prenom2").value.trim()||!w("nom2").value.trim())return bt("Indiquez votre pr\xE9nom et votre nom.");wv(()=>Ev(w("prenom2").value,w("nom2").value))};document.querySelectorAll(".quitter").forEach(r=>{r.onclick=()=>{Ef(!1),vl(Dr)}});Ef(!1);})();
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
