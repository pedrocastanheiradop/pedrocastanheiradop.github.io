/* Laboratório Vivo de Luz — dicionário e desenho da luz. Pedro Castanheira. */

/* ---------- Dicionário: palavra → luz ----------
   k: raízes a procurar (sem acentos)   pt/en: termos para o prompt
   K: temperatura de cor (Kelvin) ou col: cor direta [r,g,b]
   i: intensidade 0–1   h: dureza 0 (difusa) – 1 (dura)
   dir: 'top' | 'side' | 'low' | 'back' | 'front'
   m: modos de desenho   g: grão   f: tremeluzir   s: saturação */
const L=[
 // hora do dia
 {k:['madrugada','aurora','amanhecer','alvorada','dawn'],pt:'luz de madrugada, rosada e fria',en:'pre-dawn light, cool with a pink edge',col:[226,170,170],K:7000,i:.35,h:.15,dir:'low',m:['wash','veil']},
 {k:['manha','morning'],pt:'luz de manhã, limpa e baixa',en:'clean low morning light',K:4800,i:.65,h:.5,dir:'low',m:['wash','open']},
 {k:['meio-dia','meio dia','meiodia','zenite','noon'],pt:'sol a pique, duro e vertical',en:'harsh overhead noon sun, hard vertical shadows',K:5800,i:1,h:.95,dir:'top',m:['wash']},
 {k:['fim de tarde','entardecer','por do sol','pordosol','poente','ocaso','sunset','golden','hora dourada'],pt:'luz rasante de fim de tarde, sombras longas',en:'raking golden-hour light, long shadows',K:2900,i:.8,h:.75,dir:'low',m:['wash','beam']},
 {k:['tarde','afternoon'],pt:'luz de tarde, quente e lateral',en:'warm side light of afternoon',K:4200,i:.75,h:.6,dir:'side',m:['wash','open']},
 {k:['crepusculo','hora azul','lusco','blue hour','anoitecer'],pt:'hora azul, luz residual e fria',en:'blue hour, residual cool skylight',K:11000,i:.3,h:.05,dir:'low',m:['wash','veil']},
 {k:['noite','night','escuridao'],pt:'noite, luz escassa',en:'night, scarce light',K:9000,i:.15,h:.3,dir:'top',m:['wash']},
 {k:['lua','luar','moon'],pt:'luar prateado, suave',en:'silver moonlight, soft',K:8500,i:.3,h:.4,dir:'side',m:['wash','open'],s:.4},
 // meteorologia
 {k:['nevoeiro','neblina','bruma','nevoa','fog','mist','cacimba'],pt:'nevoeiro, luz difusa sem sombras',en:'fog, shadowless diffuse light',K:6200,i:.55,h:0,dir:'front',m:['veil'],s:.3},
 {k:['nublado','nuvem','nuvens','encoberto','cloud','overcast'],pt:'céu encoberto, luz suave e envolvente',en:'overcast sky, soft wraparound light',K:6500,i:.55,h:.05,dir:'top',m:['wash'],s:.5},
 {k:['chuva','chover','molhado','rain'],pt:'chuva, reflexos molhados',en:'rain, wet reflections',K:7000,i:.4,h:.3,dir:'top',m:['rain','shimmer'],g:.6},
 {k:['neve','gelo','snow','ice'],pt:'luz de neve, branca e rebatida',en:'snow light, white bounce, high key',K:7500,i:.9,h:.1,dir:'front',m:['wash','veil'],s:.2},
 {k:['relampago','trovoada','tempestade','raio','storm','lightning'],pt:'relâmpago, clarão súbito',en:'lightning flash, sudden burst',K:9500,i:1,h:1,dir:'top',m:['flash']},
 {k:['sol','solar','sun','ensolarado'],pt:'sol direto',en:'direct sunlight',K:5200,i:.9,h:.85,dir:'side',m:['wash','beam']},
 // fontes artificiais
 {k:['vela','velas','candle','pavio'],pt:'luz de vela, pontual e tremeluzente',en:'candlelight, single flickering point source',K:1850,i:.6,h:.3,dir:'front',m:['point'],f:1},
 {k:['fogo','lareira','fogueira','chama','brasa','fire','flame'],pt:'luz de fogo, laranja e viva',en:'firelight, live orange glow',K:1700,i:.8,h:.35,dir:'low',m:['point','wash'],f:.8},
 {k:['candeeiro','lampada','abajur','lamparina','lamp','bulb'],pt:'candeeiro de casa, tungsténio quente',en:'household tungsten lamp, warm',K:2700,i:.6,h:.45,dir:'front',m:['point']},
 {k:['rua','sodio','iluminacao publica','streetlight','poste'],pt:'iluminação pública de sódio',en:'sodium-vapour streetlight',col:[255,150,40],i:.6,h:.6,dir:'top',m:['beam','point']},
 {k:['neon','neons'],pt:'néon saturado',en:'saturated neon',col:[255,40,170],col2:[40,220,255],i:.75,h:.5,dir:'front',m:['neon'],s:1},
 {k:['fluorescente','tubo','escritorio','fluorescent'],pt:'fluorescente, plana e esverdeada',en:'flat greenish fluorescent tubes',col:[214,240,214],i:.7,h:.15,dir:'top',m:['wash','tube'],s:.6},
 {k:['hospital','clinica','laboratorio'],pt:'luz clínica, fria e uniforme',en:'clinical cold even light',K:6500,i:.8,h:.1,dir:'top',m:['wash','tube']},
 {k:['led'],pt:'LED frio',en:'cold LED',K:6800,i:.8,h:.7,dir:'front',m:['point','wash']},
 {k:['ecra','ecran','televisao','tv','telemovel','computador','monitor','screen','phone'],pt:'luz de ecrã, azul e instável',en:'blue screen glow, unstable',K:9500,i:.5,h:.2,dir:'front',m:['point'],f:.35},
 {k:['farol','farois','faroleiro','headlight','lighthouse'],pt:'feixe de farol',en:'sweeping beam of a lighthouse',K:4500,i:.9,h:.8,dir:'side',m:['beam','veil']},
 {k:['holofote','projetor','projector','palco','foco','spot','teatro','stage','ribalta'],pt:'foco de palco, recorte duro',en:'theatre spotlight, hard cut',K:3200,i:1,h:.95,dir:'top',m:['spot']},
 {k:['cinema','sala escura','projecao'],pt:'feixe de projecção numa sala escura',en:'projector beam in a dark room',K:5000,i:.8,h:.7,dir:'back',m:['beam','dust']},
 {k:['flash','disparo'],pt:'flash, frontal e chapado',en:'on-camera flash, flat frontal',K:5600,i:1,h:1,dir:'front',m:['flash']},
 // espaços e matérias
 {k:['janela','window','vidraca','persiana','estore'],pt:'luz de janela, lateral, com recorte',en:'window light, side, with cast frame',K:5200,i:.75,h:.55,dir:'side',m:['window']},
 {k:['fresta','frincha','porta entreaberta','greta','fenda','racha','crack'],pt:'fio de luz por uma fresta',en:'thin blade of light through a gap',K:4500,i:.85,h:.9,dir:'side',m:['slit']},
 {k:['cortina','tule','linho','curtain'],pt:'luz filtrada por cortina',en:'light filtered through a curtain',K:4600,i:.55,h:.05,dir:'side',m:['window','veil']},
 {k:['vitral','vitrais','stained'],pt:'vitral, cor projetada',en:'stained glass, projected colour',col:[220,60,60],col2:[60,90,230],i:.75,h:.6,dir:'side',m:['stained'],s:1},
 {k:['igreja','catedral','capela','mosteiro','church'],pt:'luz de igreja, feixe alto entre a penumbra',en:'church light, high shaft through dimness',K:4000,i:.7,h:.7,dir:'top',m:['beam','dust']},
 {k:['poeira','po','particulas','dust'],pt:'poeira suspensa no feixe',en:'dust suspended in the beam',K:4200,i:.6,h:.6,dir:'side',m:['beam','dust']},
 {k:['fumo','fumaca','smoke','haze'],pt:'fumo, a luz ganha volume',en:'smoke, light gains volume',K:4800,i:.6,h:.5,dir:'back',m:['beam','veil']},
 {k:['agua','mar','rio','lago','piscina','onda','oceano','water','sea'],pt:'luz refletida na água, cáustica',en:'light reflected off water, caustics',K:6000,i:.7,h:.5,dir:'low',m:['shimmer'],s:.8},
 {k:['espelho','reflexo','mirror','reflection'],pt:'reflexo, luz rebatida',en:'mirror reflection, bounced light',K:5500,i:.7,h:.8,dir:'side',m:['open','shimmer']},
 {k:['floresta','arvore','arvores','folhas','bosque','mata','tree','forest','leaves'],pt:'luz coada pelas folhas',en:'dappled light through leaves',col:[200,230,140],i:.7,h:.55,dir:'top',m:['dapple'],s:.8},
 {k:['cozinha','casa','avo','sala','quarto','home','kitchen'],pt:'interior doméstico',en:'domestic interior',K:3200,i:.55,h:.4,dir:'side',m:['open']},
 {k:['sombra','sombras','shadow'],pt:'sombras marcadas',en:'deep defined shadows',i:.4,h:.9,m:[]},
 {k:['penumbra','escuro','escura','dim','obscuro'],pt:'penumbra, quase escuro',en:'near-darkness, low key',i:.2,h:.3,m:[]},
 // qualidades
 {k:['quente','warm','aconchego','calor'],pt:'quente',en:'warm',K:2800,m:[]},
 {k:['fria','frio','cold','cool','gelida'],pt:'fria',en:'cool',K:8500,m:[]},
 {k:['suave','macia','difusa','soft','doce','ternura'],pt:'suave, difusa',en:'soft, diffused',h:.05,m:[]},
 {k:['dura','duro','agressiva','cortante','hard'],pt:'dura, recortada',en:'hard, crisp-edged',h:1,m:[]},
 {k:['rasante','raking'],pt:'rasante',en:'raking',dir:'low',h:.8,m:['wash']},
 {k:['contraluz','contra-luz','backlight','silhueta'],pt:'contraluz, silhueta',en:'backlight, silhouette',dir:'back',i:.85,h:.7,m:['back']},
 {k:['ofuscante','cegante','brilhante','intensa','clarao','brilho'],pt:'intensa, quase ofuscante',en:'intense, near-blinding',i:1,m:['flash']},
 {k:['dourada','ouro','dourado','gold'],pt:'dourada',en:'golden',col:[255,190,90],m:[]},
 {k:['azul','blue'],pt:'azulada',en:'bluish',col:[110,150,255],m:[]},
 {k:['vermelha','vermelho','encarnado','red'],pt:'avermelhada',en:'reddish',col:[235,70,50],m:[]},
 {k:['verde','green'],pt:'esverdeada',en:'greenish',col:[110,220,130],m:[]},
 {k:['tremula','tremer','tremeluz','pisca','flicker'],pt:'tremeluzente',en:'flickering',f:1,m:[]},
 {k:['grao','granulada','pelicula','analogica','film','grain'],pt:'grão de película',en:'heavy film grain',g:1,m:[]},
];

const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const has=(t,k)=>new RegExp('(^|[^a-z])'+k.replace(/[-]/g,'[- ]?')+'([^a-z]|s([^a-z]|$)|$)').test(t);

function kelvin(K){K/=100;let r,g,b;
 if(K<=66){r=255;g=99.47*Math.log(K)-161.12;b=K<=19?0:138.52*Math.log(K-10)-305.04}
 else{r=329.7*Math.pow(K-60,-.1332);g=288.12*Math.pow(K-60,-.0755);b=255}
 return [r,g,b].map(v=>Math.max(0,Math.min(255,v)))}

function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){return()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

function read(p,a,z){
 const parts=[[norm(p),1.6],[norm(a),1.2],[norm(z),1]];
 const hits=[],seen=new Set();
 // expressões de várias palavras primeiro (ex. "fim de tarde" antes de "tarde")
 const order=L.map((e,i)=>[e,i]).sort((x,y)=>Math.max(...y[0].k.map(k=>k.length))-Math.max(...x[0].k.map(k=>k.length)));
 // negações: «sem sombras», «não é quente», «nada de dura» — a palavra negada não conta; algumas viram o contrário
 const OPP={sombra:'suave',sombras:'suave',shadow:'suave',shadows:'suave',dura:'suave',duro:'suave',hard:'suave',suave:'dura',soft:'dura',quente:'fria',warm:'fria',fria:'quente',frio:'quente',cold:'quente',parada:'tremula',parado:'tremula'};
 const unneg=t=>t.replace(/\b(sem|nao|nunca|nenhum|nenhuma|nada de|without|not|never)\s+((?:(?:e|a|o|as|os|um|uma|muito|muita|nada|de|is|it|very)\s+)*)([a-z\-]+)/g,(m,neg,mid,wd)=>' '+(OPP[wd]||'')+' ');
 for(const [txt0,w] of parts){let t=unneg(txt0);
  for(const [e,i] of order){for(const k of e.k){if(has(t,k)){if(!seen.has(i)){seen.add(i);hits.push({e,w})}t=t.replace(new RegExp(k.replace(/[-]/g,'[- ]?'),'g'),' ');break}}}}
 // palavras que o dicionário não conhece (só das duas primeiras respostas)
 const stop=new Set('a o as os um uma de do da dos das e em no na nos nas que com por para sem se como mais muito the of and luz light'.split(' '));
 const unknown=[];
 for(const raw of [p,a]){let t=norm(raw);for(const {e} of hits)for(const k of e.k)t=t.replace(new RegExp(k.replace(/[-]/g,'[- ]?'),'g'),' ');
  t.split(/[^a-z\-]+/).filter(x=>x.length>2&&!stop.has(x)).forEach(x=>{if(!unknown.includes(x))unknown.push(x)})}
 return {hits,unknown}
}

function params(hits,seedText){
 const P={col:null,K:0,Kw:0,i:0,iw:0,h:0,hw:0,dir:{},m:{},g:.35,f:0,s:.85,col2:null};
 const cols=[];
 for(const {e,w} of hits){
  if(e.K){P.K+=e.K*w;P.Kw+=w}
  if(e.col)cols.push([e.col,w]);
  if(e.col2&&!P.col2)P.col2=e.col2;
  if(e.i!=null){P.i+=e.i*w;P.iw+=w}
  if(e.h!=null){P.h+=e.h*w;P.hw+=w}
  if(e.dir)P.dir[e.dir]=(P.dir[e.dir]||0)+w;
  for(const m of e.m)P.m[m]=(P.m[m]||0)+w;
  if(e.g!=null)P.g=Math.max(P.g,e.g);
  if(e.f)P.f=Math.max(P.f,e.f);
  if(e.s!=null)P.s=Math.min(P.s,e.s);
 }
 const R=rng(hash(seedText));
 let base=P.Kw?kelvin(P.K/P.Kw):kelvin(3600+R()*2800);
 if(cols.length){let tw=0,c=[0,0,0];for(const [cc,w] of cols){tw+=w;c=c.map((v,j)=>v+cc[j]*w)}c=c.map(v=>v/tw);
  base=P.Kw?base.map((v,j)=>v*.35+c[j]*.65):c}
 // saturação
 const avg=(base[0]+base[1]+base[2])/3;base=base.map(v=>avg+(v-avg)*Math.max(.25,P.s)*1.15).map(v=>Math.max(0,Math.min(255,v)));
 const dir=Object.entries(P.dir).sort((a,b)=>b[1]-a[1])[0]?.[0]||['side','top','low'][Math.floor(R()*3)];
 let modes=Object.entries(P.m).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 if(!modes.length)modes=[['beam','point','wash','dapple','veil','slit'][Math.floor(R()*6)]];
 modes.sort((a,b)=>(a==='dust')-(b==='dust'));
 return {col:base,col2:P.col2,i:P.iw?P.i/P.iw:.55+R()*.2,h:P.hw?P.h/P.hw:.3+R()*.4,dir,modes:modes.slice(0,3),g:P.g,f:P.f,R,seed:hash(seedText)}
}

/* ---------- desenho ---------- */
const cv=document.getElementById('lab-c'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
const rgba=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
let grainCanvas=null,anim=null,state=null;

function makeGrain(amount,seed){const g=document.createElement('canvas');g.width=W/2;g.height=H/2;const x=g.getContext('2d'),d=x.createImageData(g.width,g.height),R=rng(seed+7);
 for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255*amount*.22}
 x.putImageData(d,0,0);return g}

function anchor(dir,R){switch(dir){
 case'top':return{x:W*(.35+R()*.3),y:-H*.15,ang:Math.PI/2+(R()-.5)*.35};
 case'low':return{x:R()<.5?-W*.1:W*1.1,y:H*(.55+R()*.25),ang:0};
 case'back':return{x:W*(.4+R()*.2),y:H*(.25+R()*.2),ang:Math.PI/2};
 case'front':return{x:W*(.3+R()*.4),y:H*(.45+R()*.2),ang:Math.PI/2};
 default:return{x:R()<.5?-W*.08:W*1.08,y:H*(.1+R()*.3),ang:.5}}}

function draw(t=0){
 const S=state,{col,i,h,dir,modes}=S;const R=rng(S.seed+S.variant*977);
 const fl=S.f?1-S.f*.18*(Math.sin(t*.011)*.5+Math.sin(t*.031+1)*.3+Math.sin(t*.073)*.2):1;
 ctx.globalCompositeOperation='source-over';ctx.filter='none';
 ctx.fillStyle=rgba(col.map(v=>v*.05+6),1);ctx.fillRect(0,0,W,H);
 const OPEN=['window','blinds','dapple','slit','beam','wash','veil'];
 const modesD=[...new Set(modes.map(m=>m==='open'?OPEN[Math.floor(R()*OPEN.length)]:m))];
 const A=anchor(dir,R);let beamPoly=null;const blur=Math.round((1-h)*60);
 ctx.globalCompositeOperation='lighter';
 for(const m of modesD){const k=m===modesD[0]?1:.55;const I=i*k*fl;
  ctx.save();
  if(m==='wash'){const x2=dir==='top'?A.x:W-A.x,y2=dir==='top'?H*1.2:A.y;
   const g=ctx.createLinearGradient(A.x,A.y,x2,y2);g.addColorStop(0,rgba(col,.85*I));g.addColorStop(.15+h*.35,rgba(col,.35*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  if(m==='veil'){ctx.fillStyle=rgba(col.map(v=>v*.8+40),.28*I+.06);ctx.fillRect(0,0,W,H);
   for(let n=0;n<6;n++){const g=ctx.createRadialGradient(R()*W,R()*H,0,R()*W,R()*H,W*(.3+R()*.4));g.addColorStop(0,rgba(col,.12*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}}
  if(m==='point'||m==='neon'){const n=m==='neon'?2:1;
   for(let q=0;q<n;q++){const c=q&&S.col2?S.col2:col;const x=m==='neon'?W*(.3+q*.4+R()*.1):W*(.4+R()*.2),y=H*(.45+R()*.2);
    const g=ctx.createRadialGradient(x,y,0,x,y,W*(.08+.5*I));g.addColorStop(0,rgba(c.map(v=>Math.min(255,v+60)),1*I));g.addColorStop(.06,rgba(c,.8*I));g.addColorStop(.35,rgba(c,.22*I));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    if(m==='neon'){ctx.filter='blur(6px)';ctx.strokeStyle=rgba(c,.9);ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(x-W*.12,y+R()*40-20);ctx.lineTo(x+W*.12,y+R()*40-20);ctx.stroke();ctx.filter='none'}}}
  if(m==='beam'||m==='spot'||m==='slit'||m==='back'){
   ctx.filter=`blur(${m==='slit'?Math.max(2,blur/3):blur}px)`;
   const x=A.x,y=A.y;const spread=m==='slit'?.02:m==='spot'?.13:.09+R()*.08;
   const ang=m==='spot'?Math.PI/2:m==='back'?-Math.PI/2+(R()-.5)*.5:dir==='top'?A.ang:Math.atan2(H*.85-y,W/2-x)+(R()-.5)*.3;
   const len=Math.hypot(W,H)*1.3;
   const g=ctx.createLinearGradient(x,y,x+Math.cos(ang)*len,y+Math.sin(ang)*len);g.addColorStop(0,rgba(col,.9*I));g.addColorStop(.6,rgba(col,.25*I));g.addColorStop(1,rgba(col,0));
   const bp=[[x,y],[x+Math.cos(ang-spread*1.6)*len,y+Math.sin(ang-spread*1.6)*len],[x+Math.cos(ang+spread*1.6)*len,y+Math.sin(ang+spread*1.6)*len]];if(m!=='back')beamPoly=bp;
   ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(ang-spread)*len,y+Math.sin(ang-spread)*len);ctx.lineTo(x+Math.cos(ang+spread)*len,y+Math.sin(ang+spread)*len);ctx.closePath();ctx.fill();
   if(m==='spot'){ctx.filter=`blur(${Math.max(2,blur/2)}px)`;ctx.fillStyle=rgba(col,.55*I);ctx.beginPath();ctx.ellipse(W/2,H*.86,W*.2,H*.06,0,0,7);ctx.fill()}
   if(m==='back'){ctx.filter='blur(30px)';const gg=ctx.createRadialGradient(W/2,H*.4,0,W/2,H*.4,W*.35);gg.addColorStop(0,rgba(col,.9*I));gg.addColorStop(1,rgba(col,0));ctx.fillStyle=gg;ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation='source-over';ctx.filter='blur(3px)';ctx.fillStyle='rgba(6,5,4,.92)';ctx.beginPath();ctx.ellipse(W/2,H*.95,W*.09,H*.45,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(W/2,H*.47,W*.045,0,7);ctx.fill();ctx.globalCompositeOperation='lighter'}}
  if(m==='window'||m==='stained'){ctx.filter=`blur(${blur}px)`;
   // cada janela é diferente: quantos vidros, proporção, onde cai, para que lado se inclina, se sai do quadro
   const left=R()<.5;const nc=1+Math.floor(R()*3),nr=1+Math.floor(R()*3);
   const bw=W*(.16+R()*.3),bh=H*(.3+R()*.5),bx=W*(.05+R()*.75)-bw*.2,by=H*(R()*.45)-H*.05,sk=(left?1:-1)*W*(.04+R()*.25),gap=.006+R()*.014;
   const cols=m==='stained'?[col,S.col2||col,[240,200,60],[60,200,120]]:[col];
   for(let r=0;r<nr;r++)for(let c=0;c<nc;c++){const cc=cols[(r*nc+c)%cols.length];const px=bx+c*bw/nc,py=by+r*bh/nr,pw=bw/nc-W*gap,ph=bh/nr-H*gap*1.5,o=sk*(r/nr),o2=sk*((r+1)/nr);
    ctx.fillStyle=rgba(cc,.75*I);ctx.beginPath();ctx.moveTo(px+o,py);ctx.lineTo(px+pw+o,py);ctx.lineTo(px+pw+o2,py+ph);ctx.lineTo(px+o2,py+ph);ctx.closePath();ctx.fill()}
   ctx.filter='blur(50px)';const g=ctx.createRadialGradient(bx+bw/2,by+bh/2,0,bx+bw/2,by+bh/2,W*.55);g.addColorStop(0,rgba(col,.22*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  if(m==='blinds'){ctx.filter=`blur(${Math.max(2,blur/2)}px)`;
   const n=8+Math.floor(R()*10),x0=W*(R()*.5),w=W*(.35+R()*.45),y0=H*(.05+R()*.3),hh=H*(.4+R()*.45),sk=(R()<.5?1:-1)*W*(.05+R()*.2),dy=hh/n;
   for(let q=0;q<n;q++){const y=y0+q*dy,o=sk*q/n;ctx.fillStyle=rgba(col,(.55+R()*.25)*I);ctx.beginPath();ctx.moveTo(x0+o,y);ctx.lineTo(x0+w+o,y);ctx.lineTo(x0+w+o+sk/n,y+dy*.55);ctx.lineTo(x0+o+sk/n,y+dy*.55);ctx.closePath();ctx.fill()}}
  if(m==='tube'){ctx.filter='blur(14px)';for(let q=0;q<3;q++){ctx.fillStyle=rgba(col,.8*I);ctx.fillRect(W*(.15+q*.27),H*.08,W*.17,H*.025)}
   ctx.filter='blur(40px)';ctx.fillStyle=rgba(col,.2*I);ctx.fillRect(0,0,W,H*.5)}
  if(m==='dapple'){ctx.filter=`blur(${8+blur/2}px)`;for(let n=0;n<70;n++){const x=R()*W,y=R()*H,r=W*(.01+R()*.045);ctx.fillStyle=rgba(col,(.25+R()*.5)*I);ctx.beginPath();ctx.ellipse(x,y,r,r*(.6+R()*.5),R()*3,0,7);ctx.fill()}}
  if(m==='shimmer'){ctx.filter=`blur(${3+blur/5}px)`;ctx.lineWidth=3;for(let n=0;n<55;n++){const y=H*(.2+R()*.75),x=R()*W,w=W*(.05+R()*.2);ctx.strokeStyle=rgba(col,(.2+R()*.5)*I);ctx.beginPath();ctx.moveTo(x,y);
    for(let s=1;s<=8;s++)ctx.lineTo(x+w*s/8,y+Math.sin(s*1.3+n+t*.002)*H*.008);ctx.stroke()}}
  if(m==='rain'){ctx.filter='blur(1px)';ctx.lineWidth=1.5;for(let n=0;n<320;n++){const x=R()*W,y=(R()*H+t*.6*(1+R()))%H;ctx.strokeStyle=rgba(col,.15+R()*.35*I);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-4,y+H*.03);ctx.stroke()}}
  if(m==='dust'){ctx.filter='none';if(beamPoly){ctx.beginPath();ctx.moveTo(...beamPoly[0]);ctx.lineTo(...beamPoly[1]);ctx.lineTo(...beamPoly[2]);ctx.closePath();ctx.clip()}for(let n=0;n<(beamPoly?520:260);n++){const x=(beamPoly?W*R():W*(.25+R()*.5))+Math.sin(t*.0007+n)*8,y=R()*H+Math.cos(t*.0005+n)*8,r=R()*2.4+.4;ctx.fillStyle=rgba(col.map(v=>Math.min(255,v+50)),.25+R()*.6*I);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}}
  if(m==='flash'){ctx.filter='blur(40px)';const g=ctx.createRadialGradient(W/2,H*.45,0,W/2,H*.45,W*.7);g.addColorStop(0,rgba([255,255,255],.95*I));g.addColorStop(.3,rgba(col,.5*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  ctx.restore()}
 // vinheta, grão
 ctx.globalCompositeOperation='source-over';ctx.filter='none';
 const v=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.65)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
 ctx.globalCompositeOperation='overlay';ctx.drawImage(grainCanvas,0,0,W,H);ctx.globalCompositeOperation='source-over';
}

function loop(t){draw(t);anim=requestAnimationFrame(loop)}

/* ---------- prompt ---------- */
function prompts(hits,unknown,p,a,z){
 const pt=hits.map(h=>h.e.pt),en=hits.map(h=>h.e.en);
 const quote=[p,a].filter(Boolean).join(' / ');
 const extraPT=unknown.length?` Palavras da pessoa: ${unknown.join(', ')}.`:'';
 const extraEN=unknown.length?` Keywords from the viewer: ${unknown.join(', ')}.`:'';
 const zPT=z?` Sem palavras: «${z}».`:'',zEN=z?` Described without words as: "${z}".`:'';
 return{
  pt:`Fotograma de cinema, estudo de luz${pt.length?': '+pt.join(', '):''}. A partir de «${quote||z}».${zPT}${extraPT} Composição contida, película 35mm, grão natural, sem texto.`,
  en:`Cinematic still, a study of light${en.length?': '+en.join(', '):''}. Inspired by the words "${quote||z}".${zEN}${extraEN} Restrained composition, 35mm film, natural grain, no text.`}
}


/* ---------- palavras ensinadas pelo público ---------- */
const TEACH={temp:{quente:{K:2800},neutra:{K:4600},fria:{K:8200}},
 qual:{suave:{h:.08,m:['veil']},dura:{h:.95,m:['beam']}},
 dir:{'de cima':{dir:'top',m:['beam']},'de lado':{dir:'side',m:['open']},'de baixo':{dir:'low',m:['wash']},'de trás':{dir:'back',m:['back']},'de frente':{dir:'front',m:['point']}},
 mov:{parada:{},'a tremer':{f:1}}};
function teachEntry(w){const shown=w.display||w.word;const e={k:[norm(w.word)],pt:shown+' (definida pelo público)',en:shown+' (as defined by a visitor)',m:[]};
 for(const key of ['temp','qual','dir','mov']){const t=TEACH[key][w[key]];if(!t)continue;for(const [p,v] of Object.entries(t)){if(p==='m')e.m.push(...v);else e[p]=v}}
 const d=[w.temp,w.qual,w.dir,w.mov].filter(Boolean);if(d.length)e.pt=shown+' — '+d.join(', ');
 return e}
function addApproved(list){for(const w of list||[]){const k=norm(w.word||'').trim();if(!k||L.some(e=>e.k.includes(k)))continue;L.push(teachEntry(w))}}
