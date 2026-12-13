/* DPRO SALES V68 R4: online-only install assistance; no data persistence. */
(function(){
'use strict';
let promptEvent=null,installed=false;
const mode=window.matchMedia('(display-mode: standalone)');
const standalone=()=>mode.matches||navigator.standalone===true||installed;
const ios=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function render(){
 const active=standalone();
 document.querySelectorAll('[data-sales-pwa-panel]').forEach(panel=>{panel.hidden=active;const b=panel.querySelector('button');if(b)b.textContent=promptEvent?'DPRO SALESをインストール':'アプリとして使う・追加方法';});
 const offline=document.getElementById('salesPwaOffline');if(offline)offline.hidden=navigator.onLine!==false;
}
function guide(panel){const p=panel.querySelector('[data-sales-pwa-guide]');if(!p)return;p.hidden=false;p.textContent=ios()?'Safariの共有メニュー → ホーム画面に追加 →「Webアプリとして開く」があればオン → 追加。既存のショートカットがある場合は、新しいアイコンを確認してから古いものを整理してください。':'ChromeまたはEdgeのメニュー → アプリをインストール（またはホーム画面に追加）。表示がない場合は対応ブラウザで開いてください。';panel.querySelector('button').setAttribute('aria-expanded','true');}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;render();});
window.addEventListener('appinstalled',()=>{installed=true;promptEvent=null;render();});
window.addEventListener('online',render);window.addEventListener('offline',render);
if(mode.addEventListener)mode.addEventListener('change',render);else if(mode.addListener)mode.addListener(render);
function init(){document.querySelectorAll('[data-sales-pwa-panel]').forEach(panel=>{const b=panel.querySelector('button');b.addEventListener('click',async()=>{if(!promptEvent){guide(panel);return;}const e=promptEvent;promptEvent=null;b.disabled=true;try{await e.prompt();const choice=await e.userChoice;if(choice?.outcome!=='accepted')guide(panel);}catch{guide(panel);}finally{b.disabled=false;render();}});});render();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
