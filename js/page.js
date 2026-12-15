// Decorations reference the embedded photographs, so no network is needed.
const photos={chip:document.querySelector('.yh-home-photo img')};
[photos.racks,photos.cooling,photos.processor]=document.querySelectorAll('#page-photos img');
for(const [page,right,left] of [['case','racks','cooling'],['algorithm','cooling','racks'],['dispatch','processor','chip']]){
 const style=document.querySelector('[data-page="'+page+'"]').style;
 style.setProperty('--right-photo','url("'+photos[right].src+'")');
 style.setProperty('--left-photo','url("'+photos[left].src+'")');
}
const hardwarePhotos = { board: photos.processor, cables: photos.cooling, racks: photos.racks };
for (const chapter of document.querySelectorAll("[data-hardware]")) {
    const photo = hardwarePhotos[chapter.dataset.hardware];
    chapter.style.setProperty("--chapter-hardware", `url("${photo.src}")`);
}
document.querySelector("#qw .qw-explain").style.setProperty("--qw-explain-photo", `url("${photos.racks.src}")`);
const el=id=>document.getElementById(id), set=(id,v)=>el(id).textContent=v;
const buttons=(id,fn)=>[...el(id).children].forEach((b,i)=>b.onclick=()=>fn(i));
function active(id,index){[...el(id).children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))}
const groups=window.zhidaPreviewData.calibration.groups, caseRows=[groups.healthy_shared,groups.overload_shared,groups.overload_separate];
let caseTimer,scene=1;
function stopCase(){clearInterval(caseTimer);caseTimer=null;set('case-play','▶ 连续演示')}
function drawCase(i){
 scene=i;active('case-controls',i);
 const row=caseRows[i], routes=row.measurement.routes, free=i===2;
 document.querySelector('.zcase').dataset.sceneIndex=i;
 const names=['库存及时回复','订单等待库存回复超时','支付延迟下降，订单仍有超时'];
 const desc=['订单等库存确认后才能完成。支付独立处理请求，但和库存共用 CPU 0。','库存处理一次请求所需的 CPU 时间增加，订单一直等不到确认。支付也在和库存争用 CPU 0。','库存负载不变，只把支付移到 CPU 3。支付等待时间缩短，订单仍然依赖库存回复。'];
 set('case-num',['正常基线','故障注入','隔离资源'][i]);set('case-title',names[i]);set('case-desc',desc[i]);
 set('order-tag',i?'等待超时':'下单成功');set('stock-tag',i?'过载':'正常');set('reply',i?'回复超时':'返回库存');set('pay-tag',free?'已移至 CPU 3':'绑定 CPU 0');set('share-tag',free?'已解除共用':'共用 CPU 0');set('cpu-tag',free?'仅库存':'库存 + 支付');
 const prev=caseRows[Math.max(i-1,0)],before=prev.measurement.routes;
 const stats=[
  ['库存 CPU 时间／次',prev.inventory_work_ms,row.inventory_work_ms,'ms'],
  ['订单超时',before.order.failed,routes.order.failed,'/ '+routes.order.requests],
  ['支付 P99',before.payment.p99_success_ms.toFixed(0),routes.payment.p99_success_ms.toFixed(0),'ms']
 ];
 el('case-stats').innerHTML=stats.map(([label,a,b,unit],j)=>{
  const compare=(i===1&&j<2)||(free&&j!==0);
  const accent=j===1&&i?'var(--red)':j===2&&free?'var(--mint)':'';
  return '<div><span>'+label+'</span><b style="color:'+accent+'">'+(compare?'<em>'+a+' → </em>':'')+b+' <small>'+unit+'</small></b></div>';
 }).join('');
}
buttons('case-controls',i=>{stopCase();drawCase(i)});
el('case-play').onclick=()=>{if(caseTimer)return stopCase();drawCase(0);set('case-play','Ⅱ 暂停演示');caseTimer=setInterval(()=>{drawCase(scene+1);if(scene===2)stopCase()},4200)};
drawCase(1);
const roles=['算力申请','放置评估','状态查询','规格查询'],events=ecs.events,metrics=ecs.metrics,end=ecs.end;
const steps=[0,ecs.fault[0],events[3].command_returned_at,events[5].command_returned_at,events[9].command_returned_at,end];
const marks=['基础配额','故障注入','应急分配','反馈调配','资源归还','业务结果'];
let t=steps[3],playing=false,raf=0,last=0,quotaFrame='';
const findLast=(a,fn)=>{for(let i=a.length-1;i>=0;i--)if(fn(a[i]))return a[i]};
el('zmarks').innerHTML=marks.map((m,i)=>'<button>'+m+'<small>'+steps[i].toFixed(2)+' s</small></button>').join('');
el('zbars').innerHTML=roles.map((role,i)=>`<div class="zbar"><label>${role}<small>CPU ${ecs.bindings[i]}</small></label><div><i></i></div><strong></strong><span></span></div>`).join('');
el('zcores').innerHTML=roles.map((_,i)=>'<div>CPU '+i+'<strong></strong><svg viewBox="0 0 144 33" aria-hidden="true" preserveAspectRatio="none"></svg></div>').join('');
// Draw only samples already observed. All cores share the same 0–100% scale.
let lastSample;
function drawSamples(host){
 if(host===lastSample && el('zcores').firstChild.querySelector('strong').textContent)return;
 lastSample=host;
 const samples=host?ecs.host.slice(0,ecs.host.indexOf(host)+1):[];
 [...el('zcores').children].forEach((box,i)=>{
  const n=host?.per_cpu_pct[i];
  box.querySelector('strong').textContent=n==null?'—':n.toFixed(1)+'%';
  const line=samples.map(r=>[3+138*r.t/end,30-.27*r.per_cpu_pct[i]].map(v=>v.toFixed(2)));
  const svg=box.querySelector('svg');
  if(!line.length){svg.innerHTML='';return}
  const [x,y]=line.at(-1),path='M'+line.join(' L');
  svg.innerHTML='<path d="'+path+' V32 H'+line[0][0]+' Z" stroke="none" fill="currentColor" opacity=".17"/><path d="'+path+'"/><circle cx="'+x+'" cy="'+y+'" r="2.5" fill="currentColor"/>';
 });
}
function quotas(count){
 const values=ecs.initial.slice();
 for(const e of events.slice(0,count))values[ecs.roles.indexOf(e.service)]=e.nano_readback/1e9;
 return values;
}
const allocation=quotas(4),feedback=quotas(6);
el('zscrub').max=end;
function renderDispatchTime(seconds){
 t=Math.min(end,Math.max(seconds,0));el('zscrub').value=t;
 set('zclock','T+'+t.toFixed(2)+' s');
 let idx=steps.filter(st=>st<=t).length-1;
 const received=events.filter(e=>e.command_returned_at<=t);
 const frame=idx+'-'+received.length;
 if(frame!==quotaFrame){
  quotaFrame=frame;
  renderQuotas(idx,received);
 }
 const host=findLast(ecs.host,x=>x.t<=t),co=findLast(ecs.cohorts,x=>x.planned_s<=t),sec=findLast(ecs.times,x=>x[0]<=t);
 set('zsample',host?'采样于 '+host.t.toFixed(2)+' s':'等待首个采样');
 drawSamples(host);
 const html=[['整体完成率',co?.overall_pct==null?'—':co.overall_pct.toFixed(1)+'%'],['关键完成率',co?.critical_pct==null?'—':co.critical_pct.toFixed(1)+'%'],['累计失败',co?.failed??'—'],['累计核秒',sec?sec[1].toFixed(2):'—']].map(([k,val])=>'<div>'+k+'<strong>'+val+'</strong></div>').join('');
 if(el('zkpi').innerHTML!==html)el('zkpi').innerHTML=html;
}
function renderQuotas(idx,received){
 active('zmarks',idx);
 const caps=quotas(received.length);
 const changing=[1,2,3,5,7,8,9].includes(received.length);
 const total=caps.reduce((a,b)=>a+b,0);set('ztotal',total.toFixed(2));
 [...el('zbars').children].forEach((bar,i)=>{
  bar.querySelector('i').style.width=100*caps[i]+'%';bar.querySelector('strong').textContent=caps[i].toFixed(2);
  const old=idx===3?allocation:idx===4?feedback:ecs.initial;
  const delta=changing?0:caps[i]-old[i];
  bar.querySelector('span').textContent=delta?(delta>0?'+':'−')+Math.abs(delta).toFixed(2):'';
  bar.querySelector('span').style.color=delta>0?'var(--blue)':'var(--gold)';
  bar.style.setProperty('--previous',old[i]*100+'%');
  bar.classList.toggle('changed',!!delta);
 });
 const done=received.at(-1);
 const titles=['申请需要放置评估','放置评估变慢','放置评估配额增至 0.91 核','零额外算力下，向瓶颈容器（放置评估）精准追加 0.07 核','四个服务恢复基础配额','907 个请求，582 个按时成功'];
 const reasons=['每次申请都要等待放置评估，确定由哪台机器承接。四个服务合计使用 1.48 核配额。','放置评估的单次 CPU 工作量从 14 增至 115 毫秒。评估出现积压，算力申请也得等。','启用应急预算，把配额上限从 1.48 核提高到 1.63 核，优先保障申请所依赖的放置评估。','根据队列和请求期限，优先保障放置评估。','应急窗口结束，四个容器的配额已逐一回读，合计回到 1.48 核。','关键请求完成率为 70.36%。按到达批次估算，故障后恢复用时 11.5 秒。'];
 set('zstep',idx===3?'阶段 4 · 闭环反馈微调':'第 '+(idx+1)+' 步　·　'+marks[idx]);
 set('ztitle',changing?'正在逐个调整配额':titles[idx]);set('zreason',changing?'先下调，再上调。每次变更后向容器引擎读取实际配额。':reasons[idx]);
 const transfer=!changing&&idx===3;
 el('zreason').classList.toggle('transfer',transfer);
 if(transfer)el('zreason').innerHTML=[2,1].map(j=>'<span>'+roles[j]+'<b>'+allocation[j].toFixed(2)+' → '+feedback[j].toFixed(2)+'</b></span>').join('<i aria-hidden="true">⟶</i>');
 set('zreceipt',changing?roles[ecs.roles.indexOf(done.service)]+' 已回读 '+(done.nano_readback/1e9).toFixed(2)+' 核':['应急上限 1.63 核','故障施压窗口 6.0–16.5 秒','临时增加 0.15 核','依据队列与请求期限调配，总配额保持 1.63 核','最大回读延迟 68.55 毫秒','单轮功能验证 · 未比较策略优劣'][idx]);
}
function pause(){playing=false;cancelAnimationFrame(raf);set('zplay',t>=end?'▶ 重播':'▶ 播放')}
function tickDispatchReplay(now){if(!playing)return;renderDispatchTime(t+(now-last)/1000*Number(el('zspeed').value));last=now;if(t>=end)pause();else raf=requestAnimationFrame(tickDispatchReplay)}
function play(){if(t>=end||el('zplay').dataset.overview==='yes')renderDispatchTime(0);el('zplay').dataset.overview='no';playing=true;last=performance.now();set('zplay','Ⅱ 暂停');raf=requestAnimationFrame(tickDispatchReplay)}
const seek=n=>{el('zplay').dataset.overview='no';renderDispatchTime(n);pause()};
el('zplay').onclick=()=>playing?pause():play();el('zreset').onclick=()=>seek(0);el('zscrub').oninput=e=>seek(+e.target.value);
buttons('zmarks',i=>seek(steps[i]));
set('zsummary',metrics.n+' 个请求，按时成功 '+metrics.ok+' 个，失败 '+metrics.failed+' 个。服务消耗 '+metrics.service_core_s.toFixed(2)+' 核秒，最大回读延迟 '+metrics.max_return_late_ms.toFixed(2)+' 毫秒。');
el('zlog').innerHTML=events.map((e,i)=>'<tr>'+[i<4?'应急分配':i<6?'反馈调配':'资源归还',roles[ecs.roles.indexOf(e.service)],e.planned_effective_at.toFixed(2)+' s',e.command_returned_at.toFixed(3)+' s',(e.nano_readback/1e9).toFixed(2)+' 核'].map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('');
el('zdetail').onclick=()=>{pause();el('zdialog').showModal()};el('zclose').onclick=()=>el('zdialog').close();
function route(){pause();stopCase();el('zdialog').close();if(location.hash==='#/dispatch'){seek(steps[3]);el('zplay').dataset.overview='yes';set('zplay','▶ 完整回放')}}
window.addEventListener('hashchange',route);document.addEventListener('visibilitychange',()=>{if(document.hidden){if(playing)pause();stopCase()}});renderDispatchTime(t);route();
let filter=0,moved=false;
const compact=matchMedia('(max-width:800px)');
compact.addEventListener('change',net);
function net(switching=false){
 active('net-controls',filter);
 paintBoard(el('znet'),compact.matches,filter,moved,switching===true);
 set('move-pay',moved?'恢复共用 CPU 0':'把支付移至 CPU 3');el('move-pay').disabled=filter===1;
 const prev=caseRows[1].measurement.routes,cur=caseRows[moved?2:1].measurement.routes;
 set('net-title',moved?'支付已移至 CPU 3':'支付与库存争用 CPU');
 set('orders-readout',(moved?prev.order.failed+' → ':'')+cur.order.failed+' / '+cur.order.requests);
 set('payment-readout',(moved?prev.payment.p99_success_ms.toFixed(0)+' → ':'')+cur.payment.p99_success_ms.toFixed(0)+' ms');
 set('dep',moved?'订单仍要查库存，支付换核无法解除这条依赖。':'订单等待库存确认，库存过载让订单请求超时。');
 set('compete',moved?'支付移至 CPU 3，不再和库存争用 CPU 0。':'支付不调用库存，但两者都在 CPU 0 上运行。');
 document.querySelector('.znetnotes').dataset.filter=filter;
}
buttons('net-controls',i=>{filter=i;net()});el('move-pay').onclick=()=>{moved=!moved;net(true)};net();
