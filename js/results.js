"use strict";
// Each comparison uses its own recorded population and baseline.
{
 const data=window.zhidaPreviewData, {pairs,budget}=data.container_policy;
 const sum=(list,fn)=>list.reduce((n,x)=>n+fn(x),0);
 const count=(key,route)=>sum(pairs,r=>route?r.arms[key].routes[route]:r.arms[key].failed);
 const a=count('queue'),b=count('coupled'),wins=pairs.filter(r=>r.arms.queue.failed>r.arms.coupled.failed).length;
 const {cases,inference,strategies}=data.feedback;
 const start=inference.initial_probabilities,end=inference.updated_probabilities;
 const [th,once,fb,guard]=['threshold','one_shot','feedback','guarded'].map(k=>strategies[k].failed_total);

 const first=Object.fromEntries(data.summary.summary.map(r=>[r.policy,r.failed_total]));
 const local=ecs.review.local, total=k=>sum(local,r=>r[k]);
 const sims='#/evidence/simulation-evidence';
 const cloud=k=>sum(window.zhidaReplayData.cases,r=>r.arms[k].failed);
 const panels=[
 ['容器实测','失败请求数 ↓', [['按积压分配',a],['双层网络',b]],wins+'/'+pairs.length+' 测试组显著降损：同预算下累计减少 '+(a-b)+' 次失败',
 '每种策略共 '+sum(pairs,r=>r.arms.queue.requests).toLocaleString('en-US')+' 个请求，每组额外预算 '+budget.core_seconds+' 核秒。双层调度合计减少 '+(a-b)+' 次失败。','支付失败减少 '+(count('queue','payment')-count('coupled','payment'))+' 次，订单失败增加 '+(count('coupled','order')-count('queue','order'))+' 次。整体改善伴随业务取舍。','#/evidence/scheduling-evidence'],
 ['反馈仿真','失败请求数 ↓',[['阈值策略',th],['一次性分配',once],['反馈重规划',fb],['带保护的反馈',guard]],'反馈重规划比阈值策略少失败 33 次',
 '每种策略在 24 组中共获 384 核秒额外配额。反馈重规划比阈值策略少失败 '+(th-fb)+' 次，比一次性分配少 '+(once-fb)+' 次。','相比一次性分配，4 组改善、20 组持平。各策略平均 P99 均约 5.04 秒，未观察到尾延迟改善。',sims],
 ['故障推断','判断正确组数 ↑',[['初始判断',start.correct],['反馈更新',end.correct]],'新增告警让判断更准确',
 '同一批 '+cases+' 组仿真中，正确率从 '+start.correct*100/cases+'% 升至 '+end.correct*100/cases+'%。Brier 评分从 '+start.brier.toFixed(3)+' 降至 '+end.brier.toFixed(3)+'，越低表示概率预测误差越小。','判断包含正常状态及库存、支付、目录三种故障。此处衡量判断准确率，业务完成情况见反馈仿真。',sims,cases],
 ['首次分配','失败请求数 ↓',[['不干预',first.no_action],['按积压分配',first.threshold],['只看调用',first.call_only_plan],['双层网络',first.coupled_plan]],'首次分配时，双层网络比按积压分配多失败 3 次',
 '独立的 24 组首次分配仿真中，双层网络比只看调用少失败 5 次，比按积压多失败 3 次。','除不干预外，每组最多增加 1 核，预算 16 核秒。与反馈仿真的请求批次不同，不能跨表计算提升。',sims],
 ['固定配额对照','成功请求数 ↑',[['固定 P91',total('fixed')],['反馈调度',total('feedback')]],'反馈组多完成 17 个请求，原因尚未确定',
 '本地容器 3 组配对流量，每种策略共 '+total('requests')+' 个请求。混合、申请偏重、查询偏重三组分别相差 −14、+2、+29 个。','首次反馈前已到期的请求中，两组已相差 12 个。批次 145 未通过严格验收，默认策略仍为 P91。','#/evidence/container-evidence',total('requests')]
,['云算力仿真','失败请求数 ↓', [['不干预',cloud('none')],['按积压分配',cloud('backlog')],['一次性分配',cloud('once')],['反馈重规划',cloud('feedback')]],'9 组仿真中，按积压分配表现最好','同一批 7,532 个请求中，反馈策略比不干预少失败 277 次，但比按积压分配多失败 26 次。','混合、申请偏重、查询偏重各 3 组。该仿真独立于华为云 ECS 功能验证。','#/evidence/cloud-sim']
 ];
 const tabs = el('yh-tabs');
 const detail = el('yh-detail');
 tabs.innerHTML = panels.map(([label]) => '<button type="button" aria-controls="yh-detail">' + label + '</button>').join('');
 const buttons = [...tabs.children];

 function selectComparison(index) {
  const [, unit, rows, title, copy, note, url, max = Math.max(...rows.map(row => row[1]))] = panels[index];
  buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
  const bars = rows.map(([name, value]) => `<div class="yh-bar"><span>${name}</span><i><em style="width:${100 * value / max}%"></em></i><b>${value}</b></div>`).join('');
  detail.innerHTML = `<div><b>${unit}</b>${bars}</div>
   <div><h3>${title}</h3><p>${copy}</p><p>${note}</p><a href="${url}">核对实验条件与原始记录 →</a></div>`;
 }

 buttons.forEach((button, index) => button.addEventListener('click', () => selectComparison(index)));
 selectComparison(0);
}
{
 const pick=el('yh-run'),runs=window.yhRuns;
 const names={healthy:'正常',inventory:'库存故障',payment:'支付故障',catalog:'目录故障'};
 pick.innerHTML=runs.map(r=>'<option value="'+r.case+'">案例 '+r.case+' · '+names[r.fault]+'</option>').join('');
 function renderInferenceCase(){
  const r=runs.find(x=>String(x.case)===pick.value);
  el('yh-prob').innerHTML=['pre','post'].map((key,i)=>{
   const probs=r[key],best=Object.keys(probs).sort((a,b)=>probs[b]-probs[a])[0];
   return '<div><b>'+(i?'第 29 秒 · 更新':'第 21 秒 · 初判')+'　'+names[best]+'</b>'+Object.entries(probs).map(([k,v])=>'<div class="yh-bar"><span>'+names[k]+'</span><i><em style="width:'+100*v+'%"></em></i><b>'+(100*v).toFixed(2)+'%</b></div>').join('')+'</div>';
  }).join('')+'<p>模拟真值为'+names[r.fault]+'。本组一次性分配失败 '+r.once+' 次，反馈重规划失败 '+r.feedback+' 次。</p>';
 }
 pick.value='14';pick.onchange=renderInferenceCase;renderInferenceCase();
}
