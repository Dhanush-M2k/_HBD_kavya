/* ===== EDIT THIS PART ===== */
const C={
 name:"Kavya",
 photos:["photos/6.jpg","photos/2.jpg","photos/3.jpg","photos/5.jpg","photos/10.jpg","photos/7.jpg","photos/4.jpg","photos/1.jpg","photos/9.jpg","photos/8.jpg"], // e.g. ["photos/1.jpg","photos/2.jpg"] — put images in a "photos" folder
 bgVideo:"",           // e.g. "bg.mp4" (optional looping video behind everything)
 music:"",             // e.g. "song.mp3" (optional, starts when the gift is opened)
 songYT:"",            // YouTube video ID, e.g. "AJtDXIazrMo" (optional)
 voice:"",            // e.g. "voice.mp3" (optional voice note)
 whatsapp:"917448837354", // WhatsApp number with country code (91 = India), no + or spaces
 letter:[
  "Happy Birthday, Kavya! I didn’t want to send a normal wish, so I made you this little world instead.",
  "You’re good. No filter, no pretending, just laughing until it hurts.",
  "Thank you for the first advance wish.",
  "I hope this year gives you everything you’ve been quietly hoping for. You deserve all of it, and more."],
 reasons:[["You make everyone smile","Good company."],["You’re a good person","KD fellow."],["You’re so real","and that’s rare and precious."],["You show up","every single time, no questions."]],
 pops:["You’re one of a kind.","Thank you for being there.","stop theft chairs.","You make your lead more angry.","I’m proud of you.","Good friend.","Your kindness changes lot.","This year is yours. Go shine."],
 captions:["that smile","festive queen","effortless","beach thoughts","swing high","main character","cafe days","stopping to smell the flowers","little giggles","lost in thought"],
 scratch:"Your best days are still ahead! 💜",
 when:[["🌙","you can’t sleep","You are loved, you are enough, and tomorrow is a fresh page. Close your eyes, friend."],["🌧️","you’re having a bad day","One of the upgrade"],["🌟","you doubt yourself","Look at everything you’ve already survived. You are stronger than you think."],["🎉","you did something great","I KNEW IT. Celebrate loudly. I’m cheering the hardest."],["💌","for best wish","Happy birthday indulekha vargeez"],["☀️","you need a laugh","Remember priya"]]
};
/* ========================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let photos=[...C.photos];
$('#nm').textContent=C.name;document.title=`Happy Birthday, ${C.name} 🎂`;

/* animated background */
const cv=$('#bg'),g=cv.getContext('2d');let W,H,t=0,stars=[];
const B=[...Array(innerWidth<600?22:46)].map(()=>({x:Math.random(),y:Math.random(),r:6+Math.random()*34,s:.02+Math.random()*.06,h:[340,30,45,270][Math.random()*4|0],a:.07+Math.random()*.16}));
const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener('resize',rs);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(){t+=.004;g.fillStyle='#170f2e';g.fillRect(0,0,W,H);
 [[.2,.3,270],[.8,.25,335],[.5,.9,25]].forEach(([x,y,h],i)=>{const cx=(x+Math.sin(t+i*2)*.15)*W,cy=(y+Math.cos(t*.8+i)*.15)*H,r=Math.max(W,H)*.55,gr=g.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,`hsla(${h},80%,55%,.35)`);gr.addColorStop(1,'hsla(260,60%,10%,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)});
 B.forEach(b=>{b.y-=b.s*.002;if(b.y<-.1)b.y=1.1;g.beginPath();g.arc((b.x+Math.sin(t*2+b.r)*.02)*W,b.y*H,b.r,0,7);g.fillStyle=`hsla(${b.h},90%,75%,${b.a})`;g.fill()});
 if(Math.random()<.004)stars.push({x:Math.random()*W*.8,y:Math.random()*H*.4,l:0});
 stars=stars.filter(s=>s.l<1);stars.forEach(s=>{s.l+=.02;const x=s.x+s.l*300,y=s.y+s.l*150;g.strokeStyle=`rgba(255,244,236,${1-s.l})`;g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x-70,y-35);g.stroke()});
 if(!still)requestAnimationFrame(draw)}
draw();

/* optional video background */
if(C.bgVideo){const v=$('#vid');v.src=C.bgVideo;v.hidden=false;}

/* confetti + blips */
const cf=$('#cf'),cx=cf.getContext('2d');let P=[];
const rc=()=>{cf.width=innerWidth;cf.height=innerHeight};rc();addEventListener('resize',rc);
function boom(x=innerWidth/2,y=innerHeight/2,n=120){for(let i=0;i<n;i++)P.push({x,y,vx:(Math.random()-.5)*14,vy:Math.random()*-13-2,c:`hsl(${[340,30,45,270,160][i%5]},90%,70%)`,w:6+Math.random()*6,r:Math.random()*6,l:1});if(P.length===n)fall()}
function fall(){cx.clearRect(0,0,cf.width,cf.height);P=P.filter(p=>p.l>0&&p.y<cf.height+20);P.forEach(p=>{p.vy+=.3;p.x+=p.vx;p.y+=p.vy;p.r+=.2;p.l-=.004;cx.save();cx.globalAlpha=p.l;cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.w/4,p.w,p.w/2);cx.restore()});if(P.length)requestAnimationFrame(fall)}
let ac;function blip(f=660){try{ac=ac||new AudioContext();const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=f;o.type='sine';a.gain.setValueAtTime(.15,ac.currentTime);a.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.4);o.connect(a).connect(ac.destination);o.start();o.stop(ac.currentTime+.4)}catch(e){}}

/* gate */
let bgm;
$('#gift').onclick=()=>{document.body.classList.add('open');boom(innerWidth/2,innerHeight/2,160);[523,659,784,1047].forEach((f,i)=>setTimeout(()=>blip(f),i*140));
 if(C.bgVideo)$('#vid').play().catch(()=>{});
 if(C.music){bgm=new Audio(C.music);bgm.loop=true;bgm.volume=.5;bgm.play().catch(()=>{})}};

/* photos: hero slideshow + gallery */
function hero(){$('#sl').innerHTML=photos.map((p,i)=>`<div class="s${i?'':' on'}" style="background-image:url('${p}')"></div>`).join('')}
let si=0;setInterval(()=>{const s=$$('.slides .s');if(s.length>1){s[si].classList.remove('on');si=(si+1)%s.length;s[si].classList.add('on')}},5500);
function gal(){const n=Math.max(photos.length,6);$('#gal').innerHTML=Array.from({length:n},(_,i)=>{const p=photos[i];return `<figure style="--r:${(i%2?1:-1)*(1+i%3)}deg">${p?`<img src="${p}" alt="Memory ${i+1}" loading="lazy">`:`<div class="ph">📷<small>your photo here</small></div>`}<figcaption>${C.captions[i%C.captions.length]}</figcaption></figure>`}).join('')}
$('#gal').onclick=e=>{const im=e.target.closest('figure')?.querySelector('img');if(im){$('#lb img').src=im.src;$('#lb').classList.add('on')}};
$('#lb').onclick=()=>$('#lb').classList.remove('on');
if(photos.length)$('#addl').hidden=true;
$('#fi').onchange=e=>{photos.push(...[...e.target.files].map(f=>URL.createObjectURL(f)));hero();gal();fp()};
function fp(){$('#fp').innerHTML=photos.map((p,i)=>`<i style="background-image:url('${p}');left:${(i*37+8)%92}%;width:${70+(i*29)%70}px;height:${70+(i*29)%70}px;--t:${26+(i*7)%16}s;--d:-${(i*5.3)%30}s;--x:${(i%2?1:-1)*(30+i*6)}px"></i>`).join('')}
hero();gal();fp();

/* letter */
let li=0;function letter(d=0){li=(li+d+C.letter.length)%C.letter.length;const p=$('#lp');p.style.opacity=0;setTimeout(()=>{p.textContent=C.letter[li];$('#pg').textContent=`page ${li+1} of ${C.letter.length}`;p.style.opacity=1},200)}
$('#pv').onclick=()=>letter(-1);$('#nx').onclick=()=>letter(1);letter();

/* reasons */
$('#rs').innerHTML=C.reasons.map(([a,b],i)=>`<div class="tk${i?'':' on'}"><h3>${a}</h3><p>${b}</p></div>`).join('');
let ri=0;setInterval(()=>{const c=$$('.tk');c[ri].classList.remove('on');ri=(ri+1)%c.length;c[ri].classList.add('on')},4200);

/* games */
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));$$('.game').forEach(x=>x.hidden=x.id!==b.dataset.g);if(b.dataset.g==='g3')scratch()});
let pops=0;$('#bls').innerHTML=C.pops.map((_,i)=>`<button class="bl" aria-label="Balloon ${i+1}" style="--h:${[340,30,45,270,160,200,10,300][i]};--d:${i*.3}s"></button>`).join('');
$$('.bl').forEach((b,i)=>b.onclick=()=>{if(b.classList.contains('x'))return;b.classList.add('x');blip(400+i*80);$('#pm').textContent=C.pops[i];$('#pc').textContent=`${++pops} / ${C.pops.length} popped`;const r=b.getBoundingClientRect();boom(r.x+30,r.y+30,18);if(pops===C.pops.length)setTimeout(()=>{$('#pm').textContent='All popped! Now you know. 💜';boom()},700)});
let first=null,lock=false,done=0;const em=['🎂','🎁','🌸','⭐','🧸','🍫'];
$('#mg').innerHTML=[...em,...em].sort(()=>Math.random()-.5).map(e=>`<button class="cd" data-e="${e}" aria-label="card"></button>`).join('');
$$('.cd').forEach(c=>c.onclick=()=>{if(lock||c.classList.contains('up'))return;c.classList.add('up');c.textContent=c.dataset.e;blip(500);if(!first){first=c;return}
 if(first.dataset.e===c.dataset.e){first.classList.add('ok');c.classList.add('ok');first=null;blip(880);if(++done===6){$('#mc').textContent='You found them all! 🎉';boom()}}
 else{lock=true;const a=first;first=null;setTimeout(()=>{a.classList.remove('up');c.classList.remove('up');a.textContent=c.textContent='';lock=false},800)}});
let sd=false;function scratch(){if(sd)return;sd=true;const s=$('#sc'),v=$('#scv'),x=v.getContext('2d');$('#st').textContent=C.scratch;v.width=s.clientWidth;v.height=s.clientHeight;
 const gr=x.createLinearGradient(0,0,v.width,v.height);gr.addColorStop(0,'#c9a7ff');gr.addColorStop(1,'#ff8fb1');x.fillStyle=gr;x.fillRect(0,0,v.width,v.height);x.fillStyle='#fff';x.font='600 22px Fraunces,serif';x.textAlign='center';x.fillText('✨ scratch me ✨',v.width/2,v.height/2+8);
 let d=false;const sc=e=>{if(!d)return;const r=v.getBoundingClientRect();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(e.clientX-r.left,e.clientY-r.top,22,0,7);x.fill()};
 v.onpointerdown=e=>{d=true;sc(e)};v.onpointermove=sc;addEventListener('pointerup',()=>{if(!d)return;d=false;const px=x.getImageData(0,0,v.width,v.height).data;let c=0;for(let i=3;i<px.length;i+=160)if(!px[i])c++;if(c/(px.length/160)>.45){v.style.opacity=0;boom()}})}

/* song + voice */
if(C.songYT){$('#songS').hidden=false;$('#yt').src=`https://www.youtube.com/embed/${C.songYT}`}
if(C.voice){$('#voiceS').hidden=false;$('#vo').src=C.voice}

/* open when */
$('#ev').innerHTML=C.when.map(([i,t],k)=>`<button data-k="${k}"><b>${i}</b><span>Open when ${t}</span></button>`).join('');
$('#ev').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('#mt').textContent=C.when[b.dataset.k][2];$('#md').classList.add('on');blip(700)};
$('#md').onclick=e=>{if(e.target.id==='md')$('#md').classList.remove('on')};
addEventListener('keydown',e=>{if(e.key==='Escape'){$('#md').classList.remove('on');$('#lb').classList.remove('on')}});

/* finale */
$('#blow').onclick=()=>{const c=$$('#cdl span');c.forEach((s,i)=>setTimeout(()=>{s.classList.add('off');blip(600-i*80)},i*450));
 setTimeout(()=>{boom(innerWidth/2,innerHeight/2,220);$('#end').textContent=`Happy Birthday, ${C.name}! May every wish come true. 💜`},1500)};

/* review: yes -> WhatsApp, no -> sad emoji rain */
$('#yes').onclick=()=>{const r=$('#rvt').value.trim();boom(innerWidth/2,innerHeight*.6,200);[659,784,1047].forEach((f,i)=>setTimeout(()=>blip(f),i*120));
 $('#rvm').textContent='Yay! Opening WhatsApp… 💚';
 const msg=`Hi! I loved the birthday surprise 💜${r?`\n\nMy review: ${r}`:''}`;
 setTimeout(()=>{location.href=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`},1300)};
$('#no').onclick=()=>{const L=$('#sad'),E=['😢','😭','💔','🥺','😞','😿','☔'];if(document.body.classList.contains('blue'))return;
 document.body.classList.add('blue','shake');$('#rvm').textContent='Oh no… I’ll try harder next time 🥺';
 const m=document.createElement('div');m.className='sm';m.textContent='Aww… 🥺 okay, I’ll make it better next time.';L.appendChild(m);
 for(let i=0;i<(innerWidth<600?34:50);i++){const s=document.createElement('span');s.textContent=E[i%E.length];s.style.cssText=`left:${Math.random()*96}%;font-size:${22+Math.random()*30}px;animation-duration:${3+Math.random()*3}s;animation-delay:${Math.random()*2.5}s`;L.appendChild(s)}
 [150,80,150].forEach((d,i)=>setTimeout(()=>blip(260-i*40),i*220));navigator.vibrate&&navigator.vibrate([120,80,120]);
 setTimeout(()=>{L.innerHTML='';document.body.classList.remove('blue','shake')},7500)};
