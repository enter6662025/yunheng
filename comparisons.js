// Keep the recorded execution independent of the candidate being inspected.
{
 const {local,options,selected}=ecs.review;
 const fmt=n=>n.toLocaleString('en-US');
 const delta=n=>n>0?'+'+fmt(n):n<0?'−'+fmt(-n):'0';
 const total=key=>local.reduce((acc,r)=>acc+r[key],0);
 const pct=key=>(100*total(key)/total('requests')).toFixed(2)+'%';
 set('cmp-fixed',pct('fixed'));set('cmp-revised',pct('feedback'));
 set('die-orders',fmt(total('fixed')));set('die-pay',fmt(total('feedback')));
 const row=(label,values,cls='')=>'<tr class="'+cls+'"><th scope="row">'+label+'</th>'+values.map(v=>'<td>'+v+'</td>').join('')+'</tr>';
 const kinds=['混合','申请偏重','查询偏重','合计'];
 const sum=Object.fromEntries(['requests','fixed','feedback'].map(k=>[k,total(k)]));
 el('cmp-local').innerHTML=[...local,sum].map((r,i)=>row(kinds[i],[fmt(r.requests),fmt(r.fixed),fmt(r.feedback),delta(r.feedback-r.fixed)],i===3?'cmp-focus':'')).join('');
 el('cmp-export').href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({
   batch:145,unit:'paired traffic trace',gate:'failed',default_policy:'P91',
   columns:{fixed:'P91 successes',feedback:'revised successes',before:'net difference among requests expired before first feedback'},
   pairs:local.map((r,i)=>({...r,traffic:kinds[i]}))},null,2));
 const preview=window.zhidaPreviewData;
 const first=Object.fromEntries(preview.summary.summary.map(r=>[r.policy,r]));
 function simulation(id,report,labels){
   const best=Math.min(...Object.keys(labels).map(k=>report[k].failed_total));
   el(id).innerHTML=Object.entries(labels).map(([k,v])=>{
     const n=report[k].failed_total;
     return row(v,[fmt(n),k==='threshold'?'基准':delta(n-report.threshold.failed_total)],n===best?'cmp-focus':'');
   }).join('');
 }
 simulation('cmp-method',first,{no_action:'不干预',threshold:'按积压分配',call_only_plan:'只看服务调用',coupled_plan:'双层网络'});
 simulation('cmp-replan',preview.feedback.strategies,{threshold:'按积压分配',one_shot:'一次性分配',feedback:'反馈调度',guarded:'带保护的反馈调度'});
 const ref=options[0], name=c=>'P'+Math.round(c.caps[1]*100);
 const chosen=options.find(c=>c.caps.every((n,i)=>n===selected[i]));
 const ordered=options.slice().sort((a,b)=>a.caps[1]-b.caps[1]);
 el('qd-rows').innerHTML=ordered.map(c=>row('<button type="button" aria-label="查看 '+name(c)+' 预测">'+name(c)+'</button>',
   [c.caps[1].toFixed(2),c.caps[2].toFixed(2),delta(c.total_gain_lower),c===chosen?'选中':c===ref?'基准':'淘汰'],c===chosen?'qd-win':'')).join('');
 const rows=[...el('qd-rows').rows];
 const count=r=>r.critical+r.direct+r.status;
 function inspect(c){
   rows.forEach((r,i)=>r.querySelector('button').setAttribute('aria-pressed',String(ordered[i]===c)));
   set('qd-vs','P91 → '+name(c));
   el('qd-forecast').innerHTML=c.cases.map((x,i)=>{
     const base=ref.cases[i], g=count(x)-count(base), k=x.critical-base.critical;
     return row(i?'100%':'50%',[base.critical+' → '+x.critical,base.direct+' → '+x.direct,count(base)+' → '+count(x),delta(g+3*k)]);
   }).join('');
   el('qd-score').dataset.pass=String(c===chosen);
   el('qd-score').innerHTML='<b>'+name(c)+'</b><span>预计净增 '+delta(c.total_gain_lower)+' 个</span><span>加权增益 '+delta(c.utility_gain_lower)+'</span><strong>'+(c===ref?'原配额':c===chosen?'满足条件':'未通过保护条件')+'</strong>';
 }
 rows.forEach((r,i)=>r.addEventListener('click',()=>inspect(ordered[i])));
 inspect(chosen);
}
