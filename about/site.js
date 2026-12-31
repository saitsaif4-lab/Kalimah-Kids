{const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,{hud,cloud,use,pr,io,lerp}=KK;
const v=$('v'),au=new Audio,spk='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align:-4px;margin-inline-end:7px" aria-hidden="true"><path d="M4 9v6h4l5 5V4L8 9zM16 8.500a5 5 0 0 1 0 7v-7zM16 4.300v2a7 7 0 0 1 0 11.400v2a9 9 0 0 0 0-15.400z"/></svg>';
/* one voice at a time: starting anything stops everything else */
let cur=null,talk=false,raf=0,wait=0;
/* phones only allow sound from a player that was started by a tap, and the recitation's address arrives a moment after the tap */
addEventListener('click',()=>{au.src='audio/hush.mp3';const p=au.play();if(p)p.catch(()=>{})},{capture:true,once:true});
const quiet=()=>{au.onended=au.onerror=au.onloadedmetadata=null;au.pause();clearTimeout(wait);cancelAnimationFrame(raf);talk=false};
const halt=who=>{quiet();if(cur&&cur!==who){const c=cur;cur=null;c.stop&&c.stop()}if(who!==v)v.pause();cur=who||null};
const say=(who,src,end,o={})=>{halt(who);let done=false;const fin=bad=>{if(done||cur!==who)return;done=true;quiet();bad&&o.bad?o.bad():end&&end()};
  au.src=src;au.onended=()=>fin();au.onerror=()=>fin(true);talk=!!o.hud;const p=au.play();if(p)p.catch(e=>{if(e.name!=='AbortError')fin(true)});
  if(o.from)au.onloadedmetadata=()=>{au.currentTime=o.from;au.onloadedmetadata=null};
  if(o.tick||o.to){const f=()=>{if(cur!==who||done)return;if(o.to&&au.currentTime>=o.to)return fin();o.tick&&o.tick(au.currentTime*1000);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}};
const later=(who,ms,f)=>{wait=setTimeout(()=>{if(cur===who)f()},ms)};
/* the recitations: our server only gives their addresses, the sound comes from Quran Foundation */
const BOOK={},rec=set=>BOOK[set]||(BOOK[set]=fetch('https://kalimah-kids-audio.saitsaif4.workers.dev/rec?set='+set).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>Object.assign({},...Object.values(j.packs).map(p=>p.f))).catch(e=>{delete BOOK[set];throw e}));
const p3=n=>String(n).padStart(3,'0');
/* play one ayah and light its words; without sound (no internet) the words still light up in time */
const ayah=(who,s,a,times,on,end,bad)=>{const at=ms=>on(times.findIndex(([x,y])=>ms>=x&&ms<y));
  const silent=()=>{if(cur!==who)return;bad&&bad();const t0=performance.now(),T=times[times.length-1][1],f=()=>{if(cur!==who)return;const ms=performance.now()-t0;at(ms);if(ms<T)raf=requestAnimationFrame(f);else end()};f()};
  halt(who);rec('m'+p3(s)).then(b=>{if(cur!==who)return;say(who,b[p3(s)+p3(a)],end,{tick:at,bad:silent})},silent)};

/* word cards */
const WORDS=[['a1','1f418','فِيل','feel','elephant','Surah Al-Fil tells the story of the elephant army.'],['a2','1f41d','نَحْل','nahl','bees','In Surah An-Nahl, Allah teaches the bees to make honey.'],['a3','1f41c','نَمْل','naml','ants','In Surah An-Naml, an ant tells the other ants to hide!'],['a4','1f577','عَنْكَبُوت','ʿankaboot','spider','Surah Al-ʿAnkaboot is named after the spider.'],['a5','1f40b','حُوت','hoot','whale, big fish','Prophet Yunus was swallowed by a big fish, the hoot.'],['s2','2600','شَمْس','shams','sun','Surah Ash-Shams is named after the sun.'],['s3','1f319','قَمَر','qamar','moon','Surah Al-Qamar is named after the moon.'],['s4','1f31f','نَجْم','najm','star','Surah An-Najm is named after the star.']];
$('cards').innerHTML=WORDS.map((w,i)=>`<button class="card" data-i="${i}"><img src="img/${w[1]}.webp" width="76" height="76" alt=""><span class="ar" lang="ar">${w[2]}</span><small>Tap to hear</small></button>`).join('');
const got=new Set,cards={};
$('cards').addEventListener('click',e=>{const b=e.target.closest('.card');if(!b)return;const w=WORDS[b.dataset.i];got.add(b.dataset.i);b.classList.add('got');b.classList.remove('go');void b.offsetWidth;b.classList.add('go');b.querySelector('small').textContent=`${w[3]}, ${w[4]}`;say(cards,`audio/${w[0]}.mp3`);
  $('tell').innerHTML=`<b>${got.size===8?'MashaAllah! All 8 words':`${got.size} of 8 ${got.size===1?'word':'words'}`}</b><span>${w[5]}</span>`});

/* surah video */
const pl=$('play');pl.onclick=()=>{halt(v);v.controls=true;v.play().catch(()=>{});pl.style.display='none'};v.stop=()=>v.pause();v.addEventListener('play',()=>{if(cur!==v)halt(v)});v.onended=()=>{v.controls=false;v.load();pl.style.display=''};

/* Al-Fatihah, word by word */
const FA=[[["بِسۡمِ","In the name"],["ٱللَّهِ","of Allah"],["ٱلرَّحۡمَٰنِ","the Most Gracious"],["ٱلرَّحِيمِ","the Most Merciful"]],[["ٱلۡحَمۡدُ","All praises and thanks"],["لِلَّهِ","are for Allah"],["رَبِّ","the Lord"],["ٱلۡعَٰلَمِينَ","of all the worlds"]],[["ٱلرَّحۡمَٰنِ","The Most Gracious"],["ٱلرَّحِيمِ","the Most Merciful"]],[["مَٰلِكِ","Master"],["يَوۡمِ","of the Day"],["ٱلدِّينِ","of Judgement"]],[["إِيَّاكَ","You Alone"],["نَعۡبُدُ","we worship"],["وَإِيَّاكَ","and You Alone"],["نَسۡتَعِينُ","we ask for help"]],[["ٱهۡدِنَا","Guide us"],["ٱلصِّرَٰطَ","to the path"],["ٱلۡمُسۡتَقِيمَ","the straight"]],[["صِرَٰطَ","the path"],["ٱلَّذِينَ","of those"],["أَنۡعَمۡتَ","You have blessed"],["عَلَيۡهِمۡ","on them"],["غَيۡرِ","not of"],["ٱلۡمَغۡضُوبِ","those who earned Your anger"],["عَلَيۡهِمۡ","on them"],["وَلَا","and not"],["ٱلضَّآلِّينَ","of those who went astray"]]];
const FT=[[[0,760],[760,1340],[1340,2800],[2800,6034]],[[0,1000],[1000,1960],[1960,2410],[2410,5590]],[[0,1490],[1490,4624]],[[0,850],[850,1650],[1650,4650]],[[0,1130],[1130,1690],[1690,3010],[3010,6714]],[[0,660],[660,1620],[1620,5590]],[[0,720],[720,1840],[1840,2820],[2820,3740],[3740,4240],[4240,5350],[5350,6300],[6300,6840],[6840,13152]]];
{const el=$('fat'),me={stop(){light(-1,-1);btn.textContent='▶ Play the surah';on=false}};let on=false;
 el.innerHTML=`<div class="bar">Al-Fatihah<span class="ar" lang="ar">الفاتحة</span></div><div class="scr" tabindex="0" aria-label="Surah Al-Fatihah, word by word">${FA.map((a,i)=>`<div class="ay">${a.map((w,j)=>`<button class="wd" data-a="${i}" data-w="${j}"><span class="ar" lang="ar">${w[0]}</span><small>${w[1]}</small></button>`).join('')}<button class="num" data-n="${i}" aria-label="Play ayah ${i+1}">${i+1}</button></div>`).join('')}</div><div class="now"><span class="nw">Tap a word</span><span class="ar" lang="ar"></span></div><div class="ctl"><button class="big">▶ Play the surah</button></div>`;
 const scr=el.querySelector('.scr'),btn=el.querySelector('.big'),nw=el.querySelector('.nw'),na=el.querySelector('.now .ar');let last='';
 const light=(a,w)=>{const k=a+'.'+w;if(k===last)return;last=k;el.querySelectorAll('.wd.lit').forEach(x=>x.classList.remove('lit'));if(w<0)return;const b=el.querySelector(`[data-a="${a}"][data-w="${w}"]`);b.classList.add('lit');nw.textContent=FA[a][w][1];na.textContent=FA[a][w][0];
   const y=b.offsetTop-scr.offsetTop;if(y<scr.scrollTop+10||y+b.offsetHeight>scr.scrollTop+scr.clientHeight-14)scr.scrollTo({top:y-60,behavior:still?'auto':'smooth'})};
 const off=()=>{nw.textContent='No sound here, so follow the words'};
 const run=(i,all)=>{on=true;btn.textContent='■ Stop';ayah(me,1,i+1,FT[i],w=>{if(w>=0)light(i,w)},()=>{if(all&&i<6)later(me,350,()=>run(i+1,true));else me.stop()},off)};
 btn.onclick=()=>{if(on){halt(null);me.stop()}else run(0,true)};
 scr.addEventListener('click',e=>{const n=e.target.closest('.num'),b=e.target.closest('.wd');if(n){last='';run(+n.dataset.n,false)}else if(b){halt(me);me.stop();const a=+b.dataset.a,w=+b.dataset.w;light(a,w);rec('s001').then(k=>{if(cur===me&&!on)say(me,k['001'+p3(a+1)+p3(w+1)],()=>{})},()=>{})}})}

/* hifz: An-Nas, the first three ayahs */
const NA=[["قُلۡ","أَعُوذُ","بِرَبِّ","ٱلنَّاسِ"],["مَلِكِ","ٱلنَّاسِ"],["إِلَٰهِ","ٱلنَّاسِ"]],NT=[[[32,492],[492,1182],[1182,2042],[2042,6112]],[[0,1290],[1290,5248]],[[0,1030],[1030,5184]]];
let cheer=-9,clock=0;
{const el=$('hif'),me={stop(){if(mode==='play'){mode='show';draw()}}};let mode='show',n=0;const flat=NA.flatMap((a,i)=>a.map((w,j)=>[i,j,w]));
 el.innerHTML='<div class="bar">My Hifz: An-Nas<span class="ar" lang="ar">الناس</span></div><div class="scr"><div class="bs"></div><div class="hf"><canvas id="h4" aria-hidden="true"></canvas><span class="tip" aria-live="polite"></span></div></div><div class="ctl"></div>';
 const bs=el.querySelector('.bs'),tip=el.querySelector('.tip'),ctl=el.querySelector('.ctl');
 const draw=()=>{let k=0;const hid=mode==='hide'||mode==='done';bs.innerHTML=NA.map((a,i)=>`<div class="box">${a.map((w,j)=>{const q=k++,h=hid&&q>=n;return`<button class="bx ar ${h?'hid':hid?'got':''} ${mode==='hide'&&q===n?'nxt':''}" lang="ar" data-q="${q}" data-w="${i}.${j}" ${h?`aria-label="Hidden word ${q+1}"`:''}>${w}</button>`}).join('')}</div>`).join('');
   tip.innerHTML=mode==='done'?'<span class="yay" style="margin:0">MashaAllah, every word!</span>':mode==='hide'?'Say each word out loud, then tap to check it.':mode==='play'?'Listen, then say it together.':'First listen a few times. Then hide the words.';
   ctl.innerHTML=mode==='play'?'<button class="big" data-d="stop">■ Stop</button>':mode==='show'?`<button class="sm" data-d="play">${spk}Listen</button><button class="big" data-d="hide">Say it from memory</button>`:mode==='hide'?'<button class="sm" data-d="show">Show the words</button>':'<button class="big" data-d="show">Again</button>'};
 const run=i=>{mode='play';if(!i)draw();ayah(me,114,i+1,NT[i],w=>{bs.querySelectorAll('.lit').forEach(x=>x.classList.remove('lit'));if(w>=0)bs.querySelector(`[data-w="${i}.${w}"]`).classList.add('lit')},()=>{if(i<2)later(me,400,()=>run(i+1));else{halt(null);mode='show';draw()}},()=>{tip.textContent='No sound here, so follow the words.'})};
 el.addEventListener('click',e=>{const d=e.target.closest('[data-d]'),b=e.target.closest('.bx');if(d){const x=d.dataset.d;halt(null);if(x==='play')run(0);else{mode=x==='hide'?'hide':'show';n=0;draw()}}
  else if(b&&mode==='hide'){n++;if(n===flat.length){mode='done';cheer=clock}draw()}});draw()}

/* the story of Prophet Nuh */
{const el=$('nuh'),TX=['Long ago, Prophet Nuh (peace be upon him) asked his people to worship Allah alone. He kept calling them for 950 years, but most of them would not listen.','Allah told Nuh to build a big ship, the ark. Some people laughed at him, but he kept on building.','Allah told Nuh to take on board two of every kind of animal, and all the people who believed.','Then rain poured from the sky and water burst out of the earth. The ark sailed on waves as big as mountains. Nuh said:','At last the water went down, and the ark came to rest on Mount Judi. Everyone in the ark was safe.'];
 const me={stop(){rd=false;if(p<6)draw()}};let p=0,rd=false,ans=-1;
 el.innerHTML='<div class="bar">Prophet Nuh and the Ark<span class="ar" lang="ar">نُوح</span></div><div class="scr"></div><div class="ctl"><button class="sm" aria-label="Back">‹</button><button class="big">Next ›</button></div>';
 const scr=el.querySelector('.scr'),[bk,nx]=el.querySelectorAll('.ctl button');
 const draw=()=>{const read=`<button class="read ${rd?'playing':''}">${rd?'■ Stop':spk+'Read to me'}</button>`,dots=`<div class="dots" aria-hidden="true">${[0,1,2,3,4,5,6].map(i=>`<i class="${i<=p?'f':''}"></i>`).join('')}</div>`;
  scr.innerHTML=p<5?`<img class="pic" src="img/nuh${p}.webp" width="750" height="500" alt=""><div class="meta"><span>Part ${p+1} of 5</span>${read}</div><p class="st">${TX[p]}</p>${p===3?'<p class="ar sa" lang="ar">بِسۡمِ ٱللَّهِ مَجۡرٜىٰهَا وَمُرۡسَىٰهَآ</p><p class="sm2">In the name of Allah it sails and it stops.</p>':''}${dots}`
   :p===5?`<img class="pic" src="img/nuh4.webp" width="750" height="500" alt=""><div class="meta"><span>What did we learn?</span>${read}</div><ul class="les"><li>Keep doing good, even when people laugh at you.</li><li>Allah keeps safe the people who believe.</li><li>Say “Bismillah” when you start a journey.</li></ul>${dots}`
   :`<h3 style="margin-top:10px">What did Nuh say when the ark set off?</h3>${['Goodbye','Bismillah','Hooray'].map((o,i)=>`<button class="opt ${ans<0?'':i===1?'ok':'no'}" data-o="${i}">${o}</button>`).join('')}<p class="yay" aria-live="polite">${ans===1?'MashaAllah! ⭐':ans<0?'':'Nearly! It was Bismillah.'}</p>${dots}`;
  scr.scrollTop=0;bk.disabled=p===0;nx.textContent=p===4?'What did we learn? ›':p===5?'Quiz ›':p===6?'Start again':'Next ›'};
 const read=()=>{rd=true;draw();const nextUp=()=>later(me,650,()=>{if(p<5){p++;read()}else{p=6;ans=-1;rd=false;draw()}});if(p===5)say(me,'voice/nuhl.mp3',nextUp);else say(me,`voice/nuh${p}.mp3`,()=>p===3?nuhSaid(()=>later(me,350,()=>say(me,'voice/nuh3m.mp3',nextUp))):nextUp())};
 /* the ayah itself, 11:41, recited by Shaykh Mishary; without the internet the story just goes on */
 const nuhSaid=f=>rec('words').then(b=>{if(cur!==me)return;const u=b['011041'];u?say(me,u,f,{from:2.92,to:7.85,bad:f}):f()},()=>{if(cur===me)f()});
 const go=q=>{const was=rd;halt(null);rd=false;p=q;ans=-1;if(was&&p<6)read();else draw()};
 bk.onclick=()=>go(Math.max(0,p-1));nx.onclick=()=>go(p===6?0:p+1);
 scr.addEventListener('click',e=>{const o=e.target.closest('.opt');if(o&&ans<0){ans=+o.dataset.o;draw()}else if(e.target.closest('.read')){if(rd){halt(null);rd=false;draw()}else read()}});
 draw()}
/* more stories */
const ST=[['yunus-2','Prophet Yunus and the big fish','A stormy sea, and a dua from the darkness.'],['musa-3','Prophet Musa and the sea','Allah opened a path through the water.'],['sulayman-3','Prophet Sulayman and the hoopoe','The little bird who brought him news.'],['ibrahim-3','Prophet Ibrahim and the fire','Allah told the fire to be cool and safe.'],['salih-1','Prophet Salih and the she-camel','A sign from Allah to his people.'],['yusuf-0','Prophet Yusuf and his dream','Eleven stars, the sun and the moon.']];
$('row').innerHTML=ST.map(s=>`<figure><img src="img/story-${s[0]}.webp" width="960" height="640" loading="lazy" alt=""><figcaption><h3>${s[1]}</h3><p>${s[2]}</p></figcaption></figure>`).join('');
const slide=d=>$('row').scrollBy({left:d*($('row').firstElementChild.offsetWidth+18),behavior:still?'auto':'smooth'});$('prev').onclick=()=>slide(-1);$('next').onclick=()=>slide(1);

/* letters */
{const L=[['ع','ʿAyn','ayn','a4','1f577','عَنْكَبُوت','ʿankaboot, spider'],['ب','Baa','baa','a0','1f404','بَقَرَة','baqarah, cow'],['س','Seen','seen','s0','1f324','سَمَاء','samaa, sky'],['ك','Kaaf','kaaf','h1','1f4d6','كِتَاب','kitaab, book'],['ج','Jeem','jeem','s7','26f0','جَبَل','jabal, mountain']],me={};let k=0;
 const show=i=>{k=i;const l=L[i][0];$('pick').innerHTML=L.map((x,j)=>`<button class="ar" lang="ar" data-j="${j}" aria-pressed="${j===i}" aria-label="${x[1]}">${x[0]}</button>`).join('');$('shapes').innerHTML=[[l,'on its own'],[l+'ـ','at the start'],['ـ'+l+'ـ','in the middle'],['ـ'+l,'at the end']].map(s=>`<div><span class="ar" lang="ar">${s[0]}</span><span dir="ltr">${s[1]}</span></div>`).join('');$('ex').innerHTML=`<img src="img/${L[i][4]}.webp" width="54" height="54" alt=""><span>${L[i][1]} as in<br>${L[i][6]}</span><span class="ar" lang="ar">${L[i][5]}</span>${spk}`};show(0);
 $('pick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const j=+b.dataset.j;show(j);$('pick').children[j].focus({preventScroll:true});say(me,`voice/${L[j][2]}.mp3`)});$('ex').onclick=()=>say(me,`audio/${L[k][3]}.mp3`)}

/* grammar with Hudhud: the start of lesson 1 */
let gm='rest',gcheer=-9;
{const el=$('grm'),G=[['t','Assalamu ʿalaykum! I’m Hudhud the hoopoe. Today I’ll tell you a big secret about Arabic words.',1],['t','Every single word in the Quran is one of just three kinds. Only three!',2],['b',[['اِسْم','a name word'],['فِعْل','a doing word'],['حَرْف','a helper word']]],['t','An ism is a name word. It names a person, a place, an animal or a thing… or even an idea, like mercy.',3],['b',[['كِتَاب','a book','kitaab'],['فِيل','an elephant','feel'],['رَحْمَة','mercy','rahmah']]],['t','Now a fiʿl is a doing word. It tells you something happened, or is happening.',4],['b',[['خَلَقَ','he created','khalaqa'],['قَالَ','he said','qaala']]],['t','And a harf is a little helper word. On its own it doesn’t say much, but it joins the other words together.',5],['b',[['فِي','in','fee'],['مِنْ','from','min'],['عَلَى','on','ala']]],['t','Your turn! Can you sort these words?',6],['q']];
 const me={stop(){on=false;gm='rest';draw(-1)}};let k=0,on=false,ans=-1;
 el.innerHTML='<div class="bar">Three kinds of words<span class="ar" lang="ar">اِسْم فِعْل حَرْف</span></div><div class="scr"><div class="gs"><canvas id="h2" role="img" aria-label="Hudhud the hoopoe"></canvas><div class="gb"></div><div class="dots" aria-hidden="true"></div></div></div><div class="ctl"><button class="sm" aria-label="Back">‹</button><button class="big">▶ Play the lesson</button><button class="sm" aria-label="Next">›</button></div>';
 const gb=el.querySelector('.gb'),dots=el.querySelector('.dots'),[bk,pb,nx]=el.querySelectorAll('.ctl button');
 const draw=w=>{const s=G[k];gb.innerHTML=s[0]==='t'?`<p class="bub">${s[1]}</p>`:s[0]==='b'?`<div class="ws">${s[1].map((x,i)=>`<div class="${i===w?'lit':''}"><span class="ar" lang="ar">${x[0]}</span><span>${x[1]}</span></div>`).join('')}</div>`:`<p style="font-weight:700">Which kind of word is <span class="ar" lang="ar" style="font-size:28px;line-height:1">قَالَ</span> (he said)?</p>${['a name word (ism)','a doing word (fiʿl)','a helper word (harf)'].map((o,i)=>`<button class="opt" style="min-height:44px;margin-top:7px" data-o="${i}">${o}</button>`).join('')}<p class="yay" style="margin-top:8px;font-size:21px" aria-live="polite"></p>`;
  dots.innerHTML=G.map((_,i)=>`<i class="${i<=k?'f':''}"></i>`).join('');bk.disabled=k===0;nx.disabled=k===G.length-1;pb.textContent=on?'■ Stop':k===G.length-1?'Start again':k?'▶ Carry on':'▶ Play the lesson'};
 const run=()=>{on=true;const s=G[k];ans=-1;const nxt=ms=>later(me,ms,()=>{k++;run()});if(s[0]==='q'){on=false;gm='ear';draw(-1);return}gm=s[0]==='t'?'point':'rest';draw(-1);
  if(s[0]==='t')say(me,`voice/h1_${s[2]}.mp3`,()=>nxt(450),{hud:1});
  else{const w=i=>{if(i===s[1].length)return nxt(500);draw(i);const f=s[1][i][2],on1=()=>later(me,250,()=>w(i+1));if(f)say(me,`voice/${f}.mp3`,on1);else later(me,1100,()=>w(i+1))};halt(me);w(0)}};
 pb.onclick=()=>{if(on){halt(null);me.stop()}else{if(k===G.length-1)k=0;halt(me);run()}};
 const go=q=>{const was=on;halt(null);on=false;gm='rest';k=q;if(k===G.length-1)gm='ear';if(was)run();else draw(-1)};bk.onclick=()=>go(k-1);nx.onclick=()=>go(k+1);
 gb.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||ans===1)return;const o=+b.dataset.o;ans=o;const y=gb.querySelector('.yay');if(o===1){b.classList.add('ok');y.textContent='MashaAllah! ⭐';gcheer=clock;gm='rest'}else{b.classList.add('no');y.textContent='Not quite. Have another go!'}});draw(-1)}

/* Hudhud and the sky, drawn only while they are on screen */
const acts=[],fit=(k,d)=>{const w=k.clientWidth,h=k.clientHeight,W=Math.round(w*d),H=Math.round(h*d);if(k.width!==W||k.height!==H){k.width=W;k.height=H}const x=k.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);use(x);return[x,w,h]};
const add=(id,d,f)=>{const k=$(id),a={k,d,f,on:false,t0:null,now:0};new IntersectionObserver(e=>{a.on=e[0].isIntersecting}).observe(k);acts.push(a);return a};
const D=Math.min(2,devicePixelRatio||1),SS=Array.from({length:70},(_,i)=>[(i*.61803)%1,(i*.7548)%1*.46,.6+(i*7%5)*.32,i]),beak=t=>.25+Math.abs(Math.sin(t*10.5)*Math.sin(t*3.7+1))*.75;
add('sky',1,(t,x,w,h)=>{SS.forEach(([a,b,r,p])=>{x.fillStyle=`rgba(255,255,255,${(.35+.55*Math.sin(t*1.6+p)**2)*(1-b*1.7)})`;x.beginPath();x.arc(a*w,b*h,r,0,7);x.fill()});
  const n=w<700?4:6;for(let i=0;i<n;i++){const s=.45+(i%3)*.28,W=w+440,X=(i*W/n+t*(7+i%3*6))%W-220;cloud(X,h*(.44+(i*37%40)/100),s,(.55+.15*(i%3))*(w<900?1:io(pr(X,w*.56,w*.14))),'#fff','#ffd3cf')}});
let hi=false;const hello={stop(){hi=false}};let poke=-9;
const H1=add('h1',D,(t,x,w,h)=>{const q=pr(t,.2,1.5),e=io(q),px=w*.5-52,py=h-136,k=t-poke;if(q<1)hud(lerp(-60,px,e),lerp(40,py,e)+70-Math.sin(q*3.14)*20-70*e,.185,t,{pose:'fly',rot:lerp(.12,-.12,q),crest:.8});
  else{const c1=t%7,j=k<1.1?Math.abs(Math.sin(k*5.7))*110*(1-k/1.1):0;hud(px,py,.185,t,{wing:k<1.1?'cheer':hi||c1<2.4?'wave':'rest',beak:hi&&talk?beak(t):0,crest:hi||c1<2.4?1:.7,hop:j,noSh:1})}});
$('h1').onclick=()=>{poke=H1.now;document.querySelector('.tapme').classList.add('off');say(hello,'voice/hello.mp3',()=>{hi=false},{hud:1});hi=true};
add('h2',D,(t,x,w,h)=>{const c=clock-gcheer;hud(w*.46,h-10,.165,t,{beak:talk&&gm==='point'?beak(t):0,wing:c<2?'cheer':gm,crest:c<2||gm!=='rest'?1:.75,hop:c<2?Math.abs(Math.sin(c*6))*70*(1-c/2):0,happy:c<1.6})});
add('h4',D,(t,x,w,h)=>{const c=clock-cheer;hud(w*.45,h-7,.088,t,{wing:c<2.4?'cheer':'ear',crest:1,hop:c<2.4?Math.abs(Math.sin(c*6))*90*(1-c/2.4):0,happy:c<2})});
add('h3',D,(t,x,w,h)=>hud(w*.48,h-14,.255,t,{wing:'wave',crest:1,hop:Math.max(0,Math.sin(t*3))*40}));
let last=0;const tick=n=>{if(n-last>30){last=n;clock=n/1000;acts.forEach(a=>{if(!a.on)return;if(a.t0==null)a.t0=n;a.now=(n-a.t0)/1000;const[x,w,h]=fit(a.k,a.d);if(w)a.f(a.now,x,w,h)})}requestAnimationFrame(tick)};
if(still){const draw=()=>{clock=100;acts.forEach(a=>{const[x,w,h]=fit(a.k,a.d);if(w)a.f(3,x,w,h)})};draw();addEventListener('resize',draw)}else requestAnimationFrame(tick);
}
