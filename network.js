// Original vector components for the network view. All geometry is in diagram units.
function paintBoard(svg, mobile, mode, isolated, switching){
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const gradient=(name,colors,dir='x2="0" y2="1"')=>
  '<linearGradient id="nb-'+name+'" '+dir+'>'+colors.split(' ').map((c,i,a)=>'<stop offset="'+i/(a.length-1)+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>';
 const diag='x2=".75" y2="1"', across='x2="1" y2="0"';
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const defs=`<defs>
 ${gradient('metal','59677a f8fcff 99a9bf e7f2fe 718195 46556c',diag)}
 ${gradient('nickel','414f62 bbc7d7 f9fcff b5c6d3 627288 24374e 7f94a4',across)}
 ${gradient('lid','8d9eb2 d5e2ed f7fafc d6e1ec a7b8cc c8d8e7',diag)}
 ${gradient('pins','805325 ffdc83 fff1c3 d0882a 6d400c',across)}
 ${gradient('ivory','ffffff f4f9ff c5d6e9',diag)}
 ${gradient('paper','ffffff ffffff b3dcff')}
 ${gradient('blue','68edff 199dff 0352db 0223a0')}
 ${gradient('purple','c7ceff 927afa 6049db 352691')}
 ${gradient('red','ffb787 ff714f f33432 99142c')}
 ${gradient('aqua','86ffec 09cfc4 009d98 005673')}
 ${gradient('card','fffcd0 ffd770 f48220',diag)}
 ${gradient('shine','faffff99 ffffff00')}
 ${gradient('rim','ffffffee ffffff48 13285577')}
 ${gradient('beam','063888 008dd7 68f5ff efffff 00bdfa 0050ae 08204a')}
 ${gradient('plate','204d7f 0b2a53 061937')}
 ${gradient('socket','38546d 112637 061420')}
 <pattern id="nb-grain" patternUnits="userSpaceOnUse" width="6" height="5">
  <path d="M0 1H6M0 3H6" stroke="#fff" stroke-width=".5" opacity=".42"/>
  <path d="M0 2H6" stroke="#28394e" stroke-width=".5" opacity=".23"/>
 </pattern>
 <filter id="nb-shadow" x="-60%" y="-60%" width="220%" height="240%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#000b21" flood-opacity=".75"/></filter>
 <filter id="nb-relief" x="-55%" y="-55%" width="210%" height="230%"><feDropShadow dx="0" dy="2.3" stdDeviation="1.5" flood-color="#051737" flood-opacity=".48"/></filter>
 <filter id="nb-lume" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter>
 <g id="nb-plug">
  <rect x="-6.5" y="-3" width="13" height="20" rx="3" fill="#0a1521"/>
  <rect x="-6" y="5" width="12" height="10" rx="2.5" fill="url(#nb-nickel)"/>
  <path d="M-6 8H6M-6 11H6" stroke="#273443" stroke-width="1.6"/>
  <rect x="-10" y="-2" width="20" height="10" rx="2" fill="url(#nb-nickel)" stroke="#061122" stroke-width=".8"/>
  <rect x="-9" y="3" width="18" height="2.5" rx="1" fill="currentColor"/>
 </g>
 <g id="nb-feet">${repeat(16,i=>`<rect x="${-50+6.4*i}" y="36" width="3.8" height="9" rx=".75" fill="url(#nb-pins)"/>`)}</g>
 <g id="nb-silicon">
  <rect x="-69" y="-45" width="138" height="92" rx="10" fill="url(#nb-socket)" stroke="#536e86"/>
  <rect x="-61" y="-40" width="122" height="80" rx="6" stroke="currentColor" stroke-opacity=".8" fill="#104855"/>
  <use href="#nb-feet"/><use href="#nb-feet" transform="rotate(180)"/>
  <use href="#nb-feet" transform="scale(1.49 .68) rotate(90)"/><use href="#nb-feet" transform="scale(1.49 .68) rotate(-90)"/>
  <rect x="-55" y="-36" width="110" height="74" rx="6" fill="url(#nb-metal)" stroke="#051527" stroke-width="2"/>
  <rect x="-52" y="-34" width="104" height="66" rx="5" fill="url(#nb-lid)" stroke="#f6faff" stroke-width="1.3"/>
  <rect x="-51" y="-33" width="102" height="64" rx="4" fill="url(#nb-grain)"/>
  <path d="M-44 -26h8l-8 8Z" fill="#40516a"/>
  <path d="M-40 17H40" stroke="#657d91"/><path d="M-40 18H40" stroke="white" opacity=".7"/>
  <rect x="-17" y="21" width="34" height="5" fill="#203043" rx="2.5"/>
  <rect x="-15" y="22" width="30" height="2.7" rx="1.35" fill="currentColor"/>
  <rect x="-16" y="20" width="32" height="7" fill="currentColor" filter="url(#nb-lume)" opacity=".65"/>
 </g></defs>`;

 // Each app has a distinct silhouette, glass rim, raised face and a contact shadow.
 const logos=[
  repeat(4,i=>`<rect x="${-26+29*(i%2)}" y="${-26+29*Math.floor(i/2)}" width="23" height="23" rx="6" stroke="#ffffffbb" fill="url(#nb-${i===1?'card':'ivory'})"/>`),
  `<path d="M-22-28H22V28L15 24 7 28 0 24-7 28-15 24-22 28Z" fill="url(#nb-paper)" stroke="#fff"/>
    <path d="M-12-16H12M-12-6H5M-12 4H-5" stroke="#147ce7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="15" cy="15" r="14" fill="url(#nb-card)" stroke="#fff3b2" stroke-width="1.6"/>
    <path d="M15 7V15L21 19" fill="none" stroke="#693606" stroke-width="3" stroke-linecap="round"/>`,
  `<path d="M-28-14L0-29 28-14 0 1Z" fill="#fff0c6"/>
    <path d="M-28-14L0 1V31L-28 15Z" fill="url(#nb-card)"/>
    <path d="M0 1L28-14V15L0 31Z" fill="#db6c21"/>
    <path d="M-16-21L12-6 19-9-9-24Z" fill="#ffac52"/><path d="M12-6L19-9V2L12 6Z" fill="#ffdf95"/>
    <path d="M-21 5L-10 11" stroke="#9d4c12" stroke-width="3" stroke-linecap="round"/>
    <path d="M-28-14L0 1 28-14M0 1V30" fill="none" stroke="#fff3c5" stroke-width="1.5"/>`,
  `<g transform="rotate(-13)"><rect x="-23" y="-24" width="50" height="34" rx="6" fill="url(#nb-card)" stroke="#fff29e"/><path d="M-23-14H27" stroke="#a76121" stroke-width="5"/></g>
    <rect x="-29" y="-12" width="56" height="38" rx="8" fill="url(#nb-ivory)" stroke="white" stroke-width="1.5"/>
    <rect x="4" y="-2" width="27" height="18" rx="6" fill="url(#nb-aqua)" stroke="white"/>
    <circle cx="12" cy="7" r="3" fill="white"/><path d="M-21 17H-9" stroke="#5283a0" stroke-width="3" stroke-linecap="round"/>`
 ];
 const app=(i,x,y,scale)=>`<g transform="translate(${x} ${y}) scale(${scale})">
  <g class="nb-face">
   <rect x="-45" y="-42" width="90" height="91" rx="23" fill="#102343" stroke="#b1dcff88" filter="url(#nb-shadow)"/>
   <rect x="-45" y="-45" width="90" height="90" rx="23" fill="url(#nb-${['purple','blue','red','aqua'][i]})" stroke="url(#nb-rim)" stroke-width="2"/>
   <path d="M-41-17Q-41-41-19-41H19Q41-41 41-17V-5Q25-17 0-9Q-22-2-41-8Z" fill="url(#nb-shine)" opacity=".64"/>
   <path d="M-37 26Q-32 40-18 40H18Q32 40 37 26" stroke="#fff" fill="none" opacity=".26"/>
   <g filter="url(#nb-relief)">${logos[i]}</g>
  </g></g>`;
 const w=mobile?440:1120,h=mobile?440:390;
 const sx=mobile?[51,151,288,389]:[202,435,740,993],sy=mobile?136:104,as=mobile?.75:1;
 const cx=mobile?[101,268,389]:[318,740,993],cy=mobile?347:297,cs=mobile?.72:1;
 const aqua='#6debff',gold='#ffbf66',silver='#acc8eb',mint='#64ffdb';
 const shades={silver:['#344a68','#7e98bd','#d3e2ff'],gold:['#7b3506','#ef9228','#ffe4a1'],mint:['#007568','#17cdb3','#adfff5']};
 const fixed=sy+46*as,port=cy-45*cs;
 const socket=(x,y,angle,color)=>`<use href="#nb-plug" transform="translate(${x} ${y}) rotate(${angle})" color="${color}"/>`;
 function cord(i,anchor,tone,was){
  const x=sx[i], [dark,mid,light]=shades[tone];
  // Keep both ends tangent to the plugs, including during detachment and insertion.
  const path=(end,lift)=>`M${x} ${fixed} C${x} ${fixed+85} ${end} ${port-lift-85} ${end} ${port-lift}`;
  const replug=motion&&switching&&i===3;
  const timing='dur=".64s" keyTimes="0;.18;.81;1" calcMode="spline" keySplines=".3 0 .5 1;.35 0 .52 1;.5 0 .7 1"';
  const steps=[[was,0],[was,22],[anchor,22],[anchor,0]];
  const animate=replug?`<animate attributeName="d" ${timing} values="${steps.map(p=>path(...p)).join(';')}"/>`:'';
  const stroke=(color,width,dx,dy,alpha,extra='')=>`<path d="${path(anchor,0)}" fill="none" stroke="${color}" transform="translate(${dx} ${dy})" stroke-width="${width}" opacity="${alpha}" ${extra}>${animate}</path>`;
  const dir=anchor>x?1:-1;
  return `<g class="nb-cord" stroke-linecap="round">
   ${stroke('#010917',16,1,4,.54)}
   ${stroke('#020e1f',14,0,0,1)}
   ${stroke(dark,12,0,0,1)}
   ${stroke(mid,9,dir*.7,-.85,1)}
   ${stroke(light,4,dir*1.6,-1.9,.83)}
   ${stroke('#ffffff',1.3,dir*2.3,-2.7,.85)}
   ${stroke(light,1,-dir*4,3,.42)}
   ${socket(x,fixed,0,light)}
   <g transform="translate(${anchor} ${port})">
    ${replug?`<animateTransform attributeName="transform" type="translate" ${timing} values="${steps.map(([u,v])=>u+' '+(port-v)).join(';')}"/>`:''}
    ${socket(0,0,180,light)}
   </g></g>`;
 }
 const a=sx[1]+45*as,b=sx[2]-45*as,mid=(a+b)/2;
 const beam=`<g class="nb-beam" opacity="${mode===2?.09:1}">
   <rect x="${a}" y="${sy-5}" width="${b-a}" height="10" rx="5" fill="#0adaff" opacity=".66" filter="url(#nb-lume)"/>
   <rect x="${a}" y="${sy-5}" width="${b-a}" height="10" rx="4" fill="url(#nb-beam)"/>
   ${socket(a,sy,-90,aqua)}${socket(b,sy,90,aqua)}
   <path d="M${b-35} ${sy-11}l17 11-17 11 4-11Z" fill="#cfffff" stroke="#1ccfff" stroke-width="1.5"/>
   <text x="${mid}" y="${sy-18}" font-size="${mobile?16:18}" font-weight="650" fill="${aqua}">查库存</text>
   <g transform="translate(${mid} ${sy})" class="nb-signal">
    ${motion?`<animateTransform attributeName="transform" type="translate" dur="1.65s" repeatCount="indefinite" from="${a+15} ${sy}" to="${b-28} ${sy}"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.14;.8;1" dur="1.65s" repeatCount="indefinite"/>`:''}
    <ellipse rx="10" ry="6" fill="#7cffff" filter="url(#nb-lume)"/><ellipse rx="6" ry="3" fill="#fff"/>
   </g></g>`;
 const chip=(i,x)=>{
  const col=[silver,gold,isolated?mint:'#697e9a'][i],idle=i===2&&!isolated;
  const label=['目录 + 订单',isolated?'仅库存':'库存 + 支付',isolated?'仅支付':'未绑定'][i];
  const name='CPU '+[1,0,3][i];
  return `<g opacity="${idle?.68:1}">
    <g transform="translate(${x} ${cy}) scale(${cs})">
     <g class="nb-face">
      <use href="#nb-silicon" color="${col}" filter="url(#nb-shadow)"/>
      <text y="8" fill="#ffffffbb" font-size="24" font-weight="750">${name}</text>
      <text y="6.7" fill="#293e56" font-size="24" font-weight="750">${name}</text>
     </g></g>
    <text x="${x}" y="${cy+45*cs+30}" font-size="${mobile?17:18}" fill="${idle?silver:col}" font-weight="600">${label}</text></g>`;
 };
 const service=(x,i)=>{
  const label=['目录','订单','库存','支付'][i],sub=['独立请求',mode===2?'绑定 CPU 1':'等待回复','过载',mode===1?'独立请求':isolated?'已换核':'共用核'][i];
  const tint=[silver,aqua,'#ff9c8e',isolated?mint:gold][i];
  return `<g opacity="${mode===1&&(i===0||i===3)?.4:1}">
    ${app(i,x,sy,as)}
    <text x="${x}" y="${mobile?64:37}" font-size="22" font-weight="720">${label}<tspan ${mobile?`x="${x}" dy="23"`:'dx="10"'} font-size="${mobile?15:16}" fill="${tint}" font-weight="520">${sub}</tspan></text>
   </g>`;
 };
 const layer=(y,label,color)=>`<g transform="translate(${mobile?(label==="资源层"?166:20):26} ${y})"><rect width="4" height="${mobile?17:23}" fill="${color}" rx="2"/><text x="13" y="${mobile?15:19}" font-size="${mobile?18:21}" text-anchor="start" fill="${color}" font-weight="700">${label}</text></g>`;
 const shared=cx[1]+25*cs,remote=cx[2];
 const hardware=`<g class="nb-hardware" opacity="${mode===1?.15:1}">
   ${layer(mobile?244:288,'资源层',gold)}
   ${cx.map((x,i)=>chip(i,x)).join('')}
   ${cord(0,cx[0]-25*cs,'silver')}
   ${cord(1,cx[0]+25*cs,'silver')}
   ${cord(2,cx[1]-25*cs,'gold')}
   ${cord(3,isolated?remote:shared,isolated?'mint':'gold',isolated?shared:remote)}
  </g>`;
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
 svg.setAttribute('aria-label','订单调用库存。目录和订单绑定 CPU 1，库存绑定 CPU 0，支付'+(isolated?'移到了 CPU 3。':'和库存共用 CPU 0。'));
 svg.innerHTML=defs+`<g text-anchor="middle">
  <rect x="1" y="5" width="${w-2}" height="${mobile?194:173}" rx="17" fill="url(#nb-plate)" opacity=".59"/>
  <path d="M16 ${mobile?199:178}H${w-16}" stroke="#86beec" opacity=".23"/>
  <rect x="1" y="${mobile?284:235}" width="${w-2}" height="${mobile?149:150}" rx="17" fill="url(#nb-plate)" opacity="${mode===1?.09:.58}"/>
  ${layer(mobile?16:89,'业务层',aqua)}
  ${sx.map(service).join('')}
  ${beam}${hardware}
 </g>`;
 // SMIL measures from the SVG root, even after inserting new animation elements.
 // Restart that clock so every move, including a later return, animates.
 if(motion)svg.setCurrentTime(0);
}
