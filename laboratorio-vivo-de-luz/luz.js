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
 {k:['noite','night','escuridao'],pt:'noite, luz escassa',en:'night, scarce light',K:9000,i:.15,h:.3,dir:'top',m:['wash','night']},
 {k:['lua','luar','moon'],pt:'luar prateado, suave',en:'silver moonlight, soft',K:8500,i:.3,h:.4,dir:'side',m:['wash','open'],s:.4},
 // meteorologia
 {k:['nevoeiro','neblina','bruma','nevoa','fog','mist','cacimba'],pt:'nevoeiro, luz difusa sem sombras',en:'fog, shadowless diffuse light',K:6200,i:.55,h:0,dir:'front',m:['veil','haze'],s:.3},
 {k:['nublado','nuvem','nuvens','encoberto','cloud','overcast'],pt:'céu encoberto, luz suave e envolvente',en:'overcast sky, soft wraparound light',K:6500,i:.55,h:.05,dir:'top',m:['wash'],s:.5},
 {k:['chuva','chover','molhado','rain'],pt:'chuva, reflexos molhados',en:'rain, wet reflections',K:7000,i:.4,h:.3,dir:'top',m:['rain','shimmer'],g:.6},
 {k:['neve','gelo','snow','ice'],pt:'luz de neve, branca e rebatida',en:'snow light, white bounce, high key',K:7500,i:.9,h:.1,dir:'front',m:['wash','veil'],s:.2},
 {k:['relampago','trovoada','tempestade','raio','storm','lightning'],pt:'relâmpago, clarão súbito',en:'lightning flash, sudden burst',K:9500,i:1,h:1,dir:'top',m:['flash']},
 {k:['sol','solar','sun','ensolarado'],pt:'sol direto',en:'direct sunlight',K:5200,i:.9,h:.85,dir:'side',m:['wash','beam']},
 // fontes artificiais
 {k:['vela','velas','candle','pavio'],pt:'luz de vela, pontual e tremeluzente',en:'candlelight, single flickering point source',K:1850,i:.6,h:.3,dir:'front',m:['flame'],f:1},
 {k:['fogo','lareira','fogueira','chama','brasa','fire','flame'],pt:'luz de fogo, laranja e viva',en:'firelight, live orange glow',K:1700,i:.8,h:.35,dir:'low',m:['flame','wash'],f:.8},
 {k:['candeeiro','lampada','abajur','lamparina','lamp','bulb'],pt:'candeeiro de casa, tungsténio quente',en:'household tungsten lamp, warm',K:2700,i:.6,h:.45,dir:'front',m:['point']},
 {k:['rua','sodio','iluminacao publica','streetlight','poste'],pt:'iluminação pública de sódio',en:'sodium-vapour streetlight',col:[255,150,40],i:.6,h:.6,dir:'top',m:['beam','city']},
 {k:['neon','neons'],pt:'néon saturado',en:'saturated neon',col:[255,40,170],col2:[40,220,255],i:.75,h:.5,dir:'front',m:['neon','city'],s:1},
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
 {k:['agua','mar','rio','lago','piscina','onda','oceano','water','sea'],pt:'luz refletida na água, cáustica',en:'light reflected off water, caustics',K:6000,i:.7,h:.5,dir:'low',m:['water','shimmer'],s:.8},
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
 {k:['laranja','alaranjada','alaranjado','orange'],pt:'alaranjada',en:'orange',col:[255,140,50],m:[]},
 {k:['amarela','amarelo','amarelada','yellow'],pt:'amarelada',en:'yellowish',col:[255,215,80],m:[]},
 {k:['ambar','amber'],pt:'âmbar',en:'amber',col:[255,165,60],m:[]},
 {k:['roxa','roxo','violeta','lilas','purpura','purple','violet'],pt:'violeta',en:'violet',col:[160,90,230],m:[]},
 {k:['rosa','rosada','cor-de-rosa','pink'],pt:'rosada',en:'pinkish',col:[255,130,180],m:[]},
 {k:['branca','branco','white'],pt:'branca',en:'white',col:[245,245,245],m:[]},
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
 // cores ditas pela pessoa (azul, laranja…) mandam sobre as cores sugeridas por outras palavras;
 // se disse duas, a segunda vem do outro lado, em vez de se misturarem
 const named=hits.filter(({e})=>e.col&&!e.K&&!e.m.length&&!e.col2).map(({e,w})=>[e.col,w]);
 if(named.length){cols.length=0;cols.push(named[0]);if(named.length>1)P.col2=named[1][0]}
 if(cols.length){let tw=0,c=[0,0,0];for(const [cc,w] of cols){tw+=w;c=c.map((v,j)=>v+cc[j]*w)}c=c.map(v=>v/tw);
  base=P.Kw?base.map((v,j)=>v*.15+c[j]*.85):c}
 // saturação
 const avg=(base[0]+base[1]+base[2])/3;base=base.map(v=>avg+(v-avg)*Math.max(.25,P.s)*1.15).map(v=>Math.max(0,Math.min(255,v)));
 const dir=Object.entries(P.dir).sort((a,b)=>b[1]-a[1])[0]?.[0]||['side','top','low'][Math.floor(R()*3)];
 let modes=Object.entries(P.m).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 const free=!modes.length;if(free)modes=['free'];
 modes.sort((a,b)=>(a==='dust')-(b==='dust'));
 return {col:base,col2:P.col2,i:P.iw?P.i/P.iw:.55+R()*.2,h:P.hw?P.h/P.hw:.3+R()*.4,dir,modes:modes.slice(0,3),free,g:P.g,f:P.f,R,seed:hash(seedText)}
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

/* ---------- composição: cada luz é nova ----------
 Famílias: uma palavra pede uma família, e a forma concreta sorteia-se de cada vez.
 Na página do laboratório (S.fresh) junta-se um sal aleatório e a memória das últimas luzes,
 para que a mesma forma não saia duas vezes seguidas. No dicionário a luz de cada palavra fica estável. */
const FAM={
 open:['window','blinds','dapple','slit','beam','door','lattice','reflex','columns','wash','veil'],
 free:['beam','point','wash','dapple','veil','slit','door','columns','caustic','bokeh','horizon','halo','lattice','prism','haze','reflex'],
 water:['caustic','reflex','shimmer'],
 flame:['candles','point','halo'],
 city:['bokeh','point','flare','horizon'],
 night:['bokeh','horizon','halo','veil','point'],
 haze:['haze','veil']};
const ACC=['dust','bokeh','flare','prism','halo','haze','caustic','dapple','candles','horizon','columns','reflex'];
function compose(S){
 const key=S.seed+':'+S.variant;if(S.comp&&S.comp.key===key)return S.comp;
 const salt=S.fresh?Math.floor(Math.random()*1e9):0,R=rng(S.seed+S.variant*977+salt+13);
 let hist=[];if(S.fresh)try{hist=JSON.parse(localStorage.getItem('pc-luz-hist')||'[]')}catch(_){}
 const pick=a=>{const ok=a.filter(x=>!hist.includes(x));const b=ok.length?ok:a;return b[Math.floor(R()*b.length)]};
 let ms=[];for(const m of S.modes){const r=FAM[m]?pick(FAM[m].filter(x=>!ms.includes(x))):m;if(!ms.includes(r))ms.push(r)}
 // um acento: um segundo gesto que muda o desenho sem trair as palavras
 if(S.fresh&&ms.length<3&&R()<(ms.length<2?.85:.5)){const a=pick(ACC.filter(x=>!ms.includes(x)));if(a)ms.push(a)}
 ms.sort((a,b)=>(a==='dust')-(b==='dust'));
 if(S.fresh){hist=[...ms.filter(x=>!['wash','veil','dust'].includes(x)),...hist].slice(0,7);try{localStorage.setItem('pc-luz-hist',JSON.stringify(hist))}catch(_){}}
 return S.comp={key,salt,modes:ms}}


/* ---------- só a luz (laboratório): sem objetos e sem efeitos ----------
 A luz é desenhada apenas com o que a pessoa escreveu: cor, direção, intensidade e dureza.
 Luz dura = limite nítido entre luz e sombra; luz suave = passagem gradual. */
function drawPure(S){
 const col=S.col||[255,240,220],I=Math.max(.08,Math.min(1,S.i==null?.6:S.i)),h=Math.max(0,Math.min(1,S.h==null?.5:S.h)),dir=S.dir||'side';
 const R=rng((S.seed||1)+(S.variant||0)*977),flip=R()<.5?1:-1;
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';ctx.filter='none';ctx.globalAlpha=1;
 ctx.fillStyle=rgba(col.map(v=>v*.035+5),1);ctx.fillRect(0,0,W,H);
 ctx.globalCompositeOperation='lighter';
 // de onde vem a luz
 let sx,sy,ex,ey;
 if(dir==='top'){sx=W*(.5+flip*(.05+R()*.15));sy=-H*.35;ex=sx+flip*W*.1;ey=H*1.1}
 else if(dir==='low'){sx=flip>0?-W*.25:W*1.25;sy=H*(.7+R()*.15);ex=W-sx;ey=H*(.45+R()*.1)}
 else if(dir==='back'){sx=W*(.45+R()*.1);sy=H*(.4+R()*.1);ex=sx;ey=H*1.2}
 else if(dir==='front'){sx=W*(.45+R()*.1);sy=H*(.45+R()*.1);ex=sx;ey=sy}
 else {sx=flip>0?-W*.2:W*1.2;sy=H*(.15+R()*.25);ex=W-sx;ey=H*(.7+R()*.2)}
 const reach=Math.hypot(W,H)*(.55+I*.6);
 // 1) a luz que enche o espaço (mais larga quanto mais suave)
 const soft=1-h;
 if(dir==='front'||dir==='back'){
  const g=ctx.createRadialGradient(sx,sy,0,sx,sy,reach*(.6+soft*.6));
  g.addColorStop(0,rgba(col,(dir==='back'?.95:.7)*I));g.addColorStop(.25+soft*.3,rgba(col,.3*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 }else{
  const g=ctx.createRadialGradient(sx,sy,0,sx,sy,reach);
  g.addColorStop(0,rgba(col,.75*I));g.addColorStop(.2+soft*.35,rgba(col,.32*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 }
 // 2) a fronteira entre luz e sombra: nítida se a luz é dura, desfeita se é suave
 if(dir!=='front'){
  const ang=Math.atan2(ey-sy,ex-sx),nx=-Math.sin(ang),ny=Math.cos(ang),side=(R()<.5?1:-1);
  const off=(.08+R()*.18)*Math.min(W,H)*side,L=Math.hypot(W,H)*3,cx=(sx+ex)/2+nx*off,cy=(sy+ey)/2+ny*off;
  ctx.filter=`blur(${Math.round(2+soft*soft*90)}px)`;
  ctx.beginPath();ctx.moveTo(cx-Math.cos(ang)*L,cy-Math.sin(ang)*L);ctx.lineTo(cx+Math.cos(ang)*L,cy+Math.sin(ang)*L);
  ctx.lineTo(cx+Math.cos(ang)*L-nx*side*L,cy+Math.sin(ang)*L-ny*side*L);ctx.lineTo(cx-Math.cos(ang)*L-nx*side*L,cy-Math.sin(ang)*L-ny*side*L);ctx.closePath();
  const g2=ctx.createRadialGradient(sx,sy,0,sx,sy,reach*1.1);g2.addColorStop(0,rgba(col,(.35+h*.4)*I));g2.addColorStop(1,rgba(col,0));ctx.fillStyle=g2;ctx.fill();ctx.filter='none';
 }
 // 3) uma segunda cor, se a pessoa a nomeou: vem do lado oposto, mais fraca
 if(S.col2){const x2=W-sx,y2=dir==='top'?H*1.2:sy;const g=ctx.createRadialGradient(x2,y2,0,x2,y2,reach*.8);const I2=Math.max(.45,I);g.addColorStop(0,rgba(S.col2,.8*I2));g.addColorStop(.4,rgba(S.col2,.3*I2));g.addColorStop(1,rgba(S.col2,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 ctx.restore()}

function draw(t=0){
 if(state&&state.pure){drawPure(state);return}
 const S=state,{col,i,h,dir}=S;const C0=compose(S);const R=rng(S.seed+S.variant*977+C0.salt);
 const fl=S.f?1-S.f*.18*(Math.sin(t*.011)*.5+Math.sin(t*.031+1)*.3+Math.sin(t*.073)*.2):1;
 ctx.globalCompositeOperation='source-over';ctx.filter='none';
 ctx.fillStyle=rgba(col.map(v=>v*.05+6),1);ctx.fillRect(0,0,W,H);
 const C=compose(S);const modesD=C.modes;
 const A=anchor(dir,R);let beamPoly=null;const blur=Math.round((1-h)*60);
 ctx.globalCompositeOperation='lighter';
 const tt=S.anim?t:0,br=S.anim?1+.1*Math.sin(tt*.0009):1;
 for(const m of modesD){const k=m===modesD[0]?1:.55;const I=i*k*fl*br;
  ctx.save();
  if(m==='wash'){const x2=dir==='top'?A.x:W-A.x,y2=dir==='top'?H*1.2:A.y;
   const g=ctx.createLinearGradient(A.x,A.y,x2,y2);g.addColorStop(0,rgba(col,.85*I));g.addColorStop(.15+h*.35,rgba(col,.35*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  if(m==='veil'){ctx.fillStyle=rgba(col.map(v=>v*.8+40),.28*I+.06);ctx.fillRect(0,0,W,H);
   for(let n=0;n<6;n++){const vx=R()*W,vy=R()*H,g=ctx.createRadialGradient(vx,vy,0,vx,vy,W*(.3+R()*.4));g.addColorStop(0,rgba(col,.12*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}}
  if(m==='point'||m==='neon'){const n=m==='neon'?2:1;
   for(let q=0;q<n;q++){const c=q&&S.col2?S.col2:col;const x=(m==='neon'?W*(.2+q*.45+R()*.15):W*(.2+R()*.6))+Math.sin(tt*.0004+q)*W*.02,y=H*(.25+R()*.5);
    const g=ctx.createRadialGradient(x,y,0,x,y,W*(.05+(.25+R()*.4)*I));g.addColorStop(0,rgba(c.map(v=>Math.min(255,v+60)),1*I));g.addColorStop(.06,rgba(c,.8*I));g.addColorStop(.35,rgba(c,.22*I));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    if(m==='neon'){ctx.filter='blur(6px)';ctx.strokeStyle=rgba(c,.9);ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(x-W*.12,y+R()*40-20);ctx.lineTo(x+W*.12,y+R()*40-20);ctx.stroke();ctx.filter='none'}}}
  if(m==='beam'||m==='spot'||m==='slit'||m==='back'){
   ctx.filter=`blur(${m==='slit'?Math.max(2,blur/3):blur}px)`;
   const nb=m==='beam'?1+Math.floor(R()*R()*4):m==='slit'?1+Math.floor(R()*2):1,fan=R()<.5;
   const len=Math.hypot(W,H)*1.3;const tx=W*(.15+R()*.7),ty=H*(.45+R()*.55);
   for(let b=0;b<nb;b++){
   const x=A.x+(fan?0:(b-(nb-1)/2)*W*(.05+R()*.08)),y=A.y+(fan?0:(b-(nb-1)/2)*H*(.04+R()*.05));
   const spread=m==='slit'?.006+R()*.03:m==='spot'?.08+R()*.1:(.03+R()*.14)/Math.sqrt(nb);
   const ang=(m==='spot'?Math.PI/2+(R()-.5)*.3:m==='back'?-Math.PI/2+(R()-.5)*.5:dir==='top'?A.ang+(R()-.5)*.5:Math.atan2(ty-y,tx-x)+(R()-.5)*.25)+Math.sin(tt*.00025+b*1.7)*.07+(fan?(b-(nb-1)/2)*(.08+R()*.12):0);
   const fall=.3+R()*.5;
   const g=ctx.createLinearGradient(x,y,x+Math.cos(ang)*len,y+Math.sin(ang)*len);g.addColorStop(0,rgba(col,.9*I));g.addColorStop(fall,rgba(col,.25*I));g.addColorStop(1,rgba(col,0));
   const bp=[[x,y],[x+Math.cos(ang-spread*1.6)*len,y+Math.sin(ang-spread*1.6)*len],[x+Math.cos(ang+spread*1.6)*len,y+Math.sin(ang+spread*1.6)*len]];if(m!=='back'&&!beamPoly)beamPoly=bp;
   ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(ang-spread)*len,y+Math.sin(ang-spread)*len);ctx.lineTo(x+Math.cos(ang+spread)*len,y+Math.sin(ang+spread)*len);ctx.closePath();ctx.fill()}
   const x=A.x,y=A.y;
   if(m==='spot'){ctx.filter=`blur(${Math.max(2,blur/2)}px)`;ctx.fillStyle=rgba(col,.55*I);ctx.beginPath();ctx.ellipse(W*(.3+R()*.4),H*(.8+R()*.1),W*(.12+R()*.15),H*(.04+R()*.04),0,0,7);ctx.fill()}
   if(m==='back'){ctx.filter='blur(30px)';const gg=ctx.createRadialGradient(W/2,H*.4,0,W/2,H*.4,W*.35);gg.addColorStop(0,rgba(col,.9*I));gg.addColorStop(1,rgba(col,0));ctx.fillStyle=gg;ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation='source-over';ctx.filter='blur(3px)';ctx.fillStyle='rgba(6,5,4,.92)';ctx.beginPath();ctx.ellipse(W/2,H*.95,W*.09,H*.45,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(W/2,H*.47,W*.045,0,7);ctx.fill();ctx.globalCompositeOperation='lighter'}}
  if(m==='window'||m==='stained'){ctx.filter=`blur(${blur}px)`;
   // cada janela é diferente: quantos vidros, proporção, onde cai, para que lado se inclina, se sai do quadro
   const left=R()<.5;const nc=1+Math.floor(R()*3),nr=1+Math.floor(R()*3);
   const bw=W*(.16+R()*.3),bh=H*(.3+R()*.5),bx=W*(.05+R()*.75)-bw*.2+Math.sin(tt*.0002)*W*.06,by=H*(R()*.45)-H*.05,sk=(left?1:-1)*W*(.04+R()*.25),gap=.006+R()*.014;
   const cols=m==='stained'?[col,S.col2||col,[240,200,60],[60,200,120]]:[col];
   for(let r=0;r<nr;r++)for(let c=0;c<nc;c++){const cc=cols[(r*nc+c)%cols.length];const px=bx+c*bw/nc,py=by+r*bh/nr,pw=bw/nc-W*gap,ph=bh/nr-H*gap*1.5,o=sk*(r/nr),o2=sk*((r+1)/nr);
    ctx.fillStyle=rgba(cc,.75*I);ctx.beginPath();ctx.moveTo(px+o,py);ctx.lineTo(px+pw+o,py);ctx.lineTo(px+pw+o2,py+ph);ctx.lineTo(px+o2,py+ph);ctx.closePath();ctx.fill()}
   ctx.filter='blur(50px)';const g=ctx.createRadialGradient(bx+bw/2,by+bh/2,0,bx+bw/2,by+bh/2,W*.55);g.addColorStop(0,rgba(col,.22*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  if(m==='blinds'){ctx.filter=`blur(${Math.max(2,blur/2)}px)`;
   const n=8+Math.floor(R()*10),x0=W*(R()*.5)+Math.sin(tt*.0002)*W*.05,w=W*(.35+R()*.45),y0=H*(.05+R()*.3),hh=H*(.4+R()*.45),sk=(R()<.5?1:-1)*W*(.05+R()*.2),dy=hh/n;
   for(let q=0;q<n;q++){const y=y0+q*dy,o=sk*q/n;ctx.fillStyle=rgba(col,(.55+R()*.25)*I);ctx.beginPath();ctx.moveTo(x0+o,y);ctx.lineTo(x0+w+o,y);ctx.lineTo(x0+w+o+sk/n,y+dy*.55);ctx.lineTo(x0+o+sk/n,y+dy*.55);ctx.closePath();ctx.fill()}}
  if(m==='door'){ctx.filter=`blur(${Math.max(3,blur/2)}px)`;// porta entreaberta: um rasgo alto que se estende no chão
   const x=W*(.1+R()*.7),w=W*(.04+R()*.12)*(1+.35*Math.sin(tt*.0005)),y0=H*(.25+R()*.25),sk=(R()<.5?-1:1)*W*(.1+R()*.35),wid=1.6+R()*2.5;
   const g=ctx.createLinearGradient(0,y0,0,H);g.addColorStop(0,rgba(col,.85*I));g.addColorStop(1,rgba(col,.25*I));ctx.fillStyle=g;
   ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x+w,y0);ctx.lineTo(x+w*wid+sk,H*1.05);ctx.lineTo(x+sk,H*1.05);ctx.closePath();ctx.fill()}
  if(m==='lattice'){ctx.filter=`blur(${Math.max(2,blur/3)}px)`;// treliça, gelosia, rede
   const cx=W*(.2+R()*.6),cy=H*(.25+R()*.5),rx=W*(.15+R()*.2),ry=H*(.15+R()*.25),cell=W*(.018+R()*.03),rot=(R()-.5)*1.4,diam=R()<.5;
   ctx.translate(cx,cy);ctx.rotate(rot+Math.sin(tt*.0003)*.08);if(diam)ctx.rotate(Math.PI/4);
   for(let gx=-rx;gx<rx;gx+=cell)for(let gy=-ry;gy<ry;gy+=cell){const d=(gx*gx)/(rx*rx)+(gy*gy)/(ry*ry);if(d>1)continue;ctx.fillStyle=rgba(col,(1-d)*.85*I);ctx.fillRect(gx,gy,cell*.62,cell*.62)}}
  if(m==='columns'){ctx.filter=`blur(${Math.max(4,blur/2)}px)`;// luz entre colunas, troncos, grades
   const n=3+Math.floor(R()*7),sk=(R()-.5)*W*.5+Math.sin(tt*.00022)*W*.06,x0=R()*W*.3,step=W*(.6+R()*.4)/n;
   for(let q=0;q<n;q++){if(R()<.2)continue;const x=x0+q*step,w=step*(.15+R()*.45);const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,rgba(col,.15*I));g.addColorStop(.5+R()*.3,rgba(col,.7*I));g.addColorStop(1,rgba(col,.1*I));ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+w,0);ctx.lineTo(x+w+sk,H);ctx.lineTo(x+sk,H);ctx.closePath();ctx.fill()}}
  if(m==='caustic'){ctx.filter=`blur(${1.5+blur/10}px)`;// rede de luz da água: células tortas que se tocam
   const top=R()<.5,y0=top?-H*.05:H*(.45+R()*.15),hh=H*(.35+R()*.25),cell=W*(.035+R()*.05);ctx.lineWidth=1.2+R()*2.5;
   for(let gy=y0;gy<y0+hh;gy+=cell*.8)for(let gx=-cell;gx<W+cell;gx+=cell){const fade=1-Math.abs((gy-y0)/hh-.5)*2;
    const x=gx+(R()-.5)*cell*.7+Math.sin(t*.0013+gy*.05)*cell*.15,y=gy+(R()-.5)*cell*.5+Math.cos(t*.0011+gx*.05)*cell*.12;
    ctx.strokeStyle=rgba(col.map(v=>Math.min(255,v+50)),(.2+R()*.45)*fade*I);ctx.beginPath();ctx.ellipse(x,y,cell*(.45+R()*.25),cell*(.3+R()*.2)*(top?.7:.55),(R()-.5)*.8,0,7);ctx.stroke()}}
  if(m==='reflex'){ctx.filter=`blur(${4+blur/4}px)`;// reflexo de água ou vidro no teto
   const cx=W*(.2+R()*.6),cy=H*(.08+R()*.35),rw=W*(.12+R()*.2),rh=H*(.04+R()*.08);
   for(let n=0;n<14;n++){ctx.fillStyle=rgba(col.map(v=>Math.min(255,v+30)),(.12+R()*.25)*I);ctx.beginPath();ctx.ellipse(cx+(R()-.5)*rw+Math.sin(t*.002+n)*6,cy+(n-7)*rh*.18,rw*(.3+R()*.7),rh*(.1+R()*.25),0,0,7);ctx.fill()}}
  if(m==='bokeh'){const n=10+Math.floor(R()*40),big=R()<.5;// luzes desfocadas ao longe
   for(let q=0;q<n;q++){const c=S.col2&&R()<.4?S.col2:col.map(v=>Math.min(255,Math.max(0,v+(R()-.5)*90)));const x=R()*W+tt*.004*((q%3)-1),y=H*(big?R():.3+R()*.4)+Math.sin(tt*.0006+q)*H*.01,r=W*(big?.03+R()*.07:.008+R()*.025);
    ctx.filter=`blur(${R()<.5?1:4}px)`;ctx.fillStyle=rgba(c,(.12+R()*.35)*I);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}}
  if(m==='flare'){ctx.filter='blur(3px)';const x=W*(.15+R()*.7),y=H*(.2+R()*.5);// risco anamórfico e fantasmas
   const g=ctx.createLinearGradient(0,y,W,y);g.addColorStop(0,rgba(col,0));g.addColorStop(x/W,rgba(col.map(v=>Math.min(255,v+60)),.8*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,y-H*.006,W,H*.012);
   ctx.filter='blur(6px)';for(let q=1;q<5;q++){const u=q*(.2+R()*.15);ctx.fillStyle=rgba(col,(.06+R()*.12)*I);ctx.beginPath();ctx.arc(x+(W/2-x)*u*2,y+(H/2-y)*u*2,W*(.01+R()*.04),0,7);ctx.fill()}}
  if(m==='prism'){ctx.filter=`blur(${4+blur/5}px)`;// um arco-íris pousado
   const x=W*(.1+R()*.6)+Math.sin(tt*.0003)*W*.05,y=H*(.2+R()*.6),w=W*(.25+R()*.4),hh=H*(.02+R()*.05),rot=(R()-.5)*1.2;ctx.translate(x,y);ctx.rotate(rot);
   const g=ctx.createLinearGradient(0,-hh,0,hh);['#ff3030','#ffa020','#ffff40','#40ff60','#30a0ff','#8040ff'].forEach((c,j)=>g.addColorStop(j/5,c));ctx.globalAlpha=.55*I;ctx.fillStyle=g;ctx.fillRect(0,-hh,w,hh*2)}
  if(m==='halo'){const x=W*(.25+R()*.5),y=H*(.25+R()*.45),r=W*(.06+R()*.16)*(1+.08*Math.sin(tt*.0012));ctx.filter=`blur(${6+R()*14}px)`;ctx.lineWidth=W*(.006+R()*.02);ctx.strokeStyle=rgba(col,.6*I);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke()}
  if(m==='haze'){ctx.filter='blur(30px)';for(let n=0;n<5;n++){const y=H*(.2+R()*.7),hh=H*(.05+R()*.15);ctx.fillStyle=rgba(col.map(v=>v*.7+50),(.06+R()*.12)*(.5+I));ctx.fillRect(-W*.1,y+Math.sin(t*.0004+n)*10,W*1.2,hh)}}
  if(m==='horizon'){const y=H*(.35+R()*.5);ctx.filter='blur(24px)';const g=ctx.createLinearGradient(0,y-H*.2,0,y+H*.05);g.addColorStop(0,rgba(col,0));g.addColorStop(.85,rgba(col,.5*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,y-H*.2,W,H*.25);
   ctx.filter='blur(2px)';ctx.fillStyle=rgba(col.map(v=>Math.min(255,v+60)),.7*I);ctx.fillRect(0,y,W,1.5+R()*3)}
  if(m==='candles'){const n=2+Math.floor(R()*7),y0=H*(.5+R()*.3);for(let q=0;q<n;q++){const x=W*(.15+R()*.7),y=y0+(R()-.5)*H*.15,ff=1-.25*Math.abs(Math.sin(t*.013+q*2.1)),r=W*(.05+R()*.1)*ff;
    const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col.map(v=>Math.min(255,v+80)),.9*I));g.addColorStop(.12,rgba(col,.5*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}}
  if(m==='tube'){ctx.filter='blur(14px)';for(let q=0;q<3;q++){ctx.fillStyle=rgba(col,.8*I);ctx.fillRect(W*(.15+q*.27),H*.08,W*.17,H*.025)}
   ctx.filter='blur(40px)';ctx.fillStyle=rgba(col,.2*I);ctx.fillRect(0,0,W,H*.5)}
  if(m==='dapple'){ctx.filter=`blur(${8+blur/2}px)`;for(let n=0;n<70;n++){const x=R()*W+Math.sin(tt*.0011+n)*W*.012,y=R()*H+Math.cos(tt*.0009+n*1.3)*H*.01,r=W*(.01+R()*.045);ctx.fillStyle=rgba(col,(.25+R()*.5)*I);ctx.beginPath();ctx.ellipse(x,y,r,r*(.6+R()*.5),R()*3,0,7);ctx.fill()}}
  if(m==='shimmer'){ctx.filter=`blur(${3+blur/5}px)`;ctx.lineWidth=3;for(let n=0;n<55;n++){const y=H*(.2+R()*.75),x=R()*W,w=W*(.05+R()*.2);ctx.strokeStyle=rgba(col,(.2+R()*.5)*I);ctx.beginPath();ctx.moveTo(x,y);
    for(let s=1;s<=8;s++)ctx.lineTo(x+w*s/8,y+Math.sin(s*1.3+n+t*.002)*H*.008);ctx.stroke()}}
  if(m==='rain'){ctx.filter='blur(1px)';ctx.lineWidth=1.5;for(let n=0;n<320;n++){const x=R()*W,y=(R()*H+t*.6*(1+R()))%H;ctx.strokeStyle=rgba(col,.15+R()*.35*I);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-4,y+H*.03);ctx.stroke()}}
  if(m==='dust'){ctx.filter='none';if(beamPoly){ctx.beginPath();ctx.moveTo(...beamPoly[0]);ctx.lineTo(...beamPoly[1]);ctx.lineTo(...beamPoly[2]);ctx.closePath();ctx.clip()}for(let n=0;n<(beamPoly?520:260);n++){const x=(beamPoly?W*R():W*(.25+R()*.5))+Math.sin(t*.0007+n)*8,y=R()*H+Math.cos(t*.0005+n)*8,r=R()*2.4+.4;ctx.fillStyle=rgba(col.map(v=>Math.min(255,v+50)),.25+R()*.6*I);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}}
  if(m==='flash'){ctx.filter='blur(40px)';const g=ctx.createRadialGradient(W/2,H*.45,0,W/2,H*.45,W*.7);g.addColorStop(0,rgba([255,255,255],.95*I));g.addColorStop(.3,rgba(col,.5*I));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  ctx.restore()}
 if(S.sobre&&S.sobre!=='nada')drawSubject(S,R,A,tt);
 // vinheta, grão
 ctx.globalCompositeOperation='source-over';ctx.filter='none';
 const v=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.65)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
 ctx.globalCompositeOperation='overlay';ctx.drawImage(grainCanvas,0,0,W,H);ctx.globalCompositeOperation='source-over';
}

/* ---------- sobre o quê cai a luz ----------
 O objeto é uma silhueta que recebe a própria luz desenhada (as janelas, as folhas, os feixes caem nele),
 com um lado na sombra e uma sombra projetada na parede, para o lado contrário à luz. */
const SUBJ={nada:['nada','nothing'],canto:['um canto de sala','a room corner'],rosto:['um rosto','a face'],figura:['uma figura','a figure'],cadeira:['uma cadeira','a chair'],mesa:['uma mesa','a table'],jarra:['uma jarra com flores','a vase of flowers'],planta:['uma planta','a plant'],escadas:['umas escadas','a staircase']};
const SUBJ_W={rosto:['rosto','cara','face','retrato','olhos','pele','portrait','skin'],figura:['figura','corpo','pessoa','alguem','ela','ele','mulher','homem','crianca','body','person','someone','woman','man'],cadeira:['cadeira','chair','banco'],mesa:['mesa','table','secretaria'],jarra:['jarra','vaso','flores','flor','vase','flowers'],planta:['planta','plantas','plant','vaso de'],escadas:['escada','escadas','degraus','stairs','staircase'],canto:['parede','canto','sala','quarto','wall','corner','room']};
function subjectFromText(txt){const t=' '+norm(txt||'')+' ';for(const [k,ws] of Object.entries(SUBJ_W))if(ws.some(w=>t.includes(' '+w+' ')))return k;return ''}
let _sc=null;const off=()=>{if(!_sc){_sc=[0,1,2].map(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c})}return _sc};
function subjectParts(kind,R){const P=[];const fy=H*(.84+R()*.08),cx=W*(.3+R()*.4),sc=H*(.55+R()*.25),f=R()<.5?1:-1;
 const rect=(x,y,w,h)=>{const p=new Path2D();p.rect(x,y,w,h);P.push(p)};
 const ell=(x,y,rx,ry,a=0)=>{const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,7);P.push(p)};
 switch(kind){
 case'canto':{const x=W*(.25+R()*.5),p=new Path2D();p.moveTo(-1,fy);p.lineTo(x,fy-H*.04);p.lineTo(W+1,fy+H*.02);p.lineTo(W+1,H+1);p.lineTo(-1,H+1);p.closePath();P.push(p);P.floor=true;break}
 case'rosto':{const r=sc*.17,hx=cx,hy=H-sc*.72;ell(hx,hy,r*.82,r);
  rect(hx-r*.34,hy+r*.5,r*.68,r*.9);const b=new Path2D();b.moveTo(hx-sc*.5,H+2);b.bezierCurveTo(hx-sc*.46,hy+r*1.7,hx-r*.7,hy+r*1.3,hx,hy+r*1.3);b.bezierCurveTo(hx+r*.7,hy+r*1.3,hx+sc*.46,hy+r*1.7,hx+sc*.5,H+2);b.closePath();P.push(b);break}
 case'figura':{const u=sc*.9,x=cx;ell(x,fy-u*.93,u*.06,u*.075);const b=new Path2D();b.moveTo(x-u*.11,fy-u*.82);b.lineTo(x+u*.11,fy-u*.82);b.lineTo(x+u*.13,fy-u*.45);b.lineTo(x-u*.13,fy-u*.45);b.closePath();P.push(b);
  rect(x-u*.1,fy-u*.47,u*.085,u*.47);rect(x+u*.015,fy-u*.47,u*.085,u*.47);rect(x-u*.15,fy-u*.8,u*.04,u*.36);rect(x+u*.11,fy-u*.8,u*.04,u*.36);break}
 case'cadeira':{const w=sc*.36,sy=fy-sc*.42,bt=fy-sc*.95,x0=cx-w/2,lw=w*.07;rect(x0,sy,w,sc*.04);rect(x0+(f>0?0:w-lw),bt,lw,fy-bt);rect(x0+(f>0?w*.55:w*.45-lw),bt+sc*.02,lw*.8,sy-bt);
  rect(x0+(f>0?0:w*.38),bt,w*.62,sc*.05);rect(x0+(f>0?0:w*.38),bt+sc*.2,w*.62,sc*.03);rect(x0+(f>0?w-lw:0),sy,lw,fy-sy);rect(x0+w*.3,sy,lw*.7,fy-sy-sc*.03);break}
 case'mesa':{const w=sc*1.05,ty=fy-sc*.5;rect(cx-w/2,ty,w,sc*.035);rect(cx-w*.45,ty,w*.04,fy-ty);rect(cx+w*.41,ty,w*.04,fy-ty);rect(cx-w*.3,ty,w*.03,fy-ty-sc*.04);
  if(R()<.6){const qx=cx+(R()-.5)*w*.6;rect(qx,ty-sc*.09,sc*.07,sc*.09)}if(R()<.5){ell(cx+(R()-.5)*w*.5,ty-sc*.01,sc*.12,sc*.012)}break}
 case'jarra':{const h=sc*.45,w=h*.32,y0=fy;const v=new Path2D();v.moveTo(cx-w*.35,y0);v.bezierCurveTo(cx-w*1.1,y0-h*.35,cx-w*.6,y0-h*.75,cx-w*.22,y0-h);v.lineTo(cx+w*.22,y0-h);v.bezierCurveTo(cx+w*.6,y0-h*.75,cx+w*1.1,y0-h*.35,cx+w*.35,y0);v.closePath();P.push(v);
  P.stems=[];for(let q=0;q<5+Math.floor(R()*5);q++){const a=-Math.PI/2+(R()-.5)*1.3,l=h*(.5+R()*.7),ex=cx+Math.cos(a)*l,ey=y0-h+Math.sin(a)*l;P.stems.push([cx,y0-h,ex,ey]);ell(ex,ey,h*(.04+R()*.05),h*(.04+R()*.05),R()*3)}break}
 case'planta':{const h=sc*.25,w=h*.7;const pt=new Path2D();pt.moveTo(cx-w/2,fy-h);pt.lineTo(cx+w/2,fy-h);pt.lineTo(cx+w*.36,fy);pt.lineTo(cx-w*.36,fy);pt.closePath();P.push(pt);
  P.stems=[];for(let q=0;q<9+Math.floor(R()*9);q++){const a=-Math.PI/2+(R()-.5)*2.2,l=sc*(.25+R()*.45),ex=cx+Math.cos(a)*l,ey=fy-h+Math.sin(a)*l;P.stems.push([cx,fy-h,ex,ey]);ell(ex,ey,sc*(.05+R()*.06),sc*(.015+R()*.02),a+(R()-.5))}break}
 case'escadas':{const n=5+Math.floor(R()*6),sw=W*(.05+R()*.05),sh=H*(.05+R()*.04),x0=f>0?W*(.3+R()*.3):W*(.7-R()*.3);const p=new Path2D();p.moveTo(x0,H+1);let x=x0,y=H+1-sh;for(let q=0;q<n;q++){p.lineTo(x,y);x+=f*sw;p.lineTo(x,y);y-=sh}p.lineTo(x,H+1);p.closePath();P.push(p);break}}
 P.cx=cx;P.fy=fy;return P}
function drawSubject(S,R,A,tt){const [snap,mk,ob]=off();const R2=rng(S.seed+S.variant*31+(S.comp?S.comp.salt:0)+Object.keys(SUBJ).indexOf(S.sobre)*101);
 const P=subjectParts(S.sobre,R2);if(!P.length)return;
 const sx=snap.getContext('2d');sx.globalCompositeOperation='copy';sx.filter='none';sx.drawImage(cv,0,0);
 const m=mk.getContext('2d');m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='source-over';m.clearRect(0,0,W,H);m.fillStyle='#fff';for(const p of P)m.fill(p);
 if(P.stems){m.strokeStyle='#fff';m.lineWidth=Math.max(2,H*.006);for(const [a,b,c,d] of P.stems){m.beginPath();m.moveTo(a,b);m.quadraticCurveTo((a+c)/2+(c-a)*.2,(b+d)/2,c,d);m.stroke()}}
 const away=Math.sign(P.cx-A.x)||1;
 // sombra projetada na parede (ou estendida no chão), para longe da luz
 if(!P.floor){ctx.save();ctx.globalCompositeOperation='source-over';ctx.filter='blur(22px)';ctx.globalAlpha=.5;const o=ob.getContext('2d');o.globalCompositeOperation='copy';o.drawImage(mk,0,0);o.globalCompositeOperation='source-in';o.fillStyle='#000';o.fillRect(0,0,W,H);
  const dx=away*W*(.12+R2()*.14),dy=A.y<H*.2?H*.03:-H*.02,k=1.1+R2()*.25;ctx.translate(P.cx+dx,P.fy+dy);ctx.scale(k,k);ctx.drawImage(ob,-P.cx,-P.fy);ctx.restore()}
 // o objeto: escuro, mas apanha a luz que lá cai, com volume
 const o=ob.getContext('2d');o.globalCompositeOperation='source-over';o.filter='none';o.fillStyle=P.floor?'rgba(14,12,10,1)':'rgb(9,8,7)';o.fillRect(0,0,W,H);
 o.globalCompositeOperation='lighter';o.globalAlpha=P.floor?.75:.95;o.drawImage(snap,0,0);o.globalAlpha=1;
 o.globalCompositeOperation='source-over';const g=o.createLinearGradient(P.cx-away*W*.15,0,P.cx+away*W*.15,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.72)');o.fillStyle=g;o.fillRect(0,0,W,H);
 o.globalCompositeOperation='destination-in';o.filter=P.floor?'blur(3px)':'blur(1.2px)';o.drawImage(mk,0,0);o.filter='none';
 ctx.save();ctx.globalCompositeOperation='source-over';ctx.filter='none';ctx.drawImage(ob,0,0);ctx.restore();
 // contorno do lado da luz
 if(!P.floor){o.globalCompositeOperation='copy';o.filter='none';o.drawImage(mk,0,0);o.globalCompositeOperation='destination-out';o.drawImage(mk,away*W*.004,H*.002);
  o.globalCompositeOperation='source-in';o.fillStyle=rgba(S.col.map(v=>Math.min(255,v+60)),.5*S.i);o.fillRect(0,0,W,H);
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.filter='blur(3px)';ctx.drawImage(ob,0,0);ctx.restore()}}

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
