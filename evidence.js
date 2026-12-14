// The evidence chapters keep their original IDs, data bindings and downloads.
const proof=document.querySelector('.proof-story');
const proofIntro=proof.querySelector('.proof-intro'),proofStage=proofIntro.querySelector('.spread-stage');
const proofSections=[proofIntro,...proof.querySelectorAll(':scope > .evidence-section')];
const proofNav=proof.querySelector('.proof-nav'),proofLinks=[...proofNav.querySelectorAll('a')];
const allowScrollMotion=matchMedia('(prefers-reduced-motion: no-preference)');
// Side elevations of two logical cores. The material and the lettering stay
// on separate layers so the second package can face the opposite direction.
function makePackage(cpu){
 const lower=cpu===3,id='die'+cpu+'-',paint=k=>'url(#'+id+k+')';
 const ramp=(k,colors,across=false)=>`<linearGradient id="${id+k}" x2="${+across}" y2="${+!across}">${colors.split(' ').map((v,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${v}"/>`).join('')}</linearGradient>`;
 const lane=lower?'133741 0b6063 278b80 175d5f 09393f':'0c3145 0f5b77 2587a4 104164 092435';
 const repeats=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 return `<svg viewBox="0 0 1000 128" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
   ${ramp('alloy','8193a0 fafcfd 83939f bfcad2 ffffff c9d2da 85949f bbc2cd f4f8fa 687789',true)}
   ${ramp('side','eff4f5 bfcdd7 d8e1e7 c3cfd6 acbbc8 748594 384957')}
   ${ramp('bevel','435667 8393a3 e7edf1 ffffff a5b6c3 495967 b9c7cf',true)}
   ${ramp('film','495d6a f5fbff dfe9f0 b1bdca 526474')}
   ${ramp('pcb',lane)}
   ${ramp('gold','693a09 a4691b f8c652 fff6bf d39833 925517 4b2c0c',true)}
   ${ramp('pad','524027 e3bc66 fff8c0 f0ab40 825421')}
   ${ramp('etch','111c24 455462 647582')}
   <pattern id="${id}brushed" width="127" height="7" patternUnits="userSpaceOnUse">
    <path d="M0 .6H127M0 4.2H127M24 2H87M14 5.6H72" stroke="#fff" stroke-width=".55" opacity=".39"/>
    <path d="M0 1.3H127M69 5H124M0 3.6H66" stroke="#152838" stroke-width=".48" opacity=".24"/>
   </pattern>
   <pattern id="${id}pins" width="16" height="38" patternUnits="userSpaceOnUse" y="90">
    <rect x="4" width="8" height="24" fill="#3a220f"/>
    <rect x="1" width="14" height="7" fill="url(#${id}gold)"/>
    <path d="M3 6H13L11 10V27L9.5 31H6.5L5 27V10Z" fill="url(#${id}gold)"/>
    <path d="M5 27H11L9.5 31H6.5Z" fill="url(#${id}pad)"/>
    <path d="M2 6H14M6 12V25" stroke="#fff4bd" opacity=".45" stroke-width=".8"/>
   </pattern>
   <g id="${id}cap"><rect width="24" height="10" y="51" rx="2" fill="#152b2f"/><rect x="1" y="51" width="22" height="8" rx="1.5" fill="url(#${id}film)"/><path d="M6 51H18V60H6Z" fill="#4b3731"/><path d="M7 52H17" stroke="#b59c80"/></g>
  </defs>
  <g transform="${lower?'translate(1000 0) scale(-1 1)':''}">
   <g fill="url(#${id}pins)">
    <rect x="36" y="90" width="953" height="29" opacity=".52" transform="translate(6 -4)"/>
    <rect x="32" y="90" width="956" height="34"/>
   </g>
   <path d="M6 63H1000V90H11Q6 90 6 85Z" fill="#06191f"/>
   <path d="M4 62L32 47H1000V66H4Z" fill="url(#${id}pcb)"/>
   <path d="M4 62H1000V86H9Q4 86 4 81Z" fill="url(#${id}pcb)"/>
   <path d="M5 63H1000M6 82H1000" stroke="#b6fbfd" opacity=".55" stroke-width="1.5"/>
   <path d="M6 67H1000M6 80H1000M12 87H1000" stroke="#07212f" stroke-width="2"/>
   <path d="M8 84H1000" stroke="#b5894a" stroke-width="1.5"/>
   ${repeats(52,i=>`<rect x="${24+i*19}" y="71" width="6" height="6" rx="3" fill="url(#${id}pad)" opacity="${i%7===0?1:.45}"/>`)}
   <path d="M17 65H41L17 80Z" fill="#ffe7a1"/>
   <rect x="198" y="63" width="47" height="16" rx="7" fill="#071a24"/>
   <path d="M201 70Q201 77 208 77H236Q242 77 242 70" fill="none" stroke="#428798"/>
   ${[27,56,85,114].map(x=>`<use href="#${id}cap" x="${x}"/>`).join('')}
   <path d="M142 47H1000V61H145Z" fill="#051517"/>
   <path d="M128 13L151 4Q157 1 168 1H1000V18H123Z" fill="url(#${id}film)"/>
   <path d="M117 24Q117 13 130 12H1000V57H137Q116 57 117 45Z" fill="url(#${id}side)"/>
   <rect x="135" y="13" width="866" height="42" fill="url(#${id}alloy)" opacity=".37"/>
   <rect x="133" y="16" width="868" height="37" fill="url(#${id}brushed)"/>
   <path d="M117 43V24Q117 13 132 12H164V56H135Q117 56 117 43Z" fill="url(#${id}bevel)" opacity=".88"/>
   <path d="M125 15H1000" stroke="white" stroke-width="1.6" opacity=".9"/>
   <path d="M138 54H1000" stroke="#f9fcff" stroke-width="1.3" opacity=".76"/>
   <rect x="177" y="24" width="8" height="21" rx="4" fill="url(#${id}etch)"/>
   <path d="M179 26V43" stroke="#aebbc6"/>
   <g fill="#3d4d5c" opacity=".76">
    ${repeats(11,j=>repeats(11,i=>(j===10||!i||((j*7+i*i+j*i)%13<6))?`<rect x="${465+2*i}" y="${23+2*j}" width="1.8" height="1.8"/>`:'' ))}
   </g>
   <path d="M521 25H603M521 33H580M521 41H597" stroke="#5b6773" opacity=".68" stroke-width="2"/>
  </g>
  <g text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="26" letter-spacing="1.6" font-weight="700">
   <text x="${lower?691:309}" y="44" textLength="65" lengthAdjust="spacingAndGlyphs" fill="#f6fcfe">${lower?'云衡':'P91'}</text>
   <text x="${lower?691:309}" y="42.6" textLength="65" lengthAdjust="spacingAndGlyphs" fill="${paint('etch')}">${lower?'云衡':'P91'}</text>
  </g>
 </svg>`;
}
const diagram=proofStage.querySelector('.die-scene');
diagram.querySelector('.die-above .die-body').innerHTML=makePackage(0);
diagram.querySelector('.die-below .die-body').innerHTML=makePackage(3);
const capSum=values=>values.reduce((a,b)=>a+b,0).toFixed(2);
const capStages=[ecs.initial,allocation,feedback,quotas(events.length)];
el('proof-caps').innerHTML=capStages.map((values,i)=>
 '<div><span>'+['基础配额','应急分配','反馈调配','资源归还'][i]+'</span><b>'+capSum(values)+' <small>核</small></b><i style="--fill:'+100*Number(capSum(values))/Number(capSum(allocation))+'%"></i></div>').join('');
el('proof-summary').innerHTML=[['总请求',metrics.n,'次'],['按时成功',metrics.ok,'次'],['失败',metrics.failed,'次'],['最大回读延迟',metrics.max_return_late_ms.toFixed(2),'毫秒']].map(([k,v,u])=>'<div>'+k+'<strong>'+v+' <small>'+u+'</small></strong></div>').join('');
const arms=window.zhidaPreviewData.container_policy.pairs;
for(const node of proof.querySelectorAll('[data-policy-total]')){
 const key=node.dataset.policyTotal;
 const total=arms.reduce((n,p)=>n+p.arms[key].requests,0);
 const failed=arms.reduce((n,p)=>n+p.arms[key].failed,0);
 const meter=document.createElement('i');
 meter.className='proof-meter';
 meter.setAttribute('aria-hidden','true');
 meter.style.setProperty('--fill',(100*failed/total)+'%');
 node.after(meter);
}
const ease=(v,a,b)=>{const n=Math.max(0,Math.min(1,(v-a)/(b-a)));return n*n*(3-2*n)};
let proofFrame=0;
function updateProof(){
 proofFrame=0;
 if(proof.hidden)return;
 const offset=proofNav.getBoundingClientRect().bottom;
 const height=innerHeight-offset;
 const pos=proofIntro.getBoundingClientRect();
 const progress=allowScrollMotion.matches?(offset-pos.top)/Math.max(1,pos.height-proofStage.offsetHeight):1;
 proofStage.style.setProperty('--slide-top',ease(progress,0,.57));
 proofStage.style.setProperty('--slide-bottom',ease(progress,.045,.62));
 proofStage.style.setProperty('--leader',ease(progress,.57,.73));
 proofStage.style.setProperty('--readout',ease(progress,.63,.83));
 proofStage.style.setProperty('--light',(100*ease(progress,.57,.92))+'%');
 let activeIndex=0;
 proofSections.forEach((part,i)=>{
  if(!i||part.hidden)return;
  const box=part.getBoundingClientRect();
  if(box.top<=offset+height*.48)activeIndex=i;
  part.classList.toggle('in-frame',box.top<offset+height*.89&&box.bottom>offset);
 });
 proofLinks.forEach((a,i)=>{
  if(i===activeIndex)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 });
 const travel=Math.max(1,proof.offsetHeight-innerHeight+offset-proofNav.offsetHeight);
 proofNav.style.setProperty('--travel', Math.min(1,Math.max(0,(offset-pos.top)/travel)));
}
function queueProof(){if(!proof.hidden&&!proofFrame)proofFrame=requestAnimationFrame(updateProof)}
for(const name of ['scroll','resize','hashchange','pageshow'])window.addEventListener(name,queueProof,{passive:true});
allowScrollMotion.addEventListener('change',queueProof);
new ResizeObserver(queueProof).observe(proof);
queueProof();
