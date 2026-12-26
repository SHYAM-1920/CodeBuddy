'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// [game, question, code, correct, wrong, wrong, explanation]
const Q=[
['Guess the Output','What is logged?','console.log(typeof null);','"object"','"null"','"undefined"','A long-standing JavaScript quirk: typeof null is "object".'],
['Guess the Output','What is logged?','console.log("5" + 3);','"53"','8','NaN','+ with a string joins the values.'],
['Guess the Output','What is logged?','console.log(0.1 + 0.2 === 0.3);','false','true','undefined','Floating point gives 0.30000000000000004.'],
['Find the Bug','What is wrong?','for (let i = 0; i <= arr.length; i++) {\n  console.log(arr[i]);\n}','<= should be <','let should be const','i++ should be i--','The last pass reads arr[arr.length], which is undefined.'],
['Find the Bug','What is wrong?','if (score = 10) {\n  win();\n}','= assigns instead of comparing','win needs a return','if cannot use numbers','Use === to compare.'],
['Find the Bug','What is wrong?','const total = 0;\ntotal += 5;','A const cannot be reassigned','+= is not valid','0 is not allowed','Declare it with let.'],
['Complete the Code','Select the element with id "btn".','document.____("#btn");','querySelector','getElement','selectId','querySelector accepts a CSS selector.'],
['Complete the Code','Double every number into a new array.','nums.____(n => n * 2);','map','forEach','filter','map returns a new array of results.'],
['Complete the Code','Run go when the button is clicked.','button.addEventListener("____", go);','click','onclick','press','Event names in addEventListener have no "on".']];
const moods=['Love that energy! Save a little for the bugs.','Great! Your code will compile on good vibes.','Same. Grab some water, the semicolons can wait.','Sorry it’s a rough one. No pressure here, play at your own pace. 💜'];
const quotes=['Every expert once wrote their first broken loop.','Small commits, repeated daily, become big projects.','A bug is a lesson that has not introduced itself yet.','Create first. Polish next. Learn all the way.','Persistence beats talent that gives up at the first error.','You don’t need to know everything to build something.','Curiosity is the best compiler for new ideas.'];
let step=0,i=0,score=0,muted=false,lastQ=-1,ac;
function beep(...f){if(muted)return;try{ac=ac||new AudioContext();ac.resume();f.forEach((hz,n)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+n*.11;o.frequency.value=hz;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.2)})}catch(e){}}
function go(n){step=n;$$('.screen').forEach((s,k)=>s.classList.toggle('on',k===n));$('#map span').style.width=(n+1)/9*100+'%';$('#map').setAttribute('aria-valuenow',n+1);$('#lvl').textContent=`Level ${n+1}/9`;scrollTo(0,0);$$('.screen')[n].querySelector('h1,h2').focus({preventScroll:true});if(n===4)result();if(n===5)verdict()}
$$('[data-next]').forEach(b=>b.onclick=()=>{beep(440,660);go(step+1)});
$$('#moods button').forEach((b,k)=>{b.setAttribute('aria-pressed','false');b.onclick=()=>{$$('#moods button').forEach(x=>{x.classList.toggle('sel',x===b);x.setAttribute('aria-pressed',x===b)});$('#moodMsg').textContent=moods[k];$('#moodNext').hidden=false;beep(520)}});
function ask(){const q=Q[i];$('#game').textContent=q[0];$('#count').textContent=`Question ${i+1} of ${Q.length}`;$('#qbar span').style.width=i/Q.length*100+'%';$('#score').textContent=score;$('#q').textContent=q[1];$('#code').textContent=q[2];$('#fb').textContent='';$('#nextQ').hidden=true;
const o=q.slice(3,6);for(let a=o.length-1;a;a--){const r=Math.random()*(a+1)|0;[o[a],o[r]]=[o[r],o[a]]}
$('#opts').replaceChildren(...o.map(t=>{const b=document.createElement('button');b.className='card';b.textContent=t;b.onclick=()=>answer(b,q);return b}))}
function answer(b,q){const ok=b.textContent===q[3];if(ok)score++;$$('#opts button').forEach(x=>{x.disabled=true;if(x.textContent===q[3])x.classList.add('ok')});if(!ok)b.classList.add('no');
$('#fb').textContent=(ok?'Correct! ':`Not quite. Answer: ${q[3]}. `)+q[6];$('#score').textContent=score;$('#qbar span').style.width=(i+1)/Q.length*100+'%';ok?beep(660,880,1100):beep(220,160);$('#nextQ').textContent=i===Q.length-1?'See my achievement':'Next question';$('#nextQ').hidden=false;$('#nextQ').focus()}
$('#nextQ').onclick=()=>{if(++i<Q.length){ask();$('#q').focus()}else go(4)};
$('#redo').onclick=()=>{i=score=0;ask()};
const rank=()=>score===9?'CODE QUEST CHAMPION':score===8?'Code Master':score>=6?'JavaScript Warrior':score>=4?'Code Explorer':'Curious Beginner';
function result(){const win=score===9;$$('.screen')[4].classList.toggle('champion',win);$('#rank').textContent=rank();$('#stats').textContent=`Score ${score}/9 (${Math.round(score/9*100)}%). Correct: ${score}. To learn: ${9-score}.`;
$('#champ').textContent=win?'YOU DID IT! You explored Shyamal’s digital world, solved the challenges and proved your coding spirit. You’re officially a CODE QUEST CHAMPION!':'Score 9/9 to unlock the CODE QUEST CHAMPION reward.';beep(523,659,784,1046);if(win)confetti()}
function verdict(){$('#funny').textContent=score===9?'Warning: Coding addiction detected!':score>=6?'404: Boring Visitor Not Found!':score>=4?'Your brain deserves a coffee!':'You survived my coding universe!'}
$('#cert').onclick=()=>{const c=document.createElement('canvas');c.width=1600;c.height=1130;const x=c.getContext('2d');x.fillStyle='#140d35';x.fillRect(0,0,1600,1130);x.strokeStyle='#ffd25e';x.lineWidth=10;x.strokeRect(40,40,1520,1050);x.textAlign='center';
const w=(t,y,s,col='#fff')=>{x.fillStyle=col;x.font=`bold ${s}px sans-serif`;x.fillText(t,800,y,1400)};
w('CODE QUEST',170,80,'#38e8ff');w('Certificate of Achievement',260,48);w('🏆',450,140);w('Awarded to',540,32);w($('#name').value.trim()||'Code Adventurer',650,76,'#ffd25e');w(rank(),760,54,'#c7a6ff');w(`Score: ${score} out of 9`,850,42);w(new Date().toLocaleDateString('en-GB',{dateStyle:'long'}),930,30);w("Shyamal's Interactive Digital World · Created by Shyamal Mandal",1030,28,'#38e8ff');
const a=document.createElement('a');a.download='code-quest-certificate.png';a.href=c.toDataURL('image/png');document.body.append(a);a.click();a.remove()};
function quote(){let n;do n=Math.random()*quotes.length|0;while(n===lastQ);lastQ=n;const e=$('#quote');e.textContent=quotes[n];if(!calm)e.animate([{opacity:0,transform:'rotateX(60deg)'},{opacity:1,transform:'none'}],500)}
$('#newQ').onclick=()=>{quote();beep(600)};
$('#mute').onclick=e=>{muted=!muted;e.target.textContent=muted?'Sound off':'Sound on';e.target.setAttribute('aria-pressed',muted)};
$('#again').onclick=()=>{i=score=0;$('#name').value='';$('#moodMsg').textContent='';$('#moodNext').hidden=true;$$('#moods button').forEach(b=>{b.classList.remove('sel');b.setAttribute('aria-pressed','false')});ask();quote();go(0)};
$$('.skills').forEach(u=>u.innerHTML='HTML5,CSS3,JavaScript,C,Python,PHP,MySQL,Java'.split(',').map(s=>`<li>${s}</li>`).join(''));
const cv=$('#fx'),cx=cv.getContext('2d');let P=[],C=[];
function size(){cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:45},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,v:.15+Math.random()*.4}))}
function confetti(){if(!calm)C=Array.from({length:180},(_,k)=>({x:Math.random()*cv.width,y:-Math.random()*cv.height,v:2+Math.random()*4,c:['#ffd25e','#9b5cff','#38e8ff','#fff'][k%4]}))}
function draw(){cx.clearRect(0,0,cv.width,cv.height);cx.fillStyle='#38e8ff66';P.forEach(p=>{p.y=(p.y-p.v+cv.height)%cv.height;cx.fillRect(p.x,p.y,2,2)});C=C.filter(p=>p.y<cv.height);C.forEach(p=>{p.y+=p.v;p.x+=Math.sin(p.y/30);cx.fillStyle=p.c;cx.fillRect(p.x,p.y,7,11)});if(!calm)requestAnimationFrame(draw)}
addEventListener('resize',size);size();draw();ask();quote();
setTimeout(()=>{$('#loader').hidden=true;go(0)},calm?0:1700);
