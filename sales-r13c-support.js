/* R13C support entry. No API, storage, auth, data changes or arbitrary redirects. */
(()=>{'use strict';
 const file=location.pathname.split('/').pop();
 const prod={ 'owner.html':'owner','owner-ipad.html':'ipad','staff.html':'staff','team.html':'team' };
 const demo=file==='demo-guide.html'&&document.body.dataset.salesIsolatedDemo==='1';
 if(!demo&&!prod[file])return;
 const mount=demo?document.querySelector('#demo-support-mount'):file==='staff.html'?document.querySelector('.bottom-nav'):file==='team.html'?document.querySelector('#app .link-actions'):document.querySelector('.sidebar-bottom');
 if(!mount||document.getElementById('sales-r13c-entry'))return;
 const role=()=>demo&&['owner','ipad','staff','team'].includes(document.body.dataset.role)?document.body.dataset.role:prod[file]||'staff';
 const entry=document.createElement('button');entry.id='sales-r13c-entry';entry.type='button';entry.setAttribute('aria-haspopup','dialog');entry.setAttribute('aria-label','操作サポート');
 if(file==='staff.html'){const icon=document.createElement('span');icon.textContent='?';icon.setAttribute('aria-hidden','true');entry.append(icon,document.createTextNode('操作サポート'));}else entry.textContent='操作サポート';mount.append(entry);
 const dialog=document.createElement('dialog');dialog.id='sales-r13c-dialog';dialog.setAttribute('aria-labelledby','sales-r13c-title');
 dialog.innerHTML='<div class="r13-head"><h2 id="sales-r13c-title">操作サポート</h2><button type="button" class="r13-close" aria-label="閉じる">閉じる</button></div><p>目的に合わせてお選びください。</p><div class="r13-grid"></div><p class="r13-note">体験型チュートリアルは架空データの操作学習DEMO（模擬・閲覧専用）です。本番登録・外部検索・LINE送信は行いません。</p>';
 document.body.append(dialog);let focusBefore=null;
 const cards=[['r13-blue','役割別操作ガイド','調べる｜必要な業務の手順を確認','sales-operation-guide.html'],['r13-green','体験型チュートリアル','覚える｜実際の画面で操作を学ぶ','demo-guide.html'],['r13-yellow','印刷用操作マニュアル','印刷する｜かんたん操作・詳細操作','sales-support-print.html']];
 function open(){if(dialog.open)return;focusBefore=document.activeElement;const grid=dialog.querySelector('.r13-grid');grid.replaceChildren();cards.forEach(([cls,title,subtitle,page],i)=>{const local=demo&&i===1;const el=document.createElement(local?'button':'a');el.className='r13-card '+cls;el.dataset.supportCard=String(i);if(local){el.type='button';el.addEventListener('click',()=>{dialog.close();document.dispatchEvent(new Event('sales-r13c-tutorial-start'));});}else{el.href='./'+page+'?role='+role()+(i===1?'&tutorial=1':'');el.target='_blank';el.rel='noopener noreferrer';}const a=document.createElement('strong'),b=document.createElement('small'),c=document.createElement('em');a.textContent=title;b.textContent=subtitle;c.textContent=local?'この画面で開始':'別タブで開く ↗';el.append(a,b,c);grid.append(el);});dialog.showModal();dialog.querySelector('.r13-close').focus();}
 entry.addEventListener('click',open);dialog.querySelector('.r13-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});});
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
})();
