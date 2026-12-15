// One clock drives the step, progress bar and individual reveals, including pause.
{
 const panel=el('qw'), play=el('qw-play'), visual=el('qw-visual');
 const {queue,sample,cost,rates}=ecs.walk;
 const {options,selected}=ecs.review;
 const ordered=options.slice().sort((a,b)=>a.caps[1]-b.caps[1]);
 const current=options[0], target=options.find(c=>c.caps.every((v,i)=>v===selected[i]));
 const sign=x=>x>0?'+'+x:String(x).replace('-','−');
 const badge=c=>'P'+Math.round(c.caps[1]*100);
 const sum=r=>r.direct+r.critical+r.status;
 const stages=[
  ['读取队列',5,'现场采样 · T+12.00 s','放置评估队列中有 15 个请求','放置评估一次处理一个请求。当前有 1 个正在执行，14 个排队。算法读取请求类型、排队时间和截止期限。','两次采样取较高的单次 CPU 耗时，再留 25% 余量。','115.035 × 1.25 ≈ '+cost+' 毫秒'],
  ['识别依赖',5,'双层网络 · 调度范围','算力申请依赖放置评估的结果','申请必须等放置评估返回。直接评估也用这条队列。状态查询在另一核上运行，可让出部分预算，但也要计入预测。','本轮绑定位置保持不变。','只调配额，不迁移服务'],
  ['生成方案',6,'候选集 · 预设步长','两项服务共享 1.33 核配额','CPU 1 上的三项服务最多共用 1 核，因此 CPU 0 的放置评估至少分到 1.63 − 1 = 0.63 核。每档增加 0.07 核是预设规则。','再往上加一档就是 1.05 核，超出单核上限。扣除申请和规格查询的固定配额，两项可调服务共享剩余预算。','1.63 − 0.18 − 0.12 = 1.33 核'],
  ['推演请求',8,'模型复算 · 一条预计到达的申请','模型预计 P98 下的子请求能按时完成','假设正在执行的任务仍需全部工作量。模型按每秒 '+rates[0]+' 个申请、'+rates[1]+' 个直接评估预测新请求。图中对比同一条申请的子请求。','开始前还需预留 5 毫秒。P91 剩 125 毫秒，少于所需的 178 毫秒。P98 剩 227 毫秒，足够完成。','P98 预计在截止前 67 毫秒完成'],
  ['计算得分',8,'双情形预测 · P98 对比 P91','每多完成一个关键申请，额外加 3 分','对执行中的任务，分别假设还剩一半和全部工作量。逐条检查处理期限，并计入传输和返回时间。把关键申请、直接评估和状态查询的成功数相加，关键申请每多一个再加 3 分。','两次预测中取较小的增量。100% 情形下，有 8 个请求从失败变成功，6 个反向变化，净增 2 个。','保守预测 +2 个，加权 +8 分'],
  ['筛选方案',7,'风险约束 · 相对 P91','仅 P98 满足全部保护条件','两种假设下，关键申请和直接评估的完成数都不能下降，三类合计都要至少多 2 个。没有方案通过就保留 P91。','通过者按较低的加权增益排序，同分时比较较低的总增量。','本轮只有 P98 通过'],
  ['执行回读',6,'容器实测 · T+12.50 s 起','调度器先下调查询配额，再上调评估配额','先调低状态查询并确认读数，再提高放置评估。两次回读均与计划一致。算力申请和规格查询保持原配额。','本轮实测验证了配额变更。预计多完成 2 个请求，仍需同条件对照验证。','总配额 1.63 → 1.56 → 1.63 核']
 ];
 const nav=panel.querySelector('.qw-nav');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const secs=stages.reduce((n,s)=>n+s[1],0);
 let step=0,elapsed=0,playing=false,last=0,frame=0;
 nav.innerHTML=stages.map(([title],i)=>'<button type="button"><i>0'+(i+1)+'</i>'+title+'</button>').join('');
 function table(head,rows){
  return '<table><thead><tr>'+head.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table>';
 }
 function tr(items,cls='',at=0){
  return '<tr class="'+cls+'" data-at="'+at+'">'+items.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
 }
 function render(){
  const [,,kind,title,copy,detail,answer]=stages[step];
  panel.dataset.stage=step;
  set('qw-kind',kind);set('qw-label',title);set('qw-note',copy);
  el('qw-result').innerHTML=detail+'<b>'+answer+'</b>';
  set('qw-count',(step+1)+' / '+stages.length);
  [...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
  el('qw-back').disabled=step===0;
  el('qw-next').disabled=step===stages.length-1;
  let content='';
  if(step===0){
   content='<h4>放置评估队列 <small>按入队顺序排列</small></h4><div class="qw-queue">'+queue.map((r,i)=>'<span data-at="'+i*.036+'" class="'+(r?'direct':'critical')+'"><b>'+(r?'评':'申')+'</b><small>'+(i?String(i).padStart(2,'0'):'执行中')+'</small></span>').join('')+'</div><div class="qw-key"><span>关键申请 7 个</span><span>直接评估 8 个</span></div><p>申请和直接评估共用队列，执行时还会检查截止时间和等待时长。</p>';
  } else if(step===1){
   content='<h4>调用关系与 CPU 绑定 <small>当前方案 P91</small></h4><div class="qw-map"><div><b>CPU 1</b><b>CPU 0</b></div><div data-at=".1"><span>算力申请 · 0.18 核</span><em>调用 →</em><span>放置评估 · 0.91 核</span></div><div data-at=".32"><span>状态查询 · 0.42 核</span><em></em><span>↑ 直接评估也在这里处理</span></div><div data-at=".46"><span>规格查询 · 0.12 核</span></div></div><p>CPU 1 上三项配额合计 0.72 核。各核的绑定配额之和均不能超过 1 核。</p>';
  } else if(step===2){
   content='<h4>六档配额 <small>每行合计 1.33 核</small></h4><div class="qw-splits">'+ordered.map((c,i)=>'<div data-at="'+i*.108+'"><b>'+badge(c)+'</b><span style="--portion:'+c.caps[1]/1.33+'">'+c.caps[1].toFixed(2)+'</span><span>'+c.caps[2].toFixed(2)+'</span></div>').join('')+'</div><div class="qw-key"><span>放置评估</span><span>状态查询</span></div>';
  } else if(step===3){
   content='<h4>子请求的 1,200 毫秒期限 <small>单位为毫秒</small></h4><div class="qw-timeline">'+[91,98].map(n=>{
    const x=sample[n];
    return '<div><b>P'+n+' · 排队 '+x.wait+'</b><strong>'+(x.allowed?'预计完成':'来不及，跳过')+'</strong></div><div class="qw-timebar"><i style="width:'+x.wait/13+'%"></i><i class="'+(x.allowed?'on':'late')+'" style="width:'+x.service/13+'%"></i><em></em></div><p>可用 '+x.slack+'　'+(x.allowed?'≥':'<')+'　处理 '+x.service+' + 预留 5</p>';
   }).join('')+'</div><div class="qw-key"><span>排队</span><span>预计处理</span><span>截止线</span></div><p>处理时间 ≈ '+cost+' ÷（放置配额 − 0.0806）。模型扣除 0.0806 核开销。虚线框表示被跳过的工作。</p>';
  } else if(step===4){
   content='<h4>成功请求数 <small>P91 → P98</small></h4>'+table(['剩余量','关键申请','直接评估','状态查询','合计'],target.cases.map((r,i)=>{
    const b=current.cases[i];
    return tr([i?'100%':'50%',...['critical','direct','status'].map(k=>b[k]+' → '+r[k]),sum(b)+' → '+sum(r)],'',i*.12);
   }))+'<p>加权增益 = 总成功数增量 + 3 × 关键申请成功数增量</p>'+target.cases.map((r,i)=>{
    const b=current.cases[i];
    return '<div class="qw-formula" data-at="'+(.24+i*.2)+'"><span>'+(i?'100%':'50%')+'</span> ('+sum(r)+' − '+sum(b)+') + 3 × ('+r.critical+' − '+b.critical+') <b>= '+sign(sum(r)-sum(b)+3*(r.critical-b.critical))+'</b></div>';
   }).join('')+'<p>100% 情形还按配额比例调整状态查询的接收速率。两种预测都按 4 秒内返回计算成功。</p>';
  } else if(step===5){
   content='<h4>逐项筛选 <small>两次预测中较小的增量</small></h4>'+table(['方案','关键申请','直接评估','合计','加权','结果'],ordered.map((c,i)=>{
    const change=k=>sign(Math.min(...c.cases.map((v,j)=>v[k]-current.cases[j][k])));
    return tr([badge(c),change('critical'),change('direct'),sign(c.total_gain_lower),sign(c.utility_gain_lower),c===current?'基准':c===target?'通过':'淘汰'],c===target?'win':c===current?'base':'out',i*.105);
   }));
  } else {
   content='<h4>引擎回读记录 <small>单位为核</small></h4><div class="qd-transfer"><span>状态查询<b>0.42 → 0.35</b></span><span>0.07 核<i></i></span><span>放置评估<b>0.91 → 0.98</b></span></div>'+table(['回读时刻','服务','计划配额','实际配额'],ecs.events.slice(4,6).map((e,i)=>tr(['T+'+e.command_returned_at.toFixed(3)+' s',i?'放置评估':'状态查询',selected[i?1:2].toFixed(2),(e.nano_readback/1e9).toFixed(2)],'win',.15+.25*i)))+'<a class="zlink" href="#/dispatch">在调度工作台查看完整回放 →</a>';
  }
  visual.innerHTML=content;
  paint();
 }
 function paint(){
  const f=elapsed/stages[step][1], t=playing||elapsed>0?f:1;
  panel.style.setProperty('--qw-progress',(stages.slice(0,step).reduce((sum,a)=>sum+a[1],0)+elapsed)/secs);
  const reveal=reduced.matches?1:t;
  visual.querySelectorAll('[data-at]').forEach(n=>n.classList.toggle('waiting',reveal<+n.dataset.at));
  if(step===3)visual.style.setProperty('--qw-time',Math.min(1,reveal*1.55));
  el('qw-result').classList.toggle('waiting',reveal<.66);
 }
 function tick(now){
  if(!playing)return;
  elapsed+=Math.max(0,now-last)/1000;last=now;
  if(elapsed>=stages[step][1]){
   if(step===stages.length-1){elapsed=stages[step][1];stop();paint();return}
   step++;elapsed=0;render();
  }else paint();
  frame=requestAnimationFrame(tick);
 }
 function stop(){
  playing=false;cancelAnimationFrame(frame);
  set('qw-play',step===stages.length-1&&elapsed>=stages[stages.length-1][1]?'↻ 重新播放':elapsed?'▶ 继续推演':'▶ 播放推演');
 }
 function go(i){
  step=i;elapsed=0;stop();render();
 }
 play.onclick=()=>{
  if(playing){elapsed=Math.max(.0001,elapsed);stop();return}
  if(step===stages.length-1&&elapsed>=stages[stages.length-1][1])go(0);
  playing=true;set('qw-play','Ⅱ 暂停');last=performance.now();paint();frame=requestAnimationFrame(tick);
 };
 el('qw-next').onclick=()=>go(Math.min(stages.length-1,step+1));
 el('qw-back').onclick=()=>go(Math.max(0,step-1));
 el('qw-reset').onclick=()=>go(0);
 [...nav.children].forEach((b,i)=>b.onclick=()=>go(i));
 const summary=el('qw-summary'), toggle=el('qw-toggle');
 toggle.onclick=()=>{
  if(playing)stop();
  summary.hidden=!summary.hidden;panel.hidden=!summary.hidden;el('qw-source').hidden=panel.hidden;
  set('qw-toggle',summary.hidden?'查看四步总览':'返回逐步推演');
  toggle.setAttribute('aria-expanded',String(!summary.hidden));
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()});
 window.addEventListener('hashchange',()=>{if(playing)stop()});
 render();
}
